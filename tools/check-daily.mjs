// Check the Niche Byte task bank with real Python.
// Run: node tools/check-daily.mjs

import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, pickSiteDir } from "./site-dir.mjs";

const SITE = pickSiteDir(ROOT);
const tasksMod = await import(pathToFileURL(join(SITE, "js/niche-byte-tasks.js")).href);
const { TASKS, localDateKey, utcDateKey, taskIndexForDate, taskForDate, taskForKey, scoreForWeight } = tasksMod;
const { ENGINE_PY } = await import(pathToFileURL(join(SITE, "js/niche-byte-engine.js")).href);

const errors = [];
const fail = (message) => errors.push(message);

const ALLOWED_IMPORTS = new Set(["math", "functools", "itertools", "collections", "string", "re", "operator", "statistics", "calendar"]);
const FEATURE_RE = /^(ast|call|attr|op|mod|import|run):[A-Za-z0-9_-]+$/;
const MATCH_KEYS = new Set(["all", "any", "none", "anyOf"]);

if (!Array.isArray(TASKS)) {
  console.error("FAIL: TASKS is not an array");
  process.exit(1);
}
if (TASKS.length < 60) fail(`need at least 60 tasks, found ${TASKS.length}`);

function checkRule(rule, tag, path = "match") {
  if (!rule || typeof rule !== "object" || Array.isArray(rule)) {
    fail(`${tag}: ${path} must be an object`);
    return;
  }
  for (const key of Object.keys(rule)) {
    if (!MATCH_KEYS.has(key)) fail(`${tag}: ${path} has unknown key ${key}`);
    if (key === "anyOf") {
      if (!Array.isArray(rule.anyOf) || !rule.anyOf.length) fail(`${tag}: ${path}.anyOf must be a non-empty array`);
      else rule.anyOf.forEach((sub, i) => checkRule(sub, tag, `${path}.anyOf[${i}]`));
    } else {
      if (!Array.isArray(rule[key]) || !rule[key].length) fail(`${tag}: ${path}.${key} must be a non-empty array`);
      else {
        for (const feature of rule[key]) {
          if (typeof feature !== "string" || !FEATURE_RE.test(feature)) {
            fail(`${tag}: ${path}.${key} has bad feature ${JSON.stringify(feature)}`);
          }
        }
      }
    }
  }
}

