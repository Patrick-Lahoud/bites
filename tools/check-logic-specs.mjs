#!/usr/bin/env node
// Build 204 logic-check verifier, generator and bank scan.
//
//   node tools/check-logic-specs.mjs                  verify all specs, write js/logic-cases.js,
//                                               write tools/logic-coverage.json + .md
//   node tools/check-logic-specs.mjs --only=backtest  verify only these units (comma list)
//   node tools/check-logic-specs.mjs --no-write       verify only
//   node tools/check-logic-specs.mjs --site=out/v2-b214  check a build folder
//   Without --site: newest out/v2-b<number> when present, else the repo root.
//
// Spec sources:
//   tools/logic-specs.mjs           build 203 specs (basics, placement, more)
//   tools/specs/<unit>.mjs          one file per unit, exports SPECS = [...]
//
// For every spec it runs, in real python3:
//   - every good model: the default run must match the task, pass the require
//     rule, and pass EVERY hidden case;
//   - every bad model: it must pass the default task (the B-050 exploit) and
//     FAIL at least one hidden case.
// A case is {set, call, expect, has, lacks, label}. When a case gives no
// `expect` and no `has`, the expected output is taken from the first good model
// run under the same case (oracle case); the checker writes that text into
// js/logic-cases.js, so the browser only ever sees literal expectations.
//
// Rules that protect correct solutions:
//   - every key in a case `set` must be named in the item's require rule
//     (so a correct answer cannot inline the data and skip the hidden input);
//   - every `call` must call a function or method named in the require rule.
//
// tools/out-only/<unit>.json can record an explicit output-only reason for an
// item that has no logic check: {"items": {"3": "print-only", ...}}.

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join, dirname, basename } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { SPECS, MORE_SPECS, PLACEMENT_SPECS } from "./logic-specs.mjs";
import { ROOT, pickSiteDir } from "./site-dir.mjs";
const BASE_SPECS = [...SPECS, ...MORE_SPECS];

const HERE = dirname(fileURLToPath(import.meta.url));
const SITE_ARG = process.argv.find((a) => a.startsWith("--site="));
const SITE_ARG_VALUE = SITE_ARG ? SITE_ARG.slice("--site=".length) : "";
const OUT = pickSiteDir(ROOT, SITE_ARG_VALUE);
if (!OUT || !existsSync(join(OUT, "js"))) {
  console.error("logic check failed: no site folder. Run in the repo root or pass --site=out/v2-b<number>.");
  process.exit(1);
}
const JS = join(OUT, "js");
const NO_WRITE = process.argv.includes("--no-write");
const ONLY_ARG = process.argv.find((a) => a.startsWith("--only="));
const ONLY = ONLY_ARG ? ONLY_ARG.slice("--only=".length).split(",").map((s) => s.trim()).filter(Boolean) : null;

/* ---------- reason vocabulary for output-only items ---------- */

export const OUT_ONLY_REASONS = {
  "print-only": "print-only task: the prompt gives the exact text or value to print, so output matching is the right check",
  "no-hidden-input": "no hidden input: the data is fixed inline in the prompt and no variable the require rule locks can be rebound, so the require rule checks the constructs",
  "require-lock": "the require rule locks the logic construct and the inputs are fixed, so a changed input cannot reach the branch",
  "open-choice": "open-ended task: the learner picks their own words or numbers, so there is no single right output; the require rule checks the constructs",
  "starter-script": "starter or setup task: the prompt fixes the data, files or model and asks for a fixed printed report; no other input reaches the logic"
};

/* ---------- helpers that mirror js/grader.js ---------- */

