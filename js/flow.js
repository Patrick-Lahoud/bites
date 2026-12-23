// The way in: choose account, sign in with an email and a password or a code,
// reset a password, or make an account in a few short slides.
// Accounts are real (Supabase). js/auth.js holds the calls; js/sync.js holds
// the progress merge.

import {
  createAccount,
  signIn,
  adoptSession,
  emailOk,
  passwordLine,
  passwordScore,
  requestEmailCode,
  verifyEmailCode,
  requestPasswordReset,
  verifyRecoveryCode,
  updatePassword,
  readRecoverySession,
  clearRecoverySession,
  takeResetNotice,
  resetNoticeText,
  takeNextPage
} from "./auth.js?v=227";
import { EMAIL_CODE_LIVE, EMAIL_CODE_MIN_LENGTH, EMAIL_CODE_MAX_LENGTH } from "./config.js?v=227";
import { bootSync, hasLocalProgress, savePlacement } from "./sync.js?v=227";
import { EXPERIENCE_OPTIONS } from "./placement.js?v=227";
import { brandMarkSvg } from "./brand.js?v=227";
import { trackEvent } from "./analytics.js?v=227";
import { burst } from "./motion.js?v=227";
import { playSound, primeSound } from "./sound.js?v=227";

const esc = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const SIGNIN_KEY = "bytelette.signin.v1";
const COOLDOWN_MS = 30 * 1000;

function readSignIn() {
  try {
    const raw = JSON.parse(sessionStorage.getItem(SIGNIN_KEY) || "null");
    if (!raw || typeof raw !== "object") return { email: "", sentAt: 0 };
    return {
      email: typeof raw.email === "string" ? raw.email : "",
      sentAt: Number(raw.sentAt) || 0
    };
  } catch {
    return { email: "", sentAt: 0 };
  }
}

function writeSignIn(next) {
  try {
    sessionStorage.setItem(SIGNIN_KEY, JSON.stringify(next));
  } catch {
    /* the current page still works; a reload asks for the email again */
  }
  return next;
}

function patchSignIn(patch) {
  return writeSignIn({ ...readSignIn(), ...patch });
}

function clearSignIn() {
  try {
    sessionStorage.removeItem(SIGNIN_KEY);
  } catch {
    /* nothing to clear */
  }
}

export function signInEmail() {
  return readSignIn().email || "";
}

const fieldOf = (input) => input.closest(".field");
const noteOf = (input) => fieldOf(input).querySelector(".field-note");

const SVG_CHECK =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 6.5"/></svg>';

const SVG_KEY =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8"/><path d="M16 7l2.5 2.5"/><path d="M13.5 9.5L16 12"/></svg>';

const SVG_MAIL =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>';

const BRAND = `<a class="brand" href="#/">
  <span class="brand-mark" aria-hidden="true">${brandMarkSvg("flow")}</span>
  <span class="brand-text">Bytelette</span>
</a>`;

function note(input, text, tone = "") {
  const holder = fieldOf(input);
  holder.classList.remove("is-bad", "is-good");
  if (tone) holder.classList.add(tone === "good" ? "is-good" : "is-bad");
  noteOf(input).textContent = text || "";
}

// Keep the field above the phone keyboard.
function keepVisible(input) {
  setTimeout(() => {
    input.scrollIntoView({ block: "center", behavior: "smooth" });
  }, 320);
}

// Fit the flow screens to the visible box while the phone keyboard is open.
// visualViewport gives the real visible height; 100dvh is the fallback.
(function watchFlowViewport() {
  const vv = typeof window !== "undefined" ? window.visualViewport : null;
  if (!vv || typeof vv.addEventListener !== "function") return;
  const root = document.documentElement;
  let full = Math.round(vv.height || window.innerHeight || 0);
  let raf = 0;
  const phone = () => window.matchMedia("(max-width: 640px)").matches;
  const typing = () => {
    const el = document.activeElement;
    return !!(el && el.closest && el.closest(".flow") && /^(INPUT|TEXTAREA)$/.test(el.tagName));
  };
  function sync() {
    raf = 0;
    if (!phone() || !typing()) {
      full = Math.round(vv.height || window.innerHeight || 0);
      root.classList.remove("flow-kbd");
      document.body.classList.remove("flow-kbd");
      return;
    }
    const height = Math.round(vv.height || window.innerHeight || 0);
    const top = Math.max(0, Math.round(vv.offsetTop || 0));
    if (!full || height > full) full = height;
    const open = height < full - 90 || height <= 520;
    root.style.setProperty("--flow-vvh", `${height}px`);
    root.style.setProperty("--flow-vv-top", `${top}px`);
    root.classList.toggle("flow-kbd", open);
    document.body.classList.toggle("flow-kbd", open);
    if (open) {
      window.requestAnimationFrame(() => {
        const el = document.activeElement;
        const card = el && el.closest && el.closest(".flow-card");
        const submit = card && card.querySelector(".form-submit");
        if (submit) submit.scrollIntoView({ block: "nearest" });
      });
    }
  }
  const schedule = () => {
    if (raf) return;
    raf = window.requestAnimationFrame(sync);
  };
  vv.addEventListener("resize", schedule);
  vv.addEventListener("scroll", schedule);
  window.addEventListener("resize", schedule);
  document.addEventListener("focusin", schedule);
  document.addEventListener("focusout", schedule);
})();

function pwStrength(input) {
  const line = passwordLine(input.value);
  const meter = fieldOf(input).querySelector(".pw-meter");
  if (meter) {
    const score = passwordScore(input.value);
    meter.querySelectorAll("i").forEach((bar, i) => bar.classList.toggle("on", i < Math.max(1, score) && !!input.value));
    meter.dataset.tone = line.tone;
  }
  note(input, line.text, line.tone === "bad" ? "bad" : line.tone === "good" ? "good" : "");
}

