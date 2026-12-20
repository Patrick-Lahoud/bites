// Build 204 logic specs: backtest branching items 1, 5, 18, 30, 36, 40.
const rows10 = `rows = [
    ["2026-05-01", 20, 0],
    ["2026-05-02", 22, 0],
    ["2026-05-03", 21, 0],
    ["2026-05-04", 23, 1],
    ["2026-05-05", 24, 1],
    ["2026-05-06", 22, 0],
    ["2026-05-07", 25, 1],
    ["2026-05-08", 23, 0],
    ["2026-05-09", 24, 1],
    ["2026-05-10", 26, 1]
]`;

/* ---------- backtest:1 ---------- */
const good1 = `${rows10}
shuffled_test_idx = [2, 5, 8]
test_dates = []
train_dates = []
for i in range(len(rows)):
    if i in shuffled_test_idx:
        test_dates.append(rows[i][0])
    else:
        train_dates.append(rows[i][0])
print("test dates:", test_dates)
print("train dates:", train_dates)
print("train goes past test:", max(train_dates) > min(test_dates))
print("a shuffled test set lets the model peek at the future")`;
const bad1 = `${rows10}
shuffled_test_idx = [2, 5, 8]
test_dates = []
train_dates = []
for i in range(len(rows)):
    if i in shuffled_test_idx:
        test_dates.append(rows[i][0])
    else:
        train_dates.append(rows[i][0])
print("test dates:", ["2026-05-03", "2026-05-06", "2026-05-09"])
print("train dates:", ["2026-05-01", "2026-05-02", "2026-05-04", "2026-05-05", "2026-05-07", "2026-05-08", "2026-05-10"])
print("train goes past test:", True)
print("a shuffled test set lets the model peek at the future")`;

/* ---------- backtest:5 ---------- */
const probe12 = `probe = [
    ["2026-06-01", 20, 0],
    ["2026-06-02", 22, 0],
    ["2026-06-03", 21, 0],
    ["2026-06-04", 23, 1],
    ["2026-06-05", 22, 0],
    ["2026-06-06", 24, 1],
    ["2026-06-07", 22, 0],
    ["2026-06-08", 25, 1],
    ["2026-06-09", 23, 0],
    ["2026-06-10", 24, 1],
    ["2026-06-11", 26, 1],
    ["2026-06-12", 24, 1]
]`;
const good5 = `${probe12}
train = probe[:7]
test = probe[7:]
cut = sum(row[1] for row in train) / len(train)
test_labels = [row[2] for row in test]
test_preds = [1 if row[1] > cut else 0 for row in test]
matches = sum(1 for a, b in zip(test_labels, test_preds) if a == b)
print("train rows:", len(train), "test rows:", len(test))
print("cut from train:", round(cut, 2))
print("test labels:", test_labels)
print("test predictions:", test_preds)
print("test accuracy:", round(matches / len(test_labels), 2))`;
const bad5 = `${probe12}
train = probe[:7]
test = probe[7:]
cut = sum(row[1] for row in train) / len(train)
test_labels = [row[2] for row in test]
test_preds = [1 if row[1] > cut else 0 for row in test]
test_preds = [1 for row in test]
matches = sum(1 for a, b in zip(test_labels, test_preds) if a == b)
print("train rows:", len(train), "test rows:", len(test))
print("cut from train:", round(cut, 2))
print("test labels:", test_labels)
print("test predictions:", test_preds)
print("test accuracy:", round(matches / len(test_labels), 2))`;

