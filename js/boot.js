// Tiny entry and router. It loads only the code for the screen in front of
// the visitor: landing, sign-in/onboarding, or the app. The app then loads one
// chunk per tab, one unit metadata file and one unit lesson module on demand.

import { APP_NAME, APP_DESCRIPTION, APP_BUILD, applyThemeColor } from "./brand.js?v=226";
import { isSignedIn, SESSION_STORAGE_KEY } from "./session.js?v=226";
import { trackPageView, trackEvent, installOutboundTracking } from "./analytics.js?v=226";
import { initI18n, retranslate } from "./i18n.js?v=226";

const view = document.getElementById("view");
const APP_ROUTE = /^#\/(daily|friends|path|categories|account|placement|placement\/run|category\/[a-z-]+|lesson\/[a-z-]+\/\d+)$/;
const FLOW_RENDER = {
  "#/start": "renderChoice",
  "#/login": "renderLoginEmail",
  "#/login/choice": "renderLoginChoice",
  "#/login/password": "renderPasswordLogin",
  "#/login/code": "renderCodeLogin",
  "#/reset-password": "renderResetPassword",
  "#/join": "renderJoin"
};

let active = null;
let navSeq = 0;
let lastDepth = 0;
let landingMod = null;
let flowMod = null;
let appMod = null;

function setScreen(name) {
  document.body.dataset.screen = name;
}

function depthOf(hash) {
  if (!hash || hash === "#/") return 0;
  if (hash === "#/start") return 1;
  if (hash === "#/join" || hash === "#/reset-password" || hash === "#/login" || hash.startsWith("#/login/")) return 2;
  return 3;
}

function stampBuild() {
  document.querySelectorAll("[data-build]").forEach((el) => {
    el.textContent = `Build ${APP_BUILD}`;
  });
}