function shake(node) {
  node.classList.remove("is-shake");
  void node.offsetWidth;
  node.classList.add("is-shake");
}

function flowTop(backHref, backText = "← Back") {
  return `<div class="flow-top">
    ${BRAND}
    <a class="flow-back" href="${backHref}">${backText}</a>
  </div>`;
}

function emailChip(email) {
  return `<div class="email-chip">
    <span class="email-chip-mark" aria-hidden="true">@</span>
    <span class="email-chip-text"><span>Email</span><b>${esc(email)}</b></span>
    <a class="email-chip-change" href="#/login">Change</a>
  </div>`;
}

function showError(el, text) {
  if (!el) return;
  el.textContent = text || "";
  el.hidden = !text;
}

/* ---------- account choice ---------- */

export function renderChoice(host) {
  host.innerHTML = `
    <div class="flow">
      ${flowTop("#/", "← Back")}
      <div class="flow-wrap">
        <div class="flow-card flow-card--wide">
          <div class="flow-head">
            <h1 class="flow-title">Let's get you learning.</h1>
            <p class="flow-sub">Two ways in. Pick the one that fits.</p>
          </div>
          ${
            hasLocalProgress()
              ? '<p class="flow-keep">Your progress on this device comes with you.</p>'
              : ""
          }
          <div class="choice-cards">
            <a class="choice-card" href="#/login">
              <span class="choice-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8l-4 4 4 4"/><path d="M10 12h9"/><path d="M14 4H6a2 2 0 00-2 2v12a2 2 0 002 2h8"/></svg>
              </span>
              <span class="choice-text"><b>I have an account</b><span>Sign in with your email, a password, or a code.</span></span>
              <span class="choice-go" aria-hidden="true">→</span>
            </a>
            <a class="choice-card" href="#/join">
              <span class="choice-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
              </span>
              <span class="choice-text"><b>I'm new here</b><span>Make an account in ${hasLocalProgress() ? "three" : "four"} short steps.</span></span>
              <span class="choice-go" aria-hidden="true">→</span>
            </a>
          </div>
          <p class="flow-note">Free to use. No card, no install.</p>
        </div>
      </div>
    </div>`;

  return () => {};
}

/* ---------- sign in, step 1: email ---------- */

export function renderLoginEmail(host) {
  const draft = readSignIn();

  host.innerHTML = `
    <div class="flow">
      ${flowTop("#/start", "← Back")}
      <div class="flow-wrap">
        <form class="flow-card" id="login-email-form" novalidate>
          <div class="flow-head">
            <h1 class="flow-title">Welcome back.</h1>
            <p class="flow-sub">Type your email. Next, pick a password or a one-time code.</p>
          </div>

          <label class="field" data-field="email">
            <span class="field-label">Email</span>
            <input id="login-email" name="email" type="email" inputmode="email" autocomplete="email" spellcheck="false" enterkeyhint="next" value="${esc(draft.email)}" />
            <span class="field-note"></span>
          </label>

          <button class="btn btn--primary btn--lg form-submit" id="login-continue" type="submit">Continue</button>
          <p class="flow-switch">New here? <a href="#/join">Make an account</a></p>
          <p class="flow-switch">Forgot your password? <a href="#/reset-password">Reset it</a></p>
        </form>
      </div>
    </div>`;

  const form = host.querySelector("#login-email-form");
  const email = host.querySelector("#login-email");
  const button = host.querySelector("#login-continue");

  email.addEventListener("input", () => {
    if (!email.value) note(email, "");
    else if (!emailOk(email.value)) note(email, "That email does not look right.", "bad");
    else note(email, "", "good");
  });

  email.addEventListener("focus", () => keepVisible(email));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!emailOk(email.value)) {
      note(email, "That email does not look right.", "bad");
      email.focus();
      playSound("wrong");
      shake(form);
      return;
    }
    const clean = email.value.trim().toLowerCase();
    const old = readSignIn();
    writeSignIn({
      email: clean,
      sentAt: old.email === clean ? old.sentAt || 0 : 0
    });
    button.disabled = true;
    button.textContent = "One moment…";
    setTimeout(() => {
      location.hash = "#/login/choice";
    }, 140);
  });

  return () => {};
}

/* ---------- sign in, step 2: pick a way ---------- */

export function renderLoginChoice(host) {
  const draft = readSignIn();
  if (!emailOk(draft.email)) {
    location.hash = "#/login";
    return () => {};
  }
  const email = draft.email;

  host.innerHTML = `
    <div class="flow">
      ${flowTop("#/login", "← Change email")}
      <div class="flow-wrap">
        <div class="flow-card flow-card--wide">
          <div class="flow-head">
            <h1 class="flow-title">How do you want to sign in?</h1>
            <p class="flow-sub">Pick the way that suits you. We'll use this email.</p>
          </div>

          ${emailChip(email)}

          <div class="choice-cards">
            <a class="choice-card" href="#/login/password">
              <span class="choice-mark" aria-hidden="true">${SVG_KEY}</span>
              <span class="choice-text"><b>Use password</b><span>Type your password to sign in.</span></span>
              <span class="choice-go" aria-hidden="true">→</span>
            </a>
            <button class="choice-card choice-card--button" id="send-code" type="button">
              <span class="choice-mark" aria-hidden="true">${SVG_MAIL}</span>
              <span class="choice-text"><b>${EMAIL_CODE_LIVE ? "Email me a sign-in code" : "Email me a sign-in email"}</b><span>${EMAIL_CODE_LIVE ? "We'll send a code to your email." : "We'll email you a one-time sign-in message."}</span></span>
              <span class="choice-go" id="send-code-go" aria-hidden="true">→</span>
            </button>
          </div>

          <p class="form-error" id="send-error" role="alert" hidden></p>
          <p class="flow-switch"><a href="#/reset-password">Forgot password?</a></p>
          <p class="flow-note">The email works once and expires on its own.</p>
        </div>
      </div>
    </div>`;

  const card = host.querySelector(".flow-card");
  const send = host.querySelector("#send-code");
  const sendGo = host.querySelector("#send-code-go");
  const error = host.querySelector("#send-error");

  send.addEventListener("click", async () => {
    if (send.disabled) return;
    // A code was just sent to this email: keep the cooldown and go back to
    // the code screen instead of sending another email.
    const sent = readSignIn();
    if (sent.email === email && Date.now() - (sent.sentAt || 0) < COOLDOWN_MS) {
      playSound("nav");
      location.hash = "#/login/code";
      return;
    }
    primeSound();
    send.disabled = true;
    send.classList.add("is-busy");
    send.setAttribute("aria-busy", "true");
    sendGo.textContent = "…";
    showError(error, "");

    const result = await requestEmailCode(email);
    send.disabled = false;
    send.classList.remove("is-busy");
    send.removeAttribute("aria-busy");
    sendGo.textContent = "→";

    if (!result.ok) {
      showError(error, result.message || "We could not send a code right now. Try again.");
      playSound("wrong");
      shake(card);
      return;
    }

    patchSignIn({ email, sentAt: Date.now() });
    playSound("nav");
    location.hash = "#/login/code";
  });

  return () => {};
}

