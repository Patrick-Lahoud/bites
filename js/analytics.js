// First-party traffic measurement. Sends one row per page view or key action
// to Supabase. No cookies, no IP, no email, no user id. Fire-and-forget: a slow
// or missing network never blocks or breaks the app. Do Not Track is respected.

import { SUPABASE } from "./config.js?v=206";

const SESSION_KEY = "bytelette.analytics.sid.v1";
const TIMEOUT = 2500;
const EVENTS = new Set(["open_daily", "start_signup", "signup_complete", "open_friends", "outbound"]);

let memorySid = "";
let outboundInstalled = false;

function doNotTrack() {
  try {
    const nav = window.navigator || {};
    return (
      nav.doNotTrack === "1" ||
      nav.doNotTrack === "yes" ||
      window.doNotTrack === "1" ||
      nav.msDoNotTrack === "1"
    );
  } catch {
    return false;
  }
}

function sessionId() {
  if (memorySid) return memorySid;
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved && /^[a-zA-Z0-9-]{8,64}$/.test(saved)) {
      memorySid = saved;
      return saved;
    }
  } catch {
    /* storage can be blocked; the page keeps its own id */
  }
  let id = "";
  try {
    if (window.crypto && typeof window.crypto.randomUUID === "function") id = window.crypto.randomUUID();
  } catch {
    /* fall through to the next random source */
  }
  if (!id) {
    try {
      const bytes = new Uint8Array(16);
      window.crypto.getRandomValues(bytes);
      id = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    }
  }
  memorySid = id;
  try {
    sessionStorage.setItem(SESSION_KEY, id);
  } catch {
    /* the in-memory id still works for this page */
  }
  return id;
}

function deviceClass() {
  try {
    const width = Number((window.screen && window.screen.width) || window.innerWidth || 0);
    if (width > 0 && width < 768) return "phone";
    if (width > 0 && width < 1024) return "tablet";
    return "desktop";
  } catch {
    return "desktop";
  }
}

function referrerHost() {
  try {
    if (!document.referrer) return null;
    const host = new URL(document.referrer).hostname.toLowerCase();
    return host || null;
  } catch {
    return null;
  }
}

function currentPath() {
  try {
    const path = location.pathname || "/";
    let hash = location.hash || "";
    const q = hash.indexOf("?");
    if (q >= 0) hash = hash.slice(0, q);
    return `${path}${hash}`.slice(0, 300);
  } catch {
    return "/";
  }
}

function utm() {
  try {
    const params = new URLSearchParams(location.search);
    const hash = location.hash || "";
    const q = hash.indexOf("?");
    if (q >= 0) {
      const hp = new URLSearchParams(hash.slice(q + 1));
      if (!params.get("utm_source") && hp.get("utm_source")) params.set("utm_source", hp.get("utm_source"));
      if (!params.get("utm_campaign") && hp.get("utm_campaign")) params.set("utm_campaign", hp.get("utm_campaign"));
    }
    const source = params.get("utm_source");
    const campaign = params.get("utm_campaign");
    return {
      utm_source: source ? source.slice(0, 120) : null,
      utm_campaign: campaign ? campaign.slice(0, 120) : null
    };
  } catch {
    return { utm_source: null, utm_campaign: null };
  }
}

function send(table, row) {
  if (doNotTrack()) return;
  try {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), TIMEOUT) : 0;
    const request = fetch(`${SUPABASE.url}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE.key,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify(row),
      credentials: "omit",
      keepalive: true,
      ...(controller ? { signal: controller.signal } : {})
    });
    Promise.resolve(request)
      .catch(() => {})
      .finally(() => {
        if (timer) clearTimeout(timer);
      });
  } catch {
    /* logging never blocks or breaks the app */
  }
}

export function trackPageView() {
  try {
    if (doNotTrack()) return;
    const { utm_source, utm_campaign } = utm();
    send("visits", {
      path: currentPath(),
      referrer_host: referrerHost(),
      utm_source,
      utm_campaign,
      session_id: sessionId(),
      device_class: deviceClass()
    });
  } catch {
    /* logging never blocks or breaks the app */
  }
}

export function trackEvent(eventName, extra = {}) {
  try {
    if (doNotTrack()) return;
    if (!EVENTS.has(eventName)) return;
    send("click_events", {
      event_name: eventName,
      path: currentPath(),
      referrer_host: referrerHost(),
      session_id: sessionId(),
      device_class: deviceClass(),
      target_host: extra && extra.target_host ? String(extra.target_host).slice(0, 255) : null
    });
  } catch {
    /* logging never blocks or breaks the app */
  }
}

function externalHost(anchor) {
  try {
    const raw = anchor.getAttribute("href") || "";
    if (!raw || raw.startsWith("#")) return "";
    const url = new URL(raw, location.href);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    const host = url.hostname.toLowerCase();
    if (!host || host === location.hostname.toLowerCase()) return "";
    return host;
  } catch {
    return "";
  }
}

export function installOutboundTracking() {
  if (outboundInstalled || typeof document === "undefined") return;
  outboundInstalled = true;
  const onClick = (event) => {
    try {
      const target = event.target;
      const anchor = target && typeof target.closest === "function" ? target.closest("a[href]") : null;
      if (!anchor) return;
      const host = externalHost(anchor);
      if (host) trackEvent("outbound", { target_host: host });
    } catch {
      /* logging never blocks or breaks the app */
    }
  };
  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true);
}
