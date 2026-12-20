# Bytelette

Short Python lessons for people who never wrote code. A static site: dark, rounded, leaf-green accents, with a small Python runtime that runs in the browser.

This manual covers how to run it, run the audits and gates, cut a release, handle privacy and data deletion, and where the secrets live.

## Run it locally

The site is plain HTML, CSS and JavaScript. There is no build step or server code.

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory out/v2-b216
```

Open `http://localhost:3000/`. Replace `v2-b216` with the build folder you want to test.

- The landing page opens signed out. Lessons, Friends, Account and Byte for Byte need an account; Byte for Byte and Friends have a public view.
- Python (Pyodide) is downloaded from jsDelivr the first time the learner runs code. Fonts (Gabarito and JetBrains Mono) are served from `assets/fonts/` in the site files; no Google Fonts request is made. The rest of the site works offline after the first visit through `sw.js`.
- Account calls use the public Supabase URL and publishable key in `js/config.js`. Never put a service key or secret in site files.

## Project layout

- `out/v2-b216/`: a deploy-ready site folder. Each build is copied from the one before it.
- `out/bytelette-build216/`: the packaged release folder (shipped site + `README.md` + `plans/`), plus its `.tar.gz`.
- `js/brand.js`: `APP_NAME`, `APP_BUILD`, `APP_DESCRIPTION` and the logo SVG. Every import and asset tag uses `?v=<APP_BUILD>`.
- `js/boot.js`, `js/app.js`, `js/landing.js`, `js/flow.js`, `js/friends.js`, `js/daily.js`, `js/tabs/*.js`: page shells and screens.
- `js/sound.js`, `js/motion.js`, `js/tour.js`: procedural Web Audio cues (no audio files) with saved mute and volume, canvas/confetti motion, and the three-step first-run tour.
- `js/consent.js`, `js/analytics.js`: visit count consent banner and settings. Visit counts load only after "Allow visit counts"; Do Not Track is an automatic no.
- `js/course-meta.js`, `js/grader.js`, `js/sound.js`: unit catalog and content loaders, grading, sound.
- `js/*.js` unit modules and `js/logic-cases.js`: lesson content and hidden logic checks. The content job owns these files; keep them byte-identical to main unless you are changing content.
- `css/styles.css`: design tokens in `:root` (`--bg`, `--panel`, `--ink`, `--accent`, `--leaf`, `--bad`, `--brand-*` and the rest). Shell JavaScript, canvas drawing and the logo SVG read these tokens instead of hardcoded hex values.
- `sw.js`: service worker. `FILES` lists every shipped file except `sw.js`.
- `privacy.html`, `terms.html`: public privacy notice and terms, linked in both footers and Account.
- `tools/`: the gates and helpers. `tools/README.md` lists the commands and options. `tools/` is not shipped in the site folder.
- `supabase/migrations/`: SQL migrations for the database and server functions.
- `plans/`: backlog and status (not part of the site source on GitHub).

## Run the audits and gates

Run these before packaging. A build is ready when all pass. They need Node and `python3` with the packages used by the lessons (numpy, pandas, matplotlib); there are no npm dependencies.

### 1. JavaScript syntax

```sh
for f in $(find js tools -name '*.js' -o -name '*.mjs'); do node --check "$f" || exit 1; done
```

### 2. Logic grading gate

```sh
node tools/check-logic-specs.mjs --no-write
```

This scans every unit task, placement task and Byte for Byte task. It runs good and bad Python models with real `python3`, checks hidden alternative inputs, and catches output cheats (hardcoded prints, copied expected text, stub functions). It writes `js/logic-cases.js`, `tools/logic-coverage.json` and `tools/logic-coverage.md` unless you pass `--no-write`; use `--no-write` because the content job owns `js/logic-cases.js`. A full run takes about three minutes; `--only=basics,numbers` checks chosen units.

