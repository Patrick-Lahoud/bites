// Logic specs for ensemble (fixed-data items 30, 36, 40).

const E30_ROWS =
  "(6, 3, 7, 4.0), (2, 8, 1, 6.5), (9, 4, 2, 6.0), (5, 7, 4, 5.5), (8, 2, 9, 5.0), (3, 6, 5, 5.5), (7, 1, 3, 3.0), (4, 9, 2, 7.0), (6, 8, 1, 7.5), (1, 5, 8, 5.0)";

const e30 = ({ weightLine, scoresArg, combinedUse, hardcoded = false }) => `
rows = [${E30_ROWS}]
scores = [2, 7, 1]
${weightLine}
held_out = rows[6:]

def number_scores(rows, weights):
    singles = []
    for col in range(3):
        err = 0
        for row in rows:
            err = err + abs(row[col] - row[3])
        singles.append(round(err / len(rows), 2))
    best = min(singles)
    err = 0
    for row in rows:
        guess = ${combinedUse}
        err = err + abs(guess - row[3])
    combined = round(err / len(rows), 2)
    return singles, best, combined

singles, best, combined = number_scores(held_out, weights)
helps = combined < best
print("weights:", weights)
print("weight sum:", round(sum(weights), 2))
print("held-out rows:", len(held_out))
print("single errors:", singles)
print("best single error:", best)
print("combined error:", combined)
print("helps:", helps)
print("report: rows", len(held_out), "single", best, "combined", combined, "helps", helps)
`.trim();

const E30 = e30({
  weightLine: "weight_total = sum(scores)\nweights = [round(s / weight_total, 2) for s in scores]",
  combinedUse: "weights[0] * row[0] + weights[1] * row[1] + weights[2] * row[2]"
});

const E30_GOOD2 = `
rows = [${E30_ROWS}]
scores = [2, 7, 1]
weights = [round(s / sum(scores), 2) for s in scores]
held_out = rows[6:]

def number_scores(rows, weights):
    singles = [round(sum(abs(row[col] - row[3]) for row in rows) / len(rows), 2) for col in range(3)]
    combined = round(sum(abs(weights[0] * row[0] + weights[1] * row[1] + weights[2] * row[2] - row[3]) for row in rows) / len(rows), 2)
    return singles, min(singles), combined

singles, best, combined = number_scores(held_out, weights)
helps = combined < best
print("weights:", weights)
print("weight sum:", round(sum(weights), 2))
print("held-out rows:", len(held_out))
print("single errors:", singles)
print("best single error:", best)
print("combined error:", combined)
print("helps:", helps)
print("report: rows", len(held_out), "single", best, "combined", combined, "helps", helps)
`.trim();

const E30_BAD_WEIGHTS = e30({
  weightLine: "weights = [0.2, 0.7, 0.1]",
  combinedUse: "weights[0] * row[0] + weights[1] * row[1] + weights[2] * row[2]"
});

const E30_BAD_IGNORES_WEIGHTS = e30({
  weightLine: "weight_total = sum(scores)\nweights = [round(s / weight_total, 2) for s in scores]",
  combinedUse: "0.2 * row[0] + 0.7 * row[1] + 0.1 * row[2]"
});

const E30_BAD_HARDCODED = `
rows = [${E30_ROWS}]
scores = [2, 7, 1]
weights = [0.2, 0.7, 0.1]
held_out = rows[6:]

def number_scores(rows, weights):
    return [3.12, 1.12, 3.62], 1.12, 0.5

print("weights:", weights)
print("weight sum:", round(sum(weights), 2))
print("held-out rows:", len(held_out))
print("single errors:", [3.12, 1.12, 3.62])
print("best single error:", 1.12)
print("combined error:", 0.5)
print("helps:", True)
print("report: rows 4 single 1.12 combined 0.5 helps True")
`.trim();