/* ---------- project tasks 18, 30, 36, 40 ---------- */
function projectRows(list) {
  return "rows = [\n" + list.map((r) => `    [${JSON.stringify(r[0])}, ${r[1]}, ${r[2]}]`).join(",\n") + "\n]";
}
function projectCode(o) {
  const cmp = o.cmp || ">";
  const lines = [];
  lines.push(projectRows(o.rows));
  lines.push(`def accuracy(labels, preds):
    return round(sum(1 for a, b in zip(labels, preds) if a == b) / len(labels), 2)`);
  lines.push(`train = rows[:${o.k}]
test = rows[${o.k}:]`);
  if (o.style === "18") {
    lines.push(`dates = [row[0] for row in rows]
dates_ok = dates == sorted(dates)
print("rows:", len(rows), "dates ok:", dates_ok, "train:", len(train), "test:", len(test), "test after train:", min(row[0] for row in test) > max(row[0] for row in train))`);
  }
  if (o.style === "40") {
    lines.push(`print("train:", len(train), train[0][0] + ".." + train[-1][0], "test:", len(test), test[0][0] + ".." + test[-1][0])`);
  }
  lines.push(`train_cut = sum(row[1] for row in train) / len(train)
all_cut = sum(row[1] for row in rows) / len(rows)
test_mean = sum(row[1] for row in test) / len(test)`);
  if (o.style === "18") {
    lines.push(`print("train mean:", round(train_cut, 2), "all mean:", round(all_cut, 2))`);
  } else if (o.style === "36") {
    lines.push(`print("cut from train:", round(train_cut, 2), "all cut:", round(all_cut, 2))`);
  } else {
    lines.push(`print("cut from train:", round(train_cut, 2), "all cut:", round(all_cut, 2), "test mean:", round(test_mean, 2))`);
  }
  lines.push(`test_labels = [row[2] for row in test]
leaked = accuracy(test_labels, [1 if row[1] ${cmp} all_cut else 0 for row in test])
honest = accuracy(test_labels, [1 if row[1] ${cmp} train_cut else 0 for row in test])`);
  if (o.style === "18") {
    lines.push(`print("leaked score:", leaked, "honest score:", honest)`);
  } else {
    lines.push(`print("leaked score:", leaked, "honest score:", honest, "leaked lower:", leaked < honest)`);
  }
  lines.push(`ones = sum(row[2] for row in train)
zeros = len(train) - ones
baseline = 1 if ones > zeros else 0
base_acc = accuracy(test_labels, [baseline for row in test])`);
  if (o.style === "18" || o.style === "30") {
    lines.push(`print("baseline label:", baseline, "accuracy:", base_acc, "honest beats baseline:", honest > base_acc)`);
  } else {
    lines.push(`print("baseline label:", baseline, "accuracy:", base_acc, "beats baseline:", honest > base_acc)`);
  }
  if (o.style === "36") {
    lines.push(`errors = [round(abs(row[1] - train_cut), 2) for row in test]
print("baseline errors:", errors, "mean error:", round(sum(errors) / len(errors), 2))`);
  }
  lines.push(`print("step", "date", "cut", "pred", "label", "score")
records = []
for i in range(${o.k}, ${o.k + o.steps}):
    past = rows[:i]
    cut = sum(row[1] for row in past) / len(past)
    row = rows[i]
    pred = 1 if row[1] ${cmp} cut else 0
    score = 1.0 if pred == row[2] else 0.0
    step = i - ${o.k - 1}
    records.append((step, row[0], cut, pred, row[2], score, row[1]))
    print(step, row[0], round(cut, 2), pred, row[2], score)
scores = [record[5] for record in records]
worst = records[0]
for record in records:
    if record[5] < worst[5]:
        worst = record
print("scores:", scores, "count:", len(scores), "mean score:", round(sum(scores) / len(scores), 2))`);
  if (o.style === "36" || o.style === "40") {
    lines.push(`print("worst step:", worst[0], "date:", worst[1], "row:", worst[6], worst[4], worst[3], "cut", round(worst[2], 2))`);
  } else {
    lines.push(`print("worst step:", worst[0])`);
  }
  return lines.join("\n");
}

const b18Rows = [
  ["2028-04-01", 16, 0],
  ["2028-04-02", 14, 0],
  ["2028-04-03", 15, 0],
  ["2028-04-04", 12, 1],
  ["2028-04-05", 11, 1],
  ["2028-04-06", 14, 1]
];
const b30Rows = [
  ["2028-06-01", 14, 0],
  ["2028-06-02", 16, 0],
  ["2028-06-03", 15, 0],
  ["2028-06-04", 17, 0],
  ["2028-06-05", 16, 1],
  ["2028-06-06", 19, 1],
  ["2028-06-07", 15.8, 1],
  ["2028-06-08", 21, 1]
];
const b36Rows = [
  ["2028-07-01", 22, 0],
  ["2028-07-02", 24, 0],
  ["2028-07-03", 23, 0],
  ["2028-07-04", 25, 1],
  ["2028-07-05", 24, 1],
  ["2028-07-06", 30, 1]
];
const b40Rows = [
  ["2029-01-05", 41, 0],
  ["2029-01-06", 43, 0],
  ["2029-01-07", 42, 0],
  ["2029-01-08", 44, 1],
  ["2029-01-09", 43, 1],
  ["2029-01-10", 47, 1]
];

