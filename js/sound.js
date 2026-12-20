// Soft sound effects, made in code with WebAudio. No audio files.
//
// Rules:
//  - Only signed-in learners hear anything. The signed-out landing stays silent.
//  - Nothing plays on page load. Every sound follows a real action (Run, a
//    finished lesson, a tap).
//  - The Account switch saves `prefs.sound` in the progress data, so it follows
//    the account across devices. Default is on when signed in.
//  - Short, quiet, warm sine and triangle tones that fit the rounded style.
//  - Reduced motion gets a single soft note per cue instead of a run of notes.
//  - One cue per action: a control that plays its own cue carries data-no-sound,
//    so the shared tap listener below stays quiet for it.

import { isSignedIn } from "./session.js?v=209";
import { reduceMotion } from "./motion.js?v=209";

const STORE_KEY = "bytelette.v2";

let ctx = null;

export function soundEnabled() {
  if (!isSignedIn()) return false;
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    const prefs = raw && typeof raw === "object" ? raw.prefs : null;
    if (prefs && typeof prefs === "object" && prefs.sound === false) return false;
  } catch (err) {
    /* no storage: the default (on) still works */
  }
  return true;
}

function audio() {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) {
    try {
      ctx = new AC();
    } catch (err) {
      ctx = null;
    }
  }
  if (ctx && ctx.state === "suspended") {
    try {
      ctx.resume();
    } catch (err) {
      /* the browser will resume on the next gesture */
    }
  }
  return ctx;
}

// Wake the audio engine inside a real tap, so a sound that follows an async
// result (Run, then the Python output, or sign in then the welcome tone) is
// allowed to play. Silent; playSound still checks the switch and sign-in.
export function primeSound() {
  audio();
}

function note(ac, freq, at, dur, gain, type = "sine", glideTo = 0) {
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, at + dur);
  amp.gain.setValueAtTime(0.0001, at);
  amp.gain.exponentialRampToValueAtTime(gain, at + 0.014);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(amp);
  amp.connect(ac.destination);
  osc.start(at);
  osc.stop(at + dur + 0.03);
}

