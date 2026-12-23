// Progress: one row in public.progress, one copy on the device.
// The device copy is always the fast one. The server copy is merged in, never
// swapped in, so a person never loses work because another copy is behind.

import { api, getToken, isSignedIn, refreshSession, sessionUser } from "./auth.js?v=226";
import { cleanActivity } from "./weekly.js?v=226";

const STORE_KEY = "bytelette.v2";
const OWNER_KEY = "bytelette.owner.v1";
const PENDING_KEY = "bytelette.pending.v1";
const WAIT = 1600;

const empty = () => ({ completed: [], streak: 0, lastActive: null, drafts: {}, days: [], lastCat: null, placement: null, daily: {}, activity: {}, prefs: { sound: true, volume: 70, lang: "en", updatedAt: 0 } });

// Preferences follow the account, like progress. Newer change wins.
function cleanVolume(value) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 70;
}

function cleanPrefs(value) {
  const raw = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  return {
    sound: raw.sound !== false,
    volume: cleanVolume(raw.volume),
    lang: raw.lang === "fr-CA" ? "fr-CA" : "en",
    updatedAt: Number.isFinite(Number(raw.updatedAt)) ? Number(raw.updatedAt) : 0
  };
}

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

// First real finish time for each item key. Union by key; on a clash keep the earlier finish.
function mergeActivity(a, b) {
  const left = a && typeof a === "object" && !Array.isArray(a) ? a : {};
  const right = b && typeof b === "object" && !Array.isArray(b) ? b : {};
  const out = {};
  for (const key of new Set([...Object.keys(left), ...Object.keys(right)])) {
    const x = left[key];
    const y = right[key];
    if (!x) out[key] = y;
    else if (!y) out[key] = x;
    else {
      const xt = Date.parse(x.at) || 0;
      const yt = Date.parse(y.at) || 0;
      out[key] = xt <= yt ? x : y;
    }
  }
  return cleanActivity(out);
}

// Build 61 cut Projects from 40 items to 30. Old keys 21-25 moved to 16-20,
// 26-30 to 21-25, 31-34 to 26-29 and 40 to 30. Old 16-20 and 35-39 were
// removed. A key above 30 is the only safe sign that a copy is from before
// the cut, so a copy with no key above 30 is left untouched.
const LEGACY_PROJECTS = /^projects:(\d+)$/;

function legacyProjectNumber(key) {
  const match = LEGACY_PROJECTS.exec(String(key || ""));
  return match ? Number(match[1]) : null;
}

function mapLegacyProjectNumber(n) {
  if (n >= 1 && n <= 15) return n;
  if (n >= 21 && n <= 34) return n - 5;
  if (n === 40) return 30;
  return null;
}

export function migrateLegacyProjects(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { changed: false, data: raw };
  const completed = Array.isArray(raw.completed) ? raw.completed : [];
  const drafts = raw.drafts && typeof raw.drafts === "object" && !Array.isArray(raw.drafts) ? raw.drafts : {};
  const activity = raw.activity && typeof raw.activity === "object" && !Array.isArray(raw.activity) ? raw.activity : {};

  const hasLegacy = [...completed, ...Object.keys(drafts), ...Object.keys(activity)].some((key) => {
    const n = legacyProjectNumber(key);
    return n !== null && n > 30;
  });
  if (!hasLegacy) return { changed: false, data: raw };

  const nextCompleted = [];
  const seenCompleted = new Set();
  for (const key of completed) {
    if (typeof key !== "string") continue;
    const n = legacyProjectNumber(key);
    const nextKey = n === null ? key : (mapLegacyProjectNumber(n) === null ? null : `projects:${mapLegacyProjectNumber(n)}`);
    if (!nextKey || seenCompleted.has(nextKey)) continue;
    seenCompleted.add(nextKey);
    nextCompleted.push(nextKey);
  }

  const nextDrafts = {};
  for (const [key, value] of Object.entries(drafts)) {
    const n = legacyProjectNumber(key);
    const nextKey = n === null ? key : (mapLegacyProjectNumber(n) === null ? null : `projects:${mapLegacyProjectNumber(n)}`);
    if (!nextKey || Object.prototype.hasOwnProperty.call(nextDrafts, nextKey)) continue;
    nextDrafts[nextKey] = value;
  }

  const nextActivity = {};
  for (const [key, event] of Object.entries(activity)) {
    const n = legacyProjectNumber(key);
    const nextKey = n === null ? key : (mapLegacyProjectNumber(n) === null ? null : `projects:${mapLegacyProjectNumber(n)}`);
    if (!nextKey) continue;
    const old = nextActivity[nextKey];
    if (!old) {
      nextActivity[nextKey] = event;
      continue;
    }
    const oldAt = Date.parse(old && old.at) || Infinity;
    const newAt = Date.parse(event && event.at) || Infinity;
    if (newAt < oldAt) nextActivity[nextKey] = event;
  }

  return {
    changed: true,
    data: { ...raw, completed: nextCompleted, drafts: nextDrafts, activity: nextActivity }
  };
}

