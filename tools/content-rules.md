# Build 137 content rewrite rules

Apply these rules to **every item** in your assigned units: every lesson, every
challenge and the exit ticket. Do not sample. Do not add, remove or reorder
items. Keep ids, kinds, counts, titles, intros and reference entries identical.

## The 9 rules

1. **Bold question:** the renderer already makes it bold. Write the ask as one
   clear, direct sentence or two. Remove hint-like filler ("Remember that...",
   "Hint:", "Think about...", "Try using..."). State plainly what to do.
2. **Colour-code the parts:** use explicit markup for every code part:
   - `{{v:name}}` a variable
   - `{{n:42}}` a number
   - `{{fn:print}}` a function or method (for a method, `{{fn:df.head}}`)
   - `{{s:"text"}}` a string in code
   - `{{out:exact output line}}` an exact required output line
   Exact output lines go in `{{out:...}}` pills, never buried in prose.
   For multiple lines use `\n` inside the tag: `{{out:one\ntwo}}`.
   If an output line ends in `}`, put one space before the closing `}}`
   (for example `{{out:{'a': 1} }}`); the checker trims that trailing space.
   Plain digits, double quotes, backticks, or `name(` outside markup fail.
3. **True in real Python:** every lesson demo must run and print its stored
   `lesson.output` exactly. The checker runs every lesson demo in real
   python3. Fix `lesson.code` or `lesson.output` only when needed. Never use
   `input()` anywhere (the browser cannot type into a running program).
   Intentional error demos (stored output starts with `Traceback`) are accepted
   only when the demo raises the same final error line at the same line number.
4. **Only the lesson's own concept:** use syntax and ideas taught up to that
   item. No bleeding ahead. Small non-redundant steps.
5. **Fresh lesson tasks and harder challenges:** a lesson task is a fresh short
   exercise, not a copy of the demo. Challenges must differ from every lesson
   task/example in the unit and be slightly harder, optionally combining the
   last few lessons. Exit tickets are the unit's culminating task (projects use
   the unit's projects). Never introduce a new concept.
6. **Open-ended tasks:** if any sensible personal answer is accepted (favourite
   food, a line about your day, your own choice), set `open: true` and
   `expected: ""`, keep a valid `require` (usually `/print\s*\(/`), and include
   at least one markup entity. Do not mark strict tasks open. Any prompt using
   "your own", "your favourite", "about your day" phrasing must be open.
   Keep strict tasks strict.
7. **Canonical expected output:** `expected` must be lowercase, with each line
   trimmed, internal runs of spaces/tabs collapsed to one space, and no outer
   blank lines. Every strict task's `{{out:...}}` tags, in order, joined by
   newlines, must equal `expected` exactly. `lesson.output` is different: it is
   the exact real Python output (case and spacing preserved).
8. **Exit tickets:** stay the unit's culminating task and exercise the whole
   unit. Edit them to follow all the rules too.
9. **Wording:** friendly, plain, short, normal case. No emoji. No all-caps
   headers. Cut fluff.

## Required fields and constraints

- `task`: non-empty, explicit markup with at least one entity. No filler
  phrases, no emoji, no `input(`.
- `expected`: for strict tasks, canonical non-empty string; for open tasks,
  `""`.
- `open`: exactly `true` on open tasks, absent on strict tasks (do not use
  other open flags).
- `require`: `{ re: /.../, message: "..." }` on **every** item. It must match
  your real Python model solution. For open tasks it must require the function
  the task asks for (usually `print`). Messages are plain and helpful.
- `hint`: plain non-empty text, no `{{markup}}`, no backticks, no "Hint:" label.
  Hints may show plain code.
- `ref`: leave byte-identical. The checker verifies this against the build 136
  baseline. The compact reference sheet must not change.
- `lesson.code` / `lesson.output`: keep unless the demo is false, uses input(),
  or directly contradicts the rewritten task.
- `lesson.lead`, `lesson.steps`, `lesson.tip`, `intro`, `steps`, `title`:
  leave unchanged unless a line directly contradicts the new task; never add or
  remove whole lessons. If you edit an exit intro to describe the task, keep it
  plain.

## How to check your work

Fast markup/shape check while editing (selected units only):

    node tools/check-content.mjs --units <unit numbers> --no-python

Full check, including every lesson demo in real python3:

    node tools/check-content.mjs --units <unit numbers>

It must print `PASS` for your units. The checker verifies the baseline shape,
ids, kinds, reference hashes, markup, canonical expected output, out lines,
open flags, require rules, hint text, unique tasks and challenge differences,
and lesson demos. It validates only the units you pass to `--units`.

The checker cannot judge challenge/exit solutions, so **run a real python3 model
solution for every challenge and exit ticket** (and for open answers, ensure a
sensible answer passes and junk fails), and check that your `require` regex
matches the model solution. Python has numpy 1.26.4, pandas 2.2.2 and
matplotlib 3.8.4 installed, matching the app's Pyodide packages.

## File ownership

Edit only the file(s) assigned in your prompt. Do not run git add, commit or
push. Do not touch shots/, package.json, tools/check-content.mjs,
tools/run_demos.py, tools/content-baseline.json, js/app.js, js/landing.js,
js/flow.js, js/question.js, js/grader.js, js/auth.js, CSS, HTML or any other
unit. Temporary helper scripts belong in a unique folder under `tools/` named
in your prompt (or `/tmp`), and must be removed before you finish. Leave the
working tree with only your owned content file(s) changed by you.
