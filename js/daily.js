// Byte for Byte: a standalone daily Python coding game.
// One date-seeded task, local-first history, and the signed-in daily_scores table.

import { runNicheByte } from "./python.js?v=227";
import { ENGINE_PY } from "./niche-byte-engine.js?v=227";
import { TASKS, taskForDate, taskForKey } from "./niche-byte-tasks.js?v=227";
import { api, getToken, isSignedIn, sessionUser } from "./auth.js?v=227";
import { brandMarkSvg } from "./brand.js?v=227";
import { reduceMotion, burst, countUp } from "./motion.js?v=227";
import { playSound, primeSound } from "./sound.js?v=227";
import { tr, getLang } from "./i18n.js?v=227";

const PENDING_KEY = "bytelette.daily.pending.v1";
const TABLE = "/rest/v1/daily_scores";
const MAX_CODE = 400;

const esc = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/* ---------- dates and labels ---------- */

function dateFromKey(key) {
  const [y, m, d] = String(key).split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1, 12));
}

function prettyDate(key) {
  try {
    return dateFromKey(key).toLocaleDateString(getLang() === "fr-CA" ? "fr-CA" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    });
  } catch {
    return key;
  }
}

function shortDate(key) {
  try {
    return dateFromKey(key).toLocaleDateString(getLang() === "fr-CA" ? "fr-CA" : "en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  } catch {
    return key;
  }
}

function historyRecords(daily) {
  return Object.values(daily && typeof daily === "object" ? daily : {})
    .filter((rec) => rec && typeof rec === "object" && /^\d{4}-\d{2}-\d{2}$/.test(String(rec.date || "")))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function taskForRecord(rec) {
  if (!rec) return null;
  const byId = TASKS.find((t) => t.id === rec.puzzleId);
  if (byId) return byId;
  if (String(rec.puzzleId || "").startsWith("p")) return null;
  return taskForKey(rec.date).task;
}

function approachForRecord(task, rec) {
  if (!task || !rec) return null;
  const label = String(rec.answer || "");
  const all = [...task.approaches, task.other];
  return all.find((a) => a.label === label) || null;
}

function historyLabel(rec) {
  const task = taskForRecord(rec);
  if (task) return tr(task.title);
  return tr("Older Byte for Byte task");
}

function publicTask(task) {
  return {
    id: task.id,
    func: task.func,
    imports: task.imports,
    tests: task.tests,
    approaches: task.approaches.map(({ id, label, weight, match }) => ({ id, label, weight, match })),
    other: task.other
  };
}

/* ---------- signed-in daily_scores table ---------- */

function readPending() {
  try {
    const raw = JSON.parse(localStorage.getItem(PENDING_KEY) || "null");
    if (raw && typeof raw === "object" && typeof raw.userId === "string" && raw.records && typeof raw.records === "object") {
      return raw;
    }
  } catch {
    /* ignore a broken queue */
  }
  return { userId: "", records: {} };
}

function writePending(value) {
  try {
    const records = value && value.records ? value.records : {};
    if (!value || !value.userId || !Object.keys(records).length) localStorage.removeItem(PENDING_KEY);
    else localStorage.setItem(PENDING_KEY, JSON.stringify({ userId: value.userId, records }));
  } catch {
    /* storage is optional for the retry queue */
  }
}

function rememberPending(record, userId) {
  const current = readPending();
  const records = current.userId === userId ? { ...current.records } : {};
  records[record.date] = record;
  writePending({ userId, records });
}

function clearPendingDate(date, userId) {
  const current = readPending();
  if (!current.userId || current.userId !== userId) return;
  const records = { ...current.records };
  delete records[date];
  writePending({ userId: current.userId, records });
}

function cloudRow(record, user) {
  return {
    user_id: user.id,
    puzzle_date: record.date,
    score: record.score,
    rarity_pct: record.rarityPct,
    answer: record.answer,
    created_at: record.playedAt || new Date().toISOString()
  };
}

async function postRecord(record, token, user) {
  const res = await api(`${TABLE}?on_conflict=user_id,puzzle_date`, {
    method: "POST",
    token,
    body: [cloudRow(record, user)],
    extra: { Prefer: "resolution=merge-duplicates,return=minimal", Accept: "application/json" }
  });
  return !!res.ok;
}

export async function pushDailyScore(record) {
  if (!isSignedIn() || !record || !record.date) return false;
  const token = await getToken();
  const user = sessionUser();
  if (!token || !user) return false;
  const ok = await postRecord(record, token, user);
  if (ok) clearPendingDate(record.date, user.id);
  else rememberPending(record, user.id);
  return ok;
}

export async function flushDailyPending() {
  if (!isSignedIn()) return;
  const token = await getToken();
  const user = sessionUser();
  if (!token || !user) return;
  const current = readPending();
  if (current.userId !== user.id || !Object.keys(current.records).length) return;
  let sent = false;
  let failed = false;
  for (const record of Object.values(current.records)) {
    if (!record || !record.date) continue;
    const ok = await postRecord(record, token, user);
    if (ok) {
      clearPendingDate(record.date, user.id);
      sent = true;
    } else {
      failed = true;
      break;
    }
  }
  if (sent && !failed && typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent("bytelette:daily-synced"));
    } catch {
      /* the saved copy is already up to date */
    }
  }
}