function updateDockMarks() {
  const hash = location.hash || "#/";
  const onPath = hash === "#/path" || hash.startsWith("#/category/") || hash.startsWith("#/lesson/") || hash.startsWith("#/placement");
  const marks = { path: onPath, units: hash === "#/categories", friends: hash === "#/friends", account: hash === "#/account", daily: hash === "#/daily" };
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const on = !!marks[a.dataset.nav];
    a.classList.toggle("on", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  const dock = document.getElementById("dock");
  if (!dock) return;
  dock.querySelectorAll("[data-dock]").forEach((a) => {
    const on = !!marks[a.dataset.dock];
    a.classList.toggle("on", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function initChrome() {
  applyThemeColor(document);
  const logo = document.querySelector(".logo");
  if (logo) logo.textContent = APP_NAME;
  document.title = `${APP_NAME} — learn to code, one byte at a time`;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", `${APP_NAME}: ${APP_DESCRIPTION}`);
}

/* ---------- auth links and queries (only loaded when one arrives) ---------- */

async function loadAuth() {
  return import("./auth.js?v=226");
}

function takeNextPage() {
  try {
    const value = sessionStorage.getItem("bytelette.afterauth.v1") || "";
    sessionStorage.removeItem("bytelette.afterauth.v1");
    return /^#\/(friends|path|account|categories|daily|category\/[a-z-]+|lesson\/[a-z-]+\/\d+)$/.test(value) ? value : "";
  } catch (err) {
    return "";
  }
}

async function takeAuthHash() {
  const raw = location.hash || "";
  if (!raw.startsWith("#") || raw.startsWith("#/") || raw.length < 2) return null;
  const params = new URLSearchParams(raw.slice(1));
  const access = params.get("access_token");
  const refresh = params.get("refresh_token") || "";
  const type = params.get("type") || "";
  const expiresIn = Number(params.get("expires_in")) || 3600;
  const expiresAt = Number(params.get("expires_at")) || 0;
  const hasError = params.get("error") || params.get("error_code");
  if (!access && !hasError) return null;

  const auth = await loadAuth();
  if (access) {
    if (type === "recovery") {
      auth.saveRecoverySession({ access_token: access, refresh_token: refresh, expires_in: expiresIn, expires_at: expiresAt });
      return "#/reset-password";
    }
    if (type === "signup" || type === "magiclink" || type === "email") {
      const session = auth.adoptSession({ access_token: access, refresh_token: refresh, expires_in: expiresIn, expires_at: expiresAt });
      if (session) {
        import("./sync.js?v=226").then((mod) => mod.bootSync()).catch(() => {});
        return takeNextPage() || "#/path";
      }
    }
  }
  if (hasError) {
    const detail = `${params.get("error_code") || ""} ${params.get("error_description") || ""} ${params.get("error") || ""}`;
    auth.rememberResetNotice(/expired|otp/i.test(detail) ? "expired" : "link");
    return "#/reset-password";
  }
  return null;
}

function cleanAuthQuery(targetHash) {
  const params = new URLSearchParams(location.search);
  for (const key of ["code", "token_hash", "type", "error", "error_code", "error_description", "sb"]) {
    params.delete(key);
  }
  const qs = params.toString();
  history.replaceState(null, "", `${location.pathname}${qs ? `?${qs}` : ""}${targetHash}`);
}

async function handleAuthQuery() {
  const params = new URLSearchParams(location.search);
  const code = params.get("code");
  const tokenHash = params.get("token_hash");
  const type = params.get("type") || "";
  const hasError = params.get("error") || params.get("error_code");
  if (!code && !tokenHash && !hasError) return null;

  const auth = await loadAuth();
  if (code) {
    const result = await auth.exchangeRecoveryCode(code);
    if (!result.ok) auth.rememberResetNotice(result.message || "link");
    cleanAuthQuery("#/reset-password");
    return "#/reset-password";
  }
  if (tokenHash && (type === "recovery" || !type)) {
    const result = await auth.exchangeRecoveryCode(tokenHash);
    if (!result.ok) auth.rememberResetNotice(result.message || "link");
    cleanAuthQuery("#/reset-password");
    return "#/reset-password";
  }
  if (hasError) {
    const detail = `${params.get("error_code") || ""} ${params.get("error_description") || ""}`;
    auth.rememberResetNotice(/expired|otp/i.test(detail) ? "expired" : "link");
    cleanAuthQuery("#/reset-password");
    return "#/reset-password";
  }
  return null;
}

/* ---------- screen modules on demand ---------- */

async function getLanding() {
  if (!landingMod) landingMod = await import("./landing.js?v=226");
  return landingMod;
}

async function getFlow() {
  if (!flowMod) flowMod = await import("./flow.js?v=226");
  return flowMod;
}

async function getApp() {
  if (!appMod) appMod = await import("./app.js?v=226");
  return appMod;
}

// Only the tab for the hash being opened starts with the app shell, so the
// chunk and its static imports do not wait for the shell to run first.
function preloadFor(hash) {
  if (hash === "#/path" || hash.startsWith("#/category/")) return import("./tabs/path.js?v=226").catch(() => null);
  if (hash.startsWith("#/lesson/")) return import("./tabs/lesson.js?v=226").catch(() => null);
  if (hash === "#/categories") return import("./tabs/units.js?v=226").catch(() => null);
  if (hash === "#/account") return import("./tabs/you.js?v=226").catch(() => null);
  if (hash === "#/placement" || hash === "#/placement/run") return import("./tabs/placement.js?v=226").catch(() => null);
  if (hash === "#/friends") return import("./friends.js?v=226").catch(() => null);
  if (hash === "#/daily") return import("./daily.js?v=226").catch(() => null);
  return Promise.resolve(null);
}

function trackRoute(hash) {
  trackPageView();
  if (hash === "#/daily") trackEvent("open_daily");
  else if (hash === "#/friends") trackEvent("open_friends");
  else if (hash === "#/start" || hash === "#/join") trackEvent("start_signup");
}

async function route(skipTrack = false) {
  const seq = ++navSeq;
  if (active) {
    const previous = active;
    active = null;
    try {
      if (typeof previous.cleanup === "function") previous.cleanup();
    } catch (err) {
      /* a page cleanup must not stop the next screen */
    }
  }

  let taken = null;
  try {
    taken = await takeAuthHash();
  } catch (err) {
    taken = null;
  }
  if (seq !== navSeq) return;
  if (taken) history.replaceState(null, "", `${location.pathname}${location.search}${taken}`);

  const hash = location.hash || "#/";
  const signed = isSignedIn();

  // Signed in: the front pages are behind you. Go back to the page you came
  // from (for example Friends), or straight to the Path.
  if (signed && (hash === "#/" || hash === "#/start" || hash === "#/join" || hash.startsWith("#/login"))) {
    location.hash = takeNextPage() || "#/path";
    return;
  }
  // Signed out: the app pages need an account, except the public daily puzzle.
  // Friends shows its own friendly account gate when signed out.
  if (!signed && APP_ROUTE.test(hash) && hash !== "#/daily" && hash !== "#/friends") {
    location.hash = "#/";
    return;
  }
  // Signed in: a hash that is not a real page goes back to the path.
  // Signed out: it goes back to the landing page.
  const isHome = hash === "#/";
  if (!isHome && !Object.prototype.hasOwnProperty.call(FLOW_RENDER, hash) && !APP_ROUTE.test(hash)) {
    location.hash = signed ? "#/path" : "#/";
    return;
  }

  if (!skipTrack) trackRoute(hash);

  if (Object.prototype.hasOwnProperty.call(FLOW_RENDER, hash)) {
    const mod = await getFlow();
    if (seq !== navSeq) return;
    setScreen("flow");
    const cleanup = mod[FLOW_RENDER[hash]](view);
    active = { kind: "flow", cleanup: typeof cleanup === "function" ? cleanup : () => {} };
  } else if (APP_ROUTE.test(hash)) {
    const [mod] = await Promise.all([getApp(), preloadFor(hash)]);
    if (seq !== navSeq) return;
    active = { kind: "app", cleanup: mod.leaveApp };
    await mod.enterApp(hash);
    if (seq !== navSeq) return;
    setScreen("app");
  } else {
    const mod = await getLanding();
    if (seq !== navSeq) return;
    setScreen("landing");
    const cleanup = mod.renderLanding(view);
    active = { kind: "landing", cleanup: typeof cleanup === "function" ? cleanup : () => {} };
  }

  if (seq !== navSeq) return;
  stampBuild();
  updateDockMarks();
  retranslate();

  const depth = depthOf(hash);
  if (!reduceMotion()) {
    if (depth !== lastDepth) {
      view.classList.remove("screen-enter", "screen-back");
      void view.offsetWidth;
      view.classList.add(depth >= lastDepth ? "screen-enter" : "screen-back");
    }
  }
  lastDepth = depth;
  window.scrollTo(0, 0);
}

function reduceMotion() {
  return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

/* ---------- session changes ---------- */

let lastSigned = isSignedIn();

async function handleSessionChange() {
  const signed = isSignedIn();
  const was = lastSigned;
  lastSigned = signed;
  const hash = location.hash || "#/";
  if (was && !signed) {
    // Keep a reset screen open when only its recovery session remains.
    if (hash === "#/reset-password") {
      try {
        const auth = await loadAuth();
        if (auth.readRecoverySession()) return;
      } catch (err) {
        /* fall through to the normal route */
      }
    }
    if (hash === "#/daily" || hash === "#/friends") {
      route(true);
      return;
    }
    if (APP_ROUTE.test(hash) && hash !== "#/daily" && hash !== "#/friends") {
      location.hash = "#/";
    }
  } else if (was !== signed && (hash === "#/daily" || hash === "#/friends")) {
    route(true);
  } else if (was && signed && hash === "#/account") {
    route(true);
  }
}

window.addEventListener("bytelette:session", handleSessionChange);
window.addEventListener("storage", (event) => {
  if (event.key === SESSION_STORAGE_KEY || event.key === null) handleSessionChange();
});

/* ---------- offline: keep the app on the phone ---------- */

const updateLine = document.getElementById("update-line");
const updateReload = document.getElementById("update-reload");
let swReg = null;

function showUpdate() {
  if (updateLine && updateLine.hidden) updateLine.hidden = false;
}

// A page that a worker already controlled is an old copy once a new worker takes
// over. Reload such a page once, for that build only, so it can never loop.
const hadWorker = "serviceWorker" in navigator && !!navigator.serviceWorker.controller;
const RELOAD_KEY = "bytelette.reloaded-for";
let reloading = false;

function reloadForBuild(build) {
  if (!hadWorker || reloading) return;
  reloading = true;
  const tag = `bytelette:${String(build || APP_BUILD)}`;
  try {
    if (sessionStorage.getItem(RELOAD_KEY) === tag) return;
    sessionStorage.setItem(RELOAD_KEY, tag);
  } catch (err) {
    // no storage: the tab name survives the reload too
    if (window.name === tag) return;
    window.name = tag;
  }
  location.reload();
}

function installServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.addEventListener("message", (event) => {
    const data = event.data || {};
    if (data.type === "bytelette:new-build") reloadForBuild(data.build);
  });
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // a new worker is in charge now: show its build at once
    reloadForBuild(APP_BUILD);
  });
  if (updateReload) {
    updateReload.addEventListener("click", () => {
      const waiting = swReg && swReg.waiting;
      if (waiting) waiting.postMessage({ type: "skip-waiting" });
      else location.reload();
    });
  }

  function watch(reg) {
    swReg = reg;
    const ready = () => {
      if (reg.waiting && navigator.serviceWorker.controller) showUpdate();
    };
    ready();
    reg.addEventListener("updatefound", () => {
      const next = reg.installing;
      if (!next) return;
      next.addEventListener("statechange", ready);
    });
    document.addEventListener("visibilitychange", ready);
    window.addEventListener("focus", ready);
  }

  navigator.serviceWorker
    .register(`sw.js?v=${APP_BUILD}`, { scope: "./" })
    .then(watch)
    .catch(() => {
      /* no offline mode in this browser: the app still works online */
    });
}

/* ---------- start ---------- */

async function start() {
  initChrome();
  stampBuild();
  installOutboundTracking();
  installServiceWorker();
  await initI18n();

  const authKeys = ["code", "token_hash", "error", "error_code"];
  const hasQuery = authKeys.some((key) => new URLSearchParams(location.search).has(key));
  if (hasQuery) {
    setScreen("flow");
    view.innerHTML = `
      <div class="flow">
        <div class="flow-wrap">
          <div class="flow-card"><p class="flow-sub">Checking your reset link…</p></div>
        </div>
      </div>`;
    try {
      await handleAuthQuery();
    } catch (err) {
      try {
        const auth = await loadAuth();
        auth.rememberResetNotice("link");
      } catch (err2) {
        /* the reset screen still lets the visitor ask again */
      }
      cleanAuthQuery("#/reset-password");
    }
  }

  await route();
}

window.addEventListener("hashchange", () => {
  route();
});

start();
