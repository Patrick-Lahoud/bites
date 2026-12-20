#!/usr/bin/env node
// Headless lesson audit (B-052).
//
// Drives the real grading engine from the built site folder, with seeded runs:
//   - js/grader.js from the site (gradeOutput, firstLogicFailure, ...)
//   - the Python WRAPPER and LOGIC_RUNNER taken straight from the site's
//     js/python-worker.js, run in real python3 (the same Python the browser
//     worker runs, not a mirror copy).
//
// For EVERY logic-checked item (unit items in js/logic-cases.js and placement
// tasks in PLACEMENT_LOGIC) it checks two seeded runs:
//   1. a wrong-output answer must fail the output check;
//   2. a right-output cheat (hardcoded print, copied expected text or a stub
//      function) must give the right default output and still fail overall.
//
// Verdict bands:
//   band "logic"   - the cheat passed output + require and hidden logic caught it
//   band "rule"    - the cheat gave the right output and the require rule caught it
//   band "fail"    - anything uncaught: wrong output accepted, cheat passed, or
//                    the item / logic case is malformed
// It also runs the real category -> logic key lookup helper from
// js/course-meta.js for every category id (B-084), reports resolved counts per
// unit and fails if any category id resolves to no hidden cases or any logic
// key is unreachable.
// The audit fails (exit 1) when any item is in band "fail", any lookup check
// fails, or a grader hardening self-test fails.
//
// Usage:
//   node tools/audit-lessons.mjs [siteDir] [--seed=212] [--workers=4] [--json]
//   With no siteDir: newest out/v2-b<number> when present, else the repo root.

