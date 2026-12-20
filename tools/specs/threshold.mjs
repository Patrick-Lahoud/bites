const T1 = 'hours = 7.5\ncutoff = 6\nguess = hours > cutoff\nprint("hours:", hours)\nprint("cut-off:", cutoff)\nprint("guess:", guess)\nprint("more than the cut-off says yes")';

const T3_BORDER =
  "[(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, True), (5, True), (5.5, False), (6, True), (6.5, True), (7, True)]";
const T3 = `border = ${T3_BORDER}\ncutoff = 4.5\nprint("hours passed guess")\nfor hours, passed in border:\n    guess = hours > cutoff\n    print(hours, passed, guess)\nprint("more than the cut-off says yes")`;

const T3_BAD1 = `border = ${T3_BORDER}
cutoff = 4.5
print("hours passed guess")
for hours, passed in border:
    guess = hours > cutoff
print("2.5 false false")
print("3 false false")
print("3.5 false false")
print("4 false false")
print("4 false false")
print("4.5 false false")
print("5 true true")
print("5 true true")
print("5.5 false true")
print("6 true true")
print("6.5 true true")
print("7 true true")
print("more than the cut-off says yes")`;

const T3_BAD2 = `border = ${T3_BORDER}
cutoff = 4.5
print("hours passed guess")
for hours, passed in border:
    guess = hours > cutoff and hours < 8
    print(hours, passed, guess)
print("more than the cut-off says yes")`;

const T28 = 'new_hours = [5.0, 6.0, 7.0]\ncutoff = 5.5\ndef predict(hours, cutoff):\n    return hours > cutoff\nprint("hours guess")\nfor hours in new_hours:\n    guess = predict(hours, cutoff)\n    print(hours, guess)\nprint("cut-off:", cutoff)\nprint("rows shown:", len(new_hours))';

const T28_BAD1 = 'new_hours = [5.0, 6.0, 7.0]\ncutoff = 5.5\ndef predict(hours, cutoff):\n    return hours >= cutoff\nprint("hours guess")\nfor hours in new_hours:\n    guess = predict(hours, cutoff)\n    print(hours, guess)\nprint("cut-off:", cutoff)\nprint("rows shown:", len(new_hours))';

const T28_BAD2 = 'new_hours = [5.0, 6.0, 7.0]\ncutoff = 5.5\ndef predict(hours, cutoff):\n    return hours > cutoff\nprint("hours guess")\nfor hours in new_hours:\n    guess = predict(hours, cutoff)\nprint("5.0 false")\nprint("6.0 true")\nprint("7.0 true")\nprint("cut-off:", cutoff)\nprint("rows shown:", len(new_hours))';

