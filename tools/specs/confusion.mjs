// Branching specs for the confusion unit (build 204).
const LABELS = "[1, 0, 1, 0, 1, 1, 0, 0, 1, 0]";
const SCORES = "[88, 62, 44, 57, 51, 74, 31, 26, 66, 48]";

const GOOD_1 = `labels = ${LABELS}
scores = ${SCORES}
guesses = 50
right = 0
missed_yes = 0
false_yes = 0
for label, score in zip(labels, scores):
    pred = 1 if score > guesses else 0
    if pred == label:
        right += 1
    if label == 1 and pred == 0:
        missed_yes += 1
    if label == 0 and pred == 1:
        false_yes += 1
print("rows:", len(labels))
print("right:", right, "of", len(labels))
print("right rate:", round(right / len(labels), 1))
print("missed yes:", missed_yes, "false yes:", false_yes)
print("same correct rate can hide different mistakes")`;

const BAD_1 = `labels = ${LABELS}
scores = ${SCORES}
guesses = 50
right = 0
missed_yes = 0
false_yes = 0
for label, score in zip(labels, scores):
    pred = 1 if score > guesses else 0
    if pred == label:
        right += 1
    if label == 1 and pred == 0:
        missed_yes += 1
    if label == 0 and pred == 1:
        false_yes += 1
right = 7
missed_yes = 1
false_yes = 2
print("rows:", len(labels))
print("right:", right, "of", len(labels))
print("right rate:", round(right / len(labels), 1))
print("missed yes:", missed_yes, "false yes:", false_yes)
print("same correct rate can hide different mistakes")`;

const GOOD_3 = `labels = ${LABELS}
scores = ${SCORES}
line = 50
preds = []
for score in scores:
    preds.append(1 if score > line else 0)
print("line:", line)
print("preds:", preds)
print("said yes:", preds.count(1), "said no:", preds.count(0))
for label, score, pred in zip(labels, scores, preds):
    print(label, score, "->", pred)`;

const BAD_3 = `labels = ${LABELS}
scores = ${SCORES}
line = 50
preds = []
for score in scores:
    preds.append(1 if score > line else 0)
preds = [1, 1, 0, 1, 1, 1, 0, 0, 1, 0]
print("line:", line)
print("preds:", preds)
print("said yes:", preds.count(1), "said no:", preds.count(0))
for label, score, pred in zip(labels, scores, preds):
    print(label, score, "->", pred)`;

const GOOD_4 = `labels = ${LABELS}
scores = ${SCORES}
line = 50
tp = fp = picks = tn = 0
for label, score in zip(labels, scores):
    pred = 1 if score > line else 0
    if pred == 1 and label == 1:
        tp += 1
    elif pred == 1 and label == 0:
        fp += 1
    elif pred == 0 and label == 1:
        picks += 1
    else:
        tn += 1
print("line:", line)
print("said yes and was right:", tp)
print("said yes and was wrong:", fp)
print("said no and was wrong:", picks)
print("said no and was right:", tn)`;

const BAD_4 = `labels = ${LABELS}
scores = ${SCORES}
line = 50
tp = fp = picks = tn = 0
for label, score in zip(labels, scores):
    pred = 1 if score > line else 0
    if pred == 1 and label == 1:
        tp += 1
    elif pred == 1 and label == 0:
        fp += 1
    elif pred == 0 and label == 1:
        picks += 1
    else:
        tn += 1
tp, fp, picks, tn = 4, 2, 1, 3
print("line:", line)
print("said yes and was right:", tp)
print("said yes and was wrong:", fp)
print("said no and was wrong:", picks)
print("said no and was right:", tn)`;

