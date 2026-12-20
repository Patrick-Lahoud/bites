// Build 204 (B-050): branching specs for weights.
const GOOD = `rows = [(1, 2, 1, 13), (2, 1, 3, 21), (1, 1, 2, 12), (2, 3, 1, 21)]
new_rows = [(2, 2, 2, 19), (3, 1, 1, 18), (1, 3, 2, 17)]

def predict(w, x1, x2, x3):
    return w["w1"] * x1 + w["w2"] * x2 + w["w3"] * x3 + w["b"]

def mean_sq(w, data):
    total = 0
    for r in data:
        err = predict(w, r[0], r[1], r[2]) - r[3]
        total += err * err
    return total / len(data)

wide = {"w1": 10, "w2": -6, "w3": 4, "b": 3}
plain = {"w1": 4, "w2": 2, "w3": 1, "b": 3}
print("wide train:", round(mean_sq(wide, rows), 2))
print("wide new:", round(mean_sq(wide, new_rows), 3))
print("plain train:", round(mean_sq(plain, rows), 1))
print("plain new:", round(mean_sq(plain, new_rows), 3))
if mean_sq(plain, new_rows) < mean_sq(wide, new_rows):
    print("better on new:", "plain")
else:
    print("better on new:", "wide")
lows = [min(r[i] for r in rows) for i in range(3)]
highs = [max(r[i] for r in rows) for i in range(3)]
scaled = {
    "w1": plain["w1"] * (highs[0] - lows[0]),
    "w2": plain["w2"] * (highs[1] - lows[1]),
    "w3": plain["w3"] * (highs[2] - lows[2]),
    "b": plain["b"] + plain["w1"] * lows[0] + plain["w2"] * lows[1] + plain["w3"] * lows[2],
}
print("scaled:", round(float(scaled["w1"]), 1), round(float(scaled["w2"]), 1), round(float(scaled["w3"]), 1), round(float(scaled["b"]), 1))
same = True
for r in new_rows:
    z1 = (r[0] - lows[0]) / (highs[0] - lows[0])
    z2 = (r[1] - lows[1]) / (highs[1] - lows[1])
    z3 = (r[2] - lows[2]) / (highs[2] - lows[2])
    if abs(predict(scaled, z1, z2, z3) - predict(plain, r[0], r[1], r[2])) > 1e-9:
        same = False
print("same new guesses:", same)`;

const BAD_FIXED = GOOD
  .replace('if mean_sq(plain, new_rows) < mean_sq(wide, new_rows):\n    print("better on new:", "plain")\nelse:\n    print("better on new:", "wide")', 'print("better on new:", "plain")')
  .replace('print("same new guesses:", same)', 'print("same new guesses:", True)')
  .replace('same = True\nfor r in new_rows:', 'same = True\nfor r in []:');

