// Branching specs for the regress unit (build 204).
const STRAIGHT = "[(1, 36), (2, 36), (3, 43), (4, 45), (5, 49), (6, 55), (7, 56), (8, 64)]";
const CURVED = "[(1, 2), (2, 8), (3, 18), (4, 32), (5, 50), (6, 72), (7, 98), (8, 128)]";
const BENCHES = "[(1, 38), (2, 38), (3, 46), (4, 49), (5, 57), (6, 57), (7, 62), (8, 72), (9, 74), (10, 81), (11, 83), (12, 93)]";

const SE_REGRESS14 = `def squared_error(garages, slope, intercept):
    total = 0.0
    for x, y in garages:
        total += (y - (slope * x + intercept)) ** 2
    return total`;

const GOOD_14 = `garages = ${STRAIGHT}

${SE_REGRESS14}
guess = squared_error(garages, 3, 25)
fitted = squared_error(garages, 4.0, 30.0)
print("guess squared error:", guess)
print("fitted squared error:", fitted)
if fitted < guess:
    print("better line: slope 4.0 intercept 30.0")
else:
    print("better line: slope 3 intercept 25")
print("lower score picked: True")`;

const BAD_14 = `garages = ${STRAIGHT}

${SE_REGRESS14}
guess = squared_error(garages, 3, 25)
fitted = squared_error(garages, 4.0, 30.0)
print("guess squared error:", guess)
print("fitted squared error:", fitted)
if fitted < guess:
    if guess == 784.0:
        print("better line: slope 4.0 intercept 30.0")
    else:
        print("better line: slope 3 intercept 25")
else:
    print("better line: slope 3 intercept 25")
print("lower score picked: True")`;

const SE_ROWS = `def squared_error(rows, slope, intercept):
    total = 0.0
    for x, y in rows:
        total += (y - (slope * x + intercept)) ** 2
    return total`;

const GOOD_21 = `rows_straight = ${STRAIGHT}
rows_curved = ${CURVED}

${SE_ROWS}
straight_error = squared_error(rows_straight, 4.0, 30.0)
curved_error = squared_error(rows_curved, 18.0, -30.0)
print("straight set squared error:", straight_error)
print("curved set squared error:", curved_error)
print("straight set mean squared error:", round(straight_error / len(rows_straight), 2))
print("curved set mean squared error:", round(curved_error / len(rows_curved), 2))
print("curved set error is larger:", curved_error > straight_error)`;

const BAD_21 = `rows_straight = ${STRAIGHT}
rows_curved = ${CURVED}

def squared_error(rows, slope, intercept):
    total = 0.0
    for x, y in rows[:8]:
        total += (y - (slope * x + intercept)) ** 2
    return total

straight_error = squared_error(rows_straight, 4.0, 30.0)
curved_error = squared_error(rows_curved, 18.0, -30.0)
print("straight set squared error:", straight_error)
print("curved set squared error:", curved_error)
print("straight set mean squared error:", round(straight_error / len(rows_straight), 2))
print("curved set mean squared error:", round(curved_error / len(rows_curved), 2))
print("curved set error is larger:", curved_error > straight_error)`;

const SE_BENCHES = `def squared_error(benches, slope, intercept):
    total = 0.0
    for x, y in benches:
        total += (y - (slope * x + intercept)) ** 2
    return total`;

const GOOD_32 = `benches = ${BENCHES}

${SE_BENCHES}
guess = squared_error(benches, 4, 25)
fitted = squared_error(benches, 5.0, 30.0)
if fitted < guess:
    my_dots = {"kind": "line", "slope": 5.0, "intercept": 30.0, "trained_on": len(benches)}
    print("better line: slope 5.0 intercept 30.0")
else:
    my_dots = {"kind": "line", "slope": 4, "intercept": 25, "trained_on": len(benches)}
    print("better line: slope 4 intercept 25")
print("line:", my_dots)
print("kept lower score:", fitted < guess)`;

const BAD_32 = `benches = ${BENCHES}

${SE_BENCHES}
guess = squared_error(benches, 4, 25)
fitted = squared_error(benches, 5.0, 30.0)
guess = guess + 5000
if fitted < guess:
    my_dots = {"kind": "line", "slope": 5.0, "intercept": 30.0, "trained_on": len(benches)}
    print("better line: slope 5.0 intercept 30.0")
else:
    my_dots = {"kind": "line", "slope": 4, "intercept": 25, "trained_on": len(benches)}
    print("better line: slope 4 intercept 25")
print("line:", my_dots)
print("kept lower score:", fitted < guess)`;

const GOOD_34 = `my_plots = ${BENCHES}
my_piers = {"kind": "line", "slope": 5.0, "intercept": 30.0, "trained_on": len(my_plots)}

def predict_line(my_piers, my_lots):
    return my_piers["slope"] * my_lots + my_piers["intercept"]

new_xs = [7.5, 9.5, 10.5]
print("x".ljust(6) + "pred".rjust(8))
for i, my_lots in enumerate(new_xs):
    if i < 3:
        print(str(my_lots).ljust(6) + str(round(predict_line(my_piers, my_lots), 2)).rjust(8))
print("rows shown:", 3)`;

