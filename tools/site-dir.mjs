// Finds the site folder for the gate tools.
// In a release folder the tools live at <root>/tools and the site is the newest
// <root>/out/v2-b<number>. In the GitHub repo the site lives at the repo root.
import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function pickSiteDir(root = ROOT, siteArg = "") {
  if (siteArg) return resolve(root, siteArg);
  const outDir = join(root, "out");
  if (existsSync(outDir)) {
    const builds = readdirSync(outDir)
      .map((name) => {
        const match = /^v2-b(\d+)$/.exec(name);
        return match && statSync(join(outDir, name)).isDirectory() ? { name, n: Number(match[1]) } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.n - a.n);
    if (builds.length) return join(outDir, builds[0].name);
  }
  return existsSync(join(root, "js")) ? root : "";
}