/* ---------- sign in, step 3: code from the email ---------- */

export function renderCodeLogin(host) {
  const draft = readSignIn();
  if (!emailOk(draft.email)) {
    location.hash = "#/login";
    return () => {};
  }
  if (!draft.sentAt) {
    location.hash = "#/login/choice";
    return () => {};
  }

  const email = draft.email;
  let sentAt = draft.sentAt;
  let cooldownUntil = sentAt + COOLDOWN_MS;
  let timer = 0;
  let busy = false;

  // Until the Supabase email template prints {{ .Token }}, the email holds a
  // sign-in link only. Then the copy must not say that a code was sent.
  const title = EMAIL_CODE_LIVE ? "Enter the code from the email." : "Check your email to sign in.";
  const sub = EMAIL_CODE_LIVE
    ? `We sent a code to <b>${esc(email)}</b>. Type it below to sign in.`
    : `We emailed <b>${esc(email)}</b>. If the email shows a code, type it below.`;
  const noticeText = EMAIL_CODE_LIVE
    ? `A code was sent to ${esc(email)}.`
    : `If the email has a sign-in link, opening it on this device also signs you in.`;
  const resendText = EMAIL_CODE_LIVE ? "Resend code" : "Resend email";

  host.innerHTML = `
    <div class="flow">
      ${flowTop("#/login/choice", "← Back")}
      <div class="flow-wrap">
        <div class="flow-card">
          <div class="flow-head">
            <h1 class="flow-title">${title}</h1>
            <p class="flow-sub">${sub}</p>
          </div>

          <p class="flow-notice" id="code-notice" role="status">${noticeText}</p>
          <p class="flow-status" id="code-status" role="status"></p>

          <form id="code-form" novalidate>
            <label class="field code-field" data-field="code">
              <span class="field-label">Code from the email</span>
              <input id="signin-code" class="code-input" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="${EMAIL_CODE_MAX_LENGTH}" placeholder="········" spellcheck="false" enterkeyhint="go" aria-label="Code from the sign-in email" />
              <span class="field-note" id="code-note">Numbers only. You can paste the whole code.</span>
            </label>
            <p class="form-error" id="code-error" role="alert" hidden></p>
            <button class="btn btn--primary btn--lg form-submit" id="code-submit" type="submit" disabled>Verify</button>
          </form>

          <div class="code-actions">
            <button class="btn btn--soft btn--block" id="resend-code" type="button"><span id="resend-label">${resendText}</span></button>
            <p class="flow-switch"><a href="#/reset-password">Forgot password?</a></p>
            <p class="flow-switch"><a href="#/login/choice" id="try-another">Try another way</a></p>
          </div>
        </div>
      </div>
    </div>`;

  const form = host.querySelector("#code-form");
  const input = host.querySelector("#signin-code");
  const submit = host.querySelector("#code-submit");
  const error = host.querySelector("#code-error");
  const notice = host.querySelector("#code-notice");
  const status = host.querySelector("#code-status");
  const resend = host.querySelector("#resend-code");
  const resendLabel = host.querySelector("#resend-label");

  function refreshSubmit() {
    submit.disabled =
      busy || input.value.length < EMAIL_CODE_MIN_LENGTH || input.value.length > EMAIL_CODE_MAX_LENGTH;
  }

  function tick() {
    const remaining = Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000));
    if (remaining > 0) {
      resend.disabled = true;
      resendLabel.textContent = `${resendText} in ${remaining}s`;
    } else {
      resend.disabled = false;
      resendLabel.textContent = resendText;
    }
  }

  function startCooldown(ms = COOLDOWN_MS) {
    cooldownUntil = Date.now() + ms;
    window.clearInterval(timer);
    tick();
    timer = window.setInterval(tick, 250);
  }

  input.addEventListener("input", () => {
    const clean = input.value.replace(/\D/g, "").slice(0, EMAIL_CODE_MAX_LENGTH);
    if (clean !== input.value) input.value = clean;
    fieldOf(input).classList.remove("is-bad");
    showError(error, "");
    refreshSubmit();
  });

  // The Verify button waits for the minimum code length. Enter with fewer
  // digits (or none) shows the normal note instead of doing nothing.
  input.addEventListener("keydown", (event) => {
    if (
      event.key !== "Enter" ||
      busy ||
      (input.value.length >= EMAIL_CODE_MIN_LENGTH && input.value.length <= EMAIL_CODE_MAX_LENGTH)
    )
      return;
    event.preventDefault();
    note(input, "Enter the code from the email.", "bad");
  });

  input.addEventListener("focus", () => {
    keepVisible(input);
    // With the keyboard open, keep the Verify button in view below the boxes.
    setTimeout(() => {
      if (host.isConnected) submit.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 520);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    primeSound();
    if (input.value.length < EMAIL_CODE_MIN_LENGTH || input.value.length > EMAIL_CODE_MAX_LENGTH) {
      playSound("wrong");
      note(input, "Enter the code from the email.", "bad");
      input.focus();
      return;
    }

    busy = true;
    refreshSubmit();
    submit.textContent = "Checking…";
    showError(error, "");
    note(input, "", "");

    const result = await verifyEmailCode({ email, code: input.value, sentAt });
    busy = false;
    if (result.ok) {
      submit.textContent = "You're in";
      playSound("signin");
      clearSignIn();
      await bootSync();
      setTimeout(() => {
        location.hash = takeNextPage() || "#/path";
      }, 260);
      return;
    }

    submit.textContent = "Verify";
    refreshSubmit();
    showError(error, result.message);
    note(input, "", "");
    if (result.code === "wrong" || result.code === "expired") {
      fieldOf(input).classList.add("is-bad");
    }
    playSound("wrong");
      shake(form);
    input.focus();
    input.select();
  });

  resend.addEventListener("click", async () => {
    if (resend.disabled || busy) return;
    primeSound();
    resend.disabled = true;
    resendLabel.textContent = "Sending…";
    showError(error, "");
    status.textContent = "";

    const result = await requestEmailCode(email);
    if (result.ok) {
      sentAt = Date.now();
      patchSignIn({ email, sentAt });
      input.value = "";
      fieldOf(input).classList.remove("is-bad");
      refreshSubmit();
      notice.innerHTML = noticeText;
      status.textContent = EMAIL_CODE_LIVE
        ? `A new code was sent to ${email}. The old code no longer works.`
        : "A new sign-in email is on its way. The old code no longer works.";
      startCooldown(COOLDOWN_MS);
      input.focus();
      return;
    }

    tick();
    showError(
      error,
      result.message || (EMAIL_CODE_LIVE ? "We could not send a code right now. Try again." : "We could not send a sign-in email right now. Try again.")
    );
    playSound("wrong");
      shake(form);
    if (result.rateLimited) startCooldown(COOLDOWN_MS);
  });

  window.clearInterval(timer);
  tick();
  if (cooldownUntil > Date.now()) {
    timer = window.setInterval(tick, 250);
  }
  setTimeout(() => {
    if (host.isConnected && !input.value) input.focus();
  }, 220);

  return () => {
    window.clearInterval(timer);
  };
}