export async function pullDailyScores() {
  if (!isSignedIn()) return [];
  const token = await getToken();
  const user = sessionUser();
  if (!token || !user) return [];
  const res = await api(
    `${TABLE}?select=puzzle_date,score,rarity_pct,answer,created_at&user_id=eq.${encodeURIComponent(user.id)}&order=puzzle_date.desc&limit=90`,
    { token, extra: { Accept: "application/json" } }
  );
  if (!res.ok || !Array.isArray(res.json)) return [];
  return res.json
    .map((row) => {
      const date = String(row && row.puzzle_date ? row.puzzle_date : "");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
      const score = Math.max(0, Math.min(1000, Math.round(Number(row.score) || 0)));
      const rarityPct = Math.max(0, Math.min(100, Math.round(Number(row.rarity_pct) || 0)));
      const correct = score > 0;
      const found = taskForRecord({ date, puzzleId: "", answer: String(row.answer || "") });
      return {
        date,
        puzzleId: found ? found.id : "",
        answer: String(row.answer || ""),
        correct,
        score,
        rarityPct,
        share: correct ? Math.max(0, 100 - rarityPct) : 0,
        playedAt: typeof row.created_at === "string" ? row.created_at : new Date(0).toISOString()
      };
    })
    .filter(Boolean);
}

let syncInstalled = false;

export function installDailySync() {
  if (syncInstalled || typeof window === "undefined") return;
  syncInstalled = true;
  const retry = () => {
    if (isSignedIn()) flushDailyPending().catch(() => {});
  };
  window.addEventListener("online", retry);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") retry();
    else retry();
  });
  window.addEventListener("pagehide", retry);
}

/* ---------- the code editor ---------- */

// Keep the line with the caret inside the visible part of the code box.
function revealTextareaCaret(textarea) {
  if (!textarea || !textarea.isConnected || !textarea.offsetParent) return;
  const cs = window.getComputedStyle(textarea);
  const lineHeight = parseFloat(cs.lineHeight) || 20;
  const padTop = parseFloat(cs.paddingTop) || 0;
  const pos = Math.min(textarea.selectionStart || 0, textarea.value.length);
  const line = textarea.value.slice(0, pos).split("\n").length - 1;
  const top = line * lineHeight + padTop;
  const bottom = top + lineHeight;
  const viewTop = textarea.scrollTop;
  const viewH = textarea.clientHeight;
  if (top < viewTop + 2) textarea.scrollTop = Math.max(0, top - 4);
  else if (bottom > viewTop + viewH - 2) textarea.scrollTop = Math.max(0, bottom - viewH + 6);
}

