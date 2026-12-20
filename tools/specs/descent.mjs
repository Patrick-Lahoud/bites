// Build 204 logic specs: descent (branching items 5, 7, 8, 13, 14, 16, 30, 34, 36, 40).
// The require rules pin the loop skeleton; the hidden cases change the data, the
// starting weight and the intercept so every slope-side choice and the score
// function itself are exercised.

const L = (lines) => lines.join("\n");

const SLOPE4 = [
  "(1, 7), (2, 11), (3, 15), (4, 19), (5, 23), (6, 27), (7, 31), (8, 35)"
];

/* ---------- descent:5 (turns, strides, paces, step = 0.5, 10 rounds) ---------- */

function d5(onlyUp = false, ignorePaces = false) {
  const m = SLOPE4[0];
  const best = onlyUp
    ? [
        "    best_score = up_score",
        "    best_w = strides + step",
        "    if best_score < current:",
        "        strides = best_w"
      ]
    : [
        "    best_score = up_score",
        "    best_w = strides + step",
        "    if down_score < best_score:",
        "        best_score = down_score",
        "        best_w = strides - step",
        "    if best_score < current:",
        "        strides = best_w"
      ];
  return L([
    `turns = [${m}]`,
    "strides = 0.0",
    "paces = 3",
    "step = 0.5",
    "def score(turns, strides, paces):",
    ignorePaces
      ? "    return sum((3 + strides * x - y) ** 2 for x, y in turns) / len(turns)"
      : "    return sum((paces + strides * x - y) ** 2 for x, y in turns) / len(turns)",
    'print("round".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
    "for round_no in range(1, 11):",
    "    current = score(turns, strides, paces)",
    "    up_score = score(turns, strides + step, paces)",
    "    down_score = score(turns, strides - step, paces)",
    ...best,
    "    print(str(round_no).ljust(8) + str(round(strides, 3)).rjust(8) + str(round(score(turns, strides, paces), 3)).rjust(10))"
  ]);
}

/* ---------- descent:7 (dips, dives, slides, step = 0.05, 20 rounds) ---------- */

function d7(onlyUp = false) {
  const m = SLOPE4[0];
  const best = onlyUp
    ? [
        "    best_score = up_score",
        "    best_w = dives + step",
        "    if best_score < current:",
        "        dives = best_w"
      ]
    : [
        "    best_score = up_score",
        "    best_w = dives + step",
        "    if down_score < best_score:",
        "        best_score = down_score",
        "        best_w = dives - step",
        "    if best_score < current:",
        "        dives = best_w"
      ];
  return L([
    `dips = [${m}]`,
    "dives = 0.0",
    "slides = 3",
    "step = 0.05",
    "def score(dips, dives, slides):",
    "    return sum((slides + dives * x - y) ** 2 for x, y in dips) / len(dips)",
    'print("round".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
    "for round_no in range(1, 21):",
    "    current = score(dips, dives, slides)",
    "    up_score = score(dips, dives + step, slides)",
    "    down_score = score(dips, dives - step, slides)",
    ...best,
    "    print(str(round_no).ljust(8) + str(round(dives, 3)).rjust(8) + str(round(score(dips, dives, slides), 3)).rjust(10))"
  ]);
}

/* ---------- descent:8 (moves, glides, coasts, step = 3, 20 rounds) ---------- */

function d8(onlyUp = false) {
  const m = SLOPE4[0];
  const best = onlyUp
    ? [
        "    best_score = up_score",
        "    best_w = glides + step",
        "    if best_score < current:",
        "        glides = best_w"
      ]
    : [
        "    best_score = up_score",
        "    best_w = glides + step",
        "    if down_score < best_score:",
        "        best_score = down_score",
        "        best_w = glides - step",
        "    if best_score < current:",
        "        glides = best_w"
      ];
  return L([
    `moves = [${m}]`,
    "glides = 0.0",
    "coasts = 3",
    "step = 3",
    "def score(moves, glides, coasts):",
    "    return sum((coasts + glides * x - y) ** 2 for x, y in moves) / len(moves)",
    'print("round".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
    "for round_no in range(1, 21):",
    "    current = score(moves, glides, coasts)",
    "    up_score = score(moves, glides + step, coasts)",
    "    down_score = score(moves, glides - step, coasts)",
    ...best,
    "    print(str(round_no).ljust(8) + str(round(glides, 3)).rjust(8) + str(round(score(moves, glides, coasts), 3)).rjust(10))"
  ]);
}

/* ---------- descent:13 (my_stages, my_phases, my_laps, step = 0.01, every 50) ---------- */

function d13(onlyUp = false) {
  const m = SLOPE4[0];
  const best = onlyUp
    ? [
        "    best_score = up_score",
        "    best_w = my_phases + step",
        "    if best_score < current:",
        "        my_phases = best_w"
      ]
    : [
        "    best_score = up_score",
        "    best_w = my_phases + step",
        "    if down_score < best_score:",
        "        best_score = down_score",
        "        best_w = my_phases - step",
        "    if best_score < current:",
        "        my_phases = best_w"
      ];
  return L([
    `my_stages = [${m}]`,
    "my_phases = 0.0",
    "my_laps = 3",
    "step = 0.01",
    "def score(my_stages, my_phases, my_laps):",
    "    return sum((my_laps + my_phases * x - y) ** 2 for x, y in my_stages) / len(my_stages)",
    'print("round".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
    "for round_no in range(1, 201):",
    "    current = score(my_stages, my_phases, my_laps)",
    "    up_score = score(my_stages, my_phases + step, my_laps)",
    "    down_score = score(my_stages, my_phases - step, my_laps)",
    ...best,
    "    if round_no % 50 == 0:",
    "        print(str(round_no).ljust(8) + str(round(my_phases, 3)).rjust(8) + str(round(score(my_stages, my_phases, my_laps), 3)).rjust(10))"
  ]);
}

/* ---------- descent:14 (my_rounds, my_turns, my_strides, step = 0.2, every 5) ---------- */

function d14(onlyUp = false) {
  const m = SLOPE4[0];
  const best = onlyUp
    ? [
        "    best_score = up_score",
        "    best_w = my_turns + step",
        "    if best_score < current:",
        "        my_turns = best_w"
      ]
    : [
        "    best_score = up_score",
        "    best_w = my_turns + step",
        "    if down_score < best_score:",
        "        best_score = down_score",
        "        best_w = my_turns - step",
        "    if best_score < current:",
        "        my_turns = best_w"
      ];
  return L([
    `my_rounds = [${m}]`,
    "my_turns = 0.0",
    "my_strides = 3",
    "step = 0.2",
    "def score(my_rounds, my_turns, my_strides):",
    "    return sum((my_strides + my_turns * x - y) ** 2 for x, y in my_rounds) / len(my_rounds)",
    'print("round".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
    "for round_no in range(1, 21):",
    "    current = score(my_rounds, my_turns, my_strides)",
    "    up_score = score(my_rounds, my_turns + step, my_strides)",
    "    down_score = score(my_rounds, my_turns - step, my_strides)",
    ...best,
    "    if round_no % 5 == 0:",
    "        print(str(round_no).ljust(8) + str(round(my_turns, 3)).rjust(8) + str(round(score(my_rounds, my_turns, my_strides), 3)).rjust(10))"
  ]);
}

/* ---------- descent:16 (my_tweaks, my_drops, my_falls, step = 6, always move) ---------- */

function d16(currentDown = false) {
  const m = SLOPE4[0];
  return L([
    `my_tweaks = [${m}]`,
    "my_drops = 0.0",
    "my_falls = 3",
    "step = 6",
    "def score(my_tweaks, my_drops, my_falls):",
    "    return sum((my_falls + my_drops * x - y) ** 2 for x, y in my_tweaks) / len(my_tweaks)",
    'print("round".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
    "for round_no in range(1, 9):",
    "    up_w = my_drops + step",
    "    down_w = my_drops - step",
    "    up_score = score(my_tweaks, up_w, my_falls)",
    currentDown
      ? "    down_score = score(my_tweaks, my_drops, my_falls)"
      : "    down_score = score(my_tweaks, down_w, my_falls)",
    "    if up_score <= down_score:",
    "        my_drops = up_w",
    "    else:",
    "        my_drops = down_w",
    "    print(str(round_no).ljust(8) + str(my_drops).rjust(8) + str(round(score(my_tweaks, my_drops, my_falls), 3)).rjust(10))",
    'print("the score never settles")'
  ]);
}

/* stepped_run helper used by descent:30, 36 and 40 ---------- */

const STEPPED = [
  "def stepped_run(rows, start, b, step, limit):",
  "    w = start",
  "    rounds = 0",
  '    reason = "limit reached"',
  "    while rounds < limit:",
  "        current = score(rows, w, b)",
  "        up_w = w + step",
  "        down_w = w - step",
  "        up_score = score(rows, up_w, b)",
  "        down_score = score(rows, down_w, b)",
  "        if up_score <= down_score:",
  "            best_score = up_score",
  "            best_w = up_w",
  "        else:",
  "            best_score = down_score",
  "            best_w = down_w",
  "        if best_score < current:",
  "            w = best_w",
  "            rounds += 1",
  "        else:",
  '            reason = "score stopped falling"',
  "            break",
  '    return {"w": w, "score": score(rows, w, b), "rounds": rounds, "reason": reason}'
];

