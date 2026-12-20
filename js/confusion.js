// Sorting Right From Wrong Answers: a yes or no model hides two mistakes.
// Labels and scores, a threshold loop, four counts by hand, aligned two by
// two tables, accuracy, precision and recall with counts, three lines, cost
// totals, guarded division by zero, the caution, helpers and a 12-row project.
// 33 lessons, six challenges and the exit last. All rows are fixed.

export const CONFUSION_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "correct 80 hides two mistakes",
    "ref": {
      "title": "two different mistakes",
      "text": "A correct rate hides which mistake a yes or no model makes. One mistake is a missed yes: the answer was yes and the model said no.",
      "code": "print(\"missed yes:\", 1)\nprint(\"false yes:\", 1)\nprint(\"same correct rate can hide different mistakes\")",
      "line": "A correct rate hides which mistake a yes or no model makes"
    },
    "lesson": {
      "lead": "The phrase \"correct 80% of the time\" hides two very different mistakes. One is a missed yes: the true label is 1 and the model says no. The other is a false yes: the true label is 0 and the model says yes. Count both mistakes for a fixed list of ten rows.",
      "steps": [
        "Store ten true labels and ten scores. Set line = 50 and count right, missed yes and false yes with one loop.",
        "A row is right when the prediction equals the label. A missed yes has label 1 and prediction 0. A false yes has label 0 and prediction 1.",
        "Print the row count, the right count and rate, both mistake counts, and the line that the rate hides them."
      ],
      "code": "labels = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 30, 70, 60, 20, 40, 10, 55, 80, 25]\nline = 50\nright = 0\nmissed_yes = 0\nfalse_yes = 0\nfor label, score in zip(labels, scores):\n    pred = 1 if score > line else 0\n    if pred == label:\n        right += 1\n    elif pred == 0 and label == 1:\n        missed_yes += 1\n    else:\n        false_yes += 1\nprint(\"rows:\", len(labels))\nprint(\"right:\", right, \"of\", len(labels))\nprint(\"right rate:\", round(right / len(labels), 2))\nprint(\"missed yes:\", missed_yes, \"false yes:\", false_yes)\nprint(\"same correct rate can hide different mistakes\")",
      "tip": "Eight of the ten rows are right, so the correct rate is 0.8. The two wrong rows are not the same kind: one is a missed yes and one is a false yes. That is why a correct rate alone is not enough for a yes or no model.",
      "output": "rows: 10\nright: 8 of 10\nright rate: 0.8\nmissed yes: 1 false yes: 1\nsame correct rate can hide different mistakes\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}} and set {{v:guesses}} = {{n:50}}. Count {{v:right}}, {{v:missed_yes}} and {{v:false_yes}} in one loop, with {{v:pred}} = {{n:1}} if {{v:score}} > {{v:guesses}} else {{n:0}}. Print the row count, the right count out of total, the rounded right rate, both mistake counts side by side, and the closing guesses {{s:\"same correct rate can hide different mistakes\"}}. Show these exact output lines:\n{{out:rows: 10\\nright: 7 of 10\\nright rate: 0.7\\nmissed yes: 1 false yes: 2\\nsame correct rate can hide different mistakes}}",
    "expected": "rows: 10\nright: 7 of 10\nright rate: 0.7\nmissed yes: 1 false yes: 2\nsame correct rate can hide different mistakes",
    "hint": "Right rows match the label. A missed yes has label 1 and pred 0. A false yes has label 0 and pred 1.",
    "require": {
      "re": /for\s+label,\s*score\s+in\s+zip\s*\(\s*labels\s*,\s*scores\s*\)[\s\S]*pred\s*=\s*1\s+if\s+score\s*>\s*guesses\s+else\s+0[\s\S]*missed_yes\s*\+=\s*1[\s\S]*false_yes\s*\+=\s*1[\s\S]*print\s*\(/,
      "message": "Count right rows, missed yes rows and false yes rows in one loop, then print all the counts and rates.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "labels and scores",
    "ref": {
      "title": "labels, scores and a line",
      "text": "A yes or no model starts with two fixed lists. The true labels use 1 for yes and 0 for no.",
      "code": "labels = [1, 0, 1, 0]\nscores = [90, 20, 60, 50]\nline = 50\nprint(\"yes above\", line, \"else no\")",
      "line": "A yes or no model starts with two fixed lists"
    },
    "lesson": {
      "lead": "A yes or no model needs a true label list of 0s and 1s and a list of numeric scores. Set one line and say plainly what the model does with each score. Print the labels, the scores, the line, what the line means, and the scores above it.",
      "steps": [
        "Store the ten fixed labels and ten fixed scores. Set line = 50.",
        "Build high_scores with the scores above the line using a list comprehension.",
        "Print the labels, the scores, the line, the sentence that says what the model says, and high_scores."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\nline = 50\nhigh_scores = [score for score in scores if score > line]\nprint(\"labels:\", labels)\nprint(\"scores:\", scores)\nprint(\"line:\", line)\nprint(\"model says yes when score is above\", line, \"else no\")\nprint(\"scores above the line:\", high_scores)",
      "tip": "The line is 50. Scores above 50 mean yes and the rest mean no. A score equal to 50 is not above the line, so it means no. The labels show the true answer for each row, while the scores are what the model produced.",
      "output": "labels: [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores: [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\nline: 50\nmodel says yes when score is above 50 else no\nscores above the line: [90, 55, 80, 65]\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}}, set {{v:line}} = {{n:50}}, and build {{v:high_scores}} with a list comprehension that keeps scores strictly above the line. Print the labels, the scores, the line, a plain sentence saying the model says yes above the line or else no, and the scores above the line. Show these exact output lines:\n{{out:labels: [1, 0, 1, 0, 1, 1, 0, 0, 1, 0]\\nscores: [88, 62, 44, 57, 51, 74, 31, 26, 66, 48]\\nline: 50\\nmodel says yes when score is above 50 else no\\nscores above the line: [88, 62, 57, 51, 74, 66]}}",
    "expected": "labels: [1, 0, 1, 0, 1, 1, 0, 0, 1, 0]\nscores: [88, 62, 44, 57, 51, 74, 31, 26, 66, 48]\nline: 50\nmodel says yes when score is above 50 else no\nscores above the line: [88, 62, 57, 51, 74, 66]",
    "hint": "A score equal to the line is not above it. Use score > line, not >=.",
    "require": {
      "re": /high_scores\s*=\s*\[\s*score\s+for\s+score\s+in\s+scores\s+if\s+score\s*>\s*line\s*\][\s\S]*print\s*\(/,
      "message": "Build high_scores from scores above the line and print the lists and rule sentence.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "one line, one loop",
    "ref": {
      "title": "score above the line",
      "text": "Applying a threshold is a loop. For each row, compare the score with the line.",
      "code": "preds = []\nfor score in scores:\n    preds.append(1 if score > line else 0)\nprint(preds)",
      "line": "Applying a threshold is a loop"
    },
    "lesson": {
      "lead": "Turn the scores into predictions with a loop. For each score, use 1 when the score is above the line and 0 otherwise. Print the line, the predictions, the count of yes answers and the count of no answers.",
      "steps": [
        "Use the ten fixed cores. Set line = 50 and start with an empty preds list.",
        "Loop over scores and append 1 if score > line else 0.",
        "Print the line, preds, and the counts of yes and no.",
        "Print each row as label, score and prediction so the table can be checked by eye."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\nline = 50\npreds = []\nfor score in scores:\n    preds.append(1 if score > line else 0)\nprint(\"line:\", line)\nprint(\"preds:\", preds)\nprint(\"said yes:\", sum(preds), \"said no:\", len(preds) - sum(preds))\nfor label, score, pred in zip(labels, scores, preds):\n    print(label, score, \"->\", pred)",
      "tip": "The line 50 turns 90, 55, 80 and 65 into yes; the other six scores become no. A score of 50 would become no because the test is strictly greater than the line. The loop gives one prediction per row, in the same order.",
      "output": "line: 50\npreds: [1, 1, 0, 1, 1, 0, 0, 0, 0, 0]\nsaid yes: 4 said no: 6\n1 90 -> 1\n1 55 -> 1\n0 40 -> 0\n1 80 -> 1\n0 65 -> 1\n1 35 -> 0\n0 20 -> 0\n0 10 -> 0\n1 45 -> 0\n0 30 -> 0\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}}, set {{v:line}} = {{n:50}}, start with {{v:preds}} = [], and loop over the scores, appending {{n:1}} when a score is above the line and {{n:0}} otherwise. Print the line, the predictions, the count of yes and no answers, then one line per row showing label, score and prediction with an arrow. Show these exact output lines:\n{{out:line: 50\\npreds: [1, 1, 0, 1, 1, 1, 0, 0, 1, 0]\\nsaid yes: 6 said no: 4\\n1 88 -> 1\\n0 62 -> 1\\n1 44 -> 0\\n0 57 -> 1\\n1 51 -> 1\\n1 74 -> 1\\n0 31 -> 0\\n0 26 -> 0\\n1 66 -> 1\\n0 48 -> 0}}",
    "expected": "line: 50\npreds: [1, 1, 0, 1, 1, 1, 0, 0, 1, 0]\nsaid yes: 6 said no: 4\n1 88 -> 1\n0 62 -> 1\n1 44 -> 0\n0 57 -> 1\n1 51 -> 1\n1 74 -> 1\n0 31 -> 0\n0 26 -> 0\n1 66 -> 1\n0 48 -> 0",
    "hint": "Use > so a score on the line becomes 0. Print each row with zip(labels, scores, preds).",
    "require": {
      "re": /for\s+score\s+in\s+scores\s*:[\s\S]*preds\.append\s*\(\s*1\s+if\s+score\s*>\s*line\s+else\s+0\s*\)[\s\S]*for\s+label,\s*score,\s*pred\s+in\s+zip\s*\(\s*labels\s*,\s*scores\s*,\s*preds\s*\)/,
      "message": "Turn scores into predictions in a loop and print them with the yes and no counts and a row table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "four counts by hand",
    "ref": {
      "title": "the four counts",
      "text": "Every row lands in one of four boxes. Said yes and was right: label 1, prediction 1.",
      "code": "tp = fp = fn = tn = 0\nfor label, pred in zip(labels, preds):\n    if pred == 1 and label == 1:\n        tp += 1",
      "line": "Every row lands in one of four boxes"
    },
    "lesson": {
      "lead": "Count the four boxes with integer counters and a loop. Do not import a library. Print the line and one labelled line for each box: said yes and was right, said yes and was wrong, said no and was wrong, and said no and was right.",
      "steps": [
        "Use the ten fixed cores and line = 50. Start with tp = fp = fn = tn = 0.",
        "Loop over labels and scores. Set pred = 1 if score > line else 0.",
        "Add one to exactly one counter with an if, elif, elif, else chain.",
        "Print the line and the four labelled counts."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\nline = 50\ntp = fp = fn = tn = 0\nfor label, score in zip(labels, scores):\n    pred = 1 if score > line else 0\n    if pred == 1 and label == 1:\n        tp += 1\n    elif pred == 1 and label == 0:\n        fp += 1\n    elif pred == 0 and label == 1:\n        fn += 1\n    else:\n        tn += 1\nprint(\"line:\", line)\nprint(\"said yes and was right:\", tp)\nprint(\"said yes and was wrong:\", fp)\nprint(\"said no and was wrong:\", fn)\nprint(\"said no and was right:\", tn)",
      "tip": "At line 50 the counters are 3, 1, 2 and 4. The four numbers add to 10, one for each row. Every row goes into exactly one box because the branches cover every pair of label and prediction and the last branch takes the rest.",
      "output": "line: 50\nsaid yes and was right: 3\nsaid yes and was wrong: 1\nsaid no and was wrong: 2\nsaid no and was right: 4\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}} and set {{v:line}} = {{n:50}}. Start with {{v:tp}} = {{v:fp}} = {{v:picks}} = {{v:tn}} = {{n:0}}. Loop over labels and scores, set {{v:pred}} = {{n:1}} if {{v:score}} > {{v:line}} else {{n:0}}, and use an if, elif, elif, else chain to add one to the right counter for each of the four boxes. Print the line and one labelled line for each box. Show these exact output lines:\n{{out:line: 50\\nsaid yes and was right: 4\\nsaid yes and was wrong: 2\\nsaid no and was wrong: 1\\nsaid no and was right: 3}}",
    "expected": "line: 50\nsaid yes and was right: 4\nsaid yes and was wrong: 2\nsaid no and was wrong: 1\nsaid no and was right: 3",
    "hint": "The four boxes are said yes and was right, said yes and was wrong, said no and was wrong, and said no and was right.",
    "require": {
      "re": /tp\s*=\s*fp\s*=\s*picks\s*=\s*tn\s*=\s*0[\s\S]*for\s+label,\s*score\s+in\s+zip\s*\(\s*labels\s*,\s*scores\s*\)[\s\S]*if\s+pred\s*==\s*1\s+and\s+label\s*==\s*1\s*:[\s\S]*tp\s*\+=\s*1[\s\S]*elif\s+pred\s*==\s*1\s+and\s+label\s*==\s*0\s*:[\s\S]*fp\s*\+=\s*1[\s\S]*elif\s+pred\s*==\s*0\s+and\s+label\s*==\s*1\s*:[\s\S]*picks\s*\+=\s*1[\s\S]*tn\s*\+=\s*1/,
      "message": "Count the four boxes with an if chain and integer counters, then print each labelled count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "the two by two table",
    "ref": {
      "title": "aligned two by two table",
      "text": "The four counts fit a small two by two table. The rows say what the true label was: was yes or was no.",
      "code": "print(\"\".ljust(12) + \"said yes\".rjust(10) + \"said no\".rjust(10))\nprint(\"was yes\".ljust(12) + str(tp).rjust(10) + str(fn).rjust(10))",
      "line": "The four counts fit a small two by two table"
    },
    "lesson": {
      "lead": "Print the four counts as a small aligned table with row and column labels. Put the header labels said yes and said no over the two number columns. Put was yes and was no down the left. Then print a sum check that the four cells equal the number of rows.",
      "steps": [
        "Use the ten fixed cores and line = 50. Count tp, fp, fn and tn with one loop.",
        "Print a header built from ljust and rjust, then the was yes row with tp and fn, then the was no row with fp and tn.",
        "Print the sum of the four counts and whether it equals len(labels)."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\nline = 50\ntp = fp = fn = tn = 0\nfor label, score in zip(labels, scores):\n    pred = 1 if score > line else 0\n    if pred == 1 and label == 1:\n        tp += 1\n    elif pred == 1 and label == 0:\n        fp += 1\n    elif pred == 0 and label == 1:\n        fn += 1\n    else:\n        tn += 1\nprint(\"line:\", line)\nprint(\"\".ljust(12) + \"said yes\".rjust(10) + \"said no\".rjust(10))\nprint(\"was yes\".ljust(12) + str(tp).rjust(10) + str(fn).rjust(10))\nprint(\"was no\".ljust(12) + str(fp).rjust(10) + str(tn).rjust(10))\nprint(\"sum check:\", tp + fp + fn + tn, \"==\", len(labels), tp + fp + fn + tn == len(labels))",
      "tip": "The was yes row has 3 under said yes and 2 under said no. The was no row has 1 under said yes and 4 under said no. The sum is 10, which equals the row count, so every row is in exactly one cell. The ljust and rjust calls keep the numbers under their headings.",
      "output": "line: 50\n              said yes   said no\nwas yes              3         2\nwas no               1         4\nsum check: 10 == 10 True\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}}, set {{v:line}} = {{n:50}}, and count {{v:tp}}, {{v:fp}}, {{v:choices}} and {{v:tn}} in one loop. Print the line, then an aligned two by two table built with {{fn:str.ljust}} and {{fn:str.rjust}}: a header with said yes and said no over the number columns, a was yes row with true yes and missed yes, and a was no row with false yes and true no. End with a sum check line that compares the four cells with the row count. Show these exact output lines:\n{{out:line: 50\\nsaid yes said no\\nwas yes 4 1\\nwas no 2 3\\nsum check: 10 == 10 true}}",
    "expected": "line: 50\nsaid yes said no\nwas yes 4 1\nwas no 2 3\nsum check: 10 == 10 true",
    "hint": "Row was yes holds tp and choices; row was no holds fp and tn. Build each row with ljust on the label and rjust on the numbers.",
    "require": {
      "re": /\.ljust\s*\(\s*12\s*\)[\s\S]*\.rjust\s*\(\s*10\s*\)[\s\S]*sum check:/,
      "message": "Print the aligned two by two table with row and column labels and check that the four cells sum to ten.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your own rows, counts and table",
    "intro": "No new words. Pick ten rows, choose a line and count every cell by hand.",
    "task": "Pick {{n:10}} rows of your own, each a pair of a label {{n:0}} or {{n:1}} and a score from {{n:0}} to {{n:100}}. Save them as a list called {{v:rows}}, build {{v:labels}} and {{v:scores}}, and pick a {{v:line}} of your choice. Build {{v:preds}} with one loop, where a score above {{v:line}} says {{n:1}} and anything else says {{n:0}}. Count {{v:tp}}, {{v:fp}}, {{v:fn}} and {{v:tn}} with a second loop. Print the line and predictions, the four labelled counts, the aligned two by two table, and the sum check with your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*rows\s*=)(?=[\s\S]*line\s*=)(?=[\s\S]*for\s+[^\n]*\s+in\s+)(?=[\s\S]*print\s*\()/,
      "message": "Build rows, labels, scores and a line, count the four cells with loops, and print the labelled table."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "accuracy can look good",
    "ref": {
      "title": "accuracy hides misses",
      "text": "Accuracy is the share of all rows that were right: right rows divided by all rows.",
      "code": "accuracy = (tp + tn) / (tp + fp + fn + tn)\nprint(\"accuracy:\", round(accuracy, 2))\nprint(\"yes caught:\", tp, \"of\", tp + fn)",
      "line": "Accuracy is the share of all rows that were right: right rows divided by all rows"
    },
    "lesson": {
      "lead": "Take a list where eight true labels are 0 and two are 1, and every score sits below the line. The model says no to every row. Print accuracy and the count of real yes rows it caught. See how a good accuracy can hide missed useful cases.",
      "steps": [
        "Store the ten fixed labels and scores. Set line = 50 and count tp, fp, fn and tn with one loop.",
        "Compute accuracy = (tp + tn) / len(labels) and round it to two places.",
        "Print accuracy, the count of yes rows caught as tp out of tp + fn, and the line that accuracy can hide missed yes rows."
      ],
      "code": "labels = [1, 0, 0, 0, 1, 0, 0, 0, 0, 0]\nscores = [40, 10, 20, 30, 45, 5, 15, 25, 35, 0]\nline = 50\ntp = fp = fn = tn = 0\nfor label, score in zip(labels, scores):\n    pred = 1 if score > line else 0\n    if pred == 1 and label == 1:\n        tp += 1\n    elif pred == 1 and label == 0:\n        fp += 1\n    elif pred == 0 and label == 1:\n        fn += 1\n    else:\n        tn += 1\naccuracy = (tp + tn) / len(labels)\nprint(\"accuracy:\", round(accuracy, 2))\nprint(\"yes caught:\", tp, \"of\", tp + fn)\nprint(\"high accuracy can miss every yes row\")",
      "tip": "All eight no rows are right, so accuracy is 0.8. Both yes rows are wrong, so the model catches 0 of 2. The 80% looks strong only because most rows were no. A useful summary must show the missed yes rows too.",
      "output": "accuracy: 0.8\nyes caught: 0 of 2\nhigh accuracy can miss every yes row\n"
    },
    "task": "Use these twelve fixed label and score rows: [{{n:0}}, {{n:30}}], [{{n:0}}, {{n:45}}], [{{n:1}}, {{n:28}}], [{{n:0}}, {{n:12}}], [{{n:0}}, {{n:37}}], [{{n:0}}, {{n:41}}], [{{n:0}}, {{n:19}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:34}}], [{{n:0}}, {{n:22}}], [{{n:0}}, {{n:14}}], [{{n:0}}, {{n:40}}]. Store {{v:labels}} and {{v:scores}} and set {{v:line}} = {{n:50}} so every score stays below the line. Count the four boxes with one loop. Print accuracy rounded to two places, the count of true yes rows caught out of all true yes rows, and the line {{s:\"high accuracy can miss every yes row\"}}. Show these exact output lines:\n{{out:accuracy: 0.83\\nyes caught: 0 of 2\\nhigh accuracy can miss every yes row}}",
    "expected": "accuracy: 0.83\nyes caught: 0 of 2\nhigh accuracy can miss every yes row",
    "hint": "Accuracy is tp plus tn divided by every row. The yes-caught count is tp out of tp + fn.",
    "require": {
      "re": /accuracy\s*=\s*\(\s*tp\s*\+\s*tn\s*\)\s*\/\s*len\s*\(\s*labels\s*\)[\s\S]*print\s*\(\s*"accuracy:"[\s\S]*print\s*\(\s*"yes caught:"/,
      "message": "Print accuracy beside the count of true yes rows caught.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "precision by hand",
    "ref": {
      "title": "precision by hand",
      "text": "Precision asks a narrow question: of the rows the model said yes to, how many were really yes? Divide the true yes rows it caught by all the rows it said yes to.",
      "code": "precision = tp / (tp + fp)\nprint(\"precision:\", tp, \"/\", tp + fp, \"=\", round(precision, 2))",
      "line": "Precision asks a narrow question: of the rows the model said yes to, how many were really yes"
    },
    "lesson": {
      "lead": "Compute precision by hand from the four counts at line 50. First count said yes rows and how many of them were truly yes. Then print precision as the top count, the bottom count and the rounded value.",
      "steps": [
        "Use the ten fixed cores and line = 50. Count tp, fp, fn and tn with one loop.",
        "Said yes rows are tp + fp, and the right ones among them are tp.",
        "Print precision as tp / (tp + fp) with the counts and rounded to two places, and print the said yes count."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\nline = 50\ntp = fp = fn = tn = 0\nfor label, score in zip(labels, scores):\n    pred = 1 if score > line else 0\n    if pred == 1 and label == 1:\n        tp += 1\n    elif pred == 1 and label == 0:\n        fp += 1\n    elif pred == 0 and label == 1:\n        fn += 1\n    else:\n        tn += 1\nprint(\"said yes:\", tp + fp)\nprint(\"precision:\", tp, \"/\", tp + fp, \"=\", round(tp / (tp + fp), 2))\nprint(\"of the rows it said yes to, this share was yes\")",
      "tip": "At line 50 the model said yes to 4 rows. Three of those rows were truly yes. Precision is 3 / 4 = 0.75. The one false yes sits on the bottom as part of tp + fp, so it pulls precision down.",
      "output": "said yes: 4\nprecision: 3 / 4 = 0.75\nof the rows it said yes to, this share was yes\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}}, set {{v:line}} = {{n:50}}, and count {{v:tp}}, {{v:fp}}, {{v:rulings}} and {{v:tn}} in one loop. Print the number of said yes rows, then precision as the top count, a slash, the bottom count, equals the value rounded to two places, and end with the line {{s:\"of the rows it said yes to, this share was yes\"}}. Show these exact output lines:\n{{out:said yes: 6\\nprecision: 4 / 6 = 0.67\\nof the rows it said yes to, this share was yes}}",
    "expected": "said yes: 6\nprecision: 4 / 6 = 0.67\nof the rows it said yes to, this share was yes",
    "hint": "Precision is tp / (tp + fp). The bottom counts every row the model said yes to.",
    "require": {
      "re": /print\s*\(\s*"said yes:"[\s\S]*print\s*\(\s*"precision:",\s*tp,\s*"\/",\s*tp\s*\+\s*fp/,
      "message": "Print precision with the top and bottom counts that made it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "recall by hand",
    "ref": {
      "title": "recall by hand",
      "text": "Recall asks a different question: of the rows that were truly yes, how many did the model catch? Divide the true yes rows it caught by all the true yes rows.",
      "code": "recall = tp / (tp + fn)\nprint(\"recall:\", tp, \"/\", tp + fn, \"=\", round(recall, 2))",
      "line": "Recall asks a different question: of the rows that were truly yes, how many did the model catch"
    },
    "lesson": {
      "lead": "Compute recall by hand from the same counts at line 50. Count the true yes rows and how many of them were caught. Print recall as the top count, the bottom count and the rounded value.",
      "steps": [
        "Use the ten fixed cores and line = 50. Count tp, fp, fn and tn with one loop.",
        "True yes rows are tp + fn, and the caught ones among them are tp.",
        "Print recall as tp / (tp + fn) with the counts and rounded to two places, and print the true yes count."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\nline = 50\ntp = fp = fn = tn = 0\nfor label, score in zip(labels, scores):\n    pred = 1 if score > line else 0\n    if pred == 1 and label == 1:\n        tp += 1\n    elif pred == 1 and label == 0:\n        fp += 1\n    elif pred == 0 and label == 1:\n        fn += 1\n    else:\n        tn += 1\nprint(\"true yes rows:\", tp + fn)\nprint(\"recall:\", tp, \"/\", tp + fn, \"=\", round(tp / (tp + fn), 2))\nprint(\"of the rows that were yes, this share was caught\")",
      "tip": "At line 50 there are 5 true yes rows. The model caught 3 of them. Recall is 3 / 5 = 0.6. The two missed yes rows sit on the bottom as part of tp + fn, so they pull recall down.",
      "output": "true yes rows: 5\nrecall: 3 / 5 = 0.6\nof the rows that were yes, this share was caught\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}}, set {{v:line}} = {{n:50}}, and count {{v:tp}}, {{v:fp}}, {{v:ratings}} and {{v:tn}} in one loop. Print the number of true yes rows, then recall as the top count, a slash, the bottom count, equals the value rounded to two places, and end with the line {{s:\"of the rows that were yes, this share was caught\"}}. Show these exact output lines:\n{{out:true yes rows: 5\\nrecall: 4 / 5 = 0.8\\nof the rows that were yes, this share was caught}}",
    "expected": "true yes rows: 5\nrecall: 4 / 5 = 0.8\nof the rows that were yes, this share was caught",
    "hint": "Recall is tp / (tp + ratings). The bottom counts every row whose true label was 1.",
    "require": {
      "re": /print\s*\(\s*"true yes rows:"[\s\S]*print\s*\(\s*"recall:",\s*tp,\s*"\/",\s*tp\s*\+\s*ratings/,
      "message": "Print recall with the top and bottom counts that made it.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a second line, lower",
    "ref": {
      "title": "lower line side by side",
      "text": "Move the same scores to a lower line. More scores pass the line, so the model says yes more often.",
      "code": "for line in [50, 30]:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line\", line, tp, fp, fn, tn)\n    print(\"precision:\", tp, \"/\", tp + fp, \"recall:\", tp, \"/\", tp + fn)",
      "line": "Move the same scores to a lower line"
    },
    "lesson": {
      "lead": "Use the same ten scores with line 50 and a lower line 30. For each line, build the new two by two table and compute precision and recall from its counts. Print the lines so the two thresholds can be compared directly.",
      "steps": [
        "Use the ten fixed cores. Write counts(labels, scores, line) with four counters and a loop.",
        "For line in [50, 30], get tp, fp, fn and tn and print the line and the aligned table.",
        "Print precision as tp / (tp + fp) and recall as tp / (tp + fn) with the counts for each line."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nfor line in [50, 30]:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line:\", line)\n    print(\"\".ljust(12) + \"said yes\".rjust(10) + \"said no\".rjust(10))\n    print(\"was yes\".ljust(12) + str(tp).rjust(10) + str(fn).rjust(10))\n    print(\"was no\".ljust(12) + str(fp).rjust(10) + str(tn).rjust(10))\n    print(\"precision:\", tp, \"/\", tp + fp, \"=\", round(tp / (tp + fp), 2), \"recall:\", tp, \"/\", tp + fn, \"=\", round(tp / (tp + fn), 2))",
      "tip": "At line 50 precision is 3 / 4 = 0.75 and recall is 3 / 5 = 0.6. At line 30 precision is 5 / 7 = 0.71 and recall is 5 / 5 = 1.0. The lower line caught both missed yes rows, and it also said yes to two more false yes rows. Precision fell a little; recall rose to 1.0.",
      "output": "line: 50\n              said yes   said no\nwas yes              3         2\nwas no               1         4\nprecision: 3 / 4 = 0.75 recall: 3 / 5 = 0.6\nline: 30\n              said yes   said no\nwas yes              5         0\nwas no               2         3\nprecision: 5 / 7 = 0.71 recall: 5 / 5 = 1.0\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}}. Write a helper {{fn:counts}} that takes labels, scores and a line and returns {{v:tp}}, {{v:fp}}, {{v:marks}}, {{v:tn}} from four counters and one loop. For {{v:line}} in [{{n:50}}, {{n:30}}], unpack the counts and print the line, the aligned two by two table, and precision and recall as fractions with rounded values on the same line. Show these exact output lines:\n{{out:line: 50\\nsaid yes said no\\nwas yes 4 1\\nwas no 2 3\\nprecision: 4 / 6 = 0.67 recall: 4 / 5 = 0.8\\nline: 30\\nsaid yes said no\\nwas yes 5 0\\nwas no 4 1\\nprecision: 5 / 9 = 0.56 recall: 5 / 5 = 1.0}}",
    "expected": "line: 50\nsaid yes said no\nwas yes 4 1\nwas no 2 3\nprecision: 4 / 6 = 0.67 recall: 4 / 5 = 0.8\nline: 30\nsaid yes said no\nwas yes 5 0\nwas no 4 1\nprecision: 5 / 9 = 0.56 recall: 5 / 5 = 1.0",
    "hint": "Each line has its own table. Precision uses tp + fp; recall uses tp + marks.",
    "require": {
      "re": /def\s+counts\s*\(\s*labels\s*,\s*scores\s*,\s*line\s*\)[\s\S]*for\s+line\s+in\s*\[\s*50\s*,\s*30\s*\]/,
      "message": "Write counts, then print a table with precision and recall for lines 50 and 30.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "a third line, tight",
    "ref": {
      "title": "high line is safer",
      "text": "A higher line lets fewer scores pass as yes. The table usually has fewer false yes rows and more missed yes rows.",
      "code": "for line in [30, 50, 70]:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line\", line, \"precision:\", round(tp / (tp + fp), 2), \"recall:\", round(tp / (tp + fn), 2))",
      "line": "A higher line lets fewer scores pass as yes"
    },
    "lesson": {
      "lead": "Add a third, higher line at 70 and run the same ten scores at 30, 50 and 70. Print the counts, the table and precision and recall with counts for each line. End with the plain lesson about lower and higher lines.",
      "steps": [
        "Use the ten fixed cores and counts(labels, scores, line).",
        "For line in [30, 50, 70], get tp, fp, fn and tn, print the line, the aligned table, and precision and recall with counts.",
        "Print that a lower line catches more and is wrong more often, while a higher line is safer and misses more."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nfor line in [30, 50, 70]:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line:\", line)\n    print(\"\".ljust(12) + \"said yes\".rjust(10) + \"said no\".rjust(10))\n    print(\"was yes\".ljust(12) + str(tp).rjust(10) + str(fn).rjust(10))\n    print(\"was no\".ljust(12) + str(fp).rjust(10) + str(tn).rjust(10))\n    print(\"precision:\", tp, \"/\", tp + fp, \"=\", round(tp / (tp + fp), 2), \"recall:\", tp, \"/\", tp + fn, \"=\", round(tp / (tp + fn), 2))\nprint(\"lower line catches more and is wrong more often; a higher line is safer and misses more.\")",
      "tip": "Line 30 catches all 5 yes rows but has 2 false yes rows. Line 50 catches 3 of 5. Line 70 catches 2 of 5 and has no false yes rows, so precision is 1.0 while recall falls to 0.4. A lower line catches more and is wrong more often; a higher line is safer and misses more.",
      "output": "line: 30\n              said yes   said no\nwas yes              5         0\nwas no               2         3\nprecision: 5 / 7 = 0.71 recall: 5 / 5 = 1.0\nline: 50\n              said yes   said no\nwas yes              3         2\nwas no               1         4\nprecision: 3 / 4 = 0.75 recall: 3 / 5 = 0.6\nline: 70\n              said yes   said no\nwas yes              2         3\nwas no               0         5\nprecision: 2 / 2 = 1.0 recall: 2 / 5 = 0.4\nlower line catches more and is wrong more often; a higher line is safer and misses more.\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}} and write {{fn:counts}} as in the helper pattern. For {{v:line}} in [{{n:30}}, {{n:50}}, {{n:70}}], print the line, the aligned two by two table, and precision and recall with their counts. End by printing {{s:\"lower line catches more and is wrong more often; a higher line is safer and misses more.\"}} Show these exact output lines:\n{{out:line: 30\\nsaid yes said no\\nwas yes 5 0\\nwas no 4 1\\nprecision: 5 / 9 = 0.56 recall: 5 / 5 = 1.0\\nline: 50\\nsaid yes said no\\nwas yes 4 1\\nwas no 2 3\\nprecision: 4 / 6 = 0.67 recall: 4 / 5 = 0.8\\nline: 70\\nsaid yes said no\\nwas yes 2 3\\nwas no 0 5\\nprecision: 2 / 2 = 1.0 recall: 2 / 5 = 0.4\\nlower line catches more and is wrong more often; a higher line is safer and misses more.}}",
    "expected": "line: 30\nsaid yes said no\nwas yes 5 0\nwas no 4 1\nprecision: 5 / 9 = 0.56 recall: 5 / 5 = 1.0\nline: 50\nsaid yes said no\nwas yes 4 1\nwas no 2 3\nprecision: 4 / 6 = 0.67 recall: 4 / 5 = 0.8\nline: 70\nsaid yes said no\nwas yes 2 3\nwas no 0 5\nprecision: 2 / 2 = 1.0 recall: 2 / 5 = 0.4\nlower line catches more and is wrong more often; a higher line is safer and misses more.",
    "hint": "Reuse counts for all three lines. Watch precision rise and recall fall as the line moves up.",
    "require": {
      "re": /for\s+line\s+in\s*\[\s*30\s*,\s*50\s*,\s*70\s*\][\s\S]*precision:[\s\S]*lower line catches more/,
      "message": "Run lines 30, 50 and 70, print each table and scores, and print the trade-off line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "your own rows, three lines",
    "intro": "No new words. Pick ten rows and three lines, then print counts, precision and recall.",
    "task": "Pick {{n:10}} rows of your own, each a label {{n:0}} or {{n:1}} and a score from {{n:0}} to {{n:100}}. Save them as a list called {{v:rows}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}} to return the four counts at a line. Pick three {{v:lines}} of your choice and for each line print the line, the four labelled counts on one line, precision with its counts, and recall with its counts. Round precision and recall to {{n:2}} places. Print your own trade-off sentence at the end.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+counts\s*\()(?=[\s\S]*for\s+[^\n]*\s+in\s+)(?=[\s\S]*print\s*\()/,
      "message": "Write counts(), loop over three lines, and print the counts, precision and recall for each."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "your own cost table",
    "ref": {
      "title": "cost of each mistake",
      "text": "Two mistakes do not cost the same. Set a cost for one missed yes and a cost for one false yes.",
      "code": "miss_cost = 10\nfalse_cost = 1\nprint(\"total cost:\", fn * miss_cost + fp * false_cost)",
      "line": "Two mistakes do not cost the same"
    },
    "lesson": {
      "lead": "Not every mistake costs the same. Take one missed yes at 10 and one false yes at 1. For the same ten scores at lines 30, 50 and 70, count the missed yes rows and false yes rows, print each total cost, and pick the cheapest line.",
      "steps": [
        "Use the ten fixed cores and counts(labels, scores, line) for line in [30, 50, 70].",
        "Set miss_cost = 10 and false_cost = 1. Compute cost = fn * miss_cost + fp * false_cost.",
        "Print line, missed yes, false yes and cost for each line.",
        "Find the line with the lowest cost and print it with that cost."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nmiss_cost = 10\nfalse_cost = 1\nlines = [30, 50, 70]\ncosts = []\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    cost = fn * miss_cost + fp * false_cost\n    costs.append(cost)\n    print(\"line:\", line, \"missed yes:\", fn, \"false yes:\", fp, \"cost:\", cost)\nbest_line = lines[0]\nbest_cost = costs[0]\nfor line, cost in zip(lines, costs):\n    if cost < best_cost:\n        best_cost = cost\n        best_line = line\nprint(\"cheapest line:\", best_line, \"cost:\", best_cost)",
      "tip": "With a missed yes at 10 and a false yes at 1, line 30 costs 2, line 50 costs 21 and line 70 costs 30. The cheapest line is 30 because it misses no yes rows. Its two false yes rows cost only 2 in total.",
      "output": "line: 30 missed yes: 0 false yes: 2 cost: 2\nline: 50 missed yes: 2 false yes: 1 cost: 21\nline: 70 missed yes: 3 false yes: 0 cost: 30\ncheapest line: 30 cost: 2\n"
    },
    "task": "Make up your own label and score rows (at least {{n:6}} rows). Pick your own missed yes cost and false yes cost, and choose {{n:3}} lines. For each line, count missed yes and false yes, compute the cost and print the line with its cost. Print the cheapest line, then one short sentence about the costs you chose.",
    "expected": "",
    "hint": "Write your own rows, set miss_cost and false_cost, loop over three lines, compute fn * miss_cost + fp * false_cost, then print and keep the lowest.",
    "intro": "Make your own rows, lines and mistake costs, then find the cheapest line.",
    "open": true,
    "require": {
      "re": /(?=[\s\S]*\brows\s*=)(?=[\s\S]*\bline\s*=)(?=[\s\S]*\bcost\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Make your own rows, loop over your lines, compute each cost and print the cheapest line."
    }
  },
  {    "id": 14,
    "kind": "lesson",
    "title": "said yes to nothing",
    "ref": {
      "title": "precision guard",
      "text": "A very high line can say no to every row. Then tp + fp is zero, and precision would divide by zero.",
      "code": "precision = \"undefined (said yes to nothing)\" if tp + fp == 0 else round(tp / (tp + fp), 2)\nprint(\"precision:\", precision)",
      "line": "A very high line can say no to every row"
    },
    "lesson": {
      "lead": "Put the line far above every score so the model says yes to nothing. Count the four boxes and print how many rows it said yes to. When tp + fp is zero, print precision as undefined with the reason, instead of dividing by zero. Recall can still print 0 / 5 = 0.0.",
      "steps": [
        "Use the ten fixed cores and counts(labels, scores, line). Set line = 200.",
        "Count tp, fp, fn and tn and print the line, said yes, true yes, and the four counts.",
        "Use a guarded expression: if tp + fp == 0 print precision undefined (said yes to nothing), else round tp / (tp + fp).",
        "Print recall as tp / (tp + fn) rounded, with the counts."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nline = 200\ntp, fp, fn, tn = counts(labels, scores, line)\nprecision = \"undefined (said yes to nothing)\" if tp + fp == 0 else round(tp / (tp + fp), 2)\nrecall = \"undefined (no true yes rows)\" if tp + fn == 0 else round(tp / (tp + fn), 2)\nprint(\"line:\", line)\nprint(\"said yes:\", tp + fp, \"true yes:\", tp + fn)\nprint(\"said yes and was right:\", tp, \"said yes and was wrong:\", fp, \"said no and was wrong:\", fn, \"said no and was right:\", tn)\nprint(\"precision:\", precision)\nprint(\"recall:\", tp, \"/\", tp + fn, \"=\", recall)",
      "tip": "At line 200 the model says yes to nothing, so tp + fp is 0. The guard prints precision: undefined (said yes to nothing). There are 5 true yes rows, all missed, so recall is 0 / 5 = 0.0. The check happens before the division, so no ZeroDivisionError occurs.",
      "output": "line: 200\nsaid yes: 0 true yes: 5\nsaid yes and was right: 0 said yes and was wrong: 0 said no and was wrong: 5 said no and was right: 5\nprecision: undefined (said yes to nothing)\nrecall: 0 / 5 = 0.0\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}} and write {{fn:counts}}. Set {{v:line}} = {{n:200}} and get the four counts. Guard precision with {{s:\"undefined (said yes to nothing)\"}} when the model said yes to no rows, and guard recall with {{s:\"undefined (no true yes rows)\"}} when there are no true yes rows; otherwise round the rate to two places. Print the line, said yes and true yes counts, all four counts on one line, precision and recall with its fraction. Show these exact output lines:\n{{out:line: 200\\nsaid yes: 0 true yes: 5\\nsaid yes and was right: 0 said yes and was wrong: 0 said no and was wrong: 5 said no and was right: 5\\nprecision: undefined (said yes to nothing)\\nrecall: 0 / 5 = 0.0}}",
    "expected": "line: 200\nsaid yes: 0 true yes: 5\nsaid yes and was right: 0 said yes and was wrong: 0 said no and was wrong: 5 said no and was right: 5\nprecision: undefined (said yes to nothing)\nrecall: 0 / 5 = 0.0",
    "hint": "The line 200 lets no score pass. Guard precision before dividing because tp + fp is zero.",
    "require": {
      "re": /line\s*=\s*200[\s\S]*precision\s*=.*if\s+tp\s*\+\s*fp\s*==\s*0[\s\S]*recall\s*=.*if\s+tp\s*\+\s*fn\s*==\s*0[\s\S]*print\s*\(\s*"precision:"/,
      "message": "Guard precision and recall against zero bottoms, then print the counts and guarded values.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "says no to everything",
    "ref": {
      "title": "recall guard",
      "text": "When every true label is 0, there are no true yes rows, so tp + fn is zero. Recall would divide by zero.",
      "code": "recall = \"undefined (no true yes rows)\" if tp + fn == 0 else round(tp / (tp + fn), 2)\nprint(\"recall:\", recall)",
      "line": "When every true label is 0, there are no true yes rows, so tp + fn is zero"
    },
    "lesson": {
      "lead": "Take ten rows whose true labels are all 0, with every score below the line. The line says no to everything. Count the four boxes and print said yes and said no. Guard precision because it said yes to nothing, and guard recall because no row was truly yes. Print accuracy too.",
      "steps": [
        "Store the ten fixed all-zero labels and ten scores. Set line = 50 and count tp, fp, fn and tn with one loop.",
        "Print the line, the said yes and said no counts, and whether it says no to everything.",
        "Use guarded expressions for precision and recall, with undefined (said yes to nothing) and undefined (no true yes rows) when their bottoms are zero.",
        "Print accuracy as (tp + tn) / len(labels) rounded to two places."
      ],
      "code": "labels = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]\nscores = [10, 20, 30, 40, 0, 5, 15, 25, 35, 45]\nline = 50\ntp = fp = fn = tn = 0\nfor label, score in zip(labels, scores):\n    pred = 1 if score > line else 0\n    if pred == 1 and label == 1:\n        tp += 1\n    elif pred == 1 and label == 0:\n        fp += 1\n    elif pred == 0 and label == 1:\n        fn += 1\n    else:\n        tn += 1\nprint(\"line:\", line)\nprint(\"said yes:\", tp + fp, \"said no:\", fn + tn)\nprint(\"says no to everything:\", fn + tn == len(labels))\nprecision = \"undefined (said yes to nothing)\" if tp + fp == 0 else round(tp / (tp + fp), 2)\nrecall = \"undefined (no true yes rows)\" if tp + fn == 0 else round(tp / (tp + fn), 2)\nprint(\"precision:\", precision)\nprint(\"recall:\", recall)\nprint(\"accuracy:\", round((tp + tn) / len(labels), 2))",
      "tip": "All ten labels are 0 and all ten scores are below 50. The model says no ten times, so tp + fp is 0 and tp + fn is 0. Both guards print undefined with a reason. Accuracy is 10 / 10 = 1.0 because every row was truly no and every prediction was no.",
      "output": "line: 50\nsaid yes: 0 said no: 10\nsays no to everything: True\nprecision: undefined (said yes to nothing)\nrecall: undefined (no true yes rows)\naccuracy: 1.0\n"
    },
    "task": "Use twelve fixed rows whose true labels are all {{n:0}} and whose scores are [{{n:44}}, {{n:12}}, {{n:23}}, {{n:31}}, {{n:47}}, {{n:8}}, {{n:19}}, {{n:27}}, {{n:36}}, {{n:49}}, {{n:15}}, {{n:40}}]. Set {{v:line}} = {{n:50}} and count {{v:tp}}, {{v:fp}}, {{v:grades}} and {{v:tn}} with one loop. Print the line, said yes and said no counts, whether it says no to every row, guarded precision with {{s:\"undefined (said yes to nothing)\"}} when the model said yes to nothing, guarded recall with {{s:\"undefined (no true yes rows)\"}} when there were no true yes rows, and accuracy rounded to two places. Show these exact output lines:\n{{out:line: 50\\nsaid yes: 0 said no: 12\\nsays no to everything: true\\nprecision: undefined (said yes to nothing)\\nrecall: undefined (no true yes rows)\\naccuracy: 1.0}}",
    "expected": "line: 50\nsaid yes: 0 said no: 12\nsays no to everything: true\nprecision: undefined (said yes to nothing)\nrecall: undefined (no true yes rows)\naccuracy: 1.0",
    "hint": "All labels are 0, so tp and grades stay 0. Guard both rates before dividing.",
    "require": {
      "re": /labels\s*=\s*\[0\]\s*\*\s*12[\s\S]*says no to everything:[\s\S]*precision\s*=.*if\s+tp\s*\+\s*fp\s*==\s*0[\s\S]*recall\s*=.*if\s+tp\s*\+\s*grades\s*==\s*0/,
      "message": "Count the four boxes for all-no labels, print the counts, guard both rates and print accuracy.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "write the choice down",
    "ref": {
      "title": "write the choice down",
      "text": "Write the chosen line and its reason down before you report results. The note should name the cost of each mistake, the total cost of the chosen line and why it won.",
      "code": "print(\"choice: threshold\", best_line)\nprint(\"reason: a missed yes costs 10 and a false yes costs 1; threshold\", best_line, \"has the lowest total cost\", best_cost)",
      "line": "Write the chosen line and its reason down before you report results"
    },
    "lesson": {
      "lead": "Choose the cheapest line for the ten fixed cores when a missed yes costs 10 and a false yes costs 1. Write the choice down as three printed lines: the chosen threshold, the reason with both costs and the total cost, and a line saying why the note matters.",
      "steps": [
        "Use counts(labels, scores, line) on lines 30, 50 and 70 and compute costs with miss_cost = 10 and false_cost = 1.",
        "Find the line with the lowest total cost and the cost itself.",
        "Print choice, the reason line with both mistake costs and the total cost, and the note about checking a written choice."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nmiss_cost = 10\nfalse_cost = 1\nlines = [30, 50, 70]\ncosts = []\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    costs.append(fn * miss_cost + fp * false_cost)\nbest_line = lines[0]\nbest_cost = costs[0]\nfor line, cost in zip(lines, costs):\n    if cost < best_cost:\n        best_cost = cost\n        best_line = line\nprint(\"choice: threshold\", best_line)\nprint(\"reason: a missed yes costs \" + str(miss_cost) + \" and a false yes costs \" + str(false_cost) + \"; threshold \" + str(best_line) + \" has the lowest total cost \" + str(best_cost) + \".\")\nprint(\"write it down: a written choice can be checked and cannot be changed quietly.\")",
      "tip": "Line 30 wins with total cost 2: no missed yes rows and two false yes rows at 1 each. The choice, both mistake costs, the total and the reason are printed together. A reader can check that arithmetic, and the line cannot quietly change later.",
      "output": "choice: threshold 30\nreason: a missed yes costs 10 and a false yes costs 1; threshold 30 has the lowest total cost 2.\nwrite it down: a written choice can be checked and cannot be changed quietly.\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}} and write {{fn:counts}}. Set {{v:miss_cost}} = {{n:10}} and {{v:false_cost}} = {{n:1}}, and consider lines [{{n:30}}, {{n:50}}, {{n:70}}]. Compute each cost and find the lowest cost and its threshold. Print a choice line with the threshold, a reason line giving both prices and the lowest total cost, and the line {{s:\"write it down: a written choice can be checked and cannot be changed quietly.\"}} Show these exact output lines:\n{{out:choice: threshold 30\\nreason: a missed yes costs 10 and a false yes costs 1; threshold 30 has the lowest total cost 4.\\nwrite it down: a written choice can be checked and cannot be changed quietly.}}",
    "expected": "choice: threshold 30\nreason: a missed yes costs 10 and a false yes costs 1; threshold 30 has the lowest total cost 4.\nwrite it down: a written choice can be checked and cannot be changed quietly.",
    "hint": "Print the reason with plus signs to join the strings and numbers, so the sentence matches the required line exactly.",
    "require": {
      "re": /miss_cost\s*=\s*10[\s\S]*false_cost\s*=\s*1[\s\S]*choice:\s*threshold[\s\S]*write it down:/,
      "message": "Choose the cheapest threshold and print the choice, the reason with both costs and the written-down line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the caution",
    "ref": {
      "title": "the caution",
      "text": "The caution is simple: decide which mistake hurts more before you pick the line, and write the choice down. If a missed yes costs more, a lower line may win.",
      "code": "print(\"costly mistake: a missed yes\" if miss_cost > false_cost else \"costly mistake: a false yes\")\nprint(\"decide which mistake hurts more before you pick the line, and write the choice down.\")",
      "line": "The caution is simple: decide which mistake hurts more before you pick the line, and write the…"
    },
    "lesson": {
      "lead": "State the caution in plain words. On the ten fixed cores with a missed yes at 10 and a false yes at 1, print the costly mistake, the cost at line 30, and the caution sentence. The choice of line must follow the costly mistake, not a nicer score.",
      "steps": [
        "Use the ten fixed cores and counts(labels, scores, line) at line 30. Set miss_cost = 10 and false_cost = 1.",
        "Compute cost = fn * miss_cost + fp * false_cost and print the line, missed yes, false yes and cost.",
        "Print the costly mistake with a conditional expression comparing miss_cost and false_cost.",
        "Print the exact caution sentence: decide which mistake hurts more before you pick the line, and write the choice down."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nmiss_cost = 10\nfalse_cost = 1\nline = 30\ntp, fp, fn, tn = counts(labels, scores, line)\ncost = fn * miss_cost + fp * false_cost\nprint(\"line:\", line, \"missed yes:\", fn, \"false yes:\", fp, \"cost:\", cost)\nprint(\"costly mistake:\", \"a missed yes\" if miss_cost > false_cost else \"a false yes\")\nprint(\"decide which mistake hurts more before you pick the line, and write the choice down.\")",
      "tip": "Here a missed yes costs 10 and a false yes costs 1, so the costly mistake is a missed yes. That is why a lower line is worth a few false yes rows. The caution sentence is printed with the cost so the reason sits beside the choice.",
      "output": "line: 30 missed yes: 0 false yes: 2 cost: 2\ncostly mistake: a missed yes\ndecide which mistake hurts more before you pick the line, and write the choice down.\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}}, write {{fn:counts}}, and set {{v:miss_cost}} = {{n:10}}, {{v:false_cost}} = {{n:1}} and {{v:line}} = {{n:30}}. Compute the cost and print the line with missed yes, false yes and cost, then print which mistake is costly, then the caution {{s:\"decide which mistake hurts more before you pick the line, and write the choice down.\"}} Show these exact output lines:\n{{out:line: 30 missed yes: 0 false yes: 4 cost: 4\\ncostly mistake: a missed yes\\ndecide which mistake hurts more before you pick the line, and write the choice down.}}",
    "expected": "line: 30 missed yes: 0 false yes: 4 cost: 4\ncostly mistake: a missed yes\ndecide which mistake hurts more before you pick the line, and write the choice down.",
    "hint": "Compare miss_cost with false_cost to choose the costly mistake. Missed yes costs 10 and false yes costs 1.",
    "require": {
      "re": /miss_cost\s*=\s*10[\s\S]*false_cost\s*=\s*1[\s\S]*cost\s*=\s*fn\s*\*\s*miss_cost\s*\+\s*fp\s*\*\s*false_cost[\s\S]*costly mistake:/,
      "message": "Print the cost at line 30, name the costlier mistake and print the caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "label flip at one line",
    "intro": "No new words. Pick own rows and prices, then flip one label and compare the cost.",
    "task": "Pick {{n:10}} rows of your own, each a label {{n:0}} or {{n:1}} and a score from {{n:0}} to {{n:100}}. Save them as a list called {{v:rows}}, build {{v:labels}} and {{v:scores}}, and pick a {{v:line}} and two prices of your choice: one for a missed yes and one for a false yes. Define {{fn:counts}} and print precision, recall and the total cost at your line with score > line. Then flip the label of the second row and print the new precision, recall and cost, plus the rise in cost. Use labels like line:, before, after and cost rise:.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+counts\s*\()(?=[\s\S]*>\s*line)(?=[\s\S]*for\s+[^\n]*\s+in\s+)(?=[\s\S]*print\s*\()/,
      "message": "Write counts(), use score > line and your two prices, and print before and after the label flip."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "two mistake prices",
    "ref": {
      "title": "two cost rules",
      "text": "The cheap line changes when the price of each mistake changes. If a missed yes costs 10 and a false yes costs 1, a lower line is often cheap.",
      "code": "cost_a = fn * 10 + fp * 1\ncost_b = fn * 1 + fp * 10\nprint(\"miss expensive:\", cost_a, \"false yes expensive:\", cost_b)",
      "line": "The cheap line changes when the price of each mistake changes"
    },
    "lesson": {
      "lead": "Compare two cost rules on the same ten cores and three lines. In rule A a missed yes costs 10 and a false yes costs 1. In rule B a missed yes costs 1 and a false yes costs 10. Print both totals for each line, then print the cheapest line under each rule.",
      "steps": [
        "Use the ten fixed cores and counts(labels, scores, line). For line in [30, 50, 70], get tp, fp, fn and tn.",
        "Compute cost_a = fn * 10 + fp * 1 and cost_b = fn * 1 + fp * 10.",
        "Print line, missed yes, false yes, cost miss10, and cost false10 for each line, keeping both cost lists.",
        "Find the cheapest line for each rule and print both choices and costs."
      ],
      "code": "labels = [1, 1, 0, 1, 0, 1, 0, 0, 1, 0]\nscores = [90, 55, 40, 80, 65, 35, 20, 10, 45, 30]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlines = [30, 50, 70]\ncosts_a = []\ncosts_b = []\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    cost_a = fn * 10 + fp * 1\n    cost_b = fn * 1 + fp * 10\n    costs_a.append(cost_a)\n    costs_b.append(cost_b)\n    print(\"line:\", line, \"missed yes:\", fn, \"false yes:\", fp, \"cost miss10:\", cost_a, \"cost false10:\", cost_b)\nbest_a = lines[0]\nfor line, cost in zip(lines, costs_a):\n    if cost < costs_a[lines.index(best_a)]:\n        best_a = line\nbest_b = lines[0]\nfor line, cost in zip(lines, costs_b):\n    if cost < costs_b[lines.index(best_b)]:\n        best_b = line\nprint(\"cheapest when a missed yes costs 10:\", best_a, \"cost:\", costs_a[lines.index(best_a)])\nprint(\"cheapest when a false yes costs 10:\", best_b, \"cost:\", costs_b[lines.index(best_b)])",
      "tip": "When a missed yes costs 10, line 30 wins with cost 2. When a false yes costs 10, line 70 wins with cost 3. The scores and tables did not change; only the prices changed, and the best line moved from low to high.",
      "output": "line: 30 missed yes: 0 false yes: 2 cost miss10: 2 cost false10: 20\nline: 50 missed yes: 2 false yes: 1 cost miss10: 21 cost false10: 12\nline: 70 missed yes: 3 false yes: 0 cost miss10: 30 cost false10: 3\ncheapest when a missed yes costs 10: 30 cost: 2\ncheapest when a false yes costs 10: 70 cost: 3\n"
    },
    "task": "Use these ten fixed label and score rows: [{{n:1}}, {{n:88}}], [{{n:0}}, {{n:62}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:57}}], [{{n:1}}, {{n:51}}], [{{n:1}}, {{n:74}}], [{{n:0}}, {{n:31}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:66}}], [{{n:0}}, {{n:48}}]. Store {{v:labels}} and {{v:scores}} and write {{fn:counts}}. For {{v:line}} in [{{n:30}}, {{n:50}}, {{n:70}}], compute a cost with missed yes at {{n:10}} and false yes at {{n:1}}, and a reversed cost with missed yes at {{n:1}} and false yes at {{n:10}}. Print both costs for each line, then print the cheapest line and cost under each price rule. Show these exact output lines:\n{{out:line: 30 missed yes: 0 false yes: 4 cost miss10: 4 cost false10: 40\\nline: 50 missed yes: 1 false yes: 2 cost miss10: 12 cost false10: 21\\nline: 70 missed yes: 3 false yes: 0 cost miss10: 30 cost false10: 3\\ncheapest when a missed yes costs 10: 30 cost: 4\\ncheapest when a false yes costs 10: 70 cost: 3}}",
    "expected": "line: 30 missed yes: 0 false yes: 4 cost miss10: 4 cost false10: 40\nline: 50 missed yes: 1 false yes: 2 cost miss10: 12 cost false10: 21\nline: 70 missed yes: 3 false yes: 0 cost miss10: 30 cost false10: 3\ncheapest when a missed yes costs 10: 30 cost: 4\ncheapest when a false yes costs 10: 70 cost: 3",
    "hint": "Keep two cost lists so you can find the cheapest line for each price rule. Reversed prices often favour a higher line.",
    "require": {
      "re": /cost_a\s*=\s*fn\s*\*\s*10\s*\+\s*fp\s*\*\s*1[\s\S]*cost_b\s*=\s*fn\s*\*\s*1\s*\+\s*fp\s*\*\s*10[\s\S]*cheapest when a missed yes costs 10:/,
      "message": "Compare two price rules on the same three lines and print the cheapest line for each rule.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "accuracy is not cost",
    "ref": {
      "title": "accuracy is not cost",
      "text": "A line with lower accuracy can still have lower total cost when the two mistakes cost different amounts. Accuracy counts every wrong row the same.",
      "code": "accuracy = (tp + tn) / len(labels)\ncost = fn * 10 + fp * 1\nprint(\"accuracy:\", round(accuracy, 2), \"cost:\", cost)",
      "line": "A line with lower accuracy can still have lower total cost when the two mistakes cost…"
    },
    "lesson": {
      "lead": "Use the 12-row project table at lines 40, 60 and 80. For each line print the line, the accuracy and the cost with a missed yes at 10 and a false yes at 1. Then pick the cheapest line by cost and see that accuracy alone would not choose it.",
      "steps": [
        "Store the 12 fixed rows as rows, then build labels = [row[0] for row in rows] and scores = [row[1] for row in rows].",
        "Write counts(labels, scores, line). For line in [40, 60, 80], compute accuracy = (tp + tn) / len(labels) and cost = fn * 10 + fp * 1.",
        "Print line, accuracy rounded to two places and cost for each line.",
        "Find the cheapest line by cost, print it with its cost and accuracy, and print that accuracy alone would not pick the cheapest line."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]\nlines = [40, 60, 80]\ncosts = []\naccs = []\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    accuracy = (tp + tn) / len(labels)\n    cost = fn * 10 + fp * 1\n    costs.append(cost)\n    accs.append(accuracy)\n    print(\"line:\", line, \"accuracy:\", round(accuracy, 2), \"cost:\", cost)\nbest_line = lines[0]\nbest_cost = costs[0]\nfor line, cost in zip(lines, costs):\n    if cost < best_cost:\n        best_cost = cost\n        best_line = line\nprint(\"cheapest by cost:\", best_line, \"cost:\", best_cost)\nprint(\"accuracy alone would not pick the cheapest line\")",
      "tip": "Line 40 has accuracy 0.58 and cost 23. Lines 60 and 80 have higher accuracy 0.67 but cost 31 and 40. The cheapest line by cost is 40, even though its accuracy is lower. Accuracy alone would pick 60 or 80 instead.",
      "output": "line: 40 accuracy: 0.58 cost: 23\nline: 60 accuracy: 0.67 cost: 31\nline: 80 accuracy: 0.67 cost: 40\ncheapest by cost: 40 cost: 23\naccuracy alone would not pick the cheapest line\n"
    },
    "task": "Use these twelve fixed label and score rows: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:rows}} and build {{v:labels}} and {{v:scores}} from the rows. Write {{fn:counts}} and evaluate lines [{{n:35}}, {{n:55}}, {{n:75}}]. For each line print the line, accuracy rounded to two places and cost with a missed yes at {{n:10}} and a false yes at {{n:1}}. Keep the costs, find the lowest one, and end by printing {{s:\"accuracy alone would not pick the cheapest line\"}}. Show these exact output lines:\n{{out:line: 35 accuracy: 0.5 cost: 24\\nline: 55 accuracy: 0.58 cost: 32\\nline: 75 accuracy: 0.5 cost: 51\\ncheapest by cost: 35 cost: 24\\naccuracy alone would not pick the cheapest line}}",
    "expected": "line: 35 accuracy: 0.5 cost: 24\nline: 55 accuracy: 0.58 cost: 32\nline: 75 accuracy: 0.5 cost: 51\ncheapest by cost: 35 cost: 24\naccuracy alone would not pick the cheapest line",
    "hint": "Accuracy is (tp + tn) / len(labels). The best line has the lowest cost, not always the highest accuracy.",
    "require": {
      "re": /rows\s*=\s*\[[\s\S]*labels\s*=\s*\[row\[0\]\s+for\s+row\s+in\s+rows\][\s\S]*accuracy\s*=\s*\(\s*tp\s*\+\s*tn\s*\)\s*\/\s*len\s*\(\s*labels\s*\)[\s\S]*cheapest by cost:[\s\S]*accuracy alone would not pick the cheapest line/,
      "message": "Print accuracy and cost for three lines, pick the lowest cost and print the caution line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "cost breakdown table",
    "ref": {
      "title": "aligned cost table",
      "text": "A small aligned table makes the cost easy to check. One row per line: the line, the missed yes count, the false yes count and the total cost.",
      "code": "header = \"line\".ljust(8) + \"missed\".rjust(8) + \"false\".rjust(8) + \"cost\".rjust(8)\nprint(header)\nprint(str(line).ljust(8) + str(fn).rjust(8) + str(fp).rjust(8) + str(cost).rjust(8))",
      "line": "A small aligned table makes the cost easy to check"
    },
    "lesson": {
      "lead": "Print the cost calculation as a small aligned table for the 12 project rows at lines 40, 60 and 80. Use the header line, missed, false, cost. Print one row per line with the line number, missed yes count, false yes count and cost with a missed yes at 10 and a false yes at 1.",
      "steps": [
        "Store the 12 fixed rows and build labels and scores. Write counts(labels, scores, line).",
        "Print the header 'line'.ljust(8) + 'missed'.rjust(8) + 'false'.rjust(8) + 'cost'.rjust(8).",
        "For line in [40, 60, 80], get tp, fp, fn and tn, compute cost = fn * 10 + fp * 1, and print line, fn, fp and cost in aligned columns of width 8."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]\nprint(\"line\".ljust(8) + \"missed\".rjust(8) + \"false\".rjust(8) + \"cost\".rjust(8))\nfor line in [40, 60, 80]:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    cost = fn * 10 + fp * 1\n    print(str(line).ljust(8) + str(fn).rjust(8) + str(fp).rjust(8) + str(cost).rjust(8))\nprint(\"cost rule: missed yes 10, false yes 1\")",
      "tip": "The table shows line 40 with 2 missed yes rows, 3 false yes rows and cost 23. Line 60 has 3, 1 and 31. Line 80 has 4, 0 and 40. Each row can be checked with the rule at the bottom: missed yes times 10 plus false yes times 1.",
      "output": "line      missed   false    cost\n40             2       3      23\n60             3       1      31\n80             4       0      40\ncost rule: missed yes 10, false yes 1\n"
    },
    "task": "Use these twelve fixed label and score outcomes: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:outcomes}} and build {{v:labels}} and {{v:scores}}. Write {{fn:counts}}. Print an aligned table with header line, missed, false and cost using {{fn:str.ljust}} and {{fn:str.rjust}}, then one row for each of lines [{{n:35}}, {{n:55}}, {{n:75}}] with missed yes count, false yes count and cost with a missed yes at {{n:10}} and a false yes at {{n:1}}. End with {{s:\"cost rule: missed yes 10, false yes 1\"}}. Show these exact output lines:\n{{out:line missed false cost\\n35 2 4 24\\n55 3 2 32\\n75 5 1 51\\ncost rule: missed yes 10, false yes 1}}",
    "expected": "line missed false cost\n35 2 4 24\n55 3 2 32\n75 5 1 51\ncost rule: missed yes 10, false yes 1",
    "hint": "Use width 8 for each of the four table columns. Put missed yes in the missed column and false yes in the false column.",
    "require": {
      "re": /print\s*\(\s*"line"\.ljust\s*\(\s*8\s*\)[\s\S]*for\s+line\s+in\s*\[\s*35\s*,\s*55\s*,\s*75\s*\][\s\S]*cost rule:/,
      "message": "Print the aligned missed, false and cost table for three thresholds and the cost rule line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "guard your own rate",
    "ref": {
      "title": "guarded rate helper",
      "text": "Put the guard in a small helper so no formula has to remember it. rate(top, bottom, empty_text) returns the rounded top divided by bottom.",
      "code": "def rate(top, bottom, empty_text):\n    if bottom == 0:\n        return empty_text\n    return round(top / bottom, 2)\nprint(rate(3, 4, \"undefined\"))",
      "line": "Put the guard in a small helper so no formula has to remember it"
    },
    "lesson": {
      "lead": "Write rate(top, bottom, empty_text) with the zero guard. Test it on a normal fraction and a zero bottom. Then use it on the 12 project rows at line 200, where the model says yes to nothing, with one message for precision and one for recall.",
      "steps": [
        "Define rate(top, bottom, empty_text) that returns empty_text when bottom == 0 and round(top / bottom, 2) otherwise.",
        "Write counts(labels, scores, line) and store the 12 fixed rows and split labels and scores.",
        "At line = 200, get the counts. Print the precision result from rate(tp, tp + fp, 'undefined (said yes to nothing)') and the recall result from rate(tp, tp + fn, 'undefined (no true yes rows)').",
        "Also print rate(3, 4, 'undefined') and rate(0, 0, 'undefined (said yes to nothing)') to show the helper in both cases."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\ndef rate(top, bottom, empty_text):\n    if bottom == 0:\n        return empty_text\n    return round(top / bottom, 2)\n\nlabels = [files[0] for files in rows]\nscores = [files[1] for files in rows]\nline = 200\ntp, fp, fn, tn = counts(labels, scores, line)\nprint(\"line:\", line, \"said yes:\", tp + fp, \"true yes:\", tp + fn)\nprint(\"precision:\", rate(tp, tp + fp, \"undefined (said yes to nothing)\"))\nprint(\"recall:\", rate(tp, tp + fn, \"undefined (no true yes rows)\"))\nprint(\"normal check:\", rate(3, 4, \"undefined\"))\nprint(\"zero check:\", rate(0, 0, \"undefined (said yes to nothing)\"))",
      "tip": "At line 200 the model said yes to nothing, so tp + fp is 0 and precision prints undefined (said yes to nothing). There are 6 true yes rows, so recall is rate(0, 6, ...) = 0.0. The helper checks bottom == 0 first and never divides by zero.",
      "output": "line: 200 said yes: 0 true yes: 6\nprecision: undefined (said yes to nothing)\nrecall: 0.0\nnormal check: 0.75\nzero check: undefined (said yes to nothing)\n"
    },
    "task": "Write a helper {{fn:rate}} that takes a top count, a bottom count and an empty message. Return the message when the bottom is {{n:0}}, else return the rate rounded to {{n:2}} places. Pick your own counts and call it once with a normal pair and once with bottom {{n:0}}. Print both results, then one short sentence that explains your guard.",
    "expected": "",
    "hint": "Define rate(top, bottom, empty): return empty if bottom == 0, else round(top / bottom, 2). Print a normal call and a zero-bottom call.",
    "intro": "Write a guarded rate helper, then choose your own counts to test it with a normal pair and a zero bottom.",
    "open": true,
    "require": {
      "re": /(?=[\s\S]*def\s+rate\s*\()(?=[\s\S]*\breturn\b)(?=[\s\S]*print\s*\()/,
      "message": "Write rate(part, whole, empty_message), guard a zero bottom, and call it with a normal pair and a zero pair."
    }
  },
  {    "id": 23,
    "kind": "lesson",
    "title": "a counts helper",
    "ref": {
      "title": "one counts helper",
      "text": "A counts helper keeps every threshold measured the same way. It takes labels, scores and a line, then returns tp, fp, fn and tn.",
      "code": "def counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        tp += pred == label and pred == 1\n    return tp, fp, fn, tn",
      "line": "A counts helper keeps every threshold measured the same way"
    },
    "lesson": {
      "lead": "Write one counts(labels, scores, line) helper and use it for the 12 project rows at lines 40, 60 and 80. Print the line and the four counts that the helper returns. Do not write the counting loop a second time.",
      "steps": [
        "Store the 12 fixed rows as rows, then build labels and scores with list comprehensions.",
        "Write counts(labels, scores, line) with four integer counters, zip and the if chain, and return tp, fp, fn, tn.",
        "For line in [40, 60, 80], unpack tp, fp, fn, tn = counts(labels, scores, line) and print line and the four labelled counts."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [dockets[0] for dockets in rows]\nscores = [dockets[1] for dockets in rows]\nfor line in [40, 60, 80]:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line:\", line, \"tp:\", tp, \"fp:\", fp, \"fn:\", fn, \"tn:\", tn)",
      "tip": "Line 40 returns 4, 3, 2, 3. Line 60 returns 3, 1, 3, 5. Line 80 returns 2, 0, 4, 6. The helper returns the same four numbers every time, so later lessons can build precision, recall and cost on it without repeating the loop.",
      "output": "line: 40 tp: 4 fp: 3 fn: 2 tn: 3\nline: 60 tp: 3 fp: 1 fn: 3 tn: 5\nline: 80 tp: 2 fp: 0 fn: 4 tn: 6\n"
    },
    "task": "Use these twelve fixed label and score answers: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:answers}} and build {{v:labels}} and {{v:scores}}. Write one helper {{fn:counts}} that returns tp, fp, fn and tn from four counters and a loop. For {{v:line}} in [{{n:35}}, {{n:55}}, {{n:75}}], unpack the counts and print the line with all four labelled counts on one line. Show these exact output lines:\n{{out:line: 35 tp: 4 fp: 4 fn: 2 tn: 2\\nline: 55 tp: 3 fp: 2 fn: 3 tn: 4\\nline: 75 tp: 1 fp: 1 fn: 5 tn: 5}}",
    "expected": "line: 35 tp: 4 fp: 4 fn: 2 tn: 2\nline: 55 tp: 3 fp: 2 fn: 3 tn: 4\nline: 75 tp: 1 fp: 1 fn: 5 tn: 5",
    "hint": "Write the counting loop once inside counts and call it three times.",
    "require": {
      "re": /def\s+counts\s*\(\s*labels\s*,\s*scores\s*,\s*line\s*\)[\s\S]*return\s+tp\s*,\s*fp\s*,\s*fn\s*,\s*tn[\s\S]*for\s+line\s+in\s*\[\s*35\s*,\s*55\s*,\s*75\s*\]/,
      "message": "Write counts once, call it for three thresholds and print the four labelled counts.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "helpers on edge lines",
    "intro": "Use two helpers on three lines, including line zero and a high line, then compare two cost rules.",
    "task": "Use these ten label and score rows: [{{n:1}}, {{n:92}}], [{{n:0}}, {{n:78}}], [{{n:1}}, {{n:64}}], [{{n:0}}, {{n:55}}], [{{n:1}}, {{n:47}}], [{{n:0}}, {{n:36}}], [{{n:1}}, {{n:25}}], [{{n:0}}, {{n:14}}], [{{n:1}}, {{n:68}}], [{{n:0}}, {{n:83}}]. Store {{v:rows}}, build {{v:labels}} and {{v:scores}}, write {{fn:counts}} and a guarded {{fn:rate}} helper. For {{v:line}} in [{{n:0}}, {{n:50}}, {{n:120}}], print the line, all four counts, guarded precision and guarded recall on one line. At line {{n:50}}, print the cost under missed yes {{n:9}} and false yes {{n:2}}, and under the swapped prices. Print which rule is cheaper with the phrase missed yes costs 9, then the summary sentence. Show these exact output lines: {{out:line: 0 tp: 5 fp: 5 fn: 0 tn: 0 precision: 0.5 recall: 1.0\\nline: 50 tp: 3 fp: 3 fn: 2 tn: 2 precision: 0.5 recall: 0.6\\nline: 120 tp: 0 fp: 0 fn: 5 tn: 5 precision: undefined (said yes to nothing) recall: 0.0\\ncosts at line 50: 24 and 31\\ncheaper rule: missed yes costs 9\\nwhat you built: a counts helper, a guarded rate helper and two cost rules compared at line 50.}}",
    "expected": "line: 0 tp: 5 fp: 5 fn: 0 tn: 0 precision: 0.5 recall: 1.0\nline: 50 tp: 3 fp: 3 fn: 2 tn: 2 precision: 0.5 recall: 0.6\nline: 120 tp: 0 fp: 0 fn: 5 tn: 5 precision: undefined (said yes to nothing) recall: 0.0\ncosts at line 50: 24 and 31\ncheaper rule: missed yes costs 9\nwhat you built: a counts helper, a guarded rate helper and two cost rules compared at line 50.",
    "require": {
      "re": /(?=[\s\S]*def\s+counts\s*\()(?=[\s\S]*def\s+rate\s*\()(?=[\s\S]*120)(?=[\s\S]*\*\s*9\b)(?=[\s\S]*\*\s*2\b)/,
      "message": "Write counts() and rate(), include line 120 for the guard, and total both cost rules at line 50."
    }
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "the 12 project rows",
    "ref": {
      "title": "twelve fixed rows",
      "text": "The project uses 12 hard-coded rows of (true label, score). Split each row into a label and a score with two list comprehensions.",
      "code": "rows = [(1, 95), (1, 85), (1, 70), (0, 65)]\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]\nprint(len(rows), sum(labels), len(labels) - sum(labels))",
      "line": "The project uses 12 hard-coded rows of (true label, score)"
    },
    "lesson": {
      "lead": "Start the small project with 12 hard-coded rows of (true label, score). Store the rows, split them into labels and scores, and print the row count, the yes count and the no count. The counts here describe the true labels, not the model.",
      "steps": [
        "Store the 12 fixed rows of (label, score) in rows.",
        "Build labels = [row[0] for row in rows] and scores = [row[1] for row in rows].",
        "Print rows, yes rows with sum(labels), no rows with len(labels) - sum(labels), labels and scores."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]\nprint(\"rows:\", len(rows))\nprint(\"yes rows:\", sum(labels), \"no rows:\", len(labels) - sum(labels))\nprint(\"labels:\", labels)\nprint(\"scores:\", scores)",
      "tip": "There are 12 rows and six true yes rows, so sum(labels) is 6 and the no count is also 6. The two list comprehensions keep the labels and scores in row order, so row i of labels still matches row i of scores.",
      "output": "rows: 12\nyes rows: 6 no rows: 6\nlabels: [1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0]\nscores: [95, 85, 70, 65, 55, 50, 45, 35, 30, 25, 20, 10]\n"
    },
    "task": "Use these twelve fixed project rows as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:rows}}, then build {{v:labels}} and {{v:scores}} with list comprehensions. Print the row count, the number of yes rows and no rows, the labels list and the scores list. Show these exact output lines:\n{{out:rows: 12\\nyes rows: 6 no rows: 6\\nlabels: [1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1]\\nscores: [94, 82, 73, 61, 57, 48, 44, 39, 31, 26, 17, 9]}}",
    "expected": "rows: 12\nyes rows: 6 no rows: 6\nlabels: [1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1]\nscores: [94, 82, 73, 61, 57, 48, 44, 39, 31, 26, 17, 9]",
    "hint": "True labels are in column 0 and scores in column 1. Yes rows equal sum(labels).",
    "require": {
      "re": /rows\s*=\s*\[[\s\S]*labels\s*=\s*\[row\[0\]\s+for\s+row\s+in\s+rows\][\s\S]*scores\s*=\s*\[row\[1\]\s+for\s+row\s+in\s+rows\][\s\S]*yes rows:[\s\S]*print\s*\(\s*"labels:"/,
      "message": "Build labels and scores from the rows and print the row and label counts and both lists.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "project counts at one line",
    "ref": {
      "title": "table at one line",
      "text": "Put the 12 project rows through one line and build the aligned two by two table. The sum check must say 12 == 12 True.",
      "code": "tp, fp, fn, tn = counts(labels, scores, line)\nprint(\"sum check:\", tp + fp + fn + tn == len(labels))",
      "line": "Put the 12 project rows through one line and build the aligned two by two table"
    },
    "lesson": {
      "lead": "Use the 12 project rows at line 60. Count the four boxes with a loop, print the line and the aligned two by two table, then print the sum check against the row count.",
      "steps": [
        "Store the 12 fixed rows and build labels and scores.",
        "Set line = 60 and count tp, fp, fn and tn with one loop.",
        "Print line, the aligned table with said yes and said no, and the sum check tp + fp + fn + tn == len(labels)."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]\nline = 60\ntp = fp = fn = tn = 0\nfor label, score in zip(labels, scores):\n    pred = 1 if score > line else 0\n    if pred == 1 and label == 1:\n        tp += 1\n    elif pred == 1 and label == 0:\n        fp += 1\n    elif pred == 0 and label == 1:\n        fn += 1\n    else:\n        tn += 1\nprint(\"line:\", line)\nprint(\"\".ljust(12) + \"said yes\".rjust(10) + \"said no\".rjust(10))\nprint(\"was yes\".ljust(12) + str(tp).rjust(10) + str(fn).rjust(10))\nprint(\"was no\".ljust(12) + str(fp).rjust(10) + str(tn).rjust(10))\nprint(\"sum check:\", tp + fp + fn + tn, \"==\", len(labels), tp + fp + fn + tn == len(labels))",
      "tip": "At line 60 the counts are tp 3, fp 1, fn 3 and tn 5. The was yes row shows 3 and 3; the was no row shows 1 and 5. The four cells add to 12, which matches the 12 project rows.",
      "output": "line: 60\n              said yes   said no\nwas yes              3         3\nwas no               1         5\nsum check: 12 == 12 True\n"
    },
    "task": "Use these twelve fixed project replies as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:replies}} and build {{v:labels}} and {{v:scores}}. Set {{v:line}} = {{n:55}} and count {{v:tp}}, {{v:fp}}, {{v:responses}} and {{v:tn}} in one loop. Print the line, the aligned two by two table with row and column labels, and a sum check against the row count. Show these exact output lines:\n{{out:line: 55\\nsaid yes said no\\nwas yes 3 3\\nwas no 2 4\\nsum check: 12 == 12 true}}",
    "expected": "line: 55\nsaid yes said no\nwas yes 3 3\nwas no 2 4\nsum check: 12 == 12 true",
    "hint": "Print the header over two number columns. Check that the four cells add up to the twelve replies.",
    "require": {
      "re": /line\s*=\s*55[\s\S]*for\s+label,\s*score\s+in\s+zip\s*\(\s*labels\s*,\s*scores\s*\)[\s\S]*\.ljust\s*\(\s*12\s*\)[\s\S]*sum check:/,
      "message": "Count the four boxes at line 55, print the aligned table and check the sum against twelve.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "three lines, three tables",
    "ref": {
      "title": "one table per line",
      "text": "Loop over the three project lines and print a fresh aligned table for each one. Read the counts down each table and across the three tables.",
      "code": "for line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line\", line, tp, fp, fn, tn)",
      "line": "Loop over the three project lines and print a fresh aligned table for each one"
    },
    "lesson": {
      "lead": "Print the aligned two by two table for all three project lines, 40, 60 and 80. Each table needs the line number above it and a sum check that equals 12. Loop over the lines and reuse counts.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line).",
        "For line in [40, 60, 80], get tp, fp, fn and tn.",
        "For each line print line, the aligned table header, the was yes row, the was no row, and the sum check against 12."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]\nfor line in [40, 60, 80]:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line:\", line)\n    print(\"\".ljust(12) + \"said yes\".rjust(10) + \"said no\".rjust(10))\n    print(\"was yes\".ljust(12) + str(tp).rjust(10) + str(fn).rjust(10))\n    print(\"was no\".ljust(12) + str(fp).rjust(10) + str(tn).rjust(10))\n    print(\"sum check:\", tp + fp + fn + tn, \"==\", len(labels), tp + fp + fn + tn == len(labels))",
      "tip": "Line 40 has counts 4, 3, 2, 3. Line 60 has 3, 1, 3, 5. Line 80 has 2, 0, 4, 6. Every table adds to 12. Higher lines move rows out of said yes into said no, so the first column of each table gets smaller.",
      "output": "line: 40\n              said yes   said no\nwas yes              4         2\nwas no               3         3\nsum check: 12 == 12 True\nline: 60\n              said yes   said no\nwas yes              3         3\nwas no               1         5\nsum check: 12 == 12 True\nline: 80\n              said yes   said no\nwas yes              2         4\nwas no               0         6\nsum check: 12 == 12 True\n"
    },
    "task": "Use these twelve fixed project signals as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:signals}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. For {{v:line}} in [{{n:35}}, {{n:55}}, {{n:75}}], get the four counts and print the line, the aligned two by two table and the sum check. Show these exact output lines:\n{{out:line: 35\\nsaid yes said no\\nwas yes 4 2\\nwas no 4 2\\nsum check: 12 == 12 true\\nline: 55\\nsaid yes said no\\nwas yes 3 3\\nwas no 2 4\\nsum check: 12 == 12 true\\nline: 75\\nsaid yes said no\\nwas yes 1 5\\nwas no 1 5\\nsum check: 12 == 12 true}}",
    "expected": "line: 35\nsaid yes said no\nwas yes 4 2\nwas no 4 2\nsum check: 12 == 12 true\nline: 55\nsaid yes said no\nwas yes 3 3\nwas no 2 4\nsum check: 12 == 12 true\nline: 75\nsaid yes said no\nwas yes 1 5\nwas no 1 5\nsum check: 12 == 12 true",
    "hint": "Put the table printing inside the loop so each line gets its own header, two rows and sum check.",
    "require": {
      "re": /for\s+line\s+in\s*\[\s*35\s*,\s*55\s*,\s*75\s*\][\s\S]*\.ljust\s*\(\s*12\s*\)[\s\S]*sum check:/,
      "message": "Print a two by two table and sum check for each of lines 35, 55 and 75.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "project precision and recall",
    "ref": {
      "title": "scores for each line",
      "text": "For each project line, compute precision from tp and tp + fp, and recall from tp and tp + fn. Print both numbers with the counts that made them.",
      "code": "print(\"line\", line, \"precision:\", tp, \"/\", tp + fp, \"recall:\", tp, \"/\", tp + fn)",
      "line": "For each project line, compute precision from tp and tp + fp, and recall from tp and tp + fn"
    },
    "lesson": {
      "lead": "For the 12 project rows at lines 40, 60 and 80, print precision and recall for every line. Show the top and bottom counts in each fraction and the rounded value. Use the same counts helper as the table lesson.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line).",
        "For line in [40, 60, 80], get tp, fp, fn and tn.",
        "Print line, precision as tp / (tp + fp) rounded to two places, and recall as tp / (tp + fn) rounded to two places, with the counts."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [stubs[0] for stubs in rows]\nscores = [stubs[1] for stubs in rows]\nfor line in [40, 60, 80]:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line:\", line, \"precision:\", tp, \"/\", tp + fp, \"=\", round(tp / (tp + fp), 2), \"recall:\", tp, \"/\", tp + fn, \"=\", round(tp / (tp + fn), 2))",
      "tip": "Line 40 gives precision 4 / 7 = 0.57 and recall 4 / 6 = 0.67. Line 60 gives 3 / 4 = 0.75 and 3 / 6 = 0.5. Line 80 gives 2 / 2 = 1.0 and 2 / 6 = 0.33. As the line rises, precision rises and recall falls.",
      "output": "line: 40 precision: 4 / 7 = 0.57 recall: 4 / 6 = 0.67\nline: 60 precision: 3 / 4 = 0.75 recall: 3 / 6 = 0.5\nline: 80 precision: 2 / 2 = 1.0 recall: 2 / 6 = 0.33\n"
    },
    "task": "Use these twelve fixed project flags as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:flags}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. For {{v:line}} in [{{n:35}}, {{n:55}}, {{n:75}}], get the four counts and print the line, precision as a fraction with rounded value, and recall as a fraction with rounded value. Show these exact output lines:\n{{out:line: 35 precision: 4 / 8 = 0.5 recall: 4 / 6 = 0.67\\nline: 55 precision: 3 / 5 = 0.6 recall: 3 / 6 = 0.5\\nline: 75 precision: 1 / 2 = 0.5 recall: 1 / 6 = 0.17}}",
    "expected": "line: 35 precision: 4 / 8 = 0.5 recall: 4 / 6 = 0.67\nline: 55 precision: 3 / 5 = 0.6 recall: 3 / 6 = 0.5\nline: 75 precision: 1 / 2 = 0.5 recall: 1 / 6 = 0.17",
    "hint": "Print the top and bottom counts inside each fraction. Use tp + fp for precision and tp + fn for recall.",
    "require": {
      "re": /for\s+line\s+in\s*\[\s*35\s*,\s*55\s*,\s*75\s*\][\s\S]*precision:[\s\S]*recall:/,
      "message": "Print precision and recall with their counts for each of the three thresholds.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "project cost and pick",
    "ref": {
      "title": "cost totals and pick",
      "text": "For the project, price a missed yes at 10 and a false yes at 1. Total cost for each line is fn * 10 + fp * 1.",
      "code": "cost = fn * 10 + fp * 1\nprint(\"line\", line, \"cost:\", cost)",
      "line": "For the project, price a missed yes at 10 and a false yes at 1"
    },
    "lesson": {
      "lead": "For the 12 project rows at lines 40, 60 and 80, compute total cost with a missed yes at 10 and a false yes at 1. Print the line, missed yes count, false yes count and cost. Then print the cheapest line and its cost.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line).",
        "For line in [40, 60, 80], compute cost = fn * 10 + fp * 1 and print line, missed yes, false yes and cost, keeping the costs list.",
        "Find the lowest cost and print cheapest line and cost."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [chits[0] for chits in rows]\nscores = [chits[1] for chits in rows]\nlines = [40, 60, 80]\ncosts = []\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    cost = fn * 10 + fp * 1\n    costs.append(cost)\n    print(\"line:\", line, \"missed yes:\", fn, \"false yes:\", fp, \"cost:\", cost)\nbest_line = lines[0]\nbest_cost = costs[0]\nfor line, cost in zip(lines, costs):\n    if cost < best_cost:\n        best_cost = cost\n        best_line = line\nprint(\"cheapest line:\", best_line, \"cost:\", best_cost)",
      "tip": "Line 40 costs 23, line 60 costs 31 and line 80 costs 40. The cheapest line is 40 with cost 23. It misses two yes rows, which cost 20, and makes three false yes rows, which cost 3.",
      "output": "line: 40 missed yes: 2 false yes: 3 cost: 23\nline: 60 missed yes: 3 false yes: 1 cost: 31\nline: 80 missed yes: 4 false yes: 0 cost: 40\ncheapest line: 40 cost: 23\n"
    },
    "task": "Use these twelve fixed project tags as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:tags}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. For {{v:line}} in [{{n:35}}, {{n:55}}, {{n:75}}], compute {{v:cost}} with a missed yes at {{n:10}} and a false yes at {{n:1}}, and print the line, missed yes, false yes and cost while keeping a costs list. Find the lowest cost and print the cheapest line and its cost. Show these exact output lines:\n{{out:line: 35 missed yes: 2 false yes: 4 cost: 24\\nline: 55 missed yes: 3 false yes: 2 cost: 32\\nline: 75 missed yes: 5 false yes: 1 cost: 51\\ncheapest line: 35 cost: 24}}",
    "expected": "line: 35 missed yes: 2 false yes: 4 cost: 24\nline: 55 missed yes: 3 false yes: 2 cost: 32\nline: 75 missed yes: 5 false yes: 1 cost: 51\ncheapest line: 35 cost: 24",
    "hint": "Use the missed yes count fn and false yes count fp. Keep the cheapest cost seen so far.",
    "require": {
      "re": /for\s+line\s+in\s+lines[\s\S]*cost\s*=\s*fn\s*\*\s*10\s*\+\s*fp\s*\*\s*1[\s\S]*cheapest line:/,
      "message": "Compute costs for three project lines and print the cheapest line and cost.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "ten rows, four lines, one budget",
    "intro": "Build a cost table for four lines, count lines under a budget and pick the cheapest.",
    "task": "Use ten label and score rows: [{{n:1}}, {{n:95}}], [{{n:0}}, {{n:88}}], [{{n:1}}, {{n:76}}], [{{n:1}}, {{n:64}}], [{{n:0}}, {{n:58}}], [{{n:1}}, {{n:52}}], [{{n:0}}, {{n:43}}], [{{n:0}}, {{n:34}}], [{{n:1}}, {{n:27}}], [{{n:0}}, {{n:19}}]. Store {{v:rows}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. Print the row count. For {{v:line}} in [{{n:20}}, {{n:40}}, {{n:60}}, {{n:80}}] with score > line, print the four counts, precision as tp / said yes and recall as tp / true yes rounded to two places, and cost with missed yes {{n:10}} and false yes {{n:1}}. Count lines costing at or under {{n:25}}, then print the cheapest line and cost. Show these exact output lines: {{out:rows: 10\\nline: 20 tp: 5 fp: 4 fn: 0 tn: 1 precision: 5 / 9 = 0.56 recall: 5 / 5 = 1.0 cost: 4\\nline: 40 tp: 4 fp: 3 fn: 1 tn: 2 precision: 4 / 7 = 0.57 recall: 4 / 5 = 0.8 cost: 13\\nline: 60 tp: 3 fp: 1 fn: 2 tn: 4 precision: 3 / 4 = 0.75 recall: 3 / 5 = 0.6 cost: 21\\nline: 80 tp: 1 fp: 1 fn: 4 tn: 4 precision: 1 / 2 = 0.5 recall: 1 / 5 = 0.2 cost: 41\\nunder budget 25: 3\\ncheapest line: 20 cost: 4}}",
    "expected": "rows: 10\nline: 20 tp: 5 fp: 4 fn: 0 tn: 1 precision: 5 / 9 = 0.56 recall: 5 / 5 = 1.0 cost: 4\nline: 40 tp: 4 fp: 3 fn: 1 tn: 2 precision: 4 / 7 = 0.57 recall: 4 / 5 = 0.8 cost: 13\nline: 60 tp: 3 fp: 1 fn: 2 tn: 4 precision: 3 / 4 = 0.75 recall: 3 / 5 = 0.6 cost: 21\nline: 80 tp: 1 fp: 1 fn: 4 tn: 4 precision: 1 / 2 = 0.5 recall: 1 / 5 = 0.2 cost: 41\nunder budget 25: 3\ncheapest line: 20 cost: 4",
    "require": {
      "re": /(?=[\s\S]*def\s+counts\s*\()(?=[\s\S]*for\s+line\s+in\s+lines)(?=[\s\S]*under\s+budget)(?=[\s\S]*cheapest\s+line)/,
      "message": "Use counts(), loop over the four lines, count lines under budget and print the cheapest line."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "the high line guard",
    "ref": {
      "title": "high line on the project",
      "text": "Set the line above every project score. The model says yes to nothing, so tp + fp is zero.",
      "code": "line = 200\nprint(\"precision:\", rate(tp, tp + fp, \"undefined (said yes to nothing)\"))\nprint(\"recall:\", rate(tp, tp + fn, \"undefined (no true yes rows)\"))",
      "line": "Set the line above every project score"
    },
    "lesson": {
      "lead": "Use the 12 project rows at line 200, above every score. Count the four boxes and print line, said yes count and true yes count. Use the guarded rate helper for precision and recall, with a clear undefined message when a bottom is zero.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line) and rate(top, bottom, empty_text).",
        "Set line = 200 and get tp, fp, fn and tn.",
        "Print line, said yes, true yes, precision from rate with undefined (said yes to nothing), and recall from rate with undefined (no true yes rows)."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\ndef rate(top, bottom, empty_text):\n    if bottom == 0:\n        return empty_text\n    return round(top / bottom, 2)\n\nlabels = [my_guesses[0] for my_guesses in rows]\nscores = [my_guesses[1] for my_guesses in rows]\nline = 200\ntp, fp, fn, tn = counts(labels, scores, line)\nprint(\"line:\", line, \"said yes:\", tp + fp, \"true yes:\", tp + fn)\nprint(\"precision:\", rate(tp, tp + fp, \"undefined (said yes to nothing)\"))\nprint(\"recall:\", rate(tp, tp + fn, \"undefined (no true yes rows)\"))",
      "tip": "At line 200 there are 0 said yes rows and 6 true yes rows. Precision has a zero bottom, so the helper returns undefined (said yes to nothing). Recall is rate(0, 6, ...) = 0.0. No division by zero happens.",
      "output": "line: 200 said yes: 0 true yes: 6\nprecision: undefined (said yes to nothing)\nrecall: 0.0\n"
    },
    "task": "Use these twelve fixed project stamps as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:stamps}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}} and a guarded {{fn:rate}} helper. At {{v:line}} = {{n:200}}, print the line with said yes and true yes counts, then print precision and recall using rate with a clear message when a bottom is zero. Show these exact output lines:\n{{out:line: 200 said yes: 0 true yes: 6\\nprecision: undefined (said yes to nothing)\\nrecall: 0.0}}",
    "expected": "line: 200 said yes: 0 true yes: 6\nprecision: undefined (said yes to nothing)\nrecall: 0.0",
    "hint": "At line 200 said yes is 0 and true yes is 6. Use one message for a zero precision bottom and another for a zero recall bottom.",
    "require": {
      "re": /def\s+rate[\s\S]*line\s*=\s*200[\s\S]*print\s*\(\s*"precision:",\s*rate\s*\([\s\S]*print\s*\(\s*"recall:",\s*rate\s*\(/,
      "message": "Use the guarded rate helper at line 200 and print precision and recall safely.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "the low line, all yes",
    "ref": {
      "title": "low line on the project",
      "text": "Set the line below every project score. The model says yes to every row.",
      "code": "line = -1\nprint(\"says yes to everything:\", tp + fp == len(labels))\nprint(\"precision:\", round(tp / (tp + fp), 2), \"recall:\", round(tp / (tp + fn), 2))",
      "line": "Set the line below every project score"
    },
    "lesson": {
      "lead": "Use the 12 project rows at line -1, below every score. Count the four boxes. Print line, said yes and said no counts, whether it says yes to everything, precision, recall and accuracy.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line).",
        "Set line = -1 and get tp, fp, fn and tn.",
        "Print line, said yes tp + fp and said no fn + tn, whether tp + fp == len(labels), precision as tp / (tp + fp), recall as tp / (tp + fn), and accuracy as (tp + tn) / len(labels), all rounded to two places."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]\nline = -1\ntp, fp, fn, tn = counts(labels, scores, line)\nprint(\"line:\", line, \"said yes:\", tp + fp, \"said no:\", fn + tn)\nprint(\"says yes to everything:\", tp + fp == len(labels))\nprint(\"precision:\", round(tp / (tp + fp), 2), \"recall:\", round(tp / (tp + fn), 2), \"accuracy:\", round((tp + tn) / len(labels), 2))",
      "tip": "Line -1 says yes to all 12 rows. It catches all 6 true yes rows, so recall is 1.0. The 6 true no rows all become false yes, so precision is 6 / 12 = 0.5 and accuracy is 0.5. A line that says yes to everything is not useful even with perfect recall.",
      "output": "line: -1 said yes: 12 said no: 0\nsays yes to everything: True\nprecision: 0.5 recall: 1.0 accuracy: 0.5\n"
    },
    "task": "Use these twelve fixed project tickets as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:tickets}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. Set {{v:line}} = {{n:-1}} so every score is above the line. Print the line with said yes and said no counts, whether the model says yes to every row, and accuracy, precision and recall rounded to two places. Show these exact output lines:\n{{out:line: -1 said yes: 12 said no: 0\\nsays yes to everything: true\\nprecision: 0.5 recall: 1.0 accuracy: 0.5}}",
    "expected": "line: -1 said yes: 12 said no: 0\nsays yes to everything: true\nprecision: 0.5 recall: 1.0 accuracy: 0.5",
    "hint": "Every row gets prediction 1 at line -1, so fn and tn are zero. Precision uses tp + fp and recall uses tp + fn.",
    "require": {
      "re": /line\s*=\s*-1[\s\S]*says yes to everything:[\s\S]*precision:[\s\S]*recall:[\s\S]*accuracy:/,
      "message": "Score the all-yes line at -1 and print counts, yes-to-everything check, precision, recall and accuracy.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project with a second price",
    "ref": {
      "title": "project with two prices",
      "text": "Run the 12 project rows under two price rules. The standard rule has a missed yes at 10 and a false yes at 1.",
      "code": "cost_standard = fn * 10 + fp * 1\ncost_reversed = fn * 1 + fp * 10\nprint(\"standard:\", cost_standard, \"reversed:\", cost_reversed)",
      "line": "Run the 12 project rows under two price rules"
    },
    "lesson": {
      "lead": "On the 12 project rows at lines 40, 60 and 80, print the standard cost and the reversed cost for each line. The standard rule uses missed yes 10 and false yes 1. The reversed rule uses missed yes 1 and false yes 10. Then print the cheapest line under each rule.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line).",
        "For line in [40, 60, 80], compute cost_standard = fn * 10 + fp * 1 and cost_reversed = fn * 1 + fp * 10 and print line, missed yes, false yes, both costs, keeping both cost lists.",
        "Find the cheapest line for each rule and print standard choice and reversed choice with their costs."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [my_picks[0] for my_picks in rows]\nscores = [my_picks[1] for my_picks in rows]\nlines = [40, 60, 80]\nstandard = []\nreversed_costs = []\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    cost_standard = fn * 10 + fp * 1\n    cost_reversed = fn * 1 + fp * 10\n    standard.append(cost_standard)\n    reversed_costs.append(cost_reversed)\n    print(\"line:\", line, \"missed yes:\", fn, \"false yes:\", fp, \"cost standard:\", cost_standard, \"cost reversed:\", cost_reversed)\nbest_standard = lines[0]\nbest_reversed = lines[0]\nfor my_choices in range(len(lines)):\n    if standard[my_choices] < standard[lines.index(best_standard)]:\n        best_standard = lines[my_choices]\n    if reversed_costs[my_choices] < reversed_costs[lines.index(best_reversed)]:\n        best_reversed = lines[my_choices]\nprint(\"standard choice:\", best_standard, \"cost:\", standard[lines.index(best_standard)])\nprint(\"reversed choice:\", best_reversed, \"cost:\", reversed_costs[lines.index(best_reversed)])",
      "tip": "Under the standard rule the costs are 23, 31 and 40, so line 40 wins. Under the reversed rule the costs are 32, 13 and 4, so line 80 wins. When false yes rows cost more, the project chooses the safer high line.",
      "output": "line: 40 missed yes: 2 false yes: 3 cost standard: 23 cost reversed: 32\nline: 60 missed yes: 3 false yes: 1 cost standard: 31 cost reversed: 13\nline: 80 missed yes: 4 false yes: 0 cost standard: 40 cost reversed: 4\nstandard choice: 40 cost: 23\nreversed choice: 80 cost: 4\n"
    },
    "task": "Use these twelve fixed project slips as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:slips}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. For {{v:notes}} in [{{n:35}}, {{n:55}}, {{n:75}}], print missed yes, false yes, the standard cost with missed yes {{n:10}} and false yes {{n:1}}, and the reversed cost with missed yes {{n:1}} and false yes {{n:10}}. Keep both cost lists and print the cheapest notes and cost under each rule. Show these exact output lines:\n{{out:line: 35 missed yes: 2 false yes: 4 cost standard: 24 cost reversed: 42\\nline: 55 missed yes: 3 false yes: 2 cost standard: 32 cost reversed: 23\\nline: 75 missed yes: 5 false yes: 1 cost standard: 51 cost reversed: 15\\nstandard choice: 35 cost: 24\\nreversed choice: 75 cost: 15}}",
    "expected": "line: 35 missed yes: 2 false yes: 4 cost standard: 24 cost reversed: 42\nline: 55 missed yes: 3 false yes: 2 cost standard: 32 cost reversed: 23\nline: 75 missed yes: 5 false yes: 1 cost standard: 51 cost reversed: 15\nstandard choice: 35 cost: 24\nreversed choice: 75 cost: 15",
    "hint": "Reversed prices charge 10 for a false yes. Use separate lists to find each best notes.",
    "require": {
      "re": /cost_standard\s*=\s*fn\s*\*\s*10\s*\+\s*fp\s*\*\s*1[\s\S]*cost_reversed\s*=\s*fn\s*\*\s*1\s*\+\s*fp\s*\*\s*10[\s\S]*standard choice:[\s\S]*reversed choice:/,
      "message": "Compare standard and reversed costs for three project lines and print both choices.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "write the project choice",
    "ref": {
      "title": "project choice and reason",
      "text": "Write the project choice down with the standard price rule: a missed yes costs 10 and a false yes costs 1.",
      "code": "print(\"choice: threshold\", best_line)\nprint(\"reason: a missed yes costs 10 and a false yes costs 1; threshold \" + str(best_line) + \" has the lowest total cost \" + str(best_cost) + \".\")\nprint(\"written down:\", True)",
      "line": "Write the project choice down with the standard price rule: a missed yes costs 10 and a false…"
    },
    "lesson": {
      "lead": "For the 12 project rows under a missed yes at 10 and a false yes at 1, find the cheapest line. Print the cheapest line and cost, then write the choice, the reason with both prices and total cost, and written down True.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line).",
        "For line in [40, 60, 80], compute cost = fn * 10 + fp * 1. Find the lowest cost and its line.",
        "Print cheapest line and cost, choice: threshold with best_line, the reason line with 10, 1, best_line and best_cost, and written down: True."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [my_verdicts[0] for my_verdicts in rows]\nscores = [my_verdicts[1] for my_verdicts in rows]\nlines = [40, 60, 80]\ncosts = []\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    costs.append(fn * 10 + fp * 1)\nbest_line = lines[0]\nbest_cost = costs[0]\nfor line, cost in zip(lines, costs):\n    if cost < best_cost:\n        best_cost = cost\n        best_line = line\nprint(\"cheapest line:\", best_line, \"cost:\", best_cost)\nprint(\"choice: threshold\", best_line)\nprint(\"reason: a missed yes costs 10 and a false yes costs 1; threshold \" + str(best_line) + \" has the lowest total cost \" + str(best_cost) + \".\")\nprint(\"written down:\", True)",
      "tip": "Line 40 is cheapest with cost 23. The written choice names threshold 40 and gives the reason: a missed yes costs 10, a false yes costs 1, and 23 is the lowest total cost. Anyone can recompute 2 * 10 + 3 * 1 = 23 and check the decision.",
      "output": "cheapest line: 40 cost: 23\nchoice: threshold 40\nreason: a missed yes costs 10 and a false yes costs 1; threshold 40 has the lowest total cost 23.\nwritten down: True\n"
    },
    "task": "Use these twelve fixed project memos as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:memos}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. Set {{v:miss_cost}} = {{n:10}} and {{v:false_cost}} = {{n:1}}. For {{v:cases}} in [{{n:35}}, {{n:55}}, {{n:75}}], compute the cost and find the lowest cost and its threshold. Print the cheapest cases and cost, the choice cases, the reason giving both prices and total cost, and {{s:\"written down: True\"}}. Show these exact output lines:\n{{out:cheapest line: 35 cost: 24\\nchoice: threshold 35\\nreason: a missed yes costs 10 and a false yes costs 1; threshold 35 has the lowest total cost 24.\\nwritten down: true}}",
    "expected": "cheapest line: 35 cost: 24\nchoice: threshold 35\nreason: a missed yes costs 10 and a false yes costs 1; threshold 35 has the lowest total cost 24.\nwritten down: true",
    "hint": "Join text and numbers with plus signs for the reason sentence, and print True for the written-down check.",
    "require": {
      "re": /cheapest cases:[\s\S]*choice:\s*threshold[\s\S]*reason:[\s\S]*written down:/,
      "message": "Write the project threshold choice, its reason and the written-down cases.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "checks before sharing",
    "ref": {
      "title": "checks before sharing",
      "text": "Before sharing a report, run a few plain checks. The project must have 12 rows.",
      "code": "print(\"rows are 12:\", len(rows) == 12)\nprint(\"chosen line is cheapest:\", costs[lines.index(best_line)] == min(costs))",
      "line": "Before sharing a report, run a few plain checks"
    },
    "lesson": {
      "lead": "Run four checks on the 12 project rows at lines 40, 60 and 80. Print one labelled line for each: rows are 12, all tables sum to 12, precision and recall within 0 and 1, and chosen line is cheapest. Use the standard cost rule with a missed yes at 10 and a false yes at 1.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line).",
        "Loop over lines 40, 60 and 80. Check each table sum against 12, check both rates sit between 0 and 1, and collect standard costs.",
        "Set best_line to the cheapest line. Print rows are 12, all tables sum to 12, precision and recall within 0 and 1, and chosen line is cheapest."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [my_rulings[0] for my_rulings in rows]\nscores = [my_rulings[1] for my_rulings in rows]\nlines = [40, 60, 80]\ntables_ok = True\nrates_ok = True\ncosts = []\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    if tp + fp + fn + tn != len(rows):\n        tables_ok = False\n    precision = tp / (tp + fp)\n    recall = tp / (tp + fn)\n    if not (0 <= precision <= 1 and 0 <= recall <= 1):\n        rates_ok = False\n    costs.append(fn * 10 + fp * 1)\nbest_line = lines[0]\nfor line, cost in zip(lines, costs):\n    if cost < costs[lines.index(best_line)]:\n        best_line = line\nprint(\"rows are 12:\", len(rows) == 12)\nprint(\"all tables sum to 12:\", tables_ok)\nprint(\"precision and recall within 0 and 1:\", rates_ok)\nprint(\"chosen line is cheapest:\", costs[lines.index(best_line)] == min(costs))",
      "tip": "All four checks print True. The four cells of each table add to 12, both rates stay between 0 and 1, and line 40 has cost 23, the smallest of 23, 31 and 40. Checks do not choose the line; they catch slips in the report before someone else finds them.",
      "output": "rows are 12: True\nall tables sum to 12: True\nprecision and recall within 0 and 1: True\nchosen line is cheapest: True\n"
    },
    "task": "Use these twelve fixed project entries as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:entries}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. Loop over lines [{{n:35}}, {{n:55}}, {{n:75}}]. Check that each table sums to twelve, that precision and recall lie between zero and one, and collect costs with a missed yes at {{n:10}} and a false yes at {{n:1}}. Set {{v:best_line}} to the cheapest line and print four check lines: entries are twelve, all tables sum to twelve, precision and recall within zero and one, and chosen line is cheapest. Show these exact output lines:\n{{out:rows are 12: true\\nall tables sum to 12: true\\nprecision and recall within 0 and 1: true\\nchosen line is cheapest: true}}",
    "expected": "rows are 12: true\nall tables sum to 12: true\nprecision and recall within 0 and 1: true\nchosen line is cheapest: true",
    "hint": "Start with tables_ok and rates_ok as True and set one to False if a check fails. Print each check label followed by its boolean.",
    "require": {
      "re": /tables_ok\s*=\s*True[\s\S]*rates_ok\s*=\s*True[\s\S]*for\s+line\s+in\s+lines[\s\S]*entries are 12:[\s\S]*all tables sum to 12:[\s\S]*chosen line is cheapest:/,
      "message": "Run the four report checks on three project thresholds and print each check.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "guards at both ends",
    "intro": "No new words. Pick eight rows and two guard lines, then check sums and guarded rates.",
    "task": "Pick {{n:8}} rows of your own, each a label {{n:0}} or {{n:1}} and a score from {{n:0}} to {{n:100}}. Save them as a list called {{v:rows}}, build {{v:labels}} and {{v:scores}}, write {{fn:counts}} and a guarded {{fn:rate}} helper. Pick a low {{v:line}} below every score and a high {{v:line}} above every score. For each line with score > line, print all four counts, guarded precision and recall, and whether the four counts add up to the row count as sum ok: true or false. Print checks pass: true when both sums are right, then a short summary sentence.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+counts\s*\()(?=[\s\S]*def\s+rate\s*\()(?=[\s\S]*sum\s+ok)(?=[\s\S]*checks\s+pass)(?=[\s\S]*print\s*\()/,
      "message": "Write counts() and rate(), test a low and a high line, check each sum and print the pass verdict."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "compact report per line",
    "ref": {
      "title": "one line per threshold",
      "text": "A compact report puts every number for one threshold on one line. Start with the line, then tp, fp, fn, tn, precision with its counts, recall with its counts, and cost.",
      "code": "for line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line:\", line, \"tp:\", tp, \"fp:\", fp, \"fn:\", fn, \"tn:\", tn, \"cost:\", fn * 10 + fp * 1)",
      "line": "A compact report puts every number for one threshold on one line"
    },
    "lesson": {
      "lead": "Print a compact report for the 12 project rows at lines 40, 60 and 80. Print the row count, then one line per threshold with tp, fp, fn, tn, precision with counts, recall with counts and cost with a missed yes at 10 and a false yes at 1.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line).",
        "Print rows with len(rows).",
        "For line in [40, 60, 80], get tp, fp, fn and tn and print line, tp, fp, fn, tn, precision tp / (tp + fp) with counts, recall tp / (tp + fn) with counts, and cost fn * 10 + fp * 1."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]\nprint(\"rows:\", len(rows))\nfor line in [40, 60, 80]:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    print(\"line:\", line, \"tp:\", tp, \"fp:\", fp, \"fn:\", fn, \"tn:\", tn, \"precision:\", tp, \"/\", tp + fp, \"=\", round(tp / (tp + fp), 2), \"recall:\", tp, \"/\", tp + fn, \"=\", round(tp / (tp + fn), 2), \"cost:\", fn * 10 + fp * 1)",
      "tip": "Line 40 prints tp 4, fp 3, fn 2, tn 3, precision 4 / 7 = 0.57, recall 4 / 6 = 0.67 and cost 23. Line 60 shows precision 0.75, recall 0.5 and cost 31. Line 80 shows precision 1.0, recall 0.33 and cost 40. Every number sits beside the counts that made it.",
      "output": "rows: 12\nline: 40 tp: 4 fp: 3 fn: 2 tn: 3 precision: 4 / 7 = 0.57 recall: 4 / 6 = 0.67 cost: 23\nline: 60 tp: 3 fp: 1 fn: 3 tn: 5 precision: 3 / 4 = 0.75 recall: 3 / 6 = 0.5 cost: 31\nline: 80 tp: 2 fp: 0 fn: 4 tn: 6 precision: 2 / 2 = 1.0 recall: 2 / 6 = 0.33 cost: 40\n"
    },
    "task": "Use these twelve fixed project points as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:points}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. Print the row count. For {{v:line}} in [{{n:35}}, {{n:55}}, {{n:75}}], print one compact line with the line, tp, fp, fn, tn, precision with counts, recall with counts and cost with a missed yes at {{n:10}} and a false yes at {{n:1}}. Show these exact output lines:\n{{out:rows: 12\\nline: 35 tp: 4 fp: 4 fn: 2 tn: 2 precision: 4 / 8 = 0.5 recall: 4 / 6 = 0.67 cost: 24\\nline: 55 tp: 3 fp: 2 fn: 3 tn: 4 precision: 3 / 5 = 0.6 recall: 3 / 6 = 0.5 cost: 32\\nline: 75 tp: 1 fp: 1 fn: 5 tn: 5 precision: 1 / 2 = 0.5 recall: 1 / 6 = 0.17 cost: 51}}",
    "expected": "rows: 12\nline: 35 tp: 4 fp: 4 fn: 2 tn: 2 precision: 4 / 8 = 0.5 recall: 4 / 6 = 0.67 cost: 24\nline: 55 tp: 3 fp: 2 fn: 3 tn: 4 precision: 3 / 5 = 0.6 recall: 3 / 6 = 0.5 cost: 32\nline: 75 tp: 1 fp: 1 fn: 5 tn: 5 precision: 1 / 2 = 0.5 recall: 1 / 6 = 0.17 cost: 51",
    "hint": "Print every item for one threshold on a single print call, then loop to the next threshold.",
    "require": {
      "re": /print\s*\(\s*"rows:"[\s\S]*for\s+line\s+in\s*\[\s*35\s*,\s*55\s*,\s*75\s*\][\s\S]*"line:",\s*line,\s*"tp:"/,
      "message": "Print one compact report line per threshold with all four counts, both rates and the cost.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "the full project report",
    "ref": {
      "title": "full project report",
      "text": "The full project report brings every piece together for the three lines.",
      "code": "print(\"rows:\", len(rows))\nprint(\"choice: threshold\", best_line)\nprint(\"reason: a missed yes costs 10 and a false yes costs 1; threshold \" + str(best_line) + \" has the lowest total cost \" + str(best_cost) + \".\")",
      "line": "The full project report brings every piece together for the three lines"
    },
    "lesson": {
      "lead": "Print the full report for the 12 project rows at lines 40, 60 and 80. Include rows, three aligned tables with sum checks, precision and recall with counts, cost with a missed yes at 10 and a false yes at 1, the cheapest line, the choice and the reason, and the caution sentence.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line). Print rows.",
        "For line in [40, 60, 80], print the line, the aligned table, the sum check, precision and recall with counts, and cost = fn * 10 + fp * 1, keeping the costs.",
        "Find the cheapest line. Print cheapest line and cost, choice: threshold, the reason with 10, 1, best_line and best_cost, and the exact caution sentence."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [row[0] for row in rows]\nscores = [row[1] for row in rows]\nlines = [40, 60, 80]\ncosts = []\nprint(\"rows:\", len(rows))\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    costs.append(fn * 10 + fp * 1)\n    print(\"line:\", line)\n    print(\"\".ljust(12) + \"said yes\".rjust(10) + \"said no\".rjust(10))\n    print(\"was yes\".ljust(12) + str(tp).rjust(10) + str(fn).rjust(10))\n    print(\"was no\".ljust(12) + str(fp).rjust(10) + str(tn).rjust(10))\n    print(\"sum check:\", tp + fp + fn + tn, \"==\", len(labels), tp + fp + fn + tn == len(labels))\n    print(\"precision:\", tp, \"/\", tp + fp, \"=\", round(tp / (tp + fp), 2), \"recall:\", tp, \"/\", tp + fn, \"=\", round(tp / (tp + fn), 2), \"cost:\", fn * 10 + fp * 1)\nbest_line = lines[0]\nbest_cost = costs[0]\nfor line, cost in zip(lines, costs):\n    if cost < best_cost:\n        best_cost = cost\n        best_line = line\nprint(\"cheapest line:\", best_line, \"cost:\", best_cost)\nprint(\"choice: threshold\", best_line)\nprint(\"reason: a missed yes costs 10 and a false yes costs 1; threshold \" + str(best_line) + \" has the lowest total cost \" + str(best_cost) + \".\")\nprint(\"decide which mistake hurts more before you pick the line, and write the choice down.\")",
      "tip": "The report shows 12 rows. Each table sums to 12. Lines 40, 60 and 80 give precision and recall of 0.57 and 0.67, 0.75 and 0.5, and 1.0 and 0.33. Their costs are 23, 31 and 40, so the choice is threshold 40 with the reason printed. The caution closes the report.",
      "output": "rows: 12\nline: 40\n              said yes   said no\nwas yes              4         2\nwas no               3         3\nsum check: 12 == 12 True\nprecision: 4 / 7 = 0.57 recall: 4 / 6 = 0.67 cost: 23\nline: 60\n              said yes   said no\nwas yes              3         3\nwas no               1         5\nsum check: 12 == 12 True\nprecision: 3 / 4 = 0.75 recall: 3 / 6 = 0.5 cost: 31\nline: 80\n              said yes   said no\nwas yes              2         4\nwas no               0         6\nsum check: 12 == 12 True\nprecision: 2 / 2 = 1.0 recall: 2 / 6 = 0.33 cost: 40\ncheapest line: 40 cost: 23\nchoice: threshold 40\nreason: a missed yes costs 10 and a false yes costs 1; threshold 40 has the lowest total cost 23.\ndecide which mistake hurts more before you pick the line, and write the choice down.\n"
    },
    "task": "Use these twelve fixed project visits as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:visits}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. Print the row count. For {{v:line}} in [{{n:35}}, {{n:55}}, {{n:75}}], print the line, an aligned two by two table, the sum check, precision and recall with counts, and cost with a missed yes at {{n:10}} and a false yes at {{n:1}}; keep the costs. Find the cheapest line and print it with its cost, the choice, the reason with both prices and total cost, and the caution {{s:\"decide which mistake hurts more before you pick the line, and write the choice down.\"}} Show these exact output lines:\n{{out:rows: 12\\nline: 35\\nsaid yes said no\\nwas yes 4 2\\nwas no 4 2\\nsum check: 12 == 12 true\\nprecision: 4 / 8 = 0.5 recall: 4 / 6 = 0.67 cost: 24\\nline: 55\\nsaid yes said no\\nwas yes 3 3\\nwas no 2 4\\nsum check: 12 == 12 true\\nprecision: 3 / 5 = 0.6 recall: 3 / 6 = 0.5 cost: 32\\nline: 75\\nsaid yes said no\\nwas yes 1 5\\nwas no 1 5\\nsum check: 12 == 12 true\\nprecision: 1 / 2 = 0.5 recall: 1 / 6 = 0.17 cost: 51\\ncheapest line: 35 cost: 24\\nchoice: threshold 35\\nreason: a missed yes costs 10 and a false yes costs 1; threshold 35 has the lowest total cost 24.\\ndecide which mistake hurts more before you pick the line, and write the choice down.}}",
    "expected": "rows: 12\nline: 35\nsaid yes said no\nwas yes 4 2\nwas no 4 2\nsum check: 12 == 12 true\nprecision: 4 / 8 = 0.5 recall: 4 / 6 = 0.67 cost: 24\nline: 55\nsaid yes said no\nwas yes 3 3\nwas no 2 4\nsum check: 12 == 12 true\nprecision: 3 / 5 = 0.6 recall: 3 / 6 = 0.5 cost: 32\nline: 75\nsaid yes said no\nwas yes 1 5\nwas no 1 5\nsum check: 12 == 12 true\nprecision: 1 / 2 = 0.5 recall: 1 / 6 = 0.17 cost: 51\ncheapest line: 35 cost: 24\nchoice: threshold 35\nreason: a missed yes costs 10 and a false yes costs 1; threshold 35 has the lowest total cost 24.\ndecide which mistake hurts more before you pick the line, and write the choice down.",
    "hint": "This is the full report: tables first, then rates and costs, then the cheapest line, choice, reason and caution.",
    "require": {
      "re": /print\s*\(\s*"rows:"[\s\S]*\.ljust\s*\(\s*12\s*\)[\s\S]*sum check:[\s\S]*precision:[\s\S]*cheapest line:[\s\S]*decide which mistake hurts more/,
      "message": "Print the full project report with three tables, rates, costs, the cheapest line, the choice, reason and caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "choice under two prices",
    "ref": {
      "title": "choice under two prices",
      "text": "The same 12 rows can lead to two different written choices when the cost of each mistake changes.",
      "code": "print(\"standard choice: threshold\", best_standard, \"cost:\", best_standard_cost)\nprint(\"reversed choice: threshold\", best_reversed, \"cost:\", best_reversed_cost)",
      "line": "The same 12 rows can lead to two different written choices when the cost of each mistake changes"
    },
    "lesson": {
      "lead": "On the 12 project rows at lines 40, 60 and 80, compute standard costs with missed yes 10 and false yes 1, and reversed costs with missed yes 1 and false yes 10. Find the cheapest line for each rule and print the choice and reason for both.",
      "steps": [
        "Store the 12 fixed rows, build labels and scores, and write counts(labels, scores, line).",
        "For line in [40, 60, 80], collect standard costs fn * 10 + fp * 1 and reversed costs fn * 1 + fp * 10.",
        "Find the cheapest line and cost for each rule. Print standard choice, standard reason, reversed choice and reversed reason, each with both prices and the winning total."
      ],
      "code": "rows = [\n    (1, 95),\n    (1, 85),\n    (1, 70),\n    (0, 65),\n    (1, 55),\n    (0, 50),\n    (0, 45),\n    (1, 35),\n    (0, 30),\n    (1, 25),\n    (0, 20),\n    (0, 10)\n]\ndef counts(labels, scores, line):\n    tp = fp = fn = tn = 0\n    for label, score in zip(labels, scores):\n        pred = 1 if score > line else 0\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\nlabels = [my_ratings[0] for my_ratings in rows]\nscores = [my_ratings[1] for my_ratings in rows]\nlines = [40, 60, 80]\nstandard = []\nreversed_costs = []\nfor line in lines:\n    tp, fp, fn, tn = counts(labels, scores, line)\n    standard.append(fn * 10 + fp * 1)\n    reversed_costs.append(fn * 1 + fp * 10)\nbest_standard = lines[0]\nfor line, cost in zip(lines, standard):\n    if cost < standard[lines.index(best_standard)]:\n        best_standard = line\nbest_reversed = lines[0]\nfor line, cost in zip(lines, reversed_costs):\n    if cost < reversed_costs[lines.index(best_reversed)]:\n        best_reversed = line\nstandard_cost = standard[lines.index(best_standard)]\nreversed_cost = reversed_costs[lines.index(best_reversed)]\nprint(\"standard choice: threshold\", best_standard, \"cost:\", standard_cost)\nprint(\"standard reason: a missed yes costs 10 and a false yes costs 1; threshold \" + str(best_standard) + \" has the lowest total cost \" + str(standard_cost) + \".\")\nprint(\"reversed choice: threshold\", best_reversed, \"cost:\", reversed_cost)\nprint(\"reversed reason: a missed yes costs 1 and a false yes costs 10; threshold \" + str(best_reversed) + \" has the lowest total cost \" + str(reversed_cost) + \".\")",
      "tip": "Under the standard rule threshold 40 wins with cost 23, because missed yes rows cost 10 each. Under the reversed rule threshold 80 wins with cost 4, because false yes rows cost 10 each. Both choices are written down with the price that drove them, so a reader can see why the same rows gave two different lines.",
      "output": "standard choice: threshold 40 cost: 23\nstandard reason: a missed yes costs 10 and a false yes costs 1; threshold 40 has the lowest total cost 23.\nreversed choice: threshold 80 cost: 4\nreversed reason: a missed yes costs 1 and a false yes costs 10; threshold 80 has the lowest total cost 4.\n"
    },
    "task": "Use these twelve fixed project events as label and score pairs: [{{n:1}}, {{n:94}}], [{{n:0}}, {{n:82}}], [{{n:1}}, {{n:73}}], [{{n:0}}, {{n:61}}], [{{n:1}}, {{n:57}}], [{{n:0}}, {{n:48}}], [{{n:1}}, {{n:44}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:31}}], [{{n:1}}, {{n:26}}], [{{n:0}}, {{n:17}}], [{{n:1}}, {{n:9}}]. Store them as {{v:events}}, build {{v:labels}} and {{v:scores}}, and write {{fn:counts}}. For {{v:logs}} in [{{n:35}}, {{n:55}}, {{n:75}}], collect a standard cost with missed yes {{n:10}} and false yes {{n:1}}, and a reversed cost with missed yes {{n:1}} and false yes {{n:10}}. Find the cheapest logs and cost for each rule, and print a choice logs and a reason logs for each rule giving the threshold, both prices and the lowest total cost. Show these exact output lines:\n{{out:standard choice: threshold 35 cost: 24\\nstandard reason: a missed yes costs 10 and a false yes costs 1; threshold 35 has the lowest total cost 24.\\nreversed choice: threshold 75 cost: 15\\nreversed reason: a missed yes costs 1 and a false yes costs 10; threshold 75 has the lowest total cost 15.}}",
    "expected": "standard choice: threshold 35 cost: 24\nstandard reason: a missed yes costs 10 and a false yes costs 1; threshold 35 has the lowest total cost 24.\nreversed choice: threshold 75 cost: 15\nreversed reason: a missed yes costs 1 and a false yes costs 10; threshold 75 has the lowest total cost 15.",
    "hint": "Print the standard choice and reason first, then the reversed choice and reason. Use the chosen threshold's cost in each reason.",
    "require": {
      "re": /standard\s*\.append\s*\(\s*fn\s*\*\s*10\s*\+\s*fp\s*\*\s*1\s*\)[\s\S]*reversed_costs\s*\.append\s*\(\s*fn\s*\*\s*1\s*\+\s*fp\s*\*\s*10\s*\)[\s\S]*standard choice:[\s\S]*standard reason:[\s\S]*reversed choice:[\s\S]*reversed reason:/,
      "message": "Find the cheapest project logs under both price rules and print the choice and reason for each.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "two prices, two guards",
    "intro": "Report a small project at three lines, guard both ends and pick a cheapest line under two price rules.",
    "steps": [
      "Store the 12 exit rows of (label, score) and split labels and scores.",
      "For lines 30, 50 and 70, print an aligned two by two table with a sum check, precision and recall with counts, and the cost with missed yes 10 and false yes 1.",
      "Print the cheapest line, the choice and its reason, the caution sentence, and the closing line."
    ],
    "task": "Use these eight label and score rows: [{{n:1}}, {{n:92}}], [{{n:0}}, {{n:77}}], [{{n:1}}, {{n:63}}], [{{n:1}}, {{n:48}}], [{{n:0}}, {{n:39}}], [{{n:0}}, {{n:26}}], [{{n:1}}, {{n:14}}], [{{n:0}}, {{n:6}}]. Store {{v:rows}}, build {{v:labels}} and {{v:scores}}, write {{fn:counts}} and a guarded {{fn:rate}} helper. Print the row count. For {{v:line}} in [{{n:0}}, {{n:45}}, {{n:101}}] with score > line, print guarded precision and recall and both costs: standard missed yes {{n:12}} false yes {{n:2}}, reversed missed yes {{n:2}} false yes {{n:12}}. Print the cheapest line and cost for each rule as standard choice and reversed choice lines. Show these exact output lines: {{out:rows: 8\\nline: 0 precision: 0.5 recall: 1.0 standard cost: 8 reversed cost: 48\\nline: 45 precision: 0.75 recall: 0.75 standard cost: 14 reversed cost: 14\\nline: 101 precision: undefined (said yes to nothing) recall: 0.0 standard cost: 48 reversed cost: 8\\nstandard choice: threshold 0 cost: 8\\nreversed choice: threshold 101 cost: 8}}",
    "expected": "rows: 8\nline: 0 precision: 0.5 recall: 1.0 standard cost: 8 reversed cost: 48\nline: 45 precision: 0.75 recall: 0.75 standard cost: 14 reversed cost: 14\nline: 101 precision: undefined (said yes to nothing) recall: 0.0 standard cost: 48 reversed cost: 8\nstandard choice: threshold 0 cost: 8\nreversed choice: threshold 101 cost: 8",
    "require": {
      "re": /(?=[\s\S]*def\s+counts\s*\()(?=[\s\S]*def\s+rate\s*\()(?=[\s\S]*101)(?=[\s\S]*\*\s*12\b)(?=[\s\S]*\*\s*2\b)/,
      "message": "Report guarded rates at 0, 45 and 101, total both cost rules and print the cheapest line for each rule."
    }
  }
];
