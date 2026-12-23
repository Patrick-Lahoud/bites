import { CATEGORIES, loadUnitMeta, prefetchCategory } from "./course-meta.js?v=225";
import { startAutoRefresh } from "./auth.js?v=225";
import { bootSync, installSync, queueProgress, migrateLegacyProjects } from "./sync.js?v=225";
import { cleanActivity } from "./weekly.js?v=225";
import { installTapSounds, playSound } from "./sound.js?v=225";
import { startTourSession, stopTourSession } from "./tour.js?v=225";
import { getLang, switchLang, retranslate } from "./i18n.js?v=225";

const STORE_KEY = "bytelette.v2";
export const view = document.getElementById("view");
const streakEl = document.getElementById("streak");
const dock = document.getElementById("dock");

export let state = loadState();

// What the current screen is looking at. The Sheet uses this to pick a tab
// and to show the open lesson's reference entry before it is done.
export let activeCat = null;
export let activeItem = null;

export function setActive(cat, item = null) {
  activeCat = cat;
  activeItem = cat && item ? { catId: cat.id, id: item.id } : null;
}

export function isActiveItem(catId, id) {
  return !!activeItem && activeItem.catId === catId && activeItem.id === id;
}

export const pad = (n) => String(n).padStart(2, "0");
export const keyOf = (catId, id) => `${catId}:${id}`;

/* ---------- icons ---------- */

const svg = (body) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const ICON = {
  flame: svg('<path d="M12 3c.5 3-1.5 4.4-2.8 6C7.8 10.7 6.5 12.4 6.5 15a5.5 5.5 0 0011 0c0-2-1-3.7-2.3-5.2-.4 1.2-1.1 2-2 2.4.5-3.2-.4-6.6-1.2-9.2z"/>'),
  lock: svg('<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8.5 10V7.5a3.5 3.5 0 017 0V10"/>'),
  check: svg('<path d="M4.5 12.5l5 5L19.5 6.5"/>'),
  book: svg('<path d="M4 4.5h5.5A2.5 2.5 0 0112 7v12.5a2.5 2.5 0 00-2.5-2.5H4z"/><path d="M20 4.5h-5.5A2.5 2.5 0 0012 7v12.5a2.5 2.5 0 012.5-2.5H20z"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  star: svg('<path d="M12 3.5l2.4 5.9 6.1 2.4-6.1 2.4L12 20.5l-2.4-6.3L3.5 11.8l6.1-2.4z"/>'),
  flag: svg('<path d="M6 21V4"/><path d="M6 4h11l-2 4 2 4H6"/>'),
  grid: svg('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
  path: svg('<path d="M6 4v9a4 4 0 004 4h8"/><path d="M14 13l4 4-4 4"/>'),
  user: svg('<circle cx="12" cy="9" r="3.4"/><path d="M5 20a7 7 0 0114 0"/>'),
  users: svg('<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0111 0"/><path d="M16 5.6a3 3 0 010 5.8"/><path d="M17 14.4a5.5 5.5 0 013.5 4.6"/>'),
  arrow: svg('<path d="M5 12h13"/><path d="M13 6l6 6-6 6"/>'),
  cross: svg('<path d="M6 6l12 12M18 6L6 18"/>')
};

/* ---------- saved progress ---------- */

function cleanDaily(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out = {};
  for (const rec of Object.values(value)) {
    if (!rec || typeof rec !== "object") continue;
    if (typeof rec.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(rec.date)) continue;
    out[rec.date] = {
      date: rec.date,
      puzzleId: typeof rec.puzzleId === "string" ? rec.puzzleId : "",
      answer: typeof rec.answer === "string" ? rec.answer : "",
      correct: !!rec.correct,
      score: Number.isFinite(rec.score) ? Math.max(0, Math.min(1000, Math.round(rec.score))) : 0,
      rarityPct: Number.isFinite(rec.rarityPct) ? Math.max(0, Math.min(100, Math.round(rec.rarityPct))) : 0,
      share: Number.isFinite(rec.share) ? Math.max(0, Math.min(100, Math.round(rec.share))) : 0,
      playedAt: typeof rec.playedAt === "string" ? rec.playedAt : ""
    };
  }
  return out;
}

// Learner preferences that follow the account (build 203; volume in build 214).
// sound: soft effects on or off. Default on when signed in.
// volume: 0-100, default 70. Mute wins over volume.
function cleanVolume(value) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 70;
}

export function cleanPrefs(value) {
  const raw = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  return {
    sound: raw.sound !== false,
    volume: cleanVolume(raw.volume),
    lang: raw.lang === "fr-CA" ? "fr-CA" : "en",
    updatedAt: Number.isFinite(Number(raw.updatedAt)) ? Number(raw.updatedAt) : 0
  };
}

function loadState() {
  const fallback = { completed: [], streak: 0, lastActive: null, drafts: {}, days: [], lastCat: null, placement: null, daily: {}, activity: {}, prefs: cleanPrefs(null) };
  try {
    const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    const migrated = migrateLegacyProjects(parsed);
    const raw = migrated.data || {};
    const next = {
      // Old numeric ids from the first version are dropped.
      completed: Array.isArray(raw.completed)
        ? raw.completed.filter((k) => typeof k === "string" && /^[a-z-]+:\d+$/.test(k))
        : [],
      streak: Number.isInteger(raw.streak) ? raw.streak : 0,
      lastActive: typeof raw.lastActive === "string" ? raw.lastActive : null,
      drafts: raw.drafts && typeof raw.drafts === "object" ? raw.drafts : {},
      days: Array.isArray(raw.days) ? raw.days.filter((d) => typeof d === "string") : [],
      lastCat: typeof raw.lastCat === "string" ? raw.lastCat : null,
      placement: raw.placement && typeof raw.placement === "object" ? raw.placement : null,
      daily: cleanDaily(raw.daily),
      activity: cleanActivity(raw.activity),
      prefs: cleanPrefs(raw.prefs)
    };
    if (migrated.changed) {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(next));
      } catch {
        /* storage can be full; the migrated copy still drives this page */
      }
    }
    return next;
  } catch {
    return fallback;
  }
}

