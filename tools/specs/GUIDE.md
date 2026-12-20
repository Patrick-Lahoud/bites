# Logic-check specs guide (build 205, B-050 / B-061)

Work in `/workspace/chats/3213499805aec0f4fec271c7`.

## What the job is

For a graded task, a learner must not pass with wrong logic that only copies
the default output. A spec adds **hidden cases**: the worker re-runs the
learner code with other values (`set`) or calls the learner's function/class
with other arguments (`call`). Every case must pass.

## Files

- `out/v2-b205/js/<unit>.js` — the bank. **Never edit the bank** unless the
  checker proves an item is wrong (then tell the main agent in your report:
  unit, id, what was wrong, the exact fix).
- `tools/specs/<unit>.mjs` — your spec file, one per unit, `export const SPECS = [...]`.
- `tools/out-only/<unit>.json` — optional explicit output-only reasons (see below).
- `tools/logic-specs.mjs` — build 203 specs. Do not edit. Keys already covered
  there cannot be repeated in `tools/specs/<unit>.mjs`.

## Spec shape

```js
export const SPECS = [
  {
    key: "api:33",
    cases: [
      { set: { status: 200 }, label: "status = 200" },   // oracle: expected comes from the first good model
      { set: { status: 500 }, expect: "status: 500\nrequest failed: 500", label: "status = 500" }
    ],
    good: ['status = 404\nprint("status:", status)\nif status == 200:\n    print("ok: read the json")\nelse:\n    print("request failed:", status)'],
    bad: [
      { name: "checks the wrong code", code: 'status = 404\nprint("status:", status)\nif status == 201:\n    print("ok: read the json")\nelse:\n    print("request failed:", status)' }
    ]
  }
];
```

- `key`: `"<unit>:<id>"`.
- `cases`: at least one. Each case is one of:
  - `{ set: { name: value, ... } }` — rebinds top-level assignments of the
    learner code before it runs (also list data inside `np.array([...])`).
  - `{ call: "statements or expression" }` — runs after the learner code and
    compares printed output (or the value of a single expression). Use
    `print(...)` in the call when the value is not a string.
  - `expect` — the exact output this case must give. **Leave `expect` out** to
    make it an oracle case: the expected output is taken from the first good
    model run with the same case. The checker writes the literal text into
    `js/logic-cases.js`.
  - `has` / `lacks` — optional substrings to require / forbid (for open tasks
    or lenient cases).
  - `label` — short text shown to the learner, e.g. `"baskets = 17 and trays = 3"`.
- `good`: one or more correct solutions (strings, or use a helper builder in
  your file). Each must match the item's `expected` output (or be a valid open
  answer), match the item's `require.re`, and pass every case. Add equivalent
  correct forms where they exist (for example `>= 51`, `not jars <= 50`,
  `50 < jars`) as extra `good` models so equivalence is proven.
- `bad`: one or more wrong-logic models `{name, code}`. Each must pass the
  default task (default output equals `expected`, require matches) — that is
  the exploit — and MUST fail at least one case.

## Rules that the checker enforces

1. Every key in `set` must be a name that appears in the item's `require.re`
   or in the task text. The name is how the worker rebinds the value. If the
   prompt fixes the data inline and names no variable, use `call` cases on a
   function/class, or record an output-only reason.
2. A `call` must call a function or method named in `require.re` or the task.
3. Correct equivalent logic must pass every case. Wrong logic that copies the
   default output must fail at least one case.
4. No duplicate keys (check `tools/logic-specs.mjs` for keys already covered).

## Commands

```sh
node tools/show-items.mjs <unit> <id> [<id> ...]   # full items: task, expected, require, hint, ref
node tools/show-items.mjs --unit <unit>            # compact list of the whole unit
node tools/check-logic.mjs --only=<unit>           # verify your unit's specs (fast gate)
node tools/check-logic.mjs                         # full gate (main agent runs this)
```

`--only` exits 1 and prints `PROBLEMS` when a spec is wrong. Iterate until it
says `placement specs: ...` with no `PROBLEMS` and your unit's count equals
your number of specs.

## Pitfalls

- `require.re` is a regex the learner code must match. Your good model must
  match it. Read it first; it also tells you which names the learner must use.
- The worker's `set` replaces only the top-level assignment of that name. If
  the prompt's data is inside a literal (no variable), `set` cannot change
  anything: use a `call` case on a function, or leave the item output-only.
- The worker runs in a sandbox with numpy and pandas available (see
  `out/v2-b205/js/python-worker.js`). `tools/logic-runner.py` mirrors it.
- Random or time-dependent output: pass fixed seeds/literals in the good model
  so the output is deterministic.
- `open: true` tasks have no fixed output; the checker only compares the
  require rule and the cases. For these use `has`/`lacks` or `call` cases.
- Do not weaken or change `require` unless an item is actually broken. Report
  broken items to the main agent instead of editing the bank.

## Output-only reasons (`tools/out-only/<unit>.json`)

If an item has no logic check, record why, using one of these exact keys:

```json
{
  "items": {
    "17": "print-only",
    "20": "no-hidden-input",
    "24": "require-lock",
    "31": "open-choice",
    "35": "starter-script"
  }
}
```

Meanings are in `OUT_ONLY_REASONS` at the top of `tools/check-logic.mjs`:
- `print-only` — the prompt gives the exact text or value to print.
- `no-hidden-input` — the data is fixed inline and no variable named in the
  require rule can be rebound, so another input cannot reach the logic.
- `require-lock` — the require rule locks the logic construct and the inputs
  are fixed.
- `open-choice` — open-ended task (learner picks the words or numbers).
- `starter-script` — setup/starter task with a fixed printed report.

Every item without a spec should get an entry here so the scan records the
reason per item.


## Build 205 addendum (B-061): cheat-proofing output-only items

- The checker now also runs automatic cheat models for every spec: hardcoded
  `print(...)` of the expected output, copied expected text, a stub function
  returning the expected value or `True`, and a stub with a printed answer.
  Every cheat must fail, either on the require rule, the default output, or a
  hidden case. Add `cheat: [{ name, code }]` to a spec for extra cheats that
  matter for that item.
- Output-only items with real logic or data should become logic-checked specs.
  Tighten weak `require.re` rules in your own unit bank file so a literal print
  or stub cannot pass. Keep equivalent correct logic passing.
- Only truly fixed print tasks, open-choice tasks with no hidden logic, and
  fixed-data items whose require rule locks the real construct stay output-only
  with a recorded reason in `tools/out-only/<unit>.json`.

## Commands (build 205)

```sh
node tools/show-items.mjs <unit> <id> ...
node tools/check-logic.mjs --only=<unit[,unit]>
```