const SCORE = [
  "def score(rows, w, b):",
  "    return sum((w * x + b - y) ** 2 for x, y in rows) / len(rows)"
];

/* ---------- descent:30 (challenge: rows with b = 4, stepped_run, guesses) ---------- */

function d30(mode = "good") {
  const rows = "[(2, 12), (3, 16), (4, 20), (5, 24), (6, 28), (7, 32), (8, 36), (9, 40), (10, 44), (11, 48)]";
  const stepped = mode === "only-up"
    ? [
        "def stepped_run(rows, start, b, step, limit):",
        "    w = start",
        "    rounds = 0",
        '    reason = "limit reached"',
        "    while rounds < limit:",
        "        current = score(rows, w, b)",
        "        up_score = score(rows, w + step, b)",
        "        best_score = up_score",
        "        best_w = w + step",
        "        if best_score < current:",
        "            w = best_w",
        "            rounds += 1",
        "        else:",
        '            reason = "score stopped falling"',
        "            break",
        '    return {"w": w, "score": score(rows, w, b), "rounds": rounds, "reason": reason}'
      ]
    : STEPPED;
  const head = [
    `rows = ${rows}`,
    "b = 4",
    ...SCORE,
    ...stepped,
    "start_score = score(rows, 0.0, b)",
    "run = stepped_run(rows, 0.0, 4, 0.5, 25)",
    "new_x = [3.5, 7.0, 10.5]"
  ];
  if (mode === "fixed-report") {
    return L([
      ...head,
      'print("rows:", 10)',
      'print("score at start:", 808.0)',
      'print("score at end:", 0.0)',
      'print("rounds used:", 8)',
      'print("reason:", "score stopped falling")',
      'print("best model:", {"w": 4.0, "b": 4})',
      'print("x guess")',
      "print(3.5, 18.0)",
      "print(7.0, 32.0)",
      "print(10.5, 46.0)",
      'print("rows predicted:", 3)',
      'print("built: score, stepped run, report, best model and guesses.")'
    ]);
  }
  return L([
    ...head,
    'print("rows:", len(rows))',
    'print("score at start:", round(start_score, 3))',
    'print("score at end:", round(run["score"], 3))',
    'print("rounds used:", run["rounds"])',
    'print("reason:", run["reason"])',
    'print("best model:", {"w": run["w"], "b": b})',
    'print("x guess")',
    'guesses = [round(run["w"] * x + b, 3) for x in new_x]',
    "for x, guess in zip(new_x, guesses):",
    "    print(x, guess)",
    'print("rows predicted:", len(guesses))',
    'print("built: score, stepped run, report, best model and guesses.")'
  ]);
}

/* ---------- descent:34 (main_basins, raw_stairs, raw_rungs, step = 7, always move) ---------- */

function d34(hardAlt = false) {
  const rows = "[(2, 13), (3, 16), (4, 19), (5, 22), (6, 25), (7, 28), (8, 31), (9, 34), (10, 37), (11, 40), (12, 43), (13, 46)]";
  const move = hardAlt
    ? [
        "    if round_no % 2 == 1:",
        "        raw_rungs = raw_rungs + step",
        "    else:",
        "        raw_rungs = raw_rungs - step"
      ]
    : [
        "    if up_score <= down_score:",
        "        raw_rungs = raw_rungs + step",
        "    else:",
        "        raw_rungs = raw_rungs - step"
      ];
  return L([
    `main_basins = ${rows}`,
    "raw_stairs = 7",
    "raw_rungs = 0.0",
    "step = 7.0",
    "def score(main_basins, raw_rungs, raw_stairs):",
    "    return sum((raw_stairs + raw_rungs * x - y) ** 2 for x, y in main_basins) / len(main_basins)",
    'print("round".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
    "for round_no in range(1, 7):",
    "    up_score = score(main_basins, raw_rungs + step, raw_stairs)",
    "    down_score = score(main_basins, raw_rungs - step, raw_stairs)",
    ...move,
    "    print(str(round_no).ljust(8) + str(raw_rungs).rjust(8) + str(round(score(main_basins, raw_rungs, raw_stairs), 3)).rjust(10))",
    'print("the step is wider than the distance to the low weight")',
    'print("score settles: False")'
  ]);
}

/* ---------- descent:36 (challenge: rows slope 2 with b = 3, bounce check) ---------- */

function d36(mode = "good") {
  const rows = "[(3, 9), (4, 11), (5, 13), (6, 15), (7, 17), (8, 19), (9, 21), (10, 23), (11, 25)]";
  const head = [
    `rows = ${rows}`,
    "b = 3",
    ...SCORE,
    ...STEPPED,
    "start_score = score(rows, 0.0, b)",
    "run = stepped_run(rows, 0.0, 3, 0.5, 20)",
    "new_x = [4.0, 7.5, 10.0]"
  ];
  if (mode === "fixed-report") {
    return L([
      ...head,
      'print("rows:", 9)',
      'print("score at start:", 222.667)',
      'print("score at end:", 0.0)',
      'print("rounds used:", 4)',
      'print("reason:", "score stopped falling")',
      'print("best model:", {"w": 2.0, "b": 3})',
      'print("x guess")',
      "print(4.0, 11.0)",
      "print(7.5, 18.0)",
      "print(10.0, 23.0)",
      "big_step = 5.0",
      "w = 0.0",
      "scores = []",
      "for round_no in range(1, 5):",
      "    scores.append(round(score(rows, w, b), 3))",
      "print(\"too-big step scores:\", [501.0, 222.667, 501.0, 222.667])",
      'print("too-big step bounces:", True)',
      'print("score settles:", False)',
      'print("built: score, stepped run and bounce check.")'
    ]);
  }
  const fixedB = mode === "fixed-b";
  return L([
    ...head,
    'print("rows:", len(rows))',
    'print("score at start:", round(start_score, 3))',
    'print("score at end:", round(run["score"], 3))',
    'print("rounds used:", run["rounds"])',
    'print("reason:", run["reason"])',
    fixedB ? 'print("best model:", {"w": run["w"], "b": 3})' : 'print("best model:", {"w": run["w"], "b": b})',
    'print("x guess")',
    fixedB
      ? 'guesses = [round(run["w"] * x + 3, 3) for x in new_x]'
      : 'guesses = [round(run["w"] * x + b, 3) for x in new_x]',
    "for x, guess in zip(new_x, guesses):",
    "    print(x, guess)",
    "big_step = 5.0",
    "w = 0.0",
    "scores = []",
    "for round_no in range(1, 5):",
    "    up_w = w + big_step",
    "    down_w = w - big_step",
    "    if score(rows, up_w, b) <= score(rows, down_w, b):",
    "        w = up_w",
    "    else:",
    "        w = down_w",
    "    scores.append(round(score(rows, w, b), 3))",
    'print("too-big step scores:", scores)',
    "bounces = scores[0] == scores[2] and scores[1] == scores[3]",
    'print("too-big step bounces:", bounces)',
    'print("score settles:", run["score"] == min(scores))',
    'print("built: score, stepped run and bounce check.")'
  ]);
}

/* ---------- descent:40 (exit: rows slope 5 with b = 2, guesses and checks) ---------- */

function d40(mode = "good") {
  const rows = "[(1, 7), (2, 12), (3, 17), (4, 22), (5, 27), (6, 32), (7, 37), (8, 42)]";
  const head = [
    `rows = ${rows}`,
    "b = 2",
    ...SCORE,
    ...STEPPED,
    "start_score = score(rows, 0.0, b)",
    "run = stepped_run(rows, 0.0, 2, 0.5, 30)",
    "new_x = [2.0, 5.5, 9.0]"
  ];
  if (mode === "fixed-report") {
    return L([
      ...head,
      'print("rows:", 8)',
      'print("score at start:", 637.5)',
      'print("score at end:", 0.0)',
      'print("rounds used:", 10)',
      'print("reason:", "score stopped falling")',
      'print("best model:", {"w": 5.0, "b": 2})',
      'print("x guess")',
      "print(2.0, 12.0)",
      "print(5.5, 29.5)",
      "print(9.0, 47.0)",
      'print("rows guessed:", 3)',
      'print("lower after:", True)',
      'print("checks passed:", True)',
      'print("built: score, stepped run, report, best model, guesses and checks.")'
    ]);
  }
  const fixedB = mode === "fixed-b";
  return L([
    ...head,
    'print("rows:", len(rows))',
    'print("score at start:", round(start_score, 3))',
    'print("score at end:", round(run["score"], 3))',
    'print("rounds used:", run["rounds"])',
    'print("reason:", run["reason"])',
    fixedB ? 'print("best model:", {"w": run["w"], "b": 2})' : 'print("best model:", {"w": run["w"], "b": b})',
    'print("x guess")',
    fixedB
      ? 'guesses = [round(run["w"] * x + 2, 3) for x in new_x]'
      : 'guesses = [round(run["w"] * x + b, 3) for x in new_x]',
    "for x, guess in zip(new_x, guesses):",
    "    print(x, guess)",
    'print("rows guessed:", len(guesses))',
    'print("lower after:", run["score"] < start_score)',
    'checks = run["score"] < start_score and run["rounds"] >= 1 and all(g > 0 for g in guesses)',
    'print("checks passed:", checks)',
    'print("built: score, stepped run, report, best model, guesses and checks.")'
  ]);
}