const GOOD_14 = `labels = ${LABELS}
scores = ${SCORES}

def counts(labels, scores, line):
    tp = fp = fn = tn = 0
    for label, score in zip(labels, scores):
        pred = 1 if score > line else 0
        if pred == 1 and label == 1:
            tp += 1
        elif pred == 1 and label == 0:
            fp += 1
        elif pred == 0 and label == 1:
            fn += 1
        else:
            tn += 1
    return tp, fp, fn, tn

line = 200
tp, fp, fn, tn = counts(labels, scores, line)
precision = "undefined (said yes to nothing)" if tp + fp == 0 else round(tp / (tp + fp), 2)
recall = "undefined (no true yes rows)" if tp + fn == 0 else round(tp / (tp + fn), 2)
print("line:", line)
print("said yes:", tp + fp, "true yes:", tp + fn)
print("said yes and was right:", tp, "said yes and was wrong:", fp, "said no and was wrong:", fn, "said no and was right:", tn)
print("precision:", precision)
print("recall:", tp, "/", tp + fn, "=", recall)`;

const BAD_14 = `labels = ${LABELS}
scores = ${SCORES}

def counts(labels, scores, line):
    tp = fp = fn = tn = 0
    for label, score in zip(labels, scores):
        pred = 1 if score > line else 0
        if pred == 1 and label == 1:
            tp += 1
        elif pred == 1 and label == 0:
            fp += 1
        elif pred == 0 and label == 1:
            fn += 1
        else:
            tn += 1
    return tp, fp, fn, tn

line = 200
tp, fp, fn, tn = counts(labels, scores, line)
precision = "undefined (said yes to nothing)" if tp + fp == 0 else "undefined (said yes to nothing)"
recall = "undefined (no true yes rows)" if tp + fn == 0 else round(tp / (tp + fn), 2)
print("line:", line)
print("said yes:", tp + fp, "true yes:", tp + fn)
print("said yes and was right:", tp, "said yes and was wrong:", fp, "said no and was wrong:", fn, "said no and was right:", tn)
print("precision:", precision)
print("recall:", tp, "/", tp + fn, "=", recall)`;

export const SPECS = [
  {
    key: "confusion:1",
    cases: [
      { set: { guesses: 60 }, label: "guesses = 60" },
      { set: { guesses: 45 }, label: "guesses = 45" }
    ],
    good: [GOOD_1],
    bad: [{ name: "hardcodes the three counts", code: BAD_1 }]
  },
  {
    key: "confusion:3",
    cases: [
      { set: { line: 60 }, label: "line = 60" },
      { set: { line: 55 }, label: "line = 55" }
    ],
    good: [GOOD_3],
    bad: [{ name: "prints a fixed preds list", code: BAD_3 }]
  },
  {
    key: "confusion:4",
    cases: [
      { set: { line: 60 }, label: "line = 60" },
      { set: { line: 45 }, label: "line = 45" }
    ],
    good: [GOOD_4],
    bad: [{ name: "hardcodes the four counters before printing", code: BAD_4 }]
  },
  {
    key: "confusion:14",
    cases: [
      { set: { line: 46 }, label: "line = 46" },
      { set: { labels: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }, label: "labels all 0 (no true yes rows)" }
    ],
    good: [GOOD_14],
    bad: [{ name: "precision is always undefined", code: BAD_14 }]
  }
];

