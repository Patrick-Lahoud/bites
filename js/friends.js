// Friends tab: profiles, add by username or code, requests, weekly league and
// shared weekly quests. Every number comes from real weekly finishes.
// Calls happen only when the page opens or after an action finishes.

import { api, getToken, isSignedIn, sessionUser, rememberNextPage } from "./auth.js?v=224";
import { playSound, primeSound } from "./sound.js?v=224";
import { syncMyWeeklyXp } from "./weekly-sync.js?v=224";
import { reduceMotion } from "./motion.js?v=224";
import {
  latestActivityIso,
  previousWeekStartKey,
  weekRangeLabel,
  weekStartKey,
  weeklySummary
} from "./weekly.js?v=224";

const R = {
  profiles: "/rest/v1/profiles",
  friendships: "/rest/v1/friendships",
  friend_requests: "/rest/v1/friend_requests",
  weekly_xp: "/rest/v1/weekly_xp",
  friend_quests: "/rest/v1/friend_quests",
  weekly_results: "/rest/v1/weekly_results"
};

const TIERS = ["Bronze", "Silver", "Gold"];

const QUESTS = {
  lessons: {
    key: "lessons",
    title: "Finish 10 lessons together",
    desc: "Every lesson you or your friend finishes this week counts toward the goal.",
    target: 10
  },
  days: {
    key: "days",
    title: "Get 5 active days together",
    desc: "A day counts when either of you finishes a lesson, a challenge or an exit ticket.",
    target: 5
  },
  challenges: {
    key: "challenges",
    title: "Finish 2 challenges each",
    desc: "Only challenge finishes count, with up to two from each of you.",
    target: 4
  }
};
const QUEST_ORDER = ["lessons", "days", "challenges"];

const svg = (body) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const ICON = {
  users: svg('<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0111 0"/><path d="M16 5.6a3 3 0 010 5.8"/><path d="M17 14.4a5.5 5.5 0 013.5 4.6"/>'),
  copy: svg('<rect x="8" y="8" width="11" height="11" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>'),
  star: svg('<path d="M12 3.6l2.5 5.6 6 .7-4.4 4.1 1.2 5.9L12 17l-5.3 2.9 1.2-5.9L3.5 9.9l6-.7z"/>'),
  flame: svg('<path d="M12 3c.5 3-1.5 4.4-2.8 6C7.8 10.7 6.5 12.4 6.5 15a5.5 5.5 0 0011 0c0-2-1-3.7-2.3-5.2-.4 1.2-1.1 2-2 2.4.5-3.2-.4-6.6-1.2-9.2z"/>'),
  arrowUp: svg('<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>'),
  arrowDown: svg('<path d="M12 5v14"/><path d="M6 13l6 6 6-6"/>'),
  trophy: svg('<path d="M8 4h8v4a4 4 0 01-8 0V4z"/><path d="M8 6H5a3 3 0 003 3"/><path d="M16 6h3a3 3 0 01-3 3"/><path d="M12 12v4"/><path d="M8 20h8"/><path d="M9 16h6v4H9z"/>'),
  plus: svg('<path d="M12 5v14"/><path d="M5 12h14"/>'),
  check: svg('<path d="M4.5 12.5l5 5L19.5 6.5"/>'),
  gift: svg('<rect x="4" y="9" width="16" height="11" rx="2.5"/><path d="M12 9v11"/><path d="M4 13h16"/><path d="M12 9C10.5 6 7 6 7 8.5S10 9 12 9z"/><path d="M12 9c1.5-3 5-3 5-.5S14 9 12 9z"/>')
};

/* ---------- small helpers ---------- */

const esc = (value) =>
  String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const num = (value) => Math.max(0, Math.round(Number(value) || 0));

function rowsOf(json) {
  return Array.isArray(json) ? json : json && typeof json === "object" ? [json] : [];
}

function firstRow(json) {
  return rowsOf(json)[0] || {};
}

function initialOf(name) {
  return String(name || "?").trim().charAt(0).toUpperCase() || "?";
}

function streakLabel(days) {
  const n = Math.max(0, Math.round(Number(days) || 0));
  if (n === 0) return "No streak yet";
  return `${n} day${n === 1 ? "" : "s"} streak`;
}