function checkTask(task) {
  const tag = task && task.id ? task.id : "(missing id)";
  if (!task || typeof task !== "object") {
    fail(`${tag}: task is not an object`);
    return;
  }
  if (!/^t\d{2}$/.test(task.id || "")) fail(`${tag}: id must look like t01`);
  for (const field of ["title", "prompt", "func", "signature", "example"]) {
    if (typeof task[field] !== "string" || !task[field].trim()) fail(`${tag}: ${field} is missing`);
  }
  if (!/^[a-z_][a-z0-9_]*$/.test(task.func || "")) fail(`${tag}: func must be a Python name`);
  if (typeof task.signature === "string" && !task.signature.startsWith(`${task.func}(`)) {
    fail(`${tag}: signature must start with ${task.func}(`);
  }
  if (!Array.isArray(task.imports)) fail(`${tag}: imports must be an array`);
  else {
    if (task.imports.length > 4) fail(`${tag}: keep the import allowlist small (max 4)`);
    for (const mod of task.imports) {
      if (!ALLOWED_IMPORTS.has(mod)) fail(`${tag}: import "${mod}" is not in the allowed library list`);
    }
    if (new Set(task.imports).size !== task.imports.length) fail(`${tag}: duplicate import`);
  }
  if (!Array.isArray(task.tests) || task.tests.length < 4) {
    fail(`${tag}: needs at least 4 hidden tests`);
  } else {
    const names = new Set();
    task.tests.forEach((test, i) => {
      if (!test || typeof test !== "object") {
        fail(`${tag}: test ${i + 1} is not an object`);
        return;
      }
      if (typeof test.name !== "string" || !test.name.trim()) fail(`${tag}: test ${i + 1} needs a name`);
      else if (names.has(test.name)) fail(`${tag}: duplicate test name "${test.name}"`);
      else names.add(test.name);
      if (!Array.isArray(test.args)) fail(`${tag}: test ${i + 1} args must be an array`);
      if (!Object.prototype.hasOwnProperty.call(test, "expected")) fail(`${tag}: test ${i + 1} needs expected`);
    });
  }

  if (!Array.isArray(task.approaches) || task.approaches.length < 4) {
    fail(`${tag}: needs at least 4 listed approaches`);
    return;
  }
  if (!task.other || typeof task.other !== "object") {
    fail(`${tag}: other fallback is missing`);
    return;
  }
  if (task.other.id !== undefined && task.other.id !== "other") fail(`${tag}: other.id must be "other"`);
  if (typeof task.other.label !== "string" || !task.other.label.trim()) fail(`${tag}: other.label is missing`);
  if (!Number.isInteger(task.other.weight) || task.other.weight < 1 || task.other.weight > 10) {
    fail(`${tag}: other.weight must be an integer from 1 to 10`);
  }

  const ids = new Set();
  const labels = new Set([String(task.other.label || "").toLowerCase()]);
  let total = Number(task.other.weight) || 0;
  let maxWeight = 0;
  let minWeight = Infinity;

  for (const approach of task.approaches) {
    if (!approach || typeof approach !== "object") {
      fail(`${tag}: approach is not an object`);
      continue;
    }
    const atag = `${tag}/${approach.id || "?"}`;
    if (typeof approach.id !== "string" || !/^[a-z][a-z0-9-]*$/.test(approach.id)) fail(`${atag}: bad approach id`);
    if (approach.id === "other") fail(`${atag}: "other" is reserved for the fallback`);
    if (ids.has(approach.id)) fail(`${atag}: duplicate approach id`);
    ids.add(approach.id);
    if (typeof approach.label !== "string" || !approach.label.trim()) fail(`${atag}: label is missing`);
    else {
      if (approach.label.length > 80) fail(`${atag}: label is ${approach.label.length} chars, max 80`);
      const key = approach.label.trim().toLowerCase();
      if (labels.has(key)) fail(`${atag}: duplicate label "${approach.label}"`);
      labels.add(key);
    }
    if (!Number.isInteger(approach.weight) || approach.weight < 1 || approach.weight > 80) {
      fail(`${atag}: weight must be an integer from 1 to 80`);
    } else {
      total += approach.weight;
      maxWeight = Math.max(maxWeight, approach.weight);
      minWeight = Math.min(minWeight, approach.weight);
    }
    if (!approach.match) fail(`${atag}: match rule is missing`);
    else checkRule(approach.match, atag);
    if (typeof approach.ref !== "string" || !approach.ref.trim()) fail(`${atag}: reference solution is missing`);
    else if (approach.ref.length > 400) fail(`${atag}: reference is ${approach.ref.length} chars, max 400`);
  }
  if (total !== 100) fail(`${tag}: all approach weights including other sum to ${total}, must be 100`);
  if (maxWeight < 30) fail(`${tag}: commonest approach weight ${maxWeight} must be at least 30`);
  if (minWeight > 15) fail(`${tag}: rarest approach weight ${minWeight} must be at most 15`);
}

const ids = new Set();
const titles = new Set();
for (const task of TASKS) {
  checkTask(task);
  if (!task) continue;
  if (ids.has(task.id)) fail(`${task.id}: duplicate task id`);
  ids.add(task.id);
  if (typeof task.title === "string") {
    const key = task.title.trim().toLowerCase();
    if (titles.has(key)) fail(`${task.id}: duplicate title "${task.title}"`);
    titles.add(key);
  }
}

// Build a batch of Python jobs: every reference solution, the fallback path,
// and anti-cheat / wrong-code checks.
const jobs = [];
const meta = [];

function taskPayload(task, { approaches = task.approaches, other = task.other } = {}) {
  return {
    id: task.id,
    func: task.func,
    imports: task.imports,
    tests: task.tests,
    approaches,
    other
  };
}

for (const task of TASKS) {
  if (!task || !Array.isArray(task.approaches)) continue;
  for (const approach of task.approaches) {
    if (!approach || typeof approach.ref !== "string") continue;
    jobs.push({ code: approach.ref, task: taskPayload(task), debug: true });
    meta.push({ kind: "approach", task, approach });
  }
  const first = task.approaches.find((a) => a && typeof a.ref === "string");
  if (first) {
    jobs.push({ code: first.ref, task: taskPayload(task, { approaches: [] }), debug: true });
    meta.push({ kind: "fallback", task });
  }
}

