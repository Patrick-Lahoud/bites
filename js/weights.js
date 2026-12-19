// Many Inputs, One Guess: two inputs on a plane, weights by hand one at a
// time, mean squared gap, weight size against effect size, scaling inputs
// to 0 to 1, the caution about few rows and many inputs, and a twelve-row
// hand-search project.
// 33 lessons, six challenges and the exit last.

export const WEIGHTS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "one guess from two numbers",
    "ref": {
      "title": "two inputs, one guess",
      "text": "One input gives a line. Two inputs give a plane.",
      "code": "score = w1 * hours + w2 * sleep + b",
      "line": "One input gives a line"
    },
    "lesson": {
      "lead": "One input gives a line. Two inputs give a plane. The guess is one weight for each input plus a starting number. With hours studied and hours slept, the guess is score = w1 * hours + w2 * sleep + b. The weights decide how much each input moves the guess, and the starting number moves every guess up or down.",
      "steps": [
        "Set hours = 5, sleep = 7, w1 = 5, w2 = 2 and b = 10.",
        "Set guess = w1 * hours + w2 * sleep + b.",
        "Print the two inputs and the guess.",
        "Print the line that one input gives a line and two inputs give a plane."
      ],
      "code": "hours = 5\nsleep = 7\nw1 = 5\nw2 = 2\nb = 10\nguess = w1 * hours + w2 * sleep + b\nprint(\"hours:\", hours, \"sleep:\", sleep)\nprint(\"weights:\", w1, w2, \"starting number:\", b)\nprint(\"guess:\", guess)\nprint(\"one input gives a line, two inputs give a plane\")",
      "tip": "A line needs one weight and a starting number. With two inputs you need two weights and one starting number. The weights do not have to be equal: a bigger weight makes that input move the guess more for each unit.",
      "output": "hours: 5 sleep: 7\nweights: 5 2 starting number: 10\nguess: 49\none input gives a line, two inputs give a plane\n"
    },
    "task": "Set {{v:hours}} to {{n:5}}, {{v:sleep}} to {{n:7}}, {{v:w1}} to {{n:4}}, {{v:w2}} to {{n:3}} and {{v:clues}} to {{n:8}}. Set {{v:guess}} to {{v:w1}} * {{v:hours}} + {{v:w2}} * {{v:sleep}} + {{v:clues}}. Print the inputs, weights, guess and closing line. Match this exact output: {{out:hours: 5 sleep: 7\\nweights: 4 3 starting number: 8\\nguess: 49\\none input gives a line, two inputs give a plane}}",
    "expected": "hours: 5 sleep: 7\nweights: 4 3 starting number: 8\nguess: 49\none input gives a line, two inputs give a plane",
    "hint": "Multiply each input by its weight, add them, then add the starting number clues. Print each group on its own line.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*hours = 5)(?=[^]*guess = w1 \* hours \+ w2 \* sleep \+ clues)(?=[^]*print\("guess:", guess\))/,
      "message": "Make one guess from two inputs and two weights.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "ten rows with three columns",
    "ref": {
      "title": "ten rows, three columns",
      "text": "Here are ten fixed rows. Each row has hours studied, hours slept and the real score.",
      "code": "print(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"score\".rjust(8))\nfor hours, sleep, score in rows:\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(score).rjust(8))",
      "line": "Here are ten fixed rows"
    },
    "lesson": {
      "lead": "Here are ten fixed rows. Each row has hours studied, hours slept and the real score. Print the rows as an aligned table so the three columns are easy to read. The first column is hours studied, the second is hours slept, and the third is the score you want to guess.",
      "steps": [
        "Use the ten fixed rows.",
        "Print the aligned header hours, sleep and score.",
        "Loop over rows and print each aligned row.",
        "Print the row count."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nprint(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"score\".rjust(8))\nfor hours, sleep, score in rows:\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(score).rjust(8))\nprint(\"rows:\", len(rows))",
      "tip": "The table has 10 rows. Hours studied runs from 3.5 to 8, hours slept runs from 5 to 8, and the scores run from 40 to 63. Each row is one example that the guess will try to match.",
      "output": "hours      sleep   score\n3.5            6      40\n4              7      44\n4.5            5      43\n5              8      51\n5.5            6      50\n6              7      55\n6.5            5      52\n7              8      62\n7.5            6      60\n8              7      63\nrows: 10\n"
    },
    "task": "Use the ten fixed signals {{v:signals}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})]. Print an aligned table with header {{v:hours}}, {{v:sleep}} and {{v:score}}, then print the row count. Match this exact output: {{out:hours sleep score\\n2.5 5 29\\n3 4 29\\n3.5 6 37\\n4 5 36\\n4.5 4 34\\n5 6 44\\n5.5 5 42\\n6 4 41\\n6.5 6 49\\n7 5 48\\nrows: 10}}",
    "expected": "hours sleep score\n2.5 5 29\n3 4 29\n3.5 6 37\n4 5 36\n4.5 4 34\n5 6 44\n5.5 5 42\n6 4 41\n6.5 6 49\n7 5 48\nrows: 10",
    "hint": "Each row has three numbers. Loop over hours, sleep, score in signals and print all three values before the row count.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*signals = \[)(?=[^]*for hours, sleep, score in signals:)(?=[^]*print\("rows:", len\(signals\)\))/,
      "message": "Print the ten fixed signals as an aligned table with three columns.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "guess as a function",
    "ref": {
      "title": "predict(weights, row)",
      "text": "Write the guess as a function taking the weights and one row. The weights live in a dict with keys w1, w2 and b.",
      "code": "def predict(weights, row):\n    hours, sleep, score = row\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]",
      "line": "Write the guess as a function taking the weights and one row"
    },
    "lesson": {
      "lead": "Write the guess as a function taking the weights and one row. The weights live in a dict with keys w1, w2 and b. The function reads hours, sleep and score from the row, multiplies hours by w1 and sleep by w2, adds b, and returns the guess. A function keeps the rule in one place for every row.",
      "steps": [
        "Make weights = {\"w1\": 5, \"w2\": 2, \"b\": 10}.",
        "Define predict(weights, row) to return w1 * hours + w2 * sleep + b.",
        "Use row = (4, 7, 44) and print the guess.",
        "Print the formula line score = w1 * hours + w2 * sleep + b."
      ],
      "code": "weights = {\"w1\": 5, \"w2\": 2, \"b\": 10}\ndef predict(weights, row):\n    hours, sleep, score = row\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\nrow = (4, 7, 44)\nprint(\"row:\", row)\nprint(\"guess:\", predict(weights, row))\nprint(\"score = w1 * hours + w2 * sleep + b\")",
      "tip": "The row (4, 7, 44) gives 5 * 4 + 2 * 7 + 10 = 44. The function does the same arithmetic for any row, so the same rule can be checked across the whole table.",
      "output": "row: (4, 7, 44)\nguess: 44\nscore = w1 * hours + w2 * sleep + b\n"
    },
    "task": "Define {{fn:predict}} that takes a {{v:weights}} dict and a {{v:row}} with hours, sleep and score, and returns {{v:w1}} times hours plus {{v:w2}} times sleep plus {{v:b}}. Pick your own weights and row, call your function and print a short line with the row and its guess using {{fn:print}}.",
    "expected": "",
    "hint": "Choose any weights and one row, then print the result of predict(weights, row).",
    "intro": "Free choice. Pick your own weights and one row, then print the guess from a function.",
    "open": true
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "fixed guesses and gaps",
    "ref": {
      "title": "guesses and gaps",
      "text": "Use fixed weights of 5 for hours, 2 for sleep and 10 as the starting number. For each row, compute the guess and the gap.",
      "code": "guess = w1 * hours + w2 * sleep + b\ngap = score - guess",
      "line": "Use fixed weights of 5 for hours, 2 for sleep and 10 as the starting number"
    },
    "lesson": {
      "lead": "Use fixed weights of 5 for hours, 2 for sleep and 10 as the starting number. For each row, compute the guess and the gap. The gap is the real score minus the guess. A positive gap means the real score is above the guess, and a negative gap means it is below. Print every row with its guess and gap.",
      "steps": [
        "Use the ten fixed rows and set w1 = 5, w2 = 2, b = 10.",
        "Print the aligned header hours, sleep, score, guess and gap.",
        "Loop over rows and compute guess and gap = score - guess.",
        "Print each aligned row. A positive gap means the real score is higher."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nw1 = 5\nw2 = 2\nb = 10\nprint(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"score\".rjust(8) + \"guess\".rjust(8) + \"gap\".rjust(8))\nfor hours, sleep, score in rows:\n    guess = w1 * hours + w2 * sleep + b\n    gap = score - guess\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(score).rjust(8) + str(round(guess, 2)).rjust(8) + str(round(gap, 2)).rjust(8))",
      "tip": "With weights 5, 2 and 10 the gaps are small: most are 0 or 0.5, one is 1 and one is -1. A gap is the size and sign of one mistake: real score minus guess. Some guesses are above the real score and some are below.",
      "output": "hours      sleep   score   guess     gap\n3.5            6      40    39.5     0.5\n4              7      44      44       0\n4.5            5      43    42.5     0.5\n5              8      51      51       0\n5.5            6      50    49.5     0.5\n6              7      55      54       1\n6.5            5      52    52.5    -0.5\n7              8      62      61       1\n7.5            6      60    59.5     0.5\n8              7      63      64      -1\n"
    },
    "task": "Use the ten fixed factors {{v:factors}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})] with {{v:w1}} = {{n:4}}, {{v:w2}} = {{n:3}} and {{v:b}} = {{n:5}}. Print an aligned table with header hours, sleep, score, guess and gap, computing {{v:guess}} and {{v:gap}} = {{v:score}} - {{v:guess}}. End with {{s:\"gap is score minus guess\"}}. Match this exact output: {{out:hours sleep score guess gap\\n2.5 5 29 30.0 -1.0\\n3 4 29 29 0\\n3.5 6 37 37.0 0.0\\n4 5 36 36 0\\n4.5 4 34 35.0 -1.0\\n5 6 44 43 1\\n5.5 5 42 42.0 0.0\\n6 4 41 41 0\\n6.5 6 49 49.0 0.0\\n7 5 48 48 0\\ngap is score minus guess}}",
    "expected": "hours sleep score guess gap\n2.5 5 29 30.0 -1.0\n3 4 29 29 0\n3.5 6 37 37.0 0.0\n4 5 36 36 0\n4.5 4 34 35.0 -1.0\n5 6 44 43 1\n5.5 5 42 42.0 0.0\n6 4 41 41 0\n6.5 6 49 49.0 0.0\n7 5 48 48 0\ngap is score minus guess",
    "hint": "For each row calculate guess = w1 * hours + w2 * sleep + b and gap = score - guess. Round both to two places in the table.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*w1 = 4)(?=[^]*gap = score - guess)(?=[^]*print\("gap is score minus guess"\))/,
      "message": "Print fixed guesses and gaps for all ten factors.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "mean gap and mean squared gap",
    "ref": {
      "title": "mean gap and mean squared gap",
      "text": "One summary for all the rows is the mean gap: add the gaps and divide by the row count. Positive and negative gaps cancel, so the mean gap can be near zero even when the guesses are off.",
      "code": "gap_sum = 0\nsq_sum = 0\nfor hours, sleep, score in rows:\n    gap = score - (w1 * hours + w2 * sleep + b)\n    gap_sum += gap\n    sq_sum += gap * gap\nprint(\"mean gap:\", round(gap_sum / len(rows), 3))\nprint(\"mean squared gap:\", round(sq_sum / len(rows), 3))",
      "line": "One summary for all the rows is the mean gap: add the gaps and divide by the row count"
    },
    "lesson": {
      "lead": "One summary for all the rows is the mean gap: add the gaps and divide by the row count. Positive and negative gaps cancel, so the mean gap can be near zero even when the guesses are off. The mean squared gap squares every gap before adding, so every mistake counts as positive. A loop adds both sums, then divides each by the row count.",
      "steps": [
        "Use the ten fixed rows and set w1 = 5, w2 = 2, b = 10.",
        "Start gap_sum = 0 and sq_sum = 0, then loop over the rows.",
        "Add gap to gap_sum and gap * gap to sq_sum.",
        "Print the mean gap and the mean squared gap, each rounded to 3 places."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nw1 = 5\nw2 = 2\nb = 10\ngap_sum = 0\nsq_sum = 0\nfor hours, sleep, score in rows:\n    guess = w1 * hours + w2 * sleep + b\n    gap = score - guess\n    gap_sum += gap\n    sq_sum += gap * gap\nprint(\"mean gap:\", round(gap_sum / len(rows), 3))\nprint(\"mean squared gap:\", round(sq_sum / len(rows), 3))",
      "tip": "With weights 5, 2 and 10 the mean gap is 0.25 and the mean squared gap is 0.425. Both numbers are small, so the fixed weights already fit the ten rows well. Squaring makes a large gap count much more than a small one.",
      "output": "mean gap: 0.25\nmean squared gap: 0.425\n"
    },
    "task": "Use the ten fixed rows {{v:rows}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})] with {{v:w1}} = {{n:4}}, {{v:w2}} = {{n:3}} and {{v:causes}} = {{n:5}}. Loop over the rows and sum each gap and each squared gap. Print the mean gap and the mean squared gap, each rounded to three places. Match this exact output: {{out:mean gap: -0.1\\nmean squared gap: 0.3}}",
    "expected": "mean gap: -0.1\nmean squared gap: 0.3",
    "hint": "Add gap to gap_sum and gap * gap to sq_sum. Divide each sum by the number of rows and round to three places.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*gap_sum = 0)(?=[^]*sq_sum \+= gap \* gap)(?=[^]*print\("mean squared gap:", round\(sq_sum \/ len\(rows\), 3\)\))/,
      "message": "Compute and print the mean gap and mean squared gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your own weights table",
    "intro": "No new words. Pick your own rows and weights, then measure the gaps.",
    "task": "Make your own table {{v:rows}} of at least six (hours, sleep, score) rows. Pick your own weights {{v:w1}}, {{v:w2}} and {{v:b}}, and make a guess for each row as w1 * hours + w2 * sleep + b. Print an aligned table with header {{s:\"hours sleep score guess gap\"}} and the gap = score - guess for each row. Add the gaps and squared gaps, then print the mean gap and mean squared gap rounded to three places after the labels {{s:\"mean gap:\"}} and {{s:\"mean squared gap:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+(?:\s*,\s*\w+){0,2}\s+in\s+\w+\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Loop over your rows with your own weights, print the gap table, and print the mean gap and mean squared gap."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "try w1 at 3, 5 and 7",
    "ref": {
      "title": "one weight at a time",
      "text": "Change one weight at a time by hand. Keep w2 at 2 and b at 10, and try w1 at 3, 5 and 7.",
      "code": "for w1 in [3, 5, 7]:\n    mse = squared_sum / len(rows)\n    print(w1, mse)",
      "line": "Change one weight at a time by hand"
    },
    "lesson": {
      "lead": "Change one weight at a time by hand. Keep w2 at 2 and b at 10, and try w1 at 3, 5 and 7. For each choice compute the mean squared gap over all ten rows and print it. Keep the w1 with the lowest mean squared gap. Holding the other weights fixed means any change in the score comes only from w1.",
      "steps": [
        "Use the ten fixed rows, set w2 = 2 and b = 10.",
        "Loop w1 over 3, 5 and 7 and compute the mean squared gap for each.",
        "Print w1 and its mean squared gap rounded to 3 places.",
        "Keep the w1 with the lowest mean squared gap and print it."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nw2 = 2\nb = 10\nbest_w1 = 3\nbest_mse = 10 ** 9\nfor w1 in [3, 5, 7]:\n    sq_sum = 0\n    for hours, sleep, score in rows:\n        guess = w1 * hours + w2 * sleep + b\n        gap = score - guess\n        sq_sum += gap * gap\n    mse = sq_sum / len(rows)\n    print(\"w1:\", w1, \"mean squared gap:\", round(mse, 3))\n    if mse < best_mse:\n        best_mse = mse\n        best_w1 = w1\nprint(\"best w1:\", best_w1, \"mean squared gap:\", round(best_mse, 3))",
      "tip": "At w1 = 3 the mean squared gap is 145.825, at w1 = 5 it is 0.425, and at w1 = 7 it is 136.025. The best w1 is 5. The mean squared gap drops sharply at 5 because that value fits both hours studied and hours slept.",
      "output": "w1: 3 mean squared gap: 145.825\nw1: 5 mean squared gap: 0.425\nw1: 7 mean squared gap: 136.025\nbest w1: 5 mean squared gap: 0.425\n"
    },
    "task": "Use the ten fixed pushes {{v:pushes}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})] with {{v:w2}} = {{n:3}} and {{v:tugs}} = {{n:5}}. Try {{v:w1}} at {{n:2}}, {{n:4}} and {{n:6}}. For each, sum the squared gaps and print the mean squared gap rounded to three places. Keep the best {{v:w1}} and print it with its mean squared gap. Match this exact output: {{out:w1: 2 mean squared gap: 98.0\\nw1: 4 mean squared gap: 0.3\\nw1: 6 mean squared gap: 99.6\\nbest w1: 4 mean squared gap: 0.3}}",
    "expected": "w1: 2 mean squared gap: 98.0\nw1: 4 mean squared gap: 0.3\nw1: 6 mean squared gap: 99.6\nbest w1: 4 mean squared gap: 0.3",
    "hint": "For each w1, loop over the rows, compute gap = score - guess, and add gap * gap. Keep w1 when its mean squared gap is smaller than best_mse.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for w1 in \[2, 4, 6\]:)(?=[^]*if mse < best_mse:)(?=[^]*print\("best w1:", best_w1)/,
      "message": "Try three w1 values and keep the one with the lowest mean squared gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "try w2 at 0, 2 and 4",
    "ref": {
      "title": "search w2 next",
      "text": "Now change only w2. Keep w1 at 5 and b at 10, and try w2 at 0, 2 and 4.",
      "code": "for w2 in [0, 2, 4]:\n    mse = squared_sum / len(rows)\n    print(w2, mse)",
      "line": "Now change only w2"
    },
    "lesson": {
      "lead": "Now change only w2. Keep w1 at 5 and b at 10, and try w2 at 0, 2 and 4. For each choice compute the mean squared gap over the same ten rows and print it. Keep the w2 with the lowest mean squared gap. Changing one weight at a time makes the effect of that weight visible.",
      "steps": [
        "Use the ten fixed rows, set w1 = 5 and b = 10.",
        "Loop w2 over 0, 2 and 4 and compute the mean squared gap for each.",
        "Print w2 and its mean squared gap rounded to 3 places.",
        "Keep the w2 with the lowest mean squared gap and print it."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nw1 = 5\nb = 10\nbest_w2 = 0\nbest_mse = 10 ** 9\nfor w2 in [0, 2, 4]:\n    sq_sum = 0\n    for hours, sleep, score in rows:\n        guess = w1 * hours + w2 * sleep + b\n        gap = score - guess\n        sq_sum += gap * gap\n    mse = sq_sum / len(rows)\n    print(\"w2:\", w2, \"mean squared gap:\", round(mse, 3))\n    if mse < best_mse:\n        best_mse = mse\n        best_w2 = w2\nprint(\"best w2:\", best_w2, \"mean squared gap:\", round(best_mse, 3))",
      "tip": "At w2 = 0 the mean squared gap is 180.425, at w2 = 2 it is 0.425, and at w2 = 4 it is 166.825. The best w2 is 2. Both w1 and w2 are now 5 and 2, with b still 10.",
      "output": "w2: 0 mean squared gap: 180.425\nw2: 2 mean squared gap: 0.425\nw2: 4 mean squared gap: 166.825\nbest w2: 2 mean squared gap: 0.425\n"
    },
    "task": "Use the ten fixed loads {{v:loads}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})] with {{v:w1}} = {{n:4}} and {{v:strains}} = {{n:5}}. Try {{v:w2}} at {{n:1}}, {{n:3}} and {{n:5}}. Print each mean squared gap rounded to three places, keep the best {{v:w2}} and print it with its mean squared gap. Match this exact output: {{out:w2: 1 mean squared gap: 101.5\\nw2: 3 mean squared gap: 0.3\\nw2: 5 mean squared gap: 103.9\\nbest w2: 3 mean squared gap: 0.3}}",
    "expected": "w2: 1 mean squared gap: 101.5\nw2: 3 mean squared gap: 0.3\nw2: 5 mean squared gap: 103.9\nbest w2: 3 mean squared gap: 0.3",
    "hint": "For each w2, add gap * gap over all rows, then divide by the row count. Keep the w2 with the smallest mean squared gap.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for w2 in \[1, 3, 5\]:)(?=[^]*if mse < best_mse:)(?=[^]*print\("best w2:", best_w2)/,
      "message": "Try three w2 values and keep the one with the lowest mean squared gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "try b at 0, 10 and 20",
    "ref": {
      "title": "search the starting number",
      "text": "Now change only the starting number b. Keep w1 at 5 and w2 at 2, and try b at 0, 10 and 20.",
      "code": "for b in [0, 10, 20]:\n    mse = squared_sum / len(rows)\n    print(b, mse)",
      "line": "Now change only the starting number b"
    },
    "lesson": {
      "lead": "Now change only the starting number b. Keep w1 at 5 and w2 at 2, and try b at 0, 10 and 20. For each choice compute the mean squared gap over the same ten rows and print it. Keep the b with the lowest mean squared gap. The starting number moves every guess up or down by the same amount.",
      "steps": [
        "Use the ten fixed rows, set w1 = 5 and w2 = 2.",
        "Loop b over 0, 10 and 20 and compute the mean squared gap for each.",
        "Print b and its mean squared gap rounded to 3 places.",
        "Keep the b with the lowest mean squared gap and print it."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nw1 = 5\nw2 = 2\nbest_b = 0\nbest_mse = 10 ** 9\nfor b in [0, 10, 20]:\n    sq_sum = 0\n    for hours, sleep, score in rows:\n        guess = w1 * hours + w2 * sleep + b\n        gap = score - guess\n        sq_sum += gap * gap\n    mse = sq_sum / len(rows)\n    print(\"b:\", b, \"mean squared gap:\", round(mse, 3))\n    if mse < best_mse:\n        best_mse = mse\n        best_b = b\nprint(\"best b:\", best_b, \"mean squared gap:\", round(best_mse, 3))",
      "tip": "At b = 0 the mean squared gap is 105.425, at b = 10 it is 0.425, and at b = 20 it is 95.425. The best b is 10. Together the three best values are w1 = 5, w2 = 2 and b = 10.",
      "output": "b: 0 mean squared gap: 105.425\nb: 10 mean squared gap: 0.425\nb: 20 mean squared gap: 95.425\nbest b: 10 mean squared gap: 0.425\n"
    },
    "task": "Use the ten fixed offsets {{v:offsets}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})] with {{v:w1}} = {{n:4}} and {{v:w2}} = {{n:3}}. Try {{v:b}} at {{n:0}}, {{n:5}} and {{n:10}}. Print each mean squared gap rounded to three places, keep the best {{v:b}} and print it with its mean squared gap. Match this exact output: {{out:b: 0 mean squared gap: 24.3\\nb: 5 mean squared gap: 0.3\\nb: 10 mean squared gap: 26.3\\nbest b: 5 mean squared gap: 0.3}}",
    "expected": "b: 0 mean squared gap: 24.3\nb: 5 mean squared gap: 0.3\nb: 10 mean squared gap: 26.3\nbest b: 5 mean squared gap: 0.3",
    "hint": "Change only b each time. Sum the squared gaps, divide by ten, and keep the b with the smallest mean squared gap.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for b in \[0, 5, 10\]:)(?=[^]*if mse < best_mse:)(?=[^]*print\("best b:", best_b)/,
      "message": "Try three starting numbers and keep the one with the lowest mean squared gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "one round, three weights",
    "ref": {
      "title": "one round by hand",
      "text": "A hand-run search changes one weight at a time in a fixed order: w1, then w2, then b. One pass through all three weights is one round.",
      "code": "trial = dict(weights)\ntrial[key] = value\nmse = mean_sq(rows, trial)",
      "line": "A hand-run search changes one weight at a time in a fixed order: w1, then w2, then b"
    },
    "lesson": {
      "lead": "A hand-run search changes one weight at a time in a fixed order: w1, then w2, then b. One pass through all three weights is one round. At each weight, try the short list, keep the value with the lowest mean squared gap, and move to the next weight with that value fixed. Start from weights 3, 2 and 10.",
      "steps": [
        "Use the ten fixed rows and define mean_sq(rows, weights).",
        "Start weights = {\"w1\": 3, \"w2\": 2, \"b\": 10}.",
        "Loop over w1 [3, 5, 7], w2 [0, 2, 4] and b [0, 10, 20], printing each trial mean squared gap and keeping the best value.",
        "Print the weights after one round and its mean squared gap."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\ndef mean_sq(rows, weights):\n    my_offsets = 0\n    for hours, sleep, score in rows:\n        guess = weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\n        gap = score - guess\n        my_offsets += gap * gap\n    return my_offsets / len(rows)\nweights = {\"w1\": 3, \"w2\": 2, \"b\": 10}\nfor key, choices in [(\"w1\", [3, 5, 7]), (\"w2\", [0, 2, 4]), (\"b\", [0, 10, 20])]:\n    best_val = weights[key]\n    best_mse = mean_sq(rows, weights)\n    for value in choices:\n        trial = dict(weights)\n        trial[key] = value\n        my_tilts = mean_sq(rows, trial)\n        print(key, value, \"mean squared gap:\", round(my_tilts, 3))\n        if my_tilts < best_mse:\n            best_mse = my_tilts\n            best_val = value\n    weights[key] = best_val\nprint(\"weights after one round:\", weights)\nprint(\"mean squared gap after one round:\", round(mean_sq(rows, weights), 3))",
      "tip": "Starting from 3, 2 and 10, the w1 step keeps 5, the w2 step keeps 2, and the b step keeps 10. After one round the weights are w1 = 5, w2 = 2 and b = 10, and the mean squared gap is 0.425. A round touches every weight once, in order.",
      "output": "w1 3 mean squared gap: 145.825\nw1 5 mean squared gap: 0.425\nw1 7 mean squared gap: 136.025\nw2 0 mean squared gap: 180.425\nw2 2 mean squared gap: 0.425\nw2 4 mean squared gap: 166.825\nb 0 mean squared gap: 105.425\nb 10 mean squared gap: 0.425\nb 20 mean squared gap: 95.425\nweights after one round: {'w1': 5, 'w2': 2, 'b': 10}\nmean squared gap after one round: 0.425\n"
    },
    "task": "Use the ten fixed tilts {{v:tilts}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})]. Define {{fn:mean_sq}} for a weights dict. Start {{v:weights}} at {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}}. Try each key in order {{v:w1}}, {{v:w2}}, {{v:shifts}} with choices [{{n:2}}, {{n:4}}, {{n:6}}], [{{n:1}}, {{n:3}}, {{n:5}}] and [{{n:0}}, {{n:5}}, {{n:10}}], using a trial dict and keeping the best value for that key. Print every trial's mean squared gap rounded to three places, then the trained weights and final mean squared gap. Match this exact output: {{out:w1 2 mean squared gap: 609.4\\nw1 4 mean squared gap: 225.5\\nw1 6 mean squared gap: 38.6\\nw2 1 mean squared gap: 38.6\\nw2 3 mean squared gap: 28.6\\nw2 5 mean squared gap: 223.4\\nb 0 mean squared gap: 28.6\\nb 5 mean squared gap: 99.6\\nb 10 mean squared gap: 220.6\\nweights after one round: {'w1': 6, 'w2': 3, 'b': 0}\\nmean squared gap after one round: 28.6}}",
    "expected": "w1 2 mean squared gap: 609.4\nw1 4 mean squared gap: 225.5\nw1 6 mean squared gap: 38.6\nw2 1 mean squared gap: 38.6\nw2 3 mean squared gap: 28.6\nw2 5 mean squared gap: 223.4\nb 0 mean squared gap: 28.6\nb 5 mean squared gap: 99.6\nb 10 mean squared gap: 220.6\nweights after one round: {'w1': 6, 'w2': 3, 'b': 0}\nmean squared gap after one round: 28.6",
    "hint": "For each key, copy weights into trial, change only that key, and compute mean_sq. Keep the value with the lowest score and assign it to weights after trying all choices for that key.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def mean_sq\(tilts, weights\):)(?=[^]*trial = dict\(weights\))(?=[^]*trial\[key\] = value)(?=[^]*weights\[key\] = best_val)(?=[^]*print\("weights after one round:", weights\))/,
      "message": "Run one round of weight search over three keys and print the trials.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "two rounds settle",
    "ref": {
      "title": "two rounds settle",
      "text": "Run the same hand search for two rounds. Start from weights 3, 2 and 10 and at each weight try its short list, keep the best value, and move on.",
      "code": "for round_no in [1, 2]:\n    for key in [\"w1\", \"w2\", \"b\"]:\n        print(round_no, key)",
      "line": "Run the same hand search for two rounds"
    },
    "lesson": {
      "lead": "Run the same hand search for two rounds. Start from weights 3, 2 and 10 and at each weight try its short list, keep the best value, and move on. After each full round print the weights and the mean squared gap. Stop after two rounds and call the weights at the end the settled weights.",
      "steps": [
        "Use the ten fixed rows and define mean_sq(rows, weights).",
        "Start weights = {\"w1\": 3, \"w2\": 2, \"b\": 10} and use lists w1 [3, 5, 7], w2 [0, 2, 4], b [0, 10, 20].",
        "For round_no in [1, 2] and key in [\"w1\", \"w2\", \"b\"], try each value, keep the best and set weights[key].",
        "After each round print the round number, weights and mean squared gap. Print the settled weights at the end."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\ndef mean_sq(rows, weights):\n    my_shifts = 0\n    for hours, sleep, score in rows:\n        guess = weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\n        gap = score - guess\n        my_shifts += gap * gap\n    return my_shifts / len(rows)\nweights = {\"w1\": 3, \"w2\": 2, \"b\": 10}\nlists = {\"w1\": [3, 5, 7], \"w2\": [0, 2, 4], \"b\": [0, 10, 20]}\nfor round_no in [1, 2]:\n    for key in [\"w1\", \"w2\", \"b\"]:\n        best_val = weights[key]\n        best_mse = mean_sq(rows, weights)\n        for value in lists[key]:\n            trial = dict(weights)\n            trial[key] = value\n            my_gains = mean_sq(rows, trial)\n            if my_gains < best_mse:\n                best_mse = my_gains\n                best_val = value\n        weights[key] = best_val\n    print(\"round:\", round_no, \"weights:\", weights, \"mean squared gap:\", round(mean_sq(rows, weights), 3))\nprint(\"settled weights:\", weights)",
      "tip": "The search settles on w1 = 5, w2 = 2 and b = 10 after round 1, and round 2 keeps the same values. The settled mean squared gap is 0.425. A second round confirms the choices after the other weights have moved.",
      "output": "round: 1 weights: {'w1': 5, 'w2': 2, 'b': 10} mean squared gap: 0.425\nround: 2 weights: {'w1': 5, 'w2': 2, 'b': 10} mean squared gap: 0.425\nsettled weights: {'w1': 5, 'w2': 2, 'b': 10}\n"
    },
    "task": "Use the ten fixed gains {{v:gains}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})]. Define {{fn:mean_sq}}. Start {{v:weights}} at {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}} with lists of choices [{{n:2}}, {{n:4}}, {{n:6}}] for {{v:w1}}, [{{n:1}}, {{n:3}}, {{n:5}}] for {{v:w2}} and [{{n:0}}, {{n:5}}, {{n:10}}] for {{v:lifts}}. Run two rounds, trying each key in order and keeping the best value. Print the weights and mean squared gap after each round, then the settled weights. Match this exact output: {{out:round: 1 weights: {'w1': 6, 'w2': 3, 'b': 0} mean squared gap: 28.6\\nround: 2 weights: {'w1': 4, 'w2': 3, 'b': 5} mean squared gap: 0.3\\nsettled weights: {'w1': 4, 'w2': 3, 'b': 5} }}",
    "expected": "round: 1 weights: {'w1': 6, 'w2': 3, 'b': 0} mean squared gap: 28.6\nround: 2 weights: {'w1': 4, 'w2': 3, 'b': 5} mean squared gap: 0.3\nsettled weights: {'w1': 4, 'w2': 3, 'b': 5}",
    "hint": "Put the three choice lists in a dict. For each round, loop over keys w1, w2, lifts and use a trial copy to score each choice.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for round_no in \[1, 2\]:)(?=[^]*trial = dict\(weights\))(?=[^]*print\("round:", round_no, "weights:", weights)(?=[^]*print\("settled weights:", weights\))/,
      "message": "Run two rounds of weight search and print the weights after each round.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "two round changes printed",
    "intro": "No new words. Run two rounds of a weight search on rows you pick.",
    "task": "Make your own list {{v:rows}} of at least six (hours, sleep, score) rows and choose small weight choices for {{v:w1}}, {{v:w2}} and {{v:b}}. Define {{fn:mean_sq}}(rows, weights) for a weights dict of w1, w2 and b, start with your own weights, and run two rounds: each round tries each key in order and keeps the best value from your choices. Print each round's weights and gap after labels such as {{s:\"round 1:\"}}, then print the settled weights, the keys that changed in round 2 after the label {{s:\"changed in round 2:\"}}, and the starting gap before training rounded to three places after the label {{s:\"before gap:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+mean_sq\s*\()(?=[\s\S]*for\s+\w+\s+in\s+)(?=[\s\S]*print\s*\()/,
      "message": "Define mean_sq, run two rounds over the keys with your own choices, and print each round, the settled weights, changed keys and before gap."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "minutes change the weight",
    "ref": {
      "title": "minutes change the weight",
      "text": "The size of a weight is not the size of its effect. Suppose hours studied is recorded in minutes instead of hours.",
      "code": "minutes = hours * 60\nminutes_w1 = w1 / 60\nguess = minutes_w1 * minutes + w2 * sleep + b",
      "line": "The size of a weight is not the size of its effect"
    },
    "lesson": {
      "lead": "The size of a weight is not the size of its effect. Suppose hours studied is recorded in minutes instead of hours. A value in minutes is sixty times the value in hours, so the weight for that column divides by sixty. The guesses stay the same: the smaller weight and the sixty times larger input cancel exactly.",
      "steps": [
        "Use the ten fixed rows and set w1 = 5, w2 = 2 and b = 10.",
        "Set minutes_w1 = w1 / 60 and print both weights.",
        "Loop over rows, set minutes = hours * 60, and compute the guess from minutes_w1 * minutes.",
        "Print the aligned hours, minutes and guess table, and print whether the guesses match the hour guesses."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nw1 = 5\nw2 = 2\nb = 10\nminutes_w1 = w1 / 60\nprint(\"hours weight:\", w1)\nprint(\"minutes weight:\", round(minutes_w1, 6))\nsame = True\nprint(\"hours\".ljust(8) + \"minutes\".rjust(8) + \"guess\".rjust(8))\nfor hours, sleep, score in rows:\n    minutes = hours * 60\n    guess = minutes_w1 * minutes + w2 * sleep + b\n    old_guess = w1 * hours + w2 * sleep + b\n    if abs(guess - old_guess) > 1e-9:\n        same = False\n    print(str(hours).ljust(8) + str(minutes).rjust(8) + str(round(guess, 2)).rjust(8))\nprint(\"same guesses:\", same)",
      "tip": "The weight for hours is 5 and the weight for minutes is about 0.083333. One hour is 60 minutes, so 0.083333 * 60 = 5. The guesses are identical at every row, and same guesses is True. A weight this small can still have the same effect as 5 when the column is in minutes.",
      "output": "hours weight: 5\nminutes weight: 0.083333\nhours    minutes   guess\n3.5        210.0    39.5\n4            240    44.0\n4.5        270.0    42.5\n5            300    51.0\n5.5        330.0    49.5\n6            360    54.0\n6.5        390.0    52.5\n7            420    61.0\n7.5        450.0    59.5\n8            480    64.0\nsame guesses: True\n"
    },
    "task": "Use the ten fixed boosts {{v:boosts}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})] with {{v:w1}} = {{n:6}}, {{v:w2}} = {{n:3}} and {{v:drags}} = {{n:4}}. Set {{v:minutes_w1}} to {{v:w1}} / {{n:60}} and convert each row's hours to minutes. Print the hours weight, minutes weight rounded to six places, then an aligned table of hours, minutes and guess. Check the guesses match the original formula and print {{v:same}}. Match this exact output: {{out:hours weight: 6\\nminutes weight: 0.1\\nhours minutes guess\\n2.5 150.0 34.0\\n3 180 34.0\\n3.5 210.0 43.0\\n4 240 43.0\\n4.5 270.0 43.0\\n5 300 52.0\\n5.5 330.0 52.0\\n6 360 52.0\\n6.5 390.0 61.0\\n7 420 61.0\\nsame guesses: true}}",
    "expected": "hours weight: 6\nminutes weight: 0.1\nhours minutes guess\n2.5 150.0 34.0\n3 180 34.0\n3.5 210.0 43.0\n4 240 43.0\n4.5 270.0 43.0\n5 300 52.0\n5.5 330.0 52.0\n6 360 52.0\n6.5 390.0 61.0\n7 420 61.0\nsame guesses: true",
    "hint": "Minutes equal hours times 60. A weight per minute is the weight per hour divided by 60, so the guess should stay the same.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*minutes_w1 = w1 \/ 60)(?=[^]*minutes = hours \* 60)(?=[^]*if abs\(guess - old_guess\) > 1e-9:)(?=[^]*print\("same guesses:", same\))/,
      "message": "Change the input to minutes, adjust the weight and check the guesses stay the same.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "scale hours to zero to one",
    "ref": {
      "title": "scale a column to zero to one",
      "text": "Scaling a column puts its values on a 0 to 1 range.",
      "code": "low = min(my_lifts for my_lifts in column)\nhigh = max(my_lifts for my_lifts in column)\nscaled = (my_lifts - low) / (high - low)",
      "line": "Scaling a column puts its values on a 0 to 1 range"
    },
    "lesson": {
      "lead": "Scaling a column puts its values on a 0 to 1 range. Find the smallest value and the largest value in the column, subtract the smallest from each value, and divide by the difference between the largest and the smallest. The smallest value becomes 0, the largest becomes 1, and every other value lands between them.",
      "steps": [
        "Use the ten fixed rows and find the smallest and largest hours.",
        "Set span = high - low and print the min, max and span.",
        "Loop over rows and set scaled_hours = (hours - low) / span.",
        "Print the aligned hours and scaled table, then print the scaled min and max."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nlow = min(hours for hours, sleep, score in rows)\nhigh = max(hours for hours, sleep, score in rows)\nspan = high - low\nprint(\"min:\", low, \"max:\", high, \"span:\", span)\nprint(\"hours\".ljust(8) + \"scaled\".rjust(8))\nfor hours, sleep, score in rows:\n    scaled_hours = (hours - low) / span\n    print(str(hours).ljust(8) + str(round(scaled_hours, 4)).rjust(8))\nprint(\"scaled min:\", round((low - low) / span, 4), \"scaled max:\", round((high - low) / span, 4))",
      "tip": "Hours studied runs from 3.5 to 8, so the span is 4.5. The value 3.5 scales to 0.0, the value 8 scales to 1.0, and 5.0 scales to 0.3333. Scaling keeps the order of the rows and the relative spacing between values.",
      "output": "min: 3.5 max: 8 span: 4.5\nhours     scaled\n3.5          0.0\n4         0.1111\n4.5       0.2222\n5         0.3333\n5.5       0.4444\n6         0.5556\n6.5       0.6667\n7         0.7778\n7.5       0.8889\n8            1.0\nscaled min: 0.0 scaled max: 1.0\n"
    },
    "task": "Use the ten fixed gauges {{v:gauges}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})]. Find the lowest and highest hours and the span. Print them, then an aligned table of hours and scaled hours where scaled is {{v:hours}} minus low divided by span. Print the scaled minimum and maximum rounded to four places. Match this exact output: {{out:min: 2.5 max: 7 span: 4.5\\nhours scaled\\n2.5 0.0\\n3 0.1111\\n3.5 0.2222\\n4 0.3333\\n4.5 0.4444\\n5 0.5556\\n5.5 0.6667\\n6 0.7778\\n6.5 0.8889\\n7 1.0\\nscaled min: 0.0 scaled max: 1.0}}",
    "expected": "min: 2.5 max: 7 span: 4.5\nhours scaled\n2.5 0.0\n3 0.1111\n3.5 0.2222\n4 0.3333\n4.5 0.4444\n5 0.5556\n5.5 0.6667\n6 0.7778\n6.5 0.8889\n7 1.0\nscaled min: 0.0 scaled max: 1.0",
    "hint": "Use min and max over hours to get low and high. Scale each hour with (hours - low) / (high - low).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*low = min\(hours for hours, sleep, score in gauges\))(?=[^]*span = high - low)(?=[^]*scaled_hours = \(hours - low\) \/ span)/,
      "message": "Scale hours to the range zero to one and print the table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "scaled hours give same guesses",
    "ref": {
      "title": "scaled weight for hours",
      "text": "When you scale hours to 0 to 1, the weight for hours changes too. The old weight was per hour.",
      "code": "scaled_w1 = w1 * (high_h - low_h)\nscaled_b = b + w1 * low_h",
      "line": "When you scale hours to 0 to 1, the weight for hours changes too"
    },
    "lesson": {
      "lead": "When you scale hours to 0 to 1, the weight for hours changes too. The old weight was per hour. A full span of hours is now 1, so the scaled weight is the old weight times the span. The low end of the old column was not zero, so add the old weight times the low value to b. With both changes the guesses stay the same.",
      "steps": [
        "Use the ten fixed rows and set w1 = 5, w2 = 2 and b = 10.",
        "Find low_h, high_h and span_h for the hours column.",
        "Set scaled_w1 = w1 * span_h and scaled_b = b + w1 * low_h.",
        "Loop over rows, compute the scaled guess and compare it with the old guess, print the table and print same guesses."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nw1 = 5\nw2 = 2\nb = 10\nlow_h = min(hours for hours, sleep, score in rows)\nhigh_h = max(hours for hours, sleep, score in rows)\nspan_h = high_h - low_h\nscaled_w1 = w1 * span_h\nscaled_b = b + w1 * low_h\nprint(\"scaled w1:\", scaled_w1, \"scaled b:\", scaled_b)\nsame = True\nprint(\"hours\".ljust(8) + \"scaled\".rjust(8) + \"guess\".rjust(8))\nfor hours, sleep, score in rows:\n    scaled_hours = (hours - low_h) / span_h\n    old_guess = w1 * hours + w2 * sleep + b\n    new_guess = scaled_w1 * scaled_hours + w2 * sleep + scaled_b\n    if abs(old_guess - new_guess) > 1e-9:\n        same = False\n    print(str(hours).ljust(8) + str(round(scaled_hours, 4)).rjust(8) + str(round(new_guess, 2)).rjust(8))\nprint(\"same guesses:\", same)",
      "tip": "The scaled weight is 22.5 and the scaled starting number is 27.5. The guess at 3.5 hours is still 39.5, and every other guess also matches. Scaling the column changed the numbers in the rule, not the guesses it makes.",
      "output": "scaled w1: 22.5 scaled b: 27.5\nhours     scaled   guess\n3.5          0.0    39.5\n4         0.1111    44.0\n4.5       0.2222    42.5\n5         0.3333    51.0\n5.5       0.4444    49.5\n6         0.5556    54.0\n6.5       0.6667    52.5\n7         0.7778    61.0\n7.5       0.8889    59.5\n8            1.0    64.0\nsame guesses: True\n"
    },
    "task": "Use the ten fixed scales {{v:scales}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})] with {{v:w1}} = {{n:4}}, {{v:w2}} = {{n:3}} and {{v:b}} = {{n:5}}. Scale hours with its low value and span. Set {{v:scaled_w1}} to {{v:w1}} times span and {{v:scaled_b}} to {{v:b}} plus {{v:w1}} times low. Print both scaled values, then an aligned table of hours, scaled hours and new guess. Print whether the new guesses match the old guesses. Match this exact output: {{out:scaled w1: 18.0 scaled b: 15.0\\nhours scaled guess\\n2.5 0.0 30.0\\n3 0.1111 29.0\\n3.5 0.2222 37.0\\n4 0.3333 36.0\\n4.5 0.4444 35.0\\n5 0.5556 43.0\\n5.5 0.6667 42.0\\n6 0.7778 41.0\\n6.5 0.8889 49.0\\n7 1.0 48.0\\nsame guesses: true}}",
    "expected": "scaled w1: 18.0 scaled b: 15.0\nhours scaled guess\n2.5 0.0 30.0\n3 0.1111 29.0\n3.5 0.2222 37.0\n4 0.3333 36.0\n4.5 0.4444 35.0\n5 0.5556 43.0\n5.5 0.6667 42.0\n6 0.7778 41.0\n6.5 0.8889 49.0\n7 1.0 48.0\nsame guesses: true",
    "hint": "Multiplying the weight by the span and adding w1 times low to b keeps every guess unchanged.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scaled_w1 = w1 \* span_h)(?=[^]*scaled_b = b \+ w1 \* low_h)(?=[^]*new_guess = scaled_w1 \* scaled_hours \+ w2 \* sleep \+ scaled_b)(?=[^]*print\("same guesses:", same\))/,
      "message": "Scale hours to zero to one, adjust the weight and check the guesses stay the same.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "scale both inputs",
    "ref": {
      "title": "scale both inputs",
      "text": "Scale both inputs, hours and sleep, to 0 to 1. Each weight is multiplied by the span of its own column.",
      "code": "scaled_w1 = w1 * (high_h - low_h)\nscaled_w2 = w2 * (high_s - low_s)\nscaled_b = b + w1 * low_h + w2 * low_s",
      "line": "Scale both inputs, hours and sleep, to 0 to 1"
    },
    "lesson": {
      "lead": "Scale both inputs, hours and sleep, to 0 to 1. Each weight is multiplied by the span of its own column. The starting number gets the low end of both columns moved into it: add the hours weight times the lowest hours and the sleep weight times the lowest sleep. Then both inputs run from 0 to 1 and the scaled guesses match every old guess.",
      "steps": [
        "Use the ten fixed rows and set w1 = 5, w2 = 2 and b = 10.",
        "Find low_h, high_h, low_s and high_s for hours and sleep.",
        "Compute scaled_w1, scaled_w2 and scaled_b from the spans and low values.",
        "Loop over rows, compare the scaled guess with the old guess, print the scaled weights, same guesses and rows checked."
      ],
      "code": "rows = [\n    (3.5, 6, 40),\n    (4, 7, 44),\n    (4.5, 5, 43),\n    (5, 8, 51),\n    (5.5, 6, 50),\n    (6, 7, 55),\n    (6.5, 5, 52),\n    (7, 8, 62),\n    (7.5, 6, 60),\n    (8, 7, 63),\n]\nw1 = 5\nw2 = 2\nb = 10\nlow_h = min(hours for hours, sleep, score in rows)\nhigh_h = max(hours for hours, sleep, score in rows)\nspan_h = high_h - low_h\nlow_s = min(sleep for hours, sleep, score in rows)\nhigh_s = max(sleep for hours, sleep, score in rows)\nspan_s = high_s - low_s\nscaled_w1 = w1 * span_h\nscaled_w2 = w2 * span_s\nscaled_b = b + w1 * low_h + w2 * low_s\nprint(\"scaled w1:\", scaled_w1, \"scaled w2:\", scaled_w2, \"scaled b:\", scaled_b)\nsame = True\nfor hours, sleep, score in rows:\n    scaled_hours = (hours - low_h) / span_h\n    scaled_sleep = (sleep - low_s) / span_s\n    old_guess = w1 * hours + w2 * sleep + b\n    new_guess = scaled_w1 * scaled_hours + scaled_w2 * scaled_sleep + scaled_b\n    if abs(old_guess - new_guess) > 1e-9:\n        same = False\nprint(\"same guesses:\", same)\nprint(\"rows checked:\", len(rows))",
      "tip": "Hours has span 4.5 and sleep has span 3. The scaled weights are 22.5 for scaled hours and 6 for scaled sleep, and the scaled starting number is 37.5. Every guess matches the original, so both inputs can be on the 0 to 1 scale without changing a single guess.",
      "output": "scaled w1: 22.5 scaled w2: 6 scaled b: 37.5\nsame guesses: True\nrows checked: 10\n"
    },
    "task": "Use the ten fixed dials {{v:dials}} = [({{n:2.5}}, {{n:5}}, {{n:29}}), ({{n:3}}, {{n:4}}, {{n:29}}), ({{n:3.5}}, {{n:6}}, {{n:37}}), ({{n:4}}, {{n:5}}, {{n:36}}), ({{n:4.5}}, {{n:4}}, {{n:34}}), ({{n:5}}, {{n:6}}, {{n:44}}), ({{n:5.5}}, {{n:5}}, {{n:42}}), ({{n:6}}, {{n:4}}, {{n:41}}), ({{n:6.5}}, {{n:6}}, {{n:49}}), ({{n:7}}, {{n:5}}, {{n:48}})] with {{v:w1}} = {{n:4}}, {{v:w2}} = {{n:3}} and {{v:b}} = {{n:5}}. Scale both inputs to zero to one. Set scaled weights from the two spans and the starting number plus each weight times its low value. Print the scaled {{v:w1}}, {{v:w2}} and {{v:b}}, then check every row's guess and print whether guesses stay the same and the row count. Match this exact output: {{out:scaled w1: 18.0 scaled w2: 6 scaled b: 27.0\\nsame guesses: true\\nrows checked: 10}}",
    "expected": "scaled w1: 18.0 scaled w2: 6 scaled b: 27.0\nsame guesses: true\nrows checked: 10",
    "hint": "Each scaled weight is the old weight times its span. The scaled b adds w1 times low_h and w2 times low_s to b.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scaled_w1 = w1 \* \(high_h - low_h\))(?=[^]*scaled_b = b \+ w1 \* low_h \+ w2 \* low_s)(?=[^]*new_guess = scaled_w1 \* scaled_hours \+ scaled_w2 \* scaled_sleep \+ scaled_b)(?=[^]*print\("rows checked:", len\(dials\)\))/,
      "message": "Scale both inputs and check that every guess stays the same.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "weight size is not effect size",
    "ref": {
      "title": "weight size is not effect size",
      "text": "A weight by itself does not tell you the size of its effect. The weight belongs to the units of its column.",
      "code": "one_hour_effect = w1\none_minute_effect = w1 / 60\nsixty_minutes_effect = (w1 / 60) * 60",
      "line": "A weight by itself does not tell you the size of its effect"
    },
    "lesson": {
      "lead": "A weight by itself does not tell you the size of its effect. The weight belongs to the units of its column. The minutes weight is 5 / 60, about 0.0833, which is much smaller than the sleep weight 2. One more minute changes the guess by only 0.0833, but sixty more minutes change it by 5. Read a weight together with its column units.",
      "steps": [
        "Set w1 = 6 and w2 = 3, and set minutes_w1 = w1 / 60.",
        "Print the weight for hours, the weight for minutes and the sleep weight.",
        "Print the guess change for one more hour, one more minute and sixty more minutes.",
        "Print the line that a small weight can still have the same effect."
      ],
      "code": "w1 = 5\nw2 = 2\nminutes_w1 = w1 / 60\nprint(\"weight for hours:\", w1)\nprint(\"weight for minutes:\", round(minutes_w1, 4))\nprint(\"sleep weight:\", w2)\nprint(\"one more hour studied changes guess by:\", w1)\nprint(\"one more minute studied changes guess by:\", round(minutes_w1, 4))\nprint(\"sixty more minutes changes guess by:\", round(minutes_w1 * 60, 4))\nprint(\"a small weight can still have the same effect\")",
      "tip": "The weight for hours is 5 and the weight for minutes is 0.0833, yet sixty minutes have the same effect as one hour: both change the guess by 5. The sleep weight 2 is larger than 0.0833, but one hour of sleep changes the guess by only 2. Size alone does not compare effects across different units.",
      "output": "weight for hours: 5\nweight for minutes: 0.0833\nsleep weight: 2\none more hour studied changes guess by: 5\none more minute studied changes guess by: 0.0833\nsixty more minutes changes guess by: 5.0\na small weight can still have the same effect\n"
    },
    "task": "Set {{v:w1}} to {{n:8}} and {{v:w2}} to {{n:4}}, then set {{v:minutes_w1}} to {{v:w1}} / {{n:60}}. Print the weight for hours, weight for minutes rounded to four places, sleep weight, effect of one more hour, effect of one more minute, effect of sixty more minutes, and {{s:\"a small weight can still have the same effect\"}}. Match this exact output: {{out:weight for hours: 8\\nweight for minutes: 0.1333\\nsleep weight: 4\\none more hour studied changes guess by: 8\\none more minute studied changes guess by: 0.1333\\nsixty more minutes changes guess by: 8.0\\na small weight can still have the same effect}}",
    "expected": "weight for hours: 8\nweight for minutes: 0.1333\nsleep weight: 4\none more hour studied changes guess by: 8\none more minute studied changes guess by: 0.1333\nsixty more minutes changes guess by: 8.0\na small weight can still have the same effect",
    "hint": "A weight for minutes is the weight for hours divided by 60. Multiplying that small weight by 60 gives the effect of one hour again.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*w1 = 8)(?=[^]*minutes_w1 = w1 \/ 60)(?=[^]*print\("sixty more minutes changes guess by:", round\(minutes_w1 \* 60, 4\)\))/,
      "message": "Show that a small weight per minute can have the same effect as a larger weight per hour.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "scaled sleep and hours check",
    "intro": "No new words. Scale your own rows and weights, then check the guesses match.",
    "task": "Make your own table {{v:rows}} of at least six (hours, sleep, score) rows and pick your own weights {{v:w1}}, {{v:w2}} and {{v:b}}. Print the scaled weights after labels {{s:\"scaled w1:\"}}, {{s:\"scaled w2:\"}} and {{s:\"scaled b:\"}} (weight times the input span, and b plus each weight times its low value). Scale hours and sleep to zero to one, print the hours span and sleep span, and print an aligned table with header {{s:\"hours sleep guess scaled\"}} and both guesses rounded to one decimal. Check every row and print whether the scaled guesses match the original guesses after the label {{s:\"same guesses:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+(?:\s*,\s*\w+){0,2}\s+in\s+\w+\s*:)(?=[\s\S]*print\s*\()(?=[\s\S]*same guesses)/,
      "message": "Loop over your rows, print the scaled weights and table, and print the same guesses check."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "twelve project rows",
    "ref": {
      "title": "the project table",
      "text": "Here is the project table: twelve fixed rows with two inputs, hours studied and hours slept, and the real score. Print the rows as an aligned table with a row count.",
      "code": "print(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"score\".rjust(8))\nfor hours, sleep, score in rows:\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(score).rjust(8))",
      "line": "Here is the project table: twelve fixed rows with two inputs, hours studied and hours slept,…"
    },
    "lesson": {
      "lead": "Here is the project table: twelve fixed rows with two inputs, hours studied and hours slept, and the real score. Print the rows as an aligned table with a row count. The twelve rows are the training rows for the hand search: the weights will be chosen using these rows and then checked on three new rows.",
      "steps": [
        "Use the twelve fixed project rows.",
        "Print the aligned header hours, sleep and score.",
        "Loop over rows and print each aligned row.",
        "Print the row count."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\nprint(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"score\".rjust(8))\nfor hours, sleep, score in rows:\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(score).rjust(8))\nprint(\"rows:\", len(rows))",
      "tip": "The project table has 12 rows. Hours studied runs from 2 to 7.5 and hours slept runs from 4 to 7. Scores run from 28 to 56. These rows include a little noise, so even the best weights will not make every gap zero.",
      "output": "hours      sleep   score\n2              5      28\n2.5            6      34\n3              4      28\n3.5            7      40\n4              5      37\n4.5            6      41\n5              4      36\n5.5            7      49\n6              5      44\n6.5            6      48\n7              4      46\n7.5            7      56\nrows: 12\n"
    },
    "task": "Use the twelve fixed project meters {{v:meters}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Print the aligned hours, sleep and score table, then print the row count. Match this exact output: {{out:hours sleep score\\n2 4 24\\n2.5 6 33\\n3 5 32\\n3.5 4 30\\n4 6 39\\n4.5 5 37\\n5 4 37\\n5.5 6 44\\n6 5 44\\n6.5 4 42\\n7 6 51\\n7.5 5 49\\nrows: 12}}",
    "expected": "hours sleep score\n2 4 24\n2.5 6 33\n3 5 32\n3.5 4 30\n4 6 39\n4.5 5 37\n5 4 37\n5.5 6 44\n6 5 44\n6.5 4 42\n7 6 51\n7.5 5 49\nrows: 12",
    "hint": "Loop over the twelve meters and print each column with padding. Print meters followed by len(meters) at the end.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*meters = \[)(?=[^]*for hours, sleep, score in meters:)(?=[^]*print\("rows:", len\(meters\)\))/,
      "message": "Print the twelve project meters as an aligned table with its row count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "predict and gaps on project",
    "ref": {
      "title": "predict on the project",
      "text": "Write a predict function for the project and use it with starting weights of 2 for hours, 1 for sleep and 0 as the starting number. For each row print the real score, the guess and the gap.",
      "code": "def predict(weights, row):\n    hours, sleep, score = row\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]",
      "line": "Write a predict function for the project and use it with starting weights of 2 for hours, 1…"
    },
    "lesson": {
      "lead": "Write a predict function for the project and use it with starting weights of 2 for hours, 1 for sleep and 0 as the starting number. For each row print the real score, the guess and the gap. These starting weights are only a rough place to begin; the gaps show how far off they are before the search starts.",
      "steps": [
        "Use the twelve fixed project rows.",
        "Define predict(weights, row) with w1 * hours + w2 * sleep + b.",
        "Set weights = {\"w1\": 2, \"w2\": 1, \"b\": 0}.",
        "Print the header and loop over rows, printing hours, sleep, score, guess and gap rounded to 2 places."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\ndef predict(weights, row):\n    hours, sleep, score = row\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\nweights = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nprint(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"score\".rjust(8) + \"guess\".rjust(8) + \"gap\".rjust(8))\nfor hours, sleep, score in rows:\n    guess = predict(weights, (hours, sleep, score))\n    gap = score - guess\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(score).rjust(8) + str(round(guess, 2)).rjust(8) + str(round(gap, 2)).rjust(8))",
      "tip": "With starting weights 2, 1 and 0 the guesses run from 9 to 22 while the scores run from 28 to 56. Every gap is positive and large, from 18 to 34. The starting weights are far too low, so the search has a lot of room to improve.",
      "output": "hours      sleep   score   guess     gap\n2              5      28       9      19\n2.5            6      34    11.0    23.0\n3              4      28      10      18\n3.5            7      40    14.0    26.0\n4              5      37      13      24\n4.5            6      41    15.0    26.0\n5              4      36      14      22\n5.5            7      49    18.0    31.0\n6              5      44      17      27\n6.5            6      48    19.0    29.0\n7              4      46      18      28\n7.5            7      56    22.0    34.0\n"
    },
    "task": "Use the twelve fixed project marks {{v:marks}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Define {{fn:predict}} for a weights dict and row. Set {{v:weights}} to {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}}. Print an aligned table of hours, sleep, score, guess and gap, then print the starting weights. Match this exact output: {{out:hours sleep score guess gap\\n2 4 24 8 16\\n2.5 6 33 11.0 22.0\\n3 5 32 11 21\\n3.5 4 30 11.0 19.0\\n4 6 39 14 25\\n4.5 5 37 14.0 23.0\\n5 4 37 14 23\\n5.5 6 44 17.0 27.0\\n6 5 44 17 27\\n6.5 4 42 17.0 25.0\\n7 6 51 20 31\\n7.5 5 49 20.0 29.0\\nstarting weights: {'w1': 2, 'w2': 1, 'b': 0} }}",
    "expected": "hours sleep score guess gap\n2 4 24 8 16\n2.5 6 33 11.0 22.0\n3 5 32 11 21\n3.5 4 30 11.0 19.0\n4 6 39 14 25\n4.5 5 37 14.0 23.0\n5 4 37 14 23\n5.5 6 44 17.0 27.0\n6 5 44 17 27\n6.5 4 42 17.0 25.0\n7 6 51 20 31\n7.5 5 49 20.0 29.0\nstarting weights: {'w1': 2, 'w2': 1, 'b': 0}",
    "hint": "Call predict with the weights and a tuple of hours, sleep and score. The gap is score minus guess.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def predict\(weights, row\):)(?=[^]*guess = predict\(weights, \(hours, sleep, score\)\))(?=[^]*print\("starting weights:", weights\))/,
      "message": "Predict and print the gaps on the project marks with starting weights.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "starting mean squared gap",
    "ref": {
      "title": "the gap before search",
      "text": "Before changing any weight, measure the starting mean squared gap. Use the starting weights 2, 1 and 0 and loop over the twelve project rows.",
      "code": "before = squared_sum / len(rows)\nprint(\"starting mean squared gap:\", round(before, 3))",
      "line": "Before changing any weight, measure the starting mean squared gap"
    },
    "lesson": {
      "lead": "Before changing any weight, measure the starting mean squared gap. Use the starting weights 2, 1 and 0 and loop over the twelve project rows. Add every gap and every squared gap, divide each by the row count, and print both numbers. These starting numbers are the before values that the search will try to lower.",
      "steps": [
        "Use the twelve fixed project rows and set weights = {\"w1\": 2, \"w2\": 1, \"b\": 0}.",
        "Start gap_sum = 0 and sq_sum = 0 and loop over the rows.",
        "Compute guess and gap = score - guess, then add gap and gap * gap to the sums.",
        "Print the starting mean gap and starting mean squared gap, each rounded to 3 places."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\nweights = {\"w1\": 2, \"w2\": 1, \"b\": 0}\ngap_sum = 0\nsq_sum = 0\nfor hours, sleep, score in rows:\n    guess = weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\n    gap = score - guess\n    gap_sum += gap\n    sq_sum += gap * gap\nprint(\"starting weights:\", weights)\nprint(\"starting mean gap:\", round(gap_sum / len(rows), 3))\nprint(\"starting mean squared gap:\", round(sq_sum / len(rows), 3))",
      "tip": "The starting mean gap is 25.583 and the starting mean squared gap is 674.75. That is the before number. A good hand search should lower the mean squared gap a lot by fitting the weights to the twelve rows.",
      "output": "starting weights: {'w1': 2, 'w2': 1, 'b': 0}\nstarting mean gap: 25.583\nstarting mean squared gap: 674.75\n"
    },
    "task": "Use the twelve fixed project rows {{v:rows}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})] with {{v:weights}} = {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}}. Loop over the rows and sum gaps and squared gaps. Print the starting weights, starting mean gap and starting mean squared gap, each rounded to three places. Match this exact output: {{out:starting weights: {'w1': 2, 'w2': 1, 'b': 0}\\nstarting mean gap: 24.0\\nstarting mean squared gap: 592.5}}",
    "expected": "starting weights: {'w1': 2, 'w2': 1, 'b': 0}\nstarting mean gap: 24.0\nstarting mean squared gap: 592.5",
    "hint": "Use guess = w1 * hours + w2 * sleep + b and gap = score - guess. Divide both sums by the number of rows.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*weights = \{"w1": 2, "w2": 1, "b": 0\})(?=[^]*sq_sum \+= gap \* gap)(?=[^]*print\("starting mean squared gap:")/,
      "message": "Print the starting mean gap and mean squared gap on the project rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "search w1 on the project",
    "ref": {
      "title": "search w1 by hand",
      "text": "Start the hand search on the project by changing only w1. Keep w2 at 1 and b at 0, and try w1 at 2, 4 and 6.",
      "code": "trial = dict(weights)\ntrial[\"w1\"] = value\nmse = mean_sq(rows, trial)",
      "line": "Start the hand search on the project by changing only w1"
    },
    "lesson": {
      "lead": "Start the hand search on the project by changing only w1. Keep w2 at 1 and b at 0, and try w1 at 2, 4 and 6. For each choice compute the mean squared gap over the twelve rows and print it. Keep the w1 with the lowest mean squared gap. The other two weights stay fixed during this step.",
      "steps": [
        "Use the twelve fixed project rows, with weights = {\"w1\": 2, \"w2\": 1, \"b\": 0}.",
        "Define mean_sq(rows, weights) using mean squared gap.",
        "Loop w1 over [2, 4, 6], copy the weights, try the value, and print w1 and its mean squared gap rounded to 3 places.",
        "Keep the w1 with the lowest mean squared gap and print the best w1 and its mean squared gap."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\ndef mean_sq(rows, weights):\n    my_boosts = 0\n    for hours, sleep, score in rows:\n        guess = weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\n        gap = score - guess\n        my_boosts += gap * gap\n    return my_boosts / len(rows)\nweights = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nbest_w1 = 2\nbest_mse = 10 ** 9\nfor w1 in [2, 4, 6]:\n    trial = dict(weights)\n    trial[\"w1\"] = w1\n    my_drags = mean_sq(rows, trial)\n    print(\"w1:\", w1, \"mean squared gap:\", round(my_drags, 3))\n    if my_drags < best_mse:\n        best_mse = my_drags\n        best_w1 = w1\nprint(\"best w1:\", best_w1, \"mean squared gap:\", round(best_mse, 3))",
      "tip": "At w1 = 2 the mean squared gap is 674.75, at w1 = 4 it is 265.083, and at w1 = 6 it is 59.75. The best w1 is 6. The search wants a larger hours weight because the starting weights guessed far too low.",
      "output": "w1: 2 mean squared gap: 674.75\nw1: 4 mean squared gap: 265.083\nw1: 6 mean squared gap: 59.75\nbest w1: 6 mean squared gap: 59.75\n"
    },
    "task": "Use the twelve fixed project grades {{v:grades}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Define {{fn:mean_sq}} and set {{v:weights}} to {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}}. Try {{v:w1}} at {{n:2}}, {{n:4}} and {{n:6}} with a trial dict. Print each mean squared gap rounded to three places, keep the best {{v:w1}} and print it with its score. Match this exact output: {{out:w1: 2 mean squared gap: 592.5\\nw1: 4 mean squared gap: 213.833\\nw1: 6 mean squared gap: 39.5\\nbest w1: 6 mean squared gap: 39.5}}",
    "expected": "w1: 2 mean squared gap: 592.5\nw1: 4 mean squared gap: 213.833\nw1: 6 mean squared gap: 39.5\nbest w1: 6 mean squared gap: 39.5",
    "hint": "For each w1, copy weights into trial, change w1, and call mean_sq. Keep w1 when the score is lower than best_mse.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def mean_sq\(grades, weights\):)(?=[^]*trial = dict\(weights\))(?=[^]*trial\["w1"\] = w1)(?=[^]*print\("best w1:", best_w1)/,
      "message": "Search w1 on the project grades and keep the value with the lowest mean squared gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "search w2 on the project",
    "ref": {
      "title": "search w2 by hand",
      "text": "Next change only w2. Keep w1 at the best value 6 from the last step and keep b at 0.",
      "code": "for w2 in [1, 3, 5]:\n    trial = dict(weights)\n    trial[\"w2\"] = w2\n    print(w2, mean_sq(rows, trial))",
      "line": "Next change only w2"
    },
    "lesson": {
      "lead": "Next change only w2. Keep w1 at the best value 6 from the last step and keep b at 0. Try w2 at 1, 3 and 5 on the twelve project rows, print the mean squared gap for each, and keep the best w2. This is the second step in a single hand-run round: one weight moves at a time.",
      "steps": [
        "Use the twelve fixed project rows, with weights = {\"w1\": 6, \"w2\": 1, \"b\": 0}.",
        "Define mean_sq(rows, weights).",
        "Loop w2 over [1, 3, 5], copy the weights, try the value, and print w2 and its mean squared gap rounded to 3 places.",
        "Keep the w2 with the lowest mean squared gap and print the best w2 and its mean squared gap."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\ndef mean_sq(rows, weights):\n    my_scales = 0\n    for hours, sleep, score in rows:\n        guess = weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\n        gap = score - guess\n        my_scales += gap * gap\n    return my_scales / len(rows)\nweights = {\"w1\": 6, \"w2\": 1, \"b\": 0}\nbest_w2 = 1\nbest_mse = 10 ** 9\nfor w2 in [1, 3, 5]:\n    trial = dict(weights)\n    trial[\"w2\"] = w2\n    my_gauges = mean_sq(rows, trial)\n    print(\"w2:\", w2, \"mean squared gap:\", round(my_gauges, 3))\n    if my_gauges < best_mse:\n        best_mse = my_gauges\n        best_w2 = w2\nprint(\"best w2:\", best_w2, \"mean squared gap:\", round(best_mse, 3))",
      "tip": "At w2 = 1 the mean squared gap is 59.75, at w2 = 3 it is 32.083, and at w2 = 5 it is 256.417. The best w2 is 3. The weights now give a much smaller mean squared gap, but the starting number is still 0.",
      "output": "w2: 1 mean squared gap: 59.75\nw2: 3 mean squared gap: 32.083\nw2: 5 mean squared gap: 256.417\nbest w2: 3 mean squared gap: 32.083\n"
    },
    "task": "Use the twelve fixed project ages {{v:ages}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Define {{fn:mean_sq}} and set {{v:weights}} to {{{s:\"w1\"}}: {{n:6}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}}. Try {{v:w2}} at {{n:1}}, {{n:3}} and {{n:5}} with a trial dict. Print each mean squared gap rounded to three places, keep the best {{v:w2}} and print it with its score. Match this exact output: {{out:w2: 1 mean squared gap: 39.5\\nw2: 3 mean squared gap: 37.5\\nw2: 5 mean squared gap: 240.833\\nbest w2: 3 mean squared gap: 37.5}}",
    "expected": "w2: 1 mean squared gap: 39.5\nw2: 3 mean squared gap: 37.5\nw2: 5 mean squared gap: 240.833\nbest w2: 3 mean squared gap: 37.5",
    "hint": "Use the current w1 of 6 and change only w2 in each trial copy. Keep w2 when the mean squared gap is smaller than the stored best.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*weights = \{"w1": 6, "w2": 1, "b": 0\})(?=[^]*trial\["w2"\] = w2)(?=[^]*print\("best w2:", best_w2)/,
      "message": "Search w2 on the project ages and keep the value with the lowest mean squared gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "project search challenge",
    "intro": "Use a fresh twelve-row project table, print the starting guesses and gaps, then search w1 and w2 one at a time and report the mean squared gap before and after.",
    "task": "Use the twelve fixed rates {{v:rates}} = [({{n:2}}, {{n:5}}, {{n:28}}), ({{n:2.5}}, {{n:4}}, {{n:28}}), ({{n:3}}, {{n:6}}, {{n:34}}), ({{n:3.5}}, {{n:5}}, {{n:34}}), ({{n:4}}, {{n:4}}, {{n:34}}), ({{n:4.5}}, {{n:6}}, {{n:40}}), ({{n:5}}, {{n:5}}, {{n:40}}), ({{n:5.5}}, {{n:4}}, {{n:40}}), ({{n:6}}, {{n:6}}, {{n:46}}), ({{n:6.5}}, {{n:5}}, {{n:46}}), ({{n:7}}, {{n:4}}, {{n:46}}), ({{n:7.5}}, {{n:6}}, {{n:52}})]. Define {{fn:predict}} and {{fn:mean_sq}}. Start {{v:weights}} at {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}}. Print an aligned table of hours, sleep, score, guess and gap, then search {{v:w1}} over {{n:2}}, {{n:4}}, {{n:6}} and {{v:w2}} over {{n:1}}, {{n:3}}, {{n:5}} one key at a time with trial dicts. Print each trial's mean squared gap, the weights after the searches, the mean squared gap before and after, and {{s:\"what you built: a fresh project table, starting gaps and a two-key search.\"}}. Match this exact output: {{out:hours sleep score guess gap\\n2 5 28 9 19\\n2.5 4 28 9.0 19.0\\n3 6 34 12 22\\n3.5 5 34 12.0 22.0\\n4 4 34 12 22\\n4.5 6 40 15.0 25.0\\n5 5 40 15 25\\n5.5 4 40 15.0 25.0\\n6 6 46 18 28\\n6.5 5 46 18.0 28.0\\n7 4 46 18 28\\n7.5 6 52 21.0 31.0\\nw1: 2 mean squared gap: 613.5\\nw1: 4 mean squared gap: 225.667\\nw1: 6 mean squared gap: 42.167\\nw2: 1 mean squared gap: 42.167\\nw2: 3 mean squared gap: 33.5\\nw2: 5 mean squared gap: 230.167\\nweights after searches: {'w1': 6, 'w2': 3, 'b': 0}\\nmean squared gap before: 613.5\\nmean squared gap after: 33.5\\nwhat you built: a fresh project table, starting gaps and a two-key search.}}",
    "expected": "hours sleep score guess gap\n2 5 28 9 19\n2.5 4 28 9.0 19.0\n3 6 34 12 22\n3.5 5 34 12.0 22.0\n4 4 34 12 22\n4.5 6 40 15.0 25.0\n5 5 40 15 25\n5.5 4 40 15.0 25.0\n6 6 46 18 28\n6.5 5 46 18.0 28.0\n7 4 46 18 28\n7.5 6 52 21.0 31.0\nw1: 2 mean squared gap: 613.5\nw1: 4 mean squared gap: 225.667\nw1: 6 mean squared gap: 42.167\nw2: 1 mean squared gap: 42.167\nw2: 3 mean squared gap: 33.5\nw2: 5 mean squared gap: 230.167\nweights after searches: {'w1': 6, 'w2': 3, 'b': 0}\nmean squared gap before: 613.5\nmean squared gap after: 33.5\nwhat you built: a fresh project table, starting gaps and a two-key search.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def predict\(weights, row\):)(?=[^]*before = mean_sq\(rates, weights\))(?=[^]*trial\["w1"\] = value)(?=[^]*trial\["w2"\] = value)(?=[^]*print\("what you built: a fresh project table, starting gaps and a two-key search\."\))/,
      "message": "Run the key-by-key search on a fresh project and print the starting table and gaps.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "second round settles",
    "ref": {
      "title": "second round settles",
      "text": "Run the hand search for two full rounds starting from weights 2, 1 and 0. In round 1 w1 moves to 6, w2 moves to 3, and b stays 0.",
      "code": "for round_no in [1, 2]:\n    for key in [\"w1\", \"w2\", \"b\"]:\n        print(round_no, key)",
      "line": "Run the hand search for two full rounds starting from weights 2, 1 and 0"
    },
    "lesson": {
      "lead": "Run the hand search for two full rounds starting from weights 2, 1 and 0. In round 1 w1 moves to 6, w2 moves to 3, and b stays 0. In round 2 the search checks the short lists again with the improved weights, so w1 moves to 4, w2 stays 3, and b moves to 5. After each round print the weights and the mean squared gap. The weights at the end are the settled weights.",
      "steps": [
        "Use the twelve fixed project rows and define mean_sq(rows, weights).",
        "Start weights = {\"w1\": 2, \"w2\": 1, \"b\": 0} and lists = {\"w1\": [2, 4, 6], \"w2\": [1, 3, 5], \"b\": [0, 5, 10]}.",
        "For round_no in [1, 2] and key in [\"w1\", \"w2\", \"b\"], try each value, keep the best and set weights[key].",
        "After each round print the round number, weights and mean squared gap. Print the settled weights at the end."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\ndef mean_sq(rows, weights):\n    my_dials = 0\n    for hours, sleep, score in rows:\n        guess = weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\n        gap = score - guess\n        my_dials += gap * gap\n    return my_dials / len(rows)\nweights = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nlists = {\"w1\": [2, 4, 6], \"w2\": [1, 3, 5], \"b\": [0, 5, 10]}\nfor round_no in [1, 2]:\n    for key in [\"w1\", \"w2\", \"b\"]:\n        best_val = weights[key]\n        best_mse = mean_sq(rows, weights)\n        for value in lists[key]:\n            trial = dict(weights)\n            trial[key] = value\n            my_meters = mean_sq(rows, trial)\n            if my_meters < best_mse:\n                best_mse = my_meters\n                best_val = value\n        weights[key] = best_val\n    print(\"round:\", round_no, \"weights:\", weights, \"mean squared gap:\", round(mean_sq(rows, weights), 3))\nprint(\"settled weights:\", weights)",
      "tip": "Round 1 gives w1 = 6, w2 = 3 and b = 0 with mean squared gap 32.083. Round 2 improves the weights to w1 = 4, w2 = 3 and b = 5, and the mean squared gap falls to 0.583. The settled weights are {'w1': 4, 'w2': 3, 'b': 5}.",
      "output": "round: 1 weights: {'w1': 6, 'w2': 3, 'b': 0} mean squared gap: 32.083\nround: 2 weights: {'w1': 4, 'w2': 3, 'b': 5} mean squared gap: 0.583\nsettled weights: {'w1': 4, 'w2': 3, 'b': 5}\n"
    },
    "task": "Use the twelve fixed project doses {{v:doses}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Define {{fn:mean_sq}}. Start {{v:weights}} at {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}} with choices [{{n:2}}, {{n:4}}, {{n:6}}] for {{v:w1}}, [{{n:1}}, {{n:3}}, {{n:5}}] for {{v:w2}} and [{{n:0}}, {{n:5}}, {{n:10}}] for {{v:spans}}. Run two rounds, trying each key in order and keeping the best value. Print the weights and mean squared gap after each round, then the settled weights. Match this exact output: {{out:round: 1 weights: {'w1': 6, 'w2': 3, 'b': 0} mean squared gap: 37.5\\nround: 2 weights: {'w1': 4, 'w2': 3, 'b': 5} mean squared gap: 0.5\\nsettled weights: {'w1': 4, 'w2': 3, 'b': 5} }}",
    "expected": "round: 1 weights: {'w1': 6, 'w2': 3, 'b': 0} mean squared gap: 37.5\nround: 2 weights: {'w1': 4, 'w2': 3, 'b': 5} mean squared gap: 0.5\nsettled weights: {'w1': 4, 'w2': 3, 'b': 5}",
    "hint": "For each round use keys w1, w2, spans in order. Score every choice with a trial dict and store the best value before moving to the next key.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for round_no in \[1, 2\]:)(?=[^]*for key in \["w1", "w2", "b"\]:)(?=[^]*weights\[key\] = best_val)(?=[^]*print\("settled weights:", weights\))/,
      "message": "Run two rounds of weight search on the project doses and print the settled weights.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "best weights in a dict",
    "ref": {
      "title": "best weights in a dict",
      "text": "Keep the best weights in a dict with keys w1, w2 and b. The hand search returns that dict, and a predict function reads the dict by key.",
      "code": "best_weights = {\"w1\": 4, \"w2\": 3, \"b\": 5}\nprint(\"w1:\", best_weights[\"w1\"])",
      "line": "Keep the best weights in a dict with keys w1, w2 and b"
    },
    "lesson": {
      "lead": "Keep the best weights in a dict with keys w1, w2 and b. The hand search returns that dict, and a predict function reads the dict by key. A dict keeps the whole rule in one value, so it is easy to print, pass to a function, or save for later.",
      "steps": [
        "Use the twelve fixed project rows and define predict, mean_sq and search(rows, start, lists, rounds).",
        "Set start = {\"w1\": 2, \"w2\": 1, \"b\": 0} and lists = {\"w1\": [2, 4, 6], \"w2\": [1, 3, 5], \"b\": [0, 5, 10]}.",
        "Set best_weights = search(rows, start, lists, 2).",
        "Print the best weights dict and print w1, w2 and b by key."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\ndef predict(weights, my_marks):\n    hours, sleep, score = my_marks\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\ndef mean_sq(rows, weights):\n    my_grades = 0\n    for hours, sleep, score in rows:\n        gap = score - predict(weights, (hours, sleep, score))\n        my_grades += gap * gap\n    return my_grades / len(rows)\ndef search(rows, start, lists, rounds):\n    weights = dict(start)\n    for round_no in range(rounds):\n        for key in [\"w1\", \"w2\", \"b\"]:\n            best_val = weights[key]\n            best_mse = mean_sq(rows, weights)\n            for value in lists[key]:\n                trial = dict(weights)\n                trial[key] = value\n                my_ages = mean_sq(rows, trial)\n                if my_ages < best_mse:\n                    best_mse = my_ages\n                    best_val = value\n            weights[key] = best_val\n    return weights\nstart = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nlists = {\"w1\": [2, 4, 6], \"w2\": [1, 3, 5], \"b\": [0, 5, 10]}\nbest_weights = search(rows, start, lists, 2)\nprint(\"best weights:\", best_weights)\nprint(\"w1:\", best_weights[\"w1\"], \"w2:\", best_weights[\"w2\"], \"b:\", best_weights[\"b\"])",
      "tip": "The best weights dict is {'w1': 4, 'w2': 3, 'b': 5}. Reading by key gives w1 = 4, w2 = 3 and b = 5. The dict is the finished model: one function plus one dict of numbers.",
      "output": "best weights: {'w1': 4, 'w2': 3, 'b': 5}\nw1: 4 w2: 3 b: 5\n"
    },
    "task": "Use the twelve fixed project ranges {{v:ranges}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Define {{fn:predict}}, {{fn:mean_sq}} and {{fn:search}} with ranges, peaks, lists and rounds. Set {{v:peaks}} to {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}} and {{v:lists}} with choices [{{n:2}}, {{n:4}}, {{n:6}}], [{{n:1}}, {{n:3}}, {{n:5}}] and [{{n:0}}, {{n:5}}, {{n:10}}]. Call {{fn:search}} for two rounds, then print the best weights dict and its {{v:w1}}, {{v:w2}} and {{v:waves}} values. Match this exact output: {{out:best weights: {'w1': 4, 'w2': 3, 'b': 5}\\nw1: 4 w2: 3 b: 5}}",
    "expected": "best weights: {'w1': 4, 'w2': 3, 'b': 5}\nw1: 4 w2: 3 b: 5",
    "hint": "The search function copies peaks, loops rounds and keys, and returns the updated dict. Print the dict first, then print each weight.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def search\(ranges, peaks, lists, rounds\):)(?=[^]*best_weights = search\(ranges, peaks, lists, 2\))(?=[^]*print\("best weights:", best_weights\))/,
      "message": "Put the best weights in a dict and print them after a two-round search.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "gap before and after",
    "ref": {
      "title": "compare before and after",
      "text": "Print the mean squared gap before and after the hand search. The before value uses the starting weights 2, 1 and 0.",
      "code": "before = mean_sq(rows, start)\nafter = mean_sq(rows, best_weights)\nprint(\"lower after:\", after < before)",
      "line": "Print the mean squared gap before and after the hand search"
    },
    "lesson": {
      "lead": "Print the mean squared gap before and after the hand search. The before value uses the starting weights 2, 1 and 0. The after value uses the best weights kept in the dict. The after value should be lower than the before value. This pair of numbers shows how much the hand search helped on the twelve project rows.",
      "steps": [
        "Use the twelve fixed project rows and define predict, mean_sq and search(rows, start, lists, rounds).",
        "Set start = {\"w1\": 2, \"w2\": 1, \"b\": 0} and find best_weights with the two-round search.",
        "Set before = mean_sq(rows, start) and after = mean_sq(rows, best_weights).",
        "Print the before value, the after value and lower after = after < before, with the gaps rounded to 3 places."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\ndef predict(weights, my_rates):\n    hours, sleep, score = my_rates\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\ndef mean_sq(rows, weights):\n    my_doses = 0\n    for hours, sleep, score in rows:\n        gap = score - predict(weights, (hours, sleep, score))\n        my_doses += gap * gap\n    return my_doses / len(rows)\ndef search(rows, start, lists, rounds):\n    weights = dict(start)\n    for round_no in range(rounds):\n        for my_spans in [\"w1\", \"w2\", \"b\"]:\n            best_val = weights[my_spans]\n            best_mse = mean_sq(rows, weights)\n            for value in lists[my_spans]:\n                trial = dict(weights)\n                trial[my_spans] = value\n                my_ranges = mean_sq(rows, trial)\n                if my_ranges < best_mse:\n                    best_mse = my_ranges\n                    best_val = value\n            weights[my_spans] = best_val\n    return weights\nstart = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nlists = {\"w1\": [2, 4, 6], \"w2\": [1, 3, 5], \"b\": [0, 5, 10]}\nbefore = mean_sq(rows, start)\nbest_weights = search(rows, start, lists, 2)\nafter = mean_sq(rows, best_weights)\nprint(\"before:\", round(before, 3))\nprint(\"after:\", round(after, 3))\nprint(\"lower after:\", after < before)",
      "tip": "The mean squared gap before is 674.75 and after is 0.583. Lower after is True, so the hand search improved the weights a lot. The after value is not zero because the twelve rows include some noise, and the short lists stop at the best values on them.",
      "output": "before: 674.75\nafter: 0.583\nlower after: True\n"
    },
    "task": "Use the twelve fixed project tides {{v:tides}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Define {{fn:predict}}, {{fn:mean_sq}} and {{fn:search}} with tides, pulses, lists and rounds. Use {{v:pulses}} = {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}} and the choices [{{n:2}}, {{n:4}}, {{n:6}}], [{{n:1}}, {{n:3}}, {{n:5}}] and [{{n:0}}, {{n:5}}, {{n:10}}]. Compute the mean squared gap before the search and after two rounds. Print both rounded to three places and whether the gap went lower. Match this exact output: {{out:before: 592.5\\nafter: 0.5\\nlower after: true}}",
    "expected": "before: 592.5\nafter: 0.5\nlower after: true",
    "hint": "Compute before with mean_sq before search. Save the returned best weights and compute after with mean_sq again.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*before = mean_sq\(tides, pulses\))(?=[^]*after = mean_sq\(tides, best_weights\))(?=[^]*print\("lower after:", after < before\))/,
      "message": "Compare the mean squared gap before and after the search.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "guess three new rows",
    "ref": {
      "title": "three new rows",
      "text": "Use the best weights dict to guess three new rows that were not used in the search. Each new row gives hours studied and hours slept, and the predict function returns a score guess.",
      "code": "for hours, sleep in new_rows:\n    guess = predict(best_weights, (hours, sleep, 0))\n    print(hours, sleep, round(guess, 2))",
      "line": "Use the best weights dict to guess three new rows that were not used in the search"
    },
    "lesson": {
      "lead": "Use the best weights dict to guess three new rows that were not used in the search. Each new row gives hours studied and hours slept, and the predict function returns a score guess. Print the three rows as an aligned table and print the number of rows guessed. Walking through three fresh rows shows how the fitted weights behave on data they have not seen.",
      "steps": [
        "Set best_weights = {\"w1\": 4, \"w2\": 3, \"b\": 5} and define predict(weights, row).",
        "Set new_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)].",
        "Print the aligned header hours, sleep and guess.",
        "Loop over new_rows, compute guess = predict(best_weights, (hours, sleep, 0)), print the aligned row, then print rows guessed."
      ],
      "code": "def predict(weights, row):\n    hours, sleep, score = row\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\nbest_weights = {\"w1\": 4, \"w2\": 3, \"b\": 5}\nnew_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)]\nprint(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"guess\".rjust(8))\nfor hours, sleep in new_rows:\n    guess = predict(best_weights, (hours, sleep, 0))\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(round(guess, 2)).rjust(8))\nprint(\"rows guessed:\", len(new_rows))",
      "tip": "The three new rows are guessed as 44.5, 46.0 and 52.5. They were not used to choose the weights, so they are a first check on new rows. The printed table has 3 rows.",
      "output": "hours      sleep   guess\n5.0          6.5    44.5\n6.5          5.0    46.0\n7.0          6.5    52.5\nrows guessed: 3\n"
    },
    "task": "Choose your own values for {{v:w1}}, {{v:w2}} and {{v:b}} and three new rows of hours and sleep. Use {{fn:predict}} or the weighted sum formula to compute each guess, then print one short line per row with the row and the guess using {{fn:print}}.",
    "expected": "",
    "hint": "Use guess = w1 * hours + w2 * sleep + b for each row you choose.",
    "intro": "Free choice. Pick your own weights and three new rows, then print each guess.",
    "open": true
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "project report",
    "ref": {
      "title": "compact project report",
      "text": "Print a compact report for the project.",
      "code": "print(\"rows:\", len(rows))\nprint(\"best weights:\", best_weights)\nprint(\"new guesses:\", new_guesses)",
      "line": "Print a compact report for the project"
    },
    "lesson": {
      "lead": "Print a compact report for the project. It lists the row count, the best weights dict, the mean squared gap before the search, the mean squared gap after the search, and the three new guesses. The report is short enough to read at a glance, yet it shows the data size, the fitted weights, how much the search helped, and what the weights guess on new rows.",
      "steps": [
        "Use the twelve fixed project rows and define predict, mean_sq and search(rows, start, lists, rounds).",
        "Run the two-round search from start = {\"w1\": 2, \"w2\": 1, \"b\": 0} to get best_weights, and set before and after.",
        "Set new_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)] and new_guesses = [round(predict(best_weights, (hours, sleep, 0)), 2) for hours, sleep in new_rows].",
        "Print rows, best weights, mean squared gap before, mean squared gap after, and new guesses."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\ndef predict(weights, row):\n    hours, sleep, score = row\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\ndef mean_sq(rows, weights):\n    my_peaks = 0\n    for hours, sleep, score in rows:\n        gap = score - predict(weights, (hours, sleep, score))\n        my_peaks += gap * gap\n    return my_peaks / len(rows)\ndef search(rows, start, lists, rounds):\n    weights = dict(start)\n    for round_no in range(rounds):\n        for key in [\"w1\", \"w2\", \"b\"]:\n            best_val = weights[key]\n            best_mse = mean_sq(rows, weights)\n            for my_waves in lists[key]:\n                trial = dict(weights)\n                trial[key] = my_waves\n                my_tides = mean_sq(rows, trial)\n                if my_tides < best_mse:\n                    best_mse = my_tides\n                    best_val = my_waves\n            weights[key] = best_val\n    return weights\nstart = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nlists = {\"w1\": [2, 4, 6], \"w2\": [1, 3, 5], \"b\": [0, 5, 10]}\nbefore = mean_sq(rows, start)\nbest_weights = search(rows, start, lists, 2)\nafter = mean_sq(rows, best_weights)\nnew_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)]\nnew_guesses = [round(predict(best_weights, (hours, sleep, 0)), 2) for hours, sleep in new_rows]\nprint(\"rows:\", len(rows))\nprint(\"best weights:\", best_weights)\nprint(\"mean squared gap before:\", round(before, 3))\nprint(\"mean squared gap after:\", round(after, 3))\nprint(\"new guesses:\", new_guesses)",
      "tip": "The compact report shows 12 rows, best weights {'w1': 4, 'w2': 3, 'b': 5}, mean squared gap before 674.75, after 0.583, and new guesses [44.5, 46.0, 52.5]. The report keeps the key numbers side by side instead of only showing the best one.",
      "output": "rows: 12\nbest weights: {'w1': 4, 'w2': 3, 'b': 5}\nmean squared gap before: 674.75\nmean squared gap after: 0.583\nnew guesses: [44.5, 46.0, 52.5]\n"
    },
    "task": "Use the twelve fixed project my_clues {{v:my_clues}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Define {{fn:predict}}, {{fn:mean_sq}} and {{fn:search}} with my_clues, my_signals, lists and rounds. Use {{v:my_signals}} = {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}} and the choices [{{n:2}}, {{n:4}}, {{n:6}}], [{{n:1}}, {{n:3}}, {{n:5}}] and [{{n:0}}, {{n:5}}, {{n:10}}] for two rounds. Print the row count, best weights, mean squared gap before and after, and guesses for {{v:new_rows}} = [({{n:4.5}}, {{n:6}}), ({{n:6}}, {{n:5.5}}), ({{n:7.5}}, {{n:6}})] rounded to two places. Match this exact output: {{out:rows: 12\\nbest weights: {'w1': 4, 'w2': 3, 'b': 5}\\nmean squared gap before: 592.5\\nmean squared gap after: 0.5\\nnew guesses: [41.0, 45.5, 53.0]}}",
    "expected": "rows: 12\nbest weights: {'w1': 4, 'w2': 3, 'b': 5}\nmean squared gap before: 592.5\nmean squared gap after: 0.5\nnew guesses: [41.0, 45.5, 53.0]",
    "hint": "Run search for two rounds after saving the before score. For each new pair, predict with a dummy score of 0 and collect the rounded guesses in a list.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*best_weights = search\(my_clues, my_signals, lists, 2\))(?=[^]*guesses\.append\(round\(predict\(best_weights, \(hours, sleep, 0\)\), 2\)\))(?=[^]*print\("new guesses:", guesses\))/,
      "message": "Print the project report with the best weights and guesses for three new my_clues.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "project search picks report",
    "intro": "Use a fresh twelve-row project, run a two-round search, and report picked values, gaps and new guesses.",
    "task": "Use the twelve fixed rows {{v:rows}} = [({{n:2.5}}, {{n:4}}, {{n:27}}), ({{n:3}}, {{n:5}}, {{n:33}}), ({{n:3.5}}, {{n:6}}, {{n:36}}), ({{n:4}}, {{n:4}}, {{n:34}}), ({{n:4.5}}, {{n:5}}, {{n:38}}), ({{n:5}}, {{n:6}}, {{n:42}}), ({{n:5.5}}, {{n:4}}, {{n:39.0}}), ({{n:6}}, {{n:5}}, {{n:45}}), ({{n:6.5}}, {{n:6}}, {{n:48}}), ({{n:7}}, {{n:4}}, {{n:46}}), ({{n:7.5}}, {{n:5}}, {{n:49}}), ({{n:8}}, {{n:6}}, {{n:55}})]. Define {{fn:predict}} and {{fn:mean_sq}}. Use {{v:start}} = {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}} and choices [{{n:2}}, {{n:4}}, {{n:6}}], [{{n:1}}, {{n:3}}, {{n:5}}] and [{{n:0}}, {{n:5}}, {{n:10}}] for two rounds. Print the row count, each picked key value, the best weights, mean squared gap before and after to {{n:3}} decimals, and guesses for {{v:new_rows}} = [({{n:5}}, {{n:5.5}}), ({{n:6.5}}, {{n:5.5}}), ({{n:7}}, {{n:4.5}})] to {{n:1}} decimals: {{out:rows: 12\\npicked w1: 6\\npicked w2: 1\\npicked b: 5\\nbest weights: {'w1': 6, 'w2': 1, 'b': 5}\\nmean squared gap before: 665.667\\nmean squared gap after: 12.0\\nnew guesses: [40.5, 49.5, 51.5]}}.",
    "expected": "rows: 12\npicked w1: 6\npicked w2: 1\npicked b: 5\nbest weights: {'w1': 6, 'w2': 1, 'b': 5}\nmean squared gap before: 665.667\nmean squared gap after: 12.0\nnew guesses: [40.5, 49.5, 51.5]",
    "require": {
      "re": /(?=[\s\S]*def\s+predict)(?=[\s\S]*def\s+mean_sq)(?=[\s\S]*for\s+key\s+in\s+\[)(?=[\s\S]*for\s+round_no\s+in)/,
      "message": "Define predict and mean_sq, run the two-round search over the keys and print the picked values and gaps."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "few rows, many inputs",
    "ref": {
      "title": "few rows, many inputs",
      "text": "With few rows and many inputs, weights can fit the rows you have and fail on new ones. Here are four rows with three inputs each.",
      "code": "for x1, x2, x3, score in rows:\n    gap = score - predict(weights, row)\n    print(score, gap)",
      "line": "With few rows and many inputs, weights can fit the rows you have and fail on new ones"
    },
    "lesson": {
      "lead": "With few rows and many inputs, weights can fit the rows you have and fail on new ones. Here are four rows with three inputs each. There are four numbers to choose: w1, w2, w3 and b. Four rows can pin down four numbers exactly, so some weights make every training gap zero. Unit 71 warned about fitting the rows you have; this is the same trap. The caution is plain: with few rows and many inputs, weights can fit the rows you have and fail on new ones.",
      "steps": [
        "Use the four fixed training rows and define predict(weights, row) for three inputs.",
        "Set weights = {\"w1\": 20, \"w2\": -15, \"w3\": 8, \"b\": 4}.",
        "Loop over rows, compute guess and gap = score - guess, add gap * gap to total, and print the row, score, guess and gap.",
        "Print the training mean squared gap rounded to 3 places and the exact caution sentence."
      ],
      "code": "rows = [\n    (1, 1, 1, 17),\n    (2, 1, 1, 37),\n    (1, 2, 1, 2),\n    (1, 1, 2, 25),\n]\ndef predict(weights, row):\n    x1, x2, x3, score = row\n    return weights[\"w1\"] * x1 + weights[\"w2\"] * x2 + weights[\"w3\"] * x3 + weights[\"b\"]\nweights = {\"w1\": 20, \"w2\": -15, \"w3\": 8, \"b\": 4}\ntotal = 0\nfor x1, x2, x3, score in rows:\n    guess = predict(weights, (x1, x2, x3, score))\n    gap = score - guess\n    total += gap * gap\n    print(x1, x2, x3, \"score:\", score, \"guess:\", guess, \"gap:\", gap)\nprint(\"training mean squared gap:\", round(total / len(rows), 3))\nprint(\"with few rows and many inputs, weights can fit the rows you have and fail on new ones.\")",
      "tip": "All four training gaps are 0, so the training mean squared gap is 0.0. That perfect score comes from large opposite weights that cancel each other out, not from a simple rule. With only four rows and three inputs, four numbers can fit the rows exactly and still be wrong on a new row.",
      "output": "1 1 1 score: 17 guess: 17 gap: 0\n2 1 1 score: 37 guess: 37 gap: 0\n1 2 1 score: 2 guess: 2 gap: 0\n1 1 2 score: 25 guess: 25 gap: 0\ntraining mean squared gap: 0.0\nwith few rows and many inputs, weights can fit the rows you have and fail on new ones.\n"
    },
    "task": "Use the four fixed training rows {{v:rows}} = [({{n:1}}, {{n:1}}, {{n:1}}, {{n:11}}), ({{n:2}}, {{n:1}}, {{n:1}}, {{n:21}}), ({{n:1}}, {{n:2}}, {{n:1}}, {{n:5}}), ({{n:1}}, {{n:1}}, {{n:2}}, {{n:15}})]. Define {{fn:predict}} for three inputs and a score. Set {{v:weights}} to {{{s:\"w1\"}}: {{n:10}}, {{s:\"w2\"}}: {{n:-6}}, {{s:\"w3\"}}: {{n:4}}, {{s:\"b\"}}: {{n:3}}}. Loop over the rows, print the three inputs, score, guess and gap, then print the training mean squared gap rounded to three places and {{s:\"with few rows and many inputs, weights can fit the rows you have and fail on new ones.\"}}. Match this exact output: {{out:1 1 1 score: 11 guess: 11 gap: 0\\n2 1 1 score: 21 guess: 21 gap: 0\\n1 2 1 score: 5 guess: 5 gap: 0\\n1 1 2 score: 15 guess: 15 gap: 0\\ntraining mean squared gap: 0.0\\nwith few rows and many inputs, weights can fit the rows you have and fail on new ones.}}",
    "expected": "1 1 1 score: 11 guess: 11 gap: 0\n2 1 1 score: 21 guess: 21 gap: 0\n1 2 1 score: 5 guess: 5 gap: 0\n1 1 2 score: 15 guess: 15 gap: 0\ntraining mean squared gap: 0.0\nwith few rows and many inputs, weights can fit the rows you have and fail on new ones.",
    "hint": "Unpack four values per row: x1, x2, x3 and score. The guess uses w1 times x1, w2 times x2, w3 times x3, plus b.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def predict\(weights, row\):)(?=[^]*x1, x2, x3, score = row)(?=[^]*weights = \{"w1": 10)(?=[^]*print\("training mean squared gap:")/,
      "message": "Fit three-input weights to four rows and print the zero training gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "new rows fail",
    "ref": {
      "title": "check new rows",
      "text": "The extreme weights fit the four training rows with zero gap. Now use those same weights on three new rows that follow a simple rule.",
      "code": "new_mse = total / len(new_rows)\nprint(\"new mean squared gap:\", round(new_mse, 3))",
      "line": "The extreme weights fit the four training rows with zero gap"
    },
    "lesson": {
      "lead": "The extreme weights fit the four training rows with zero gap. Now use those same weights on three new rows that follow a simple rule. The new rows were not used to choose the weights. Print each new row with its score, guess and gap, then print the new mean squared gap. A big new gap shows that fitting the old rows is not the same as finding a rule that works.",
      "steps": [
        "Use the three fixed new rows and define predict(weights, row) for three inputs.",
        "Set weights = {\"w1\": 20, \"w2\": -15, \"w3\": 8, \"b\": 4} and total = 0.",
        "Loop over new rows, compute guess and gap = score - guess, add gap * gap to total, and print the row, score, guess and gap.",
        "Print the new mean squared gap rounded to 3 places."
      ],
      "code": "rows = [\n    (2, 1, 2, 24),\n    (1, 2, 3, 22),\n    (3, 1, 1, 28),\n]\ndef predict(weights, row):\n    x1, x2, x3, score = row\n    return weights[\"w1\"] * x1 + weights[\"w2\"] * x2 + weights[\"w3\"] * x3 + weights[\"b\"]\nweights = {\"w1\": 20, \"w2\": -15, \"w3\": 8, \"b\": 4}\ntotal = 0\nfor x1, x2, x3, score in rows:\n    guess = predict(weights, (x1, x2, x3, score))\n    gap = score - guess\n    total += gap * gap\n    print(x1, x2, x3, \"score:\", score, \"guess:\", guess, \"gap:\", gap)\nprint(\"new mean squared gap:\", round(total / len(rows), 3))",
      "tip": "The extreme weights guess 45, 18 and 57 on scores of 24, 22 and 28. The gaps are -21, 4 and -29, and the new mean squared gap is 432.667. The weights that looked perfect on the training rows fail on new rows.",
      "output": "2 1 2 score: 24 guess: 45 gap: -21\n1 2 3 score: 22 guess: 18 gap: 4\n3 1 1 score: 28 guess: 57 gap: -29\nnew mean squared gap: 432.667\n"
    },
    "task": "Use the three fixed new my_factors {{v:my_factors}} = [({{n:2}}, {{n:1}}, {{n:2}}, {{n:15}}), ({{n:1}}, {{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:1}}, {{n:1}}, {{n:18}})]. Define {{fn:predict}} for three inputs and a score, and set {{v:weights}} to {{{s:\"w1\"}}: {{n:10}}, {{s:\"w2\"}}: {{n:-6}}, {{s:\"w3\"}}: {{n:4}}, {{s:\"b\"}}: {{n:3}}}. Print each row's three inputs, score, guess and gap, then print the new mean squared gap rounded to three places. Match this exact output: {{out:2 1 2 score: 15 guess: 25 gap: -10\\n1 2 3 score: 14 guess: 13 gap: 1\\n3 1 1 score: 18 guess: 31 gap: -13\\nnew mean squared gap: 90.0}}",
    "expected": "2 1 2 score: 15 guess: 25 gap: -10\n1 2 3 score: 14 guess: 13 gap: 1\n3 1 1 score: 18 guess: 31 gap: -13\nnew mean squared gap: 90.0",
    "hint": "Use the same weights that fit the training my_factors. Print each row before adding gap * gap to the total.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_factors = \[)(?=[^]*total \+= gap \* gap)(?=[^]*print\("new mean squared gap:")/,
      "message": "Test the extreme weights on new my_factors and print the larger gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "extreme and simple weights",
    "ref": {
      "title": "compare both sets",
      "text": "Compare two sets of weights on the same training rows and new rows. The extreme weights fit the training rows perfectly but miss the new rows.",
      "code": "for name, weights in [(\"extreme\", extreme), (\"simple\", simple)]:\n    print(name, mean_sq(train_rows, weights), mean_sq(new_rows, weights))",
      "line": "Compare two sets of weights on the same training rows and new rows"
    },
    "lesson": {
      "lead": "Compare two sets of weights on the same training rows and new rows. The extreme weights fit the training rows perfectly but miss the new rows. The simple weights came from a small round rule: they do less well on the training rows, yet they fit the new rows exactly. A low error on the rows you used is not proof that the rule works on new rows. Unit 71 made the same point: test on rows you did not fit. The caution is plain: with few rows and many inputs, weights can fit the rows you have and fail on new ones.",
      "steps": [
        "Use the four fixed training rows and the three fixed new rows, and define predict and mean_sq for three inputs.",
        "Set extreme = {\"w1\": 20, \"w2\": -15, \"w3\": 8, \"b\": 4} and simple = {\"w1\": 5, \"w2\": 2, \"w3\": 1, \"b\": 10}.",
        "For name and weights over extreme and simple, print the train mean squared gap and the new mean squared gap, each rounded to 3 places.",
        "Print the exact caution sentence."
      ],
      "code": "rows = [\n    (1, 1, 1, 17),\n    (2, 1, 1, 37),\n    (1, 2, 1, 2),\n    (1, 1, 2, 25),\n]\nnew_rows = [\n    (2, 1, 2, 24),\n    (1, 2, 3, 22),\n    (3, 1, 1, 28),\n]\ndef predict(weights, my_pulses):\n    x1, x2, x3, score = my_pulses\n    return weights[\"w1\"] * x1 + weights[\"w2\"] * x2 + weights[\"w3\"] * x3 + weights[\"b\"]\ndef mean_sq(main_clues, weights):\n    main_signals = 0\n    for x1, x2, x3, score in main_clues:\n        gap = score - predict(weights, (x1, x2, x3, score))\n        main_signals += gap * gap\n    return main_signals / len(main_clues)\nextreme = {\"w1\": 20, \"w2\": -15, \"w3\": 8, \"b\": 4}\nsimple = {\"w1\": 5, \"w2\": 2, \"w3\": 1, \"b\": 10}\nfor name, weights in [(\"extreme\", extreme), (\"simple\", simple)]:\n    print(name, \"train mean squared gap:\", round(mean_sq(rows, weights), 3))\n    print(name, \"new mean squared gap:\", round(mean_sq(new_rows, weights), 3))\nprint(\"with few rows and many inputs, weights can fit the rows you have and fail on new ones.\")",
      "tip": "The extreme weights have train mean squared gap 0.0 but new mean squared gap 432.667. The simple weights have train mean squared gap 139.25 but new mean squared gap 0.0. The extreme weights only look better on the rows they were fitted to; on new rows the simple weights win by a wide margin.",
      "output": "extreme train mean squared gap: 0.0\nextreme new mean squared gap: 432.667\nsimple train mean squared gap: 139.25\nsimple new mean squared gap: 0.0\nwith few rows and many inputs, weights can fit the rows you have and fail on new ones.\n"
    },
    "task": "Use the four fixed training my_causes {{v:my_causes}} = [({{n:1}}, {{n:1}}, {{n:1}}, {{n:11}}), ({{n:2}}, {{n:1}}, {{n:1}}, {{n:21}}), ({{n:1}}, {{n:2}}, {{n:1}}, {{n:5}}), ({{n:1}}, {{n:1}}, {{n:2}}, {{n:15}})] and three fixed new my_causes {{v:new_rows}} = [({{n:2}}, {{n:1}}, {{n:2}}, {{n:15}}), ({{n:1}}, {{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:1}}, {{n:1}}, {{n:18}})]. Define {{fn:predict}} and {{fn:mean_sq}} for three inputs. Use {{v:extreme}} = {{{s:\"w1\"}}: {{n:10}}, {{s:\"w2\"}}: {{n:-6}}, {{s:\"w3\"}}: {{n:4}}, {{s:\"b\"}}: {{n:3}}} and {{v:simple}} = {{{s:\"w1\"}}: {{n:4}}, {{s:\"w2\"}}: {{n:2}}, {{s:\"w3\"}}: {{n:1}}, {{s:\"b\"}}: {{n:3}}}. For each weights dict print the name, training mean squared gap and new mean squared gap rounded to three places. End with {{s:\"with few rows and many inputs, weights can fit the rows you have and fail on new ones.\"}}. Match this exact output: {{out:extreme train mean squared gap: 0.0\\nextreme new mean squared gap: 90.0\\nsimple train mean squared gap: 28.75\\nsimple new mean squared gap: 0.0\\nwith few rows and many inputs, weights can fit the rows you have and fail on new ones.}}",
    "expected": "extreme train mean squared gap: 0.0\nextreme new mean squared gap: 90.0\nsimple train mean squared gap: 28.75\nsimple new mean squared gap: 0.0\nwith few rows and many inputs, weights can fit the rows you have and fail on new ones.",
    "hint": "Loop over name and weights pairs. Print the training score line then the new my_causes score line for each dict.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def mean_sq\(data, weights\):)(?=[^]*extreme = \{"w1": 10)(?=[^]*simple = \{"w1": 4)(?=[^]*print\("with few my_causes and many inputs)/,
      "message": "Compare extreme and simple three-input weights on training and new my_causes.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project scaled weights",
    "ref": {
      "title": "scale project inputs",
      "text": "Scale both project inputs, hours and sleep, to 0 to 1 using their lowest and highest values. Start from the project best weights 4, 3 and 5.",
      "code": "scaled_weights = {\"w1\": best_weights[\"w1\"] * (high_h - low_h),\n                  \"w2\": best_weights[\"w2\"] * (high_s - low_s),\n                  \"b\": best_weights[\"b\"] + best_weights[\"w1\"] * low_h + best_weights[\"w2\"] * low_s}",
      "line": "Scale both project inputs, hours and sleep, to 0 to 1 using their lowest and highest values"
    },
    "lesson": {
      "lead": "Scale both project inputs, hours and sleep, to 0 to 1 using their lowest and highest values. Start from the project best weights 4, 3 and 5. The scaled weights are each old weight times the span of its column, and the scaled starting number adds the old weights times the low values. Then check that every one of the twelve scaled guesses matches the original guess.",
      "steps": [
        "Use the twelve fixed project rows and set best_weights = {\"w1\": 4, \"w2\": 3, \"b\": 5}.",
        "Find low_h, high_h, low_s and high_s for hours and sleep.",
        "Build scaled_weights using the spans and low values.",
        "Loop over rows, compare the old guess with the scaled guess, then print the scaled weights, same guesses and rows checked."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\nbest_weights = {\"w1\": 4, \"w2\": 3, \"b\": 5}\nlow_h = min(hours for hours, sleep, score in rows)\nhigh_h = max(hours for hours, sleep, score in rows)\nlow_s = min(sleep for hours, sleep, score in rows)\nhigh_s = max(sleep for hours, sleep, score in rows)\nscaled_weights = {\n    \"w1\": best_weights[\"w1\"] * (high_h - low_h),\n    \"w2\": best_weights[\"w2\"] * (high_s - low_s),\n    \"b\": best_weights[\"b\"] + best_weights[\"w1\"] * low_h + best_weights[\"w2\"] * low_s\n}\nprint(\"scaled weights:\", scaled_weights)\nsame = True\nfor hours, sleep, score in rows:\n    scaled_hours = (hours - low_h) / (high_h - low_h)\n    scaled_sleep = (sleep - low_s) / (high_s - low_s)\n    old_guess = best_weights[\"w1\"] * hours + best_weights[\"w2\"] * sleep + best_weights[\"b\"]\n    new_guess = scaled_weights[\"w1\"] * scaled_hours + scaled_weights[\"w2\"] * scaled_sleep + scaled_weights[\"b\"]\n    if abs(old_guess - new_guess) > 1e-9:\n        same = False\nprint(\"same guesses:\", same)\nprint(\"rows checked:\", len(rows))",
      "tip": "The scaled weights are {'w1': 22.0, 'w2': 9, 'b': 25}. Hours spans 5.5 and sleep spans 3, so 4 * 5.5 = 22.0 and 3 * 3 = 9. The new starting number is 5 + 4 * 2 + 3 * 4 = 25. Same guesses is True for all 12 rows.",
      "output": "scaled weights: {'w1': 22.0, 'w2': 9, 'b': 25}\nsame guesses: True\nrows checked: 12\n"
    },
    "task": "Use the twelve fixed project my_levers {{v:my_levers}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})] and set {{v:best_weights}} to {{{s:\"w1\"}}: {{n:4}}, {{s:\"w2\"}}: {{n:3}}, {{s:\"b\"}}: {{n:5}}}. Find the low and high for hours and sleep, then build {{v:scaled_weights}} using the spans and combined starting number. Print the scaled weights, check every row's guess with the scaled weights, and print whether guesses stay the same plus the row count. Match this exact output: {{out:scaled weights: {'w1': 22.0, 'w2': 6, 'b': 25}\\nsame guesses: true\\nrows checked: 12}}",
    "expected": "scaled weights: {'w1': 22.0, 'w2': 6, 'b': 25}\nsame guesses: true\nrows checked: 12",
    "hint": "Scaled w1 is w1 times the hours span, scaled w2 is w2 times the sleep span, and scaled b adds each weight times its low value.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*scaled_weights = \{)(?=[^]*"w1": best_weights\["w1"\] \* \(high_h - low_h\))(?=[^]*if abs\(old_guess - new_guess\) > 1e-9:)(?=[^]*print\("rows checked:", len\(my_levers\)\))/,
      "message": "Scale the project weights and check that every row's guess stays the same.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "scaled weights new rows",
    "ref": {
      "title": "new rows from scaled weights",
      "text": "Use the scaled weights to guess three new rows. Scale each new row with the same lowest and highest values from the project rows, then apply the scaled weights.",
      "code": "scaled_hours = (hours - low_h) / (high_h - low_h)\nscaled_sleep = (sleep - low_s) / (high_s - low_s)\nguess = scaled_weights[\"w1\"] * scaled_hours + scaled_weights[\"w2\"] * scaled_sleep + scaled_weights[\"b\"]",
      "line": "Use the scaled weights to guess three new rows"
    },
    "lesson": {
      "lead": "Use the scaled weights to guess three new rows. Scale each new row with the same lowest and highest values from the project rows, then apply the scaled weights. The guesses match the guesses from the unscaled best weights. Print the aligned table of hours, sleep and guess, and print whether every guess matches the original.",
      "steps": [
        "Use the twelve project rows to find low_h, high_h, low_s and high_s.",
        "Set best_weights = {\"w1\": 4, \"w2\": 3, \"b\": 5} and compute scaled_weights from the project spans and low values.",
        "Set new_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)] and print the aligned header hours, sleep and guess.",
        "Loop over new_rows, scale the row, compute the scaled guess and the original guess, print the row, update same, then print same guesses."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\nbest_weights = {\"w1\": 4, \"w2\": 3, \"b\": 5}\nlow_h = min(hours for hours, sleep, score in rows)\nhigh_h = max(hours for hours, sleep, score in rows)\nlow_s = min(sleep for hours, sleep, score in rows)\nhigh_s = max(sleep for hours, sleep, score in rows)\nscaled_weights = {\n    \"w1\": best_weights[\"w1\"] * (high_h - low_h),\n    \"w2\": best_weights[\"w2\"] * (high_s - low_s),\n    \"b\": best_weights[\"b\"] + best_weights[\"w1\"] * low_h + best_weights[\"w2\"] * low_s\n}\nnew_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)]\nsame = True\nprint(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"guess\".rjust(8))\nfor hours, sleep in new_rows:\n    scaled_hours = (hours - low_h) / (high_h - low_h)\n    scaled_sleep = (sleep - low_s) / (high_s - low_s)\n    guess = scaled_weights[\"w1\"] * scaled_hours + scaled_weights[\"w2\"] * scaled_sleep + scaled_weights[\"b\"]\n    old_guess = best_weights[\"w1\"] * hours + best_weights[\"w2\"] * sleep + best_weights[\"b\"]\n    if abs(guess - old_guess) > 1e-9:\n        same = False\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(round(guess, 2)).rjust(8))\nprint(\"same guesses:\", same)",
      "tip": "The scaled weights give 44.5, 46.0 and 52.5 for the three new rows, the same guesses as the original weights. Same guesses is True. Use the same low and high values from the training rows when scaling new rows, so the scaled weights mean the same thing.",
      "output": "hours      sleep   guess\n5.0          6.5    44.5\n6.5          5.0    46.0\n7.0          6.5    52.5\nsame guesses: True\n"
    },
    "task": "Use the twelve fixed project my_pulls {{v:my_pulls}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})] and {{v:best_weights}} = {{{s:\"w1\"}}: {{n:4}}, {{s:\"w2\"}}: {{n:3}}, {{s:\"b\"}}: {{n:5}}}. Scale both inputs and compute {{v:scaled_weights}}, then print it. Guess {{v:new_rows}} = [({{n:4.5}}, {{n:6}}), ({{n:6}}, {{n:5.5}}), ({{n:7.5}}, {{n:6}})] with the scaled weights, print an aligned table of hours, sleep and guess, and print whether the guesses match the original weights. Match this exact output: {{out:scaled weights: {'w1': 22.0, 'w2': 6, 'b': 25}\\nhours sleep guess\\n4.5 6 41.0\\n6 5.5 45.5\\n7.5 6 53.0\\nsame guesses: true}}",
    "expected": "scaled weights: {'w1': 22.0, 'w2': 6, 'b': 25}\nhours sleep guess\n4.5 6 41.0\n6 5.5 45.5\n7.5 6 53.0\nsame guesses: true",
    "hint": "Scale each new hour and sleep with the saved lows and spans, then apply the scaled weights. Compare the result with the unrolled best_weights guess.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*best_weights = \{"w1": 4, "w2": 3, "b": 5\})(?=[^]*scaled_weights = \{)(?=[^]*new_rows = \[\(4\.5, 6\))(?=[^]*print\("same guesses:", same\))/,
      "message": "Use the scaled weights to guess three new my_pulls and check the guesses stay the same.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "three input weight duel",
    "intro": "Compare a wide and a plain weight set on new three-input rows, then scale the plain set.",
    "task": "Use the four fixed rows {{v:rows}} = [(1, 2, 1, 13), (2, 1, 3, 21), (1, 1, 2, 12), (2, 3, 1, 21)] and new rows {{v:new_rows}} = [(2, 2, 2, 19), (3, 1, 1, 18), (1, 3, 2, 17)] (three inputs then a score). Define {{fn:predict}} and {{fn:mean_sq}} for three inputs. Set {{v:wide}} to {{{s:\"w1\"}}: {{n:10}}, {{s:\"w2\"}}: {{n:-6}}, {{s:\"w3\"}}: {{n:4}}, {{s:\"b\"}}: {{n:3}}} and {{v:plain}} to {{{s:\"w1\"}}: {{n:4}}, {{s:\"w2\"}}: {{n:2}}, {{s:\"w3\"}}: {{n:1}}, {{s:\"b\"}}: {{n:3}}}. For each set print its name, training gap and new gap to {{n:3}} decimals, then the set with the smaller new gap. Find each training input's low and high, compute plain's scaled weights (weight times span; b plus each weight times its low value), print them as scaled: to {{n:1}} decimals in order w1, w2, w3, b, and print whether scaled new guesses match plain: {{out:wide train: 70.25\\nwide new: 121.667\\nplain train: 9.0\\nplain new: 2.667\\nbetter on new: plain\\nscaled: 4.0 4.0 2.0 10.0\\nsame new guesses: true}}.",
    "expected": "wide train: 70.25\nwide new: 121.667\nplain train: 9.0\nplain new: 2.667\nbetter on new: plain\nscaled: 4.0 4.0 2.0 10.0\nsame new guesses: true",
    "require": {
      "re": /(?=[\s\S]*def\s+predict)(?=[\s\S]*def\s+mean_sq)(?=[\s\S]*scaled)(?=[\s\S]*new_rows)/,
      "message": "Compare the two weight sets on the new rows, then scale the plain weights and check the new guesses."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "full project report",
    "ref": {
      "title": "full report fields",
      "text": "Print the full project report.",
      "code": "print(\"rows:\", len(rows))\nprint(\"best weights:\", best_weights)\nprint(\"mean squared gap before:\", round(before, 3))\nprint(\"mean squared gap after:\", round(after, 3))\nprint(\"scaled weights:\", scaled_weights)\nprint(\"new guesses:\", new_guesses)",
      "line": "Print the full project report"
    },
    "lesson": {
      "lead": "Print the full project report. It lists the row count, the best weights dict, the mean squared gap before and after the search, the scaled weights for the 0 to 1 inputs, and the three new guesses. The report combines the fitted weights, the improvement from the search, the scaling check and the new row guesses in one place.",
      "steps": [
        "Use the twelve fixed project rows and define predict, mean_sq and search(rows, start, lists, rounds).",
        "Run the two-round search from start = {\"w1\": 2, \"w2\": 1, \"b\": 0}, set before and after, and compute scaled_weights from the project lows and highs.",
        "Set new_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)] and new_guesses = [round(predict(best_weights, (hours, sleep, 0)), 2) for hours, sleep in new_rows].",
        "Print rows, best weights, mean squared gap before, mean squared gap after, scaled weights and new guesses."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\ndef predict(weights, row):\n    hours, sleep, score = row\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\ndef mean_sq(rows, weights):\n    main_factors = 0\n    for hours, sleep, score in rows:\n        gap = score - predict(weights, (hours, sleep, score))\n        main_factors += gap * gap\n    return main_factors / len(rows)\ndef search(rows, start, lists, rounds):\n    weights = dict(start)\n    for round_no in range(rounds):\n        for main_causes in [\"w1\", \"w2\", \"b\"]:\n            best_val = weights[main_causes]\n            best_mse = mean_sq(rows, weights)\n            for main_levers in lists[main_causes]:\n                trial = dict(weights)\n                trial[main_causes] = main_levers\n                main_pulls = mean_sq(rows, trial)\n                if main_pulls < best_mse:\n                    best_mse = main_pulls\n                    best_val = main_levers\n            weights[main_causes] = best_val\n    return weights\nstart = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nlists = {\"w1\": [2, 4, 6], \"w2\": [1, 3, 5], \"b\": [0, 5, 10]}\nbefore = mean_sq(rows, start)\nbest_weights = search(rows, start, lists, 2)\nafter = mean_sq(rows, best_weights)\nlow_h = min(hours for hours, sleep, score in rows)\nhigh_h = max(hours for hours, sleep, score in rows)\nlow_s = min(sleep for hours, sleep, score in rows)\nhigh_s = max(sleep for hours, sleep, score in rows)\nscaled_weights = {\n    \"w1\": best_weights[\"w1\"] * (high_h - low_h),\n    \"w2\": best_weights[\"w2\"] * (high_s - low_s),\n    \"b\": best_weights[\"b\"] + best_weights[\"w1\"] * low_h + best_weights[\"w2\"] * low_s\n}\nnew_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)]\nnew_guesses = [round(predict(best_weights, (hours, sleep, 0)), 2) for hours, sleep in new_rows]\nprint(\"rows:\", len(rows))\nprint(\"best weights:\", best_weights)\nprint(\"mean squared gap before:\", round(before, 3))\nprint(\"mean squared gap after:\", round(after, 3))\nprint(\"scaled weights:\", scaled_weights)\nprint(\"new guesses:\", new_guesses)",
      "tip": "The full report shows 12 rows, best weights {'w1': 4, 'w2': 3, 'b': 5}, before 674.75, after 0.583, scaled weights {'w1': 22.0, 'w2': 9, 'b': 25}, and new guesses [44.5, 46.0, 52.5]. Every line is a different part of the same fitted rule.",
      "output": "rows: 12\nbest weights: {'w1': 4, 'w2': 3, 'b': 5}\nmean squared gap before: 674.75\nmean squared gap after: 0.583\nscaled weights: {'w1': 22.0, 'w2': 9, 'b': 25}\nnew guesses: [44.5, 46.0, 52.5]\n"
    },
    "task": "Use the twelve fixed project my_pushes {{v:my_pushes}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Define {{fn:predict}}, {{fn:mean_sq}} and {{fn:search}}. Use {{v:my_tugs}} = {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}} and the choices [{{n:2}}, {{n:4}}, {{n:6}}], [{{n:1}}, {{n:3}}, {{n:5}}] and [{{n:0}}, {{n:5}}, {{n:10}}] for two rounds. Print the row count, best weights, mean squared gap before and after, scaled weights, and the guesses for {{v:new_rows}} = [({{n:4.5}}, {{n:6}}), ({{n:6}}, {{n:5.5}}), ({{n:7.5}}, {{n:6}})] rounded to two places. Match this exact output: {{out:rows: 12\\nbest weights: {'w1': 4, 'w2': 3, 'b': 5}\\nmean squared gap before: 592.5\\nmean squared gap after: 0.5\\nscaled weights: {'w1': 22.0, 'w2': 6, 'b': 25}\\nnew guesses: [41.0, 45.5, 53.0]}}",
    "expected": "rows: 12\nbest weights: {'w1': 4, 'w2': 3, 'b': 5}\nmean squared gap before: 592.5\nmean squared gap after: 0.5\nscaled weights: {'w1': 22.0, 'w2': 6, 'b': 25}\nnew guesses: [41.0, 45.5, 53.0]",
    "hint": "Run search to get best_weights. Compute scaled weights for the report, then collect the rounded predictions for the new pairs in a list.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*best_weights = search\(my_pushes, my_tugs, lists, 2\))(?=[^]*scaled_weights = \{)(?=[^]*guesses\.append\(round\(predict\(best_weights, \(hours, sleep, 0\)\), 2\)\))(?=[^]*print\("scaled weights:", scaled_weights\))/,
      "message": "Print the full project report with best weights, scaled weights and new guesses.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "aligned new rows report",
    "ref": {
      "title": "aligned rows, not a list",
      "text": "Print the three new row guesses as an aligned table instead of a bare list. Show an hours column, a sleep column and a guess column, then print the number of rows shown.",
      "code": "print(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"guess\".rjust(8))\nfor hours, sleep in new_rows:\n    guess = predict(best_weights, (hours, sleep, 0))\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(round(guess, 2)).rjust(8))",
      "line": "Print the three new row guesses as an aligned table instead of a bare list"
    },
    "lesson": {
      "lead": "Print the three new row guesses as an aligned table instead of a bare list. Show an hours column, a sleep column and a guess column, then print the number of rows shown. With best weights 4, 3 and 5 and new rows (5.0, 6.5), (6.5, 5.0) and (7.0, 6.5), the table shows 44.5, 46.0 and 52.5. An aligned table lets a reader compare inputs and guesses line by line.",
      "steps": [
        "Define predict(weights, row) and set best_weights = {\"w1\": 4, \"w2\": 3, \"b\": 5}.",
        "Set new_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)].",
        "Print the aligned header hours, sleep and guess, then loop and print each aligned row.",
        "Print rows shown."
      ],
      "code": "def predict(weights, row):\n    hours, sleep, score = row\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\nbest_weights = {\"w1\": 4, \"w2\": 3, \"b\": 5}\nnew_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)]\nprint(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"guess\".rjust(8))\nfor hours, sleep in new_rows:\n    guess = predict(best_weights, (hours, sleep, 0))\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(round(guess, 2)).rjust(8))\nprint(\"rows shown:\", len(new_rows))",
      "tip": "The aligned table has 3 rows: 5.0 with 6.5 gives 44.5, 6.5 with 5.0 gives 46.0, and 7.0 with 6.5 gives 52.5. Rows shown is 3. The hours and sleep columns sit left and the guess column sits right.",
      "output": "hours      sleep   guess\n5.0          6.5    44.5\n6.5          5.0    46.0\n7.0          6.5    52.5\nrows shown: 3\n"
    },
    "task": "Define {{fn:predict}} for a weights dict and row, and set {{v:best_weights}} to {{{s:\"w1\"}}: {{n:4}}, {{s:\"w2\"}}: {{n:3}}, {{s:\"b\"}}: {{n:5}}}. Use {{v:new_rows}} = [({{n:4.5}}, {{n:6}}), ({{n:6}}, {{n:5.5}}), ({{n:7.5}}, {{n:6}})] as hours and sleep pairs. Print an aligned table of hours, sleep and guess, then print the row count. Match this exact output: {{out:hours sleep guess\\n4.5 6 41.0\\n6 5.5 45.5\\n7.5 6 53.0\\nrows shown: 3}}",
    "expected": "hours sleep guess\n4.5 6 41.0\n6 5.5 45.5\n7.5 6 53.0\nrows shown: 3",
    "hint": "Loop over hours and sleep in new_rows and call predict with best_weights. Print the padded values and finish with rows shown.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*best_weights = \{"w1": 4, "w2": 3, "b": 5\})(?=[^]*new_rows = \[\(4\.5, 6\))(?=[^]*print\("rows shown:", len\(new_rows\)\))/,
      "message": "Print an aligned new-rows report with guesses for the best weights.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "final report with checks",
    "ref": {
      "title": "final checks and caution",
      "text": "Print the final project report with simple checks and the caution.",
      "code": "print(\"lower after:\", after < before)\nprint(\"checks passed:\", after < before and same_guesses and len(new_rows) == 3)\nprint(\"with few rows and many inputs, weights can fit the rows you have and fail on new ones.\")",
      "line": "Print the final project report with simple checks and the caution"
    },
    "lesson": {
      "lead": "Print the final project report with simple checks and the caution. Check that the mean squared gap went down after the search, that the scaled weights give the same guesses, and that three new rows were guessed. Then print the caution: with few rows and many inputs, weights can fit the rows you have and fail on new ones. These checks guard the report; the caution, tied to unit 71, reminds you that a good score on training rows does not prove the rule on new rows.",
      "steps": [
        "Use the twelve fixed project rows and define predict, mean_sq and search(rows, start, lists, rounds).",
        "Run the two-round search from weights 2, 1 and 0, compute before, after and scaled_weights, and check same_guesses over all rows.",
        "Set new_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)].",
        "Print rows, best weights, before, after, scaled weights, same guesses, the aligned new rows table, rows guessed, lower after, checks passed and the caution."
      ],
      "code": "rows = [\n    (2, 5, 28),\n    (2.5, 6, 34),\n    (3, 4, 28),\n    (3.5, 7, 40),\n    (4, 5, 37),\n    (4.5, 6, 41),\n    (5, 4, 36),\n    (5.5, 7, 49),\n    (6, 5, 44),\n    (6.5, 6, 48),\n    (7, 4, 46),\n    (7.5, 7, 56),\n]\ndef predict(weights, row):\n    hours, sleep, score = row\n    return weights[\"w1\"] * hours + weights[\"w2\"] * sleep + weights[\"b\"]\ndef mean_sq(rows, weights):\n    main_pushes = 0\n    for hours, sleep, score in rows:\n        gap = score - predict(weights, (hours, sleep, score))\n        main_pushes += gap * gap\n    return main_pushes / len(rows)\ndef search(rows, start, lists, rounds):\n    weights = dict(start)\n    for round_no in range(rounds):\n        for main_tugs in [\"w1\", \"w2\", \"b\"]:\n            best_val = weights[main_tugs]\n            best_mse = mean_sq(rows, weights)\n            for main_loads in lists[main_tugs]:\n                trial = dict(weights)\n                trial[main_tugs] = main_loads\n                main_strains = mean_sq(rows, trial)\n                if main_strains < best_mse:\n                    best_mse = main_strains\n                    best_val = main_loads\n            weights[main_tugs] = best_val\n    return weights\nstart = {\"w1\": 2, \"w2\": 1, \"b\": 0}\nlists = {\"w1\": [2, 4, 6], \"w2\": [1, 3, 5], \"b\": [0, 5, 10]}\nbefore = mean_sq(rows, start)\nbest_weights = search(rows, start, lists, 2)\nafter = mean_sq(rows, best_weights)\nlow_h = min(hours for hours, sleep, score in rows)\nhigh_h = max(hours for hours, sleep, score in rows)\nlow_s = min(sleep for hours, sleep, score in rows)\nhigh_s = max(sleep for hours, sleep, score in rows)\nscaled_weights = {\n    \"w1\": best_weights[\"w1\"] * (high_h - low_h),\n    \"w2\": best_weights[\"w2\"] * (high_s - low_s),\n    \"b\": best_weights[\"b\"] + best_weights[\"w1\"] * low_h + best_weights[\"w2\"] * low_s\n}\nsame_guesses = True\nfor hours, sleep, score in rows:\n    scaled_hours = (hours - low_h) / (high_h - low_h)\n    scaled_sleep = (sleep - low_s) / (high_s - low_s)\n    old_guess = predict(best_weights, (hours, sleep, score))\n    new_guess = scaled_weights[\"w1\"] * scaled_hours + scaled_weights[\"w2\"] * scaled_sleep + scaled_weights[\"b\"]\n    if abs(old_guess - new_guess) > 1e-9:\n        same_guesses = False\nnew_rows = [(5.0, 6.5), (6.5, 5.0), (7.0, 6.5)]\nprint(\"rows:\", len(rows))\nprint(\"best weights:\", best_weights)\nprint(\"mean squared gap before:\", round(before, 3))\nprint(\"mean squared gap after:\", round(after, 3))\nprint(\"scaled weights:\", scaled_weights)\nprint(\"same guesses:\", same_guesses)\nprint(\"hours\".ljust(8) + \"sleep\".rjust(8) + \"guess\".rjust(8))\nfor hours, sleep in new_rows:\n    guess = predict(best_weights, (hours, sleep, 0))\n    print(str(hours).ljust(8) + str(sleep).rjust(8) + str(round(guess, 2)).rjust(8))\nprint(\"rows guessed:\", len(new_rows))\nprint(\"lower after:\", after < before)\nprint(\"checks passed:\", after < before and same_guesses and len(new_rows) == 3)\nprint(\"with few rows and many inputs, weights can fit the rows you have and fail on new ones.\")",
      "tip": "The report shows 12 rows, best weights {'w1': 4, 'w2': 3, 'b': 5}, before 674.75, after 0.583, scaled weights {'w1': 22.0, 'w2': 9, 'b': 25}, same guesses True, the three new rows 44.5, 46.0 and 52.5, rows guessed 3, lower after True, checks passed True, and the caution. The checks are simple guards, not proof that the rule works on every new row.",
      "output": "rows: 12\nbest weights: {'w1': 4, 'w2': 3, 'b': 5}\nmean squared gap before: 674.75\nmean squared gap after: 0.583\nscaled weights: {'w1': 22.0, 'w2': 9, 'b': 25}\nsame guesses: True\nhours      sleep   guess\n5.0          6.5    44.5\n6.5          5.0    46.0\n7.0          6.5    52.5\nrows guessed: 3\nlower after: True\nchecks passed: True\nwith few rows and many inputs, weights can fit the rows you have and fail on new ones.\n"
    },
    "task": "Use the twelve fixed project my_loads {{v:my_loads}} = [({{n:2}}, {{n:4}}, {{n:24}}), ({{n:2.5}}, {{n:6}}, {{n:33}}), ({{n:3}}, {{n:5}}, {{n:32}}), ({{n:3.5}}, {{n:4}}, {{n:30}}), ({{n:4}}, {{n:6}}, {{n:39}}), ({{n:4.5}}, {{n:5}}, {{n:37}}), ({{n:5}}, {{n:4}}, {{n:37}}), ({{n:5.5}}, {{n:6}}, {{n:44}}), ({{n:6}}, {{n:5}}, {{n:44}}), ({{n:6.5}}, {{n:4}}, {{n:42}}), ({{n:7}}, {{n:6}}, {{n:51}}), ({{n:7.5}}, {{n:5}}, {{n:49}})]. Define {{fn:predict}}, {{fn:mean_sq}} and {{fn:search}}. Use {{v:my_strains}} = {{{s:\"w1\"}}: {{n:2}}, {{s:\"w2\"}}: {{n:1}}, {{s:\"b\"}}: {{n:0}}} and the choices [{{n:2}}, {{n:4}}, {{n:6}}], [{{n:1}}, {{n:3}}, {{n:5}}] and [{{n:0}}, {{n:5}}, {{n:10}}] for two rounds. Print the aligned table for {{v:new_rows}} = [({{n:4.5}}, {{n:6}}), ({{n:6}}, {{n:5.5}}), ({{n:7.5}}, {{n:6}})] with the best weights. Then print the row count, best weights, mean squared gap before and after, scaled weights, whether scaled guesses match, my_loads guessed, whether the gap went lower, whether all checks passed, the caution line and the closing summary. Match this exact output: {{out:hours sleep guess\\n4.5 6 41.0\\n6 5.5 45.5\\n7.5 6 53.0\\nrows: 12\\nbest weights: {'w1': 4, 'w2': 3, 'b': 5}\\nmean squared gap before: 592.5\\nmean squared gap after: 0.5\\nscaled weights: {'w1': 22.0, 'w2': 6, 'b': 25}\\nsame guesses: true\\nrows guessed: 3\\nlower after: true\\nchecks passed: true\\nwith few rows and many inputs, weights can fit the rows you have and fail on new ones.\\nwhat you built: a project report with a search, scaled weights, new guesses and checks.}}",
    "expected": "hours sleep guess\n4.5 6 41.0\n6 5.5 45.5\n7.5 6 53.0\nrows: 12\nbest weights: {'w1': 4, 'w2': 3, 'b': 5}\nmean squared gap before: 592.5\nmean squared gap after: 0.5\nscaled weights: {'w1': 22.0, 'w2': 6, 'b': 25}\nsame guesses: true\nrows guessed: 3\nlower after: true\nchecks passed: true\nwith few rows and many inputs, weights can fit the rows you have and fail on new ones.\nwhat you built: a project report with a search, scaled weights, new guesses and checks.",
    "hint": "Run search first, then scaled weights and the same-guesses check. Print the three new-row guesses during their loop, then print every summary line in order.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*best_weights = search\(my_loads, my_strains, lists, 2\))(?=[^]*checks_passed = same_guesses and after < before)(?=[^]*print\("checks passed:", checks_passed\))(?=[^]*print\("what you built: a project report with a search, scaled weights, new guesses and checks\."\))/,
      "message": "Build the final project report with checks, scaled weights and new guesses.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "many input final report",
    "intro": "One last program for the whole unit. It searches weights, scales them, guesses new rows and checks the work.",
    "steps": [
      "Use the twelve fixed exit rows and run the two-round search from weights 2, 1 and 0 over w1 [2, 4, 6], w2 [1, 3, 5] and b [0, 5, 10].",
      "Keep best_weights in a dict, print rows, best weights, before and after gaps, computed scaled weights and the same-guesses check over every row.",
      "Guess new_rows = [(5.0, 5.0), (6.0, 6.0), (7.5, 5.0)] and print them as an aligned hours, sleep and guess table with rows guessed.",
      "Print lower after, checks passed, the exact caution sentence and the closing sentence."
    ],
    "task": "Use the twelve fixed rows {{v:rows}} = [(2.5, 5, 25.5), (3, 4, 27), (3.5, 6, 31.5), (4, 5, 33), (4.5, 4, 34.5), (5, 6, 39), (5.5, 5, 40.5), (6, 4, 42), (6.5, 6, 46.5), (7, 5, 48), (7.5, 4, 49.5), (8, 6, 54)] and {{v:new_rows}} = [(5.5, 5, 40.5), (6.5, 6, 47.5), (7.5, 4.5, 49.5)]. Define {{fn:predict}}, {{fn:mean_sq}} and {{fn:search}}. Use {{v:start}} = {'w1': 1, 'w2': 1, 'b': 0} with choices [1, 3, 5, 7], [0, 2, 4] and [0, 4, 8] for two rounds. Print an hours sleep guess table for new_rows (guess to {{n:1}} decimal), the row count, best weights, gap before and after to {{n:3}} decimals, scaled weights for both inputs to {{n:1}} decimal, whether scaled guesses stay the same, rows guessed, new mean squared gap to {{n:3}} decimals, whether the gap went down, and checks passed: true when guesses stay the same and the gap went down. Exact output: {{out:hours sleep guess\\n5.5 5 43.5\\n6.5 6 51.5\\n7.5 4.5 57.0\\nrows: 12 weights: {'w1': 7, 'w2': 1, 'b': 0}\\ngap before: 888.667 after: 18.167\\nscaled: 38.5 2.0 21.5 same guesses: true\\nnew gap: 27.083 rows guessed: 3\\nchecks passed: true}}.",
    "expected": "hours sleep guess\n5.5 5 43.5\n6.5 6 51.5\n7.5 4.5 57.0\nrows: 12 weights: {'w1': 7, 'w2': 1, 'b': 0}\ngap before: 888.667 after: 18.167\nscaled: 38.5 2.0 21.5 same guesses: true\nnew gap: 27.083 rows guessed: 3\nchecks passed: true",
    "require": {
      "re": /(?=[\s\S]*def\s+predict)(?=[\s\S]*def\s+mean_sq)(?=[\s\S]*def\s+search)(?=[\s\S]*scaled)/,
      "message": "Build the full report with predict, mean_sq, search, scaled weights, new guesses and the checks."
    }
  }
];
