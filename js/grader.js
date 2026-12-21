// Answer checking for tasks.
//
// Strict tasks compare the printed output leniently, then still apply the
// task's optional `require` rule to the source code. Lenient output means:
//   - capitalisation does not matter
//   - extra spaces or tabs inside a line do not matter
//   - leading and trailing whitespace on each line does not matter
//   - blank lines at the start or end of the output do not matter
// Internal blank lines and punctuation still matter.
//
// Open tasks accept any short, sensible answer. Set one of these on the item:
//   open: true          (preferred)
//   openTask: true
//   taskMode: "open"
//   mode: "open"
// An open task can leave `expected` out; its optional `require` rule is still
// enforced against the learner's source code.

const OPEN_FLAGS = ["open", "openTask", "taskMode", "mode"];

export function isOpenTask(item) {
  if (!item || typeof item !== "object") return false;
  if (item.open === true || item.openTask === true) return true;
  return (
    (item.taskMode === "open" || item.taskMode === "open-ended" || item.taskMode === "openEnded") ||
    item.mode === "open" || item.mode === "open-ended"
  );
}

// One canonical form for comparing printed output.
export function normalizeOutput(text) {
  return String(text ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/^\n+|\n+$/g, "")
    .toLowerCase();
}

export function sameOutput(expected, actual) {
  return normalizeOutput(expected) === normalizeOutput(actual);
}

const VOWELS = /[aeiouyàáâäãåèéêëìíîïòóôöõùúûüýÿ]/i;
const KEYBOARD_RUN =
  /(?:qwer|wert|erty|rtyu|tyui|yuio|uiop|asdf|sdfg|dfgh|fghj|ghjk|hjkl|zxcv|xcvb|cvbn|vbnm|qaz|wsx|edc|rfv|tgb|yhn|ujm|abcde|bcdef|cdefg|defgh|efghi|fghij|ghijk|hijkl|ijklm|jklmn|klmno|lmnop|mnopq)/i;
const REPEAT_BIGRAM = /(.{2})\1{2,}/;
const REPEAT_CHAR = /(.)\1{3,}/;

