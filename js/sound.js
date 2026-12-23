// Soft sound effects, made in code with Web Audio. No audio files.
//
// Rules:
//  - Only signed-in learners hear anything. The signed-out landing stays silent.
//  - Nothing plays on page load. Every sound follows a real action (Run, a
//    finished lesson, a tap).
//  - The Account switch saves `prefs.sound` in the progress data, so it follows
//    the account across devices. Default is on when signed in.
//  - The Account volume slider saves `prefs.volume` (0-100, default 70) in the
//    same place. It follows the account too. Mute wins over volume.
//  - Short, quiet, warm sine and triangle tones that fit the rounded style.
//    A gentle low-pass and low master gain keep every cue soft and clean.
//  - Reduced motion gets a single soft note per cue instead of a run of notes.
//  - One cue per action: a control that plays its own cue carries data-no-sound,
//    so the shared tap listener below stays quiet for it.

import { isSignedIn } from "./session.js?v=222";
import { reduceMotion } from "./motion.js?v=222";

const STORE_KEY = "bytelette.v2";
export const DEFAULT_VOLUME = 70;

let ctx = null;

function storedPrefs() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    const prefs = raw && typeof raw === "object" ? raw.prefs : null;
    return prefs && typeof prefs === "object" ? prefs : {};
  } catch (err) {
    return {};
  }
}

export function soundEnabled() {
  if (!isSignedIn()) return false;
  return storedPrefs().sound !== false;
}