Current baseline (build 216): 1794/1794 unit logic specs verified (34 base + 1760 unit files), 7164/7164 unit cheat models caught, 16/16 placement specs verified, 64/64 placement cheat models caught, 60/60 daily tasks checked, 0 problems. Fixed-print and fixed-input tasks stay output-only with a recorded reason.

### 3. Headless lesson audit

```sh
node tools/audit-lessons.mjs out/v2-b216
```

This drives the real grading engine from the site folder: `js/grader.js` and the Python wrapper and logic runner taken from `js/python-worker.js`, run in real `python3`. For every logic-checked item it runs a wrong-output answer (must fail the output check) and a right-output cheat (hardcoded print, copied expected text or stub function; must still fail overall). It also runs 8 grader hardening self-tests and checks the `logicCasesFor` lookup from `js/course-meta.js` for every category id.

Current baseline (build 216): 2612/2612 logic-checked items (2596 unit + 16 placement), wrong-output rejected 2612/2612, right-output cheats rejected 2612/2612 (hardcoded print 871, copied text 866, stub 875), bands logic 30 / rule 2582 / fail 0, self-test 8/8, lookup 77/77 category ids (25 units use module-name keys), 2583/2583 unit logic keys reached, placement 16/16; about 6 s.

### 4. Plain content gates

```sh
node tools/check-logic.mjs
node tools/check-content.mjs
node tools/check-daily.mjs
```

- `check-logic` checks every entry in `js/logic-cases.js` and placement logic (keys, cases, named inputs). Current baseline (build 216): 2612 entries, 5027 cases (4098 with `set`, 911 with `call`), 6485 named input keys, 0 errors, 69 known legacy issues, 538 warnings.
- `check-content` checks every item's fields, markup, rules and hidden inputs, and runs every lesson demo in real Python. Current baseline (build 216): 2993 tasks, 2459 lesson demos run, 0 errors, 68 known legacy issues.
- `check-daily` checks the Byte for Byte task bank, scoring and the B-054 deterministic-daily proof: all 60 days at 7 times of day, repeated calls, a fresh module import, local-midnight resets and child Node processes in 7 time zones give the same task for the same local date. Current baseline: PASS 60 tasks, 273 approaches, 385 hidden tests.

`tools/check-content-full.mjs` is an older checker with a recorded baseline; `tools/README.md` explains it.

### 5. Release gate

```sh
node tools/check-release.mjs out/_site216
```

`out/_site216` is the shipped site folder inside the package. Pass `--no-audit` to skip the headless lesson audit for a quick static check; with no folder argument the tool checks the newest `out/v2-b<number>` folder.

It fails with exit code 1 when:

- `APP_BUILD` in `js/brand.js` and any `?v=` tag in a shipped file are out of step;
- a shipped file is missing from `FILES` in `sw.js` (or `FILES` names a file that is not shipped);
- an internal link, script source, module import or CSS `url()` points to a missing file;
- `privacy.html` or `terms.html` is missing, or a legal page or footer misses the contact email, last-updated date or required links;
- a Google Fonts request is found, or the Gabarito/JetBrains Mono `@font-face` rules or self-hosted woff2 files are missing;
- visit counts could load before consent (a direct analytics import or visit row endpoint outside `js/analytics.js` / `js/consent.js`), the banner buttons or no-cookies line are missing, or consent settings are missing from Account or `privacy.html`;
- any shipped JS writes `document.cookie`;
- a secret is found: a Supabase secret or service role key, a JWT, a provider API token, a private key, or a hardcoded password/secret/token in the app shell;
- the headless lesson audit fails.

### 6. Browser and accessibility check

Test the changed screens in a real browser at 390x844 (phone) and 1440x900 (desktop):