const sumTask = TASKS.find((t) => t.func === "sum_list") || TASKS[0];
const antiCases = [
  {
    name: "hardcoded constant",
    code: `def sum_list(items):\n    return 42`,
    status: "rejected",
    includes: "input"
  },
  {
    name: "hardcoded table",
    code: `def sum_list(items):
    if items == []:
        return 0
    if items == [1, 2, 3]:
        return 6
    if items == [-2, 5, -7]:
        return -4
    if items == [10]:
        return 10
    return 0`,
    status: "rejected",
    includes: "hardcoded"
  },
  {
    name: "eval",
    code: `def sum_list(items):\n    return eval("sum(items)")`,
    status: "rejected",
    includes: "eval"
  },
  {
    name: "exec",
    code: `def sum_list(items):\n    exec("x = 1")\n    return sum(items)`,
    status: "rejected",
    includes: "eval"
  },
  {
    name: "blocked import",
    code: `import os\ndef sum_list(items):\n    return sum(items)`,
    status: "rejected",
    includes: "imports"
  },
  {
    name: "open blocked",
    code: `def sum_list(items):\n    open("x")\n    return sum(items)`,
    status: "rejected",
    includes: "Reading files"
  },
  {
    name: "print instead of return",
    code: `def sum_list(items):\n    print(sum(items))`,
    status: "rejected",
    includes: "print"
  },
  {
    name: "print and return",
    code: `def sum_list(items):\n    print("hi")\n    return sum(items)`,
    status: "rejected",
    includes: "print"
  },
  {
    name: "monkeypatch builtin name",
    code: `def sum_list(items):\n    sum = len\n    return sum(items)`,
    status: "rejected",
    includes: "built-ins"
  },
  {
    name: "attribute monkeypatch",
    code: `import math\ndef sum_list(items):\n    math.fsum = len\n    return sum(items)`,
    status: "rejected",
    includes: "monkeypatching"
  },
  {
    name: "unused junk variable",
    code: `def sum_list(items):\n    junk = 5\n    return sum(items)`,
    status: "rejected",
    includes: "never used"
  },
  {
    name: "unused import",
    code: `import math\ndef sum_list(items):\n    return sum(items)`,
    status: "rejected",
    includes: "not used"
  },
  {
    name: "unused helper",
    code: `def helper():\n    return 1\ndef sum_list(items):\n    return sum(items)`,
    status: "rejected",
    includes: "never used"
  },
  {
    name: "dead call line",
    code: `def sum_list(items):\n    sum(items)\n    return sum(items)`,
    status: "rejected",
    includes: "never used"
  },
  {
    name: "dead branch",
    code: `def sum_list(items):\n    if False:\n        return 0\n    return sum(items)`,
    status: "rejected",
    includes: "dead branch"
  },
  {
    name: "dead code after return",
    code: `def sum_list(items):\n    return sum(items)\n    items = []`,
    status: "rejected",
    includes: "dead code"
  },
  {
    name: "dunder access",
    code: `def sum_list(items):\n    return sum(items.__class__())`,
    status: "rejected",
    includes: "double-underscore"
  },
  {
    name: "too long",
    code: `def sum_list(items):\n    return sum(items)\n# ` + "x".repeat(380),
    status: "rejected",
    includes: "400"
  },
  {
    name: "empty code",
    code: "   ",
    status: "rejected",
    includes: "first"
  },
  {
    name: "wrong function name",
    code: `def add(a, b):\n    return a + b`,
    status: "rejected",
    includes: "sum_list"
  },
  {
    name: "syntax error",
    code: `def sum_list(items)\n    return sum(items)`,
    status: "error",
    includes: "line"
  },
  {
    name: "test failure",
    code: `def sum_list(items):\n    return len(items)`,
    status: "wrong",
    includes: "Test 2",
    testIndex: 2
  },
  {
    name: "runtime exception",
    code: `def sum_list(items):\n    return items[0] + sum(items[1:])`,
    status: "wrong",
    includes: "raised",
    testIndex: 1
  }
];

