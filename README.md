# Bytelette

Short Python lessons for people who never wrote code. A static site: dark, rounded, leaf-green accents, with a small Python runtime that runs in the browser.

This manual covers how to run it, audit it, release it, and what privacy, delete and export do.

## Run it locally

The site is plain HTML, CSS and JavaScript. There is no build step or server code.

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory out/v2-b215
```

Open `http://localhost:3000/`. Replace `v2-b215` with the build folder you want to test.

- The landing page opens signed out. Lessons, Friends, Account and Byte for Byte need an account; Byte for Byte and Friends have a public view.
- Python (Pyodide) is downloaded from jsDelivr the first time the learner runs code. Fonts (Gabarito and JetBrains Mono) are served from `assets/fonts/` in the site files; no Google Fonts request is made. The rest of the site works offline after the first visit through `sw.js`.
- Account calls use the Supabase URL and publishable key in `js/config.js`. Never put a service key or secret in site files.

## Project layout

- `out/v2-b2XX/`: a deploy-ready site folder. Each build is copied from the one before it.
- `out/bytelette-build2XX/`: the packaged folder for a release, plus its `.tar.gz`.
- `js/brand.js`: `APP_BUILD`, the build number in the footer. Every import and asset tag uses `?v=<APP_BUILD>`.
- `js/landing.js`, `js/app.js`, `js/flow.js`, `js/tabs/*.js`: page shells and screens.
- `js/sound.js`, `js/motion.js`, `js/tour.js`: procedural Web Audio cues (no audio files) with saved mute and volume (`prefs.sound`, `prefs.volume`, B-056), canvas/confetti motion, three-step first-run tour (B-055).
- `js/consent.js`: visit count consent banner and settings; the analytics module loads only after "Allow visit counts". Do Not Track is an automatic no.
- `privacy.html`, `terms.html`: public privacy notice and terms, linked in both footers and Account.
- `js/niche-byte-tasks.js`, `js/daily.js`: Byte for Byte task bank and daily game. The daily task comes only from the learner's local calendar date (`localDateKey` → `taskForDate` / `taskForKey`), not chance: the same date gives the same task on reload, on another device and in any time zone, and the task resets at local midnight (B-054, proved by `tools/check-daily.mjs`).
- `js/grader.js`: output, require-rule and hidden-logic grading (hardened in build 212, B-052).
- `js/course-meta.js`: unit catalog, content loaders and `logicCasesFor` (category id first, then the content module name; build 213, B-084).
- `js/logic-cases.js`: generated hidden logic checks (do not edit by hand; in builds 212-214 the content job owns this file).
- Sound: `js/sound.js` makes every cue in code (sine/triangle Web Audio, no audio files) and scales it by `prefs.volume` (0-100, default 70) after `prefs.sound` (mute wins). Account has the mute switch, a volume slider and a Preview button. Signed-out pages stay silent. Reduced motion plays one soft note per cue. Build 214 (B-056) shortens and softens the cue set and adds a gentle low-pass and master bus.
- `sw.js`: service worker. `FILES` lists every shipped file except `sw.js`.
- `tools/`: committed to the repo since build 214. `tools/check-logic.mjs` and `tools/check-content.mjs` are the plain content gates from main (`tools/legacy-issues.json` holds their legacy baseline); the full release suite is `tools/check-logic-specs.mjs`, `tools/check-content-full.mjs`, `tools/check-daily.mjs`, `tools/audit-lessons.mjs` and `tools/check-release.mjs`, with the specs, Python runners and `tools/content-baseline.json`. `tools/README.md` lists the commands.
- `supabase/migrations/`: SQL migrations for the database and server functions.
- `plans/`: backlog and status (not part of the site source on GitHub).

## Audit it

Run these gates before packaging. A build is ready when all pass.

### 1. Logic grading gate

```sh
node tools/check-logic-specs.mjs
```

This scans every unit task, placement task and Byte for Byte task. It runs good and bad Python models with real `python3`, checks hidden alternative inputs, and catches output cheats (hardcoded prints, copied expected text, stub functions). It writes `js/logic-cases.js`, `tools/logic-coverage.json` and `tools/logic-coverage.md`.

