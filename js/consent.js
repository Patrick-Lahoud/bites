// Visit count consent (build 207, B-066). The analytics module is never loaded
// before the visitor chooses "Allow visit counts". Do Not Track is an automatic
// no. The choice is kept in localStorage under bytelette.analytics.consent.v1.
// Bytelette sets no cookies.

const CONSENT_KEY = "bytelette.analytics.consent.v1";
const SID_KEY = "bytelette.analytics.sid.v1";

let memoryChoice = "";
let analyticsPromise = null;

export function doNotTrack() {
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

function readStored() {
  try {
    const saved = localStorage.getItem(CONSENT_KEY);
    return saved === "granted" || saved === "denied" ? saved : "";
  } catch {
    return "";
  }
}

export function consentChoice() {
  return readStored() || memoryChoice || "unset";
}

export function analyticsAllowed() {
  return consentChoice() === "granted" && !doNotTrack();
}

export function consentStatus() {
  const dnt = doNotTrack();
  const choice = consentChoice();
  return { choice, dnt, allowed: !dnt && choice === "granted" };
}

function onTrackedPage() {
  const screen = document.body && document.body.dataset ? document.body.dataset.screen : "";
  return screen !== "privacy" && screen !== "terms";
}

function loadAnalytics() {
  if (!analyticsAllowed()) return Promise.resolve(null);
  if (!analyticsPromise) {
    analyticsPromise = import("./analytics.js?v=209")
      .then((mod) => mod)
      .catch(() => {
        analyticsPromise = null;
        return null;
      });
  }
  return analyticsPromise;
}

function startTracking() {
  if (!analyticsAllowed() || !onTrackedPage()) return;
  loadAnalytics().then((mod) => {
    if (!mod || !analyticsAllowed()) return;
    mod.installOutboundTracking();
    mod.trackPageView();
  });
}

/* ---------- small wrappers used by the app ---------- */

export function trackPageView() {
  if (!analyticsAllowed()) return;
  loadAnalytics().then((mod) => {
    if (mod && analyticsAllowed()) mod.trackPageView();
  });
}

export function trackEvent(eventName, extra = {}) {
  if (!analyticsAllowed()) return;
  loadAnalytics().then((mod) => {
    if (mod && analyticsAllowed()) mod.trackEvent(eventName, extra);
  });
}

export function installOutboundTracking() {
  if (!analyticsAllowed()) return;
  loadAnalytics().then((mod) => {
    if (mod && analyticsAllowed()) mod.installOutboundTracking();
  });
}

/* ---------- choice and controls ---------- */

function hideBanner() {
  const banner = document.getElementById("consent-banner");
  if (banner) banner.remove();
  if (document.body) document.body.classList.remove("consent-pending");
}

export function setConsent(value) {
  if (doNotTrack()) return;
  const choice = value === "granted" ? "granted" : "denied";
  memoryChoice = choice;
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch (err) {
    /* storage can be blocked; the choice still holds for this page */
  }
  if (choice === "denied") {
    try {
      sessionStorage.removeItem(SID_KEY);
    } catch (err) {
      /* nothing to clear */
    }
  }
  hideBanner();
  syncControls();
  try {
    window.dispatchEvent(new CustomEvent("bytelette:consent", { detail: consentStatus() }));
  } catch (err) {
    /* older browsers still keep the saved choice */
  }
  if (choice === "granted") startTracking();
}

function bannerHtml() {
  return `
    <section class="consent-banner" id="consent-banner" role="region" aria-label="Visit count choice">
      <div class="consent-banner-head">
        <p class="consent-title">Help count visits?</p>
        <a class="consent-privacy" href="privacy.html">Privacy</a>
      </div>
      <p class="consent-text">Bytelette can count page views and a few clicks to see what helps learners. You choose. The app works the same either way.</p>
      <p class="consent-no-cookies">Bytelette sets no cookies.</p>
      <div class="consent-actions">
        <button class="btn btn--soft consent-btn" type="button" data-consent-choice="granted">Allow visit counts</button>
        <button class="btn btn--soft consent-btn" type="button" data-consent-choice="denied">No thanks</button>
      </div>
    </section>`;
}

export function initConsentBanner() {
  if (!onTrackedPage() || doNotTrack() || consentChoice() !== "unset") return;
  if (document.getElementById("consent-banner")) return;
  document.body.insertAdjacentHTML("beforeend", bannerHtml());
  document.body.classList.add("consent-pending");
  const banner = document.getElementById("consent-banner");
  if (!banner) return;
  banner.querySelectorAll("[data-consent-choice]").forEach((button) => {
    button.addEventListener("click", () => setConsent(button.getAttribute("data-consent-choice")));
  });
}

function statusText(status) {
  if (status.dnt) return "Visit counts are off. Your browser sends Do Not Track, so Bytelette keeps them off.";
  if (status.choice === "granted") return "Visit counts are on. You can change this any time.";
  if (status.choice === "denied") return "Visit counts are off. Bytelette does not load the visit counter.";
  return "Visit counts are off until you choose.";
}

function updateControl(box) {
  const status = consentStatus();
  const text = box.querySelector("[data-consent-status]");
  if (text) text.textContent = statusText(status);
  const dntNote = box.querySelector("[data-consent-dnt]");
  if (dntNote) dntNote.hidden = !status.dnt;
  box.querySelectorAll("[data-consent-choice]").forEach((button) => {
    const choice = button.getAttribute("data-consent-choice");
    const active = !status.dnt && status.choice === choice;
    button.setAttribute("aria-pressed", active ? "true" : "false");
    button.classList.toggle("is-on", active);
    button.disabled = status.dnt;
  });
}

export function initConsentControls(root = document) {
  if (!root || typeof root.querySelectorAll !== "function") return;
  root.querySelectorAll("[data-consent-settings]").forEach((box) => {
    if (!box.dataset.consentWired) {
      box.dataset.consentWired = "1";
      box.querySelectorAll("[data-consent-choice]").forEach((button) => {
        button.addEventListener("click", () => setConsent(button.getAttribute("data-consent-choice")));
      });
    }
    updateControl(box);
  });
}

function syncControls() {
  initConsentControls(document);
}

try {
  window.addEventListener("storage", (event) => {
    if (event.key === CONSENT_KEY) syncControls();
  });
  window.addEventListener("bytelette:consent", () => syncControls());
} catch (err) {
  /* no window events: controls still update on click */
}