function lastActiveHint(iso, now = new Date()) {
  if (!iso) return "No recent activity yet";
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "No recent activity yet";
  const diff = Math.max(0, now.getTime() - t);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "Active just now";
  if (minutes < 60) return `Active ${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Active ${hours} h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Active yesterday";
  return `Active ${days} days ago`;
}

function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function questForWeek(friendshipId, weekKey) {
  return QUESTS[QUEST_ORDER[hashString(`${friendshipId}:${weekKey}`) % QUEST_ORDER.length]];
}

function questState(questKey, mine, theirs, friendName = "friend") {
  const my = mine || {};
  const other = theirs || {};
  const who = `@${friendName}`;
  const myLessons = num(my.lessons);
  const theirLessons = num(other.lessons);
  const myDays = num(my.activeDays);
  const theirDays = num(other.activeDays);
  const myChallenges = Math.min(num(my.challenges), 2);
  const theirChallenges = Math.min(num(other.challenges), 2);

  let progress;
  let target;
  let detail;
  if (questKey === "days") {
    progress = myDays + theirDays;
    target = QUESTS.days.target;
    detail = `You: ${myDays} ${myDays === 1 ? "day" : "days"} · ${who}: ${theirDays} ${theirDays === 1 ? "day" : "days"}`;
  } else if (questKey === "challenges") {
    progress = myChallenges + theirChallenges;
    target = QUESTS.challenges.target;
    detail = `You: ${myChallenges}/2 · ${who}: ${theirChallenges}/2`;
  } else {
    progress = myLessons + theirLessons;
    target = QUESTS.lessons.target;
    detail = `You: ${myLessons} ${myLessons === 1 ? "lesson" : "lessons"} · ${who}: ${theirLessons} ${theirLessons === 1 ? "lesson" : "lessons"}`;
  }

  const done = progress >= target;
  const pct = Math.round((Math.min(progress, target) / target) * 100);
  return { progress, target, done, pct, detail };
}

function zoneFor(boardSize, rank) {
  if (boardSize >= 4 && rank <= 3) return "promotion";
  if (boardSize >= 6 && rank > boardSize - 3) return "demotion";
  return "";
}

function sortBoard(entries) {
  return entries.slice().sort((a, b) => {
    if (b.xp !== a.xp) return b.xp - a.xp;
    const byName = a.username.localeCompare(b.username, undefined, { sensitivity: "base" });
    if (byName !== 0) return byName;
    return String(a.userId).localeCompare(String(b.userId));
  });
}

function buildBoard(entries) {
  const sorted = sortBoard(entries);
  return sorted.map((entry, index) => {
    const rank = index + 1;
    return { ...entry, rank, zone: zoneFor(sorted.length, rank) };
  });
}

function promote(tier) {
  const i = TIERS.indexOf(tier);
  return TIERS[Math.min(TIERS.length - 1, Math.max(0, i) + 1)];
}

function demote(tier) {
  const i = TIERS.indexOf(tier);
  return TIERS[Math.max(0, Math.max(0, i) - 1)];
}

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall back below */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

async function rpc(name, body, token) {
  return api(`/rest/v1/rpc/${name}`, {
    method: "POST",
    token,
    body,
    extra: { Accept: "application/json" }
  });
}

/* ---------- weekly XP sync (shared with the app) ---------- */

export { syncMyWeeklyXp };

// Exported for small checks; the page itself uses these helpers too.
export { buildBoard, questForWeek, questState };

/* ---------- the page ---------- */

export function renderFriends(host, context = {}) {
  let alive = true;
  let model = null;
  let notice = null;
  let addBusy = false;
  let actionBusy = false;
  let mobileTab = "people";

  const getActivity = () => (typeof context.getActivity === "function" ? context.getActivity() : {});
  const getStreak = () => Math.max(0, Math.round(Number(typeof context.getStreak === "function" ? context.getStreak() : 0) || 0));

  /* ----- shared HTML pieces ----- */

  function headerHtml() {
    return `
      <header class="screen-head friends-head friends-hero friend-rise">
        <div class="friends-hero-copy">
          <p class="kicker">Friends</p>
          <h1 class="page-title">Learn together</h1>
          <p class="page-lead">Compare this week's XP, climb your league and finish a new quest together every Monday.</p>
        </div>
        <span class="friends-hero-mark" aria-hidden="true">${ICON.users}</span>
      </header>`;
  }

  function noticeHtml() {
    if (!notice) return "";
    const tone = notice.tone === "bad" ? "bad" : notice.tone === "good" ? "good" : "info";
    return `<div class="friends-notice friends-notice--${tone}" role="status">${esc(notice.text)}</div>`;
  }

  function paintGate() {
    host.innerHTML = `
      <section class="screen friends-screen friends-gate-screen">
        <div class="friends-gate friend-rise">
          <span class="friends-gate-icon" aria-hidden="true">${ICON.users}</span>
          <p class="kicker">Friends</p>
          <h1 class="page-title">Learn together</h1>
          <p class="friends-gate-lead">Friends need an account. Sign in or make one to add friends, share a weekly league and start a new quest together.</p>
          <div class="friends-gate-actions">
            <a class="btn btn--primary btn--lg" id="gate-signin" href="#/login">Sign in</a>
            <a class="btn btn--soft btn--lg" id="gate-join" href="#/join">Make an account</a>
          </div>
          <p class="friends-gate-note">It is free, and your email address is never shown to friends.</p>
        </div>
      </section>`;
    // After sign-in, come back to Friends.
    const keep = () => rememberNextPage("#/friends");
    ["gate-signin", "gate-join"].forEach((id) => {
      const el = host.querySelector(`#${id}`);
      if (el) el.addEventListener("click", keep);
    });
  }

  function paintLoading() {
    host.innerHTML = `
      <section class="screen friends-screen">
        ${headerHtml()}
        <div class="friends-card friends-placeholder-card friends-loading" role="status">
          <span class="friends-spinner" aria-hidden="true"></span>
          <p>Loading friends…</p>
        </div>
      </section>`;
  }

  function paintPlaceholder(offline) {
    const title = offline ? "Friends is offline" : "Friends is not available right now";
    const text = offline
      ? "We could not reach Friends right now. Check your connection and try again."
      : "We could not load Friends right now. Your progress is safe. Try again in a moment.";
    host.innerHTML = `
      <section class="screen friends-screen">
        ${headerHtml()}
        <div class="friends-card friends-placeholder-card friend-rise">
          <span class="friends-placeholder-icon" aria-hidden="true">${ICON.users}</span>
          <h2>${title}</h2>
          <p>${text}</p>
          <button class="btn btn--primary" id="friends-retry" type="button">Try again</button>
        </div>
      </section>`;
    const retry = host.querySelector("#friends-retry");
    if (retry) retry.addEventListener("click", () => loadDashboard());
  }

  function paintOnboarding() {
    host.innerHTML = `
      <section class="screen friends-screen friends-onboard-screen">
        ${headerHtml()}
        <div class="friends-card friends-onboard friend-rise">
          <span class="friends-onboard-icon" aria-hidden="true">${ICON.users}</span>
          <h2>Pick your username</h2>
          <p class="friends-onboard-lead">Friends use this name and your friend code to find you. Your email address stays private.</p>
          <form id="profile-form" class="friends-onboard-form" novalidate>
            <label class="friends-label" for="profile-username">Username</label>
            <input id="profile-username" class="friends-input" name="username" type="text" inputmode="text" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="e.g. patrick_42" aria-describedby="profile-hint" />
            <p class="friends-hint" id="profile-hint">3 to 20 letters, numbers or underscores.</p>
            <p class="friends-form-msg" id="profile-msg" role="status" hidden></p>
            <button class="btn btn--primary btn--lg" id="profile-save" type="submit" data-no-sound>Create my profile</button>
          </form>
        </div>
      </section>`;
    const form = host.querySelector("#profile-form");
    const input = host.querySelector("#profile-username");
    const msg = host.querySelector("#profile-msg");
    if (form && input) {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        await saveUsername(input.value, msg, form, true);
      });
    }
  }

  /* ----- data ----- */

  async function loadDashboard(next = {}) {
    if (!alive) return;
    notice = next && next.notice ? next.notice : null;
    if (!model || !model.profile) paintLoading();

    const token = await getToken();
    const user = sessionUser();
    if (!alive) return;
    if (!token || !user) {
      paintGate();
      return;
    }

    // Let the boot progress merge land first, so weekly XP is correct across devices.
    if (typeof context.waitForSync === "function") {
      try {
        await context.waitForSync();
      } catch {
        /* offline: use the device copy */
      }
      if (!alive) return;
    }

    const now = new Date();
    const activity = getActivity();
    const streak = getStreak();
    const userId = encodeURIComponent(user.id);

    const profileRes = await api(
      `${R.profiles}?select=user_id,username,friend_code,streak,last_active&user_id=eq.${userId}`,
      { token, extra: { Accept: "application/json" } }
    );
    if (!alive) return;
    if (!profileRes.ok) {
      paintPlaceholder(!!profileRes.offline);
      return;
    }

    const profileRow = rowsOf(profileRes.json)[0] || null;
    if (!profileRow) {
      model = { profile: null };
      paintOnboarding();
      return;
    }

    const profile = {
      userId: profileRow.user_id,
      username: profileRow.username,
      friendCode: profileRow.friend_code,
      // Same streak number as the header and the league row: take the local
      // streak, and the synced value if it is higher.
      streak: Math.max(num(profileRow.streak), streak),
      lastActive: profileRow.last_active || null
    };
    const summary = weeklySummary(activity, now);
    const weekKey = weekStartKey(now);
    const prevKey = previousWeekStartKey(now);

    // Natural moment: page open. Refresh our own weekly row and profile stats.
    syncMyWeeklyXp(activity, { updateProfile: true, streak, now }).catch(() => {});

    const [friendsRes, requestsRes, xpRes, questsRes, resultsRes] = await Promise.all([
      api(`${R.friendships}?select=id,user_a,user_b,created_at`, { token, extra: { Accept: "application/json" } }),
      api(`${R.friend_requests}?select=id,from_user,to_user,created_at&order=created_at.desc`, { token, extra: { Accept: "application/json" } }),
      api(`${R.weekly_xp}?select=user_id,week_start,xp,lessons,challenges,active_days,updated_at&week_start=in.(${prevKey},${weekKey})`, { token, extra: { Accept: "application/json" } }),
      api(`${R.friend_quests}?select=friendship_id,week_start,quest_key,completed_at&week_start=eq.${weekKey}`, { token, extra: { Accept: "application/json" } }),
      api(`${R.weekly_results}?select=week_start,tier,placement,board_size&user_id=eq.${userId}&order=week_start.desc&limit=8`, { token, extra: { Accept: "application/json" } })
    ]);
    if (!alive) return;

    const core = [friendsRes, requestsRes, xpRes, questsRes, resultsRes];
    if (core.some((res) => !res.ok)) {
      paintPlaceholder(core.some((res) => res.offline));
      return;
    }

    const friendshipRows = rowsOf(friendsRes.json);
    const requestRows = rowsOf(requestsRes.json);
    const xpRows = rowsOf(xpRes.json);
    const questRows = rowsOf(questsRes.json);
    const resultRows = rowsOf(resultsRes.json);

    // Only usernames and public profile fields are fetched. Email is never requested.
    const otherIds = new Set();
    for (const f of friendshipRows) {
      const other = f.user_a === user.id ? f.user_b : f.user_a;
      if (other && other !== user.id) otherIds.add(other);
    }
    for (const r of requestRows) {
      const other = r.from_user === user.id ? r.to_user : r.from_user;
      if (other && other !== user.id) otherIds.add(other);
    }

    const profileMap = new Map();
    if (otherIds.size) {
      const list = [...otherIds].map((id) => encodeURIComponent(id)).join(",");
      const otherRes = await api(
        `${R.profiles}?select=user_id,username,friend_code,streak,last_active&user_id=in.(${list})`,
        { token, extra: { Accept: "application/json" } }
      );
      if (!alive) return;
      if (!otherRes.ok) {
        paintPlaceholder(!!otherRes.offline);
        return;
      }
      for (const row of rowsOf(otherRes.json)) {
        profileMap.set(row.user_id, {
          userId: row.user_id,
          username: row.username,
          friendCode: row.friend_code,
          streak: num(row.streak),
          lastActive: row.last_active || null
        });
      }
    }

    const xpCurrent = new Map();
    const xpPrevious = new Map();
    for (const row of xpRows) {
      const target = row.week_start === weekKey ? xpCurrent : row.week_start === prevKey ? xpPrevious : null;
      if (target) target.set(row.user_id, row);
    }

    const seen = new Set();
    const friends = [];
    for (const f of friendshipRows) {
      const other = f.user_a === user.id ? f.user_b : f.user_a;
      if (!other || other === user.id || seen.has(other)) continue;
      const person = profileMap.get(other);
      if (!person) continue;
      seen.add(other);
      const row = xpCurrent.get(other);
      friends.push({
        friendshipId: f.id,
        userId: other,
        username: person.username,
        streak: person.streak,
        lastActive: person.lastActive,
        week: {
          xp: row ? num(row.xp) : 0,
          lessons: row ? num(row.lessons) : 0,
          challenges: row ? num(row.challenges) : 0,
          activeDays: row ? num(row.active_days) : 0
        }
      });
    }
    friends.sort((a, b) => a.username.localeCompare(b.username, undefined, { sensitivity: "base" }));

    const incoming = requestRows
      .filter((r) => r.to_user === user.id && r.from_user !== user.id)
      .map((r) => ({
        id: r.id,
        userId: r.from_user,
        username: profileMap.get(r.from_user)?.username || "Bytelette player"
      }));
    const outgoing = requestRows
      .filter((r) => r.from_user === user.id && r.to_user !== user.id)
      .map((r) => ({
        id: r.id,
        userId: r.to_user,
        username: profileMap.get(r.to_user)?.username || "Bytelette player"
      }));

    // League table: me plus accepted friends, all real people.
    const board = buildBoard([
      { userId: user.id, username: profile.username, xp: summary.xp, streak, isMe: true },
      ...friends.map((f) => ({ userId: f.userId, username: f.username, xp: f.week.xp, streak: f.streak, isMe: false }))
    ]);

    // Weekly rollover: store one small result per user for this week.
    const results = resultRows
      .map((r) => ({
        week_start: r.week_start,
        tier: TIERS.includes(r.tier) ? r.tier : "Bronze",
        placement: Number.isInteger(r.placement) && r.placement > 0 ? r.placement : null,
        board_size: Number.isInteger(r.board_size) && r.board_size > 0 ? r.board_size : null
      }))
      .sort((a, b) => String(b.week_start).localeCompare(String(a.week_start)));

    let currentResult = results.find((r) => r.week_start === weekKey) || null;
    let tier = currentResult ? currentResult.tier : results[0]?.tier || "Bronze";
    let leagueWrite = null;

    if (!currentResult) {
      let placement = null;
      let boardSize = null;
      let nextTier = tier;
      const hadPreviousWeek = xpRows.some((row) => row.week_start === prevKey);
      if (hadPreviousWeek) {
        const previousEntries = [
          { userId: user.id, username: profile.username, xp: num(xpPrevious.get(user.id)?.xp), isMe: true },
          ...friends.map((f) => ({ userId: f.userId, username: f.username, xp: num(xpPrevious.get(f.userId)?.xp), isMe: false }))
        ];
        const previousBoard = buildBoard(previousEntries);
        const myRow = previousBoard.find((row) => row.isMe);
        if (myRow) {
          placement = myRow.rank;
          boardSize = previousBoard.length;
          if (myRow.zone === "promotion") nextTier = promote(tier);
          else if (myRow.zone === "demotion") nextTier = demote(tier);
        }
      }
      tier = nextTier;
      leagueWrite = {
        user_id: user.id,
        week_start: weekKey,
        tier,
        placement,
        board_size: boardSize,
        updated_at: now.toISOString()
      };
      currentResult = leagueWrite;
    }

    if (leagueWrite) {
      // Natural moment: page open at the start of a new week.
      api(`${R.weekly_results}?on_conflict=user_id,week_start`, {
        method: "POST",
        token,
        body: [leagueWrite],
        extra: { Prefer: "resolution=merge-duplicates,return=minimal", Accept: "application/json" }
      }).catch(() => {});
    }

    // Shared quests: one deterministic quest for each friendship, fresh each week.
    const existingQuests = new Map(questRows.map((q) => [q.friendship_id, q]));
    const questWrites = [];
    const quests = friends.map((f) => {
      const def = questForWeek(f.friendshipId, weekKey);
      const existing = existingQuests.get(f.friendshipId);
      const state = questState(def.key, summary, f.week, f.username);
      let completedAt = existing && typeof existing.completed_at === "string" ? existing.completed_at : null;
      if (state.done && !completedAt) completedAt = now.toISOString();
      const needsWrite = !existing || existing.quest_key !== def.key || (state.done && !existing.completed_at) || (state.done && !completedAt);
      if (needsWrite) {
        questWrites.push({
          friendship_id: f.friendshipId,
          week_start: weekKey,
          quest_key: def.key,
          completed_at: completedAt,
          updated_at: now.toISOString()
        });
      }
      return {
        friendshipId: f.friendshipId,
        friendUserId: f.userId,
        friendUsername: f.username,
        def,
        state,
        done: state.done,
        completedAt
      };
    });

    if (questWrites.length) {
      // Natural moment: page open with new friendships or a finished quest.
      api(`${R.friend_quests}?on_conflict=friendship_id,week_start`, {
        method: "POST",
        token,
        body: questWrites,
        extra: { Prefer: "resolution=merge-duplicates,return=minimal", Accept: "application/json" }
      }).catch(() => {});
    }

    model = {
      profile,
      summary,
      weekKey,
      prevKey,
      now,
      friends,
      incoming,
      outgoing,
      board,
      tier,
      result: currentResult,
      quests
    };
    paintDashboard();
  }

  /* ----- dashboard HTML ----- */

  function profileCardHtml() {
    const p = model.profile;
    const streak = Math.max(0, Math.round(Number(p.streak) || 0));
    const xp = model.summary && Number.isFinite(model.summary.xp) ? model.summary.xp : 0;
    return `
      <section class="friends-profile-card friend-rise" data-fm-panel="people" aria-label="Your friend profile">
        <div class="friends-profile-top">
          <span class="friends-avatar friends-avatar--lg" aria-hidden="true">${esc(initialOf(p.username))}</span>
          <div class="friends-profile-main">
            <div class="friends-profile-name-row">
              <h2 class="friends-username">@${esc(p.username)}</h2>
              <span class="friends-public-chip">Public profile</span>
            </div>
            <div class="friends-profile-stats">
              <span class="friends-pill friends-pill--flame">${ICON.flame}<b>${streak}</b> day${streak === 1 ? "" : "s"} streak</span>
              <span class="friends-pill friends-pill--xp">${ICON.star}<b>${xp}</b> XP this week</span>
            </div>
          </div>
          <div class="friends-profile-actions">
            <button class="btn btn--ghost btn--sm" id="edit-username" type="button" aria-expanded="false" data-no-sound>Change username</button>
          </div>
        </div>
        <div class="friends-code-row">
          <span class="friends-code-label">Friend code</span>
          <code class="friends-code" id="friend-code">${esc(p.friendCode)}</code>
          <button class="btn btn--primary btn--sm" id="copy-code" type="button" data-no-sound>${ICON.copy}Copy code</button>
        </div>
        <p class="friends-profile-hint">Share your username or code so a friend can add you. Only your username, code, streak and weekly XP are shared. Your email stays private.</p>
        <form id="username-form" class="friends-username-form" hidden novalidate>
          <label class="friends-label" for="username-input">New username</label>
          <div class="friends-add-form">
            <input id="username-input" class="friends-input" name="username" type="text" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" aria-describedby="username-hint" />
            <button class="btn btn--primary" type="submit" data-no-sound>Save username</button>
            <button class="btn btn--ghost" id="username-cancel" type="button" data-no-sound>Cancel</button>
          </div>
          <p class="friends-hint" id="username-hint">3 to 20 letters, numbers or underscores.</p>
          <p class="friends-form-msg" id="username-msg" role="status" hidden></p>
        </form>
      </section>`;
  }

  function addFriendCardHtml() {
    return `
      <section class="friends-card friends-add-card friend-rise" id="add-friend" data-fm-panel="people" aria-labelledby="add-friend-title">
        <div class="friends-add-head">
          <span class="friends-add-icon" aria-hidden="true">${ICON.plus}</span>
          <div class="friends-card-head">
            <h2 id="add-friend-title">Add a friend</h2>
            <p>Enter their username or friend code. They will get a request to accept.</p>
          </div>
        </div>
        <form id="add-friend-form" class="friends-add-form" novalidate>
          <label class="friends-sr-only" for="friend-query">Username or friend code</label>
          <input id="friend-query" class="friends-input" name="friend" type="text" maxlength="40" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Username or friend code" />
          <button class="btn btn--primary btn--lg friends-add-btn" type="submit" data-no-sound>Send request</button>
        </form>
        <p class="friends-form-msg" id="add-friend-msg" role="status" hidden></p>
      </section>`;
  }

  function leagueCardHtml() {
    const b = model.board;
    const n = b.length;
    const tierClass = model.tier.toLowerCase();
    const rows = b
      .map((row, index) => {
        const zoneClass = row.zone ? ` zone-${row.zone}` : "";
        const meClass = row.isMe ? " is-me" : "";
        const podium = index < 3 ? ` is-podium is-podium-${index + 1}` : "";
        const zoneLabel = row.zone === "promotion" ? "Promotion zone" : row.zone === "demotion" ? "Demotion zone" : "";
        return `
          <li class="league-row${zoneClass}${meClass}${podium} friend-rise" style="--i:${index}" data-leaderboard-row="${esc(row.userId)}" data-zone="${esc(row.zone)}" data-xp="${row.xp}">
            <span class="league-rank" aria-label="Rank ${row.rank}">${row.rank}</span>
            <span class="friends-avatar friends-avatar--sm${row.isMe ? "" : " friends-avatar--alt"}" aria-hidden="true">${esc(initialOf(row.username))}</span>
            <div class="league-person">
              <div class="league-name-row">
                <span class="league-name">@${esc(row.username)}</span>
                ${row.isMe ? '<span class="league-you">You</span>' : ""}
              </div>
              <div class="league-meta">
                <b class="league-xp">${row.xp} XP</b>
                <span class="league-sep" aria-hidden="true">·</span>
                <span>${esc(streakLabel(row.streak))}</span>
              </div>
              ${zoneLabel ? `<span class="league-zone league-zone--${row.zone}">${row.zone === "promotion" ? ICON.arrowUp : ICON.arrowDown}${zoneLabel}</span>` : ""}
            </div>
          </li>`;
      })
      .join("");

    const showPromo = n >= 4;
    const showDemo = n >= 6;
    let note = "";
    if (n < 4) {
      note = n === 1
        ? "Your board has just you for now. Add friends to open the promotion zone. No bots, only real people."
        : `You have ${n} people on the board. Add ${4 - n} more to open the promotion zone. No bots, only real people.`;
    } else if (n < 6) {
      note = "The demotion zone opens when 6 people are on the board.";
    }
    const lastWeek = model.result && model.result.placement && model.result.board_size >= 2
      ? `<p class="league-last">Last week you finished #${model.result.placement} of ${model.result.board_size}.</p>`
      : "";

    return `
      <section class="league-card friend-rise" data-fm-panel="league" aria-labelledby="league-title">
        <div class="league-head">
          <div class="league-head-main">
            <p class="league-eyebrow">${ICON.trophy} Weekly league</p>
            <h2 class="league-title" id="league-title">${esc(model.tier)} league</h2>
            <p class="league-week">${esc(weekRangeLabel(model.now))} · Resets Monday at 00:00</p>
          </div>
          <div class="league-tier league-tier--${esc(tierClass)}" aria-label="${esc(model.tier)} league">
            ${ICON.star}<span>${esc(model.tier)}</span>
          </div>
        </div>
        <div class="league-zones">
          ${showPromo
            ? `<span class="league-key league-key--promotion">${ICON.arrowUp}Top 3 move up</span>`
            : `<span class="league-key league-key--quiet">Promotion zone opens with 4 people</span>`}
          ${showDemo ? `<span class="league-key league-key--demotion">${ICON.arrowDown}Bottom 3 move down</span>` : ""}
        </div>
        ${lastWeek}
        <ol class="league-board" aria-label="This week's leaderboard">${rows}</ol>
        ${note ? `<p class="league-note">${esc(note)}</p>` : ""}
        ${n < 4
          ? `<div class="league-invite">
              <div class="league-invite-copy">
                <b>Invite a friend to your league</b>
                <span>Share your friend code or add a friend to fill the board.</span>
              </div>
              <button class="btn btn--soft btn--sm" type="button" data-focus-add>Add a friend</button>
            </div>`
          : ""}
        <p class="league-xp-note">XP comes only from real finishes this week: 10 for a lesson, 20 for a challenge and 30 for an exit ticket.</p>
      </section>`;
  }

  function requestsCardHtml() {
    const { incoming, outgoing } = model;
    if (!incoming.length && !outgoing.length) return "";
    const incomingHtml = incoming.length
      ? `<h3 class="friends-subhead">Incoming requests</h3>
         <ul class="request-list">
           ${incoming
             .map((r) => `
               <li class="request-row" data-request-id="${esc(r.id)}">
                 <span class="friends-avatar friends-avatar--sm friends-avatar--alt" aria-hidden="true">${esc(initialOf(r.username))}</span>
                 <div class="request-info">
                   <span class="request-name">@${esc(r.username)}</span>
                   <span class="request-sub">Wants to be friends</span>
                 </div>
                 <div class="request-actions">
                   <button class="btn btn--leaf btn--sm" type="button" data-accept="${esc(r.id)}" data-name="${esc(r.username)}" data-no-sound>${ICON.check}Accept</button>
                   <button class="btn btn--soft btn--sm" type="button" data-decline="${esc(r.id)}" data-name="${esc(r.username)}" data-no-sound>Decline</button>
                 </div>
               </li>`)
             .join("")}
         </ul>`
      : "";
    const outgoingHtml = outgoing.length
      ? `<h3 class="friends-subhead">Sent requests</h3>
         <ul class="request-list">
           ${outgoing
             .map((r) => `
               <li class="request-row" data-outgoing-id="${esc(r.id)}">
                 <span class="friends-avatar friends-avatar--sm" aria-hidden="true">${esc(initialOf(r.username))}</span>
                 <div class="request-info">
                   <span class="request-name">@${esc(r.username)}</span>
                   <span class="request-sub">Waiting for a reply</span>
                 </div>
                 <div class="request-actions">
                   <button class="btn btn--soft btn--sm" type="button" data-cancel="${esc(r.id)}" data-name="${esc(r.username)}" data-no-sound>Cancel request</button>
                 </div>
               </li>`)
             .join("")}
         </ul>`
      : "";
    return `
      <section class="friends-card friends-requests friend-rise" data-fm-panel="people" aria-labelledby="requests-title">
        <div class="friends-card-head friends-card-head--row">
          <h2 id="requests-title">Friend requests</h2>
          <span class="friends-count">${incoming.length + outgoing.length}</span>
        </div>
        ${incomingHtml}
        ${outgoingHtml}
      </section>`;
  }

  function questsHtml() {
    const p = model.profile;
    const myInitial = initialOf(p.username);
    const cards = model.quests
      .map((q, index) => {
        const shown = Math.min(q.state.progress, q.state.target);
        const pct = q.state.pct;
        return `
          <article class="quest-card${q.done ? " is-done" : ""} friend-rise" style="--i:${index}" data-quest-card="${esc(q.friendshipId)}" data-quest-key="${esc(q.def.key)}" data-quest-done="${q.done ? "true" : "false"}">
            <div class="quest-top">
              <div class="quest-people">
                <span class="friends-avatar friends-avatar--sm" aria-hidden="true">${esc(myInitial)}</span>
                <span class="friends-avatar friends-avatar--sm friends-avatar--alt" aria-hidden="true">${esc(initialOf(q.friendUsername))}</span>
                <span class="quest-names">@${esc(p.username)} + @${esc(q.friendUsername)}</span>
              </div>
              ${q.done ? `<span class="quest-badge">${ICON.star}Quest complete</span>` : `<span class="quest-week">This week</span>`}
            </div>
            <div class="quest-title-row">
              <span class="quest-icon" aria-hidden="true">${ICON.gift}</span>
              <h3 class="quest-title">${esc(q.def.title)}</h3>
            </div>
            <p class="quest-desc">${esc(q.def.desc)}</p>
            <div class="quest-progress-line">
              <div class="progress-line-top"><span>Together</span><b>${shown} / ${q.state.target}</b></div>
              <span class="meter quest-meter" role="progressbar" aria-label="Quest progress" aria-valuemin="0" aria-valuemax="${q.state.target}" aria-valuenow="${shown}"><i style="width:${pct}%"></i></span>
            </div>
            <p class="quest-detail">${esc(q.state.detail)}</p>
          </article>`;
      })
      .join("");

    return `
      <section class="friends-quests" data-fm-panel="quests" aria-labelledby="quests-title">
        <div class="friends-section-head">
          <div>
            <h2 id="quests-title">Friend quests</h2>
            <p>One shared goal for each friendship. Progress counts both of you, and a fresh quest starts every Monday.</p>
          </div>
          <span class="friends-section-mark friends-section-mark--quest" aria-hidden="true">${ICON.gift}</span>
        </div>
        ${model.quests.length
          ? `<div class="quest-grid">${cards}</div>`
          : `<div class="friends-card friends-empty">
              <b>No quests yet</b>
              <p>Add a friend and accept their request to start a shared weekly quest. The quest appears as soon as you are friends.</p>
            </div>`}
      </section>`;
  }

  function friendsCardHtml() {
    const rows = model.friends
      .map((f, index) => `
        <li class="friend-row friend-rise" style="--i:${index}" data-friend-row="${esc(f.userId)}">
          <span class="friends-avatar friends-avatar--sm friends-avatar--alt" aria-hidden="true">${esc(initialOf(f.username))}</span>
          <div class="friend-info">
            <span class="friend-name">@${esc(f.username)}</span>
            <span class="friend-sub">${ICON.flame}<span>${esc(streakLabel(f.streak))}</span><span class="friend-dot" aria-hidden="true">·</span><span>${esc(lastActiveHint(f.lastActive, model.now))}</span></span>
          </div>
          <div class="friend-xp"><b>${f.week.xp}</b><span>XP this week</span></div>
          <div class="friend-actions">
            <button class="btn btn--ghost btn--sm friend-remove" type="button" data-remove-friend="${esc(f.friendshipId)}" data-remove-name="${esc(f.username)}" data-no-sound>Remove</button>
          </div>
        </li>`)
      .join("");

    return `
      <section class="friends-card friends-list-card friend-rise" data-fm-panel="people" aria-labelledby="friends-list-title">
        <div class="friends-card-head friends-card-head--row">
          <h2 id="friends-list-title">Your friends</h2>
          <span class="friends-count">${model.friends.length}</span>
        </div>
        ${model.friends.length
          ? `<ul class="friend-list">${rows}</ul>`
          : `<div class="friends-empty friends-empty--inside">
              <b>No friends yet</b>
              <p>Add someone by username or friend code. When they accept, you will see their weekly XP, streak and a shared quest here. Meanwhile your own row is always on the league board.</p>
            </div>`}
      </section>`;
  }

  function mobileTabsHtml() {
    const tabs = [
      ["people", "Friends"],
      ["league", "League"],
      ["quests", "Quests"]
    ];
    return `<nav class="friends-mobile-tabs" role="tablist" aria-label="Friends sections">${tabs
      .map(
        ([id, label]) =>
          `<button class="friends-mobile-tab${mobileTab === id ? " on" : ""}" type="button" role="tab" id="fm-tab-${id}" aria-controls="fm-panel-${id}" aria-selected="${mobileTab === id}" tabindex="${mobileTab === id ? "0" : "-1"}" data-fm-tab="${id}" data-no-sound>${label}</button>`
      )
      .join("")}</nav>`;
  }

  function paintDashboard() {
    host.innerHTML = `
      <section class="screen friends-screen" data-fm-tab="${mobileTab}">
        ${headerHtml()}
        ${noticeHtml()}
        ${mobileTabsHtml()}
        <div class="friends-panels">
          <div class="friends-tabpanel" id="fm-panel-people" role="tabpanel" aria-labelledby="fm-tab-people" data-fm-tabpanel="people" data-fm-panel="people">
            ${profileCardHtml()}
            ${requestsCardHtml()}
            ${friendsCardHtml()}
            ${addFriendCardHtml()}
          </div>
          <div class="friends-tabpanel" id="fm-panel-league" role="tabpanel" aria-labelledby="fm-tab-league" data-fm-tabpanel="league" data-fm-panel="league">
            ${leagueCardHtml()}
          </div>
          <div class="friends-tabpanel" id="fm-panel-quests" role="tabpanel" aria-labelledby="fm-tab-quests" data-fm-tabpanel="quests" data-fm-panel="quests">
            ${questsHtml()}
          </div>
        </div>
      </section>`;
    bindDashboard();
  }

  /* ----- actions ----- */

  function showMsg(el, text, tone) {
    if (!el) return;
    el.hidden = false;
    el.textContent = text;
    el.className = `friends-form-msg is-${tone || "info"}`;
  }

  async function saveUsername(value, msgEl, formEl, onboarding = false) {
    primeSound();
    const clean = String(value || "").trim();
    if (!/^[A-Za-z0-9_]{3,20}$/.test(clean)) {
      playSound("wrong");
      showMsg(msgEl, "Use 3 to 20 letters, numbers or underscores.", "bad");
      return;
    }
    const submit = formEl ? formEl.querySelector('button[type="submit"]') : null;
    if (submit) submit.disabled = true;
    const token = await getToken();
    if (!token) {
      if (submit) submit.disabled = false;
      playSound("wrong");
      showMsg(msgEl, "Your session ended. Sign in again to save your profile.", "bad");
      return;
    }
    const res = await rpc("save_friend_profile", { p_username: clean }, token);
    if (submit) submit.disabled = false;
    if (!res.ok) {
      playSound("wrong");
      showMsg(
        msgEl,
        res.offline ? "You are offline. Try again when you reconnect." : "Could not save your profile right now. Try again in a moment.",
        "bad"
      );
      return;
    }
    const row = firstRow(res.json);
    if (row.status === "taken") {
      playSound("wrong");
      showMsg(msgEl, "That username is already taken. Try another one.", "bad");
      return;
    }
    if (row.status === "invalid") {
      playSound("wrong");
      showMsg(msgEl, "Use 3 to 20 letters, numbers or underscores.", "bad");
      return;
    }
    if (row.status === "not_signed_in") {
      playSound("wrong");
      showMsg(msgEl, "Your session ended. Sign in again to save your profile.", "bad");
      return;
    }
    if (row.status !== "saved") {
      playSound("wrong");
      showMsg(msgEl, "Could not save that username. Try again.", "bad");
      return;
    }

    playSound("friend");
    const savedUsername = row.username || clean;
    const savedCode = row.friend_code || "";
    if (onboarding || !model || !model.profile) {
      await loadDashboard({
        notice: { text: `Profile created as @${savedUsername}. Share your friend code to add friends.`, tone: "good" }
      });
      return;
    }

    model.profile.username = savedUsername;
    if (savedCode) model.profile.friendCode = savedCode;
    const myRow = model.board.find((row) => row.isMe);
    if (myRow) myRow.username = savedUsername;
    notice = { text: `Username updated to @${savedUsername}.`, tone: "good" };
    paintDashboard();
  }

  async function submitAddFriend(inputEl, msgEl, formEl) {
    if (addBusy) return;
    primeSound();
    const query = String(inputEl.value || "").trim();
    if (!query) {
      playSound("wrong");
      showMsg(msgEl, "Type a username or friend code first.", "bad");
      inputEl.focus();
      return;
    }
    const submit = formEl.querySelector('button[type="submit"]');
    addBusy = true;
    if (submit) submit.disabled = true;
    const token = await getToken();
    const res = token ? await rpc("send_friend_request", { p_query: query }, token) : { ok: false, status: 401, json: null };
    addBusy = false;
    if (submit) submit.disabled = false;

    if (!res.ok) {
      playSound("wrong");
      const text = res.offline
        ? "You are offline. Try again when you reconnect."
        : res.status === 401
        ? "Your session ended. Sign in again to add friends."
        : "Could not send that request right now. Try again in a moment.";
      showMsg(msgEl, text, "bad");
      return;
    }
    const row = firstRow(res.json);
    const name = row.target_username ? `@${row.target_username}` : "That person";
    const status = row.status || "";

    if (status === "sent") {
      playSound("friend");
      inputEl.value = "";
      await loadDashboard({ notice: { text: `Friend request sent to ${name}.`, tone: "good" } });
      return;
    }
    if (status === "already_sent") {
      playSound("friend");
      showMsg(msgEl, `You already sent ${name} a request.`, "info");
      return;
    }
    if (status === "incoming") {
      playSound("friend");
      await loadDashboard({ notice: { text: `${name} already sent you a request. Accept it below.`, tone: "info" } });
      return;
    }
    if (status === "already_friends") {
      playSound("friend");
      showMsg(msgEl, `You and ${name} are already friends.`, "info");
      return;
    }
    if (status === "self") {
      playSound("wrong");
      showMsg(msgEl, "That is your own username. Ask a friend for their name or code.", "bad");
      return;
    }
    if (status === "not_found") {
      playSound("wrong");
      showMsg(msgEl, "We could not find that username or friend code. Check it and try again.", "bad");
      return;
    }
    if (status === "not_signed_in") {
      playSound("wrong");
      showMsg(msgEl, "Your session ended. Sign in again to add friends.", "bad");
      return;
    }
    playSound("wrong");
    showMsg(msgEl, "Could not send that request. Try again.", "bad");
  }

  async function finishWithNotice(text, tone) {
    notice = { text, tone: tone || "info" };
    if (model && model.profile) {
      paintDashboard();
    } else {
      paintPlaceholder(false);
    }
  }

  async function handleRespond(requestId, accept, name, button) {
    if (actionBusy) return;
    primeSound();
    actionBusy = true;
    if (button) button.disabled = true;
    const token = await getToken();
    const res = token ? await rpc("respond_friend_request", { p_request_id: requestId, p_accept: !!accept }, token) : { ok: false, status: 401, json: null };
    actionBusy = false;
    if (!res.ok) {
      playSound("wrong");
      if (button) button.disabled = false;
      await finishWithNotice(
        res.offline
          ? "You are offline. Try again when you reconnect."
          : res.status === 401
          ? "Your session ended. Sign in again."
          : "Could not update that request. Please try again.",
        "bad"
      );
      return;
    }
    const row = firstRow(res.json);
    const status = row.status || "";
    const target = row.friend_username ? `@${row.friend_username}` : name ? `@${name}` : "That person";
    if (status === "accepted") playSound("friend");
    else if (status === "declined" || status === "missing") playSound("close");
    if (status === "accepted" || status === "declined" || status === "missing") {
      let text;
      if (status === "missing") text = "That request was already handled.";
      else if (status === "accepted") text = `${target} is now your friend. Your shared weekly quest is ready.`;
      else text = `Declined ${target}'s request.`;
      await loadDashboard({ notice: { text, tone: status === "accepted" ? "good" : "info" } });
    } else if (status === "not_signed_in") {
      playSound("wrong");
      await finishWithNotice("Your session ended. Sign in again.", "bad");
    } else {
      playSound("wrong");
      if (button) button.disabled = false;
      await finishWithNotice("Could not update that request. Please try again.", "bad");
    }
  }

  async function handleCancel(requestId, name, button) {
    if (actionBusy) return;
    primeSound();
    actionBusy = true;
    if (button) button.disabled = true;
    const token = await getToken();
    const res = token
      ? await api(`${R.friend_requests}?id=eq.${encodeURIComponent(requestId)}`, {
          method: "DELETE",
          token,
          extra: { Prefer: "return=minimal", Accept: "application/json" }
        })
      : { ok: false, offline: false };
    actionBusy = false;
    if (!res.ok) {
      playSound("wrong");
      if (button) button.disabled = false;
      await finishWithNotice(
        res.offline ? "You are offline. Try again when you reconnect." : "Could not cancel that request. Please try again.",
        "bad"
      );
      return;
    }
    playSound("close");
    await loadDashboard({
      notice: { text: `Canceled the request to @${name || "your friend"}.`, tone: "info" }
    });
  }

  async function handleRemove(friendshipId, name, button) {
    if (actionBusy) return;
    // First tap asks for confirmation in place; second tap removes.
    if (button.dataset.confirm !== friendshipId) {
      host.querySelectorAll("[data-confirm]").forEach((other) => {
        if (other !== button) {
          delete other.dataset.confirm;
          other.textContent = "Remove";
          other.classList.remove("is-confirming");
        }
      });
      button.dataset.confirm = friendshipId;
      button.textContent = "Confirm remove";
      button.classList.add("is-confirming");
      playSound("tap");
      return;
    }
    primeSound();
    actionBusy = true;
    button.disabled = true;
    const token = await getToken();
    const res = token
      ? await api(`${R.friendships}?id=eq.${encodeURIComponent(friendshipId)}`, {
          method: "DELETE",
          token,
          extra: { Prefer: "return=minimal", Accept: "application/json" }
        })
      : { ok: false, offline: false };
    actionBusy = false;
    if (!res.ok) {
      playSound("wrong");
      button.disabled = false;
      delete button.dataset.confirm;
      button.textContent = "Remove";
      button.classList.remove("is-confirming");
      await finishWithNotice(
        res.offline ? "You are offline. Try again when you reconnect." : "Could not remove that friend. Please try again.",
        "bad"
      );
      return;
    }
    playSound("close");
    await loadDashboard({
      notice: { text: `Removed @${name || "friend"} from your friends.`, tone: "info" }
    });
  }

  /* ----- listeners ----- */

  function bindDashboard() {
    const p = model.profile;

    const tabButtons = Array.from(host.querySelectorAll("button[data-fm-tab]"));
    const selectTab = (id, moveFocus = false) => {
      const changed = mobileTab !== id;
      mobileTab = id;
      if (changed) playSound("tab");
      const screen = host.querySelector(".friends-screen");
      if (screen) screen.dataset.fmTab = mobileTab;
      tabButtons.forEach((other) => {
        const on = other.dataset.fmTab === mobileTab;
        other.classList.toggle("on", on);
        other.setAttribute("aria-selected", String(on));
        other.tabIndex = on ? 0 : -1;
        if (on && moveFocus) other.focus();
      });
      const panels = host.querySelector(".friends-panels");
      if (panels) panels.scrollTop = 0;
    };
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => selectTab(btn.dataset.fmTab));
      btn.addEventListener("keydown", (event) => {
        const at = tabButtons.indexOf(btn);
        let to = -1;
        if (event.key === "ArrowRight") to = (at + 1) % tabButtons.length;
        else if (event.key === "ArrowLeft") to = (at - 1 + tabButtons.length) % tabButtons.length;
        else if (event.key === "Home") to = 0;
        else if (event.key === "End") to = tabButtons.length - 1;
        else return;
        event.preventDefault();
        selectTab(tabButtons[to].dataset.fmTab, true);
      });
    });

    const copyBtn = host.querySelector("#copy-code");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        primeSound();
        const ok = await copyText(p.friendCode);
        playSound(ok ? "copy" : "wrong");
        copyBtn.textContent = ok ? "Code copied" : "Could not copy";
      });
    }

    const editBtn = host.querySelector("#edit-username");
    const usernameForm = host.querySelector("#username-form");
    const usernameInput = host.querySelector("#username-input");
    const usernameMsg = host.querySelector("#username-msg");
    if (editBtn && usernameForm && usernameInput) {
      editBtn.addEventListener("click", () => {
        playSound("open");
        usernameForm.hidden = false;
        editBtn.setAttribute("aria-expanded", "true");
        if (usernameMsg) {
          usernameMsg.hidden = true;
          usernameMsg.textContent = "";
        }
        usernameInput.value = p.username;
        usernameInput.focus();
        usernameInput.select();
      });
      const cancel = host.querySelector("#username-cancel");
      if (cancel) {
        cancel.addEventListener("click", () => {
          playSound("close");
          usernameForm.hidden = true;
          editBtn.setAttribute("aria-expanded", "false");
          if (usernameMsg) usernameMsg.hidden = true;
        });
      }
      usernameForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        await saveUsername(usernameInput.value, usernameMsg, usernameForm, false);
      });
    }

    const addForm = host.querySelector("#add-friend-form");
    const addInput = host.querySelector("#friend-query");
    const addMsg = host.querySelector("#add-friend-msg");
    if (addForm && addInput) {
      addForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        await submitAddFriend(addInput, addMsg, addForm);
      });
    }

    host.querySelectorAll("[data-focus-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = host.querySelector("#friend-query");
        if (!el) return;
        el.scrollIntoView({ block: "center", behavior: reduceMotion() ? "auto" : "smooth" });
        el.focus({ preventScroll: true });
      });
    });

    host.querySelectorAll("[data-accept]").forEach((btn) => {
      btn.addEventListener("click", () => handleRespond(btn.dataset.accept, true, btn.dataset.name, btn));
    });
    host.querySelectorAll("[data-decline]").forEach((btn) => {
      btn.addEventListener("click", () => handleRespond(btn.dataset.decline, false, btn.dataset.name, btn));
    });
    host.querySelectorAll("[data-cancel]").forEach((btn) => {
      btn.addEventListener("click", () => handleCancel(btn.dataset.cancel, btn.dataset.name, btn));
    });
    host.querySelectorAll("[data-remove-friend]").forEach((btn) => {
      btn.addEventListener("click", () => handleRemove(btn.dataset.removeFriend, btn.dataset.removeName, btn));
    });
  }

  /* ----- start ----- */

  if (!isSignedIn()) {
    paintGate();
    return () => {
      alive = false;
    };
  }

  paintLoading();
  loadDashboard();

  return () => {
    alive = false;
  };
}