Current baseline (build 215): 1794/1794 unit logic specs verified, 7164/7164 unit cheat models caught, 16/16 placement specs verified, 64/64 placement cheat models caught, 0 problems. Fixed-print tasks stay output-only with a recorded reason.

In builds 212-215 the content job owns `js/logic-cases.js`, so run the full checker with `--no-write` unless you changed the specs yourself: it verifies the specs without rewriting the bank's hidden cases. The headless lesson audit below covers every logic-checked item in the bank.

A full run takes about three minutes. For a fast check of one or more units:

```sh
node tools/check-logic-specs.mjs --only=basics,numbers
```

The full run writes scratch files in the repo root; remove them before packaging. (The committed `tools/check-logic.mjs` is also main's plain content gate; it checks `js/logic-cases.js` keys and inputs with the `tools/legacy-issues.json` baseline.)

### 2. Headless lesson audit

```sh
node tools/audit-lessons.mjs out/v2-b215
```

This drives the real grading engine from the site folder: `js/grader.js` and the Python `WRAPPER` and `LOGIC_RUNNER` taken straight from `js/python-worker.js`, run in real `python3`. For every logic-checked item (unit items in `js/logic-cases.js` and placement tasks in `PLACEMENT_LOGIC`) it runs two seeded tests:

- a wrong-output answer must fail the output check;
- a right-output cheat (hardcoded print, copied expected text or a stub function) must give the right default output and still fail overall.

Options: `--seed=<n>` (default 212, the runs are reproducible), `--workers=<n>`, `--json`. Verdict bands: `logic` (the cheat passed output and the require rule and hidden logic caught it), `rule` (the cheat gave the right output and the require rule caught it), `fail` (anything uncaught or malformed). It also runs 8 grader hardening self-tests: missing item or rule, stateful regex, missing expected output, malformed logic case, empty has/lacks needle, missing worker result and empty expected output. Since build 213 (B-084) it also runs the real `logicCasesFor` lookup from `js/course-meta.js` for every category id, prints a count for every unit, and fails if any category id resolves to no hidden cases, any unit logic key is unreachable, or any placement logic key is unreached. Exit 1 on any failure.

Current baseline (build 215): 2461/2461 logic-checked items (2445 unit + 16 placement), wrong-output rejected 2461/2461, right-output cheat rejected 2461/2461, bands logic 27 / rule 2434 / fail 0, grader self-test 8/8, lookup 77/77 category ids (26 units use module-name keys, 2441/2441 unit logic items, placement 16/16), about 10-20 s with 4 workers. It also runs inside the release gate.

### 3. Release gate

```sh
node tools/check-release.mjs out/v2-b215
```

Pass `--no-audit` to skip the headless lesson audit for a quick static check.

It fails with exit code 1 when:

- `APP_BUILD` in `js/brand.js` and any `?v=` tag in a shipped file are out of step;
- a shipped file is missing from `FILES` in `sw.js` (or `FILES` names a file that is not shipped);
- an internal link, script source, module import or CSS `url()` points to a missing file, including links in both footers, Account, `privacy.html` and `terms.html`;
- `privacy.html` or `terms.html` is missing, or a legal page or footer misses the contact email, last-updated date or required links;
- a Google Fonts request is found, or the Gabarito/JetBrains Mono `@font-face` rules or self-hosted woff2 files are missing;
- visit counts could load before consent (a direct analytics import or visit row endpoint outside `js/analytics.js` / `js/consent.js`), the banner buttons or no-cookies line are missing, or the consent settings are missing from Account or `privacy.html`;
- any shipped JS writes `document.cookie`;
- a secret is found: a Supabase secret or service role key, a JWT, a provider API token, a private key, or a hardcoded password/secret/token in the app shell;
- the headless lesson audit (B-052) fails: any logic-checked item accepts a seeded wrong output, a seeded right-output cheat passes, a logic case is malformed, a grader hardening self-test fails, or the B-084 lookup check finds a category id with no hidden cases or an unreachable logic key.

With no folder argument it checks the newest `out/v2-b<number>` folder.

### 4. Content and browser checks

```sh
node tools/check-content.mjs
node tools/check-content-full.mjs
node tools/check-daily.mjs
```

`check-content` (main's plain gate, with `tools/legacy-issues.json` baseline) runs every lesson demo in real Python and checks markup and output; it passes with 0 errors and records the legacy issues. `check-content-full` is the older full checker whose recorded build baseline is compared against clean main (it reports the same baseline failures on both). `check-daily` checks the Byte for Byte task bank, scoring and the B-054 deterministic-daily proof: all 60 days at 7 times of day, repeated calls, a fresh module import, local-midnight reset and child Node processes in 7 time zones (UTC, America/Toronto, Europe/London, Asia/Kolkata, Asia/Tokyo, Pacific/Honolulu, Pacific/Kiritimati) all give the same task for the same local date; it also checks `js/daily.js` picks with `taskForDate(now)` and not `Math.random`.

Then test the changed screens in a real browser at **390x844** (phone) and **1440x900** (desktop). Check:
- no horizontal overflow, buttons reachable, v2 dark/rounded/leaf look, no all-caps mini headings;
- first-run tour (B-055) waits for real actions — finish the first slide, answer the first challenge, open the reference sheet — with no Next button, a big Skip tour button, Escape to skip, and Account → Replay the tour restarts at step 1; a returning learner sees no card, an old v1 tour record counts as done, and the card fits 390px and keyboard use;
- sound plays on actions, respects the Account sound switch and saved volume, and never blocks; Preview plays at the saved level only when sound is on; the sound switch, sheet tabs and other switches or toggles play exactly one cue per click;
- reference sheet new entries land at the top of their tab, and every entry has a plain readable line and text (no empty, single-character or raw-symbol entries);
- no analytics request and no analytics tab id before consent; Allow, No thanks and Do Not Track behave as expected; the banner does not cover the phone Run button or bottom dock;
- `document.cookie` is empty and no site cookie appears in the browser list, signed out and signed in;
- no Google Fonts request is made and both self-hosted fonts load;
- the app footer says "One bite at a time." and no page claims a lesson-per-day limit;
- sign out clears the local session quietly on 204, 401 and 403 (a revoked token);
- logic grading still passes for any task you touched; the headless lesson audit passes on every logic-checked item and every category id resolves to its hidden cases.

## Release it

1. **Copy the last build.** Copy `out/v2-b<last>` to `out/v2-b<next>`. Do not edit the live build folder.
2. **Bump the build number.** Set `APP_BUILD = "<next>"` in `js/brand.js`. Replace every `?v=<last>` in the new folder with `?v=<next>`; also check for stale older values with `grep -rhoE '\?v=[0-9]+' out/v2-b<next> | sort | uniq -c`. The release gate catches any mismatch.
3. **Update the bank and logic checks** if tasks changed. Run `node tools/check-logic-specs.mjs` when you own the specs; when the content job owns `js/logic-cases.js`, run `node tools/check-logic-specs.mjs --no-write` and keep the bank's hidden cases. Also run the plain content gates `node tools/check-logic.mjs` and `node tools/check-content.mjs`.
4. **Run all gates.** `node tools/check-logic-specs.mjs` (or `--no-write`), `node tools/check-logic.mjs`, `node tools/check-content.mjs`, `node tools/check-release.mjs out/v2-b<next>` (includes the headless lesson audit; `--no-audit` skips it), `node tools/check-content-full.mjs` (compare baseline with clean main) and `node tools/check-daily.mjs` must pass.
5. **Browser test** the new features at 390x844 and 1440x900. Take screenshots of new UI when useful.
6. **Update the records.** Add the build to `out/FIX-REPORT.md`, mark the closed items in `plans/backlog.md` and `plans/backlog.json`.
7. **Package.** Build `out/bytelette-build<next>/` with the site files, the updated `plans/` folder and this manual. Make `out/bytelette-build<next>.tar.gz` with a single top-level `bytelette-build<next>/` folder. Record the MD5 and test that the upload link returns the same bytes and checksum.
8. **Apply database changes.** If `supabase/migrations/` gained a file for this build, run it once in the Supabase SQL editor (or with `supabase db push`) before learners use the feature.
9. **Deploy the site folder** (for example to Surge). Deploy is a separate, manual step. After deploy, open the live site and check the footer build number and Privacy/Terms links, a lesson, sound, the reference sheet, Byte for Byte, Account, the visit count banner and settings, and both legal pages.
10. **Commit to GitHub.** Keep `plans/`, `.env` and secrets out of the repository. The site source lives at the repo root of `Patrick-Lahoud/bites`.

## Privacy, delete and export

The public notice is `privacy.html` and the terms are `terms.html`. Both are linked from the landing footer, the signed-in app footer and Account. Keep them true when the data flow changes.

Bytelette sets no cookies at all. Keep it that way: do not add `document.cookie` writes or third-party scripts that set cookies. Visit counts are gated by `js/consent.js`; no visit request and no `bytelette.analytics.sid.v1` tab id may happen before the visitor chooses "Allow visit counts". Do Not Track is an automatic no. The choice lives in `bytelette.analytics.consent.v1` and can be changed in Account or on `privacy.html`.

### What is stored

- **On the device:** the sign-in session in `localStorage` (account id, email, name, Supabase tokens; never the password), progress under `bytelette.v2` (lessons, streak, days, drafts, placement, daily history, activity, sound preference and volume), the visit count choice (`bytelette.analytics.consent.v1`), small helpers (lesson position, sign-in progress, tour record), and the analytics tab id (`bytelette.analytics.sid.v1`) only after consent.
- **In Supabase:** Auth users (email, display name, hashed password); `public.progress` (progress copy and name); `public.daily_scores`; `public.profiles` (username, friend code, streak, last active); `public.friend_requests`, `public.friendships`, `public.weekly_xp`, `public.friend_quests`, `public.weekly_results`.
- **Visit counts (consent only):** `public.visits` and `public.click_events` hold path, referrer hostname, UTM tags, a random per-tab id, device class and outbound host. No IP, email, user id or cookies; Do Not Track is an automatic no. Visit rows are kept for 12 months, then deleted.
- **Third parties:** Supabase (database and sign-in; project database in Boardman, Oregon, United States), Surge (static host) and jsDelivr (Pyodide runtime) receive normal request details. Fonts are self-hosted; no Google Fonts request. Python code runs in the browser. Bytelette sells no data, shows no ads and sends no marketing email. Contact: Patrick Lahoud, Ontario, Canada, server.scripting.connect@gmail.com.

Row level security limits each account's rows to that account and, for public friend fields, accepted friends. The browser uses only the publishable key in `js/config.js`.

### Sign out

Account → **Sign out** clears the local session and recovery keys on the device first, so sign out works offline. The browser then sends `POST /auth/v1/logout` through `sw.js` (a service worker message) instead of a page `fetch`. A 204 ends the server session. A 401 or 403 means the token was already revoked (for example by a password reset): treat it as already signed out. The service worker keeps that response out of the page console, so a revoked session signs out with no failed-resource error.

### Delete my account

Account → **Delete my account** opens a confirm step ("Delete forever" / "Cancel"). On confirm, the browser calls the Supabase RPC `delete_own_account` (defined in `supabase/migrations/20261220000000_delete_account.sql`) with the learner's access token. The function runs as its owner (`security definer`) and acts only on `auth.uid()`:

1. deletes the learner's row in `public.progress`;
2. deletes the learner's row in `auth.users`, which cascades `daily_scores`, `profiles`, `friend_requests`, `friendships`, `weekly_xp`, `friend_quests` and `weekly_results` (`on delete cascade`).

The browser never holds a service key. If the migration has not been applied, the RPC is missing and Account shows "Account deletion is not switched on yet. Nothing was deleted." and keeps the account and local data intact. On success, the app signs out, removes every `bytelette.*` key from local and session storage, and returns to the landing page.

### Export my progress

Account → **Export my progress** builds a JSON file on the device from the local progress copy and downloads it as `bytelette-progress-YYYY-MM-DD.json`. It contains `app`, `build`, `exportedAt`, `account` (name and email) and `progress` (completed lessons, streak, days, drafts, placement, daily history, activity, sound preference and volume). It makes no network call and never includes a password or token.

## Niche Byte scoring note

Niche Byte hidden tests and approach weights are in `js/niche-byte-tasks.js`, which is sent to the browser so the game works offline. If the game grows, move the tests and scoring to a server so players cannot read the answers.