const E36_DATA =
  "(1, 1, 1, 0, 2.5), (4, 1, 2, 1, 5.5), (2, 5, 1, 1, 6.0), (4, 5, 1, 1, 8.0), (3, 2, 2, 0, 4.5), (1, 5, 3, 0, 5.0), (4, 2, 3, 1, 7.0), (2, 4, 2, 1, 6.5), (4, 5, 3, 0, 9.0), (3, 1, 1, 0, 4.0)";

const E36 = `
def m1(x):
    return 1 if x >= 3 else 0

def m2(y):
    return 1 if y >= 4 else 0

def m3(z):
    return 1 if z >= 2 else 0

def vote(answers):
    counts = {}
    for answer in answers:
        counts[answer] = counts.get(answer, 0) + 1
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return ordered[0][0]

data = [${E36_DATA}]
scores = [4, 3, 3]
weights = [round(s / sum(scores), 2) for s in scores]
table = []
disagree = []
for index, (x, y, z, label, actual) in enumerate(data, start=1):
    a = m1(x)
    b = m2(y)
    c = m3(z)
    v = vote([a, b, c])
    if not (a == b == c):
        disagree.append(index)
    table.append({"x": x, "y": y, "z": z, "label": label, "actual": actual, "a": a, "b": b, "c": c})
votes = [vote([row["a"], row["b"], row["c"]]) for row in table]
held_out = table[6:]
held_out_votes = votes[6:]
label_singles = [round(sum(1 for row in held_out if row[key] == row["label"]) / len(held_out), 2) for key in ["a", "b", "c"]]
label_best = max(label_singles)
label_vote = round(sum(1 for v, row in zip(held_out_votes, held_out) if v == row["label"]) / len(held_out), 2)
number_singles = []
for func in [lambda row: 2 * row["x"], lambda row: row["y"] + 3, lambda row: 10 - row["z"]]:
    number_singles.append(round(sum(abs(func(row) - row["actual"]) for row in held_out) / len(held_out), 2))
number_best = min(number_singles)
combined_err = 0
for row in held_out:
    g1 = 2 * row["x"]
    g2 = row["y"] + 3
    g3 = 10 - row["z"]
    weighted = weights[0] * g1 + weights[1] * g2 + weights[2] * g3
    combined_err = combined_err + abs(weighted - row["actual"])
combined = round(combined_err / len(held_out), 2)
print("rows:", len(data))
print("first:", table[0])
print("votes:", votes)
print("disagree:", len(disagree), "rate:", round(len(disagree) / len(data), 2))
print("label singles:", label_singles)
print("label best:", label_best, "label vote:", label_vote)
print("number singles:", number_singles)
print("number best:", number_best, "combined:", combined)
print("helps label:", label_vote > label_best, "number:", combined < number_best)
`.trim();

const E36_BAD_TIE = E36.replace(
  "ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))",
  "ordered = sorted(counts.items(), key=lambda item: (-item[1], -item[0]))"
);

const E36_BAD_HARDCODED = `
def m1(x):
    return 0

def m2(y):
    return 0

def m3(z):
    return 0

def vote(answers):
    counts = {}
    for answer in answers:
        counts[answer] = counts.get(answer, 0) + 1
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return ordered[0][0]

data = [${E36_DATA}]
scores = [4, 3, 3]
weights = [0.4, 0.3, 0.3]
print("rows: 10")
print("first:", {'x': 1, 'y': 1, 'z': 1, 'label': 0, 'actual': 2.5, 'a': 0, 'b': 0, 'c': 0})
print("votes:", [0, 1, 0, 1, 1, 1, 1, 1, 1, 0])
print("disagree: 8 rate: 0.8")
print("label singles:", [0.25, 0.5, 0.75])
print("label best: 0.75 label vote: 0.75")
print("number singles:", [1.62, 0.88, 2.12])
print("number best: 0.88 combined: 1.05")
print("helps label: False number: False")
`.trim();