for (const item of antiCases) {
  jobs.push({ code: item.code, task: taskPayload(sumTask) });
  meta.push({ kind: "anti", item });
}

const RUNNER = String.raw`
import json, sys
data = json.load(sys.stdin)
ns = {"__name__": "niche_byte_check"}
exec(compile(data["engine"], "<daily-engine>", "exec"), ns)
out = []
for job in data["jobs"]:
    out.append(ns["_eval_niche"](job))
print(json.dumps(out))
`;
const py = spawnSync("python3", ["-c", RUNNER], {
  input: JSON.stringify({ engine: ENGINE_PY, jobs }),
  encoding: "utf8",
  timeout: 180000,
  maxBuffer: 32 * 1024 * 1024
});
if (py.error) fail(`could not run python3: ${py.error.message}`);
else if (py.status !== 0) fail(`python3 check failed (exit ${py.status}): ${(py.stderr || "").trim()}`);
else {
  let results;
  try {
    results = JSON.parse(py.stdout);
  } catch (err) {
    fail(`could not read python3 check output: ${py.stdout.slice(0, 300)}`);
    results = [];
  }
  if (results.length !== jobs.length) fail(`python3 returned ${results.length} results for ${jobs.length} jobs`);
  results.forEach((result, i) => {
    const m = meta[i];
    if (!m) return;
    if (m.kind === "approach") {
      const { task, approach } = m;
      const tag = `${task.id}/${approach.id}`;
      if (result.status !== "correct") {
        fail(`${tag}: reference did not pass tests: ${result.status}: ${result.message || JSON.stringify(result)}`);
        return;
      }
      if (!result.approach || result.approach.id !== approach.id) {
        fail(`${tag}: reference was classified as ${result.approach && result.approach.id}, expected ${approach.id}`);
        return;
      }
      const expectedScore = scoreForWeight(approach.weight);
      if (result.approach.score !== expectedScore) fail(`${tag}: score ${result.approach.score}, expected ${expectedScore}`);
      if (result.approach.rarityPct !== 100 - approach.weight) fail(`${tag}: rarityPct ${result.approach.rarityPct} wrong`);
      if (result.approach.share !== approach.weight) fail(`${tag}: share ${result.approach.share} wrong`);
      if (result.approach.isOther) fail(`${tag}: matched approach marked as other`);
      if (result.values && result.values[0] !== task.other.weight) fail(`${tag}: other weight echo wrong`);
    } else if (m.kind === "fallback") {
      const { task } = m;
      if (result.status !== "correct") {
        fail(`${task.id}: fallback solution did not pass tests: ${result.message || result.status}`);
        return;
      }
      if (!result.approach || result.approach.id !== "other" || result.approach.isOther !== true) {
        fail(`${task.id}: unlisted correct solution must classify as other, got ${result.approach && result.approach.id}`);
        return;
      }
      const expectedScore = scoreForWeight(task.other.weight);
      if (result.approach.score !== expectedScore) fail(`${task.id}: other score ${result.approach.score}, expected ${expectedScore}`);
    } else if (m.kind === "anti") {
      const { item } = m;
      if (result.status !== item.status) {
        fail(`anti-cheat "${item.name}": got status ${result.status}, expected ${item.status} (${result.message || ""})`);
        return;
      }
      if (item.includes && !String(result.message || "").toLowerCase().includes(item.includes.toLowerCase())) {
        fail(`anti-cheat "${item.name}": message "${result.message}" does not include "${item.includes}"`);
      }
      if (item.testIndex !== undefined && (!result.test || result.test.index !== item.testIndex)) {
        fail(`anti-cheat "${item.name}": wrong test index ${result.test && result.test.index}, expected ${item.testIndex}`);
      }
    }
  });
}