- No horizontal overflow, buttons reachable, v2 dark/rounded/leaf look, no all-caps mini headings.
- Keyboard-only: Tab through every control with no mouse; focus is visible on every control (2.4px amber outline on buttons, links, tabs and icon buttons). Escape closes the reference sheet, challenge intro and pass screen and returns focus to the opener. Arrow keys move between tabs, demo tabs and lesson slides; Account sound switch and volume slider work with the keyboard; Delete my account asks to confirm and Escape cancels.
- Labels: every icon-only button and link has an accessible name (`aria-label` or `title`); inputs have labels; the reference sheet is a labelled modal dialog with a focus trap; active navigation marks use `aria-current="page"`.
- Structure: one visible `h1` per page or screen; images have `alt` text (decorative images use `alt=""` inside an `aria-hidden` wrapper); decorative SVGs use `aria-hidden="true"`.
- Contrast: every text and control meets WCAG AA (4.5:1 for normal text, 3:1 for large text and input borders) in every state, including hover, focus, disabled and muted text.
- Check the main flows: landing, path, lesson, challenge, reference sheet, Account and Friends (gate and signed-in dashboard).
- Tour, sound, sheet entries, consent banner, offline reload, footer build number and legal links.

## Cut a release

1. **Pull main first.** Fetch and integrate the latest `origin/main`; the content job pushes at the same time. Keep all content files and `js/logic-cases.js` byte-identical to main unless this release changes content.
2. **Copy the last build.** Copy `out/v2-b<last>` to `out/v2-b<next>`. Do not edit the live build folder.
3. **Bump the build number.** Set `APP_BUILD = "<next>"` in `js/brand.js`. Replace every `?v=<last>` in the new folder with `?v=<next>`; check for stale values with `grep -rhoE '\?v=[0-9]+' out/v2-b<next> | sort | uniq -c`. The release gate catches any mismatch.
4. **Update content and checks** only if the release changes content or specs. Run `tools/check-logic-specs.mjs` when you own the specs; when the content job owns `js/logic-cases.js`, run `tools/check-logic-specs.mjs --no-write`.
5. **Run all gates on the final content** (section above): JS syntax, `check-logic-specs --no-write`, `audit-lessons`, `check-logic`, `check-content`, `check-daily`, and `check-release` on the shipped folder. Do not weaken a gate or baseline to make it pass.
6. **Package.** Build `out/bytelette-build<next>/` with the shipped site files, `README.md` and `plans/`. Make `out/bytelette-build<next>.tar.gz` with a single top-level `bytelette-build<next>/` folder (for example `tar --sort=name --mtime='UTC 2026-12-20' --owner=0 --group=0 --numeric-owner -czf out/bytelette-build<next>.tar.gz -C out bytelette-build<next>`). Record the MD5 and size; upload the tarball and check that the download returns the same bytes and checksum.
7. **Update the records.** Add the build to `out/FIX-REPORT.md` and update `plans/backlog.md` and `plans/backlog.json`.
8. **Apply database changes.** If `supabase/migrations/` gained a file for this build, run it once in the Supabase SQL editor (or with `supabase db push`) before learners use the feature.
9. **Deploy the site folder** (for example to Surge). Deploy is a separate, manual step; do not deploy unless asked. After deploy, open the live site and check the footer build number, Privacy/Terms links, a lesson, sound, the reference sheet, Byte for Byte, Account, the visit count banner and settings, and both legal pages.
10. **Commit to GitHub.** Commit only the site source, docs and tools; keep `plans/`, `.env` and secrets out of the repository. The site source lives at the repo root of `Patrick-Lahoud/bites`.

## Privacy and data deletion

The public notice is `privacy.html` and the terms are `terms.html`. Both are linked from the landing footer, the signed-in app footer and Account. Keep them true when the data flow changes.

Bytelette sets no cookies. Do not add `document.cookie` writes or third-party scripts that set cookies. Visit counts are gated by `js/consent.js`: no visit request and no `bytelette.analytics.sid.v1` tab id may happen before the visitor chooses "Allow visit counts". Do Not Track is an automatic no. The choice lives in `bytelette.analytics.consent.v1` and can be changed in Account or on `privacy.html`.