const E40_DATA =
  "(1, 1, 2, 0, 3.0), (4, 1, 2, 1, 6.0), (2, 5, 2, 1, 6.5), (4, 5, 1, 1, 8.0), (4, 2, 1, 0, 5.5), (2, 2, 3, 1, 5.0), (4, 5, 3, 1, 9.5), (4, 5, 2, 0, 8.5), (4, 2, 2, 1, 7.0), (2, 5, 2, 1, 6.0), (3, 4, 1, 1, 7.5), (2, 2, 1, 0, 4.5)";

const E40 = `
def m1(x):
    return 1 if x >= 3 else 0

def m2(y):
    return 1 if y >= 4 else 0

def m3(z):
    return 1 if z >= 2 else 0

def vote(answers):
    counts = {}
    for answer in answers:
        counts[answer] = counts.get(answer, 0) + 1
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return ordered[0][0]

data = [${E40_DATA}]
scores = [5, 4, 1]
weights = [round(s / sum(scores), 2) for s in scores]
table = []
disagree = []
for index, (x, y, z, label, actual) in enumerate(data, start=1):
    a = m1(x)
    b = m2(y)
    c = m3(z)
    v = vote([a, b, c])
    if not (a == b == c):
        disagree.append(index)
    g1 = 2 * x
    g2 = y + 3
    g3 = 10 - z
    weighted = round(weights[0] * g1 + weights[1] * g2 + weights[2] * g3, 2)
    table.append({"x": x, "y": y, "z": z, "label": label, "actual": actual, "a": a, "b": b, "c": c, "vote": v, "g1": g1, "g2": g2, "g3": g3, "weighted": weighted})
held_out = table[8:]
label_singles = [round(sum(1 for row in held_out if row[key] == row["label"]) / len(held_out), 2) for key in ["a", "b", "c"]]
label_vote = round(sum(1 for row in held_out if row["vote"] == row["label"]) / len(held_out), 2)
number_singles = []
for key in ["g1", "g2", "g3"]:
    number_singles.append(round(sum(abs(row[key] - row["actual"]) for row in held_out) / len(held_out), 2))
combined = round(sum(abs(row["weighted"] - row["actual"]) for row in held_out) / len(held_out), 2)
print("rows:", len(data))
print("weights:", weights, "sum:", round(sum(weights), 2))
print("disagree:", len(disagree), "rate:", round(len(disagree) / len(data), 2))
print("held-out:", len(held_out), "label singles:", label_singles, "vote:", label_vote)
print("number singles:", number_singles, "combined:", combined)
print("row label vote weighted actual")
for index, row in enumerate(table[:3], start=1):
    print(index, row["label"], row["vote"], row["weighted"], row["actual"])
print("report: rows", len(held_out), "label", label_vote, "number", combined)
`.trim();

const E40_BAD_TIE = E40.replace(
  "ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))",
  "ordered = sorted(counts.items(), key=lambda item: (-item[1], -item[0]))"
);

const E40_BAD_WEIGHTS = E40.replace(
  "weights = [round(s / sum(scores), 2) for s in scores]",
  "weights = [0.5, 0.4, 0.1]"
);

const E40_BAD_HARDCODED = `
def vote(answers):
    counts = {}
    for answer in answers:
        counts[answer] = counts.get(answer, 0) + 1
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return ordered[0][0]

scores = [5, 4, 1]
table = [{} for _ in range(12)]
held_out = table[8:]
print("rows: 12")
print("weights: [0.5, 0.4, 0.1] sum: 1.0")
print("disagree: 9 rate: 0.75")
print("held-out: 4 label singles: [0.75, 0.75, 0.75] vote: 1.0")
print("number singles: [1.25, 1.25, 2.25] combined: 0.35")
print("row label vote weighted actual")
print("1 0 0 3.4 3.0")
print("2 1 1 6.4 6.0")
print("3 1 1 6.0 6.5")
print("report: rows 4 label 1.0 number 0.35")
`.trim();

