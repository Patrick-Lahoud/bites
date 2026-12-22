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

// Builds 206-218 (B-053, B-063, B-064, B-065, B-058, B-052, B-084, B-056, B-054, B-055, B-058b, B-059): every shipped file except this worker is in the list,
// so a release check can prove the app works offline after the first visit.
const FILES = [
  "",
  "assets/fonts/gabarito-latin-ext.woff2",
  "assets/fonts/gabarito-latin.woff2",
  "assets/fonts/jetbrains-mono-latin-ext.woff2",
  "assets/fonts/jetbrains-mono-latin.woff2",
  "assets/icons/apple-touch-icon.png",
  "assets/icons/favicon.svg",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/maskable-512.png",
  "assets/og.png",
  "assets/landing/turtle-poster.svg",
  "css/front.css",
  "css/styles.css",
  "css/v2.css",
  "index.html",
  "js/analytics.js",
  "js/anonymise.js",
  "js/api.js",
  "js/app.js",
  "js/auth.js",
  "js/averages.js",
  "js/backtest.js",
  "js/bagwords.js",
  "js/basics.js",
  "js/boot.js",
  "js/brand.js",
  "js/bytelette.js",
  "js/cache.js",
  "js/charts.js",
  "js/classes.js",
  "js/clusters.js",
  "js/config.js",
  "js/confusion.js",
  "js/course-meta.js",
  "js/daily.js",
  "js/data.js",
  "js/dataclasses.js",
  "js/dates.js",
  "js/decorators.js",
  "js/descent.js",
  "js/ensemble.js",
  "js/errors.js",
  "js/eval.js",
  "js/fastnp.js",
  "js/features.js",
  "js/featuretable.js",
  "js/files.js",
  "js/filesjson.js",
  "js/flow.js",
  "js/friends.js",
  "js/generators.js",
  "js/grader.js",
  "js/gradient.js",
  "js/hints.js",
  "js/images.js",
  "js/intermediate.js",
  "js/iterators.js",
  "js/joins.js",
  "js/landing.js",
  "js/lm.js",
  "js/logic-cases.js",
  "js/manyfiles.js",
  "js/ml.js",
  "js/ml2.js",
  "js/modules.js",
  "js/motion.js",
  "js/neighbours.js",
  "js/niche-byte-engine.js",
  "js/niche-byte-tasks.js",
  "js/numbers.js",
  "js/numpy.js",
  "js/objects.js",
  "js/outliers.js",
  "js/pandas.js",
  "js/placement.js",
  "js/plots.js",
  "js/practice.js",
  "js/probability.js",
  "js/projects.js",
  "js/projects10.js",
  "js/projects11.js",
  "js/projects2.js",
  "js/projects3.js",
  "js/projects4.js",
  "js/projects5.js",
  "js/projects6.js",
  "js/projects7.js",
  "js/projects8.js",
  "js/projects9.js",
  "js/python-worker.js",
  "js/python.js",
  "js/question.js",
  "js/realdata.js",
  "js/recursion.js",
  "js/regextext.js",
  "js/regress.js",
  "js/savedmodel.js",
  "js/scaling.js",
  "js/scripts.js",
  "js/session.js",
  "js/shipping.js",
  "js/simulate.js",
  "js/sorting.js",
  "js/sound.js",
  "js/speed.js",
  "js/splits.js",
  "js/statistics.js",
  "js/sync.js",
  "js/tabs/lesson.js",
  "js/tabs/path.js",
  "js/tabs/placement.js",
  "js/tabs/sheet.js",
  "js/tabs/units.js",
  "js/tabs/you.js",
  "js/testing.js",
  "js/text.js",
  "js/threshold.js",
  "js/tour.js",
  "js/trees.js",
  "js/tuning.js",
  "js/unit-meta/anonymise.js",
  "js/unit-meta/apis-json.js",
  "js/unit-meta/averages.js",
  "js/unit-meta/backtest.js",
  "js/unit-meta/bagwords.js",
  "js/unit-meta/basics.js",
  "js/unit-meta/caching-memoizing.js",
  "js/unit-meta/charts.js",
  "js/unit-meta/classes.js",
  "js/unit-meta/clusters.js",
  "js/unit-meta/command-line.js",
  "js/unit-meta/confusion.js",
  "js/unit-meta/data.js",
  "js/unit-meta/dataclasses.js",
  "js/unit-meta/dates.js",
  "js/unit-meta/decorators.js",
  "js/unit-meta/descent.js",
  "js/unit-meta/ensemble.js",
  "js/unit-meta/errors.js",
  "js/unit-meta/fast-numpy.js",
  "js/unit-meta/features-preparation.js",
  "js/unit-meta/featuretable.js",
  "js/unit-meta/files-and-json-deeper.js",
  "js/unit-meta/files.js",
  "js/unit-meta/generators.js",
  "js/unit-meta/gradient.js",
  "js/unit-meta/images-as-numbers.js",
  "js/unit-meta/intermediate.js",
  "js/unit-meta/iterators.js",
  "js/unit-meta/joins.js",
  "js/unit-meta/judging-model.js",
  "js/unit-meta/lm.js",
  "js/unit-meta/many-files.js",
  "js/unit-meta/ml.js",
  "js/unit-meta/modules.js",
  "js/unit-meta/more-ml.js",
  "js/unit-meta/neighbours.js",
  "js/unit-meta/numbers.js",
  "js/unit-meta/numpy.js",
  "js/unit-meta/objects.js",
  "js/unit-meta/outliers.js",
  "js/unit-meta/pandas.js",
  "js/unit-meta/plots-explain.js",
  "js/unit-meta/practice.js",
  "js/unit-meta/probability.js",
  "js/unit-meta/projects-eight.js",
  "js/unit-meta/projects-eleven.js",
  "js/unit-meta/projects-five.js",
  "js/unit-meta/projects-four.js",
  "js/unit-meta/projects-nine.js",
  "js/unit-meta/projects-seven.js",
  "js/unit-meta/projects-six.js",
  "js/unit-meta/projects-ten.js",
  "js/unit-meta/projects-three.js",
  "js/unit-meta/projects-two.js",
  "js/unit-meta/projects.js",
  "js/unit-meta/real-data.js",
  "js/unit-meta/recursion.js",
  "js/unit-meta/regex-text.js",
  "js/unit-meta/regress.js",
  "js/unit-meta/savedmodel.js",
  "js/unit-meta/scaling.js",
  "js/unit-meta/shipping.js",
  "js/unit-meta/simulate.js",
  "js/unit-meta/sorting.js",
  "js/unit-meta/speed-of-code.js",
  "js/unit-meta/splits.js",
  "js/unit-meta/statistics.js",
  "js/unit-meta/testing.js",
  "js/unit-meta/text-regex.js",
  "js/unit-meta/threshold.js",
  "js/unit-meta/trees.js",
  "js/unit-meta/tuning.js",
  "js/unit-meta/type-hints.js",
  "js/unit-meta/vector-search.js",
  "js/unit-meta/weights.js",
  "js/unit-meta/words.js",
  "js/units-details.js",
  "js/units.js",
  "js/vector.js",
  "js/weekly-sync.js",
  "js/weekly.js",
  "js/weights.js",
  "js/words.js",
  "manifest.webmanifest",
  "privacy.html",
  "recap-task.json",
  "robots.txt",
  "sitemap.xml",
  "terms.html"
].map(at);

