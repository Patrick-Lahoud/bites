// Real accounts through Supabase. No library: the few calls we need go
// straight to the auth and REST endpoints, so the app still opens with no
// network. The session stays on the device. The password never does.

import { SUPABASE, EMAIL_CODE_MIN_LENGTH, EMAIL_CODE_MAX_LENGTH } from "./config.js?v=224";
import {
  SESSION_STORAGE_KEY,
  readSession,
  sessionUser,
  currentAccount,
  isSignedIn,
  announceSession
} from "./session.js?v=224";

const RECOVERY_KEY = "bytelette.recovery.v1";
const VERIFIER_KEY = "bytelette.recovery.pkce.v1";
const RESET_NOTICE_KEY = "bytelette.reset.notice.v1";
const TIMEOUT = 12000;

// The persistent session key. Exported so the app can react when another tab
// signs out or replaces the session.
export { SESSION_STORAGE_KEY, sessionUser, currentAccount, isSignedIn };

// Supabase's default email OTP lasts one hour. The server still decides:
// this only helps us pick a clearer message when a code is clearly old.
const CODE_EXPIRY_MS = 60 * 60 * 1000;

function codeOk(token) {
  return /^\d+$/.test(token) && token.length >= EMAIL_CODE_MIN_LENGTH && token.length <= EMAIL_CODE_MAX_LENGTH;
}

/* ---------- the saved session ---------- */

function saveSession(value) {
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(value));
    announceSession();
    return true;
  } catch {
    return false;
  }
}

function clearSession() {
  try {
    const had = localStorage.getItem(SESSION_STORAGE_KEY);
    localStorage.removeItem(SESSION_STORAGE_KEY);
    if (had) announceSession();
  } catch {
    /* storage can be blocked; the session just ends */
  }
}

export function rememberResetNotice(kind) {
  try {
    sessionStorage.setItem(RESET_NOTICE_KEY, String(kind || ""));
  } catch {
    /* the reset screen can still ask for a new email */
  }
}

export function takeResetNotice() {
  try {
    const kind = sessionStorage.getItem(RESET_NOTICE_KEY) || "";
    sessionStorage.removeItem(RESET_NOTICE_KEY);
    return kind;
  } catch {
    return "";
  }
}

export function resetNoticeText(kind) {
  if (kind === "expired") return "That reset link has expired or was already used. Send a new reset email below.";
  if (kind === "link") return "That reset link did not work. Send a new reset email below, or type the code from the email if your email has one.";
  return kind || "";
}

/* ---------- one small request helper ---------- */

export async function api(path, { method = "GET", body, token, extra } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    const res = await fetch(`${SUPABASE.url}${path}`, {
      method,
      headers: {
        apikey: SUPABASE.key,
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(extra || {})
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: "omit",
      signal: controller.signal
    });
    const text = await res.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = null;
    }
    return { ok: res.ok, status: res.status, json };
  } catch {
    // No network, or the request took too long.
    return { ok: false, status: 0, json: null, offline: true };
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- plain words for errors ---------- */

function errorText(json) {
  if (!json) return "";
  return [json.error_code, json.msg, json.message, json.error_description, json.error].filter(Boolean).join(" ");
}

function plainError(json, status) {
  const message = errorText(json);
  if (/invalid login credentials|invalid_grant|invalid_credentials/i.test(message)) return "Email or password is not right.";
  if (/already registered|already been registered|already exists/i.test(message)) {
    return "An account with this email already exists. Sign in instead.";
  }
  if (/email.*invalid|invalid.*email/i.test(message)) return "That email does not look right.";
  if (/password/i.test(message) && /(6|8|short|length|characters)/i.test(message)) {
    return "The password is too short. Use eight characters or more.";
  }
  if (status === 429) return "Too many tries. Wait a minute, then try again.";
  if (status === 0) return "No connection. Check your network and try again.";
  return "Something went wrong. Try again.";
}

/* ---------- checks used by the screens ---------- */

export function emailOk(email) {
  const value = String(email).trim();
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value);
}