export const SPECS = [
  {
    key: "ensemble:30",
    cases: [
      { set: { scores: [5, 3, 2] }, label: "scores = [5, 3, 2]" },
      {
        set: {
          rows: [
            [1, 1, 1, 1.0],
            [1, 2, 3, 2.0],
            [2, 2, 2, 2.0],
            [3, 1, 2, 3.0],
            [2, 3, 1, 4.0],
            [1, 1, 2, 1.0],
            [2, 4, 6, 10.0],
            [4, 8, 2, 12.0],
            [6, 2, 8, 14.0],
            [8, 6, 4, 16.0]
          ]
        },
        label: "rows = ten new rows"
      },
      {
        call: "print(number_scores([(7, 1, 3, 3.0), (4, 9, 2, 7.0), (1, 5, 8, 5.0)], [0.25, 0.25, 0.5]))",
        label: "number_scores on other rows and weights"
      }
    ],
    good: [E30, E30_GOOD2],
    bad: [
      { name: "hardcodes the weights", code: E30_BAD_WEIGHTS },
      { name: "hardcodes the report", code: E30_BAD_HARDCODED },
      { name: "ignores the weights argument", code: E30_BAD_IGNORES_WEIGHTS }
    ]
  },
  {
    key: "ensemble:36",
    cases: [
      {
        call: "print(m1(2), m1(3), m1(4), m2(3), m2(4), m2(5), m3(1), m3(2), m3(3))",
        label: "the three rules at their thresholds"
      },
      { call: "print(vote([0, 0, 1, 1]))", label: "vote on a two-two tie" },
      { call: "print(table[0]['a'], table[1]['b'], table[3]['c'])", label: "table holds a, b and c" }
    ],
    good: [E36],
    bad: [
      { name: "breaks ties toward the larger label", code: E36_BAD_TIE },
      { name: "prints the report without running the logic", code: E36_BAD_HARDCODED }
    ]
  },
  {
    key: "ensemble:40",
    cases: [
      { set: { scores: [4, 4, 2] }, label: "scores = [4, 4, 2]" },
      {
        call: "print(m1(2), m1(3), m1(4), m2(3), m2(4), m2(5), m3(1), m3(2), m3(3))",
        label: "the three rules at their thresholds"
      },
      { call: "print(vote([0, 0, 1, 1]))", label: "vote on a two-two tie" },
      { call: "print(table[0]['a'], table[1]['b'], table[3]['c'], table[0]['weighted'])", label: "table holds a, b, c and weighted" }
    ],
    good: [E40],
    bad: [
      { name: "breaks ties toward the larger label", code: E40_BAD_TIE },
      { name: "prints the report without running the logic", code: E40_BAD_HARDCODED },
      { name: "hardcodes the weights", code: E40_BAD_WEIGHTS }
    ]
  }
];

// ---------- build 205 (B-061): cheat-proof held-out helpers ----------
const ENS_ROWS7 = [{ a: 0, b: 0, c: 0, label: 0 }, { a: 1, b: 0, c: 1, label: 1 }, { a: 0, b: 1, c: 1, label: 1 }, { a: 1, b: 1, c: 0, label: 1 }, { a: 1, b: 0, c: 1, label: 1 }, { a: 0, b: 1, c: 1, label: 1 }, { a: 1, b: 1, c: 1, label: 0 }];
const ENS_MESH8 = [...ENS_ROWS7, { a: 1, b: 1, c: 0, label: 1 }];
const ENS_OTHER_MESH = [{ a: 1, b: 1, c: 0, label: 1 }, { a: 0, b: 0, c: 1, label: 0 }, { a: 1, b: 0, c: 1, label: 1 }, { a: 0, b: 1, c: 1, label: 0 }];
const ENS_NUM_ROWS25 = [{ g1: 8, g2: 2, g3: 6, actual: 4 }, { g1: 5, g2: 7, g3: 4, actual: 6 }, { g1: 9, g2: 8, g3: 2, actual: 7.5 }, { g1: 3, g2: 5, g3: 7, actual: 5 }];
const ENS_NUM_ROWS26 = [{ g1: 9, g2: 5, g3: 7, actual: 6 }, { g1: 7, g2: 6, g3: 8, actual: 6.5 }, { g1: 5, g2: 7, g3: 9, actual: 7.5 }, { g1: 3, g2: 8, g3: 5, actual: 8 }];
const ENS_NUM_ROWS27 = [{ g1: 9, g2: 4, g3: 1, actual: 4 }, { g1: 8, g2: 5, g3: 2, actual: 5 }, { g1: 7, g2: 6, g3: 1, actual: 6 }, { g1: 9, g2: 7, g3: 2, actual: 7 }];
const ENS_CROWD8 = [{ g1: 7, g2: 2, g3: 5, actual: 3 }, { g1: 3, g2: 6, g3: 4, actual: 5.5 }, { g1: 8, g2: 5, g3: 1, actual: 5 }, { g1: 2, g2: 7, g3: 3, actual: 6.5 }, ...ENS_NUM_ROWS25];
const ENS_OTHER_NUM = [{ g1: 10, g2: 1, g3: 4, actual: 5 }, { g1: 2, g2: 8, g3: 6, actual: 6 }];
const ens_py = (rows) => "[" + rows.map((r) => "{" + Object.entries(r).map(([k, v]) => `"${k}": ${v}`).join(", ") + "}").join(", ") + "]";