/* ---------- password sign in and forgot password ---------- */

export function renderPasswordLogin(host) {
  const draft = readSignIn();
  if (!emailOk(draft.email)) {
    location.hash = "#/login";
    return () => {};
  }
  const email = draft.email;

  host.innerHTML = `
    <div class="flow">
      ${flowTop("#/login/choice", "← Back")}
      <div class="flow-wrap">
        <div class="flow-card">
          <div class="flow-head">
            <h1 class="flow-title">Type your password.</h1>
            <p class="flow-sub">Sign in with your email and password.</p>
          </div>

          ${emailChip(email)}

          <form id="password-form" novalidate>
            <label class="field" data-field="password">
              <span class="field-label">Password</span>
              <span class="pw-row">
                <input id="login-password" name="password" type="password" autocomplete="current-password" enterkeyhint="go" />
                <button class="pw-toggle" type="button" aria-label="Show password">Show</button>
              </span>
              <span class="field-note"></span>
            </label>

            <p class="form-error" id="password-error" role="alert" hidden></p>
            <button class="btn btn--primary btn--lg form-submit" id="password-submit" type="submit">Sign in</button>
          </form>

          <div class="forgot-row">
            <button class="btn btn--soft btn--block" id="forgot-password" type="button">Forgot password?</button>
          </div>

          <p class="flow-switch">Want a code instead? <a href="#/login/choice">Use another way</a></p>
        </div>
      </div>
    </div>`;

  const form = host.querySelector("#password-form");
  const password = host.querySelector("#login-password");
  const error = host.querySelector("#password-error");
  const toggle = host.querySelector(".pw-toggle");
  const submit = host.querySelector("#password-submit");
  const forgot = host.querySelector("#forgot-password");

  toggle.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.textContent = show ? "Hide" : "Show";
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    password.focus();
  });

  password.addEventListener("focus", () => keepVisible(password));
  password.addEventListener("input", () => {
    showError(error, "");
    if (password.value) note(password, "", "");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    primeSound();
    showError(error, "");
    if (!password.value) {
      note(password, "Type your password.", "bad");
      password.focus();
      playSound("wrong");
      shake(form);
      return;
    }

    submit.disabled = true;
    submit.textContent = "Checking…";

    const result = await signIn({ email, password: password.value });
    submit.disabled = false;
    submit.textContent = "Sign in";

    if (!result.ok) {
      // One message only: the error box under the form.
      fieldOf(password).classList.add("is-bad");
      showError(error, result.message);
      playSound("wrong");
      shake(form);
      password.focus();
      return;
    }

    playSound("signin");
    clearSignIn();
    await bootSync();
    setTimeout(() => {
      location.hash = takeNextPage() || "#/path";
    }, 260);
  });

  forgot.addEventListener("click", () => {
    if (emailOk(email)) patchSignIn({ email });
    location.hash = "#/reset-password";
  });

  return () => {};
}

/* ---------- reset password: email, code, new password, done ---------- */