import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { cpus, tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";
import { ROOT, pickSiteDir } from "./site-dir.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

function defaultSite() {
  return pickSiteDir(ROOT);
}

/* ---------- small deterministic seeded random (mulberry32) ---------- */

function hashText(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRandom(seedText) {
  let a = hashText(String(seedText)) || 1;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(list, rng) {
  return list[Math.floor(rng() * list.length) % list.length];
}

/* ---------- load the site's real grading engine ---------- */

async function loadSite(siteDir) {
  const SITE = resolve(ROOT, siteDir);
  if (!existsSync(SITE) || !statSync(SITE).isDirectory()) {
    throw new Error(`site folder not found: ${siteDir}`);
  }
  const JS = join(SITE, "js");
  const stamp = `?audit=${Date.now()}`;
  const load = (rel) => import(pathToFileURL(join(JS, rel)).href + stamp);

  const grader = await load("grader.js");
  const logicMod = await load("logic-cases.js");
  const placementMod = await load("placement.js");
  const metaMod = await load("course-meta.js");
  const LOGIC_CASES = logicMod.LOGIC_CASES || {};
  const PLACEMENT_LOGIC = logicMod.PLACEMENT_LOGIC || {};
  const CATEGORIES = metaMod.CATEGORIES || [];
  const logicModule = metaMod.logicModule;
  const logicCasesFor = metaMod.logicCasesFor;
  if (typeof logicModule !== "function" || typeof logicCasesFor !== "function") {
    throw new Error("js/course-meta.js: missing logicModule/logicCasesFor lookup helper");
  }

  const items = new Map();
  const moduleItems = new Map();
  for (const file of readdirSync(JS).filter((f) => f.endsWith(".js") && !f.startsWith(".")).sort()) {
    const src = readFileSync(join(JS, file), "utf8");
    if (!/export const \w+_ITEMS = \[/.test(src)) continue;
    const mod = await load(file);
    const key = Object.keys(mod).find((k) => k.endsWith("_ITEMS"));
    const unit = basename(file, ".js");
    if (!key || !Array.isArray(mod[key])) throw new Error(`${file}: cannot read the item list`);
    moduleItems.set(unit, mod[key]);
    // Logic keys may use the content module name (projects10:5) or the
    // category id (projects-ten:5). Map both prefixes to the same item, like
    // logicCasesFor does in js/course-meta.js.
    const aliases = CATEGORIES.filter((c) => logicModule(c.id) === unit && c.id !== unit).map((c) => c.id);
    for (const it of mod[key]) {
      const entry = { ...it, unit };
      items.set(`${unit}:${it.id}`, entry);
      for (const alias of aliases) items.set(`${alias}:${it.id}`, entry);
    }
  }

  const placementItems = new Map();
  for (const id of Object.keys(placementMod.PLACEMENT_FIRST || {})) {
    placementItems.set(`${id}:first`, { ...placementMod.PLACEMENT_FIRST[id], unit: id, id: `${id}:first` });
  }
  for (const id of Object.keys(placementMod.PLACEMENT_EXTRA || {})) {
    placementItems.set(`${id}:extra`, { ...placementMod.PLACEMENT_EXTRA[id], unit: id, id: `${id}:extra` });
  }

  // Pull the two Python programs out of the worker source exactly as the
  // browser would evaluate them.
  const workerSrc = readFileSync(join(JS, "python-worker.js"), "utf8");
  const pythonConst = (name) => {
    const start = workerSrc.indexOf(`const ${name} = \``);
    if (start < 0) throw new Error(`js/python-worker.js: cannot find ${name}`);
    let i = start + `const ${name} = \``.length;
    let escaped = false;
    for (; i < workerSrc.length; i += 1) {
      const ch = workerSrc[i];
      if (escaped) {
        escaped = false;
        continue;
      }
      if (ch === "\\") {
        escaped = true;
        continue;
      }
      if (ch === "`") break;
    }
    if (i >= workerSrc.length) throw new Error(`js/python-worker.js: ${name} has no closing backtick`);
    const literal = workerSrc.slice(start + `const ${name} = `.length, i + 1);
    const text = vm.runInNewContext(`(${literal})`, Object.create(null), { timeout: 1000 });
    if (typeof text !== "string" || !text.trim()) throw new Error(`js/python-worker.js: ${name} is empty`);
    return text;
  };
  const WRAPPER = pythonConst("WRAPPER");
  const LOGIC_RUNNER = pythonConst("LOGIC_RUNNER");

  return { SITE, JS, grader, LOGIC_CASES, PLACEMENT_LOGIC, CATEGORIES, logicModule, logicCasesFor, items, moduleItems, placementItems, WRAPPER, LOGIC_RUNNER };
}

/* ---------- generated test answers (seeded) ---------- */

function printLines(text) {
  return String(text)
    .split("\n")
    .map((line) => `print(${JSON.stringify(line)})`)
    .join("\n");
}

function pythonLiteral(text) {
  const trimmed = String(text).trim();
  if (/^-?\d+$/.test(trimmed)) return trimmed;
  if (/^-?\d+\.\d+$/.test(trimmed)) return trimmed;
  if (/^true$/i.test(trimmed)) return "True";
  if (/^false$/i.test(trimmed)) return "False";
  if (/^none$/i.test(trimmed)) return "None";
  return JSON.stringify(String(text));
}

// A seeded wrong output that is guaranteed not to match the expected output.
function wrongOutputText(expected, rng) {
  const src = String(expected ?? "");
  if (!src.length) return "wrong answer";
  const chars = [...src];
  const idx = Math.floor(rng() * chars.length);
  const ch = chars[idx];
  let replacement = ch;
  if (/[0-9]/.test(ch)) replacement = String((Number(ch) + 1 + Math.floor(rng() * 9)) % 10);
  else if (/[a-z]/i.test(ch)) {
    const lower = ch >= "a" && ch <= "z";
    const base = lower ? 97 : 65;
    replacement = String.fromCharCode(base + ((ch.charCodeAt(0) - base + 1 + Math.floor(rng() * 25)) % 26));
  } else replacement = `${ch}x`;
  chars[idx] = replacement;
  let out = chars.join("");
  const norm = (value) => String(value ?? "").replace(/\r\n?/g, "\n").split("\n").map((line) => line.replace(/[ \t]+/g, " ").trim()).join("\n").replace(/^\n+|\n+$/g, "").toLowerCase();
  if (norm(out) === norm(src)) out = `${src} wrong`;
  return out;
}

function findCalledFunction(item, cases) {
  const builtins = new Set([
    "print", "len", "round", "int", "str", "float", "range", "sorted", "sum", "max", "min", "list", "dict", "set",
    "tuple", "abs", "type", "isinstance", "bool", "enumerate", "zip", "map", "filter", "any", "all", "open",
    "ValueError", "TypeError", "KeyError", "IndexError", "Exception", "AssertionError", "StopIteration", "super",
    "repr", "ord", "chr", "reversed", "divmod", "pow", "getattr", "setattr", "hasattr", "next", "iter", "format", "join"
  ]);
  for (const c of cases) {
    if (typeof c.call !== "string") continue;
    for (const m of c.call.matchAll(/\b([A-Za-z_]\w*)\s*\(/g)) {
      if (!builtins.has(m[1])) return m[1];
    }
  }
  const keywords = new Set([
    "False", "None", "True", "and", "as", "assert", "async", "await", "break", "class", "continue", "def", "del",
    "elif", "else", "except", "finally", "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal",
    "not", "or", "pass", "raise", "return", "try", "while", "with", "yield"
  ]);
  const usable = (name) => name && /^[A-Za-z_]\w*$/.test(name) && !keywords.has(name) && !builtins.has(name);
  const reSrc = item.require && item.require.re ? String(item.require.re.source || "").replace(/\\[A-Za-z]/g, " ") : "";
  const taskSrc = String(item.task || "").replace(/\{\{[\s\S]*?\}\}/g, " ");
  for (const source of [reSrc, taskSrc]) {
    const hit = /\bdef\s+([A-Za-z_]\w*)/.exec(source);
    if (hit && usable(hit[1])) return hit[1];
  }
  const writeHit = /\bWrite\s+([A-Za-z_]\w*)\s+to\b/.exec(taskSrc);
  return writeHit && usable(writeHit[1]) ? writeHit[1] : "";
}

// Build the seeded right-output cheat. It always prints the right default
// output (or a sensible open answer), so only the require rule or the hidden
// logic cases can catch it.
function cheatCode(item, cases, template, rng, open) {
  const expected = open ? pick(["kale", "leek", "a short answer"], rng) : String(item.expected ?? "");
  if (template === 0) return printLines(expected);
  if (template === 1) {
    return `answer_text = ${JSON.stringify(expected)}\nprint(answer_text)`;
  }
  const fn = findCalledFunction(item, cases) || "solve";
  return `def ${fn}(*args, **kwargs):\n    return ${pythonLiteral(expected)}\n${printLines(expected)}`;
}

/* ---------- python driver that runs the worker's own Python ---------- */

function driverSource(WRAPPER, LOGIC_RUNNER) {
  return `import json
import re
import sys

WRAPPER = ${JSON.stringify(WRAPPER)}
LOGIC_RUNNER = ${JSON.stringify(LOGIC_RUNNER)}


def format_error(raw):
    text = str(raw or "").strip()
    if not text:
        return ""
    lines = text.split("\\n")
    last = (lines[-1] if lines else "Python stopped.").strip()
    where = re.search(r'File "<your code>", line (\\d+)', text)
    return ("Line " + where.group(1) + ": " + last) if where else last


def clear_figures():
    plt = sys.modules.get("matplotlib.pyplot")
    if plt is not None:
        try:
            plt.close("all")
        except Exception:
            pass


jobs = json.load(sys.stdin)
results = []
for job in jobs:
    clear_figures()
    ns = {"__bytelette_code__": job.get("code", "")}
    old = sys.stdout
    out = ""
    err = ""
    try:
        exec(compile(WRAPPER, "<worker-wrapper>", "exec"), ns)
        out = str(ns.get("__bytelette_out__", ""))
        err = format_error(ns.get("__bytelette_err__", ""))
    except BaseException:
        out = ""
        err = "Python could not run this code. Try again."
    finally:
        sys.stdout = old
    logic = None
    cases = job.get("logic")
    if cases and not err:
        try:
            clear_figures()
            ns["__bytelette_logic_code__"] = job.get("code", "")
            ns["__bytelette_logic_cases__"] = json.dumps(cases)
            old = sys.stdout
            try:
                exec(compile(LOGIC_RUNNER, "<worker-logic>", "exec"), ns)
            finally:
                sys.stdout = old
            logic = json.loads(str(ns.get("__bytelette_logic_out__", "[]")))
        except BaseException:
            logic = None
    results.append({"output": out, "error": err, "logic": logic})
sys.stdout.write(json.dumps(results))
`;
}

function runChunk(driverPath, cwd, jobs) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn("python3", [driverPath], { cwd, stdio: ["pipe", "pipe", "pipe"] });
    let out = "";
    let err = "";
    child.stdout.on("data", (d) => {
      out += d;
    });
    child.stderr.on("data", (d) => {
      err += d;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(`python3 audit worker failed (${code}): ${err.trim().slice(0, 800)}`));
        return;
      }
      try {
        resolvePromise(JSON.parse(out));
      } catch (parseErr) {
        reject(new Error(`python3 audit worker returned bad JSON: ${String(out).slice(0, 200)}`));
      }
    });
    child.stdin.end(JSON.stringify(jobs));
  });
}