export function saveState(sync = true) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    /* storage can be full or blocked; the session still works */
  }
  // One debounced write to the server, after a finished item or a streak change.
  if (sync) queueProgress();
}

function dailyRecords() {
  return state.daily && typeof state.daily === "object" && !Array.isArray(state.daily) ? state.daily : {};
}

function saveDailyRecord(record) {
  state.daily = cleanDaily({ ...dailyRecords(), [record.date]: record });
  saveState();
  updateHeader();
}

// Merge cloud daily_scores rows into the device copy, keeping the newer play.
function mergeDailyRecords(records) {
  const current = { ...dailyRecords() };
  let changed = false;
  for (const record of records || []) {
    if (!record || typeof record.date !== "string") continue;
    const old = current[record.date];
    if (!old) {
      current[record.date] = record;
      changed = true;
      continue;
    }
    const oldAt = Date.parse(old.playedAt) || 0;
    const newAt = Date.parse(record.playedAt) || 0;
    const newer = newAt > oldAt || (newAt === oldAt && (record.score || 0) > (old.score || 0));
    if (newer) {
      current[record.date] = record;
      changed = true;
    }
  }
  if (changed) {
    state.daily = cleanDaily(current);
    saveState();
    updateHeader();
  }
  return changed;
}

export function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateKey(d);
}

// Whole days between a saved date key and today.
function daysAway(key) {
  if (!key) return 0;
  const then = new Date(`${key}T00:00:00`);
  const today = new Date(dateKey(new Date()) + "T00:00:00");
  return Math.round((today - then) / 86400000);
}

export function currentStreak() {
  if (!state.lastActive) return 0;
  const today = dateKey(new Date());
  if (state.lastActive === today || state.lastActive === yesterdayKey()) return state.streak;
  return 0;
}

export function isDone(catId, id) {
  return state.completed.includes(keyOf(catId, id));
}

/* ---------- categories ---------- */

export function findCat(id) {
  return CATEGORIES.find((c) => c.id === id);
}

export function catTotal(cat) {
  return cat.count || 0;
}

// Item ids run from 1 to count in every unit, so counts need no item list.
export function catDone(cat) {
  const total = catTotal(cat);
  let done = 0;
  for (let id = 1; id <= total; id += 1) {
    if (isDone(cat.id, id)) done += 1;
  }
  return done;
}

export function categoryComplete(cat) {
  const total = catTotal(cat);
  return total > 0 && isDone(cat.id, total);
}

export function categoryUnlocked(cat) {
  const i = CATEGORIES.indexOf(cat);
  if (i <= 0) return i === 0;
  const placed = state.placement && Number.isInteger(state.placement.placed) ? state.placement.placed : 0;
  if (placed >= i + 1) return true;
  return categoryComplete(CATEGORIES[i - 1]);
}