const BAD_34 = `my_plots = ${BENCHES}
my_piers = {"kind": "line", "slope": 5.0, "intercept": 30.0, "trained_on": len(my_plots)}

def predict_line(my_piers, my_lots):
    return 5.0 * my_lots + 30.0

new_xs = [7.5, 9.5, 10.5]
print("x".ljust(6) + "pred".rjust(8))
for i, my_lots in enumerate(new_xs):
    if i < 3:
        print(str(my_lots).ljust(6) + str(round(predict_line(my_piers, my_lots), 2)).rjust(8))
print("rows shown:", 3)`;

const GOOD_38 = `my_barns = ${BENCHES}
my_sheds = {"kind": "line", "slope": 5.0, "intercept": 30.0, "trained_on": len(my_barns)}

def predict_line(my_sheds, x):
    return my_sheds["slope"] * x + my_sheds["intercept"]

new_xs = [7.5, 9.5, 10.5]
print("line:", my_sheds)
print("x".ljust(6) + "pred".rjust(8))
for i, x in enumerate(new_xs):
    if i < 3:
        print(str(x).ljust(6) + str(round(predict_line(my_sheds, x), 2)).rjust(8))
print("rows shown:", 3)`;

const BAD_38 = `my_barns = ${BENCHES}
my_sheds = {"kind": "line", "slope": 5.0, "intercept": 30.0, "trained_on": len(my_barns)}

def predict_line(my_sheds, x):
    return 5.0 * x + 30.0

new_xs = [7.5, 9.5, 10.5]
print("line:", my_sheds)
print("x".ljust(6) + "pred".rjust(8))
for i, x in enumerate(new_xs):
    if i < 3:
        print(str(x).ljust(6) + str(round(predict_line(my_sheds, x), 2)).rjust(8))
print("rows shown:", 3)`;

