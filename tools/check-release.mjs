#!/usr/bin/env node
// Release gate (B-053, B-207). Checks a built site folder before it is packaged:
//  1. APP_BUILD matches every ?v= number in the shipped files.
//  2. The service worker file list (FILES in sw.js) covers every shipped file.
//  3. Every internal link, script source, import and CSS url points to a file,
//     including both footers, Account, privacy.html and terms.html.
//  3b. Legal pages exist, fonts are self-hosted (no Google Fonts request), visit
//     counts load only after consent, and no script writes a cookie.
//  4. No service key, token, private key or hardcoded password is shipped.
//
//  5. Headless lesson audit (B-052): every logic-checked item rejects a
//     seeded wrong-output answer and a seeded right-output cheat, driving the
//     site's own js/grader.js and the Python worker programs in real python3.
//
// Usage: node tools/check-release.mjs [siteDir] [--no-audit]
// With no site folder it checks the newest out/v2-b<number> folder,
// or the repo root when there is no out/ folder.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT, pickSiteDir } from "./site-dir.mjs";

const TEXT_EXT = new Set([".html", ".js", ".mjs", ".css", ".json", ".webmanifest", ".svg", ".txt", ".xml", ".md"]);

function defaultSite() {
  return pickSiteDir(ROOT);
}

const cliArgs = process.argv.slice(2);
const NO_AUDIT = cliArgs.includes("--no-audit");
const siteArg = cliArgs.find((arg) => !arg.startsWith("--")) || defaultSite();
if (!siteArg) {
  console.error("release check failed: no site folder. Run in the repo root or pass out/v2-b<number>.");
  process.exit(1);
}
const SITE = resolve(ROOT, siteArg);
if (!existsSync(SITE) || !statSync(SITE).isDirectory()) {
  console.error(`release check failed: site folder not found: ${siteArg}`);
  process.exit(1);
}

const problems = [];
const fail = (kind, message) => problems.push({ kind, message });

// Files and folders at the repo root that are not part of the shipped site.
const ROOT_SKIP_DIRS = new Set(["tools", "plans", "supabase", "out", "node_modules", ".git", ".github"]);
const ROOT_SKIP_FILES = new Set(["README.md", "CNAME", "content-logic-report.md", ".gitignore"]);

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SITE === ROOT && dir === SITE) {
      if (entry.isDirectory() && ROOT_SKIP_DIRS.has(entry.name)) continue;
      if (entry.isFile() && ROOT_SKIP_FILES.has(entry.name)) continue;
    }
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile()) out.push(relative(SITE, full).split(sep).join("/"));
  }
  return out.sort();
}

const files = walk(SITE);
const textCache = new Map();
function text(rel) {
  if (!textCache.has(rel)) {
    const ext = extname(rel).toLowerCase();
    textCache.set(rel, TEXT_EXT.has(ext) ? readFileSync(join(SITE, rel), "utf8") : "");
  }
  return textCache.get(rel);
}

/* ---------- 1. build number and ?v= ---------- */