export function itemUnlocked(cat, item) {
  if (!cat.items) return false;
  const i = cat.items.indexOf(item);
  return i === 0 || isDone(cat.id, cat.items[i - 1].id);
}

export function openCats() {
  return CATEGORIES.filter(categoryUnlocked);
}

export function currentCatId() {
  const last = findCat(state.lastCat);
  if (last && categoryUnlocked(last) && !categoryComplete(last)) return last.id;
  const placed = state.placement && Number.isInteger(state.placement.placed) ? state.placement.placed : 0;
  const placedCat = placed ? CATEGORIES[placed - 1] : null;
  if (placedCat && categoryUnlocked(placedCat) && !categoryComplete(placedCat)) return placedCat.id;
  const open = openCats().find((c) => !categoryComplete(c));
  if (open) return open.id;
  const all = openCats();
  return (all[all.length - 1] || CATEGORIES[0]).id;
}

// Lessons done for the stats. Uses the small item metadata of units that
// have saved work, so locked units are never loaded for a count.
export async function doneLessons() {
  const groups = new Map();
  for (const key of state.completed) {
    const cut = key.indexOf(":");
    if (cut < 1) continue;
    const catId = key.slice(0, cut);
    const id = Number(key.slice(cut + 1));
    if (!Number.isInteger(id)) continue;
    if (!groups.has(catId)) groups.set(catId, []);
    groups.get(catId).push(id);
  }
  let count = 0;
  for (const [catId, ids] of groups) {
    if (!findCat(catId)) continue;
    let meta = null;
    try {
      meta = await loadUnitMeta(catId);
    } catch {
      meta = null;
    }
    if (!meta) continue;
    for (const id of ids) {
      const item = meta.items.find((it) => it.id === id);
      if (item && item.kind !== "challenge") count += 1;
    }
  }
  return count;
}

/* ---------- helpers ---------- */

export const esc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const sentenceCase = (text) => {
  const t = String(text);
  return t.charAt(0).toUpperCase() + t.slice(1);
};

let lastStreakShown = null;

export function updateHeader() {
  const streak = currentStreak();
  if (lastStreakShown !== null && lastStreakShown !== streak) {
    streakEl.classList.remove("is-bump");
    void streakEl.offsetWidth;
    streakEl.classList.add("is-bump");
    window.setTimeout(() => streakEl.classList.remove("is-bump"), 460);
  }
  // The streak chip bumps visually when it grows. The finish cue of the Run
  // is the only sound for that action, so the header adds none.
  lastStreakShown = streak;
  streakEl.classList.toggle("is-cold", streak === 0);
  streakEl.innerHTML = `${ICON.flame}<span>${streak}</span>`;
  streakEl.title =
    streak === 0
      ? "Finish a lesson today to start a streak."
      : `${streak} ${streak === 1 ? "day" : "days"} in a row.`;
  streakEl.setAttribute(
    "aria-label",
    streak === 0 ? "Day streak: 0. Finish a lesson today to start a streak." : `Day streak: ${streak} ${streak === 1 ? "day" : "days"} in a row.`
  );
}

/* ---------- modal focus trap ---------- */

