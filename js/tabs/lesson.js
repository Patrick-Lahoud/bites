// Lesson slides and the challenge editor. Loaded only when a lesson opens.

import { preload, isPythonReady, runPython } from "../python.js?v=227";
import { renderQuestion } from "../question.js?v=227";
import { sameOutput, gradeOutput, isOpenTask, firstLogicFailure, logicFailText, logicFailCompare } from "../grader.js?v=227";
import { LOGIC_CASES } from "../logic-cases.js?v=227";
import { playSound, primeSound } from "../sound.js?v=227";
import { tourAction } from "../tour.js?v=227";
import { syncMyWeeklyXp } from "../weekly-sync.js?v=227";
import { cleanActivity } from "../weekly.js?v=227";
import { burst, reduceMotion, CHALLENGE_PAPER } from "../motion.js?v=227";
import { CATEGORIES, loadCategory, logicCasesFor } from "../course-meta.js?v=227";
import {
  view,
  state,
  saveState,
  updateHeader,
  isDone,
  itemUnlocked,
  catDone,
  catTotal,
  categoryUnlocked,
  findCat,
  currentStreak,
  doneLessons,
  setActive,
  showUnitLoadError,
  isCurrent,
  ICON,
  esc,
  sentenceCase,
  pad,
  keyOf,
  dateKey,
  yesterdayKey,
  openDrawer,
  closeDrawer,
  trapModal
} from "../app.js?v=227";

let alive = false;
let activeCat = null;
let activeItem = null;
let slides = [];
let slideIndex = 0;
let stage = "slides";
let introTimer = 0;
let passTimer = 0;
let hintTimer = 0;
const IDLE_HINT_MS = 60000;
let introCleanup = null;
let editorViewportCleanup = null;
const seenChallengeIntro = new Set();

// Remember the place in a lesson, so a reload returns to the same slide or
// task. The entry is cleared when the lesson closes.
const VIEW_KEY = "bytelette.lesson.view.v1";

function viewStore() {
  try {
    const raw = sessionStorage.getItem(VIEW_KEY);
    const data = raw ? JSON.parse(raw) : {};
    return data && typeof data === "object" ? data : {};
  } catch (err) {
    return {};
  }
}

function saveView() {
  if (!activeCat || !activeItem || activeItem.kind !== "lesson") return;
  try {
    const data = viewStore();
    data[`${activeCat.id}:${activeItem.id}`] = { stage, slideIndex };
    sessionStorage.setItem(VIEW_KEY, JSON.stringify(data));
  } catch (err) {
    /* storage can be off: the lesson still works from slide 1 */
  }
}

function readView(catId, id) {
  const saved = viewStore()[`${catId}:${id}`];
  return saved && typeof saved === "object" ? saved : null;
}

function clearView(catId, id) {
  try {
    const data = viewStore();
    delete data[`${catId}:${id}`];
    sessionStorage.setItem(VIEW_KEY, JSON.stringify(data));
  } catch (err) {
    /* nothing to clear */
  }
}

// Keep the line with the caret inside the visible part of the code box.
function revealEditorCaret(editor, gutter) {
  if (!editor || !editor.isConnected || !editor.offsetParent) return;
  const cs = window.getComputedStyle(editor);
  const lineHeight = parseFloat(cs.lineHeight) || 22;
  const padTop = parseFloat(cs.paddingTop) || 0;
  const pos = Math.min(editor.selectionStart || 0, editor.value.length);
  const line = editor.value.slice(0, pos).split("\n").length - 1;
  const top = line * lineHeight + padTop;
  const bottom = top + lineHeight;
  const viewTop = editor.scrollTop;
  const viewH = editor.clientHeight;
  if (top < viewTop + 2) editor.scrollTop = Math.max(0, top - 4);
  else if (bottom > viewTop + viewH - 2) editor.scrollTop = Math.max(0, bottom - viewH + 6);
  if (gutter) gutter.scrollTop = editor.scrollTop;
}

const SVG_CLOSE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function clearHintTimer() {
  window.clearTimeout(hintTimer);
  hintTimer = 0;
}

function removeTakeover() {
  window.clearTimeout(introTimer);
  introTimer = 0;
  window.clearTimeout(passTimer);
  passTimer = 0;
  clearHintTimer();
  if (introCleanup) {
    try {
      introCleanup();
    } catch (err) {
      /* a removed intro must not stop the next screen */
    }
    introCleanup = null;
  }
  document.querySelectorAll("#verdict-screen, #challenge-intro").forEach((node) => node.remove());
  document.body.classList.remove("has-takeover");
}

