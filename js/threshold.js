// Yes or No From a Number: turning a number into a yes or no guess with a
// cut-off. Fixed hours and passed rows, aligned tables, one guess per row,
// right and wrong counts with accuracy, wrong cut-offs that are too low or
// too high, a loop over every cut-off, the two named mistakes, accuracy on
// a mostly-no set, balanced accuracy by hand, a cut-off on a predicted score
// from a line, and a fifteen-row project.
// 33 lessons, six challenges and the exit last.

export const THRESHOLD_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a number becomes yes or no",
    "ref": {
      "title": "a number becomes yes or no",
      "text": "A line gives a number. A cut-off turns that number into a yes or no.",
      "code": "hours = 5.5\ncutoff = 5\nguess = hours > cutoff\nprint(\"hours:\", hours)\nprint(\"cut-off:\", cutoff)\nprint(\"guess:\", guess)\nprint(\"more than the cut-off says yes\")",
      "line": "A line gives a number"
    },
    "lesson": {
      "lead": "A line gives a number. A cut-off turns that number into a yes or no. If the number is more than the cut-off, the guess is yes. Any other number gives no. Here the number is hours studied and the yes or no answer is passed.",
      "steps": [
        "Set hours = 6.0 and cutoff = 5.",
        "Set guess = hours > cutoff.",
        "Print hours, cut-off, guess, and the plain line about the cut-off."
      ],
      "code": "hours = 5.5\ncutoff = 5\nguess = hours > cutoff\nprint(\"hours:\", hours)\nprint(\"cut-off:\", cutoff)\nprint(\"guess:\", guess)\nprint(\"more than the cut-off says yes\")",
      "tip": "At 5.5 hours the cut-off 5 gives yes, because 5.5 is more than 5. A cut-off is one number that turns any number into a yes or no guess.",
      "output": "hours: 5.5\ncut-off: 5\nguess: True\nmore than the cut-off says yes\n"
    },
    "task": "Set {{v:hours}} to {{n:7.5}}, {{v:cutoff}} to {{n:6}} and {{v:guess}} to {{v:hours}} > {{v:cutoff}}. Print the hours, the cut-off, the guess and the plain line about the cut-off, matching this output exactly: {{out:hours: 7.5\\ncut-off: 6\\nguess: true\\nmore than the cut-off says yes}}",
    "expected": "hours: 7.5\ncut-off: 6\nguess: true\nmore than the cut-off says yes",
    "hint": "7.5 is more than 6, so the guess is True. Print each value on its own line.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*hours = 7\.5)(?=[^]*cutoff = 6)(?=[^]*guess = hours > cutoff)/,
      "message": "Turn one number into yes or no with a cut-off and print the guess.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "twelve hours and passed rows",
    "ref": {
      "title": "twelve hours and passed rows",
      "text": "Here are twelve fixed rows. Each row has hours studied and a passed answer of True or False.",
      "code": "print(\"hours\".ljust(8) + \"passed\".rjust(8))\nfor hours, passed in rows:\n    print(str(hours).ljust(8) + str(passed).rjust(8))\nprint(\"rows:\", len(rows))",
      "line": "Here are twelve fixed rows"
    },
    "lesson": {
      "lead": "Here are twelve fixed rows. Each row has hours studied and a passed answer of True or False. Print the rows as an aligned table so the two columns are easy to read. True means the student passed, and False means the student did not pass.",
      "steps": [
        "Use the twelve fixed rows.",
        "Print the aligned header hours and passed.",
        "Loop over rows and print each aligned row.",
        "Print the row count."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\nprint(\"hours\".ljust(8) + \"passed\".rjust(8))\nfor hours, passed in rows:\n    print(str(hours).ljust(8) + str(passed).rjust(8))\nprint(\"rows:\", len(rows))",
      "tip": "The table has 12 rows. The hours run from 3.5 to 7.0. Five rows are True and seven are False, so the passed answer is a yes or no label.",
      "output": "hours     passed\n3.5        False\n4          False\n4.5        False\n4.5        False\n5          False\n5          False\n5.5        False\n5.5         True\n6           True\n6.5         True\n7           True\n7           True\nrows: 12\n"
    },
    "task": "Use the twelve fixed limit {{v:limit}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})]. Print an aligned table with header {{v:hours}} and {{v:passed}}, one row for each pair, then print the row count. Match this exact output: {{out:hours passed\\n2.5 false\\n3 false\\n3.5 false\\n4 false\\n4 false\\n4.5 false\\n5 true\\n5 true\\n5.5 false\\n6 true\\n6.5 true\\n7 true\\nrows: 12}}",
    "expected": "hours passed\n2.5 false\n3 false\n3.5 false\n4 false\n4 false\n4.5 false\n5 true\n5 true\n5.5 false\n6 true\n6.5 true\n7 true\nrows: 12",
    "hint": "Loop over each pair with for hours, passed in limit, print the padded values, and finish with len(limit).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*limit = \[)(?=[^]*for hours, passed in limit:)(?=[^]*len\(limit\))/,
      "message": "Print the twelve limit as an aligned table with hours and passed columns.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "cut-off five, row by row",
    "ref": {
      "title": "cut-off five, row by row",
      "text": "Take the same twelve rows and set the cut-off to 5. For each row, guess yes when hours is more than 5, and no otherwise.",
      "code": "cutoff = 5\nfor hours, passed in rows:\n    guess = hours > cutoff\n    print(hours, passed, guess)",
      "line": "Take the same twelve rows and set the cut-off to 5"
    },
    "lesson": {
      "lead": "Take the same twelve rows and set the cut-off to 5. For each row, guess yes when hours is more than 5, and no otherwise. Print every row with the actual passed value and the guess. This shows exactly which rows the cut-off gets right.",
      "steps": [
        "Use the twelve fixed rows and set cutoff = 4.",
        "Print the aligned header hours, passed and guess.",
        "Loop over rows, set guess = hours > cutoff, and print the aligned row.",
        "Print the line that more than the cut-off says yes."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\ncutoff = 5\nprint(\"hours\".ljust(8) + \"passed\".rjust(8) + \"guess\".rjust(8))\nfor hours, passed in rows:\n    guess = hours > cutoff\n    print(str(hours).ljust(8) + str(passed).rjust(8) + str(guess).rjust(8))\nprint(\"more than the cut-off says yes\")",
      "tip": "At cut-off 5, hours 3.5 to 5.0 get no and hours 5.5 to 7.0 get yes. Only the noisy row at 5.5 hours is wrong: the guess is yes, but the answer is False.",
      "output": "hours     passed   guess\n3.5        False   False\n4          False   False\n4.5        False   False\n4.5        False   False\n5          False   False\n5          False   False\n5.5        False    True\n5.5         True    True\n6           True    True\n6.5         True    True\n7           True    True\n7           True    True\nmore than the cut-off says yes\n"
    },
    "task": "Use the twelve fixed border {{v:border}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})] and set {{v:cutoff}} to {{n:4.5}}. Print an aligned table with header {{v:hours}}, {{v:passed}} and {{v:guess}}, where each guess is {{v:hours}} > {{v:cutoff}}. End with {{s:\"more than the cut-off says yes\"}}. Match this output exactly: {{out:hours passed guess\\n2.5 false false\\n3 false false\\n3.5 false false\\n4 false false\\n4 false false\\n4.5 false false\\n5 true true\\n5 true true\\n5.5 false true\\n6 true true\\n6.5 true true\\n7 true true\\nmore than the cut-off says yes}}",
    "expected": "hours passed guess\n2.5 false false\n3 false false\n3.5 false false\n4 false false\n4 false false\n4.5 false false\n5 true true\n5 true true\n5.5 false true\n6 true true\n6.5 true true\n7 true true\nmore than the cut-off says yes",
    "hint": "At cut-off 4.5, border with hours 5 or more get True and lower border get False. Print each guess beside its row.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 4\.5)(?=[^]*guess = hours > cutoff)(?=[^]*print\("more than the cut-off says yes"\))/,
      "message": "Print a cut-off of 4.5 and the yes or no guess for every row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "count right and wrong",
    "ref": {
      "title": "count right and wrong",
      "text": "Count the right and wrong guesses with a loop. A guess is right when it equals the passed answer.",
      "code": "right = 0\nwrong = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    else:\n        wrong += 1\nprint(\"accuracy:\", right, \"/\", len(rows), \"=\", round(right / len(rows), 2))",
      "line": "Count the right and wrong guesses with a loop"
    },
    "lesson": {
      "lead": "Count the right and wrong guesses with a loop. A guess is right when it equals the passed answer. Accuracy is the right count over the row count. Print it first as a fraction, then as a percent. Accuracy tells you the share of all rows the cut-off gets right.",
      "steps": [
        "Use the twelve fixed rows and set cutoff = 5.",
        "Loop over rows, set guess = hours > cutoff, and count right and wrong.",
        "Print right and wrong.",
        "Print accuracy as a rounded fraction and as a percent."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\ncutoff = 5\nright = 0\nwrong = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    else:\n        wrong += 1\nprint(\"right:\", right, \"wrong:\", wrong)\nprint(\"accuracy:\", right, \"/\", len(rows), \"=\", round(right / len(rows), 2))\nprint(\"accuracy percent:\", str(round(right / len(rows) * 100, 2)) + \"%\")",
      "tip": "Eleven guesses are right and one is wrong. Accuracy is 11 / 12, which rounds to 0.92, or 91.67%. The single wrong row is the false yes at 5.5 hours.",
      "output": "right: 11 wrong: 1\naccuracy: 11 / 12 = 0.92\naccuracy percent: 91.67%\n"
    },
    "task": "Use the twelve fixed edge {{v:edge}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})] and set {{v:cutoff}} to {{n:4.5}}. Count the right and wrong guesses, then print the counts, the accuracy as a fraction and the accuracy as a percent. Match this exact output: {{out:right: 11 wrong: 1\\naccuracy: 11 / 12 = 0.92\\naccuracy percent: 91.67%}}",
    "expected": "right: 11 wrong: 1\naccuracy: 11 / 12 = 0.92\naccuracy percent: 91.67%",
    "hint": "A guess is right when guess == passed. Accuracy is right divided by the number of edge, both rounded and multiplied by 100.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 4\.5)(?=[^]*if guess == passed:)(?=[^]*wrong \+= 1)(?=[^]*round\(right \/ len\(edge\) \* 100, 2\))/,
      "message": "Count right and wrong guesses with a loop and print accuracy as a fraction and a percent.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "too low, too high, your rows",
    "ref": {
      "title": "too low and too high",
      "text": "A cut-off that is too low says yes to almost everyone. A cut-off that is too high says no to almost everyone.",
      "code": "for cutoff in [3, 7]:\n    right = 0\n    yes_guesses = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess:\n            yes_guesses += 1\n        if guess == passed:\n            right += 1\n    print(\"cut-off:\", cutoff, \"yes guesses:\", yes_guesses, \"right:\", right, \"accuracy:\", str(round(right / len(rows) * 100, 2)) + \"%\")",
      "line": "A cut-off that is too low says yes to almost everyone"
    },
    "lesson": {
      "lead": "A cut-off that is too low says yes to almost everyone. A cut-off that is too high says no to almost everyone. Try cut-off 3 and then cut-off 7 on the same twelve rows. Cut-off 3 says yes to every row, and cut-off 7 says no to every row. Both score poorly for the same reason: they do not separate the two answers.",
      "steps": [
        "Use the twelve fixed rows.",
        "Loop over cutoff 3 and 7. Count yes guesses and right guesses.",
        "Print cut-off, yes guesses, right and accuracy percent for each.",
        "Print the too low and too high lines."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\nfor cutoff in [3, 7]:\n    right = 0\n    yes_guesses = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess:\n            yes_guesses += 1\n        if guess == passed:\n            right += 1\n    print(\"cut-off:\", cutoff, \"yes guesses:\", yes_guesses, \"right:\", right, \"accuracy:\", str(round(right / len(rows) * 100, 2)) + \"%\")\nprint(\"too low says yes to everyone\")\nprint(\"too high says no to everyone\")",
      "tip": "Cut-off 3 says yes 12 times and gets 5 right, for 41.67%. Cut-off 7 says yes 0 times and gets 7 right, for 58.33%. Both fail to separate the passed and failed rows.",
      "output": "cut-off: 3 yes guesses: 12 right: 5 accuracy: 41.67%\ncut-off: 7 yes guesses: 0 right: 7 accuracy: 58.33%\ntoo low says yes to everyone\ntoo high says no to everyone\n"
    },
    "task": "Make your own list {{v:rows}} of at least six (hours, passed) pairs with some passed rows and some failed rows. Loop {{v:cutoff}} over {{n:1}} and {{n:8}}. For each cut-off, count the yes guesses, the right guesses and the accuracy percent, then print the cut-off, the counts and the percent. End with one sentence of your own that says what a cut-off that is too low or too high does.",
    "expected": "",
    "hint": "At cut-off 1 every hours value is above it. At cut-off 8 almost no value is above it. Count yes guesses before right guesses.",
    "intro": "Pick your own small hours-passed table and show what cut-offs 1 and 8 guess.",
    "open": true
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "pick your own cut-off",
    "intro": "No new words. Pick rows and a cut-off, then count right and wrong guesses.",
    "task": "Make your own table {{v:rows}} of at least six (hours, passed) rows with true and false answers. Choose your own {{v:cutoff}}. Print {{s:\"hours passed\"}} then each row, then print {{s:\"cut-off:\"}} and your cut-off, followed by a guessed table with a guess column where a row guesses true when hours is at least the cut-off. Count right and wrong guesses and print them after the labels {{s:\"right:\"}} and {{s:\"wrong:\"}}. Print accuracy as a fraction and a percent after the labels {{s:\"accuracy:\"}} and {{s:\"accuracy percent:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*cutoff\s*=)(?=[\s\S]*for\s+\w+(?:\s*,\s*\w+)?\s+in\s+\w+\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Set a cut-off, loop over your rows to guess and compare, and print the table, right, wrong and accuracy."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "try every cut-off",
    "ref": {
      "title": "try every cut-off",
      "text": "Try every cut-off from 0 to 10 in steps of 0.5. For each cut-off, count the right guesses and print the accuracy. Keep the cut-off with the highest accuracy. This small loop picks the cut-off by hand, without guessing which one is best.",
      "code": "best_cut = 0\nbest_right = -1\nfor step in range(21):\n    cutoff = step * 0.5\n    right = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess == passed:\n            right += 1\n    print(\"cut-off:\", cutoff, \"accuracy:\", str(round(right / len(rows) * 100, 2)) + \"%\")\n    if right > best_right:\n        best_right = right\n        best_cut = cutoff\nprint(\"best cut-off:\", best_cut, \"accuracy:\", str(round(best_right / len(rows) * 100, 2)) + \"%\")",
      "line": "Try every cut-off from 0 to 10 in steps of 0.5"
    },
    "lesson": {
      "lead": "Try every cut-off from 0 to 10 in steps of 0.5. For each cut-off, count the right guesses and print the accuracy. Keep the cut-off with the highest accuracy. This small loop picks the cut-off by hand, without guessing which one is best.",
      "steps": [
        "Use the twelve fixed rows.",
        "Loop step from 0 to 20 and set cutoff = step * 0.5.",
        "Count right guesses with guess = hours > cutoff and print the cut-off and accuracy percent.",
        "Keep the first best cut-off and print it with its accuracy percent."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\nbest_cut = 0\nbest_right = -1\nfor step in range(21):\n    cutoff = step * 0.5\n    right = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess == passed:\n            right += 1\n    print(\"cut-off:\", cutoff, \"accuracy:\", str(round(right / len(rows) * 100, 2)) + \"%\")\n    if right > best_right:\n        best_right = right\n        best_cut = cutoff\nprint(\"best cut-off:\", best_cut, \"accuracy:\", str(round(best_right / len(rows) * 100, 2)) + \"%\")",
      "tip": "The best cut-off is 5.0, with 11 right out of 12, or 91.67%. Cut-off 4.5 scores lower because it says yes to rows at 5.0 hours that did not pass. The loop shows that 5.0 is the best cut-off on this grid.",
      "output": "cut-off: 0.0 accuracy: 41.67%\ncut-off: 0.5 accuracy: 41.67%\ncut-off: 1.0 accuracy: 41.67%\ncut-off: 1.5 accuracy: 41.67%\ncut-off: 2.0 accuracy: 41.67%\ncut-off: 2.5 accuracy: 41.67%\ncut-off: 3.0 accuracy: 41.67%\ncut-off: 3.5 accuracy: 50.0%\ncut-off: 4.0 accuracy: 58.33%\ncut-off: 4.5 accuracy: 75.0%\ncut-off: 5.0 accuracy: 91.67%\ncut-off: 5.5 accuracy: 91.67%\ncut-off: 6.0 accuracy: 83.33%\ncut-off: 6.5 accuracy: 75.0%\ncut-off: 7.0 accuracy: 58.33%\ncut-off: 7.5 accuracy: 58.33%\ncut-off: 8.0 accuracy: 58.33%\ncut-off: 8.5 accuracy: 58.33%\ncut-off: 9.0 accuracy: 58.33%\ncut-off: 9.5 accuracy: 58.33%\ncut-off: 10.0 accuracy: 58.33%\nbest cut-off: 5.0 accuracy: 91.67%\n"
    },
    "task": "Use the twelve fixed fence {{v:fence}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})]. Loop {{v:step}} from {{n:5}} to {{n:14}}, set {{v:cutoff}} to {{v:step}} * {{n:0.5}}, count right guesses, and print the cut-off and accuracy percent. Keep the first cut-off with the most right guesses and print it with its accuracy percent. Match this output exactly: {{out:cut-off: 2.5 accuracy: 50.0%\\ncut-off: 3.0 accuracy: 58.33%\\ncut-off: 3.5 accuracy: 66.67%\\ncut-off: 4.0 accuracy: 83.33%\\ncut-off: 4.5 accuracy: 91.67%\\ncut-off: 5.0 accuracy: 75.0%\\ncut-off: 5.5 accuracy: 83.33%\\ncut-off: 6.0 accuracy: 75.0%\\ncut-off: 6.5 accuracy: 66.67%\\ncut-off: 7.0 accuracy: 58.33%\\nbest cut-off: 4.5 accuracy: 91.67%}}",
    "expected": "cut-off: 2.5 accuracy: 50.0%\ncut-off: 3.0 accuracy: 58.33%\ncut-off: 3.5 accuracy: 66.67%\ncut-off: 4.0 accuracy: 83.33%\ncut-off: 4.5 accuracy: 91.67%\ncut-off: 5.0 accuracy: 75.0%\ncut-off: 5.5 accuracy: 83.33%\ncut-off: 6.0 accuracy: 75.0%\ncut-off: 6.5 accuracy: 66.67%\ncut-off: 7.0 accuracy: 58.33%\nbest cut-off: 4.5 accuracy: 91.67%",
    "hint": "Use range(5, 15) so the cut-offs run from 2.5 to 7.0. Update the best cut-off only when right is strictly larger than best_right.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for step in range\(5, 15\):)(?=[^]*cutoff = step \* 0\.5)(?=[^]*if right > best_right:)(?=[^]*best_cut = cutoff)/,
      "message": "Try every cut-off from 2.5 to 7.0 in steps of 0.5 and keep the first best cut-off.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "the two mistakes by name",
    "ref": {
      "title": "the two mistakes by name",
      "text": "A wrong guess is one of two kinds. A false yes says yes when the answer is no.",
      "code": "cutoff = 5.0\nfalse_yes = 0\nmissed_yes = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess and not passed:\n        false_yes += 1\n    if not guess and passed:\n        missed_yes += 1\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)",
      "line": "A wrong guess is one of two kinds"
    },
    "lesson": {
      "lead": "A wrong guess is one of two kinds. A false yes says yes when the answer is no. A missed yes says no when the answer is yes. At the best cut-off of 5.0, count both kinds with plain names. A good cut-off has few of both, so count them separately.",
      "steps": [
        "Use the twelve fixed rows and set cutoff = 5.0.",
        "Loop over rows, set guess = hours > cutoff, and count false yes and missed yes.",
        "Print the cut-off and the two named mistake counts.",
        "Print the wrong total."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\ncutoff = 5.0\nfalse_yes = 0\nmissed_yes = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess and not passed:\n        false_yes += 1\n    if not guess and passed:\n        missed_yes += 1\nprint(\"cut-off:\", cutoff)\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)\nprint(\"wrong total:\", false_yes + missed_yes)",
      "tip": "At cut-off 5.0 there is 1 false yes and 0 missed yes. The false yes is the 5.5 hour row that did not pass. The cut-off catches every real pass and makes only one mistake.",
      "output": "cut-off: 5.0\nsaid yes when answer was no: 1\nsaid no when answer was yes: 0\nwrong total: 1\n"
    },
    "task": "Use the twelve fixed gate {{v:gate}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})] and set {{v:cutoff}} to {{n:5}}. Count {{v:false_yes}} when the guess is yes but the answer is no, and {{v:missed_yes}} when the guess is no but the answer is yes. Print both counts and their total. Match this exact output: {{out:cut-off: 5\\nsaid yes when answer was no: 1\\nsaid no when answer was yes: 2\\nwrong total: 3}}",
    "expected": "cut-off: 5\nsaid yes when answer was no: 1\nsaid no when answer was yes: 2\nwrong total: 3",
    "hint": "A false yes means guess and not passed. A missed yes means not guess and passed. Add the two counts for the wrong total.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 5)(?=[^]*if guess and not passed:)(?=[^]*if not guess and passed:)(?=[^]*false_yes \+ missed_yes)/,
      "message": "Count the two named mistakes at cut-off 5 and print their total.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "accuracy can lie",
    "ref": {
      "title": "accuracy can lie",
      "text": "Accuracy can look good when one answer is common. Here 9 of 12 rows are no.",
      "code": "yes_rows = sum(1 for hours, passed in rows if passed)\nno_rows = len(rows) - yes_rows\nright = 0\nfor hours, passed in rows:\n    guess = hours > 10\n    if guess == passed:\n        right += 1\nprint(\"yes caught:\", 0, \"of\", yes_rows)",
      "line": "Accuracy can look good when one answer is common"
    },
    "lesson": {
      "lead": "Accuracy can look good when one answer is common. Here 9 of 12 rows are no. A cut-off of 10 says no to every row. It scores 75 percent, but it catches none of the 3 yes rows. That high accuracy hides a rule that is useless for finding a pass.",
      "steps": [
        "Use the twelve fixed rows and set cutoff = 10.",
        "Count yes rows, no rows, right guesses and yes caught.",
        "Print the row counts, right and wrong, accuracy and yes caught.",
        "Print the exact caution sentence."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4, False),\n    (4.5, True),\n    (5, True),\n    (5, False),\n    (5.5, False),\n    (5.5, False),\n    (6, True),\n    (6.5, False),\n    (7, False),\n    (7, False)\n]\ncutoff = 10\nyes_rows = sum(1 for hours, passed in rows if passed)\nno_rows = len(rows) - yes_rows\nright = 0\nyes_caught = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    if guess and passed:\n        yes_caught += 1\nprint(\"yes rows:\", yes_rows, \"no rows:\", no_rows)\nprint(\"said no to everyone\")\nprint(\"right:\", right, \"wrong:\", len(rows) - right)\nprint(\"accuracy:\", right, \"/\", len(rows), \"=\", round(right / len(rows), 2))\nprint(\"accuracy percent:\", str(round(right / len(rows) * 100, 2)) + \"%\")\nprint(\"yes caught:\", yes_caught, \"of\", yes_rows)\nprint(\"a cut-off can score well and still miss every yes row.\")",
      "tip": "There are 3 yes rows and 9 no rows. Cut-off 10 says no to all 12 rows, so it gets 9 right and 3 wrong. Accuracy is 9 / 12 = 0.75, or 75.0%, but yes caught is 0 of 3. The accuracy looks fine only because no rows are common.",
      "output": "yes rows: 3 no rows: 9\nsaid no to everyone\nright: 9 wrong: 3\naccuracy: 9 / 12 = 0.75\naccuracy percent: 75.0%\nyes caught: 0 of 3\na cut-off can score well and still miss every yes row.\n"
    },
    "task": "Use the twelve fixed rows {{v:rows}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})] with {{v:cutoff}} at {{n:10}}, which guesses no for every row. Count the yes rows, no rows, right guesses and caught yes rows. Print the counts, accuracy fraction, accuracy percent and the closing warning. Match this exact output: {{out:yes rows: 3 no rows: 9\\nsaid no to everyone\\nright: 9 wrong: 3\\naccuracy: 9 / 12 = 0.75\\naccuracy percent: 75.0%\\nyes caught: 0 of 3\\na cut-off can score well and still miss every yes row.}}",
    "expected": "yes rows: 3 no rows: 9\nsaid no to everyone\nright: 9 wrong: 3\naccuracy: 9 / 12 = 0.75\naccuracy percent: 75.0%\nyes caught: 0 of 3\na cut-off can score well and still miss every yes row.",
    "hint": "With cut-off 10 every guess is no, so right equals the no row count. Count how many passed rows got a yes guess.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 10)(?=[^]*if guess == passed:)(?=[^]*yes_caught)(?=[^]*print\("said no to everyone"\))/,
      "message": "Keep the cut-off at 10 on a mostly-no set and print the counts and visibility check.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "balanced accuracy by hand",
    "ref": {
      "title": "balanced accuracy by hand",
      "text": "Balanced accuracy treats the two answers fairly. Find the share of real yes rows caught.",
      "code": "yes_share = yes_caught / yes_rows\nno_share = no_caught / no_rows\nbalanced = (yes_share + no_share) / 2\nprint(\"balanced accuracy:\", round(balanced, 2))",
      "line": "Balanced accuracy treats the two answers fairly"
    },
    "lesson": {
      "lead": "Balanced accuracy treats the two answers fairly. Find the share of real yes rows caught. Find the share of real no rows caught. Average those two shares. Always saying no catches 0 of 3 yes rows and 9 of 9 no rows, so balanced accuracy is (0.0 + 1.0) / 2 = 0.5. The 75 percent accuracy drops to 50 percent.",
      "steps": [
        "Use the twelve fixed rows and set cutoff = 10.",
        "Count yes_caught, no_caught, yes_rows and no_rows.",
        "Compute yes_share, no_share and balanced accuracy.",
        "Print both shares, the balanced accuracy and the comparison line."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4, False),\n    (4.5, True),\n    (5, True),\n    (5, False),\n    (5.5, False),\n    (5.5, False),\n    (6, True),\n    (6.5, False),\n    (7, False),\n    (7, False)\n]\ncutoff = 10\nyes_rows = sum(1 for hours, passed in rows if passed)\nno_rows = len(rows) - yes_rows\nyes_caught = 0\nno_caught = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess and passed:\n        yes_caught += 1\n    if not guess and not passed:\n        no_caught += 1\nyes_share = yes_caught / yes_rows\nno_share = no_caught / no_rows\nbalanced = (yes_share + no_share) / 2\nprint(\"real yes caught:\", yes_caught, \"of\", yes_rows, \"=\", round(yes_share, 2))\nprint(\"real no caught:\", no_caught, \"of\", no_rows, \"=\", round(no_share, 2))\nprint(\"balanced accuracy:\", round(balanced, 2))\nprint(\"always no scores 0.75 accuracy but 0.5 balanced accuracy\")",
      "tip": "Real yes caught is 0 of 3, or 0.0. Real no caught is 9 of 9, or 1.0. The average is (0.0 + 1.0) / 2 = 0.5. Balanced accuracy shows that always saying no is only half good, even though plain accuracy was 0.75.",
      "output": "real yes caught: 0 of 3 = 0.0\nreal no caught: 9 of 9 = 1.0\nbalanced accuracy: 0.5\nalways no scores 0.75 accuracy but 0.5 balanced accuracy\n"
    },
    "task": "Use the twelve fixed wall {{v:wall}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})] and set {{v:cutoff}} to {{n:10}}. Compute {{v:yes_share}}, {{v:no_share}} and {{v:balanced}} as the mean of the two shares. Print the real yes caught, real no caught, balanced accuracy and plain accuracy, each rounded to two places. Match this exact output: {{out:real yes caught: 0 of 3 = 0.0\\nreal no caught: 9 of 9 = 1.0\\nbalanced accuracy: 0.5\\nplain accuracy: 0.75}}",
    "expected": "real yes caught: 0 of 3 = 0.0\nreal no caught: 9 of 9 = 1.0\nbalanced accuracy: 0.5\nplain accuracy: 0.75",
    "hint": "The yes share is caught yes wall divided by all yes wall. The no share uses caught no rows. Balanced accuracy is the average of the two shares.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 10)(?=[^]*yes_share = yes_caught \/ yes_rows)(?=[^]*balanced = \(yes_share \+ no_share\) \/ 2)/,
      "message": "Compute balanced accuracy by hand at cut-off 10 and print it with plain accuracy.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "cut a predicted score",
    "ref": {
      "title": "cut a predicted score",
      "text": "A line can give a number first, and then a cut-off can turn that number into yes or no. Take the line from unit 73: slope 5.0 and intercept 45.0. For each hour value, predict a score. Then cut the predicted score at 60: 60 or more says pass, and less than 60 says fail.",
      "code": "line = {\"kind\": \"line\", \"slope\": 5.0, \"intercept\": 45.0, \"trained_on\": 8}\nfor hours in [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]:\n    pred = predict_line(line, hours)\n    guess = pred >= 60\n    print(hours, pred, guess)",
      "line": "A line can give a number first, and then a cut-off can turn that number into yes or no"
    },
    "lesson": {
      "lead": "A line can give a number first, and then a cut-off can turn that number into yes or no. Take the line from unit 73: slope 5.0 and intercept 45.0. For each hour value, predict a score. Then cut the predicted score at 60: 60 or more says pass, and less than 60 says fail.",
      "steps": [
        "Build the line dict and define predict_line(line, x).",
        "Print the aligned header hours, pred and guess.",
        "Loop hours, predict the score, cut it at 60, and print the aligned row.",
        "Print the line that score 60 or more says pass."
      ],
      "code": "def predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 5.0, \"intercept\": 45.0, \"trained_on\": 8}\nprint(\"hours\".ljust(8) + \"pred\".rjust(8) + \"guess\".rjust(8))\nfor hours in [1.0, 2.0, 3.0, 4.0, 5.0, 6.0]:\n    pred = predict_line(line, hours)\n    guess = pred >= 60\n    print(str(hours).ljust(8) + str(round(pred, 2)).rjust(8) + str(guess).rjust(8))\nprint(\"score 60 or more says pass\")",
      "tip": "The line gives 50.0 at 1.0 hour and 60.0 at 3.0 hours. A predicted score of 60 or more says pass, so 1.0 and 2.0 hours give fail, and 3.0 to 6.0 hours give pass. The line produced a number, and the cut-off produced the yes or no.",
      "output": "hours       pred   guess\n1.0         50.0   False\n2.0         55.0   False\n3.0         60.0    True\n4.0         65.0    True\n5.0         70.0    True\n6.0         75.0    True\nscore 60 or more says pass\n"
    },
    "task": "Set {{v:line}} to a dict with {{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:3.5}}, {{s:\"intercept\"}}: {{n:32}} and {{s:\"trained_on\"}}: {{n:12}}. Define {{fn:predict_line}} taking a line and {{v:x}} and returning slope times x plus intercept. For hours from {{n:4}} to {{n:9}} in steps of {{n:1}}, set {{v:pred}} and {{v:guess}} where {{v:pred}} >= {{n:60}}. Print the table and finish with {{s:\"score 60 or more says pass\"}}. Match this output exactly: {{out:hours pred guess\\n4.0 46.0 false\\n5.0 49.5 false\\n6.0 53.0 false\\n7.0 56.5 false\\n8.0 60.0 true\\n9.0 63.5 true\\nscore 60 or more says pass}}",
    "expected": "hours pred guess\n4.0 46.0 false\n5.0 49.5 false\n6.0 53.0 false\n7.0 56.5 false\n8.0 60.0 true\n9.0 63.5 true\nscore 60 or more says pass",
    "hint": "Predict each whole hour from 4.0 to 9.0. The guess is True when the predicted score is at least 60.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def predict_line\(line, x\):)(?=[^]*pred = predict_line\(line, hours\))(?=[^]*guess = pred >= 60)(?=[^]*print\("score 60 or more says pass"\))/,
      "message": "Turn a predicted score line into pass or fail guesses at 60.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "cut-off loop with a step check",
    "intro": "No new words. Loop cut-offs on your own rows and keep the best balanced one.",
    "task": "Make your own list {{v:rows}} of at least six (hours, passed) rows with true and false answers. Define {{fn:stats}}(rows, cutoff) to count right guesses, false yes, missed yes, true positives and true negatives, where a row guesses true when hours is at least the cutoff. Loop every cut-off from {{n:0}} to {{n:10}} in steps of {{n:0.5}}, compute accuracy and balanced accuracy, and keep the first cut-off with the best balanced accuracy. Print that cut-off, its accuracy percent and balanced percent, the balanced percent at {{n:0.5}} below the kept cut-off and whether the kept cut-off is better, then both named mistake counts, each after clear labels. End with a short line that starts with {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+stats\s*\()(?=[\s\S]*range\s*\(\s*(?:0\s*,\s*)?21\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Define stats, loop cut-offs 0 to 10 in half steps, keep the best balanced one and print the comparison."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "balanced at cut-off five",
    "ref": {
      "title": "balanced at cut-off five",
      "text": "Work out balanced accuracy by hand on the first twelve rows at cut-off 5.0. Count how many real yes rows are caught and how many real no rows are caught. Here all 5 yes rows are caught, and 6 of 7 no rows are caught. The shares are 1.0 and 0.86, so their average is 0.93. Plain accuracy is 0.92. Balanced accuracy shows the same cut-off catches every real yes.",
      "code": "yes_share = yes_caught / yes_rows\nno_share = no_caught / no_rows\nbalanced = (yes_share + no_share) / 2\nprint(\"balanced accuracy:\", round(balanced, 2))",
      "line": "Work out balanced accuracy by hand on the first twelve rows at cut-off 5.0"
    },
    "lesson": {
      "lead": "Work out balanced accuracy by hand on the first twelve rows at cut-off 5.0. Count how many real yes rows are caught and how many real no rows are caught. Here all 5 yes rows are caught, and 6 of 7 no rows are caught. The shares are 1.0 and 0.86, so their average is 0.93. Plain accuracy is 0.92. Balanced accuracy shows the same cut-off catches every real yes.",
      "steps": [
        "Use the twelve fixed rows and set cutoff = 5.0.",
        "Count yes_caught, no_caught, yes_rows, no_rows and right.",
        "Compute the yes share, the no share and their average.",
        "Print both shares, balanced accuracy and plain accuracy."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\ncutoff = 5.0\nyes_rows = sum(1 for hours, passed in rows if passed)\nno_rows = len(rows) - yes_rows\nyes_caught = 0\nno_caught = 0\nright = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    if guess and passed:\n        yes_caught += 1\n    if not guess and not passed:\n        no_caught += 1\naccuracy = right / len(rows)\nyes_share = yes_caught / yes_rows\nno_share = no_caught / no_rows\nbalanced = (yes_share + no_share) / 2\nprint(\"real yes caught:\", yes_caught, \"of\", yes_rows, \"=\", round(yes_share, 2))\nprint(\"real no caught:\", no_caught, \"of\", no_rows, \"=\", round(no_share, 2))\nprint(\"balanced accuracy:\", round(balanced, 2))\nprint(\"plain accuracy:\", round(accuracy, 2))",
      "tip": "All 5 real yes rows are caught, so the yes share is 1.0. Of the 7 real no rows, 6 are caught, so the no share is 0.86. Their average is 0.93, while plain accuracy is 0.92. The two numbers are close because this set is fairly balanced.",
      "output": "real yes caught: 5 of 5 = 1.0\nreal no caught: 6 of 7 = 0.86\nbalanced accuracy: 0.93\nplain accuracy: 0.92\n"
    },
    "task": "Use the twelve fixed hedge {{v:hedge}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})] and set {{v:cutoff}} to {{n:5}}. Compute {{v:yes_share}}, {{v:no_share}} and {{v:balanced}} as the mean of the two shares. Print the real yes caught, real no caught, balanced accuracy and plain accuracy, rounded to two places. Match this exact output: {{out:real yes caught: 3 of 5 = 0.6\\nreal no caught: 6 of 7 = 0.86\\nbalanced accuracy: 0.73\\nplain accuracy: 0.75}}",
    "expected": "real yes caught: 3 of 5 = 0.6\nreal no caught: 6 of 7 = 0.86\nbalanced accuracy: 0.73\nplain accuracy: 0.75",
    "hint": "At cut-off 5, count true positives and true negatives. Balanced accuracy is half the yes share plus half the no share.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 5\.0)(?=[^]*if guess and passed:)(?=[^]*balanced = \(yes_share \+ no_share\) \/ 2)/,
      "message": "Compute balanced accuracy at cut-off 5 on the lesson hedge.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "balanced at cut-off three",
    "ref": {
      "title": "balanced at cut-off three",
      "text": "Cut-off 3 is too low, so it says yes to every row. Every real yes is caught, so the yes share is 1.0. No real no is caught, so the no share is 0.0. Balanced accuracy is (1.0 + 0.0) / 2 = 0.5. Plain accuracy is only 0.42, because it gets all 7 no rows wrong.",
      "code": "cutoff = 3\nyes_share = 1.0\nno_share = 0.0\nbalanced = (yes_share + no_share) / 2\nprint(\"balanced accuracy:\", round(balanced, 2))",
      "line": "Cut-off 3 is too low, so it says yes to every row"
    },
    "lesson": {
      "lead": "Cut-off 3 is too low, so it says yes to every row. Every real yes is caught, so the yes share is 1.0. No real no is caught, so the no share is 0.0. Balanced accuracy is (1.0 + 0.0) / 2 = 0.5. Plain accuracy is only 0.42, because it gets all 7 no rows wrong.",
      "steps": [
        "Use the twelve fixed rows and set cutoff = 3.",
        "Count the caught yes rows, caught no rows and right guesses.",
        "Compute both shares, balanced accuracy and plain accuracy.",
        "Print the four lines with rounded values."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\ncutoff = 3\nyes_rows = sum(1 for hours, passed in rows if passed)\nno_rows = len(rows) - yes_rows\nyes_caught = 0\nno_caught = 0\nright = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    if guess and passed:\n        yes_caught += 1\n    if not guess and not passed:\n        no_caught += 1\naccuracy = right / len(rows)\nyes_share = yes_caught / yes_rows\nno_share = no_caught / no_rows\nbalanced = (yes_share + no_share) / 2\nprint(\"real yes caught:\", yes_caught, \"of\", yes_rows, \"=\", round(yes_share, 2))\nprint(\"real no caught:\", no_caught, \"of\", no_rows, \"=\", round(no_share, 2))\nprint(\"balanced accuracy:\", round(balanced, 2))\nprint(\"plain accuracy:\", round(accuracy, 2))",
      "tip": "At cut-off 3 every row gets yes. All 5 real yes rows are caught, but 0 of 7 real no rows are caught. Balanced accuracy is (1.0 + 0.0) / 2 = 0.5, and plain accuracy is 5 / 12 = 0.42. A cut-off that says yes to everyone is only half good once the two answers are weighted equally.",
      "output": "real yes caught: 5 of 5 = 1.0\nreal no caught: 0 of 7 = 0.0\nbalanced accuracy: 0.5\nplain accuracy: 0.42\n"
    },
    "task": "Use the twelve fixed mark {{v:mark}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})] and set {{v:cutoff}} to {{n:3}}. Compute {{v:yes_share}}, {{v:no_share}} and {{v:balanced}} as the mean of the two shares. Print the real yes caught, real no caught, balanced accuracy and plain accuracy, rounded to two places. Match this exact output: {{out:real yes caught: 5 of 5 = 1.0\\nreal no caught: 2 of 7 = 0.29\\nbalanced accuracy: 0.64\\nplain accuracy: 0.58}}",
    "expected": "real yes caught: 5 of 5 = 1.0\nreal no caught: 2 of 7 = 0.29\nbalanced accuracy: 0.64\nplain accuracy: 0.58",
    "hint": "A low cut-off catches almost every yes row but few no rows. Print both shares and their average.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 3)(?=[^]*if not guess and not passed:)(?=[^]*balanced = \(yes_share \+ no_share\) \/ 2)/,
      "message": "Compute balanced accuracy at the low cut-off 3.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "balanced at cut-off seven",
    "ref": {
      "title": "balanced at cut-off seven",
      "text": "Cut-off 7 is too high, so it says no to every row. No real yes is caught, so the yes share is 0.0. Every real no is caught, so the no share is 1.0. Balanced accuracy is (0.0 + 1.0) / 2 = 0.5. Plain accuracy is 0.58, because 7 of the 12 rows are no. Cut-off 3 and cut-off 7 both score 0.5 balanced accuracy from opposite sides.",
      "code": "cutoff = 7\nyes_share = 0.0\nno_share = 1.0\nbalanced = (yes_share + no_share) / 2\nprint(\"balanced accuracy:\", round(balanced, 2))",
      "line": "Cut-off 7 is too high, so it says no to every row"
    },
    "lesson": {
      "lead": "Cut-off 7 is too high, so it says no to every row. No real yes is caught, so the yes share is 0.0. Every real no is caught, so the no share is 1.0. Balanced accuracy is (0.0 + 1.0) / 2 = 0.5. Plain accuracy is 0.58, because 7 of the 12 rows are no. Cut-off 3 and cut-off 7 both score 0.5 balanced accuracy from opposite sides.",
      "steps": [
        "Use the twelve fixed rows and set cutoff = 7.",
        "Count the caught yes rows, caught no rows and right guesses.",
        "Compute both shares, balanced accuracy and plain accuracy.",
        "Print the four lines with rounded values."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\ncutoff = 7\nyes_rows = sum(1 for hours, passed in rows if passed)\nno_rows = len(rows) - yes_rows\nyes_caught = 0\nno_caught = 0\nright = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    if guess and passed:\n        yes_caught += 1\n    if not guess and not passed:\n        no_caught += 1\naccuracy = right / len(rows)\nyes_share = yes_caught / yes_rows\nno_share = no_caught / no_rows\nbalanced = (yes_share + no_share) / 2\nprint(\"real yes caught:\", yes_caught, \"of\", yes_rows, \"=\", round(yes_share, 2))\nprint(\"real no caught:\", no_caught, \"of\", no_rows, \"=\", round(no_share, 2))\nprint(\"balanced accuracy:\", round(balanced, 2))\nprint(\"plain accuracy:\", round(accuracy, 2))",
      "tip": "At cut-off 7, hours above 7 get yes, but the largest hours value is 7.0, so every row gets no. Real yes caught is 0 of 5, and real no caught is 7 of 7. Balanced accuracy is 0.5, and plain accuracy is 7 / 12 = 0.58.",
      "output": "real yes caught: 0 of 5 = 0.0\nreal no caught: 7 of 7 = 1.0\nbalanced accuracy: 0.5\nplain accuracy: 0.58\n"
    },
    "task": "Use the twelve fixed level {{v:level}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})] and set {{v:cutoff}} to {{n:7}}. Compute {{v:yes_share}}, {{v:no_share}} and {{v:balanced}} as the mean of the two shares. Print the real yes caught, real no caught, balanced accuracy and plain accuracy, rounded to two places. Match this exact output: {{out:real yes caught: 0 of 5 = 0.0\\nreal no caught: 7 of 7 = 1.0\\nbalanced accuracy: 0.5\\nplain accuracy: 0.58}}",
    "expected": "real yes caught: 0 of 5 = 0.0\nreal no caught: 7 of 7 = 1.0\nbalanced accuracy: 0.5\nplain accuracy: 0.58",
    "hint": "At cut-off 7 no row gets a yes guess, so only no rows are caught. Print both shares and their average.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 7)(?=[^]*no_share = no_caught \/ no_rows)(?=[^]*balanced = \(yes_share \+ no_share\) \/ 2)/,
      "message": "Compute balanced accuracy at the high cut-off 7.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "loop by balanced accuracy",
    "ref": {
      "title": "loop by balanced accuracy",
      "text": "Loop over every cut-off again, but print both plain accuracy and balanced accuracy for each. Keep the cut-off with the highest balanced accuracy.",
      "code": "for step in range(21):\n    cutoff = step * 0.5\n    right = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess == passed:\n            right += 1\n    print(\"cut-off:\", cutoff, \"accuracy:\", round(right / len(rows) * 100, 2), \"balanced:\", 0.0)",
      "line": "Loop over every cut-off again, but print both plain accuracy and balanced accuracy for each"
    },
    "lesson": {
      "lead": "Loop over every cut-off again, but print both plain accuracy and balanced accuracy for each. Keep the cut-off with the highest balanced accuracy. On the first twelve rows the best cut-off is still 5.0: it catches all 5 real yes rows and 6 of 7 real no rows, for balanced accuracy 0.93. Plain accuracy is 0.92, so both measures agree here.",
      "steps": [
        "Use the twelve fixed rows and set best_bal = -1, best_cut = 0, best_acc = 0.",
        "Loop step from 0 to 20, set cutoff = step * 0.5, and count right, tp, tn, yes_total and no_total.",
        "Compute accuracy and balanced accuracy, print both, and keep the best cut-off by balanced accuracy.",
        "Print the best cut-off with its accuracy and balanced accuracy."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\nbest_bal = -1\nbest_cut = 0\nbest_acc = 0\nfor step in range(21):\n    cutoff = step * 0.5\n    right = 0\n    tp = 0\n    tn = 0\n    yes_total = 0\n    no_total = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess == passed:\n            right += 1\n        if passed:\n            yes_total += 1\n        else:\n            no_total += 1\n        if guess and passed:\n            tp += 1\n        if not guess and not passed:\n            tn += 1\n    accuracy = right / len(rows)\n    balanced = (tp / yes_total + tn / no_total) / 2\n    print(\"cut-off:\", cutoff, \"accuracy:\", str(round(accuracy * 100, 2)) + \"%\", \"balanced:\", str(round(balanced * 100, 2)) + \"%\")\n    if balanced > best_bal:\n        best_bal = balanced\n        best_cut = cutoff\n        best_acc = accuracy\nprint(\"best cut-off by balanced accuracy:\", best_cut)\nprint(\"accuracy percent:\", str(round(best_acc * 100, 2)) + \"%\")\nprint(\"balanced percent:\", str(round(best_bal * 100, 2)) + \"%\")",
      "tip": "The loop prints 21 pairs of scores. The best cut-off by balanced accuracy is 5.0, with accuracy 91.67% and balanced accuracy 92.86%. Cut-off 5.0 beats 5.5 because it catches all five real yes rows, while 5.5 misses the pass at 5.5 hours.",
      "output": "cut-off: 0.0 accuracy: 41.67% balanced: 50.0%\ncut-off: 0.5 accuracy: 41.67% balanced: 50.0%\ncut-off: 1.0 accuracy: 41.67% balanced: 50.0%\ncut-off: 1.5 accuracy: 41.67% balanced: 50.0%\ncut-off: 2.0 accuracy: 41.67% balanced: 50.0%\ncut-off: 2.5 accuracy: 41.67% balanced: 50.0%\ncut-off: 3.0 accuracy: 41.67% balanced: 50.0%\ncut-off: 3.5 accuracy: 50.0% balanced: 57.14%\ncut-off: 4.0 accuracy: 58.33% balanced: 64.29%\ncut-off: 4.5 accuracy: 75.0% balanced: 78.57%\ncut-off: 5.0 accuracy: 91.67% balanced: 92.86%\ncut-off: 5.5 accuracy: 91.67% balanced: 90.0%\ncut-off: 6.0 accuracy: 83.33% balanced: 80.0%\ncut-off: 6.5 accuracy: 75.0% balanced: 70.0%\ncut-off: 7.0 accuracy: 58.33% balanced: 50.0%\ncut-off: 7.5 accuracy: 58.33% balanced: 50.0%\ncut-off: 8.0 accuracy: 58.33% balanced: 50.0%\ncut-off: 8.5 accuracy: 58.33% balanced: 50.0%\ncut-off: 9.0 accuracy: 58.33% balanced: 50.0%\ncut-off: 9.5 accuracy: 58.33% balanced: 50.0%\ncut-off: 10.0 accuracy: 58.33% balanced: 50.0%\nbest cut-off by balanced accuracy: 5.0\naccuracy percent: 91.67%\nbalanced percent: 92.86%\n"
    },
    "task": "Use the twelve fixed rate {{v:rate}} = [({{n:2.5}}, {{v:False}}), ({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}})]. Loop every cut-off from {{n:0}} to {{n:10}} in steps of {{n:0.5}}. For each cut-off print the cut-off, accuracy percent and balanced percent. Keep the first cut-off with the highest balanced accuracy and print it with both percents. Match this exact output: {{out:cut-off: 0.0 accuracy: 41.67% balanced: 50.0%\\ncut-off: 0.5 accuracy: 41.67% balanced: 50.0%\\ncut-off: 1.0 accuracy: 41.67% balanced: 50.0%\\ncut-off: 1.5 accuracy: 41.67% balanced: 50.0%\\ncut-off: 2.0 accuracy: 41.67% balanced: 50.0%\\ncut-off: 2.5 accuracy: 50.0% balanced: 57.14%\\ncut-off: 3.0 accuracy: 58.33% balanced: 64.29%\\ncut-off: 3.5 accuracy: 66.67% balanced: 71.43%\\ncut-off: 4.0 accuracy: 83.33% balanced: 85.71%\\ncut-off: 4.5 accuracy: 91.67% balanced: 92.86%\\ncut-off: 5.0 accuracy: 75.0% balanced: 72.86%\\ncut-off: 5.5 accuracy: 83.33% balanced: 80.0%\\ncut-off: 6.0 accuracy: 75.0% balanced: 70.0%\\ncut-off: 6.5 accuracy: 66.67% balanced: 60.0%\\ncut-off: 7.0 accuracy: 58.33% balanced: 50.0%\\ncut-off: 7.5 accuracy: 58.33% balanced: 50.0%\\ncut-off: 8.0 accuracy: 58.33% balanced: 50.0%\\ncut-off: 8.5 accuracy: 58.33% balanced: 50.0%\\ncut-off: 9.0 accuracy: 58.33% balanced: 50.0%\\ncut-off: 9.5 accuracy: 58.33% balanced: 50.0%\\ncut-off: 10.0 accuracy: 58.33% balanced: 50.0%\\nbest cut-off: 4.5 accuracy: 91.67% balanced: 92.86%}}",
    "expected": "cut-off: 0.0 accuracy: 41.67% balanced: 50.0%\ncut-off: 0.5 accuracy: 41.67% balanced: 50.0%\ncut-off: 1.0 accuracy: 41.67% balanced: 50.0%\ncut-off: 1.5 accuracy: 41.67% balanced: 50.0%\ncut-off: 2.0 accuracy: 41.67% balanced: 50.0%\ncut-off: 2.5 accuracy: 50.0% balanced: 57.14%\ncut-off: 3.0 accuracy: 58.33% balanced: 64.29%\ncut-off: 3.5 accuracy: 66.67% balanced: 71.43%\ncut-off: 4.0 accuracy: 83.33% balanced: 85.71%\ncut-off: 4.5 accuracy: 91.67% balanced: 92.86%\ncut-off: 5.0 accuracy: 75.0% balanced: 72.86%\ncut-off: 5.5 accuracy: 83.33% balanced: 80.0%\ncut-off: 6.0 accuracy: 75.0% balanced: 70.0%\ncut-off: 6.5 accuracy: 66.67% balanced: 60.0%\ncut-off: 7.0 accuracy: 58.33% balanced: 50.0%\ncut-off: 7.5 accuracy: 58.33% balanced: 50.0%\ncut-off: 8.0 accuracy: 58.33% balanced: 50.0%\ncut-off: 8.5 accuracy: 58.33% balanced: 50.0%\ncut-off: 9.0 accuracy: 58.33% balanced: 50.0%\ncut-off: 9.5 accuracy: 58.33% balanced: 50.0%\ncut-off: 10.0 accuracy: 58.33% balanced: 50.0%\nbest cut-off: 4.5 accuracy: 91.67% balanced: 92.86%",
    "hint": "Loop step from 0 to 20 and set cutoff = step * 0.5. Print one line inside the loop, then keep the first cut-off that beats best_bal.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for step in range\(21\):)(?=[^]*balanced = \(tp \/ yes_total \+ tn \/ no_total\) \/ 2)(?=[^]*if balanced > best_bal:)(?=[^]*best_cut = cutoff)/,
      "message": "Loop over every cut-off and keep the first one with the highest balanced accuracy.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "two best cut-offs disagree",
    "ref": {
      "title": "two best cut-offs disagree",
      "text": "On a set with 3 yes rows and 9 no rows, plain accuracy and balanced accuracy can pick different cut-offs. 0%, but catches 0 of 3 real yes rows.",
      "code": "best_acc_cut = 0\nbest_bal_cut = 0\nfor step in range(21):\n    cutoff = step * 0.5\n    print(\"cut-off:\", cutoff)\nprint(\"best accuracy cut-off:\", best_acc_cut)\nprint(\"best balanced cut-off:\", best_bal_cut)",
      "line": "On a set with 3 yes rows and 9 no rows, plain accuracy and balanced accuracy can pick…"
    },
    "lesson": {
      "lead": "On a set with 3 yes rows and 9 no rows, plain accuracy and balanced accuracy can pick different cut-offs. Plain accuracy picks 7.0: it says no to almost every row and scores 75.0%, but catches 0 of 3 real yes rows. Balanced accuracy picks 4.0: it scores only 50.0% plain accuracy but catches all 3 real yes rows and 3 of 9 real no rows, for 66.67% balanced accuracy. When yes rows are rare, balanced accuracy finds a cut-off that still catches them.",
      "steps": [
        "Use the twelve fixed rows and set the four best values to -1 and both best cut-offs to 0.",
        "Loop step from 0 to 20, set cutoff = step * 0.5, and count right, tp, tn, yes_total and no_total.",
        "Compute accuracy and balanced accuracy, print both, and keep separate bests for accuracy and balanced accuracy.",
        "Print both best cut-offs with their accuracy and balanced accuracy."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4, False),\n    (4.5, True),\n    (5, True),\n    (5, False),\n    (5.5, False),\n    (5.5, False),\n    (6, True),\n    (6.5, False),\n    (7, False),\n    (7, False)\n]\nbest_acc = -1\nbest_acc_cut = 0\nbest_acc_bal = 0\nbest_bal = -1\nbest_bal_cut = 0\nbest_bal_acc = 0\nfor step in range(21):\n    cutoff = step * 0.5\n    right = 0\n    tp = 0\n    tn = 0\n    yes_total = 0\n    no_total = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess == passed:\n            right += 1\n        if passed:\n            yes_total += 1\n        else:\n            no_total += 1\n        if guess and passed:\n            tp += 1\n        if not guess and not passed:\n            tn += 1\n    accuracy = right / len(rows)\n    balanced = (tp / yes_total + tn / no_total) / 2\n    print(\"cut-off:\", cutoff, \"accuracy:\", str(round(accuracy * 100, 2)) + \"%\", \"balanced:\", str(round(balanced * 100, 2)) + \"%\")\n    if accuracy > best_acc:\n        best_acc = accuracy\n        best_acc_cut = cutoff\n        best_acc_bal = balanced\n    if balanced > best_bal:\n        best_bal = balanced\n        best_bal_cut = cutoff\n        best_bal_acc = accuracy\nprint(\"best accuracy cut-off:\", best_acc_cut, \"accuracy:\", str(round(best_acc * 100, 2)) + \"%\", \"balanced:\", str(round(best_acc_bal * 100, 2)) + \"%\")\nprint(\"best balanced cut-off:\", best_bal_cut, \"accuracy:\", str(round(best_bal_acc * 100, 2)) + \"%\", \"balanced:\", str(round(best_bal * 100, 2)) + \"%\")",
      "tip": "Plain accuracy picks 7.0, with accuracy 75.0% and balanced accuracy 50.0%. Balanced accuracy picks 4.0, with accuracy 50.0% and balanced accuracy 66.67%. The two best cut-offs disagree because accuracy is happy to say no to everyone when no rows are common. Balanced accuracy rewards catching the rare yes rows too.",
      "output": "cut-off: 0.0 accuracy: 25.0% balanced: 50.0%\ncut-off: 0.5 accuracy: 25.0% balanced: 50.0%\ncut-off: 1.0 accuracy: 25.0% balanced: 50.0%\ncut-off: 1.5 accuracy: 25.0% balanced: 50.0%\ncut-off: 2.0 accuracy: 25.0% balanced: 50.0%\ncut-off: 2.5 accuracy: 25.0% balanced: 50.0%\ncut-off: 3.0 accuracy: 25.0% balanced: 50.0%\ncut-off: 3.5 accuracy: 33.33% balanced: 55.56%\ncut-off: 4.0 accuracy: 50.0% balanced: 66.67%\ncut-off: 4.5 accuracy: 41.67% balanced: 50.0%\ncut-off: 5.0 accuracy: 41.67% balanced: 38.89%\ncut-off: 5.5 accuracy: 58.33% balanced: 50.0%\ncut-off: 6.0 accuracy: 50.0% balanced: 33.33%\ncut-off: 6.5 accuracy: 58.33% balanced: 38.89%\ncut-off: 7.0 accuracy: 75.0% balanced: 50.0%\ncut-off: 7.5 accuracy: 75.0% balanced: 50.0%\ncut-off: 8.0 accuracy: 75.0% balanced: 50.0%\ncut-off: 8.5 accuracy: 75.0% balanced: 50.0%\ncut-off: 9.0 accuracy: 75.0% balanced: 50.0%\ncut-off: 9.5 accuracy: 75.0% balanced: 50.0%\ncut-off: 10.0 accuracy: 75.0% balanced: 50.0%\nbest accuracy cut-off: 7.0 accuracy: 75.0% balanced: 50.0%\nbest balanced cut-off: 4.0 accuracy: 50.0% balanced: 66.67%\n"
    },
    "task": "Use the twelve fixed dose {{v:dose}} = [({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:True}}), ({{n:5}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:False}}), ({{n:7}}, {{v:False}}), ({{n:7}}, {{v:False}})]. Loop every cut-off from {{n:0}} to {{n:10}} in steps of {{n:0.5}} and keep the first best cut-off by plain accuracy and the first best cut-off by balanced accuracy. Print one line for each winner with its accuracy and balanced percents. Match this exact output: {{out:best accuracy cut-off: 7.0 accuracy: 75.0% balanced: 50.0%\\nbest balanced cut-off: 4.5 accuracy: 58.33% balanced: 72.22%}}",
    "expected": "best accuracy cut-off: 7.0 accuracy: 75.0% balanced: 50.0%\nbest balanced cut-off: 4.5 accuracy: 58.33% balanced: 72.22%",
    "hint": "Track two separate winners in the same loop. Update each winner only when its own score is strictly better than the stored best.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for step in range\(21\):)(?=[^]*if accuracy > best_acc:)(?=[^]*if balanced > best_bal:)(?=[^]*print\("best balanced cut-off:", best_bal_cut)/,
      "message": "Show that the best cut-off by accuracy can differ from the best by balanced accuracy.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "accuracy winner vs balanced winner",
    "intro": "Compare the cut-off with the best accuracy against the cut-off with the best balanced accuracy on an uneven fresh set.",
    "task": "Use the thirteen fixed rows {{v:rows}} = [({{n:2.0}}, {{v:False}}), ({{n:3.0}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4.0}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5.0}}, {{v:True}}), ({{n:5.5}}, {{v:False}}), ({{n:6.0}}, {{v:True}}), ({{n:6.5}}, {{v:False}}), ({{n:7.0}}, {{v:False}}), ({{n:7.5}}, {{v:True}}), ({{n:8.0}}, {{v:True}}), ({{n:8.5}}, {{v:False}})]. Loop cut-offs from {{n:0}} to {{n:10}} in steps of {{n:0.5}}. Keep the first best cut-off by accuracy and the first best by balanced accuracy. Print both winners with accuracy and balanced percents, the balanced winner's false yes and missed yes, missed yes for both winners, and {{s:\"what you built: an accuracy trap and a balanced pick.\"}}. Match: {{out:best accuracy cut-off: 7.0\\naccuracy percent: 76.92%\\nbalanced percent: 69.44%\\nbest balanced cut-off: 4.5\\naccuracy percent: 69.23%\\nbalanced percent: 77.78%\\nsaid yes when answer was no: 4\\nsaid no when answer was yes: 0\\nmissed yes for accuracy winner: 2\\nmissed yes for balanced winner: 0\\nwhat you built: an accuracy trap and a balanced pick.}}",
    "expected": "best accuracy cut-off: 7.0\naccuracy percent: 76.92%\nbalanced percent: 69.44%\nbest balanced cut-off: 4.5\naccuracy percent: 69.23%\nbalanced percent: 77.78%\nsaid yes when answer was no: 4\nsaid no when answer was yes: 0\nmissed yes for accuracy winner: 2\nmissed yes for balanced winner: 0\nwhat you built: an accuracy trap and a balanced pick.",
    "require": {
      "re": /(?=[\s\S]*def\s+stats)(?=[\s\S]*best_acc)(?=[\s\S]*best_bal)(?=[\s\S]*missed yes for accuracy winner)/,
      "message": "Find the best cut-off by accuracy and by balanced accuracy, then compare their missed yes rows."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "fit a score line by hand",
    "ref": {
      "title": "fit a score line by hand",
      "text": "Here are twelve hours and exam score rows. Fit a straight line with the same steps as unit 73.",
      "code": "slope = sum_xy / sum_xx\nintercept = mean_y - slope * mean_x\nline = {\"kind\": \"line\", \"slope\": round(slope, 2), \"intercept\": round(intercept, 2), \"trained_on\": len(rows)}",
      "line": "Here are twelve hours and exam score rows"
    },
    "lesson": {
      "lead": "Here are twelve hours and exam score rows. Fit a straight line with the same steps as unit 73. Find the mean point, then sum dx times dy and dx squared in a loop. Slope is the first sum over the second. Intercept is mean y minus slope times mean x. Store the line in a small dict with slope rounded to two decimals and intercept rounded to two decimals.",
      "steps": [
        "Use the twelve fixed score rows.",
        "Find the mean point and sum dx * dy and dx ** 2 in a loop.",
        "Compute slope and intercept, then store the line dict with rounded values.",
        "Print the mean point, both sums, slope, intercept and line."
      ],
      "code": "rows = [\n    (1, 44),\n    (2, 43),\n    (3, 55),\n    (4, 58),\n    (5, 59),\n    (6, 69),\n    (7, 65),\n    (8, 77),\n    (9, 78),\n    (10, 83),\n    (11, 81),\n    (12, 93)\n]\ndef mean_point(rows):\n    mean_x = sum(x for x, y in rows) / len(rows)\n    mean_y = sum(y for x, y in rows) / len(rows)\n    return mean_x, mean_y\nmean_x, mean_y = mean_point(rows)\nsum_xy = 0.0\nsum_xx = 0.0\nfor x, y in rows:\n    dx = x - mean_x\n    dy = y - mean_y\n    sum_xy += dx * dy\n    sum_xx += dx ** 2\nslope = sum_xy / sum_xx\nintercept = mean_y - slope * mean_x\nline = {\"kind\": \"line\", \"slope\": round(slope, 2), \"intercept\": round(intercept, 2), \"trained_on\": len(rows)}\nprint(\"mean x:\", round(mean_x, 2))\nprint(\"mean y:\", round(mean_y, 2))\nprint(\"mean point:\", (round(mean_x, 2), round(mean_y, 2)))\nprint(\"sum dx*dy:\", round(sum_xy, 2))\nprint(\"sum dx^2:\", round(sum_xx, 2))\nprint(\"slope:\", round(slope, 2))\nprint(\"intercept:\", round(intercept, 2))\nprint(\"line:\", line)",
      "tip": "The mean point is (6.5, 67.08). Sum dx*dy is 613.5 and sum dx^2 is 143.0. Slope is 4.29 and intercept is 39.2, so the line dict is slope 4.29 and intercept 39.2. The line rises about 4.29 score points per extra hour.",
      "output": "mean x: 6.5\nmean y: 67.08\nmean point: (6.5, 67.08)\nsum dx*dy: 613.5\nsum dx^2: 143.0\nslope: 4.29\nintercept: 39.2\nline: {'kind': 'line', 'slope': 4.29, 'intercept': 39.2, 'trained_on': 12}\n"
    },
    "task": "Use the twelve fixed rows {{v:rows}} = [({{n:1}}, {{n:44}}), ({{n:2}}, {{n:48}}), ({{n:3}}, {{n:52}}), ({{n:4}}, {{n:58}}), ({{n:5}}, {{n:63}}), ({{n:6}}, {{n:67}}), ({{n:7}}, {{n:73}}), ({{n:8}}, {{n:77}}), ({{n:9}}, {{n:83}}), ({{n:10}}, {{n:88}}), ({{n:11}}, {{n:93}}), ({{n:12}}, {{n:97}})]. Define {{fn:mean_point}} for the average x and y. Loop over the rows and sum {{v:dx}} * {{v:dy}} and {{v:dx}} ** {{n:2}}, then set {{v:slope}}, {{v:intercept}} and {{v:load}} with kind, slope, intercept and trained_on. Print the mean point, both sums, slope, intercept and load dict. Match this exact output: {{out:mean x: 6.5\\nmean y: 70.25\\nmean point: (6.5, 70.25)\\nsum dx*dy: 706.5\\nsum dx^2: 143.0\\nslope: 4.94\\nintercept: 38.14\\nline: {'kind': 'line', 'slope': 4.94, 'intercept': 38.14, 'trained_on': 12} }}",
    "expected": "mean x: 6.5\nmean y: 70.25\nmean point: (6.5, 70.25)\nsum dx*dy: 706.5\nsum dx^2: 143.0\nslope: 4.94\nintercept: 38.14\nline: {'kind': 'line', 'slope': 4.94, 'intercept': 38.14, 'trained_on': 12}",
    "hint": "For each row set dx = x - mean_x and dy = y - mean_y. Slope is sum_xy divided by sum_xx, and intercept is mean_y minus slope times mean_x.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def mean_point\(rows\):)(?=[^]*sum_xy \+= dx \* dy)(?=[^]*sum_xx \+= dx \* dx)(?=[^]*load = \{)(?=[^]*print\("line:", load\))/,
      "message": "Fit a score load by hand and print its mean point, sums, slope and intercept.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "predict a score from hours",
    "ref": {
      "title": "predict a score from hours",
      "text": "Use the fitted line from the last lesson. Feed each hour value into predict_line and print the predicted score beside the actual score.",
      "code": "for hours, score in rows:\n    pred = predict_line(line, hours)\n    print(str(hours).ljust(8) + str(score).rjust(8) + str(round(pred, 2)).rjust(8))",
      "line": "Use the fitted line from the last lesson"
    },
    "lesson": {
      "lead": "Use the fitted line from the last lesson. Feed each hour value into predict_line and print the predicted score beside the actual score. The prediction is slope times hours plus intercept. This is the number the cut-off will turn into pass or fail in the next lesson.",
      "steps": [
        "Use the twelve fixed score rows and the fitted line dict.",
        "Define predict_line(line, x) returning slope * x + intercept.",
        "Print the aligned header hours, score and pred.",
        "Loop over rows and print each actual score beside its predicted score."
      ],
      "code": "rows = [\n    (1, 44),\n    (2, 43),\n    (3, 55),\n    (4, 58),\n    (5, 59),\n    (6, 69),\n    (7, 65),\n    (8, 77),\n    (9, 78),\n    (10, 83),\n    (11, 81),\n    (12, 93)\n]\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 4.29, \"intercept\": 39.2, \"trained_on\": 12}\nprint(\"hours\".ljust(8) + \"score\".rjust(8) + \"pred\".rjust(8))\nfor hours, score in rows:\n    pred = predict_line(line, hours)\n    print(str(hours).ljust(8) + str(score).rjust(8) + str(round(pred, 2)).rjust(8))",
      "tip": "The line predicts 43.49 for 1 hour and 90.68 for 12 hours. The predicted scores rise smoothly while the actual scores jump around the line. The prediction is the number that goes into the pass or fail cut-off next.",
      "output": "hours      score    pred\n1             44   43.49\n2             43   47.78\n3             55   52.07\n4             58   56.36\n5             59   60.65\n6             69   64.94\n7             65   69.23\n8             77   73.52\n9             78   77.81\n10            83    82.1\n11            81   86.39\n12            93   90.68\n"
    },
    "task": "Use the twelve fixed grade {{v:grade}} = [({{n:1}}, {{n:44}}), ({{n:2}}, {{n:48}}), ({{n:3}}, {{n:52}}), ({{n:4}}, {{n:58}}), ({{n:5}}, {{n:63}}), ({{n:6}}, {{n:67}}), ({{n:7}}, {{n:73}}), ({{n:8}}, {{n:77}}), ({{n:9}}, {{n:83}}), ({{n:10}}, {{n:88}}), ({{n:11}}, {{n:93}}), ({{n:12}}, {{n:97}})] and {{v:line}} = {{s:\"kind\"}}: {{s:\"line\"}}, {{s:\"slope\"}}: {{n:4.94}}, {{s:\"intercept\"}}: {{n:38.14}}, {{s:\"trained_on\"}}: {{n:12}}. Define {{fn:predict_line}} and print an aligned table of hours, score and predicted score for every row. Finish with the line slope and intercept. Match this output exactly: {{out:hours score pred\\n1 44 43.08\\n2 48 48.02\\n3 52 52.96\\n4 58 57.9\\n5 63 62.84\\n6 67 67.78\\n7 73 72.72\\n8 77 77.66\\n9 83 82.6\\n10 88 87.54\\n11 93 92.48\\n12 97 97.42\\nline slope: 4.94 intercept: 38.14}}",
    "expected": "hours score pred\n1 44 43.08\n2 48 48.02\n3 52 52.96\n4 58 57.9\n5 63 62.84\n6 67 67.78\n7 73 72.72\n8 77 77.66\n9 83 82.6\n10 88 87.54\n11 93 92.48\n12 97 97.42\nline slope: 4.94 intercept: 38.14",
    "hint": "predict_line returns line slope times hours plus intercept. Round each prediction to two decimal places.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def predict_line\(line, x\):)(?=[^]*pred = predict_line\(line, hours\))(?=[^]*print\("line slope:", line\["slope"\], "intercept:", line\["intercept"\]\))/,
      "message": "Predict a score from hours with the fitted line and print the table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "cut predicted score at sixty",
    "ref": {
      "title": "cut predicted score at sixty",
      "text": "Now turn the predicted score into pass or fail. Cut the predicted score at 60: a predicted score of 60 or more says pass, and less than 60 says fail.",
      "code": "passed = score >= 60\nguess = pred >= 60\nprint(str(hours).ljust(8) + str(passed).rjust(8) + str(round(pred, 2)).rjust(8) + str(guess).rjust(8))",
      "line": "Now turn the predicted score into pass or fail"
    },
    "lesson": {
      "lead": "Now turn the predicted score into pass or fail. Cut the predicted score at 60: a predicted score of 60 or more says pass, and less than 60 says fail. The actual passed answer is True when the real score is 60 or more. Print both answers side by side. The cut-off acts on the predicted number, not directly on hours.",
      "steps": [
        "Use the twelve fixed score rows and the fitted line dict.",
        "Define predict_line(line, x) and print the aligned header hours, passed, pred and guess.",
        "Loop over rows, predict the score, set passed = score >= 60 and guess = pred >= 60, and print the aligned row.",
        "Print the line that score 60 or more says pass."
      ],
      "code": "rows = [\n    (1, 44),\n    (2, 43),\n    (3, 55),\n    (4, 58),\n    (5, 59),\n    (6, 69),\n    (7, 65),\n    (8, 77),\n    (9, 78),\n    (10, 83),\n    (11, 81),\n    (12, 93)\n]\ndef predict_line(line, x):\n    return line[\"slope\"] * x + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 4.29, \"intercept\": 39.2, \"trained_on\": 12}\nprint(\"hours\".ljust(8) + \"passed\".rjust(8) + \"pred\".rjust(8) + \"guess\".rjust(8))\nfor hours, score in rows:\n    pred = predict_line(line, hours)\n    passed = score >= 60\n    guess = pred >= 60\n    print(str(hours).ljust(8) + str(passed).rjust(8) + str(round(pred, 2)).rjust(8) + str(guess).rjust(8))\nprint(\"score 60 or more says pass\")",
      "tip": "For 5 hours the line predicts 60.65, so the cut-off says pass, but the actual score is 59 and the real answer is False. That is one false yes. The other 11 rows match. The cut-off at 60 turns the predicted score into a pass or fail guess.",
      "output": "hours     passed    pred   guess\n1          False   43.49   False\n2          False   47.78   False\n3          False   52.07   False\n4          False   56.36   False\n5          False   60.65    True\n6           True   64.94    True\n7           True   69.23    True\n8           True   73.52    True\n9           True   77.81    True\n10          True    82.1    True\n11          True   86.39    True\n12          True   90.68    True\nscore 60 or more says pass\n"
    },
    "task": "Use the fifteen fixed project rank {{v:rank}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})]. Print an aligned table with header {{v:hours}} and {{v:passed}}, one row per line, then print the row count. Match this exact output: {{out:hours passed\\n3 false\\n3.5 false\\n4 false\\n4.5 false\\n4.5 false\\n5 false\\n5.5 false\\n5.5 true\\n6 true\\n6 true\\n6.5 true\\n7 true\\n7.5 true\\n7.5 true\\n8 true\\nproject rows: 15}}",
    "expected": "hours passed\n3 false\n3.5 false\n4 false\n4.5 false\n4.5 false\n5 false\n5.5 false\n5.5 true\n6 true\n6 true\n6.5 true\n7 true\n7.5 true\n7.5 true\n8 true\nproject rows: 15",
    "hint": "Loop over the fifteen pairs and print each padded row. Print project rank followed by len(rank) at the end.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rank = \[)(?=[^]*for hours, passed in rank:)(?=[^]*print\("project rows:", len\(rank\)\))/,
      "message": "Print the fifteen project rank as an aligned table with its row count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "score cut-off right and wrong",
    "ref": {
      "title": "score cut-off right and wrong",
      "text": "Count the right and wrong guesses for the score cut-off at 60. A guess is right when the pass or fail guess equals the real passed answer.",
      "code": "if guess == passed:\n    right += 1\nelse:\n    wrong += 1\nif guess and not passed:\n    false_yes += 1\nif not guess and passed:\n    missed_yes += 1",
      "line": "Count the right and wrong guesses for the score cut-off at 60"
    },
    "lesson": {
      "lead": "Count the right and wrong guesses for the score cut-off at 60. A guess is right when the pass or fail guess equals the real passed answer. At the same time count the two named mistakes. On the first twelve score rows the cut-off gets 11 right and 1 wrong, for 91.67%. The single wrong guess is a false yes at 5 hours.",
      "steps": [
        "Use the twelve fixed score rows and the fitted line dict.",
        "Loop over rows, predict the score and set passed and guess.",
        "Count right, wrong, false yes and missed yes.",
        "Print the counts, the accuracy fraction and the accuracy percent."
      ],
      "code": "rows = [\n    (1, 44),\n    (2, 43),\n    (3, 55),\n    (4, 58),\n    (5, 59),\n    (6, 69),\n    (7, 65),\n    (8, 77),\n    (9, 78),\n    (10, 83),\n    (11, 81),\n    (12, 93)\n]\ndef predict_line(line, rail):\n    return line[\"slope\"] * rail + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 4.29, \"intercept\": 39.2, \"trained_on\": 12}\nright = 0\nwrong = 0\nfalse_yes = 0\nmissed_yes = 0\nfor hours, score in rows:\n    pred = predict_line(line, hours)\n    passed = score >= 60\n    guess = pred >= 60\n    if guess == passed:\n        right += 1\n    else:\n        wrong += 1\n    if guess and not passed:\n        false_yes += 1\n    if not guess and passed:\n        missed_yes += 1\nprint(\"right:\", right, \"wrong:\", wrong)\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)\nprint(\"accuracy:\", right, \"/\", len(rows), \"=\", round(right / len(rows), 2))\nprint(\"accuracy percent:\", str(round(right / len(rows) * 100, 2)) + \"%\")",
      "tip": "The cut-off at 60 gets 11 right and 1 wrong on the first score rows. Accuracy is 11 / 12 = 0.92, or 91.67%. It makes 1 false yes and 0 missed yes.",
      "output": "right: 11 wrong: 1\nsaid yes when answer was no: 1\nsaid no when answer was yes: 0\naccuracy: 11 / 12 = 0.92\naccuracy percent: 91.67%\n"
    },
    "task": "Use the fifteen fixed project sign {{v:sign}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})]. Loop every cut-off from {{n:0}} to {{n:10}} in steps of {{n:0.5}}. For each cut-off print the cut-off, accuracy percent and balanced percent, keep the first best balanced accuracy, and print its cut-off with both percents. Match this exact output: {{out:cut-off: 0.0 accuracy: 53.33% balanced: 50.0%\\ncut-off: 0.5 accuracy: 53.33% balanced: 50.0%\\ncut-off: 1.0 accuracy: 53.33% balanced: 50.0%\\ncut-off: 1.5 accuracy: 53.33% balanced: 50.0%\\ncut-off: 2.0 accuracy: 53.33% balanced: 50.0%\\ncut-off: 2.5 accuracy: 53.33% balanced: 50.0%\\ncut-off: 3.0 accuracy: 60.0% balanced: 57.14%\\ncut-off: 3.5 accuracy: 66.67% balanced: 64.29%\\ncut-off: 4.0 accuracy: 73.33% balanced: 71.43%\\ncut-off: 4.5 accuracy: 86.67% balanced: 85.71%\\ncut-off: 5.0 accuracy: 93.33% balanced: 92.86%\\ncut-off: 5.5 accuracy: 93.33% balanced: 93.75%\\ncut-off: 6.0 accuracy: 80.0% balanced: 81.25%\\ncut-off: 6.5 accuracy: 73.33% balanced: 75.0%\\ncut-off: 7.0 accuracy: 66.67% balanced: 68.75%\\ncut-off: 7.5 accuracy: 53.33% balanced: 56.25%\\ncut-off: 8.0 accuracy: 46.67% balanced: 50.0%\\ncut-off: 8.5 accuracy: 46.67% balanced: 50.0%\\ncut-off: 9.0 accuracy: 46.67% balanced: 50.0%\\ncut-off: 9.5 accuracy: 46.67% balanced: 50.0%\\ncut-off: 10.0 accuracy: 46.67% balanced: 50.0%\\nbest cut-off: 5.5 accuracy: 93.33% balanced: 93.75%}}",
    "expected": "cut-off: 0.0 accuracy: 53.33% balanced: 50.0%\ncut-off: 0.5 accuracy: 53.33% balanced: 50.0%\ncut-off: 1.0 accuracy: 53.33% balanced: 50.0%\ncut-off: 1.5 accuracy: 53.33% balanced: 50.0%\ncut-off: 2.0 accuracy: 53.33% balanced: 50.0%\ncut-off: 2.5 accuracy: 53.33% balanced: 50.0%\ncut-off: 3.0 accuracy: 60.0% balanced: 57.14%\ncut-off: 3.5 accuracy: 66.67% balanced: 64.29%\ncut-off: 4.0 accuracy: 73.33% balanced: 71.43%\ncut-off: 4.5 accuracy: 86.67% balanced: 85.71%\ncut-off: 5.0 accuracy: 93.33% balanced: 92.86%\ncut-off: 5.5 accuracy: 93.33% balanced: 93.75%\ncut-off: 6.0 accuracy: 80.0% balanced: 81.25%\ncut-off: 6.5 accuracy: 73.33% balanced: 75.0%\ncut-off: 7.0 accuracy: 66.67% balanced: 68.75%\ncut-off: 7.5 accuracy: 53.33% balanced: 56.25%\ncut-off: 8.0 accuracy: 46.67% balanced: 50.0%\ncut-off: 8.5 accuracy: 46.67% balanced: 50.0%\ncut-off: 9.0 accuracy: 46.67% balanced: 50.0%\ncut-off: 9.5 accuracy: 46.67% balanced: 50.0%\ncut-off: 10.0 accuracy: 46.67% balanced: 50.0%\nbest cut-off: 5.5 accuracy: 93.33% balanced: 93.75%",
    "hint": "Count true positives and true negatives inside the row loop. Use balanced accuracy to choose the kept cut-off, not plain accuracy.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*sign = \[)(?=[^]*for step in range\(21\):)(?=[^]*if balanced > best_bal:)(?=[^]*print\("best cut-off:", best_cut)/,
      "message": "Loop over every cut-off on the project sign and keep the first best balanced accuracy.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "balanced accuracy score cut-off",
    "ref": {
      "title": "balanced accuracy score cut-off",
      "text": "Find balanced accuracy for the score cut-off on the same twelve rows. Count how many real pass rows are caught and how many real fail rows are caught.",
      "code": "yes_share = tp / yes_total\nno_share = tn / no_total\nbalanced = (yes_share + no_share) / 2\nprint(\"balanced accuracy:\", round(balanced, 2))",
      "line": "Find balanced accuracy for the score cut-off on the same twelve rows"
    },
    "lesson": {
      "lead": "Find balanced accuracy for the score cut-off on the same twelve rows. Count how many real pass rows are caught and how many real fail rows are caught. On the first score rows the cut-off catches all 7 passes and 4 of 5 fails. The shares are 1.0 and 0.8, so balanced accuracy is 0.9. Plain accuracy is 0.92, close because the two answers are not too uneven.",
      "steps": [
        "Use the twelve fixed score rows and the fitted line dict.",
        "Loop over rows, predict the score, set passed and guess, and count the right guesses and the two caught shares.",
        "Compute both shares, balanced accuracy and plain accuracy.",
        "Print the two shares, balanced accuracy and plain accuracy."
      ],
      "code": "rows = [\n    (1, 44),\n    (2, 43),\n    (3, 55),\n    (4, 58),\n    (5, 59),\n    (6, 69),\n    (7, 65),\n    (8, 77),\n    (9, 78),\n    (10, 83),\n    (11, 81),\n    (12, 93)\n]\ndef predict_line(line, sill):\n    return line[\"slope\"] * sill + line[\"intercept\"]\nline = {\"kind\": \"line\", \"slope\": 4.29, \"intercept\": 39.2, \"trained_on\": 12}\nright = 0\nyes_total = 0\nno_total = 0\ntp = 0\ntn = 0\nfor hours, score in rows:\n    pred = predict_line(line, hours)\n    passed = score >= 60\n    guess = pred >= 60\n    if guess == passed:\n        right += 1\n    if passed:\n        yes_total += 1\n    else:\n        no_total += 1\n    if guess and passed:\n        tp += 1\n    if not guess and not passed:\n        tn += 1\nyes_share = tp / yes_total\nno_share = tn / no_total\nbalanced = (yes_share + no_share) / 2\naccuracy = right / len(rows)\nprint(\"real yes caught:\", tp, \"of\", yes_total, \"=\", round(yes_share, 2))\nprint(\"real no caught:\", tn, \"of\", no_total, \"=\", round(no_share, 2))\nprint(\"balanced accuracy:\", round(balanced, 2))\nprint(\"plain accuracy:\", round(accuracy, 2))",
      "tip": "The cut-off catches all 7 real pass rows and 4 of 5 real fail rows. The shares are 1.0 and 0.8, so balanced accuracy is 0.9. Plain accuracy is 0.92. Balanced accuracy is a little lower because one real fail row was called a pass.",
      "output": "real yes caught: 7 of 7 = 1.0\nreal no caught: 4 of 5 = 0.8\nbalanced accuracy: 0.9\nplain accuracy: 0.92\n"
    },
    "task": "Use the fifteen fixed project flag {{v:flag}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})] and set {{v:cutoff}} to {{n:5.5}}. Count right, wrong, false yes and missed yes guesses, plus true positives and true negatives. Print the two named mistakes, right and wrong, accuracy fraction and balanced accuracy. Match this exact output: {{out:cut-off: 5.5\\nsaid yes when answer was no: 0\\nsaid no when answer was yes: 1\\nright: 14 wrong: 1\\naccuracy: 14 / 15 = 0.93\\nbalanced accuracy: 0.94}}",
    "expected": "cut-off: 5.5\nsaid yes when answer was no: 0\nsaid no when answer was yes: 1\nright: 14 wrong: 1\naccuracy: 14 / 15 = 0.93\nbalanced accuracy: 0.94",
    "hint": "A false yes is guess and not passed; a missed yes is not guess and passed. Balanced accuracy is the average of the true positive and true negative shares.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 5\.5)(?=[^]*if guess and not passed:)(?=[^]*balanced = \(tp \/ yes_total \+ tn \/ no_total\) \/ 2)/,
      "message": "Print the project mistakes and scores at cut-off 5.5.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "your beacon score line",
    "intro": "No new words. Fit a score line to your own pairs and check accuracy.",
    "task": "Make your own list {{v:beacon}} of at least six pairs (hours, score). Define {{fn:mean_point}}(rows) and {{fn:predict_line}}(line, x), fit the line by hand with a slope loop and an intercept, and predict each score from the line. Guess pass when the score or prediction is at least your own cut-off. Print the mean point, the line dict, named mistake counts, accuracy fraction and percent, real yes and real no caught, and balanced accuracy, each after a clear word label such as {{s:\"accuracy percent:\"}} or {{s:\"balanced accuracy:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+mean_point\s*\(\s*\w+\s*\))(?=[\s\S]*def\s+predict_line\s*\(\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*line\s*=\s*\{)(?=[\s\S]*print\s*\()/,
      "message": "Define mean_point and predict_line, fit your line, then print its accuracy and balanced accuracy with labels."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "project rows and chosen cut-off",
    "ref": {
      "title": "project rows and chosen cut-off",
      "text": "Start the small project with a fixed table of 15 rows. Each row is hours studied and passed as True or False.",
      "code": "print(\"hours\".ljust(8) + \"passed\".rjust(8))\nfor hours, passed in rows:\n    print(str(hours).ljust(8) + str(passed).rjust(8))\nprint(\"project rows:\", len(rows))",
      "line": "Start the small project with a fixed table of 15 rows"
    },
    "lesson": {
      "lead": "Start the small project with a fixed table of 15 rows. Each row is hours studied and passed as True or False. This set has 7 yes rows and 8 no rows. Print the 15 rows as an aligned table before choosing a cut-off.",
      "steps": [
        "Use the fifteen fixed project rows.",
        "Print the aligned header hours and passed.",
        "Loop over rows and print each aligned row.",
        "Print the project row count."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\nprint(\"hours\".ljust(8) + \"passed\".rjust(8))\nfor hours, passed in rows:\n    print(str(hours).ljust(8) + str(passed).rjust(8))\nprint(\"project rows:\", len(rows))",
      "tip": "The project has 15 rows. Hours run from 3.5 to 8.0. Seven rows are True and eight are False. The rows overlap around 5 to 6.5 hours, so no single cut-off will be perfect.",
      "output": "hours     passed\n3.5        False\n4          False\n4.5        False\n4.5        False\n5          False\n5          False\n5.5        False\n5.5         True\n6          False\n6           True\n6.5         True\n7           True\n7           True\n7.5         True\n8           True\nproject rows: 15\n"
    },
    "task": "Use the fifteen fixed project switch {{v:switch}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})]. Print the aligned hours and passed table and finish with the row count. Match this exact output: {{out:hours passed\\n3 false\\n3.5 false\\n4 false\\n4.5 false\\n4.5 false\\n5 false\\n5.5 false\\n5.5 true\\n6 true\\n6 true\\n6.5 true\\n7 true\\n7.5 true\\n7.5 true\\n8 true\\nrows: 15}}",
    "expected": "hours passed\n3 false\n3.5 false\n4 false\n4.5 false\n4.5 false\n5 false\n5.5 false\n5.5 true\n6 true\n6 true\n6.5 true\n7 true\n7.5 true\n7.5 true\n8 true\nrows: 15",
    "hint": "Print the header, loop over switch with padded columns, then print switch followed by len(switch).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*switch = \[)(?=[^]*for hours, passed in switch:)(?=[^]*print\("rows:", len\(switch\)\))/,
      "message": "Print the fifteen project switch and their count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "project cut-off loop",
    "ref": {
      "title": "project cut-off loop",
      "text": "Loop over every cut-off from 0 to 10 in steps of 0.5 on the project rows. Print plain accuracy and balanced accuracy for each cut-off. Keep the cut-off with the highest balanced accuracy. On these 15 rows the best cut-off is 5.0, with accuracy 86.67% and balanced accuracy 87.5%.",
      "code": "for step in range(21):\n    cutoff = step * 0.5\n    accuracy = right / len(rows)\n    balanced = (tp / yes_total + tn / no_total) / 2\n    print(\"cut-off:\", cutoff, \"accuracy:\", accuracy, \"balanced:\", balanced)",
      "line": "Loop over every cut-off from 0 to 10 in steps of 0.5 on the project rows"
    },
    "lesson": {
      "lead": "Loop over every cut-off from 0 to 10 in steps of 0.5 on the project rows. Print plain accuracy and balanced accuracy for each cut-off. Keep the cut-off with the highest balanced accuracy. On these 15 rows the best cut-off is 5.0, with accuracy 86.67% and balanced accuracy 87.5%.",
      "steps": [
        "Use the fifteen fixed project rows and start best_bal = -1.",
        "Loop step from 0 to 20, set cutoff = step * 0.5, and count right, the two mistakes, the two totals, tp and tn.",
        "Compute accuracy and balanced accuracy, print both, and keep the best cut-off by balanced accuracy.",
        "Print the best cut-off with its accuracy and balanced accuracy."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\nbest_cut = 0\nbest_bal = -1\nbest_acc = 0\nbest_false_yes = 0\nbest_missed_yes = 0\nfor step in range(21):\n    cutoff = step * 0.5\n    right = 0\n    false_yes = 0\n    missed_yes = 0\n    yes_total = 0\n    no_total = 0\n    tp = 0\n    tn = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess == passed:\n            right += 1\n        else:\n            if guess:\n                false_yes += 1\n            else:\n                missed_yes += 1\n        if passed:\n            yes_total += 1\n        else:\n            no_total += 1\n        if guess and passed:\n            tp += 1\n        if not guess and not passed:\n            tn += 1\n    accuracy = right / len(rows)\n    balanced = (tp / yes_total + tn / no_total) / 2\n    print(\"cut-off:\", cutoff, \"accuracy:\", str(round(accuracy * 100, 2)) + \"%\", \"balanced:\", str(round(balanced * 100, 2)) + \"%\")\n    if balanced > best_bal:\n        best_bal = balanced\n        best_cut = cutoff\n        best_acc = accuracy\n        best_false_yes = false_yes\n        best_missed_yes = missed_yes\nprint(\"best cut-off:\", best_cut)\nprint(\"accuracy percent:\", str(round(best_acc * 100, 2)) + \"%\")\nprint(\"balanced percent:\", str(round(best_bal * 100, 2)) + \"%\")",
      "tip": "The loop prints 21 lines. The best cut-off by balanced accuracy is 5.0, with accuracy 86.67% and balanced accuracy 87.5%. Cut-off 5.5 ties on accuracy but has slightly lower balanced accuracy, so 5.0 is kept.",
      "output": "cut-off: 0.0 accuracy: 46.67% balanced: 50.0%\ncut-off: 0.5 accuracy: 46.67% balanced: 50.0%\ncut-off: 1.0 accuracy: 46.67% balanced: 50.0%\ncut-off: 1.5 accuracy: 46.67% balanced: 50.0%\ncut-off: 2.0 accuracy: 46.67% balanced: 50.0%\ncut-off: 2.5 accuracy: 46.67% balanced: 50.0%\ncut-off: 3.0 accuracy: 46.67% balanced: 50.0%\ncut-off: 3.5 accuracy: 53.33% balanced: 56.25%\ncut-off: 4.0 accuracy: 60.0% balanced: 62.5%\ncut-off: 4.5 accuracy: 73.33% balanced: 75.0%\ncut-off: 5.0 accuracy: 86.67% balanced: 87.5%\ncut-off: 5.5 accuracy: 86.67% balanced: 86.61%\ncut-off: 6.0 accuracy: 86.67% balanced: 85.71%\ncut-off: 6.5 accuracy: 80.0% balanced: 78.57%\ncut-off: 7.0 accuracy: 66.67% balanced: 64.29%\ncut-off: 7.5 accuracy: 60.0% balanced: 57.14%\ncut-off: 8.0 accuracy: 53.33% balanced: 50.0%\ncut-off: 8.5 accuracy: 53.33% balanced: 50.0%\ncut-off: 9.0 accuracy: 53.33% balanced: 50.0%\ncut-off: 9.5 accuracy: 53.33% balanced: 50.0%\ncut-off: 10.0 accuracy: 53.33% balanced: 50.0%\nbest cut-off: 5.0\naccuracy percent: 86.67%\nbalanced percent: 87.5%\n"
    },
    "task": "Use the fifteen fixed project lever {{v:lever}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})]. Loop every cut-off from {{n:0}} to {{n:10}} in steps of {{n:0.5}}, count right and wrong guesses, and compute accuracy and balanced accuracy. Print every cut-off with both percents, then print the first cut-off with the best balanced accuracy. Match this exact output: {{out:cut-off: 0.0 accuracy: 53.33% balanced: 50.0%\\ncut-off: 0.5 accuracy: 53.33% balanced: 50.0%\\ncut-off: 1.0 accuracy: 53.33% balanced: 50.0%\\ncut-off: 1.5 accuracy: 53.33% balanced: 50.0%\\ncut-off: 2.0 accuracy: 53.33% balanced: 50.0%\\ncut-off: 2.5 accuracy: 53.33% balanced: 50.0%\\ncut-off: 3.0 accuracy: 60.0% balanced: 57.14%\\ncut-off: 3.5 accuracy: 66.67% balanced: 64.29%\\ncut-off: 4.0 accuracy: 73.33% balanced: 71.43%\\ncut-off: 4.5 accuracy: 86.67% balanced: 85.71%\\ncut-off: 5.0 accuracy: 93.33% balanced: 92.86%\\ncut-off: 5.5 accuracy: 93.33% balanced: 93.75%\\ncut-off: 6.0 accuracy: 80.0% balanced: 81.25%\\ncut-off: 6.5 accuracy: 73.33% balanced: 75.0%\\ncut-off: 7.0 accuracy: 66.67% balanced: 68.75%\\ncut-off: 7.5 accuracy: 53.33% balanced: 56.25%\\ncut-off: 8.0 accuracy: 46.67% balanced: 50.0%\\ncut-off: 8.5 accuracy: 46.67% balanced: 50.0%\\ncut-off: 9.0 accuracy: 46.67% balanced: 50.0%\\ncut-off: 9.5 accuracy: 46.67% balanced: 50.0%\\ncut-off: 10.0 accuracy: 46.67% balanced: 50.0%\\nbest cut-off: 5.5 accuracy: 93.33% balanced: 93.75%}}",
    "expected": "cut-off: 0.0 accuracy: 53.33% balanced: 50.0%\ncut-off: 0.5 accuracy: 53.33% balanced: 50.0%\ncut-off: 1.0 accuracy: 53.33% balanced: 50.0%\ncut-off: 1.5 accuracy: 53.33% balanced: 50.0%\ncut-off: 2.0 accuracy: 53.33% balanced: 50.0%\ncut-off: 2.5 accuracy: 53.33% balanced: 50.0%\ncut-off: 3.0 accuracy: 60.0% balanced: 57.14%\ncut-off: 3.5 accuracy: 66.67% balanced: 64.29%\ncut-off: 4.0 accuracy: 73.33% balanced: 71.43%\ncut-off: 4.5 accuracy: 86.67% balanced: 85.71%\ncut-off: 5.0 accuracy: 93.33% balanced: 92.86%\ncut-off: 5.5 accuracy: 93.33% balanced: 93.75%\ncut-off: 6.0 accuracy: 80.0% balanced: 81.25%\ncut-off: 6.5 accuracy: 73.33% balanced: 75.0%\ncut-off: 7.0 accuracy: 66.67% balanced: 68.75%\ncut-off: 7.5 accuracy: 53.33% balanced: 56.25%\ncut-off: 8.0 accuracy: 46.67% balanced: 50.0%\ncut-off: 8.5 accuracy: 46.67% balanced: 50.0%\ncut-off: 9.0 accuracy: 46.67% balanced: 50.0%\ncut-off: 9.5 accuracy: 46.67% balanced: 50.0%\ncut-off: 10.0 accuracy: 46.67% balanced: 50.0%\nbest cut-off: 5.5 accuracy: 93.33% balanced: 93.75%",
    "hint": "Count true positives and true negatives for balanced accuracy. Inside the loop print one line per cut-off and keep the first best by balanced accuracy.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for step in range\(21\):)(?=[^]*balanced = \(tp \/ yes_total \+ tn \/ no_total\) \/ 2)(?=[^]*if balanced > best_bal:)(?=[^]*best_cut = cutoff)/,
      "message": "Loop over every cut-off on the project lever and keep the best balanced accuracy.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "project mistakes and scores",
    "ref": {
      "title": "project mistakes and scores",
      "text": "Use the chosen cut-off 5.0 on the project rows. Print the two named mistake counts, then print the accuracy and balanced accuracy at that cut-off. On these 15 rows cut-off 5.0 makes 2 false yes and 0 missed yes. Accuracy is 13 of 15, or 0.87. Balanced accuracy is 0.88.",
      "code": "cutoff = 5.0\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)\nprint(\"accuracy:\", right, \"/\", len(rows), \"=\", round(right / len(rows), 2))\nprint(\"balanced accuracy:\", round(balanced, 2))",
      "line": "Use the chosen cut-off 5.0 on the project rows"
    },
    "lesson": {
      "lead": "Use the chosen cut-off 5.0 on the project rows. Print the two named mistake counts, then print the accuracy and balanced accuracy at that cut-off. On these 15 rows cut-off 5.0 makes 2 false yes and 0 missed yes. Accuracy is 13 of 15, or 0.87. Balanced accuracy is 0.88.",
      "steps": [
        "Use the fifteen fixed project rows and set cutoff = 5.5.",
        "Loop over rows with guess = hours > cutoff and count right, wrong, false yes, missed yes, tp, tn and both totals.",
        "Print the cut-off and the two named mistakes, then right and wrong.",
        "Print the accuracy fraction and the balanced accuracy rounded to two decimals."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\ncutoff = 5.0\nright = 0\nwrong = 0\nfalse_yes = 0\nmissed_yes = 0\nyes_total = 0\nno_total = 0\ntp = 0\ntn = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    else:\n        wrong += 1\n        if guess:\n            false_yes += 1\n        else:\n            missed_yes += 1\n    if passed:\n        yes_total += 1\n    else:\n        no_total += 1\n    if guess and passed:\n        tp += 1\n    if not guess and not passed:\n        tn += 1\nprint(\"cut-off:\", cutoff)\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)\nprint(\"right:\", right, \"wrong:\", wrong)\nprint(\"accuracy:\", right, \"/\", len(rows), \"=\", round(right / len(rows), 2))\nprint(\"balanced accuracy:\", round((tp / yes_total + tn / no_total) / 2, 2))",
      "tip": "At cut-off 5.0 the project rows give 2 false yes and 0 missed yes. Right is 13 and wrong is 2, so accuracy is 13 / 15 = 0.87. Balanced accuracy is 0.88. The two false yes rows are the ones at 5.5 and 6.0 hours that did not pass.",
      "output": "cut-off: 5.0\nsaid yes when answer was no: 2\nsaid no when answer was yes: 0\nright: 13 wrong: 2\naccuracy: 13 / 15 = 0.87\nbalanced accuracy: 0.88\n"
    },
    "task": "Use the fifteen fixed project dial {{v:dial}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})] at {{v:cutoff}} = {{n:5.5}}. Count right, wrong, false yes, missed yes, true positives and true negatives. Print the mistakes, the right and wrong counts, the accuracy fraction and the balanced accuracy. Match this exact output: {{out:cut-off: 5.5\\nsaid yes when answer was no: 0\\nsaid no when answer was yes: 1\\nright: 14 wrong: 1\\naccuracy: 14 / 15 = 0.93\\nbalanced accuracy: 0.94}}",
    "expected": "cut-off: 5.5\nsaid yes when answer was no: 0\nsaid no when answer was yes: 1\nright: 14 wrong: 1\naccuracy: 14 / 15 = 0.93\nbalanced accuracy: 0.94",
    "hint": "Count a false yes when guess is yes but passed is False. Balanced accuracy averages the yes caught share and the no caught share.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 5\.5)(?=[^]*if guess and not passed:)(?=[^]*if not guess and not passed:)(?=[^]*print\("balanced accuracy:", round\(balanced, 2\)\))/,
      "message": "Report the project mistakes and balances at cut-off 5.5.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "three new rows guessed",
    "ref": {
      "title": "three new rows guessed",
      "text": "Use the chosen cut-off 5.0 to guess three new rows: 4.5, 5.5 and 7.5 hours. The cut-off rule is the same: more than 5.0 says yes, and any other number says no. Print the three new rows as an aligned table with hours and guess. The model guesses no, yes and yes.",
      "code": "cutoff = 5.0\nnew_hours = [4.5, 5.5, 7.5]\nprint(\"hours\".ljust(8) + \"guess\".rjust(8))\nfor hours in new_hours:\n    guess = hours > cutoff\n    print(str(hours).ljust(8) + str(guess).rjust(8))",
      "line": "Use the chosen cut-off 5.0 to guess three new rows: 4.5, 5.5 and 7.5 hours"
    },
    "lesson": {
      "lead": "Use the chosen cut-off 5.0 to guess three new rows: 4.5, 5.5 and 7.5 hours. The cut-off rule is the same: more than 5.0 says yes, and any other number says no. Print the three new rows as an aligned table with hours and guess. The model guesses no, yes and yes.",
      "steps": [
        "Set cutoff = 5.5 and new_hours = [5.5, 6.5, 7.5].",
        "Print the aligned header hours and guess.",
        "Loop over new_hours, set guess = hours > cutoff, and print the aligned row.",
        "Print the cut-off used."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\ncutoff = 5.0\nnew_hours = [4.5, 5.5, 7.5]\nprint(\"hours\".ljust(8) + \"guess\".rjust(8))\nfor hours in new_hours:\n    guess = hours > cutoff\n    print(str(hours).ljust(8) + str(guess).rjust(8))\nprint(\"cut-off:\", cutoff)",
      "tip": "At cut-off 5.0 the new rows give False, True and True. The row at 5.5 hours gets yes because 5.5 is more than 5.0. The cut-off turns each new hour value into a yes or no guess.",
      "output": "hours      guess\n4.5        False\n5.5         True\n7.5         True\ncut-off: 5.0\n"
    },
    "task": "Use {{v:new_hours}} = [{{n:5}}, {{n:6}}, {{n:7}}] and {{v:cutoff}} = {{n:5.5}}. Define {{fn:predict}} returning whether hours is greater than cutoff. Print an aligned table of hours and guess, then the cut-off and row count. Match this exact output: {{out:hours guess\\n5.0 false\\n6.0 true\\n7.0 true\\ncut-off: 5.5\\nrows shown: 3}}",
    "expected": "hours guess\n5.0 false\n6.0 true\n7.0 true\ncut-off: 5.5\nrows shown: 3",
    "hint": "Call predict for each hour. Each guess is True when hours is greater than 5.5, otherwise False.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*new_hours = \[5\.0, 6\.0, 7\.0\])(?=[^]*guess = predict\(hours, cutoff\))(?=[^]*print\("rows shown:", len\(new_hours\)\))/,
      "message": "Guess the three new hours with the chosen cut-off in an aligned table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "project compact report",
    "ref": {
      "title": "project compact report",
      "text": "Put the whole project in one compact report. Print the row count, the chosen cut-off, the accuracy, the balanced accuracy, both named mistake counts and the three new guesses.",
      "code": "print(\"rows:\", len(rows))\nprint(\"best cut-off:\", best_cut)\nprint(\"accuracy:\", best_right, \"/\", len(rows), \"=\", round(best_right / len(rows), 2))\nprint(\"balanced accuracy:\", round(best_bal, 2))\nprint(\"said yes when answer was no:\", best_false_yes)\nprint(\"said no when answer was yes:\", best_missed_yes)\nprint(\"new guesses:\", guesses)",
      "line": "Put the whole project in one compact report"
    },
    "lesson": {
      "lead": "Put the whole project in one compact report. Print the row count, the chosen cut-off, the accuracy, the balanced accuracy, both named mistake counts and the three new guesses. This is the report you can read at a glance after the loop has picked the cut-off.",
      "steps": [
        "Use the fifteen fixed project rows and set cutoff = 5.0.",
        "Count right, false yes, missed yes, tp, tn and both totals, then compute accuracy and balanced accuracy.",
        "Build new_guesses for new_hours = [4.5, 5.5, 7.5] with hours > cutoff.",
        "Print the compact report lines."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\ncutoff = 5.0\nright = 0\nfalse_yes = 0\nmissed_yes = 0\nyes_total = 0\nno_total = 0\ntp = 0\ntn = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    else:\n        if guess:\n            false_yes += 1\n        else:\n            missed_yes += 1\n    if passed:\n        yes_total += 1\n    else:\n        no_total += 1\n    if guess and passed:\n        tp += 1\n    if not guess and not passed:\n        tn += 1\naccuracy = right / len(rows)\nbalanced = (tp / yes_total + tn / no_total) / 2\nnew_hours = [4.5, 5.5, 7.5]\nnew_guesses = [hours > cutoff for hours in new_hours]\nprint(\"rows:\", len(rows))\nprint(\"cut-off:\", cutoff)\nprint(\"accuracy:\", right, \"/\", len(rows), \"=\", round(accuracy, 2))\nprint(\"balanced accuracy:\", round(balanced, 2))\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)\nprint(\"new guesses:\", new_guesses)",
      "tip": "The report shows 15 rows, cut-off 5.0, accuracy 13 / 15 = 0.87, balanced accuracy 0.88, 2 false yes, 0 missed yes, and new guesses [False, True, True]. The two mistake counts and the balanced accuracy tell you what the single accuracy number hides.",
      "output": "rows: 15\ncut-off: 5.0\naccuracy: 13 / 15 = 0.87\nbalanced accuracy: 0.88\nsaid yes when answer was no: 2\nsaid no when answer was yes: 0\nnew guesses: [False, True, True]\n"
    },
    "task": "Use the fifteen fixed project knob {{v:knob}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})]. Loop every cut-off from {{n:0}} to {{n:10}} in steps of {{n:0.5}} and keep the first cut-off with the best balanced accuracy. Print the row count, best cut-off, accuracy fraction, balanced accuracy, false yes count and missed yes count. Match this exact output: {{out:rows: 15\\nbest cut-off: 5.5\\naccuracy: 14 / 15 = 0.93\\nbalanced accuracy: 0.94\\nsaid yes when answer was no: 0\\nsaid no when answer was yes: 1}}",
    "expected": "rows: 15\nbest cut-off: 5.5\naccuracy: 14 / 15 = 0.93\nbalanced accuracy: 0.94\nsaid yes when answer was no: 0\nsaid no when answer was yes: 1",
    "hint": "Keep the right count and both named mistake counts from the winning cut-off. Accuracy is best_right divided by the row count.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for step in range\(21\):)(?=[^]*if balanced > best_bal:)(?=[^]*best_false_yes = false_yes)(?=[^]*print\("balanced accuracy:", round\(best_bal, 2\)\))/,
      "message": "Build the compact project report from the best balanced-accuracy cut-off.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "score line then cut-off search",
    "intro": "Fit a score line from hours and scores, search score cut-offs by balanced accuracy and compare the winner with cut-off 55.",
    "task": "Use the nine fixed triples {{v:rows}} = [(2, 45, {{v:False}}), (3, 52, {{v:False}}), (4, 58, {{v:True}}), (5, 63, {{v:False}}), (6, 70, {{v:True}}), (7, 74, {{v:True}}), (8, 82, {{v:False}}), (9, 88, {{v:True}}), (10, 95, {{v:True}})] as (hours, score, passed). Fit score = slope * hours + intercept by hand. Loop score cut-offs 0 to 100 in steps of 5; guess passed when predicted score > cut-off. Keep the first best balanced cut-off. Print rows count, slope and intercept to {{n:2}} decimals, kept cut-off, accuracy and balanced percents, named mistakes, balanced percent at cut-off 55, whether kept beats 55, and predicted score/guess for new hours {{v:new_hours}} = [4.5, 6.5, 7.5]. Match: {{out:rows: 9\\nline slope: 6.12 intercept: 32.97\\nbest cut-off: 65\\naccuracy percent: 77.78%\\nbalanced percent: 77.50%\\nsaid yes when answer was no: 1\\nsaid no when answer was yes: 1\\ncut 55 balanced percent: 75.00%\\nkept cut-off beats cut 55: true\\nhours score guess\\n4.5 60.49 false\\n6.5 72.72 true\\n7.5 78.84 true}}",
    "expected": "rows: 9\nline slope: 6.12 intercept: 32.97\nbest cut-off: 65\naccuracy percent: 77.78%\nbalanced percent: 77.50%\nsaid yes when answer was no: 1\nsaid no when answer was yes: 1\ncut 55 balanced percent: 75.00%\nkept cut-off beats cut 55: true\nhours score guess\n4.5 60.49 false\n6.5 72.72 true\n7.5 78.84 true",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_line)(?=[\s\S]*range\s*\(\s*0\s*,\s*101\s*,\s*5\s*\))(?=[\s\S]*cut 55)(?=[\s\S]*new_hours)/,
      "message": "Fit the score line, search score cut-offs by balanced accuracy and compare with cut-off 55."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "a low cut-off says yes too much",
    "ref": {
      "title": "a low cut-off says yes too much",
      "text": "A cut-off that is too low says yes to almost everyone. On the fifteen project rows, cut-off 3.0 is below every hour value, so the rule says yes to all 15 rows. It catches every real pass, but it also says yes to all 8 rows that did not pass. Those 8 false yes guesses cost a lot: accuracy drops to 46.67%, and balanced accuracy is only 0.5.",
      "code": "cutoff = 3.0\nfor hours, passed in rows:\n    guess = hours > cutoff\nprint(\"yes guesses:\", 15, \"false yes:\", 8)",
      "line": "A cut-off that is too low says yes to almost everyone"
    },
    "lesson": {
      "lead": "A cut-off that is too low says yes to almost everyone. On the fifteen project rows, cut-off 3.0 is below every hour value, so the rule says yes to all 15 rows. It catches every real pass, but it also says yes to all 8 rows that did not pass. Those 8 false yes guesses cost a lot: accuracy drops to 46.67%, and balanced accuracy is only 0.5.",
      "steps": [
        "Use the fifteen fixed project rows and set cutoff = 3.0.",
        "Loop over rows and count yes guesses, right, false yes, missed yes, tp, tn and both totals.",
        "Print the cut-off, yes guesses, the two mistakes, right and wrong.",
        "Print accuracy percent and balanced accuracy."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\ncutoff = 3.0\nyes_guesses = 0\nright = 0\nfalse_yes = 0\nmissed_yes = 0\nyes_total = 0\nno_total = 0\ntp = 0\ntn = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess:\n        yes_guesses += 1\n    if guess == passed:\n        right += 1\n    else:\n        if guess:\n            false_yes += 1\n        else:\n            missed_yes += 1\n    if passed:\n        yes_total += 1\n    else:\n        no_total += 1\n    if guess and passed:\n        tp += 1\n    if not guess and not passed:\n        tn += 1\nprint(\"cut-off:\", cutoff)\nprint(\"yes guesses:\", yes_guesses)\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)\nprint(\"right:\", right, \"wrong:\", len(rows) - right)\nprint(\"accuracy percent:\", str(round(right / len(rows) * 100, 2)) + \"%\")\nprint(\"balanced accuracy:\", round((tp / yes_total + tn / no_total) / 2, 2))",
      "tip": "At cut-off 3.0 all 15 rows get yes. It catches all 7 real pass rows, but makes 8 false yes guesses and 0 missed yes. Right is 7 and wrong is 8, so accuracy is 46.67% and balanced accuracy is 0.5. The low cut-off misses every real fail row.",
      "output": "cut-off: 3.0\nyes guesses: 15\nsaid yes when answer was no: 8\nsaid no when answer was yes: 0\nright: 7 wrong: 8\naccuracy percent: 46.67%\nbalanced accuracy: 0.5\n"
    },
    "task": "Use the fifteen fixed project gauge {{v:gauge}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})] and set {{v:cutoff}} to {{n:1}}. Count yes guesses and right guesses, then print the cut-off, yes guesses, right and accuracy percent. End with {{s:\"too low says yes to every row\"}}. Match this exact output: {{out:cut-off: 1 yes guesses: 15 right: 8 accuracy: 53.33%\\ntoo low says yes to every row}}",
    "expected": "cut-off: 1 yes guesses: 15 right: 8 accuracy: 53.33%\ntoo low says yes to every row",
    "hint": "A cut-off of 1 is below every hours value, so every guess is True. Only the passed True gauge count as right.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 1)(?=[^]*yes_guesses \+= 1)(?=[^]*if guess == passed:)(?=[^]*print\("too low says yes to every row"\))/,
      "message": "Show that a cut-off of 1 says yes to every project row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "a high cut-off says no too much",
    "ref": {
      "title": "a high cut-off says no too much",
      "text": "A cut-off that is too high says no to almost everyone. On the same fifteen project rows, cut-off 8.0 is at the largest hour value, and the rule uses strictly more than the cut-off, so every row gets no. It catches every real fail, but it misses all 7 real pass rows. The 7 missed yes guesses drop accuracy to 53.33%, and balanced accuracy is only 0.5.",
      "code": "cutoff = 8.0\nfor hours, passed in rows:\n    guess = hours > cutoff\nprint(\"yes guesses:\", 0, \"missed yes:\", 7)",
      "line": "A cut-off that is too high says no to almost everyone"
    },
    "lesson": {
      "lead": "A cut-off that is too high says no to almost everyone. On the same fifteen project rows, cut-off 8.0 is at the largest hour value, and the rule uses strictly more than the cut-off, so every row gets no. It catches every real fail, but it misses all 7 real pass rows. The 7 missed yes guesses drop accuracy to 53.33%, and balanced accuracy is only 0.5.",
      "steps": [
        "Use the fifteen fixed project rows and set cutoff = 8.0.",
        "Loop over rows and count yes guesses, right, false yes, missed yes, tp, tn and both totals.",
        "Print the cut-off, yes guesses, the two mistakes, right and wrong.",
        "Print accuracy percent and balanced accuracy."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\ncutoff = 8.0\nyes_guesses = 0\nright = 0\nfalse_yes = 0\nmissed_yes = 0\nyes_total = 0\nno_total = 0\ntp = 0\ntn = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess:\n        yes_guesses += 1\n    if guess == passed:\n        right += 1\n    else:\n        if guess:\n            false_yes += 1\n        else:\n            missed_yes += 1\n    if passed:\n        yes_total += 1\n    else:\n        no_total += 1\n    if guess and passed:\n        tp += 1\n    if not guess and not passed:\n        tn += 1\nprint(\"cut-off:\", cutoff)\nprint(\"yes guesses:\", yes_guesses)\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)\nprint(\"right:\", right, \"wrong:\", len(rows) - right)\nprint(\"accuracy percent:\", str(round(right / len(rows) * 100, 2)) + \"%\")\nprint(\"balanced accuracy:\", round((tp / yes_total + tn / no_total) / 2, 2))",
      "tip": "At cut-off 8.0 no row gets yes. It catches all 8 real fail rows, but makes 7 missed yes guesses and 0 false yes. Right is 8 and wrong is 7, so accuracy is 53.33% and balanced accuracy is 0.5. A high cut-off fails to find any real pass.",
      "output": "cut-off: 8.0\nyes guesses: 0\nsaid yes when answer was no: 0\nsaid no when answer was yes: 7\nright: 8 wrong: 7\naccuracy percent: 53.33%\nbalanced accuracy: 0.5\n"
    },
    "task": "Use the fifteen fixed project meter {{v:meter}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})] and set {{v:cutoff}} to {{n:8}}. Count yes guesses and right guesses, then print the cut-off, yes guesses, right and accuracy percent. End with {{s:\"too high says no to every row\"}}. Match this exact output: {{out:cut-off: 8 yes guesses: 0 right: 7 accuracy: 46.67%\\ntoo high says no to every row}}",
    "expected": "cut-off: 8 yes guesses: 0 right: 7 accuracy: 46.67%\ntoo high says no to every row",
    "hint": "No row is strictly greater than 8, so every guess is False. Only the passed False meter count as right.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cutoff = 8)(?=[^]*yes_guesses \+= 1)(?=[^]*if guess == passed:)(?=[^]*print\("too high says no to every row"\))/,
      "message": "Show that a cut-off of 8 says no to every project row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "fewest wrong cut-off wins",
    "ref": {
      "title": "fewest wrong cut-off wins",
      "text": "Compare three cut-offs on the first twelve rows: 3, 5 and 7. Count the wrong guesses for each and print the accuracy.",
      "code": "for cutoff in [3, 5, 7]:\n    wrong = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess != passed:\n            wrong += 1\nprint(\"wrong:\", wrong)",
      "line": "Compare three cut-offs on the first twelve rows: 3, 5 and 7"
    },
    "lesson": {
      "lead": "Compare three cut-offs on the first twelve rows: 3, 5 and 7. Count the wrong guesses for each and print the accuracy. The cut-off with the fewest wrong guesses is the best of the three. Cut-off 3 gets 7 wrong, cut-off 5 gets 1 wrong, and cut-off 7 gets 5 wrong, so 5 wins.",
      "steps": [
        "Use the twelve fixed rows and set best_wrong = -1 and best_cut = 0.",
        "Loop over cutoff 3, 5 and 7 and count wrong guesses with guess = hours > cutoff and guess != passed.",
        "Print the cut-off, wrong count and accuracy percent.",
        "Keep the cut-off with the fewest wrong guesses and print it."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True)\n]\nbest_wrong = -1\nbest_cut = 0\nfor cutoff in [3, 5, 7]:\n    wrong = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess != passed:\n            wrong += 1\n    print(\"cut-off:\", cutoff, \"wrong:\", wrong, \"accuracy percent:\", str(round((len(rows) - wrong) / len(rows) * 100, 2)) + \"%\")\n    if best_wrong == -1 or wrong < best_wrong:\n        best_wrong = wrong\n        best_cut = cutoff\nprint(\"fewest wrong cut-off:\", best_cut, \"wrong:\", best_wrong)",
      "tip": "Cut-off 3 makes 7 wrong guesses, cut-off 5 makes 1 wrong guess, and cut-off 7 makes 5 wrong guesses. Cut-off 5 has the fewest wrong guesses and the highest accuracy, so it wins. Counting wrong guesses is the same as counting right guesses and taking the rest.",
      "output": "cut-off: 3 wrong: 7 accuracy percent: 41.67%\ncut-off: 5 wrong: 1 accuracy percent: 91.67%\ncut-off: 7 wrong: 5 accuracy percent: 58.33%\nfewest wrong cut-off: 5 wrong: 1\n"
    },
    "task": "Use the fifteen fixed project scale {{v:scale}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})]. Loop every cut-off from {{n:0}} to {{n:10}} in steps of {{n:0.5}} and count wrong guesses. Keep the first cut-off with the fewest wrong guesses and print it with its wrong count and accuracy percent. Match this exact output: {{out:cut-off: 5.0 wrong: 1\\naccuracy percent: 93.33%}}",
    "expected": "cut-off: 5.0 wrong: 1\naccuracy percent: 93.33%",
    "hint": "Count wrong guesses with guess != passed. Save a new best only when wrong is strictly smaller than best_wrong.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for step in range\(21\):)(?=[^]*if guess != passed:)(?=[^]*if wrong < best_wrong:)(?=[^]*print\("cut-off:", best_cut, "wrong:", best_wrong\))/,
      "message": "Pick the first cut-off with the fewest wrong guesses on the project scale.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "pick your own balanced winner",
    "ref": {
      "title": "pick by balanced accuracy",
      "text": "Use a set where 3 of 12 rows are yes. Loop over every cut-off and track two winners: the best plain accuracy and the best balanced accuracy.",
      "code": "for step in range(21):\n    cutoff = step * 0.5\n    if accuracy > best_acc:\n        best_acc = accuracy\n    if balanced > best_bal:\n        best_bal = balanced\nprint(\"kept by balanced accuracy:\", best_bal_cut)",
      "line": "Use a set where 3 of 12 rows are yes"
    },
    "lesson": {
      "lead": "Use a set where 3 of 12 rows are yes. Loop over every cut-off and track two winners: the best plain accuracy and the best balanced accuracy. Plain accuracy picks 7.0, which says no to almost every row and scores 75.0%, but catches none of the real yes rows. Balanced accuracy picks 4.5, which scores 58.33% plain accuracy and 72.22% balanced accuracy by catching all 3 real yes rows. Keep the cut-off chosen by balanced accuracy.",
      "steps": [
        "Use the twelve fixed rows and start the best accuracy and best balanced values at -1.",
        "Loop step from 0 to 20, set cutoff = step * 0.5, and count right, tp, tn, yes_total and no_total.",
        "Compute both scores, print them, and keep separate best accuracy and best balanced cut-offs.",
        "Print both best cut-offs and the cut-off kept by balanced accuracy with its two scores."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4, False),\n    (4.5, False),\n    (5, False),\n    (5, True),\n    (5.5, True),\n    (5.5, False),\n    (6, False),\n    (6, True),\n    (6.5, False),\n    (7, False)\n]\nbest_acc = -1\nbest_acc_cut = 0\nbest_bal = -1\nbest_bal_cut = 0\nbest_bal_acc = 0\nfor step in range(21):\n    cutoff = step * 0.5\n    right = 0\n    tp = 0\n    tn = 0\n    yes_total = 0\n    no_total = 0\n    for hours, passed in rows:\n        guess = hours > cutoff\n        if guess == passed:\n            right += 1\n        if passed:\n            yes_total += 1\n        else:\n            no_total += 1\n        if guess and passed:\n            tp += 1\n        if not guess and not passed:\n            tn += 1\n    accuracy = right / len(rows)\n    balanced = (tp / yes_total + tn / no_total) / 2\n    print(\"cut-off:\", cutoff, \"accuracy:\", str(round(accuracy * 100, 2)) + \"%\", \"balanced:\", str(round(balanced * 100, 2)) + \"%\")\n    if accuracy > best_acc:\n        best_acc = accuracy\n        best_acc_cut = cutoff\n    if balanced > best_bal:\n        best_bal = balanced\n        best_bal_cut = cutoff\n        best_bal_acc = accuracy\nprint(\"best accuracy cut-off:\", best_acc_cut)\nprint(\"best balanced cut-off:\", best_bal_cut)\nprint(\"kept by balanced accuracy:\", best_bal_cut)\nprint(\"kept accuracy percent:\", str(round(best_bal_acc * 100, 2)) + \"%\")\nprint(\"kept balanced percent:\", str(round(best_bal * 100, 2)) + \"%\")",
      "tip": "Plain accuracy picks 7.0 with 75.0%. Balanced accuracy picks 4.5 with 72.22% balanced accuracy and 58.33% plain accuracy. The kept cut-off is 4.5, because balanced accuracy rewards catching the rare yes rows.",
      "output": "cut-off: 0.0 accuracy: 25.0% balanced: 50.0%\ncut-off: 0.5 accuracy: 25.0% balanced: 50.0%\ncut-off: 1.0 accuracy: 25.0% balanced: 50.0%\ncut-off: 1.5 accuracy: 25.0% balanced: 50.0%\ncut-off: 2.0 accuracy: 25.0% balanced: 50.0%\ncut-off: 2.5 accuracy: 25.0% balanced: 50.0%\ncut-off: 3.0 accuracy: 25.0% balanced: 50.0%\ncut-off: 3.5 accuracy: 33.33% balanced: 55.56%\ncut-off: 4.0 accuracy: 50.0% balanced: 66.67%\ncut-off: 4.5 accuracy: 58.33% balanced: 72.22%\ncut-off: 5.0 accuracy: 58.33% balanced: 61.11%\ncut-off: 5.5 accuracy: 58.33% balanced: 50.0%\ncut-off: 6.0 accuracy: 58.33% balanced: 38.89%\ncut-off: 6.5 accuracy: 66.67% balanced: 44.44%\ncut-off: 7.0 accuracy: 75.0% balanced: 50.0%\ncut-off: 7.5 accuracy: 75.0% balanced: 50.0%\ncut-off: 8.0 accuracy: 75.0% balanced: 50.0%\ncut-off: 8.5 accuracy: 75.0% balanced: 50.0%\ncut-off: 9.0 accuracy: 75.0% balanced: 50.0%\ncut-off: 9.5 accuracy: 75.0% balanced: 50.0%\ncut-off: 10.0 accuracy: 75.0% balanced: 50.0%\nbest accuracy cut-off: 7.0\nbest balanced cut-off: 4.5\nkept by balanced accuracy: 4.5\nkept accuracy percent: 58.33%\nkept balanced percent: 72.22%\n"
    },
    "task": "Make your own list {{v:rows}} of at least eight (hours, passed) pairs. Pick two cut-offs of your own between {{n:0}} and {{n:10}}, for example {{n:4.0}} and {{n:6.0}}. For each cut-off, count true positives, true negatives, false yes and missed yes, and compute accuracy and balanced accuracy. Print both cut-offs with their scores, then print which cut-off you keep and one sentence of your own that says why balanced accuracy is the better pick here.",
    "expected": "",
    "hint": "The true positive share is tp / yes rows, and the true negative share is tn / no rows. Balanced accuracy averages those two shares.",
    "intro": "Choose your own small table, test two cut-offs and keep the one with the best balanced accuracy.",
    "open": true
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "why the kept cut-off is better",
    "ref": {
      "title": "why the kept cut-off is better",
      "text": "Check what the kept cut-off 4.5 does on the same set with 3 yes rows and 9 no rows. It catches all 3 real yes rows, so the yes share is 1.0. It catches 4 of 9 real no rows, so the no share is 0.44. The average is 0.72 balanced accuracy, higher than the always-no cut-off at 0.5. Plain accuracy is only 0.58, because no rows are still common. Balanced accuracy protects the rare yes rows from being ignored.",
      "code": "print(\"real yes caught: 3 of 3 = 1.0\")\nprint(\"real no caught: 4 of 9 = 0.44\")\nprint(\"balanced accuracy: 0.72\")\nprint(\"plain accuracy: 0.58\")",
      "line": "Check what the kept cut-off 4.5 does on the same set with 3 yes rows and 9 no rows"
    },
    "lesson": {
      "lead": "Check what the kept cut-off 4.5 does on the same set with 3 yes rows and 9 no rows. It catches all 3 real yes rows, so the yes share is 1.0. It catches 4 of 9 real no rows, so the no share is 0.44. The average is 0.72 balanced accuracy, higher than the always-no cut-off at 0.5. Plain accuracy is only 0.58, because no rows are still common. Balanced accuracy protects the rare yes rows from being ignored.",
      "steps": [
        "Use the twelve fixed rows and set cutoff = 4.5.",
        "Count the caught yes rows, caught no rows, both row totals and right guesses.",
        "Compute the yes share, no share, balanced accuracy and plain accuracy.",
        "Print both shares, both scores and the exact caution sentence."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4, False),\n    (4.5, False),\n    (5, False),\n    (5, True),\n    (5.5, True),\n    (5.5, False),\n    (6, False),\n    (6, True),\n    (6.5, False),\n    (7, False)\n]\ncutoff = 4.5\nyes_rows = sum(1 for hours, passed in rows if passed)\nno_rows = len(rows) - yes_rows\nyes_caught = 0\nno_caught = 0\nright = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    if guess and passed:\n        yes_caught += 1\n    if not guess and not passed:\n        no_caught += 1\nyes_share = yes_caught / yes_rows\nno_share = no_caught / no_rows\nbalanced = (yes_share + no_share) / 2\naccuracy = right / len(rows)\nprint(\"real yes caught:\", yes_caught, \"of\", yes_rows, \"=\", round(yes_share, 2))\nprint(\"real no caught:\", no_caught, \"of\", no_rows, \"=\", round(no_share, 2))\nprint(\"balanced accuracy:\", round(balanced, 2))\nprint(\"plain accuracy:\", round(accuracy, 2))\nprint(\"a cut-off can score well and still miss every yes row.\")",
      "tip": "The kept cut-off catches all 3 of 3 real yes rows and 4 of 9 real no rows. The shares are 1.0 and 0.44, so balanced accuracy is 0.72 while plain accuracy is 0.58. The always-no cut-off scores 0.75 plain accuracy but only 0.5 balanced accuracy. This cut-off is better for finding real passes even though its plain accuracy looks lower.",
      "output": "real yes caught: 3 of 3 = 1.0\nreal no caught: 4 of 9 = 0.44\nbalanced accuracy: 0.72\nplain accuracy: 0.58\na cut-off can score well and still miss every yes row.\n"
    },
    "task": "Use the fifteen fixed project ruler {{v:ruler}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})]. Compare cut-off {{n:5}} with cut-off {{n:5.5}}. For each, print the cut-off, accuracy percent, balanced percent, false yes count and missed yes count. End with {{s:\"balanced improves: True\"}}. Match this exact output: {{out:cut-off: 5.0\\naccuracy percent: 93.33%\\nbalanced percent: 92.86%\\nsaid yes when answer was no: 1\\nsaid no when answer was yes: 0\\ncut-off: 5.5\\naccuracy percent: 93.33%\\nbalanced percent: 93.75%\\nsaid yes when answer was no: 0\\nsaid no when answer was yes: 1\\nbalanced improves: true}}",
    "expected": "cut-off: 5.0\naccuracy percent: 93.33%\nbalanced percent: 92.86%\nsaid yes when answer was no: 1\nsaid no when answer was yes: 0\ncut-off: 5.5\naccuracy percent: 93.33%\nbalanced percent: 93.75%\nsaid yes when answer was no: 0\nsaid no when answer was yes: 1\nbalanced improves: true",
    "hint": "Run the same counting loop for both cut-offs. Cut-off 5.5 has the same accuracy but a higher balanced accuracy than cut-off 5.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for cutoff in \[5\.0, 5\.5\]:)(?=[^]*balanced = \(tp \/ yes_total \+ tn \/ no_total\) \/ 2)(?=[^]*if guess and not passed:)(?=[^]*print\("balanced improves: True"\))/,
      "message": "Compare cut-offs 5.0 and 5.5 and show why the kept cut-off is better.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "three rules pick three cut-offs",
    "intro": "Compare the fewest-wrong cut-off, the best balanced cut-off and a baseline cut-off of 5.0 on a fresh fifteen-row table.",
    "task": "Use the fifteen fixed rows {{v:rows}} = [(3.0, False), (3.5, False), (4.0, False), (4.5, True), (5.0, False), (5.5, False), (5.5, True), (6.0, True), (6.5, False), (7.0, True), (7.0, True), (7.5, False), (8.0, True), (8.5, True), (9.0, True)]. Loop cut-offs 0 to 10 in steps of 0.5. Find the first cut-off with the fewest wrong guesses, the first cut-off with the best balanced accuracy, and cut-off 5.0. Print the fewest-wrong cut-off, its wrong count and balanced percent, the best balanced cut-off, its balanced percent, wrong count, false yes and missed yes, the baseline cut-off and balanced percent, whether the balanced pick beats baseline, and whether both rules pick the same cut-off. Match: {{out:fewest wrong cut-off: 4.0\\nfewest wrong count: 4\\nfewest wrong balanced percent: 71.43%\\nbest balanced cut-off: 6.5\\nbest balanced percent: 74.11%\\nbest balanced wrong count: 4\\nbest balanced false yes: 1\\nbest balanced missed yes: 3\\nbaseline cut-off: 5.0\\nbaseline balanced percent: 72.32%\\nbalanced pick beats baseline: true\\ntwo rules pick the same cut-off: false}}",
    "expected": "fewest wrong cut-off: 4.0\nfewest wrong count: 4\nfewest wrong balanced percent: 71.43%\nbest balanced cut-off: 6.5\nbest balanced percent: 74.11%\nbest balanced wrong count: 4\nbest balanced false yes: 1\nbest balanced missed yes: 3\nbaseline cut-off: 5.0\nbaseline balanced percent: 72.32%\nbalanced pick beats baseline: true\ntwo rules pick the same cut-off: false",
    "require": {
      "re": /(?=[\s\S]*def\s+stats)(?=[\s\S]*best_wrong)(?=[\s\S]*best_bal)(?=[\s\S]*baseline)(?=[\s\S]*two rules pick the same cut-off)/,
      "message": "Compare the fewest-wrong rule, the balanced rule and cut-off 5.0."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project full report",
    "ref": {
      "title": "project full report",
      "text": "Print the full report for the fifteen-row project at its chosen cut-off.",
      "code": "print(\"rows:\", len(rows))\nprint(\"cut-off:\", cutoff)\nprint(\"accuracy:\", right, \"/\", len(rows), \"=\", round(accuracy, 2))\nprint(\"balanced accuracy:\", round(balanced, 2))\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)",
      "line": "Print the full report for the fifteen-row project at its chosen cut-off"
    },
    "lesson": {
      "lead": "Print the full report for the fifteen-row project at its chosen cut-off. The report lists the row count, the cut-off, the accuracy as a fraction, the balanced accuracy, and the two named mistake counts. On the project rows at cut-off 5.0, accuracy is 13 / 15 = 0.87, balanced accuracy is 0.88, and the mistakes are 2 false yes and 0 missed yes.",
      "steps": [
        "Use the fifteen fixed project rows and set cut-off 5.5.",
        "Loop over rows, set guess = hours > cutoff, and count right, false yes, missed yes, tp, tn and both totals.",
        "Compute accuracy and balanced accuracy.",
        "Print the six report lines with the cut-off, accuracy fraction, balanced accuracy and named mistakes."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\ncutoff = 5.0\nright = 0\nfalse_yes = 0\nmissed_yes = 0\nyes_total = 0\nno_total = 0\ntp = 0\ntn = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        right += 1\n    else:\n        if guess:\n            false_yes += 1\n        else:\n            missed_yes += 1\n    if passed:\n        yes_total += 1\n    else:\n        no_total += 1\n    if guess and passed:\n        tp += 1\n    if not guess and not passed:\n        tn += 1\naccuracy = right / len(rows)\nbalanced = (tp / yes_total + tn / no_total) / 2\nprint(\"rows:\", len(rows))\nprint(\"cut-off:\", cutoff)\nprint(\"accuracy:\", right, \"/\", len(rows), \"=\", round(accuracy, 2))\nprint(\"balanced accuracy:\", round(balanced, 2))\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)",
      "tip": "The report shows 15 rows, cut-off 5.0, accuracy 13 / 15 = 0.87, balanced accuracy 0.88, 2 false yes and 0 missed yes. The report states the cut-off and both kinds of mistake instead of hiding them behind one accuracy number.",
      "output": "rows: 15\ncut-off: 5.0\naccuracy: 13 / 15 = 0.87\nbalanced accuracy: 0.88\nsaid yes when answer was no: 2\nsaid no when answer was yes: 0\n"
    },
    "task": "Use the fifteen fixed project bar {{v:bar}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})]. Loop every cut-off from {{n:0}} to {{n:10}} in steps of {{n:0.5}} and keep the first cut-off with the best balanced accuracy. Print the row count, that cut-off, the accuracy fraction, balanced accuracy, false yes count and missed yes count. Match this exact output: {{out:rows: 15\\ncut-off: 5.5\\naccuracy: 14 / 15 = 0.93\\nbalanced accuracy: 0.94\\nsaid yes when answer was no: 0\\nsaid no when answer was yes: 1}}",
    "expected": "rows: 15\ncut-off: 5.5\naccuracy: 14 / 15 = 0.93\nbalanced accuracy: 0.94\nsaid yes when answer was no: 0\nsaid no when answer was yes: 1",
    "hint": "Track the best cut-off by balanced accuracy and keep its right count and mistake counts. Print one summary line for each item.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for step in range\(21\):)(?=[^]*if balanced > best_bal:)(?=[^]*best_missed_yes = missed_yes)(?=[^]*print\("said no when answer was yes:", best_missed_yes\))/,
      "message": "Print the full project report for the best balanced-accuracy cut-off.",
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
      "title": "aligned new rows report",
      "text": "Print the three new row guesses as an aligned table. Show the hours column and the guess column, then print the cut-off used and the number of rows shown.",
      "code": "print(\"hours\".ljust(8) + \"guess\".rjust(8))\nfor hours in new_hours:\n    print(str(hours).ljust(8) + str(hours > best_cut).rjust(8))\nprint(\"rows shown:\", len(new_hours))",
      "line": "Print the three new row guesses as an aligned table"
    },
    "lesson": {
      "lead": "Print the three new row guesses as an aligned table. Show the hours column and the guess column, then print the cut-off used and the number of rows shown. With cut-off 5.0 and new hours 4.5, 5.5 and 7.5, the table shows False, True and True.",
      "steps": [
        "Use the three new hours 5.5, 6.5 and 7.5 with cut-off 5.5.",
        "Print the aligned header hours and guess.",
        "Loop over new_hours and print each hour with the guess hours > cutoff.",
        "Print the cut-off and the number of rows shown."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\ncutoff = 5.0\nnew_hours = [4.5, 5.5, 7.5]\nprint(\"hours\".ljust(8) + \"guess\".rjust(8))\nfor hours in new_hours:\n    guess = hours > cutoff\n    print(str(hours).ljust(8) + str(guess).rjust(8))\nprint(\"cut-off:\", cutoff)\nprint(\"rows shown:\", len(new_hours))",
      "tip": "At cut-off 5.0 the three new rows show False, True and True. The hours column is left aligned and the guess column is right aligned, so the table is easy to read. The report ends with cut-off 5.0 and rows shown 3.",
      "output": "hours      guess\n4.5        False\n5.5         True\n7.5         True\ncut-off: 5.0\nrows shown: 3\n"
    },
    "task": "Use {{v:new_hours}} = [{{n:4.5}}, {{n:6.5}}, {{n:7.5}}] and {{v:cutoff}} = {{n:5.5}}. Print an aligned table of hours and guess, then print the cut-off and the number of rows shown. Match this exact output: {{out:hours guess\\n4.5 false\\n6.5 true\\n7.5 true\\ncut-off: 5.5\\nrows shown: 3}}",
    "expected": "hours guess\n4.5 false\n6.5 true\n7.5 true\ncut-off: 5.5\nrows shown: 3",
    "hint": "Loop over the three hours, set guess = hours > cutoff, and print each padded row before the two summary lines.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*new_hours = \[4\.5, 6\.5, 7\.5\])(?=[^]*guess = hours > cutoff)(?=[^]*print\("rows shown:", len\(new_hours\)\))/,
      "message": "Print an aligned table of guesses for three new hours.",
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
      "title": "final report with checks",
      "text": "Print the final project report with two simple checks and the caution. Check that balanced accuracy is above 0.5, so the cut-off is better than guessing one answer for every row. Check that three new rows were guessed. Then print the caution: a cut-off can score well and still miss every yes row.",
      "code": "print(\"new guesses:\", new_guesses)\nprint(\"balanced above 0.5:\", balanced > 0.5)\nprint(\"rows guessed:\", len(new_guesses))\nprint(\"a cut-off can score well and still miss every yes row.\")",
      "line": "Print the final project report with two simple checks and the caution"
    },
    "lesson": {
      "lead": "Print the final project report with two simple checks and the caution. Check that balanced accuracy is above 0.5, so the cut-off is better than guessing one answer for every row. Check that three new rows were guessed. Then print the caution: a cut-off can score well and still miss every yes row.",
      "steps": [
        "Use the fifteen fixed project rows.",
        "Loop step from 0 to 20, set cutoff = step * 0.5, and keep the best cut-off by balanced accuracy with its two mistake counts.",
        "Compute new_guesses for new_hours = [5.5, 6.5, 7.5] with hours > best_cut.",
        "Print rows, best cut-off, accuracy percent, balanced percent, both mistakes, new guesses, the balanced above 0.5 check, rows guessed, and the exact caution sentence."
      ],
      "code": "rows = [\n    (3.5, False),\n    (4, False),\n    (4.5, False),\n    (4.5, False),\n    (5, False),\n    (5, False),\n    (5.5, False),\n    (5.5, True),\n    (6, False),\n    (6, True),\n    (6.5, True),\n    (7, True),\n    (7, True),\n    (7.5, True),\n    (8, True)\n]\ncutoff = 5.0\nstep = 0\nfalse_yes = 0\nmissed_yes = 0\nyes_total = 0\nno_total = 0\ntp = 0\ntn = 0\nfor hours, passed in rows:\n    guess = hours > cutoff\n    if guess == passed:\n        step += 1\n    else:\n        if guess:\n            false_yes += 1\n        else:\n            missed_yes += 1\n    if passed:\n        yes_total += 1\n    else:\n        no_total += 1\n    if guess and passed:\n        tp += 1\n    if not guess and not passed:\n        tn += 1\naccuracy = step / len(rows)\nbalanced = (tp / yes_total + tn / no_total) / 2\nnew_hours = [4.5, 5.5, 7.5]\nnew_guesses = [hours > cutoff for hours in new_hours]\nprint(\"rows:\", len(rows))\nprint(\"cut-off:\", cutoff)\nprint(\"accuracy percent:\", str(round(accuracy * 100, 2)) + \"%\")\nprint(\"balanced percent:\", str(round(balanced * 100, 2)) + \"%\")\nprint(\"said yes when answer was no:\", false_yes)\nprint(\"said no when answer was yes:\", missed_yes)\nprint(\"new guesses:\", new_guesses)\nprint(\"balanced above 0.5:\", balanced > 0.5)\nprint(\"rows guessed:\", len(new_guesses))\nprint(\"a cut-off can score well and still miss every yes row.\")",
      "tip": "The final report shows 15 rows, cut-off 5.0, accuracy 86.67%, balanced accuracy 87.5%, 2 false yes, 0 missed yes, new guesses [False, True, True], balanced above 0.5 True, rows guessed 3, and the caution. The checks pass, and the caution still reminds you that a cut-off can miss every yes row.",
      "output": "rows: 15\ncut-off: 5.0\naccuracy percent: 86.67%\nbalanced percent: 87.5%\nsaid yes when answer was no: 2\nsaid no when answer was yes: 0\nnew guesses: [False, True, True]\nbalanced above 0.5: True\nrows guessed: 3\na cut-off can score well and still miss every yes row.\n"
    },
    "task": "Use the fifteen fixed project rows {{v:rows}} = [({{n:3}}, {{v:False}}), ({{n:3.5}}, {{v:False}}), ({{n:4}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:4.5}}, {{v:False}}), ({{n:5}}, {{v:False}}), ({{n:5.5}}, {{v:False}}), ({{n:5.5}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6}}, {{v:True}}), ({{n:6.5}}, {{v:True}}), ({{n:7}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:7.5}}, {{v:True}}), ({{n:8}}, {{v:True}})]. Loop every cut-off from {{n:0}} to {{n:10}} in steps of {{n:0.5}} and keep the first cut-off with the best balanced accuracy. Print rows, best cut-off, accuracy percent, balanced percent and named mistakes. Guess {{v:new_hours}} = [{{n:4.5}}, {{n:6.5}}, {{n:7.5}}] with that cut-off, then print the guesses, whether balanced accuracy is above {{n:0.5}}, the rows guessed and {{s:\"the kept cut-off has the best balanced accuracy.\"}}. Match this exact output: {{out:rows: 15\\nbest cut-off: 5.5\\naccuracy percent: 93.33%\\nbalanced percent: 93.75%\\nsaid yes when answer was no: 0\\nsaid no when answer was yes: 1\\nnew guesses: [false, true, true]\\nbalanced above 0.5: true\\nrows guessed: 3\\nthe kept cut-off has the best balanced accuracy.}}",
    "expected": "rows: 15\nbest cut-off: 5.5\naccuracy percent: 93.33%\nbalanced percent: 93.75%\nsaid yes when answer was no: 0\nsaid no when answer was yes: 1\nnew guesses: [false, true, true]\nbalanced above 0.5: true\nrows guessed: 3\nthe kept cut-off has the best balanced accuracy.",
    "hint": "Compute guesses with a list of hours > best_cut. Print True or False for the balanced-check line.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*if balanced > best_bal:)(?=[^]*guesses = \[hours > best_cut for hours in new_hours\])(?=[^]*print\("new guesses:", guesses\))(?=[^]*print\("the kept cut-off has the best balanced accuracy\."\))/,
      "message": "Print the final project report with new guesses and checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "scored line cut-off project",
    "intro": "Run the whole cut-off unit on fresh scored rows: fit a line, search score cut-offs by balanced accuracy and guess new hours.",
    "steps": [
      "Use the fifteen fixed exit rows and loop over every cut-off from 0 to 10 in steps of 0.5.",
      "Keep the best cut-off by balanced accuracy, saving its accuracy, balanced accuracy and both mistake counts.",
      "Guess three new rows with the kept cut-off and print the aligned table.",
      "Print the report lines, one check, the exact caution sentence and the closing sentence."
    ],
    "task": "Use the eight fixed triples {{v:rows}} = [(3, 49, False), (4, 55, True), (5, 61, False), (6, 67, True), (7, 72, False), (8, 79, True), (9, 85, True), (10, 92, True)] as (hours, score, passed). Fit score = slope * hours + intercept by hand. Loop score cut-offs 0 to 100 in steps of 5 and keep the first cut-off with the best balanced accuracy. Print rows count, slope and intercept to 2 decimals, cut-offs tried, kept cut-off, accuracy percent, balanced percent, named mistakes, and predicted score and guess for new hours {{v:new_hours}} = [5.5, 8.5, 9.5]. Print whether balanced accuracy is above 0.75 and end with {{s:\"what you built: a scored cut-off project with three new guesses.\"}}. Match: {{out:rows: 8\\nline slope: 6.07 intercept: 30.54\\ncut-offs tried: 21\\nbest cut-off: 75\\naccuracy percent: 75.00%\\nbalanced percent: 80.00%\\nsaid yes when answer was no: 0\\nsaid no when answer was yes: 2\\nhours score guess\\n5.5 63.93 false\\n8.5 82.14 true\\n9.5 88.21 true\\nbalanced above 0.75: true\\nwhat you built: a scored cut-off project with three new guesses.}}",
    "expected": "rows: 8\nline slope: 6.07 intercept: 30.54\ncut-offs tried: 21\nbest cut-off: 75\naccuracy percent: 75.00%\nbalanced percent: 80.00%\nsaid yes when answer was no: 0\nsaid no when answer was yes: 2\nhours score guess\n5.5 63.93 false\n8.5 82.14 true\n9.5 88.21 true\nbalanced above 0.75: true\nwhat you built: a scored cut-off project with three new guesses.",
    "require": {
      "re": /(?=[\s\S]*def\s+fit_line)(?=[\s\S]*range\s*\(\s*0\s*,\s*101\s*,\s*5\s*\))(?=[\s\S]*new_hours)(?=[\s\S]*len\(cuts\))/,
      "message": "Fit the line, search every score cut-off by balanced accuracy and guess three new hours."
    }
  }
];