// ---------- build 205 (B-061): cheat-proof output-only items ----------
const CONF_R10 = [[1, 88], [0, 62], [1, 44], [0, 57], [1, 51], [1, 74], [0, 31], [0, 26], [1, 66], [0, 48]];
const CONF_ACC = [[0, 30], [0, 45], [1, 28], [0, 12], [0, 37], [0, 41], [0, 19], [1, 26], [0, 34], [0, 22], [0, 14], [0, 40]];
const CONF_PROJ = [[1, 94], [0, 82], [1, 73], [0, 61], [1, 57], [0, 48], [1, 44], [0, 39], [0, 31], [1, 26], [0, 17], [1, 9]];
const CONF_R24 = [[1, 92], [0, 78], [1, 64], [0, 55], [1, 47], [0, 36], [1, 25], [0, 14], [1, 68], [0, 83]];
const CONF_R30 = [[1, 95], [0, 88], [1, 76], [1, 64], [0, 58], [1, 52], [0, 43], [0, 34], [1, 27], [0, 19]];
const CONF_R40 = [[1, 92], [0, 77], [1, 63], [1, 48], [0, 39], [0, 26], [1, 14], [0, 6]];
const conf_py = (a) => "[" + a.join(", ") + "]";
const conf_rows = (rows) => "rows = [" + rows.map((r) => `[${r[0]}, ${r[1]}]`).join(", ") + "]\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]";
const conf_lists = (rows) => "labels = " + conf_py(rows.map((r) => r[0])) + "\nscores = " + conf_py(rows.map((r) => r[1]));
const CONF_COUNTS = `def counts(labels, scores, line):
    tp = fp = fn = tn = 0
    for label, score in zip(labels, scores):
        if score > line:
            if label == 1:
                tp += 1
            else:
                fp += 1
        else:
            if label == 1:
                fn += 1
            else:
                tn += 1
    return tp, fp, fn, tn
`;
const CONF_RATE = `def rate(part, whole):
    if whole == 0:
        return "undefined (said yes to nothing)"
    return str(round(part / whole, 2))
`;
const conf_spec = (id, cases, good, bad, good2) => ({
  key: "confusion:" + id,
  cases: cases.map((c) => (c.call ? { call: c.call, label: c.label } : { set: c.set, label: c.label })),
  good: good2 ? [good, good2] : [good],
  bad
});
const OTHER10 = [[1, 85], [0, 70], [1, 40], [0, 25], [1, 60], [0, 90], [1, 30], [0, 55], [1, 20], [0, 10]];
const OTHER8 = [[1, 80], [0, 60], [1, 40], [1, 20], [0, 10], [1, 30], [0, 50], [0, 70]];

const CONF_2_GOOD = `${conf_lists(CONF_R10)}
line = 50
high_scores = [score for score in scores if score > line]
print("labels:", labels)
print("scores:", scores)
print("line:", line)
print("model says yes when score is above", line, "else no")
print("scores above the line:", high_scores)`;
const CONF_2_BAD = `labels = ${conf_py(CONF_R10.map((r) => r[0]))}
scores = ${conf_py(CONF_R10.map((r) => r[1]))}
line = 50
high_scores = [score for score in scores if score > line]
print("labels: [1, 0, 1, 0, 1, 1, 0, 0, 1, 0]")
print("scores: [88, 62, 44, 57, 51, 74, 31, 26, 66, 48]")
print("line: 50")
print("model says yes when score is above 50 else no")
print("scores above the line: [88, 62, 57, 51, 74, 66]")`;

const CONF_5_GOOD = `${conf_lists(CONF_R10)}
line = 50
tp = fp = nope = tn = 0
for label, score in zip(labels, scores):
    if score > line:
        if label == 1:
            tp += 1
        else:
            fp += 1
    else:
        if label == 1:
            nope += 1
        else:
            tn += 1
print("line:", line)
print("said yes".ljust(12) + "said no".rjust(10))
print("was yes".ljust(12) + str(tp).rjust(10) + str(nope).rjust(10))
print("was no".ljust(12) + str(fp).rjust(10) + str(tn).rjust(10))
print("sum check:", len(labels), "==", tp + fp + nope + tn, tp + fp + nope + tn == len(labels))`;
const CONF_5_BAD = `labels = ${conf_py(CONF_R10.map((r) => r[0]))}
scores = ${conf_py(CONF_R10.map((r) => r[1]))}
print("line: 50")
print("said yes".ljust(12) + "said no".rjust(10))
print("was yes".ljust(12) + "4".rjust(10) + "1".rjust(10))
print("was no".ljust(12) + "2".rjust(10) + "3".rjust(10))
print("sum check: 10 == 10 true")`;