// 0 = too short, 1 = valid but plain, 2 = good, 3 = strong.
// A password of 8 or more characters is always valid.
export function passwordScore(password) {
  const value = String(password);
  if (value.length < 8) return 0;
  let points = 1;
  if (value.length >= 12) points += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) points += 1;
  if (/[0-9]/.test(value)) points += 1;
  if (/[^A-Za-z0-9]/.test(value)) points += 1;
  if (points >= 4) return 3;
  if (points >= 2) return 2;
  return 1;
}

function missingBits(value) {
  const bits = [];
  if (!/[A-Z]/.test(value)) bits.push("a capital letter");
  if (!/[a-z]/.test(value)) bits.push("a lowercase letter");
  if (!/[0-9]/.test(value)) bits.push("a number");
  if (!/[^A-Za-z0-9]/.test(value)) bits.push("a symbol");
  return bits;
}

function listBits(bits) {
  if (!bits.length) return "";
  if (bits.length === 1) return bits[0];
  return `${bits.slice(0, -1).join(", ")} or ${bits[bits.length - 1]}`;
}

export function passwordLine(password) {
  if (!password) return { text: "Eight characters or more.", tone: "" };
  const value = String(password);
  if (value.length < 8) {
    const left = 8 - value.length;
    return { text: `Too short. Add ${left} more character${left === 1 ? "" : "s"}.`, tone: "bad" };
  }
  const bits = missingBits(value);
  const score = passwordScore(value);
  if (score <= 1) {
    return {
      text: bits.length ? `Good. That works. Add ${listBits(bits)} to make it stronger.` : "Strong. Good to go.",
      tone: bits.length ? "warn" : "good"
    };
  }
  if (score === 2) {
    return {
      text: bits.length ? `Good. Add ${listBits(bits)} to make it stronger.` : "Strong. Good to go.",
      tone: bits.length ? "warn" : "good"
    };
  }
  return { text: "Strong. Good to go.", tone: "good" };
}

// Keep the page the visitor wanted before sign-in (for example Friends).
const NEXT_PAGE_KEY = "bytelette.afterauth.v1";
const NEXT_PAGE_RE = /^#\/(friends|path|account|categories|daily|category\/[a-z-]+|lesson\/[a-z-]+\/\d+)$/;

export function rememberNextPage(hash) {
  try {
    if (NEXT_PAGE_RE.test(hash || "")) sessionStorage.setItem(NEXT_PAGE_KEY, hash);
  } catch (err) {
    /* storage can be off */
  }
}

export function takeNextPage() {
  try {
    const value = sessionStorage.getItem(NEXT_PAGE_KEY) || "";
    sessionStorage.removeItem(NEXT_PAGE_KEY);
    return NEXT_PAGE_RE.test(value) ? value : "";
  } catch (err) {
    return "";
  }
}

/* ---------- sign up, log in, log out ---------- */

function keepFrom(payload, name) {
  const user = payload.user || {};
  const session = {
    user_id: user.id || payload.user_id || "",
    email: user.email || "",
    name: (user.user_metadata && user.user_metadata.name) || name || "",
    access_token: payload.access_token || "",
    refresh_token: payload.refresh_token || "",
    expires_at: payload.expires_at || Math.floor(Date.now() / 1000) + (payload.expires_in || 3600)
  };
  saveSession(session);
  return session;
}

export async function createAccount({ name, email, password }) {
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim().toLowerCase();

  if (cleanName.length < 2) return { ok: false, field: "name", message: "Two letters or more, please." };
  if (!emailOk(cleanEmail)) return { ok: false, field: "email", message: "That email does not look right." };
  if (String(password).length < 8) return { ok: false, field: "password", message: "Eight characters or more." };

  const res = await api("/auth/v1/signup", {
    method: "POST",
    body: { email: cleanEmail, password, data: { name: cleanName } }
  });

  if (res.offline) {
    return { ok: false, field: "email", message: "No connection. Making an account needs the network once." };
  }
  if (!res.ok) {
    const message = plainError(res.json, res.status);
    const field = /already|email/i.test(message) ? "email" : "password";
    return { ok: false, field, message };
  }
  if (!res.json || !res.json.access_token) {
    return { ok: false, field: "email", message: "We could not sign you in. Try signing in." };
  }

  const session = keepFrom(res.json, cleanName);
  if (!session.user_id) return { ok: false, field: "email", message: "Something went wrong. Try again." };
  return { ok: true, name: cleanName };
}