### What is stored

- **On the device:** the sign-in session in `localStorage` (account id, email, name, Supabase tokens; never the password), progress under `bytelette.v2` (lessons, streak, days, drafts, placement, daily history, activity, sound preference and volume), the visit count choice, small helpers (lesson position, sign-in progress, tour record), and the analytics tab id only after consent.
- **In Supabase:** Auth users (email, display name, hashed password); `public.progress`; `public.daily_scores`; `public.profiles` (username, friend code, streak, last active); `public.friend_requests`, `public.friendships`, `public.weekly_xp`, `public.friend_quests`, `public.weekly_results`.
- **Visit counts (consent only):** `public.visits` and `public.click_events` hold path, referrer hostname, UTM tags, a random per-tab id, device class and outbound host. No IP, email, user id or cookies. Visit rows are kept for 12 months, then deleted.
- **Third parties:** Supabase (database and sign-in; project database in Boardman, Oregon, United States), Surge (static host) and jsDelivr (Pyodide runtime) receive normal request details. Fonts are self-hosted; no Google Fonts request. Python code runs in the browser. Bytelette sells no data, shows no ads and sends no marketing email.
- Contact: Patrick Lahoud, Ontario, Canada, server.scripting.connect@gmail.com.

Row level security limits each account's rows to that account and, for public friend fields, accepted friends. The browser uses only the publishable key in `js/config.js`.

### Sign out

Account → **Sign out** clears the local session and recovery keys on the device first, so sign out works offline. The browser then sends `POST /auth/v1/logout` through `sw.js` (a service worker message) instead of a page `fetch`. A 204 ends the server session. A 401 or 403 means the token was already revoked (for example by a password reset): treat it as already signed out. The service worker keeps that response out of the page console.

### Delete my account

Account → **Delete my account** opens a confirm step ("Delete forever" / "Cancel"). On confirm, the browser calls the Supabase RPC `delete_own_account` (defined in `supabase/migrations/20261220000000_delete_account.sql`) with the learner's access token. The function runs as its owner (`security definer`) and acts only on `auth.uid()`:

1. deletes the learner's row in `public.progress`;
2. deletes the learner's row in `auth.users`, which cascades `daily_scores`, `profiles`, `friend_requests`, `friendships`, `weekly_xp`, `friend_quests` and `weekly_results` (`on delete cascade`).

The browser never holds a service key. If the migration has not been applied, the RPC is missing and Account shows "Account deletion is not switched on yet. Nothing was deleted." and keeps the account and local data intact. On success, the app signs out, removes every `bytelette.*` key from local and session storage, and returns to the landing page. A learner who cannot sign in can email the contact address from the email on the account to ask for deletion.

### Export my progress

Account → **Export my progress** builds a JSON file on the device from the local progress copy and downloads it as `bytelette-progress-YYYY-MM-DD.json`. It contains `app`, `build`, `exportedAt`, `account` (name and email) and `progress` (completed lessons, streak, days, drafts, placement, daily history, activity, sound preference and volume). It makes no network call and never includes a password or token.

## Where the secrets live

Never write secret values in the site files, this manual, plans, reports, commits or chat.

- **Public by design:** `js/config.js` holds the Supabase project URL and the publishable (public) key. The browser uses only that key; row level security protects each account's rows. This file is shipped in the site folder.
- **Supabase server secrets:** the `service_role` key, JWT secret, database password and SMTP or email provider credentials live in the Supabase dashboard under Project Settings (API and Auth SMTP). They are never put in site files or commits.
- **Deploy and tooling secrets:** deploy keys and provider tokens live in the dashboard that uses them (for example Freebuff under Settings → Project settings → Secrets) or in a local `.env` file that is ignored by git and never committed.
- **Database migrations:** SQL lives in `supabase/migrations/` and is applied once in the Supabase SQL editor (or with `supabase db push`). Migration files contain no secret values.
