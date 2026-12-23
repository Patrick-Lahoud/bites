#!/usr/bin/env node
// Verifies new hidden-logic work in tools/extra/<unit>.json.
//
// Each entry is { cases, good, bad } or { skip }:
//   - every good model (correct reference and correct alternatives) must match
//     the task's default output, pass the require rule and pass every hidden
//     case;
//   - every bad model (wrong logic with the right default output) must match the
//     default output and require rule, then fail at least one hidden case.
//
// This proves both directions: correct alternatives pass, wrong logic with the
// right output fails. Runs the real Python logic runner used by the checker.
//
// Usage: node tools/verify-extra-logic.mjs [file.json ...]
//        With no file args, checks every tools/extra/*.json file.

import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT } from "./site-dir.mjs";
import { sameOutput, ruleMatches, judgeOpenAnswer, firstLogicFailure } from "../js/grader.js";

const extraDir = join(ROOT, "tools/extra");
const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => (existsSync(f) ? f : join(extraDir, f)))
  : existsSync(extraDir)
    ? readdirSync(extraDir).filter((f) => f.endsWith(".json")).sort().map((f) => join(extraDir, f))
    : [];
if (!files.length) {
  console.error("no tools/extra/*.json files to verify");
  process.exit(1);
}

function loadItems() {
  const map = new Map();
  return import("../js/course-meta.js").then(async (meta) => {
    for (const cat of meta.CATEGORIES) {
      const modName = meta.logicModule(cat.id);
      const catData = await meta.loadCategory(cat.id);
      const list = Array.isArray(catData) ? catData : catData && Array.isArray(catData.items) ? catData.items : [];
      for (const it of list) {
        map.set(`${modName}:${it.id}`, it);
        map.set(`${cat.id}:${it.id}`, it);
      }
    }
    return map;
  });
}

function runJobs(jobs) {
  const cwd = mkdtempSync(join(tmpdir(), "bytelette-extra-"));
  try {
    const res = spawnSync("python3", [join(ROOT, "tools/logic-runner.py")], {
      cwd,
      input: JSON.stringify(jobs),
      encoding: "utf8",
      maxBuffer: 256 * 1024 * 1024,
      timeout: 240000,
      env: { ...process.env, MPLBACKEND: "Agg" }
    });
    if (res.status !== 0) throw new Error(`python3 runner failed (${res.status}): ${res.stderr || res.error}`);
    return JSON.parse(res.stdout);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

function caseOk(c, raw) {
  if (!raw || raw.error) return false;
  const got = String((c.call ? raw.callOut : raw.out) ?? "");
  if (Array.isArray(c.has) && c.has.length) {
    const norm = (s) => String(s ?? "").replace(/\r\n?/g, "\n").split("\n").map((l) => l.replace(/[ \t]+/g, " ").trim()).join("\n").trim().toLowerCase();
    const h = norm(got);
    return c.has.every((x) => h.includes(norm(x))) && !(c.lacks || []).some((x) => h.includes(norm(x)));
  }
  return sameOutput(c.expect ?? "", got);
}

const items = await loadItems();
const problems = [];
const stats = { items: 0, skipped: 0, goodModels: 0, badModels: 0, cases: 0 };
for (const file of files) {
  const data = JSON.parse(readFileSync(file, "utf8"));
  const unit = data.unit || basename(file, ".json");
  for (const [id, entry] of Object.entries(data.items || {})) {
    stats.items += 1;
    const label = `${unit}:${id}`;
    if (entry.skip) {
      stats.skipped += 1;
      continue;
    }
    const item = items.get(`${unit}:${id}`) || items.get(`${data.module || unit}:${id}`);
    if (!item) { problems.push(`${label}: item not found`); continue; }
    const cases = entry.cases;
    if (!Array.isArray(cases) || !cases.length) { problems.push(`${label}: no cases`); continue; }
    if (!Array.isArray(entry.good) || entry.good.length < 1) { problems.push(`${label}: no good models`); continue; }
    if (!Array.isArray(entry.bad) || entry.bad.length < 1) { problems.push(`${label}: no bad models`); continue; }
    for (const [i, c] of cases.entries()) {
      if (!c || typeof c !== "object") { problems.push(`${label} case ${i}: not an object`); continue; }
      if (!c.label) problems.push(`${label} case ${i}: missing label`);
      if (typeof c.expect !== "string" && !(Array.isArray(c.has) && c.has.length)) problems.push(`${label} case ${i}: missing expect or has`);
      if (!(c.set && typeof c.set === "object" && Object.keys(c.set).length) && !(typeof c.call === "string" && c.call.trim())) problems.push(`${label} case ${i}: needs set or call`);
      for (const name of Object.keys(c.set || {})) {
        if (!String(item.task || "").includes(name)) problems.push(`${label} case ${i}: set key ${name} not named in task`);
      }
    }
    const payload = cases.map((c) => ({ set: c.set || null, call: c.call || "" }));
    const models = [
      ...entry.good.map((m) => ({ ...(typeof m === "string" ? { code: m } : m), role: "good" })),
      ...entry.bad.map((m) => ({ ...(typeof m === "string" ? { code: m } : m), role: "bad" }))
    ];
    const jobs = models.map((m) => ({ code: m.code, cases: payload }));
    const results = runJobs(jobs);
    models.forEach((m, mi) => {
      const res = results[mi];
      const base = res.base || {};
      const name = m.name || `#${mi + 1}`;
      const requireOk = ruleMatches(item, m.code);
      const open = !!item.open;
      const outputOk = open ? judgeOpenAnswer(base.out ?? "").ok : sameOutput(item.expected, base.out ?? "");
      if (!outputOk) problems.push(`${label} [${m.role}:${name}]: default output ${JSON.stringify(base.out ?? "")} does not match ${open ? "a valid open answer" : JSON.stringify(item.expected)}${base.error ? ` (error: ${base.error})` : ""}`);
      if (!requireOk) problems.push(`${label} [${m.role}:${name}]: require rule does not match the model`);
      const failed = cases
        .map((c, i) => ({ c, raw: (res.cases || [])[i] }))
        .filter(({ c, raw }) => !caseOk(c, raw));
      if (m.role === "good") {
        stats.goodModels += 1;
        if (failed.length) problems.push(`${label} [good:${name}]: correct model fails case(s) ${failed.map((f, i) => `#${cases.indexOf(f.c) + 1}`).join(", ")}`);
      } else {
        stats.badModels += 1;
        if (!failed.length) problems.push(`${label} [bad:${name}]: wrong logic passes every hidden case`);
      }
    });
    stats.cases += cases.length;
  }
}
console.log(`extra logic check: ${stats.items} items, ${stats.cases} cases, ${stats.goodModels} good models, ${stats.badModels} bad models, ${stats.skipped} skipped`);
if (problems.length) {
  console.log(`PROBLEMS (${problems.length}):`);
  for (const p of problems.slice(0, 200)) console.log(" - " + p);
  if (problems.length > 200) console.log(` ... and ${problems.length - 200} more`);
  process.exitCode = 1;
} else {
  console.log("extra logic check PASSED");
}
