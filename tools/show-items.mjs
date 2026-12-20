#!/usr/bin/env node
// Print bank items of build 204 in plain text.
//
//   node tools/show-items.mjs api 33 34      two items of one unit, full
//   node tools/show-items.mjs --unit api     every item of the unit, compact
//   node tools/show-items.mjs --list         units and item counts

import { readFileSync, readdirSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT, pickSiteDir } from "./site-dir.mjs";

export const JS = join(pickSiteDir(ROOT), "js");

export function plainTask(text) {
  return String(text ?? "")
    .replace(/\{\{(v|n|fn|s|out):([\s\S]*?)\}\}/g, (_, kind, raw) => {
      if (kind === "out") return "OUT[" + raw.replace(/\\n/g, " | ") + "]";
      if (kind === "v") return "«" + raw + "»";
      if (kind === "n") return "#" + raw + "#";
      return raw;
    })
    .replace(/\s+/g, " ")
    .trim();
}

export function unitFiles() {
  return readdirSync(JS)
    .filter((f) => f.endsWith(".js"))
    .filter((f) => !/^(app|auth|analytics|averages|backtest|boot|brand|cache\.js|config|daily|flow|friends|grader|landing|logic-cases|motion|niche-byte|placement|python|question|session|sound|sync|units|weekly)/.test(f) || true)
    .sort();
}

export async function loadUnit(unit) {
  const mod = await import(pathToFileURL(join(JS, unit + ".js")).href);
  const key = Object.keys(mod).find((k) => k.endsWith("_ITEMS"));
  return mod[key] || [];
}

if (process.argv[1] && basename(process.argv[1]) === "show-items.mjs") {
  const args = process.argv.slice(2);
  if (args[0] === "--list") {
    const rows = [];
    for (const f of readdirSync(JS).filter((f) => f.endsWith(".js")).sort()) {
      const src = readFileSync(join(JS, f), "utf8");
      if (!/export const \w+_ITEMS = \[/.test(src)) continue;
      const unit = basename(f, ".js");
      const items = await loadUnit(unit);
      rows.push(`${unit} (${items.length})`);
    }
    console.log(rows.join("\n"));
  } else if (args[0] === "--unit") {
    const unit = args[1];
    const items = await loadUnit(unit);
    for (const it of items) {
      console.log(`${unit}:${it.id} [${it.kind}]${it.open ? " OPEN" : ""} ${it.title ? JSON.stringify(it.title) : ""}`);
      console.log("  T: " + plainTask(it.task).slice(0, 400));
      console.log("  E: " + JSON.stringify(it.expected).slice(0, 200));
      console.log("  R: " + (it.require ? String(it.require.re) : "-"));
    }
  } else {
    const unit = args[0];
    const items = await loadUnit(unit);
    const ids = args.slice(1).map(Number);
    const list = ids.length ? ids.map((id) => items.find((x) => x.id === id)).filter(Boolean) : items;
    for (const it of list) {
      console.log(`\n===== ${unit}:${it.id} [${it.kind}] open=${!!it.open} title=${JSON.stringify(it.title)}`);
      console.log("TASK: " + plainTask(it.task));
      console.log("EXPECTED: " + JSON.stringify(it.expected));
      console.log("REQUIRE: " + (it.require ? String(it.require.re) + " | " + it.require.message : "none"));
      console.log("HINT: " + plainTask(it.hint || "").slice(0, 300));
      if (it.ref) console.log("REF: " + plainTask(it.ref.code || "").slice(0, 300));
      if (it.lesson) console.log("LESSON: " + plainTask((it.lesson.steps || []).join(" ; ")).slice(0, 300));
    }
  }
}