const brandRel = "js/brand.js";
let appBuild = "";
if (!files.includes(brandRel)) {
  fail("build", `missing ${brandRel}`);
} else {
  const match = /export\s+const\s+APP_BUILD\s*=\s*["'](\d+)["']/.exec(text(brandRel));
  if (!match) fail("build", `cannot read APP_BUILD from ${brandRel}`);
  else appBuild = match[1];
}

let vCount = 0;
if (appBuild) {
  for (const rel of files) {
    if (!TEXT_EXT.has(extname(rel).toLowerCase())) continue;
    const src = text(rel);
    const re = /[?&]v=(\d+)/g;
    let m;
    while ((m = re.exec(src))) {
      vCount += 1;
      if (m[1] !== appBuild) {
        const line = src.slice(0, m.index).split("\n").length;
        fail("build", `${rel}:${line} has ?v=${m[1]}, expected ?v=${appBuild}`);
      }
    }
  }
  if (!vCount) fail("build", "no ?v= version tags found in shipped files");
  const sw = files.includes("sw.js") ? text("sw.js") : "";
  const swBuildCheck = /const\s+BUILD\s*=/.exec(sw);
  if (!swBuildCheck) fail("build", "sw.js does not read the build query value");
}

/* ---------- 2. service worker file list ---------- */

let swEntries = [];
if (!files.includes("sw.js")) {
  fail("service worker", "missing sw.js");
} else {
  const sw = text("sw.js");
  const block = /const\s+FILES\s*=\s*\[([\s\S]*?)\]\s*\.map\s*\(/.exec(sw);
  if (!block) {
    fail("service worker", "cannot find const FILES = [...] in sw.js");
  } else {
    swEntries = [...block[1].matchAll(/["']([^"']*)["']/g)].map((m) => m[1]);
    const listed = new Set(swEntries.filter((entry) => entry !== ""));
    for (const rel of files) {
      if (rel === "sw.js") continue;
      if (!listed.has(rel)) fail("service worker", `sw.js FILES misses shipped file: ${rel}`);
    }
    for (const entry of listed) {
      const clean = entry.replace(/^\.?\//, "");
      if (!files.includes(clean)) fail("service worker", `sw.js FILES lists a missing file: ${entry}`);
    }
  }
}

/* ---------- 3. internal links ---------- */

let linkCount = 0;

function isExternal(raw) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw) || raw.startsWith("#") || raw.startsWith("?");
}

function checkTarget(raw, sourceRel, line, kind) {
  if (!raw || raw.includes("${") || raw.includes("<%")) return;
  const value = raw.trim();
  if (isExternal(value)) return;
  const clean = value.split("#")[0].split("?")[0];
  if (!clean) return;
  let decoded = clean;
  try {
    decoded = decodeURIComponent(clean);
  } catch {
    /* keep the raw path */
  }
  let target;
  if (decoded.startsWith("/")) {
    target = decoded.replace(/^\/+/, "");
  } else if (kind === "import" || kind === "css") {
    target = join(dirname(sourceRel), decoded).split(sep).join("/");
  } else if (extname(sourceRel).toLowerCase() === ".html") {
    target = join(dirname(sourceRel), decoded).split(sep).join("/");
  } else {
    // Links in JS templates render at the root page (index.html).
    target = decoded;
  }
  target = target.replace(/^\.\//, "");
  if (!target || target.endsWith("/")) target = `${target}index.html`;
  linkCount += 1;
  if (!files.includes(target)) {
    fail("link", `${sourceRel}:${line} ${kind} points to missing file: ${raw}`);
  }
}

function lineAt(src, index) {
  return src.slice(0, index).split("\n").length;
}

for (const rel of files) {
  const ext = extname(rel).toLowerCase();
  if (![".html", ".js", ".css"].includes(ext)) continue;
  const src = text(rel);

  if (ext === ".html") {
    const attrRe = /\b(?:href|src)\s*=\s*["']([^"']+)["']/gi;
    let m;
    while ((m = attrRe.exec(src))) checkTarget(m[1], rel, lineAt(src, m.index), "link");
    const importRe = /(?:from\s+|import\s*\(\s*|import\s+)["']([^"']+)["']/g;
    while ((m = importRe.exec(src))) checkTarget(m[1], rel, lineAt(src, m.index), "import");
  } else if (ext === ".js") {
    const attrRe = /\b(?:href|src)\s*=\s*["']([^"']+)["']/gi;
    let m;
    while ((m = attrRe.exec(src))) checkTarget(m[1], rel, lineAt(src, m.index), "link");
    const importRe = /(?:from\s+|import\s*\(\s*|import\s+)["']([^"']+)["']/g;
    while ((m = importRe.exec(src))) checkTarget(m[1], rel, lineAt(src, m.index), "import");
  } else {
    const urlRe = /url\(\s*["']?([^"')]+)["']?\s*\)/gi;
    let m;
    while ((m = urlRe.exec(src))) checkTarget(m[1], rel, lineAt(src, m.index), "css");
  }
}

/* ---------- 3a. search engine files ---------- */

for (const rel of ["robots.txt", "sitemap.xml"]) {
  if (!files.includes(rel)) fail("search", `missing ${rel} at site root`);
}
if (files.includes("robots.txt")) {
  const robots = text("robots.txt");
  if (/^\s*Disallow\s*:/im.test(robots)) fail("search", "robots.txt has a Disallow line");
  if (!/^\s*User-agent\s*:\s*\*\s*$/im.test(robots)) fail("search", "robots.txt does not allow all crawlers");
  if (!/^\s*Sitemap\s*:\s*https:\/\/bytelette\.surge\.sh\/sitemap\.xml\s*$/im.test(robots)) {
    fail("search", "robots.txt does not point to https://bytelette.surge.sh/sitemap.xml");
  }
}
if (files.includes("sitemap.xml")) {
  const sitemap = text("sitemap.xml");
  if (!/<urlset\b[^>]*xmlns=["']http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9["']/.test(sitemap)) {
    fail("search", "sitemap.xml misses the sitemap urlset");
  }
  if (!sitemap.includes("<loc>https://bytelette.surge.sh/</loc>")) fail("search", "sitemap.xml misses the home page URL");
}

/* ---------- 3b. legal pages, fonts, consent and cookies (build 207) ---------- */

const LEGAL_PAGES = ["privacy.html", "terms.html"];
for (const rel of LEGAL_PAGES) {
  if (!files.includes(rel)) fail("legal", `missing ${rel}`);
}

function footerChunk(rel, re) {
  if (!files.includes(rel)) return "";
  const match = re.exec(text(rel));
  return match ? match[0] : "";
}

function footerHrefs(chunk) {
  return [...chunk.matchAll(/href\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1].split("#")[0].split("?")[0]);
}

const landingFoot = footerChunk("js/landing.js", /<footer class="land-foot">[\s\S]*?<\/footer>/);
const appFoot = footerChunk("index.html", /<footer class="foot">[\s\S]*?<\/footer>/);
for (const [name, chunk] of [["landing footer", landingFoot], ["app footer", appFoot]]) {
  if (!chunk) {
    fail("legal", `cannot find ${name}`);
    continue;
  }
  const hrefs = footerHrefs(chunk);
  for (const target of ["privacy.html", "terms.html"]) {
    if (!hrefs.includes(target)) fail("legal", `${name} does not link to ${target}`);
  }
  for (const href of hrefs) {
    if (!href || isExternal(href)) continue;
    const target = href.replace(/^\.?\//, "");
    if (!files.includes(target)) fail("legal", `${name} links to missing file: ${href}`);
  }
}

for (const rel of LEGAL_PAGES) {
  if (!files.includes(rel)) continue;
  const chunk = footerChunk(rel, /<footer class="privacy-foot">[\s\S]*?<\/footer>/);
  if (!chunk) {
    fail("legal", `${rel} footer is missing`);
    continue;
  }
  const hrefs = footerHrefs(chunk);
  for (const target of ["index.html", "privacy.html", "terms.html"]) {
    if (!hrefs.includes(target)) fail("legal", `${rel} footer does not link to ${target}`);
  }
  for (const href of hrefs) {
    if (!href || isExternal(href)) continue;
    const target = href.replace(/^\.?\//, "");
    if (!files.includes(target)) fail("legal", `${rel} footer links to missing file: ${href}`);
  }
  const html = text(rel);
  if (!/mailto:server\.scripting\.connect@gmail\.com/.test(html)) fail("legal", `${rel} misses the contact email`);
  if (!/Last updated \d{1,2} [A-Z][a-z]+ \d{4}/.test(html)) fail("legal", `${rel} misses the last-updated date`);
}

const youJs = files.includes("js/tabs/you.js") ? text("js/tabs/you.js") : "";
for (const target of ["privacy.html", "terms.html"]) {
  if (!youJs.includes(`href="${target}"`)) fail("legal", `Account does not link to ${target}`);
}

let googleFontHits = 0;
for (const rel of files) {
  if (!TEXT_EXT.has(extname(rel).toLowerCase())) continue;
  const src = text(rel);
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(src)) {
    googleFontHits += 1;
    fail("fonts", `${rel} requests Google Fonts`);
  }
}
const stylesCss = files.includes("css/styles.css") ? text("css/styles.css") : "";
for (const family of ["Gabarito", "JetBrains Mono"]) {
  if (!new RegExp(`font-family:\\s*["']${family}["']`, "i").test(stylesCss)) {
    fail("fonts", `css/styles.css has no @font-face for ${family}`);
  }
}
if (/@font-face[^}]*url\(\s*["']?https?:/i.test(stylesCss)) fail("fonts", "css/styles.css loads a font from the network");
if (!files.some((rel) => rel.startsWith("assets/fonts/") && rel.endsWith(".woff2"))) {
  fail("fonts", "no self-hosted woff2 font files found");
}

const consentJs = files.includes("js/consent.js") ? text("js/consent.js") : "";
if (!consentJs) {
  fail("consent", "missing js/consent.js");
} else {
  if (!consentJs.includes("bytelette.analytics.consent.v1")) fail("consent", "consent choice key not found in js/consent.js");
  if (!/import\(\s*["']\.\/analytics\.js\?v=/.test(consentJs)) fail("consent", "js/consent.js does not lazily import analytics.js");
  if (!/function\s+analyticsAllowed\s*\(/.test(consentJs) || !/function\s+doNotTrack\s*\(/.test(consentJs)) {
    fail("consent", "js/consent.js misses the consent or Do Not Track gate");
  }
  if (!/Allow visit counts/.test(consentJs) || !/No thanks/.test(consentJs)) fail("consent", "consent banner buttons not found");
  if (!/sets no cookies/.test(consentJs)) fail("consent", "consent banner misses the no-cookies line");
}

const analyticsJs = files.includes("js/analytics.js") ? text("js/analytics.js") : "";
if (!analyticsJs) {
  fail("consent", "missing js/analytics.js");
} else {
  if (!/from\s+["']\.\/consent\.js\?v=/.test(analyticsJs)) fail("consent", "js/analytics.js does not import the consent gate");
  if (!/analyticsAllowed\s*\(\s*\)/.test(analyticsJs)) fail("consent", "js/analytics.js does not check analyticsAllowed()");
}

const bootJs = files.includes("js/boot.js") ? text("js/boot.js") : "";
if (!/from\s+["']\.\/consent\.js\?v=/.test(bootJs)) fail("consent", "js/boot.js does not use js/consent.js");
if (/analytics\.js/.test(bootJs)) fail("consent", "js/boot.js references analytics.js directly");
if (!/initConsentBanner/.test(bootJs)) fail("consent", "js/boot.js does not start the consent banner");

for (const rel of files) {
  if (!rel.endsWith(".js")) continue;
  const src = text(rel);
  if (/document\.cookie\s*=/.test(src)) fail("cookies", `${rel} writes a cookie`);
  if (rel === "js/analytics.js" || rel === "js/consent.js" || rel === "sw.js") continue;
  if (/\/rest\/v1\/(?:visits|click_events)\b/.test(src)) {
    fail("consent", `${rel} sends visit rows without the consent gate`);
  }
  if (/from\s+["'][^"']*analytics\.js|import\(\s*["'][^"']*analytics\.js/.test(src)) {
    fail("consent", `${rel} loads analytics.js without the consent gate`);
  }
}

const privacyHtml = files.includes("privacy.html") ? text("privacy.html") : "";
if (!/data-consent-settings/.test(privacyHtml)) fail("consent", "privacy.html misses the visit count settings control");
if (!youJs.includes("data-consent-settings")) fail("consent", "Account misses the visit count settings control");

/* ---------- 4. secrets ---------- */

const HIGH_RISK = [
  { label: "private key", re: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/ },
  { label: "Supabase secret key", re: /\bsb_secret_[A-Za-z0-9_-]{8,}/ },
  { label: "Supabase service role key", re: /\b(?:service_role|SUPABASE_SERVICE_ROLE_KEY|SUPABASE_SERVICE_KEY|service_role_key)\b/i },
  { label: "JWT token", re: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{8,}\b/ },
  {
    label: "provider API token",
    re: /(?:^|[^A-Za-z0-9])(?:sk_live_[A-Za-z0-9]{10,}|sk_test_[A-Za-z0-9]{10,}|sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{20,}|xox[baprs]-[A-Za-z0-9-]{10,})/
  }
];

const SHELL_FILES =
  /^(?:index\.html|privacy\.html|terms\.html|sw\.js|manifest\.webmanifest|css\/[^/]+\.css|js\/(?:config|auth|sync|session|analytics|consent|app|boot|brand|sound|flow|friends|daily)\.js|js\/tabs\/[^/]+\.js)$/;

// Literal secrets in app/config code. Lesson banks hold code examples such as
// secret = "rocket", so this narrower pattern applies to the app shell only.
const SHELL_SECRET =
  /\b(password|passwd|pwd|secret|api[_-]?key|access[_-]?token|refresh[_-]?token|auth[_-]?token|service[_-]?key)\b\s*[:=]\s*(["'`])([^"'`]{6,})\2/gi;

let secretCount = 0;

for (const rel of files) {
  if (!TEXT_EXT.has(extname(rel).toLowerCase())) continue;
  const src = text(rel);
  const lines = src.split("\n");
  lines.forEach((lineText, i) => {
    for (const rule of HIGH_RISK) {
      if (rule.re.test(lineText)) {
        secretCount += 1;
        fail("secret", `${rel}:${i + 1} looks like a ${rule.label}`);
      }
    }
    if (SHELL_FILES.test(rel)) {
      SHELL_SECRET.lastIndex = 0;
      if (SHELL_SECRET.test(lineText)) {
        secretCount += 1;
        fail("secret", `${rel}:${i + 1} has a hardcoded password, secret or token`);
      }
    }
  });
}

/* ---------- 5. headless lesson audit (B-052) ---------- */

let auditSummary = null;
let auditSkipped = "";
if (problems.length) {
  auditSkipped = "skipped because earlier checks failed";
} else if (NO_AUDIT) {
  auditSkipped = "skipped (--no-audit)";
} else {
  try {
    const { auditLessons } = await import("./audit-lessons.mjs");
    auditSummary = await auditLessons(relative(ROOT, SITE) || SITE, { seed: 212 });
    if (auditSummary.problems.length) {
      for (const problem of auditSummary.problems) fail("audit", problem);
    }
  } catch (err) {
    fail("audit", `lesson audit could not run: ${err && err.message ? err.message : err}`);
  }
}

/* ---------- report ---------- */

console.log(`Release check: ${relative(ROOT, SITE) || SITE} (APP_BUILD ${appBuild || "missing"})`);
if (problems.length) {
  for (const problem of problems) console.log(`  FAIL [${problem.kind}] ${problem.message}`);
  console.log(`Release check FAILED: ${problems.length} problem${problems.length === 1 ? "" : "s"}.`);
  process.exit(1);
}
console.log(`  OK build: APP_BUILD ${appBuild}, ${vCount} ?v= tags all match`);
console.log(`  OK service worker: ${swEntries.length - 1} shipped files listed`);
console.log(`  OK links: ${linkCount} internal references resolve`);
console.log(`  OK search: robots.txt allows all crawlers and points to sitemap.xml; sitemap.xml lists the home page`);
console.log(`  OK legal: privacy.html and terms.html, footers and Account links resolve`);
console.log(`  OK fonts: self-hosted Gabarito and JetBrains Mono, ${googleFontHits} Google Fonts requests`);
console.log(`  OK consent: analytics loads only after consent; 0 cookie writes`);
console.log(`  OK secrets: 0 found in ${files.length} shipped files`);
if (auditSummary) {
  const s = auditSummary;
  console.log(
    `  OK audit: ${s.logicItems} logic-checked items (seed ${s.seed}), wrong-output rejected ${s.wrongOutput.ok}/${s.wrongOutput.total}, ` +
      `right-output cheat rejected ${s.rightOutputCheat.ok}/${s.rightOutputCheat.total} ` +
      `(bands: logic ${s.bands.logic}, rule ${s.bands.rule}, fail ${s.bands.fail}), ` +
      `grader self-test ${s.graderSelfTest.passed}/${s.graderSelfTest.total}, ${(s.elapsedMs / 1000).toFixed(1)} s`
  );
  console.log(
    `  OK audit lookup: ${s.lookup.categoriesResolved}/${s.lookup.categories.length} category ids resolve ` +
      `(${s.lookup.fallbackUnits} use module-name keys), ${s.lookup.keysReached}/${s.lookup.keysTotal} unit logic keys, ` +
      `placement ${s.lookup.placement.resolved}/${s.lookup.placement.total} keys`
  );
} else if (auditSkipped) {
  console.log(`  SKIP audit: ${auditSkipped}`);
}
