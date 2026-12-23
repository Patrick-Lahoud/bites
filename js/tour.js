// First-run tour (B-055). A short card that waits for real actions:
// finishing the first slide, answering the first challenge and opening the
// reference sheet. There is no Next button; the learner moves at their own
// pace, can skip the tour, and can replay it from Account.
// One record per account lives in localStorage `bytelette.tour.v1` (v: 2).
// Returning learners and old v1 records never see the tour again.

import { sessionUser } from "./session.js?v=222";
import { playSound } from "./sound.js?v=222";

const TOUR_KEY = "bytelette.tour.v1";
const STORE_KEY = "bytelette.v2";
const TOUR_VERSION = 2;
export const TOUR_STEPS = [
  {
    action: "slide-done",
    title: "Finish the first slide",
    text: "Open the first lesson from Path. Read the slide, then tap Next."
  },
  {
    action: "challenge-done",
    title: "Answer the first challenge",
    text: "Go to the task, write your code, then press Run. Keep going until it passes."
  },
  {
    action: "sheet-open",
    title: "Open the reference sheet",
    text: "Tap Sheet to see what you learned so far. This card closes on its own."
  }
];

let card = null;
let titleEl = null;
let textEl = null;
let stepEl = null;
let skipEl = null;
let finishTimer = 0;
let escapeBound = false;

function loadRecord() {
  try {
    const raw = JSON.parse(localStorage.getItem(TOUR_KEY) || "null");
    if (!raw || typeof raw !== "object") return null;
    // Any record from the old five-step tour counts as already seen: do not
    // show an existing learner a second tour or block their screen.
    if (raw.v !== TOUR_VERSION) {
      return {
        v: TOUR_VERSION,
        userId: typeof raw.userId === "string" ? raw.userId : "",
        step: 0,
        done: true,
        skipped: raw.skipped === true
      };
    }
    return {
      v: TOUR_VERSION,
      userId: typeof raw.userId === "string" ? raw.userId : "",
      step: Math.max(0, Math.min(TOUR_STEPS.length - 1, Math.round(Number(raw.step) || 0))),
      done: raw.done === true,
      skipped: raw.skipped === true
    };
  } catch {
    return null;
  }
}

function saveRecord(rec) {
  try {
    localStorage.setItem(TOUR_KEY, JSON.stringify(rec));
  } catch {
    /* storage is optional: the tour still works for this page */
  }
}

function returningLearner() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (!raw || typeof raw !== "object") return false;
    const list = (value) => (Array.isArray(value) ? value : []);
    const object = (value) => (value && typeof value === "object" && !Array.isArray(value) ? value : {});
    return (
      list(raw.completed).length > 0 ||
      list(raw.days).length > 0 ||
      Object.keys(object(raw.activity)).length > 0 ||
      Object.keys(object(raw.daily)).length > 0 ||
      Object.keys(object(raw.drafts)).length > 0 ||
      Number(raw.streak) > 0 ||
      (typeof raw.lastActive === "string" && raw.lastActive.length > 0) ||
      (typeof raw.lastCat === "string" && raw.lastCat.length > 0)
    );
  } catch {
    return false;
  }
}

function hideCard() {
  if (card) card.hidden = true;
}

function skipTour() {
  const rec = loadRecord();
  const user = sessionUser();
  if (rec && user && rec.userId === user.id) {
    rec.done = true;
    rec.skipped = true;
    saveRecord(rec);
  }
  window.clearTimeout(finishTimer);
  finishTimer = 0;
  hideCard();
  playSound("close");
}