// Judge an open answer. Returns { ok, reason }.
export function judgeOpenAnswer(text) {
  const raw = String(text ?? "").replace(/\r\n?/g, "\n");
  const lines = raw.split("\n").map((line) => line.trim());
  while (lines.length && !lines[0]) lines.shift();
  while (lines.length && !lines[lines.length - 1]) lines.pop();
  const clean = lines.join("\n");

  if (!clean) {
    return { ok: false, reason: "print a short answer first — even one word is enough." };
  }
  if (clean.length > 400) {
    return { ok: false, reason: "that answer is very long. keep it short and print just your answer." };
  }

  const letterList = clean.match(/\p{L}/gu) || [];
  if (!letterList.length) {
    return { ok: false, reason: "print a real word or phrase, not just numbers or symbols." };
  }
  if (letterList.length < 2) {
    return { ok: false, reason: "write a little more — a short word or phrase." };
  }

  const tokens = clean.toLowerCase().match(/\p{L}+(?:['’]\p{L}+)?/gu) || [];
  const allLetters = tokens.join("");
  if (new Set(allLetters).size < 2) {
    return { ok: false, reason: "that looks like one letter repeated. write a real word or phrase." };
  }

  let sensibleWords = 0;
  for (const token of tokens) {
    const word = token.replace(/['’]/g, "");
    if (word.length > 32) {
      return { ok: false, reason: "that word is too long to be a real answer. keep it short and plain." };
    }
    if (KEYBOARD_RUN.test(word) || /(.)\1{4,}/u.test(word)) {
      return { ok: false, reason: "that looks like random characters. write a short, real answer." };
    }
    const onePattern = /^(.{1,4}?)\1{2,}$/u.test(word) || REPEAT_BIGRAM.test(word);
    const hasVowel = VOWELS.test(word);
    const sensible = word.length >= 2 && new Set(word).size >= 2 && !onePattern && (word.length < 4 || hasVowel);
    if (sensible) sensibleWords += 1;
  }

  if (!sensibleWords) {
    return { ok: false, reason: "that looks like random letters. write a short, real answer." };
  }
  return { ok: true, reason: "" };
}

// Test the task's optional `require` rule against the source code. Build 212
// (B-052): fail closed. A missing or broken rule never passes, a regex with
// the g/y flag cannot flip between pass and fail, and a regex error is caught.
export function ruleMatches(item, source = "") {
  if (!item || typeof item !== "object") return false;
  if (!item.require) return true;
  const re = item.require.re;
  if (!re || typeof re.test !== "function") return false;
  try {
    re.lastIndex = 0;
    const ok = re.test(String(source ?? ""));
    re.lastIndex = 0;
    return ok;
  } catch (err) {
    return false;
  }
}

// Grade a run. `source` is the learner's Python code, for the `require` rule.
export function gradeOutput(item, output, source = "") {
  if (!item || typeof item !== "object") {
    return { open: false, outputOk: false, ruleOk: false, ok: false, reason: "This task is not set up yet." };
  }
  const open = isOpenTask(item);
  const ruleOk = ruleMatches(item, source);
  if (open) {
    const judged = judgeOpenAnswer(output);
    return { open: true, outputOk: judged.ok, ruleOk, ok: judged.ok && ruleOk, reason: judged.reason || "" };
  }
  // A strict task with no expected output fails closed instead of accepting
  // an empty run. An empty string is still a valid expected output.
  const hasExpected = item.expected !== undefined && item.expected !== null;
  const outputOk = hasExpected && sameOutput(item.expected, output);
  return { open: false, outputOk, ruleOk, ok: outputOk && ruleOk, reason: "" };
}

/* ---------- hidden logic checks (build 203) ---------- */
//
// Output matching alone is not enough when a task asks for logic: a wrong
// condition such as `jars > 51` gives the same output for the task's own
// numbers as the right one (`jars > 50`). Items can carry hidden cases in
// js/logic-cases.js. The worker runs the learner's code again with other
// input values (or calls the learner's function with other arguments), and
// every case must give the right answer. Any correct logic passes: the check
// looks only at what the code prints or returns for each case.
//
// A case is one of:
//   { set: { name: value, ... }, expect: "printed output" }
//   { set: { ... }, has: ["text", ...], lacks: ["text", ...] }
//   { call: "add(2, 3)", expect: "5" }
// expect / has / lacks compare with the same lenient rules as output.

export function logicLabel(spec) {
  if (spec && spec.label) return spec.label;
  if (spec && typeof spec.call === "string" && spec.call) return spec.call;
  const set = (spec && spec.set) || {};
  const parts = Object.keys(set).map((key) => `${key} = ${typeof set[key] === "string" ? JSON.stringify(set[key]) : String(set[key])}`);
  return parts.join(" and ") || "other inputs";
}

function hasText(haystack, needle) {
  const h = normalizeOutput(haystack);
  const n = normalizeOutput(needle);
  return !n || h.includes(n);
}

function needleList(list) {
  return Array.isArray(list) && list.length > 0 && list.every((item) => typeof item === "string" && normalizeOutput(item) !== "");
}

// Judge one hidden case against the raw worker result. Build 212 (B-052):
// fail closed on a malformed case. A case with bad or empty `has`/`lacks`
// needles, or with no expected output at all, must not pass by accident.
export function checkLogicCase(spec, raw) {
  const label = logicLabel(spec);
  if (!spec || typeof spec !== "object") {
    return { ok: false, label, got: "", error: "This extra check is not set up yet." };
  }
  if (!raw || typeof raw !== "object") {
    return { ok: false, label, got: "", error: "Python did not return a result for the extra check. Try again." };
  }
  if (raw.error) {
    return { ok: false, label, got: "", error: raw.error };
  }
  const isCall = typeof spec.call === "string" && !!spec.call;
  const got = String((isCall ? raw.callOut : raw.out) ?? "");
  const noHas = !Object.prototype.hasOwnProperty.call(spec, "has") || spec.has === undefined;
  const noLacks = !Object.prototype.hasOwnProperty.call(spec, "lacks") || spec.lacks === undefined;
  if (noHas && noLacks) {
    if (typeof spec.expect !== "string") {
      return { ok: false, label, got, error: "This extra check has no expected output." };
    }
    return { ok: sameOutput(spec.expect, got), label, got, error: "" };
  }
  if (!noHas && !needleList(spec.has)) {
    return { ok: false, label, got, error: "This extra check has no expected text." };
  }
  if (!noLacks && spec.lacks !== null && !(Array.isArray(spec.lacks) && spec.lacks.length === 0) && !needleList(spec.lacks)) {
    return { ok: false, label, got, error: "This extra check has no forbidden text." };
  }
  const hasOk = noHas || spec.has.every((needle) => hasText(got, needle));
  const lacksOk = noLacks || !(spec.lacks || []).some((needle) => hasText(got, needle));
  return { ok: hasOk && lacksOk, label, got, error: "" };
}

// The first hidden case the learner's code gets wrong, or null when all pass.
// Build 212 (B-052): a missing worker result is a failure, not a pass.
export function firstLogicFailure(cases, rawList) {
  if (!Array.isArray(cases) || !cases.length) return null;
  const raws = Array.isArray(rawList) ? rawList : [];
  for (let i = 0; i < cases.length; i += 1) {
    if (i >= raws.length) {
      const label = logicLabel(cases[i]);
      return { index: i, spec: cases[i], ok: false, label, got: "", error: "Python did not return a result for the extra check. Try again." };
    }
    const checked = checkLogicCase(cases[i], raws[i]);
    if (!checked.ok) return { index: i, spec: cases[i], ...checked };
  }
  return null;
}

// Plain sentence for the verdict box when a hidden case fails.
export function logicFailText(fail) {
  const label = fail.label || "other inputs";
  if (fail.error) {
    return `Your output matches for the given values, but the code stops with other inputs (${label}): ${fail.error}`;
  }
  const spec = fail.spec || {};
  const got = String(fail.got || "").trim();
  if (Array.isArray(spec.has) && spec.has.length) {
    const wants = spec.has.map((x) => `"${x}"`).join(" and ");
    const avoid = Array.isArray(spec.lacks) && spec.lacks.length ? ` and must not print "${spec.lacks[0]}"` : "";
    return `Your output matches for the given values, but the logic is wrong. With ${label}, the code must print ${wants}${avoid}${got ? `. It printed "${got}"` : ". It printed nothing"}.`;
  }
  const want = spec.expect === undefined ? "" : String(spec.expect);
  const wantText = want.trim() ? `"${want.trim()}"` : "nothing";
  const gotText = got ? `"${got}"` : "nothing";
  return `Your output matches for the given values, but the logic is wrong. With ${label}, the code should print ${wantText}, but it printed ${gotText}.`;
}

// What the compare box should show for a failed hidden case.
export function logicFailCompare(fail) {
  const spec = fail.spec || {};
  if (Array.isArray(spec.has) && spec.has.length) {
    return { expected: spec.has.join("\n") + (Array.isArray(spec.lacks) && spec.lacks.length ? `\n(not: ${spec.lacks.join(", ")})` : ""), got: fail.got || "" };
  }
  return { expected: spec.expect === undefined ? "" : String(spec.expect), got: fail.got || "" };
}

export { OPEN_FLAGS };