export function soundVolume() {
  const value = Number(storedPrefs().volume);
  if (!Number.isFinite(value)) return DEFAULT_VOLUME;
  return Math.max(0, Math.min(100, Math.round(value)));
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

// One short soft note into the shared bus. The short attack avoids a click,
// and the exponential release keeps the tail quiet.
function note(ac, dest, freq, at, dur, gain, type = "sine") {
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type === "triangle" ? "triangle" : "sine";
  osc.frequency.setValueAtTime(freq, at);
  const peak = Math.max(0.0002, gain);
  amp.gain.setValueAtTime(0.0001, at);
  amp.gain.exponentialRampToValueAtTime(peak, at + Math.min(0.016, dur * 0.3));
  amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(amp);
  amp.connect(dest);
  osc.start(at);
  osc.stop(at + dur + 0.03);
}

// Master bus for one cue: saved volume, a soft ceiling and a gentle low-pass.
function bus(ac, volume) {
  const master = ac.createGain();
  master.gain.value = Math.max(0.0001, Math.min(1, volume / 100) * 0.85);
  let tail = master;
  if (typeof ac.createBiquadFilter === "function") {
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 4200;
    lp.Q.value = 0.4;
    master.connect(lp);
    tail = lp;
  }
  tail.connect(ac.destination);
  return master;
}

// Each sound is a short list of [frequency, offset, length, gain, type].
// Durations stay under half a second and gains stay low: subtle, never loud.
const SOUNDS = {
  tap: [[520, 0, 0.045, 0.018, "sine"]],
  tab: [
    [493.88, 0, 0.05, 0.02, "sine"],
    [659.25, 0.045, 0.075, 0.018, "sine"]
  ],
  run: [
    [392, 0, 0.06, 0.025, "sine"],
    [523.25, 0.065, 0.085, 0.023, "sine"]
  ],
  lesson: [
    [523.25, 0, 0.13, 0.03, "sine"],
    [659.25, 0.085, 0.14, 0.028, "sine"],
    [783.99, 0.17, 0.2, 0.03, "sine"]
  ],
  challenge: [
    [440, 0, 0.11, 0.03, "triangle"],
    [554.37, 0.075, 0.12, 0.028, "triangle"],
    [659.25, 0.15, 0.13, 0.028, "triangle"],
    [880, 0.225, 0.22, 0.03, "sine"]
  ],
  unit: [
    [392, 0, 0.13, 0.03, "sine"],
    [523.25, 0.08, 0.14, 0.03, "sine"],
    [659.25, 0.16, 0.15, 0.03, "sine"],
    [783.99, 0.24, 0.28, 0.032, "sine"]
  ],
  streak: [
    [659.25, 0, 0.09, 0.026, "sine"],
    [880, 0.08, 0.18, 0.028, "sine"]
  ],
  daily: [
    [587.33, 0, 0.12, 0.03, "sine"],
    [783.99, 0.085, 0.13, 0.028, "sine"],
    [987.77, 0.17, 0.22, 0.03, "sine"]
  ],
  nav: [
    [392, 0, 0.055, 0.018, "sine"],
    [523.25, 0.045, 0.075, 0.016, "sine"]
  ],
  open: [
    [440, 0, 0.055, 0.02, "sine"],
    [587.33, 0.05, 0.085, 0.018, "sine"]
  ],
  close: [
    [587.33, 0, 0.055, 0.018, "sine"],
    [440, 0.045, 0.075, 0.016, "sine"]
  ],
  correct: [
    [659.25, 0, 0.08, 0.026, "sine"],
    [880, 0.06, 0.12, 0.024, "sine"]
  ],
  wrong: [
    [246.94, 0, 0.085, 0.022, "triangle"],
    [220, 0.065, 0.11, 0.019, "triangle"]
  ],
  start: [
    [392, 0, 0.085, 0.024, "triangle"],
    [523.25, 0.07, 0.09, 0.022, "triangle"],
    [659.25, 0.14, 0.13, 0.022, "sine"]
  ],
  tick: [[880, 0, 0.04, 0.016, "sine"]],
  guess: [
    [392, 0, 0.06, 0.022, "sine"],
    [523.25, 0.055, 0.085, 0.02, "sine"]
  ],
  score: [
    [523.25, 0, 0.1, 0.026, "sine"],
    [659.25, 0.07, 0.11, 0.024, "sine"],
    [783.99, 0.14, 0.18, 0.026, "sine"]
  ],
  friend: [
    [440, 0, 0.07, 0.022, "sine"],
    [554.37, 0.06, 0.085, 0.02, "sine"]
  ],
  signin: [
    [523.25, 0, 0.1, 0.026, "sine"],
    [659.25, 0.08, 0.11, 0.024, "sine"],
    [880, 0.16, 0.17, 0.026, "sine"]
  ],
  switch: [
    [493.88, 0, 0.045, 0.02, "sine"],
    [659.25, 0.04, 0.055, 0.018, "sine"]
  ],
  next: [
    [466.16, 0, 0.05, 0.02, "sine"],
    [587.33, 0.045, 0.075, 0.018, "sine"]
  ],
  back: [
    [554.37, 0, 0.05, 0.018, "sine"],
    [440, 0.045, 0.075, 0.016, "sine"]
  ],
  copy: [
    [783.99, 0, 0.04, 0.018, "sine"],
    [987.77, 0.04, 0.06, 0.018, "sine"]
  ],
  pick: [
    [523.25, 0, 0.045, 0.02, "triangle"],
    [659.25, 0.04, 0.07, 0.018, "triangle"]
  ],
  reveal: [
    [659.25, 0, 0.09, 0.024, "sine"],
    [783.99, 0.07, 0.1, 0.024, "sine"],
    [987.77, 0.14, 0.17, 0.026, "sine"]
  ],
  // Build 214 (B-056): the Account Preview button plays this at the saved level.
  preview: [
    [523.25, 0, 0.11, 0.026, "sine"],
    [659.25, 0.075, 0.12, 0.024, "sine"],
    [783.99, 0.15, 0.17, 0.026, "sine"]
  ],
  // Build 220 (B-075): the Show hint button plays a soft two-note lift.
  hint: [
    [587.33, 0, 0.08, 0.022, "sine"],
    [739.99, 0.07, 0.13, 0.02, "sine"]
  ]
};

export function playSound(name) {
  if (!soundEnabled()) return;
  const recipe = SOUNDS[name];
  if (!recipe) return;
  const volume = soundVolume();
  if (volume <= 0) return;
  const ac = audio();
  if (!ac) return;
  try {
    const start = ac.currentTime + 0.01;
    const dest = bus(ac, volume);
    // Reduced motion: one calm note only, never a longer run of notes.
    const notes = reduceMotion() ? recipe.slice(0, 1) : recipe;
    for (const [freq, offset, dur, gain, type] of notes) {
      note(ac, dest, freq, start + offset, dur, gain, type);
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