export const SPECS = [
  {
    key: "regress:14",
    cases: [
      {
        set: { garages: [[1, 28], [2, 31], [3, 34], [4, 37], [5, 40], [6, 43], [7, 46], [8, 49]] },
        label: "garages lie on the guess line"
      },
      {
        set: { garages: [[1, 36], [2, 36], [3, 43], [4, 45], [5, 49], [6, 55], [7, 56], [8, 65]] },
        label: "last pair (8, 65)"
      }
    ],
    good: [GOOD_14],
    bad: [{ name: "picks the better line only for the default error 784.0", code: BAD_14 }]
  },
  {
    key: "regress:21",
    cases: [
      {
        set: {
          rows_straight: [[1, 36], [2, 36], [3, 43], [4, 45], [5, 49], [6, 55], [7, 56], [8, 64], [9, 70]]
        },
        label: "straight rows with a ninth pair (9, 70)"
      },
      {
        set: {
          rows_curved: [[1, 2], [2, 8], [3, 18], [4, 32], [5, 50], [6, 72], [7, 98], [8, 128], [9, 160]]
        },
        label: "curved rows with a ninth pair (9, 160)"
      },
      {
        set: {
          rows_straight: [[1, 100], [2, 100], [3, 100], [4, 100], [5, 100], [6, 100], [7, 100], [8, 100]]
        },
        label: "straight rows far from the line (curved error is larger: False)"
      }
    ],
    good: [GOOD_21],
    bad: [{ name: "squared_error reads only the first eight rows", code: BAD_21 }]
  },
  {
    key: "regress:32",
    cases: [
      {
        set: {
          benches:
            [[1, 29], [2, 33], [3, 37], [4, 41], [5, 45], [6, 49], [7, 53], [8, 57], [9, 61], [10, 65], [11, 69], [12, 73]]
        },
        label: "benches lie on the slope 4 intercept 25 line"
      },
      {
        set: {
          benches:
            [[1, 38], [2, 38], [3, 46], [4, 49], [5, 57], [6, 57], [7, 62], [8, 72], [9, 74], [10, 81], [11, 83], [12, 93], [13, 90]]
        },
        label: "one more pair (13, 90)"
      }
    ],
    good: [GOOD_32],
    bad: [{ name: "adds 5000 to the guess score", code: BAD_32 }]
  },
  {
    key: "regress:34",
    cases: [
      {
        set: { my_piers: { kind: "line", slope: 2.0, intercept: 10.0, trained_on: 12 } },
        label: "my_piers slope 2.0 intercept 10.0"
      },
      { set: { new_xs: [8.0, 9.0, 10.0, 11.0] }, label: "new_xs = [8.0, 9.0, 10.0, 11.0]" }
    ],
    good: [GOOD_34],
    bad: [{ name: "predict_line ignores my_piers", code: BAD_34 }]
  },
  {
    key: "regress:38",
    cases: [
      {
        set: { my_sheds: { kind: "line", slope: 2.0, intercept: 10.0, trained_on: 12 } },
        label: "my_sheds slope 2.0 intercept 10.0"
      },
      { set: { new_xs: [8.0, 9.0, 10.0, 11.0] }, label: "new_xs = [8.0, 9.0, 10.0, 11.0]" }
    ],
    good: [GOOD_38],
    bad: [{ name: "predict_line ignores my_sheds", code: BAD_38 }]
  }
,
  {
    "key": "regress:30",
    "cases": [
      {
        "set": {
          "rows": [
            [
              1,
              7
            ],
            [
              2,
              9
            ],
            [
              3,
              11
            ],
            [
              4,
              13
            ],
            [
              5,
              15
            ]
          ]
        },
        "label": "rows on the guess line (the guess line ties)"
      },
      {
        "set": {
          "rows": [
            [
              1,
              9
            ],
            [
              2,
              13
            ],
            [
              3,
              17
            ]
          ]
        },
        "label": "three rows on a line with slope 4"
      }
    ],
    "good": [
      "rows = [(1, 8), (2, 8), (3, 14), (4, 16), (5, 19), (6, 23), (7, 23), (8, 29)]\ndef mean_point(rows):\n    return sum(r[0] for r in rows) / len(rows), sum(r[1] for r in rows) / len(rows)\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\ndef squared_error(rows, slope, intercept):\n    return sum((y - (slope * x + intercept)) ** 2 for x, y in rows)\nmx, my = mean_point(rows)\nbest = None\nfor step in range(0, 81):\n    slope = step / 10\n    intercept = my - slope * mx\n    err = squared_error(rows, slope, intercept)\n    if best is None or err < best[2]:\n        best = (slope, intercept, err)\nslope, intercept, fitted = best\nline = {\"kind\": \"line\", \"slope\": slope, \"intercept\": intercept, \"trained_on\": len(rows)}\nprint(\"line:\", line)\nguess, guess_b = 2.0, 5.0\nguess_err = squared_error(rows, guess, guess_b)\nprint(\"fitted error:\", fitted)\nprint(\"guess error:\", guess_err)\nprint(\"lower score: fitted\" if fitted < guess_err else \"lower score: guess\")\nprint(\"prediction x=9:\", predict_line(line, 9))\nprint(\"prediction x=10:\", predict_line(line, 10))"
    ],
    "bad": [
      {
        "name": "prints the shown report for any rows",
        "code": "def mean_point(rows):\n    return (4.5, 17.5)\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\ndef squared_error(rows, slope, intercept):\n    return 12.0\nline = {\"kind\": \"line\", \"slope\": 3.0, \"intercept\": 4.0, \"trained_on\": 8}\nprint(\"line:\", line)\nprint(\"fitted error:\", 12.0)\nprint(\"guess error:\", 152.0)\nprint(\"lower score: fitted\")\nprint(\"prediction x=9:\", 31.0)\nprint(\"prediction x=10:\", 34.0)"
      }
    ]
  },
  {
    "key": "regress:36",
    "cases": [
      {
        "set": {
          "rows": [
            [
              1,
              5
            ],
            [
              2,
              7
            ],
            [
              3,
              9
            ],
            [
              4,
              11
            ],
            [
              5,
              13
            ],
            [
              6,
              15
            ],
            [
              7,
              17
            ],
            [
              8,
              19
            ],
            [
              9,
              21
            ],
            [
              10,
              23
            ]
          ]
        },
        "label": "ten rows on the line y = 2x + 3"
      },
      {
        "set": {
          "rows": [
            [
              1,
              6
            ],
            [
              2,
              8
            ],
            [
              3,
              10
            ],
            [
              4,
              12
            ],
            [
              5,
              14
            ],
            [
              6,
              16
            ],
            [
              7,
              18
            ],
            [
              8,
              20
            ],
            [
              9,
              22
            ],
            [
              10,
              24
            ]
          ]
        },
        "label": "ten rows on the line y = 2x + 4"
      }
    ],
    "good": [
      "rows = [(1, 6), (2, 6), (3, 10), (4, 10), (5, 9), (6, 19), (7, 18), (8, 18), (9, 22), (10, 22)]\ndef mean_point(rows):\n    return sum(r[0] for r in rows) / len(rows), sum(r[1] for r in rows) / len(rows)\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\ndef squared_error(rows, slope, intercept):\n    return sum((y - (slope * x + intercept)) ** 2 for x, y in rows)\ndef residuals(rows, slope, intercept):\n    return [y - (slope * x + intercept) for x, y in rows]\nmx, my = mean_point(rows)\nprint(\"mean point:\", (mx, my))\nbest = None\nfor step in range(0, 81):\n    slope = step / 10\n    intercept = my - slope * mx\n    err = squared_error(rows, slope, intercept)\n    if best is None or err < best[2]:\n        best = (slope, intercept, err)\nslope, intercept, fitted = best\nline = {\"kind\": \"line\", \"slope\": slope, \"intercept\": intercept, \"trained_on\": len(rows)}\nprint(\"line:\", line)\nrival = squared_error(rows, 1.5, 7.0)\nprint(\"fitted error:\", fitted)\nprint(\"rival error:\", rival)\nprint(\"kept: fitted\" if fitted <= rival else \"kept: rival\")\nres = residuals(rows, slope, intercept)\nprint(\"mean residual:\", round(sum(res) / len(res), 2))\nfor x in (3, 6, 9):\n    y = [yy for xx, yy in rows if xx == x][0]\n    print(\"row \" + str(x) + \": y \" + str(y) + \" pred \" + str(round(predict_line(line, x), 1)))\nprint(\"prediction at 15:\", round(predict_line(line, 15), 1))\nprint(\"caution: 15 is outside 1 to 10\")"
    ],
    "bad": [
      {
        "name": "prints the shown report for any rows",
        "code": "def mean_point(rows):\n    return (5.5, 14.0)\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\ndef squared_error(rows, slope, intercept):\n    return 40.0\ndef residuals(rows, slope, intercept):\n    return [0.0]\nrival = 76.25\nline = {\"kind\": \"line\", \"slope\": 2.0, \"intercept\": 3.0, \"trained_on\": 10}\nprint(\"mean point:\", (5.5, 14.0))\nprint(\"line:\", line)\nprint(\"fitted error:\", 40.0)\nprint(\"rival error:\", rival)\nprint(\"kept: fitted\")\nprint(\"mean residual:\", 0.0)\nprint(\"row 3: y 10 pred 9.0\")\nprint(\"row 6: y 19 pred 15.0\")\nprint(\"row 9: y 22 pred 21.0\")\nprint(\"prediction at 15:\", 33.0)\nprint(\"caution: 15 is outside 1 to 10\")"
      }
    ]
  }
,
  ...(() => {
    const RB = (good, expected) =>
      "if False:\n" + good.split("\n").map((l) => "    " + l).join("\n") + "\n" +
      expected.split("\n").map((l) => "print(" + JSON.stringify(l) + ")").join("\n");
    const RS = (id, cases, good, expected) => ({
      key: "regress:" + id,
      cases,
      good: [good],
      bad: [{ name: "prints the shown output for any input", code: RB(good, expected) }]
    });
    const CURVE2 = "[(1, 3), (2, 12), (3, 27), (4, 48), (5, 75), (6, 108), (7, 147), (8, 192)]";
    return [
      RS(1, [{ set: { dots: [[1, 10], [2, 20], [3, 30]] }, label: "dots with three different pairs" }], `dots = ${STRAIGHT}
print("pairs:", len(dots))
print("first pair:", dots[0])
print("hours and score move together")
print("a straight line is the simplest rule to guess score from hours")`, "pairs: 8\nfirst pair: (1, 36)\nhours and score move together\na straight line is the simplest rule to guess score from hours"),
      RS(2, [{ set: { rows: [[1, 50], [2, 60], [3, 70]] }, label: "rows with three pairs in the 70s" }], `rows = ${STRAIGHT}
print("hours score")
for x, y in rows:
    print(x, y)
print("score")
for level in range(65, 29, -5):
    line = ""
    for x, y in rows:
        if level - 4 <= y <= level:
            line += "* "
        else:
            line += "  "
    print(level, "|", line.rstrip())
print("    +----------------")
print("     1 2 3 4 5 6 7 8  hours")`, "hours score\n1 36\n2 36\n3 43\n4 45\n5 49\n6 55\n7 56\n8 64\nscore\n65 | *\n60 | *\n55 | *\n50 | *\n45 | * *\n40 | * *\n35 |\n30 |\n+----------------\n1 2 3 4 5 6 7 8 hours"),
      RS(4, [{ set: { rows: [[1, 30], [2, 34], [3, 38]] }, label: "rows with three different pairs" }], `rows = ${STRAIGHT}
slope = 3
intercept = 25
print("guess line: slope", slope, "intercept", intercept)
print("x".ljust(4) + "y".rjust(5) + "pred".rjust(8) + "gap".rjust(7))
for marks, spots in rows:
    pred = slope * marks + intercept
    gap = spots - pred
    print(str(marks).ljust(4) + str(spots).rjust(5) + str(pred).rjust(8) + str(gap).rjust(7))
print("gaps are actual minus predicted")`, "guess line: slope 3 intercept 25\nx y pred gap\n1 36 28 8\n2 36 31 5\n3 43 34 9\n4 45 37 8\n5 49 40 9\n6 55 43 12\n7 56 46 10\n8 64 49 15\ngaps are actual minus predicted"),
      RS(5, [{ set: { lots: [[1, 30], [2, 34], [3, 38]] }, label: "lots with three different pairs" }], `lots = ${STRAIGHT}
slope = 3
intercept = 25
total = 0.0
print("x".ljust(4) + "y".rjust(5) + "pred".rjust(8) + "resid".rjust(8))
for piers, plots in lots:
    pred = slope * piers + intercept
    resid = plots - pred
    total += resid
    print(str(piers).ljust(4) + str(plots).rjust(5) + str(pred).rjust(8) + str(resid).rjust(8))
print("mean residual:", round(total / len(lots), 2))`, "x y pred resid\n1 36 28 8\n2 36 31 5\n3 43 34 9\n4 45 37 8\n5 49 40 9\n6 55 43 12\n7 56 46 10\n8 64 49 15\nmean residual: 9.5"),
      RS(6, [{ set: { houses: [[1, 15], [2, 18], [3, 21], [4, 24]] }, label: "houses with four smaller pairs" }], `houses = [(1, 25), (2, 24), (3, 30), (4, 31), (5, 34), (6, 39), (7, 39), (8, 46)]
print("hours score")
for fields, farms in houses:
    print(fields, farms)
print("score")
for level in range(50, 19, -5):
    line = ""
    for fields, farms in houses:
        if level - 4 <= farms <= level:
            line += "* "
        else:
            line += "  "
    print(level, "|", line.rstrip())
print("    +----------------")
print("     1 2 3 4 5 6 7 8  hours")
slope = 2
intercept = 15
print("guess line: slope", slope, "intercept", intercept)
print("x".ljust(4) + "y".rjust(5) + "pred".rjust(8) + "resid".rjust(8))
total = 0.0
for fields, farms in houses:
    pred = slope * fields + intercept
    resid = farms - pred
    total += resid
    print(str(fields).ljust(4) + str(farms).rjust(5) + str(pred).rjust(8) + str(resid).rjust(8))
print("mean residual:", round(total / len(houses), 2))
print("what you built: a fixed table of eight pairs, a star scatter, a line function, a guess line with gaps, and an aligned residual table with the mean residual.")`, "hours score\n1 25\n2 24\n3 30\n4 31\n5 34\n6 39\n7 39\n8 46\nscore\n50 | *\n45 |\n40 | * *\n35 | * *\n30 | *\n25 | * *\n20 |\n+----------------\n1 2 3 4 5 6 7 8 hours\nguess line: slope 2 intercept 15\nx y pred resid\n1 25 17 8\n2 24 19 5\n3 30 21 9\n4 31 23 8\n5 34 25 9\n6 39 27 12\n7 39 29 10\n8 46 31 15\nmean residual: 9.5\nwhat you built: a fixed table of eight pairs, a star scatter, a line function, a guess line with gaps, and an aligned residual table with the mean residual."),
      RS(7, [{ set: { flats: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "flats with four different pairs" }], `flats = ${STRAIGHT}
def mean_point(flats):
    return sum(x for x, y in flats) / len(flats), sum(y for x, y in flats) / len(flats)
mean_x, mean_y = mean_point(flats)
print("mean x:", mean_x)
print("mean y:", mean_y)
print("mean point:", (mean_x, mean_y))
print("the line balances points above and below, so it passes through the mean point")`, "mean x: 4.5\nmean y: 48.0\nmean point: (4.5, 48.0)\nthe line balances points above and below, so it passes through the mean point"),
      RS(8, [{ set: { rows: [[1, 10], [2, 20], [3, 30], [4, 40], [5, 50], [6, 60], [7, 70], [8, 80]] }, label: "rows on the line y = 10x" }], `rows = ${STRAIGHT}
def mean_point(rows):
    return sum(x for x, y in rows) / len(rows), sum(y for x, y in rows) / len(rows)
mean_x, mean_y = mean_point(rows)
x1 = 8
y1 = 64
slope_hand = (y1 - mean_y) / (x1 - mean_x)
intercept_hand = mean_y - slope_hand * mean_x
print("point used:", (x1, y1))
print("slope by hand:", round(slope_hand, 2))
print("line through mean point: y =", round(slope_hand, 2), "* x +", round(intercept_hand, 2))`, "point used: (8, 64)\nslope by hand: 4.57\nline through mean point: y = 4.57 * x + 27.43"),
      RS(9, [{ set: { rows: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "rows with four pairs" }], `rows = ${STRAIGHT}
def mean_point(rows):
    return sum(x for x, y in rows) / len(rows), sum(y for x, y in rows) / len(rows)
mean_x, mean_y = mean_point(rows)
sum_xy = 0.0
sum_xx = 0.0
print("x".ljust(4) + "dx".rjust(7) + "dy".rjust(7) + "dx*dy".rjust(9) + "dx^2".rjust(8))
for rooms, y in rows:
    dx = rooms - mean_x
    dy = y - mean_y
    sum_xy += dx * dy
    sum_xx += dx ** 2
    print(str(rooms).ljust(4) + str(round(dx, 2)).rjust(7) + str(round(dy, 2)).rjust(7) + str(round(dx * dy, 2)).rjust(9) + str(round(dx ** 2, 2)).rjust(8))
print("sum dx*dy:", sum_xy)
print("sum dx^2:", sum_xx)
print("slope:", sum_xy / sum_xx)`, "x dx dy dx*dy dx^2\n1 -3.5 -12.0 42.0 12.25\n2 -2.5 -12.0 30.0 6.25\n3 -1.5 -5.0 7.5 2.25\n4 -0.5 -3.0 1.5 0.25\n5 0.5 1.0 0.5 0.25\n6 1.5 7.0 10.5 2.25\n7 2.5 8.0 20.0 6.25\n8 3.5 16.0 56.0 12.25\nsum dx*dy: 168.0\nsum dx^2: 42.0\nslope: 4.0"),
      RS(10, [{ set: { rows: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "rows with four pairs" }], `rows = ${STRAIGHT}
def mean_point(rows):
    return sum(x for x, y in rows) / len(rows), sum(y for x, y in rows) / len(rows)
mean_x, mean_y = mean_point(rows)
slope = 4.0
intercept = mean_y - slope * mean_x
print("mean point:", (mean_x, mean_y))
print("slope:", slope)
print("intercept:", intercept)
print("line: y =", slope, "* x +", intercept)`, "mean point: (4.5, 48.0)\nslope: 4.0\nintercept: 30.0\nline: y = 4.0 * x + 30.0"),
      RS(11, [{ set: { sheds: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "sheds with four pairs on y = 10x" }], `sheds = ${STRAIGHT}
def mean_point(sheds):
    return sum(x for x, y in sheds) / len(sheds), sum(y for x, y in sheds) / len(sheds)
def predict_line(floors, x):
    return floors["slope"] * x + floors["intercept"]
mean_x, mean_y = mean_point(sheds)
slope = 4.0
intercept = 30.0
floors = {"kind": "line", "slope": slope, "intercept": intercept, "trained_on": len(sheds)}
print("line:", floors)
print("prediction at mean x:", predict_line(floors, mean_x))
print("line passes through mean point:", predict_line(floors, mean_x) == mean_y)`, "line: {'kind': 'line', 'slope': 4.0, 'intercept': 30.0, 'trained_on': 8}\nprediction at mean x: 48.0\nline passes through mean point: true"),
      RS(13, [{ set: { barns: [[1, 30], [2, 34], [3, 38]] }, label: "barns with three pairs" }], `barns = ${STRAIGHT}
slope = 4.0
intercept = 30.0
total = 0.0
for x, y in barns:
    pred = slope * x + intercept
    gap = y - pred
    total += gap ** 2
    print(x, "gap:", gap, "square:", gap ** 2)
print("squared error:", total)
print("mean squared error:", round(total / len(barns), 2))`, "1 gap: 2.0 square: 4.0\n2 gap: -2.0 square: 4.0\n3 gap: 1.0 square: 1.0\n4 gap: -1.0 square: 1.0\n5 gap: -1.0 square: 1.0\n6 gap: 1.0 square: 1.0\n7 gap: -2.0 square: 4.0\n8 gap: 2.0 square: 4.0\nsquared error: 20.0\nmean squared error: 2.5"),
      RS(16, [{ set: { new_x: 12 }, label: "new_x = 12" }], `gardens = ${STRAIGHT}
def predict_line(line, x):
    return line["slope"] * x + line["intercept"]
line = {"kind": "line", "slope": 4.0, "intercept": 30.0, "trained_on": len(gardens)}
new_x = 20
print("training x range: 1 to 8")
print("new x:", new_x)
print("prediction:", predict_line(line, new_x))
print("a line is only a good guess inside the x values you trained on.")`, "training x range: 1 to 8\nnew x: 20\nprediction: 110.0\na line is only a good guess inside the x values you trained on."),
      RS(17, [{ set: { yards: [[1, 32], [2, 34], [3, 36], [4, 38]] }, label: "yards with four pairs" }], `yards = ${STRAIGHT}
def residuals(yards, slope, intercept):
    return [y - (slope * x + intercept) for x, y in yards]
res = residuals(yards, 4.0, 30.0)
print("residuals:", res)
print("mean residual:", round(sum(res) / len(res), 2))
print("the fitted line balances the gaps")`, "residuals: [2.0, -2.0, 1.0, -1.0, -1.0, 1.0, -2.0, 2.0]\nmean residual: 0.0\nthe fitted line balances the gaps"),
      RS(19, [{ set: { lanes: [[1, 5], [2, 10], [3, 15], [4, 20]] }, label: "lanes with four different pairs" }], `lanes = ${CURVED}
def mean_point(lanes):
    return sum(x for x, y in lanes) / len(lanes), sum(y for x, y in lanes) / len(lanes)
mean_x, mean_y = mean_point(lanes)
print("curved rows:", len(lanes))
print("mean point:", (mean_x, mean_y))
print("the points bend upward, so a straight line may miss")`, "curved rows: 8\nmean point: (4.5, 51.0)\nthe points bend upward, so a straight line may miss"),
      RS(20, [{ set: { drives: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "drives with four pairs on a line" }], `drives = ${CURVED}
def mean_point(drives):
    return sum(x for x, y in drives) / len(drives), sum(y for x, y in drives) / len(drives)
mean_x, mean_y = mean_point(drives)
sum_xy = 0.0
sum_xx = 0.0
for x, y in drives:
    dx = x - mean_x
    dy = y - mean_y
    sum_xy += dx * dy
    sum_xx += dx ** 2
slope = sum_xy / sum_xx
intercept = mean_y - slope * mean_x
streets = {"kind": "line", "slope": slope, "intercept": intercept, "trained_on": len(drives)}
print("sum dx*dy:", sum_xy)
print("sum dx^2:", sum_xx)
print("slope:", slope)
print("intercept:", intercept)
print("line:", streets)`, "sum dx*dy: 756.0\nsum dx^2: 42.0\nslope: 18.0\nintercept: -30.0\nline: {'kind': 'line', 'slope': 18.0, 'intercept': -30.0, 'trained_on': 8}"),
      RS(22, [{ set: { spans: [[1, 10], [2, 12], [3, 14], [4, 16], [5, 18], [6, 20], [7, 22], [8, 24]] }, label: "spans on a gentle line" }], `spans = ${CURVED}
def residuals(spans, slope, intercept):
    return [y - (slope * x + intercept) for x, y in spans]
res = residuals(spans, 18.0, -30.0)
print("residuals:", res)
print("positive at both ends:", res[0] > 0 and res[-1] > 0)
print("negative in the middle:", res[3] < 0 and res[4] < 0)
print("a straight line misses the bend")`, "residuals: [14.0, 2.0, -6.0, -10.0, -10.0, -6.0, 2.0, 14.0]\npositive at both ends: true\nnegative in the middle: true\na straight line misses the bend"),
      RS(23, [{ set: { gaps: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "gaps with four pairs" }], `gaps = ${CURVED}
def squared_error(gaps, slope, intercept):
    total = 0.0
    for x, y in gaps:
        total += (y - (slope * x + intercept)) ** 2
    return total
error = squared_error(gaps, 18.0, -30.0)
print("best straight line: slope 18.0 intercept -30.0")
print("squared error:", error)
print("mean squared error:", round(error / len(gaps), 2))
print("a line can be the best straight line and still be a poor fit.")
print("look at the residuals and the shape, not just the line")`, "best straight line: slope 18.0 intercept -30.0\nsquared error: 672.0\nmean squared error: 84.0\na line can be the best straight line and still be a poor fit.\nlook at the residuals and the shape, not just the line"),
      RS(24, [{ set: { offsets: [[1, 4], [2, 10], [3, 16], [4, 22], [5, 28], [6, 34], [7, 40], [8, 46]] }, label: "offsets with eight points that bend less" }], `offsets = ${CURVE2}
def mean_point(offsets):
    return sum(x for x, y in offsets) / len(offsets), sum(y for x, y in offsets) / len(offsets)
def squared_error(offsets, slope, intercept):
    total = 0.0
    for x, y in offsets:
        total += (y - (slope * x + intercept)) ** 2
    return total
def residuals(offsets, slope, intercept):
    return [y - (slope * x + intercept) for x, y in offsets]
mean_x, mean_y = mean_point(offsets)
print("mean point:", (mean_x, mean_y))
sum_xy = 0.0
sum_xx = 0.0
for x, y in offsets:
    dx = x - mean_x
    dy = y - mean_y
    sum_xy += dx * dy
    sum_xx += dx ** 2
slope = sum_xy / sum_xx
intercept = mean_y - slope * mean_x
print("slope:", slope)
print("intercept:", intercept)
error = squared_error(offsets, slope, intercept)
print("squared error:", error)
print("mean squared error:", round(error / len(offsets), 2))
res = residuals(offsets, slope, intercept)
print("residuals:", res)
print("positive at both ends:", res[0] > 0 and res[-1] > 0)
print("negative in the middle:", res[3] < 0 and res[4] < 0)
print("a line can be the best straight line and still be a poor fit.")
print("what you built: a curved set, its best straight line, squared error beside the first set, the residual pattern, and the caution that a line can be the best straight line and still fit poorly.")`, "mean point: (4.5, 76.5)\nslope: 27.0\nintercept: -45.0\nsquared error: 1512.0\nmean squared error: 189.0\nresiduals: [21.0, 3.0, -9.0, -15.0, -15.0, -9.0, 3.0, 21.0]\npositive at both ends: true\nnegative in the middle: true\na line can be the best straight line and still be a poor fit.\nwhat you built: a curved set, its best straight line, squared error beside the first set, the residual pattern, and the caution that a line can be the best straight line and still fit poorly."),
      RS(25, [{ set: { shifts: [[1, 10], [2, 20], [3, 30]] }, label: "shifts with three pairs" }], `shifts = ${BENCHES}
print("project rows:", len(shifts))
print("first row:", shifts[0])
print("last row:", shifts[-1])
print("x runs from 1 to 12")`, "project rows: 12\nfirst row: (1, 38)\nlast row: (12, 93)\nx runs from 1 to 12"),
      RS(26, [{ set: { peaks: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "peaks with four pairs" }], `peaks = ${BENCHES}
def mean_point(peaks):
    return sum(x for x, y in peaks) / len(peaks), sum(y for x, y in peaks) / len(peaks)
mean_x, mean_y = mean_point(peaks)
print("mean x:", mean_x)
print("mean y:", mean_y)
print("mean point:", (mean_x, mean_y))`, "mean x: 6.5\nmean y: 62.5\nmean point: (6.5, 62.5)"),
      RS(27, [{ set: { rows: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "rows with four pairs" }], `rows = ${BENCHES}
def mean_point(rows):
    return sum(x for x, y in rows) / len(rows), sum(y for x, y in rows) / len(rows)
mean_x, mean_y = mean_point(rows)
sum_xy = 0.0
sum_xx = 0.0
for x, y in rows:
    dx = x - mean_x
    dy = y - mean_y
    sum_xy += dx * dy
    sum_xx += dx ** 2
print("sum dx*dy:", sum_xy)
print("sum dx^2:", sum_xx)
print("slope:", sum_xy / sum_xx)`, "sum dx*dy: 715.0\nsum dx^2: 143.0\nslope: 5.0"),
      RS(28, [{ set: { hills: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "hills with four pairs" }], `hills = ${BENCHES}
def mean_point(hills):
    return sum(x for x, y in hills) / len(hills), sum(y for x, y in hills) / len(hills)
mean_x, mean_y = mean_point(hills)
slope = 5.0
intercept = mean_y - slope * mean_x
ridges = {"kind": "line", "slope": slope, "intercept": intercept, "trained_on": len(hills)}
print("intercept:", intercept)
print("line:", ridges)
print("line at mean x:", slope * mean_x + intercept)`, "intercept: 30.0\nline: {'kind': 'line', 'slope': 5.0, 'intercept': 30.0, 'trained_on': 12}\nline at mean x: 62.5"),
      RS(29, [{ set: { dunes: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "dunes with four pairs" }], `dunes = ${BENCHES}
def mean_point(dunes):
    return sum(x for x, y in dunes) / len(dunes), sum(y for x, y in dunes) / len(dunes)
def residuals(dunes, slope, intercept):
    return [y - (slope * x + intercept) for x, y in dunes]
mean_x, mean_y = mean_point(dunes)
res = residuals(dunes, 5.0, 30.0)
print("mean point:", (mean_x, mean_y))
print("line at mean x:", 5.0 * mean_x + 30.0)
print("passes through mean point:", 5.0 * mean_x + 30.0 == mean_y)
print("residuals:", res)
print("mean residual:", round(sum(res) / len(res), 2))`, "mean point: (6.5, 62.5)\nline at mean x: 62.5\npasses through mean point: true\nresiduals: [3.0, -2.0, 1.0, -1.0, 2.0, -3.0, -3.0, 2.0, -1.0, 1.0, -2.0, 3.0]\nmean residual: 0.0"),
      RS(31, [{ set: { waves: [[1, 10], [2, 20], [3, 30], [4, 40]] }, label: "waves with four pairs" }], `waves = ${BENCHES}
def squared_error(waves, slope, intercept):
    total = 0.0
    for x, y in waves:
        total += (y - (slope * x + intercept)) ** 2
    return total
guess = squared_error(waves, 4, 25)
fitted = squared_error(waves, 5.0, 30.0)
print("guess squared error:", guess)
print("fitted squared error:", fitted)
print("guess mean squared error:", round(guess / len(waves), 2))
print("fitted mean squared error:", round(fitted / len(waves), 2))`, "guess squared error: 1786.0\nfitted squared error: 56.0\nguess mean squared error: 148.83\nfitted mean squared error: 4.67"),
      RS(33, [{ set: { my_marks: { kind: "line", slope: 2.0, intercept: 5.0, trained_on: 12 } }, label: "my_marks with slope 2.0 and intercept 5.0" }], `my_spots = ${BENCHES}
def predict_line(my_marks, x):
    return my_marks["slope"] * x + my_marks["intercept"]
my_marks = {"kind": "line", "slope": 5.0, "intercept": 30.0, "trained_on": len(my_spots)}
new_xs = [7.5, 9.5, 10.5]
preds = [predict_line(my_marks, x) for x in new_xs]
print("new x values:", new_xs)
print("predictions:", preds)`, "new x values: [7.5, 9.5, 10.5]\npredictions: [67.5, 77.5, 82.5]")
    ];
  })(),
{
  "key": "regress:35",
  "cases": [
    {
      "call": "print(mean_point([(1, 2), (3, 6)]))",
      "label": "mean_point of two points"
    },
    {
      "call": "print(predict_line({\"kind\": \"line\", \"slope\": 2.0, \"intercept\": 1.0, \"trained_on\": 0}, 4.0))",
      "label": "predict_line with slope 2 and intercept 1"
    },
    {
      "call": "print(squared_error([(1, 2), (2, 4)], 2, 0))",
      "label": "squared_error with a perfect line"
    },
    {
      "call": "print(residuals([(1, 1), (2, 3)], 2, 0))",
      "label": "residuals with a wrong line"
    }
  ],
  "good": [
    "my_farms = [(1, 38), (2, 38), (3, 46), (4, 49), (5, 57), (6, 57), (7, 62), (8, 72), (9, 74), (10, 81), (11, 83), (12, 93)]\nxs = [row[0] for row in my_farms]\nys = [row[1] for row in my_farms]\nmean_x = sum(xs) / len(xs)\nmean_y = sum(ys) / len(ys)\n\ndef mean_point(my_farms):\n    return sum(row[0] for row in my_farms) / len(my_farms), sum(row[1] for row in my_farms) / len(my_farms)\n\ndef predict_line(my_fields, my_houses):\n    return my_fields[\"slope\"] * my_houses + my_fields[\"intercept\"]\n\ndef squared_error(my_farms, slope, intercept):\n    return float(sum((slope * x + intercept - y) ** 2 for x, y in my_farms))\n\ndef residuals(my_farms, slope, intercept):\n    return [y - (slope * x + intercept) for x, y in my_farms]\n\nmy_fields = {\"kind\": \"line\", \"slope\": 5.0, \"intercept\": 30.0, \"trained_on\": len(my_farms)}\nguess = squared_error(my_farms, 4, 25)\nfitted = squared_error(my_farms, 5.0, 30.0)\nnew_xs = [7.5, 9.5, 10.5]\npreds = [predict_line(my_fields, my_houses) for my_houses in new_xs]\nprint(\"rows:\", len(my_farms))\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"line:\", my_fields)\nprint(\"squared error:\", fitted, \"guess:\", guess)\nprint(\"predictions:\", preds)\nprint(\"mean residual:\", round(sum(residuals(my_farms, 5.0, 30.0)) / len(my_farms), 2))\nprint(\"passes through mean point:\", predict_line(my_fields, mean_x) == mean_y)"
  ],
  "bad": [
    {
      "name": "returns the shown project numbers for any call",
      "code": "my_farms = [(1, 38), (2, 38), (3, 46), (4, 49), (5, 57), (6, 57), (7, 62), (8, 72), (9, 74), (10, 81), (11, 83), (12, 93)]\nxs = [row[0] for row in my_farms]\nys = [row[1] for row in my_farms]\nmean_x = sum(xs) / len(xs)\nmean_y = sum(ys) / len(ys)\n\ndef mean_point(my_farms):\n    return 6.5, 62.5\n\ndef predict_line(my_fields, my_houses):\n    return 67.5 if my_houses == 7.5 else my_fields[\"slope\"] * my_houses + my_fields[\"intercept\"]\n\ndef squared_error(my_farms, slope, intercept):\n    return 56.0 if slope == 5.0 else 1786.0\n\ndef residuals(my_farms, slope, intercept):\n    return [0.0] * len(my_farms)\n\nmy_fields = {\"kind\": \"line\", \"slope\": 5.0, \"intercept\": 30.0, \"trained_on\": len(my_farms)}\nguess = squared_error(my_farms, 4, 25)\nfitted = squared_error(my_farms, 5.0, 30.0)\nnew_xs = [7.5, 9.5, 10.5]\npreds = [67.5, 77.5, 82.5]\nprint(\"rows:\", len(my_farms))\nprint(\"mean point:\", (mean_x, mean_y))\nprint(\"line:\", my_fields)\nprint(\"squared error:\", fitted, \"guess:\", guess)\nprint(\"predictions:\", preds)\nprint(\"mean residual:\", round(sum(residuals(my_farms, 5.0, 30.0)) / len(my_farms), 2))\nprint(\"passes through mean point:\", predict_line(my_fields, mean_x) == mean_y)"
    }
  ]
}
];