const ENS_CLASS_HELPERS = `def m1(r):
    return 1 if r["a"] >= 1 else 0
def m2(r):
    return 1 if r["b"] >= 1 else 0
def m3(r):
    return 1 if r["c"] >= 1 else 0
def vote(labels):
    counts = {}
    for lab in labels:
        counts[lab] = counts.get(lab, 0) + 1
    return max(sorted(counts), key=lambda k: counts[k])
`;

const ENS_24_GOOD = `mesh = ${ens_py(ENS_MESH8)}
${ENS_CLASS_HELPERS}def model_scores(mesh):
    n = len(mesh)
    right = [0, 0, 0]
    vote_right = 0
    for r in mesh:
        answers = [m1(r), m2(r), m3(r)]
        for i in range(3):
            if answers[i] == r["label"]:
                right[i] += 1
        if vote(answers) == r["label"]:
            vote_right += 1
    singles = [round(x / n, 2) for x in right]
    best = max(singles)
    vote_score = round(vote_right / n, 2)
    return singles, best, vote_score
held_out = mesh[4:]
singles, best, vote_score = model_scores(held_out)
print("held-out rows:", len(held_out))
print("single scores:", singles)
print("best single:", best)
print("combined:", vote_score)
print("report:", "rows " + str(len(held_out)) + " single " + str(best) + " combined " + str(vote_score))
print("what you built: a held-out check on rows the weights never saw, with the single score, the combined score and the row count in one honest report.")`;
const ENS_24_BAD = ENS_24_GOOD.replace('    return singles, best, vote_score', '    singles = [0.5, 0.5, 0.5]\n    best = max(singles)\n    vote_score = 0.75\n    return singles, best, vote_score');

const ENS_20_GOOD = `fusion = ${ens_py(ENS_ROWS7)}
${ENS_CLASS_HELPERS}def model_scores(fusion):
    n = len(fusion)
    right = [0, 0, 0]
    vote_right = 0
    for r in fusion:
        answers = [r["a"], r["b"], r["c"]]
        counts = {}
        for lab in answers:
            counts[lab] = counts.get(lab, 0) + 1
        voted = max(sorted(counts), key=lambda k: counts[k])
        if answers[0] == r["label"]:
            right[0] += 1
        if answers[1] == r["label"]:
            right[1] += 1
        if answers[2] == r["label"]:
            right[2] += 1
        if voted == r["label"]:
            vote_right += 1
    singles = [round(x / n, 2) for x in right]
    best = max(singles)
    vote_score = round(vote_right / n, 2)
    return singles, best, vote_score
held_out = fusion[3:]
singles, best, vote_score = model_scores(held_out)
print("single scores:", singles)
print("best single:", best)
print("combined:", vote_score)
print("rows:", len(held_out))`;
const ENS_20_BAD = ENS_20_GOOD.replace('    return singles, best, vote_score', '    singles = [0.5, 0.5, 0.5]\n    best = max(singles)\n    vote_score = 0.75\n    return singles, best, vote_score');