let timer = 0;
let running = false;

/* ---------- the device copy ---------- */

export function localProgress() {
  try {
    let raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (!raw || typeof raw !== "object") return empty();
    raw = migrateLegacyProjects(raw).data;
    return {
      completed: Array.isArray(raw.completed) ? raw.completed : [],
      streak: Number.isInteger(raw.streak) ? raw.streak : 0,
      lastActive: typeof raw.lastActive === "string" ? raw.lastActive : null,
      drafts: raw.drafts && typeof raw.drafts === "object" ? raw.drafts : {},
      days: Array.isArray(raw.days) ? raw.days : [],
      lastCat: typeof raw.lastCat === "string" ? raw.lastCat : null,
      placement: raw.placement && typeof raw.placement === "object" ? raw.placement : null,
      daily: cleanDaily(raw.daily),
      activity: cleanActivity(raw.activity),
      prefs: cleanPrefs(raw.prefs)
    };
  } catch {
    return empty();
  }
}

function saveLocal(data) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch {
    /* storage can be full; the screen still works */
  }
}

// Tells the app that the device copy changed under it, so it can redraw.
function announce() {
  window.dispatchEvent(new CustomEvent("bytelette:progress"));
}

// Remove every Bytelette progress copy on this device. Used after the account
// and its rows are deleted on the server, so the next learner starts clean.
export function purgeLocalData() {
  window.clearTimeout(timer);
  timer = 0;
  try {
    localStorage.removeItem(STORE_KEY);
    localStorage.removeItem(OWNER_KEY);
    localStorage.removeItem(PENDING_KEY);
    localStorage.removeItem(`${STORE_KEY}.previous`);
    localStorage.removeItem("bytelette.daily.pending.v1");
    localStorage.removeItem("bytelette.tour.v1");
    sessionStorage.removeItem("bytelette.lesson.view.v1");
    sessionStorage.removeItem("bytelette.daily-draft.v1");
    for (const store of [localStorage, sessionStorage]) {
      for (let i = store.length - 1; i >= 0; i -= 1) {
        const key = store.key(i);
        if (key && key.startsWith("bytelette.")) store.removeItem(key);
      }
    }
  } catch {
    /* storage can be blocked; the screen still signs out */
  }
}

export function hasLocalProgress() {
  const data = localProgress();
  return data.completed.length > 0 || data.days.length > 0 || !!(data.placement && data.placement.done) || Object.keys(data.daily || {}).length > 0 || Object.keys(data.activity || {}).length > 0;
}

// Save the placement answer and result on the device, then sync it like the rest.
export function savePlacement(placement) {
  const data = localProgress();
  data.placement = placement;
  saveLocal(data);
  queueProgress();
  announce();
}

/* ---------- the merge ---------- */