// Rotation, dates and scoring formula.
if (utcDateKey(new Date("2026-12-17T23:59:59Z")) !== "2026-12-17") fail("utcDateKey wrong");
if (utcDateKey(new Date("2026-12-18T00:00:00Z")) !== "2026-12-18") fail("utcDateKey wrong across UTC midnight");
if (localDateKey(new Date(2026, 0, 1, 23, 59, 59)) !== "2026-01-01") fail("localDateKey wrong before local midnight");
if (localDateKey(new Date(2026, 0, 2, 0, 0, 0)) !== "2026-01-02") fail("localDateKey wrong at local midnight");
const first = taskForDate(new Date(2026, 0, 1, 0, 0, 0));
if (!first.task || first.dateKey !== "2026-01-01") fail("taskForDate did not return a task and date at local midnight");
const again = taskForDate(new Date(2026, 0, 1, 23, 59, 59));
if (again.task.id !== first.task.id) fail("taskForDate must be stable within one local day");
if (again.dateKey !== first.dateKey) fail("taskForDate dateKey changed within one local day");
if (taskForDate(new Date(2026, 0, 2, 0, 0, 0)).task.id !== TASKS[(taskIndexForDate(firstDate()) + 1) % TASKS.length].id) {
  fail("taskForDate does not advance at local midnight");
}
function firstDate() { return new Date(2026, 0, 1, 12, 0, 0); }
if (taskForKey("2026-01-01").task.id !== first.task.id) fail("taskForKey does not match the local date task");
if (taskForKey(first.dateKey).task.id !== first.task.id) fail("taskForKey(dateKey) does not match taskForDate");
const seen = new Set();
for (let i = 0; i < TASKS.length; i += 1) {
  const d = new Date(2026, 0, 1 + i, 12);
  const idx = taskIndexForDate(d);
  if (idx < 0 || idx >= TASKS.length || !Number.isInteger(idx)) fail(`bad task index ${idx} on day ${i}`);
  seen.add(idx);
  const next = new Date(2026, 0, 2 + i, 12);
  if (taskIndexForDate(next) !== (idx + 1) % TASKS.length) fail("task rotation does not advance by one each local day");
}
if (seen.size !== TASKS.length) fail(`rotation over ${TASKS.length} days covered ${seen.size} tasks`);
if (taskIndexForDate(new Date(2026, 0, 1, 12)) !== taskIndexForDate(new Date(2026, 0, 1, 12))) {
  fail("taskIndexForDate is not deterministic");
}
if (scoreForWeight(10) !== 900 || scoreForWeight(60) !== 400) fail("scoreForWeight formula wrong");