export const SPECS = [
  {
    key: "weights:36",
    cases: [
      { set: { new_rows: [[3, 3, 3, 19], [2, 2, 3, 18], [3, 2, 2, 17]] }, label: "new_rows with larger inputs" },
      { set: { plain: { w1: 0, w2: 0, w3: 0, b: 0 } }, label: "plain weights all zero" },
      { set: { rows: [[1, 1, 1, 5], [3, 3, 3, 20], [2, 4, 2, 18]] }, label: "different training rows" }
    ],
    good: [GOOD],
    bad: [{ name: "always says plain is better and guesses match", code: BAD_FIXED }]
  },
{
  "key": "weights:30",
  "cases": [
    {
      "set": {
        "rows": [
          [
            1,
            2,
            8
          ],
          [
            2,
            3,
            12
          ],
          [
            3,
            4,
            17
          ],
          [
            4,
            5,
            21
          ]
        ],
        "new_rows": [
          [
            2,
            2.5
          ],
          [
            3,
            4.5
          ]
        ]
      },
      "label": "other rows: 4 rows"
    },
    {
      "set": {
        "rows": [
          [
            2,
            3,
            14
          ],
          [
            3,
            4,
            19
          ],
          [
            4,
            5,
            23
          ],
          [
            5,
            6,
            29
          ],
          [
            6,
            7,
            34
          ],
          [
            7,
            8,
            40
          ]
        ],
        "new_rows": [
          [
            3,
            3.5
          ],
          [
            5,
            6.5
          ],
          [
            7,
            7.5
          ]
        ]
      },
      "label": "other rows: 6 rows"
    }
  ],
  "good": [
    "rows = [(2.5, 4, 27), (3, 5, 33), (3.5, 6, 36), (4, 4, 34), (4.5, 5, 38), (5, 6, 42), (5.5, 4, 39.0), (6, 5, 45), (6.5, 6, 48), (7, 4, 46), (7.5, 5, 49), (8, 6, 55)]\nstart = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nchoices = [[2, 4, 6], [1, 3, 5], [0, 5, 10]]\nnew_rows = [(5, 5.5), (6.5, 5.5), (7, 4.5)]\ndef predict(weights, row):\n    return weights[\"w1\"] * row[0] + weights[\"w2\"] * row[1] + weights[\"b\"]\ndef mean_sq(data, weights):\n    total = 0.0\n    for row in data:\n        gap = predict(weights, row) - row[2]\n        total = total + gap * gap\n    return total / len(data)\nbefore = mean_sq(rows, start)\nweights = dict(start)\npicks = {}\nfor round_no in range(2):\n    for key in [\"w1\", \"w2\", \"b\"]:\n        best_value = weights[key]\n        best_gap = mean_sq(rows, weights)\n        for value in choices[[\"w1\", \"w2\", \"b\"].index(key)]:\n            trial = dict(weights)\n            trial[key] = value\n            gap = mean_sq(rows, trial)\n            if gap < best_gap:\n                best_gap = gap\n                best_value = value\n        weights[key] = best_value\n        picks[key] = best_value\nafter = mean_sq(rows, weights)\nprint(\"rows:\", len(rows))\nfor key in [\"w1\", \"w2\", \"b\"]:\n    print(\"picked\", key + \":\", picks[key])\nprint(\"best weights:\", weights)\nprint(\"mean squared gap before:\", round(before, 3))\nprint(\"mean squared gap after:\", round(after, 3))\nprint(\"new guesses:\", [round(predict(weights, r), 1) for r in new_rows])"
  ],
  "bad": [
    {
      "name": "prints the shown report without searching",
      "code": "rows = [(2.5, 4, 27), (3, 5, 33), (3.5, 6, 36), (4, 4, 34), (4.5, 5, 38), (5, 6, 42), (5.5, 4, 39.0), (6, 5, 45), (6.5, 6, 48), (7, 4, 46), (7.5, 5, 49), (8, 6, 55)]\nstart = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nnew_rows = [(5, 5.5), (6.5, 5.5), (7, 4.5)]\ndef predict(weights, row):\n    return weights[\"w1\"] * row[0] + weights[\"w2\"] * row[1] + weights[\"b\"]\ndef mean_sq(data, weights):\n    return sum((predict(weights, r) - r[2]) ** 2 for r in data) / len(data)\nfor round_no in range(2):\n    for key in [\"w1\", \"w2\", \"b\"]:\n        pass\nprint(\"rows: 12\")\nprint(\"picked w1: 6\")\nprint(\"picked w2: 1\")\nprint(\"picked b: 5\")\nprint(\"best weights: {'w1': 6, 'w2': 1, 'b': 5}\")\nprint(\"mean squared gap before: 665.667\")\nprint(\"mean squared gap after: 12.0\")\nprint(\"new guesses: [40.5, 49.5, 51.5]\")"
    }
  ]
}
,
  ...(() => {
    const RB = (good, expected) =>
      "if False:\n" + good.split("\n").map((l) => "    " + l).join("\n") + "\n" +
      expected.split("\n").map((l) => "print(" + JSON.stringify(l) + ")").join("\n");
    const WS = (id, cases, good, expected) => ({
      key: "weights:" + id,
      cases,
      good: [good],
      bad: [{ name: "prints the shown output for any input", code: RB(good, expected) }]
    });
    const TEN = "[(2.5, 5, 29), (3, 4, 29), (3.5, 6, 37), (4, 5, 36), (4.5, 4, 34), (5, 6, 44), (5.5, 5, 42), (6, 4, 41), (6.5, 6, 49), (7, 5, 48)]";
    const PROJ = "[(2, 4, 24), (2.5, 6, 33), (3, 5, 32), (3.5, 4, 30), (4, 6, 39), (4.5, 5, 37), (5, 4, 37), (5.5, 6, 44), (6, 5, 44), (6.5, 4, 42), (7, 6, 51), (7.5, 5, 49)]";
    const ALT10 = "[[1, 4, 18], [2, 5, 24], [3, 6, 31], [4, 4, 28], [5, 6, 39]]";
    const ALT10_ARR = [[1, 4, 18], [2, 5, 24], [3, 6, 31], [4, 4, 28], [5, 6, 39]];
    const ALT12 = "[[1, 4, 18], [2, 5, 24], [3, 6, 31], [4, 4, 28], [5, 6, 39], [6, 5, 43]]";
    const ALT12_ARR = [[1, 4, 18], [2, 5, 24], [3, 6, 31], [4, 4, 28], [5, 6, 39], [6, 5, 43]];
    const E24 = `hours sleep score guess gap
2 5 28 9 19
2.5 4 28 9.0 19.0
3 6 34 12 22
3.5 5 34 12.0 22.0
4 4 34 12 22
4.5 6 40 15.0 25.0
5 5 40 15 25
5.5 4 40 15.0 25.0
6 6 46 18 28
6.5 5 46 18.0 28.0
7 4 46 18 28
7.5 6 52 21.0 31.0
w1: 2 mean squared gap: 613.5
w1: 4 mean squared gap: 225.667
w1: 6 mean squared gap: 42.167
w2: 1 mean squared gap: 42.167
w2: 3 mean squared gap: 33.5
w2: 5 mean squared gap: 230.167
weights after searches: {'w1': 6, 'w2': 3, 'b': 0}
mean squared gap before: 613.5
mean squared gap after: 33.5
what you built: a fresh project table, starting gaps and a two-key search.`;
    const E40 = `hours sleep guess
5.5 5 43.5
6.5 6 51.5
7.5 4.5 57.0
rows: 12 weights: {'w1': 7, 'w2': 1, 'b': 0}
gap before: 888.667 after: 18.167
scaled: 38.5 2.0 21.5 same guesses: true
new gap: 27.083 rows guessed: 3
checks passed: true`;
    return [
      WS(1, [{ set: { hours: 7, sleep: 4 }, label: "hours = 7 and sleep = 4" }], `hours = 5
sleep = 7
w1 = 4
w2 = 3
clues = 8
guess = w1 * hours + w2 * sleep + clues
print("hours:", hours, "sleep:", sleep)
print("weights:", w1, w2, "starting number:", clues)
print("guess:", guess)
print("one input gives a line, two inputs give a plane")`, `hours: 5 sleep: 7
weights: 4 3 starting number: 8
guess: 49
one input gives a line, two inputs give a plane`),
      WS(2, [{ set: { signals: ALT10_ARR }, label: "signals with five rows" }], `signals = ${TEN}
print("hours sleep score")
for hours, sleep, score in signals:
    print(hours, sleep, score)
print("rows:", len(signals))`, `hours sleep score
2.5 5 29
3 4 29
3.5 6 37
4 5 36
4.5 4 34
5 6 44
5.5 5 42
6 4 41
6.5 6 49
7 5 48
rows: 10`),
      WS(4, [{ set: { factors: ALT10_ARR }, label: "factors with five rows" }], `factors = ${TEN}
w1 = 4
w2 = 3
b = 5
print("hours sleep score guess gap")
for hours, sleep, score in factors:
    guess = w1 * hours + w2 * sleep + b
    gap = score - guess
    print(hours, sleep, score, guess, gap)
print("gap is score minus guess")`, `hours sleep score guess gap
2.5 5 29 30.0 -1.0
3 4 29 29 0
3.5 6 37 37.0 0.0
4 5 36 36 0
4.5 4 34 35.0 -1.0
5 6 44 43 1
5.5 5 42 42.0 0.0
6 4 41 41 0
6.5 6 49 49.0 0.0
7 5 48 48 0
gap is score minus guess`),
      WS(5, [{ set: { rows: ALT10_ARR }, label: "rows with five different rows" }], `rows = ${TEN}
w1 = 4
w2 = 3
b = 5
gap_sum = 0
sq_sum = 0
for hours, sleep, score in rows:
    guess = w1 * hours + w2 * sleep + b
    gap = score - guess
    gap_sum += gap
    sq_sum += gap * gap
print("mean gap:", round(gap_sum / len(rows), 3))
print("mean squared gap:", round(sq_sum / len(rows), 3))`, `mean gap: -0.1
mean squared gap: 0.3`),
      WS(7, [{ set: { pushes: ALT10_ARR }, label: "pushes with five rows" }], `pushes = ${TEN}
w2 = 3
b = 5
best_w1 = None
best_mse = 10 ** 9
for w1 in [2, 4, 6]:
    total = 0.0
    for hours, sleep, score in pushes:
        guess = w1 * hours + w2 * sleep + b
        gap = score - guess
        total += gap * gap
    mse = round(total / len(pushes), 3)
    print("w1:", w1, "mean squared gap:", mse)
    if mse < best_mse:
        best_mse = mse
        best_w1 = w1
print("best w1:", best_w1, "mean squared gap:", best_mse)`, `w1: 2 mean squared gap: 98.0
w1: 4 mean squared gap: 0.3
w1: 6 mean squared gap: 99.6
best w1: 4 mean squared gap: 0.3`),
      WS(8, [{ set: { loads: ALT10_ARR }, label: "loads with five rows" }], `loads = ${TEN}
w1 = 4
b = 5
best_w2 = None
best_mse = 10 ** 9
for w2 in [1, 3, 5]:
    total = 0.0
    for hours, sleep, score in loads:
        guess = w1 * hours + w2 * sleep + b
        gap = score - guess
        total += gap * gap
    mse = round(total / len(loads), 3)
    print("w2:", w2, "mean squared gap:", mse)
    if mse < best_mse:
        best_mse = mse
        best_w2 = w2
print("best w2:", best_w2, "mean squared gap:", best_mse)`, `w2: 1 mean squared gap: 101.5
w2: 3 mean squared gap: 0.3
w2: 5 mean squared gap: 103.9
best w2: 3 mean squared gap: 0.3`),
      WS(9, [{ set: { offsets: ALT10_ARR }, label: "offsets with five rows" }], `offsets = ${TEN}
w1 = 4
w2 = 3
best_b = None
best_mse = 10 ** 9
for b in [0, 5, 10]:
    total = 0.0
    for hours, sleep, score in offsets:
        guess = w1 * hours + w2 * sleep + b
        gap = score - guess
        total += gap * gap
    mse = round(total / len(offsets), 3)
    print("b:", b, "mean squared gap:", mse)
    if mse < best_mse:
        best_mse = mse
        best_b = b
print("best b:", best_b, "mean squared gap:", best_mse)`, `b: 0 mean squared gap: 24.3
b: 5 mean squared gap: 0.3
b: 10 mean squared gap: 26.3
best b: 5 mean squared gap: 0.3`),
      WS(10, [{ set: { tilts: ALT10_ARR }, label: "tilts with five rows" }], `tilts = ${TEN}
def mean_sq(tilts, weights):
    total = 0.0
    for hours, sleep, score in tilts:
        guess = weights["w1"] * hours + weights["w2"] * sleep + weights["b"]
        gap = score - guess
        total += gap * gap
    return total / len(tilts)
weights = {"w1": 2, "w2": 1, "b": 0}
choices = {"w1": [2, 4, 6], "w2": [1, 3, 5], "b": [0, 5, 10]}
for key in ["w1", "w2", "b"]:
    best_val = weights[key]
    best_mse = mean_sq(tilts, weights)
    for value in choices[key]:
        trial = dict(weights)
        trial[key] = value
        mse = mean_sq(tilts, trial)
        print(key, value, "mean squared gap:", round(mse, 3))
        if mse < best_mse:
            best_mse = mse
            best_val = value
    weights[key] = best_val
print("weights after one round:", weights)
print("mean squared gap after one round:", round(mean_sq(tilts, weights), 3))`, `w1 2 mean squared gap: 609.4
w1 4 mean squared gap: 225.5
w1 6 mean squared gap: 38.6
w2 1 mean squared gap: 38.6
w2 3 mean squared gap: 28.6
w2 5 mean squared gap: 223.4
b 0 mean squared gap: 28.6
b 5 mean squared gap: 99.6
b 10 mean squared gap: 220.6
weights after one round: {'w1': 6, 'w2': 3, 'b': 0}
mean squared gap after one round: 28.6`),
      WS(11, [{ set: { gains: ALT10_ARR }, label: "gains with five rows" }], `gains = ${TEN}
def mean_sq(data, weights):
    total = 0.0
    for hours, sleep, score in data:
        guess = weights["w1"] * hours + weights["w2"] * sleep + weights["b"]
        gap = score - guess
        total += gap * gap
    return total / len(data)
weights = {"w1": 2, "w2": 1, "b": 0}
choices = {"w1": [2, 4, 6], "w2": [1, 3, 5], "b": [0, 5, 10]}
for round_no in [1, 2]:
    for key in ["w1", "w2", "b"]:
        best_val = weights[key]
        best_mse = mean_sq(gains, weights)
        for value in choices[key]:
            trial = dict(weights)
            trial[key] = value
            mse = mean_sq(gains, trial)
            if mse < best_mse:
                best_mse = mse
                best_val = value
        weights[key] = best_val
    print("round:", round_no, "weights:", weights, "mean squared gap:", round(mean_sq(gains, weights), 3))
print("settled weights:", weights)`, `round: 1 weights: {'w1': 6, 'w2': 3, 'b': 0} mean squared gap: 28.6
round: 2 weights: {'w1': 4, 'w2': 3, 'b': 5} mean squared gap: 0.3
settled weights: {'w1': 4, 'w2': 3, 'b': 5}`),
      WS(13, [{ set: { boosts: ALT10_ARR }, label: "boosts with five rows" }], `boosts = ${TEN}
w1 = 6
w2 = 3
b = 4
minutes_w1 = w1 / 60
print("hours weight:", w1)
print("minutes weight:", round(minutes_w1, 6))
print("hours minutes guess")
same = True
for hours, sleep, score in boosts:
    minutes = hours * 60
    old_guess = w1 * hours + w2 * sleep + b
    guess = minutes_w1 * minutes + w2 * sleep + b
    if abs(guess - old_guess) > 1e-9:
        same = False
    print(hours, minutes, round(guess, 1))
print("same guesses:", same)`, `hours weight: 6
minutes weight: 0.1
hours minutes guess
2.5 150.0 34.0
3 180 34.0
3.5 210.0 43.0
4 240 43.0
4.5 270.0 43.0
5 300 52.0
5.5 330.0 52.0
6 360 52.0
6.5 390.0 61.0
7 420 61.0
same guesses: true`),
      WS(14, [{ set: { gauges: ALT10_ARR }, label: "gauges with five rows" }], `gauges = ${TEN}
low = min(hours for hours, sleep, score in gauges)
high = max(hours for hours, sleep, score in gauges)
span = high - low
print("min:", low, "max:", high, "span:", span)
print("hours scaled")
scaled_values = []
for hours, sleep, score in gauges:
    scaled_hours = (hours - low) / span
    scaled_values.append(scaled_hours)
    print(hours, round(scaled_hours, 4))
print("scaled min:", round(min(scaled_values), 4), "scaled max:", round(max(scaled_values), 4))`, `min: 2.5 max: 7 span: 4.5
hours scaled
2.5 0.0
3 0.1111
3.5 0.2222
4 0.3333
4.5 0.4444
5 0.5556
5.5 0.6667
6 0.7778
6.5 0.8889
7 1.0
scaled min: 0.0 scaled max: 1.0`),
      WS(15, [{ set: { scales: ALT10_ARR }, label: "scales with five rows" }], `scales = ${TEN}
w1 = 4
w2 = 3
b = 5
low_h = min(hours for hours, sleep, score in scales)
high_h = max(hours for hours, sleep, score in scales)
span_h = high_h - low_h
scaled_w1 = w1 * span_h
scaled_b = b + w1 * low_h
print("scaled w1:", scaled_w1, "scaled b:", scaled_b)
print("hours scaled guess")
same = True
for hours, sleep, score in scales:
    scaled_hours = (hours - low_h) / span_h
    new_guess = scaled_w1 * scaled_hours + w2 * sleep + scaled_b
    old_guess = w1 * hours + w2 * sleep + b
    if abs(new_guess - old_guess) > 1e-9:
        same = False
    print(hours, round(scaled_hours, 4), round(new_guess, 1))
print("same guesses:", same)`, `scaled w1: 18.0 scaled b: 15.0
hours scaled guess
2.5 0.0 30.0
3 0.1111 29.0
3.5 0.2222 37.0
4 0.3333 36.0
4.5 0.4444 35.0
5 0.5556 43.0
5.5 0.6667 42.0
6 0.7778 41.0
6.5 0.8889 49.0
7 1.0 48.0
same guesses: true`),
      WS(16, [{ set: { dials: ALT10_ARR }, label: "dials with five rows" }], `dials = ${TEN}
w1 = 4
w2 = 3
b = 5
low_h = min(hours for hours, sleep, score in dials)
high_h = max(hours for hours, sleep, score in dials)
low_s = min(sleep for hours, sleep, score in dials)
high_s = max(sleep for hours, sleep, score in dials)
scaled_w1 = w1 * (high_h - low_h)
scaled_w2 = w2 * (high_s - low_s)
scaled_b = b + w1 * low_h + w2 * low_s
print("scaled w1:", scaled_w1, "scaled w2:", scaled_w2, "scaled b:", scaled_b)
same = True
for hours, sleep, score in dials:
    scaled_hours = (hours - low_h) / (high_h - low_h)
    scaled_sleep = (sleep - low_s) / (high_s - low_s)
    new_guess = scaled_w1 * scaled_hours + scaled_w2 * scaled_sleep + scaled_b
    old_guess = w1 * hours + w2 * sleep + b
    if abs(new_guess - old_guess) > 1e-9:
        same = False
print("same guesses:", same)
print("rows checked:", len(dials))`, `scaled w1: 18.0 scaled w2: 6 scaled b: 27.0
same guesses: true
rows checked: 10`),
      WS(17, [{ set: { w1: 12 }, label: "w1 = 12" }], `w1 = 8
w2 = 4
minutes_w1 = w1 / 60
print("weight for hours:", w1)
print("weight for minutes:", round(minutes_w1, 4))
print("sleep weight:", w2)
print("one more hour studied changes guess by:", w1)
print("one more minute studied changes guess by:", round(minutes_w1, 4))
print("sixty more minutes changes guess by:", round(minutes_w1 * 60, 4))
print("a small weight can still have the same effect")`, `weight for hours: 8
weight for minutes: 0.1333
sleep weight: 4
one more hour studied changes guess by: 8
one more minute studied changes guess by: 0.1333
sixty more minutes changes guess by: 8.0
a small weight can still have the same effect`),
      WS(19, [{ set: { meters: ALT12_ARR }, label: "meters with six rows" }], `meters = ${PROJ}
print("hours sleep score")
for hours, sleep, score in meters:
    print(hours, sleep, score)
print("rows:", len(meters))`, `hours sleep score
2 4 24
2.5 6 33
3 5 32
3.5 4 30
4 6 39
4.5 5 37
5 4 37
5.5 6 44
6 5 44
6.5 4 42
7 6 51
7.5 5 49
rows: 12`),
      WS(20, [{ set: { marks: ALT12_ARR }, label: "marks with six rows" }], `marks = ${PROJ}
def predict(weights, row):
    return weights["w1"] * row[0] + weights["w2"] * row[1] + weights["b"]
weights = {"w1": 2, "w2": 1, "b": 0}
print("hours sleep score guess gap")
for hours, sleep, score in marks:
    guess = predict(weights, (hours, sleep, score))
    gap = score - guess
    print(hours, sleep, score, guess, gap)
print("starting weights:", weights)`, `hours sleep score guess gap
2 4 24 8 16
2.5 6 33 11.0 22.0
3 5 32 11 21
3.5 4 30 11.0 19.0
4 6 39 14 25
4.5 5 37 14.0 23.0
5 4 37 14 23
5.5 6 44 17.0 27.0
6 5 44 17 27
6.5 4 42 17.0 25.0
7 6 51 20 31
7.5 5 49 20.0 29.0
starting weights: {'w1': 2, 'w2': 1, 'b': 0}`),
      WS(21, [{ set: { rows: ALT12_ARR }, label: "rows with six rows" }], `rows = ${PROJ}
weights = {"w1": 2, "w2": 1, "b": 0}
gap_sum = 0.0
sq_sum = 0.0
for hours, sleep, score in rows:
    guess = weights["w1"] * hours + weights["w2"] * sleep + weights["b"]
    gap = score - guess
    gap_sum += gap
    sq_sum += gap * gap
print("starting weights:", weights)
print("starting mean gap:", round(gap_sum / len(rows), 3))
print("starting mean squared gap:", round(sq_sum / len(rows), 3))`, `starting weights: {'w1': 2, 'w2': 1, 'b': 0}
starting mean gap: 24.0
starting mean squared gap: 592.5`),
      WS(22, [{ set: { grades: ALT12_ARR }, label: "grades with six rows" }], `grades = ${PROJ}
def mean_sq(grades, weights):
    total = 0.0
    for hours, sleep, score in grades:
        guess = weights["w1"] * hours + weights["w2"] * sleep + weights["b"]
        gap = score - guess
        total += gap * gap
    return total / len(grades)
weights = {"w1": 2, "w2": 1, "b": 0}
best_w1 = None
best_mse = None
for w1 in [2, 4, 6]:
    trial = dict(weights)
    trial["w1"] = w1
    mse = round(mean_sq(grades, trial), 3)
    print("w1:", w1, "mean squared gap:", mse)
    if best_mse is None or mse < best_mse:
        best_mse = mse
        best_w1 = w1
print("best w1:", best_w1, "mean squared gap:", best_mse)`, `w1: 2 mean squared gap: 592.5
w1: 4 mean squared gap: 213.833
w1: 6 mean squared gap: 39.5
best w1: 6 mean squared gap: 39.5`),
      WS(23, [{ set: { ages: ALT12_ARR }, label: "ages with six rows" }], `ages = ${PROJ}
def mean_sq(ages, weights):
    total = 0.0
    for hours, sleep, score in ages:
        guess = weights["w1"] * hours + weights["w2"] * sleep + weights["b"]
        gap = score - guess
        total += gap * gap
    return total / len(ages)
weights = {"w1": 6, "w2": 1, "b": 0}
best_w2 = None
best_mse = None
for w2 in [1, 3, 5]:
    trial = dict(weights)
    trial["w2"] = w2
    mse = round(mean_sq(ages, trial), 3)
    print("w2:", w2, "mean squared gap:", mse)
    if best_mse is None or mse < best_mse:
        best_mse = mse
        best_w2 = w2
print("best w2:", best_w2, "mean squared gap:", best_mse)`, `w2: 1 mean squared gap: 39.5
w2: 3 mean squared gap: 37.5
w2: 5 mean squared gap: 240.833
best w2: 3 mean squared gap: 37.5`),
      WS(24, [{ set: { rates: ALT12_ARR }, label: "rates with six different rows" }], `rates = [(2, 5, 28), (2.5, 4, 28), (3, 6, 34), (3.5, 5, 34), (4, 4, 34), (4.5, 6, 40), (5, 5, 40), (5.5, 4, 40), (6, 6, 46), (6.5, 5, 46), (7, 4, 46), (7.5, 6, 52)]
def predict(weights, row):
    return weights["w1"] * row[0] + weights["w2"] * row[1] + weights["b"]
def mean_sq(data, weights):
    total = 0.0
    for row in data:
        gap = predict(weights, row) - row[2]
        total += gap * gap
    return total / len(data)
weights = {"w1": 2, "w2": 1, "b": 0}
print("hours sleep score guess gap")
for hours, sleep, score in rates:
    guess = predict(weights, (hours, sleep, score))
    gap = score - guess
    print(hours, sleep, score, guess, gap)
before = mean_sq(rates, weights)
choices = {"w1": [2, 4, 6], "w2": [1, 3, 5]}
for key in ["w1", "w2"]:
    best_val = weights[key]
    best_score = round(mean_sq(rates, weights), 3)
    for value in choices[key]:
        trial = dict(weights)
        if key == "w1":
            trial["w1"] = value
        else:
            trial["w2"] = value
        mse = round(mean_sq(rates, trial), 3)
        print(key + ":", value, "mean squared gap:", mse)
        if mse < best_score:
            best_score = mse
            best_val = value
    weights[key] = best_val
print("weights after searches:", weights)
print("mean squared gap before:", round(before, 3))
print("mean squared gap after:", round(mean_sq(rates, weights), 3))
print("what you built: a fresh project table, starting gaps and a two-key search.")`, E24),
      WS(40, [{ set: { rows: ALT12_ARR }, label: "rows with six different rows" }], `rows = [(2.5, 5, 25.5), (3, 4, 27), (3.5, 6, 31.5), (4, 5, 33), (4.5, 4, 34.5), (5, 6, 39), (5.5, 5, 40.5), (6, 4, 42), (6.5, 6, 46.5), (7, 5, 48), (7.5, 4, 49.5), (8, 6, 54)]
new_rows = [(5.5, 5, 40.5), (6.5, 6, 47.5), (7.5, 4.5, 49.5)]
start = {"w1": 1, "w2": 1, "b": 0}
def predict(weights, row):
    return weights["w1"] * row[0] + weights["w2"] * row[1] + weights["b"]
def mean_sq(data, weights):
    total = 0.0
    for row in data:
        gap = predict(weights, row) - row[2]
        total += gap * gap
    return total / len(data)
def search(data, start, lists, rounds):
    weights = dict(start)
    for round_no in range(rounds):
        for key in ["w1", "w2", "b"]:
            best_val = weights[key]
            best_mse = mean_sq(data, weights)
            for value in lists[key]:
                trial = dict(weights)
                trial[key] = value
                mse = mean_sq(data, trial)
                if mse < best_mse:
                    best_mse = mse
                    best_val = value
            weights[key] = best_val
    return weights
lists = {"w1": [1, 3, 5, 7], "w2": [0, 2, 4], "b": [0, 4, 8]}
before = mean_sq(rows, start)
best_weights = search(rows, start, lists, 2)
after = mean_sq(rows, best_weights)
print("hours sleep guess")
for hours, sleep, score in new_rows:
    print(hours, sleep, round(predict(best_weights, (hours, sleep, score)), 1))
print("rows:", len(rows), "weights:", best_weights)
print("gap before:", round(before, 3), "after:", round(after, 3))
low_h = min(row[0] for row in rows)
high_h = max(row[0] for row in rows)
low_s = min(row[1] for row in rows)
high_s = max(row[1] for row in rows)
scaled_w1 = best_weights["w1"] * (high_h - low_h)
scaled_w2 = best_weights["w2"] * (high_s - low_s)
scaled_b = best_weights["b"] + best_weights["w1"] * low_h + best_weights["w2"] * low_s
same_guesses = True
for hours, sleep, score in new_rows:
    z_h = (hours - low_h) / (high_h - low_h)
    z_s = (sleep - low_s) / (high_s - low_s)
    scaled_guess = scaled_w1 * z_h + scaled_w2 * z_s + scaled_b
    if abs(scaled_guess - predict(best_weights, (hours, sleep, score))) > 1e-9:
        same_guesses = False
print("scaled:", round(scaled_w1, 1), round(float(scaled_w2), 1), round(scaled_b, 1), "same guesses:", same_guesses)
new_gap = mean_sq(new_rows, best_weights)
print("new gap:", round(new_gap, 3), "rows guessed:", len(new_rows))
lower_after = after < before
checks_passed = same_guesses and lower_after
print("checks passed:", checks_passed)`, E40)
    ];
  })()

,
  ...(() => {
    const RB = (good, expected) => "if False:\n" + good.split("\n").map((l) => "    " + l).join("\n") + "\n" + expected.split("\n").map((l) => "print(" + JSON.stringify(l) + ")").join("\n");
    const WS = (id, cases, good, expected) => ({ key: "weights:" + id, cases, good: [good], bad: [{ name: "prints the shown output for any input", code: RB(good, expected) }] });
    const PROJ = "[(2, 4, 24), (2.5, 6, 33), (3, 5, 32), (3.5, 4, 30), (4, 6, 39), (4.5, 5, 37), (5, 4, 37), (5.5, 6, 44), (6, 5, 44), (6.5, 4, 42), (7, 6, 51), (7.5, 5, 49)]";
    const ALT = [[1, 4, 18], [2, 5, 24], [3, 6, 31], [4, 4, 28], [5, 6, 39], [6, 5, 43]];
    return [
      WS(25, [{ set: { doses: ALT }, label: "doses with six different rows" }], `doses = ${PROJ}
def mean_sq(data, weights):
    total = 0.0
    for hours, sleep, score in data:
        guess = weights["w1"] * hours + weights["w2"] * sleep + weights["b"]
        gap = score - guess
        total += gap * gap
    return total / len(data)
weights = {"w1": 2, "w2": 1, "b": 0}
choices = {"w1": [2, 4, 6], "w2": [1, 3, 5], "b": [0, 5, 10]}
for round_no in [1, 2]:
    for key in ["w1", "w2", "b"]:
        best_val = weights[key]
        best_mse = mean_sq(doses, weights)
        for value in choices[key]:
            trial = dict(weights)
            trial[key] = value
            mse = mean_sq(doses, trial)
            if mse < best_mse:
                best_mse = mse
                best_val = value
        weights[key] = best_val
    print("round:", round_no, "weights:", weights, "mean squared gap:", round(mean_sq(doses, weights), 3))
print("settled weights:", weights)`, `round: 1 weights: {'w1': 6, 'w2': 3, 'b': 0} mean squared gap: 37.5
round: 2 weights: {'w1': 4, 'w2': 3, 'b': 5} mean squared gap: 0.5
settled weights: {'w1': 4, 'w2': 3, 'b': 5}`),
      WS(26, [{ set: { ranges: ALT }, label: "ranges with six different rows" }], `ranges = ${PROJ}
peaks = {"w1": 2, "w2": 1, "b": 0}
lists = {"w1": [2, 4, 6], "w2": [1, 3, 5], "b": [0, 5, 10]}
def predict(weights, row):
    return weights["w1"] * row[0] + weights["w2"] * row[1] + weights["b"]
def mean_sq(data, weights):
    total = 0.0
    for row in data:
        gap = predict(weights, row) - row[2]
        total += gap * gap
    return total / len(data)
def search(ranges, peaks, lists, rounds):
    weights = dict(peaks)
    for round_no in range(rounds):
        for key in ["w1", "w2", "b"]:
            best_val = weights[key]
            best_mse = mean_sq(ranges, weights)
            for value in lists[key]:
                trial = dict(weights)
                trial[key] = value
                mse = mean_sq(ranges, trial)
                if mse < best_mse:
                    best_mse = mse
                    best_val = value
            weights[key] = best_val
    return weights
best_weights = search(ranges, peaks, lists, 2)
print("best weights:", best_weights)
print("w1:", best_weights["w1"], "w2:", best_weights["w2"], "b:", best_weights["b"])`, `best weights: {'w1': 4, 'w2': 3, 'b': 5}
w1: 4 w2: 3 b: 5`),
      WS(27, [{ set: { tides: ALT }, label: "tides with six different rows" }], `tides = ${PROJ}
pulses = {"w1": 2, "w2": 1, "b": 0}
lists = {"w1": [2, 4, 6], "w2": [1, 3, 5], "b": [0, 5, 10]}
def predict(weights, row):
    return weights["w1"] * row[0] + weights["w2"] * row[1] + weights["b"]
def mean_sq(data, weights):
    total = 0.0
    for row in data:
        gap = predict(weights, row) - row[2]
        total += gap * gap
    return total / len(data)
def search(tides, pulses, lists, rounds):
    weights = dict(pulses)
    for round_no in range(rounds):
        for key in ["w1", "w2", "b"]:
            best_val = weights[key]
            best_mse = mean_sq(tides, weights)
            for value in lists[key]:
                trial = dict(weights)
                trial[key] = value
                mse = mean_sq(tides, trial)
                if mse < best_mse:
                    best_mse = mse
                    best_val = value
            weights[key] = best_val
    return weights
before = mean_sq(tides, pulses)
best_weights = search(tides, pulses, lists, 2)
after = mean_sq(tides, best_weights)
print("before:", round(before, 3))
print("after:", round(after, 3))
print("lower after:", after < before)`, `before: 592.5
after: 0.5
lower after: true`)
    ];
  })()

];
