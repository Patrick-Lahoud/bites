// Placement picker and ladder. Loaded only when placement opens.

import { CATEGORIES } from "../course-meta.js?v=221";
import { preload, isPythonReady, runPython } from "../python.js?v=221";
import { renderQuestion } from "../question.js?v=221";
import { sameOutput, gradeOutput, isOpenTask, firstLogicFailure, logicFailText, logicFailCompare } from "../grader.js?v=221";
import { playSound, primeSound } from "../sound.js?v=221";
import { EXPERIENCE_OPTIONS, startLadder, ladderTask, ladderResult } from "../placement.js?v=221";
import { reduceMotion } from "../motion.js?v=221";
import { view, state, saveState, setActive, ICON, esc, openDrawer } from "../app.js?v=221";

let placement = null;

// One line for the phone layout: "8 ⏎ 16 ⏎ 4 ⏎ 14" shows the line breaks of
// the expected output without spending four lines of the screen.
function exampleInline(expected) {
  return String(expected || "")
    .replace(/\n+$/, "")
    .replace(/\n/g, " ⏎ ");
}

function pythonStateText() {
  if (navigator.onLine === false) {
    return "Python needs the network the first time. The lessons and the reference sheet still work offline.";
  }
  return "Loading Python… about 20 MB, once per session.";
}



function renderPlacement() {
  placement = null;
  setActive(null);
  view.innerHTML = `
    <div class="flow flow--placement">
      <div class="flow-top">
        <a class="flow-back" href="#/path">← Back to Path</a>
      </div>
      <div class="flow-wrap">
        <div class="flow-card flow-card--wide placement-question">
          <div class="flow-head">
            <h1 class="flow-title">How much Python do you know?</h1>
            <p class="flow-sub">Pick the closest one. We'll find your spot with a few short tasks.</p>
          </div>
          <div class="choice-cards">
            ${EXPERIENCE_OPTIONS.map(
              (opt) => `
              <button class="choice-card experience-card" type="button" data-experience="${opt.id}" data-no-sound>
                <span class="choice-text"><b>${esc(opt.label)}</b><span>${esc(opt.note)}</span></span>
                <span class="choice-go" aria-hidden="true">→</span>
              </button>`
            ).join("")}
          </div>
          <button class="link experience-skip" id="placement-skip" type="button" data-no-sound>Skip, start at the beginning</button>
        </div>
      </div>
    </div>`;

  view.querySelectorAll("[data-experience]").forEach((button) => {
    button.addEventListener("click", () => {
      placement = null;
      state.placement = { experience: button.dataset.experience, placed: 1, updatedAt: Date.now(), done: false };
      saveState();
      location.hash = "#/placement/run";
    });
  });

  const skip = document.getElementById("placement-skip");
  if (skip) {
    skip.addEventListener("click", () => {
      placement = null;
      state.placement = { experience: "skip", placed: 1, updatedAt: Date.now(), done: true };
      state.lastCat = CATEGORIES[0].id;
      saveState();
      location.hash = `#/category/${CATEGORIES[0].id}`;
    });
  }
}

function finishPlacement() {
  const placed = Math.min(CATEGORIES.length, Math.max(1, Number(placement && placement.placed) || 1));
  state.placement = {
    experience: (placement && placement.experience) || (state.placement && state.placement.experience) || "new",
    placed,
    updatedAt: Date.now(),
    done: true
  };
  state.lastCat = CATEGORIES[placed - 1].id;
  saveState();
}

function renderPlacementResult() {
  const placed = Math.min(CATEGORIES.length, Math.max(1, Number(state.placement && state.placement.placed) || 1));
  const cat = CATEGORIES[placed - 1];
  view.innerHTML = `
    <div class="flow">
      <div class="flow-top">
        <a class="flow-back" href="#/path">← Back to Path</a>
      </div>
      <div class="flow-wrap">
        <div class="flow-card">
          <div class="join-done">
            <div class="done-badge" aria-hidden="true">${ICON.check}</div>
            <p class="kicker">Placement complete</p>
            <h1 class="flow-title">You're ready to start at Unit ${placed}: ${esc(cat.name)}</h1>
            <p class="flow-sub">Earlier units stay open to visit. Your completed lessons are safe.</p>
            <a class="btn btn--primary btn--lg" href="#/category/${cat.id}">Start at Unit ${placed}</a>
            <a class="link" href="#/path">Back to Path</a>
          </div>
        </div>
      </div>
    </div>`;
}

