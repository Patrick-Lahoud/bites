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
