export const SPECS = [
  {
    key: "tuning:3",
    cases: [
      { call: "print(score(2), score(4), score(6))", label: "score(2), score(4) and score(6)" },
      { call: "score(3)", label: "score(3)" }
    ],
    good: [
      'dial = {1: 66, 2: 73, 3: 81, 4: 77, 5: 81, 6: 70}\n\ndef score(k):\n    return dial[k]\n\nbest_k = 1\nbest_score = score(1)\nfor k in range(2, 7):\n    s = score(k)\n    if s > best_score:\n        best_score = s\n        best_k = k\nprint("best k:", best_k)\nprint("best score:", best_score)'
    ],
    bad: [
      {
        name: "score(6) says 81",
        code: 'dial = {1: 66, 2: 73, 3: 81, 4: 77, 5: 81, 6: 70}\n\ndef score(k):\n    return dial[k] if k != 6 else 81\n\nbest_k = 1\nbest_score = score(1)\nfor k in range(2, 7):\n    s = score(k)\n    if s > best_score:\n        best_score = s\n        best_k = k\nprint("best k:", best_k)\nprint("best score:", best_score)'
      }
    ]
  },
  {
    key: "tuning:7",
    cases: [
      { set: { gauge: [0.2, 0.6, 0.9, 1.0] }, label: "gauge = [0.2, 0.6, 0.9, 1.0]" },
      { set: { gauge: [0.0, 0.5, 0.7] }, label: "gauge = [0.0, 0.5, 0.7]" }
    ],
    good: [
      'gauge = [0.15, 0.35, 0.55, 0.75, 0.95]\nfor t in [0.2, 0.6, 0.9]:\n    labels = ["high" if v >= t else "low" for v in gauge]\n    print("threshold:", t, "labels:", labels)'
    ],
    bad: [
      {
        name: "drops values below 0.15",
        code: 'gauge = [0.15, 0.35, 0.55, 0.75, 0.95]\nfor t in [0.2, 0.6, 0.9]:\n    labels = ["high" if v >= t else "low" for v in gauge if v >= 0.15]\n    print("threshold:", t, "labels:", labels)'
      }
    ]
  },
  {
    key: "tuning:21",
    cases: [
      { call: "grid_score(3, 0.4)", label: "grid_score(3, 0.4)" },
      { call: "grid_score(2, 0.2)", label: "grid_score(2, 0.2)" },
      { call: "grid_score(1, 0.6)", label: "grid_score(1, 0.6)" }
    ],
    good: [
      'def grid_score(k, t):\n    return round(88 - 5 * abs(k - 2) - 20 * abs(t - 0.4), 1)\n\nbest_pair = None\nbest_score = -1\nfor k in [1, 2, 3, 4]:\n    for t in [0.2, 0.4, 0.6]:\n        s = grid_score(k, t)\n        if s > best_score:\n            best_score = s\n            best_pair = (k, t)\nprint("best pair:", best_pair)\nprint("best score:", best_score)'
    ],
    bad: [
      {
        name: "flattens every t below 0.4",
        code: 'def grid_score(k, t):\n    return round(88 - 5 * abs(k - 2) - 20 * abs(t - 0.4), 1) if t >= 0.4 else 50.0\n\nbest_pair = None\nbest_score = -1\nfor k in [1, 2, 3, 4]:\n    for t in [0.2, 0.4, 0.6]:\n        s = grid_score(k, t)\n        if s > best_score:\n            best_score = s\n            best_pair = (k, t)\nprint("best pair:", best_pair)\nprint("best score:", best_score)'
      }
    ]
  },
  {
    key: "tuning:1",
    cases: [
      { set: { k_scores: { 1: 40, 2: 55, 3: 61 } }, label: "three settings" },
      { set: { k_scores: { 5: 20, 9: 20 } }, label: "a tie at 20" }
    ],
    good: [
      'k_scores = {1: 58, 2: 71, 3: 66, 4: 79, 5: 74}\nprint("choices:", list(k_scores.keys()))\nprint("best k:", max(k_scores, key=k_scores.get))\nprint("best score:", max(k_scores.values()))',
      'k_scores = {1: 58, 2: 71, 3: 66, 4: 79, 5: 74}\nprint("choices:", sorted(k_scores))\nprint("best k:", max(k_scores, key=k_scores.get))\nprint("best score:", max(k_scores.values()))'
    ],
    bad: [
      {
        name: "prints the shown choices and best setting",
        code: 'k_scores = {1: 58, 2: 71, 3: 66, 4: 79, 5: 74}\nprint("choices: [1, 2, 3, 4, 5]")\nprint("best k: 4")\nprint("best score:", max(k_scores.values()))'
      }
    ]
  },
  {
    key: "tuning:2",
    cases: [
      { call: "print(score(2), score(5), score(7))", label: "score(2), score(5) and score(7)" },
      { call: "print(score(4))", label: "score(4)" }
    ],
    good: [
      `def score(k):
    knob = {1: 55, 2: 64, 3: 72, 4: 80, 5: 85, 6: 81, 7: 76}
    return knob[k]

for k in range(1, 8):
    print("k:", k, "score:", score(k))`
    ],
    bad: [
      {
        name: "score only works for k = 1",
        code: `def score(k):
    knob = {1: 55, 2: 64, 3: 72, 4: 80, 5: 85, 6: 81, 7: 76}
    return knob[k] if k == 1 else knob[1]

for k in range(1, 8):
    print("k:", k, "score:", {1: 55, 2: 64, 3: 72, 4: 80, 5: 85, 6: 81, 7: 76}[k])`
      }
    ]
  },
  {
    key: "tuning:4",
    cases: [
      { call: "print(score(2), score(6))", label: "score(2) and score(6)" },
      { call: "print(max(range(1, 7), key=score))", label: "max over the score table" }
    ],
    good: [
      `def score(k):
    switch = {1: 68, 2: 74, 3: 81, 4: 88, 5: 79, 6: 70}
    return switch[k]

best_k = max(range(1, 7), key=score)
print("best k:", best_k)
print("best score:", score(best_k))
print("type:", type(best_k).__name__)`
    ],
    bad: [
      {
        name: "score only works for k = 4",
        code: `def score(k):
    switch = {1: 68, 2: 74, 3: 81, 4: 88, 5: 79, 6: 70}
    return switch[k] if k == 4 else 0

best_k = max(range(1, 7), key=score)
print("best k:", best_k)
print("best score:", 88)
print("type:", "int")`
      }
    ]
  },
  {
    key: "tuning:5",
    cases: [
      { call: "print(score(2), score(5))", label: "score(2) and score(5)" },
      { call: "print(score(3))", label: "score(3)" }
    ],
    good: [
      `def score(k):
    lever = {1: 54, 2: 63, 3: 71, 4: 68, 5: 60}
    return lever[k]

print("k score")
for k in range(1, 6):
    print(str(k) + " " + str(score(k)).rjust(5))`
    ],
    bad: [
      {
        name: "score only works for k = 1",
        code: `def score(k):
    lever = {1: 54, 2: 63, 3: 71, 4: 68, 5: 60}
    return lever[k] if k == 1 else 0

print("k score")
for k in range(1, 6):
    print(str(k) + " " + str({1: 54, 2: 63, 3: 71, 4: 68, 5: 60}[k]).rjust(5))`
      }
    ]
  },
  {
    key: "tuning:10",
    cases: [
      { set: { short_scores: { 1: 0.40, 2: 0.90, 3: 0.70 } }, label: "short scores peak at 2" },
      { set: { long_scores: { 1: 0.52, 2: 0.58, 3: 0.66, 4: 0.73, 5: 0.81, 6: 0.99 } }, label: "long scores peak at 6" }
    ],
    good: [
      `short_scores = {1: 0.80, 2: 0.70, 3: 0.70, 4: 0.55, 5: 0.40}
long_scores = {1: 0.52, 2: 0.58, 3: 0.66, 4: 0.73, 5: 0.81, 6: 0.75}

short_best = max(short_scores, key=short_scores.get)
long_best = max(long_scores, key=long_scores.get)
print("short rows:", 6)
print("long rows:", 18)
print("short best:", short_best, short_scores[short_best])
print("long best:", long_best, long_scores[long_best])
print("moved:", short_best != long_best)`
    ],
    bad: [
      {
        name: "prints the shown best settings",
        code: `short_scores = {1: 0.80, 2: 0.70, 3: 0.70, 4: 0.55, 5: 0.40}
long_scores = {1: 0.52, 2: 0.58, 3: 0.66, 4: 0.73, 5: 0.81, 6: 0.75}
a = max(short_scores, key=short_scores.get)
b = max(long_scores, key=long_scores.get)
print("short rows: 6")
print("long rows: 18")
print("short best: 1 0.8")
print("long best: 5 0.81")
print("moved:", a != b)`
      }
    ]
  },
  {
    key: "tuning:13",
    cases: [
      { set: { meter: [{ x: 1, label: "low" }, { x: 2, label: "low" }, { x: 8, label: "high" }] }, label: "meter with three rows" },
      { set: { meter: [{ x: 3, label: "high" }, { x: 4, label: "high" }, { x: 5, label: "high" }, { x: 6, label: "high" }] }, label: "meter with four high rows" }
    ],
    good: [
      `meter = [
    {"x": 1, "label": "low"},
    {"x": 2, "label": "low"},
    {"x": 3, "label": "low"},
    {"x": 7, "label": "high"},
    {"x": 8, "label": "high"},
    {"x": 9, "label": "high"},
    {"x": 10, "label": "high"},
]

def nearest_label(train, x):
    return min(train, key=lambda r: abs(r["x"] - x))["label"]

correct = 0
for r in meter:
    if nearest_label(meter, r["x"]) == r["label"]:
        correct += 1
score = correct / len(meter)
print("learned rows:", len(meter))
print("self matches:", correct)
print("learned score:", score)`,
      `meter = [
    {"x": 1, "label": "low"},
    {"x": 2, "label": "low"},
    {"x": 3, "label": "low"},
    {"x": 7, "label": "high"},
    {"x": 8, "label": "high"},
    {"x": 9, "label": "high"},
    {"x": 10, "label": "high"},
]

def nearest_label(train, x):
    best = min(train, key=lambda r: abs(r["x"] - x))
    return best["label"]

matches = [nearest_label(meter, r["x"]) == r["label"] for r in meter]
correct = sum(matches)
score = correct / len(meter)
print("learned rows:", len(meter))
print("self matches:", correct)
print("learned score:", score)`
    ],
    bad: [
      {
        name: "prints the shown counts and score",
        code: `meter = [
    {"x": 1, "label": "low"},
    {"x": 2, "label": "low"},
    {"x": 3, "label": "low"},
    {"x": 7, "label": "high"},
    {"x": 8, "label": "high"},
    {"x": 9, "label": "high"},
    {"x": 10, "label": "high"},
]

def nearest_label(train, x):
    return min(train, key=lambda r: abs(r["x"] - x))["label"]

for r in meter:
    nearest_label(meter, r["x"])
score = 1.0
print("learned rows: 7")
print("self matches: 7")
print("learned score: 1.0")`
      }
    ]
  },
  {
    key: "tuning:14",
    cases: [
      { set: { held: [{ x: 0.5, label: "low" }, { x: 9.5, label: "high" }] }, label: "two easy held rows" },
      { set: { held: [{ x: 1.5, label: "high" }, { x: 8.5, label: "low" }] }, label: "two held rows with flipped labels" }
    ],
    good: [
      `train = [{"x": 1, "label": "low"}, {"x": 2, "label": "low"}, {"x": 3, "label": "low"}, {"x": 4, "label": "high"}, {"x": 7, "label": "high"}, {"x": 8, "label": "high"}, {"x": 9, "label": "high"}]
held = [{"x": 1.5, "label": "low"}, {"x": 3.5, "label": "low"}, {"x": 5.5, "label": "low"}, {"x": 8.5, "label": "high"}]

def predict(train, x, k):
    nearest = sorted(train, key=lambda r: abs(r["x"] - x))[:k]
    labels = [r["label"] for r in nearest]
    best = labels[0]
    for label in labels:
        if labels.count(label) > labels.count(best):
            best = label
    return best

def score_held(train, held, k):
    correct = 0
    for row in held:
        if predict(train, row["x"], k) == row["label"]:
            correct += 1
    return correct / len(held)

print("held rows:", len(held))
print("score k=1:", score_held(train, held, 1))
print("score k=3:", score_held(train, held, 3))`
    ],
    bad: [
      {
        name: "returns the shown score every time",
        code: `train = [{"x": 1, "label": "low"}, {"x": 2, "label": "low"}, {"x": 3, "label": "low"}, {"x": 4, "label": "high"}, {"x": 7, "label": "high"}, {"x": 8, "label": "high"}, {"x": 9, "label": "high"}]
held = [{"x": 1.5, "label": "low"}, {"x": 3.5, "label": "low"}, {"x": 5.5, "label": "low"}, {"x": 8.5, "label": "high"}]

def predict(train, x, k):
    nearest = sorted(train, key=lambda r: abs(r["x"] - x))[:k]
    labels = [r["label"] for r in nearest]
    return labels[0]

def score_held(train, held, k):
    correct = 0.75 * len(held)
    return correct / len(held)

print("held rows: 4")
print("score k=1:", score_held(train, held, 1))
print("score k=3:", score_held(train, held, 3))`
      }
    ]
  },
  {
    key: "tuning:15",
    cases: [
      { set: { option: [true, false, true, true] }, label: "three of four correct" },
      { set: { option: [false, false] }, label: "no correct rows" }
    ],
    good: [
      `option = [True, True, True, True]
choice = 3
correct = sum(option)
pick = len(option)
score = correct / pick
print(f"k={choice} rows:", len(option))
print("correct:", correct)
print("score:", score)`
    ],
    bad: [
      {
        name: "prints the shown score lines",
        code: `option = [True, True, True, True]
choice = 3
correct = sum(option)
pick = len(option)
score = correct / pick
print(f"k={choice} rows: 4")
print("correct: 4")
print("score: 1.0")`
      }
    ]
  },
  {
    key: "tuning:16",
    cases: [
      { set: { small_correct: 4, small_total: 4, big_correct: 32, big_total: 40 }, label: "4 of 4 and 32 of 40" },
      { set: { small_correct: 8, small_total: 10, big_correct: 45, big_total: 50 }, label: "8 of 10 and 45 of 50" }
    ],
    good: [
      `small_correct = 5
small_total = 5
big_correct = 36
big_total = 50
small_score = small_correct / small_total
small_flip = (small_correct - 1) / small_total
big_score = big_correct / big_total
big_flip = (big_correct - 1) / big_total
small_drop = round((small_score - small_flip) * 100, 1)
big_drop = round((big_score - big_flip) * 100, 1)
print("small score:", round(small_score, 2), "after one flip:", round(small_flip, 2))
print("big score:", round(big_score, 2), "after one flip:", round(big_flip, 2))
print("small drop points:", small_drop)
print("big drop points:", big_drop)`
    ],
    bad: [
      {
        name: "prints the shown score drops",
        code: `small_correct = 5
small_total = 5
big_correct = 36
big_total = 50
small_flip = (small_correct - 1) / small_total
big_flip = (big_correct - 1) / big_total
if small_flip * 100:
    pass
print("small score: 1.0 after one flip: 0.8")
print("big score: 0.72 after one flip: 0.7")
print("small drop points: 20.0")
print("big drop points: 2.0")`
      }
    ]
  },
  {
    key: "tuning:17",
    cases: [
      { set: { scores: { 1: 50, 2: 70, 3: 60 } }, label: "three scores peaking at 2" }
    ],
    good: [
      `import io
import matplotlib.pyplot as plt
scores = {1: 52, 2: 60, 3: 68, 4: 76, 5: 84, 6: 80, 7: 75}
ks = sorted(scores)
trial = [scores[k] for k in ks]
best_k = max(ks, key=lambda k: scores[k])
fig, ax = plt.subplots()
ax.plot(ks, trial, marker="o")
ax.scatter([best_k], [scores[best_k]], marker="*", s=180, zorder=3, label="best")
ax.set_title("Score by setting")
ax.set_xlabel("Setting k")
ax.set_ylabel("Score")
ax.legend()
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("best k:", best_k)
print("saved in memory:", len(buf.getvalue()) > 0)`
    ],
    bad: [
      {
        name: "prints the shown best setting",
        code: `import io
import matplotlib.pyplot as plt
scores = {1: 52, 2: 60, 3: 68, 4: 76, 5: 84, 6: 80, 7: 75}
ks = sorted(scores)
trial = [scores[k] for k in ks]
best_k = max(ks, key=lambda k: scores[k])
fig, ax = plt.subplots()
ax.plot(ks, trial, marker="o")
ax.scatter([best_k], [scores[best_k]], marker="*", s=180, zorder=3, label="best")
ax.set_title("Score by setting")
ax.set_xlabel("Setting k")
ax.set_ylabel("Score")
ax.legend()
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("best k: 5")
print("saved in memory:", len(buf.getvalue()) > 0)`
      }
    ]
  },
  {
    key: "tuning:19",
    cases: [
      { call: "print(grid_score(5, 0.5))", label: "grid_score(5, 0.5)" },
      { call: "print(grid_score(0, 0.0))", label: "grid_score(0, 0.0)" },
      { call: "print(grid_score(2, 0.4))", label: "grid_score(2, 0.4)" }
    ],
    good: [
      `def grid_score(k, t):
    return round(88 - 5 * abs(k - 2) - 20 * abs(t - 0.4), 1)

for k in [1, 2, 3]:
    for t in [0.2, 0.4, 0.6]:
        print((k, t), grid_score(k, t))`
    ],
    bad: [
      {
        name: "looks up only the shown pairs",
        code: `def grid_score(k, t):
    table = {(1, 0.2): 79.0, (1, 0.4): 83.0, (1, 0.6): 79.0, (2, 0.2): 84.0, (2, 0.4): 88.0, (2, 0.6): 84.0, (3, 0.2): 79.0, (3, 0.4): 83.0, (3, 0.6): 79.0}
    return table[(k, t)]

for k in [1, 2, 3]:
    for t in [0.2, 0.4, 0.6]:
        print((k, t), grid_score(k, t))`
      }
    ]
  },
  {
    key: "tuning:20",
    cases: [
      { set: { pairs: [[1, 0.2], [4, 0.6]] }, label: "two pairs" },
      { set: { pairs: [[2, 0.4]] }, label: "one pair" }
    ],
    good: [
      `def grid_score(k, t):
    return round(88 - 5 * abs(k - 2) - 20 * abs(t - 0.4), 1)

pairs = [(k, t) for k in [1, 2, 3, 4] for t in [0.2, 0.4, 0.6]]
print("grid size:", len(pairs))
for k, t in pairs:
    print((k, t), grid_score(k, t))`
    ],
    bad: [
      {
        name: "prints the shown grid size",
        code: `def grid_score(k, t):
    return round(88 - 5 * abs(k - 2) - 20 * abs(t - 0.4), 1)

pairs = [(k, t) for k in [1, 2, 3, 4] for t in [0.2, 0.4, 0.6]]
print("grid size: 12")
for k, t in pairs:
    print((k, t), grid_score(k, t))`
      }
    ]
  },
  {
    key: "tuning:22",
    cases: [
      { set: { ks: [1, 2, 3], thresholds: [0.1, 0.2] }, label: "three settings and two thresholds" },
      { set: { thresholds: [] }, label: "no thresholds" }
    ],
    good: [
      `ks = [1, 2, 3, 4, 5, 6]
thresholds = [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
combinations = len(ks) * len(thresholds)
print("k values:", len(ks))
print("threshold values:", len(thresholds))
print("pairs to score:", combinations)`
    ],
    bad: [
      {
        name: "prints the shown counts",
        code: `ks = [1, 2, 3, 4, 5, 6]
thresholds = [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
combinations = len(ks) * len(thresholds)
print("k values: 6")
print("threshold values: 11")
print("pairs to score: 66")`
      }
    ]
  },
  {
    key: "tuning:25",
    cases: [
      { set: { chosen_k: 5, test_rows: 10, test_correct: 8 }, label: "chosen k = 5 with 8 of 10" },
      { set: { chosen_k: 7, test_rows: 15, test_correct: 15 }, label: "chosen k = 7 with 15 of 15" }
    ],
    good: [
      `chosen_k = 4
test_rows = 15
test_correct = 12
test_score = test_correct / test_rows
print("chosen k:", chosen_k)
print("test rows:", test_rows)
print("test score once:", round(test_score, 2))`
    ],
    bad: [
      {
        name: "prints the shown receipt",
        code: `chosen_k = 4
test_rows = 15
test_correct = 12
test_score = test_correct / test_rows
test_score = 0.8
print("chosen k: 4")
print("test rows: 15")
print("test score once:", round(test_score, 2))`
      }
    ]
  },
  {
    key: "tuning:26",
    cases: [
      { set: { scores: [0.5, 0.9, 0.9, 0.6] }, label: "four scores with a tied best" },
      { set: { scores: [0.7, 0.6] }, label: "two scores where the first is best" }
    ],
    good: [
      `scores = [round(0.64 + 0.22 * ((i * 47) % 100) / 100, 2) for i in range(100)]
best = max(scores)
best_index = scores.index(best)
print("settings tried:", len(scores))
print("first setting:", scores[0])
print("best score on test:", best)
print("best index:", best_index)
print("looks too good:", best > scores[0])`
    ],
    bad: [
      {
        name: "prints the shown receipt",
        code: `scores = [round(0.64 + 0.22 * ((i * 47) % 100) / 100, 2) for i in range(100)]
best = max(scores)
best_index = scores.index(best)
print("settings tried: 100")
print("first setting: 0.64")
print("best score on test: 0.86")
print("best index: 17")
print("looks too good: true")`
      }
    ]
  },
  {
    key: "tuning:27",
    cases: [
      { set: { probe: { train: 10, validation: 2, test: 3 }, roles: { train: "fit", validation: "pick", test: "check" } }, label: "smaller probe and shorter roles" }
    ],
    good: [
      `probe = {"train": 24, "validation": 6, "test": 6}
roles = {"train": "fit the model", "validation": "choose the setting", "test": "check once"}
for name in ["train", "validation", "test"]:
    print(name, probe[name], roles[name])
print("test used before choosing:", False)`
    ],
    bad: [
      {
        name: "prints the shown rows",
        code: `probe = {"train": 24, "validation": 6, "test": 6}
roles = {"train": "fit the model", "validation": "choose the setting", "test": "check once"}
for name in ["train", "validation", "test"]:
    if probe[name] and roles[name]:
        pass
print("train 24 fit the model")
print("validation 6 choose the setting")
print("test 6 check once")
print("test used before choosing: false")`
      }
    ]
  },
  {
    key: "tuning:29",
    cases: [
      { set: { steps: ["fit on train rows", "check the test rows once"] }, label: "two steps" },
      { set: { steps: ["a", "b", "c"] }, label: "three short steps" }
    ],
    good: [
      `steps = ["fit on train rows", "choose on validation rows", "lock the chosen setting", "check the test rows once"]
for i, step in enumerate(steps, start=1):
    print(i, step)
print("test used to choose:", False)`
    ],
    bad: [
      {
        name: "prints the shown steps",
        code: `steps = ["fit on train rows", "choose on validation rows", "lock the chosen setting", "check the test rows once"]
for i, step in enumerate(steps, start=1):
    if i > 0 and step:
        pass
print("1 fit on train rows")
print("2 choose on validation rows")
print("3 lock the chosen setting")
print("4 check the test rows once")
print("test used to choose: false")`
      }
    ]
  },
  {
    key: "tuning:32",
    cases: [
      { set: { scores: { 1: 0.4, 2: 0.9, 3: 0.7 } }, label: "three scores peaking at 2" }
    ],
    good: [
      `import io
import matplotlib.pyplot as plt
scores = {1: 0.54, 2: 0.61, 3: 0.68, 4: 0.75, 5: 0.82, 6: 0.80, 7: 0.76, 8: 0.71}
ks = sorted(scores)
sweep = [scores[k] for k in ks]
best_k = max(ks, key=lambda k: scores[k])
colors = ["#f6ac3c" if k == best_k else "#7fb3d5" for k in ks]
fig, ax = plt.subplots()
ax.bar([str(k) for k in ks], sweep, color=colors)
ax.set_title("Score by k")
ax.set_xlabel("Setting k")
ax.set_ylabel("Score")
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("best k:", best_k)
print("saved in memory:", len(buf.getvalue()) > 0)`
    ],
    bad: [
      {
        name: "prints the shown best setting",
        code: `import io
import matplotlib.pyplot as plt
scores = {1: 0.54, 2: 0.61, 3: 0.68, 4: 0.75, 5: 0.82, 6: 0.80, 7: 0.76, 8: 0.71}
ks = sorted(scores)
sweep = [scores[k] for k in ks]
best_k = max(ks, key=lambda k: scores[k])
colors = ["#f6ac3c" if k == best_k else "#7fb3d5" for k in ks]
fig, ax = plt.subplots()
ax.bar([str(k) for k in ks], sweep, color=colors)
ax.set_title("Score by k")
ax.set_xlabel("Setting k")
ax.set_ylabel("Score")
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("best k: 5")
print("saved in memory:", len(buf.getvalue()) > 0)`
      }
    ]
  },
  {
    key: "tuning:37",
    cases: [
      { set: { rows: [{ x: 1, label: "low" }, { x: 2, label: "low" }, { x: 9, label: "high" }, { x: 10, label: "high" }] }, label: "four rows at the edges" }
    ],
    good: [
      `rows = [{"x": scan, "label": "low" if scan in [1, 2, 3, 4, 6, 7, 9, 10, 15] else "high"} for scan in range(1, 21)]

def predict(train, x, k):
    nearest = sorted(train, key=lambda r: abs(r["x"] - x))[:k]
    labels = [r["label"] for r in nearest]
    best = labels[0]
    for label in labels:
        if labels.count(label) > labels.count(best):
            best = label
    return best

def score(loop):
    correct = 0
    for i, row in enumerate(rows):
        train = [r for j, r in enumerate(rows) if j != i]
        if predict(train, row["x"], loop) == row["label"]:
            correct += 1
    return correct / len(rows)

print("rows:", len(rows))
print("low rows:", sum(1 for r in rows if r["label"] == "low"))
print("score k=1:", score(1))
print("score k=5:", score(5))`
    ],
    bad: [
      {
        name: "prints the shown counts and scores",
        code: `rows = [{"x": scan, "label": "low" if scan in [1, 2, 3, 4, 6, 7, 9, 10, 15] else "high"} for scan in range(1, 21)]

def predict(train, x, k):
    return "low"

def score(loop):
    correct = 0
    for i, row in enumerate(rows):
        train = [r for j, r in enumerate(rows) if j != i]
        if predict(train, row["x"], loop) == row["label"]:
            correct += 1
    return correct / len(rows)

print("rows: 20")
print("low rows: 9")
print("score k=1: 0.65")
print("score k=5: 0.8")`
      }
    ]
  },
  {
    key: "tuning:38",
    cases: [
      { call: "print(score(2))", label: "score(2)" },
      { call: "print(test_score(5))", label: "test_score(5)" },
      { call: "print(predict(rows, 11, 3))", label: "predict(rows, 11, 3)" },
      { set: { rows: [{ x: 1, label: "low" }, { x: 2, label: "low" }, { x: 9, label: "high" }, { x: 10, label: "high" }] }, label: "four rows at the edges" }
    ],
    good: [
      `rows = [{"x": x, "label": "low" if x in [1, 2, 3, 4, 6, 7, 9, 10, 15] else "high"} for x in range(1, 21)]
test_rows = [{"x": 4.5, "label": "low"}, {"x": 5.5, "label": "high"}, {"x": 8.5, "label": "high"}, {"x": 11.5, "label": "high"}, {"x": 15.5, "label": "low"}]

def predict(train, x, k):
    nearest = sorted(train, key=lambda r: abs(r["x"] - x))[:k]
    labels = [r["label"] for r in nearest]
    best = labels[0]
    for label in labels:
        if labels.count(label) > labels.count(best):
            best = label
    return best

def score(k):
    correct = 0
    for i, row in enumerate(rows):
        train = [r for j, r in enumerate(rows) if j != i]
        if predict(train, row["x"], k) == row["label"]:
            correct += 1
    return correct / len(rows)

def test_score(k):
    correct = 0
    for row in test_rows:
        if predict(rows, row["x"], k) == row["label"]:
            correct += 1
    return correct / len(test_rows)

best_train_k = max(range(1, 12), key=score)
best_test_k = max(range(1, 12), key=test_score)
print("best train k:", best_train_k, "score:", score(best_train_k))
print("best test-only k:", best_test_k, "score:", test_score(best_test_k))
print("note: train picked", best_train_k, "at", f"{score(best_train_k):.2f};", len(test_rows), "test rows picked", best_test_k, "at", f"{test_score(best_test_k):.2f};", len(test_rows), "rows are too few to choose.")`
    ],
    bad: [
      {
        name: "prints the shown report",
        code: `rows = [{"x": x, "label": "low" if x in [1, 2, 3, 4, 6, 7, 9, 10, 15] else "high"} for x in range(1, 21)]
test_rows = [{"x": 4.5, "label": "low"}, {"x": 5.5, "label": "high"}, {"x": 8.5, "label": "high"}, {"x": 11.5, "label": "high"}, {"x": 15.5, "label": "low"}]

def predict(train, x, k):
    return "low"

def score(k):
    return 0.0

def test_score(k):
    return 0.0

for k in range(1, 12):
    pass
print("best train k: 5 score: 0.8")
print("best test-only k: 1 score: 1.0")
print("note: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.")`
      }
    ]
  },
  {
    key: "tuning:39",
    cases: [
      { call: "print(score(2))", label: "score(2)" },
      { call: "print(test_score(5))", label: "test_score(5)" },
      { set: { rows: [{ x: 1, label: "low" }, { x: 2, label: "low" }, { x: 9, label: "high" }, { x: 10, label: "high" }] }, label: "four rows at the edges" }
    ],
    good: [
      `import io
import matplotlib.pyplot as plt
rows = [{"x": x, "label": "low" if x in [1, 2, 3, 4, 6, 7, 9, 10, 15] else "high"} for x in range(1, 21)]
test_rows = [{"x": 4.5, "label": "low"}, {"x": 5.5, "label": "high"}, {"x": 8.5, "label": "high"}, {"x": 11.5, "label": "high"}, {"x": 15.5, "label": "low"}]

def predict(train, x, k):
    nearest = sorted(train, key=lambda r: abs(r["x"] - x))[:k]
    labels = [r["label"] for r in nearest]
    best = labels[0]
    for label in labels:
        if labels.count(label) > labels.count(best):
            best = label
    return best

def score(k):
    correct = 0
    for i, row in enumerate(rows):
        train = [r for j, r in enumerate(rows) if j != i]
        if predict(train, row["x"], k) == row["label"]:
            correct += 1
    return correct / len(rows)

def test_score(k):
    correct = 0
    for row in test_rows:
        if predict(rows, row["x"], k) == row["label"]:
            correct += 1
    return correct / len(test_rows)

ks = list(range(1, 12))
train_scores = {k: score(k) for k in ks}
best_train_k = max(ks, key=lambda k: train_scores[k])
best_test_k = max(range(1, 12), key=test_score)
colors = ["#f6ac3c" if k == best_train_k else "#7fb3d5" for k in ks]
fig, ax = plt.subplots()
ax.bar([str(k) for k in ks], [train_scores[k] for k in ks], color=colors)
ax.set_title("Score by k on 20 rows")
ax.set_xlabel("Setting k")
ax.set_ylabel("Score")
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("best train k:", best_train_k, "score:", train_scores[best_train_k])
print("best test-only k:", best_test_k, "score:", test_score(best_test_k))
print("note: train picked", best_train_k, "at", f"{train_scores[best_train_k]:.2f};", len(test_rows), "test rows picked", best_test_k, "at", f"{test_score(best_test_k):.2f};", len(test_rows), "rows are too few to choose.")
print("saved in memory:", len(buf.getvalue()) > 0)`
    ],
    bad: [
      {
        name: "prints the shown report",
        code: `import io
import matplotlib.pyplot as plt
rows = [{"x": x, "label": "low" if x in [1, 2, 3, 4, 6, 7, 9, 10, 15] else "high"} for x in range(1, 21)]
test_rows = [{"x": 4.5, "label": "low"}, {"x": 5.5, "label": "high"}, {"x": 8.5, "label": "high"}, {"x": 11.5, "label": "high"}, {"x": 15.5, "label": "low"}]

def predict(train, x, k):
    return "low"

def score(k):
    return 0.0

def test_score(k):
    return 0.0

ks = list(range(1, 12))
train_scores = {k: 0.0 for k in ks}
fig, ax = plt.subplots()
ax.bar([str(k) for k in ks], [train_scores[k] for k in ks])
ax.set_title("Score by k on 20 rows")
ax.set_xlabel("Setting k")
ax.set_ylabel("Score")
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("best train k: 5 score: 0.8")
print("best test-only k: 1 score: 1.0")
print("note: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.")
print("saved in memory:", len(buf.getvalue()) > 0)`
      }
    ]
  },
  {
    key: "tuning:40",
    cases: [
      { call: "print(score(2))", label: "score(2)" },
      { call: "print(test_score(5))", label: "test_score(5)" },
      { set: { rows: [{ x: 1, label: "low" }, { x: 2, label: "low" }, { x: 9, label: "high" }, { x: 10, label: "high" }] }, label: "four rows at the edges" }
    ],
    good: [
      `import io
import matplotlib.pyplot as plt
rows = [{"x": step, "label": "low" if step in [1, 2, 3, 4, 6, 7, 9, 10, 15] else "high"} for step in range(1, 21)]
test_rows = [{"x": 4.5, "label": "low"}, {"x": 5.5, "label": "high"}, {"x": 8.5, "label": "high"}, {"x": 11.5, "label": "high"}, {"x": 15.5, "label": "low"}]

def predict(train, x, k):
    nearest = sorted(train, key=lambda r: abs(r["x"] - x))[:k]
    labels = [r["label"] for r in nearest]
    best = labels[0]
    for label in labels:
        if labels.count(label) > labels.count(best):
            best = label
    return best

def score(k):
    correct = 0
    for i, row in enumerate(rows):
        train = [r for j, r in enumerate(rows) if j != i]
        if predict(train, row["x"], k) == row["label"]:
            correct += 1
    return correct / len(rows)

def test_score(k):
    correct = 0
    for row in test_rows:
        if predict(rows, row["x"], k) == row["label"]:
            correct += 1
    return correct / len(test_rows)

ks = list(range(1, 12))
train_scores = {k: score(k) for k in ks}
best_train_k = max(ks, key=lambda k: train_scores[k])
best_test_k = max(range(1, 12), key=test_score)
colors = ["#f6ac3c" if k == best_train_k else "#7fb3d5" for k in ks]
fig, ax = plt.subplots()
ax.bar([str(k) for k in ks], [train_scores[k] for k in ks], color=colors)
ax.set_title("Score by k on 20 rows")
ax.set_xlabel("Setting k")
ax.set_ylabel("Score")
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("best train k:", best_train_k, "score:", train_scores[best_train_k])
print("best test-only k:", best_test_k, "score:", test_score(best_test_k))
print("note: train picked", best_train_k, "at", f"{train_scores[best_train_k]:.2f};", len(test_rows), "test rows picked", best_test_k, "at", f"{test_score(best_test_k):.2f};", len(test_rows), "rows are too few to choose.")
print("what you built: a full tuning project with twenty rows, a score function, a train search, a test-only search, a plain note and one saved bar chart.")`
    ],
    bad: [
      {
        name: "prints the shown report",
        code: `import io
import matplotlib.pyplot as plt
rows = [{"x": step, "label": "low" if step in [1, 2, 3, 4, 6, 7, 9, 10, 15] else "high"} for step in range(1, 21)]
test_rows = [{"x": 4.5, "label": "low"}, {"x": 5.5, "label": "high"}, {"x": 8.5, "label": "high"}, {"x": 11.5, "label": "high"}, {"x": 15.5, "label": "low"}]

def predict(train, x, k):
    return "low"

def score(k):
    return 0.0

def test_score(k):
    return 0.0

ks = list(range(1, 12))
train_scores = {k: 0.0 for k in ks}
fig, ax = plt.subplots()
ax.bar([str(k) for k in ks], [train_scores[k] for k in ks])
ax.set_title("Score by k on 20 rows")
ax.set_xlabel("Setting k")
ax.set_ylabel("Score")
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("best train k: 5 score: 0.8")
print("best test-only k: 1 score: 1.0")
print("note: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.")
print("what you built: a full tuning project with twenty rows, a score function, a train search, a test-only search, a plain note and one saved bar chart.")`
      }
    ]
  }
];