const SLOPE11 = [[1, 9], [2, 20], [3, 31], [4, 42]];
const SLOPE3 = [[1, 5], [2, 8], [3, 11], [4, 14], [5, 17], [6, 20], [7, 23], [8, 26]];
const FLAT3 = [[1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3]];
// Rows with the same intercept 3 and slope -4: the best weight is below zero.
const FALL4 = [[1, -1], [2, -5], [3, -9], [4, -13], [5, -17], [6, -21], [7, -25], [8, -29]];

export const SPECS = [
  {
    key: "descent:5",
    cases: [
      { set: { turns: SLOPE11 }, label: "turns with slope 11" },
      { set: { turns: FALL4 }, label: "turns with slope -4" },
      { set: { paces: 1 }, label: "paces = 1" }
    ],
    good: [d5()],
    bad: [
      { name: "only tries the up side", code: d5(true) },
      { name: "ignores paces in score", code: d5(false, true) }
    ]
  },
  {
    key: "descent:7",
    cases: [
      { set: { dips: FALL4 }, label: "dips with slope -4" },
      { set: { dips: SLOPE11 }, label: "dips with slope 11" },
      { set: { slides: 0 }, label: "slides = 0" }
    ],
    good: [d7()],
    bad: [{ name: "only tries the up side", code: d7(true) }]
  },
  {
    key: "descent:8",
    cases: [
      { set: { moves: FALL4 }, label: "moves with slope -4" },
      { set: { moves: SLOPE3 }, label: "moves with slope 3" },
      { set: { coasts: 0 }, label: "coasts = 0" }
    ],
    good: [d8()],
    bad: [{ name: "only tries the up side", code: d8(true) }]
  },
  {
    key: "descent:13",
    cases: [
      { set: { my_stages: FALL4 }, label: "my_stages with slope -4" },
      { set: { my_stages: SLOPE11 }, label: "my_stages with slope 11" }
    ],
    good: [d13()],
    bad: [{ name: "only tries the up side", code: d13(true) }]
  },
  {
    key: "descent:14",
    cases: [
      { set: { my_rounds: FALL4 }, label: "my_rounds with slope -4" },
      { set: { my_rounds: SLOPE11 }, label: "my_rounds with slope 11" },
      { set: { my_strides: 0 }, label: "my_strides = 0" }
    ],
    good: [d14()],
    bad: [{ name: "only tries the up side", code: d14(true) }]
  },
  {
    key: "descent:16",
    cases: [
      { set: { my_tweaks: FLAT3 }, label: "my_tweaks flat at 3 (both sides tie)" },
      { set: { my_tweaks: FALL4 }, label: "my_tweaks with slope -4" },
      { set: { my_falls: 0 }, label: "my_falls = 0" }
    ],
    good: [d16()],
    bad: [{ name: "scores the down side at the current weight", code: d16(true) }]
  },
  {
    key: "descent:30",
    cases: [
      { set: { rows: [[1, 4], [2, 2], [3, 0], [4, -2]] }, label: "rows with a falling slope" },
      { set: { rows: [[2, 12], [4, 20], [6, 28], [8, 36]] }, label: "four rows on slope 4" },
      { set: { b: 1 }, label: "b = 1" }
    ],
    good: [d30()],
    bad: [
      { name: "only tries the up side", code: d30("only-up") },
      { name: "prints the default report", code: d30("fixed-report") }
    ]
  },
  {
    key: "descent:34",
    cases: [
      {
        set: { main_basins: [[2, 1], [3, 0], [4, -1], [5, -2], [6, -3], [7, -4], [8, -5], [9, -6], [10, -7], [11, -8], [12, -9], [13, -10]] },
        label: "main_basins with a falling slope"
      },
      { set: { main_basins: [[2, 13], [3, 16], [4, 19], [5, 22]] }, label: "four rows on slope 3" }
    ],
    good: [d34()],
    bad: [{ name: "always moves up on odd rounds", code: d34(true) }]
  },
  {
    key: "descent:36",
    cases: [
      { set: { rows: SLOPE3 }, label: "rows with slope 1" },
      { set: { b: 1 }, label: "b = 1" },
      { set: { rows: [[3, 9], [4, 11], [5, 13], [6, 15], [7, 17]] }, label: "five rows on slope 2" }
    ],
    good: [d36()],
    bad: [
      { name: "guesses and best model use b = 3", code: d36("fixed-b") },
      { name: "prints the default report", code: d36("fixed-report") }
    ]
  },
  {
    key: "descent:40",
    cases: [
      { set: { b: 4 }, label: "b = 4" },
      { set: { rows: [[1, 7], [2, 12], [3, 17], [4, 22], [5, 27]] }, label: "five rows on slope 5" },
      { set: { rows: [[1, 2], [2, 4], [3, 6], [4, 8]] }, label: "rows with slope 2" }
    ],
    good: [d40()],
    bad: [
      { name: "guesses and best model use b = 2", code: d40("fixed-b") },
      { name: "prints the default report", code: d40("fixed-report") }
    ]
  }
];

/* ===== fixed-data specs added for descent items ===== */