// Icons, fonts and the og image: these never change inside a build.
function isPicture(url) {
  return url.pathname.startsWith(new URL("assets/icons/", ROOT).pathname) || url.pathname.startsWith(new URL("assets/fonts/", ROOT).pathname) || url.pathname === new URL("assets/og.png", ROOT).pathname;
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
  if (event.data && event.data.type === "skip-waiting") {
    self.skipWaiting();
    return;
  }
  // Sign out through the worker. A session revoked by a password reset makes
  // POST /auth/v1/logout return 401 or 403; the page treats that as already
  // signed out, and this keeps the browser from logging it as a page error.
  if (event.data && event.data.type === "bytelette:logout") {
    const port = event.ports && event.ports[0];
    const data = event.data;
    let target = null;
    try {
      const parsed = new URL(String(data.url || ""));
      if (parsed.protocol === "https:" && parsed.hostname.endsWith(".supabase.co") && parsed.pathname === "/auth/v1/logout") {
        target = parsed.href;
      }
    } catch (err) {
      target = null;
    }
    if (!target) {
      if (port) port.postMessage({ ok: false, status: 0, invalid: true });
      return;
    }
    const headers = { apikey: String(data.apikey || ""), "Content-Type": "application/json" };
    if (data.token) headers.Authorization = `Bearer ${data.token}`;
    event.waitUntil(
      fetch(target, { method: "POST", headers, credentials: "omit" })
        .then((res) => ({ ok: res.ok, status: res.status }))
        .catch(() => ({ ok: false, status: 0, offline: true }))
        .then((result) => {
          if (port) port.postMessage(result);
        })
    );
  }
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