export function renderResetPassword(host) {
  let recovery = readRecoverySession();
  let notice = resetNoticeText(takeResetNotice());
  let email = (recovery && recovery.email) || readSignIn().email || "";
  let sentAt = readSignIn().email === email ? readSignIn().sentAt || 0 : 0;
  let signedInEmail = "";
  let busy = false;
  let step = recovery ? "password" : "email";

  function shell(backHref, backText, content) {
    return `<div class="flow">
      ${flowTop(backHref, backText)}
      <div class="flow-wrap">${content}</div>
    </div>`;
  }

  function renderEmail() {
    host.innerHTML = shell("#/login", "← Back to sign in", `
      <form class="flow-card" id="reset-email-form" novalidate>
        <div class="flow-head">
          <h1 class="flow-title">Reset your password.</h1>
          <p class="flow-sub">Type your email. We'll send you a reset email with a link to choose a new password.</p>
        </div>
        ${notice ? `<p class="form-error" id="reset-notice" role="alert">${esc(notice)}</p>` : ""}
        <label class="field" data-field="email">
          <span class="field-label">Email</span>
          <input id="reset-email" name="email" type="email" inputmode="email" autocomplete="email" spellcheck="false" enterkeyhint="next" value="${esc(email)}" />
          <span class="field-note"></span>
        </label>
        <p class="form-error" id="reset-email-error" role="alert" hidden></p>
        <button class="btn btn--primary btn--lg form-submit" id="reset-send" type="submit">Send reset email</button>
        <div class="forgot-row">
          <button class="btn btn--soft btn--block" id="reset-have-code" type="button">I have a code</button>
        </div>
        <p class="flow-switch">Remembered it? <a href="#/login">Back to sign in</a></p>
      </form>`);

    const form = host.querySelector("#reset-email-form");
    const input = host.querySelector("#reset-email");
    const error = host.querySelector("#reset-email-error");
    const send = host.querySelector("#reset-send");
    const haveCode = host.querySelector("#reset-have-code");

    input.addEventListener("input", () => {
      showError(error, "");
      if (!input.value) note(input, "", "");
      else if (!emailOk(input.value)) note(input, "That email does not look right.", "bad");
      else note(input, "", "good");
    });
    input.addEventListener("focus", () => keepVisible(input));

    function validEmail() {
      if (!emailOk(input.value)) {
        // One message only: the field note under the email box.
        note(input, "That email does not look right.", "bad");
        input.focus();
        playSound("wrong");
      shake(form);
        return "";
      }
      return input.value.trim().toLowerCase();
    }

    haveCode.addEventListener("click", () => {
      if (busy) return;
      const clean = validEmail();
      if (!clean) return;
      email = clean;
      notice = "";
      step = "code";
      render();
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (busy) return;
      primeSound();
      const clean = validEmail();
      if (!clean) return;
      email = clean;
      showError(error, "");
      busy = true;
      send.disabled = true;
      send.textContent = "Sending…";
      const result = await requestPasswordReset(email);
      busy = false;
      send.disabled = false;
      send.textContent = "Send reset email";
      if (!result.ok) {
        showError(error, result.message || "We could not send a reset email right now. Try again.");
        playSound("wrong");
      shake(form);
        return;
      }
      sentAt = Date.now();
      patchSignIn({ email, sentAt });
      playSound("nav");
      notice = "";
      step = "code";
      render();
    });

    setTimeout(() => {
      if (host.isConnected && !input.value) input.focus();
    }, 220);
  }

  function renderCode() {
    host.innerHTML = shell("#/reset-password", "← Change email", `
      <div class="flow-card">
        <div class="flow-head">
          <h1 class="flow-title">Check your email.</h1>
          <p class="flow-sub">If an account exists for <b>${esc(email)}</b>, a reset email is on its way. Open the link in the email to choose a new password.</p>
        </div>
        <p class="flow-notice"><b>Have a code in the email?</b><span>If your email shows a code, type it below. If it only has a link, open the link instead.</span></p>
        <form id="reset-code-form" novalidate>
          <label class="field code-field" data-field="code">
            <span class="field-label">Code from the email</span>
            <input id="reset-code" class="code-input" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="${EMAIL_CODE_MAX_LENGTH}" placeholder="········" spellcheck="false" enterkeyhint="go" aria-label="Code from the reset email" />
            <span class="field-note">Only if your email includes a code.</span>
          </label>
          <p class="form-error" id="reset-code-error" role="alert" hidden></p>
          <button class="btn btn--primary btn--lg form-submit" id="reset-code-submit" type="submit" disabled>Use code</button>
        </form>
        <div class="code-actions">
          <button class="btn btn--soft btn--block" id="reset-resend" type="button">Send a new reset email</button>
          <p class="flow-status" id="reset-resend-status" role="status"></p>
          <p class="flow-switch"><a href="#/login" id="reset-code-back">Back to sign in</a></p>
        </div>
      </div>`);

    const topBack = host.querySelector(".flow-back");
    const form = host.querySelector("#reset-code-form");
    const input = host.querySelector("#reset-code");
    const submit = host.querySelector("#reset-code-submit");
    const error = host.querySelector("#reset-code-error");
    const resend = host.querySelector("#reset-resend");
    const status = host.querySelector("#reset-resend-status");

    if (topBack) {
      topBack.addEventListener("click", (event) => {
        event.preventDefault();
        step = "email";
        render();
      });
    }

    function refresh() {
      submit.disabled =
        input.value.length < EMAIL_CODE_MIN_LENGTH || input.value.length > EMAIL_CODE_MAX_LENGTH || busy;
    }
    input.addEventListener("input", () => {
      const clean = input.value.replace(/\D/g, "").slice(0, EMAIL_CODE_MAX_LENGTH);
      if (clean !== input.value) input.value = clean;
      note(input, "", "");
      showError(error, "");
      refresh();
    });
    input.addEventListener("focus", () => keepVisible(input));

    input.addEventListener("keydown", (event) => {
      if (
        event.key !== "Enter" ||
        busy ||
        (input.value.length >= EMAIL_CODE_MIN_LENGTH && input.value.length <= EMAIL_CODE_MAX_LENGTH)
      )
        return;
      event.preventDefault();
      note(input, "Enter the code from the email.", "bad");
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (
        busy ||
        input.value.length < EMAIL_CODE_MIN_LENGTH ||
        input.value.length > EMAIL_CODE_MAX_LENGTH
      )
        return;
      primeSound();
      busy = true;
      refresh();
      submit.textContent = "Checking…";
      showError(error, "");
      const result = await verifyRecoveryCode({ email, code: input.value, sentAt });
      busy = false;
      submit.textContent = "Use code";
      refresh();
      if (result.ok) {
        recovery = result.session || readRecoverySession();
        playSound("correct");
        notice = "";
        step = "password";
        render();
        return;
      }
      showError(error, result.message || "That code is wrong or has expired. Try again.");
      if (result.code || result.field === "code") fieldOf(input).classList.add("is-bad");
      playSound("wrong");
      shake(form);
      input.focus();
      input.select();
    });

    resend.addEventListener("click", async () => {
      if (resend.disabled || busy) return;
      primeSound();
      resend.disabled = true;
      resend.textContent = "Sending…";
      status.textContent = "";
      showError(error, "");
      const result = await requestPasswordReset(email);
      resend.disabled = false;
      resend.textContent = "Send a new reset email";
      if (!result.ok) {
        showError(error, result.message || "We could not send a reset email right now. Try again.");
        playSound("wrong");
      shake(form);
        return;
      }
      sentAt = Date.now();
      patchSignIn({ email, sentAt });
      input.value = "";
      note(input, "", "");
      refresh();
      status.textContent = "A new reset email is on its way.";
      input.focus();
    });

    setTimeout(() => {
      if (host.isConnected && !input.value) input.focus();
    }, 220);
  }

  function renderPassword() {
    host.innerHTML = shell("#/login", "← Back to sign in", `
      <form class="flow-card" id="reset-form" novalidate>
        <div class="flow-head">
          <h1 class="flow-title">Set a new password.</h1>
          <p class="flow-sub">${recovery && recovery.email ? `For <b>${esc(recovery.email)}</b>. ` : ""}Eight characters or more. You can show it as you type.</p>
        </div>
        <label class="field" data-field="password">
          <span class="field-label">New password</span>
          <span class="pw-row">
            <input id="reset-password" name="password" type="password" autocomplete="new-password" enterkeyhint="go" />
            <button class="pw-toggle" type="button" aria-label="Show password">Show</button>
          </span>
          <span class="pw-meter" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="field-note"></span>
        </label>
        <p class="form-error" id="reset-error" role="alert" hidden></p>
        <button class="btn btn--primary btn--lg form-submit" id="reset-submit" type="submit">Save new password</button>
        <p class="flow-switch"><a href="#/reset-password" id="reset-start-over">Start over</a></p>
      </form>`);

    const form = host.querySelector("#reset-form");
    const password = host.querySelector("#reset-password");
    const toggle = host.querySelector(".pw-toggle");
    const error = host.querySelector("#reset-error");
    const submit = host.querySelector("#reset-submit");
    const startOver = host.querySelector("#reset-start-over");

    startOver.addEventListener("click", (event) => {
      event.preventDefault();
      clearRecoverySession();
      recovery = null;
      notice = "";
      step = "email";
      render();
    });

    toggle.addEventListener("click", () => {
      const show = password.type === "password";
      password.type = show ? "text" : "password";
      toggle.textContent = show ? "Hide" : "Show";
      toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
      password.focus();
    });

    password.addEventListener("focus", () => keepVisible(password));
    password.addEventListener("input", () => {
      pwStrength(password);
      showError(error, "");
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (busy) return;
      showError(error, "");
      if (password.value.length < 8) {
        note(password, "Eight characters or more.", "bad");
        password.focus();
        playSound("wrong");
      shake(form);
        return;
      }

      primeSound();
      busy = true;
      submit.disabled = true;
      submit.textContent = "Saving…";
      const newPassword = password.value;
      const tokens = {
        access_token: recovery.access_token,
        refresh_token: recovery.refresh_token,
        expires_at: recovery.expires_at
      };
      const result = await updatePassword({ accessToken: recovery.access_token, password: newPassword });

      if (!result.ok) {
        busy = false;
        submit.disabled = false;
        submit.textContent = "Save new password";
        if (result.expired) {
          clearRecoverySession();
          recovery = null;
          notice = "That reset link has expired or was already used. Send a new reset email below.";
          step = "email";
          render();
          return;
        }
        showError(error, result.message);
        if (result.field === "password") fieldOf(password).classList.add("is-bad");
        playSound("wrong");
      shake(form);
        password.focus();
        return;
      }

      const emailValue = recovery.email || email || "";
      clearRecoverySession();
      let signedIn = false;
      const login = await signIn({ email: emailValue, password: newPassword });
      if (login.ok) signedIn = true;
      else if (adoptSession(tokens)) signedIn = true;

      if (!signedIn) {
        busy = false;
        submit.disabled = false;
        submit.textContent = "Save new password";
        patchSignIn({ email: emailValue, sentAt: 0 });
        showError(error, "Your password changed, but we could not sign you in. Sign in with your new password.");
        playSound("wrong");
      shake(form);
        return;
      }

      playSound("signin");
      clearSignIn();
      await bootSync();
      signedInEmail = emailValue;
      recovery = null;
      notice = "";
      step = "done";
      render();
    });
  }

  function renderDone() {
    host.innerHTML = `<div class="flow flow--done">
      ${flowTop("#/path", "Go to your Path")}
      <div class="flow-wrap flow-wrap--done">
        <div class="join-done-screen">
          <div class="join-done">
            <div class="done-badge" aria-hidden="true">${SVG_CHECK}</div>
            <p class="done-kicker">All set</p>
            <h1 class="flow-title">Password changed.</h1>
            <p class="flow-sub">${signedInEmail ? `For <b>${esc(signedInEmail)}</b>. ` : ""}You're signed in with your new password.</p>
            <a class="btn btn--primary btn--lg" href="#/path">Start learning</a>
          </div>
        </div>
      </div>
    </div>`;
    burst(window.innerWidth / 2, Math.max(150, window.innerHeight * 0.3), 72);
  }

  function render() {
    if (!recovery && step === "password") step = "email";
    if (step === "code") renderCode();
    else if (step === "password") renderPassword();
    else if (step === "done") renderDone();
    else renderEmail();
  }

  render();
  return () => {};
}