export const SPECS = [
  {
    key: "threshold:1",
    cases: [
      { set: { hours: 8.5 }, label: "hours = 8.5" },
      { set: { cutoff: 5 }, label: "cutoff = 5" }
    ],
    good: [T1],
    bad: [
      {
        name: "prints the shown values directly",
        code: 'hours = 7.5\ncutoff = 6\nguess = hours > cutoff\nprint("hours: 7.5")\nprint("cut-off: 6")\nprint("guess: true")\nprint("more than the cut-off says yes")'
      }
    ]
  },
  {
    key: "threshold:3",
    cases: [
      { set: { cutoff: 5 }, label: "cutoff = 5" },
      { set: { border: [[2.0, false], [5.5, false], [9.0, true]] }, label: "three other rows, one at 9 hours" }
    ],
    good: [T3],
    bad: [
      { name: "prints the shown table directly", code: T3_BAD1 },
      { name: "only guesses below 8 hours", code: T3_BAD2 }
    ]
  },
  {
    key: "threshold:28",
    cases: [
      { set: { cutoff: 4.0 }, label: "cutoff = 4.0" },
      { set: { new_hours: [4.5, 5.5, 6.5] }, label: "new_hours = [4.5, 5.5, 6.5]" },
      {
        call: "print(predict(5.5, 5.5))\nprint(predict(5.6, 5.5))\nprint(predict(5.4, 5.5))",
        label: "predict at the cut-off 5.5"
      }
    ],
    good: [T28],
    bad: [
      { name: "uses >= at the cut-off", code: T28_BAD1 },
      { name: "hardcodes the table rows", code: T28_BAD2 }
    ]
  }
  ,{
    key: "threshold:7",
    cases: [
      {
        set: { fence: [[1, false], [2, false], [3, false], [4, true], [5, false], [6, false], [7, true], [8, true]] },
        label: "eight other rows"
      },
      {
        set: { fence: [[1, false], [2, true], [3, false], [4, true], [5, false], [6, true]] },
        label: "two cut-offs tie for the most right guesses"
      }
    ],
    good: [
      'fence = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, True), (5, True), (5.5, False), (6, True), (6.5, True), (7, True)]\nbest_cut = 0\nbest_right = -1\nfor step in range(5, 15):\n    cutoff = step * 0.5\n    right = 0\n    for hours, passed in fence:\n        guess = hours > cutoff\n        if guess == passed:\n            right += 1\n    print("cut-off:", cutoff, "accuracy:", str(round(right / len(fence) * 100, 2)) + "%")\n    if right > best_right:\n        best_right = right\n        best_cut = cutoff\nprint("best cut-off:", best_cut, "accuracy:", str(round(best_right / len(fence) * 100, 2)) + "%")',
      'fence = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, True), (5, True), (5.5, False), (6, True), (6.5, True), (7, True)]\nbest_cut = 0\nbest_right = -1\nfor step in range(5, 15):\n    cutoff = step * 0.5\n    right = sum(1 for hours, passed in fence if (hours > cutoff) == passed)\n    print("cut-off:", cutoff, "accuracy:", str(round(right / len(fence) * 100, 2)) + "%")\n    if right > best_right:\n        best_right = right\n        best_cut = cutoff\nprint("best cut-off:", best_cut, "accuracy:", str(round(best_right / len(fence) * 100, 2)) + "%")'
    ],
    bad: [
      {
        name: "prints the shown table directly",
        code: 'fence = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, True), (5, True), (5.5, False), (6, True), (6.5, True), (7, True)]\nbest_cut = 4.5\nbest_right = 11\nfor step in range(5, 15):\n    cutoff = step * 0.5\n    right = 0\n    if right > best_right:\n        best_right = right\n        best_cut = cutoff\nprint(\"cut-off: 2.5 accuracy: 50.0%\")\nprint(\"cut-off: 3.0 accuracy: 58.33%\")\nprint(\"cut-off: 3.5 accuracy: 66.67%\")\nprint(\"cut-off: 4.0 accuracy: 83.33%\")\nprint(\"cut-off: 4.5 accuracy: 91.67%\")\nprint(\"cut-off: 5.0 accuracy: 75.0%\")\nprint(\"cut-off: 5.5 accuracy: 83.33%\")\nprint(\"cut-off: 6.0 accuracy: 75.0%\")\nprint(\"cut-off: 6.5 accuracy: 66.67%\")\nprint(\"cut-off: 7.0 accuracy: 58.33%\")\nprint(\"best cut-off: 4.5 accuracy: 91.67%\")'
      },
      {
        name: "takes the later cut-off on a tie",
        code: 'fence = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, True), (5, True), (5.5, False), (6, True), (6.5, True), (7, True)]\nbest_cut = 0\nbest_right = -1\nfor step in range(5, 15):\n    cutoff = step * 0.5\n    right = 0\n    for hours, passed in fence:\n        guess = hours > cutoff\n        if guess == passed:\n            right += 1\n    print("cut-off:", cutoff, "accuracy:", str(round(right / len(fence) * 100, 2)) + "%")\n    if right > best_right:\n        best_right = right\n        best_cut = cutoff\n    elif right == best_right:\n        best_cut = cutoff\nprint("best cut-off:", best_cut, "accuracy:", str(round(best_right / len(fence) * 100, 2)) + "%")'
      }
    ]
  },
  {
    key: "threshold:11",
    cases: [
      {
        set: { line: { kind: "line", slope: 6, intercept: 20, trained_on: 12 } },
        label: "line with slope 6 and intercept 20"
      },
      {
        set: { line: { kind: "line", slope: 2, intercept: 20, trained_on: 12 } },
        label: "line with slope 2 and intercept 20"
      }
    ],
    good: [
      'line = {"kind": "line", "slope": 3.5, "intercept": 32, "trained_on": 12}\ndef predict_line(line, x):\n    return line["slope"] * x + line["intercept"]\nprint("hours pred guess")\nfor hours in range(4, 10):\n    hours = float(hours)\n    pred = predict_line(line, hours)\n    guess = pred >= 60\n    print(hours, pred, guess)\nprint("score 60 or more says pass")'
    ],
    bad: [
      {
        name: "prints the shown rows directly",
        code: 'line = {"kind": "line", "slope": 3.5, "intercept": 32, "trained_on": 12}\ndef predict_line(line, x):\n    return line["slope"] * x + line["intercept"]\nprint("hours pred guess")\nfor hours in range(4, 10):\n    hours = float(hours)\n    pred = predict_line(line, hours)\n    guess = pred >= 60\nprint("4.0 46.0 false")\nprint("5.0 49.5 false")\nprint("6.0 53.0 false")\nprint("7.0 56.5 false")\nprint("8.0 60.0 true")\nprint("9.0 63.5 true")\nprint("score 60 or more says pass")'
      },
      {
        name: "says yes for every hour from 8 up",
        code: 'line = {"kind": "line", "slope": 3.5, "intercept": 32, "trained_on": 12}\ndef predict_line(line, x):\n    return line["slope"] * x + line["intercept"]\nprint("hours pred guess")\nfor hours in range(4, 10):\n    hours = float(hours)\n    pred = predict_line(line, hours)\n    guess = pred >= 60 if hours < 8 else True\n    print(hours, pred, guess)\nprint("score 60 or more says pass")'
      }
    ]
  },
  {
    key: "threshold:18",
    cases: [
      {
        set: { rows: [[1, false], [2, false], [3, false], [4, false], [4.5, true], [5, true], [5.5, false], [6, false], [6.5, false], [7, true], [8, false], [9, false], [10, true]] },
        label: "thirteen other rows with fewer yes answers"
      },
      {
        set: { rows: [[1, false], [2, false], [3, false], [4, false]] },
        label: "four no rows only: every cut-off from 4 up ties"
      }
    ],
    good: [
      'rows = [(2.0, False), (3.0, False), (3.5, False), (4.0, False), (4.5, False), (5.0, True), (5.5, False), (6.0, True), (6.5, False), (7.0, False), (7.5, True), (8.0, True), (8.5, False)]\ndef stats(rows, cutoff):\n    tp = tn = fp = fn = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess and passed:\n            tp += 1\n        elif guess and not passed:\n            fp += 1\n        elif not guess and passed:\n            fn += 1\n        else:\n            tn += 1\n    acc = (tp + tn) / len(rows) * 100\n    tpr = tp / (tp + fn) if tp + fn else 0\n    tnr = tn / (tn + fp) if tn + fp else 0\n    bal = (tpr + tnr) / 2 * 100\n    return acc, bal, fp, fn\nbest_acc = None\nbest_bal = None\nfor step in range(21):\n    cutoff = step * 0.5\n    acc, bal, fp, fn = stats(rows, cutoff)\n    if best_acc is None or acc > best_acc[1]:\n        best_acc = (cutoff, acc, bal, fp, fn)\n    if best_bal is None or bal > best_bal[2]:\n        best_bal = (cutoff, acc, bal, fp, fn)\nprint("best accuracy cut-off:", best_acc[0])\nprint("accuracy percent:", str(round(best_acc[1], 2)) + "%")\nprint("balanced percent:", str(round(best_acc[2], 2)) + "%")\nprint("best balanced cut-off:", best_bal[0])\nprint("accuracy percent:", str(round(best_bal[1], 2)) + "%")\nprint("balanced percent:", str(round(best_bal[2], 2)) + "%")\nprint("said yes when answer was no:", best_bal[3])\nprint("said no when answer was yes:", best_bal[4])\nprint("missed yes for accuracy winner:", best_acc[4])\nprint("missed yes for balanced winner:", best_bal[4])\nprint("what you built: an accuracy trap and a balanced pick.")'
    ],
    bad: [
      {
        name: "takes the later cut-off on a tie",
        code: 'rows = [(2.0, False), (3.0, False), (3.5, False), (4.0, False), (4.5, False), (5.0, True), (5.5, False), (6.0, True), (6.5, False), (7.0, False), (7.5, True), (8.0, True), (8.5, False)]\ndef stats(rows, cutoff):\n    tp = tn = fp = fn = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess and passed:\n            tp += 1\n        elif guess and not passed:\n            fp += 1\n        elif not guess and passed:\n            fn += 1\n        else:\n            tn += 1\n    acc = (tp + tn) / len(rows) * 100\n    tpr = tp / (tp + fn) if tp + fn else 0\n    tnr = tn / (tn + fp) if tn + fp else 0\n    bal = (tpr + tnr) / 2 * 100\n    return acc, bal, fp, fn\nbest_acc = None\nbest_bal = None\nfor step in range(21):\n    cutoff = step * 0.5\n    acc, bal, fp, fn = stats(rows, cutoff)\n    if best_acc is None or acc >= best_acc[1]:\n        best_acc = (cutoff, acc, bal, fp, fn)\n    if best_bal is None or bal >= best_bal[2]:\n        best_bal = (cutoff, acc, bal, fp, fn)\nprint("best accuracy cut-off:", best_acc[0])\nprint("accuracy percent:", str(round(best_acc[1], 2)) + "%")\nprint("balanced percent:", str(round(best_acc[2], 2)) + "%")\nprint("best balanced cut-off:", best_bal[0])\nprint("accuracy percent:", str(round(best_bal[1], 2)) + "%")\nprint("balanced percent:", str(round(best_bal[2], 2)) + "%")\nprint("said yes when answer was no:", best_bal[3])\nprint("said no when answer was yes:", best_bal[4])\nprint("missed yes for accuracy winner:", best_acc[4])\nprint("missed yes for balanced winner:", best_bal[4])\nprint("what you built: an accuracy trap and a balanced pick.")'
      },
      {
        name: "prints the shown report directly",
        code: 'rows = [(2.0, False), (3.0, False), (3.5, False), (4.0, False), (4.5, False), (5.0, True), (5.5, False), (6.0, True), (6.5, False), (7.0, False), (7.5, True), (8.0, True), (8.5, False)]\ndef stats(rows, cutoff):\n    return 0, 0, 0, 0\nbest_acc = (7.0, 0, 0, 0, 0)\nbest_bal = (4.5, 0, 0, 0, 0)\nprint("best accuracy cut-off: 7.0")\nprint("accuracy percent: 76.92%")\nprint("balanced percent: 69.44%")\nprint("best balanced cut-off: 4.5")\nprint("accuracy percent: 69.23%")\nprint("balanced percent: 77.78%")\nprint("said yes when answer was no: 4")\nprint("said no when answer was yes: 0")\nprint("missed yes for accuracy winner: 2")\nprint("missed yes for balanced winner: 0")\nprint("what you built: an accuracy trap and a balanced pick.")'
      }
    ]
  },
  {
    key: "threshold:20",
    cases: [
      {
        set: { line: { kind: "line", slope: 5.0, intercept: 40.0, trained_on: 12 } },
        label: "line with slope 5.0 and intercept 40.0"
      },
      {
        set: { grade: [[2, 50], [4, 60], [6, 70]] },
        label: "three other grade rows"
      },
      { set: { line: { kind: "line", slope: 1.2345, intercept: 1.111, trained_on: 12 } }, label: "a line with four decimal places" }
    ],
    good: [
      'grade = [(1, 44), (2, 48), (3, 52), (4, 58), (5, 63), (6, 67), (7, 73), (8, 77), (9, 83), (10, 88), (11, 93), (12, 97)]\nline = {"kind": "line", "slope": 4.94, "intercept": 38.14, "trained_on": 12}\ndef predict_line(line, x):\n    return line["slope"] * x + line["intercept"]\nprint("hours score pred")\nfor hours, score in grade:\n    pred = predict_line(line, hours)\n    print(hours, score, round(pred, 2))\nprint("line slope:", line["slope"], "intercept:", line["intercept"])'
    ],
    bad: [
      {
        name: "prints the shown table directly",
        code: 'grade = [(1, 44), (2, 48), (3, 52), (4, 58), (5, 63), (6, 67), (7, 73), (8, 77), (9, 83), (10, 88), (11, 93), (12, 97)]\nline = {"kind": "line", "slope": 4.94, "intercept": 38.14, "trained_on": 12}\ndef predict_line(line, x):\n    return line["slope"] * x + line["intercept"]\n\nfor hours, score in grade:\n    pred = predict_line(line, hours)\nprint("hours score pred")\nprint("1 44 43.08")\nprint("2 48 48.02")\nprint("3 52 52.96")\nprint("4 58 57.9")\nprint("5 63 62.84")\nprint("6 67 67.78")\nprint("7 73 72.72")\nprint("8 77 77.66")\nprint("9 83 82.6")\nprint("10 88 87.54")\nprint("11 93 92.48")\nprint("12 97 97.42")\nprint("line slope:", line["slope"], "intercept:", line["intercept"])'
      },
      {
        name: "rounds predictions to three places",
        code: 'grade = [(1, 44), (2, 48), (3, 52), (4, 58), (5, 63), (6, 67), (7, 73), (8, 77), (9, 83), (10, 88), (11, 93), (12, 97)]\nline = {"kind": "line", "slope": 4.94, "intercept": 38.14, "trained_on": 12}\ndef predict_line(line, x):\n    return line["slope"] * x + line["intercept"]\nprint("hours score pred")\nfor hours, score in grade:\n    pred = predict_line(line, hours)\n    print(hours, score, round(pred, 3))\nprint("line slope:", line["slope"], "intercept:", line["intercept"])'
      }
    ]
  },
  {
    key: "threshold:30",
    cases: [
      {
        set: { rows: [[1, 40, false], [2, 48, true], [3, 55, true], [4, 60, false], [5, 68, true], [6, 75, true], [7, 80, false], [8, 88, true]] },
        label: "eight other triples"
      },
      { set: { new_hours: [2.5, 5.5, 8.5] }, label: "new_hours = [2.5, 5.5, 8.5]" },
      { set: { rows: [[1, 30, false], [2, 40, true], [3, 50, false], [4, 60, true]] }, label: "a line that hits a cut-off exactly" }
    ],
    good: [
      'rows = [(2, 45, False), (3, 52, False), (4, 58, True), (5, 63, False), (6, 70, True), (7, 74, True), (8, 82, False), (9, 88, True), (10, 95, True)]\nnew_hours = [4.5, 6.5, 7.5]\ndef fit_line(rows):\n    n = len(rows)\n    sx = sum(r[0] for r in rows)\n    sy = sum(r[1] for r in rows)\n    sxx = sum(r[0] * r[0] for r in rows)\n    sxy = sum(r[0] * r[1] for r in rows)\n    slope = (n * sxy - sx * sy) / (n * sxx - sx * sx)\n    intercept = (sy - slope * sx) / n\n    return slope, intercept\ndef measure(rows, slope, intercept, cut):\n    tp = tn = fp = fn = 0\n    for hours, score, passed in rows:\n        guess = slope * hours + intercept > cut\n        if guess and passed:\n            tp += 1\n        elif guess and not passed:\n            fp += 1\n        elif not guess and passed:\n            fn += 1\n        else:\n            tn += 1\n    yes = tp + fn\n    no = tn + fp\n    tpr = tp / yes if yes else 0\n    tnr = tn / no if no else 0\n    bal = (tpr + tnr) / 2 * 100\n    acc = (tp + tn) / len(rows) * 100\n    return acc, bal, fp, fn\nslope, intercept = fit_line(rows)\nbest_cut = None\nbest_bal = -1\nbest_acc = best_fp = best_fn = 0\nfor cut in range(0, 101, 5):\n    acc, bal, fp, fn = measure(rows, slope, intercept, cut)\n    if bal > best_bal:\n        best_bal = bal\n        best_cut = cut\n        best_acc, best_fp, best_fn = acc, fp, fn\n_, bal55, _, _ = measure(rows, slope, intercept, 55)\nprint("rows:", len(rows))\nprint("line slope:", round(slope, 2), "intercept:", round(intercept, 2))\nprint("best cut-off:", best_cut)\nprint(f"accuracy percent: {best_acc:.2f}%")\nprint(f"balanced percent: {best_bal:.2f}%")\nprint("said yes when answer was no:", best_fp)\nprint("said no when answer was yes:", best_fn)\nprint(f"cut 55 balanced percent: {bal55:.2f}%")\nprint("kept cut-off beats cut 55:", best_bal > bal55)\nprint("hours score guess")\nfor hours in new_hours:\n    pred = slope * hours + intercept\n    print(hours, round(pred, 2), pred > best_cut)'
    ],
    bad: [
      {
        name: "prints the shown report and table directly",
        code: 'rows = [(2, 45, False), (3, 52, False), (4, 58, True), (5, 63, False), (6, 70, True), (7, 74, True), (8, 82, False), (9, 88, True), (10, 95, True)]\nnew_hours = [4.5, 6.5, 7.5]\ndef fit_line(rows):\n    return 6.12, 32.97\nfor cut in range(0, 101, 5):\n    pass\nprint("rows: 9")\nprint("line slope: 6.12 intercept: 32.97")\nprint("best cut-off: 65")\nprint("accuracy percent: 77.78%")\nprint("balanced percent: 77.50%")\nprint("said yes when answer was no: 1")\nprint("said no when answer was yes: 1")\nprint("cut 55 balanced percent: 75.00%")\nprint("kept cut-off beats cut 55: true")\nprint("hours score guess")\nprint("4.5 60.49 false")\nprint("6.5 72.72 true")\nprint("7.5 78.84 true")'
      },
      {
        name: "uses the raw score instead of the fitted score for new hours",
        code: 'rows = [(2, 45, False), (3, 52, False), (4, 58, True), (5, 63, False), (6, 70, True), (7, 74, True), (8, 82, False), (9, 88, True), (10, 95, True)]\nnew_hours = [4.5, 6.5, 7.5]\ndef fit_line(rows):\n    n = len(rows)\n    sx = sum(r[0] for r in rows)\n    sy = sum(r[1] for r in rows)\n    sxx = sum(r[0] * r[0] for r in rows)\n    sxy = sum(r[0] * r[1] for r in rows)\n    slope = (n * sxy - sx * sy) / (n * sxx - sx * sx)\n    return slope, (sy - slope * sx) / n\ndef measure(rows, slope, intercept, cut):\n    tp = tn = fp = fn = 0\n    for hours, score, passed in rows:\n        guess = slope * hours + intercept >= cut\n        if guess and passed:\n            tp += 1\n        elif guess and not passed:\n            fp += 1\n        elif not guess and passed:\n            fn += 1\n        else:\n            tn += 1\n    yes = tp + fn\n    no = tn + fp\n    tpr = tp / yes if yes else 0\n    tnr = tn / no if no else 0\n    return (tp + tn) / len(rows) * 100, (tpr + tnr) / 2 * 100, fp, fn\nslope, intercept = fit_line(rows)\nbest_cut = None\nbest_bal = -1\nbest_acc = best_fp = best_fn = 0\nfor cut in range(0, 101, 5):\n    acc, bal, fp, fn = measure(rows, slope, intercept, cut)\n    if bal > best_bal:\n        best_bal = bal\n        best_cut = cut\n        best_acc, best_fp, best_fn = acc, fp, fn\n_, bal55, _, _ = measure(rows, slope, intercept, 55)\nprint("rows:", len(rows))\nprint("line slope:", round(slope, 2), "intercept:", round(intercept, 2))\nprint("best cut-off:", best_cut)\nprint(f"accuracy percent: {best_acc:.2f}%")\nprint(f"balanced percent: {best_bal:.2f}%")\nprint("said yes when answer was no:", best_fp)\nprint("said no when answer was yes:", best_fn)\nprint(f"cut 55 balanced percent: {bal55:.2f}%")\nprint("kept cut-off beats cut 55:", best_bal > bal55)\nprint("hours score guess")\nfor hours in new_hours:\n    pred = slope * hours + intercept\n    print(hours, round(pred, 2), pred > best_cut)'
      }
    ]
  },
  {
    key: "threshold:36",
    cases: [
      {
        set: { rows: [[2.0, false], [2.5, false], [3.0, false], [3.5, true], [4.0, false], [4.5, true], [5.0, false], [5.5, false], [6.0, true], [6.5, true], [7.0, false], [7.5, true], [8.0, false], [8.5, true], [9.0, false]] },
        label: "fifteen other rows"
      },
      { set: { rows: [[1, false], [2, false], [3, false], [4, false]] }, label: "four no rows only: the best cut-offs tie" }
    ],
    good: [
      'rows = [(3.0, False), (3.5, False), (4.0, False), (4.5, True), (5.0, False), (5.5, False), (5.5, True), (6.0, True), (6.5, False), (7.0, True), (7.0, True), (7.5, False), (8.0, True), (8.5, True), (9.0, True)]\ndef stats(rows, cutoff):\n    tp = tn = fp = fn = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess and passed:\n            tp += 1\n        elif guess and not passed:\n            fp += 1\n        elif not guess and passed:\n            fn += 1\n        else:\n            tn += 1\n    wrong = fp + fn\n    yes = tp + fn\n    no = tn + fp\n    tpr = tp / yes if yes else 0\n    tnr = tn / no if no else 0\n    bal = (tpr + tnr) / 2 * 100\n    return wrong, bal, fp, fn\nbest_wrong = None\nbest_bal = None\nbaseline = None\nfor step in range(21):\n    cutoff = step * 0.5\n    wrong, bal, fp, fn = stats(rows, cutoff)\n    if best_wrong is None or wrong < best_wrong[1]:\n        best_wrong = (cutoff, wrong, bal)\n    if best_bal is None or bal > best_bal[2]:\n        best_bal = (cutoff, wrong, bal, fp, fn)\n    if cutoff == 5.0:\n        baseline = (cutoff, bal)\nprint("fewest wrong cut-off:", best_wrong[0])\nprint("fewest wrong count:", best_wrong[1])\nprint("fewest wrong balanced percent:", str(round(best_wrong[2], 2)) + "%")\nprint("best balanced cut-off:", best_bal[0])\nprint("best balanced percent:", str(round(best_bal[2], 2)) + "%")\nprint("best balanced wrong count:", best_bal[1])\nprint("best balanced false yes:", best_bal[3])\nprint("best balanced missed yes:", best_bal[4])\nprint("baseline cut-off:", baseline[0])\nprint("baseline balanced percent:", str(round(baseline[1], 2)) + "%")\nprint("balanced pick beats baseline:", best_bal[2] > baseline[1])\nprint("two rules pick the same cut-off:", best_wrong[0] == best_bal[0])'
    ],
    bad: [
      {
        name: "prints the shown report directly",
        code: 'rows = [(3.0, False), (3.5, False), (4.0, False), (4.5, True), (5.0, False), (5.5, False), (5.5, True), (6.0, True), (6.5, False), (7.0, True), (7.0, True), (7.5, False), (8.0, True), (8.5, True), (9.0, True)]\ndef stats(rows, cutoff):\n    return 0, 0, 0, 0\nbest_wrong = (4.0, 4, 71.43)\nbest_bal = (6.5, 4, 74.11, 1, 3)\nbaseline = (5.0, 72.32)\nprint("fewest wrong cut-off: 4.0")\nprint("fewest wrong count: 4")\nprint("fewest wrong balanced percent: 71.43%")\nprint("best balanced cut-off: 6.5")\nprint("best balanced percent: 74.11%")\nprint("best balanced wrong count: 4")\nprint("best balanced false yes: 1")\nprint("best balanced missed yes: 3")\nprint("baseline cut-off: 5.0")\nprint("baseline balanced percent: 72.32%")\nprint("balanced pick beats baseline: true")\nprint("two rules pick the same cut-off: false")'
      },
      {
        name: "counts only false yes as wrong",
        code: 'rows = [(3.0, False), (3.5, False), (4.0, False), (4.5, True), (5.0, False), (5.5, False), (5.5, True), (6.0, True), (6.5, False), (7.0, True), (7.0, True), (7.5, False), (8.0, True), (8.5, True), (9.0, True)]\ndef stats(rows, cutoff):\n    tp = tn = fp = fn = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess and passed:\n            tp += 1\n        elif guess and not passed:\n            fp += 1\n        elif not guess and passed:\n            fn += 1\n        else:\n            tn += 1\n    wrong = fp + fn\n    yes = tp + fn\n    no = tn + fp\n    tpr = tp / yes if yes else 0\n    tnr = tn / no if no else 0\n    return wrong, (tpr + tnr) / 2 * 100, fp, fn\nbest_wrong = None\nbest_bal = None\nbaseline = None\nfor step in range(21):\n    cutoff = step * 0.5\n    wrong, bal, fp, fn = stats(rows, cutoff)\n    if best_wrong is None or wrong < best_wrong[1]:\n        best_wrong = (cutoff, wrong, bal)\n    if best_bal is None or bal >= best_bal[2]:\n        best_bal = (cutoff, wrong, bal, fp, fn)\n    if cutoff == 5.0:\n        baseline = (cutoff, bal)\nprint("fewest wrong cut-off:", best_wrong[0])\nprint("fewest wrong count:", best_wrong[1])\nprint("fewest wrong balanced percent:", str(round(best_wrong[2], 2)) + "%")\nprint("best balanced cut-off:", best_bal[0])\nprint("best balanced percent:", str(round(best_bal[2], 2)) + "%")\nprint("best balanced wrong count:", best_bal[1])\nprint("best balanced false yes:", best_bal[3])\nprint("best balanced missed yes:", best_bal[4])\nprint("baseline cut-off:", baseline[0])\nprint("baseline balanced percent:", str(round(baseline[1], 2)) + "%")\nprint("balanced pick beats baseline:", best_bal[2] > baseline[1])\nprint("two rules pick the same cut-off:", best_wrong[0] == best_bal[0])'
      }
    ]
  },
  {
    key: "threshold:40",
    cases: [
      {
        set: { rows: [[2, 44, false], [3, 51, true], [4, 57, false], [5, 64, true], [6, 70, false], [7, 77, true], [8, 83, false], [9, 90, true]] },
        label: "eight other triples"
      },
      {
        set: { rows: [[1, 50, false], [2, 50, true], [3, 50, false], [4, 50, true]] },
        label: "flat scores: balanced stays at 0.50"
      },
      { set: { new_hours: [4.5, 7.5, 9.0] }, label: "new_hours = [4.5, 7.5, 9.0]" }
    ],
    good: [
      'rows = [(3, 49, False), (4, 55, True), (5, 61, False), (6, 67, True), (7, 72, False), (8, 79, True), (9, 85, True), (10, 92, True)]\nnew_hours = [5.5, 8.5, 9.5]\ndef fit_line(rows):\n    n = len(rows)\n    sx = sum(r[0] for r in rows)\n    sy = sum(r[1] for r in rows)\n    sxx = sum(r[0] * r[0] for r in rows)\n    sxy = sum(r[0] * r[1] for r in rows)\n    slope = (n * sxy - sx * sy) / (n * sxx - sx * sx)\n    intercept = (sy - slope * sx) / n\n    return slope, intercept\ndef measure(rows, slope, intercept, cut):\n    tp = tn = fp = fn = 0\n    for hours, score, passed in rows:\n        guess = slope * hours + intercept > cut\n        if guess and passed:\n            tp += 1\n        elif guess and not passed:\n            fp += 1\n        elif not guess and passed:\n            fn += 1\n        else:\n            tn += 1\n    yes = tp + fn\n    no = tn + fp\n    tpr = tp / yes if yes else 0\n    tnr = tn / no if no else 0\n    return (tp + tn) / len(rows) * 100, (tpr + tnr) / 2 * 100, fp, fn\nslope, intercept = fit_line(rows)\ncuts = list(range(0, 101, 5))\nbest_cut = None\nbest_bal = -1\nbest_acc = best_fp = best_fn = 0\nfor cut in cuts:\n    acc, bal, fp, fn = measure(rows, slope, intercept, cut)\n    if bal > best_bal:\n        best_bal = bal\n        best_cut = cut\n        best_acc, best_fp, best_fn = acc, fp, fn\nprint("rows:", len(rows))\nprint("line slope:", round(slope, 2), "intercept:", round(intercept, 2))\nprint("cut-offs tried:", len(cuts))\nprint("best cut-off:", best_cut)\nprint(f"accuracy percent: {best_acc:.2f}%")\nprint(f"balanced percent: {best_bal:.2f}%")\nprint("said yes when answer was no:", best_fp)\nprint("said no when answer was yes:", best_fn)\nprint("hours score guess")\nfor hours in new_hours:\n    pred = slope * hours + intercept\n    print(hours, round(pred, 2), pred > best_cut)\nprint("balanced above 0.75:", best_bal / 100 > 0.75)\nprint("what you built: a scored cut-off project with three new guesses.")'
    ],
    bad: [
      {
        name: "prints the shown report directly",
        code: 'rows = [(3, 49, False), (4, 55, True), (5, 61, False), (6, 67, True), (7, 72, False), (8, 79, True), (9, 85, True), (10, 92, True)]\nnew_hours = [5.5, 8.5, 9.5]\ndef fit_line(rows):\n    return 6.07, 30.54\ncuts = list(range(0, 101, 5))\nprint("rows: 8")\nprint("line slope: 6.07 intercept: 30.54")\nprint("cut-offs tried:", len(cuts))\nprint("best cut-off: 75")\nprint("accuracy percent: 75.00%")\nprint("balanced percent: 80.00%")\nprint("said yes when answer was no: 0")\nprint("said no when answer was yes: 2")\nprint("hours score guess")\nprint("5.5 63.93 false")\nprint("8.5 82.14 true")\nprint("9.5 88.21 true")\nprint("balanced above 0.75: true")\nprint("what you built: a scored cut-off project with three new guesses.")'
      },
      {
        name: "always says balanced is above 0.75",
        code: 'rows = [(3, 49, False), (4, 55, True), (5, 61, False), (6, 67, True), (7, 72, False), (8, 79, True), (9, 85, True), (10, 92, True)]\nnew_hours = [5.5, 8.5, 9.5]\ndef fit_line(rows):\n    n = len(rows)\n    sx = sum(r[0] for r in rows)\n    sy = sum(r[1] for r in rows)\n    sxx = sum(r[0] * r[0] for r in rows)\n    sxy = sum(r[0] * r[1] for r in rows)\n    slope = (n * sxy - sx * sy) / (n * sxx - sx * sx)\n    return slope, (sy - slope * sx) / n\ndef measure(rows, slope, intercept, cut):\n    tp = tn = fp = fn = 0\n    for hours, score, passed in rows:\n        guess = slope * hours + intercept > cut\n        if guess and passed:\n            tp += 1\n        elif guess and not passed:\n            fp += 1\n        elif not guess and passed:\n            fn += 1\n        else:\n            tn += 1\n    yes = tp + fn\n    no = tn + fp\n    tpr = tp / yes if yes else 0\n    tnr = tn / no if no else 0\n    return (tp + tn) / len(rows) * 100, (tpr + tnr) / 2 * 100, fp, fn\nslope, intercept = fit_line(rows)\ncuts = list(range(0, 101, 5))\nbest_cut = None\nbest_bal = -1\nbest_acc = best_fp = best_fn = 0\nfor cut in cuts:\n    acc, bal, fp, fn = measure(rows, slope, intercept, cut)\n    if bal > best_bal:\n        best_bal = bal\n        best_cut = cut\n        best_acc, best_fp, best_fn = acc, fp, fn\nprint("rows:", len(rows))\nprint("line slope:", round(slope, 2), "intercept:", round(intercept, 2))\nprint("cut-offs tried:", len(cuts))\nprint("best cut-off:", best_cut)\nprint(f"accuracy percent: {best_acc:.2f}%")\nprint(f"balanced percent: {best_bal:.2f}%")\nprint("said yes when answer was no:", best_fp)\nprint("said no when answer was yes:", best_fn)\nprint("hours score guess")\nfor hours in new_hours:\n    pred = slope * hours + intercept\n    print(hours, round(pred, 2), pred > best_cut)\nprint("balanced above 0.75: True")\nprint("what you built: a scored cut-off project with three new guesses.")'
      }
    ]
  }

];