// Union of finished items. The later streak wins; on the same day, the higher.
export function mergeProgress(local, remote) {
  const a = local || empty();
  const b = remote || empty();

  const completed = [...new Set([...(a.completed || []), ...(b.completed || [])])];
  const days = [...new Set([...(a.days || []), ...(b.days || [])])].sort().slice(-60);
  const drafts = { ...(b.drafts || {}), ...(a.drafts || {}) };

  const aDate = a.lastActive || "";
  const bDate = b.lastActive || "";
  let streak;
  let lastActive;
  if (bDate > aDate) {
    streak = b.streak || 0;
    lastActive = bDate;
  } else if (aDate > bDate) {
    streak = a.streak || 0;
    lastActive = aDate;
  } else {
    streak = Math.max(a.streak || 0, b.streak || 0);
    lastActive = aDate || bDate || null;
  }

  const aPlace = a.placement && typeof a.placement === "object" ? a.placement : null;
  const bPlace = b.placement && typeof b.placement === "object" ? b.placement : null;
  let placement = null;
  if (aPlace && bPlace) {
    placement = (Number(bPlace.updatedAt) || 0) > (Number(aPlace.updatedAt) || 0) ? bPlace : aPlace;
  } else {
    placement = aPlace || bPlace;
  }

  // Daily results: union by date. The newer play wins; on a tie, the higher score.
  const aDaily = a.daily && typeof a.daily === "object" ? a.daily : {};
  const bDaily = b.daily && typeof b.daily === "object" ? b.daily : {};
  const daily = {};
  for (const date of new Set([...Object.keys(aDaily), ...Object.keys(bDaily)])) {
    const left = aDaily[date];
    const right = bDaily[date];
    if (!left || !right) {
      daily[date] = left || right;
      continue;
    }
    const leftAt = Date.parse(left.playedAt) || 0;
    const rightAt = Date.parse(right.playedAt) || 0;
    if (leftAt !== rightAt) daily[date] = leftAt > rightAt ? left : right;
    else daily[date] = (Number(left.score) || 0) >= (Number(right.score) || 0) ? left : right;
  }

  const activity = mergeActivity(a.activity, b.activity);
  // Newest finish first (B-062), so the stored order matches the sheet after a
  // merge too. Items with no saved time keep their relative order.
  const activityTime = (key) => {
    const event = activity[key];
    const t = event && Date.parse(event.at);
    return Number.isFinite(t) ? t : -1;
  };
  completed.sort((x, y) => activityTime(y) - activityTime(x));

  const aPrefs = cleanPrefs(a.prefs);
  const bPrefs = cleanPrefs(b.prefs);
  const prefs = bPrefs.updatedAt > aPrefs.updatedAt ? bPrefs : aPrefs;

  return {
    completed,
    streak,
    lastActive,
    drafts,
    days,
    lastCat: a.lastCat || b.lastCat || null,
    placement,
    daily,
    activity,
    prefs
  };
}

/* ---------- the server copy ---------- */

async function pull() {
  const token = await getToken();
  const user = sessionUser();
  if (!token || !user) return undefined;

  const res = await api(
    `/rest/v1/progress?select=data&user_id=eq.${encodeURIComponent(user.id)}`,
    { token, extra: { Accept: "application/json" } }
  );

  // undefined means "we could not ask": keep the device copy and try later.
  if (res.offline || !res.ok) return undefined;
  const rows = Array.isArray(res.json) ? res.json : [];
  return rows[0] && rows[0].data ? rows[0].data : null;
}

async function push(data) {
  const token = await getToken();
  const user = sessionUser();
  if (!token || !user) return false;

  const row = { user_id: user.id, data, updated_at: new Date().toISOString() };
  if (user.name) row.name = user.name;

  const res = await api("/rest/v1/progress", {
    method: "POST",
    token,
    body: [row],
    extra: { Prefer: "resolution=merge-duplicates,return=minimal" }
  });
  if (res.ok) return true;

  // The signup trigger can add the row between our read and our write.
  // A plain update then lands the same data.
  if (res.status === 409) {
    const patch = await api(`/rest/v1/progress?user_id=eq.${encodeURIComponent(user.id)}`, {
      method: "PATCH",
      token,
      body: { data, updated_at: row.updated_at, ...(user.name ? { name: user.name } : {}) },
      extra: { Prefer: "return=minimal" }
    });
    return patch.ok;
  }

  return false;
}