const CONF_7_GOOD = `${conf_lists(CONF_ACC)}
line = 50
tp = fp = fn = tn = 0
for label, score in zip(labels, scores):
    if score > line:
        if label == 1:
            tp += 1
        else:
            fp += 1
    else:
        if label == 1:
            fn += 1
        else:
            tn += 1
accuracy = (tp + tn) / len(labels)
print("accuracy:", round(accuracy, 2))
print("yes caught:", tp, "of", tp + fn)
print("high accuracy can miss every yes row")`;
const CONF_7_BAD = `labels = ${conf_py(CONF_ACC.map((r) => r[0]))}
scores = ${conf_py(CONF_ACC.map((r) => r[1]))}
tp = tn = 0
accuracy = (tp + tn) / len(labels)
print("accuracy:", 0.83)
print("yes caught:", 0, "of", 2)
print("high accuracy can miss every yes row")`;

const CONF_8_GOOD = `${conf_lists(CONF_R10)}
line = 50
tp = fp = missed = tn = 0
for label, score in zip(labels, scores):
    if score > line:
        if label == 1:
            tp += 1
        else:
            fp += 1
    else:
        if label == 1:
            missed += 1
        else:
            tn += 1
print("said yes:", tp + fp)
print("precision:", tp, "/", tp + fp, "=", round(tp / (tp + fp), 2))
print("of the rows it said yes to, this share was yes")`;
const CONF_8_BAD = `labels = ${conf_py(CONF_R10.map((r) => r[0]))}
scores = ${conf_py(CONF_R10.map((r) => r[1]))}
tp = 4
fp = 2
print("said yes:", 6)
print("precision:", tp, "/", tp + fp, "=", 0.67)
print("of the rows it said yes to, this share was yes")`;

const CONF_9_GOOD = `${conf_lists(CONF_R10)}
line = 50
tp = fp = ratings = tn = 0
for label, score in zip(labels, scores):
    if score > line:
        if label == 1:
            tp += 1
        else:
            fp += 1
    else:
        if label == 1:
            ratings += 1
        else:
            tn += 1
print("true yes rows:", tp + ratings)
print("recall:", tp, "/", tp + ratings, "=", round(tp / (tp + ratings), 2))
print("of the rows that were yes, this share was caught")`;
const CONF_9_BAD = `labels = ${conf_py(CONF_R10.map((r) => r[0]))}
scores = ${conf_py(CONF_R10.map((r) => r[1]))}
tp = 4
ratings = 1
print("true yes rows:", 5)
print("recall:", tp, "/", tp + ratings, "=", 0.8)
print("of the rows that were yes, this share was caught")`;

const CONF_10_GOOD = `${conf_lists(CONF_R10)}
${CONF_COUNTS}for line in [50, 30]:
    tp, fp, fn, tn = counts(labels, scores, line)
    print("line:", line)
    print("said yes".ljust(12) + "said no".rjust(10))
    print("was yes".ljust(12) + str(tp).rjust(10) + str(fn).rjust(10))
    print("was no".ljust(12) + str(fp).rjust(10) + str(tn).rjust(10))
    print("precision:", tp, "/", tp + fp, "=", round(tp / (tp + fp), 2), "recall:", tp, "/", tp + fn, "=", round(tp / (tp + fn), 2))`;
const CONF_10_BAD = `labels = ${conf_py(CONF_R10.map((r) => r[0]))}
scores = ${conf_py(CONF_R10.map((r) => r[1]))}
def counts(labels, scores, line):
    return 4, 2, 1, 3
for line in [50, 30]:
    tp, fp, fn, tn = counts(labels, scores, line)
    if line == 50:
        print("line: 50")
        print("said yes".ljust(12) + "said no".rjust(10))
        print("was yes".ljust(12) + "4".rjust(10) + "1".rjust(10))
        print("was no".ljust(12) + "2".rjust(10) + "3".rjust(10))
        print("precision: 4 / 6 = 0.67 recall: 4 / 5 = 0.8")
    else:
        print("line: 30")
        print("said yes".ljust(12) + "said no".rjust(10))
        print("was yes".ljust(12) + "5".rjust(10) + "0".rjust(10))
        print("was no".ljust(12) + "4".rjust(10) + "1".rjust(10))
        print("precision: 5 / 9 = 0.56 recall: 5 / 5 = 1.0")`;