// Code names such as print() and keywords such as elif keep their case.
const CODE_WORDS = new Set(["if", "elif", "else", "while", "for", "return", "def", "True", "False", "None", "json"]);
export const headingCase = (text) => {
  const first = String(text).split(/\s+/)[0];
  if (/^[a-z][a-z_-]*\(/.test(text) || /^np\./.test(text) || CODE_WORDS.has(first)) return String(text);
  return sentenceCase(text);
};

const PY_KEYWORDS = new Set([
  "def", "return", "if", "elif", "else", "for", "while", "in", "and", "or", "not",
  "True", "False", "None", "import", "from", "as", "break", "continue", "pass", "is"
]);
const PY_BUILTINS = new Set([
  "print", "input", "int", "str", "len", "range", "float", "list", "dict", "append", "lower", "upper"
]);

export function codeHtml(code) {
  const src = String(code);
  let out = "";
  let i = 0;
  const push = (cls, text) => {
    out += cls ? `<span class="${cls}">${esc(text)}</span>` : esc(text);
  };
  while (i < src.length) {
    const ch = src[i];
    if (ch === "#") {
      let j = src.indexOf("\n", i);
      if (j === -1) j = src.length;
      push("tok-com", src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < src.length && src[j] !== ch) {
        if (src[j] === "\\") j += 1;
        j += 1;
      }
      j = Math.min(j + 1, src.length);
      push("tok-str", src.slice(i, j));
      i = j;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j += 1;
      push("tok-num", src.slice(i, j));
      i = j;
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j += 1;
      const word = src.slice(i, j);
      if (PY_KEYWORDS.has(word)) push("tok-key", word);
      else if (PY_BUILTINS.has(word)) push("tok-fn", word);
      else push("", word);
      i = j;
      continue;
    }
    push("", ch);
    i += 1;
  }
  return out;
}



function markItemDone(catId, id) {
  const key = keyOf(catId, id);
  const fresh = !state.completed.includes(key);
  if (fresh) {
    // Newest finish first (B-062), so the stored order matches the sheet.
    state.completed.unshift(key);
    const cat = findCat(catId);
    const item = cat && cat.items ? cat.items.find((it) => it.id === id) : null;
    const kind = item && (item.kind === "challenge" || item.kind === "exit") ? item.kind : "lesson";
    state.activity = cleanActivity({
      ...(state.activity || {}),
      [key]: { kind, at: new Date().toISOString() }
    });
  }
  const today = dateKey(new Date());
  if (!state.days.includes(today)) {
    state.days.push(today);
    state.days = state.days.slice(-60);
  }
  const before = state.streak;
  if (state.lastActive !== today) {
    state.streak = state.lastActive === yesterdayKey() ? state.streak + 1 : 1;
    state.lastActive = today;
  }
  const streakUp = fresh && state.streak > before;
  saveState();
  updateHeader();
  // Natural moment: one real finish just landed. Refresh weekly XP and quest progress.
  if (fresh) syncMyWeeklyXp(state.activity, { updateProfile: true, streak: currentStreak() }).catch(() => {});
  return { fresh, streakUp };
}



function buildSlides(item) {
  return [
    {
      kind: "concept",
      label: "Concept",
      title: headingCase(item.ref.title),
      lead: item.lesson.lead,
      steps: item.lesson.steps
    },
    {
      kind: "example",
      label: "Example",
      title: headingCase(item.ref.title),
      code: item.lesson.code,
      output: item.lesson.output
    },
    {
      kind: "remember",
      label: "Remember",
      text: item.lesson.tip
    },
    {
      kind: "turn",
      label: "Your turn",
      task: item.task
    }
  ];
}

export async function renderLesson(catId, id, token) {
  alive = false;
  if (editorViewportCleanup) {
    editorViewportCleanup();
    editorViewportCleanup = null;
  }
  removeTakeover();
  const cat = findCat(catId);
  if (!cat) {
    location.hash = "#/categories";
    return null;
  }

  try {
    await loadCategory(cat.id);
  } catch (err) {
    if (isCurrent(token)) showUnitLoadError();
    return null;
  }
  if (!isCurrent(token)) return null;

  const item = cat.items.find((it) => it.id === id);
  if (!item || !categoryUnlocked(cat) || !itemUnlocked(cat, item)) {
    location.hash = `#/category/${cat.id}`;
    return null;
  }
  activeCat = cat;
  activeItem = item;
  slides = item.kind === "lesson" ? buildSlides(item) : [];
  slideIndex = 0;
  stage = item.kind === "lesson" ? "slides" : "code";
  if (item.kind === "lesson") {
    const saved = readView(cat.id, item.id);
    if (saved && saved.stage === "code") stage = "code";
    else if (saved && saved.stage === "slides" && Number.isFinite(saved.slideIndex)) {
      slideIndex = Math.max(0, Math.min(slides.length - 1, Math.round(saved.slideIndex)));
    }
  }
  alive = true;
  setActive(cat, item);

  view.innerHTML = '<div id="stage"></div>';
  renderStage();
  return () => {
    alive = false;
    clearHintTimer();
    clearView(cat.id, item.id);
    if (editorViewportCleanup) {
      editorViewportCleanup();
      editorViewportCleanup = null;
    }
    removeTakeover();
  };
}

function renderStage() {
  clearHintTimer();
  const host = document.getElementById("stage");
  if (!host || !activeItem) return;
  if (stage === "slides") renderSlides(host);
  else renderChallenge(host);
}

function renderSlides(host) {
  const cat = activeCat;
  const item = activeItem;
  const slide = slides[slideIndex];
  const isLast = slideIndex === slides.length - 1;
  const total = catTotal(cat);

  let body = "";
  if (slide.kind === "concept") {
    body = `
      <h1 class="slide-title">${esc(slide.title)}</h1>
      <p class="slide-lead">${esc(slide.lead)}</p>
      <ol class="slide-steps">${slide.steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>`;
  } else if (slide.kind === "example") {
    body = `
      <h1 class="slide-title">${esc(slide.title)}</h1>
      <div class="code-wrap">
        <div class="code-head"><span>example.py</span><button class="copy-btn" id="copy-code" type="button" data-no-sound>Copy</button><span class="sr-only" id="copy-status" role="status" aria-live="polite"></span></div>
        <pre class="code">${codeHtml(slide.code)}</pre>
      </div>
      <p class="out-label">Output</p>
      <pre class="out">${esc(slide.output)}</pre>`;
  } else if (slide.kind === "remember") {
    body = `
      <h1 class="sr-only">Remember</h1>
      <p class="big-tip"><span class="hash" aria-hidden="true">#</span>${esc(slide.text)}</p>`;
  } else {
    body = `
      <h1 class="task slide-task">${renderQuestion(slide.task)}</h1>
      <div class="turn-actions">
        <button class="btn btn--soft" id="open-ref-turn" type="button" data-no-sound>${ICON.book} Open the reference sheet</button>
      </div>`;
  }

  host.innerHTML = `
    <div class="lesson-frame">
      <div class="frame-top">
        <div class="segs" aria-hidden="true">
          ${slides.map((_, i) => `<i class="${i < slideIndex ? "done" : i === slideIndex ? "on" : ""}"></i>`).join("")}
        </div>
        <div class="frame-actions">
          <button class="icon-btn" id="open-ref" type="button" data-no-sound title="Reference sheet" aria-label="Open the reference sheet">${ICON.book}</button>
          <a class="icon-btn" href="#/category/${cat.id}" title="Close the lesson" aria-label="Close the lesson">${ICON.close}</a>
        </div>
      </div>
      <div class="frame-body">
        <p class="eyebrow"><b>${esc(cat.name)}</b><span aria-hidden="true">·</span><span>Lesson ${pad(item.id)}</span><span aria-hidden="true">·</span><span>${esc(slide.label)}</span></p>
        ${body}
      </div>
      <div class="frame-foot">
        <span class="keyhint">Use ← → to move</span>
        <div class="nav">
          <button class="btn btn--soft" id="prev" type="button" data-no-sound ${slideIndex === 0 ? "disabled" : ""}>Back</button>
          <button class="btn btn--primary" id="next" type="button" data-no-sound>${isLast ? "Start the task" : "Next"}</button>
        </div>
      </div>
    </div>
    <p class="lesson-where">Lesson ${pad(item.id)} of ${total}</p>
  `;

  document.getElementById("prev").addEventListener("click", () => goSlide(-1));
  document.getElementById("next").addEventListener("click", () => goSlide(1));
  document.getElementById("open-ref").addEventListener("click", openDrawer);
  const refTurn = document.getElementById("open-ref-turn");
  if (refTurn) refTurn.addEventListener("click", openDrawer);

  const copyBtn = document.getElementById("copy-code");
  const copyStatus = document.getElementById("copy-status");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      let settled = false;
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        playSound(ok ? "copy" : "wrong");
        if (!ok) {
          const range = document.createRange();
          range.selectNodeContents(document.querySelector(".code"));
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
        // The button keeps the label "Copy". The live region tells screen
        // readers what happened.
        if (copyStatus) {
          copyStatus.textContent = "";
          window.setTimeout(() => {
            copyStatus.textContent = ok ? "Copied to clipboard." : "Selected. Press Ctrl+C or Command+C to copy.";
          }, 30);
        }
      };
      const timer = setTimeout(() => finish(false), 600);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(slide.code).then(
          () => {
            clearTimeout(timer);
            finish(true);
          },
          () => {
            clearTimeout(timer);
            finish(false);
          }
        );
      } else {
        clearTimeout(timer);
        finish(false);
      }
    });
  }
}

