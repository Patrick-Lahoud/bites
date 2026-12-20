# Content gates

Two plain Node gates. They need Node and `python3` with the packages used by the lessons (numpy, pandas, matplotlib). They have no npm dependencies.

Run from the repo root:

```sh
node tools/check-logic.mjs
node tools/check-content.mjs
```

Limit to units with `--only`:

```sh
node tools/check-logic.mjs --only=manyfiles,projects9,averages
node tools/check-content.mjs --only=manyfiles
```

## `check-logic.mjs`

Checks every unit entry in `js/logic-cases.js` and every placement entry:

- the key points to an item in the loaded unit;
- every case has an `expect` string and a label;
- every case has a named input: a non-empty `set` object or a non-empty `call`;
- every `set` key is a valid name and appears in that item's task.

It reports warnings for legacy entries with only one case and legacy bare `expect` cases. Use `--strict` to make warnings fail.

## `check-content.mjs`

Checks every item in every loaded unit:

- id, kind, title, task, expected and kind fields are valid;
- open items have an empty expected and fixed items have a non-empty expected;
- task markup tokens are balanced and have valid prefixes;
- require rules are valid, non-empty and not stateful;
- hidden case `set` keys appear in the matching task.

It also runs every lesson demo (`item.lesson.code`) in real `python3` and fails on a Python error. Challenge and exit items without a lesson demo are checked statically only. Use `--no-run` for a fast static check.

## Legacy issues baseline

`tools/legacy-issues.json` records old issues already present before these gates were added. The gates report them as known legacy issues and fail only on new errors. After fixing old content, run a gate with `--update-baseline` to shrink the list. Do not use `--update-baseline` to hide new errors.


## Full release tools

These extra tools drive the same content gates plus the release checks. They need only Node and `python3`. From the repo root the site lives at the root; in a release workspace the tools pick the newest `out/v2-b<number>` folder, or you can pass a site folder.

```sh
# Full logic-spec verifier (writes js/logic-cases.js and coverage unless --no-write).
node tools/check-logic-specs.mjs
node tools/check-logic-specs.mjs --no-write
node tools/check-logic-specs.mjs --only=basics,numbers

# Full content checker (markup, demos and the recorded baseline).
node tools/check-content-full.mjs
node tools/check-content-full.mjs --units=1,2 --no-python

# Byte for Byte task bank and deterministic-daily proof (B-054).
node tools/check-daily.mjs

# Headless lesson audit (real grader, real worker Python, seeded cheats).
node tools/audit-lessons.mjs
node tools/audit-lessons.mjs --seed=212 --workers=4 --json

# Release gate (static checks + headless audit).
node tools/check-release.mjs
node tools/check-release.mjs out/v2-b215
node tools/check-release.mjs --no-audit
```
