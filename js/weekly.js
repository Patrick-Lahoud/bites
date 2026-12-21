// Weekly progress helpers shared by the app and the Friends tab.
// All weeks start on Monday at 00:00 local time. XP comes only from real finishes.

export const WEEKLY_XP = Object.freeze({ lesson: 10, challenge: 20, exit: 30 });
export const ACTIVITY_KINDS = Object.freeze(["lesson", "challenge", "exit"]);

export function xpForKind(kind) {
  return WEEKLY_XP[kind] || 0;
}

export function cleanKind(kind) {
  return kind === "challenge" || kind === "exit" ? kind : "lesson";
}

// Local calendar date key, YYYY-MM-DD.
export function localDateKey(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Monday 00:00 local time for the week that holds date.
export function startOfWeek(date = new Date()) {
  const d = date instanceof Date ? new Date(date.getTime()) : new Date(date);
  const day = (d.getDay() + 6) % 7; // Monday = 0, Sunday = 6
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function weekStartKey(date = new Date()) {
  return localDateKey(startOfWeek(date));
}

export function previousWeekStartKey(date = new Date()) {
  const s = startOfWeek(date);
  s.setDate(s.getDate() - 7);
  return localDateKey(s);
}

// Keep only real completion events, keyed by lesson key (catId:itemId).
export function cleanActivity(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out = {};
  for (const [key, event] of Object.entries(value)) {
    if (typeof key !== "string" || !/^[a-z-]+:\d+$/.test(key)) continue;
    if (!event || typeof event !== "object") continue;
    const t = Date.parse(event.at);
    if (!Number.isFinite(t)) continue;
    out[key] = { kind: cleanKind(event.kind), at: new Date(t).toISOString() };
  }
  return out;
}

// One item key can only have its first real finish counted once.
export function addActivityEvent(activity, key, kind, now = new Date()) {
  const current = cleanActivity(activity);
  if (current[key]) return current;
  current[key] = { kind: cleanKind(kind), at: (now instanceof Date ? now : new Date(now)).toISOString() };
  return current;
}

// Totals for the local Monday-to-Sunday week that holds now.
export function weeklySummary(activity, now = new Date()) {
  const events = cleanActivity(activity);
  const when = now instanceof Date ? now : new Date(now);
  const start = startOfWeek(when);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  const startMs = start.getTime();
  const endMs = end.getTime();

  let xp = 0;
  let lessons = 0;
  let challenges = 0;
  let exits = 0;
  const days = new Set();

  for (const event of Object.values(events)) {
    const t = Date.parse(event.at);
    if (!Number.isFinite(t) || t < startMs || t >= endMs) continue;
    xp += xpForKind(event.kind);
    if (event.kind === "lesson") lessons += 1;
    else if (event.kind === "challenge") challenges += 1;
    else if (event.kind === "exit") exits += 1;
    days.add(localDateKey(new Date(t)));
  }

  return {
    weekStartKey: localDateKey(start),
    xp,
    lessons,
    challenges,
    exits,
    activeDays: days.size
  };
}

export function weekRangeLabel(now = new Date()) {
  const start = startOfWeek(now);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  const fmt = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return `${fmt(start)} – ${fmt(end)}`;
}

export function latestActivityIso(activity) {
  let latest = 0;
  for (const event of Object.values(cleanActivity(activity))) {
    const t = Date.parse(event.at);
    if (t > latest) latest = t;
  }
  return latest ? new Date(latest).toISOString() : null;
}