const CONF_11_GOOD = `${conf_lists(CONF_R10)}
${CONF_COUNTS}for line in [30, 50, 70]:
    tp, fp, fn, tn = counts(labels, scores, line)
    print("line:", line)
    print("said yes".ljust(12) + "said no".rjust(10))
    print("was yes".ljust(12) + str(tp).rjust(10) + str(fn).rjust(10))
    print("was no".ljust(12) + str(fp).rjust(10) + str(tn).rjust(10))
    print("precision:", tp, "/", tp + fp, "=", round(tp / (tp + fp), 2), "recall:", tp, "/", tp + fn, "=", round(tp / (tp + fn), 2))
print("lower line catches more and is wrong more often; a higher line is safer and misses more.")`;
const CONF_11_BAD = `labels = ${conf_py(CONF_R10.map((r) => r[0]))}
scores = ${conf_py(CONF_R10.map((r) => r[1]))}
for line in [30, 50, 70]:
    if line == 30:
        print("line: 30")
        print("said yes".ljust(12) + "said no".rjust(10))
        print("was yes".ljust(12) + "5".rjust(10) + "0".rjust(10))
        print("was no".ljust(12) + "4".rjust(10) + "1".rjust(10))
        print("precision: 5 / 9 = 0.56 recall: 5 / 5 = 1.0")
    elif line == 50:
        print("line: 50")
        print("said yes".ljust(12) + "said no".rjust(10))
        print("was yes".ljust(12) + "4".rjust(10) + "1".rjust(10))
        print("was no".ljust(12) + "2".rjust(10) + "3".rjust(10))
        print("precision: 4 / 6 = 0.67 recall: 4 / 5 = 0.8")
    else:
        print("line: 70")
        print("said yes".ljust(12) + "said no".rjust(10))
        print("was yes".ljust(12) + "2".rjust(10) + "3".rjust(10))
        print("was no".ljust(12) + "0".rjust(10) + "5".rjust(10))
        print("precision: 2 / 2 = 1.0 recall: 2 / 5 = 0.4")
print("lower line catches more and is wrong more often; a higher line is safer and misses more.")`;

const CONF_23_GOOD = `${conf_rows(CONF_PROJ)}
${CONF_COUNTS}for line in [35, 55, 75]:
    tp, fp, fn, tn = counts(labels, scores, line)
    print("line:", line, "tp:", tp, "fp:", fp, "fn:", fn, "tn:", tn)`;
const CONF_23_BAD = `answers = ${JSON.stringify(CONF_PROJ)}
labels = [row[0] for row in answers]
scores = [row[1] for row in answers]
def counts(labels, scores, line):
    tp, fp, fn, tn = 4, 4, 2, 2
    return tp, fp, fn, tn
for line in [35, 55, 75]:
    tp, fp, fn, tn = counts(labels, scores, line)
    if line == 35:
        print("line: 35 tp: 4 fp: 4 fn: 2 tn: 2")
    elif line == 55:
        print("line: 55 tp: 3 fp: 2 fn: 3 tn: 4")
    else:
        print("line: 75 tp: 1 fp: 1 fn: 5 tn: 5")`;

const CONF_24_GOOD = `${conf_rows(CONF_R24)}
${CONF_COUNTS}${CONF_RATE}for line in [0, 50, 120]:
    tp, fp, fn, tn = counts(labels, scores, line)
    print("line:", line, "tp:", tp, "fp:", fp, "fn:", fn, "tn:", tn, "precision:", rate(tp, tp + fp), "recall:", rate(tp, tp + fn))
tp, fp, fn, tn = counts(labels, scores, 50)
print("costs at line 50:", fn * 9 + fp * 2, "and", fn * 2 + fp * 9)
if fn * 9 + fp * 2 <= fn * 2 + fp * 9:
    print("cheaper rule: missed yes costs 9")
else:
    print("cheaper rule: missed yes costs 2")
print("what you built: a counts helper, a guarded rate helper and two cost rules compared at line 50.")`;
const CONF_24_BAD = `rows = ${JSON.stringify(CONF_R24)}
labels = [row[0] for row in rows]
scores = [row[1] for row in rows]
def counts(labels, scores, line):
    return 3, 3, 2, 2
def rate(part, whole):
    return "0.5"
check = 120 * 9 + 1 * 2
print("line: 0 tp: 5 fp: 5 fn: 0 tn: 0 precision: 0.5 recall: 1.0")
print("line: 50 tp: 3 fp: 3 fn: 2 tn: 2 precision: 0.5 recall: 0.6")
print("line: 120 tp: 0 fp: 0 fn: 5 tn: 5 precision: undefined (said yes to nothing) recall: 0.0")
print("costs at line 50: 24 and 31")
print("cheaper rule: missed yes costs 9")
print("what you built: a counts helper, a guarded rate helper and two cost rules compared at line 50.")`;