function pending() {
  try {
    return localStorage.getItem(PENDING_KEY) === "1";
  } catch {
    return false;
  }
}

function markPending(value) {
  try {
    if (value) localStorage.setItem(PENDING_KEY, "1");
    else localStorage.removeItem(PENDING_KEY);
  } catch {
    /* nothing to do */
  }
}

/* ---------- when to write ---------- */

// Called after every change to progress. One write per quiet moment, not one
// per tap. The flag stays on the device if the write cannot go out.
export function queueProgress() {
  if (!isSignedIn()) return;
  markPending(true);
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    flushProgress();
  }, WAIT);
}

// Pull first, merge, then write: a device that was offline does not overwrite
// what the other device did.
export async function flushProgress() {
  if (!isSignedIn() || running) return false;
  running = true;
  try {
    const token = await getToken();
    const user = sessionUser();
    if (!token || !user) return false;

    const rawRemote = await pull();
    const remote = rawRemote && typeof rawRemote === "object" ? migrateLegacyProjects(rawRemote).data : rawRemote;
    // Re-read after the pull: another sync (daily cloud history) may have landed meanwhile.
    const local = localProgress();
    const merged = remote === undefined ? local : mergeProgress(local, remote);
    saveLocal(merged);
    announce();

    const ok = await push(merged);
    if (ok) {
      markPending(false);
      localStorage.setItem(OWNER_KEY, user.id);
    } else {
      markPending(true);
    }
    return ok;
  } finally {
    running = false;
  }
}

/* ---------- on open ---------- */

// Returns { changed } when the device copy grew, so the screen can redraw.
export async function bootSync() {
  const session = await refreshSession();
  if (!session) return { signedIn: false, changed: false };

  const rawRemote = await pull();
  const migratedRemote = rawRemote && typeof rawRemote === "object" ? migrateLegacyProjects(rawRemote) : { changed: false, data: rawRemote };
  const remote = migratedRemote.data;
  // Re-read after the pull so a daily_scores pull that finished meanwhile is kept.
  const local = localProgress();

  if (remote === undefined) {
    // No network. Keep what is on the device and send it later.
    return { signedIn: true, changed: false, offline: true };
  }

  const owner = localStorage.getItem(OWNER_KEY);
  if (owner && owner !== session.user_id) {
    // Someone else used this device. Keep their copy aside, do not mix it in.
    try {
      localStorage.setItem(`${STORE_KEY}.previous`, JSON.stringify(local));
    } catch {
      /* best effort */
    }
    saveLocal(remote || empty());
    announce();
    localStorage.setItem(OWNER_KEY, session.user_id);
    return { signedIn: true, changed: true, replaced: true };
  }

  const merged = mergeProgress(local, remote);
  const changed = JSON.stringify(merged) !== JSON.stringify(local);
  saveLocal(merged);
  announce();
  localStorage.setItem(OWNER_KEY, session.user_id);

  // Push when the server copy is behind, not only when the device changed.
  const behind = !remote || migratedRemote.changed || JSON.stringify(remote) !== JSON.stringify(merged);
  if (behind || pending()) {
    const ok = await push(merged);
    if (ok) markPending(false);
    else markPending(true);
  }

  return { signedIn: true, changed };
}

// Try again when the connection returns, or when the tab comes back.
export function installSync() {
  const retry = () => {
    if (pending() && isSignedIn()) flushProgress();
  };
  window.addEventListener("online", retry);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") retry();
    else retry();
  });
  // Last chance to send work when the tab closes.
  window.addEventListener("pagehide", retry);
}