function ensureCard() {
  if (card && card.isConnected) return card;
  card = document.createElement("section");
  card.id = "tour-card";
  card.className = "tour-card";
  card.hidden = true;
  card.setAttribute("role", "region");
  card.setAttribute("aria-labelledby", "tour-title");
  card.setAttribute("aria-describedby", "tour-text");
  card.setAttribute("tabindex", "-1");
  card.innerHTML = `
    <div class="tour-card-head">
      <span class="tour-step" id="tour-step"></span>
      <button class="btn btn--soft btn--sm tour-skip" id="tour-skip" type="button" data-no-sound>Skip tour</button>
    </div>
    <h2 class="tour-title" id="tour-title"></h2>
    <p class="tour-text" id="tour-text" aria-live="polite"></p>`;
  document.body.appendChild(card);
  stepEl = card.querySelector("#tour-step");
  titleEl = card.querySelector("#tour-title");
  textEl = card.querySelector("#tour-text");
  skipEl = card.querySelector("#tour-skip");
  if (skipEl) {
    skipEl.addEventListener("click", () => {
      if (card && card.classList.contains("is-done")) {
        window.clearTimeout(finishTimer);
        finishTimer = 0;
        hideCard();
        playSound("close");
        return;
      }
      skipTour();
    });
  }
  if (!escapeBound) {
    escapeBound = true;
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (!card || card.hidden) return;
      if (event.defaultPrevented) return;
      const drawer = document.getElementById("drawer");
      if (drawer && !drawer.hidden) return;
      event.preventDefault();
      if (card.classList.contains("is-done")) {
        window.clearTimeout(finishTimer);
        finishTimer = 0;
        hideCard();
        playSound("close");
      } else {
        skipTour();
      }
    });
  }
  return card;
}

function renderStep(rec) {
  ensureCard();
  const step = TOUR_STEPS[rec.step] || TOUR_STEPS[0];
  stepEl.textContent = `Step ${rec.step + 1} of ${TOUR_STEPS.length}`;
  titleEl.textContent = step.title;
  textEl.textContent = step.text;
  if (skipEl) {
    skipEl.hidden = false;
    skipEl.textContent = "Skip tour";
  }
  card.classList.remove("is-done");
  card.hidden = false;
}

function finishTour(rec) {
  ensureCard();
  rec.v = TOUR_VERSION;
  rec.done = true;
  rec.skipped = false;
  rec.step = TOUR_STEPS.length - 1;
  saveRecord(rec);
  stepEl.textContent = "Tour complete";
  titleEl.textContent = "You know your way around";
  textEl.textContent = "Open Sheet any time. You can replay this tour from Account.";
  if (skipEl) {
    skipEl.hidden = false;
    skipEl.textContent = "Close tour";
  }
  card.classList.add("is-done");
  card.hidden = false;
  window.clearTimeout(finishTimer);
  finishTimer = window.setTimeout(() => {
    finishTimer = 0;
    hideCard();
  }, 3200);
}

// Start the tour for a signed-in learner on first run. Existing learners with
// saved work and old tour records are marked done, so the update does not add
// a card to their screen and the tour never shows twice.
export function startTourSession() {
  const user = sessionUser();
  if (!user) {
    stopTourSession();
    return;
  }
  let rec = loadRecord();
  if (!rec || rec.userId !== user.id) {
    rec = { v: TOUR_VERSION, userId: user.id, step: 0, done: returningLearner(), skipped: false };
    saveRecord(rec);
  }
  if (rec.done || rec.skipped) {
    hideCard();
    return;
  }
  renderStep(rec);
}

// Hide the card when the app screen closes. The saved step stays, so an
// unfinished first-run tour resumes the next time the app opens.
export function stopTourSession() {
  window.clearTimeout(finishTimer);
  finishTimer = 0;
  hideCard();
}

// Called by the lesson, sheet and route code when a real action happens.
export function tourAction(action) {
  const rec = loadRecord();
  if (!rec || rec.done || rec.skipped) return;
  const user = sessionUser();
  if (!user || rec.userId !== user.id) return;
  const step = TOUR_STEPS[rec.step];
  if (!step || step.action !== action) return;
  if (rec.step >= TOUR_STEPS.length - 1) {
    finishTour(rec);
    return;
  }
  rec.step += 1;
  saveRecord(rec);
  renderStep(rec);
  // The action that moved the tour plays its own cue, so the card is silent.
}

// Account replay: start again from step 1. The caller moves to the Path.
export function replayTour() {
  const user = sessionUser();
  if (!user) return;
  window.clearTimeout(finishTimer);
  finishTimer = 0;
  const rec = { v: TOUR_VERSION, userId: user.id, step: 0, done: false, skipped: false };
  saveRecord(rec);
  renderStep(rec);
  // No cue here: the step from the account button to Path plays one nav cue.
  if (card) card.focus({ preventScroll: true });
}