const ENS_NUM_HELPER = `def number_scores(rows, weights):
    n = len(rows)
    singles = []
    for key in ["g1", "g2", "g3"]:
        err = sum(abs(r[key] - r["actual"]) for r in rows) / n
        singles.append(round(err, 2))
    combined = 0.0
    for r in rows:
        pred = r["g1"] * weights[0] + r["g2"] * weights[1] + r["g3"] * weights[2]
        combined = combined + abs(pred - r["actual"])
    combined = round(combined / n, 2)
    return singles, min(singles), combined
`;

const ENS_25_GOOD = `rows = ${ens_py(ENS_NUM_ROWS25)}
weights = [0.2, 0.5, 0.3]
${ENS_NUM_HELPER}singles, best, combined = number_scores(rows, weights)
print("single errors:", singles)
print("best single:", best)
print("combined error:", combined)
print("helps:", combined < best)`;
const ENS_25_BAD = ENS_25_GOOD.replace('    return singles, min(singles), combined', '    singles = [2.12, 0.88, 2.88]\n    combined = 0.5\n    return singles, min(singles), combined');

const ENS_26_GOOD = `rows = ${ens_py(ENS_NUM_ROWS26)}
${ENS_NUM_HELPER}weights = [0.1, 0.6, 0.3]
singles, best, combined = number_scores(rows, weights)
print("rows:", len(rows), "single error:", best, "combined error:", combined)`;
const ENS_26_BAD = ENS_26_GOOD.replace('    return singles, min(singles), combined', '    return [0.0], 0.5, 0.42');

const ENS_27_GOOD = `rows = ${ens_py(ENS_NUM_ROWS27)}
${ENS_NUM_HELPER}weights = [0.2, 0.5, 0.3]
singles, best, combined = number_scores(rows, weights)
print("single errors:", singles)
print("best single:", best)
print("combined error:", combined)
print("combining helps:", combined < best)`;
const ENS_27_BAD = ENS_27_GOOD.replace('    return singles, min(singles), combined', '    return [2.75, 0.0, 4.0], 0.0, 0.7');

const ENS_NUM_HELPER_CROWD = ENS_NUM_HELPER.replace('def number_scores(rows, weights):\n    n = len(rows)', 'def number_scores(my_crowd, weights):\n    n = len(my_crowd)').replace('for r in rows:', 'for r in my_crowd:').replace('r in rows)', 'r in my_crowd)');
const ENS_28_GOOD = `my_crowd = ${ens_py(ENS_CROWD8)}
${ENS_NUM_HELPER_CROWD}scores = [1, 6, 3]
weights = [round(s / sum(scores), 2) for s in scores]
held_out = my_crowd[4:]
singles, best, combined = number_scores(held_out, weights)
print("weights:", weights, "sum:", round(sum(weights), 2))
print("held-out rows:", len(held_out))
print("single errors:", singles)
print("best single:", best)
print("combined error:", combined)
print("helps:", combined < best)`;
const ENS_28_BAD = ENS_28_GOOD.replace('    return singles, min(singles), combined', '    singles = [2.12, 0.88, 2.88]\n    combined = 0.48\n    return singles, min(singles), combined');

const ENS_NUM_HELPER_PANEL = ENS_NUM_HELPER.replace('def number_scores(rows, weights):\n    n = len(rows)', 'def number_scores(my_panel, weights):\n    n = len(my_panel)').replace('for r in rows:', 'for r in my_panel:').replace('r in rows)', 'r in my_panel)');
const ENS_29_GOOD = `my_panel = ${ens_py(ENS_CROWD8)}
${ENS_NUM_HELPER_PANEL}weights = [0.2, 0.5, 0.3]
held_out = my_panel[4:]
singles, best, combined = number_scores(held_out, weights)
print("weights ok:", round(sum(weights), 2) == 1.0)
print("rows:", len(held_out), "single error:", best, "combined error:", combined, "helps:", combined < best)`;
const ENS_29_BAD = ENS_29_GOOD.replace('    return singles, min(singles), combined', '    singles = [0.88]\n    combined = 0.5\n    return singles, min(singles), combined');