function attachCodeEditor(textarea, counter) {
  const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
  const CLOSERS = new Set([")", "]", "}", '"', "'"]);
  let prev = textarea.value;
  let prevStart = textarea.selectionStart;
  let prevEnd = textarea.selectionEnd;

  const updateCount = () => {
    if (counter) counter.textContent = `${textarea.value.length} / ${MAX_CODE}`;
  };

  const commit = (value, start, end = start) => {
    if (value.length > MAX_CODE && value.length > textarea.value.length) return false;
    textarea.value = value;
    textarea.setSelectionRange(start, end);
    prev = value;
    prevStart = start;
    prevEnd = end;
    updateCount();
    return true;
  };

  const reveal = () => revealTextareaCaret(textarea);
  const revealSoon = () => window.requestAnimationFrame(reveal);

  const sync = () => {
    prev = textarea.value;
    prevStart = textarea.selectionStart;
    prevEnd = textarea.selectionEnd;
    updateCount();
    revealSoon();
  };

  textarea.addEventListener("keydown", (event) => {
    if (event.isComposing || event.key === "Process") return;
    if ((event.ctrlKey || event.metaKey || event.altKey) && event.key !== "Tab") return;
    const value = textarea.value;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (event.key === "Tab") {
      event.preventDefault();
      if (event.shiftKey) {
        const lineStart = value.lastIndexOf("\n", start - 1) + 1;
        const lead = value.slice(lineStart, lineStart + 4);
        if (/^ {1,4}/.test(lead)) {
          const remove = Math.min(4, lead.length);
          commit(value.slice(0, lineStart) + value.slice(lineStart + remove), Math.max(lineStart, start - remove), Math.max(lineStart, end - remove));
        }
      } else {
        commit(value.slice(0, start) + "    " + value.slice(end), start + 4);
      }
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const before = value.slice(0, start);
      const after = value.slice(end);
      const lineStart = before.lastIndexOf("\n") + 1;
      const line = before.slice(lineStart);
      const indent = (line.match(/^ */) || [""])[0];
      const prevChar = before.slice(-1);
      const nextChar = after.slice(0, 1);
      const insidePair = (prevChar === "(" && nextChar === ")") || (prevChar === "[" && nextChar === "]") || (prevChar === "{" && nextChar === "}");
      if (insidePair) {
        const inner = indent + "    ";
        const text = "\n" + inner + "\n" + indent;
        commit(before + text + after, start + 1 + inner.length);
      } else {
        const extra = line.trimEnd().endsWith(":") ? "    " : "";
        const text = "\n" + indent + extra;
        commit(before + text + after, start + text.length);
      }
      return;
    }

    if (event.key === "Backspace" && start === end) {
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const linePrefix = value.slice(lineStart, start);
      let del = 0;
      if (/^ +$/.test(linePrefix) && linePrefix.length > 0) del = Math.min(4, linePrefix.length);
      else if (value.slice(start - 4, start) === "    ") del = 4;
      if (del > 0) {
        event.preventDefault();
        commit(value.slice(0, start - del) + value.slice(start), start - del);
        return;
      }
    }

    if (event.key.length === 1) {
      if (CLOSERS.has(event.key) && start === end && value[start] === event.key) {
        event.preventDefault();
        textarea.setSelectionRange(start + 1, start + 1);
        sync();
        return;
      }
      if (PAIRS[event.key]) {
        event.preventDefault();
        const close = PAIRS[event.key];
        if (start !== end) {
          const picked = value.slice(start, end);
          const text = event.key + picked + close;
          commit(value.slice(0, start) + text + value.slice(end), start + 1, start + 1 + picked.length);
        } else {
          const text = event.key + close;
          commit(value.slice(0, start) + text + value.slice(end), start + 1);
        }
      }
    }
  });

  // Phone keyboards often skip keydown for text. This input fallback adds the
  // same auto-pairs, closing skips, newline indentation and indent backspace.
  textarea.addEventListener("input", (event) => {
    if (event.isComposing) {
      sync();
      return;
    }
    const value = textarea.value;

    if (prevStart !== prevEnd && value.length === prev.length - (prevEnd - prevStart) + 1) {
      const p = prevStart;
      if (value.slice(0, p) === prev.slice(0, p) && value.slice(p + 1) === prev.slice(prevEnd) && PAIRS[value[p]]) {
        const picked = prev.slice(prevStart, prevEnd);
        const ch = value[p];
        commit(prev.slice(0, prevStart) + ch + picked + PAIRS[ch] + prev.slice(prevEnd), prevStart + 1, prevStart + 1 + picked.length);
        return;
      }
    }

    if (prevStart === prevEnd && value.length === prev.length + 1) {
      const p = prevStart;
      const sameBefore = value.slice(0, p) === prev.slice(0, p);
      const sameAfter = value.slice(p + 1) === prev.slice(p);
      if (sameBefore && sameAfter) {
        const ch = value[p];
        if (PAIRS[ch]) {
          commit(prev.slice(0, p) + ch + PAIRS[ch] + prev.slice(p), p + 1);
          return;
        }
        if (CLOSERS.has(ch) && prev[p] === ch) {
          commit(prev, p + 1);
          return;
        }
        if (ch === "\n") {
          const before = prev.slice(0, p);
          const lineStart = before.lastIndexOf("\n") + 1;
          const line = before.slice(lineStart);
          const indent = (line.match(/^ */) || [""])[0];
          const extra = line.trimEnd().endsWith(":") ? "    " : "";
          const text = "\n" + indent + extra;
          commit(prev.slice(0, p) + text + prev.slice(p), p + text.length);
          return;
        }
      }
    }

    if (value.length === prev.length - 1) {
      let p = 0;
      while (p < value.length && prev[p] === value[p]) p += 1;
      if (prev[p] === " ") {
        const origCursor = p + 1;
        const lineStart = prev.lastIndexOf("\n", p - 1) + 1;
        const prefix = prev.slice(lineStart, origCursor);
        if (/^ +$/.test(prefix)) {
          const del = Math.min(4, prefix.length);
          commit(prev.slice(0, origCursor - del) + prev.slice(origCursor), origCursor - del);
          return;
        }
        if (origCursor >= 4 && prev.slice(origCursor - 4, origCursor) === "    ") {
          commit(prev.slice(0, origCursor - 4) + prev.slice(origCursor), origCursor - 4);
          return;
        }
      }
    }

    sync();
  });

  textarea.addEventListener("select", () => {
    prevStart = textarea.selectionStart;
    prevEnd = textarea.selectionEnd;
    revealSoon();
  });
  textarea.addEventListener("keyup", reveal);
  textarea.addEventListener("click", reveal);
  textarea.addEventListener("focus", revealSoon);

  updateCount();
}