/* ---------- create account, one slide at a time ---------- */

export function renderJoin(host) {
  const hasProgress = hasLocalProgress();
  const STEPS = hasProgress
    ? { name: 0, email: 1, password: 2, done: 3, total: 3 }
    : { name: 0, experience: 1, email: 2, password: 3, done: 4, total: 4 };
  const draft = { name: "", email: "", password: "", experience: null, step: 0 };
  let timer = 0;

  host.innerHTML = `
    <div class="flow">
      ${flowTop("#/start", "← Back")}
      <div class="flow-wrap"><div id="join-stage"></div></div>
    </div>`;

  const stage = host.querySelector("#join-stage");

  function steps(index) {
    return `<div class="join-steps" aria-hidden="true">${Array.from(
      { length: STEPS.total },
      (_, i) => `<i class="${i < index ? "done" : i === index ? "on" : ""}"></i>`
    ).join("")}</div>`;
  }

  function go(next, dir = "fwd") {
    window.clearTimeout(timer);
    if (next < 0) {
      location.hash = "#/start";
      return;
    }
    const previousStep = draft.step;
    draft.step = next;
    if (previousStep !== next) playSound("nav");
    render(dir);
  }

  function render(dir) {
    if (draft.step === STEPS.done) {
      stage.innerHTML = `<div class="join-done-screen">${body()}</div>`;
      wire();
      const placement = !hasProgress && draft.experience && draft.experience !== "skip";
      burst(window.innerWidth / 2, Math.max(150, window.innerHeight * 0.3), 96);
      timer = window.setTimeout(() => {
        location.hash = placement ? "#/placement/run" : takeNextPage() || "#/path";
      }, 1600);
      return;
    }

    stage.innerHTML = `
      <div class="join-card ${dir === "back" ? "slide-back" : ""}">
        <div class="join-head">
          ${steps(draft.step)}
          <span class="step-count">Step ${draft.step + 1} of ${STEPS.total}</span>
        </div>
        <div class="join-panel">
          <div class="join-body">${body()}</div>
          ${draft.step < STEPS.done ? nav() : ""}
          <p class="join-legal">By creating an account you agree to the <a href="terms.html" target="_blank" rel="noopener">Terms</a> and the <a href="privacy.html" target="_blank" rel="noopener">Privacy notice</a>.</p>
        </div>
      </div>`;

    wire();

    if (draft.step === STEPS.email && draft.emailError) {
      const input = stage.querySelector("#join-email");
      if (input) note(input, draft.emailError, "bad");
    }
  }

  function body() {
    if (draft.step === STEPS.name) {
      return `
        <form class="slide-form" novalidate>
          <div class="flow-head">
            <h1 class="flow-title">What should we call you?</h1>
            <p class="flow-sub">A first name is enough.</p>
          </div>
          <label class="field" data-field="name">
            <span class="field-label">Your name</span>
            <input id="join-name" name="name" type="text" autocomplete="given-name" enterkeyhint="next" value="${esc(draft.name)}" />
            <span class="field-note"></span>
          </label>
        </form>`;
    }
    if (!hasProgress && draft.step === STEPS.experience) {
      return `
        <div class="flow-head">
          <h1 class="flow-title">How much Python do you know?</h1>
          <p class="flow-sub">Pick the closest one. We'll find your spot with a few short tasks.</p>
        </div>
        <div class="choice-cards">
          ${EXPERIENCE_OPTIONS.map(
            (opt) => `
            <button class="choice-card experience-card" type="button" data-experience="${opt.id}">
              <span class="choice-text"><b>${esc(opt.label)}</b><span>${esc(opt.note)}</span></span>
              <span class="choice-go" aria-hidden="true">→</span>
            </button>`
          ).join("")}
        </div>
        <button class="link experience-skip" type="button" data-skip-experience>Skip, start at the beginning</button>`;
    }
    if (draft.step === STEPS.email) {
      return `
        <form class="slide-form" novalidate>
          <div class="flow-head">
            <h1 class="flow-title">Where should we save your progress?</h1>
            <p class="flow-sub">Use an email you check. It is your way back in.</p>
          </div>
          <label class="field" data-field="email">
            <span class="field-label">Email</span>
            <input id="join-email" name="email" type="email" inputmode="email" autocomplete="email" spellcheck="false" enterkeyhint="next" value="${esc(draft.email)}" />
            <span class="field-note"></span>
          </label>
        </form>`;
    }
    if (draft.step === STEPS.password) {
      return `
        <form class="slide-form" novalidate>
          <div class="flow-head">
            <h1 class="flow-title">Pick a password.</h1>
            <p class="flow-sub">Eight characters or more. You can show it as you type.</p>
          </div>
          <label class="field" data-field="password">
            <span class="field-label">Password</span>
            <span class="pw-row">
              <input id="join-password" name="password" type="password" autocomplete="new-password" enterkeyhint="go" value="${esc(draft.password)}" />
              <button class="pw-toggle" type="button" aria-label="Show password">Show</button>
            </span>
            <span class="pw-meter" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="field-note"></span>
          </label>
        </form>`;
    }
    const placement = !hasProgress && draft.experience && draft.experience !== "skip";
    return `
      <div class="join-done">
        <div class="done-badge" aria-hidden="true">${SVG_CHECK}</div>
        <p class="done-kicker">Account ready</p>
        <h1 class="flow-title">You're in, ${esc(draft.name.split(" ")[0] || "friend")}.</h1>
        <p class="flow-sub">${placement ? "Let's find your spot." : "Lesson one is waiting."}</p>
        <a class="btn btn--primary btn--lg" href="${placement ? "#/placement/run" : "#/path"}">${placement ? "Start placement" : "Start learning"}</a>
      </div>`;
  }

  function nav() {
    const choose = !hasProgress && draft.step === STEPS.experience;
    return `
      <div class="join-nav">
        <button class="join-back" type="button" data-back ${draft.step === 0 ? "hidden" : ""}>Back</button>
        ${choose ? "" : '<button class="btn btn--primary join-next" type="button" data-next>Next</button>'}
      </div>`;
  }

  function wire() {
    const nameInput = stage.querySelector("#join-name");
    const emailInput = stage.querySelector("#join-email");
    const pwInput = stage.querySelector("#join-password");
    const form = stage.querySelector(".slide-form");

    stage.querySelectorAll("[data-next]").forEach((button) => {
      button.addEventListener("click", () => advance());
    });
    const backBtn = stage.querySelector("[data-back]");
    if (backBtn) {
      backBtn.addEventListener("click", () => go(draft.step - 1, "back"));
    }

    stage.querySelectorAll("[data-experience]").forEach((button) => {
      button.addEventListener("click", () => {
        draft.experience = button.dataset.experience;
        advance();
      });
    });
    const skipBtn = stage.querySelector("[data-skip-experience]");
    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        draft.experience = "skip";
        advance();
      });
    }

    if (nameInput) {
      nameInput.addEventListener("focus", () => keepVisible(nameInput));
      nameInput.addEventListener("input", () => {
        draft.name = nameInput.value;
        const good = draft.name.trim().length >= 2;
        if (!draft.name.trim()) note(nameInput, "");
        else if (!good) note(nameInput, "Two letters or more, please.", "bad");
        else note(nameInput, "", "good");
      });
    }

    if (emailInput) {
      emailInput.addEventListener("focus", () => keepVisible(emailInput));
      emailInput.addEventListener("input", () => {
        draft.email = emailInput.value;
        draft.emailError = "";
        if (!draft.email) note(emailInput, "");
        else if (!emailOk(draft.email)) note(emailInput, "That email does not look right.", "bad");
        else note(emailInput, "", "good");
      });
    }

    if (pwInput) {
      pwInput.addEventListener("focus", () => keepVisible(pwInput));
      pwInput.addEventListener("input", () => {
        draft.password = pwInput.value;
        pwStrength(pwInput);
      });
      const toggle = stage.querySelector(".pw-toggle");
      toggle.addEventListener("click", () => {
        const show = pwInput.type === "password";
        pwInput.type = show ? "text" : "password";
        toggle.textContent = show ? "Hide" : "Show";
        toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
        pwInput.focus();
      });
    }

    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        advance();
      });
    }

    const focus = nameInput || emailInput || pwInput;
    if (focus && draft.step > 0 && draft.step < STEPS.done) {
      setTimeout(() => focus.focus(), 260);
    }
  }

  async function advance() {
    if (draft.step === STEPS.name) {
      const input = stage.querySelector("#join-name");
      if (draft.name.trim().length < 2) {
        note(input, "Two letters or more, please.", "bad");
        input.focus();
        return;
      }
      go(hasProgress ? STEPS.email : STEPS.experience);
      return;
    }
    if (!hasProgress && draft.step === STEPS.experience) {
      if (!draft.experience) return;
      go(STEPS.email);
      return;
    }
    if (draft.step === STEPS.email) {
      const input = stage.querySelector("#join-email");
      if (!emailOk(draft.email)) {
        note(input, "That email does not look right.", "bad");
        input.focus();
        return;
      }
      go(STEPS.password);
      return;
    }
    if (draft.step === STEPS.password) {
      const input = stage.querySelector("#join-password");
      if (draft.password.length < 8) {
        note(input, "Eight characters or more.", "bad");
        input.focus();
        return;
      }
      const button = stage.querySelector(".join-next");
      if (button) {
        button.disabled = true;
        button.textContent = "Saving…";
      }
      primeSound();
      const result = await createAccount({ name: draft.name, email: draft.email, password: draft.password });
      if (!result.ok) {
        playSound("wrong");
        if (button) {
          button.disabled = false;
          button.textContent = "Next";
        }
        // The email problem belongs on the email slide, not on this one.
        if (result.field === "email") {
          draft.emailError = result.message;
          go(STEPS.email, "back");
          return;
        }
        const target = stage.querySelector(`[data-field="${result.field}"] input`);
        if (target) {
          note(target, result.message, "bad");
          target.focus();
        }
        return;
      }
      draft.name = result.name || draft.name;
      trackEvent("signup_complete");
      playSound("signin");
      // Keep the progress already on this device with the new account.
      await bootSync();
      if (!hasProgress) {
        const chosen = draft.experience && draft.experience !== "skip";
        savePlacement({
          experience: chosen ? draft.experience : "skip",
          placed: 1,
          updatedAt: Date.now(),
          done: !chosen
        });
      }
      go(STEPS.done);
    }
  }

  render();
  return () => {
    window.clearTimeout(timer);
  };
}