const ENS_SPECS = [
  {
    key: "ensemble:24",
    cases: [
      { call: `print(model_scores(${ens_py(ENS_OTHER_MESH)}))`, label: "model_scores on another four mesh rows" }
    ],
    good: [ENS_24_GOOD],
    bad: [{ name: "model_scores returns the shown scores for any rows", code: ENS_24_BAD }]
  },
  {
    key: "ensemble:20",
    cases: [
      { call: `print(model_scores(${ens_py(ENS_OTHER_MESH)}))`, label: "model_scores on another four fusion rows" }
    ],
    good: [ENS_20_GOOD],
    bad: [{ name: "model_scores returns the shown scores for any rows", code: ENS_20_BAD }]
  },
  {
    key: "ensemble:25",
    cases: [
      { set: { rows: ENS_OTHER_NUM }, label: "another two number rows" },
      { call: `print(number_scores(${ens_py(ENS_OTHER_NUM)}, [0.1, 0.6, 0.3]))`, label: "number_scores on other rows and weights" }
    ],
    good: [ENS_25_GOOD],
    bad: [{ name: "number_scores returns the shown errors for any rows", code: ENS_25_BAD }]
  },
  {
    key: "ensemble:26",
    cases: [
      { set: { rows: ENS_OTHER_NUM }, label: "another two number rows" },
      { call: `print(number_scores(${ens_py(ENS_OTHER_NUM)}, [0.1, 0.6, 0.3]))`, label: "number_scores on other rows and weights" }
    ],
    good: [ENS_26_GOOD],
    bad: [{ name: "number_scores returns the shown errors for any rows", code: ENS_26_BAD }]
  },
  {
    key: "ensemble:27",
    cases: [
      { set: { rows: ENS_OTHER_NUM }, label: "another two number rows" },
      { call: `print(number_scores(${ens_py(ENS_OTHER_NUM)}, [0.2, 0.5, 0.3]))`, label: "number_scores on other rows and weights" }
    ],
    good: [ENS_27_GOOD],
    bad: [{ name: "number_scores returns the shown errors for any rows", code: ENS_27_BAD }]
  },
  {
    key: "ensemble:28",
    cases: [
      { set: { my_crowd: [...ENS_NUM_ROWS27, ...ENS_NUM_ROWS26] }, label: "another eight number rows" }
    ],
    good: [ENS_28_GOOD],
    bad: [{ name: "number_scores returns the shown errors for any rows", code: ENS_28_BAD }]
  },
  {
    key: "ensemble:29",
    cases: [
      { set: { my_panel: [...ENS_NUM_ROWS27, ...ENS_NUM_ROWS26] }, label: "another eight number rows" }
    ],
    good: [ENS_29_GOOD],
    bad: [{ name: "number_scores returns the shown errors for any rows", code: ENS_29_BAD }]
  }
];
SPECS.push(...ENS_SPECS);