export async function signIn({ email, password }) {
  const cleanEmail = String(email).trim().toLowerCase();
  if (!emailOk(cleanEmail)) return { ok: false, field: "email", message: "That email does not look right." };
  if (!password) return { ok: false, field: "password", message: "Type your password." };

  const res = await api("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: { email: cleanEmail, password }
  });

  if (res.offline) {
    return { ok: false, field: "email", message: "No connection. Signing in needs the network." };
  }
  if (!res.ok) {
    const message = plainError(res.json, res.status);
    return { ok: false, field: "password", message };
  }

  const session = keepFrom(res.json, "");
  if (!session.user_id) return { ok: false, field: "password", message: "Something went wrong. Try again." };
  return { ok: true, name: session.name || "" };
}

/* ---------- email sign-in code, sent by Supabase ---------- */

// Supabase's Magic Link email template must show {{ .Token }} to print the
// code. The request itself uses the built-in OTP endpoint.
export async function requestEmailCode(email) {
  const cleanEmail = String(email).trim().toLowerCase();
  if (!emailOk(cleanEmail)) return { ok: false, field: "email", message: "That email does not look right." };

  // create_user keeps the answer the same for a new email and an old one.
  const res = await api("/auth/v1/otp", {
    method: "POST",
    body: { email: cleanEmail, create_user: true }
  });

  if (res.offline) return { ok: false, offline: true, message: "No connection. Check your network and try again." };
  if (res.status === 429) {
    return { ok: false, rateLimited: true, message: "Too many requests. Wait a minute, then try again." };
  }
  if (res.ok) return { ok: true };

  const raw = errorText(res.json);
  if (/invalid.*email|email.*invalid|unable to validate email/i.test(raw)) {
    return { ok: false, field: "email", message: "That email does not look right." };
  }
  return { ok: false, message: "We could not send a code right now. Try again." };
}

export async function verifyEmailCode({ email, code, sentAt }) {
  const cleanEmail = String(email).trim().toLowerCase();
  const token = String(code || "").trim().replace(/\s+/g, "");
  if (!emailOk(cleanEmail)) return { ok: false, field: "email", message: "That email does not look right." };
  if (!codeOk(token)) return { ok: false, field: "code", message: "Enter the code from your email." };

  const res = await api("/auth/v1/verify", {
    method: "POST",
    body: { type: "email", email: cleanEmail, token }
  });

  if (res.offline) return { ok: false, message: "No connection. Check your network and try again." };
  if (res.status === 429) {
    return { ok: false, rateLimited: true, message: "Too many tries. Wait a minute, then try again." };
  }
  if (!res.ok) {
    const raw = errorText(res.json);
    if (/invalid.*email|email.*invalid/i.test(raw)) {
      return { ok: false, field: "email", message: "That email does not look right." };
    }
    // Supabase returns the same otp_expired error for a wrong, used, or old
    // code. The local request time only picks the clearer message.
    const old = sentAt && Date.now() - sentAt > CODE_EXPIRY_MS;
    return {
      ok: false,
      code: old ? "expired" : "wrong",
      message: old
        ? "That code has expired. Send a new code."
        : "That code is wrong or has expired. Check the code. Then try again or send a new code."
    };
  }

  const session = keepFrom(res.json || {}, "");
  if (!session.user_id) return { ok: false, message: "Something went wrong. Try again." };
  return { ok: true, name: session.name || "" };
}

/* ---------- password reset through Supabase ---------- */