const opts = {
  18: { rows: b18Rows, k: 3, steps: 3, style: "18" },
  30: { rows: b30Rows, k: 5, steps: 3, style: "30" },
  36: { rows: b36Rows, k: 4, steps: 2, style: "36" },
  40: { rows: b40Rows, k: 4, steps: 2, style: "40" }
};
const boundaryRows = {
  18: [
    ["2028-04-01", 10, 0],
    ["2028-04-02", 10, 0],
    ["2028-04-03", 10, 0],
    ["2028-04-04", 10, 1],
    ["2028-04-05", 5, 1],
    ["2028-04-06", 12, 1]
  ],
  30: [
    ["2028-06-01", 10, 0],
    ["2028-06-02", 10, 0],
    ["2028-06-03", 10, 0],
    ["2028-06-04", 10, 0],
    ["2028-06-05", 10, 0],
    ["2028-06-06", 10, 1],
    ["2028-06-07", 5, 1],
    ["2028-06-08", 12, 1]
  ],
  36: [
    ["2028-07-01", 10, 0],
    ["2028-07-02", 10, 0],
    ["2028-07-03", 10, 0],
    ["2028-07-04", 10, 0],
    ["2028-07-05", 10, 1],
    ["2028-07-06", 12, 1]
  ],
  40: [
    ["2029-01-05", 10, 0],
    ["2029-01-06", 10, 0],
    ["2029-01-07", 10, 0],
    ["2029-01-08", 10, 0],
    ["2029-01-09", 10, 1],
    ["2029-01-10", 12, 1]
  ]
};
const labelRows = (rows, k, flip) => rows.map((r, i) => [r[0], r[1], flip(i, r)]);
const labelVariant = {
  18: [[16, 1], [14, 1], [15, 0], [12, 1], [11, 0], [14, 1]],
  30: [[14, 1], [16, 1], [15, 1], [17, 0], [16, 1], [19, 0], [15.8, 0], [21, 1]],
  36: [[22, 1], [24, 1], [23, 0], [25, 1], [24, 0], [30, 0]],
  40: [[41, 1], [43, 1], [42, 0], [44, 1], [43, 0], [47, 1]]
};
function variantRows(id) {
  const base = opts[id].rows;
  const vals = labelVariant[id];
  return base.map((r, i) => [r[0], vals[i][0], vals[i][1]]);
}

