// First-run tour (B-055). It waits for real actions: opening a lesson, reaching
// the task, running code, finishing a lesson and opening the reference sheet.
// No "Next" button. The learner can skip it, and replay it from Account.

import { sessionUser } from "./session.js?v=209";
import { playSound } from "./sound.js?v=209";

const TOUR_KEY = "bytelette.tour.v1";
const STORE_KEY = "bytelette.v2";
const STEPS = [
  {
    action: "lesson-open",
    title: "Open your first lesson",
    text: "Go to Path and tap a lesson. That opens its short slides."
  },
  {
    action: "task-open",
    title: "Start the task",
    text: "Read the slides, then go to the code task when you are ready."
  },
  {
    action: "run",
    title: "Run your code",
    text: "Type your answer in the editor and press Run to check it."
  },
  {
    action: "complete",
    title: "Finish the lesson",
    text: "Keep fixing your code until it passes. Finished lessons turn green."
  },
  {
    action: "sheet-open",
    title: "Open your reference sheet",
    text: "Tap Sheet to see everything you have learned so far. This card will close on its own."
  }
];

let card = null;
let titleEl = null;
let textEl = null;
let stepEl = null;
let skipEl = null;
let finishTimer = 0;

function loadRecord() {
  try {
    const raw = JSON.parse(localStorage.getItem(TOUR_KEY) || "null");
    if (!raw || typeof raw !== "object") return null;
    return {
      v: 1,
      userId: typeof raw.userId === "string" ? raw.userId : "",
      step: Math.max(0, Math.min(STEPS.length - 1, Math.round(Number(raw.step) || 0))),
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

function completedCount() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    return raw && Array.isArray(raw.completed) ? raw.completed.length : 0;
  } catch {
    return 0;
  }
}

function ensureCard() {
  if (card && card.isConnected) return card;
  card = document.createElement("section");
  card.id = "tour-card";
  card.className = "tour-card";
  card.hidden = true;
  card.setAttribute("role", "region");
  card.setAttribute("aria-label", "First-run tour");
  card.innerHTML = `
    <div class="tour-card-head">
      <span class="tour-step" id="tour-step"></span>
      <button class="tour-skip" id="tour-skip" type="button" data-no-sound>Skip tour</button>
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
      const rec = loadRecord();
      const user = sessionUser();
      if (rec && user) {
        rec.done = true;
        rec.skipped = true;
        saveRecord(rec);
      }
      window.clearTimeout(finishTimer);
      finishTimer = 0;
      card.hidden = true;
      playSound("close");
    });
  }
  return card;
}

function renderStep(rec) {
  ensureCard();
  const step = STEPS[rec.step] || STEPS[0];
  stepEl.textContent = `Step ${rec.step + 1} of ${STEPS.length}`;
  titleEl.textContent = step.title;
  textEl.textContent = step.text;
  if (skipEl) skipEl.hidden = false;
  card.classList.remove("is-done");
  card.hidden = false;
}

function finishTour(rec) {
  ensureCard();
  rec.done = true;
  rec.step = STEPS.length - 1;
  saveRecord(rec);
  stepEl.textContent = "Tour complete";
  titleEl.textContent = "You know your way around";
  textEl.textContent = "Open Sheet any time. You can replay this tour from Account.";
  if (skipEl) skipEl.hidden = true;
  card.classList.add("is-done");
  card.hidden = false;
  window.clearTimeout(finishTimer);
  finishTimer = window.setTimeout(() => {
    finishTimer = 0;
    if (card) card.hidden = true;
  }, 2600);
}

// Start the tour for a signed-in learner on first run. Existing learners with
// saved work are marked done, so the update does not add a card to their screen.
export function startTourSession() {
  const user = sessionUser();
  if (!user) {
    stopTourSession();
    return;
  }
  let rec = loadRecord();
  if (!rec || rec.userId !== user.id) {
    rec = { v: 1, userId: user.id, step: 0, done: completedCount() > 0, skipped: false };
    saveRecord(rec);
  }
  if (rec.done || rec.skipped) {
    if (card) card.hidden = true;
    return;
  }
  renderStep(rec);
}

// Hide the card when the app screen closes. The saved step stays, so an
// unfinished first-run tour resumes the next time the app opens.
export function stopTourSession() {
  window.clearTimeout(finishTimer);
  finishTimer = 0;
  if (card) card.hidden = true;
}

// Called by the lesson, sheet and route code when a real action happens.
export function tourAction(action) {
  const rec = loadRecord();
  if (!rec || rec.done || rec.skipped) return;
  const user = sessionUser();
  if (!user || rec.userId !== user.id) return;
  const step = STEPS[rec.step];
  if (!step || step.action !== action) return;
  if (rec.step >= STEPS.length - 1) {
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
  const rec = { v: 1, userId: user.id, step: 0, done: false, skipped: false };
  saveRecord(rec);
  renderStep(rec);
  // No cue here: the step from the account button to Path plays one nav cue.
}