export async function requestPasswordReset(email) {
  const cleanEmail = String(email).trim().toLowerCase();
  if (!emailOk(cleanEmail)) return { ok: false, field: "email", message: "That email does not look right." };

  // Send the link to the site root. Tokens arrive in the fragment (or ?code=),
  // and the app picks them up before the router chooses a screen.
  const root = new URL("./", location.href).href;
  const res = await api("/auth/v1/recover", {
    method: "POST",
    body: { email: cleanEmail, redirect_to: root }
  });

  if (res.offline) return { ok: false, offline: true, message: "No connection. Check your network and try again." };
  if (res.status === 429) {
    return { ok: false, rateLimited: true, message: "Too many requests. Wait a minute, then try again." };
  }
  if (res.ok) return { ok: true };

  const raw = errorText(res.json);
  if (/invalid.*email|email.*invalid|unable to validate email/i.test(raw)) {
    return { ok: false, field: "email", message: "That email does not look right." };
  }
  // Never tell the screen whether the email has an account.
  if (res.status >= 400 && res.status < 500) return { ok: true };
  return { ok: false, message: "We could not send a reset email right now. Try again." };
}

export async function updatePassword({ accessToken, password }) {
  if (!accessToken) {
    return { ok: false, expired: true, message: "That reset link has expired. Send a new one." };
  }
  if (String(password).length < 8) {
    return { ok: false, field: "password", message: "Eight characters or more." };
  }

  const res = await api("/auth/v1/user", {
    method: "PUT",
    token: accessToken,
    body: { password }
  });

  if (res.offline) return { ok: false, message: "No connection. Check your network and try again." };
  if (res.ok) return { ok: true };

  const raw = errorText(res.json);
  if (res.status === 401 || res.status === 403 || /expired|invalid.*token|invalid.*jwt/i.test(raw)) {
    return { ok: false, expired: true, message: "That reset link has expired. Send a new one." };
  }
  if (/password/i.test(raw) && /(6|8|short|length|characters)/i.test(raw)) {
    return { ok: false, field: "password", message: "Eight characters or more." };
  }
  return { ok: false, message: "Could not change the password. Try again." };
}

// Typed code from the reset email. Supabase calls this verifyOtp with
// type "recovery", handled through the same /auth/v1/verify endpoint.
export async function verifyRecoveryCode({ email, code, sentAt }) {
  const cleanEmail = String(email).trim().toLowerCase();
  const token = String(code || "").trim().replace(/\s+/g, "");
  if (!emailOk(cleanEmail)) return { ok: false, field: "email", message: "That email does not look right." };
  if (!codeOk(token)) return { ok: false, field: "code", message: "Enter the code from your email." };

  const res = await api("/auth/v1/verify", {
    method: "POST",
    body: { type: "recovery", email: cleanEmail, token }
  });

  if (res.offline) return { ok: false, message: "No connection. Check your network and try again." };
  if (res.status === 429) {
    return { ok: false, rateLimited: true, message: "Too many tries. Wait a minute, then try again." };
  }
  if (!res.ok) {
    // Supabase returns the same expired error for a wrong, used, or old code.
    // The local request time only picks the clearer message.
    const old = sentAt && Date.now() - sentAt > CODE_EXPIRY_MS;
    return {
      ok: false,
      field: "code",
      code: old ? "expired" : "wrong",
      message: old ? "That code has expired. Send a new reset email." : "That code is wrong or has expired. Try again."
    };
  }

  const session = saveRecoverySession(res.json || {}, cleanEmail);
  if (!session) return { ok: false, message: "Something went wrong. Try again." };
  return { ok: true, session };
}

// Some Supabase projects send a ?code= link (PKCE) instead of a token fragment.
// Exchange it with the saved verifier, or fall back to a token-hash verify.
export async function exchangeRecoveryCode(code) {
  const cleanCode = String(code || "").trim();
  if (!cleanCode) return { ok: false, message: "That reset link did not work. Send a new reset email below." };
  const verifier = readRecoveryVerifier();

  const res = await api("/auth/v1/token?grant_type=pkce", {
    method: "POST",
    body: { auth_code: cleanCode, code_verifier: verifier || "" }
  });
  if (res.offline) return { ok: false, offline: true, message: "No connection. Check your network and try again." };
  if (res.ok && res.json && res.json.access_token) {
    clearRecoveryVerifier();
    const session = saveRecoverySession(res.json);
    if (session) return { ok: true, session };
  }

  if (!verifier) {
    const verify = await api("/auth/v1/verify", {
      method: "POST",
      body: { type: "recovery", token_hash: cleanCode }
    });
    if (verify.ok && verify.json && verify.json.access_token) {
      const session = saveRecoverySession(verify.json);
      if (session) return { ok: true, session };
    }
  }

  return {
    ok: false,
    message: verifier
      ? "That reset link has expired or was already used. Send a new reset email below."
      : "Open this reset link in the browser where you asked for it, or send a new reset email below."
  };
}