const D_ROWS4 = "[(1, 7), (2, 11), (3, 15), (4, 19), (5, 23), (6, 27), (7, 31), (8, 35)]";
const D_PROJ = "[(2, 13), (3, 16), (4, 19), (5, 22), (6, 25), (7, 28), (8, 31), (9, 34), (10, 37), (11, 40), (12, 43), (13, 46)]";
const D_GLIDE = "[(2, 11), (3, 15), (4, 19), (5, 23), (6, 27), (7, 31), (8, 35), (9, 39)]";
const D_PFALL = [[2, 1], [3, -2], [4, -5], [5, -8], [6, -11], [7, -14], [8, -17], [9, -20], [10, -23], [11, -26], [12, -29], [13, -32]];
const D_PFLAT = [[2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [13, 7]];
const D_GFALL = [[2, -5], [3, -9], [4, -13], [5, -17], [6, -21], [7, -25], [8, -29], [9, -33]];
const D_SMALL = [[1, 5], [2, 9], [3, 13], [4, 17]];
const D_W2 = [0.0, 2.0, 2.5, 5.5, 8.0];

const dScoreDef = (sig, rows, w, b) => [
  "def " + sig + ":",
  "    return sum((" + b + " + " + w + " * x - y) ** 2 for x, y in " + rows + ") / len(" + rows + ")"
];

const dRunBody = (rows, w, b, onlyUp, startName = "start") => [
  "    " + w + " = " + startName,
  "    rounds = 0",
  '    reason = "reached round limit"',
  "    for round_no in range(limit):",
  "        current = score(" + rows + ", " + w + ", " + b + ")",
  ...(onlyUp
    ? [
        "        best_w = " + w + " + step",
        "        best_score = score(" + rows + ", best_w, " + b + ")",
        "        if best_score < current:",
        "            " + w + " = best_w",
        "            rounds += 1",
        "        else:",
        '            reason = "score stopped falling"',
        "            break"
      ]
    : [
        "        up_w = " + w + " + step",
        "        down_w = " + w + " - step",
        "        up_score = score(" + rows + ", up_w, " + b + ")",
        "        down_score = score(" + rows + ", down_w, " + b + ")",
        "        if up_score <= down_score:",
        "            best_score = up_score",
        "            best_w = up_w",
        "        else:",
        "            best_score = down_score",
        "            best_w = down_w",
        "        if best_score < current:",
        "            " + w + " = best_w",
        "            rounds += 1",
        "        else:",
        '            reason = "score stopped falling"',
        "            break"
      ])
];

const dRunStopDef = (sig, rows, w, b, onlyUp = false) => [
  "def " + sig + ":",
  ...dRunBody(rows, w, b, onlyUp, w),
  "    return " + w + ", score(" + rows + ", " + w + ", " + b + "), rounds, reason"
];

const dFixedDef = (sig, rows, w, b, onlyUp = false) => [
  "def " + sig + ":",
  ...dRunBody(rows, w, b, onlyUp, w),
  "    return " + w + ", score(" + rows + ", " + w + ", " + b + ")"
];

const dSteppedDef = (sig, rows, w, b, onlyUp = false, ret = null) => [
  "def " + sig + ":",
  ...dRunBody(rows, w, b, onlyUp),
  ret || '    return {"w": ' + w + ', "score": score(' + rows + ", " + w + ", " + b + '), "rounds": rounds, "reason": reason}'
];

const DESCENT_FIXED = [
  {
    key: "descent:2",
    cases: [
      { set: { stairs: D_SMALL }, label: "stairs = four rows on slope 4" },
      { set: { rungs: 5, start_weight: 1.5 }, label: "rungs = 5 and start_weight = 1.5" }
    ],
    good: [L([
      "stairs = " + D_ROWS4,
      "rungs = 3",
      "start_weight = 0.0",
      'print("x".ljust(8) + "y".rjust(8))',
      "for x, y in stairs:",
      '    print(str(x).ljust(8) + str(y).rjust(8))',
      'print("rows:", len(stairs))',
      'print("start weight:", start_weight, "intercept:", rungs)'
    ])],
    bad: [{
      name: "overwrites the rows with the shown table",
      code: L([
        "stairs = " + D_ROWS4,
        "rungs = 3",
        "start_weight = 0.0",
        "stairs[:] = " + D_ROWS4,
        'print("x".ljust(8) + "y".rjust(8))',
        "for x, y in stairs:",
        '    print(str(x).ljust(8) + str(y).rjust(8))',
        'print("rows:", len(stairs))',
        'print("start weight:", start_weight, "intercept:", rungs)'
      ])
    }]
  },
  {
    key: "descent:3",
    cases: [
      { set: { ledges: D_SMALL }, label: "ledges = four rows on slope 4" },
      { set: { shelves: 1.5 }, label: "shelves = 1.5" },
      { set: { tiers: 2 }, label: "tiers = 2" }
    ],
    good: [L([
      "ledges = " + D_ROWS4,
      "shelves = 0.0",
      "tiers = 3",
      "def score(ledges, shelves, tiers):",
      "    layers = 0",
      "    for stages, levels in ledges:",
      "        gap = levels - (shelves * stages + tiers)",
      "        layers += gap * gap",
      "    return layers / len(ledges)",
      'print("starting weight:", shelves)',
      'print("starting score:", round(score(ledges, shelves, tiers), 3))'
    ])],
    bad: [{
      name: "always returns the shown starting score",
      code: L([
        "ledges = " + D_ROWS4,
        "shelves = 0.0",
        "tiers = 3",
        "def score(ledges, shelves, tiers):",
        "    layers = 0",
        "    for stages, levels in ledges:",
        "        gap = levels - (shelves * stages + tiers)",
        "        layers += gap * gap",
        "    return layers / len(ledges)",
        "def score(ledges, shelves, tiers):",
        "    return 408.0",
        'print("starting weight:", shelves)',
        'print("starting score:", round(score(ledges, shelves, tiers), 3))'
      ])
    }]
  },
  {
    key: "descent:4",
    cases: [
      { set: { phases: D_PFALL }, label: "phases with slope -4" },
      { set: { phases: D_SMALL }, label: "phases = four rows on slope 4" },
      { set: { rounds: 1, laps: 2.0, step: 1.0 }, label: "rounds = 1, laps = 2.0, step = 1.0" }
    ],
    good: [L([
      "phases = " + D_ROWS4,
      "laps = 0.0",
      "rounds = 3",
      "step = 0.5",
      ...dScoreDef("score(phases, laps, rounds)", "phases", "laps", "rounds"),
      "current = score(phases, laps, rounds)",
      "up_w = laps + step",
      "down_w = laps - step",
      "up_score = score(phases, up_w, rounds)",
      "down_score = score(phases, down_w, rounds)",
      'print("move".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
      'print("start".ljust(8) + str(laps).rjust(8) + str(round(current, 3)).rjust(10))',
      'print("plus".ljust(8) + str(up_w).rjust(8) + str(round(up_score, 3)).rjust(10))',
      'print("minus".ljust(8) + str(down_w).rjust(8) + str(round(down_score, 3)).rjust(10))',
      "if up_score <= down_score:",
      "    best_w = up_w",
      "    best_score = up_score",
      "else:",
      "    best_w = down_w",
      "    best_score = down_score",
      'print("better weight:", best_w, "score:", round(best_score, 3))',
      'print("score fell:", best_score < current)'
    ])],
    bad: [{
      name: "always keeps the plus side",
      code: L([
        "phases = " + D_ROWS4,
        "laps = 0.0",
        "rounds = 3",
        "step = 0.5",
        ...dScoreDef("score(phases, laps, rounds)", "phases", "laps", "rounds"),
        "current = score(phases, laps, rounds)",
        "up_w = laps + step",
        "down_w = laps - step",
        "up_score = score(phases, up_w, rounds)",
        "down_score = score(phases, down_w, rounds)",
        'print("move".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
        'print("start".ljust(8) + str(laps).rjust(8) + str(round(current, 3)).rjust(10))',
        'print("plus".ljust(8) + str(up_w).rjust(8) + str(round(up_score, 3)).rjust(10))',
        'print("minus".ljust(8) + str(down_w).rjust(8) + str(round(down_score, 3)).rjust(10))',
        "if up_score <= down_score:",
        "    best_w = up_w",
        "    best_score = up_score",
        "else:",
        "    best_w = up_w",
        "    best_score = up_score",
        'print("better weight:", best_w, "score:", round(best_score, 3))',
        'print("score fell:", best_score < current)'
      ])
    }]
  },
  {
    key: "descent:9",
    cases: [
      { set: { drops: D_PFALL }, label: "drops with slope -4" },
      { set: { drops: D_SMALL }, label: "drops = four rows on slope 4" }
    ],
    good: [L([
      "drops = " + D_ROWS4,
      "falls = 3",
      ...dScoreDef("score(drops, drifts, falls)", "drops", "drifts", "falls"),
      "def fixed_run(drops, climbs, falls, step, limit):",
      ...dRunBody("drops", "w", "falls", false).map((line, i) => (i === 0 ? "    w = climbs" : line)),
      "    return w, score(drops, w, falls)",
      "for step in [0.05, 3]:",
      "    end_w, end_score = fixed_run(drops, 0.0, 3, step, 20)",
      '    print("step:", step, "end weight:", round(end_w, 3), "end score:", round(end_score, 3))'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "drops = " + D_ROWS4,
        "falls = 3",
        ...dScoreDef("score(drops, drifts, falls)", "drops", "drifts", "falls"),
        "def fixed_run(drops, climbs, falls, step, limit):",
        "    w = climbs",
        "    for round_no in range(limit):",
        "        current = score(drops, w, falls)",
        "        best_w = w + step",
        "        best_score = score(drops, best_w, falls)",
        "        if best_score < current:",
        "            w = best_w",
        "    return w, score(drops, w, falls)",
        "for step in [0.05, 3]:",
        "    end_w, end_score = fixed_run(drops, 0.0, 3, step, 20)",
        '    print("step:", step, "end weight:", round(end_w, 3), "end score:", round(end_score, 3))'
      ])
    }]
  },
  {
    key: "descent:10",
    cases: [
      { set: { ramps: D_PFALL }, label: "ramps with slope -4" },
      { set: { ramps: [[1, 7], [2, 11], [3, 15], [4, 19]] }, label: "four rows on slope 4" }
    ],
    good: [L([
      "ramps = " + D_ROWS4,
      "hills = 3",
      ...dScoreDef("score(ramps, ridges, hills)", "ramps", "ridges", "hills"),
      ...dRunStopDef("run_stop(ramps, valleys, hills, step, limit)", "ramps", "valleys", "hills"),
      "end_w, end_s, rounds, reason = run_stop(ramps, 0.0, 3, 0.5, 10)",
      'print("end weight:", round(end_w, 3))',
      'print("end score:", round(end_s, 3))',
      'print("rounds used:", rounds)',
      'print("reason:", reason)'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "ramps = " + D_ROWS4,
        "hills = 3",
        ...dScoreDef("score(ramps, ridges, hills)", "ramps", "ridges", "hills"),
        ...dRunStopDef("run_stop(ramps, valleys, hills, step, limit)", "ramps", "valleys", "hills", true),
        "end_w, end_s, rounds, reason = run_stop(ramps, 0.0, 3, 0.5, 10)",
        'print("end weight:", round(end_w, 3))',
        'print("end score:", round(end_s, 3))',
        'print("rounds used:", rounds)',
        'print("reason:", reason)'
      ])
    }]
  },
  {
    key: "descent:11",
    cases: [
      { set: { basins: D_PFALL }, label: "basins with slope -4" },
      { set: { basins: [[1, 7], [2, 11], [3, 15], [4, 19]] }, label: "four rows on slope 4" }
    ],
    good: [L([
      "basins = " + D_ROWS4,
      "my_stairs = 3",
      ...dScoreDef("score(basins, my_rungs, my_stairs)", "basins", "my_rungs", "my_stairs"),
      ...dRunStopDef("run_stop(basins, my_ledges, my_stairs, step, limit)", "basins", "my_ledges", "my_stairs"),
      "end_w, end_s, rounds, reason = run_stop(basins, 0.0, 3, 0.05, 20)",
      'print("end weight:", round(end_w, 3))',
      'print("end score:", round(end_s, 3))',
      'print("rounds used:", rounds)',
      'print("reason:", reason)'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "basins = " + D_ROWS4,
        "my_stairs = 3",
        ...dScoreDef("score(basins, my_rungs, my_stairs)", "basins", "my_rungs", "my_stairs"),
        ...dRunStopDef("run_stop(basins, my_ledges, my_stairs, step, limit)", "basins", "my_ledges", "my_stairs", true),
        "end_w, end_s, rounds, reason = run_stop(basins, 0.0, 3, 0.05, 20)",
        'print("end weight:", round(end_w, 3))',
        'print("end score:", round(end_s, 3))',
        'print("rounds used:", rounds)',
        'print("reason:", reason)'
      ])
    }]
  },
  {
    key: "descent:15",
    cases: [
      { set: { my_paces: D_PFALL }, label: "my_paces with slope -4" },
      { set: { my_paces: [[1, 7], [2, 11], [3, 15], [4, 19]] }, label: "four rows on slope 4" }
    ],
    good: [L([
      "my_paces = " + D_ROWS4,
      "my_moves = 3",
      ...dScoreDef("score(my_paces, my_shifts, my_moves)", "my_paces", "my_shifts", "my_moves"),
      ...dFixedDef("fixed_run(my_paces, my_nudges, my_moves, step, limit)", "my_paces", "my_nudges", "my_moves"),
      "for step, limit in [(0.01, 200), (0.2, 20)]:",
      "    end_w, end_s = fixed_run(my_paces, 0.0, 3, step, limit)",
      '    print("step:", step, "rounds:", limit, "end weight:", round(end_w, 3), "end score:", round(end_s, 3))',
      'print("a step too small needs too many rounds")'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "my_paces = " + D_ROWS4,
        "my_moves = 3",
        ...dScoreDef("score(my_paces, my_shifts, my_moves)", "my_paces", "my_shifts", "my_moves"),
        ...dFixedDef("fixed_run(my_paces, my_nudges, my_moves, step, limit)", "my_paces", "my_nudges", "my_moves", true),
        "for step, limit in [(0.01, 200), (0.2, 20)]:",
        "    end_w, end_s = fixed_run(my_paces, 0.0, 3, step, limit)",
        '    print("step:", step, "rounds:", limit, "end weight:", round(end_w, 3), "end score:", round(end_s, 3))',
        'print("a step too small needs too many rounds")'
      ])
    }]
  },
  {
    key: "descent:17",
    cases: [
      { set: { my_dips: D_PFALL }, label: "my_dips with slope -4" },
      { set: { my_dips: D_SMALL }, label: "my_dips = four rows on slope 4" },
      { set: { low_weight: 2.0 }, label: "low_weight = 2.0" },
      { set: { my_dives: 1 }, label: "my_dives = 1" }
    ],
    good: [L([
      "my_dips = " + D_ROWS4,
      "my_dives = 3",
      "low_weight = 4.0",
      "step = 6.0",
      ...dScoreDef("score(my_dips, my_slides, my_dives)", "my_dips", "my_slides", "my_dives"),
      'print("weight".ljust(8) + "distance".rjust(10) + "score".rjust(10))',
      "for my_slides in [0.0, 6.0]:",
      "    distance = abs(my_slides - low_weight)",
      '    print(str(my_slides).ljust(8) + str(round(distance, 3)).rjust(10) + str(round(score(my_dips, my_slides, my_dives), 3)).rjust(10))',
      'print("the step is wider than the distance to the low point")',
      'print("each step jumps over the low point and the next step jumps back")'
    ])],
    bad: [{
      name: "always prints the shown score column",
      code: L([
        "my_dips = " + D_ROWS4,
        "my_dives = 3",
        "low_weight = 4.0",
        "step = 6.0",
        ...dScoreDef("score(my_dips, my_slides, my_dives)", "my_dips", "my_slides", "my_dives"),
        "score = lambda my_dips, my_slides, my_dives: 408.0 if my_slides == 0.0 else 102.0",
        'print("weight".ljust(8) + "distance".rjust(10) + "score".rjust(10))',
        "for my_slides in [0.0, 6.0]:",
        "    distance = abs(my_slides - low_weight)",
        '    print(str(my_slides).ljust(8) + str(round(distance, 3)).rjust(10) + str(round(score(my_dips, my_slides, my_dives), 3)).rjust(10))',
        'print("the step is wider than the distance to the low point")',
        'print("each step jumps over the low point and the next step jumps back")'
      ])
    }]
  },
  {
    key: "descent:18",
    cases: [
      { set: { my_glides: D_GFALL }, label: "my_glides with slope -4" },
      { set: { my_glides: [[2, 5], [3, 9], [4, 13], [5, 17]] }, label: "four rows on slope 4" }
    ],
    good: [L([
      "my_glides = " + D_GLIDE,
      "my_coasts = 3",
      ...dScoreDef("score(my_glides, my_drifts, my_coasts)", "my_glides", "my_drifts", "my_coasts"),
      ...dFixedDef("fixed_run(my_glides, my_climbs, my_coasts, step, limit)", "my_glides", "my_climbs", "my_coasts"),
      "for step, limit in [(0.01, 200), (0.2, 20)]:",
      "    end_w, end_s = fixed_run(my_glides, 0.0, 3, step, limit)",
      '    print("step:", step, "rounds:", limit, "end weight:", round(end_w, 3), "end score:", round(end_s, 3))',
      "step = 7",
      'print("round".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
      "w = 0.0",
      "for round_no in range(1, 7):",
      "    up_w = w + step",
      "    down_w = w - step",
      "    if score(my_glides, up_w, my_coasts) <= score(my_glides, down_w, my_coasts):",
      "        w = up_w",
      "    else:",
      "        w = down_w",
      '    print(str(round_no).ljust(8) + str(w).rjust(8) + str(round(score(my_glides, w, my_coasts), 3)).rjust(10))',
      'print("the score never settles")',
      'print("what you built: a tiny step over two hundred rounds, a step of 0.2 over twenty rounds, the score each reaches, and a step that is too big and bounces between two scores.")'
    ])],
    bad: [{
      name: "only tries the up side in the fixed run",
      code: L([
        "my_glides = " + D_GLIDE,
        "my_coasts = 3",
        ...dScoreDef("score(my_glides, my_drifts, my_coasts)", "my_glides", "my_drifts", "my_coasts"),
        ...dFixedDef("fixed_run(my_glides, my_climbs, my_coasts, step, limit)", "my_glides", "my_climbs", "my_coasts", true),
        "for step, limit in [(0.01, 200), (0.2, 20)]:",
        "    end_w, end_s = fixed_run(my_glides, 0.0, 3, step, limit)",
        '    print("step:", step, "rounds:", limit, "end weight:", round(end_w, 3), "end score:", round(end_s, 3))',
        "step = 7",
        'print("round".ljust(8) + "weight".rjust(8) + "score".rjust(10))',
        "w = 0.0",
        "for round_no in range(1, 7):",
        "    up_w = w + step",
        "    down_w = w - step",
        "    if score(my_glides, up_w, my_coasts) <= score(my_glides, down_w, my_coasts):",
        "        w = up_w",
        "    else:",
        "        w = down_w",
        '    print(str(round_no).ljust(8) + str(w).rjust(8) + str(round(score(my_glides, w, my_coasts), 3)).rjust(10))',
        'print("the score never settles")',
        'print("what you built: a tiny step over two hundred rounds, a step of 0.2 over twenty rounds, the score each reaches, and a step that is too big and bounces between two scores.")'
      ])
    }]
  },
  {
    key: "descent:19",
    cases: [
      { set: { my_ramps: D_PFALL }, label: "my_ramps with slope -4" },
      { set: { weights: D_W2 }, label: "weights = [0.0, 2.0, 2.5, 5.5, 8.0]" },
      { set: { my_hills: 5 }, label: "my_hills = 5" }
    ],
    good: [L([
      "my_ramps = " + D_ROWS4,
      "my_hills = 3",
      "weights = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]",
      ...dScoreDef("score(my_ramps, my_ridges, my_hills)", "my_ramps", "my_ridges", "my_hills"),
      'print("weight".ljust(8) + "score".rjust(10))',
      "low_w = weights[0]",
      "low_s = score(my_ramps, low_w, my_hills)",
      "for my_ridges in weights:",
      "    s = score(my_ramps, my_ridges, my_hills)",
      '    print(str(my_ridges).ljust(8) + str(round(s, 3)).rjust(10))',
      "    if s < low_s:",
      "        low_w = my_ridges",
      "        low_s = s",
      'print("lowest row:", low_w, "score:", round(low_s, 3))'
    ])],
    bad: [{
      name: "hardcodes the lowest row at 4.0",
      code: L([
        "my_ramps = " + D_ROWS4,
        "my_hills = 3",
        "weights = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]",
        ...dScoreDef("score(my_ramps, my_ridges, my_hills)", "my_ramps", "my_ridges", "my_hills"),
        'print("weight".ljust(8) + "score".rjust(10))',
        "low_w = 4.0",
        "low_s = 0.0",
        "for my_ridges in weights:",
        "    s = score(my_ramps, my_ridges, my_hills)",
        '    print(str(my_ridges).ljust(8) + str(round(s, 3)).rjust(10))',
        "    if s < low_s:",
        "        low_w = my_ridges",
        "        low_s = s",
        'print("lowest row:", low_w, "score:", round(low_s, 3))'
      ])
    }]
  },
  {
    key: "descent:20",
    cases: [
      { set: { my_valleys: D_PFALL }, label: "my_valleys with slope -4" },
      { set: { my_valleys: D_PFALL, low_w: -4.0 }, label: "my_valleys with slope -4 and low_w = -4.0" },
      { set: { my_valleys: D_SMALL }, label: "my_valleys = four rows on slope 4" }
    ],
    good: [L([
      "my_valleys = " + D_ROWS4,
      "my_basins = 3",
      "low_w = 4.0",
      "low_s = 0.0",
      ...dScoreDef("score(my_valleys, main_stairs, my_basins)", "my_valleys", "main_stairs", "my_basins"),
      ...dRunStopDef("run_stop(my_valleys, main_rungs, my_basins, step, limit)", "my_valleys", "main_rungs", "my_basins"),
      "end_w, end_s, rounds, reason = run_stop(my_valleys, 0.0, 3, 0.5, 30)",
      'print("end weight:", round(end_w, 3))',
      'print("end score:", round(end_s, 3))',
      'print("rounds used:", rounds)',
      'print("reason:", reason)',
      'print("lowest row weight:", low_w, "lowest row score:", low_s)',
      'print("run reached lowest row:", round(end_w, 3) == low_w and round(end_s, 3) == low_s)'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "my_valleys = " + D_ROWS4,
        "my_basins = 3",
        "low_w = 4.0",
        "low_s = 0.0",
        ...dScoreDef("score(my_valleys, main_stairs, my_basins)", "my_valleys", "main_stairs", "my_basins"),
        ...dRunStopDef("run_stop(my_valleys, main_rungs, my_basins, step, limit)", "my_valleys", "main_rungs", "my_basins", true),
        "end_w, end_s, rounds, reason = run_stop(my_valleys, 0.0, 3, 0.5, 30)",
        'print("end weight:", round(end_w, 3))',
        'print("end score:", round(end_s, 3))',
        'print("rounds used:", rounds)',
        'print("reason:", reason)',
        'print("lowest row weight:", low_w, "lowest row score:", low_s)',
        'print("run reached lowest row:", round(end_w, 3) == low_w and round(end_s, 3) == low_s)'
      ])
    }]
  },
  {
    key: "descent:21",
    cases: [
      { set: { main_ledges: [[2, 13], [3, 16], [4, 19], [5, 22]] }, label: "main_ledges = four rows on slope 3" }
    ],
    good: [L([
      "main_ledges = " + D_PROJ,
      'print("x".ljust(8) + "y".rjust(8))',
      "for x, y in main_ledges:",
      '    print(str(x).ljust(8) + str(y).rjust(8))',
      'print("rows:", len(main_ledges))'
    ])],
    bad: [{
      name: "overwrites the rows with the shown table",
      code: L([
        "main_ledges = " + D_PROJ,
        "main_ledges[:] = " + D_PROJ,
        'print("x".ljust(8) + "y".rjust(8))',
        "for x, y in main_ledges:",
        '    print(str(x).ljust(8) + str(y).rjust(8))',
        'print("rows:", len(main_ledges))'
      ])
    }]
  },
  {
    key: "descent:22",
    cases: [
      { set: { main_shelves: D_PFALL }, label: "main_shelves with slope -3" },
      { set: { main_shelves: D_SMALL }, label: "main_shelves = four rows on slope 4" },
      { set: { main_tiers: 1 }, label: "main_tiers = 1" }
    ],
    good: [L([
      "main_shelves = " + D_PROJ,
      "main_tiers = 7",
      "def score(main_shelves, main_layers, main_tiers):",
      "    main_levels = 0",
      "    for main_phases, main_stages in main_shelves:",
      "        gap = main_stages - (main_layers * main_phases + main_tiers)",
      "        main_levels += gap * gap",
      "    return main_levels / len(main_shelves)",
      'print("score at weight 2.0:", round(score(main_shelves, 2.0, main_tiers), 3))'
    ])],
    bad: [{
      name: "always returns the shown score",
      code: L([
        "main_shelves = " + D_PROJ,
        "main_tiers = 7",
        "def score(main_shelves, main_layers, main_tiers):",
        "    main_levels = 0",
        "    for main_phases, main_stages in main_shelves:",
        "        gap = main_stages - (main_layers * main_phases + main_tiers)",
        "        main_levels += gap * gap",
        "    return main_levels / len(main_shelves)",
        "def score(main_shelves, main_layers, main_tiers):",
        "    return 68.167",
        'print("score at weight 2.0:", round(score(main_shelves, 2.0, main_tiers), 3))'
      ])
    }]
  },
  {
    key: "descent:23",
    cases: [
      { set: { main_laps: D_PFALL }, label: "main_laps with slope -3" },
      { set: { main_laps: [[1, 5], [2, 9]] }, label: "main_laps = two rows" },
      { set: { main_rounds: 1 }, label: "main_rounds = 1" },
      { set: { start_weight: 2.0 }, label: "start_weight = 2.0" }
    ],
    good: [L([
      "main_laps = " + D_PROJ,
      "start_weight = 0.0",
      "main_rounds = 7",
      ...dScoreDef("score(main_laps, main_turns, main_rounds)", "main_laps", "main_turns", "main_rounds"),
      'print("starting weight:", start_weight)',
      'print("intercept:", main_rounds)',
      'print("starting score:", round(score(main_laps, start_weight, main_rounds), 3))'
    ])],
    bad: [{
      name: "always returns the shown starting score",
      code: L([
        "main_laps = " + D_PROJ,
        "start_weight = 0.0",
        "main_rounds = 7",
        ...dScoreDef("score(main_laps, main_turns, main_rounds)", "main_laps", "main_turns", "main_rounds"),
        "def score(main_laps, main_turns, main_rounds):",
        "    return 613.5",
        'print("starting weight:", start_weight)',
        'print("intercept:", main_rounds)',
        'print("starting score:", round(score(main_laps, start_weight, main_rounds), 3))'
      ])
    }]
  },
  {
    key: "descent:25",
    cases: [
      { set: { main_shifts: D_PFALL }, label: "main_shifts with slope -3" },
      { set: { main_shifts: D_PFLAT }, label: "main_shifts flat at 7" },
      { set: { main_shifts: [[1, 5], [2, 9]] }, label: "main_shifts = two rows" }
    ],
    good: [L([
      "main_shifts = " + D_PROJ,
      "main_nudges = 7",
      ...dScoreDef("score(main_shifts, main_tweaks, main_nudges)", "main_shifts", "main_tweaks", "main_nudges"),
      ...dSteppedDef("stepped_run(main_shifts, start, main_nudges, step, limit)", "main_shifts", "main_tweaks", "main_nudges", false,
        '    return {"w": main_tweaks, "score": score(main_shifts, main_tweaks, main_nudges), "rounds": rounds, "reason": reason}'),
      "result = stepped_run(main_shifts, 0.0, 7, 0.5, 30)",
      'print("start:", 0.0, "step:", 0.5, "limit:", 30)',
      'print("run result:", result)'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "main_shifts = " + D_PROJ,
        "main_nudges = 7",
        ...dScoreDef("score(main_shifts, main_tweaks, main_nudges)", "main_shifts", "main_tweaks", "main_nudges"),
        ...dSteppedDef("stepped_run(main_shifts, start, main_nudges, step, limit)", "main_shifts", "main_tweaks", "main_nudges", true,
          '    return {"w": main_tweaks, "score": score(main_shifts, main_tweaks, main_nudges), "rounds": rounds, "reason": reason}'),
        "result = stepped_run(main_shifts, 0.0, 7, 0.5, 30)",
        'print("start:", 0.0, "step:", 0.5, "limit:", 30)',
        'print("run result:", result)'
      ])
    }]
  },
  {
    key: "descent:26",
    cases: [
      { set: { main_drops: D_PFLAT }, label: "main_drops flat at 7" },
      { set: { main_drops: [[1, -1], [2, 3]] }, label: "main_drops with a low weight below zero" }
    ],
    good: [L([
      "main_drops = " + D_PROJ,
      "main_falls = 7",
      ...dScoreDef("score(main_drops, main_turns, main_falls)", "main_drops", "main_turns", "main_falls"),
      ...dSteppedDef("stepped_run(main_drops, start, main_falls, step, limit)", "main_drops", "main_turns", "main_falls"),
      "result = stepped_run(main_drops, 0.0, 7, 0.5, 30)",
      "start_score = score(main_drops, 0.0, 7)",
      'end_score = result["score"]',
      'print("score at start:", round(start_score, 3))',
      'print("score at end:", round(end_score, 3))',
      'print("score fell:", end_score < start_score)'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "main_drops = " + D_PROJ,
        "main_falls = 7",
        ...dScoreDef("score(main_drops, main_turns, main_falls)", "main_drops", "main_turns", "main_falls"),
        ...dSteppedDef("stepped_run(main_drops, start, main_falls, step, limit)", "main_drops", "main_turns", "main_falls", true),
        "result = stepped_run(main_drops, 0.0, 7, 0.5, 30)",
        "start_score = score(main_drops, 0.0, 7)",
        'end_score = result["score"]',
        'print("score at start:", round(start_score, 3))',
        'print("score at end:", round(end_score, 3))',
        'print("score fell:", end_score < start_score)'
      ])
    }]
  },
  {
    key: "descent:27",
    cases: [
      { set: { main_dips: D_PFLAT }, label: "main_dips flat at 7" },
      { set: { main_dips: D_PFALL }, label: "main_dips with slope -3" },
      { set: { main_dips: D_SMALL }, label: "main_dips = four rows on slope 4" }
    ],
    good: [L([
      "main_dips = " + D_PROJ,
      "main_dives = 7",
      ...dScoreDef("score(main_dips, main_turns, main_dives)", "main_dips", "main_turns", "main_dives"),
      ...dSteppedDef("stepped_run(main_dips, start, main_dives, step, limit)", "main_dips", "main_turns", "main_dives"),
      "result = stepped_run(main_dips, 0.0, 7, 0.5, 30)",
      'print("rounds used:", result["rounds"])',
      'print("reason:", result["reason"])'
    ])],
    bad: [{
      name: "always reports six rounds and the stopped reason",
      code: L([
        "main_dips = " + D_PROJ,
        "main_dives = 7",
        ...dScoreDef("score(main_dips, main_turns, main_dives)", "main_dips", "main_turns", "main_dives"),
        ...dSteppedDef("stepped_run(main_dips, start, main_dives, step, limit)", "main_dips", "main_turns", "main_dives"),
        "result = stepped_run(main_dips, 0.0, 7, 0.5, 30)",
        'result["rounds"] = 6',
        'result["reason"] = "score stopped falling"',
        'print("rounds used:", result["rounds"])',
        'print("reason:", result["reason"])'
      ])
    }]
  },
  {
    key: "descent:28",
    cases: [
      { set: { main_slides: D_PFALL }, label: "main_slides with slope -3" },
      { set: { main_slides: D_PFLAT }, label: "main_slides flat at 7" },
      { set: { main_slides: D_SMALL }, label: "main_slides = four rows on slope 4" }
    ],
    good: [L([
      "main_slides = " + D_PROJ,
      "main_glides = 7",
      ...dScoreDef("score(main_slides, main_turns, main_glides)", "main_slides", "main_turns", "main_glides"),
      ...dSteppedDef("stepped_run(main_slides, start, main_glides, step, limit)", "main_slides", "main_turns", "main_glides"),
      "main_coasts = stepped_run(main_slides, 0.0, 7, 0.5, 30)",
      'best_model = {"w": main_coasts["w"], "b": 7}',
      'print("best model:", best_model)',
      'print("best weight:", best_model["w"])'
    ])],
    bad: [{
      name: "overwrites the best weight with 3.0",
      code: L([
        "main_slides = " + D_PROJ,
        "main_glides = 7",
        ...dScoreDef("score(main_slides, main_turns, main_glides)", "main_slides", "main_turns", "main_glides"),
        ...dSteppedDef("stepped_run(main_slides, start, main_glides, step, limit)", "main_slides", "main_turns", "main_glides"),
        "main_coasts = stepped_run(main_slides, 0.0, 7, 0.5, 30)",
        'main_coasts["w"] = 3.0',
        'best_model = {"w": main_coasts["w"], "b": 7}',
        'print("best model:", best_model)',
        'print("best weight:", best_model["w"])'
      ])
    }]
  },
  {
    key: "descent:31",
    cases: [
      { set: { main_drifts: D_PFALL }, label: "main_drifts with slope -3" },
      { set: { new_x: [1.0, 2.5] }, label: "new_x = [1.0, 2.5]" },
      { set: { main_drifts: D_PFLAT }, label: "main_drifts flat at 7" }
    ],
    good: [L([
      "main_drifts = " + D_PROJ,
      "main_climbs = 7",
      ...dScoreDef("score(main_drifts, main_turns, main_climbs)", "main_drifts", "main_turns", "main_climbs"),
      ...dSteppedDef("stepped_run(main_drifts, start, main_climbs, step, limit)", "main_drifts", "main_turns", "main_climbs"),
      "result = stepped_run(main_drifts, 0.0, 7, 0.5, 30)",
      "start_score = score(main_drifts, 0.0, 7)",
      'end_score = result["score"]',
      'best_model = {"w": result["w"], "b": 7}',
      "new_x = [4.0, 8.5, 11.0]",
      'new_guesses = [round(best_model["w"] * x + best_model["b"], 3) for x in new_x]',
      'print("rows:", len(main_drifts))',
      'print("score at start:", round(start_score, 3))',
      'print("score at end:", round(end_score, 3))',
      'print("rounds used:", result["rounds"])',
      'print("reason:", result["reason"])',
      'print("best model:", best_model)',
      'print("new guesses:", new_guesses)'
    ])],
    bad: [{
      name: "always prints the shown guesses",
      code: L([
        "main_drifts = " + D_PROJ,
        "main_climbs = 7",
        ...dScoreDef("score(main_drifts, main_turns, main_climbs)", "main_drifts", "main_turns", "main_climbs"),
        ...dSteppedDef("stepped_run(main_drifts, start, main_climbs, step, limit)", "main_drifts", "main_turns", "main_climbs"),
        "result = stepped_run(main_drifts, 0.0, 7, 0.5, 30)",
        "start_score = score(main_drifts, 0.0, 7)",
        'end_score = result["score"]',
        'best_model = {"w": result["w"], "b": 7}',
        "new_x = [4.0, 8.5, 11.0]",
        "new_guesses = [19.0, 32.5, 40.0]",
        'print("rows:", len(main_drifts))',
        'print("score at start:", round(start_score, 3))',
        'print("score at end:", round(end_score, 3))',
        'print("rounds used:", result["rounds"])',
        'print("reason:", result["reason"])',
        'print("best model:", best_model)',
        'print("new guesses:", new_guesses)'
      ])
    }]
  },
  {
    key: "descent:32",
    cases: [
      { set: { main_ramps: D_PFALL }, label: "main_ramps with slope -3" },
      { set: { main_ramps: D_SMALL }, label: "main_ramps = four rows on slope 4" }
    ],
    good: [L([
      "main_ramps = " + D_PROJ,
      "main_hills = 7",
      "low_w = 3.0",
      "low_s = 0.0",
      ...dScoreDef("score(main_ramps, main_turns, main_hills)", "main_ramps", "main_turns", "main_hills"),
      ...dSteppedDef("stepped_run(main_ramps, start, main_hills, step, limit)", "main_ramps", "main_turns", "main_hills"),
      "result = stepped_run(main_ramps, 0.0, 7, 0.05, 5)",
      'print("end weight:", round(result["w"], 3))',
      'print("end score:", round(result["score"], 3))',
      'print("rounds used:", result["rounds"])',
      'print("reason:", result["reason"])',
      'print("lowest row weight:", low_w, "lowest row score:", low_s)',
      'print("run reached lowest row:", round(result["w"], 3) == low_w and round(result["score"], 3) == low_s)'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "main_ramps = " + D_PROJ,
        "main_hills = 7",
        "low_w = 3.0",
        "low_s = 0.0",
        ...dScoreDef("score(main_ramps, main_turns, main_hills)", "main_ramps", "main_turns", "main_hills"),
        ...dSteppedDef("stepped_run(main_ramps, start, main_hills, step, limit)", "main_ramps", "main_turns", "main_hills", true),
        "result = stepped_run(main_ramps, 0.0, 7, 0.05, 5)",
        'print("end weight:", round(result["w"], 3))',
        'print("end score:", round(result["score"], 3))',
        'print("rounds used:", result["rounds"])',
        'print("reason:", result["reason"])',
        'print("lowest row weight:", low_w, "lowest row score:", low_s)',
        'print("run reached lowest row:", round(result["w"], 3) == low_w and round(result["score"], 3) == low_s)'
      ])
    }]
  },
  {
    key: "descent:33",
    cases: [
      { set: { main_ridges: D_PFALL }, label: "main_ridges with slope -3" },
      { set: { main_ridges: D_PFLAT }, label: "main_ridges flat at 7" },
      { set: { main_ridges: D_SMALL }, label: "main_ridges = four rows on slope 4" }
    ],
    good: [L([
      "main_ridges = " + D_PROJ,
      "main_valleys = 7",
      ...dScoreDef("score(main_ridges, main_turns, main_valleys)", "main_ridges", "main_turns", "main_valleys"),
      ...dSteppedDef("stepped_run(main_ridges, start, main_valleys, step, limit)", "main_ridges", "main_turns", "main_valleys"),
      "results = []",
      "for step in [0.25, 0.5]:",
      "    result = stepped_run(main_ridges, 0.0, 7, step, 30)",
      "    results.append(result)",
      '    print("step:", step, "end weight:", round(result["w"], 3), "end score:", round(result["score"], 3), "rounds used:", result["rounds"])',
      'print("same low weight:", results[0]["w"] == results[1]["w"])'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "main_ridges = " + D_PROJ,
        "main_valleys = 7",
        ...dScoreDef("score(main_ridges, main_turns, main_valleys)", "main_ridges", "main_turns", "main_valleys"),
        ...dSteppedDef("stepped_run(main_ridges, start, main_valleys, step, limit)", "main_ridges", "main_turns", "main_valleys", true),
        "results = []",
        "for step in [0.25, 0.5]:",
        "    result = stepped_run(main_ridges, 0.0, 7, step, 30)",
        "    results.append(result)",
        '    print("step:", step, "end weight:", round(result["w"], 3), "end score:", round(result["score"], 3), "rounds used:", result["rounds"])',
        'print("same low weight:", results[0]["w"] == results[1]["w"])'
      ])
    }]
  },
  {
    key: "descent:35",
    cases: [
      { set: { raw_ledges: D_PFALL }, label: "raw_ledges with slope -3" },
      { set: { raw_ledges: D_PFLAT }, label: "raw_ledges flat at 7" },
      { set: { raw_ledges: D_SMALL }, label: "raw_ledges = four rows on slope 4" }
    ],
    good: [L([
      "raw_ledges = " + D_PROJ,
      "raw_shelves = 7",
      ...dScoreDef("score(raw_ledges, raw_turns, raw_shelves)", "raw_ledges", "raw_turns", "raw_shelves"),
      ...dSteppedDef("stepped_run(raw_ledges, start, raw_shelves, step, limit)", "raw_ledges", "raw_turns", "raw_shelves"),
      "results = []",
      "for start in [0.0, 7.0]:",
      "    result = stepped_run(raw_ledges, start, 7, 0.5, 30)",
      "    results.append(result)",
      '    print("start:", start, "end weight:", round(result["w"], 3), "end score:", round(result["score"], 3), "rounds used:", result["rounds"])',
      'print("same low weight:", results[0]["w"] == results[1]["w"])'
    ])],
    bad: [{
      name: "always reports the shown results",
      code: L([
        "raw_ledges = " + D_PROJ,
        "raw_shelves = 7",
        ...dScoreDef("score(raw_ledges, raw_turns, raw_shelves)", "raw_ledges", "raw_turns", "raw_shelves"),
        ...dSteppedDef("stepped_run(raw_ledges, start, raw_shelves, step, limit)", "raw_ledges", "raw_turns", "raw_shelves"),
        "results = []",
        "for start in [0.0, 7.0]:",
        "    result = stepped_run(raw_ledges, start, 7, 0.5, 30)",
        '    result["w"] = 3.0',
        '    result["score"] = 0.0',
        '    result["rounds"] = 6 if start == 0.0 else 8',
        "    results.append(result)",
        '    print("start:", start, "end weight:", round(result["w"], 3), "end score:", round(result["score"], 3), "rounds used:", result["rounds"])',
        'print("same low weight:", results[0]["w"] == results[1]["w"])'
      ])
    }]
  },
  {
    key: "descent:37",
    cases: [
      { set: { raw_tiers: D_PFALL }, label: "raw_tiers with slope -3" },
      { set: { raw_tiers: D_PFLAT }, label: "raw_tiers flat at 7" },
      { set: { weights: D_W2 }, label: "weights = [0.0, 2.0, 2.5, 5.5, 8.0]" }
    ],
    good: [L([
      "raw_tiers = " + D_PROJ,
      "raw_layers = 7",
      "weights = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0]",
      ...dScoreDef("score(raw_tiers, w, raw_layers)", "raw_tiers", "w", "raw_layers"),
      ...dSteppedDef("stepped_run(raw_tiers, start, raw_layers, step, limit)", "raw_tiers", "w", "raw_layers"),
      'print("weight".ljust(8) + "score".rjust(10))',
      "low_w = weights[0]",
      "low_s = score(raw_tiers, low_w, raw_layers)",
      "for w in weights:",
      "    s = score(raw_tiers, w, raw_layers)",
      '    print(str(w).ljust(8) + str(round(s, 3)).rjust(10))',
      "    if s < low_s:",
      "        low_w = w",
      "        low_s = s",
      'print("lowest row:", low_w, "score:", round(low_s, 3))',
      "result = stepped_run(raw_tiers, 0.0, 7, 0.5, 30)",
      'print("run end weight:", round(result["w"], 3), "run end score:", round(result["score"], 3))',
      'print("run reached lowest row:", low_w == round(result["w"], 3) and round(low_s, 3) == round(result["score"], 3))'
    ])],
    bad: [{
      name: "only tries the up side in the run",
      code: L([
        "raw_tiers = " + D_PROJ,
        "raw_layers = 7",
        "weights = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0]",
        ...dScoreDef("score(raw_tiers, w, raw_layers)", "raw_tiers", "w", "raw_layers"),
        ...dSteppedDef("stepped_run(raw_tiers, start, raw_layers, step, limit)", "raw_tiers", "w", "raw_layers", true),
        'print("weight".ljust(8) + "score".rjust(10))',
        "low_w = weights[0]",
        "low_s = score(raw_tiers, low_w, raw_layers)",
        "for w in weights:",
        "    s = score(raw_tiers, w, raw_layers)",
        '    print(str(w).ljust(8) + str(round(s, 3)).rjust(10))',
        "    if s < low_s:",
        "        low_w = w",
        "        low_s = s",
        'print("lowest row:", low_w, "score:", round(low_s, 3))',
        "result = stepped_run(raw_tiers, 0.0, 7, 0.5, 30)",
        'print("run end weight:", round(result["w"], 3), "run end score:", round(result["score"], 3))',
        'print("run reached lowest row:", low_w == round(result["w"], 3) and round(low_s, 3) == round(result["score"], 3))'
      ])
    }]
  },
  {
    key: "descent:38",
    cases: [
      { set: { best_model: { w: 2.0, b: 1 } }, label: "best_model = {w: 2.0, b: 1}" },
      { set: { new_x: [1.0, 2.0] }, label: "new_x = [1.0, 2.0]" },
      { set: { best_model: { w: 0.5, b: 3 }, new_x: [0.0, 3.5, 6.0] }, label: "other model and rows" }
    ],
    good: [L([
      'best_model = {"w": 3.0, "b": 7}',
      "new_x = [4.0, 8.5, 11.0]",
      'print("x".ljust(8) + "guess".rjust(8))',
      "for x in new_x:",
      '    guess = best_model["w"] * x + best_model["b"]',
      '    print(str(x).ljust(8) + str(round(guess, 3)).rjust(8))',
      'print("rows shown:", len(new_x))'
    ])],
    bad: [{
      name: "overwrites the model with w = 3.0 and b = 7",
      code: L([
        'best_model = {"w": 3.0, "b": 7}',
        "new_x = [4.0, 8.5, 11.0]",
        'best_model["w"] = 3.0',
        'best_model["b"] = 7',
        'print("x".ljust(8) + "guess".rjust(8))',
        "for x in new_x:",
        '    guess = best_model["w"] * x + best_model["b"]',
        '    print(str(x).ljust(8) + str(round(guess, 3)).rjust(8))',
        'print("rows shown:", len(new_x))'
      ])
    }]
  },
  {
    key: "descent:39",
    cases: [
      { set: { raw_levels: D_PFALL }, label: "raw_levels with slope -3" },
      { set: { new_x: [1.0, 2.0] }, label: "new_x = [1.0, 2.0]" },
      { set: { raw_levels: D_PFLAT }, label: "raw_levels flat at 7" }
    ],
    good: [L([
      "raw_levels = " + D_PROJ,
      "raw_stages = 7",
      ...dScoreDef("score(raw_levels, raw_turns, raw_stages)", "raw_levels", "raw_turns", "raw_stages"),
      ...dSteppedDef("stepped_run(raw_levels, start, raw_stages, step, limit)", "raw_levels", "raw_turns", "raw_stages"),
      "result = stepped_run(raw_levels, 0.0, 7, 0.5, 30)",
      "start_score = score(raw_levels, 0.0, 7)",
      'end_score = result["score"]',
      'best_model = {"w": result["w"], "b": 7}',
      "new_x = [4.0, 8.5, 11.0]",
      'checks_passed = end_score < start_score and result["rounds"] > 0 and result["reason"] == "score stopped falling" and len(new_x) == 3',
      'print("rows:", len(raw_levels))',
      'print("score at start:", round(start_score, 3))',
      'print("score at end:", round(end_score, 3))',
      'print("rounds used:", result["rounds"])',
      'print("reason:", result["reason"])',
      'print("best model:", best_model)',
      'print("x".ljust(8) + "guess".rjust(8))',
      "for x in new_x:",
      '    guess = best_model["w"] * x + best_model["b"]',
      '    print(str(x).ljust(8) + str(round(guess, 3)).rjust(8))',
      'print("rows guessed:", len(new_x))',
      'print("lower after:", end_score < start_score)',
      'print("checks passed:", checks_passed)'
    ])],
    bad: [{
      name: "only tries the up side",
      code: L([
        "raw_levels = " + D_PROJ,
        "raw_stages = 7",
        ...dScoreDef("score(raw_levels, raw_turns, raw_stages)", "raw_levels", "raw_turns", "raw_stages"),
        ...dSteppedDef("stepped_run(raw_levels, start, raw_stages, step, limit)", "raw_levels", "raw_turns", "raw_stages", true),
        "result = stepped_run(raw_levels, 0.0, 7, 0.5, 30)",
        "start_score = score(raw_levels, 0.0, 7)",
        'end_score = result["score"]',
        'best_model = {"w": result["w"], "b": 7}',
        "new_x = [4.0, 8.5, 11.0]",
        'checks_passed = end_score < start_score and result["rounds"] > 0 and result["reason"] == "score stopped falling" and len(new_x) == 3',
        'print("rows:", len(raw_levels))',
        'print("score at start:", round(start_score, 3))',
        'print("score at end:", round(end_score, 3))',
        'print("rounds used:", result["rounds"])',
        'print("reason:", result["reason"])',
        'print("best model:", best_model)',
        'print("x".ljust(8) + "guess".rjust(8))',
        "for x in new_x:",
        '    guess = best_model["w"] * x + best_model["b"]',
        '    print(str(x).ljust(8) + str(round(guess, 3)).rjust(8))',
        'print("rows guessed:", len(new_x))',
        'print("lower after:", end_score < start_score)',
        'print("checks passed:", checks_passed)'
      ])
    }]
  }
];

SPECS.push(...DESCENT_FIXED);
