// Content gate. Plain Node, no dependencies.
// Checks every unit task and runs every lesson demo in real python3.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",").filter(Boolean) || null;
const skipRun = process.argv.includes("--no-run");
const updateBaseline = process.argv.includes("--update-baseline");
const baselinePath = path.join(root, "tools/legacy-issues.json");
const { LOGIC_CASES } = await import(pathToFileURL(path.join(root, "js/logic-cases.js")));

const meta = fs.readFileSync(path.join(root, "js/course-meta.js"), "utf8");
const loaderRe = /"([a-z0-9-]+)": \{ module: "([a-z0-9]+)", load: \(\) => import\("\.\/([a-z0-9]+)\.js\?v=\d+"\)\.then\(\(m\) => m\.([A-Z0-9_]+)\) \}/g;
const units = [];
let m;
while ((m = loaderRe.exec(meta))) units.push({ id: m[1], module: m[2], file: m[3], exportName: m[4] });

const errors = [];
const fail = (message) => errors.push(message);
const tasks = [];
let itemCount = 0;
let lessonCodeCount = 0;

for (const unit of units) {
  if (only && !only.includes(unit.id) && !only.includes(unit.module)) continue;
  let items;
  try {
    const mod = await import(pathToFileURL(path.join(root, `js/${unit.file}.js`)).href);
    items = mod[unit.exportName];
  } catch (err) {
    fail(`${unit.id}: cannot load module: ${err.message}`);
    continue;
  }
  if (!Array.isArray(items)) { fail(`${unit.id}: export is not an array`); continue; }
  const seenIds = new Set();
  for (const item of items) {
    itemCount++;
    const label = `${unit.id}:${item.id}`;
    if (!Number.isInteger(item.id)) fail(`${label}: id is not an integer`);
    if (seenIds.has(item.id)) fail(`${label}: duplicate id`);
    seenIds.add(item.id);
    if (typeof item.title !== "string" || !item.title.trim()) fail(`${label}: missing title`);
    if (typeof item.task !== "string" || !item.task.trim()) fail(`${label}: missing task`);
    if (typeof item.expected !== "string") fail(`${label}: expected is not a string`);
    if (item.open && item.expected !== "") fail(`${label}: open item has non-empty expected`);
    if (!item.open && !item.expected.trim()) fail(`${label}: fixed item has empty expected`);
    if (typeof item.kind !== "string" || !item.kind) fail(`${label}: missing kind`);
    const task = item.task || "";
    tasks.push({ label, item });
    if (task && (task.match(/\{\{/g) || []).length !== (task.match(/\}\}/g) || []).length) fail(`${label}: unbalanced task markup`);
    for (const tok of task.matchAll(/\{\{([^{}]*)\}\}/g)) {
      if (!/^[a-z]+:/.test(tok[1])) fail(`${label}: bad task token ${JSON.stringify(tok[0].slice(0, 30))}`);
    }
    if (task && !/[\w]/.test(task)) fail(`${label}: task has no text`);
    if (item.require) {
      if (!(item.require.re instanceof RegExp)) fail(`${label}: require.re is not a RegExp`);
      if (typeof item.require.message !== "string" || !item.require.message.trim()) fail(`${label}: require.message is empty`);
      if (item.require.re instanceof RegExp) {
        try { item.require.re.test("probe"); } catch (err) { fail(`${label}: require regex throws: ${err.message}`); }
        if (item.require.re.global || item.require.re.sticky) fail(`${label}: require regex is stateful (g or y flag)`);
      }
    }
    for (const [key, entry] of Object.entries(LOGIC_CASES)) {
      if (!key.endsWith(`:${item.id}`)) continue;
      if (key !== `${unit.module}:${item.id}` && key !== `${unit.id}:${item.id}`) continue;
      for (const [i, c] of (entry.cases || []).entries()) {
        for (const name of Object.keys(c.set || {})) {
          if (!task.includes(name)) fail(`${label}: logic case ${i} set key ${name} is not named in task`);
        }
      }
    }
    if (item.lesson && typeof item.lesson.code === "string" && item.lesson.code.trim()) {
      lessonCodeCount++;
      tasks[tasks.length - 1].runCode = item.lesson.code;
    }
  }
}

function extractRunner() {
  const src = fs.readFileSync(path.join(root, "js/python-worker.js"), "utf8");
  const start = src.indexOf("const LOGIC_RUNNER = `") + "const LOGIC_RUNNER = `".length;
  const end = src.indexOf("`;\n", start);
  if (start < 0 || end < 0) throw new Error("LOGIC_RUNNER not found in js/python-worker.js");
  const runner = src.slice(start, end).replace(/\\\\/g, "\\").replace(/\\`/g, "`");
  return `${runner}\n`;
}

if (!skipRun && lessonCodeCount) {
  const script = extractRunner() + `
import json as __json, sys as __sys
__entries = __json.loads(__sys.stdin.read())
__result = {}
for __e in __entries:
    __result[__e["id"]] = _b203_one(__e["code"], {})
print("__RESULT__" + __json.dumps(__result))
`;
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bytelette-content-"));
  const tmp = path.join(tmpDir, "runner.py");
  fs.writeFileSync(tmp, script);
  const entries = tasks.filter((t) => t.runCode).map((t) => ({ id: t.label, code: t.runCode }));
  const out = execFileSync("python3", [tmp], {
    cwd: tmpDir,
    input: JSON.stringify(entries),
    encoding: "utf8",
    maxBuffer: 128 * 1024 * 1024,
    env: { ...process.env, MPLBACKEND: "Agg" },
    timeout: 240000,
  });
  fs.rmSync(tmpDir, { recursive: true, force: true });
  const marker = out.lastIndexOf("__RESULT__");
  if (marker < 0) fail("python content runner produced no result marker");
  else {
    const results = JSON.parse(out.slice(marker + "__RESULT__".length));
    for (const [label, result] of Object.entries(results)) {
      if (result.error) fail(`${label}: lesson demo failed: ${result.error}`);
    }
  }
}

let baseline = { logic: [], content: [] };
try { baseline = { ...baseline, ...JSON.parse(fs.readFileSync(baselinePath, "utf8")) }; } catch {}
if (updateBaseline && !skipRun) {
  baseline.content = [...new Set(errors)].sort();
  fs.writeFileSync(baselinePath, JSON.stringify(baseline, null, 2) + "\n");
}
const known = new Set(baseline.content || []);
const legacy = errors.filter((e) => known.has(e));
const fresh = errors.filter((e) => !known.has(e));
for (const line of fresh.slice(0, 50)) console.error(`error: ${line}`);
if (fresh.length > 50) console.error(`... and ${fresh.length - 50} more errors`);
console.log(`content gate: ${itemCount} tasks checked, ${lessonCodeCount} lesson demos ${skipRun ? "skipped" : "run"}, ${fresh.length} errors, ${legacy.length} known legacy issues`);
if (fresh.length) process.exitCode = 1;