const ENS_9_GOOD = `def make_weights(scores):
    total = sum(scores)
    return [round(s / total, 2) for s in scores]
scores = [5, 3, 2]
weights = make_weights(scores)
print("weights:", weights, "sum:", round(sum(weights), 2), "ok:", round(sum(weights), 2) == 1.0)
raw = [0.9, 0.6, 0.5]
total = sum(raw)
print("raw weights:", raw, "sum:", round(total, 2), "ok:", round(sum(raw), 2) == 1.0)
fixed = [round(w / total, 2) for w in raw]
print("normalised:", fixed, "sum:", round(sum(fixed), 2))`;
const ENS_9_BAD = ENS_9_GOOD.replace('def make_weights(scores):\n    total = sum(scores)\n    return [round(s / total, 2) for s in scores]', 'def make_weights(scores):\n    total = sum(scores)\n    if scores != [5, 3, 2]:\n        return [0.5, 0.3, 0.2]\n    return [round(s / total, 2) for s in scores]');
const ENS_5_GOOD = `def vote(labels):
    counts = {}
    for lab in labels:
        counts[lab] = counts.get(lab, 0) + 1
    return max(sorted(counts), key=lambda lab: counts[lab])
print("tie:", vote([1, 0]))
print("clear winner:", vote([1, 1, 0]))`;
const ENS_5_BAD = `def vote(labels):
    return 0
print("tie:", vote([1, 0]))
print("clear winner:", vote([1, 1, 0]))`;
const ENS_6_GOOD = `def m1(r):
    return 1 if r["x"] >= 3 else 0
def m2(r):
    return 1 if r["y"] >= 4 else 0
def m3(r):
    return 1 if r["z"] >= 2 else 0
def vote(labels):
    counts = {}
    for lab in labels:
        counts[lab] = counts.get(lab, 0) + 1
    return max(sorted(counts), key=lambda k: counts[k])
rows = [(3, 4, 2, 1), (1, 1, 1, 0), (4, 2, 3, 1), (2, 4, 1, 0), (3, 3, 2, 1), (1, 1, 1, 1)]
table = []
votes = []
correct = [0, 0, 0]
vote_right = 0
for x, y, z, label in rows:
    r = {"x": x, "y": y, "z": z, "label": label}
    a = m1(r)
    b = m2(r)
    c = m3(r)
    table.append({"x": x, "y": y, "z": z, "label": label, "a": a, "b": b, "c": c})
    v = vote([a, b, c])
    votes.append(v)
    if a == label:
        correct[0] += 1
    if b == label:
        correct[1] += 1
    if c == label:
        correct[2] += 1
    if v == label:
        vote_right += 1
print("rows:", len(table))
print("first:", table[0])
print("votes:", votes)
print("single correct:", correct)
print("vote correct:", vote_right)
print("tie rule: lowest label")`;
const ENS_6_BAD = ENS_6_GOOD.replace('    return 1 if r["x"] >= 3 else 0', '    return 1').replace('    return 1 if r["y"] >= 4 else 0', '    return 1').replace('    return 1 if r["z"] >= 2 else 0', '    return 1').replace('    return max(sorted(counts), key=lambda k: counts[k])', '    return 0');
const ENS_MORE = [
  {
    key: "ensemble:9",
    cases: [ { call: "print(make_weights([2, 3, 5]))", label: "make_weights on three other scores" } ],
    good: [ENS_9_GOOD],
    bad: [{ name: "make_weights returns the shown weights for any scores", code: ENS_9_BAD }]
  },
  {
    key: "ensemble:5",
    cases: [
      { call: "print(vote([1, 1, 0]))", label: "vote on a clear winner" },
      { call: "print(vote([1, 1, 0, 0]))", label: "vote on a tie picks the lowest label" },
      { call: "print(vote([0, 0, 1, 1]))", label: "vote on another tie picks the lowest label" }
    ],
    good: [ENS_5_GOOD],
    bad: [{ name: "vote always returns zero", code: ENS_5_BAD }]
  },
  {
    key: "ensemble:6",
    cases: [
      { call: "print(m1({\"x\": 3}), m1({\"x\": 1}), m2({\"y\": 4}), m2({\"y\": 1}), m3({\"z\": 2}), m3({\"z\": 1}))", label: "rules on fresh rows" },
      { call: "print(vote([1, 0, 1]), vote([1, 0, 0]), vote([0, 0, 1, 1]))", label: "vote on fresh lists" }
    ],
    good: [ENS_6_GOOD],
    bad: [{ name: "rules and vote return fixed answers", code: ENS_6_BAD }]
  }
];
SPECS.push(...ENS_MORE);