export const SPECS = [
  {
    key: "backtest:1",
    cases: [
      { set: { shuffled_test_idx: [0, 3, 6] }, label: "shuffled_test_idx = [0, 3, 6]" },
      { set: { shuffled_test_idx: [7, 8, 9] }, label: "shuffled_test_idx = [7, 8, 9]" },
      { set: { shuffled_test_idx: [1, 4] }, label: "shuffled_test_idx = [1, 4]" }
    ],
    good: [good1],
    bad: [{ name: "prints the default dates and verdict", code: bad1 }]
  },
  {
    key: "backtest:5",
    cases: [
      {
        set: {
          test: [
            ["2026-07-01", 30, 1],
            ["2026-07-02", 25, 0],
            ["2026-07-03", 22, 1],
            ["2026-07-04", 23, 1]
          ]
        },
        label: "test rows with a count equal to the cut"
      },
      {
        set: {
          train: [
            ["2026-05-01", 10, 0],
            ["2026-05-02", 20, 0],
            ["2026-05-03", 30, 0]
          ]
        },
        label: "train rows with cut 20.0"
      },
      {
        set: {
          test: [
            ["2026-07-01", 22, 1],
            ["2026-07-02", 23, 1]
          ]
        },
        label: "test rows where only 23 is above the cut"
      }
    ],
    good: [good5],
    bad: [{ name: "predicts 1 for every test row", code: bad5 }]
  },
  ...["18", "30", "36", "40"].map((id) => ({
    key: `backtest:${id}`,
    cases: [
      { set: { rows: boundaryRows[id] }, label: "rows with counts equal to the cut" },
      { set: { rows: variantRows(id) }, label: "rows with other labels and values" }
    ],
    good: [projectCode(opts[id])],
    bad: [{ name: "uses >= instead of >", code: projectCode({ ...opts[id], cmp: ">=" }) }]
  })),
  {
    "key": "backtest:24",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "2028-05-02",
              10,
              0
            ],
            [
              "2028-05-08",
              30,
              1
            ],
            [
              "2028-05-01",
              12,
              0
            ],
            [
              "2028-05-04",
              25,
              1
            ],
            [
              "2028-05-03",
              11,
              0
            ],
            [
              "2028-05-06",
              28,
              1
            ],
            [
              "2028-05-05",
              20,
              1
            ],
            [
              "2028-05-07",
              26,
              1
            ]
          ]
        },
        "label": "eight other rows in scrambled order"
      },
      {
        "set": {
          "rows": [
            [
              "2028-06-01",
              5,
              1
            ],
            [
              "2028-06-02",
              6,
              0
            ],
            [
              "2028-06-03",
              7,
              0
            ],
            [
              "2028-06-04",
              8,
              0
            ],
            [
              "2028-06-05",
              9,
              1
            ],
            [
              "2028-06-06",
              10,
              0
            ],
            [
              "2028-06-07",
              11,
              0
            ],
            [
              "2028-06-08",
              12,
              1
            ]
          ]
        },
        "label": "rows where the baseline is 0"
      },
      {
        "call": "print(split_rows(rows, 5)[0][-1][0], cut_mean(rows[:5]))",
        "label": "split_rows(rows, 5) and cut_mean(rows[:5])"
      }
    ],
    "good": [
      "import numpy as np\nrows = [[\"2028-05-07\", 17, 0], [\"2028-05-02\", 22, 0], [\"2028-05-08\", 25, 1], [\"2028-05-01\", 24, 0], [\"2028-05-05\", 24, 1], [\"2028-05-06\", 23, 1], [\"2028-05-03\", 23, 1], [\"2028-05-04\", 25, 0]]\nrows.sort(key=lambda r: r[0])\ndef split_rows(data, n):\n    return data[:n], data[n:]\ndef cut_mean(data):\n    return round(sum(r[1] for r in data) / len(data), 2)\ndef score(test, cut):\n    hits = 0\n    for d, v, label in test:\n        guess = 1 if v > cut else 0\n        hits += int(guess == label)\n    return round(hits / len(test), 2)\ndef labels_of(data):\n    return [r[2] for r in data]\ndef accuracy(labels, guess):\n    return round(sum(1 for x in labels if x == guess) / len(labels), 2)\ntrain, test = split_rows(rows, 5)\ndates = [r[0] for r in rows]\nprint(\"sorted dates:\", dates == sorted(dates))\nprint(f\"train: {len(train)} {train[0][0]}..{train[-1][0]} test: {len(test)} {test[0][0]}..{test[-1][0]}\")\ncut_train = cut_mean(train)\ncut_all = cut_mean(rows)\nprint(\"cut from train:\", cut_train, \"cut from all:\", cut_all)\nleaked = score(test, cut_all)\nhonest = score(test, cut_train)\nprint(\"leaked score:\", leaked, \"honest score:\", honest, \"honest lower:\", honest < leaked)\ntrain_labels = labels_of(train)\nbaseline = max(set(train_labels), key=train_labels.count)\nbase_acc = accuracy(labels_of(test), baseline)\nprint(\"baseline label:\", baseline, \"accuracy:\", base_acc, \"honest beats baseline:\", honest > base_acc)"
    ],
    "bad": [
      {
        "name": "prints the shown output for any input",
        "code": "import builtins as _builtins\nprint = lambda *a, **k: None\nimport numpy as np\nrows = [[\"2028-05-07\", 17, 0], [\"2028-05-02\", 22, 0], [\"2028-05-08\", 25, 1], [\"2028-05-01\", 24, 0], [\"2028-05-05\", 24, 1], [\"2028-05-06\", 23, 1], [\"2028-05-03\", 23, 1], [\"2028-05-04\", 25, 0]]\nrows.sort(key=lambda r: r[0])\ndef split_rows(data, n):\n    return data[:n], data[n:]\ndef cut_mean(data):\n    return round(sum(r[1] for r in data) / len(data), 2)\ndef score(test, cut):\n    hits = 0\n    for d, v, label in test:\n        guess = 1 if v > cut else 0\n        hits += int(guess == label)\n    return round(hits / len(test), 2)\ndef labels_of(data):\n    return [r[2] for r in data]\ndef accuracy(labels, guess):\n    return round(sum(1 for x in labels if x == guess) / len(labels), 2)\ntrain, test = split_rows(rows, 5)\ndates = [r[0] for r in rows]\nprint(\"sorted dates:\", dates == sorted(dates))\nprint(f\"train: {len(train)} {train[0][0]}..{train[-1][0]} test: {len(test)} {test[0][0]}..{test[-1][0]}\")\ncut_train = cut_mean(train)\ncut_all = cut_mean(rows)\nprint(\"cut from train:\", cut_train, \"cut from all:\", cut_all)\nleaked = score(test, cut_all)\nhonest = score(test, cut_train)\nprint(\"leaked score:\", leaked, \"honest score:\", honest, \"honest lower:\", honest < leaked)\ntrain_labels = labels_of(train)\nbaseline = max(set(train_labels), key=train_labels.count)\nbase_acc = accuracy(labels_of(test), baseline)\nprint(\"baseline label:\", baseline, \"accuracy:\", base_acc, \"honest beats baseline:\", honest > base_acc)\n_builtins.print('sorted dates: true\\ntrain: 5 2028-05-01..2028-05-05 test: 3 2028-05-06..2028-05-08\\ncut from train: 23.6 cut from all: 22.88\\nleaked score: 1.0 honest score: 0.67 honest lower: true\\nbaseline label: 0 accuracy: 0.33 honest beats baseline: true')\n"
      }
    ]
  },

  {
    "key": "backtest:2",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "2026-05-03",
              21,
              0
            ],
            [
              "2026-05-01",
              20,
              0
            ],
            [
              "2026-05-02",
              22,
              0
            ],
            [
              "2026-05-04",
              23,
              1
            ],
            [
              "2026-05-05",
              24,
              1
            ]
          ]
        },
        "label": "five rows, dates out of order"
      }
    ],
    "good": [
      "rows = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\ndates = [row[0] for row in rows]\nprint(\"rows:\", len(rows))\nprint(\"dates in order:\", dates == sorted(dates))\nprint(\"first date:\", rows[0][0], \"last date:\", rows[-1][0])\nprint(\"the model says whether a day is busy from its count.\")"
    ],
    "bad": [
      {
        "name": "always says the dates are in order",
        "code": "rows = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\ndates = [row[0] for row in rows]\nprint(\"rows:\", len(rows))\nprint(\"dates in order:\", True)\nprint(\"first date:\", rows[0][0], \"last date:\", rows[-1][0])\nprint(\"the model says whether a day is busy from its count.\")"
      }
    ]
  },
  {
    "key": "backtest:4",
    "cases": [
      {
        "set": {
          "trial": [
            [
              "2026-07-01",
              20,
              0
            ],
            [
              "2026-07-02",
              22,
              0
            ],
            [
              "2026-07-03",
              21,
              0
            ],
            [
              "2026-07-04",
              23,
              1
            ],
            [
              "2026-07-05",
              22,
              0
            ],
            [
              "2026-07-06",
              24,
              1
            ],
            [
              "2026-07-07",
              22,
              0
            ],
            [
              "2026-07-08",
              25,
              1
            ],
            [
              "2026-07-09",
              23,
              0
            ]
          ]
        },
        "label": "nine trial rows (train 7, test 2)"
      }
    ],
    "good": [
      "trial = [\n    [\"2026-06-01\", 20, 0],\n    [\"2026-06-02\", 22, 0],\n    [\"2026-06-03\", 21, 0],\n    [\"2026-06-04\", 23, 1],\n    [\"2026-06-05\", 22, 0],\n    [\"2026-06-06\", 24, 1],\n    [\"2026-06-07\", 22, 0],\n    [\"2026-06-08\", 25, 1],\n    [\"2026-06-09\", 23, 0],\n    [\"2026-06-10\", 24, 1],\n    [\"2026-06-11\", 26, 1],\n    [\"2026-06-12\", 24, 1],\n]\ntrain = trial[:7]\ntest = trial[7:]\ntrain_dates = {row[0] for row in train}\ntest_dates = {row[0] for row in test}\nprint(\"train:\", len(train), \"test:\", len(test))\nprint(\"lengths add up:\", len(train) + len(test) == len(trial))\nprint(\"test comes after train:\", min(test_dates) > max(train_dates))\nprint(\"no date on both sides:\", len(train_dates & test_dates) == 0)"
    ],
    "bad": [
      {
        "name": "hardcodes the shown lengths",
        "code": "trial = [\n    [\"2026-06-01\", 20, 0],\n    [\"2026-06-02\", 22, 0],\n    [\"2026-06-03\", 21, 0],\n    [\"2026-06-04\", 23, 1],\n    [\"2026-06-05\", 22, 0],\n    [\"2026-06-06\", 24, 1],\n    [\"2026-06-07\", 22, 0],\n    [\"2026-06-08\", 25, 1],\n    [\"2026-06-09\", 23, 0],\n    [\"2026-06-10\", 24, 1],\n    [\"2026-06-11\", 26, 1],\n    [\"2026-06-12\", 24, 1],\n]\ntrain = trial[:7]\ntest = trial[7:]\ntrain_dates = {row[0] for row in train}\ntest_dates = {row[0] for row in test}\nprint(\"train: 7 test: 5\")\nprint(\"lengths add up:\", len(train) + len(test) == len(trial))\nprint(\"test comes after train:\", min(test_dates) > max(train_dates))\nprint(\"no date on both sides:\", len(train_dates & test_dates) == 0)"
      }
    ]
  },
  {
    "key": "backtest:7",
    "cases": [
      {
        "set": {
          "check": [
            [
              "2026-08-01",
              10,
              0
            ],
            [
              "2026-08-02",
              10,
              0
            ],
            [
              "2026-08-03",
              10,
              0
            ],
            [
              "2026-08-04",
              10,
              0
            ],
            [
              "2026-08-05",
              10,
              0
            ],
            [
              "2026-08-06",
              10,
              0
            ],
            [
              "2026-08-07",
              11,
              1
            ],
            [
              "2026-08-08",
              12,
              0
            ],
            [
              "2026-08-09",
              13,
              1
            ],
            [
              "2026-08-10",
              14,
              1
            ]
          ]
        },
        "label": "ten check rows with small counts"
      }
    ],
    "good": [
      "check = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\ntrain = check[:6]\ntest = check[6:]\ntrain_mean = sum(row[1] for row in train) / len(train)\noverall_mean = sum(row[1] for row in check) / len(check)\ncorrect = 0\nfor date, count, label in test:\n    pred = 1 if count > overall_mean else 0\n    if pred == label:\n        correct += 1\nprint(\"train mean:\", round(train_mean, 2))\nprint(\"overall mean:\", round(overall_mean, 2))\nprint(\"leaked test score:\", round(correct / len(test), 2))\nprint(\"the test rows helped choose the overall mean\")"
    ],
    "bad": [
      {
        "name": "prints the shown means and score",
        "code": "check = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\ntrain = check[:6]\ntest = check[6:]\ntrain_mean = sum(row[1] for row in train) / len(train)\noverall_mean = sum(row[1] for row in check) / len(check)\nprint(\"train mean: 22.0\")\nprint(\"overall mean: 23.0\")\nprint(\"leaked test score: 1.0\")\nprint(\"the test rows helped choose the overall mean\")"
      }
    ]
  },
  {
    "key": "backtest:8",
    "cases": [
      {
        "set": {
          "review": [
            [
              "2026-08-01",
              10,
              0
            ],
            [
              "2026-08-02",
              12,
              0
            ],
            [
              "2026-08-03",
              11,
              0
            ],
            [
              "2026-08-04",
              13,
              1
            ],
            [
              "2026-08-05",
              12,
              0
            ],
            [
              "2026-08-06",
              14,
              1
            ],
            [
              "2026-08-07",
              12,
              0
            ],
            [
              "2026-08-08",
              20,
              0
            ],
            [
              "2026-08-09",
              15,
              1
            ],
            [
              "2026-08-10",
              13,
              0
            ]
          ]
        },
        "label": "ten review rows with a high test row"
      }
    ],
    "good": [
      "review = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\ntrain = review[:6]\ntest = review[6:]\ntrain_mean = sum(row[1] for row in train) / len(train)\noverall_mean = sum(row[1] for row in review) / len(review)\ndef accuracy(cut):\n    correct = 0\n    for date, count, label in test:\n        pred = 1 if count > cut else 0\n        if pred == label:\n            correct += 1\n    return round(correct / len(test), 2)\nleaked = accuracy(overall_mean)\nhonest = accuracy(train_mean)\nprint(\"leaked score:\", leaked)\nprint(\"honest score:\", honest)\nprint(\"honest lower than leaked:\", honest < leaked)\nprint(\"honest cut comes from train rows only\")"
    ],
    "bad": [
      {
        "name": "hardcodes the shown scores",
        "code": "review = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\ntrain = review[:6]\ntest = review[6:]\ntrain_mean = sum(row[1] for row in train) / len(train)\noverall_mean = sum(row[1] for row in review) / len(review)\ndef accuracy(cut):\n    return 1.0 if cut > 22.5 else 0.75\nleaked = accuracy(overall_mean)\nhonest = accuracy(train_mean)\nprint(\"leaked score: 1.0\")\nprint(\"honest score: 0.75\")\nprint(\"honest lower than leaked:\", True)\nprint(\"honest cut comes from train rows only\")"
      }
    ]
  },
  {
    "key": "backtest:9",
    "cases": [
      {
        "set": {
          "rows": [
            [
              "2026-08-01",
              10,
              0
            ],
            [
              "2026-08-02",
              12,
              0
            ],
            [
              "2026-08-03",
              11,
              0
            ],
            [
              "2026-08-04",
              13,
              1
            ],
            [
              "2026-08-05",
              12,
              0
            ],
            [
              "2026-08-06",
              14,
              1
            ],
            [
              "2026-08-07",
              12,
              0
            ],
            [
              "2026-08-08",
              20,
              0
            ],
            [
              "2026-08-09",
              15,
              1
            ],
            [
              "2026-08-10",
              13,
              0
            ]
          ]
        },
        "label": "ten rows with a higher test count"
      }
    ],
    "good": [
      "rows = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\nall_counts = [term[1] for term in rows]\ntrain_counts = [term[1] for term in rows[:6]]\nall_range = (min(all_counts), max(all_counts))\ntrain_range = (min(train_counts), max(train_counts))\nprint(\"all rows min and max:\", all_range[0], all_range[1])\nprint(\"train rows min and max:\", train_range[0], train_range[1])\nprint(\"test rows changed the range:\", all_range != train_range)\nprint(\"using all rows would leak the future scale\")"
    ],
    "bad": [
      {
        "name": "prints the shown ranges",
        "code": "rows = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\nall_counts = [term[1] for term in rows]\ntrain_counts = [term[1] for term in rows[:6]]\nall_range = (min(all_counts), max(all_counts))\ntrain_range = (min(train_counts), max(train_counts))\nprint(\"all rows min and max: 20 26\")\nprint(\"train rows min and max: 20 24\")\nprint(\"test rows changed the range:\", all_range != train_range)\nprint(\"using all rows would leak the future scale\")"
      }
    ]
  },
  {
    "key": "backtest:10",
    "cases": [
      {
        "set": {
          "exam": [
            [
              "2026-08-01",
              20,
              0
            ],
            [
              "2026-08-02",
              20,
              0
            ],
            [
              "2026-08-03",
              20,
              1
            ],
            [
              "2026-08-04",
              20,
              0
            ],
            [
              "2026-08-05",
              20,
              1
            ],
            [
              "2026-08-06",
              20,
              0
            ],
            [
              "2026-08-07",
              20,
              0
            ],
            [
              "2026-08-08",
              25,
              1
            ],
            [
              "2026-08-09",
              20,
              0
            ],
            [
              "2026-08-10",
              26,
              1
            ]
          ]
        },
        "label": "exam where a test count equals the train mean"
      }
    ],
    "good": [
      "exam = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\ntrain = exam[:6]\ntest = exam[6:]\ncut = sum(row[1] for row in train) / len(train)\ntest_labels = [row[2] for row in test]\ntest_preds = [1 if row[1] > cut else 0 for row in test]\ncorrect = sum(pred == label for pred, label in zip(test_preds, test_labels))\nprint(\"cut from train:\", round(cut, 2))\nprint(\"test labels:\", test_labels)\nprint(\"test predictions:\", test_preds)\nprint(\"correct:\", correct, \"of\", len(test))\nprint(\"test accuracy:\", round(correct / len(test), 2))"
    ],
    "bad": [
      {
        "name": "counts a tie at the cut as above",
        "code": "exam = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\ntrain = exam[:6]\ntest = exam[6:]\ncut = sum(row[1] for row in train) / len(train)\ntest_labels = [row[2] for row in test]\n# test_preds = [1 if row[1] > cut else 0 for row in test]\ntest_preds = [1 if row[1] >= cut else 0 for row in test]\ncorrect = sum(pred == label for pred, label in zip(test_preds, test_labels))\nprint(\"cut from train:\", round(cut, 2))\nprint(\"test labels:\", test_labels)\nprint(\"test predictions:\", test_preds)\nprint(\"correct:\", correct, \"of\", len(test))\nprint(\"test accuracy:\", round(correct / len(test), 2))"
      }
    ]
  },
  {
    "key": "backtest:13",
    "cases": [
      {
        "set": {
          "drill": [
            [
              "2026-08-01",
              10,
              0
            ],
            [
              "2026-08-02",
              11,
              0
            ],
            [
              "2026-08-03",
              12,
              0
            ],
            [
              "2026-08-04",
              13,
              1
            ],
            [
              "2026-08-05",
              14,
              1
            ],
            [
              "2026-08-06",
              15,
              0
            ],
            [
              "2026-08-07",
              16,
              1
            ],
            [
              "2026-08-08",
              17,
              0
            ],
            [
              "2026-08-09",
              18,
              1
            ],
            [
              "2026-08-10",
              19,
              1
            ]
          ]
        },
        "label": "ten drill rows with steady counts"
      }
    ],
    "good": [
      "drill = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\nheader = \"step\".ljust(6) + \"date\".ljust(12) + \"cut\".rjust(8) + \"pred\".rjust(6) + \"label\".rjust(7) + \"score\".rjust(7)\nprint(header)\nfor i in range(6, 10):\n    train = drill[:i]\n    date, count, label = drill[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count > cut else 0\n    score = 1.0 if pred == label else 0.0\n    step = i - 5\n    print(str(step).ljust(6) + date.ljust(12) + str(round(cut, 2)).rjust(8) + str(pred).rjust(6) + str(label).rjust(7) + str(score).rjust(7))"
    ],
    "bad": [
      {
        "name": "copies the shown table",
        "code": "drill = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\n# for i in range(6, 10):\n#     step = i - 5\n#     print(str(step).ljust(6) + date.ljust(12) + str(round(cut, 2)).rjust(8) + str(pred).rjust(6) + str(label).rjust(7) + str(score).rjust(7))\nprint(\"step date cut pred label score\")\nprint(\"1 2026-05-07 22.0 1 1 1.0\")\nprint(\"2 2026-05-08 22.43 1 0 0.0\")\nprint(\"3 2026-05-09 22.5 1 1 1.0\")\nprint(\"4 2026-05-10 22.67 1 1 1.0\")"
      }
    ]
  },
  {
    "key": "backtest:14",
    "cases": [
      {
        "set": {
          "sweep": [
            [
              "2026-08-01",
              20,
              0
            ],
            [
              "2026-08-02",
              20,
              0
            ],
            [
              "2026-08-03",
              20,
              1
            ],
            [
              "2026-08-04",
              20,
              0
            ],
            [
              "2026-08-05",
              20,
              1
            ],
            [
              "2026-08-06",
              20,
              0
            ],
            [
              "2026-08-07",
              20,
              0
            ],
            [
              "2026-08-08",
              25,
              1
            ],
            [
              "2026-08-09",
              20,
              0
            ],
            [
              "2026-08-10",
              26,
              1
            ]
          ]
        },
        "label": "sweep where two test counts equal the train mean"
      }
    ],
    "good": [
      "sweep = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\nscores = []\nfor i in range(6, 10):\n    train = sweep[:i]\n    date, count, label = sweep[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count > cut else 0\n    scores.append(1.0 if pred == label else 0.0)\nprint(\"scores:\", scores)\nprint(\"count:\", len(scores))\nprint(\"mean score:\", round(sum(scores) / len(scores), 2))"
    ],
    "bad": [
      {
        "name": "counts a tie at the cut as above",
        "code": "sweep = [\n    [\"2026-05-01\", 20, 0],\n    [\"2026-05-02\", 22, 0],\n    [\"2026-05-03\", 21, 0],\n    [\"2026-05-04\", 23, 1],\n    [\"2026-05-05\", 24, 1],\n    [\"2026-05-06\", 22, 0],\n    [\"2026-05-07\", 25, 1],\n    [\"2026-05-08\", 23, 0],\n    [\"2026-05-09\", 24, 1],\n    [\"2026-05-10\", 26, 1],\n]\nscores = []\nfor i in range(6, 10):\n    train = sweep[:i]\n    date, count, label = sweep[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count >= cut else 0\n    scores.append(1.0 if pred == label else 0.0)\nprint(\"scores:\", scores)\nprint(\"count:\", len(scores))\nprint(\"mean score:\", round(sum(scores) / len(scores), 2))"
      }
    ]
  }
];