function normalizeOutput(text) {
  return String(text ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/^\n+|\n+$/g, "")
    .toLowerCase();
}
const sameOutput = (a, b) => normalizeOutput(a) === normalizeOutput(b);
function hasText(haystack, needle) {
  const n = normalizeOutput(needle);
  return !n || normalizeOutput(haystack).includes(n);
}
function caseOk(spec, raw, oracleOut) {
  if (!raw || typeof raw !== "object") return { ok: false, got: "", error: "no result" };
  if (raw.error) return { ok: false, got: "", error: raw.error };
  const isCall = typeof spec.call === "string" && !!spec.call;
  const got = String((isCall ? raw.callOut : raw.out) ?? "");
  if (Array.isArray(spec.has) && spec.has.length) {
    const ok = spec.has.every((x) => hasText(got, x)) && !(spec.lacks || []).some((x) => hasText(got, x));
    return { ok, got, error: "" };
  }
  const expect = spec.expect !== undefined ? spec.expect : oracleOut;
  if (expect === undefined) return { ok: false, got, error: "no expected output" };
  return { ok: sameOutput(expect, got), got, error: "" };
}

const plain = (text) =>
  String(text ?? "")
    .replace(/\{\{(v|n|fn|s|out):([\s\S]*?)\}\}/g, (_, kind, raw) => (kind === "out" ? raw.replace(/\\n/g, "\n") : raw))
    .replace(/\s+/g, " ")
    .trim();

/* ---------- load the bank ---------- */