/* ---------- recovery session, kept across reloads ---------- */

function saveRecoveryVerifier(value) {
  try {
    if (value) localStorage.setItem(VERIFIER_KEY, String(value));
  } catch {
    /* the link can still be opened in another way */
  }
}

function readRecoveryVerifier() {
  try {
    return localStorage.getItem(VERIFIER_KEY) || "";
  } catch {
    return "";
  }
}

function clearRecoveryVerifier() {
  try {
    localStorage.removeItem(VERIFIER_KEY);
  } catch {
    /* nothing to clear */
  }
}

export function setRecoveryVerifier(value) {
  saveRecoveryVerifier(value);
}

/* ---------- sessions that last, and work offline ---------- */

function decodeJwt(token) {
  try {
    const part = String(token).split(".")[1] || "";
    const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const bytes = Uint8Array.from(atob(padded), (ch) => ch.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return {};
  }
}

// Takes a session that Supabase put in the URL after a link or code.
export function adoptSession({ access_token, refresh_token, expires_in, expires_at }) {
  if (!access_token) return null;
  const claims = decodeJwt(access_token);
  const session = {
    user_id: claims.sub || "",
    email: claims.email || "",
    name: (claims.user_metadata && claims.user_metadata.name) || "",
    access_token,
    refresh_token: refresh_token || "",
    expires_at: expires_at || claims.exp || Math.floor(Date.now() / 1000) + (Number(expires_in) || 3600)
  };
  if (!session.user_id) return null;
  saveSession(session);
  return session;
}

export function saveRecoverySession({ access_token, refresh_token, expires_in, expires_at }, emailFallback = "") {
  if (!access_token) return null;
  const claims = decodeJwt(access_token);
  const session = {
    access_token,
    refresh_token: refresh_token || "",
    email: claims.email || emailFallback || "",
    user_id: claims.sub || "",
    expires_at: expires_at || claims.exp || Math.floor(Date.now() / 1000) + (Number(expires_in) || 3600)
  };
  try {
    // localStorage keeps the reset session across a reload or a new tab.
    localStorage.setItem(RECOVERY_KEY, JSON.stringify(session));
  } catch {
    /* the reset screen can still ask for a new link */
  }
  return session;
}

export function readRecoverySession() {
  try {
    const raw = JSON.parse(localStorage.getItem(RECOVERY_KEY) || "null");
    if (!raw || typeof raw !== "object" || !raw.access_token) return null;
    if (raw.expires_at && raw.expires_at * 1000 < Date.now()) {
      clearRecoverySession();
      rememberResetNotice("expired");
      return null;
    }
    return raw;
  } catch {
    return null;
  }
}

export function clearRecoverySession() {
  try {
    localStorage.removeItem(RECOVERY_KEY);
  } catch {
    /* nothing to clear */
  }
  clearRecoveryVerifier();
}

// Tell the server about a sign-out, but never wait for it: the device signs
// out even with no network. The request goes through the service worker so a
// 401 or 403 from an old revoked session is quiet in the page console. Both
// mean the session is already gone, and a 204 still ends the server session.
function remoteSignOut(token) {
  const path = "/auth/v1/logout";
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) {
    api(path, { method: "POST", token }).catch(() => {});
    return;
  }
  navigator.serviceWorker.ready
    .then((reg) => {
      const worker = navigator.serviceWorker.controller || reg.active;
      if (!worker) return;
      const channel = new MessageChannel();
      channel.port1.onmessage = () => {};
      worker.postMessage(
        { type: "bytelette:logout", url: `${SUPABASE.url}${path}`, token, apikey: SUPABASE.key },
        [channel.port2]
      );
    })
    .catch(() => {
      /* the device is already signed out */
    });
}