function renderPlacementRun() {
  setActive(null);

  if (!state.placement || !state.placement.experience || state.placement.experience === "skip") {
    location.hash = state.placement && state.placement.experience === "skip" ? "#/path" : "#/placement";
    return;
  }
  if (state.placement.done) {
    renderPlacementResult();
    return;
  }
  if (!placement || placement.done || placement.experience !== state.placement.experience) {
    placement = startLadder(state.placement.experience);
  }

  const current = ladderTask(placement);
  if (!current) {
    finishPlacement();
    renderPlacementResult();
    return;
  }

  const task = current.task;
  const unit = current.unit;
  const cat = CATEGORIES[unit - 1];
  const draftKey = `placement:${unit}:${placement.attempt}`;
  const draft = state.drafts[draftKey];
  const code = typeof draft === "string" ? draft : "";
  const step = Math.min(placement.step, placement.maxSteps);

  view.innerHTML = `
    <div id="stage">
    <div class="challenge placement-run">
      <div class="ch-top">
        <div class="ch-top-main">
          <a class="link" href="#/path">← Back to Path</a>
          <p class="ch-intro">Let's find your spot. Try each task. You can miss one and still move on.</p>
          <p class="step-count placement-step">Step ${step} of ${placement.maxSteps} · Unit ${unit}: ${esc(cat.name)}</p>
          <h1 class="task">${renderQuestion(task.task)}</h1>
          <div class="example-output"><span>Example output</span><pre class="example-lines">${esc(task.expected)}</pre><pre class="example-inline" aria-hidden="true">${esc(exampleInline(task.expected))}</pre></div>
        </div>
        <div class="ch-actions">
          <button class="btn btn--soft" id="open-ref" type="button" data-no-sound>${ICON.book} Reference sheet</button>
        </div>
      </div>
      <div class="ch-grid">
        <section class="pane">
          <div class="pane-head">
            <span>Your code</span>
            <button class="link" id="reset" type="button">Reset</button>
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
          <div id="verdict" hidden></div>
        </section>
      </div>
    </div>
    </div>`;

  const editor = document.getElementById("editor");
  const gutter = document.getElementById("gutter");
  const runButton = document.getElementById("run");
  const runStatus = document.getElementById("run-status");
  const outputEl = document.getElementById("output");
  const consoleState = document.getElementById("console-state");
  const verdict = document.getElementById("verdict");
  const pyState = document.getElementById("py-state");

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

  editor.addEventListener("input", () => {
    syncGutter();
    saveDraft();
  });

  editor.addEventListener("scroll", () => {
    gutter.scrollTop = editor.scrollTop;
  });

  editor.addEventListener("keydown", (event) => {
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

  function clearVerdict() {
    verdict.hidden = true;
    verdict.className = "";
    verdict.innerHTML = "";
  }

  document.getElementById("reset").addEventListener("click", () => {
    window.clearTimeout(passTimer);
    passTimer = 0;
    editor.value = "";
    syncGutter();
    saveDraft();
    editor.focus();
    clearVerdict();
  });

  document.getElementById("open-ref").addEventListener("click", openDrawer);

  if (!isPythonReady()) runStatus.textContent = "Python is loading…";

  function bootPython() {
    preload()
      .then(() => {
        runButton.disabled = false;
        runStatus.textContent = "";
        if (pyState) pyState.remove();
        outputEl.classList.remove("bad");
        outputEl.textContent = "Press Run to try your code.";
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
      });
  }

  bootPython();

  function advanceLadder(passed) {
    placement = ladderResult(placement, passed);
    if (placement.done) finishPlacement();
    renderPlacementRun();
  }

  let passTimer = 0;

  function showPlacementPass() {
    verdict.className = "verdict ok";
    verdict.setAttribute("role", "status");
    verdict.innerHTML = `
      <div class="verdict-badge" aria-hidden="true">${ICON.check}</div>
      <p class="verdict-title">Passed</p>
      <p class="verdict-sub">Nice work. This rung is done.</p>
      <div class="v-actions"><button class="btn btn--primary" id="placement-next" type="button">Continue</button></div>`;
    verdict.hidden = false;
    playSound("lesson");
    document.getElementById("placement-next").addEventListener("click", () => advanceLadder(true));
    if (window.innerWidth < 900) {
      verdict.scrollIntoView({ block: "center", behavior: reduceMotion() ? "auto" : "smooth" });
    }
  }

  function showPlacementFail(reason, expected, got) {
    playSound("wrong");
    const same = isOpenTask(task) || sameOutput(expected, got);
    const compare = same
      ? ""
      : `<div class="compare">
          <div><span>Expected</span><pre>${esc(expected)}</pre></div>
          <div><span>You got</span><pre>${esc(got || "(no output)")}</pre></div>
        </div>`;
    const label = placement.attempt === 0 ? "Try another task from this unit" : "Continue";
    verdict.className = "verdict bad";
    verdict.setAttribute("role", "status");
    verdict.innerHTML = `
      <div class="verdict-badge" aria-hidden="true">${ICON.cross}</div>
      <p class="verdict-title">Not quite</p>
      <p class="verdict-sub">${esc(reason)}</p>${compare}
      <div class="v-actions"><button class="btn btn--soft" id="placement-move" type="button">${label}</button></div>`;
    verdict.hidden = false;
    document.getElementById("placement-move").addEventListener("click", () => advanceLadder(false));
    if (window.innerWidth < 900) {
      verdict.scrollIntoView({ block: "center", behavior: reduceMotion() ? "auto" : "smooth" });
    }
  }

  runButton.addEventListener("click", async () => {
    window.clearTimeout(passTimer);
    passTimer = 0;
    clearVerdict();
    // Same as the lesson task screen: the first Run opens up the Result pane,
    // so the verdict and its button have room on a phone.
    const challengeEl = runButton.closest(".challenge");
    if (challengeEl) challengeEl.classList.add("has-run");
    runButton.disabled = true;
    runStatus.textContent = "Running…";
    consoleState.textContent = "";
    outputEl.classList.remove("bad");
    outputEl.textContent = "";
    primeSound();
    playSound("run");

    const cases = task.logic && Array.isArray(task.logic.cases) && task.logic.cases.length ? task.logic.cases : null;
    const result = await runPython(editor.value, cases);

    runButton.disabled = false;
    runStatus.textContent = "";

    if (result.timeout) {
      consoleState.textContent = "Stopped";
      outputEl.classList.add("bad");
      outputEl.textContent = "Your code ran too long, so it was stopped.";
      showPlacementFail("A loop may never end. Check that a variable changes inside the loop.", task.expected, "");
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
      showPlacementFail("Python stopped with an error. Read the message, fix the line, then run again.", task.expected, result.output);
      return;
    }

    consoleState.textContent = "Done";
    outputEl.textContent = result.output || "(no output)";

    const judged = gradeOutput(task, result.output, editor.value);

    if (!judged.outputOk) {
      showPlacementFail(
        judged.open ? judged.reason : "The output is not the same as the task yet.",
        task.expected,
        result.output
      );
      return;
    }

    if (!judged.ruleOk) {
      showPlacementFail(task.require.message, task.expected, result.output);
      return;
    }

    // Hidden logic checks: the same code must also be right with other inputs.
    if (cases) {
      const failed = firstLogicFailure(cases, result.logic);
      if (failed) {
        const cmp = logicFailCompare(failed);
        showPlacementFail(logicFailText(failed), cmp.expected, cmp.got);
        return;
      }
    }

    // Buffer time (B-049 / B-064, build 210): keep the output on screen for
    // 0.2 seconds after a correct Run, then show the pass screen. It was 3
    // seconds, the same as the lesson buffer before build 206. Reduced motion
    // skips the wait. A new Run or leaving the rung cancels the timer.
    if (reduceMotion()) {
      showPlacementPass();
      return;
    }
    passTimer = window.setTimeout(() => {
      passTimer = 0;
      if (!runButton.isConnected) return;
      showPlacementPass();
    }, 200);
  });
}



export function render(hash, token) {
  if (hash === "#/placement") {
    renderPlacement();
    return null;
  }
  if (hash === "#/placement/run") {
    renderPlacementRun();
    return null;
  }
  return null;
}
