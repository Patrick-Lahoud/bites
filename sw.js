// Service worker: the network is the truth, the cache is the safety net.
//
// Every page request (html, js, css, json) asks the network first, so a new
// build shows as soon as it is published. The saved copy is used only when the
// network fails, or takes longer than 3 seconds. Icons and the og image never
// change inside a build, so those come from the cache first.
//
// Version 2 can live in its own folder (for example /v2/). Every path below
// is resolved from the worker scope, and the cache name has its own prefix.

// The page registers this file as sw.js?v=<APP_BUILD>, so the cache name changes with each build.
const BUILD = new URL(self.location.href).searchParams.get("v") || "0";
// Version 2 keeps its own cache prefix, so it never touches the live app cache.
const CACHE = `bytelette2-${BUILD}`;
const SLOW = 3000;

// The page is at the root, so every saved file is named from the root too.
const ROOT = self.registration.scope;
const at = (path) => new URL(path, ROOT).href;
const SHELL = at("index.html");

// Shell, landing, sign-in, app core and tab chunks are saved during install,
// so the app opens with no network after first use. Other unit metadata files
// and unit lesson modules are cached by the fetch handler the first time their
// unit opens.
const FILES = [
  "",
  "index.html",
  "manifest.webmanifest",
  "css/styles.css",
  "css/front.css",
  "css/v2.css",
  "js/boot.js",
  "js/brand.js",
  "js/session.js",
  "js/units.js",
  "js/motion.js",
  "js/landing.js",
  "js/python.js",
  "js/python-worker.js",
  "js/flow.js",
  "js/config.js",
  "js/analytics.js",
  "js/auth.js",
  "js/sync.js",
  "js/placement.js",
  "js/weekly.js",
  "js/course-meta.js",
  "js/app.js",
  "js/tabs/path.js",
  "js/tabs/lesson.js",
  "js/tabs/units.js",
  "js/tabs/sheet.js",
  "js/tabs/you.js",
  "js/tabs/placement.js",
  "js/units-details.js",
  "js/unit-meta/basics.js",
  "js/question.js",
  "js/grader.js",
  "js/weekly-sync.js",
  "js/niche-byte-tasks.js",
  "js/niche-byte-engine.js",
  "js/daily.js",
  "js/sound.js",
  "js/logic-cases.js",
  "js/friends.js",
  "js/basics.js",
  "assets/icons/favicon.svg",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/maskable-512.png",
  "assets/icons/apple-touch-icon.png"
].map(at);

// Icons and the og image: these never change inside a build.
function isPicture(url) {
  return url.pathname.startsWith(new URL("assets/icons/", ROOT).pathname) || url.pathname === new URL("assets/og.png", ROOT).pathname;
}

// Save each file on its own, so one slow or missing file cannot stop the install.
async function precache() {
  const cache = await caches.open(CACHE);
  await Promise.all(
    FILES.map(async (url) => {
      try {
        const res = await fetch(url, { cache: "reload" });
        if (res && res.ok) await cache.put(url, res);
      } catch (err) {
        /* try again next time the page loads */
      }
    })
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      await precache();
      // Take over at once, so the old worker cannot keep serving the old page.
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((name) => name.startsWith("bytelette2-") && name !== CACHE).map((name) => caches.delete(name)));
      await self.clients.claim();
      // Tell every open page which build is in charge, so it can reload once.
      const pages = await self.clients.matchAll({ type: "window" });
      pages.forEach((page) => page.postMessage({ type: "bytelette:new-build", build: BUILD }));
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "skip-waiting") self.skipWaiting();
});

function offline(message) {
  return new Response(message, {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}

// Network first. The cache answers only when the network fails or is slow.
async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  const key = request.mode === "navigate" ? SHELL : request;

  const network = fetch(request, { cache: "no-cache" }).then(async (res) => {
    if (res && res.ok) {
      try {
        await cache.put(key, res.clone());
      } catch (err) {
        /* a page we cannot save is still a page we can show */
      }
    }
    return res;
  });

  let slowTimer;
  const slow = new Promise((resolve) => {
    slowTimer = setTimeout(() => resolve(null), SLOW);
  });

  try {
    const first = await Promise.race([network, slow]);
    if (first) return first;
  } catch (err) {
    /* network failed: fall through to the cache */
  } finally {
    clearTimeout(slowTimer);
  }

  const hit = await cache.match(key, { ignoreSearch: true });
  if (hit) return hit;

  try {
    return await network;
  } catch (err) {
    if (request.mode === "navigate") {
      const shell = await cache.match(SHELL, { ignoreSearch: true });
      if (shell) return shell;
    }
    return offline("this file is not saved on the phone yet.");
  }
}

// Pictures only: cache first.
async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;

  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(request, res.clone());
    return res;
  } catch (err) {
    return offline("this picture is not saved on the phone yet.");
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Only the app's own files. The python download and the fonts stay with the browser.
  if (url.origin !== self.location.origin) return;

  event.respondWith(isPicture(url) ? cacheFirst(request) : networkFirst(request));
});