const NEW_THRESHOLD = [
  {
    key: "threshold:2",
    cases: [
      { set: { limit: [[2, false], [3, true], [4, true]] }, label: 'three other rows' },
      { set: { limit: [[5, false], [6, true]] }, label: 'two other rows' }
    ],
    good: ['limit = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, True), (5, True), (5.5, False), (6, True), (6.5, True), (7, True)]\nprint("hours passed")\nfor hours, passed in limit:\n    print(f"{hours} {str(passed).lower()}")\nprint("rows:", len(limit))'],
    bad: [{ name: "hardcodes the default table", code: 'limit = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, True), (5, True), (5.5, False), (6, True), (6.5, True), (7, True)]\nfor hours, passed in limit:\n    pass\n_n = len(limit)\nprint("hours passed")\nprint("2.5 false")\nprint("3 false")\nprint("3.5 false")\nprint("4 false")\nprint("4 false")\nprint("4.5 false")\nprint("5 true")\nprint("5 true")\nprint("5.5 false")\nprint("6 true")\nprint("6.5 true")\nprint("7 true")\nprint("rows: 12")' }]
  },
  {
    key: "threshold:8",
    cases: [
      { set: { cutoff: 4.5 }, label: 'cut-off = 4.5' },
      { set: { cutoff: 6, gate: [[4, false], [5, true], [7, false], [8, true]] }, label: 'cut-off = 6 on four other rows' }
    ],
    good: ['gate = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, True), (5, True), (5.5, False), (6, True), (6.5, True), (7, True)]\ncutoff = 5\nfalse_yes = 0\nmissed_yes = 0\nfor hours, passed in gate:\n    guess = hours > cutoff\n    if guess and not passed:\n        false_yes += 1\n    if not guess and passed:\n        missed_yes += 1\nprint("cut-off:", cutoff)\nprint("said yes when answer was no:", false_yes)\nprint("said no when answer was yes:", missed_yes)\nprint("wrong total:", false_yes + missed_yes)'],
    bad: [{ name: "hardcodes the default counts", code: 'gate = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, True), (5, True), (5.5, False), (6, True), (6.5, True), (7, True)]\ncutoff = 5\nfalse_yes = 0\nmissed_yes = 0\nfor hours, passed in gate:\n    guess = hours > cutoff\n    if guess and not passed:\n        pass\n    if not guess and passed:\n        pass\nprint("cut-off: 5")\nprint("said yes when answer was no: 1")\nprint("said no when answer was yes: 2")\n_ = false_yes + missed_yes\nprint("wrong total: 3")' }]
  },
  {
    key: "threshold:9",
    cases: [
      { set: { cutoff: 6 }, label: 'cut-off = 6' },
      { set: { cutoff: 5, rows: [[3, false], [4, true], [6, false], [7, true], [8, true]] }, label: 'five other rows' }
    ],
    good: ['rows = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, False), (5.5, False), (6, False), (6, True), (6.5, True), (7, True)]\ncutoff = 10\nyes_rows = 0\nno_rows = 0\nright = 0\nwrong = 0\nyes_caught = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if passed:\n        yes_rows += 1\n    else:\n        no_rows += 1\n    if guess == passed:\n        right += 1\n    else:\n        wrong += 1\n    if guess and passed:\n        yes_caught += 1\nprint("yes rows:", yes_rows, "no rows:", no_rows)\nprint("said no to everyone")\nprint("right:", right, "wrong:", wrong)\nprint("accuracy:", right, "/", len(rows), "=", round(right / len(rows), 2))\nprint("accuracy percent:", str(round(right / len(rows) * 100, 1)) + "%")\nprint("yes caught:", yes_caught, "of", yes_rows)\nprint("a cut-off can score well and still miss every yes row.")'],
    bad: [{ name: "computes the counts then prints the shown report", code: 'rows = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, False), (5.5, False), (6, False), (6, True), (6.5, True), (7, True)]\ncutoff = 10\nyes_caught = 0\nright = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    if guess and passed:\n        yes_caught += 1\nprint("yes rows: 3 no rows: 9")\nprint("said no to everyone")\nprint("right: 9 wrong: 3")\nprint("accuracy: 9 / 12 = 0.75")\nprint("accuracy percent: 75.0%")\nprint("yes caught: 0 of 3")\nprint("a cut-off can score well and still miss every yes row.")' }]
  },
  {
    key: "threshold:10",
    cases: [
      { set: { cutoff: 6 }, label: 'cut-off = 6' },
      { set: { cutoff: 5, wall: [[3, false], [4, true], [6, false], [7, true], [8, true]] }, label: 'five other rows' }
    ],
    good: ['wall = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, False), (5.5, False), (6, False), (6, True), (6.5, True), (7, True)]\ncutoff = 10\nyes_rows = 0\nno_rows = 0\nyes_caught = 0\nno_caught = 0\nright = 0\nfor hours, passed in wall:\n    guess = hours > cutoff\n    if passed:\n        yes_rows += 1\n        if guess:\n            yes_caught += 1\n    else:\n        no_rows += 1\n        if not guess:\n            no_caught += 1\n    if guess == passed:\n        right += 1\nyes_share = yes_caught / yes_rows\nno_share = no_caught / no_rows\nbalanced = (yes_share + no_share) / 2\nplain = right / len(wall)\nprint("real yes caught:", yes_caught, "of", yes_rows, "=", round(yes_share, 2))\nprint("real no caught:", no_caught, "of", no_rows, "=", round(no_share, 2))\nprint("balanced accuracy:", round(balanced, 2))\nprint("plain accuracy:", round(plain, 2))'],
    bad: [{ name: "computes the shares then prints the shown report", code: 'wall = [(2.5, False), (3, False), (3.5, False), (4, False), (4, False), (4.5, False), (5, False), (5.5, False), (6, False), (6, True), (6.5, True), (7, True)]\ncutoff = 10\nyes_rows = 3\nyes_caught = 0\nno_rows = 9\nno_caught = 9\nyes_share = yes_caught / yes_rows\nno_share = no_caught / no_rows\nbalanced = (yes_share + no_share) / 2\nfor hours, passed in wall:\n    guess = hours > cutoff\nprint("real yes caught: 0 of 3 = 0.0")\nprint("real no caught: 9 of 9 = 1.0")\nprint("balanced accuracy: 0.5")\nprint("plain accuracy: 0.75")' }]
  },
  {
    key: "threshold:38",
    cases: [
      { set: { new_hours: [2.5, 5.5, 8.0], cutoff: 5.0 }, label: 'three other rows with cut-off 5.0' },
      { set: { new_hours: [7.0], cutoff: 9.0 }, label: 'one row above the cut-off' }
    ],
    good: ['new_hours = [4.5, 6.5, 7.5]\ncutoff = 5.5\nprint("hours guess")\nfor hours in new_hours:\n    guess = hours > cutoff\n    print(f"{hours} {str(guess).lower()}")\nprint("cut-off:", cutoff)\nprint("rows shown:", len(new_hours))'],
    bad: [{ name: "hardcodes the default rows", code: 'new_hours = [4.5, 6.5, 7.5]\ncutoff = 5.5\nprint("hours guess")\nfor hours in new_hours:\n    guess = hours > cutoff\nprint("4.5 false")\nprint("6.5 true")\nprint("7.5 true")\nprint("cut-off: 5.5")\nprint("rows shown:", len(new_hours))' }]
  }
];

SPECS.unshift(...NEW_THRESHOLD);
