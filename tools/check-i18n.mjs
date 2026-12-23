#!/usr/bin/env node
// Translation check (B-060). Every visible teaching string and UI string must
// have a French (Canada) entry in js/locale-fr.js. Code, output and Python
// names are not in this list on purpose.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { FR } from "../js/locale-fr.js";

const root = process.cwd();
const load = (f) => import(pathToFileURL(path.join(root, f)).href);
const { CATEGORIES } = await load("js/bytelette.js");
const { TASKS } = await load("js/niche-byte-tasks.js");
const { UNIT_DETAILS } = await load("js/units-details.js");
const { EXPERIENCE_OPTIONS, PLACEMENT_FIRST } = await load("js/placement.js");

const content = new Set();
const add = (s) => { if (typeof s === "string" && s.trim() && /[A-Za-z]{2,}/.test(s)) content.add(s); };
const textFields = ["title", "task", "hint", "intro"];
for (const c of CATEGORIES) {
  add(c.name); add(c.tab);
  for (const it of c.items || []) {
    for (const k of textFields) add(it[k]);
    if (it.ref) { add(it.ref.title); add(it.ref.text); add(it.ref.line); add(it.ref.name); add(it.ref.summary); }
    if (it.lesson) { add(it.lesson.lead); add(it.lesson.tip); for (const s of it.lesson.steps || []) add(s); }
    if (it.require) { add(it.require.message); if (it.require.safe) add(it.require.safe.message); }
    for (const s of it.steps || []) add(s);
  }
}
for (const d of Object.values(UNIT_DETAILS)) { add(d.tagline); add(d.blurb); }
for (const t of TASKS) { add(t.title); add(t.prompt); if (t.other) add(t.other.label); }
for (const o of EXPERIENCE_OPTIONS) { add(o.label); add(o.note); }
for (const p of Object.values(PLACEMENT_FIRST)) { add(p.task); if (p.require) add(p.require.message); }

const ui = JSON.parse(fs.readFileSync(path.join(root, "tools/i18n-ui-source.json"), "utf8"));
const sameAllowed = (s) => !/\s/.test(s) || /[()\[\]{}=;:%\/+*<>"'#_.]/.test(s) || ["Byte for Byte", "functools lru_cache", "csv DictReader", "heapq nlargest", "heapq nsmallest"].includes(s);
const hasFrench = (s) => typeof FR[s] === "string" && FR[s].trim() && (FR[s] !== s || sameAllowed(s));
const missingContent = [...content].filter((s) => !hasFrench(s));
const missingUi = ui.filter((s) => !hasFrench(s));
const bad = [...missingContent.slice(0, 12).map((s) => `content: ${JSON.stringify(s.slice(0, 80))}`), ...missingUi.slice(0, 12).map((s) => `ui: ${JSON.stringify(s.slice(0, 80))}`)];

console.log(`Translation check: ${content.size} content strings + ${ui.length} UI strings; ${Object.keys(FR).length} French entries`);
if (missingContent.length || missingUi.length) {
  console.error(`FAIL: ${missingContent.length} content and ${missingUi.length} UI strings have no French version.`);
  for (const b of bad) console.error("  " + b);
  process.exit(1);
}
console.log("OK: every translatable string has a French version.");