// Keep keyboard focus inside a dialog and make the page behind it inert.
// The caller handles Escape and focus return, then calls release().
export function trapModal(container) {
  const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const made = [];
  Array.from(document.body.children).forEach((el) => {
    if (el === container || el.contains(container) || el.id === "scrim") return;
    if (/^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) return;
    if (el.inert) return;
    el.inert = true;
    el.setAttribute("inert", "");
    made.push(el);
  });
  const items = () =>
    Array.from(container.querySelectorAll(FOCUSABLE)).filter(
      (el) => !el.disabled && el.tabIndex !== -1 && !el.closest("[hidden]") && el.getClientRects().length > 0
    );
  const onKey = (event) => {
    if (event.key !== "Tab") return;
    const list = items();
    if (!list.length) {
      event.preventDefault();
      return;
    }
    const first = list[0];
    const last = list[list.length - 1];
    const active = document.activeElement;
    if (event.shiftKey) {
      if (active === first || !container.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !container.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  };
  container.addEventListener("keydown", onKey);
  return {
    release() {
      container.removeEventListener("keydown", onKey);
      made.forEach((el) => {
        el.inert = false;
        el.removeAttribute("inert");
      });
      made.length = 0;
    }
  };
}

/* ---------- app routing ---------- */


let pageCleanup = null;
let mounted = false;
let routeSeq = 0;
let appStarted = false;
let syncReady = Promise.resolve();
let navSoundReady = false;
let navSoundHash = "";

export function isCurrent(token) {
  return token === routeSeq;
}

export function isMounted() {
  return mounted;
}

function cleanPage() {
  if (pageCleanup) {
    const fn = pageCleanup;
    pageCleanup = null;
    try {
      fn();
    } catch (err) {
      /* a page cleanup must not stop the next screen */
    }
  }
}

export function showUnitLoadError() {
  setActive(null);
  view.innerHTML = `
    <section class="screen">
      <header class="screen-head">
        <p class="kicker">Saved on this device?</p>
        <h1 class="page-title">This page needs the network once.</h1>
        <p class="page-lead">Your progress is safe. Connect to the internet, open this page, then it works offline.</p>
      </header>
      <a class="btn btn--primary" href="#/path">Back to Path</a>
    </section>`;
}

const tabPromises = new Map();

export function prefetchTab(name) {
  if (!tabPromises.has(name)) {
    const job = import(`./tabs/${name}.js?v=225`).catch((err) => {
      tabPromises.delete(name);
      throw err;
    });
    tabPromises.set(name, job);
  }
  return tabPromises.get(name);
}

async function loadTab(name, token) {
  try {
    const mod = await prefetchTab(name);
    return token === routeSeq ? mod : null;
  } catch (err) {
    if (token === routeSeq) showUnitLoadError();
    return null;
  }
}

/* ---------- reference sheet loader ---------- */

let sheetMod = null;
let sheetJob = null;
let sheetWanted = 0;

function ensureSheet() {
  if (sheetMod) return Promise.resolve(sheetMod);
  if (!sheetJob) {
    sheetJob = import("./tabs/sheet.js?v=225")
      .then((mod) => {
        sheetMod = mod;
        return mod;
      })
      .catch((err) => {
        sheetJob = null;
        throw err;
      });
  }
  return sheetJob;
}

export function prefetchSheet() {
  ensureSheet().catch(() => {});
}

export async function openDrawer() {
  const want = ++sheetWanted;
  try {
    const mod = await ensureSheet();
    if (!mounted || want !== sheetWanted) return;
    await mod.openSheet();
  } catch (err) {
    /* a sheet that cannot load leaves the page as it is */
  }
}

export function closeDrawer() {
  sheetWanted += 1;
  if (sheetMod) sheetMod.closeSheet();
}

async function routeApp(hash) {
  const token = ++routeSeq;
  cleanPage();
  closeDrawer();
  // One soft nav tone when the screen changes. The first route stays quiet.
  if (navSoundReady && hash !== navSoundHash) playSound("nav");
  navSoundReady = true;
  navSoundHash = hash;
  const lessonMatch = hash.match(/^#\/lesson\/([a-z-]+)\/(\d+)$/);
  const catMatch = hash.match(/^#\/category\/([a-z-]+)$/);
  if (!lessonMatch) activeItem = null;

  if (lessonMatch) {
    const mod = await loadTab("lesson", token);
    if (!mod) return;
    const cleanup = await mod.render(lessonMatch[1], Number(lessonMatch[2]), token);
    if (!isCurrent(token)) {
      if (typeof cleanup === "function") cleanup();
      return;
    }
    pageCleanup = typeof cleanup === "function" ? cleanup : null;
  } else if (catMatch || hash === "#/path") {
    const mod = await loadTab("path", token);
    if (!mod) return;
    const cleanup = await mod.render(hash, token);
    if (!isCurrent(token)) {
      if (typeof cleanup === "function") cleanup();
      return;
    }
    pageCleanup = typeof cleanup === "function" ? cleanup : null;
  } else if (hash === "#/categories") {
    const mod = await loadTab("units", token);
    if (!mod) return;
    const cleanup = await mod.render(hash, token);
    if (!isCurrent(token)) {
      if (typeof cleanup === "function") cleanup();
      return;
    }
    pageCleanup = typeof cleanup === "function" ? cleanup : null;
  } else if (hash === "#/account") {
    const mod = await loadTab("you", token);
    if (!mod) return;
    const cleanup = await mod.render(hash, token);
    if (!isCurrent(token)) {
      if (typeof cleanup === "function") cleanup();
      return;
    }
    pageCleanup = typeof cleanup === "function" ? cleanup : null;
  } else if (hash === "#/placement" || hash === "#/placement/run") {
    const mod = await loadTab("placement", token);
    if (!mod) return;
    const cleanup = await mod.render(hash, token);
    if (!isCurrent(token)) {
      if (typeof cleanup === "function") cleanup();
      return;
    }
    pageCleanup = typeof cleanup === "function" ? cleanup : null;
  } else if (hash === "#/daily") {
    const mod = await import("./daily.js?v=225");
    if (token !== routeSeq) return;
    mod.installDailySync();
    pageCleanup = mod.renderDaily(view, { getDaily: dailyRecords, saveDailyRecord, mergeDailyRecords });
  } else if (hash === "#/friends") {
    const mod = await import("./friends.js?v=225");
    if (token !== routeSeq) return;
    pageCleanup = mod.renderFriends(view, { getActivity: () => state.activity, getStreak: currentStreak, waitForSync: () => syncReady });
  }
  if (isCurrent(token)) {
    retranslate();
    window.setTimeout(() => { if (isCurrent(token)) retranslate(); }, 150);
    window.setTimeout(() => { if (isCurrent(token)) retranslate(); }, 600);
  }
}

/* ---------- the dock ---------- */

function renderDock() {
  if (!dock) return;
  dock.innerHTML = `
    <a href="#/path" data-dock="path">${ICON.path}<span>Path</span></a>
    <a href="#/categories" data-dock="units">${ICON.grid}<span>Units</span></a>
    <a href="#/friends" data-dock="friends">${ICON.users}<span>Friends</span></a>
    <button type="button" id="dock-sheet" data-no-sound>${ICON.book}<span>Sheet</span></button>
    <a href="#/account" data-dock="account">${ICON.user}<span>Account</span></a>`;
  const sheet = dock.querySelector("#dock-sheet");
  if (sheet) sheet.addEventListener("click", openDrawer);
  const navSheet = document.getElementById("nav-sheet");
  if (navSheet) navSheet.addEventListener("click", openDrawer);
}

/* ---------- app start and route entry ---------- */

// The Friends page waits for this before it reads local weekly progress, so a
// fresh pull from another device is already merged when the page opens.
function startBoot() {
  let release;
  syncReady = new Promise((resolve) => {
    release = resolve;
  });
  return Promise.resolve(bootSync())
    .catch(() => {})
    .finally(() => release());
}

// A pending Niche Byte score can retry without loading the whole tab module.
function installDailyPendingRetry() {
  const hasPending = () => {
    try {
      const raw = JSON.parse(localStorage.getItem("bytelette.daily.pending.v1") || "null");
      return !!(raw && raw.records && Object.keys(raw.records).length);
    } catch {
      return false;
    }
  };
  const retry = () => {
    if (!hasPending()) return;
    import("./daily.js?v=225")
      .then((mod) => mod.flushDailyPending())
      .catch(() => {});
  };
  window.addEventListener("online", retry);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") retry();
    else retry();
  });
  window.addEventListener("pagehide", retry);
}

// Hover, focus or touch warms a unit or tab before the learner taps it.
function warmUnitFromTarget(target) {
  if (!target || typeof target.closest !== "function") return;
  const sheetOpener = target.closest("#dock-sheet, #nav-sheet, #open-ref, #open-ref-turn");
  if (sheetOpener) {
    prefetchSheet();
    if (activeCat) prefetchCategory(activeCat.id);
    return;
  }
  const card = target.closest("[data-cat]");
  if (card && card.dataset.cat) {
    prefetchCategory(card.dataset.cat);
    return;
  }
  const link = target.closest('a[href^="#/category/"], a[href^="#/lesson/"]');
  if (!link) return;
  const match = link.getAttribute("href").match(/^#\/(?:category|lesson)\/([a-z-]+)/);
  if (match) prefetchCategory(match[1]);
}

function warmLessonFromRow(target) {
  if (!target || typeof target.closest !== "function" || !target.closest(".path-row")) return;
  prefetchTab("lesson").catch(() => {});
  if (activeCat) prefetchCategory(activeCat.id);
}

document.addEventListener("pointerover", (event) => warmUnitFromTarget(event.target));
document.addEventListener("focusin", (event) => warmUnitFromTarget(event.target));
document.addEventListener("touchstart", (event) => {
  warmLessonFromRow(event.target);
  warmUnitFromTarget(event.target);
}, { passive: true });
document.addEventListener("pointerdown", (event) => warmLessonFromRow(event.target));
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") warmLessonFromRow(event.target);
});

// Build 156: fit the editor screen above the phone keyboard.
// visualViewport gives the real visible box when the keyboard is open.
// 100dvh is the fallback when visualViewport is missing.
function installViewportFit() {
  const root = document.documentElement;
  const vv = window.visualViewport || null;
  const phone = () => window.matchMedia("(max-width: 640px)").matches;
  const visibleHeight = () => {
    if (vv && Number.isFinite(vv.height) && vv.height > 0) return Math.round(vv.height);
    return Math.round(window.innerHeight || root.clientHeight || 0);
  };
  const activeEditor = () => {
    const el = document.activeElement;
    if (!el) return null;
    if (el.id === "editor" && el.closest && el.closest("#stage .challenge")) return el;
    if (el.id === "daily-code" && el.closest && el.closest(".daily-form")) return el;
    return null;
  };
  let fullHeight = 0;
  let lastKey = "";
  let raf = 0;

  function sync() {
    raf = 0;
    const ed = activeEditor();
    if (!phone()) {
      root.classList.remove("kbd-open");
      document.body.classList.remove("kbd-open");
      lastKey = "";
      return;
    }
    const height = visibleHeight();
    const top = vv && Number.isFinite(vv.offsetTop) ? Math.max(0, Math.round(vv.offsetTop)) : 0;
    if (!ed) {
      fullHeight = height;
      root.classList.remove("kbd-open");
      document.body.classList.remove("kbd-open");
    } else {
      if (!fullHeight || height > fullHeight) fullHeight = height;
      const open = height < fullHeight - 90 || height <= 460;
      root.style.setProperty("--vvh", `${height}px`);
      root.style.setProperty("--vv-top", `${top}px`);
      root.classList.toggle("kbd-open", open);
      document.body.classList.toggle("kbd-open", open);
      if (open && window.scrollY) window.scrollTo(0, 0);
    }
    const key = `${ed ? 1 : 0}|${height}|${top}|${root.classList.contains("kbd-open") ? 1 : 0}`;
    if (key !== lastKey) {
      lastKey = key;
      window.dispatchEvent(new CustomEvent("bytelette:viewport", { detail: { keyboard: root.classList.contains("kbd-open"), height, top } }));
    }
  }

  function schedule() {
    if (raf) return;
    raf = window.requestAnimationFrame(sync);
  }

  window.addEventListener("resize", schedule);
  window.addEventListener("orientationchange", schedule);
  if (vv && typeof vv.addEventListener === "function") {
    vv.addEventListener("resize", schedule);
    vv.addEventListener("scroll", schedule);
  }
  document.addEventListener("focusin", schedule);
  document.addEventListener("focusout", () => window.setTimeout(schedule, 30));
  document.addEventListener("visibilitychange", schedule);
  window.addEventListener("hashchange", schedule);
  sync();
}

function initApp() {
  if (appStarted) return;
  appStarted = true;
  installViewportFit();
  installTapSounds();
  renderDock();
  installSync();
  installDailyPendingRetry();
  updateHeader();
  startAutoRefresh();
  startBoot();
  retranslate();
  window.setTimeout(() => {
    if (!mounted) return;
    if (activeCat) prefetchCategory(activeCat.id);
  }, 700);
}

export async function enterApp(hash) {
  const prefLang = state.prefs && state.prefs.lang === "fr-CA" ? "fr-CA" : "en";
  if (prefLang !== getLang()) {
    switchLang(prefLang, { storePref: false });
    return;
  }
  initApp();
  mounted = true;
  startTourSession();
  await routeApp(hash);
}

export function leaveApp() {
  mounted = false;
  routeSeq += 1;
  cleanPage();
  closeDrawer();
  stopTourSession();
  document.documentElement.classList.remove("kbd-open");
  document.body.classList.remove("kbd-open");
}

window.addEventListener("bytelette:progress", () => {
  state = loadState();
  const prefLang = state.prefs && state.prefs.lang === "fr-CA" ? "fr-CA" : "en";
  if (prefLang !== getLang()) {
    switchLang(prefLang, { storePref: false });
    return;
  }
  updateHeader();
  const hash = location.hash || "#/";
  if (mounted && (hash === "#/path" || hash === "#/categories")) routeApp(hash);
});