function goSlide(delta) {
  if (!activeItem || stage !== "slides") return;
  const next = slideIndex + delta;
  if (next < 0) return;
  const leftFirstSlide = delta > 0 && slideIndex === 0;
  if (next >= slides.length) {
    playSound("start");
    startChallenge();
    if (leftFirstSlide) tourAction("slide-done");
    return;
  }
  playSound(delta > 0 ? "next" : "back");
  slideIndex = next;
  saveView();
  renderStage();
  if (leftFirstSlide) tourAction("slide-done");
}

function startChallenge() {
  if (!activeItem) return;
  closeDrawer();
  stage = "code";
  saveView();
  renderStage();
  window.scrollTo(0, 0);
}

/* ---------- challenge ---------- */

function pythonStateText() {
  if (navigator.onLine === false) {
    return "Python needs the network the first time. The lessons and the reference sheet still work offline.";
  }
  return "Loading Python… about 20 MB, once per session.";
}

function renderChallenge(host) {
  const cat = activeCat;
  const item = activeItem;
  const draftKey = keyOf(cat.id, item.id);
  const draft = state.drafts[draftKey];
  const code = typeof draft === "string" ? draft : "";
  const done = isDone(cat.id, item.id);
  const isLesson = item.kind === "lesson";
  const isChallenge = item.kind === "challenge";

  host.innerHTML = `
    <div class="challenge${isChallenge ? " is-challenge" : ""}${done ? " has-run" : ""}">
      <div class="ch-top">
        <div class="ch-top-main">
          <a class="btn btn--leaf ch-back" href="#/category/${cat.id}">← Back to ${esc(cat.name)}</a>
          ${isChallenge ? `<p class="ch-badge">${ICON.star} Challenge byte</p>` : ""}
          ${item.intro ? `<p class="ch-intro">${esc(item.intro)}</p>` : ""}
          <h1 class="task">${renderQuestion(item.task)}</h1>
        </div>
        <div class="ch-actions">
          ${isLesson ? '<button class="link" id="show-lesson" type="button">Read the lesson</button>' : ""}
          <button class="btn btn--soft" id="open-ref" type="button" data-no-sound>${ICON.book} Reference sheet</button>
        </div>
      </div>
      <div class="ch-grid">
        <section class="pane">
          <div class="pane-head">
            <span>Your code${done ? ' <span class="done-chip">✓ Done</span>' : ""}</span>
            <button class="link" id="reset" type="button" data-no-sound>Reset</button>
          </div>
          <div class="editor">
            <div class="gutter" id="gutter" aria-hidden="true"></div>
            <textarea id="editor" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Python code editor"></textarea>
          </div>
          <div class="run-row">
            <button class="btn btn--primary" id="run" type="button" data-no-sound disabled>Run</button>
            <span class="status" id="run-status"></span>
          </div>
        </section>
        <section class="pane">
          <div class="pane-head"><span>Result</span><span id="console-state" class="status"></span></div>
          ${
            isPythonReady()
              ? ""
              : `<div class="py-state" id="py-state">
                  <span class="spinner" aria-hidden="true"></span>
                  <span class="py-text">${pythonStateText()}</span>
                </div>`
          }
          <pre id="output"></pre>
          <button class="btn btn--soft btn--sm idle-hint-btn" id="idle-hint-btn" type="button" aria-controls="idle-hint" data-no-sound hidden>Show hint</button>
          <p class="hint idle-hint" id="idle-hint" role="status" aria-live="polite" hidden></p>
          <div id="verdict" hidden></div>
        </section>
      </div>
    </div>
  `;

  const editor = document.getElementById("editor");
  const gutter = document.getElementById("gutter");
  const runButton = document.getElementById("run");
  const runStatus = document.getElementById("run-status");
  const outputEl = document.getElementById("output");
  const consoleState = document.getElementById("console-state");
  const verdict = document.getElementById("verdict");
  const pyState = document.getElementById("py-state");
  const idleHintEl = document.getElementById("idle-hint");
  const idleHintBtn = document.getElementById("idle-hint-btn");
  const challengeEl = host.querySelector(".challenge");
  // Every item has either its own hint or a require message written for it.
  const hintText = item.hint || (item.require && typeof item.require.message === "string" ? item.require.message : "");
  let hintShown = false;
  let ran = false;

  // B-075: after a minute with no input on a task, offer a hint button.
  // Any input, Reset, Run or the reference sheet starts the minute again.
  function armIdleHint() {
    clearHintTimer();
    if (!alive || done || hintShown || !hintText || !idleHintEl || !idleHintBtn) return;
    idleHintBtn.hidden = true;
    hintTimer = window.setTimeout(() => {
      hintTimer = 0;
      if (!alive || !idleHintEl || !idleHintEl.isConnected || !idleHintBtn.isConnected || isDone(cat.id, item.id)) return;
      if (document.hidden) {
        armIdleHint();
        return;
      }
      idleHintBtn.hidden = false;
    }, IDLE_HINT_MS);
  }
  if (idleHintBtn) {
    idleHintBtn.addEventListener("click", () => {
      if (hintShown || !hintText) return;
      hintShown = true;
      clearHintTimer();
      idleHintBtn.hidden = true;
      idleHintEl.innerHTML = `<b>Hint:</b> ${esc(hintText)}`;
      idleHintEl.hidden = false;
      playSound("hint");
    });
  }
  armIdleHint();

  // On a phone the Result pane stays a compact strip until the first Run, so
  // the editor gets the free height. Finished items open with their result.
  if (!done) consoleState.textContent = "Run to see the result";

  /* editor */

  editor.value = code;

  function syncGutter() {
    const lines = editor.value.split("\n").length;
    let html = "";
    for (let i = 1; i <= lines; i += 1) html += `<div>${i}</div>`;
    gutter.innerHTML = html;
    gutter.scrollTop = editor.scrollTop;
  }

  function saveDraft() {
    state.drafts[draftKey] = editor.value;
    saveState(false);
  }

  syncGutter();

  const onEditorViewport = () => revealEditorCaret(editor, gutter);
  window.addEventListener("bytelette:viewport", onEditorViewport);
  window.addEventListener("resize", onEditorViewport);
  if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
    window.visualViewport.addEventListener("resize", onEditorViewport);
  }
  if (editorViewportCleanup) editorViewportCleanup();
  editorViewportCleanup = () => {
    window.removeEventListener("bytelette:viewport", onEditorViewport);
    window.removeEventListener("resize", onEditorViewport);
    if (window.visualViewport && typeof window.visualViewport.removeEventListener === "function") {
      window.visualViewport.removeEventListener("resize", onEditorViewport);
    }
  };

  editor.addEventListener("input", () => {
    syncGutter();
    revealEditorCaret(editor, gutter);
    saveDraft();
    armIdleHint();
  });
  editor.addEventListener("keyup", onEditorViewport);
  editor.addEventListener("click", onEditorViewport);
  editor.addEventListener("focus", () => window.requestAnimationFrame(onEditorViewport));

  editor.addEventListener("scroll", () => {
    gutter.scrollTop = editor.scrollTop;
  });

  editor.addEventListener("keydown", (event) => {
    armIdleHint();
    // Escape leaves the editor, so Tab can move to the next control.
    if (event.key === "Escape") {
      editor.blur();
      return;
    }
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      runButton.click();
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      editor.setRangeText("    ", editor.selectionStart, editor.selectionEnd, "end");
      syncGutter();
      saveDraft();
      return;
    }

    if (event.key === "Enter") {
      const start = editor.selectionStart;
      const before = editor.value.slice(0, start);
      const line = before.slice(before.lastIndexOf("\n") + 1);
      const indent = (line.match(/^[ \t]*/) || [""])[0];
      const extra = line.trimEnd().endsWith(":") ? "    " : "";
      if (indent || extra) {
        event.preventDefault();
        editor.setRangeText("\n" + indent + extra, start, editor.selectionEnd, "end");
        syncGutter();
        saveDraft();
      }
    }
  });

  document.getElementById("reset").addEventListener("click", () => {
    playSound("tap");
    armIdleHint();
    editor.value = "";
    syncGutter();
    saveDraft();
    editor.focus();
    if (isDone(cat.id, item.id)) showPass(true);
    else clearVerdict();
  });

  const lessonBtn = document.getElementById("show-lesson");
  if (lessonBtn) {
    lessonBtn.addEventListener("click", () => {
      slideIndex = slides.length - 1;
      stage = "slides";
      saveView();
      renderStage();
      window.scrollTo(0, 0);
    });
  }

  document.getElementById("open-ref").addEventListener("click", () => {
    if (document.documentElement.classList.contains("kbd-open")) editor.blur();
    openDrawer();
    armIdleHint();
  });

  if (done) showPass(true);
  else if (isChallenge) {
    // The intro dialog is the only cue here: Start challenge plays start,
    // a backdrop tap or Escape plays close. Nothing sounds on page load.
    playChallengeIntro(cat, item);
  }

  if (!isPythonReady()) runStatus.textContent = "Python is loading…";

  /* python */

  function bootPython() {
    preload()
      .then(() => {
        runButton.disabled = false;
        runStatus.textContent = "";
        if (pyState) pyState.remove();

        outputEl.classList.remove("bad");
        outputEl.classList.add("is-hint");
        outputEl.textContent = "Press Run to try your code.";
        if (!ran && !isDone(cat.id, item.id)) {
          challengeEl.classList.remove("has-run");
          consoleState.textContent = "Run to see the result";
        }
      })
      .catch(() => {
        runButton.disabled = true;
        runStatus.textContent = "Python did not load";
        const label = pyState && pyState.querySelector(".py-text");
        if (label) label.textContent = "Python needs the network the first time.";
        consoleState.textContent = navigator.onLine ? "error" : "offline";
        outputEl.classList.add("bad");
        outputEl.textContent =
          "Python needs the network the first time.\n\nThe lessons, your progress and the reference sheet work offline. Connect to the internet, then reload this page once and Python will be ready.";
        challengeEl.classList.add("has-run");
      });
  }

  bootPython();

  window.addEventListener("online", () => {
    if (isPythonReady() || !document.getElementById("py-state")) return;
    const label = pyState && pyState.querySelector(".py-text");
    if (label) label.textContent = "Loading Python… about 20 MB, once per session.";
    bootPython();
  });

  /* run */

  function clearVerdict() {
    removeTakeover();
    verdict.hidden = true;
    verdict.className = "";
    verdict.innerHTML = "";
  }

  function playChallengeIntro(cat, item) {
    const key = `${cat.id}:${item.id}`;
    if (reduceMotion() || seenChallengeIntro.has(key)) return;
    seenChallengeIntro.add(key);
    removeTakeover();

    const intro = document.createElement("div");
    intro.className = "challenge-intro";
    intro.id = "challenge-intro";
    intro.setAttribute("role", "dialog");
    intro.setAttribute("aria-modal", "true");
    intro.setAttribute("aria-label", "Challenge byte");
    intro.innerHTML = `
      <div class="challenge-intro-glow" aria-hidden="true"></div>
      <div class="challenge-intro-card" data-no-sound>
        <div class="challenge-intro-star" aria-hidden="true">${ICON.star}</div>
        <p class="challenge-intro-kicker">Challenge byte</p>
        <h2 class="challenge-intro-title">${esc(sentenceCase(item.title))}</h2>
        <p class="challenge-intro-sub">A little mix of what you learned. Take your time.</p>
        <button class="btn btn--primary btn--lg challenge-intro-go" type="button">Start challenge</button>
      </div>`;
    document.body.appendChild(intro);
    document.body.classList.add("has-takeover");
    const trap = trapModal(intro);
    const go = intro.querySelector(".challenge-intro-go");
    if (go) go.focus({ preventScroll: true });

    let closed = false;
    const close = (sound) => {
      if (closed) return;
      closed = true;
      playSound(typeof sound === "string" ? sound : "close");
      window.clearTimeout(introTimer);
      introTimer = 0;
      trap.release();
      document.removeEventListener("keydown", onKey);
      introCleanup = null;
      if (alive) {
        // Put focus on the task so the reader starts at the top of the challenge.
        const taskEl = document.querySelector("#stage .task");
        if (taskEl) {
          taskEl.setAttribute("tabindex", "-1");
          taskEl.focus({ preventScroll: true });
        }
      }
      intro.classList.add("is-leaving");
      window.setTimeout(() => {
        intro.remove();
        if (!document.getElementById("verdict-screen")) document.body.classList.remove("has-takeover");
      }, reduceMotion() ? 0 : 220);
    };
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    if (go) go.addEventListener("click", () => close("start"));
    intro.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    introCleanup = close;
    introTimer = window.setTimeout(close, 1900);
  }
  async function showPass(wasDoneBefore, streakUp = false, output = "") {
    // Any pass screen cancels a pending buffer timer, so a quick Reset or a
    // second finish never gets a second takeover.
    window.clearTimeout(passTimer);
    passTimer = 0;
    clearHintTimer();
    if (idleHintBtn) idleHintBtn.hidden = true;
    if (idleHintEl) idleHintEl.hidden = true;
    // Hide the finished task prompt under the congrats takeover and after it.
    // A new render (next item or reopen) restores the prompt normally.
    if (!wasDoneBefore) {
      const top = document.querySelector(".ch-top");
      if (top) top.classList.add("is-complete");
    }
    if (!document.querySelector(".done-chip")) {
      const label = document.querySelector(".pane-head span");
      if (label) label.insertAdjacentHTML("beforeend", ' <span class="done-chip">✓ Done</span>');
    }
    const isExit = item.kind === "exit";
    const isChallenge = item.kind === "challenge";
    const index = CATEGORIES.indexOf(cat);
    const nextCat = CATEGORIES[index + 1];
    const next = cat.items.find((it) => it.id === item.id + 1);
    const streak = currentStreak();
    const unlocksExit = !!next && next.kind === "exit" && item.kind !== "exit";
    const lessons = await doneLessons();
    if (!alive || !verdict.isConnected) return;
    const pct = Math.round((catDone(cat) / Math.max(1, catTotal(cat))) * 100);

    let head;
    let sub = "";
    let actions = [];

    if (isExit) {
      head = "Unit complete";
      sub = nextCat ? `${nextCat.name} is open now. Keep the streak going.` : "That is every unit. Well done.";
      actions = nextCat
        ? [
            `<a class="btn btn--primary" href="#/category/${nextCat.id}">Open ${esc(nextCat.name)}</a>`,
            `<a class="btn btn--ghost" href="#/categories">All units</a>`
          ]
        : [`<a class="btn btn--primary" href="#/categories">All units</a>`];
    } else {
      head = isChallenge ? "Challenge done" : "Lesson complete";
      sub = wasDoneBefore ? "Already done. Your streak is safe." : isChallenge ? "You beat the mix. That one was a real step up." : "Next lesson is ready.";
      actions = next
        ? [
            `<a class="btn btn--primary" href="#/lesson/${cat.id}/${next.id}">Next lesson</a>`,
            `<a class="btn btn--leaf" href="#/category/${cat.id}">Back to the unit</a>`
          ]
        : [`<a class="btn btn--leaf" href="#/category/${cat.id}">Back to the unit</a>`];
    }

    const statsHtml = `
      <div class="reward-stats">
        <div><b>${lessons}</b><span>${lessons === 1 ? "lesson" : "lessons"} done</span></div>
        <div><b>${streak}</b><span>day streak</span></div>
        <div><b>${pct}%</b><span>of ${esc(cat.name)}</span></div>
      </div>`;

    // Done state inside the Result pane: badge, headline, stats and Next lesson.
    const showInline = (line) => {
      verdict.className = `verdict ok is-inline${isChallenge ? " verdict--challenge" : ""}`;
      verdict.setAttribute("role", "status");
      verdict.innerHTML = `
        <div class="verdict-badge" aria-hidden="true">${isChallenge ? ICON.star : ICON.check}</div>
        <p class="verdict-title">${head}</p>
        <p class="verdict-sub">${esc(line)}</p>
        ${statsHtml}
        ${unlocksExit ? '<p class="unlock-line">The exit ticket is open now</p>' : ""}
        <div class="v-actions">${actions.join("")}</div>`;
      verdict.hidden = false;
    };

    if (wasDoneBefore) {
      showInline(sub);
      return;
    }

    // A fresh finish gets the whole screen, so the reward has room to land.
    removeTakeover();
    verdict.hidden = true;
    verdict.innerHTML = "";
    // B-065: the challenge success screen shows what the code printed. Keep
    // the text as printed (leading spaces matter); drop only trailing blank
    // lines, and say so plainly when the code printed nothing.
    const shownOutput = String(output == null ? "" : output).replace(/\s+$/, "") || "(no output)";
    const kindClass = isChallenge ? "verdict-screen--challenge" : isExit ? "verdict-screen--exit" : "verdict-screen--lesson";
    const screen = document.createElement("div");
    screen.className = `verdict-screen ${kindClass}`;
    screen.id = "verdict-screen";
    screen.setAttribute("role", "dialog");
    screen.setAttribute("aria-modal", "true");
    screen.setAttribute("aria-labelledby", "verdict-title");
    screen.innerHTML = `
      <div class="verdict-screen-glow" aria-hidden="true"></div>
      <div class="verdict-screen-card">
        <button class="verdict-close icon-btn" type="button" data-no-sound aria-label="Close">${SVG_CLOSE}</button>
        <div class="verdict-badge" aria-hidden="true">${isChallenge ? ICON.star : ICON.check}</div>
        <p class="verdict-kicker">${isChallenge ? "Challenge byte" : isExit ? "Exit ticket" : "Nice work"}</p>
        <h2 class="verdict-title" id="verdict-title">${head}</h2>
        <p class="verdict-sub">${esc(sub)}</p>
        ${isChallenge ? `<div class="verdict-output"><p class="verdict-output-label">Your output</p><pre>${esc(shownOutput)}</pre></div>` : ""}
        ${statsHtml}
        ${unlocksExit ? '<p class="unlock-line">The exit ticket is open now</p>' : ""}
        <div class="v-actions">${actions.join("")}</div>
      </div>`;
    document.body.appendChild(screen);
    document.body.classList.add("has-takeover");
    const trap = trapModal(screen);

    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      playSound("close");
      trap.release();
      screen.remove();
      document.body.classList.remove("has-takeover");
      document.removeEventListener("keydown", onKey);
      introCleanup = null;
      if (!alive || !verdict.isConnected) return;
      // The done task keeps a clear summary and a Next lesson link.
      showInline(sub);
      const nextLink = verdict.querySelector(".v-actions .btn");
      if (nextLink) nextLink.focus({ preventScroll: true });
      if (window.innerWidth < 900) verdict.scrollIntoView({ block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" });
    };
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    screen.querySelector(".verdict-close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    introCleanup = close;

    const primary = screen.querySelector(".v-actions .btn");
    if (primary) primary.focus({ preventScroll: true });
    if (!reduceMotion()) {
      const y = Math.max(150, window.innerHeight * 0.3);
      burst(window.innerWidth / 2, y, isChallenge ? 120 : 96, isChallenge ? CHALLENGE_PAPER : undefined);
    }
    // Warm sound for the finish. A longer lift for a challenge or a whole unit.
    // This is the one result cue of the Run; the header and streak add none.
    playSound(isExit ? "unit" : isChallenge ? "challenge" : "lesson");
  }

  function showFail(reason, expected, got, showHint) {
    playSound("wrong");
    // Open tasks have no single expected output, so never show a compare box.
    const same = isOpenTask(item) || sameOutput(expected, got);
    const compare = same
      ? ""
      : `<div class="compare">
          <div><span>Expected</span><pre>${esc(expected)}</pre></div>
          <div><span>You got</span><pre>${esc(got || "(no output)")}</pre></div>
        </div>`;
    const hint = showHint && item.hint ? `<p class="hint"><b>Hint:</b> ${esc(item.hint)}</p>` : "";
    verdict.className = "verdict bad";
    verdict.setAttribute("role", "status");
    verdict.innerHTML = `
      <div class="verdict-badge" aria-hidden="true">${ICON.cross}</div>
      <p class="verdict-title">Not quite</p>
      <p class="verdict-sub">${esc(reason)}</p>${compare}${hint}`;
    verdict.hidden = false;
    if (window.innerWidth < 900) {
      verdict.scrollIntoView({ block: "center", behavior: reduceMotion() ? "auto" : "smooth" });
    }
  }

  let failedRuns = 0;

  runButton.addEventListener("click", async () => {
    armIdleHint();
    if (document.documentElement.classList.contains("kbd-open")) editor.blur();
    const wasDoneBefore = isDone(cat.id, item.id);
    // A new Run cancels any pending pass screen from the last one.
    window.clearTimeout(passTimer);
    passTimer = 0;
    clearVerdict();
    ran = true;
    challengeEl.classList.add("has-run");
    runButton.disabled = true;
    runStatus.textContent = "Running…";
    consoleState.textContent = "";
    outputEl.classList.remove("bad");
    outputEl.classList.remove("is-hint");
    outputEl.textContent = "";
    // Wake audio inside the tap so the result sounds can play later.
    primeSound();
    // One cue when Run is pressed. The result adds a single finish or wrong cue.
    playSound("run");

    const logic = logicCasesFor(LOGIC_CASES, cat.id, item.id);
    const cases = logic && Array.isArray(logic.cases) && logic.cases.length ? logic.cases : null;
    const result = await runPython(editor.value, cases);

    runButton.disabled = false;
    runStatus.textContent = "";

    if (result.timeout) {
      consoleState.textContent = "Stopped";
      outputEl.classList.add("bad");
      outputEl.textContent = "Your code ran too long, so it was stopped.";
      failedRuns += 1;
      showFail("A loop may never end. Check that a variable changes inside the loop.", item.expected, "", false);
      runStatus.textContent = "Python is restarting…";
      preload()
        .then(() => {
          runStatus.textContent = "";
        })
        .catch(() => {
          runStatus.textContent = "Reload the page to try again.";
        });
      return;
    }

    if (result.loadError) {
      consoleState.textContent = "Offline";
      outputEl.classList.add("bad");
      outputEl.textContent = "Python needs the network the first time.\n\nConnect to the internet, then reload this page once.";
      return;
    }

    if (result.error) {
      consoleState.textContent = "Error";
      outputEl.classList.add("bad");
      outputEl.textContent = result.output ? `${result.output}\n${result.error}` : result.error;
      failedRuns += 1;
      showFail("Python stopped with an error. Read the message, fix the line, then run again.", item.expected, result.output, failedRuns >= 2);
      return;
    }

    consoleState.textContent = "Done";
    outputEl.textContent = result.output || "(no output)";

    const judged = gradeOutput(item, result.output, editor.value);

    if (!judged.outputOk) {
      failedRuns += 1;
      const reason = judged.open
        ? judged.reason
        : "The output is not the same as the task yet.";
      showFail(reason, item.expected, result.output, failedRuns >= 2);
      return;
    }

    if (!judged.ruleOk) {
      failedRuns += 1;
      showFail(item.require.message, item.expected, result.output, false);
      return;
    }

    // Hidden logic checks: the same code must also be right with other inputs.
    if (cases) {
      const failed = firstLogicFailure(cases, result.logic);
      if (failed) {
        failedRuns += 1;
        const cmp = logicFailCompare(failed);
        showFail(logicFailText(failed), cmp.expected, cmp.got, false);
        return;
      }
    }

    const doneInfo = markItemDone(cat.id, item.id);
    tourAction("challenge-done");

    // Buffer time (B-049 / B-064): keep the output on screen for 0.2 seconds
    // after a correct Run, then show the acceptance screen. Build 210 uses the
    // same 0.2 seconds for the placement Run. Reduced motion skips the wait.
    // A new Run or leaving the task cancels it.
    if (reduceMotion()) {
      await showPass(wasDoneBefore, doneInfo.streakUp, result.output);
      return;
    }
    passTimer = window.setTimeout(() => {
      passTimer = 0;
      if (!alive || !document.getElementById("stage")) return;
      showPass(wasDoneBefore, doneInfo.streakUp, result.output);
    }, 200);
  });
}



export async function render(catId, id, token) {
  return renderLesson(catId, id, token);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") return;
  if (!alive || !activeCat || !activeItem || stage !== "slides") return;
  const drawer = document.getElementById("drawer");
  if (drawer && !drawer.hidden) return;
  const tag = document.activeElement ? document.activeElement.tagName : "";
  if (tag === "TEXTAREA" || tag === "INPUT") return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    goSlide(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    goSlide(-1);
  } else if (event.key === "Enter" && slideIndex === slides.length - 1) {
    if (tag === "BUTTON" || tag === "A") return;
    event.preventDefault();
    playSound("start");
    startChallenge();
  }
});