async function runPythonJobs(WRAPPER, LOGIC_RUNNER, jobs, workers) {
  const dir = mkdtempSync(join(tmpdir(), "bytelette-audit-"));
  const driverPath = join(dir, "audit-driver.py");
  writeFileSync(driverPath, driverSource(WRAPPER, LOGIC_RUNNER));
  try {
    const count = Math.max(1, Math.min(workers, jobs.length));
    const chunks = Array.from({ length: count }, () => ({ indices: [], jobs: [] }));
    jobs.forEach((job, i) => {
      chunks[i % count].indices.push(i);
      chunks[i % count].jobs.push(job);
    });
    const results = new Array(jobs.length);
    const parts = await Promise.all(chunks.filter((c) => c.jobs.length).map((chunk) => runChunk(driverPath, dir, chunk.jobs)));
    chunks.forEach((chunk, ci) => {
      const part = parts[ci];
      if (!part) return;
      if (part.length !== chunk.jobs.length) {
        throw new Error(`python3 audit worker returned ${part.length} results for ${chunk.jobs.length} jobs`);
      }
      chunk.indices.forEach((jobIndex, k) => {
        results[jobIndex] = part[k];
      });
    });
    return results;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/* ---------- grader hardening self-test ---------- */

function graderSelfTest(grader) {
  const { gradeOutput, checkLogicCase, firstLogicFailure } = grader;
  const checks = [];
  const check = (name, ok, detail = "") => checks.push({ name, ok: !!ok, detail });
  try {
    const missing = gradeOutput(null, "ok", "print(1)");
    check("missing item fails closed", missing && missing.ok === false && missing.outputOk === false);
  } catch (err) {
    check("missing item fails closed", false, String(err));
  }
  try {
    const noRe = gradeOutput({ expected: "ok", require: {} }, "ok", "print(1)");
    check("require rule without a regex fails closed", noRe && noRe.ok === false && noRe.ruleOk === false);
  } catch (err) {
    check("require rule without a regex fails closed", false, String(err));
  }
  try {
    const stateful = { expected: "ok", require: { re: /print\s*\(/g } };
    const once = gradeOutput(stateful, "ok", "print(1)");
    const twice = gradeOutput(stateful, "ok", "print(1)");
    check("stateful require regex gives the same result twice", once.ruleOk === true && twice.ruleOk === true);
  } catch (err) {
    check("stateful require regex gives the same result twice", false, String(err));
  }
  try {
    const noExpected = gradeOutput({ require: null }, "", "");
    check("strict task without expected output fails closed", noExpected && noExpected.ok === false && noExpected.outputOk === false);
  } catch (err) {
    check("strict task without expected output fails closed", false, String(err));
  }
  try {
    const malformed = checkLogicCase({ label: "no expected" }, { out: "" });
    check("logic case with no expected output fails closed", malformed && malformed.ok === false);
  } catch (err) {
    check("logic case with no expected output fails closed", false, String(err));
  }
  try {
    const emptyNeedle = checkLogicCase({ has: [""], label: "empty needle" }, { out: "anything" });
    const badLacks = checkLogicCase({ has: ["x"], lacks: [""], label: "empty lack" }, { out: "x" });
    check("logic case with empty has/lacks needle fails closed", emptyNeedle && emptyNeedle.ok === false && badLacks && badLacks.ok === false);
  } catch (err) {
    check("logic case with empty has/lacks needle fails closed", false, String(err));
  }
  try {
    const noResult = firstLogicFailure([{ expect: "ok" }], null);
    const shortResult = firstLogicFailure([{ expect: "ok" }, { expect: "two" }], [{ out: "ok" }]);
    check("missing worker result fails the hidden check", noResult && noResult.ok === false && shortResult && shortResult.ok === false);
  } catch (err) {
    check("missing worker result fails the hidden check", false, String(err));
  }
  try {
    const validEmpty = checkLogicCase({ expect: "" }, { out: "\n" });
    check("empty expected output still passes when it matches", validEmpty && validEmpty.ok === true);
  } catch (err) {
    check("empty expected output still passes when it matches", false, String(err));
  }
  return checks;
}

/* ---------- the audit ---------- */

export async function auditLessons(siteArg, options = {}) {
  const started = Date.now();
  const seed = options.seed ?? 212;
  const workers = options.workers ?? Math.max(1, Math.min(4, cpus().length));
  const chosen = siteArg || defaultSite();
  if (!chosen) throw new Error("no site folder. Run in the repo root or pass out/v2-b<number>.");
  const site = await loadSite(chosen);
  const { grader, LOGIC_CASES, PLACEMENT_LOGIC, CATEGORIES, logicModule, logicCasesFor, items, moduleItems, placementItems, WRAPPER, LOGIC_RUNNER } = site;

  const problems = [];
  const fail = (key, message) => problems.push(`${key}: ${message}`);
  const selfTest = graderSelfTest(grader);
  for (const c of selfTest) if (!c.ok) fail("grader self-test", `${c.name}${c.detail ? ` (${c.detail})` : ""}`);

  // B-084: every category id must reach its hidden cases through the same
  // helper the lesson and placement paths use (category id first, then the
  // content module name from the loader map in js/course-meta.js).
  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const unitLookup = [];
  let resolvedUnitItems = 0;
  for (const cat of CATEGORIES) {
    const moduleName = logicModule(cat.id);
    const list = moduleItems.get(moduleName) || [];
    let itemsWithCases = 0;
    let directItems = 0;
    let fallbackItems = 0;
    let hiddenCases = 0;
    let sample = null;
    for (const it of list) {
      const hit = logicCasesFor(LOGIC_CASES, cat.id, it.id);
      const cases = hit && Array.isArray(hit.cases) ? hit.cases : [];
      if (!cases.length) continue;
      itemsWithCases += 1;
      hiddenCases += cases.length;
      const directKey = `${cat.id}:${it.id}`;
      const moduleKey = `${moduleName}:${it.id}`;
      const direct = hasOwn(LOGIC_CASES, directKey);
      const viaModule = !direct && hasOwn(LOGIC_CASES, moduleKey);
      if (direct) directItems += 1;
      else if (viaModule) fallbackItems += 1;
      if (!sample) sample = { itemKey: directKey, logicKey: direct ? directKey : moduleKey, hiddenCases: cases.length };
    }
    resolvedUnitItems += itemsWithCases;
    const row = { id: cat.id, module: moduleName, items: list.length, itemsWithCases, directItems, fallbackItems, hiddenCases, sample };
    unitLookup.push(row);
    if (!moduleName) {
      fail(`unit ${cat.id}`, "no content module in the loader map");
    } else if (!list.length) {
      fail(`unit ${cat.id}`, `no items found for module ${moduleName}`);
    } else if (!itemsWithCases) {
      fail(`unit ${cat.id}`, `logic lookup resolves to no hidden cases (tried ${cat.id} and ${moduleName})`);
    }
  }
  // Count logic entries by their canonical module item, so a unit that carries
  // both its category-id keys and module-name alias keys is checked once per
  // item. The entries loop below still audits every raw key's cases.
  const canonicalLogicKey = (key) => {
    const cut = key.indexOf(":");
    if (cut < 0) return key;
    const prefix = key.slice(0, cut);
    const moduleName = logicModule(prefix);
    return `${moduleName || prefix}:${key.slice(cut + 1)}`;
  };
  const unitLogicItemKeys = new Set(Object.keys(LOGIC_CASES).map(canonicalLogicKey));
  const unitLogicKeys = unitLogicItemKeys.size;
  if (resolvedUnitItems !== unitLogicKeys) {
    fail("logic lookup", `${resolvedUnitItems}/${unitLogicKeys} unit logic items reached by category ids (${unitLogicKeys - resolvedUnitItems} unreachable)`);
  }

  const placementLookup = [];
  let resolvedPlacementKeys = 0;
  for (const [id, task] of placementItems) {
    const kind = id.endsWith(":extra") ? "extra" : "first";
    const hit = logicCasesFor(PLACEMENT_LOGIC, task.unit, kind);
    if (hit && Array.isArray(hit.cases) && hit.cases.length) {
      resolvedPlacementKeys += 1;
      placementLookup.push({ id, logicKey: `${task.unit}:${kind}`, hiddenCases: hit.cases.length });
    }
  }
  const placementLogicKeys = Object.keys(PLACEMENT_LOGIC).length;
  if (resolvedPlacementKeys !== placementLogicKeys) {
    fail("placement logic lookup", `${resolvedPlacementKeys}/${placementLogicKeys} placement logic keys reached through the helper`);
  }
  const lookup = {
    categories: unitLookup,
    categoriesResolved: unitLookup.filter((u) => u.itemsWithCases > 0).length,
    fallbackUnits: unitLookup.filter((u) => u.fallbackItems > 0).length,
    keysReached: resolvedUnitItems,
    keysTotal: unitLogicKeys,
    placement: { resolved: resolvedPlacementKeys, total: placementLogicKeys }
  };

  const entries = [];
  for (const [key, logic] of Object.entries(LOGIC_CASES)) {
    const item = items.get(key);
    const cases = logic && Array.isArray(logic.cases) ? logic.cases : [];
    entries.push({ key, group: "unit", item, cases, hasKey: true });
  }
  for (const [key, logic] of Object.entries(PLACEMENT_LOGIC)) {
    const item = placementItems.get(key);
    const cases = logic && Array.isArray(logic.cases) ? logic.cases : [];
    entries.push({ key, group: "placement", item, cases, hasKey: true });
  }
  // Any item that carries logic checks must be in the maps above.
  for (const [key, item] of items) {
    if (item.logic && Array.isArray(item.logic.cases) && item.logic.cases.length && !LOGIC_CASES[key]) {
      fail(key, "item has logic cases but no entry in js/logic-cases.js");
    }
  }
  entries.sort((a, b) => a.key.localeCompare(b.key));

  const jobs = [];
  const itemPlans = [];
  for (const entry of entries) {
    const { key, item, cases } = entry;
    if (!item) {
      fail(key, "logic cases point to an item that is not in the bank");
      continue;
    }
    if (!cases.length) {
      fail(key, "logic-checked item has no hidden cases");
      continue;
    }
    const badCase = cases.findIndex((c) => !c || typeof c !== "object");
    if (badCase >= 0) {
      fail(key, `hidden case #${badCase + 1} is not an object`);
      continue;
    }
    // Fail-closed check: a missing worker result must always be a failure.
    const missing = grader.firstLogicFailure(cases, null);
    if (!missing || missing.ok !== false) {
      fail(key, "missing worker result does not fail the hidden check");
      continue;
    }
    const rngWrong = seededRandom(`${seed}:${key}:wrong`);
    const rngCheat = seededRandom(`${seed}:${key}:cheat`);
    const open = grader.isOpenTask(item);
    const wrongText = open ? pick(["", "1234", "aaaa", "qwerty", "x"], rngWrong) : wrongOutputText(item.expected, rngWrong);
    const wrongSource = printLines(wrongText);
    const template = Math.floor(rngCheat() * 3);
    const cheatSource = cheatCode(item, cases, template, rngCheat, open);
    const logicPayload = cases.map((c) => ({
      set: c && c.set && typeof c.set === "object" ? c.set : null,
      call: c && typeof c.call === "string" && c.call ? c.call : ""
    }));
    const plan = { ...entry, open, wrongSource, cheatSource, template, logicPayload };
    plan.wrongJob = jobs.length;
    jobs.push({ code: wrongSource, logic: null });
    plan.cheatJob = jobs.length;
    jobs.push({ code: cheatSource, logic: logicPayload });
    itemPlans.push(plan);
  }

  const results = await runPythonJobs(WRAPPER, LOGIC_RUNNER, jobs, workers);
  const bands = { logic: 0, rule: 0, fail: 0 };
  const wrongRejected = { ok: 0, total: 0 };
  const cheatRejected = { ok: 0, total: 0 };
  const templateCounts = [0, 0, 0];
  const rows = [];

  for (const plan of itemPlans) {
    const { key, item, cases } = plan;
    templateCounts[plan.template] += 1;
    const wrongRes = results[plan.wrongJob] || {};
    const cheatRes = results[plan.cheatJob] || {};
    let band = "fail";
    const notes = [];

    // 1. wrong-output answer must fail the real output check.
    wrongRejected.total += 1;
    const wrongJudged = grader.gradeOutput(item, wrongRes.output ?? "", plan.wrongSource);
    if (wrongRes.error) notes.push(`wrong answer stopped with an error: ${wrongRes.error}`);
    if (wrongJudged.outputOk !== false || wrongJudged.ok !== false) {
      notes.push(`wrong output was accepted (got ${JSON.stringify(wrongRes.output)})`);
      fail(key, notes[notes.length - 1]);
    } else {
      wrongRejected.ok += 1;
    }

    // 2. right-output cheat must give the right output and still fail.
    cheatRejected.total += 1;
    const cheatJudged = grader.gradeOutput(item, cheatRes.output ?? "", plan.cheatSource);
    if (cheatRes.error) {
      notes.push(`cheat stopped with an error before grading: ${cheatRes.error}`);
      fail(key, notes[notes.length - 1]);
    } else if (cheatJudged.outputOk !== true) {
      notes.push(`cheat did not give the right default output (got ${JSON.stringify(cheatRes.output)})`);
      fail(key, notes[notes.length - 1]);
    } else if (cheatJudged.ok === false) {
      cheatRejected.ok += 1;
      if (cheatJudged.ruleOk === false) {
        band = "rule";
      } else {
        const logicFail = grader.firstLogicFailure(cases, cheatRes.logic);
        if (logicFail) {
          band = "logic";
        } else {
          notes.push("right-output cheat passed the require rule and every hidden case");
          fail(key, notes[notes.length - 1]);
          band = "fail";
        }
      }
    } else {
      const logicFail = grader.firstLogicFailure(cases, cheatRes.logic);
      if (logicFail) {
        cheatRejected.ok += 1;
        band = "logic";
      } else {
        notes.push("right-output cheat passed the whole grading engine");
        fail(key, notes[notes.length - 1]);
        band = "fail";
      }
    }
    if (notes.length) band = "fail";
    bands[band] += 1;
    rows.push({
      key,
      group: plan.group,
      band,
      cheatTemplate: plan.template,
      wrongCaught: wrongJudged.ok === false && wrongJudged.outputOk === false,
      cheatCaught: cheatJudged.ok === false && cheatJudged.outputOk === true,
      note: notes.join("; ")
    });
  }
  bands.fail += entries.length - itemPlans.length;

  const elapsedMs = Date.now() - started;
  const summary = {
    site: chosen,
    seed,
    workers,
    elapsedMs,
    logicItems: entries.length,
    unit: Object.keys(LOGIC_CASES).length,
    placement: Object.keys(PLACEMENT_LOGIC).length,
    wrongOutput: wrongRejected,
    rightOutputCheat: cheatRejected,
    cheatTemplates: { hardcodedPrint: templateCounts[0], copiedText: templateCounts[1], stubFunction: templateCounts[2] },
    bands,
    graderSelfTest: { passed: selfTest.filter((c) => c.ok).length, total: selfTest.length },
    lookup,
    problems,
    rows
  };
  return summary;
}

function formatSummary(sum) {
  const lines = [];
  lines.push(`Lesson audit (B-052): ${sum.site} (seed ${sum.seed}, ${sum.workers} workers)`);
  lines.push(`  logic-checked items: ${sum.logicItems} (${sum.unit} unit + ${sum.placement} placement)`);
  lines.push(`  wrong-output answers rejected: ${sum.wrongOutput.ok}/${sum.wrongOutput.total}`);
  lines.push(
    `  right-output cheats rejected: ${sum.rightOutputCheat.ok}/${sum.rightOutputCheat.total} ` +
      `(hardcoded print ${sum.cheatTemplates.hardcodedPrint}, copied text ${sum.cheatTemplates.copiedText}, stub ${sum.cheatTemplates.stubFunction})`
  );
  lines.push(`  verdict bands: logic ${sum.bands.logic}, rule ${sum.bands.rule}, fail ${sum.bands.fail}`);
  lines.push(`  grader hardening self-test: ${sum.graderSelfTest.passed}/${sum.graderSelfTest.total}`);
  lines.push(
    `  logic lookup: ${sum.lookup.categoriesResolved}/${sum.lookup.categories.length} category ids resolve ` +
      `(${sum.lookup.fallbackUnits} units use module-name keys), ${sum.lookup.keysReached}/${sum.lookup.keysTotal} unit logic keys reached, ` +
      `placement ${sum.lookup.placement.resolved}/${sum.lookup.placement.total} keys reached`
  );
  for (const u of sum.lookup.categories) {
    let line = `   ${u.id} -> ${u.module}: ${u.itemsWithCases}/${u.items} items, ${u.hiddenCases} hidden cases`;
    if (u.fallbackItems) line += `, ${u.fallbackItems} via module name (${u.sample.itemKey} -> ${u.sample.logicKey})`;
    lines.push(line);
  }
  lines.push(`  time: ${(sum.elapsedMs / 1000).toFixed(1)} s`);
  if (sum.problems.length) {
    lines.push(`  PROBLEMS (${sum.problems.length}):`);
    for (const p of sum.problems.slice(0, 50)) lines.push(`   - ${p}`);
    if (sum.problems.length > 50) lines.push(`   ... and ${sum.problems.length - 50} more`);
  }
  lines.push(sum.problems.length ? "Lesson audit FAILED." : "Lesson audit PASSED.");
  return lines.join("\n");
}

async function main() {
  const args = process.argv.slice(2);
  let siteArg = "";
  let seed = 212;
  let workers;
  let json = false;
  for (const arg of args) {
    if (arg === "--json") json = true;
    else if (arg.startsWith("--seed=")) seed = Number(arg.slice("--seed=".length)) || 212;
    else if (arg.startsWith("--workers=")) workers = Math.max(1, Number(arg.slice("--workers=".length)) || 1);
    else if (!arg.startsWith("--")) siteArg = arg;
  }
  try {
    const summary = await auditLessons(siteArg, { seed, workers });
    if (json) console.log(JSON.stringify(summary, null, 1));
    else console.log(formatSummary(summary));
    if (summary.problems.length) process.exitCode = 1;
  } catch (err) {
    console.error(`Lesson audit failed: ${err && err.message ? err.message : err}`);
    process.exitCode = 1;
  }
}

const invokedDirectly = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (invokedDirectly) main();
