// The You (account) tab. Loaded only when the account screen opens.

import { CATEGORIES } from "../course-meta.js?v=205";
import { currentAccount, signOut } from "../auth.js?v=205";
import { playSound, primeSound } from "../sound.js?v=205";
import {
  view,
  state,
  saveState,
  dateKey,
  currentStreak,
  categoryComplete,
  doneLessons,
  setActive,
  isCurrent,
  esc
} from "../app.js?v=205";

// Seven small bars, one per day.
function weekRow() {
  const letters = ["S", "M", "T", "W", "T", "F", "S"];
  const today = new Date();
  const todayKey = dateKey(today);
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = dateKey(d);
    const on = state.days.includes(key) || (key === todayKey && state.lastActive === key);
    days.push(`<span class="week-day${on ? " on" : ""}"><i></i>${letters[d.getDay()]}</span>`);
  }
  return `<div class="week" role="img" aria-label="The last seven days">${days.join("")}</div>`;
}

export async function render(hash, token) {
  setActive(null);
  const lessons = await doneLessons();
  if (!isCurrent(token)) return null;

  const account = currentAccount() || {};
  const name = account.name || "You";
  const email = account.email || "";
  const initial = (account.name || account.email || "?").trim().charAt(0).toUpperCase() || "?";
  const streak = currentStreak();
  const completeCount = CATEGORIES.filter(categoryComplete).length;
  const soundOn = !(state.prefs && state.prefs.sound === false);

  view.innerHTML = `
    <section class="screen account-screen">
      <header class="screen-head">
        <h1 class="page-title">Account</h1>
        <p class="page-lead">Your progress is saved on this device and with your account.</p>
      </header>
      <div class="account-grid">
        <section class="account-card">
          <div class="avatar" aria-hidden="true">${esc(initial)}</div>
          <h2 class="account-name">${esc(name)}</h2>
          <p class="account-mail">${esc(email)}</p>
          ${state.placement && state.placement.done && state.placement.placed ? `<p class="account-placement">Placed at Unit ${state.placement.placed}: ${esc(CATEGORIES[state.placement.placed - 1].name)}</p>` : ""}
          <button class="link account-retake" id="account-retake" type="button">Retake placement</button>
          <a class="btn btn--soft btn--block account-friends" href="#/friends">Friends and profile</a>
          <button class="btn btn--danger btn--block" id="account-out" type="button">Sign out</button>
        </section>
        <section class="account-card">
          <div class="stat-row">
            <div class="stat-tile"><b>${lessons}</b><span>${lessons === 1 ? "lesson" : "lessons"} done</span></div>
            <div class="stat-tile"><b>${streak}</b><span>day streak</span></div>
            <div class="stat-tile"><b>${completeCount}</b><span>${completeCount === 1 ? "unit complete" : "units complete"}</span></div>
          </div>
          <h2 class="account-sub">This week</h2>
          ${weekRow()}
        </section>
        <section class="account-card account-prefs">
          <h2 class="account-sub">Preferences</h2>
          <button class="switch-row" id="sound-toggle" type="button" role="switch" aria-checked="${soundOn ? "true" : "false"}">
            <span class="switch-text"><b>Sound effects</b><span>Soft sounds when you run code and finish lessons.</span></span>
            <span class="switch-track" aria-hidden="true"><span class="switch-dot"></span></span>
          </button>
          <p class="account-hint">Saved with your account, so it follows you to other devices.</p>
        </section>
      </div>
    </section>`;

  const soundToggle = document.getElementById("sound-toggle");
  if (soundToggle) {
    soundToggle.addEventListener("click", () => {
      const next = soundToggle.getAttribute("aria-checked") !== "true";
      // Turning sound off still gives one last soft click before the switch
      // shuts the audio off; turning it on confirms with a rounded switch tone.
      if (!next) {
        primeSound();
        playSound("tap");
      }
      soundToggle.setAttribute("aria-checked", next ? "true" : "false");
      state.prefs = { sound: next, updatedAt: Date.now() };
      saveState();
      if (next) {
        primeSound();
        playSound("switch");
      }
    });
  }

  const out = document.getElementById("account-out");
  if (out) {
    out.addEventListener("click", () => {
      primeSound();
      playSound("close");
      signOut();
      location.hash = "#/";
    });
  }
  const retake = document.getElementById("account-retake");
  if (retake) {
    retake.addEventListener("click", () => {
      state.placement = { experience: null, placed: 1, updatedAt: Date.now(), done: false };
      saveState();
      location.hash = "#/placement";
    });
  }
  return null;
}
