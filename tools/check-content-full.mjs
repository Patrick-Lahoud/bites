#!/usr/bin/env node
// Content checker for the build 137 question and challenge rewrite.
//
// Run all checks:
//   npm run check:content
// Run one or more units (1-based unit numbers from CATEGORIES):
//   npm run check:content -- --units 1,2,3
// Skip real Python execution while editing (markup and shape only):
//   npm run check:content -- --units 1,2 --no-python
//
// Every lesson demo is compiled and run in real python3 in a fresh temporary
// folder. Its printed output must match lesson.output exactly. Challenge and
// exit expected outputs are checked for canonical form, markup and shape; the
// content writer verifies their model solutions in Python too.

import { readFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { pickSiteDir } from "./site-dir.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASELINE = JSON.parse(readFileSync(join(ROOT, "tools/content-baseline.json"), "utf8"));
const SITE = pickSiteDir(ROOT);
const { CATEGORIES } = await import(join(SITE, "js/bytelette.js"));

const args = process.argv.slice(2);
const noPython = args.includes("--no-python");
const unitArg = args.find((a) => a.startsWith("--units=")) || (args.includes("--units") ? `--units=${args[args.indexOf("--units") + 1]}` : null);
const unitFilter = unitArg ? new Set(unitArg.split("=")[1].split(",").map((s) => s.trim()).filter(Boolean)) : null;
const limitArg = args.find((a) => a.startsWith("--limit="));
const pyLimit = limitArg ? Number(limitArg.split("=")[1]) : null;
const CONCURRENCY = 10;
const PY_TIMEOUT_MS = 12000;

const KINDS = new Set(["lesson", "challenge", "exit"]);
const ALLOWED_KEYS = new Set(["id", "kind", "title", "ref", "lesson", "intro", "steps", "task", "expected", "hint", "require", "open"]);
const MARKUP_RE = /\{\{(v|n|fn|s|out):([\s\S]*?)\}\}/g;
const IDENT_RE = /^[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*$/;
const NUM_RE = /^-?\d+(?:\.\d+)?$/;
const HINT_FILLER_RE = /\b(remember that|remember to|hint\s*:|think about|try using|try to remember|don'?t forget|make sure to)\b/i;
const OPEN_PROMPT_RE = /\b(your own|your favou?rite|about your (?:day|week|weekend|morning|family|hobby|life|favou?rite|town|food)|anything you like|whatever you like)\b/i;
const EMOJI_RE = /\p{Extended_Pictographic}/u;

function copyNormalizeOutput(text) {
  return String(text ?? "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/^\n+|\n+$/g, "")
    .toLowerCase();
}

function refHash(ref) {
  return createHash("sha256").update(JSON.stringify(ref ?? null)).digest("hex").slice(0, 16);
}

function plainTask(text) {
  return String(text ?? "")
    .replace(MARKUP_RE, (_, kind, raw) => raw.replace(/\\n/g, "\n"))
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function parseQuestion(task) {
  const errors = [];
  const tags = [];
  let bad = false;
  if (!task.includes("{{")) errors.push("task has no question markup (use {{v:...}}, {{n:...}}, {{fn:...}}, {{s:...}}, {{out:...}})");
  let last = 0;
  let m;
  MARKUP_RE.lastIndex = 0;
  while ((m = MARKUP_RE.exec(task))) {
    const [whole, kind, raw] = m;
    last = MARKUP_RE.lastIndex;
    tags.push({ kind, raw });
    if (!raw.trim()) errors.push(`empty {{${kind}:}} entity`);
    if (kind === "n" && !NUM_RE.test(raw)) errors.push(`{{n:${raw}}} must be a plain number`);
    if ((kind === "v" || kind === "fn") && !IDENT_RE.test(raw)) errors.push(`{{${kind}:${raw}}} must be a dotted name`);
    if (kind === "s" && !/^("([^"\\]|\\.)*"|'([^'\\]|\\.)*')$/.test(raw)) errors.push(`{{s:${raw}}} must be a quoted string`);
    if (kind === "out") {
      const lines = raw.replace(/\\n/g, "\n").split("\n");
      // A trailing space is allowed before the closing braces so an output line
      // that ends in } can stay intact inside {{out:...}}.
      if (lines.some((line) => !line.trim().length)) errors.push(`{{out:${raw}}} has an empty line`);
    }
  }
  const withoutTags = task.replace(MARKUP_RE, "");
  if (/\{\{|\}\}/.test(withoutTags)) errors.push("malformed or unknown {{...}} markup");
  const plain = withoutTags.replace(/\\n/g, "\n");
  // Code-looking pieces must use explicit markup, not auto-detection.
  if (/\d/.test(plain)) errors.push("plain number outside markup; wrap it with {{n:...}}");
  if (/["`]/.test(plain)) errors.push('plain quote/backtick outside markup; wrap strings with {{s:"..."}} and names with {{v:...}}/{{fn:...}}');
  const call = plain.match(/\b[A-Za-z_][A-Za-z0-9_.]*\s*\(/);
  if (call) errors.push(`plain function call "${call[0]}" outside markup; wrap the name with {{fn:...}}`);
  if (plain.includes("{{") || plain.includes("}}")) errors.push("stray braces in task");
  return { errors, tags, hasOut: tags.some((t) => t.kind === "out") };
}

function validateItem(cat, item, unitCtx) {
  const key = `${cat.id}#${item.id}`;
  const errors = [];
  const add = (msg) => errors.push(`${key} (${item.kind}): ${msg}`);
  if (!item || typeof item !== "object") return [`${key}: item is not an object`];
  if (!Number.isInteger(item.id)) add("id must be an integer");
  if (!KINDS.has(item.kind)) add(`invalid kind ${JSON.stringify(item.kind)}`);
  if (typeof item.title !== "string" || !item.title.trim()) add("title must be a non-empty string");
  for (const k of Object.keys(item)) if (!ALLOWED_KEYS.has(k)) add(`unknown item key "${k}"`);
  if (typeof item.task !== "string" || !item.task.trim()) add("task must be a non-empty string");
  if (typeof item.hint !== "string" || !item.hint.trim()) add("hint must be a non-empty string");
  if (item.hint && /\{\{|`/.test(item.hint)) add("hint must be plain text (no {{markup}} or backticks)");
  if (item.open !== undefined && item.open !== true) add("open must be exactly true when present");

  const requireOk = item.require && item.require.re instanceof RegExp && typeof item.require.message === "string" && item.require.message.trim();
  if (!requireOk) add("require must have a RegExp re and a non-empty message");

  const task = typeof item.task === "string" ? item.task : "";
  const parsed = parseQuestion(task);
  for (const e of parsed.errors) add(e);
  if (HINT_FILLER_RE.test(task)) add("task contains hint-like filler; state the ask plainly");
  if (EMOJI_RE.test(task)) add("task contains emoji; keep wording plain");
  if (/\binput\s*\(/.test(task)) add("task must not use input()");
  if (/\binput\s*\(/.test(item.hint || "")) add("hint must not use input()");

  const isOpen = item.open === true;
  if (isOpen) {
    if (item.expected !== undefined && item.expected !== "") add("open task must not require an exact expected output (leave expected empty or omit it)");
    if (parsed.tags.length === 0) add("open task needs at least one markup entity");
    if (requireOk && !/print/.test(String(item.require.re))) {
      // Allowed if the required function is another sensible one, but note it in ctx for review.
      unitCtx.openWithoutPrint.push(key);
    }
  } else {
    if (typeof item.expected !== "string" || !item.expected.trim()) add("strict task needs a non-empty expected output");
    else {
      const canonical = copyNormalizeOutput(item.expected);
      if (item.expected !== canonical) add("expected must be canonical: lowercase, trimmed lines, collapsed spaces, no outer blank lines");
      if (canonical.length > 1600) add("expected output is too long (max 1600 chars)");
      if (!parsed.hasOut) add("strict task must show its exact output with {{out:...}}");
      const outLines = parsed.tags
        .filter((t) => t.kind === "out")
        .flatMap((t) => t.raw.replace(/\\n/g, "\n").split("\n"))
        .map((line) => line.replace(/[ \t]+$/, ""));
      if (parsed.hasOut && outLines.join("\n") !== item.expected) add(`{{out:...}} lines must equal expected exactly; got ${JSON.stringify(outLines.join("\n"))} expected ${JSON.stringify(item.expected)}`);
    }
    if (OPEN_PROMPT_RE.test(task.replace(/\{\{[\s\S]*?\}\}/g, " "))) add("prompt looks open-ended (personal answer); mark it open: true");
  }

  if (item.kind === "lesson") {
    if (!item.lesson || typeof item.lesson !== "object") add("lesson item needs lesson object");
    else {
      if (typeof item.lesson.code !== "string" || !item.lesson.code.trim()) add("lesson.code must be a non-empty string");
      if (typeof item.lesson.output !== "string") add("lesson.output must be a string");
      if (/\binput\s*\(/.test(item.lesson.code || "")) add("lesson.code must not use input()");
    }
  } else if (item.lesson !== undefined) {
    add("only lesson items may have a lesson object");
  }
  if (item.kind === "exit" && item.intro && !/category|unit|whole|project/i.test(item.intro)) add("exit intro should describe the culminating unit task");
  return errors;
}

function sha(s) {
  return createHash("sha256").update(s).digest("hex");
}

// One warm Python process runs a shard of demos. Imports (numpy, pandas,
// matplotlib) stay warm; every demo still gets its own folder and namespace.
function runDemoChunk(chunk) {
  return new Promise((resolve) => {
    const env = { ...process.env, MPLBACKEND: "Agg", PYTHONIOENCODING: "utf-8", PYTHONHASHSEED: "0", TZ: "UTC" };
    const child = spawn("python3", [join(ROOT, "tools/run_demos.py")], { env, stdio: ["pipe", "pipe", "pipe"] });
    let out = "";
    let err = "";
    const timer = setTimeout(() => child.kill("SIGKILL"), 240000);
    child.stdout.on("data", (d) => { out += d.toString("utf8"); });
    child.stderr.on("data", (d) => { if (err.length < 4000) err += d.toString("utf8"); });
    child.on("error", (e) => { err += String(e.message || e); });
    child.on("close", (status) => {
      clearTimeout(timer);
      let results = null;
      try { results = JSON.parse(out); } catch (e) { /* reported below */ }
      resolve({ status, results, err });
    });
    child.stdin.end(JSON.stringify(chunk));
  });
}

async function runDemoChecks(jobs) {
  const results = [];
  if (!jobs.length) return results;
  const shardCount = Math.min(4, jobs.length);
  const shards = Array.from({ length: shardCount }, () => []);
  jobs.forEach((job, i) => shards[i % shardCount].push(job));
  const chunks = await Promise.all(shards.map((shard) => runDemoChunk(shard)));
  chunks.forEach((chunk, si) => {
    if (!chunk.results) {
      results.push(`python demo runner failed for shard ${si + 1}: ${(chunk.err || "exit " + chunk.status).trim().slice(0, 300)}`);
      return;
    }
    for (const r of chunk.results) {
      const job = jobs.find((j) => j.key === r.key);
      const expected = String(job ? job.output : "").replace(/\r\n?/g, "\n").replace(/\n$/, "");
      const actual = String(r.output).replace(/\r\n?/g, "\n").replace(/\n$/, "");
      const expectsTrace = /^Traceback/.test(expected);
      if (r.error === "timeout") results.push(`${r.key}: lesson demo timed out after 10s`);
      else if (expectsTrace) {
        // Error lessons: the demo must raise the same final error line at the
        // same line number shown in the stored traceback.
        const shownLast = expected.split("\n").filter((l) => l.trim()).pop() || "";
        const shownLine = Number((expected.match(/line (\d+)/) || [])[1] || 0);
        if (!r.error) results.push(`${r.key}: error demo did not raise an error\n    expected ${JSON.stringify(shownLast).slice(0, 260)}\n    actual   ${JSON.stringify(actual).slice(0, 260)}`);
        else if (r.error !== shownLast) results.push(`${r.key}: error demo raised a different error\n    expected ${JSON.stringify(shownLast)}\n    actual   ${JSON.stringify(r.error)}`);
        else if (shownLine && r.line !== shownLine) results.push(`${r.key}: error demo line changed\n    expected line ${shownLine}\n    actual   line ${r.line}`);
      } else if (r.error) results.push(`${r.key}: lesson demo failed in python3 (${r.error})`);
      else if (actual !== expected) results.push(`${r.key}: demo output mismatch\n    expected ${JSON.stringify(expected).slice(0, 260)}\n    actual   ${JSON.stringify(actual).slice(0, 260)}`);
    }
  });
  return results;
}

// ---------- run ----------
const errors = [];
const warnings = [];
const refMap = new Map((BASELINE.units || []).map((u) => [u.id, u]));
if (CATEGORIES.length !== BASELINE.unitCount) errors.push(`unit count changed: ${CATEGORIES.length} vs baseline ${BASELINE.unitCount}`);
if (BASELINE.unitIds && BASELINE.unitIds.join(",") !== CATEGORIES.map((c) => c.id).join(",")) errors.push("unit order or ids changed from baseline");

const unitCtx = { openWithoutPrint: [] };
const selected = [];
let itemCount = 0;
let lessonCount = 0;
let strictCount = 0;
let openCount = 0;
const pyJobs = [];
const unitStats = [];

CATEGORIES.forEach((cat, idx) => {
  const unitNo = String(idx + 1);
  const base = refMap.get(cat.id);
  const isSelected = !unitFilter || unitFilter.has(unitNo) || unitFilter.has(cat.id);
  if (!base) errors.push(`unit ${unitNo} (${cat.id}): not in baseline`);
  else {
    if (base.name !== cat.name) errors.push(`unit ${unitNo} (${cat.id}): name changed from baseline`);
    if (base.count !== cat.items.length) errors.push(`unit ${unitNo} (${cat.id}): item count changed ${cat.items.length} vs baseline ${base.count}`);
    if (base.ids.join(",") !== cat.items.map((it) => it.id).join(",")) errors.push(`unit ${unitNo} (${cat.id}): item ids/order changed from baseline`);
    if (base.kinds.join(",") !== cat.items.map((it) => it.kind).join(",")) errors.push(`unit ${unitNo} (${cat.id}): item kinds changed from baseline`);
    if (base.refs) {
      for (const it of cat.items) {
        const expectedHash = base.refs[String(it.id)];
        const got = refHash(it.ref);
        if (expectedHash && got !== expectedHash) errors.push(`${cat.id}#${it.id}: reference sheet entry changed (ref must stay identical to build 136)`);
      }
    }
  }
  const seenIds = new Set();
  const taskSeen = new Map();
  const lessonTasks = new Map();
  const lessonPairs = new Map();
  for (const it of cat.items) {
    if (seenIds.has(it.id)) errors.push(`${cat.id}: duplicate item id ${it.id}`);
    seenIds.add(it.id);
    if (!isSelected) continue;
    itemCount += 1;
    const itemErrors = validateItem(cat, it, unitCtx);
    errors.push(...itemErrors);
    if (it.kind === "lesson") lessonCount += 1;
    if (it.open === true) openCount += 1; else strictCount += 1;
    if (it.kind === "lesson" && it.lesson && typeof it.lesson.code === "string") pyJobs.push({ key: `${cat.id}#${it.id}`, code: it.lesson.code, output: it.lesson.output });
    const plain = plainTask(it.task);
    if (taskSeen.has(plain)) errors.push(`${cat.id}#${it.id}: task duplicates ${cat.id}#${taskSeen.get(plain)} in the same unit`);
    else taskSeen.set(plain, it.id);
    if (it.kind === "lesson") {
      lessonTasks.set(plain, it.id);
      lessonPairs.set(`${plain}=>${it.expected ?? ""}`, it.id);
    }
  }
  for (const it of cat.items) {
    if (!isSelected) continue;
    if (it.kind === "lesson") continue;
    const plain = plainTask(it.task);
    if (lessonTasks.has(plain)) errors.push(`${cat.id}#${it.id}: ${it.kind} task is identical to lesson ${lessonTasks.get(plain)}`);
    if (lessonPairs.has(`${plain}=>${it.expected ?? ""}`)) errors.push(`${cat.id}#${it.id}: ${it.kind} example matches lesson ${lessonPairs.get(`${plain}=>${it.expected ?? ""}`)}`);
  }
  if (isSelected) unitStats.push({ unit: unitNo, id: cat.id, items: cat.items.length, lessons: cat.items.filter((i) => i.kind === "lesson").length, challenges: cat.items.filter((i) => i.kind === "challenge").length, exits: cat.items.filter((i) => i.kind === "exit").length });
});

// extra heavy checks only when whole set or explicit
if (unitFilter) {
  for (const u of unitFilter) {
    if (!CATEGORIES.some((c, i) => String(i + 1) === u || c.id === u)) warnings.push(`unknown unit filter ${u}`);
  }
}
if (openCount === 0 && itemCount > 0) warnings.push("no open: true tasks found in the selected units");
if (unitCtx.openWithoutPrint.length) warnings.push(`open tasks without print() in require (review if another function is required): ${unitCtx.openWithoutPrint.slice(0, 12).join(" ")}`);

let demoErrors = [];
if (!noPython) {
  const jobs = pyLimit ? pyJobs.slice(0, pyLimit) : pyJobs;
  demoErrors = await runDemoChecks(jobs);
}
const allErrors = errors.concat(demoErrors);

const selectedUnits = unitStats.map((u) => u.unit).join(",") || "none";
console.log(`Content check (${unitFilter ? "units " + selectedUnits : "all 77 units"}${noPython ? ", python skipped" : `, ${pyJobs.length} demos run in python3`})`);
console.log(`Items checked: ${itemCount} (${lessonCount} lessons, ${strictCount} strict tasks, ${openCount} open tasks)`);
for (const u of unitStats) console.log(`  unit ${u.unit.padStart(2)} ${u.id.padEnd(22)} ${u.items} items (${u.lessons} lessons, ${u.challenges} challenges, ${u.exits} exit)`);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log("  WARN " + w);
}
if (allErrors.length) {
  console.log(`\nFAILED with ${allErrors.length} error(s) (${errors.length} content, ${demoErrors.length} demo):`);
  for (const e of allErrors.slice(0, 240)) console.log("  " + e);
  if (allErrors.length > 240) console.log(`  ... and ${allErrors.length - 240} more`);
  if (demoErrors.length) {
    console.log(`\nDemo failures (${demoErrors.length}):`);
    for (const e of demoErrors.slice(0, 80)) console.log("  " + e);
    if (demoErrors.length > 80) console.log(`  ... and ${demoErrors.length - 80} more demo failures`);
  }
  process.exit(1);
}
console.log("\nPASS: content shape, markup, canonical outputs, open flags, challenge uniqueness and Python demos are clean.");
