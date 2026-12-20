// Small weekly XP sync shared by the app after a finish and by Friends.
// Kept apart from the Friends page code so the app does not load that tab early.

import { api, getToken, isSignedIn, sessionUser } from "./auth.js?v=206";
import { latestActivityIso, weeklySummary } from "./weekly.js?v=206";

const R = {
  profiles: "/rest/v1/profiles",
  weekly_xp: "/rest/v1/weekly_xp"
};

export async function syncMyWeeklyXp(activity, options = {}) {
  if (!isSignedIn()) return false;
  const token = await getToken();
  const user = sessionUser();
  if (!token || !user) return false;

  const when = options.now instanceof Date ? options.now : new Date();
  const summary = weeklySummary(activity || {}, when);
  const nowIso = when.toISOString();
  const row = {
    user_id: user.id,
    week_start: summary.weekStartKey,
    xp: summary.xp,
    lessons: summary.lessons,
    challenges: summary.challenges,
    active_days: summary.activeDays,
    updated_at: nowIso
  };

  const calls = [
    api(`${R.weekly_xp}?on_conflict=user_id,week_start`, {
      method: "POST",
      token,
      body: [row],
      extra: { Prefer: "resolution=merge-duplicates,return=minimal", Accept: "application/json" }
    })
  ];

  if (options.updateProfile) {
    const streak = Math.max(0, Math.round(Number(options.streak) || 0));
    const lastActive = latestActivityIso(activity || {}) || (typeof options.lastActive === "string" && options.lastActive ? options.lastActive : null);
    const patch = { streak, updated_at: nowIso };
    if (lastActive) patch.last_active = lastActive;
    calls.push(
      api(`${R.profiles}?user_id=eq.${encodeURIComponent(user.id)}`, {
        method: "PATCH",
        token,
        body: patch,
        extra: { Prefer: "return=minimal", Accept: "application/json" }
      })
    );
  }

  try {
    const results = await Promise.all(calls);
    return results.every((r) => r.ok);
  } catch {
    return false;
  }
}
