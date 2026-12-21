// Small Steps Down the Hill: one weight with a fixed intercept, a mean squared
// gap score, moves of a fixed step size, too small and too big steps, stopping
// when the score no longer falls or the round limit is reached, a hill table,
// and a twelve-row stepped-run project with a best weight dict and predictions.
// 33 lessons, six challenges and the exit last.

export const DESCENT_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a weight has a score",
    "ref": {
      "title": "a weight has a score",
      "text": "A weight has a score: the mean squared gap over all rows. You can try a small change to the weight and keep the change only when the score drops.",
      "code": "score = 0\nfor x, y in pairs:\n    gap = y - (w * x + b)\n    score += gap * gap\nscore = score / len(pairs)",
      "line": "A weight has a score: the mean squared gap over all rows"
    },
    "lesson": {
      "lead": "A weight has a score: the mean squared gap over all rows. You can try a small change to the weight and keep the change only when the score drops. Here a tiny table shows one weight going up by one step, from a higher score to a lower score.",
      "steps": [
        "Use pairs = [(1, 7), (2, 10)] and b = 4.",
        "Set start_weight = 1.0 and trial_weight = 2.0.",
        "Define score_at(w) to add gap * gap for each pair and divide by the pair count.",
        "Print both scores, then print kept weight with the weight that has the lower score."
      ],
      "code": "pairs = [(1, 5), (2, 8)]\nb = 2\nstart_weight = 2.0\ntrial_weight = 3.0\ndef score_at(w):\n    raw_phases = 0\n    for x, y in pairs:\n        gap = y - (w * x + b)\n        raw_phases += gap * gap\n    return raw_phases / len(pairs)\nstart_score = score_at(start_weight)\ntrial_score = score_at(trial_weight)\nprint(\"score at weight\", start_weight, \":\", start_score)\nprint(\"score at weight\", trial_weight, \":\", trial_score)\nif trial_score < start_score:\n    keep = trial_weight\nelse:\n    keep = start_weight\nprint(\"kept weight:\", keep)",
      "tip": "The weight 2.0 gives gaps 1 and 2, so the score is (1 + 4) / 2 = 2.5. The weight 3.0 gives two zero gaps, so the score is 0.0. The score dropped, so the run keeps 3.0. A score turns a whole table into one number to compare.",
      "output": "score at weight 2.0 : 2.5\nscore at weight 3.0 : 0.0\nkept weight: 3.0\n"
    },
    "task": "Use {{v:pairs}} with two or more (x, y) pairs of your choice and an intercept {{v:b}} of your choice. Define {{fn:score_at}}({{v:w}}) to add the squared gap between each y and {{v:w}} * x + {{v:b}} and return the mean. Score two different weights, keep the one with the lower score and print both scores and the kept weight. Pick your own numbers and print your own lines.",
    "expected": "",
    "hint": "Write pairs = [(1, 4), (2, 7)] and b = 1, define score_at(w), then print the scores for two weights and the lower one.",
    "intro": "Choose your own pairs and two weights, score both and keep the lower.",
    "open": true
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "eight rows and a start",
    "ref": {
      "title": "eight rows and a start",
      "text": "Here are eight fixed (x, y) rows. Each row has one input x and one answer y.",
      "code": "print(\"x\".ljust(8) + \"y\".rjust(8))\nfor x, y in rows:\n    print(str(x).ljust(8) + str(y).rjust(8))",
      "line": "Here are eight fixed (x, y) rows"
    },
    "lesson": {
      "lead": "Here are eight fixed (x, y) rows. Each row has one input x and one answer y. The model uses one weight w and a fixed intercept b = 2. Start with w = 0.0. The weight multiplies x, and the intercept is added to every guess.",
      "steps": [
        "Use the eight fixed (x, y) rows.",
        "Print the aligned header x then y.",
        "Loop over rows and print each x and y.",
        "Print rows and the start weight and intercept."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\nb = 2\nstart_weight = 0.0\nprint(\"x\".ljust(8) + \"y\".rjust(8))\nfor x, y in rows:\n    print(str(x).ljust(8) + str(y).rjust(8))\nprint(\"rows:\", len(rows))\nprint(\"start weight:\", start_weight, \"intercept:\", b)",
      "tip": "Each row is one point on a small hill of scores. x runs from 1 to 8. The answer y goes up by 3 each time x goes up by 1, with an intercept of 2. Start with the weight at 0.0, which is far from the low point.",
      "output": "x              y\n1              5\n2              8\n3             11\n4             14\n5             17\n6             20\n7             23\n8             26\nrows: 8\nstart weight: 0.0 intercept: 2\n"
    },
    "task": "Use {{v:stairs}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:rungs}} = {{n:3}} and {{v:start_weight}} = {{n:0.0}}. Print the aligned header and stairs with {{v:ljust}} and {{v:rjust}} spacing as in the lesson. Then print the row count and the start values. Print: {{out:x y\\n1 7\\n2 11\\n3 15\\n4 19\\n5 23\\n6 27\\n7 31\\n8 35\\nrows: 8\\nstart weight: 0.0 intercept: 3}}",
    "expected": "x y\n1 7\n2 11\n3 15\n4 19\n5 23\n6 27\n7 31\n8 35\nrows: 8\nstart weight: 0.0 intercept: 3",
    "hint": "There are eight stairs. Print the aligned x and y columns, then the row count, start weight and intercept.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*stairs = \[)(?=[^]*rungs = 3)(?=[^]*start_weight = 0\.0)(?=[^]*print\("x"\.ljust\(8\) \+ "y"\.rjust\(8\)\))(?=[^]*for x, y in stairs:)(?=[^]*print\(str\(x\)\.ljust\(8\) \+ str\(y\)\.rjust\(8\)\))(?=[^]*print\("rows:", len\(stairs\)\))(?=[^]*print\("start weight:", start_weight, "intercept:", rungs\))/,
      "message": "Print the eight fixed stairs and the fixed start values.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "the score function",
    "ref": {
      "title": "score as a loop",
      "text": "Write one score function for a weight w and an intercept b.",
      "code": "def score(rows, w, b):\n    total = 0\n    for x, y in rows:\n        gap = y - (w * x + b)\n        total += gap * gap\n    return total / len(rows)",
      "line": "Write one score function for a weight w and an intercept b"
    },
    "lesson": {
      "lead": "Write one score function for a weight w and an intercept b. It loops over every row, computes the guess w * x + b, takes the gap y - guess, adds gap * gap to a total, and divides the total by the row count. Call the function at the starting weight and print the starting score.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0 and b = 3.",
        "Define score(rows, w, b) with total = 0 and a loop over rows.",
        "Add gap * gap where gap = y - (w * x + b), then return total / len(rows).",
        "Print the starting weight and the starting score rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    total = 0\n    for x, y in rows:\n        gap = y - (w * x + b)\n        total += gap * gap\n    return total / len(rows)\nw = 0.0\nb = 2\nprint(\"starting weight:\", w)\nprint(\"starting score:\", round(score(rows, w, b), 3))",
      "tip": "At weight 0.0 the guesses are all 2, so every gap is 3 * x. The squared gaps average 229.5. That is the starting score: one number for how far the whole table is from the guesses.",
      "output": "starting weight: 0.0\nstarting score: 229.5\n"
    },
    "task": "Use {{v:ledges}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:shelves}} = {{n:0.0}} and {{v:tiers}} = {{n:3}}. Define: {{fn:score}}({{v:ledges}}, {{v:shelves}}, {{v:tiers}}) with {{v:layers}} = {{n:0}}, a loop over ledges, {{v:gap}} = {{v:levels}} - ({{v:shelves}} * {{v:stages}} + {{v:tiers}}), {{v:layers}} += {{v:gap}} * {{v:gap}} and {{v:return}} {{v:layers}} / {{fn:len}}({{v:ledges}}). Print {{v:shelves}} and the starting score rounded to three places. Print: {{out:starting weight: 0.0\\nstarting score: 408.0}}",
    "expected": "starting weight: 0.0\nstarting score: 408.0",
    "hint": "At weight 0.0 the guesses are all 3 and each gap is 4 times stages. The mean squared gap is 408.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*ledges = \[)(?=[^]*shelves = 0\.0)(?=[^]*tiers = 3)(?=[^]*def score\(ledges, shelves, tiers\):)(?=[^]*layers = 0)(?=[^]*for stages, levels in ledges:)(?=[^]*gap = levels - \(shelves \* stages \+ tiers\))(?=[^]*layers \+= gap \* gap)(?=[^]*return layers \/ len\(ledges\))(?=[^]*print\("starting weight:", shelves\))(?=[^]*print\("starting score:", round\(score\(ledges, shelves, tiers\), 3\)\))/,
      "message": "Define score(ledges, shelves, tiers) as a loop and print the starting score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "plus and minus half a step",
    "ref": {
      "title": "plus and minus 0.5",
      "text": "From the starting weight, try one change up by 0.5 and one change down by 0.5. The intercept stays fixed. Print the start, the plus trial and the minus trial side by side with their scores. Keep the better of the two when its score is lower than the start score.",
      "code": "up_w = w + step\ndown_w = w - step\nup_score = score(rows, up_w, b)\ndown_score = score(rows, down_w, b)",
      "line": "From the starting weight, try one change up by 0.5 and one change down by 0.5"
    },
    "lesson": {
      "lead": "From the starting weight, try one change up by 0.5 and one change down by 0.5. The intercept stays fixed. Print the start, the plus trial and the minus trial side by side with their scores. Keep the better of the two when its score is lower than the start score.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0, b = 3 and step = 0.5.",
        "Print an aligned header with move, weight and score.",
        "Print the start, the plus trial w + step and the minus trial w - step with their scores.",
        "Pick the lower trial score, print the better weight and score, and print whether the score fell."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    raw_laps = 0\n    for raw_rounds, raw_turns in rows:\n        gap = raw_turns - (w * raw_rounds + b)\n        raw_laps += gap * gap\n    return raw_laps / len(rows)\nw = 0.0\nb = 2\nstep = 0.5\ncurrent = score(rows, w, b)\nup_w = w + step\ndown_w = w - step\nup_score = score(rows, up_w, b)\ndown_score = score(rows, down_w, b)\nprint(\"move\".ljust(8) + \"weight\".rjust(8) + \"score\".rjust(10))\nprint(\"start\".ljust(8) + str(w).rjust(8) + str(round(current, 3)).rjust(10))\nprint(\"plus\".ljust(8) + str(up_w).rjust(8) + str(round(up_score, 3)).rjust(10))\nprint(\"minus\".ljust(8) + str(down_w).rjust(8) + str(round(down_score, 3)).rjust(10))\nif up_score <= down_score:\n    best_w = up_w\n    best_score = up_score\nelse:\n    best_w = down_w\n    best_score = down_score\nprint(\"better weight:\", best_w, \"score:\", round(best_score, 3))\nprint(\"score fell:\", best_score < current)",
      "tip": "The start score at weight 0.0 is 229.5. Moving up to 0.5 lowers the score to 159.375, while moving down to -0.5 raises it to 312.375. The better weight is 0.5, and the score fell, so keep 0.5.",
      "output": "move      weight     score\nstart        0.0     229.5\nplus         0.5   159.375\nminus       -0.5   312.375\nbetter weight: 0.5 score: 159.375\nscore fell: True\n"
    },
    "task": "Use {{v:phases}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:laps}} = {{n:0.0}}, {{v:rounds}} = {{n:3}} and {{v:step}} = {{n:0.5}}. Define: {{fn:score}}({{v:phases}}, {{v:laps}}, {{v:rounds}}), then compute {{v:current}}, {{v:up_w}} = {{v:laps}} + {{v:step}}, {{v:down_w}} = {{v:laps}} - {{v:step}}, {{v:up_score}} and {{v:down_score}}. Print an aligned table for the start, plus and minus trials, pick the lower trial as {{v:best_w}} and {{v:best_score}}, then print the better weight and whether the score fell. Print: {{out:move weight score\\nstart 0.0 408.0\\nplus 0.5 312.375\\nminus -0.5 516.375\\nbetter weight: 0.5 score: 312.375\\nscore fell: true}}",
    "expected": "move weight score\nstart 0.0 408.0\nplus 0.5 312.375\nminus -0.5 516.375\nbetter weight: 0.5 score: 312.375\nscore fell: true",
    "hint": "The start score is 408.0. Moving up to 0.5 gives 312.375 and moving down to -0.5 gives 516.375, so keep 0.5.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*phases = \[)(?=[^]*laps = 0\.0)(?=[^]*rounds = 3)(?=[^]*step = 0\.5)(?=[^]*up_w = laps \+ step)(?=[^]*down_w = laps - step)(?=[^]*up_score = score\(phases, up_w, rounds\))(?=[^]*down_score = score\(phases, down_w, rounds\))(?=[^]*if up_score <= down_score:)(?=[^]*print\("better weight:", best_w, "score:", round\(best_score, 3\)\))(?=[^]*print\("score fell:", best_score < current\))/,
      "message": "Compare weight plus 0.5 and weight minus 0.5 side by side and keep the better one.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "ten rounds down the hill",
    "ref": {
      "title": "ten rounds of a move",
      "text": "Repeat the move for ten rounds. Each round tries the weight plus 0.5 and the weight minus 0.5, and keeps the better weight only when its score is lower than the current score. Print the round number, the weight and the score each round. The score falls while the weight steps toward the low point, then stays flat when no move lowers it.",
      "code": "for round_no in range(1, 11):\n    current = score(rows, w, b)\n    # try w + step and w - step, then keep a lower score\n    pass",
      "line": "Repeat the move for ten rounds"
    },
    "lesson": {
      "lead": "Repeat the move for ten rounds. Each round tries the weight plus 0.5 and the weight minus 0.5, and keeps the better weight only when its score is lower than the current score. Print the round number, the weight and the score each round. The score falls while the weight steps toward the low point, then stays flat when no move lowers it.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0, b = 3 and step = 0.5.",
        "Print an aligned header with round, weight and score.",
        "Loop for round_no in range(1, 11): try w + step and w - step and keep the better weight only if its score is lower.",
        "Print round_no, round(w, 3) and round(score(rows, w, b), 3) each round."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    raw_strides = 0\n    for raw_paces, raw_moves in rows:\n        gap = raw_moves - (w * raw_paces + b)\n        raw_strides += gap * gap\n    return raw_strides / len(rows)\nw = 0.0\nb = 2\nstep = 0.5\nprint(\"round\".ljust(8) + \"weight\".rjust(8) + \"score\".rjust(10))\nfor round_no in range(1, 11):\n    current = score(rows, w, b)\n    up_score = score(rows, w + step, b)\n    down_score = score(rows, w - step, b)\n    if up_score <= down_score:\n        best_w = w + step\n        best_score = up_score\n    else:\n        best_w = w - step\n        best_score = down_score\n    if best_score < current:\n        w = best_w\n    print(str(round_no).ljust(8) + str(round(w, 3)).rjust(8) + str(round(score(rows, w, b), 3)).rjust(10))",
      "tip": "The weight climbs by 0.5 each round from 0.0 to 3.0. The score drops from 229.5 to 0.0 over the first six rounds. Rounds seven to ten keep weight 3.0 and score 0.0 because no half step lowers the score.",
      "output": "round     weight     score\n1            0.5   159.375\n2            1.0     102.0\n3            1.5    57.375\n4            2.0      25.5\n5            2.5     6.375\n6            3.0       0.0\n7            3.0       0.0\n8            3.0       0.0\n9            3.0       0.0\n10           3.0       0.0\n"
    },
    "task": "Use {{v:turns}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:strides}} = {{n:0.0}}, {{v:paces}} = {{n:3}} and {{v:step}} = {{n:0.5}}. Define: {{fn:score}}({{v:turns}}, {{v:strides}}, {{v:paces}}) and print an aligned table header. Loop: {{v:for}} {{v:round_no}} {{v:in}} {{fn:range}}({{n:1}}, {{n:11}}). Keep the better half step only when its score is lower than the current score, and print each round's weight and score. Print: {{out:round weight score\\n1 0.5 312.375\\n2 1.0 229.5\\n3 1.5 159.375\\n4 2.0 102.0\\n5 2.5 57.375\\n6 3.0 25.5\\n7 3.5 6.375\\n8 4.0 0.0\\n9 4.0 0.0\\n10 4.0 0.0}}",
    "expected": "round weight score\n1 0.5 312.375\n2 1.0 229.5\n3 1.5 159.375\n4 2.0 102.0\n5 2.5 57.375\n6 3.0 25.5\n7 3.5 6.375\n8 4.0 0.0\n9 4.0 0.0\n10 4.0 0.0",
    "hint": "The weight climbs by 0.5 each round to 4.0. The score reaches 0.0 at round eight and stays flat after that.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*turns = \[)(?=[^]*strides = 0\.0)(?=[^]*paces = 3)(?=[^]*step = 0\.5)(?=[^]*print\("round"\.ljust\(8\) \+ "weight"\.rjust\(8\) \+ "score"\.rjust\(10\)\))(?=[^]*for round_no in range\(1, 11\):)(?=[^]*current = score\(turns, strides, paces\))(?=[^]*up_score = score\(turns, strides \+ step, paces\))(?=[^]*down_score = score\(turns, strides - step, paces\))(?=[^]*if best_score < current:)(?=[^]*strides = best_w)(?=[^]*print\(str\(round_no\)\.ljust\(8\) \+ str\(round\(strides, 3\)\)\.rjust\(8\) \+ str\(round\(score\(turns, strides, paces\), 3\)\)\.rjust\(10\)\))/,
      "message": "Run ten rounds of a half step and print round, weight and score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your rows, ten steps",
    "intro": "No new words. Step a weight up and down on your own rows.",
    "task": "Make your own list {{v:rows}} of at least six (x, y) rows, pick your own start weight and intercept, and set a step of {{n:0.5}}. Define {{fn:score}}(rows, w, b) as the mean squared gap from w * x + b. Print an aligned header {{s:\"round weight score\"}}, then loop ten rounds: try half a step up and half a step down, keep the better weight only when the score falls, and print the round, weight and score. End with a short summary line of your own that starts with {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+score\s*\()(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*(?:1\s*,\s*11|10)\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Define score, loop ten rounds trying w plus and minus a step, and print each round with a summary."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a tiny step of 0.05",
    "ref": {
      "title": "step 0.05 for 20 rounds",
      "text": "A step size says how far the weight moves each round. Use the same starting weight and intercept, but change the step to 0.05. Run twenty rounds, keep a move only when the score drops, and print the round, weight and score each round. A tiny step changes the weight slowly.",
      "code": "step = 0.05\nfor round_no in range(1, 21):\n    current = score(rows, w, b)\n    up_score = score(rows, w + step, b)\n    down_score = score(rows, w - step, b)",
      "line": "A step size says how far the weight moves each round"
    },
    "lesson": {
      "lead": "A step size says how far the weight moves each round. Use the same starting weight and intercept, but change the step to 0.05. Run twenty rounds, keep a move only when the score drops, and print the round, weight and score each round. A tiny step changes the weight slowly.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0, b = 3 and step = 0.05.",
        "Print an aligned header with round, weight and score.",
        "Loop for round_no in range(1, 21): try w + step and w - step and keep the better weight only when the score is lower.",
        "Print round_no, round(w, 3) and the current score rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    raw_shifts = 0\n    for raw_nudges, raw_tweaks in rows:\n        gap = raw_tweaks - (w * raw_nudges + b)\n        raw_shifts += gap * gap\n    return raw_shifts / len(rows)\nw = 0.0\nb = 2\nstep = 0.05\nprint(\"round\".ljust(8) + \"weight\".rjust(8) + \"score\".rjust(10))\nfor round_no in range(1, 21):\n    current = score(rows, w, b)\n    up_score = score(rows, w + step, b)\n    down_score = score(rows, w - step, b)\n    if up_score <= down_score:\n        best_w = w + step\n        best_score = up_score\n    else:\n        best_w = w - step\n        best_score = down_score\n    if best_score < current:\n        w = best_w\n    print(str(round_no).ljust(8) + str(round(w, 3)).rjust(8) + str(round(score(rows, w, b), 3)).rjust(10))",
      "tip": "Twenty rounds of 0.05 move the weight from 0.0 to 1.0 only. The score falls from 229.5 to 102.0, but the low point is weight 3.0 with score 0.0. The step is safe and too slow.",
      "output": "round     weight     score\n1           0.05   221.914\n2            0.1   214.455\n3           0.15   207.124\n4            0.2    199.92\n5           0.25   192.844\n6            0.3   185.895\n7           0.35   179.074\n8            0.4    172.38\n9           0.45   165.814\n10           0.5   159.375\n11          0.55   153.064\n12           0.6    146.88\n13          0.65   140.824\n14           0.7   134.895\n15          0.75   129.094\n16           0.8    123.42\n17          0.85   117.874\n18           0.9   112.455\n19          0.95   107.164\n20           1.0     102.0\n"
    },
    "task": "Use {{v:dips}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:dives}} = {{n:0.0}}, {{v:slides}} = {{n:3}} and {{v:step}} = {{n:0.05}}. Define: {{fn:score}}({{v:dips}}, {{v:dives}}, {{v:slides}}), print an aligned table header, and loop: {{v:for}} {{v:round_no}} {{v:in}} {{fn:range}}({{n:1}}, {{n:21}}). Keep a step only when the score falls and print the round, weight and score. Print: {{out:round weight score\\n1 0.05 397.864\\n2 0.1 387.855\\n3 0.15 377.974\\n4 0.2 368.22\\n5 0.25 358.594\\n6 0.3 349.095\\n7 0.35 339.724\\n8 0.4 330.48\\n9 0.45 321.364\\n10 0.5 312.375\\n11 0.55 303.514\\n12 0.6 294.78\\n13 0.65 286.174\\n14 0.7 277.695\\n15 0.75 269.344\\n16 0.8 261.12\\n17 0.85 253.024\\n18 0.9 245.055\\n19 0.95 237.214\\n20 1.0 229.5}}",
    "expected": "round weight score\n1 0.05 397.864\n2 0.1 387.855\n3 0.15 377.974\n4 0.2 368.22\n5 0.25 358.594\n6 0.3 349.095\n7 0.35 339.724\n8 0.4 330.48\n9 0.45 321.364\n10 0.5 312.375\n11 0.55 303.514\n12 0.6 294.78\n13 0.65 286.174\n14 0.7 277.695\n15 0.75 269.344\n16 0.8 261.12\n17 0.85 253.024\n18 0.9 245.055\n19 0.95 237.214\n20 1.0 229.5",
    "hint": "Twenty steps of 0.05 move the weight from 0.0 to 1.0 and the score from 408.0 to 229.5. The low weight is still far away at 4.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*dips = \[)(?=[^]*dives = 0\.0)(?=[^]*slides = 3)(?=[^]*step = 0\.05)(?=[^]*for round_no in range\(1, 21\):)(?=[^]*current = score\(dips, dives, slides\))(?=[^]*if best_score < current:)(?=[^]*print\(str\(round_no\)\.ljust\(8\) \+ str\(round\(dives, 3\)\)\.rjust\(8\) \+ str\(round\(score\(dips, dives, slides\), 3\)\)\.rjust\(10\)\))/,
      "message": "Run twenty rounds with a tiny step and print the score each round.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "a step of 3 jumps far",
    "ref": {
      "title": "step 3 for 20 rounds",
      "text": "Now use the same start and intercept with a step of 3. Run twenty rounds and keep a move only when the score drops.",
      "code": "step = 3\nfor round_no in range(1, 21):\n    current = score(rows, w, b)\n    up_score = score(rows, w + step, b)\n    down_score = score(rows, w - step, b)",
      "line": "Now use the same start and intercept with a step of 3"
    },
    "lesson": {
      "lead": "Now use the same start and intercept with a step of 3. Run twenty rounds and keep a move only when the score drops. The first round makes a big jump. After that, a step of 3 is too wide to land closer to the low point, so the weight stays put.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0, b = 3 and step = 3.",
        "Print an aligned header with round, weight and score.",
        "Loop for round_no in range(1, 21): try w + step and w - step and keep the better weight only when the score is lower.",
        "Print round_no, round(w, 3) and the current score rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    raw_drops = 0\n    for raw_falls, raw_dips in rows:\n        gap = raw_dips - (w * raw_falls + b)\n        raw_drops += gap * gap\n    return raw_drops / len(rows)\nw = 0.0\nb = 2\nstep = 3\nprint(\"round\".ljust(8) + \"weight\".rjust(8) + \"score\".rjust(10))\nfor round_no in range(1, 21):\n    current = score(rows, w, b)\n    up_score = score(rows, w + step, b)\n    down_score = score(rows, w - step, b)\n    if up_score <= down_score:\n        best_w = w + step\n        best_score = up_score\n    else:\n        best_w = w - step\n        best_score = down_score\n    if best_score < current:\n        w = best_w\n    print(str(round_no).ljust(8) + str(round(w, 3)).rjust(8) + str(round(score(rows, w, b), 3)).rjust(10))",
      "tip": "The first round jumps from weight 0.0 to 3.0 and the score drops from 229.5 to 0.0. The next round tries 6.0 and 0.0, and both scores are higher than 0.0, so the weight stays at 3.0 for the rest of the twenty rounds.",
      "output": "round     weight     score\n1            3.0       0.0\n2            3.0       0.0\n3            3.0       0.0\n4            3.0       0.0\n5            3.0       0.0\n6            3.0       0.0\n7            3.0       0.0\n8            3.0       0.0\n9            3.0       0.0\n10           3.0       0.0\n11           3.0       0.0\n12           3.0       0.0\n13           3.0       0.0\n14           3.0       0.0\n15           3.0       0.0\n16           3.0       0.0\n17           3.0       0.0\n18           3.0       0.0\n19           3.0       0.0\n20           3.0       0.0\n"
    },
    "task": "Use {{v:moves}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:glides}} = {{n:0.0}}, {{v:coasts}} = {{n:3}} and {{v:step}} = {{n:3}}. Define: {{fn:score}}({{v:moves}}, {{v:glides}}, {{v:coasts}}), print an aligned table header, and loop: {{v:for}} {{v:round_no}} {{v:in}} {{fn:range}}({{n:1}}, {{n:21}}). Keep a step only when the score falls and print the round, weight and score. Print: {{out:round weight score\\n1 3.0 25.5\\n2 3.0 25.5\\n3 3.0 25.5\\n4 3.0 25.5\\n5 3.0 25.5\\n6 3.0 25.5\\n7 3.0 25.5\\n8 3.0 25.5\\n9 3.0 25.5\\n10 3.0 25.5\\n11 3.0 25.5\\n12 3.0 25.5\\n13 3.0 25.5\\n14 3.0 25.5\\n15 3.0 25.5\\n16 3.0 25.5\\n17 3.0 25.5\\n18 3.0 25.5\\n19 3.0 25.5\\n20 3.0 25.5}}",
    "expected": "round weight score\n1 3.0 25.5\n2 3.0 25.5\n3 3.0 25.5\n4 3.0 25.5\n5 3.0 25.5\n6 3.0 25.5\n7 3.0 25.5\n8 3.0 25.5\n9 3.0 25.5\n10 3.0 25.5\n11 3.0 25.5\n12 3.0 25.5\n13 3.0 25.5\n14 3.0 25.5\n15 3.0 25.5\n16 3.0 25.5\n17 3.0 25.5\n18 3.0 25.5\n19 3.0 25.5\n20 3.0 25.5",
    "hint": "The first step jumps straight to weight 3.0 with score 25.5. No later step lowers that score.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*moves = \[)(?=[^]*glides = 0\.0)(?=[^]*coasts = 3)(?=[^]*step = 3)(?=[^]*for round_no in range\(1, 21\):)(?=[^]*current = score\(moves, glides, coasts\))(?=[^]*if best_score < current:)(?=[^]*print\(str\(round_no\)\.ljust\(8\) \+ str\(round\(glides, 3\)\)\.rjust\(8\) \+ str\(round\(score\(moves, glides, coasts\), 3\)\)\.rjust\(10\)\))/,
      "message": "Run twenty rounds with a big step and print what happens to the score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "same twenty rounds, two steps",
    "ref": {
      "title": "compare step 0.05 and 3",
      "text": "Put the two step sizes side by side. Both runs start at weight 0.0 and run for twenty rounds. Print the step size, the end weight and the end score for each run. The small step is far from the low point, and the step of 3 jumps to it in one round but cannot fine-tune.",
      "code": "for step in [0.05, 3]:\n    end_w, end_score = fixed_run(rows, 0.0, 2, step, 20)\n    print(\"step:\", step, \"end weight:\", round(end_w, 3), \"end score:\", round(end_score, 3))",
      "line": "Put the two step sizes side by side"
    },
    "lesson": {
      "lead": "Put the two step sizes side by side. Both runs start at weight 0.0 and run for twenty rounds. Print the step size, the end weight and the end score for each run. The small step is far from the low point, and the step of 3 jumps to it in one round but cannot fine-tune.",
      "steps": [
        "Use the eight fixed rows and set b = 3.",
        "Define score(rows, w, b) and fixed_run(rows, start, b, step, limit) that keeps a lower score for the given rounds.",
        "Loop over step in [0.05, 3] and call fixed_run(rows, 0.0, 3, step, 20).",
        "Print the step, the end weight rounded to 3 places and the end score rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    raw_dives = 0\n    for raw_slides, raw_glides in rows:\n        gap = raw_glides - (w * raw_slides + b)\n        raw_dives += gap * gap\n    return raw_dives / len(rows)\ndef fixed_run(rows, start, b, step, limit):\n    w = start\n    for round_no in range(limit):\n        current = score(rows, w, b)\n        up_score = score(rows, w + step, b)\n        down_score = score(rows, w - step, b)\n        if up_score <= down_score:\n            best_w = w + step\n            best_score = up_score\n        else:\n            best_w = w - step\n            best_score = down_score\n        if best_score < current:\n            w = best_w\n    return w, score(rows, w, b)\nfor step in [0.05, 3]:\n    end_w, end_score = fixed_run(rows, 0.0, 2, step, 20)\n    print(\"step:\", step, \"end weight:\", round(end_w, 3), \"end score:\", round(end_score, 3))",
      "tip": "A step of 0.05 ends at weight 1.0 with score 102.0 after twenty rounds. A step of 3 ends at weight 3.0 with score 0.0. The step size changes how far the run moves and where it stops.",
      "output": "step: 0.05 end weight: 1.0 end score: 102.0\nstep: 3 end weight: 3.0 end score: 0.0\n"
    },
    "task": "Use {{v:drops}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:falls}} = {{n:3}}. Define: {{fn:score}}({{v:drops}}, {{v:drifts}}, {{v:falls}}), then call: {{fn:fixed_run}}({{v:drops}}, {{v:climbs}}, {{v:falls}}, {{v:step}}, {{v:limit}}) as in the lesson. Loop over {{v:step}} {{v:in}} [{{n:0.05}}, {{n:3}}], call: {{fn:fixed_run}}({{v:drops}}, {{n:0.0}}, {{n:3}}, {{v:step}}, {{n:20}}), and print the step, end weight and end score. Print: {{out:step: 0.05 end weight: 1.0 end score: 229.5\\nstep: 3 end weight: 3.0 end score: 25.5}}",
    "expected": "step: 0.05 end weight: 1.0 end score: 229.5\nstep: 3 end weight: 3.0 end score: 25.5",
    "hint": "Step 0.05 ends at weight 1.0 with score 229.5. Step 3 ends at weight 3.0 with score 25.5.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*drops = \[)(?=[^]*falls = 3)(?=[^]*def score\(drops, drifts, falls\):)(?=[^]*def fixed_run\(drops, climbs, falls, step, limit\):)(?=[^]*for step in \[0\.05, 3\]:)(?=[^]*end_w, end_score = fixed_run\(drops, 0\.0, 3, step, 20\))(?=[^]*print\("step:", step, "end weight:", round\(end_w, 3\), "end score:", round\(end_score, 3\)\))/,
      "message": "Compare steps 0.05 and 3 over twenty rounds and print both end scores.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "stop when the score stops",
    "ref": {
      "title": "stop when no fall",
      "text": "A run can stop before its round limit. When neither w + step nor w - step gives a lower score than the current weight, the score no longer falls.",
      "code": "if best_score < current:\n    w = best_w\nelse:\n    reason = \"score stopped falling\"\n    break",
      "line": "A run can stop before its round limit"
    },
    "lesson": {
      "lead": "A run can stop before its round limit. When neither w + step nor w - step gives a lower score than the current weight, the score no longer falls. Stop the loop and record the reason: score stopped falling. Print the end weight, end score, rounds used and reason.",
      "steps": [
        "Use the eight fixed rows and set b = 3.",
        "Define score(rows, w, b) and run_stop(rows, start, b, step, limit) that counts accepted rounds and stops when no move lowers the score.",
        "Call run_stop(rows, 0.0, 3, 0.5, 10).",
        "Print the end weight, end score, rounds used and reason."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    raw_coasts = 0\n    for raw_drifts, raw_climbs in rows:\n        gap = raw_climbs - (w * raw_drifts + b)\n        raw_coasts += gap * gap\n    return raw_coasts / len(rows)\ndef run_stop(rows, start, b, step, limit):\n    w = start\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, w, b)\n        up_score = score(rows, w + step, b)\n        down_score = score(rows, w - step, b)\n        if up_score <= down_score:\n            best_w = w + step\n            best_score = up_score\n        else:\n            best_w = w - step\n            best_score = down_score\n        if best_score < current:\n            w = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return w, score(rows, w, b), rounds, reason\nend_w, end_s, rounds, reason = run_stop(rows, 0.0, 2, 0.5, 10)\nprint(\"end weight:\", round(end_w, 3))\nprint(\"end score:\", round(end_s, 3))\nprint(\"rounds used:\", rounds)\nprint(\"reason:\", reason)",
      "tip": "The run moves from 0.0 to 3.0 in six rounds. At round seven neither 3.5 nor 2.5 gives a lower score than 0.0, so the run stops with reason score stopped falling and rounds used 6.",
      "output": "end weight: 3.0\nend score: 0.0\nrounds used: 6\nreason: score stopped falling\n"
    },
    "task": "Use {{v:ramps}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:hills}} = {{n:3}}. Define: {{fn:score}}({{v:ramps}}, {{v:ridges}}, {{v:hills}}), then call: {{fn:run_stop}}({{v:ramps}}, {{v:valleys}}, {{v:hills}}, {{v:step}}, {{v:limit}}). Start with {{v:reason}} = {{s:\"reached round limit\"}}, count accepted rounds, and set {{v:reason}} = {{s:\"score stopped falling\"}} and break when no move lowers the score. Call: {{fn:run_stop}}({{v:ramps}}, {{n:0.0}}, {{n:3}}, {{n:0.5}}, {{n:10}}) and print the end weight, end score, rounds used and reason. Print: {{out:end weight: 4.0\\nend score: 0.0\\nrounds used: 8\\nreason: score stopped falling}}",
    "expected": "end weight: 4.0\nend score: 0.0\nrounds used: 8\nreason: score stopped falling",
    "hint": "The run moves from 0.0 to 4.0 in eight rounds. At weight 4.0 neither half step lowers the score of 0.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*ramps = \[)(?=[^]*hills = 3)(?=[^]*def score\(ramps, ridges, hills\):)(?=[^]*def run_stop\(ramps, valleys, hills, step, limit\):)(?=[^]*reason = "score stopped falling")(?=[^]*break)(?=[^]*end_w, end_s, rounds, reason = run_stop\(ramps, 0\.0, 3, 0\.5, 10\))(?=[^]*print\("end weight:", round\(end_w, 3\)\))(?=[^]*print\("end score:", round\(end_s, 3\)\))(?=[^]*print\("rounds used:", rounds\))(?=[^]*print\("reason:", reason\))/,
      "message": "Stop a run when the score no longer falls and print the reason.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "stop when rounds run out",
    "ref": {
      "title": "stop at round limit",
      "text": "A run can also end because it used all its rounds. With a step of 0.05, every round lowers the score, so the loop reaches the round limit first. The reason is reached round limit. Print the round count and the reason so the two ways to stop are easy to tell apart.",
      "code": "reason = \"reached round limit\"\nfor round_no in range(limit):\n    if best_score < current:\n        w = best_w\n        rounds += 1\n    else:\n        break",
      "line": "A run can also end because it used all its rounds"
    },
    "lesson": {
      "lead": "A run can also end because it used all its rounds. With a step of 0.05, every round lowers the score, so the loop reaches the round limit first. The reason is reached round limit. Print the round count and the reason so the two ways to stop are easy to tell apart.",
      "steps": [
        "Use the eight fixed rows and set b = 3.",
        "Define score(rows, w, b) and run_stop(rows, start, b, step, limit) that keeps a move only when the score drops.",
        "Call run_stop(rows, 0.0, 3, 0.05, 20).",
        "Print the end weight, end score, rounds used and reason."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    raw_ramps = 0\n    for raw_hills, raw_ridges in rows:\n        gap = raw_ridges - (w * raw_hills + b)\n        raw_ramps += gap * gap\n    return raw_ramps / len(rows)\ndef run_stop(rows, start, b, step, limit):\n    w = start\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, w, b)\n        up_score = score(rows, w + step, b)\n        down_score = score(rows, w - step, b)\n        if up_score <= down_score:\n            best_w = w + step\n            best_score = up_score\n        else:\n            best_w = w - step\n            best_score = down_score\n        if best_score < current:\n            w = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return w, score(rows, w, b), rounds, reason\nend_w, end_s, rounds, reason = run_stop(rows, 0.0, 2, 0.05, 20)\nprint(\"end weight:\", round(end_w, 3))\nprint(\"end score:\", round(end_s, 3))\nprint(\"rounds used:\", rounds)\nprint(\"reason:\", reason)",
      "tip": "Every one of the twenty rounds lowers the score, so the loop reaches the limit. The end weight is 1.0, the end score is 102.0, rounds used is 20 and the reason is reached round limit.",
      "output": "end weight: 1.0\nend score: 102.0\nrounds used: 20\nreason: reached round limit\n"
    },
    "task": "Use {{v:basins}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:my_stairs}} = {{n:3}}. Define: {{fn:score}}({{v:basins}}, {{v:my_rungs}}, {{v:my_stairs}}), then call: {{fn:run_stop}}({{v:basins}}, {{v:my_ledges}}, {{v:my_stairs}}, {{v:step}}, {{v:limit}}) with the two stop reasons from the previous lesson. Call: {{fn:run_stop}}({{v:basins}}, {{n:0.0}}, {{n:3}}, {{n:0.05}}, {{n:20}}) and print the end weight, end score, rounds used and reason. Print: {{out:end weight: 1.0\\nend score: 229.5\\nrounds used: 20\\nreason: reached round limit}}",
    "expected": "end weight: 1.0\nend score: 229.5\nrounds used: 20\nreason: reached round limit",
    "hint": "The weight reaches 1.0 with score 229.5 after all twenty rounds. The round limit stops the run.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*basins = \[)(?=[^]*my_stairs = 3)(?=[^]*def score\(basins, my_rungs, my_stairs\):)(?=[^]*def run_stop\(basins, my_ledges, my_stairs, step, limit\):)(?=[^]*reason = "reached round limit")(?=[^]*end_w, end_s, rounds, reason = run_stop\(basins, 0\.0, 3, 0\.05, 20\))(?=[^]*print\("rounds used:", rounds\))(?=[^]*print\("reason:", reason\))/,
      "message": "Stop a run at its round limit and print which stop happened.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "fresh rows, two steps",
    "intro": "No new words. Run two step sizes on your own rows and print why each stops.",
    "task": "Make your own list {{v:rows}} of at least six (x, y) rows and pick your own intercept {{v:b}}. Define {{fn:score}}(rows, w, b) and {{fn:run_stop}}(rows, start, b, step, limit): each round tries w plus and minus step, moves only when the best score falls, stops when the score stops falling or the limit is reached, and returns the end weight, end score, rounds used and a reason. Call it with your own two step sizes and print the step, end weight, end score, rounds used and reason after clear labels such as {{s:\"step:\"}} and {{s:\"end weight:\"}}. End with a short summary line that starts with {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+score\s*\()(?=[\s\S]*def\s+run_stop\s*\()(?=[\s\S]*for\s+\w+\s+in\s+\[)(?=[\s\S]*print\s*\()/,
      "message": "Define score and run_stop, loop over two step sizes, and print each end weight, score, rounds and reason."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "two hundred tiny steps",
    "ref": {
      "title": "200 rounds at 0.01",
      "text": "A step of 0.01 is very small. Run two hundred rounds and print the weight and score every fifty rounds. The score falls each round, but two hundred tiny steps move the weight by only 2.0 in total. A step can be safe and still far too slow.",
      "code": "step = 0.01\nfor round_no in range(1, 201):\n    if best_score < current:\n        w = best_w\n    if round_no % 50 == 0:\n        print(round_no, round(w, 3), round(score(rows, w, b), 3))",
      "line": "A step of 0.01 is very small"
    },
    "lesson": {
      "lead": "A step of 0.01 is very small. Run two hundred rounds and print the weight and score every fifty rounds. The score falls each round, but two hundred tiny steps move the weight by only 2.0 in total. A step can be safe and still far too slow.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0, b = 3 and step = 0.01.",
        "Print an aligned header with round, weight and score.",
        "Loop for round_no in range(1, 201): try w + step and w - step and keep the better weight only if the score is lower.",
        "Every fifty rounds, print the round, round(w, 3) and the score rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    total = 0\n    for raw_valleys, raw_basins in rows:\n        gap = raw_basins - (w * raw_valleys + b)\n        total += gap * gap\n    return total / len(rows)\nw = 0.0\nb = 2\nstep = 0.01\nprint(\"round\".ljust(8) + \"weight\".rjust(8) + \"score\".rjust(10))\nfor round_no in range(1, 201):\n    current = score(rows, w, b)\n    up_score = score(rows, w + step, b)\n    down_score = score(rows, w - step, b)\n    if up_score <= down_score:\n        best_w = w + step\n        best_score = up_score\n    else:\n        best_w = w - step\n        best_score = down_score\n    if best_score < current:\n        w = best_w\n    if round_no % 50 == 0:\n        print(str(round_no).ljust(8) + str(round(w, 3)).rjust(8) + str(round(score(rows, w, b), 3)).rjust(10))",
      "tip": "After 50 rounds the weight is 0.5 and the score is 159.375. After 100 rounds it is 1.0 and 102.0. After 150 it is 1.5 and 57.375. After 200 it is only 2.0 with score 25.5, still far from weight 3.0 and score 0.0.",
      "output": "round     weight     score\n50           0.5   159.375\n100          1.0     102.0\n150          1.5    57.375\n200          2.0      25.5\n"
    },
    "task": "Use {{v:my_stages}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:my_phases}} = {{n:0.0}}, {{v:my_laps}} = {{n:3}} and {{v:step}} = {{n:0.01}}. Define: {{fn:score}}({{v:my_stages}}, {{v:my_phases}}, {{v:my_laps}}), print an aligned table header, and loop: {{v:for}} {{v:round_no}} {{v:in}} {{fn:range}}({{n:1}}, {{n:201}}). Keep the better tiny step only when the score falls, and print a row every fifty rounds. Print: {{out:round weight score\\n50 0.5 312.375\\n100 1.0 229.5\\n150 1.5 159.375\\n200 2.0 102.0}}",
    "expected": "round weight score\n50 0.5 312.375\n100 1.0 229.5\n150 1.5 159.375\n200 2.0 102.0",
    "hint": "Every fifty rounds the weight is 0.5, 1.0, 1.5 and 2.0. The scores are 312.375, 229.5, 159.375 and 102.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_stages = \[)(?=[^]*my_phases = 0\.0)(?=[^]*my_laps = 3)(?=[^]*step = 0\.01)(?=[^]*for round_no in range\(1, 201\):)(?=[^]*if round_no % 50 == 0:)(?=[^]*print\(str\(round_no\)\.ljust\(8\) \+ str\(round\(my_phases, 3\)\)\.rjust\(8\) \+ str\(round\(score\(my_stages, my_phases, my_laps\), 3\)\)\.rjust\(10\)\))/,
      "message": "Run two hundred tiny steps and print checkpoints every fifty rounds.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "twenty steps of 0.2",
    "ref": {
      "title": "20 rounds at 0.2",
      "text": "Now take a larger step of 0.2. Run twenty rounds and print the weight and score every five rounds. A step of 0.2 is small enough to land near the low point, and large enough to get there in a useful number of rounds. The score reaches zero once the weight reaches the low point.",
      "code": "step = 0.2\nfor round_no in range(1, 21):\n    if best_score < current:\n        w = best_w\n    if round_no % 5 == 0:\n        print(round_no, round(w, 3), round(score(rows, w, b), 3))",
      "line": "Now take a larger step of 0.2"
    },
    "lesson": {
      "lead": "Now take a larger step of 0.2. Run twenty rounds and print the weight and score every five rounds. A step of 0.2 is small enough to land near the low point, and large enough to get there in a useful number of rounds. The score reaches zero once the weight reaches the low point.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0, b = 3 and step = 0.2.",
        "Print an aligned header with round, weight and score.",
        "Loop for round_no in range(1, 21): try w + step and w - step and keep the better weight only if the score is lower.",
        "Every five rounds, print the round, round(w, 3) and the score rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    next_stairs = 0\n    for next_rungs, next_ledges in rows:\n        gap = next_ledges - (w * next_rungs + b)\n        next_stairs += gap * gap\n    return next_stairs / len(rows)\nw = 0.0\nb = 2\nstep = 0.2\nprint(\"round\".ljust(8) + \"weight\".rjust(8) + \"score\".rjust(10))\nfor round_no in range(1, 21):\n    current = score(rows, w, b)\n    up_score = score(rows, w + step, b)\n    down_score = score(rows, w - step, b)\n    if up_score <= down_score:\n        best_w = w + step\n        best_score = up_score\n    else:\n        best_w = w - step\n        best_score = down_score\n    if best_score < current:\n        w = best_w\n    if round_no % 5 == 0:\n        print(str(round_no).ljust(8) + str(round(w, 3)).rjust(8) + str(round(score(rows, w, b), 3)).rjust(10))",
      "tip": "Round 5 has weight 1.0 and score 102.0. Round 10 has weight 2.0 and score 25.5. Round 15 reaches weight 3.0 and score 0.0. The last five rounds stay at weight 3.0 and score 0.0 because no step lowers the score.",
      "output": "round     weight     score\n5            1.0     102.0\n10           2.0      25.5\n15           3.0       0.0\n20           3.0       0.0\n"
    },
    "task": "Use {{v:my_rounds}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:my_turns}} = {{n:0.0}}, {{v:my_strides}} = {{n:3}} and {{v:step}} = {{n:0.2}}. Define: {{fn:score}}({{v:my_rounds}}, {{v:my_turns}}, {{v:my_strides}}), print an aligned table header, and loop: {{v:for}} {{v:round_no}} {{v:in}} {{fn:range}}({{n:1}}, {{n:21}}). Keep the better step only when the score falls, and print a row every five rounds. Print: {{out:round weight score\\n5 1.0 229.5\\n10 2.0 102.0\\n15 3.0 25.5\\n20 4.0 0.0}}",
    "expected": "round weight score\n5 1.0 229.5\n10 2.0 102.0\n15 3.0 25.5\n20 4.0 0.0",
    "hint": "At rounds five, ten, fifteen and twenty the weight is 1.0, 2.0, 3.0 and 4.0. The last score is 0.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_rounds = \[)(?=[^]*my_turns = 0\.0)(?=[^]*my_strides = 3)(?=[^]*step = 0\.2)(?=[^]*for round_no in range\(1, 21\):)(?=[^]*if round_no % 5 == 0:)(?=[^]*print\(str\(round_no\)\.ljust\(8\) \+ str\(round\(my_turns, 3\)\)\.rjust\(8\) \+ str\(round\(score\(my_rounds, my_turns, my_strides\), 3\)\)\.rjust\(10\)\))/,
      "message": "Run twenty steps of 0.2 and print checkpoints every five rounds.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "too small against enough",
    "ref": {
      "title": "tiny step against 0.2",
      "text": "Compare two runs side by side. One uses 200 rounds at 0.01, and the other uses 20 rounds at 0.2. Print the step, rounds, end weight and end score for each run. The tiny step has more rounds and still reaches a higher score: a step can be too small.",
      "code": "for step, limit in [(0.01, 200), (0.2, 20)]:\n    end_w, end_s = fixed_run(rows, 0.0, 2, step, limit)\n    print(\"step:\", step, \"rounds:\", limit, \"end weight:\", round(end_w, 3), \"end score:\", round(end_s, 3))",
      "line": "Compare two runs side by side"
    },
    "lesson": {
      "lead": "Compare two runs side by side. One uses 200 rounds at 0.01, and the other uses 20 rounds at 0.2. Print the step, rounds, end weight and end score for each run. The tiny step has more rounds and still reaches a higher score: a step can be too small.",
      "steps": [
        "Use the eight fixed rows and set b = 3.",
        "Define score(rows, w, b) and fixed_run(rows, start, b, step, limit).",
        "Loop for step, limit in [(0.01, 200), (0.2, 20)] and call fixed_run(rows, 0.0, 3, step, limit).",
        "Print the step, rounds, end weight and end score, then print that a step too small needs too many rounds."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    next_shelves = 0\n    for next_tiers, next_layers in rows:\n        gap = next_layers - (w * next_tiers + b)\n        next_shelves += gap * gap\n    return next_shelves / len(rows)\ndef fixed_run(rows, start, b, step, limit):\n    w = start\n    for round_no in range(limit):\n        current = score(rows, w, b)\n        up_score = score(rows, w + step, b)\n        down_score = score(rows, w - step, b)\n        if up_score <= down_score:\n            best_w = w + step\n            best_score = up_score\n        else:\n            best_w = w - step\n            best_score = down_score\n        if best_score < current:\n            w = best_w\n    return w, score(rows, w, b)\nfor step, limit in [(0.01, 200), (0.2, 20)]:\n    end_w, end_s = fixed_run(rows, 0.0, 2, step, limit)\n    print(\"step:\", step, \"rounds:\", limit, \"end weight:\", round(end_w, 3), \"end score:\", round(end_s, 3))\nprint(\"a step too small needs too many rounds\")",
      "tip": "The 200-round run with 0.01 ends at weight 2.0 with score 25.5. The 20-round run with 0.2 ends at weight 3.0 with score 0.0. More rounds did not help because the steps were too small.",
      "output": "step: 0.01 rounds: 200 end weight: 2.0 end score: 25.5\nstep: 0.2 rounds: 20 end weight: 3.0 end score: 0.0\na step too small needs too many rounds\n"
    },
    "task": "Use {{v:my_paces}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:my_moves}} = {{n:3}}. Define: {{fn:score}}({{v:my_paces}}, {{v:my_shifts}}, {{v:my_moves}}), then call: {{fn:fixed_run}}({{v:my_paces}}, {{v:my_nudges}}, {{v:my_moves}}, {{v:step}}, {{v:limit}}). Loop over {{v:step}}, {{v:limit}} {{v:in}} [({{n:0.01}}, {{n:200}}), ({{n:0.2}}, {{n:20}})], call: {{fn:fixed_run}}({{v:my_paces}}, {{n:0.0}}, {{n:3}}, {{v:step}}, {{v:limit}}), print the step, rounds, end weight and end score, then print the closing sentence shown. Print: {{out:step: 0.01 rounds: 200 end weight: 2.0 end score: 102.0\\nstep: 0.2 rounds: 20 end weight: 4.0 end score: 0.0\\na step too small needs too many rounds}}",
    "expected": "step: 0.01 rounds: 200 end weight: 2.0 end score: 102.0\nstep: 0.2 rounds: 20 end weight: 4.0 end score: 0.0\na step too small needs too many rounds",
    "hint": "The tiny step ends at weight 2.0 with score 102.0 after 200 rounds. Step 0.2 reaches weight 4.0 with score 0.0 in 20 rounds.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_paces = \[)(?=[^]*my_moves = 3)(?=[^]*def score\(my_paces, my_shifts, my_moves\):)(?=[^]*def fixed_run\(my_paces, my_nudges, my_moves, step, limit\):)(?=[^]*for step, limit in \[\(0\.01, 200\), \(0\.2, 20\)\]:)(?=[^]*fixed_run\(my_paces, 0\.0, 3, step, limit\))(?=[^]*print\("step:", step, "rounds:", limit, "end weight:", round\(end_w, 3\), "end score:", round\(end_s, 3\)\))(?=[^]*print\("a step too small needs too many rounds"\))/,
      "message": "Compare a tiny step with a larger step and print the score each reaches.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "a step too big bounces",
    "ref": {
      "title": "bounce with step 5",
      "text": "A very big step can overshoot the low point. Try a step of 5 and always move to the better of weight plus step and weight minus step, even if the score rises.",
      "code": "up_w = w + step\ndown_w = w - step\nup_score = score(rows, up_w, b)\ndown_score = score(rows, down_w, b)\nif up_score <= down_score:\n    w = up_w\nelse:\n    w = down_w",
      "line": "A very big step can overshoot the low point"
    },
    "lesson": {
      "lead": "A very big step can overshoot the low point. Try a step of 5 and always move to the better of weight plus step and weight minus step, even if the score rises. The weight jumps from 0.0 to 5.0 and back to 0.0. The score alternates between two values and never settles.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0, b = 3 and step = 5.",
        "Print an aligned header with round, weight and score.",
        "Loop for round_no in range(1, 9): compute the scores at w + step and w - step and always move to the better side, even when that score is higher.",
        "Print each round, then print that the score never settles."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    next_levels = 0\n    for next_stages, next_phases in rows:\n        gap = next_phases - (w * next_stages + b)\n        next_levels += gap * gap\n    return next_levels / len(rows)\nw = 0.0\nb = 2\nstep = 5\nprint(\"round\".ljust(8) + \"weight\".rjust(8) + \"score\".rjust(10))\nfor round_no in range(1, 9):\n    up_w = w + step\n    down_w = w - step\n    up_score = score(rows, up_w, b)\n    down_score = score(rows, down_w, b)\n    if up_score <= down_score:\n        w = up_w\n    else:\n        w = down_w\n    print(str(round_no).ljust(8) + str(w).rjust(8) + str(round(score(rows, w, b), 3)).rjust(10))\nprint(\"the score never settles\")",
      "tip": "Round 1 jumps to weight 5.0 with score 102.0. Round 2 jumps back to weight 0.0 with score 229.5. The same two weights and scores repeat for all eight rounds, so the score never settles.",
      "output": "round     weight     score\n1            5.0     102.0\n2            0.0     229.5\n3            5.0     102.0\n4            0.0     229.5\n5            5.0     102.0\n6            0.0     229.5\n7            5.0     102.0\n8            0.0     229.5\nthe score never settles\n"
    },
    "task": "Use {{v:my_tweaks}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:my_drops}} = {{n:0.0}}, {{v:my_falls}} = {{n:3}} and {{v:step}} = {{n:6}}. Define: {{fn:score}}({{v:my_tweaks}}, {{v:my_drops}}, {{v:my_falls}}), print an aligned table header, and loop: {{v:for}} {{v:round_no}} {{v:in}} {{fn:range}}({{n:1}}, {{n:9}}). Always move to the better side of {{v:my_drops}} + {{n:6}} and {{v:my_drops}} - {{n:6}}, even if the score rises, and print each round. Then print the closing sentence shown. Print: {{out:round weight score\\n1 6.0 102.0\\n2 0.0 408.0\\n3 6.0 102.0\\n4 0.0 408.0\\n5 6.0 102.0\\n6 0.0 408.0\\n7 6.0 102.0\\n8 0.0 408.0\\nthe score never settles}}",
    "expected": "round weight score\n1 6.0 102.0\n2 0.0 408.0\n3 6.0 102.0\n4 0.0 408.0\n5 6.0 102.0\n6 0.0 408.0\n7 6.0 102.0\n8 0.0 408.0\nthe score never settles",
    "hint": "The weight bounces between 6.0 with score 102.0 and 0.0 with score 408.0. It never settles near 4.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_tweaks = \[)(?=[^]*my_drops = 0\.0)(?=[^]*my_falls = 3)(?=[^]*step = 6)(?=[^]*for round_no in range\(1, 9\):)(?=[^]*up_w = my_drops \+ step)(?=[^]*down_w = my_drops - step)(?=[^]*if up_score <= down_score:)(?=[^]*print\(str\(round_no\)\.ljust\(8\) \+ str\(my_drops\)\.rjust\(8\) \+ str\(round\(score\(my_tweaks, my_drops, my_falls\), 3\)\)\.rjust\(10\)\))(?=[^]*print\("the score never settles"\))/,
      "message": "Run a step that is too big and show the score bouncing between two values.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "why a big step bounces",
    "ref": {
      "title": "wider than the low point",
      "text": "The plain reason is distance. The step is wider than the distance from the current weight to the low weight.",
      "code": "distance = abs(w - low_weight)\nprint(\"weight:\", w, \"distance:\", distance, \"step:\", step)",
      "line": "The plain reason is distance"
    },
    "lesson": {
      "lead": "The plain reason is distance. The step is wider than the distance from the current weight to the low weight. Each step jumps over the low point to the other side. On the next round the better side is back where it came from, so it jumps back again. No round can land on the low point.",
      "steps": [
        "Use the eight fixed rows and set b = 3, low_weight = 4.0 and step = 6.0.",
        "Print an aligned header with weight, distance and score.",
        "Loop over w in [0.0, 6.0], print the weight, abs(w - low_weight) and the score rounded to 3 places.",
        "Print that the step is wider than the distance to the low point, and that each step jumps over the low point and the next step jumps back."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    next_laps = 0\n    for next_rounds, next_turns in rows:\n        gap = next_turns - (w * next_rounds + b)\n        next_laps += gap * gap\n    return next_laps / len(rows)\nb = 2\nlow_weight = 3.0\nstep = 5.0\nprint(\"weight\".ljust(8) + \"distance\".rjust(10) + \"score\".rjust(10))\nfor w in [0.0, 5.0]:\n    distance = abs(w - low_weight)\n    print(str(w).ljust(8) + str(distance).rjust(10) + str(round(score(rows, w, b), 3)).rjust(10))\nprint(\"the step is wider than the distance to the low point\")\nprint(\"each step jumps over the low point and the next step jumps back\")",
      "tip": "At weight 0.0 the distance to weight 3.0 is 3.0, which is smaller than the step of 5.0. At weight 5.0 the distance is 2.0, also smaller than 5.0. Both sides are always closer to a jump, so the run bounces over the low point forever.",
      "output": "weight    distance     score\n0.0            3.0     229.5\n5.0            2.0     102.0\nthe step is wider than the distance to the low point\neach step jumps over the low point and the next step jumps back\n"
    },
    "task": "Use {{v:my_dips}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:my_dives}} = {{n:3}}, {{v:low_weight}} = {{n:4.0}} and {{v:step}} = {{n:6.0}}. Define: {{fn:score}}({{v:my_dips}}, {{v:my_slides}}, {{v:my_dives}}) and print an aligned table header. For {{v:my_slides}} {{v:in}} [{{n:0.0}}, {{n:6.0}}], compute: {{fn:abs}}({{v:my_slides}} - {{v:low_weight}}) and print the weight, distance and score. Then print the two closing lines shown. Print: {{out:weight distance score\\n0.0 4.0 408.0\\n6.0 2.0 102.0\\nthe step is wider than the distance to the low point\\neach step jumps over the low point and the next step jumps back}}",
    "expected": "weight distance score\n0.0 4.0 408.0\n6.0 2.0 102.0\nthe step is wider than the distance to the low point\neach step jumps over the low point and the next step jumps back",
    "hint": "The distances to weight 4.0 are 4.0 and 2.0, both smaller than the step of 6.0. Each jump clears the low point.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_dips = \[)(?=[^]*my_dives = 3)(?=[^]*low_weight = 4\.0)(?=[^]*step = 6\.0)(?=[^]*for my_slides in \[0\.0, 6\.0\]:)(?=[^]*distance = abs\(my_slides - low_weight\))(?=[^]*print\("the step is wider than the distance to the low point"\))(?=[^]*print\("each step jumps over the low point and the next step jumps back"\))/,
      "message": "Explain why a step that is wider than the distance to the low point bounces.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "tiny, enough and too big",
    "intro": "No new words. Use a fresh eight-row table to compare a tiny step with an enough step, then run a step that bounces and show that its score never settles.",
    "task": "Use {{v:my_glides}} = [({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}}), ({{n:9}}, {{n:39}})] with {{v:my_coasts}} = {{n:3}}. Define: {{fn:score}}({{v:my_glides}}, {{v:my_drifts}}, {{v:my_coasts}}), then call: {{fn:fixed_run}}({{v:my_glides}}, {{v:my_climbs}}, {{v:my_coasts}}, {{v:step}}, {{v:limit}}). Run: {{fn:fixed_run}}({{v:my_glides}}, {{n:0.0}}, {{n:3}}, {{n:0.01}}, {{n:200}}), then call: {{fn:fixed_run}}({{v:my_glides}}, {{n:0.0}}, {{n:3}}, {{n:0.2}}, {{n:20}}), then add a six-round bounce check with {{v:step}} = {{n:7}} that always takes the better side. Print the summary line shown. Print: {{out:step: 0.01 rounds: 200 end weight: 2.0 end score: 142.0\\nstep: 0.2 rounds: 20 end weight: 4.0 end score: 0.0\\nround weight score\\n1 7.0 319.5\\n2 0.0 568.0\\n3 7.0 319.5\\n4 0.0 568.0\\n5 7.0 319.5\\n6 0.0 568.0\\nthe score never settles\\nwhat you built: a tiny step over two hundred rounds, a step of 0.2 over twenty rounds, the score each reaches, and a step that is too big and bounces between two scores.}}",
    "expected": "step: 0.01 rounds: 200 end weight: 2.0 end score: 142.0\nstep: 0.2 rounds: 20 end weight: 4.0 end score: 0.0\nround weight score\n1 7.0 319.5\n2 0.0 568.0\n3 7.0 319.5\n4 0.0 568.0\n5 7.0 319.5\n6 0.0 568.0\nthe score never settles\nwhat you built: a tiny step over two hundred rounds, a step of 0.2 over twenty rounds, the score each reaches, and a step that is too big and bounces between two scores.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_glides = \[)(?=[^]*my_coasts = 3)(?=[^]*def score\(my_glides, my_drifts, my_coasts\):)(?=[^]*def fixed_run\(my_glides, my_climbs, my_coasts, step, limit\):)(?=[^]*for step, limit in \[\(0\.01, 200\), \(0\.2, 20\)\]:)(?=[^]*fixed_run\(my_glides, 0\.0, 3, step, limit\))(?=[^]*step = 7)(?=[^]*for round_no in range\(1, 7\):)(?=[^]*print\("the score never settles"\))(?=[^]*print\("what you built: a tiny step over two hundred rounds, a step of 0\.2 over twenty rounds, the score each reaches, and a step that is too big and bounces between two scores\."\))/,
      "message": "Compare a tiny step, an enough step and a bouncing too-big step on fresh my_glides.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "a hill in a small table",
    "ref": {
      "title": "hill table by eye",
      "text": "A hill in words is a table of weights and their scores. The score is high on both sides and low near the best weight.",
      "code": "print(\"weight\".ljust(8) + \"score\".rjust(10))\nfor next_tweaks in weights:\n    print(str(next_tweaks).ljust(8) + str(round(score(rows, next_tweaks, b), 3)).rjust(10))",
      "line": "A hill in words is a table of weights and their scores"
    },
    "lesson": {
      "lead": "A hill in words is a table of weights and their scores. The score is high on both sides and low near the best weight. Print the table, read the lowest row by eye, and let a loop also record that lowest row. The lowest score in the table is the low point of the hill.",
      "steps": [
        "Use the eight fixed rows and set b = 3.",
        "Set weights = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0].",
        "Print the aligned header weight and score, then loop over weights and print each weight and its score rounded to 3 places.",
        "Track the lowest row and print lowest row: weight and score."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, next_strides, b):\n    next_paces = 0\n    for next_moves, next_shifts in rows:\n        gap = next_shifts - (next_strides * next_moves + b)\n        next_paces += gap * gap\n    return next_paces / len(rows)\nb = 2\nweights = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0]\nprint(\"weight\".ljust(8) + \"score\".rjust(10))\nlow_w = weights[0]\nlow_s = score(rows, low_w, b)\nfor next_strides in weights:\n    next_nudges = score(rows, next_strides, b)\n    print(str(next_strides).ljust(8) + str(round(next_nudges, 3)).rjust(10))\n    if next_nudges < low_s:\n        low_w = next_strides\n        low_s = next_nudges\nprint(\"lowest row:\", low_w, \"score:\", round(low_s, 3))",
      "tip": "The score starts at 229.5 at weight 0.0, falls to 0.0 at weight 3.0, then rises back to 229.5 at weight 6.0. The lowest row by eye is weight 3.0 with score 0.0.",
      "output": "weight       score\n0.0          229.5\n1.0          102.0\n2.0           25.5\n3.0            0.0\n4.0           25.5\n5.0          102.0\n6.0          229.5\nlowest row: 3.0 score: 0.0\n"
    },
    "task": "Use {{v:my_ramps}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:my_hills}} = {{n:3}} and {{v:weights}} = [{{n:0.0}}, {{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}]. Define: {{fn:score}}({{v:my_ramps}}, {{v:my_ridges}}, {{v:my_hills}}) and print an aligned weight and score table. Track {{v:low_w}} and {{v:low_s}}, and print the lowest row after the table. Print: {{out:weight score\\n0.0 408.0\\n1.0 229.5\\n2.0 102.0\\n3.0 25.5\\n4.0 0.0\\n5.0 25.5\\n6.0 102.0\\n7.0 229.5\\n8.0 408.0\\nlowest row: 4.0 score: 0.0}}",
    "expected": "weight score\n0.0 408.0\n1.0 229.5\n2.0 102.0\n3.0 25.5\n4.0 0.0\n5.0 25.5\n6.0 102.0\n7.0 229.5\n8.0 408.0\nlowest row: 4.0 score: 0.0",
    "hint": "The score falls from 408.0 at weight 0.0 to 0.0 at weight 4.0, then rises again. The lowest row is weight 4.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_ramps = \[)(?=[^]*my_hills = 3)(?=[^]*weights = \[0\.0, 1\.0, 2\.0, 3\.0, 4\.0, 5\.0, 6\.0, 7\.0, 8\.0\])(?=[^]*def score\(my_ramps, my_ridges, my_hills\):)(?=[^]*print\("weight"\.ljust\(8\) \+ "score"\.rjust\(10\)\))(?=[^]*for my_ridges in weights:)(?=[^]*if s < low_s:)(?=[^]*print\("lowest row:", low_w, "score:", round\(low_s, 3\)\))/,
      "message": "Print a hill table of weights and scores and find the lowest row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "the run reaches low row",
    "ref": {
      "title": "run reaches the low row",
      "text": "Start a stepped run at weight 0.0 with step 0.5, intercept 3 and limit 30. The run stops when the score no longer falls. Print the end weight and score, then compare them with the lowest row from the hill table. The run reaches the same low row.",
      "code": "end_w, end_s, rounds, reason = run_stop(rows, 0.0, 3, 0.5, 30)\nprint(\"end weight:\", round(end_w, 3), \"end score:\", round(end_s, 3))",
      "line": "Start a stepped run at weight 0.0 with step 0.5, intercept 3 and limit 30"
    },
    "lesson": {
      "lead": "Start a stepped run at weight 0.0 with step 0.5, intercept 3 and limit 30. The run stops when the score no longer falls. Print the end weight and score, then compare them with the lowest row from the hill table. The run reaches the same low row.",
      "steps": [
        "Use the eight fixed rows and set b = 3.",
        "Define score(rows, w, b) and run_stop(rows, start, b, step, limit).",
        "Call run_stop(rows, 0.0, 3, 0.5, 30) and print the end weight, end score, rounds used and reason.",
        "Print the lowest row weight and score, then print run reached lowest row with True or False."
      ],
      "code": "rows = [\n    (1, 5),\n    (2, 8),\n    (3, 11),\n    (4, 14),\n    (5, 17),\n    (6, 20),\n    (7, 23),\n    (8, 26),\n]\ndef score(rows, w, b):\n    next_drops = 0\n    for next_falls, next_dips in rows:\n        gap = next_dips - (w * next_falls + b)\n        next_drops += gap * gap\n    return next_drops / len(rows)\ndef run_stop(rows, start, b, step, limit):\n    w = start\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, w, b)\n        up_score = score(rows, w + step, b)\n        down_score = score(rows, w - step, b)\n        if up_score <= down_score:\n            best_w = w + step\n            best_score = up_score\n        else:\n            best_w = w - step\n            best_score = down_score\n        if best_score < current:\n            w = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return w, score(rows, w, b), rounds, reason\nend_w, end_s, rounds, reason = run_stop(rows, 0.0, 2, 0.5, 30)\nprint(\"end weight:\", round(end_w, 3))\nprint(\"end score:\", round(end_s, 3))\nprint(\"rounds used:\", rounds)\nprint(\"reason:\", reason)\nlow_w = 3.0\nlow_s = 0.0\nprint(\"lowest row weight:\", low_w, \"lowest row score:\", low_s)\nprint(\"run reached lowest row:\", round(end_w, 3) == low_w and round(end_s, 3) == low_s)",
      "tip": "The run reaches weight 3.0 with score 0.0 in six rounds. The hill table's lowest row is weight 3.0 with score 0.0, so run reached lowest row is True. The hill table and the stepped run agree on the low point.",
      "output": "end weight: 3.0\nend score: 0.0\nrounds used: 6\nreason: score stopped falling\nlowest row weight: 3.0 lowest row score: 0.0\nrun reached lowest row: True\n"
    },
    "task": "Use {{v:my_valleys}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:11}}), ({{n:3}}, {{n:15}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:23}}), ({{n:6}}, {{n:27}}), ({{n:7}}, {{n:31}}), ({{n:8}}, {{n:35}})] with {{v:my_basins}} = {{n:3}}. Define: {{fn:score}}({{v:my_valleys}}, {{v:main_stairs}}, {{v:my_basins}}), then call: {{fn:run_stop}}({{v:my_valleys}}, {{v:main_rungs}}, {{v:my_basins}}, {{v:step}}, {{v:limit}}). Call: {{fn:run_stop}}({{v:my_valleys}}, {{n:0.0}}, {{n:3}}, {{n:0.5}}, {{n:30}}) and print the end weight, end score, rounds used and reason. Then compare with {{v:low_w}} = {{n:4.0}} and {{v:low_s}} = {{n:0.0}} and print whether the run reached the lowest row. Print: {{out:end weight: 4.0\\nend score: 0.0\\nrounds used: 8\\nreason: score stopped falling\\nlowest row weight: 4.0 lowest row score: 0.0\\nrun reached lowest row: true}}",
    "expected": "end weight: 4.0\nend score: 0.0\nrounds used: 8\nreason: score stopped falling\nlowest row weight: 4.0 lowest row score: 0.0\nrun reached lowest row: true",
    "hint": "The run reaches weight 4.0 with score 0.0 in eight rounds, which matches the lowest row.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_valleys = \[)(?=[^]*my_basins = 3)(?=[^]*def score\(my_valleys, main_stairs, my_basins\):)(?=[^]*def run_stop\(my_valleys, main_rungs, my_basins, step, limit\):)(?=[^]*run_stop\(my_valleys, 0\.0, 3, 0\.5, 30\))(?=[^]*print\("end weight:", round\(end_w, 3\)\))(?=[^]*print\("end score:", round\(end_s, 3\)\))(?=[^]*print\("lowest row weight:", low_w, "lowest row score:", low_s\))(?=[^]*print\("run reached lowest row:", round\(end_w, 3\) == low_w and round\(end_s, 3\) == low_s\))/,
      "message": "Run down the hill and check that the stepped run reaches the lowest row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "twelve project rows",
    "ref": {
      "title": "twelve project rows",
      "text": "Here is the twelve-row project table. Each row has one input x and one answer y.",
      "code": "print(\"x\".ljust(8) + \"y\".rjust(8))\nfor x, y in rows:\n    print(str(x).ljust(8) + str(y).rjust(8))\nprint(\"rows:\", len(rows))",
      "line": "Here is the twelve-row project table"
    },
    "lesson": {
      "lead": "Here is the twelve-row project table. Each row has one input x and one answer y. Print the aligned table and the row count. These rows will be used for the score function, the stepped run, the best weight dict and three predictions.",
      "steps": [
        "Use the twelve hard-coded project rows.",
        "Print the aligned header x then y.",
        "Loop over rows and print each x and y.",
        "Print rows and the row count."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\nprint(\"x\".ljust(8) + \"y\".rjust(8))\nfor x, y in rows:\n    print(str(x).ljust(8) + str(y).rjust(8))\nprint(\"rows:\", len(rows))",
      "tip": "There are 12 rows. x runs from 1 to 12 and y rises by 4 for each step in x. The table is the fixed training data for the small project.",
      "output": "x              y\n1              9\n2             13\n3             17\n4             21\n5             25\n6             29\n7             33\n8             37\n9             41\n10            45\n11            49\n12            53\nrows: 12\n"
    },
    "task": "Use {{v:main_ledges}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})]. Print an aligned x and y table with {{v:ljust}} and {{v:rjust}} spacing, then print the row count. Print: {{out:x y\\n2 13\\n3 16\\n4 19\\n5 22\\n6 25\\n7 28\\n8 31\\n9 34\\n10 37\\n11 40\\n12 43\\n13 46\\nrows: 12}}",
    "expected": "x y\n2 13\n3 16\n4 19\n5 22\n6 25\n7 28\n8 31\n9 34\n10 37\n11 40\n12 43\n13 46\nrows: 12",
    "hint": "There are twelve main_ledges. x runs from 2 to 13 and y rises by 3 each time.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_ledges = \[)(?=[^]*print\("x"\.ljust\(8\) \+ "y"\.rjust\(8\)\))(?=[^]*for x, y in main_ledges:)(?=[^]*print\(str\(x\)\.ljust\(8\) \+ str\(y\)\.rjust\(8\)\))(?=[^]*print\("rows:", len\(main_ledges\)\))/,
      "message": "Print the twelve project main_ledges as an aligned table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "project score function",
    "ref": {
      "title": "project score function",
      "text": "Write the project score function score(rows, w, b) with a loop over the twelve rows. It adds gap * gap where gap = y - (w * x + b), then divides by the row count.",
      "code": "def score(rows, w, b):\n    total = 0\n    for x, y in rows:\n        gap = y - (w * x + b)\n        total += gap * gap\n    return total / len(rows)",
      "line": "Write the project score function score(rows, w, b) with a loop over the twelve rows"
    },
    "lesson": {
      "lead": "Write the project score function score(rows, w, b) with a loop over the twelve rows. It adds gap * gap where gap = y - (w * x + b), then divides by the row count. Call it once with weight 2.0 and the fixed intercept to check the function on the project table.",
      "steps": [
        "Use the twelve fixed project rows and set b = 7.",
        "Define score(rows, w, b) with total = 0 and a loop over x, y in rows.",
        "Add gap * gap where gap = y - (w * x + b), then return total / len(rows).",
        "Print score at weight 2.0 with the score rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, w, b):\n    total = 0\n    for x, y in rows:\n        gap = y - (w * x + b)\n        total += gap * gap\n    return total / len(rows)\nb = 5\nprint(\"score at weight 2.0:\", round(score(rows, 2.0, b), 3))",
      "tip": "At weight 2.0 with intercept 5, each guess is 2 * x + 5 and the gap is 2 * x. The mean squared gap is 216.667. The function gives one score for the whole twelve-row project.",
      "output": "score at weight 2.0: 216.667\n"
    },
    "task": "Use {{v:main_shelves}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:main_tiers}} = {{n:7}}. Define: {{fn:score}}({{v:main_shelves}}, {{v:main_layers}}, {{v:main_tiers}}) with {{v:main_levels}} = {{n:0}}, a loop over main_shelves, {{v:gap}} = {{v:main_stages}} - ({{v:main_layers}} * {{v:main_phases}} + {{v:main_tiers}}), {{v:main_levels}} += {{v:gap}} * {{v:gap}} and {{v:return}} {{v:main_levels}} / {{fn:len}}({{v:main_shelves}}). Print the score at weight {{n:2.0}} rounded to three places. Print: {{out:score at weight 2.0: 68.167}}",
    "expected": "score at weight 2.0: 68.167",
    "hint": "At weight 2.0 with intercept 7 each gap equals main_phases. The mean squared gap is 68.167.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_shelves = \[)(?=[^]*main_tiers = 7)(?=[^]*def score\(main_shelves, main_layers, main_tiers\):)(?=[^]*main_levels = 0)(?=[^]*for main_phases, main_stages in main_shelves:)(?=[^]*gap = main_stages - \(main_layers \* main_phases \+ main_tiers\))(?=[^]*main_levels \+= gap \* gap)(?=[^]*return main_levels \/ len\(main_shelves\))(?=[^]*print\("score at weight 2\.0:", round\(score\(main_shelves, 2\.0, main_tiers\), 3\)\))/,
      "message": "Define the project score function and print its score at weight 2.0.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "project start weight and score",
    "ref": {
      "title": "project starting score",
      "text": "Before any step, fix the starting weight and the intercept. Start the project at weight 0.0 with intercept 7. Print the starting weight, the intercept and the score at that start. This starting score is the number the stepped run must beat.",
      "code": "start_weight = 0.0\nb = 7\nprint(\"starting weight:\", start_weight)\nprint(\"intercept:\", b)\nprint(\"starting score:\", round(score(rows, start_weight, b), 3))",
      "line": "Before any step, fix the starting weight and the intercept"
    },
    "lesson": {
      "lead": "Before any step, fix the starting weight and the intercept. Start the project at weight 0.0 with intercept 7. Print the starting weight, the intercept and the score at that start. This starting score is the number the stepped run must beat.",
      "steps": [
        "Use the twelve fixed project rows.",
        "Set start_weight = 0.0 and b = 7.",
        "Define score(rows, w, b) with a loop over rows.",
        "Print the starting weight, the intercept and the starting score rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, w, b):\n    next_dives = 0\n    for x, next_slides in rows:\n        gap = next_slides - (w * x + b)\n        next_dives += gap * gap\n    return next_dives / len(rows)\nstart_weight = 0.0\nb = 5\nprint(\"starting weight:\", start_weight)\nprint(\"intercept:\", b)\nprint(\"starting score:\", round(score(rows, start_weight, b), 3))",
      "tip": "At weight 0.0 and intercept 5 the guesses are all 5, so the gaps are 4 * x. The starting score is 866.667. The run will try to make this score much lower.",
      "output": "starting weight: 0.0\nintercept: 5\nstarting score: 866.667\n"
    },
    "task": "Use {{v:main_laps}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:start_weight}} = {{n:0.0}} and {{v:main_rounds}} = {{n:7}}. Define: {{fn:score}}({{v:main_laps}}, {{v:main_turns}}, {{v:main_rounds}}) with a loop over main_laps. Print the starting weight, intercept and starting score rounded to three places. Print: {{out:starting weight: 0.0\\nintercept: 7\\nstarting score: 613.5}}",
    "expected": "starting weight: 0.0\nintercept: 7\nstarting score: 613.5",
    "hint": "The guesses are all 7, so every gap is 3 times x. The starting score is 613.5.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_laps = \[)(?=[^]*start_weight = 0\.0)(?=[^]*main_rounds = 7)(?=[^]*def score\(main_laps, main_turns, main_rounds\):)(?=[^]*print\("starting weight:", start_weight\))(?=[^]*print\("intercept:", main_rounds\))(?=[^]*print\("starting score:", round\(score\(main_laps, start_weight, main_rounds\), 3\)\))/,
      "message": "Print the project starting weight, intercept and score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "your hill table start",
    "intro": "No new words. Print your own rows and the starting score for your weights.",
    "task": "Make your own list {{v:rows}} of at least six (x, y) rows, pick a starting weight and an intercept of your choice, and define {{fn:score}}(rows, w, b) as the mean squared gap from w * x + b. Print an aligned table with header {{s:\"x y\"}} for your rows, then print the row count, the starting weight and intercept, and the starting score after clear labels such as {{s:\"rows:\"}}, {{s:\"starting weight:\"}} and {{s:\"starting score:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+score\s*\()(?=[\s\S]*for\s+\w+(?:\s*,\s*\w+)?\s+in\s+\w+\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Define score, loop over your rows to print the table, and print the row count, starting values and starting score."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "a run takes three choices",
    "ref": {
      "title": "start, step and limit",
      "text": "Write stepped_run(rows, start, b, step, limit). The start, the step size and the round limit are passed in as inputs.",
      "code": "def stepped_run(rows, start, b, step, limit):\n    # keep a move only when the score drops, stop at the limit or no fall\n    pass",
      "line": "Write stepped_run(rows, start, b, step, limit)"
    },
    "lesson": {
      "lead": "Write stepped_run(rows, start, b, step, limit). The start, the step size and the round limit are passed in as inputs. The function returns a dict with the end weight, the end score, the rounds used and the stop reason. Pass in start 0.0, step 0.5 and limit 30 for the project and print the whole result.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score(rows, w, b) and stepped_run(rows, start, b, step, limit) that starts with reason = \"reached round limit\", counts accepted rounds and breaks with reason = \"score stopped falling\" when no move lowers the score.",
        "Return a dict with keys w, score, rounds and reason.",
        "Call result = stepped_run(rows, 0.0, 7, 0.5, 30), print the start, step and limit, then print the run result."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, w, b):\n    next_glides = 0\n    for next_coasts, next_drifts in rows:\n        gap = next_drifts - (w * next_coasts + b)\n        next_glides += gap * gap\n    return next_glides / len(rows)\ndef stepped_run(rows, start, b, step, limit):\n    w = start\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, w, b)\n        up_score = score(rows, w + step, b)\n        down_score = score(rows, w - step, b)\n        if up_score <= down_score:\n            best_w = w + step\n            best_score = up_score\n        else:\n            best_w = w - step\n            best_score = down_score\n        if best_score < current:\n            w = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": w, \"score\": score(rows, w, b), \"rounds\": rounds, \"reason\": reason}\nresult = stepped_run(rows, 0.0, 5, 0.5, 30)\nprint(\"start:\", 0.0, \"step:\", 0.5, \"limit:\", 30)\nprint(\"run result:\", result)",
      "tip": "The result dict is {'w': 4.0, 'score': 0.0, 'rounds': 8, 'reason': 'score stopped falling'}. The run takes eight rounds to reach weight 4.0 and score 0.0, then stops because no step lowers the score.",
      "output": "start: 0.0 step: 0.5 limit: 30\nrun result: {'w': 4.0, 'score': 0.0, 'rounds': 8, 'reason': 'score stopped falling'}\n"
    },
    "task": "Use {{v:main_shifts}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:main_nudges}} = {{n:7}}. Define: {{fn:score}}({{v:main_shifts}}, {{v:main_tweaks}}, {{v:main_nudges}}), then call: {{fn:stepped_run}}({{v:main_shifts}}, {{v:start}}, {{v:main_nudges}}, {{v:step}}, {{v:limit}}) returning a dict with {{v:main_tweaks}}, {{v:score}}, {{v:rounds}} and {{v:reason}}. Call: {{fn:stepped_run}}({{v:main_shifts}}, {{n:0.0}}, {{n:7}}, {{n:0.5}}, {{n:30}}) and print the start, step, limit and run result. Print: {{out:start: 0.0 step: 0.5 limit: 30\\nrun result: {'w': 3.0, 'score': 0.0, 'rounds': 6, 'reason': 'score stopped falling'} }}",
    "expected": "start: 0.0 step: 0.5 limit: 30\nrun result: {'w': 3.0, 'score': 0.0, 'rounds': 6, 'reason': 'score stopped falling'}",
    "hint": "The result dict has weight 3.0, score 0.0, six rounds and reason score stopped falling.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_shifts = \[)(?=[^]*main_nudges = 7)(?=[^]*def score\(main_shifts, main_tweaks, main_nudges\):)(?=[^]*def stepped_run\(main_shifts, start, main_nudges, step, limit\):)(?=[^]*return \{"w": main_tweaks, "score": score\(main_shifts, main_tweaks, main_nudges\), "rounds": rounds, "reason": reason\})(?=[^]*result = stepped_run\(main_shifts, 0\.0, 7, 0\.5, 30\))(?=[^]*print\("start:", 0\.0, "step:", 0\.5, "limit:", 30\))(?=[^]*print\("run result:", result\))/,
      "message": "Define stepped_run with start, step and limit inputs, then call it on the project.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "project start and end score",
    "ref": {
      "title": "score at start and end",
      "text": "Compare the project score before and after the run. The start score comes from score(rows, start, b).",
      "code": "start_score = score(rows, start, b)\nend_score = result[\"score\"]\nprint(\"start:\", round(start_score, 3), \"end:\", round(end_score, 3))",
      "line": "Compare the project score before and after the run"
    },
    "lesson": {
      "lead": "Compare the project score before and after the run. The start score comes from score(rows, start, b). The end score is result[\"score\"] from the run. Print both scores and print whether the end score is lower than the start score. A useful run makes the score fall.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score and stepped_run, then call result = stepped_run(rows, 0.0, 7, 0.5, 30).",
        "Set start_score = score(rows, 0.0, 7) and end_score = result[\"score\"].",
        "Print score at start, score at end and score fell, each rounded or checked clearly."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, next_climbs, b):\n    next_ramps = 0\n    for next_hills, next_ridges in rows:\n        gap = next_ridges - (next_climbs * next_hills + b)\n        next_ramps += gap * gap\n    return next_ramps / len(rows)\ndef stepped_run(rows, start, b, step, limit):\n    next_climbs = start\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, next_climbs, b)\n        up_score = score(rows, next_climbs + step, b)\n        down_score = score(rows, next_climbs - step, b)\n        if up_score <= down_score:\n            best_w = next_climbs + step\n            best_score = up_score\n        else:\n            best_w = next_climbs - step\n            best_score = down_score\n        if best_score < current:\n            next_climbs = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": next_climbs, \"score\": score(rows, next_climbs, b), \"rounds\": rounds, \"reason\": reason}\nresult = stepped_run(rows, 0.0, 5, 0.5, 30)\nstart_score = score(rows, 0.0, 5)\nend_score = result[\"score\"]\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"score fell:\", end_score < start_score)",
      "tip": "The start score is 866.667 and the end score is 0.0. The score fell, so score fell is True. The project run turned a high starting score into a much lower end score.",
      "output": "score at start: 866.667\nscore at end: 0.0\nscore fell: True\n"
    },
    "task": "Use {{v:main_drops}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:main_falls}} = {{n:7}}. Define {{v:score}} and {{v:stepped_run}}, call: {{fn:stepped_run}}({{v:main_drops}}, {{n:0.0}}, {{n:7}}, {{n:0.5}}, {{n:30}}), and print the start score, end score and whether the score fell. Print: {{out:score at start: 613.5\\nscore at end: 0.0\\nscore fell: true}}",
    "expected": "score at start: 613.5\nscore at end: 0.0\nscore fell: true",
    "hint": "The score falls from 613.5 to 0.0, so the score fell is true.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_drops = \[)(?=[^]*main_falls = 7)(?=[^]*result = stepped_run\(main_drops, 0\.0, 7, 0\.5, 30\))(?=[^]*start_score = score\(main_drops, 0\.0, 7\))(?=[^]*end_score = result\["score"\])(?=[^]*print\("score at start:", round\(start_score, 3\)\))(?=[^]*print\("score at end:", round\(end_score, 3\)\))(?=[^]*print\("score fell:", end_score < start_score\))/,
      "message": "Print the project score before and after the stepped run.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "rounds used and stop reason",
    "ref": {
      "title": "rounds used and reason",
      "text": "The result dict also says how many rounds the run used and why it stopped. Print result[\"rounds\"] and result[\"reason\"].",
      "code": "print(\"rounds used:\", result[\"rounds\"])\nprint(\"reason:\", result[\"reason\"])",
      "line": "The result dict also says how many rounds the run used and why it stopped"
    },
    "lesson": {
      "lead": "The result dict also says how many rounds the run used and why it stopped. Print result[\"rounds\"] and result[\"reason\"]. A run can stop because the score stopped falling or because it reached the round limit. The round count counts only the moves that lowered the score.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score and stepped_run, then call result = stepped_run(rows, 0.0, 7, 0.5, 30).",
        "Print the rounds used from result[\"rounds\"].",
        "Print the reason from result[\"reason\"]."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, next_valleys, b):\n    next_basins = 0\n    for top_stairs, top_rungs in rows:\n        gap = top_rungs - (next_valleys * top_stairs + b)\n        next_basins += gap * gap\n    return next_basins / len(rows)\ndef stepped_run(rows, top_ledges, b, step, limit):\n    next_valleys = top_ledges\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, next_valleys, b)\n        up_score = score(rows, next_valleys + step, b)\n        down_score = score(rows, next_valleys - step, b)\n        if up_score <= down_score:\n            best_w = next_valleys + step\n            best_score = up_score\n        else:\n            best_w = next_valleys - step\n            best_score = down_score\n        if best_score < current:\n            next_valleys = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": next_valleys, \"score\": score(rows, next_valleys, b), \"rounds\": rounds, \"reason\": reason}\nresult = stepped_run(rows, 0.0, 5, 0.5, 30)\nprint(\"rounds used:\", result[\"rounds\"])\nprint(\"reason:\", result[\"reason\"])",
      "tip": "The run uses 8 rounds and the reason is score stopped falling. The limit was 30, but the run stopped early when neither half step lowered the score at weight 4.0.",
      "output": "rounds used: 8\nreason: score stopped falling\n"
    },
    "task": "Use {{v:main_dips}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:main_dives}} = {{n:7}}. Define {{v:score}} and {{v:stepped_run}}, call: {{fn:stepped_run}}({{v:main_dips}}, {{n:0.0}}, {{n:7}}, {{n:0.5}}, {{n:30}}), and print the rounds used and the stop reason. Print: {{out:rounds used: 6\\nreason: score stopped falling}}",
    "expected": "rounds used: 6\nreason: score stopped falling",
    "hint": "The run uses six rounds and stops because the score stopped falling, well before the limit of 30.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_dips = \[)(?=[^]*main_dives = 7)(?=[^]*result = stepped_run\(main_dips, 0\.0, 7, 0\.5, 30\))(?=[^]*print\("rounds used:", result\["rounds"\]\))(?=[^]*print\("reason:", result\["reason"\]\))/,
      "message": "Print the rounds used and the stop reason from the project run.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "best weight in a dict",
    "ref": {
      "title": "best weight in a dict",
      "text": "Keep the best weight from the run in a dict with the intercept. Make best_model = {\"w\": result[\"w\"], \"b\": 7}.",
      "code": "best_model = {\"w\": result[\"w\"], \"b\": 7}\nprint(\"best model:\", best_model)\nprint(\"best weight:\", best_model[\"w\"])",
      "line": "Keep the best weight from the run in a dict with the intercept"
    },
    "lesson": {
      "lead": "Keep the best weight from the run in a dict with the intercept. Make best_model = {\"w\": result[\"w\"], \"b\": 7}. Print the dict and print the weight through its key. A dict with named keys makes it clear which weight and intercept belong to the model.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score and stepped_run, then call result = stepped_run(rows, 0.0, 7, 0.5, 30).",
        "Set best_model = {\"w\": result[\"w\"], \"b\": 7}.",
        "Print best model and best weight from best_model[\"w\"]."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, w, b):\n    top_shelves = 0\n    for top_tiers, top_layers in rows:\n        gap = top_layers - (w * top_tiers + b)\n        top_shelves += gap * gap\n    return top_shelves / len(rows)\ndef stepped_run(rows, top_levels, b, step, limit):\n    w = top_levels\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, w, b)\n        up_score = score(rows, w + step, b)\n        down_score = score(rows, w - step, b)\n        if up_score <= down_score:\n            best_w = w + step\n            best_score = up_score\n        else:\n            best_w = w - step\n            best_score = down_score\n        if best_score < current:\n            w = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": w, \"score\": score(rows, w, b), \"rounds\": rounds, \"reason\": reason}\nresult = stepped_run(rows, 0.0, 5, 0.5, 30)\nbest_model = {\"w\": result[\"w\"], \"b\": 5}\nprint(\"best model:\", best_model)\nprint(\"best weight:\", best_model[\"w\"])",
      "tip": "The best model is {'w': 4.0, 'b': 5} and the best weight is 4.0. The dict holds both numbers needed to make a guess: the weight and the fixed intercept.",
      "output": "best model: {'w': 4.0, 'b': 5}\nbest weight: 4.0\n"
    },
    "task": "Use {{v:main_slides}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:main_glides}} = {{n:7}}. Define {{v:score}} and {{v:stepped_run}}, call: {{fn:stepped_run}}({{v:main_slides}}, {{n:0.0}}, {{n:7}}, {{n:0.5}}, {{n:30}}), and build {{v:best_model}} = {{{s:\"w\"}}: {{v:main_coasts}}[{{s:\"w\"}}], {{s:\"b\"}}: {{n:7}}}. Print the best model and the best weight. Print: {{out:best model: {'w': 3.0, 'b': 7}\\nbest weight: 3.0}}",
    "expected": "best model: {'w': 3.0, 'b': 7}\nbest weight: 3.0",
    "hint": "The best model dict is weight 3.0 and intercept 7. Print the dict and then the weight alone.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_slides = \[)(?=[^]*main_glides = 7)(?=[^]*main_coasts = stepped_run\(main_slides, 0\.0, 7, 0\.5, 30\))(?=[^]*best_model = \{"w": main_coasts\["w"\], "b": 7\})(?=[^]*print\("best model:", best_model\))(?=[^]*print\("best weight:", best_model\["w"\]\))/,
      "message": "Store the best project weight and intercept in a dict and print them.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "three new x guesses",
    "ref": {
      "title": "three predictions from dict",
      "text": "Use the best weight and intercept in the dict to guess y for three new x values. For each x, compute guess = best_model[\"w\"] * x + best_model[\"b\"].",
      "code": "for x in new_x:\n    guess = best_model[\"w\"] * x + best_model[\"b\"]\n    print(x, round(guess, 3))",
      "line": "Use the best weight and intercept in the dict to guess y for three new x values"
    },
    "lesson": {
      "lead": "Use the best weight and intercept in the dict to guess y for three new x values. For each x, compute guess = best_model[\"w\"] * x + best_model[\"b\"]. Print an aligned table with x and guess, then print how many rows were predicted. These guesses are predictions for rows that were not in the table.",
      "steps": [
        "Set best_model = {\"w\": 3.0, \"b\": 7} and new_x = [4.0, 8.5, 11.0].",
        "Print an aligned header x then guess.",
        "Loop over x in new_x, compute guess = best_model[\"w\"] * x + best_model[\"b\"], and print x and round(guess, 3).",
        "Print rows predicted with len(new_x)."
      ],
      "code": "best_model = {\"w\": 4.0, \"b\": 5}\nnew_x = [5.0, 7.5, 10.0]\nprint(\"x\".ljust(8) + \"guess\".rjust(8))\nfor x in new_x:\n    guess = best_model[\"w\"] * x + best_model[\"b\"]\n    print(str(x).ljust(8) + str(round(guess, 3)).rjust(8))\nprint(\"rows predicted:\", len(new_x))",
      "tip": "The guesses are 4.0 * 5.0 + 5 = 25.0, 4.0 * 7.5 + 5 = 35.0, and 4.0 * 10.0 + 5 = 45.0. The table has three rows, so rows predicted is 3.",
      "output": "x          guess\n5.0         25.0\n7.5         35.0\n10.0        45.0\nrows predicted: 3\n"
    },
    "task": "Set {{v:best_model}} to a dictionary with your own weight {{s:\"w\"}} and intercept {{s:\"b\"}}. Set {{v:new_x}} to three x values of your choice. Print an aligned table with the header {{s:\"x\"}} and {{s:\"guess\"}} using {{fn:ljust}} and {{fn:rjust}} widths of {{n:8}}, one row per x with the guess rounded to {{n:3}} decimals. Then print the number of rows predicted. Pick your own model and x values and print your own lines.",
    "expected": "",
    "hint": "Write best_model with your own w and b and new_x with three numbers, then print the header and each row with ljust(8) and rjust(8).",
    "intro": "Pick your own model and x values, then print an aligned guess table.",
    "open": true
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "ten rows stepped report",
    "intro": "Fit a line by stepped descent on ten rows and print the report with three guesses.",
    "task": "Use {{v:rows}} = [(2, 12), (3, 16), (4, 20), (5, 24), (6, 28), (7, 32), (8, 36), (9, 40), (10, 44), (11, 48)] with {{v:b}} = 4. Define {{fn:score}}({{v:rows}}, {{v:w}}, {{v:b}}) as the mean squared gap from {{v:w}} * x + {{v:b}}. Define {{fn:stepped_run}}({{v:rows}}, {{v:start}}, {{v:b}}, {{v:step}}, {{v:limit}}) to try {{v:w}} plus and minus {{v:step}} each round, move only when the best score falls, and return a dict with {{v:w}}, {{v:score}}, {{v:rounds}} and {{v:reason}}. Call {{fn:stepped_run}}({{v:rows}}, 0.0, 4, 0.5, 25). Print the row count, start and end scores rounded to 3 decimals, rounds, reason, best model dict, an aligned table for {{v:new_x}} = [3.5, 7.0, 10.5], the row count of guesses and the summary line. Print: {{out:rows: 10\\nscore at start: 808.0\\nscore at end: 0.0\\nrounds used: 8\\nreason: score stopped falling\\nbest model: {'w': 4.0, 'b': 4}\\nx guess\\n3.5 18.0\\n7.0 32.0\\n10.5 46.0\\nrows predicted: 3\\nbuilt: score, stepped run, report, best model and guesses.}}.",
    "expected": "rows: 10\nscore at start: 808.0\nscore at end: 0.0\nrounds used: 8\nreason: score stopped falling\nbest model: {'w': 4.0, 'b': 4}\nx guess\n3.5 18.0\n7.0 32.0\n10.5 46.0\nrows predicted: 3\nbuilt: score, stepped run, report, best model and guesses.",
    "require": {
      "re": /(?=[\s\S]*def\s+score\s*\(\s*rows\s*,\s*w\s*,\s*b\s*\)\s*:)(?=[\s\S]*def\s+stepped_run\s*\(\s*rows\s*,\s*start\s*,\s*b\s*,\s*step\s*,\s*limit\s*\)\s*:)(?=[\s\S]*stepped_run\s*\(\s*rows\s*,\s*0\.0\s*,\s*(?:b|4)\s*,\s*0\.5\s*,\s*25\s*\))(?=[\s\S]*print\s*\(\s*["']rows:["'])(?=[\s\S]*print\s*\(\s*["']score at start:["'])(?=[\s\S]*print\s*\(\s*["']score at end:["'])(?=[\s\S]*print\s*\(\s*["']rounds used:["'])(?=[\s\S]*print\s*\(\s*["']reason:["'])(?=[\s\S]*print\s*\(\s*["']best model:["'])(?=[\s\S]*new_x\s*=\s*\[\s*3\.5\s*,\s*7\.0\s*,\s*10\.5\s*\])(?=[\s\S]*print\s*\(\s*["']rows predicted:["'])/,
      "message": "Define score and stepped_run, call stepped_run(rows, 0.0, 4, 0.5, 25), then print the report, table for new_x and row count."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "the project in one report",
    "ref": {
      "title": "project run report",
      "text": "Put all the project pieces into one short report.",
      "code": "print(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(result[\"score\"], 3))",
      "line": "Put all the project pieces into one short report"
    },
    "lesson": {
      "lead": "Put all the project pieces into one short report. Print the row count, the score at the start, the score at the end, the rounds used, the reason it stopped, the best model dict and the list of three new guesses. One report makes the whole run easy to check.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score and stepped_run, then call result = stepped_run(rows, 0.0, 7, 0.5, 30).",
        "Compute start_score, end_score, best_model and new guesses for new_x = [4.0, 8.5, 11.0].",
        "Print rows, score at start, score at end, rounds used, reason, best model and new guesses."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, w, b):\n    top_stages = 0\n    for top_phases, top_laps in rows:\n        gap = top_laps - (w * top_phases + b)\n        top_stages += gap * gap\n    return top_stages / len(rows)\ndef stepped_run(rows, start, b, step, limit):\n    w = start\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, w, b)\n        up_score = score(rows, w + step, b)\n        down_score = score(rows, w - step, b)\n        if up_score <= down_score:\n            best_w = w + step\n            best_score = up_score\n        else:\n            best_w = w - step\n            best_score = down_score\n        if best_score < current:\n            w = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": w, \"score\": score(rows, w, b), \"rounds\": rounds, \"reason\": reason}\nresult = stepped_run(rows, 0.0, 5, 0.5, 30)\nstart_score = score(rows, 0.0, 5)\nbest_model = {\"w\": result[\"w\"], \"b\": 5}\nnew_x = [5.0, 7.5, 10.0]\nnew_guesses = []\nfor top_phases in new_x:\n    new_guesses.append(round(best_model[\"w\"] * top_phases + best_model[\"b\"], 3))\nprint(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(result[\"score\"], 3))\nprint(\"rounds used:\", result[\"rounds\"])\nprint(\"reason:\", result[\"reason\"])\nprint(\"best model:\", best_model)\nprint(\"new guesses:\", new_guesses)",
      "tip": "The report shows 12 rows, a start score of 866.667, an end score of 0.0, 8 rounds, the reason score stopped falling, best model {'w': 4.0, 'b': 5} and new guesses [25.0, 35.0, 45.0].",
      "output": "rows: 12\nscore at start: 866.667\nscore at end: 0.0\nrounds used: 8\nreason: score stopped falling\nbest model: {'w': 4.0, 'b': 5}\nnew guesses: [25.0, 35.0, 45.0]\n"
    },
    "task": "Use {{v:main_drifts}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:main_climbs}} = {{n:7}}. Define {{v:score}} and {{v:stepped_run}}, run: {{fn:stepped_run}}({{v:main_drifts}}, {{n:0.0}}, {{n:7}}, {{n:0.5}}, {{n:30}}), and print the full report shown, including the new guesses for {{v:new_x}} = [{{n:4.0}}, {{n:8.5}}, {{n:11.0}}]. Print: {{out:rows: 12\\nscore at start: 613.5\\nscore at end: 0.0\\nrounds used: 6\\nreason: score stopped falling\\nbest model: {'w': 3.0, 'b': 7}\\nnew guesses: [19.0, 32.5, 40.0]}}",
    "expected": "rows: 12\nscore at start: 613.5\nscore at end: 0.0\nrounds used: 6\nreason: score stopped falling\nbest model: {'w': 3.0, 'b': 7}\nnew guesses: [19.0, 32.5, 40.0]",
    "hint": "The report shows 12 main_drifts, a start score of 613.5, an end score of 0.0 and six rounds. The guesses are 19.0, 32.5 and 40.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_drifts = \[)(?=[^]*main_climbs = 7)(?=[^]*result = stepped_run\(main_drifts, 0\.0, 7, 0\.5, 30\))(?=[^]*print\("rows:", len\(main_drifts\)\))(?=[^]*print\("score at start:", round\(start_score, 3\)\))(?=[^]*print\("score at end:", round\(end_score, 3\)\))(?=[^]*print\("rounds used:", result\["rounds"\]\))(?=[^]*print\("reason:", result\["reason"\]\))(?=[^]*print\("best model:", best_model\))(?=[^]*print\("new guesses:", new_guesses\))/,
      "message": "Print the project run report with scores, rounds, reason, best model and new guesses.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "a round limit stops a run",
    "ref": {
      "title": "round limit cuts a run",
      "text": "A round limit can stop a run before it reaches the low point. Use a tiny step of 0.05 and a limit of 5 on the project. Print the end weight, end score, rounds used and reason. Then compare the end weight with the low weight. The reason is reached round limit, and the run is still far from the low point.",
      "code": "result = stepped_run(rows, 0.0, 5, 0.05, 5)\nprint(\"rounds used:\", result[\"rounds\"])\nprint(\"reason:\", result[\"reason\"])",
      "line": "A round limit can stop a run before it reaches the low point"
    },
    "lesson": {
      "lead": "A round limit can stop a run before it reaches the low point. Use a tiny step of 0.05 and a limit of 5 on the project. Print the end weight, end score, rounds used and reason. Then compare the end weight with the low weight. The reason is reached round limit, and the run is still far from the low point.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score and stepped_run, then call result = stepped_run(rows, 0.0, 7, 0.05, 5).",
        "Print end weight, end score, rounds used and reason.",
        "Print lowest row weight and score, and print whether the run reached the lowest row."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, top_rounds, b):\n    top_turns = 0\n    for top_strides, top_paces in rows:\n        gap = top_paces - (top_rounds * top_strides + b)\n        top_turns += gap * gap\n    return top_turns / len(rows)\ndef stepped_run(rows, top_moves, b, step, limit):\n    top_rounds = top_moves\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, top_rounds, b)\n        up_score = score(rows, top_rounds + step, b)\n        down_score = score(rows, top_rounds - step, b)\n        if up_score <= down_score:\n            best_w = top_rounds + step\n            best_score = up_score\n        else:\n            best_w = top_rounds - step\n            best_score = down_score\n        if best_score < current:\n            top_rounds = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": top_rounds, \"score\": score(rows, top_rounds, b), \"rounds\": rounds, \"reason\": reason}\nresult = stepped_run(rows, 0.0, 5, 0.05, 5)\nprint(\"end weight:\", round(result[\"w\"], 3))\nprint(\"end score:\", round(result[\"score\"], 3))\nprint(\"rounds used:\", result[\"rounds\"])\nprint(\"reason:\", result[\"reason\"])\nlow_w = 4.0\nlow_s = 0.0\nprint(\"lowest row weight:\", low_w, \"lowest row score:\", low_s)\nprint(\"run reached lowest row:\", round(result[\"w\"], 3) == low_w and round(result[\"score\"], 3) == low_s)",
      "tip": "After five rounds of 0.05 the weight is 0.25 and the score is 761.719. The run used 5 rounds and stopped with reached round limit. The lowest row is weight 4.0 with score 0.0, so run reached lowest row is False.",
      "output": "end weight: 0.25\nend score: 761.719\nrounds used: 5\nreason: reached round limit\nlowest row weight: 4.0 lowest row score: 0.0\nrun reached lowest row: False\n"
    },
    "task": "Use {{v:main_ramps}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:main_hills}} = {{n:7}}. Define {{v:score}} and {{v:stepped_run}}, call: {{fn:stepped_run}}({{v:main_ramps}}, {{n:0.0}}, {{n:7}}, {{n:0.05}}, {{n:5}}), and print the end weight, end score, rounds and reason. Compare with {{v:low_w}} = {{n:3.0}} and {{v:low_s}} = {{n:0.0}} and print whether the run reached the lowest row. Print: {{out:end weight: 0.25\\nend score: 515.51\\nrounds used: 5\\nreason: reached round limit\\nlowest row weight: 3.0 lowest row score: 0.0\\nrun reached lowest row: false}}",
    "expected": "end weight: 0.25\nend score: 515.51\nrounds used: 5\nreason: reached round limit\nlowest row weight: 3.0 lowest row score: 0.0\nrun reached lowest row: false",
    "hint": "After five small rounds the weight is only 0.25 and the score is 515.51. The round limit stopped the run before weight 3.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_ramps = \[)(?=[^]*main_hills = 7)(?=[^]*result = stepped_run\(main_ramps, 0\.0, 7, 0\.05, 5\))(?=[^]*print\("end weight:", round\(result\["w"\], 3\)\))(?=[^]*print\("end score:", round\(result\["score"\], 3\)\))(?=[^]*print\("rounds used:", result\["rounds"\]\))(?=[^]*print\("reason:", result\["reason"\]\))(?=[^]*print\("lowest row weight:", low_w, "lowest row score:", low_s\))(?=[^]*print\("run reached lowest row:", round\(result\["w"\], 3\) == low_w and round\(result\["score"\], 3\) == low_s\))/,
      "message": "Show how a round limit stops the project run before it reaches the low row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "a bigger step reaches sooner",
    "ref": {
      "title": "bigger step, fewer rounds",
      "text": "Compare step 0.25 with step 0.5 on the project, both with limit 30. Print the step, end weight, end score and rounds used for each. Both runs reach the same low weight and score, but the bigger step takes fewer rounds. The score still falls to the same low point.",
      "code": "for step in [0.25, 0.5]:\n    result = stepped_run(rows, 0.0, 7, step, 30)\n    print(step, result[\"w\"], result[\"score\"], result[\"rounds\"])",
      "line": "Compare step 0.25 with step 0.5 on the project, both with limit 30"
    },
    "lesson": {
      "lead": "Compare step 0.25 with step 0.5 on the project, both with limit 30. Print the step, end weight, end score and rounds used for each. Both runs reach the same low weight and score, but the bigger step takes fewer rounds. The score still falls to the same low point.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score and stepped_run.",
        "Loop for step in [0.25, 0.5]: call result = stepped_run(rows, 0.0, 7, step, 30), append result and print step, end weight, end score and rounds used.",
        "Print whether the two end weights are the same."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, top_shifts, b):\n    top_nudges = 0\n    for top_tweaks, top_drops in rows:\n        gap = top_drops - (top_shifts * top_tweaks + b)\n        top_nudges += gap * gap\n    return top_nudges / len(rows)\ndef stepped_run(rows, top_falls, b, step, limit):\n    top_shifts = top_falls\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, top_shifts, b)\n        up_score = score(rows, top_shifts + step, b)\n        down_score = score(rows, top_shifts - step, b)\n        if up_score <= down_score:\n            best_w = top_shifts + step\n            best_score = up_score\n        else:\n            best_w = top_shifts - step\n            best_score = down_score\n        if best_score < current:\n            top_shifts = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": top_shifts, \"score\": score(rows, top_shifts, b), \"rounds\": rounds, \"reason\": reason}\ntop_dips = []\nfor step in [0.25, 0.5]:\n    result = stepped_run(rows, 0.0, 5, step, 30)\n    top_dips.append(result)\n    print(\"step:\", step, \"end weight:\", round(result[\"w\"], 3), \"end score:\", round(result[\"score\"], 3), \"rounds used:\", result[\"rounds\"])\nprint(\"same low weight:\", top_dips[0][\"w\"] == top_dips[1][\"w\"])",
      "tip": "Step 0.25 ends at weight 4.0 with score 0.0 after 16 rounds. Step 0.5 ends at weight 4.0 with score 0.0 after 8 rounds. Both reach the same low weight, so same low weight is True.",
      "output": "step: 0.25 end weight: 4.0 end score: 0.0 rounds used: 16\nstep: 0.5 end weight: 4.0 end score: 0.0 rounds used: 8\nsame low weight: True\n"
    },
    "task": "Use {{v:main_ridges}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:main_valleys}} = {{n:7}}. Define {{v:score}} and {{v:stepped_run}}. Loop over {{v:step}} {{v:in}} [{{n:0.25}}, {{n:0.5}}] and run from {{n:0.0}} for thirty rounds, and print the step, end weight, end score and rounds used. Then print whether both runs share the same low weight. Print: {{out:step: 0.25 end weight: 3.0 end score: 0.0 rounds used: 12\\nstep: 0.5 end weight: 3.0 end score: 0.0 rounds used: 6\\nsame low weight: true}}",
    "expected": "step: 0.25 end weight: 3.0 end score: 0.0 rounds used: 12\nstep: 0.5 end weight: 3.0 end score: 0.0 rounds used: 6\nsame low weight: true",
    "hint": "Step 0.25 takes twelve rounds and step 0.5 takes six. Both reach weight 3.0 with score 0.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_ridges = \[)(?=[^]*main_valleys = 7)(?=[^]*results = \[\])(?=[^]*for step in \[0\.25, 0\.5\]:)(?=[^]*result = stepped_run\(main_ridges, 0\.0, 7, step, 30\))(?=[^]*results\.append\(result\))(?=[^]*print\("step:", step, "end weight:", round\(result\["w"\], 3\), "end score:", round\(result\["score"\], 3\), "rounds used:", result\["rounds"\]\))(?=[^]*print\("same low weight:", results\[0\]\["w"\] == results\[1\]\["w"\]\))/,
      "message": "Compare two step sizes on the project and show that both reach the same low weight.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "a big step on the project",
    "ref": {
      "title": "big step on the project",
      "text": "Use a step of 9 on the project and always move to the better of weight plus step and weight minus step, even when the score rises. The weight jumps between 0.0 and 9.0. The scores alternate between 866.667 and 1354.167 and never settle. The plain reason is that the step is wider than the distance to the low weight.",
      "code": "if score(rows, w + step, b) <= score(rows, w - step, b):\n    w = w + step\nelse:\n    w = w - step",
      "line": "Use a step of 9 on the project and always move to the better of weight plus step and weight minus step, even when the score rises"
    },
    "lesson": {
      "lead": "Use a step of 9 on the project and always move to the better of weight plus step and weight minus step, even when the score rises. The weight jumps between 0.0 and 9.0. The scores alternate between 866.667 and 1354.167 and never settle. The plain reason is that the step is wider than the distance to the low weight.",
      "steps": [
        "Use the twelve project rows and set b = 7, w = 0.0 and step = 7.0.",
        "Define score(rows, w, b).",
        "Print an aligned header round, weight and score.",
        "Loop for round_no in range(1, 7): always move to the better side of w + step and w - step, print the round, weight and score, then print the plain reason and score settles: False."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, w, b):\n    top_slides = 0\n    for top_glides, top_coasts in rows:\n        gap = top_coasts - (w * top_glides + b)\n        top_slides += gap * gap\n    return top_slides / len(rows)\nb = 5\nw = 0.0\nstep = 9.0\nprint(\"round\".ljust(8) + \"weight\".rjust(8) + \"score\".rjust(10))\nfor round_no in range(1, 7):\n    up_score = score(rows, w + step, b)\n    down_score = score(rows, w - step, b)\n    if up_score <= down_score:\n        w = w + step\n    else:\n        w = w - step\n    print(str(round_no).ljust(8) + str(w).rjust(8) + str(round(score(rows, w, b), 3)).rjust(10))\nprint(\"the step is wider than the distance to the low weight\")\nprint(\"score settles: False\")",
      "tip": "The weight alternates between 9.0 with score 1354.167 and 0.0 with score 866.667. The step 9.0 is wider than the distance to the low weight 4.0, so each round jumps over it and the score never settles.",
      "output": "round     weight     score\n1            9.0  1354.167\n2            0.0   866.667\n3            9.0  1354.167\n4            0.0   866.667\n5            9.0  1354.167\n6            0.0   866.667\nthe step is wider than the distance to the low weight\nscore settles: False\n"
    },
    "task": "Use {{v:main_basins}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:raw_stairs}} = {{n:7}}, {{v:raw_rungs}} = {{n:0.0}} and {{v:step}} = {{n:7.0}}. Define: {{fn:score}}({{v:main_basins}}, {{v:raw_rungs}}, {{v:raw_stairs}}), print an aligned table header, and loop: {{v:for}} {{v:round_no}} {{v:in}} {{fn:range}}({{n:1}}, {{n:7}}). Always move to the better side of {{v:raw_rungs}} + {{n:7}} and {{v:raw_rungs}} - {{n:7}}, even when the score rises, and print each round. Then print the two closing lines shown. Print: {{out:round weight score\\n1 7.0 1090.667\\n2 0.0 613.5\\n3 7.0 1090.667\\n4 0.0 613.5\\n5 7.0 1090.667\\n6 0.0 613.5\\nthe step is wider than the distance to the low weight\\nscore settles: false}}",
    "expected": "round weight score\n1 7.0 1090.667\n2 0.0 613.5\n3 7.0 1090.667\n4 0.0 613.5\n5 7.0 1090.667\n6 0.0 613.5\nthe step is wider than the distance to the low weight\nscore settles: false",
    "hint": "The weight alternates between 7.0 with score 1090.667 and 0.0 with score 613.5. The step is too wide to settle.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*main_basins = \[)(?=[^]*raw_stairs = 7)(?=[^]*raw_rungs = 0\.0)(?=[^]*step = 7\.0)(?=[^]*for round_no in range\(1, 7\):)(?=[^]*up_score = score\(main_basins, raw_rungs \+ step, raw_stairs\))(?=[^]*down_score = score\(main_basins, raw_rungs - step, raw_stairs\))(?=[^]*print\("the step is wider than the distance to the low weight"\))(?=[^]*print\("score settles: False"\))/,
      "message": "Run a too-big step on the project and show that the score never settles.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "two starts, one low weight",
    "ref": {
      "title": "same low from two starts",
      "text": "Start the project run at weight 0.0 and then at weight 6.0, using the same step 0.5 and limit 30. Print the start, end weight, end score and rounds used for each. Both runs reach the same low weight and score, but the closer start needs fewer rounds.",
      "code": "for start in [0.0, 6.0]:\n    result = stepped_run(rows, start, 5, 0.5, 30)\n    print(start, result[\"w\"], result[\"score\"], result[\"rounds\"])",
      "line": "Start the project run at weight 0.0 and then at weight 6.0, using the same step 0.5 and limit 30"
    },
    "lesson": {
      "lead": "Start the project run at weight 0.0 and then at weight 6.0, using the same step 0.5 and limit 30. Print the start, end weight, end score and rounds used for each. Both runs reach the same low weight and score, but the closer start needs fewer rounds.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score and stepped_run.",
        "Loop for start in [0.0, 7.0]: call result = stepped_run(rows, start, 7, 0.5, 30), append it to results and print start, end weight, end score and rounds used.",
        "Print whether both end weights are the same."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, top_drifts, b):\n    top_climbs = 0\n    for top_ramps, top_hills in rows:\n        gap = top_hills - (top_drifts * top_ramps + b)\n        top_climbs += gap * gap\n    return top_climbs / len(rows)\ndef stepped_run(rows, start, b, step, limit):\n    top_drifts = start\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, top_drifts, b)\n        up_score = score(rows, top_drifts + step, b)\n        down_score = score(rows, top_drifts - step, b)\n        if up_score <= down_score:\n            best_w = top_drifts + step\n            best_score = up_score\n        else:\n            best_w = top_drifts - step\n            best_score = down_score\n        if best_score < current:\n            top_drifts = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": top_drifts, \"score\": score(rows, top_drifts, b), \"rounds\": rounds, \"reason\": reason}\nresults = []\nfor start in [0.0, 6.0]:\n    result = stepped_run(rows, start, 5, 0.5, 30)\n    results.append(result)\n    print(\"start:\", start, \"end weight:\", round(result[\"w\"], 3), \"end score:\", round(result[\"score\"], 3), \"rounds used:\", result[\"rounds\"])\nprint(\"same low weight:\", results[0][\"w\"] == results[1][\"w\"])",
      "tip": "Start 0.0 ends at weight 4.0 with score 0.0 after 8 rounds. Start 6.0 ends at weight 4.0 with score 0.0 after 4 rounds. Both reach the same low weight, so same low weight is True.",
      "output": "start: 0.0 end weight: 4.0 end score: 0.0 rounds used: 8\nstart: 6.0 end weight: 4.0 end score: 0.0 rounds used: 4\nsame low weight: True\n"
    },
    "task": "Use {{v:raw_ledges}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:raw_shelves}} = {{n:7}}. Define {{v:score}} and {{v:stepped_run}}. Loop over {{v:start}} {{v:in}} [{{n:0.0}}, {{n:7.0}}], run: {{fn:stepped_run}}({{v:raw_ledges}}, {{v:start}}, {{n:7}}, {{n:0.5}}, {{n:30}}), and print the start, end weight, end score and rounds used. Then print whether both runs share the same low weight. Print: {{out:start: 0.0 end weight: 3.0 end score: 0.0 rounds used: 6\\nstart: 7.0 end weight: 3.0 end score: 0.0 rounds used: 8\\nsame low weight: true}}",
    "expected": "start: 0.0 end weight: 3.0 end score: 0.0 rounds used: 6\nstart: 7.0 end weight: 3.0 end score: 0.0 rounds used: 8\nsame low weight: true",
    "hint": "Start 0.0 takes six rounds and start 7.0 takes eight. Both finish at weight 3.0 with score 0.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*raw_ledges = \[)(?=[^]*raw_shelves = 7)(?=[^]*results = \[\])(?=[^]*for start in \[0\.0, 7\.0\]:)(?=[^]*result = stepped_run\(raw_ledges, start, 7, 0\.5, 30\))(?=[^]*results\.append\(result\))(?=[^]*print\("start:", start, "end weight:", round\(result\["w"\], 3\), "end score:", round\(result\["score"\], 3\), "rounds used:", result\["rounds"\]\))(?=[^]*print\("same low weight:", results\[0\]\["w"\] == results\[1\]\["w"\]\))/,
      "message": "Run the project from two starts and show that both reach the same low weight.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "nine rows bounce check",
    "intro": "Run a nine-row descent, predict three values and check a too-big step.",
    "task": "Use {{v:rows}} = [(3, 9), (4, 11), (5, 13), (6, 15), (7, 17), (8, 19), (9, 21), (10, 23), (11, 25)] with {{v:b}} = 3. Define {{fn:score}} and {{fn:stepped_run}}. Call {{fn:stepped_run}}({{v:rows}}, 0.0, 3, 0.5, 20). Print the row count, scores rounded to 3 decimals, rounds, reason, best model dict and an aligned table for {{v:new_x}} = [4.0, 7.5, 10.0]. Then check a big step: set {{v:big_step}} = 5.0 and {{v:w}} = 0.0, move to the lower-scoring side of {{v:w}} + {{v:big_step}} and {{v:w}} - {{v:big_step}} for four rounds, and collect each rounded score in {{v:scores}}. Print {{s:\"too-big step bounces:\"}} if the scores repeat every two rounds, {{s:\"score settles:\"}} with whether the normal end score equals the lowest too-big score, and the summary line. Print: {{out:rows: 9\\nscore at start: 222.667\\nscore at end: 0.0\\nrounds used: 4\\nreason: score stopped falling\\nbest model: {'w': 2.0, 'b': 3}\\nx guess\\n4.0 11.0\\n7.5 18.0\\n10.0 23.0\\ntoo-big step scores: [501.0, 222.667, 501.0, 222.667]\\ntoo-big step bounces: true\\nscore settles: false\\nbuilt: score, stepped run and bounce check.}}.",
    "expected": "rows: 9\nscore at start: 222.667\nscore at end: 0.0\nrounds used: 4\nreason: score stopped falling\nbest model: {'w': 2.0, 'b': 3}\nx guess\n4.0 11.0\n7.5 18.0\n10.0 23.0\ntoo-big step scores: [501.0, 222.667, 501.0, 222.667]\ntoo-big step bounces: true\nscore settles: false\nbuilt: score, stepped run and bounce check.",
    "require": {
      "re": /(?=[\s\S]*def\s+score\s*\([^)]*\)\s*:)(?=[\s\S]*def\s+stepped_run\s*\([^)]*\)\s*:)(?=[\s\S]*stepped_run\s*\(\s*rows\s*,\s*0\.0\s*,\s*(?:b|3)\s*,\s*0\.5\s*,\s*20\s*\))(?=[\s\S]*new_x\s*=\s*\[\s*4\.0\s*,\s*7\.5\s*,\s*10\.0\s*\])(?=[\s\S]*big_step\s*=\s*5\.0)(?=[\s\S]*range\s*\(\s*1\s*,\s*5\s*\))(?=[\s\S]*print\s*\(\s*["']too-big step scores:["'])(?=[\s\S]*print\s*\(\s*["']too-big step bounces:["'])(?=[\s\S]*print\s*\(\s*["']score settles:["'])/,
      "message": "Run stepped_run on nine rows, print the report and table, then loop four big-step rounds and print the bounce and settle checks."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project hill and the run",
    "ref": {
      "title": "project hill check",
      "text": "Make a small hill table for the project. Print weights 0.0 through 8.0 and their scores, find the lowest row, then run the stepped run from 0.0 and compare its end with that lowest row. The hill table and the run should agree on the low weight and score.",
      "code": "print(\"weight\".ljust(8) + \"score\".rjust(10))\nfor side_tiers in weights:\n    print(str(side_tiers).ljust(8) + str(round(score(rows, side_tiers, b), 3)).rjust(10))\nprint(\"lowest row:\", low_w, \"score:\", round(low_s, 3))",
      "line": "Make a small hill table for the project"
    },
    "lesson": {
      "lead": "Make a small hill table for the project. Print weights 0.0 through 8.0 and their scores, find the lowest row, then run the stepped run from 0.0 and compare its end with that lowest row. The hill table and the run should agree on the low weight and score.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score and stepped_run, set weights = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0] and print the weight and score table, tracking the lowest row.",
        "Print lowest row, weight and score, then call result = stepped_run(rows, 0.0, 7, 0.5, 30).",
        "Print run end weight and score, and print run reached lowest row as True or False."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, top_valleys, b):\n    top_basins = 0\n    for side_stairs, side_rungs in rows:\n        gap = side_rungs - (top_valleys * side_stairs + b)\n        top_basins += gap * gap\n    return top_basins / len(rows)\ndef stepped_run(rows, side_ledges, b, step, limit):\n    top_valleys = side_ledges\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, top_valleys, b)\n        up_score = score(rows, top_valleys + step, b)\n        down_score = score(rows, top_valleys - step, b)\n        if up_score <= down_score:\n            best_w = top_valleys + step\n            best_score = up_score\n        else:\n            best_w = top_valleys - step\n            best_score = down_score\n        if best_score < current:\n            top_valleys = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": top_valleys, \"score\": score(rows, top_valleys, b), \"rounds\": rounds, \"reason\": reason}\nb = 5\nweights = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]\nprint(\"weight\".ljust(8) + \"score\".rjust(10))\nlow_w = weights[0]\nlow_s = score(rows, low_w, b)\nfor top_valleys in weights:\n    side_shelves = score(rows, top_valleys, b)\n    print(str(top_valleys).ljust(8) + str(round(side_shelves, 3)).rjust(10))\n    if side_shelves < low_s:\n        low_w = top_valleys\n        low_s = side_shelves\nprint(\"lowest row:\", low_w, \"score:\", round(low_s, 3))\nresult = stepped_run(rows, 0.0, 5, 0.5, 30)\nprint(\"run end weight:\", round(result[\"w\"], 3), \"run end score:\", round(result[\"score\"], 3))\nprint(\"run reached lowest row:\", low_w == round(result[\"w\"], 3) and round(low_s, 3) == round(result[\"score\"], 3))",
      "tip": "The lowest row is weight 4.0 with score 0.0. The run ends at weight 4.0 with score 0.0, so run reached lowest row is True. The hill table shows the shape, and the stepped run lands on its lowest row.",
      "output": "weight       score\n0.0        866.667\n1.0          487.5\n2.0        216.667\n3.0         54.167\n4.0            0.0\n5.0         54.167\n6.0        216.667\n7.0          487.5\n8.0        866.667\nlowest row: 4.0 score: 0.0\nrun end weight: 4.0 run end score: 0.0\nrun reached lowest row: True\n"
    },
    "task": "Use {{v:raw_tiers}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:raw_layers}} = {{n:7}} and {{v:weights}} = [{{n:0.0}}, {{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}]. Define {{v:score}} and {{v:stepped_run}}. Print the weight and score table, track the lowest row, run: {{fn:stepped_run}}({{v:raw_tiers}}, {{n:0.0}}, {{n:7}}, {{n:0.5}}, {{n:30}}), and print whether the run reached the lowest row. Print: {{out:weight score\\n0.0 613.5\\n1.0 272.667\\n2.0 68.167\\n3.0 0.0\\n4.0 68.167\\n5.0 272.667\\n6.0 613.5\\n7.0 1090.667\\nlowest row: 3.0 score: 0.0\\nrun end weight: 3.0 run end score: 0.0\\nrun reached lowest row: true}}",
    "expected": "weight score\n0.0 613.5\n1.0 272.667\n2.0 68.167\n3.0 0.0\n4.0 68.167\n5.0 272.667\n6.0 613.5\n7.0 1090.667\nlowest row: 3.0 score: 0.0\nrun end weight: 3.0 run end score: 0.0\nrun reached lowest row: true",
    "hint": "The lowest row is weight 3.0 with score 0.0. The run ends at weight 3.0 with score 0.0 too.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*raw_tiers = \[)(?=[^]*raw_layers = 7)(?=[^]*weights = \[0\.0, 1\.0, 2\.0, 3\.0, 4\.0, 5\.0, 6\.0, 7\.0\])(?=[^]*for w in weights:)(?=[^]*if s < low_s:)(?=[^]*print\("lowest row:", low_w, "score:", round\(low_s, 3\)\))(?=[^]*result = stepped_run\(raw_tiers, 0\.0, 7, 0\.5, 30\))(?=[^]*print\("run end weight:", round\(result\["w"\], 3\), "run end score:", round\(result\["score"\], 3\)\))(?=[^]*print\("run reached lowest row:", low_w == round\(result\["w"\], 3\) and round\(low_s, 3\) == round\(result\["score"\], 3\)\))/,
      "message": "Check that the project hill table's lowest row matches the stepped run end.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "new x rows in a table",
    "ref": {
      "title": "three new rows table",
      "text": "Take the best model dict and use it to guess y for three new x values. Print an aligned table with x and guess, then print how many rows were shown.",
      "code": "print(\"x\".ljust(8) + \"guess\".rjust(8))\nfor x in new_x:\n    guess = best_model[\"w\"] * x + best_model[\"b\"]\n    print(str(x).ljust(8) + str(round(guess, 3)).rjust(8))\nprint(\"rows shown:\", len(new_x))",
      "line": "Take the best model dict and use it to guess y for three new x values"
    },
    "lesson": {
      "lead": "Take the best model dict and use it to guess y for three new x values. Print an aligned table with x and guess, then print how many rows were shown. This is the same prediction step as before, shown as a table that is easy to copy into a report.",
      "steps": [
        "Set best_model = {\"w\": 3.0, \"b\": 7} and new_x = [4.0, 8.5, 11.0].",
        "Print an aligned header with x and guess.",
        "Loop over x in new_x and print x with round(guess, 3), where guess = best_model[\"w\"] * x + best_model[\"b\"].",
        "Print rows shown with len(new_x)."
      ],
      "code": "best_model = {\"w\": 4.0, \"b\": 5}\nnew_x = [5.0, 7.5, 10.0]\nprint(\"x\".ljust(8) + \"guess\".rjust(8))\nfor x in new_x:\n    guess = best_model[\"w\"] * x + best_model[\"b\"]\n    print(str(x).ljust(8) + str(round(guess, 3)).rjust(8))\nprint(\"rows shown:\", len(new_x))",
      "tip": "The table shows x = 5.0, 7.5 and 10.0 with guesses 25.0, 35.0 and 45.0. The row count is 3. The dict is all the predict step needs: one weight and one intercept.",
      "output": "x          guess\n5.0         25.0\n7.5         35.0\n10.0        45.0\nrows shown: 3\n"
    },
    "task": "Set {{v:best_model}} = {{{s:\"w\"}}: {{n:3.0}}, {{s:\"b\"}}: {{n:7}}} and {{v:new_x}} = [{{n:4.0}}, {{n:8.5}}, {{n:11.0}}]. Print an aligned x and guess table using {{v:best_model}}, then print the number of rows shown. Print: {{out:x guess\\n4.0 19.0\\n8.5 32.5\\n11.0 40.0\\nrows shown: 3}}",
    "expected": "x guess\n4.0 19.0\n8.5 32.5\n11.0 40.0\nrows shown: 3",
    "hint": "The guesses for 4.0, 8.5 and 11.0 are 19.0, 32.5 and 40.0. The row count is three.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*best_model = \{"w": 3\.0, "b": 7\})(?=[^]*new_x = \[4\.0, 8\.5, 11\.0\])(?=[^]*print\("x"\.ljust\(8\) \+ "guess"\.rjust\(8\)\))(?=[^]*for x in new_x:)(?=[^]*guess = best_model\["w"\] \* x \+ best_model\["b"\])(?=[^]*print\(str\(x\)\.ljust\(8\) \+ str\(round\(guess, 3\)\)\.rjust\(8\)\))(?=[^]*print\("rows shown:", len\(new_x\)\))/,
      "message": "Print three new project predictions as an aligned table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project final report",
    "ref": {
      "title": "final project checks",
      "text": "Print the final project report and the checks.",
      "code": "checks_passed = end_score < start_score and result[\"rounds\"] > 0 and result[\"reason\"] == \"score stopped falling\" and len(new_x) == 3\nprint(\"checks passed:\", checks_passed)",
      "line": "Print the final project report and the checks"
    },
    "lesson": {
      "lead": "Print the final project report and the checks. Include the rows, the start and end score, the rounds used, the stop reason, the best model dict, the aligned three predictions, the lower after check and the checks passed line. The checks confirm that the score fell, the run used at least one round, the stop reason is clear and three rows were guessed.",
      "steps": [
        "Use the twelve project rows and set b = 7.",
        "Define score and stepped_run, call result = stepped_run(rows, 0.0, 7, 0.5, 30), compute start_score, best_model and new_x = [4.0, 8.5, 11.0].",
        "Print rows, score at start, score at end, rounds used, reason, best model and the aligned x and guess table for new_x.",
        "Print rows guessed, lower after and checks passed with end_score < start_score, result[\"rounds\"] > 0, result[\"reason\"] == \"score stopped falling\" and len(new_x) == 3."
      ],
      "code": "rows = [\n    (1, 9),\n    (2, 13),\n    (3, 17),\n    (4, 21),\n    (5, 25),\n    (6, 29),\n    (7, 33),\n    (8, 37),\n    (9, 41),\n    (10, 45),\n    (11, 49),\n    (12, 53),\n]\ndef score(rows, w, b):\n    side_layers = 0\n    for x, side_levels in rows:\n        gap = side_levels - (w * x + b)\n        side_layers += gap * gap\n    return side_layers / len(rows)\ndef stepped_run(rows, start, b, step, limit):\n    w = start\n    rounds = 0\n    reason = \"reached round limit\"\n    for round_no in range(limit):\n        current = score(rows, w, b)\n        up_score = score(rows, w + step, b)\n        down_score = score(rows, w - step, b)\n        if up_score <= down_score:\n            best_w = w + step\n            best_score = up_score\n        else:\n            best_w = w - step\n            best_score = down_score\n        if best_score < current:\n            w = best_w\n            rounds += 1\n        else:\n            reason = \"score stopped falling\"\n            break\n    return {\"w\": w, \"score\": score(rows, w, b), \"rounds\": rounds, \"reason\": reason}\nresult = stepped_run(rows, 0.0, 5, 0.5, 30)\nstart_score = score(rows, 0.0, 5)\nend_score = result[\"score\"]\nbest_model = {\"w\": result[\"w\"], \"b\": 5}\nnew_x = [5.0, 7.5, 10.0]\nprint(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"rounds used:\", result[\"rounds\"])\nprint(\"reason:\", result[\"reason\"])\nprint(\"best model:\", best_model)\nprint(\"x\".ljust(8) + \"guess\".rjust(8))\nfor x in new_x:\n    guess = best_model[\"w\"] * x + best_model[\"b\"]\n    print(str(x).ljust(8) + str(round(guess, 3)).rjust(8))\nprint(\"rows guessed:\", len(new_x))\nprint(\"lower after:\", end_score < start_score)\nchecks_passed = end_score < start_score and result[\"rounds\"] > 0 and result[\"reason\"] == \"score stopped falling\" and len(new_x) == 3\nprint(\"checks passed:\", checks_passed)",
      "tip": "The final report has 12 rows, start score 866.667, end score 0.0, 8 rounds, reason score stopped falling and best model {'w': 4.0, 'b': 5}. The aligned guesses are 25.0, 35.0 and 45.0. Rows guessed is 3, lower after is True and checks passed is True.",
      "output": "rows: 12\nscore at start: 866.667\nscore at end: 0.0\nrounds used: 8\nreason: score stopped falling\nbest model: {'w': 4.0, 'b': 5}\nx          guess\n5.0         25.0\n7.5         35.0\n10.0        45.0\nrows guessed: 3\nlower after: True\nchecks passed: True\n"
    },
    "task": "Use {{v:raw_levels}} = [({{n:2}}, {{n:13}}), ({{n:3}}, {{n:16}}), ({{n:4}}, {{n:19}}), ({{n:5}}, {{n:22}}), ({{n:6}}, {{n:25}}), ({{n:7}}, {{n:28}}), ({{n:8}}, {{n:31}}), ({{n:9}}, {{n:34}}), ({{n:10}}, {{n:37}}), ({{n:11}}, {{n:40}}), ({{n:12}}, {{n:43}}), ({{n:13}}, {{n:46}})] with {{v:raw_stages}} = {{n:7}}. Define {{v:score}} and {{v:stepped_run}}, run: {{fn:stepped_run}}({{v:raw_levels}}, {{n:0.0}}, {{n:7}}, {{n:0.5}}, {{n:30}}), and print the full report: scores, rounds, reason, best model, aligned guesses for {{v:new_x}} = [{{n:4.0}}, {{n:8.5}}, {{n:11.0}}] and final checks. Print: {{out:rows: 12\\nscore at start: 613.5\\nscore at end: 0.0\\nrounds used: 6\\nreason: score stopped falling\\nbest model: {'w': 3.0, 'b': 7}\\nx guess\\n4.0 19.0\\n8.5 32.5\\n11.0 40.0\\nrows guessed: 3\\nlower after: true\\nchecks passed: true}}",
    "expected": "rows: 12\nscore at start: 613.5\nscore at end: 0.0\nrounds used: 6\nreason: score stopped falling\nbest model: {'w': 3.0, 'b': 7}\nx guess\n4.0 19.0\n8.5 32.5\n11.0 40.0\nrows guessed: 3\nlower after: true\nchecks passed: true",
    "hint": "The run ends at weight 3.0 with score 0.0 after six rounds. The guesses are 19.0, 32.5 and 40.0 and all checks pass.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*raw_levels = \[)(?=[^]*raw_stages = 7)(?=[^]*result = stepped_run\(raw_levels, 0\.0, 7, 0\.5, 30\))(?=[^]*best_model = \{"w": result\["w"\], "b": 7\})(?=[^]*new_x = \[4\.0, 8\.5, 11\.0\])(?=[^]*print\("rows:", len\(raw_levels\)\))(?=[^]*print\("score at start:", round\(start_score, 3\)\))(?=[^]*print\("score at end:", round\(end_score, 3\)\))(?=[^]*print\("rounds used:", result\["rounds"\]\))(?=[^]*print\("reason:", result\["reason"\]\))(?=[^]*print\("best model:", best_model\))(?=[^]*print\("x"\.ljust\(8\) \+ "guess"\.rjust\(8\)\))(?=[^]*for x in new_x:)(?=[^]*print\("rows guessed:", len\(new_x\)\))(?=[^]*print\("lower after:", end_score < start_score\))(?=[^]*print\("checks passed:", checks_passed\))/,
      "message": "Print the final project report with aligned predictions and checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "slope run exit report",
    "intro": "Fit eight rows, print the descent report, three guesses and final checks.",
    "steps": [
      "Use the twelve fixed exit rows, set b = 2, and define score and stepped_run.",
      "Run result = stepped_run(rows, 0.0, 2, 0.5, 30) and keep best_model = {\"w\": result[\"w\"], \"b\": 2}.",
      "Print the report lines and the aligned guesses for new_x = [3.0, 7.5, 10.0].",
      "Print rows guessed, lower after, checks passed, and end with the closing sentence."
    ],
    "task": "Use {{v:rows}} = [({{n:1}}, {{n:7}}), ({{n:2}}, {{n:12}}), ({{n:3}}, {{n:17}}), ({{n:4}}, {{n:22}}), ({{n:5}}, {{n:27}}), ({{n:6}}, {{n:32}}), ({{n:7}}, {{n:37}}), ({{n:8}}, {{n:42}})] with {{v:b}} = {{n:2}}. Define {{fn:score}} and {{fn:stepped_run}} as before. Call {{fn:stepped_run}}({{v:rows}}, {{n:0.0}}, {{n:2}}, {{n:0.5}}, {{n:30}}). Print the row count, start and end scores rounded to {{n:3}} decimals, rounds used, reason, best model dict, an aligned table for {{v:new_x}} = [{{n:2.0}}, {{n:5.5}}, {{n:9.0}}], the rows guessed, {{s:\"lower after:\"}} with whether the end score is below the start score, {{s:\"checks passed:\"}} with whether the score fell, at least one round ran and every guess is positive, and the summary line. Print: {{out:rows: 8\\nscore at start: 637.5\\nscore at end: 0.0\\nrounds used: 10\\nreason: score stopped falling\\nbest model: {'w': 5.0, 'b': 2}\\nx guess\\n2.0 12.0\\n5.5 29.5\\n9.0 47.0\\nrows guessed: 3\\nlower after: true\\nchecks passed: true\\nbuilt: score, stepped run, report, best model, guesses and checks.}}.",
    "expected": "rows: 8\nscore at start: 637.5\nscore at end: 0.0\nrounds used: 10\nreason: score stopped falling\nbest model: {'w': 5.0, 'b': 2}\nx guess\n2.0 12.0\n5.5 29.5\n9.0 47.0\nrows guessed: 3\nlower after: true\nchecks passed: true\nbuilt: score, stepped run, report, best model, guesses and checks.",
    "require": {
      "re": /(?=[\s\S]*def\s+score\s*\([^)]*\)\s*:)(?=[\s\S]*def\s+stepped_run\s*\([^)]*\)\s*:)(?=[\s\S]*stepped_run\s*\(\s*rows\s*,\s*0\.0\s*,\s*(?:b|2)\s*,\s*0\.5\s*,\s*30\s*\))(?=[\s\S]*new_x\s*=\s*\[\s*2\.0\s*,\s*5\.5\s*,\s*9\.0\s*\])(?=[\s\S]*print\s*\(\s*["']rows guessed:["'])(?=[\s\S]*print\s*\(\s*["']lower after:["'])(?=[\s\S]*print\s*\(\s*["']checks passed:["'])/,
      "message": "Define score and stepped_run, run on eight rows, print the report, aligned guesses and the lower-after and checks-passed lines."
    }
  }
];