export function signOut() {
  const current = readSession();
  clearSession();
  clearRecoverySession();
  if (current && current.access_token) remoteSignOut(current.access_token);
}

// Delete the signed-in account through the server function. The browser never
// holds a service key: the RPC removes the auth user and their progress rows.
export async function deleteOwnAccount() {
  const token = await getToken();
  if (!token) {
    return { ok: false, error: "Your session has ended. Sign in again, then try once more." };
  }
  const res = await api("/rest/v1/rpc/delete_own_account", {
    method: "POST",
    token,
    body: {},
    extra: { Accept: "application/json" }
  });
  if (res.ok) return { ok: true };
  if (res.offline) return { ok: false, offline: true, error: "No connection. Check your network and try again." };
  const detail = res.json ? JSON.stringify(res.json) : "";
  if (res.status === 404 || /could not find the function|schema cache|delete_own_account/i.test(detail)) {
    return { ok: false, missing: true, error: "Account deletion is not switched on yet. Nothing was deleted." };
  }
  if (res.status === 401) {
    return { ok: false, error: "Your session has ended. Sign in again, then try once more." };
  }
  return { ok: false, error: "Could not delete the account. Nothing was deleted. Try again." };
}

// One refresh at a time. Supabase rotates refresh tokens, so two parallel
// calls would invalidate each other and lose the sign-in.
let refreshPromise = null;

// Returns a usable session, or null when the refresh token is dead.
// With no network it returns the saved session: the app keeps working.
export async function refreshSession() {
  const current = readSession();
  if (!current) return null;
  const now = Math.floor(Date.now() / 1000);
  if (current.expires_at && current.expires_at - 60 > now) return current;
  if (!current.refresh_token) return current;
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    let token = current.refresh_token;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const res = await api("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        body: { refresh_token: token }
      });

      if (res.offline) return readSession() || current;
      if (res.ok && res.json && res.json.access_token) {
        const latest = readSession() || current;
        const user = res.json.user || {};
        const next = {
          ...latest,
          user_id: user.id || latest.user_id,
          email: user.email || latest.email || "",
          name: (user.user_metadata && user.user_metadata.name) || latest.name || "",
          access_token: res.json.access_token,
          refresh_token: res.json.refresh_token || token,
          expires_at: res.json.expires_at || Math.floor(Date.now() / 1000) + (res.json.expires_in || 3600)
        };
        saveSession(next);
        return next;
      }

      if (res.status === 400 || res.status === 401) {
        // Another tab may have refreshed while this request was in flight.
        const latest = readSession();
        if (latest && latest.refresh_token && latest.refresh_token !== token) {
          token = latest.refresh_token;
          continue;
        }
        if (latest && latest.expires_at && latest.expires_at - 60 > Math.floor(Date.now() / 1000)) return latest;
        clearSession();
        return null;
      }
      // A server or network problem is not a sign-out.
      return readSession() || current;
    }
    return readSession() || current;
  })().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

// Keep the saved session fresh while the app stays open, including an
// installed PWA window. It refreshes shortly before the access token expires.
let autoRefreshStarted = false;

export function startAutoRefresh() {
  if (autoRefreshStarted || typeof window === "undefined") return;
  autoRefreshStarted = true;
  const tick = () => {
    const current = readSession();
    if (!current || !current.refresh_token) return;
    const now = Math.floor(Date.now() / 1000);
    if (!current.expires_at || current.expires_at - now < 300) {
      refreshSession().catch(() => {});
    }
  };
  window.setInterval(tick, 30000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") tick();
  });
  window.addEventListener("online", tick);
  tick();
}

// A token for one REST call. Refreshes first when it is close to the end.
export async function getToken() {
  const session = await refreshSession();
  return session ? session.access_token : "";
}