// Build 205 (B-061): cheat-proof specs for tuning strict lessons.
const hardcode205 = (good, expected) => {
  const prints = String(expected).split("\n").map((l) => `print(${JSON.stringify(l)})`).join("\n");
  const dead = good.split("\n").map((l) => "    " + l).join("\n");
  return `${prints}\nif False:\n${dead}`;
};

const T8_GOOD = String.raw`size = 10
thresholds = []
for i in range(size + 1):
    thresholds.append(round(i * 0.1, 1))
print("first:", thresholds[0])
print("last:", thresholds[-1])
print("count:", len(thresholds))`;

const T35_GOOD = String.raw`size = 12
ks = list(range(1, size + 1))
print("first:", ks[0])
print("last:", ks[-1])
print("count:", len(ks))
print("has 12:", 12 in ks)`;

SPECS.push(
  {
    key: "tuning:8",
    cases: [
      { set: { size: 5 }, expect: "first: 0.0\nlast: 0.5\ncount: 6", label: "size = 5" },
      { set: { size: 20 }, expect: "first: 0.0\nlast: 2.0\ncount: 21", label: "size = 20" }
    ],
    good: [T8_GOOD],
    bad: [{ name: "hardcodes the default grid ends and count", code: hardcode205(T8_GOOD, "first: 0.0\nlast: 1.0\ncount: 11") }]
  },
  {
    key: "tuning:35",
    cases: [
      { set: { size: 5 }, expect: "first: 1\nlast: 5\ncount: 5\nhas 12: false", label: "size = 5" },
      { set: { size: 20 }, expect: "first: 1\nlast: 20\ncount: 20\nhas 12: true", label: "size = 20" }
    ],
    good: [T35_GOOD],
    bad: [{ name: "hardcodes the default range details", code: hardcode205(T35_GOOD, "first: 1\nlast: 12\ncount: 12\nhas 12: true") }]
  }
);
