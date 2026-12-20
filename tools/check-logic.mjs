// Logic-case gate. Plain Node, no dependencies.
// Checks every hidden logic entry for named inputs, hidden cases and task keys.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",").filter(Boolean) || null;
const strict = process.argv.includes("--strict");
const updateBaseline = process.argv.includes("--update-baseline");
const baselinePath = path.join(root, "tools/legacy-issues.json");
const { LOGIC_CASES, PLACEMENT_LOGIC } = await import(pathToFileURL(path.join(root, "js/logic-cases.js")));

const meta = fs.readFileSync(path.join(root, "js/course-meta.js"), "utf8");
const loaders = new Map();
const loaderRe = /"([a-z0-9-]+)": \{ module: "([a-z0-9]+)", load: \(\) => import\("\.\/([a-z0-9]+)\.js\?v=\d+"\)\.then\(\(m\) => m\.([A-Z0-9_]+)\) \}/g;
let match;
while ((match = loaderRe.exec(meta))) {
  loaders.set(match[1], { module: match[2], file: match[3], exportName: match[4] });
}

const itemsByPrefix = new Map();
const errors = [];
const warnings = [];
const warningKinds = new Map();
function warn(kind, message) {
  warningKinds.set(kind, (warningKinds.get(kind) || 0) + 1);
  if (warnings.length < 12) warnings.push(message);
}
function fail(message) {
  errors.push(message);
}

async function loadUnit(id, info) {
  const mod = await import(pathToFileURL(path.join(root, `js/${info.file}.js`)).href);
  const items = new Map(mod[info.exportName].map((item) => [item.id, item]));
  itemsByPrefix.set(info.module, { id, items });
  if (id !== info.module) itemsByPrefix.set(id, { id, items });
}

for (const [id, info] of loaders) {
  if (only && !only.includes(id) && !only.includes(info.module)) continue;
  try {
    await loadUnit(id, info);
  } catch (err) {
    fail(`cannot load unit ${id}: ${err.message}`);
  }
}

let checked = 0;
let casesChecked = 0;
let setCases = 0;
let callCases = 0;
let singleCase = 0;
let setKeysChecked = 0;

for (const [key, entry] of Object.entries(LOGIC_CASES)) {
  const prefix = key.slice(0, key.indexOf(":"));
  if (only && !only.includes(prefix)) continue;
  checked++;
  if (!entry || !Array.isArray(entry.cases) || entry.cases.length === 0) {
    fail(`${key}: missing cases array`);
    continue;
  }
  if (entry.cases.length < 2) {
    singleCase++;
    warn("one-case entries", `${key}: has ${entry.cases.length} case (2 preferred for new specs)`);
  }
  const unit = itemsByPrefix.get(prefix);
  if (!unit) {
    fail(`${key}: key prefix does not match a loaded unit`);
    continue;
  }
  const item = unit.items.get(Number(key.slice(key.indexOf(":") + 1)));
  if (!item) {
    fail(`${key}: no item with this id`);
    continue;
  }
  for (let i = 0; i < entry.cases.length; i++) {
    const c = entry.cases[i];
    casesChecked++;
    if (!c || typeof c !== "object") {
      fail(`${key} case ${i}: not an object`);
      continue;
    }
    if (typeof c.expect !== "string") fail(`${key} case ${i}: missing string expect`);
    if (typeof c.label !== "string" || !c.label.trim()) fail(`${key} case ${i}: missing label`);
    const hasSet = c.set && typeof c.set === "object" && !Array.isArray(c.set) && Object.keys(c.set).length > 0;
    const hasCall = typeof c.call === "string" && c.call.trim().length > 0;
    if (hasSet) setCases++;
    else if (hasCall) callCases++;
    else warn("legacy cases without named input", `${key} case ${i}: has neither set nor call (legacy bare expect)`);
    if (hasSet) {
      for (const name of Object.keys(c.set)) {
        setKeysChecked++;
        if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) fail(`${key} case ${i}: set key ${JSON.stringify(name)} is not an identifier`);
        if (!item.task || !item.task.includes(name)) fail(`${key} case ${i}: set key ${name} is not named in the task`);
      }
    }
  }
  if (item.open && !entry.cases.length) fail(`${key}: open item has no cases`);
}

for (const [key, entry] of Object.entries(PLACEMENT_LOGIC)) {
  if (only) continue;
  checked++;
  if (!entry || !Array.isArray(entry.cases) || entry.cases.length === 0) {
    fail(`placement ${key}: missing cases array`);
    continue;
  }
  for (let i = 0; i < entry.cases.length; i++) {
    const c = entry.cases[i];
    casesChecked++;
    if (!c || typeof c !== "object") { fail(`placement ${key} case ${i}: not an object`); continue; }
    if (typeof c.expect !== "string") fail(`placement ${key} case ${i}: missing string expect`);
    const hasSet = c.set && typeof c.set === "object" && Object.keys(c.set).length > 0;
    const hasCall = typeof c.call === "string" && c.call.trim().length > 0;
    if (!hasSet && !hasCall) fail(`placement ${key} case ${i}: no named input (set or call)`);
  }
}

let baseline = { logic: [], content: [] };
try { baseline = { ...baseline, ...JSON.parse(fs.readFileSync(baselinePath, "utf8")) }; } catch {}
if (updateBaseline) {
  baseline.logic = [...new Set(errors)].sort();
  fs.writeFileSync(baselinePath, JSON.stringify(baseline, null, 2) + "\n");
}
const known = new Set(baseline.logic || []);
const legacy = errors.filter((e) => known.has(e));
const fresh = errors.filter((e) => !known.has(e));
for (const [kind, count] of warningKinds) console.log(`warning: ${kind}: ${count}`);
for (const line of warnings) console.log(`  ${line}`);
for (const line of fresh.slice(0, 40)) console.error(`error: ${line}`);
if (fresh.length > 40) console.error(`... and ${fresh.length - 40} more errors`);
console.log(`logic gate: ${checked} entries, ${casesChecked} cases (${setCases} with set, ${callCases} with call), ${setKeysChecked} named input keys checked, ${fresh.length} errors, ${legacy.length} known legacy issues, ${[...warningKinds.values()].reduce((a, b) => a + b, 0)} warnings`);
if (fresh.length || (strict && (singleCase || warningKinds.size))) process.exitCode = 1;