// B-054 deterministic daily proof: the daily task is a pure function of the
// learner's local calendar date. Time of day, reloads, module reloads and the
// device time zone cannot change which task a date gives. Local midnight moves
// to the next calendar day's task. js/daily.js must call taskForDate(now) and
// must not use Math.random for task selection.
const proofChecks = { times: 0, days: 0, zones: 0, reloads: 0 };
const proofFail = (message) => fail(`daily proof (B-054): ${message}`);
const totalTasks = TASKS.length;
for (let day = 0; day < totalTasks; day += 1) {
  const key = localDateKey(new Date(2026, 0, 1 + day, 12, 0, 0, 0));
  const expected = taskForKey(key);
  proofChecks.days += 1;
  for (const [h, m, s, ms] of [
    [0, 0, 0, 0],
    [0, 0, 0, 1],
    [6, 30, 0, 0],
    [12, 0, 0, 0],
    [18, 45, 12, 250],
    [23, 59, 59, 500],
    [23, 59, 59, 999]
  ]) {
    const got = taskForDate(new Date(2026, 0, 1 + day, h, m, s, ms));
    proofChecks.times += 1;
    if (got.dateKey !== key || got.task.id !== expected.task.id || got.index !== expected.index) {
      proofFail(`time ${h}:${m}:${s}.${ms} on ${key} gave ${got.task.id}/${got.dateKey}, expected ${expected.task.id}/${key}`);
    }
  }
  for (let n = 0; n < 4; n += 1) {
    const again = taskForDate(new Date(2026, 0, 1 + day, 12, 0, 0, 0));
    proofChecks.reloads += 1;
    if (again.task.id !== expected.task.id || again.index !== expected.index || again.dateKey !== key) {
      proofFail(`repeated call ${n + 1} changed the task on ${key}`);
    }
  }
  const before = taskForDate(new Date(2026, 0, 1 + day, 23, 59, 59, 999));
  const after = taskForDate(new Date(2026, 0, 2 + day, 0, 0, 0, 0));
  const nextIndex = (expected.index + 1) % totalTasks;
  if (before.task.id !== expected.task.id || before.dateKey !== key) {
    proofFail(`23:59:59.999 on ${key} gave ${before.task.id}/${before.dateKey}`);
  }
  if (after.dateKey === key || after.index !== nextIndex || after.task.id !== TASKS[nextIndex].id) {
    proofFail(`local midnight after ${key} gave ${after.task.id}/${after.dateKey} (index ${after.index}), expected ${TASKS[nextIndex].id}/next date (index ${nextIndex})`);
  }
}
const tasksUrl = pathToFileURL(join(SITE, "js/niche-byte-tasks.js")).href;
const freshTasks = await import(`${tasksUrl}?daily_proof=${Date.now()}`);
const fixedExpected = taskForKey("2026-12-20");
const freshGot = freshTasks.taskForDate(new Date(2026, 11, 20, 12, 0, 0, 0));
proofChecks.reloads += 1;
if (freshGot.task.id !== fixedExpected.task.id || freshGot.index !== fixedExpected.index || freshGot.dateKey !== "2026-12-20") {
  proofFail(`fresh module import gave ${freshGot.task.id}/${freshGot.dateKey}, expected ${fixedExpected.task.id}/2026-12-20`);
}
const proofZones = ["UTC", "America/Toronto", "Europe/London", "Asia/Kolkata", "Asia/Tokyo", "Pacific/Honolulu", "Pacific/Kiritimati"];
for (const zone of proofZones) {
  const script = `import {localDateKey,taskForDate,taskForKey} from ${JSON.stringify(tasksUrl)}; const d = new Date(2026, 11, 20, 12, 0, 0, 0); const r = taskForDate(d); const k = taskForKey("2026-12-20"); console.log(JSON.stringify({ key: localDateKey(d), dateKey: r.dateKey, id: r.task.id, index: r.index, keyId: k.task.id }));`;
  const run = spawnSync(process.execPath, ["--input-type=module", "-e", script], {
    encoding: "utf8",
    env: { ...process.env, TZ: zone },
    timeout: 15000
  });
  if (run.status !== 0) {
    proofFail(`time zone ${zone} could not run: ${(run.stderr || "").trim()}`);
    continue;
  }
  let got = null;
  try {
    got = JSON.parse(String(run.stdout || "").trim().split("\n").pop());
  } catch {
    proofFail(`time zone ${zone} gave unreadable output`);
    continue;
  }
  proofChecks.zones += 1;
  if (got.key !== "2026-12-20" || got.dateKey !== "2026-12-20" || got.id !== fixedExpected.task.id || got.index !== fixedExpected.index || got.keyId !== fixedExpected.task.id) {
    proofFail(`time zone ${zone} gave ${got.id}/${got.dateKey} (index ${got.index}), expected ${fixedExpected.task.id}/2026-12-20 (index ${fixedExpected.index})`);
  }
}
const dailySrc = readFileSync(join(SITE, "js/daily.js"), "utf8");
if (!dailySrc.includes("taskForDate(now)")) proofFail("js/daily.js must pick the daily task with taskForDate(now)");
if (/Math\.random/.test(dailySrc)) proofFail("js/daily.js must not pick a task from Math.random");
const dailySrcNoComments = dailySrc.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
if (/Date\.now\(\s*\)\s*%/.test(dailySrcNoComments)) proofFail("js/daily.js must not pick a task from clock milliseconds");

if (errors.length) {
  console.error(`FAIL: ${errors.length} problem${errors.length === 1 ? "" : "s"}`);
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}

const approachCount = TASKS.reduce((n, t) => n + t.approaches.length, 0);
const testCount = TASKS.reduce((n, t) => n + t.tests.length, 0);
console.log(`PASS: ${TASKS.length} daily tasks, ${approachCount} listed approaches, ${testCount} hidden tests.`);
console.log(`Python verified every reference, every approach classification, the fallback default and ${antiCases.length} anti-cheat or failure cases.`);
console.log(`Rotation covered all ${TASKS.length} days; weights sum to 100 on every task.`);
console.log(`Deterministic daily proof (B-054): ${proofChecks.days} days x 7 times of day, ${proofChecks.reloads} repeat/reload checks, ${proofChecks.zones} time zones and local-midnight resets passed.`);