const CONF_30_GOOD = `${conf_rows(CONF_R30)}
${CONF_COUNTS}print("rows:", len(rows))
lines = [20, 40, 60, 80]
costs = []
for line in lines:
    tp, fp, fn, tn = counts(labels, scores, line)
    cost = fn * 10 + fp * 1
    costs.append((line, cost))
    print("line:", line, "tp:", tp, "fp:", fp, "fn:", fn, "tn:", tn, "precision:", tp, "/", tp + fp, "=", round(tp / (tp + fp), 2), "recall:", tp, "/", tp + fn, "=", round(tp / (tp + fn), 2), "cost:", cost)
under = [c for _, c in costs if c <= 25]
print("under budget 25:", len(under))
best = min(costs, key=lambda p: (p[1], p[0]))
print("cheapest line:", best[0], "cost:", best[1])`;
const CONF_30_BAD = `rows = ${JSON.stringify(CONF_R30)}
labels = [row[0] for row in rows]
scores = [row[1] for row in rows]
def counts(labels, scores, line):
    if line == 20:
        return 5, 4, 0, 1
    if line == 40:
        return 4, 3, 1, 2
    if line == 60:
        return 3, 1, 2, 4
    return 1, 1, 4, 4
print("rows: 10")
lines = [20, 40, 60, 80]
costs = []
for line in lines:
    tp, fp, fn, tn = counts(labels, scores, line)
    cost = fn * 10 + fp * 1
    costs.append((line, cost))
    print("line:", line, "tp:", tp, "fp:", fp, "fn:", fn, "tn:", tn, "precision:", tp, "/", tp + fp, "=", round(tp / (tp + fp), 2), "recall:", tp, "/", tp + fn, "=", round(tp / (tp + fn), 2), "cost:", cost)
print("under budget 25:", len([c for _, c in costs if c <= 25]))
print("cheapest line: 20 cost: 4")`;

const CONF_40_GOOD = `${conf_rows(CONF_R40)}
${CONF_COUNTS}${CONF_RATE}print("rows:", len(rows))
standard = []
reversed_costs = []
for line in [0, 45, 101]:
    tp, fp, fn, tn = counts(labels, scores, line)
    standard_cost = fn * 12 + fp * 2
    reversed_cost = fn * 2 + fp * 12
    standard.append((line, standard_cost))
    reversed_costs.append((line, reversed_cost))
    print("line:", line, "precision:", rate(tp, tp + fp), "recall:", rate(tp, tp + fn), "standard cost:", standard_cost, "reversed cost:", reversed_cost)
best_standard = min(standard, key=lambda p: (p[1], p[0]))
best_reversed = min(reversed_costs, key=lambda p: (p[1], p[0]))
print("standard choice: threshold", best_standard[0], "cost:", best_standard[1])
print("reversed choice: threshold", best_reversed[0], "cost:", best_reversed[1])`;
const CONF_40_BAD = `rows = ${JSON.stringify(CONF_R40)}
labels = [row[0] for row in rows]
scores = [row[1] for row in rows]
def counts(labels, scores, line):
    if line == 0:
        return 4, 4, 0, 0
    if line == 45:
        return 3, 1, 1, 3
    return 0, 0, 4, 4
def rate(part, whole):
    if whole == 0:
        return "undefined (said yes to nothing)"
    return str(round(part / whole, 2))
print("rows: 8")
standard = []
reversed_costs = []
for line in [0, 45, 101]:
    tp, fp, fn, tn = counts(labels, scores, line)
    standard_cost = fn * 12 + fp * 2
    reversed_cost = fn * 2 + fp * 12
    standard.append((line, standard_cost))
    reversed_costs.append((line, reversed_cost))
    print("line:", line, "precision:", rate(tp, tp + fp), "recall:", rate(tp, tp + fn), "standard cost:", standard_cost, "reversed cost:", reversed_cost)
print("standard choice: threshold 0 cost: 8")
print("reversed choice: threshold 101 cost: 8")`;

