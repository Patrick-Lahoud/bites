// The You (account) tab. Loaded only when the account screen opens.

import { CATEGORIES } from "../course-meta.js?v=216";
import { currentAccount, signOut, deleteOwnAccount } from "../auth.js?v=216";
import { localProgress, purgeLocalData } from "../sync.js?v=216";
import { APP_BUILD } from "../brand.js?v=216";
import { replayTour } from "../tour.js?v=216";
import { playSound, primeSound } from "../sound.js?v=216";
import { initConsentControls } from "../consent.js?v=216";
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
} from "../app.js?v=216";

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

function downloadProgress(account) {
  const payload = {
    app: "Bytelette",
    build: APP_BUILD,
    exportedAt: new Date().toISOString(),
    account: {
      name: account.name || "",
      email: account.email || ""
    },
    progress: localProgress()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `bytelette-progress-${dateKey(new Date())}.json`;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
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
  const soundVolume = (() => {
    const value = Number(state.prefs && state.prefs.volume);
    return Number.isFinite(value) ? Math.max(0, Math.min(100, Math.round(value))) : 70;
  })();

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
          <button class="link account-retake" id="account-retake" type="button" data-no-sound>Retake placement</button>
          <a class="btn btn--soft btn--block account-friends" href="#/friends">Friends and profile</a>
          <button class="btn btn--danger btn--block" id="account-out" type="button" data-no-sound>Sign out</button>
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
          <button class="switch-row" id="sound-toggle" type="button" role="switch" aria-checked="${soundOn ? "true" : "false"}" data-no-sound>
            <span class="switch-text"><b>Sound effects</b><span>Soft sounds when you run code and finish lessons.</span></span>
            <span class="switch-track" aria-hidden="true"><span class="switch-dot"></span></span>
          </button>
          <div class="volume-row" id="sound-volume-row">
            <div class="volume-head">
              <label for="sound-volume"><b>Volume</b></label>
              <span class="volume-value" id="sound-volume-value" aria-live="polite">${soundVolume}%</span>
            </div>
            <div class="volume-controls">
              <input class="volume-range" id="sound-volume" type="range" min="0" max="100" step="5" value="${soundVolume}" aria-valuetext="${soundVolume}%" aria-label="Sound volume">
              <button class="btn btn--soft btn--sm volume-preview" id="sound-preview" type="button" data-no-sound${soundOn ? "" : " disabled"}>Preview</button>
            </div>
          </div>
          <p class="account-hint" id="sound-volume-hint">${soundOn ? "Tap Preview to hear the current level." : "Turn sound effects on to preview the level."}</p>
          <p class="account-hint">Saved with your account, so it follows you to other devices.</p>
          <button class="btn btn--soft btn--block account-tour" id="account-tour" type="button" data-no-sound>Replay the tour</button>
          <p class="account-hint">See the three first-run steps on the Path again.</p>
        </section>
        <section class="account-card account-data">
          <h2 class="account-sub">Your data</h2>
          <p class="account-hint">Read how Bytelette stores your progress in the <a href="privacy.html">privacy notice</a>, or read the <a href="terms.html">terms</a>.</p>
          <div class="consent-settings account-consent" data-consent-settings>
            <h3 class="consent-settings-title">Visit count settings</h3>
            <p class="account-hint" data-consent-status>Visit counts are off until you choose.</p>
            <div class="consent-actions">
              <button class="btn btn--soft consent-btn" type="button" data-consent-choice="granted">Allow visit counts</button>
              <button class="btn btn--soft consent-btn" type="button" data-consent-choice="denied">No thanks</button>
            </div>
            <p class="account-hint consent-dnt" data-consent-dnt hidden>Your browser sends Do Not Track, so visit counts stay off.</p>
            <p class="account-hint consent-no-cookies">Bytelette sets no cookies.</p>
          </div>
          <button class="btn btn--soft btn--block" id="account-export" type="button" data-no-sound>Export my progress</button>
          <button class="btn btn--danger btn--block" id="account-delete" type="button" data-no-sound aria-expanded="false" aria-controls="account-confirm">Delete my account</button>
          <p class="account-msg" id="account-msg" role="status" hidden></p>
          <div class="account-confirm" id="account-confirm" role="alertdialog" aria-labelledby="delete-confirm-title" aria-describedby="delete-confirm-text" hidden>
            <h3 id="delete-confirm-title">Delete your account?</h3>
            <p id="delete-confirm-text">This removes your login, your progress, and your daily history. It cannot be undone. Export your progress first if you want a copy.</p>
            <div class="account-confirm-actions">
              <button class="btn btn--danger" id="account-delete-yes" type="button" data-no-sound>Delete forever</button>
              <button class="btn btn--soft" id="account-delete-no" type="button" data-no-sound>Cancel</button>
            </div>
          </div>
        </section>
      </div>
    </section>`;

  initConsentControls(view);

  const msg = document.getElementById("account-msg");
  const showMsg = (text, bad = false) => {
    if (!msg) return;
    msg.textContent = text;
    msg.classList.toggle("is-bad", bad);
    msg.hidden = !text;
  };

  const soundToggle = document.getElementById("sound-toggle");
  const volumeRange = document.getElementById("sound-volume");
  const volumeValue = document.getElementById("sound-volume-value");
  const previewBtn = document.getElementById("sound-preview");
  const volumeHint = document.getElementById("sound-volume-hint");
  let soundOnState = soundOn;
  const clampVolume = (value) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 70;
  };
  const paintVolume = (value, save) => {
    const level = clampVolume(value);
    if (volumeValue) volumeValue.textContent = `${level}%`;
    if (volumeRange) {
      volumeRange.value = String(level);
      volumeRange.setAttribute("aria-valuetext", `${level}%`);
    }
    if (save) {
      state.prefs = { ...(state.prefs || {}), sound: soundOnState, volume: level, updatedAt: Date.now() };
      saveState();
    }
  };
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
      soundOnState = next;
      state.prefs = { ...(state.prefs || {}), sound: next, volume: clampVolume(state.prefs && state.prefs.volume), updatedAt: Date.now() };
      saveState();
      if (previewBtn) previewBtn.disabled = !next;
      if (volumeHint) {
        volumeHint.textContent = next ? "Tap Preview to hear the current level." : "Turn sound effects on to preview the level.";
      }
      if (next) {
        primeSound();
        playSound("switch");
      }
    });
  }
  if (volumeRange) {
    volumeRange.addEventListener("input", () => paintVolume(volumeRange.value, true));
    volumeRange.addEventListener("change", () => paintVolume(volumeRange.value, true));
  }
  if (previewBtn) {
    previewBtn.addEventListener("click", () => {
      if (!soundOnState) return;
      primeSound();
      playSound("preview");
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

  const tour = document.getElementById("account-tour");
  if (tour) {
    tour.addEventListener("click", () => {
      replayTour();
      if (location.hash !== "#/path") location.hash = "#/path";
    });
  }

  const exportBtn = document.getElementById("account-export");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      try {
        downloadProgress(account);
        playSound("correct");
        showMsg("Progress file downloaded.");
      } catch (err) {
        playSound("wrong");
        showMsg("Could not make the file. Try again.", true);
      }
    });
  }

  const deleteBtn = document.getElementById("account-delete");
  const confirmBox = document.getElementById("account-confirm");
  const deleteYes = document.getElementById("account-delete-yes");
  const deleteNo = document.getElementById("account-delete-no");
  let deleting = false;

  const closeConfirm = () => {
    if (!confirmBox || deleting) return;
    playSound("close");
    confirmBox.hidden = true;
    if (deleteBtn) {
      deleteBtn.hidden = false;
      deleteBtn.setAttribute("aria-expanded", "false");
      deleteBtn.focus({ preventScroll: true });
    }
  };

  if (deleteBtn && confirmBox) {
    deleteBtn.addEventListener("click", () => {
      playSound("open");
      showMsg("");
      confirmBox.hidden = false;
      deleteBtn.hidden = true;
      deleteBtn.setAttribute("aria-expanded", "true");
      if (deleteNo) deleteNo.focus({ preventScroll: true });
    });
  }
  if (deleteNo) deleteNo.addEventListener("click", closeConfirm);
  if (confirmBox) {
    confirmBox.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeConfirm();
      }
    });
  }
  if (deleteYes) {
    deleteYes.addEventListener("click", async () => {
      if (deleting) return;
      deleting = true;
      primeSound();
      playSound("guess");
      const previous = deleteYes.textContent;
      deleteYes.disabled = true;
      if (deleteNo) deleteNo.disabled = true;
      deleteYes.textContent = "Deleting…";
      showMsg("");
      let result;
      try {
        result = await deleteOwnAccount();
      } catch (err) {
        result = { ok: false, error: "Could not delete the account. Nothing was deleted. Try again." };
      }
      if (!result || !result.ok) {
        deleting = false;
        deleteYes.disabled = false;
        if (deleteNo) deleteNo.disabled = false;
        deleteYes.textContent = previous || "Delete forever";
        playSound("wrong");
        showMsg((result && result.error) || "Could not delete the account. Nothing was deleted. Try again.", true);
        return;
      }
      playSound("close");
      signOut();
      purgeLocalData();
      try {
        sessionStorage.removeItem("bytelette.lesson.view.v1");
      } catch (err) {
        /* nothing left to clear */
      }
      location.hash = "#/";
      location.reload();
    });
  }
  return null;
}