// Each sound is a short list of [frequency, offset, length, gain, type].
const SOUNDS = {
  tap: [[520, 0, 0.055, 0.022, "sine"]],
  run: [
    [392, 0, 0.07, 0.03, "sine"],
    [523.25, 0.075, 0.09, 0.028, "sine"]
  ],
  lesson: [
    [523.25, 0, 0.16, 0.038, "sine"],
    [659.25, 0.095, 0.17, 0.036, "sine"],
    [783.99, 0.19, 0.28, 0.04, "sine"]
  ],
  challenge: [
    [440, 0, 0.13, 0.036, "triangle"],
    [554.37, 0.085, 0.14, 0.034, "triangle"],
    [659.25, 0.17, 0.16, 0.034, "triangle"],
    [880, 0.255, 0.3, 0.036, "sine"]
  ],
  unit: [
    [392, 0, 0.16, 0.036, "sine"],
    [523.25, 0.1, 0.17, 0.036, "sine"],
    [659.25, 0.2, 0.18, 0.036, "sine"],
    [783.99, 0.3, 0.2, 0.038, "sine"],
    [1046.5, 0.4, 0.4, 0.042, "sine"]
  ],
  streak: [
    [659.25, 0, 0.1, 0.03, "sine"],
    [880, 0.095, 0.22, 0.032, "sine"]
  ],
  daily: [
    [587.33, 0, 0.14, 0.036, "sine"],
    [783.99, 0.1, 0.16, 0.036, "sine"],
    [987.77, 0.2, 0.3, 0.038, "sine"]
  ],
  // Build 205 (B-063): one small shared family of soft, rounded cues for the
  // rest of the site. Quiet, short, sine/triangle only, never louder than the
  // finish sounds.
  nav: [
    [392, 0, 0.06, 0.02, "sine"],
    [493.88, 0.05, 0.08, 0.018, "sine"]
  ],
  open: [
    [440, 0, 0.07, 0.022, "sine"],
    [587.33, 0.055, 0.1, 0.02, "sine"]
  ],
  close: [
    [587.33, 0, 0.07, 0.02, "sine"],
    [440, 0.05, 0.09, 0.018, "sine"]
  ],
  correct: [
    [659.25, 0, 0.09, 0.03, "sine"],
    [880, 0.07, 0.14, 0.028, "sine"]
  ],
  wrong: [
    [246.94, 0, 0.1, 0.028, "triangle"],
    [220, 0.08, 0.13, 0.024, "triangle"]
  ],
  start: [
    [392, 0, 0.1, 0.028, "triangle"],
    [523.25, 0.08, 0.1, 0.026, "triangle"],
    [659.25, 0.16, 0.16, 0.026, "sine"]
  ],
  tick: [[880, 0, 0.045, 0.02, "sine"]],
  guess: [
    [392, 0, 0.07, 0.026, "sine"],
    [523.25, 0.06, 0.1, 0.024, "sine"]
  ],
  score: [
    [523.25, 0, 0.12, 0.03, "sine"],
    [659.25, 0.08, 0.13, 0.028, "sine"],
    [783.99, 0.16, 0.22, 0.03, "sine"]
  ],
  friend: [
    [440, 0, 0.08, 0.026, "sine"],
    [554.37, 0.07, 0.1, 0.024, "sine"]
  ],
  signin: [
    [523.25, 0, 0.12, 0.03, "sine"],
    [659.25, 0.09, 0.13, 0.028, "sine"],
    [880, 0.18, 0.2, 0.03, "sine"]
  ],
  switch: [
    [493.88, 0, 0.05, 0.022, "sine"],
    [659.25, 0.04, 0.06, 0.02, "sine"]
  ],
  // Build 209 (B-063): the rest of the menu and interaction cues. Each one is
  // the same quiet family: two or three short sine/triangle notes.
  next: [
    [466.16, 0, 0.06, 0.022, "sine"],
    [587.33, 0.055, 0.09, 0.02, "sine"]
  ],
  back: [
    [554.37, 0, 0.06, 0.02, "sine"],
    [440, 0.05, 0.09, 0.018, "sine"]
  ],
  copy: [
    [783.99, 0, 0.045, 0.02, "sine"],
    [987.77, 0.045, 0.07, 0.02, "sine"]
  ],
  pick: [
    [523.25, 0, 0.05, 0.022, "triangle"],
    [659.25, 0.045, 0.08, 0.02, "triangle"]
  ],
  reveal: [
    [659.25, 0, 0.1, 0.028, "sine"],
    [783.99, 0.08, 0.11, 0.028, "sine"],
    [987.77, 0.16, 0.22, 0.03, "sine"]
  ]
};

export function playSound(name) {
  if (!soundEnabled()) return;
  const recipe = SOUNDS[name];
  if (!recipe) return;
  const ac = audio();
  if (!ac) return;
  try {
    const start = ac.currentTime + 0.01;
    // Reduced motion: one calm note only, never a longer run of notes.
    const notes = reduceMotion() ? recipe.slice(0, 1) : recipe;
    for (const [freq, offset, dur, gain, type] of notes) {
      note(ac, freq, start + offset, dur, gain, type);
    }
  } catch (err) {
    /* a blocked audio context must never stop the lesson */
  }
}

let tapInstalled = false;

// One quiet tap for buttons and main links inside the app. Delegated, so it
// also covers screens that render after this is installed. Build 209 covers
// every button, link, card, tab and switch; an element can opt out with
// data-no-sound when it plays its own cue or changes the screen (the route
// change plays one nav cue instead). Hash-route links do the same, so a click
// on Path or Units gives one cue, not a tap plus a nav cue.
export function installTapSounds() {
  if (tapInstalled || typeof document === "undefined") return;
  tapInstalled = true;
  document.addEventListener(
    "click",
    (event) => {
      if (event.defaultPrevented) return;
      if (!soundEnabled()) return;
      const target = event.target && event.target.closest ? event.target : null;
      const el = target
        ? target.closest(
            'button, a[href], a.btn, .choice-card, .switch-row, .dock a, .dock button, .topnav a, .path-row, .unit-card, .sheet-tab, #next, #prev, [role="button"], [role="switch"], [data-tab], [data-fm-tab]'
          )
        : null;
      if (!el) return;
      if (el.disabled || el.getAttribute("aria-disabled") === "true") return;
      if (el.closest("[data-no-sound]")) return;
      const link = el.closest('a[href^="#/"]');
      if (link) return;
      // A download link that the page makes and clicks itself is not a tap.
      if (el.matches('a[download], a[href^="blob:"], a[href^="data:"]')) return;
      playSound("tap");
    },
    true
  );
}