const unitSrcFiles = readdirSync(JS).filter((f) => f.endsWith(".js") && !f.startsWith("."));
const items = new Map(); // "unit:id" -> item
const units = [];
for (const file of unitSrcFiles.sort()) {
  const src = readFileSync(join(JS, file), "utf8");
  if (!/export const \w+_ITEMS = \[/.test(src)) continue;
  const mod = await import(pathToFileURL(join(JS, file)).href);
  const key = Object.keys(mod).find((k) => k.endsWith("_ITEMS"));
  const list = mod[key];
  const unit = basename(file, ".js");
  units.push({ unit, file, count: list.length });
  for (const it of list) items.set(`${unit}:${it.id}`, { ...it, unit });
}
const placementMod = await import(pathToFileURL(join(JS, "placement.js")).href);
const placementTasks = new Map();
for (const [id, t] of Object.entries(placementMod.PLACEMENT_FIRST)) placementTasks.set(`${id}:first`, { ...t, key: `${id}:first` });
for (const [id, t] of Object.entries(placementMod.PLACEMENT_EXTRA)) placementTasks.set(`${id}:extra`, { ...t, key: `${id}:extra` });
const dailyMod = await import(pathToFileURL(join(JS, "niche-byte-tasks.js")).href);
const dailyTasks = dailyMod.TASKS;

/* ---------- load per-unit specs ---------- */

const SPECS_DIR = join(HERE, "specs");
const unitSpecFiles = existsSync(SPECS_DIR) ? readdirSync(SPECS_DIR).filter((f) => f.endsWith(".mjs")).sort() : [];
const extraSpecs = [];
const loadProblems = [];
for (const file of unitSpecFiles) {
  const unit = basename(file, ".mjs");
  if (!units.some((u) => u.unit === unit)) {
    loadProblems.push(`tools/specs/${file}: no unit ${unit} in the bank`);
    continue;
  }
  let mod;
  try {
    mod = await import(pathToFileURL(join(SPECS_DIR, file)).href);
  } catch (err) {
    loadProblems.push(`tools/specs/${file}: cannot load: ${String(err && err.message || err).split("\n")[0]}`);
    continue;
  }
  const list = mod.SPECS;
  if (!Array.isArray(list)) {
    loadProblems.push(`tools/specs/${file}: must export SPECS = [...]`);
    continue;
  }
  for (const spec of list) extraSpecs.push(spec);
}
const seenKeys = new Map();
const dupProblems = [];
for (const spec of [...BASE_SPECS, ...extraSpecs]) {
  if (seenKeys.has(spec.key)) dupProblems.push(`duplicate spec key ${spec.key} (in ${seenKeys.get(spec.key)} and again)`);
  seenKeys.set(spec.key, spec.key.split(":")[0]);
}
const ALL_SPECS = ONLY ? [...BASE_SPECS, ...extraSpecs].filter((s) => ONLY.includes(s.key.split(":")[0])) : [...BASE_SPECS, ...extraSpecs];

/* ---------- run every model in real python3 ---------- */

function runJobs(jobs) {
  const res = spawnSync("python3", [join(HERE, "logic-runner.py")], {
    input: JSON.stringify(jobs),
    encoding: "utf8",
    maxBuffer: 128 * 1024 * 1024,
    timeout: 280000
  });
  if (res.status !== 0) {
    throw new Error(`python3 runner failed (${res.status}): ${res.stderr || res.error}`);
  }
  return JSON.parse(res.stdout);
}

const BUILTIN_CALLS = new Set([
  "print", "len", "round", "int", "str", "float", "range", "sorted", "sum", "max", "min", "list", "dict", "set",
  "tuple", "abs", "type", "isinstance", "bool", "enumerate", "zip", "map", "filter", "any", "all", "open",
  "ValueError", "TypeError", "KeyError", "IndexError", "Exception", "AssertionError", "StopIteration", "super",
  "repr", "ord", "chr", "reversed", "divmod", "pow", "getattr", "setattr", "hasattr", "next", "iter", "format", "join"
]);

function specProblems(spec, item, kind) {
  const out = [];
  const where = `${kind} ${spec.key}`;
  if (!Array.isArray(spec.cases) || !spec.cases.length) out.push(`${where}: no cases`);
  if (!Array.isArray(spec.good) || !spec.good.length) out.push(`${where}: no good model`);
  if (!Array.isArray(spec.bad) || !spec.bad.length) out.push(`${where}: no bad model`);
  if (out.length) return out;
  const re = item.require && item.require.re;
  // Regex escapes such as \b contain letters; blank them so names can be found.
  const reqSrc = re ? String(re.source).replace(/\\[A-Za-z]/g, " ") : "";
  const taskSrc = plain(item.task);
  const escapeRe = (name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const named = (name) => {
    const rx = new RegExp(`(^|[^A-Za-z0-9_])${escapeRe(name)}($|[^A-Za-z0-9_])`);
    return rx.test(reqSrc) || rx.test(taskSrc);
  };
  for (const c of spec.cases) {
    if (c.set && typeof c.set === "object") {
      for (const key of Object.keys(c.set)) {
        if (!named(key)) {
          out.push(`${where}: case set key "${key}" is not named in the require rule or the task (a correct answer could use another name and fail this case)`);
        }
      }
    }
    if (typeof c.call === "string" && c.call) {
      const called = [...c.call.matchAll(/\b([A-Za-z_]\w*)\s*\(/g)].map((m) => m[1]).filter((n) => !BUILTIN_CALLS.has(n));
      if (called.length && !called.some((n) => named(n))) {
        out.push(`${where}: call "${c.call.split("\n")[0]}" calls ${called.join(", ")} but none is named in the require rule or the task`);
      }
    }
  }
  return out;
}

// Automatic cheat models (B-061). A cheater who copies the shown output, prints
// the expected text, or writes a stub function must NOT pass. These models do
// not have to pass the default task: failing the require rule, the default
// output or a hidden case all count as "caught".
function autoCheats(spec, item) {
  const out = [];
  const strict = !item.open && item.expected !== undefined && item.expected !== null;
  const expected = strict ? String(item.expected) : "";
  const reSrc = item.require && item.require.re ? String(item.require.re.source).replace(/\\[A-Za-z]/g, " ") : "";
  const taskSrc = plain(item.task);
  let fn = "";
  for (const c of spec.cases || []) {
    if (typeof c.call !== "string") continue;
    for (const m of c.call.matchAll(/\b([A-Za-z_]\w*)\s*\(/g)) {
      if (!BUILTIN_CALLS.has(m[1])) {
        fn = fn || m[1];
      }
    }
  }
  if (!fn) {
    const m = reSrc.match(/\bdef\s+([A-Za-z_]\w*)/) || taskSrc.match(/\bdef\s+([A-Za-z_]\w*)/) || taskSrc.match(/\bWrite\s+([A-Za-z_]\w*)\s+to\b/);
    if (m) fn = m[1];
  }
  const stub = fn || "solve";
  if (strict) {
    const lines = expected.split("\n");
    const prints = lines.map((line) => `print(${JSON.stringify(line)})`).join("\n");
    out.push({ name: "cheat: hardcoded print", code: prints });
    out.push({ name: "cheat: copied expected text", code: `expected_text = ${JSON.stringify(expected)}\nprint(expected_text)` });
    const e = expected.trim();
    let literal = JSON.stringify(expected);
    if (/^-?\d+$/.test(e) || /^-?\d+\.\d+$/.test(e)) literal = e;
    else if (/^true$/i.test(e)) literal = "True";
    else if (/^false$/i.test(e)) literal = "False";
    else if (/^none$/i.test(e)) literal = "None";
    out.push({ name: "cheat: stubbed function copies expected", code: `def ${stub}(*args, **kwargs):\n    return ${literal}` });
    out.push({ name: "cheat: stubbed function with printed answer", code: `${prints}\ndef ${stub}(*args, **kwargs):\n    return True` });
  } else {
    out.push({ name: "cheat: stubbed function returns True", code: `def ${stub}(*args, **kwargs):\n    return True` });
    out.push({ name: "cheat: stub prints a fixed word", code: `def ${stub}(*args, **kwargs):\n    print("done")\n    return True` });
    out.push({ name: "cheat: copied expected text", code: "print(\"done\")" });
  }
  for (const c of spec.cheat || []) out.push({ name: `cheat: ${c.name || "custom"}`, code: c.code });
  return out;
}

// Verified spec -> derived literal cases (oracle cases filled in).
function allSpecs(list, bank, kind) {
  const jobs = [];
  const plan = [];
  const problems = [];
  const valid = [];
  for (const spec of list) {
    const item = bank.get(spec.key);
    if (!item) {
      problems.push(`${kind} ${spec.key}: no such item`);
      continue;
    }
    const pre = specProblems(spec, item, kind);
    if (pre.length) {
      problems.push(...pre);
      continue;
    }
    valid.push(spec);
    const cases = spec.cases || [];
    const models = [
      ...(spec.good || []).map((code, i) => ({ role: "good", index: i, code })),
      ...(spec.bad || []).map((b) => ({ role: "bad", name: b.name, code: b.code })),
      ...autoCheats(spec, item).map((c) => ({ role: "cheat", name: c.name, code: c.code }))
    ];
    for (const model of models) {
      // A cheat that already fails the require rule is caught without a run.
      if (model.role === "cheat" && item.require && item.require.re && !item.require.re.test(model.code)) {
        plan.push({ spec, item, model, base: -1, rejected: "require rule" });
        continue;
      }
      const base = jobs.length;
      jobs.push({ code: model.code, cases: [] }); // default run
      jobs.push({ code: model.code, cases: cases.map((c) => ({ set: c.set || null, call: c.call || "" })) });
      plan.push({ spec, item, model, base });
    }
  }
  if (!jobs.length) return { verified: [], problems, derived: new Map() };
  const results = runJobs(jobs);
  const derived = new Map();
  const verified = [];
  const badKeys = new Set();
  // First pass: oracle outputs come from the first good model of each spec.
  const goodBase = new Map();
  for (const p of plan) {
    if (p.model.role === "good" && p.model.index === 0) goodBase.set(p.spec.key, p.base + 1);
  }
  const cheatStats = new Map(); // spec key -> { caught, total }
  for (const p of plan) {
    if (p.model.role !== "cheat") continue;
    const s = cheatStats.get(p.spec.key) || { caught: 0, total: 0 };
    s.total += 1;
    if (p.base < 0) s.caught += 1;
    cheatStats.set(p.spec.key, s);
  }
  for (const p of plan) {
    if (p.base < 0) continue;
    const def = results[p.base].base || {};
    const caseRes = results[p.base + 1].cases;
    const where = `${kind} ${p.spec.key} [${p.model.role}${p.model.name ? ": " + p.model.name : " #" + p.model.index}]`;
    const ruleOk = !p.item.require || p.item.require.re.test(p.model.code);
    const open = p.item.open === true;
    const fail = (msg) => {
      problems.push(`${where}: ${msg}`);
      badKeys.add(p.spec.key);
    };
    if (p.model.role === "cheat") {
      // Caught early: an error or a wrong default output already stops this cheat.
      if (def.error || (!open && !sameOutput(p.item.expected, def.out)) || !ruleOk) {
        p.caughtEarly = true;
        cheatStats.get(p.spec.key).caught += 1;
        continue;
      }
    }
    if (p.model.role !== "cheat") {
      if (def.error) {
        fail(`default run error: ${def.error}`);
        continue;
      }
      if (!open && !sameOutput(p.item.expected, def.out)) {
        fail(`default output ${JSON.stringify(def.out)} != expected ${JSON.stringify(p.item.expected)}`);
        continue;
      }
      if (!ruleOk) {
        fail("require rule does not match the model");
        continue;
      }
    }
    if (p.model.role === "good" && p.model.index === 0) {
      const outs = [];
      let oracleErr = "";
      caseRes.forEach((raw, i) => {
        const c = p.spec.cases[i];
        if (c.expect === undefined && !(Array.isArray(c.has) && c.has.length)) {
          if (raw && raw.error) oracleErr = `case #${i + 1} (oracle) error: ${raw.error}`;
          const isCall = typeof c.call === "string" && !!c.call;
          outs[i] = String((isCall ? raw.callOut : raw.out) ?? "");
        }
      });
      if (oracleErr) fail(oracleErr);
      derived.set(p.spec.key, outs);
    }
  }
  // Second pass: judge every model against explicit or derived expectations.
  for (const p of plan) {
    if (p.base < 0 || p.caughtEarly) continue;
    if (badKeys.has(p.spec.key)) continue;
    const caseRes = results[p.base + 1].cases;
    const where = `${kind} ${p.spec.key} [${p.model.role}${p.model.name ? ": " + p.model.name : " #" + p.model.index}]`;
    const outs = derived.get(p.spec.key) || [];
    const fails = [];
    p.spec.cases.forEach((c, i) => {
      const chk = caseOk(c, caseRes[i], outs[i]);
      if (!chk.ok) fails.push({ i, got: chk.error ? `error: ${chk.error}` : chk.got });
    });
    if (p.model.role === "good") {
      if (fails.length) {
        problems.push(`${where}: a correct model fails case ${fails.map((f) => `#${f.i + 1} (got ${JSON.stringify(f.got)})`).join(", ")}`);
        badKeys.add(p.spec.key);
      }
    } else if (p.model.role === "cheat") {
      if (!fails.length) {
        problems.push(`${where}: cheat model passes every check (not caught)`);
        badKeys.add(p.spec.key);
      } else {
        const s = cheatStats.get(p.spec.key);
        if (s) s.caught += 1;
      }
    } else if (!fails.length) {
      problems.push(`${where}: wrong model passes every case (not caught)`);
      badKeys.add(p.spec.key);
    }
  }
  let cheatCaught = 0;
  let cheatTotal = 0;
  for (const s of cheatStats.values()) {
    cheatCaught += s.caught;
    cheatTotal += s.total;
  }
  for (const spec of valid) if (!badKeys.has(spec.key)) {
    const outs = derived.get(spec.key) || [];
    const cases = spec.cases.map((c, i) => {
      if (c.expect !== undefined || (Array.isArray(c.has) && c.has.length)) return c;
      return { ...c, expect: outs[i] ?? "" };
    });
    verified.push({ ...spec, cases });
  }
  return { verified, problems, derived, cheatCaught, cheatTotal };
}

const unitResult = ALL_SPECS.length ? allSpecs(ALL_SPECS, items, "unit") : { verified: [], problems: [], derived: new Map(), cheatCaught: 0, cheatTotal: 0 };
const placementResult = !ONLY || ONLY.includes("placement") ? allSpecs(PLACEMENT_SPECS, placementTasks, "placement") : { verified: [], problems: [], derived: new Map(), cheatCaught: 0, cheatTotal: 0 };
const problems = ONLY ? [...unitResult.problems, ...placementResult.problems] : [...loadProblems, ...dupProblems, ...unitResult.problems, ...placementResult.problems];

const baseCount = BASE_SPECS.length;
const extraCount = extraSpecs.length;
console.log(`unit specs: ${unitResult.verified.length}/${ALL_SPECS.length} verified (${baseCount} base + ${extraCount} unit files)`);
console.log(`unit cheat models caught: ${unitResult.cheatCaught}/${unitResult.cheatTotal}`);
if (!ONLY || ONLY.includes("placement")) console.log(`placement specs: ${placementResult.verified.length}/${PLACEMENT_SPECS.length} verified (cheat models caught: ${placementResult.cheatCaught}/${placementResult.cheatTotal})`);
if (ONLY) console.log(`only: ${ONLY.join(", ")}`);
    if (ONLY) console.log(`cheat models caught: ${unitResult.cheatCaught}/${unitResult.cheatTotal} (placement ${placementResult.cheatCaught}/${placementResult.cheatTotal})`);
    if (problems.length) {
      console.log(`\nPROBLEMS (${problems.length}):`);
  for (const p of problems) console.log(" - " + p);
}

/* ---------- write js/logic-cases.js ---------- */

function cleanCase(c) {
  const out = {};
  if (c.set) out.set = c.set;
  if (typeof c.call === "string" && c.call) out.call = c.call;
  if (c.expect !== undefined) out.expect = c.expect;
  if (Array.isArray(c.has)) out.has = c.has;
  if (Array.isArray(c.lacks)) out.lacks = c.lacks;
  if (c.label) out.label = c.label;
  return out;
}
function toModule(unitVerified, placeVerified) {
  const unitObj = {};
  for (const s of unitVerified) unitObj[s.key] = { cases: s.cases.map(cleanCase) };
  const placeObj = {};
  for (const s of placeVerified) placeObj[s.key] = { cases: s.cases.map(cleanCase) };
  const head =
    "// Hidden logic checks for build 211 (B-050 / B-061).\n" +
    "//\n" +
    "// Generated by tools/check-logic-specs.mjs from tools/logic-specs.mjs and\n" +
    "// tools/specs/*.mjs. Do not edit by hand: edit the specs and run the checker.\n" +
    "// Every case here was verified in real python3 against model solutions that\n" +
    "// pass (correct logic, including equivalent forms), wrong-logic models that\n" +
    "// copy the default output, and cheat models (hardcoded print, copied expected\n" +
    "// text, stub functions, return True) that must all fail at least one check.\n" +
    "//\n" +
    "// Keys are `unit:id` (for example \"basics:11\"). Placement keys are\n" +
    "// `unitId:first` and `unitId:extra`.\n\n";
  return (
    head +
    `export const LOGIC_CASES = ${JSON.stringify(unitObj, null, 1)};\n\n` +
    `export const PLACEMENT_LOGIC = ${JSON.stringify(placeObj, null, 1)};\n`
  );
}
if (!NO_WRITE && !ONLY && !problems.length) {
  writeFileSync(join(JS, "logic-cases.js"), toModule(unitResult.verified, placementResult.verified));
  console.log("wrote out/v2-b213/js/logic-cases.js");
}

/* ---------- explicit output-only reasons (tools/out-only/<unit>.json) ---------- */

const OUT_ONLY_DIR = join(HERE, "out-only");
const whitelist = new Map(); // "unit:id" -> reason key
if (existsSync(OUT_ONLY_DIR)) {
  for (const file of readdirSync(OUT_ONLY_DIR).filter((f) => f.endsWith(".json")).sort()) {
    const unit = basename(file, ".json");
    if (!units.some((u) => u.unit === unit)) {
      problems.push(`tools/out-only/${file}: no unit ${unit} in the bank`);
      continue;
    }
    let data;
    try {
      data = JSON.parse(readFileSync(join(OUT_ONLY_DIR, file), "utf8"));
    } catch (err) {
      problems.push(`tools/out-only/${file}: not valid JSON`);
      continue;
    }
    for (const [id, reason] of Object.entries(data.items || {})) {
      if (!items.has(`${unit}:${id}`)) {
        problems.push(`tools/out-only/${file}: no item ${id}`);
        continue;
      }
      if (!OUT_ONLY_REASONS[reason]) {
        problems.push(`tools/out-only/${file}: item ${id} has unknown reason "${reason}"`);
        continue;
      }
      whitelist.set(`${unit}:${id}`, reason);
    }
  }
}
if (problems.length && !ONLY && !NO_WRITE) {
  for (const p of problems) if (/out-only|unit files|duplicate/.test(p)) console.log(" - " + p);
}

/* ---------- scan the whole bank ---------- */

const BRANCH_RE = /\b(if|otherwise|elif|more than|less than|fewer than|at least|at most|even|odd|greater|smaller|larger|only when)\b/i;
const FIXED_RE = /(exact output|required output|^print\b|\bprint\b[^.]*\bto show\b|output:|to show )/i;

function classifyUnit(it, hasSpec, wl) {
  if (hasSpec) return { mode: "logic", cases: hasSpec.cases.length, reason: "hidden inputs re-run the learner's code; every case must pass" };
  if (wl) return { mode: "output-only", cases: 0, reason: OUT_ONLY_REASONS[wl] };
  if (it.open === true) {
    return {
      mode: "output-only",
      cases: 0,
      reason: "open-ended task: the learner picks their own words or numbers, so there is no single right output; the require rule checks the constructs"
    };
  }
  const text = plain(it.task);
  if (BRANCH_RE.test(text)) {
    return {
      mode: "output-only",
      cases: 0,
      reason: "branching task with its inputs fixed in the prompt; the require rule checks the condition construct and the output is fixed"
    };
  }
  if (FIXED_RE.test(text)) {
    return { mode: "output-only", cases: 0, reason: "fixed output task: the exact printed text is given in the prompt; output matching is the right check" };
  }
  return {
    mode: "output-only",
    cases: 0,
    reason: "fixed-data task: the prompt supplies the data and the exact result; output matching plus the require rule (requested constructs) grade it"
  };
}

if (ONLY) {
  if (problems.length) process.exitCode = 1;
} else {
  const verifiedByKey = new Map(unitResult.verified.map((s) => [s.key, s]));
  const rows = [];
  for (const it of items.values()) {
    const key = `${it.unit}:${it.id}`;
    const cls = classifyUnit(it, verifiedByKey.get(key), whitelist.get(key));
    rows.push({ group: "unit", unit: it.unit, id: it.id, kind: it.kind, title: it.title, open: it.open === true, mode: cls.mode, cases: cls.cases, reason: cls.reason });
  }
  for (const t of placementTasks.values()) {
    const spec = placementResult.verified.find((s) => s.key === t.key);
    const cls = spec
      ? { mode: "logic", cases: spec.cases.length, reason: "hidden inputs re-run the learner's code; every case must pass" }
      : {
          mode: "output-only",
          cases: 0,
          reason: /^Print /.test(plain(t.task))
            ? "fixed output task: the exact printed text is given in the prompt; output matching is the right check"
            : "fixed data written inside the prompt's own call; output matching plus the require rule (requested constructs) grade it"
        };
    rows.push({ group: "placement", unit: t.key, id: t.key, kind: "placement", title: plain(t.task).slice(0, 80), open: false, mode: cls.mode, cases: cls.cases, reason: cls.reason });
  }
  for (const t of dailyTasks) {
    const tests = (t.tests || []).length;
    rows.push({
      group: "daily",
      unit: "byte-for-byte",
      id: t.id,
      kind: "daily",
      title: t.title,
      open: false,
      mode: tests >= 2 ? "logic" : "output-only",
      cases: tests,
      reason: tests >= 2 ? "hidden tests call the learner's function with other arguments; every test must pass (tools/check-daily.mjs)" : "fewer than two hidden tests"
    });
  }

  const totals = { unit: { all: 0, logic: 0, output: 0 }, placement: { all: 0, logic: 0, output: 0 }, daily: { all: 0, logic: 0, output: 0 } };
  for (const r of rows) {
    totals[r.group].all += 1;
    if (r.mode === "logic") totals[r.group].logic += 1;
    else totals[r.group].output += 1;
  }
  const perUnit = units.map(({ unit }) => {
    const list = rows.filter((r) => r.group === "unit" && r.unit === unit);
    return { unit, total: list.length, logic: list.filter((r) => r.mode === "logic").length, outputOnly: list.filter((r) => r.mode !== "logic").length };
  });
  const reasonCounts = {};
  for (const r of rows) if (r.mode !== "logic") reasonCounts[r.reason] = (reasonCounts[r.reason] || 0) + 1;

  const coverage = {
    build: "206",
    generatedBy: "tools/check-logic-specs.mjs",
    totals,
    perUnit,
    outputOnlyReasons: reasonCounts,
    specs: { unit: unitResult.verified.length, placement: placementResult.verified.length, dailyTasksWithTests: dailyTasks.filter((t) => (t.tests || []).length >= 2).length, dailyTasks: dailyTasks.length },
    cheatModels: { unitCaught: unitResult.cheatCaught, unitTotal: unitResult.cheatTotal, placementCaught: placementResult.cheatCaught, placementTotal: placementResult.cheatTotal },
    problems,
    items: rows
  };

  if (!NO_WRITE) {
    writeFileSync(join(HERE, "logic-coverage.json"), JSON.stringify(coverage, null, 1) + "\n");
    const md = [];
    md.push("# Build 206 logic-check coverage (B-050 / B-061)");
    md.push("");
    md.push("Generated by `tools/check-logic-specs.mjs`. Every graded item in the bank is listed in `tools/logic-coverage.json`.");
    md.push("");
    md.push("## Totals");
    md.push("");
    md.push("| Group | Items | Logic checks | Output-only |");
    md.push("| --- | ---: | ---: | ---: |");
    md.push(`| Lessons, challenges, exit tickets (77 units) | ${totals.unit.all} | ${totals.unit.logic} | ${totals.unit.output} |`);
    md.push(`| Placement tasks | ${totals.placement.all} | ${totals.placement.logic} | ${totals.placement.output} |`);
    md.push(`| Byte for Byte tasks | ${totals.daily.all} | ${totals.daily.logic} | ${totals.daily.output} |`);
    md.push("");
    md.push("## Output-only reasons");
    md.push("");
    for (const [reason, n] of Object.entries(reasonCounts).sort((a, b) => b[1] - a[1])) md.push(`- ${n}: ${reason}`);
    md.push("");
    md.push("## Per unit");
    md.push("");
    md.push("| Unit | Items | Logic checks | Output-only |");
    md.push("| --- | ---: | ---: | ---: |");
    for (const u of perUnit) md.push(`| ${u.unit} | ${u.total} | ${u.logic} | ${u.outputOnly} |`);
    md.push("");
    writeFileSync(join(HERE, "logic-coverage.md"), md.join("\n") + "\n");
    console.log("wrote tools/logic-coverage.json and tools/logic-coverage.md");
  }

  console.log("\nTotals:", JSON.stringify(totals));
  console.log("Output-only reasons:");
  for (const [reason, n] of Object.entries(reasonCounts).sort((a, b) => b[1] - a[1])) console.log(`  ${n}: ${reason}`);
  if (problems.length) process.exitCode = 1;
}