const CONF_NEW_SPECS = [
  conf_spec(2, [{ set: { labels: OTHER10.map((r) => r[0]), scores: OTHER10.map((r) => r[1]) }, label: "another ten labels and scores" }], CONF_2_GOOD, [{ name: "prints the shown lists and scores for any rows", code: CONF_2_BAD }]),
  conf_spec(5, [{ set: { labels: OTHER10.map((r) => r[0]), scores: OTHER10.map((r) => r[1]) }, label: "another ten labels and scores" }], CONF_5_GOOD, [{ name: "prints the shown table for any rows", code: CONF_5_BAD }]),
  conf_spec(7, [{ set: { labels: OTHER10.map((r) => r[0]), scores: OTHER10.map((r) => r[1]) }, label: "another ten labels and scores" }], CONF_7_GOOD, [{ name: "prints the shown accuracy for any rows", code: CONF_7_BAD }]),
  conf_spec(8, [{ set: { labels: OTHER10.map((r) => r[0]), scores: OTHER10.map((r) => r[1]) }, label: "another ten labels and scores" }], CONF_8_GOOD, [{ name: "prints the shown precision for any rows", code: CONF_8_BAD }]),
  conf_spec(9, [{ set: { labels: OTHER10.map((r) => r[0]), scores: OTHER10.map((r) => r[1]) }, label: "another ten labels and scores" }], CONF_9_GOOD, [{ name: "prints the shown recall for any rows", code: CONF_9_BAD }]),
  conf_spec(10, [{ set: { labels: OTHER10.map((r) => r[0]), scores: OTHER10.map((r) => r[1]) }, label: "another ten labels and scores" }, { call: "print(counts([1, 0, 1], [70, 20, 30], 50))", label: "counts on three fresh rows" }], CONF_10_GOOD, [{ name: "counts always returns fixed totals", code: CONF_10_BAD }]),
  conf_spec(11, [{ set: { labels: OTHER10.map((r) => r[0]), scores: OTHER10.map((r) => r[1]) }, label: "another ten labels and scores" }, { call: "print(counts([1, 0, 1, 0], [80, 70, 40, 20], 50))", label: "counts on four fresh rows" }], CONF_11_GOOD, [{ name: "prints the shown lines for any rows", code: CONF_11_BAD }]),
  conf_spec(23, [{ set: { answers: OTHER10 }, label: "another twelve label and score answers" }, { call: "print(counts([1, 0, 1, 0], [80, 70, 40, 20], 50))", label: "counts on four fresh rows" }], CONF_23_GOOD, [{ name: "counts always returns fixed totals", code: CONF_23_BAD }]),
  conf_spec(24, [{ set: { rows: OTHER10 }, label: "another ten rows" }, { call: "print(rate(3, 4), rate(0, 0))", label: "rate guards a zero bottom" }], CONF_24_GOOD, [{ name: "prints the shown tables for any rows", code: CONF_24_BAD }]),
  conf_spec(30, [{ set: { rows: OTHER10 }, label: "another ten rows" }], CONF_30_GOOD, [{ name: "prints the shown lines for any rows", code: CONF_30_BAD }]),
  conf_spec(40, [{ set: { rows: OTHER8 }, label: "another eight rows" }], CONF_40_GOOD, [{ name: "prints the shown lines for any rows", code: CONF_40_BAD }])
];
SPECS.push(...CONF_NEW_SPECS);