/* ---------- the screen ---------- */

export function renderDaily(host, { getDaily, saveDailyRecord, mergeDailyRecords } = {}) {
  const readDaily = () => (typeof getDaily === "function" ? getDaily() || {} : {});
  const now = new Date();
  const { task, index, dateKey } = taskForDate(now);
  const taskTitle = tr(task.title);
  const taskPrompt = tr(task.prompt);
  const total = TASKS.length;

  const previousTitle = document.title;
  document.title = tr("Byte for Byte · Bytelette");
  document.body.dataset.daily = "1";

  let alive = true;
  let revealRaf = 0;
  let submitting = false;
  let celebrate = false;
  let midnightTimer = 0;
  let scoreRaf = 0;
  let syncBusy = false;
  let cloudState = isSignedIn() ? "saved" : "guest";
  let snapshot = JSON.stringify(readDaily());

  function todayRecord() {
    const rec = readDaily()[dateKey] || null;
    if (!rec) return null;
    if (rec.puzzleId && rec.puzzleId !== task.id) return null;
    return rec;
  }

  function cloudNoteText() {
    if (!isSignedIn()) {
      return { state: "guest", text: "Saved on this device. Sign in to keep your daily history across devices." };
    }
    if (cloudState === "cloud") return { state: "cloud", text: "Saved to your account and on this device." };
    if (cloudState === "error") return { state: "local", text: "Saved on this device. Account sync will retry when you are back online." };
    return { state: "saving", text: "Saved on this device. Syncing with your account…" };
  }

  function updateCloudNote() {
    if (!alive) return;
    const el = host.querySelector("[data-daily-cloud]");
    if (!el) return;
    const note = cloudNoteText();
    el.dataset.state = note.state;
    el.textContent = note.text;
  }

  function distributionHtml(record) {
    const picked = approachForRecord(task, record);
    const pickedId = picked ? picked.id : "other";
    const rows = [...task.approaches, task.other].sort((a, b) => b.weight - a.weight || a.label.localeCompare(b.label));
    return `<ol class="daily-dist" aria-label="How other players would solve it">${rows
      .map((item, i) => {
        const isPick = item.id === pickedId;
        return `<li class="daily-row${isPick ? " is-pick" : ""}" style="--i:${i}">
          <div class="daily-row-head">
            <span class="daily-answer"><code>${esc(item.label)}</code>${isPick ? '<span class="daily-pick-tag">Your method</span>' : ""}</span>
            <span class="daily-share">${item.weight}%</span>
          </div>
          <div class="daily-bar" aria-hidden="true"><i style="--w:${item.weight}%"></i></div>
        </li>`;
      })
      .join("")}</ol>`;
  }

  function historyCardHtml() {
    const all = historyRecords(readDaily());
    const shown = all.slice(0, 16);
    const rows = shown
      .map((rec) => {
        const today = rec.date === dateKey;
        return `<li class="daily-history-row${today ? " is-today" : ""}">
          <div class="daily-history-main">
            <span class="daily-history-date">${esc(shortDate(rec.date))}${today ? " · today" : ""}</span>
            <span class="daily-history-unit">${esc(historyLabel(rec))}</span>
          </div>
          <div class="daily-history-side">
            <code class="daily-history-answer">${esc(rec.answer || "—")}</code>
            <b class="daily-history-score">${rec.score}</b>
          </div>
        </li>`;
      })
      .join("");
    const more = all.length > shown.length ? `<p class="daily-history-more">Showing the latest ${shown.length} of ${all.length} played days.</p>` : "";
    return `<div class="daily-history-card">
      <div class="daily-side-head">
        <h2 id="daily-history-title">Your history</h2>
        <span class="daily-side-count">${all.length} ${all.length === 1 ? "day" : "days"}</span>
      </div>
      ${rows ? `<ol class="daily-history">${rows}</ol>${more}` : `<p class="daily-empty">Your solved days show up here with your method and score.</p>`}
      <p class="daily-side-note">${isSignedIn() ? "History syncs with your account." : "Playing as a guest. Today's result and history stay on this device."}</p>
    </div>`;
  }

  function scoreTip(share) {
    if (share <= 10) return "You found a rare method. Keep looking for short, clever ways to score high.";
    if (share <= 25) return "Try a shorter built-in or a different method next time to score even higher.";
    return "Next time, try a shorter built-in or a different method to find a rarer answer.";
  }

  function resultHtml(record) {
    const picked = approachForRecord(task, record);
    const isOther = !picked || picked.id === "other";
    const cloud = cloudNoteText();
    const approachLabel = record.answer || "your method";
    const share = Number.isFinite(record.share) ? record.share : picked ? picked.weight : 0;
    const rarityLine =
      share <= 10
        ? `About ${share}% of players would use your method. That is rare, so you scored high.`
        : share <= 25
        ? `About ${share}% of players would use your method. That is fairly rare, so you scored well.`
        : `About ${share}% of players would use your method. That is common, so there is room to score higher.`;
    return `<div class="daily-result is-correct">
        <div class="daily-score-box">
          <span class="daily-score-label">Your score</span>
          <b class="daily-score" data-daily-score>${record.score}</b>
          <span class="daily-score-of">out of 1000</span>
        </div>
        <div class="daily-result-copy">
          <p class="daily-verdict">Your code works.</p>
          <p class="daily-result-line">You used <code>${esc(approachLabel)}</code>.</p>
          <p class="daily-why"><b>Why this score:</b> ${rarityLine}</p>
          <p class="daily-result-line daily-result-long">The score starts at 1000 and drops 10 points for each 1% of players who use the same method. Fewer players means a higher score.</p>
          ${isOther ? `<p class="daily-result-line">This method is not on the common list, so it uses the default share.</p>` : ""}
          <p class="daily-tip"><b>Tip:</b> ${scoreTip(share)}</p>
          <p class="daily-result-line daily-checks">All ${task.tests.length} checks passed.</p>
          <p class="daily-cloud" data-daily-cloud data-state="${cloud.state}">${esc(cloud.text)}</p>
        </div>
      </div>
      <section class="daily-reveal" aria-labelledby="daily-reveal-title">
        <div class="daily-reveal-head">
          <h2 id="daily-reveal-title">How other players would solve it</h2>
          <p>The % shows how many players would use each method. Lower % means a higher score.</p>
        </div>
        ${distributionHtml(record)}
      </section>
      <div class="daily-actions">
        ${
          isSignedIn()
            ? `<a class="btn btn--primary btn--lg" href="#/path">Back to Path</a>`
            : `<a class="btn btn--primary btn--lg" href="#/start">Start learning</a>
               <a class="btn btn--soft btn--lg" href="#/login">Save your history</a>`
        }
      </div>`;
  }

  function stubCode() {
    const params = task.signature.slice(task.func.length + 1, -1);
    return `def ${task.func}(${params}):\n    `;
  }

  function formHtml() {
    const allowed = task.imports && task.imports.length ? task.imports.join(", ") : "none";
    const stub = stubCode();
    return `<form class="daily-form" id="daily-form" novalidate>
        <div class="daily-task-meta">
          <code class="daily-signature">${esc(task.signature)}</code>
          <span class="daily-example">Example: <code>${esc(task.example)}</code></span>
        </div>
        <ul class="daily-rules" id="daily-rules">
          <li>Write a real function that works for any input. Do not return one fixed answer.</li>
          <li>Do not use <code>eval</code> or <code>exec</code>.</li>
          <li>${task.imports && task.imports.length ? `You can import: ${esc(allowed)}.` : "No imports needed."} Max ${MAX_CODE} characters.</li>
        </ul>
        <div class="daily-editor-wrap">
          <div class="daily-editor-bar" aria-hidden="true">
            <span>daily.py</span>
            <span class="daily-char-count" id="daily-char-count">0 / ${MAX_CODE}</span>
          </div>
          <textarea class="daily-code" id="daily-code" name="code" rows="10" maxlength="${MAX_CODE}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" wrap="off" aria-label="Python code" aria-describedby="daily-rules daily-char-count daily-feedback">${esc(stub)}</textarea>
        </div>
        <div class="daily-submit-row">
          <button class="btn btn--primary btn--lg daily-submit" id="daily-submit" type="submit" data-no-sound>Check my code</button>
          <span class="daily-run-status" id="daily-run-status" role="status" aria-live="polite"></span>
        </div>
        <p class="daily-error" id="daily-feedback" role="alert" hidden></p>
      </form>`;
  }

  function bindForm() {
    const form = host.querySelector("#daily-form");
    if (!form) return;
    const codeBox = host.querySelector("#daily-code");
    const counter = host.querySelector("#daily-char-count");
    const feedback = host.querySelector("#daily-feedback");
    const submit = host.querySelector("#daily-submit");
    const runStatus = host.querySelector("#daily-run-status");

    if (codeBox) {
      attachCodeEditor(codeBox, counter);
      codeBox.setSelectionRange(codeBox.value.length, codeBox.value.length);
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submitting) return;
      if (document.documentElement.classList.contains("kbd-open") && codeBox) codeBox.blur();
      const code = codeBox ? codeBox.value : "";
      if (!code.trim()) {
        playSound("wrong");
        if (feedback) {
          feedback.hidden = false;
          feedback.textContent = "Write your function first.";
        }
        if (codeBox) codeBox.focus();
        return;
      }
      if (feedback) {
        feedback.hidden = true;
        feedback.textContent = "";
      }
      submitting = true;
      primeSound();
      playSound("pick");
      if (submit) {
        submit.disabled = true;
        submit.textContent = "Checking…";
      }
      if (runStatus) runStatus.textContent = "Checking your code…";

      let result = null;
      try {
        result = await runNicheByte({ code, task: publicTask(task) }, ENGINE_PY);
      } catch {
        result = { status: "error", message: "Python could not run this code. Try again." };
      }
      if (!alive) return;
      submitting = false;
      if (submit) {
        submit.disabled = false;
        submit.textContent = "Check my code";
      }
      if (runStatus) runStatus.textContent = "";

      if (result && result.status === "correct" && result.approach) {
        const record = {
          date: dateKey,
          puzzleId: task.id,
          answer: result.approach.label,
          correct: true,
          score: result.approach.score,
          rarityPct: result.approach.rarityPct,
          share: result.approach.share,
          playedAt: new Date().toISOString()
        };
        if (typeof saveDailyRecord === "function") saveDailyRecord(record);
        cloudState = isSignedIn() ? "saving" : "guest";
        celebrate = true;
        paint();
        // One success cue, then a single reveal cue as the score and bars open.
        playSound("daily");
        window.setTimeout(() => {
          if (alive) playSound("reveal");
        }, 320);
        if (isSignedIn()) {
          pushDailyScore(record)
            .then((ok) => {
              cloudState = ok ? "cloud" : "error";
              updateCloudNote();
            })
            .catch(() => {
              cloudState = "error";
              updateCloudNote();
            });
        }
        return;
      }

      playSound("wrong");
      if (feedback) {
        const prefix = result && result.status === "rejected" ? "Not accepted. " : "";
        feedback.hidden = false;
        feedback.textContent = `${prefix}${(result && result.message) || "That did not pass. Try again."}`;
      }
      if (codeBox) codeBox.focus();
    });
  }

  function bindHistoryJump() {
    const btn = host.querySelector("[data-history-jump]");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const box = host.querySelector("#daily-history-box");
      if (box) box.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
    });
  }

  function paint() {
    cancelAnimationFrame(revealRaf);
    revealRaf = 0;
    const record = todayRecord();
    const homeHref = isSignedIn() ? "#/path" : "#/";
    const backLabel = isSignedIn() ? "Back to Path" : "Back to home";

    host.innerHTML = `<section class="daily-screen daily-full">
      <header class="daily-top">
        <a class="daily-back" href="${homeHref}" aria-label="${backLabel}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg>
          <span>Back</span>
        </a>
        <a class="brand daily-brand" href="${homeHref}" aria-label="${backLabel}">
          <span class="brand-mark" aria-hidden="true">${brandMarkSvg("daily")}</span>
          <span class="brand-text">Bytelette</span>
        </a>
        <div class="daily-top-actions">
          <span class="daily-date">${esc(prettyDate(dateKey))}</span>
          <button class="btn btn--ghost btn--sm daily-history-jump" type="button" data-history-jump>History</button>
        </div>
      </header>

      <div class="daily-stage">
        <div class="daily-stage-head">
          <p class="daily-kicker">Byte for Byte · Daily game</p>
          <p class="daily-stage-lead">Read one small task. Write Python code that works. Check your code. Fewer players using your method means a higher score.</p>
          <ol class="daily-steps" aria-label="How to play">
            <li><b>1</b> Read the task</li>
            <li><b>2</b> Write code</li>
            <li><b>3</b> Check your code</li>
            <li><b>4</b> See your score</li>
          </ol>
          <div class="daily-how" role="group" aria-label="How scoring works">
            <p class="daily-how-title">Example: add a list of numbers</p>
            <div class="daily-how-row daily-how-row--common">
              <span class="daily-how-tag">Common way</span>
              <code>for n in nums: total += n</code>
              <span class="daily-how-meta">40% of players · score 600</span>
            </div>
            <div class="daily-how-row daily-how-row--rare">
              <span class="daily-how-tag">Rare way</span>
              <code>math.fsum(nums)</code>
              <span class="daily-how-meta">4% of players · score 960</span>
            </div>
            <p class="daily-how-note">Both answers work. Fewer players use the rare way, so it scores higher.</p>
          </div>
        </div>

        <article class="daily-card daily-game-card${record ? " is-result" : ""}">
          <div class="daily-card-top">
            <span class="daily-puzzle-no">Task ${index + 1} of ${total}</span>
            <span class="daily-locked">${record ? "Solved today" : "Today's task"}</span>
          </div>
          <div class="daily-task-head">
            <h1 class="daily-question">${esc(taskTitle)}</h1>
            <p class="daily-task-prompt">${esc(taskPrompt)}</p>
          </div>
          ${record ? resultHtml(record) : formHtml()}
          <p class="daily-foot">A new task comes at midnight your time. One correct answer locks the day.</p>
        </article>

        <section class="daily-history-section" id="daily-history-box" aria-labelledby="daily-history-title">
          ${historyCardHtml()}
        </section>
      </div>
    </section>`;

    snapshot = JSON.stringify(readDaily());
    bindForm();
    bindHistoryJump();

    if (record) {
      const dist = host.querySelector(".daily-dist");
      if (dist) {
        if (reduceMotion()) {
          dist.classList.add("is-live");
        } else {
          revealRaf = requestAnimationFrame(() => {
            revealRaf = 0;
            if (!alive || !dist.isConnected) return;
            dist.classList.add("is-live");
            const score = host.querySelector("[data-daily-score]");
            if (score) countUp(score, record.score, { ms: 720 });
            if (celebrate) {
              celebrate = false;
              burst(window.innerWidth / 2, Math.max(140, window.innerHeight * 0.24), 64);
            }
          });
        }
      }
    }
  }

  function keepTyping() {
    const codeBox = host.querySelector("#daily-code");
    if (!codeBox) return false;
    return !!(codeBox.value.trim() && codeBox.value.trim() !== "def " && !todayRecord());
  }

  function onProgress() {
    if (!alive) return;
    const next = JSON.stringify(readDaily());
    if (next === snapshot) return;
    snapshot = next;
    if (keepTyping()) {
      const box = host.querySelector("#daily-history-box");
      if (box) box.innerHTML = historyCardHtml();
    } else {
      paint();
    }
  }

  async function syncCloud() {
    if (!isSignedIn() || syncBusy) return;
    syncBusy = true;
    try {
      await flushDailyPending();
      const rows = await pullDailyScores();
      const cloudByDate = new Map(rows.map((row) => [row.date, row]));
      const changed = rows.length && typeof mergeDailyRecords === "function" ? !!mergeDailyRecords(rows) : false;

      let failed = false;
      for (const rec of Object.values(readDaily())) {
        if (!rec || !rec.date) continue;
        if (rec.puzzleId && rec.puzzleId !== taskForKey(rec.date).task.id) continue;
        const cloud = cloudByDate.get(rec.date);
        const localAt = Date.parse(rec.playedAt) || 0;
        const cloudAt = cloud ? Date.parse(cloud.playedAt) || 0 : -1;
        const differs = !cloud || localAt > cloudAt || (localAt === cloudAt && (rec.score || 0) > (cloud.score || 0));
        if (!differs) continue;
        const ok = await pushDailyScore(rec);
        if (!ok) {
          failed = true;
          break;
        }
      }

      if (!alive) return;
      if (todayRecord()) {
        cloudState = failed ? "error" : "cloud";
        updateCloudNote();
      }
      if (changed) {
        if (keepTyping()) {
          const box = host.querySelector("#daily-history-box");
          if (box) box.innerHTML = historyCardHtml();
          snapshot = JSON.stringify(readDaily());
        } else {
          paint();
        }
      }
    } finally {
      syncBusy = false;
    }
  }

  function onSynced() {
    if (!alive || !isSignedIn()) return;
    if (todayRecord() && cloudState === "error") {
      cloudState = "cloud";
      updateCloudNote();
    }
  }

  function checkDay() {
    if (!alive) return;
    if (taskForDate(new Date()).dateKey !== dateKey) {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }

  function armMidnight() {
    window.clearInterval(midnightTimer);
    midnightTimer = window.setInterval(checkDay, 30000);
  }

  const onDailyViewport = () => {
    const box = host.querySelector("#daily-code");
    if (box) revealTextareaCaret(box);
  };
  window.addEventListener("bytelette:viewport", onDailyViewport);
  window.addEventListener("resize", onDailyViewport);
  if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
    window.visualViewport.addEventListener("resize", onDailyViewport);
  }

  paint();
  armMidnight();
  document.addEventListener("visibilitychange", checkDay);
  window.addEventListener("bytelette:progress", onProgress);
  window.addEventListener("bytelette:daily-synced", onSynced);
  if (isSignedIn()) syncCloud().catch(() => {});

  return () => {
    alive = false;
    cancelAnimationFrame(revealRaf);
    cancelAnimationFrame(scoreRaf);
    window.clearInterval(midnightTimer);
    document.removeEventListener("visibilitychange", checkDay);
    delete document.body.dataset.daily;
    document.title = previousTitle;
    window.removeEventListener("bytelette:progress", onProgress);
    window.removeEventListener("bytelette:daily-synced", onSynced);
    window.removeEventListener("bytelette:viewport", onDailyViewport);
    window.removeEventListener("resize", onDailyViewport);
    if (window.visualViewport && typeof window.visualViewport.removeEventListener === "function") {
      window.visualViewport.removeEventListener("resize", onDailyViewport);
    }
  };
}
