// Which Way Is Down?: slopes by plain difference for one weight, the sign and
// size of the slope, the update rule w = w - rate * slope, slopes for the
// intercept and for two weights together, rate and input scaling, a plain
// caution, and a twelve-row project with a final weights dict and predictions.
// 33 lessons, six challenges and the exit last.

export const GRADIENT_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "your own rising pairs",
    "ref": {
      "title": "a slope shows the way",
      "text": "Unit 76 tried both directions for a weight. A slope tells you the direction and how steep the hill is, so you do not have to guess.",
      "code": "print(\"score at weight 0.0:\", round(score(rows, 0.0, b), 3))\nprint(\"score at weight 0.5:\", round(score(rows, 0.5, b), 3))",
      "line": "Unit 76 tried both directions for a weight"
    },
    "lesson": {
      "lead": "Unit 76 tried both directions for a weight. A slope tells you the direction and how steep the hill is, so you do not have to guess. Here the score at weight 0.0 is compared with the score at weight 0.5 on eight fixed rows.",
      "steps": [
        "Use the eight fixed rows and set b = 1.",
        "Define score(rows, w, b) with a loop over rows.",
        "Print the score at weight 0.0 and the score at weight 0.5.",
        "Print that the score falls toward weight 2.0 and that a slope tells the direction and how steep the hill is."
      ],
      "code": "rows = [\n    (0.5, 2),\n    (1, 3),\n    (1.5, 4),\n    (2, 5),\n    (2.5, 6),\n    (3, 7),\n    (3.5, 8),\n    (4, 9),\n]\ndef score(rows, w, b):\n    my_laps = 0\n    for my_rounds, my_turns in rows:\n        gap = my_turns - (w * my_rounds + b)\n        my_laps += gap * gap\n    return my_laps / len(rows)\nb = 1\nprint(\"score at weight 0.0:\", round(score(rows, 0.0, b), 3))\nprint(\"score at weight 0.5:\", round(score(rows, 0.5, b), 3))\nprint(\"the score falls toward weight 2.0\")\nprint(\"a slope tells the direction and how steep the hill is\")",
      "tip": "At weight 0.0 the score is 25.5. At weight 0.5 the score is 14.344, so the score falls as the weight moves toward 2.0. A slope gives the direction and the steepness in one number.",
      "output": "score at weight 0.0: 25.5\nscore at weight 0.5: 14.344\nthe score falls toward weight 2.0\na slope tells the direction and how steep the hill is\n"
    },
    "task": "Pick your own {{n:5}} pairs of numbers where the second number rises as the first number rises. Store them in a list called {{v:pairs}}. Compute the slope between the first and last pair in code, and print the slope rounded to {{n:2}} places with a short sentence of your own that says what it means.",
    "expected": "",
    "hint": "For example pairs = [(1, 2), (2, 4), (3, 6), (4, 8), (5, 10)], slope = (pairs[-1][1] - pairs[0][1]) / (pairs[-1][0] - pairs[0][0]), then print a sentence.",
    "intro": "Free choice. Pick the pairs and find the slope yourself.",
    "open": true
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "slope by plain difference",
    "ref": {
      "title": "slope by plain difference",
      "text": "The slope of the score for one weight is a plain difference: score at w + 0.01 minus score at w, divided by 0.01. Print the slope at three different weights. A negative slope means the score falls as the weight grows; a positive slope means it falls as the weight shrinks.",
      "code": "slope = (score(rows, w + 0.01, b) - score(rows, w, b)) / 0.01",
      "line": "The slope of the score for one weight is a plain difference: score at w + 0.01 minus score at w, divided by 0.01"
    },
    "lesson": {
      "lead": "The slope of the score for one weight is a plain difference: score at w + 0.01 minus score at w, divided by 0.01. Print the slope at three different weights. A negative slope means the score falls as the weight grows; a positive slope means it falls as the weight shrinks.",
      "steps": [
        "Use the eight fixed rows and set b = 1.",
        "Define score(rows, w, b).",
        "Loop over w in [0.0, 1.0, 3.0] and compute slope = (score(rows, w + 0.01, b) - score(rows, w, b)) / 0.01.",
        "Print the weight and the slope rounded to 3 places."
      ],
      "code": "rows = [\n    (0.5, 2),\n    (1, 3),\n    (1.5, 4),\n    (2, 5),\n    (2.5, 6),\n    (3, 7),\n    (3.5, 8),\n    (4, 9),\n]\ndef score(rows, w, b):\n    my_strides = 0\n    for my_paces, my_moves in rows:\n        gap = my_moves - (w * my_paces + b)\n        my_strides += gap * gap\n    return my_strides / len(rows)\nb = 1\nfor w in [0.0, 1.0, 3.0]:\n    slope = (score(rows, w + 0.01, b) - score(rows, w, b)) / 0.01\n    print(\"weight:\", w, \"slope:\", round(slope, 3))",
      "tip": "At weight 0.0 the slope is -25.436. At weight 1.0 it is -12.686. At weight 3.0 it is 12.814. The slope changes sign as the weight passes the low spot near 2.0.",
      "output": "weight: 0.0 slope: -25.436\nweight: 1.0 slope: -12.686\nweight: 3.0 slope: 12.814\n"
    },
    "task": "Use {{v:hills}} = [({{n:0.25}}, {{n:3}}), ({{n:0.5}}, {{n:4}}), ({{n:0.75}}, {{n:5}}), ({{n:1}}, {{n:6}}), ({{n:1.25}}, {{n:7}}), ({{n:1.5}}, {{n:8}}), ({{n:1.75}}, {{n:9}}), ({{n:2}}, {{n:10}})] with {{v:ridges}} = {{n:2}}. Define: {{fn:score}}({{v:hills}}, {{v:valleys}}, {{v:ridges}}). Loop over [{{n:0.0}}, {{n:2.0}}, {{n:4.0}}] as {{v:valleys}}, compute {{v:slope}} = ({{fn:score}}({{v:hills}}, {{v:valleys}} + {{n:0.01}}, {{v:ridges}}) - {{fn:score}}({{v:hills}}, {{v:valleys}}, {{v:ridges}})) / {{n:0.01}}, and print the weight and slope rounded to three places. Print: {{out:weight: 0.0 slope: -12.734\\nweight: 2.0 slope: -6.359\\nweight: 4.0 slope: 0.016}}",
    "expected": "weight: 0.0 slope: -12.734\nweight: 2.0 slope: -6.359\nweight: 4.0 slope: 0.016",
    "hint": "The slopes at weights 0.0, 2.0 and 4.0 are -12.734, -6.359 and 0.016. Near weight 4.0 the slope is almost zero.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*hills = \[)(?=[^]*ridges = 2)(?=[^]*def score\(hills, valleys, ridges\):)(?=[^]*for valleys in \[0\.0, 2\.0, 4\.0\]:)(?=[^]*slope = \(score\(hills, valleys \+ 0\.01, ridges\) - score\(hills, valleys, ridges\)\) \/ 0\.01)(?=[^]*print\("weight:", valleys, "slope:", round\(slope, 3\)\))/,
      "message": "Compute the slope by plain difference at three weights.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "reading the sign",
    "ref": {
      "title": "reading the sign",
      "text": "Read the sign of the slope. A positive slope means a smaller weight lowers the score.",
      "code": "if abs(slope) < 0.1:\n    note = \"near zero: near the bottom\"\nelif slope > 0:\n    note = \"positive: a smaller weight lowers the score\"\nelse:\n    note = \"negative: a bigger weight lowers the score\"",
      "line": "Read the sign of the slope"
    },
    "lesson": {
      "lead": "Read the sign of the slope. A positive slope means a smaller weight lowers the score. A negative slope means a bigger weight lowers the score. A slope near zero means you are near the bottom. Print each weight, its slope and the direction it points.",
      "steps": [
        "Use the eight fixed rows and set b = 1.",
        "Define score(rows, w, b) and slope_at(rows, w, b).",
        "Loop over w in [0.0, 2.0, 3.0] and choose a note from the sign of the slope.",
        "Print the weight, the slope rounded to 3 places and the note."
      ],
      "code": "rows = [\n    (0.5, 2),\n    (1, 3),\n    (1.5, 4),\n    (2, 5),\n    (2.5, 6),\n    (3, 7),\n    (3.5, 8),\n    (4, 9),\n]\ndef score(rows, w, b):\n    my_shifts = 0\n    for my_nudges, my_tweaks in rows:\n        gap = my_tweaks - (w * my_nudges + b)\n        my_shifts += gap * gap\n    return my_shifts / len(rows)\ndef slope_at(rows, w, b):\n    return (score(rows, w + 0.01, b) - score(rows, w, b)) / 0.01\nb = 1\nfor w in [0.0, 2.0, 3.0]:\n    slope = slope_at(rows, w, b)\n    if abs(slope) < 0.1:\n        note = \"near zero: near the bottom\"\n    elif slope > 0:\n        note = \"positive: a smaller weight lowers the score\"\n    else:\n        note = \"negative: a bigger weight lowers the score\"\n    print(\"weight:\", w, \"slope:\", round(slope, 3), note)",
      "tip": "At weight 0.0 the slope is negative, so a bigger weight lowers the score. At weight 2.0 the slope is near zero, so the weight is near the bottom. At weight 3.0 the slope is positive, so a smaller weight lowers the score.",
      "output": "weight: 0.0 slope: -25.436 negative: a bigger weight lowers the score\nweight: 2.0 slope: 0.064 near zero: near the bottom\nweight: 3.0 slope: 12.814 positive: a smaller weight lowers the score\n"
    },
    "task": "Use {{v:basins}} = [({{n:0.25}}, {{n:3}}), ({{n:0.5}}, {{n:4}}), ({{n:0.75}}, {{n:5}}), ({{n:1}}, {{n:6}}), ({{n:1.25}}, {{n:7}}), ({{n:1.5}}, {{n:8}}), ({{n:1.75}}, {{n:9}}), ({{n:2}}, {{n:10}})] with {{v:hillsides}} = {{n:2}}. Define: {{fn:score}}({{v:basins}}, {{v:banks}}, {{v:hillsides}}), then call: {{fn:slope_at}}({{v:basins}}, {{v:banks}}, {{v:hillsides}}). Loop over [{{n:0.0}}, {{n:4.0}}, {{n:5.0}}] as {{v:banks}}, get the slope, and pick a note: near zero when its absolute value is under {{n:0.1}}, positive for a smaller-step hint, or negative for a bigger-step hint. Print the weight, slope and note using the wording shown. Print: {{out:weight: 0.0 slope: -12.734 negative: a bigger weight lowers the score\\nweight: 4.0 slope: 0.016 near zero: near the bottom\\nweight: 5.0 slope: 3.203 positive: a smaller weight lowers the score}}",
    "expected": "weight: 0.0 slope: -12.734 negative: a bigger weight lowers the score\nweight: 4.0 slope: 0.016 near zero: near the bottom\nweight: 5.0 slope: 3.203 positive: a smaller weight lowers the score",
    "hint": "At weight 0.0 the slope is negative. At weight 4.0 it is near zero. At weight 5.0 it is positive, so a smaller weight lowers the score.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*basins = \[)(?=[^]*hillsides = 2)(?=[^]*def score\(basins, banks, hillsides\):)(?=[^]*def slope_at\(basins, banks, hillsides\):)(?=[^]*for banks in \[0\.0, 4\.0, 5\.0\]:)(?=[^]*slope = slope_at\(basins, banks, hillsides\))(?=[^]*if abs\(slope\) < 0\.1:)(?=[^]*elif slope > 0:)(?=[^]*else:)(?=[^]*print\("weight:", banks, "slope:", round\(slope, 3\), note\))/,
      "message": "Read the sign of the slope and print the direction it points.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "steep slope, bigger step",
    "ref": {
      "title": "steep slope, bigger step",
      "text": "The size of the slope guides the step. A steep slope gives a bigger step; a flat slope gives a smaller step.",
      "code": "step_size = rate * abs(slope)\nw = w - rate * slope",
      "line": "The size of the slope guides the step"
    },
    "lesson": {
      "lead": "The size of the slope guides the step. A steep slope gives a bigger step; a flat slope gives a smaller step. With the update rule w = w - rate * slope, the step size is rate times the slope size. Print the slope and the step size at three weights with rate 0.05.",
      "steps": [
        "Use the eight fixed rows and set b = 1 and rate = 0.05.",
        "Define score(rows, w, b) and slope_at(rows, w, b).",
        "Loop over w in [0.0, 1.5, 2.0] and compute step_size = rate * abs(slope).",
        "Print the weight, the slope rounded to 3 places and the step size rounded to 3 places."
      ],
      "code": "rows = [\n    (0.5, 2),\n    (1, 3),\n    (1.5, 4),\n    (2, 5),\n    (2.5, 6),\n    (3, 7),\n    (3.5, 8),\n    (4, 9),\n]\ndef score(rows, w, b):\n    main_hills = 0\n    for main_ridges, main_valleys in rows:\n        gap = main_valleys - (w * main_ridges + b)\n        main_hills += gap * gap\n    return main_hills / len(rows)\ndef slope_at(rows, w, b):\n    return (score(rows, w + 0.01, b) - score(rows, w, b)) / 0.01\nb = 1\nrate = 0.05\nfor w in [0.0, 1.5, 2.0]:\n    slope = slope_at(rows, w, b)\n    step_size = rate * abs(slope)\n    print(\"weight:\", w, \"slope:\", round(slope, 3), \"step size:\", round(step_size, 3))",
      "tip": "At weight 0.0 the slope is steep, so the step size is 1.272. At weight 1.5 the slope is flatter, so the step size is 0.316. At weight 2.0 the slope is near zero, so the step size is 0.003.",
      "output": "weight: 0.0 slope: -25.436 step size: 1.272\nweight: 1.5 slope: -6.311 step size: 0.316\nweight: 2.0 slope: 0.064 step size: 0.003\n"
    },
    "task": "Use {{v:ramps}} = [({{n:0.25}}, {{n:3}}), ({{n:0.5}}, {{n:4}}), ({{n:0.75}}, {{n:5}}), ({{n:1}}, {{n:6}}), ({{n:1.25}}, {{n:7}}), ({{n:1.5}}, {{n:8}}), ({{n:1.75}}, {{n:9}}), ({{n:2}}, {{n:10}})] with {{v:dunes}} = {{n:2}} and {{v:rate}} = {{n:0.05}}. Define: {{fn:score}}({{v:ramps}}, {{v:mounds}}, {{v:dunes}}), then call: {{fn:slope_at}}({{v:ramps}}, {{v:mounds}}, {{v:dunes}}). Loop over [{{n:0.0}}, {{n:3.0}}, {{n:4.0}}] as {{v:mounds}}, set {{v:step_size}} = {{v:rate}} * {{fn:abs}}({{v:slope}}), and print the weight, slope and step size rounded to three places. Print: {{out:weight: 0.0 slope: -12.734 step size: 0.637\\nweight: 3.0 slope: -3.172 step size: 0.159\\nweight: 4.0 slope: 0.016 step size: 0.001}}",
    "expected": "weight: 0.0 slope: -12.734 step size: 0.637\nweight: 3.0 slope: -3.172 step size: 0.159\nweight: 4.0 slope: 0.016 step size: 0.001",
    "hint": "The step sizes at weights 0.0, 3.0 and 4.0 are 0.637, 0.159 and 0.001. A steep slope gives a bigger step.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*ramps = \[)(?=[^]*dunes = 2)(?=[^]*rate = 0\.05)(?=[^]*def score\(ramps, mounds, dunes\):)(?=[^]*def slope_at\(ramps, mounds, dunes\):)(?=[^]*for mounds in \[0\.0, 3\.0, 4\.0\]:)(?=[^]*slope = slope_at\(ramps, mounds, dunes\))(?=[^]*step_size = rate \* abs\(slope\))(?=[^]*print\("weight:", mounds, "slope:", round\(slope, 3\), "step size:", round\(step_size, 3\)\))/,
      "message": "Use the slope size to print the step size at three weights.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "the update rule",
    "ref": {
      "title": "the update rule",
      "text": "Write the update rule as one line: w = w - rate * slope. Use rate 0.05 and run 30 rounds on one weight with the intercept fixed. Each round computes the slope by plain difference and moves the weight against it. Print the round, weight and score every fifth round.",
      "code": "w = w - rate * slope",
      "line": "Write the update rule as one line: w = w - rate * slope"
    },
    "lesson": {
      "lead": "Write the update rule as one line: w = w - rate * slope. Use rate 0.05 and run 30 rounds on one weight with the intercept fixed. Each round computes the slope by plain difference and moves the weight against it. Print the round, weight and score every fifth round.",
      "steps": [
        "Use the eight fixed rows and set b = 1, w = 0.0 and rate = 0.05.",
        "Define score(rows, w, b) and slope_at(rows, w, b).",
        "Print an aligned header with round, weight and score.",
        "Loop for round_no in range(1, 31): set slope = slope_at(rows, w, b), update w = w - rate * slope, and every fifth round print round_no, round(w, 3) and round(score(rows, w, b), 4)."
      ],
      "code": "rows = [\n    (0.5, 2),\n    (1, 3),\n    (1.5, 4),\n    (2, 5),\n    (2.5, 6),\n    (3, 7),\n    (3.5, 8),\n    (4, 9),\n]\ndef score(rows, w, b):\n    main_basins = 0\n    for main_hillsides, main_banks in rows:\n        gap = main_banks - (w * main_hillsides + b)\n        main_basins += gap * gap\n    return main_basins / len(rows)\ndef slope_at(rows, w, b):\n    return (score(rows, w + 0.01, b) - score(rows, w, b)) / 0.01\nb = 1\nw = 0.0\nrate = 0.05\nprint(\"round\".ljust(8) + \"weight\".rjust(8) + \"score\".rjust(10))\nfor round_no in range(1, 31):\n    slope = slope_at(rows, w, b)\n    w = w - rate * slope\n    if round_no % 5 == 0:\n        print(str(round_no).ljust(8) + str(round(w, 3)).rjust(8) + str(round(score(rows, w, b), 4)).rjust(10))",
      "tip": "The weight moves from 0.0 toward 2.0. By round 10 it is 1.995 and the score is 0.0002. The next rounds stay near the same weight and score because the slope is near zero.",
      "output": "round     weight     score\n5          1.983    0.0019\n10         1.995    0.0002\n15         1.995    0.0002\n20         1.995    0.0002\n25         1.995    0.0002\n30         1.995    0.0002\n"
    },
    "task": "Use {{v:knolls}} = [({{n:0.25}}, {{n:3}}), ({{n:0.5}}, {{n:4}}), ({{n:0.75}}, {{n:5}}), ({{n:1}}, {{n:6}}), ({{n:1.25}}, {{n:7}}), ({{n:1.5}}, {{n:8}}), ({{n:1.75}}, {{n:9}}), ({{n:2}}, {{n:10}})] with {{v:crests}} = {{n:2}}, {{v:peaks}} = {{n:0.0}} and {{v:rate}} = {{n:0.05}}. Define: {{fn:score}}({{v:knolls}}, {{v:peaks}}, {{v:crests}}), then call: {{fn:slope_at}}({{v:knolls}}, {{v:peaks}}, {{v:crests}}). Print an aligned table header. Loop: {{v:for}} {{v:round_no}} {{v:in}} {{fn:range}}({{n:1}}, {{n:31}}). Update {{v:peaks}} = {{v:peaks}} - {{v:rate}} * {{v:slope}} each round and print a row every five rounds. Print: {{out:round weight score\\n5 2.318 4.5088\\n10 3.291 0.801\\n15 3.7 0.1439\\n20 3.871 0.0265\\n25 3.943 0.0052\\n30 3.973 0.0011}}",
    "expected": "round weight score\n5 2.318 4.5088\n10 3.291 0.801\n15 3.7 0.1439\n20 3.871 0.0265\n25 3.943 0.0052\n30 3.973 0.0011",
    "hint": "The weight moves from 0.0 toward 4.0. By round 30 it reaches 3.973 with score 0.0011.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*knolls = \[)(?=[^]*crests = 2)(?=[^]*peaks = 0\.0)(?=[^]*rate = 0\.05)(?=[^]*def score\(knolls, peaks, crests\):)(?=[^]*def slope_at\(knolls, peaks, crests\):)(?=[^]*for round_no in range\(1, 31\):)(?=[^]*slope = slope_at\(knolls, peaks, crests\))(?=[^]*peaks = peaks - rate \* slope)(?=[^]*if round_no % 5 == 0:)(?=[^]*print\(str\(round_no\)\.ljust\(8\) \+ str\(round\(peaks, 3\)\)\.rjust\(8\) \+ str\(round\(score\(knolls, peaks, crests\), 4\)\)\.rjust\(10\)\))/,
      "message": "Run thirty rounds of peaks = peaks - rate * slope and print every fifth round.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your rows, thirty rounds",
    "intro": "No new words. Read slopes and take thirty steps on rows you choose.",
    "task": "Make your own list {{v:rows}} of at least six (x, y) rows, pick your own intercept {{v:b}}, and define {{fn:score}}(rows, w, b) and {{fn:slope_at}}(rows, w, b). Print the slope and a short note for three starting weights of your choice: a negative slope means a bigger weight lowers the score, a positive slope means it raises the score, and a slope near zero is near the bottom. Then run thirty rounds of w = w - rate * slope with your own rate and print a row every five rounds with the header {{s:\"round weight score\"}}. End with a short summary line that starts with {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+score\s*\()(?=[\s\S]*def\s+slope_at\s*\()(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*1\s*,\s*31\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Define score and slope_at, print slope notes for three weights, then run thirty rounds and print every fifth row."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "slope for weight and intercept",
    "ref": {
      "title": "slope for weight and intercept",
      "text": "Include the intercept in the update. Compute two slopes by plain difference: one for the weight and one for the intercept.",
      "code": "slope_w = (score(rows, w + 0.01, b) - score(rows, w, b)) / 0.01\nslope_b = (score(rows, w, b + 0.01) - score(rows, w, b)) / 0.01",
      "line": "Include the intercept in the update"
    },
    "lesson": {
      "lead": "Include the intercept in the update. Compute two slopes by plain difference: one for the weight and one for the intercept. The weight slope changes w; the intercept slope changes b. Print both slopes at the starting point w = 0.0 and b = 0.0.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0 and b = 0.0.",
        "Define score(rows, w, b) with a loop over rows.",
        "Compute slope_w by changing w by 0.01 and slope_b by changing b by 0.01.",
        "Print the weight slope and the intercept slope rounded to 3 places."
      ],
      "code": "rows = [\n    (0.5, 2),\n    (1, 3),\n    (1.5, 4),\n    (2, 5),\n    (2.5, 6),\n    (3, 7),\n    (3.5, 8),\n    (4, 9),\n]\ndef score(rows, w, b):\n    main_ramps = 0\n    for main_dunes, main_mounds in rows:\n        gap = main_mounds - (w * main_dunes + b)\n        main_ramps += gap * gap\n    return main_ramps / len(rows)\nw = 0.0\nb = 0.0\nslope_w = (score(rows, w + 0.01, b) - score(rows, w, b)) / 0.01\nslope_b = (score(rows, w, b + 0.01) - score(rows, w, b)) / 0.01\nprint(\"weight slope:\", round(slope_w, 3))\nprint(\"intercept slope:\", round(slope_b, 3))",
      "tip": "At w = 0.0 and b = 0.0 the weight slope is -29.936 and the intercept slope is -10.99. Both slopes are negative, so both values need to grow to lower the score.",
      "output": "weight slope: -29.936\nintercept slope: -10.99\n"
    },
    "task": "Use {{v:steps}} = [({{n:0.25}}, {{n:3}}), ({{n:0.5}}, {{n:4}}), ({{n:0.75}}, {{n:5}}), ({{n:1}}, {{n:6}}), ({{n:1.25}}, {{n:7}}), ({{n:1.5}}, {{n:8}}), ({{n:1.75}}, {{n:9}}), ({{n:2}}, {{n:10}})] with {{v:stairs}} = {{n:0.0}} and {{v:rungs}} = {{n:0.0}}. Define: {{fn:score}}({{v:steps}}, {{v:stairs}}, {{v:rungs}}) and use plain differences with a step of {{n:0.01}} to find {{v:slope_w}} and {{v:slope_b}}. Print both slopes rounded to three places. Print: {{out:weight slope: -17.234\\nintercept slope: -12.99}}",
    "expected": "weight slope: -17.234\nintercept slope: -12.99",
    "hint": "At weight 0.0 and intercept 0.0 the weight slope is -17.234 and the intercept slope is -12.99.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*steps = \[)(?=[^]*stairs = 0\.0)(?=[^]*rungs = 0\.0)(?=[^]*def score\(steps, stairs, rungs\):)(?=[^]*slope_w = \(score\(steps, stairs \+ 0\.01, rungs\) - score\(steps, stairs, rungs\)\) \/ 0\.01)(?=[^]*slope_b = \(score\(steps, stairs, rungs \+ 0\.01\) - score\(steps, stairs, rungs\)\) \/ 0\.01)(?=[^]*print\("weight slope:", round\(slope_w, 3\)\))(?=[^]*print\("intercept slope:", round\(slope_b, 3\)\))/,
      "message": "Compute the weight slope and the intercept slope by plain difference.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "update weight and intercept",
    "ref": {
      "title": "update weight and intercept",
      "text": "Use the same rule for both values: w = w - rate * slope_w and b = b - rate * slope_b. With rate 0.05, run 30 rounds from w = 0.0 and b = 0.0. Print the round, weight, intercept and score every tenth round.",
      "code": "w = w - rate * slope_w\nb = b - rate * slope_b",
      "line": "Use the same rule for both values: w = w - rate * slope_w and b = b - rate * slope_b"
    },
    "lesson": {
      "lead": "Use the same rule for both values: w = w - rate * slope_w and b = b - rate * slope_b. With rate 0.05, run 30 rounds from w = 0.0 and b = 0.0. Print the round, weight, intercept and score every tenth round.",
      "steps": [
        "Use the eight fixed rows and set w = 0.0, b = 0.0 and rate = 0.05.",
        "Define score(rows, w, b).",
        "Print an aligned header with round, weight, intercept and score.",
        "Loop for round_no in range(1, 31): compute slope_w and slope_b, update w and b, and every tenth round print the round, weight, intercept and score rounded to 4 places."
      ],
      "code": "rows = [\n    (0.5, 2),\n    (1, 3),\n    (1.5, 4),\n    (2, 5),\n    (2.5, 6),\n    (3, 7),\n    (3.5, 8),\n    (4, 9),\n]\ndef score(rows, w, b):\n    main_knolls = 0\n    for main_crests, main_peaks in rows:\n        gap = main_peaks - (w * main_crests + b)\n        main_knolls += gap * gap\n    return main_knolls / len(rows)\nw = 0.0\nb = 0.0\nrate = 0.05\nprint(\"round\".ljust(8) + \"weight\".rjust(8) + \"intercept\".rjust(10) + \"score\".rjust(10))\nfor round_no in range(1, 31):\n    slope_w = (score(rows, w + 0.01, b) - score(rows, w, b)) / 0.01\n    slope_b = (score(rows, w, b + 0.01) - score(rows, w, b)) / 0.01\n    w = w - rate * slope_w\n    b = b - rate * slope_b\n    if round_no % 10 == 0:\n        print(str(round_no).ljust(8) + str(round(w, 3)).rjust(8) + str(round(b, 3)).rjust(10) + str(round(score(rows, w, b), 4)).rjust(10))",
      "tip": "The weight moves toward 2.0 and the intercept moves toward 1.0. By round 30 the weight is 2.041, the intercept is 0.873 and the score is 0.0034, down from 35.5 at the start.",
      "output": "round     weight intercept     score\n10         2.067     0.803     0.008\n20         2.053     0.841    0.0052\n30         2.041     0.873    0.0034\n"
    },
    "task": "Use {{v:tiers}} = [({{n:0.25}}, {{n:3}}), ({{n:0.5}}, {{n:4}}), ({{n:0.75}}, {{n:5}}), ({{n:1}}, {{n:6}}), ({{n:1.25}}, {{n:7}}), ({{n:1.5}}, {{n:8}}), ({{n:1.75}}, {{n:9}}), ({{n:2}}, {{n:10}})] with {{v:layers}} = {{n:0.0}}, {{v:levels}} = {{n:0.0}} and {{v:rate}} = {{n:0.05}}. Define: {{fn:score}}({{v:tiers}}, {{v:layers}}, {{v:levels}}). Print an aligned header and run thirty rounds, updating both {{v:layers}} and {{v:levels}} with their plain-difference slopes. Print a row every ten rounds. Print: {{out:round weight intercept score\\n10 3.333 2.433 0.2466\\n20 3.584 2.508 0.0584\\n30 3.645 2.453 0.0441}}",
    "expected": "round weight intercept score\n10 3.333 2.433 0.2466\n20 3.584 2.508 0.0584\n30 3.645 2.453 0.0441",
    "hint": "The weight moves toward 4.0 and the intercept toward 2.0. By round 30 the score is 0.0441.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*tiers = \[)(?=[^]*layers = 0\.0)(?=[^]*levels = 0\.0)(?=[^]*rate = 0\.05)(?=[^]*def score\(tiers, layers, levels\):)(?=[^]*for round_no in range\(1, 31\):)(?=[^]*slope_w = \(score\(tiers, layers \+ 0\.01, levels\) - score\(tiers, layers, levels\)\) \/ 0\.01)(?=[^]*slope_b = \(score\(tiers, layers, levels \+ 0\.01\) - score\(tiers, layers, levels\)\) \/ 0\.01)(?=[^]*layers = layers - rate \* slope_w)(?=[^]*levels = levels - rate \* slope_b)(?=[^]*if round_no % 10 == 0:)(?=[^]*print\(str\(round_no\)\.ljust\(8\) \+ str\(round\(layers, 3\)\)\.rjust\(8\) \+ str\(round\(levels, 3\)\)\.rjust\(10\) \+ str\(round\(score\(tiers, layers, levels\), 4\)\)\.rjust\(10\)\))/,
      "message": "Update the weight and the intercept together for thirty rounds.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "ten rows, two inputs",
    "ref": {
      "title": "ten rows, two inputs",
      "text": "Here is a hard-coded table of ten rows with two inputs x1 and x2 and one answer y. The model uses two weights w1 and w2 with no intercept.",
      "code": "def score(rows, w1, w2):\n    main_ledges = 0\n    for x1, x2, y in rows:\n        gap = y - (w1 * x1 + w2 * x2)\n        main_ledges += gap * gap\n    return main_ledges / len(rows)",
      "line": "Here is a hard-coded table of ten rows with two inputs x1 and x2 and one answer y"
    },
    "lesson": {
      "lead": "Here is a hard-coded table of ten rows with two inputs x1 and x2 and one answer y. The model uses two weights w1 and w2 with no intercept. Write a score function that loops over the rows, computes the guess w1 * x1 + w2 * x2, adds gap * gap and divides by the row count. Print the table and the starting score at w1 = 0.0, w2 = 0.0.",
      "steps": [
        "Use the ten fixed rows with x1, x2 and y.",
        "Print an aligned header with x1, x2 and y, then each row.",
        "Define score(rows, w1, w2) with a loop over x1, x2, y.",
        "Print the row count and the starting score at w1 = 0.0 and w2 = 0.0 rounded to 3 places."
      ],
      "code": "rows = [\n    (0.2, 1, 3.4),\n    (0.4, 0.5, 2.3),\n    (0.6, 0.9, 3.9),\n    (0.8, 1.2, 5.2),\n    (1, 0.4, 3.2),\n    (1.2, 0.8, 4.8),\n    (0.3, 1.1, 3.9),\n    (0.5, 0.6, 2.8),\n    (0.7, 1.3, 5.3),\n    (0.9, 0.7, 3.9),\n]\ndef score(rows, w1, w2):\n    main_saddles = 0\n    for x1, x2, y in rows:\n        gap = y - (w1 * x1 + w2 * x2)\n        main_saddles += gap * gap\n    return main_saddles / len(rows)\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\nfor x1, x2, y in rows:\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(y).rjust(8))\nprint(\"rows:\", len(rows))\nprint(\"starting score:\", round(score(rows, 0.0, 0.0), 3))",
      "tip": "There are 10 rows. At w1 = 0.0 and w2 = 0.0 every guess is 0.0, so the starting score is the mean of y squared, 15.873. The score function turns the whole table into one number.",
      "output": "x1            x2       y\n0.2            1     3.4\n0.4          0.5     2.3\n0.6          0.9     3.9\n0.8          1.2     5.2\n1            0.4     3.2\n1.2          0.8     4.8\n0.3          1.1     3.9\n0.5          0.6     2.8\n0.7          1.3     5.3\n0.9          0.7     3.9\nrows: 10\nstarting score: 15.873\n"
    },
    "task": "Use {{v:stages}} = [({{n:0.2}}, {{n:0.8}}, {{n:2.2}}), ({{n:0.4}}, {{n:1.1}}, {{n:3.4}}), ({{n:0.6}}, {{n:0.5}}, {{n:2.8}}), ({{n:0.8}}, {{n:1}}, {{n:4.4}}), ({{n:1}}, {{n:0.6}}, {{n:4.2}}), ({{n:1.2}}, {{n:1.2}}, {{n:6}}), ({{n:0.3}}, {{n:0.9}}, {{n:2.7}}), ({{n:0.5}}, {{n:0.4}}, {{n:2.3}}), ({{n:0.7}}, {{n:1.3}}, {{n:4.7}}), ({{n:0.9}}, {{n:0.7}}, {{n:4.1}})]. Print an aligned table of {{v:x1}}, {{v:x2}} and {{v:phases}}, then define: {{fn:score}}({{v:stages}}, {{v:w1}}, {{v:w2}}) as the mean squared gap with {{v:phases}} - ({{v:w1}} * {{v:x1}} + {{v:w2}} * {{v:x2}}). Print the row count and the starting score at {{n:0.0}} and {{n:0.0}}. Print: {{out:x1 x2 y\\n0.2 0.8 2.2\\n0.4 1.1 3.4\\n0.6 0.5 2.8\\n0.8 1 4.4\\n1 0.6 4.2\\n1.2 1.2 6\\n0.3 0.9 2.7\\n0.5 0.4 2.3\\n0.7 1.3 4.7\\n0.9 0.7 4.1\\nrows: 10\\nstarting score: 14.872}}",
    "expected": "x1 x2 y\n0.2 0.8 2.2\n0.4 1.1 3.4\n0.6 0.5 2.8\n0.8 1 4.4\n1 0.6 4.2\n1.2 1.2 6\n0.3 0.9 2.7\n0.5 0.4 2.3\n0.7 1.3 4.7\n0.9 0.7 4.1\nrows: 10\nstarting score: 14.872",
    "hint": "There are ten stages. With both weights at 0.0 the starting score is 14.872.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*stages = \[)(?=[^]*def score\(stages, w1, w2\):)(?=[^]*for x1, x2, phases in stages:)(?=[^]*gap = phases - \(w1 \* x1 \+ w2 \* x2\))(?=[^]*total \+= gap \* gap)(?=[^]*return total \/ len\(stages\))(?=[^]*print\("x1"\.ljust\(8\) \+ "x2"\.rjust\(8\) \+ "y"\.rjust\(8\)\))(?=[^]*print\("rows:", len\(stages\)\))(?=[^]*print\("starting score:", round\(score\(stages, 0\.0, 0\.0\), 3\)\))/,
      "message": "Print the ten-row two-input table and its starting score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "slope for each weight",
    "ref": {
      "title": "slope for each weight",
      "text": "Compute the slope for each weight by plain difference. Change w1 by 0.01 while w2 stays fixed to get slope1; change w2 by 0.01 while w1 stays fixed to get slope2. Then update both weights in the same round with rate 0.05. Print both slopes and the new weights after one round.",
      "code": "slope1 = (score(rows, w1 + 0.01, w2) - score(rows, w1, w2)) / 0.01\nslope2 = (score(rows, w1, w2 + 0.01) - score(rows, w1, w2)) / 0.01",
      "line": "Compute the slope for each weight by plain difference"
    },
    "lesson": {
      "lead": "Compute the slope for each weight by plain difference. Change w1 by 0.01 while w2 stays fixed to get slope1; change w2 by 0.01 while w1 stays fixed to get slope2. Then update both weights in the same round with rate 0.05. Print both slopes and the new weights after one round.",
      "steps": [
        "Use the ten fixed rows and set w1 = 0.0, w2 = 0.0 and rate = 0.05.",
        "Define score(rows, w1, w2) and slopes(rows, w1, w2) returning slope1 and slope2.",
        "Print both slopes rounded to 3 places.",
        "Update w1 and w2 in the same round, then print the new weights and the new score."
      ],
      "code": "rows = [\n    (0.2, 1, 3.4),\n    (0.4, 0.5, 2.3),\n    (0.6, 0.9, 3.9),\n    (0.8, 1.2, 5.2),\n    (1, 0.4, 3.2),\n    (1.2, 0.8, 4.8),\n    (0.3, 1.1, 3.9),\n    (0.5, 0.6, 2.8),\n    (0.7, 1.3, 5.3),\n    (0.9, 0.7, 3.9),\n]\ndef score(rows, w1, w2):\n    main_shelves = 0\n    for x1, x2, main_steps in rows:\n        gap = main_steps - (w1 * x1 + w2 * x2)\n        main_shelves += gap * gap\n    return main_shelves / len(rows)\ndef slopes(rows, w1, w2):\n    slope1 = (score(rows, w1 + 0.01, w2) - score(rows, w1, w2)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01) - score(rows, w1, w2)) / 0.01\n    return slope1, slope2\nw1 = 0.0\nw2 = 0.0\nrate = 0.05\nslope1, slope2 = slopes(rows, w1, w2)\nprint(\"slope for w1:\", round(slope1, 3))\nprint(\"slope for w2:\", round(slope2, 3))\nw1 = w1 - rate * slope1\nw2 = w2 - rate * slope2\nprint(\"new w1:\", round(w1, 3), \"new w2:\", round(w2, 3))\nprint(\"new score:\", round(score(rows, w1, w2), 3))",
      "tip": "At the start the slope for w1 is -5.365 and the slope for w2 is -6.994. Both slopes are negative, so both weights grow. After one round w1 is 0.268, w2 is 0.35 and the score falls from 15.873 to 12.222.",
      "output": "slope for w1: -5.365\nslope for w2: -6.994\nnew w1: 0.268 new w2: 0.35\nnew score: 12.222\n"
    },
    "task": "Use {{v:laps}} = [({{n:0.2}}, {{n:0.8}}, {{n:2.2}}), ({{n:0.4}}, {{n:1.1}}, {{n:3.4}}), ({{n:0.6}}, {{n:0.5}}, {{n:2.8}}), ({{n:0.8}}, {{n:1}}, {{n:4.4}}), ({{n:1}}, {{n:0.6}}, {{n:4.2}}), ({{n:1.2}}, {{n:1.2}}, {{n:6}}), ({{n:0.3}}, {{n:0.9}}, {{n:2.7}}), ({{n:0.5}}, {{n:0.4}}, {{n:2.3}}), ({{n:0.7}}, {{n:1.3}}, {{n:4.7}}), ({{n:0.9}}, {{n:0.7}}, {{n:4.1}})] with {{v:w1}} = {{n:0.0}}, {{v:w2}} = {{n:0.0}} and {{v:rate}} = {{n:0.05}}. Define: {{fn:score}}({{v:laps}}, {{v:w1}}, {{v:w2}}), then call: {{fn:slopes}}({{v:laps}}, {{v:w1}}, {{v:w2}}) using plain differences. Print both slopes, update both weights in one round, then print the new weights and new score. Print: {{out:slope for w1: -5.463\\nslope for w2: -6.662\\nnew w1: 0.273 new w2: 0.333\\nnew score: 11.39}}",
    "expected": "slope for w1: -5.463\nslope for w2: -6.662\nnew w1: 0.273 new w2: 0.333\nnew score: 11.39",
    "hint": "The starting slopes are -5.463 and -6.662. After one round the score falls from 14.872 to 11.39.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*laps = \[)(?=[^]*def score\(laps, w1, w2\):)(?=[^]*def slopes\(laps, w1, w2\):)(?=[^]*slope1 = \(score\(laps, w1 \+ 0\.01, w2\) - score\(laps, w1, w2\)\) \/ 0\.01)(?=[^]*slope2 = \(score\(laps, w1, w2 \+ 0\.01\) - score\(laps, w1, w2\)\) \/ 0\.01)(?=[^]*w1 = 0\.0)(?=[^]*w2 = 0\.0)(?=[^]*rate = 0\.05)(?=[^]*w1 = w1 - rate \* slope1)(?=[^]*w2 = w2 - rate \* slope2)(?=[^]*print\("new w1:", round\(w1, 3\), "new w2:", round\(w2, 3\)\))(?=[^]*print\("new score:", round\(score\(laps, w1, w2\), 3\)\))/,
      "message": "Compute a slope for each weight and update both in the same round.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "fifty rounds on two weights",
    "ref": {
      "title": "fifty rounds on two weights",
      "text": "Run 50 rounds on the two weights with rate 0.05. Each round computes both slopes and updates both weights in the same round. Print every tenth round: the round, both weights and the score. The score falls and then levels off near the low spot.",
      "code": "for round_no in range(1, 51):\n    slope1, slope2 = slopes(rows, w1, w2)\n    w1 = w1 - rate * slope1\n    w2 = w2 - rate * slope2\n    if round_no % 10 == 0:\n        print(round_no, round(w1, 3), round(w2, 3), round(score(rows, w1, w2), 4))",
      "line": "Run 50 rounds on the two weights with rate 0.05"
    },
    "lesson": {
      "lead": "Run 50 rounds on the two weights with rate 0.05. Each round computes both slopes and updates both weights in the same round. Print every tenth round: the round, both weights and the score. The score falls and then levels off near the low spot.",
      "steps": [
        "Use the ten fixed rows and set w1 = 0.0, w2 = 0.0 and rate = 0.05.",
        "Define score(rows, w1, w2) and slopes(rows, w1, w2).",
        "Print an aligned header with round, w1, w2 and score.",
        "Loop for round_no in range(1, 51): update both weights in the same round and every tenth round print the round, both weights and the score rounded to 4 places."
      ],
      "code": "rows = [\n    (0.2, 1, 3.4),\n    (0.4, 0.5, 2.3),\n    (0.6, 0.9, 3.9),\n    (0.8, 1.2, 5.2),\n    (1, 0.4, 3.2),\n    (1.2, 0.8, 4.8),\n    (0.3, 1.1, 3.9),\n    (0.5, 0.6, 2.8),\n    (0.7, 1.3, 5.3),\n    (0.9, 0.7, 3.9),\n]\ndef score(rows, w1, w2):\n    main_stairs = 0\n    for x1, x2, main_rungs in rows:\n        gap = main_rungs - (w1 * x1 + w2 * x2)\n        main_stairs += gap * gap\n    return main_stairs / len(rows)\ndef slopes(rows, w1, w2):\n    slope1 = (score(rows, w1 + 0.01, w2) - score(rows, w1, w2)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01) - score(rows, w1, w2)) / 0.01\n    return slope1, slope2\nw1 = 0.0\nw2 = 0.0\nrate = 0.05\nprint(\"round\".ljust(8) + \"w1\".rjust(8) + \"w2\".rjust(8) + \"score\".rjust(10))\nfor round_no in range(1, 51):\n    slope1, slope2 = slopes(rows, w1, w2)\n    w1 = w1 - rate * slope1\n    w2 = w2 - rate * slope2\n    if round_no % 10 == 0:\n        print(str(round_no).ljust(8) + str(round(w1, 3)).rjust(8) + str(round(w2, 3)).rjust(8) + str(round(score(rows, w1, w2), 4)).rjust(10))",
      "tip": "The score falls from 15.873 at the start to 1.1702 at round 10, then to 0.0916 at round 20 and 0.0026 at round 50. The weights settle near w1 = 2.117 and w2 = 2.898, close to the true weights 2.0 and 3.0.",
      "output": "round         w1      w2     score\n10         1.588   2.086    1.1702\n20         2.004    2.66    0.0916\n30         2.105   2.824    0.0107\n40         2.122   2.876    0.0038\n50         2.117   2.898    0.0026\n"
    },
    "task": "Use {{v:turns}} = [({{n:0.2}}, {{n:0.8}}, {{n:2.2}}), ({{n:0.4}}, {{n:1.1}}, {{n:3.4}}), ({{n:0.6}}, {{n:0.5}}, {{n:2.8}}), ({{n:0.8}}, {{n:1}}, {{n:4.4}}), ({{n:1}}, {{n:0.6}}, {{n:4.2}}), ({{n:1.2}}, {{n:1.2}}, {{n:6}}), ({{n:0.3}}, {{n:0.9}}, {{n:2.7}}), ({{n:0.5}}, {{n:0.4}}, {{n:2.3}}), ({{n:0.7}}, {{n:1.3}}, {{n:4.7}}), ({{n:0.9}}, {{n:0.7}}, {{n:4.1}})] with {{v:w1}} = {{n:0.0}}, {{v:w2}} = {{n:0.0}} and {{v:rate}} = {{n:0.05}}. Define: {{fn:score}}({{v:turns}}, {{v:w1}}, {{v:w2}}), then call: {{fn:slopes}}({{v:turns}}, {{v:w1}}, {{v:w2}}). Print an aligned header and run fifty rounds, updating both weights each round. Print a row every ten rounds. Print: {{out:round w1 w2 score\\n10 1.63 1.938 1.0915\\n20 2.098 2.409 0.1398\\n30 2.26 2.501 0.0649\\n40 2.339 2.496 0.0517\\n50 2.393 2.468 0.0441}}",
    "expected": "round w1 w2 score\n10 1.63 1.938 1.0915\n20 2.098 2.409 0.1398\n30 2.26 2.501 0.0649\n40 2.339 2.496 0.0517\n50 2.393 2.468 0.0441",
    "hint": "The score falls from 14.872 to 0.0441 by round 50. The weights settle near 2.393 and 2.468.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*turns = \[)(?=[^]*def score\(turns, w1, w2\):)(?=[^]*def slopes\(turns, w1, w2\):)(?=[^]*w1 = 0\.0)(?=[^]*w2 = 0\.0)(?=[^]*rate = 0\.05)(?=[^]*for round_no in range\(1, 51\):)(?=[^]*slope1, slope2 = slopes\(turns, w1, w2\))(?=[^]*w1 = w1 - rate \* slope1)(?=[^]*w2 = w2 - rate \* slope2)(?=[^]*if round_no % 10 == 0:)(?=[^]*print\(str\(round_no\)\.ljust\(8\) \+ str\(round\(w1, 3\)\)\.rjust\(8\) \+ str\(round\(w2, 3\)\)\.rjust\(8\) \+ str\(round\(score\(turns, w1, w2\), 4\)\)\.rjust\(10\)\))/,
      "message": "Run fifty rounds on two weights and print every tenth round.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "fifty rounds on fresh rows",
    "intro": "No new words. Update two weights for fifty rounds on your own rows.",
    "task": "Make your own list {{v:rows}} of at least six (x1, x2, y) rows, pick your own start weights and rate, and define {{fn:score}}(rows, w1, w2) and {{fn:slopes}}(rows, w1, w2). Update both weights in every round with w1 = w1 - rate * slope1 and w2 = w2 - rate * slope2 for fifty rounds. Print a row every ten rounds with the header {{s:\"round w1 w2 score\"}} and end with a short summary line that starts with {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+score\s*\()(?=[\s\S]*def\s+slopes\s*\()(?=[\s\S]*range\s*\(\s*1\s*,\s*51\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Define score and slopes, run fifty rounds updating both weights and print every tenth row."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "three rates, fifty rounds",
    "ref": {
      "title": "three rates, fifty rounds",
      "text": "The rate sets how far each step goes. Run the same 50 rounds on the same two-weight table with rates 0.001, 0.05 and 0.5. Print the rate, the end weights and the score each reaches. A tiny rate moves slowly, a middle rate settles near the low spot, and a big rate can jump past it.",
      "code": "for rate in [0.001, 0.05, 0.5]:\n    w1, w2, end_score = run(rows, 0.0, 0.0, rate, 50)\n    print(\"rate:\", rate, \"w1:\", round(w1, 3), \"w2:\", round(w2, 3), \"score:\", round(end_score, 5))",
      "line": "The rate sets how far each step goes"
    },
    "lesson": {
      "lead": "The rate sets how far each step goes. Run the same 50 rounds on the same two-weight table with rates 0.001, 0.05 and 0.5. Print the rate, the end weights and the score each reaches. A tiny rate moves slowly, a middle rate settles near the low spot, and a big rate can jump past it.",
      "steps": [
        "Use the ten fixed rows and define score(rows, w1, w2), slopes(rows, w1, w2) and run(rows, start_w1, start_w2, rate, rounds).",
        "Loop over rate in [0.001, 0.05, 0.5].",
        "Call w1, w2, end_score = run(rows, 0.0, 0.0, rate, 50).",
        "Print the rate, both end weights rounded to 3 places and the end score rounded to 5 places."
      ],
      "code": "rows = [\n    (0.2, 1, 3.4),\n    (0.4, 0.5, 2.3),\n    (0.6, 0.9, 3.9),\n    (0.8, 1.2, 5.2),\n    (1, 0.4, 3.2),\n    (1.2, 0.8, 4.8),\n    (0.3, 1.1, 3.9),\n    (0.5, 0.6, 2.8),\n    (0.7, 1.3, 5.3),\n    (0.9, 0.7, 3.9),\n]\ndef score(rows, w1, w2):\n    main_tiers = 0\n    for x1, x2, main_layers in rows:\n        gap = main_layers - (w1 * x1 + w2 * x2)\n        main_tiers += gap * gap\n    return main_tiers / len(rows)\ndef slopes(rows, w1, w2):\n    slope1 = (score(rows, w1 + 0.01, w2) - score(rows, w1, w2)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01) - score(rows, w1, w2)) / 0.01\n    return slope1, slope2\ndef run(rows, start_w1, start_w2, rate, rounds):\n    w1 = start_w1\n    w2 = start_w2\n    for round_no in range(rounds):\n        slope1, slope2 = slopes(rows, w1, w2)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n    return w1, w2, score(rows, w1, w2)\nfor rate in [0.001, 0.05, 0.5]:\n    w1, w2, end_score = run(rows, 0.0, 0.0, rate, 50)\n    print(\"rate:\", rate, \"w1:\", round(w1, 3), \"w2:\", round(w2, 3), \"score:\", round(end_score, 5))",
      "tip": "Rate 0.001 moves slowly and ends at score 12.4204. Rate 0.05 settles near the low spot with score 0.00264. Rate 0.5 reaches score 0.00002. The rate changes how far each round moves.",
      "output": "rate: 0.001 w1: 0.253 w2: 0.33 score: 12.4204\nrate: 0.05 w1: 2.117 w2: 2.898 score: 0.00264\nrate: 0.5 w1: 2.001 w2: 2.994 score: 2e-05\n"
    },
    "task": "Use {{v:paces}} = [({{n:0.2}}, {{n:0.8}}, {{n:2.2}}), ({{n:0.4}}, {{n:1.1}}, {{n:3.4}}), ({{n:0.6}}, {{n:0.5}}, {{n:2.8}}), ({{n:0.8}}, {{n:1}}, {{n:4.4}}), ({{n:1}}, {{n:0.6}}, {{n:4.2}}), ({{n:1.2}}, {{n:1.2}}, {{n:6}}), ({{n:0.3}}, {{n:0.9}}, {{n:2.7}}), ({{n:0.5}}, {{n:0.4}}, {{n:2.3}}), ({{n:0.7}}, {{n:1.3}}, {{n:4.7}}), ({{n:0.9}}, {{n:0.7}}, {{n:4.1}})]. Define: {{fn:score}}({{v:paces}}, {{v:w1}}, {{v:w2}}), {{fn:slopes}}({{v:paces}}, {{v:w1}}, {{v:w2}}), then call: {{fn:run}}({{v:paces}}, {{v:start_w1}}, {{v:start_w2}}, {{v:rate}}, {{v:rounds}}). Loop over [{{n:0.001}}, {{n:0.05}}, {{n:0.5}}] as {{v:rate}}, run fifty rounds from zero, and print the rate, end weights and end score. Print: {{out:rate: 0.001 w1: 0.257 w2: 0.313 score: 11.58322\\nrate: 0.05 w1: 2.393 w2: 2.468 score: 0.04413\\nrate: 0.5 w1: 2.984 w2: 2.008 score: 4e-05}}",
    "expected": "rate: 0.001 w1: 0.257 w2: 0.313 score: 11.58322\nrate: 0.05 w1: 2.393 w2: 2.468 score: 0.04413\nrate: 0.5 w1: 2.984 w2: 2.008 score: 4e-05",
    "hint": "The rates 0.001, 0.05 and 0.5 end at scores 11.58322, 0.04413 and 0.00004 after fifty rounds.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*paces = \[)(?=[^]*def score\(paces, w1, w2\):)(?=[^]*def slopes\(paces, w1, w2\):)(?=[^]*def run\(paces, start_w1, start_w2, rate, rounds\):)(?=[^]*for rate in \[0\.001, 0\.05, 0\.5\]:)(?=[^]*w1, w2, end_score = run\(paces, 0\.0, 0\.0, rate, 50\))(?=[^]*print\("rate:", rate, "w1:", round\(w1, 3\), "w2:", round\(w2, 3\), "score:", round\(end_score, 5\)\))/,
      "message": "Compare rates 0.001, 0.05 and 0.5 over fifty rounds.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "scale inputs to zero to one",
    "ref": {
      "title": "scale inputs to zero to one",
      "text": "Scale each input so both start on the same footing. Find the smallest and largest value of x1 and of x2, then map each value to (value - smallest) / (largest - smallest).",
      "code": "span1 = max(x1_values) - min(x1_values)\nspan2 = max(x2_values) - min(x2_values)\nscaled_x1 = (x1 - min1) / span1\nscaled_x2 = (x2 - min2) / span2",
      "line": "Scale each input so both start on the same footing"
    },
    "lesson": {
      "lead": "Scale each input so both start on the same footing. Find the smallest and largest value of x1 and of x2, then map each value to (value - smallest) / (largest - smallest). The scaled inputs run from 0.0 to 1.0. Print the spans and the scaled table.",
      "steps": [
        "Use the ten fixed rows.",
        "Find min1, max1, min2, max2 and the spans span1 and span2.",
        "Print the x1 span and the x2 span rounded to 3 places.",
        "Print an aligned header with x1, x2 and y, then each scaled row with scaled inputs rounded to 3 places."
      ],
      "code": "rows = [\n    (0.2, 1, 3.4),\n    (0.4, 0.5, 2.3),\n    (0.6, 0.9, 3.9),\n    (0.8, 1.2, 5.2),\n    (1, 0.4, 3.2),\n    (1.2, 0.8, 4.8),\n    (0.3, 1.1, 3.9),\n    (0.5, 0.6, 2.8),\n    (0.7, 1.3, 5.3),\n    (0.9, 0.7, 3.9),\n]\nx1_values = [row[0] for row in rows]\nx2_values = [row[1] for row in rows]\nmin1 = min(x1_values)\nmax1 = max(x1_values)\nmin2 = min(x2_values)\nmax2 = max(x2_values)\nspan1 = max1 - min1\nspan2 = max2 - min2\nscaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, y) for x1, x2, y in rows]\nprint(\"x1 span:\", round(span1, 3), \"x2 span:\", round(span2, 3))\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\nfor sx1, sx2, y in scaled_rows:\n    print(str(round(sx1, 3)).ljust(8) + str(round(sx2, 3)).rjust(8) + str(y).rjust(8))",
      "tip": "The x1 span is 1.0 and the x2 span is 0.9. After scaling, both inputs run from 0.0 to 1.0, so neither input has a larger range than the other.",
      "output": "x1 span: 1.0 x2 span: 0.9\nx1            x2       y\n0.0        0.667     3.4\n0.2        0.111     2.3\n0.4        0.556     3.9\n0.6        0.889     5.2\n0.8          0.0     3.2\n1.0        0.444     4.8\n0.1        0.778     3.9\n0.3        0.222     2.8\n0.5          1.0     5.3\n0.7        0.333     3.9\n"
    },
    "task": "Use {{v:rounds}} = [({{n:0.2}}, {{n:0.8}}, {{n:2.2}}), ({{n:0.4}}, {{n:1.1}}, {{n:3.4}}), ({{n:0.6}}, {{n:0.5}}, {{n:2.8}}), ({{n:0.8}}, {{n:1}}, {{n:4.4}}), ({{n:1}}, {{n:0.6}}, {{n:4.2}}), ({{n:1.2}}, {{n:1.2}}, {{n:6}}), ({{n:0.3}}, {{n:0.9}}, {{n:2.7}}), ({{n:0.5}}, {{n:0.4}}, {{n:2.3}}), ({{n:0.7}}, {{n:1.3}}, {{n:4.7}}), ({{n:0.9}}, {{n:0.7}}, {{n:4.1}})]. Find the minimum, maximum and span of each input, build {{v:scaled_rows}} with each input scaled to the range {{n:0.0}} to {{n:1.0}}, and print both spans. Then print an aligned table of the scaled inputs and {{v:moves}}. Print: {{out:x1 span: 1.0 x2 span: 0.9\\nx1 x2 y\\n0.0 0.444 2.2\\n0.2 0.778 3.4\\n0.4 0.111 2.8\\n0.6 0.667 4.4\\n0.8 0.222 4.2\\n1.0 0.889 6\\n0.1 0.556 2.7\\n0.3 0.0 2.3\\n0.5 1.0 4.7\\n0.7 0.333 4.1}}",
    "expected": "x1 span: 1.0 x2 span: 0.9\nx1 x2 y\n0.0 0.444 2.2\n0.2 0.778 3.4\n0.4 0.111 2.8\n0.6 0.667 4.4\n0.8 0.222 4.2\n1.0 0.889 6\n0.1 0.556 2.7\n0.3 0.0 2.3\n0.5 1.0 4.7\n0.7 0.333 4.1",
    "hint": "The x1 span is 1.0 and the x2 span is 0.9. After scaling, both inputs run from 0.0 to 1.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rounds = \[)(?=[^]*x1_values = \[row\[0\] for row in rounds\])(?=[^]*x2_values = \[row\[1\] for row in rounds\])(?=[^]*span1 = max1 - min1)(?=[^]*span2 = max2 - min2)(?=[^]*scaled_rows = \[)(?=[^]*print\("x1 span:", round\(span1, 3\), "x2 span:", round\(span2, 3\)\))(?=[^]*print\("x1"\.ljust\(8\) \+ "x2"\.rjust\(8\) \+ "y"\.rjust\(8\)\))(?=[^]*for sx1, sx2, moves in scaled_rows:)(?=[^]*print\(str\(round\(sx1, 3\)\)\.ljust\(8\) \+ str\(round\(sx2, 3\)\)\.rjust\(8\) \+ str\(moves\)\.rjust\(8\)\))/,
      "message": "Scale both inputs to zero to one and print the scaled table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "same run on scaled inputs",
    "ref": {
      "title": "same run on scaled inputs",
      "text": "Run the same 50 rounds at rate 0.05 on the scaled inputs. The scaled weights now multiply values from 0.0 to 1.0, so they are on the same footing. Print the end weights and the end score. Scaling changes how far each weight moves for the same rate.",
      "code": "scaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, main_laps) for x1, x2, main_laps in rows]\nw1, w2, end_score = run(scaled_rows, 0.0, 0.0, 0.05, 50)",
      "line": "Run the same 50 rounds at rate 0.05 on the scaled inputs"
    },
    "lesson": {
      "lead": "Run the same 50 rounds at rate 0.05 on the scaled inputs. The scaled weights now multiply values from 0.0 to 1.0, so they are on the same footing. Print the end weights and the end score. Scaling changes how far each weight moves for the same rate.",
      "steps": [
        "Use the ten fixed rows and build scaled_rows with both inputs from 0.0 to 1.0.",
        "Define score(rows, w1, w2), slopes(rows, w1, w2) and run(rows, start_w1, start_w2, rate, rounds).",
        "Call w1, w2, end_score = run(scaled_rows, 0.0, 0.0, 0.05, 50).",
        "Print the scaled weights rounded to 3 places and the scaled end score rounded to 4 places."
      ],
      "code": "rows = [\n    (0.2, 1, 3.4),\n    (0.4, 0.5, 2.3),\n    (0.6, 0.9, 3.9),\n    (0.8, 1.2, 5.2),\n    (1, 0.4, 3.2),\n    (1.2, 0.8, 4.8),\n    (0.3, 1.1, 3.9),\n    (0.5, 0.6, 2.8),\n    (0.7, 1.3, 5.3),\n    (0.9, 0.7, 3.9),\n]\ndef score(rows, w1, w2):\n    main_levels = 0\n    for x1, x2, main_stages in rows:\n        gap = main_stages - (w1 * x1 + w2 * x2)\n        main_levels += gap * gap\n    return main_levels / len(rows)\ndef slopes(rows, w1, w2):\n    slope1 = (score(rows, w1 + 0.01, w2) - score(rows, w1, w2)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01) - score(rows, w1, w2)) / 0.01\n    return slope1, slope2\ndef run(rows, start_w1, start_w2, rate, rounds):\n    w1 = start_w1\n    w2 = start_w2\n    for round_no in range(rounds):\n        slope1, slope2 = slopes(rows, w1, w2)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n    return w1, w2, score(rows, w1, w2)\nx1_values = [main_phases[0] for main_phases in rows]\nx2_values = [main_phases[1] for main_phases in rows]\nmin1 = min(x1_values)\nmax1 = max(x1_values)\nmin2 = min(x2_values)\nmax2 = max(x2_values)\nspan1 = max1 - min1\nspan2 = max2 - min2\nscaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, main_stages) for x1, x2, main_stages in rows]\nw1, w2, end_score = run(scaled_rows, 0.0, 0.0, 0.05, 50)\nprint(\"scaled w1:\", round(w1, 3), \"scaled w2:\", round(w2, 3))\nprint(\"scaled end score:\", round(end_score, 4))",
      "tip": "On the scaled inputs the run ends at w1 = 3.29 and w2 = 3.796 with score 0.4301. The scaled weights are larger because each input now runs only from 0.0 to 1.0, and the same rate moves them at a different pace.",
      "output": "scaled w1: 3.29 scaled w2: 3.796\nscaled end score: 0.4301\n"
    },
    "task": "Use {{v:shifts}} = [({{n:0.2}}, {{n:0.8}}, {{n:2.2}}), ({{n:0.4}}, {{n:1.1}}, {{n:3.4}}), ({{n:0.6}}, {{n:0.5}}, {{n:2.8}}), ({{n:0.8}}, {{n:1}}, {{n:4.4}}), ({{n:1}}, {{n:0.6}}, {{n:4.2}}), ({{n:1.2}}, {{n:1.2}}, {{n:6}}), ({{n:0.3}}, {{n:0.9}}, {{n:2.7}}), ({{n:0.5}}, {{n:0.4}}, {{n:2.3}}), ({{n:0.7}}, {{n:1.3}}, {{n:4.7}}), ({{n:0.9}}, {{n:0.7}}, {{n:4.1}})] and build {{v:scaled_rows}} with both inputs scaled to the range {{n:0.0}} to {{n:1.0}}. Define {{v:score}}, {{v:slopes}} and {{v:run}}, then run fifty rounds on {{v:scaled_rows}} from zero with {{v:rate}} = {{n:0.05}}. Print the scaled weights and end score. Print: {{out:scaled w1: 3.457 scaled w2: 3.265\\nscaled end score: 0.4679}}",
    "expected": "scaled w1: 3.457 scaled w2: 3.265\nscaled end score: 0.4679",
    "hint": "On the scaled inputs the run ends at weights 3.457 and 3.265 with score 0.4679.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*shifts = \[)(?=[^]*def score\(shifts, w1, w2\):)(?=[^]*def slopes\(shifts, w1, w2\):)(?=[^]*def run\(shifts, start_w1, start_w2, rate, rounds\):)(?=[^]*scaled_rows = \[)(?=[^]*w1, w2, end_score = run\(scaled_rows, 0\.0, 0\.0, 0\.05, 50\))(?=[^]*print\("scaled w1:", round\(w1, 3\), "scaled w2:", round\(w2, 3\)\))(?=[^]*print\("scaled end score:", round\(end_score, 4\)\))/,
      "message": "Run fifty rounds on the scaled inputs and print the end weights and score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "a plain caution",
    "ref": {
      "title": "a plain caution",
      "text": "This method finds a low spot from one start with one rate. A different starting point or rate can stop at a different score, or never settle if the rate is too big.",
      "code": "for start in [(0.0, 0.0), (4.0, 4.0)]:\n    w1, w2, end_score = run(rows, start[0], start[1], 0.05, 50)\n    print(\"start:\", start, \"end w1:\", round(w1, 3), \"end w2:\", round(w2, 3), \"end score:\", round(end_score, 5))",
      "line": "This method finds a low spot from one start with one rate"
    },
    "lesson": {
      "lead": "This method finds a low spot from one start with one rate. A different starting point or rate can stop at a different score, or never settle if the rate is too big. Run the same table from two different starts with rate 0.05 and 50 rounds, and print the end weights and scores.",
      "steps": [
        "Use the ten fixed rows and define score(rows, w1, w2), slopes(rows, w1, w2) and run(rows, start_w1, start_w2, rate, rounds).",
        "Loop over start in [(0.0, 0.0), (4.0, 4.0)].",
        "Call w1, w2, end_score = run(rows, start[0], start[1], 0.05, 50).",
        "Print the start, both end weights and the end score rounded to 5 places, then print the caution line."
      ],
      "code": "rows = [\n    (0.2, 1, 3.4),\n    (0.4, 0.5, 2.3),\n    (0.6, 0.9, 3.9),\n    (0.8, 1.2, 5.2),\n    (1, 0.4, 3.2),\n    (1.2, 0.8, 4.8),\n    (0.3, 1.1, 3.9),\n    (0.5, 0.6, 2.8),\n    (0.7, 1.3, 5.3),\n    (0.9, 0.7, 3.9),\n]\ndef score(rows, w1, w2):\n    main_rounds = 0\n    for x1, x2, main_turns in rows:\n        gap = main_turns - (w1 * x1 + w2 * x2)\n        main_rounds += gap * gap\n    return main_rounds / len(rows)\ndef slopes(rows, w1, w2):\n    slope1 = (score(rows, w1 + 0.01, w2) - score(rows, w1, w2)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01) - score(rows, w1, w2)) / 0.01\n    return slope1, slope2\ndef run(rows, start_w1, start_w2, rate, rounds):\n    w1 = start_w1\n    w2 = start_w2\n    for round_no in range(rounds):\n        slope1, slope2 = slopes(rows, w1, w2)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n    return w1, w2, score(rows, w1, w2)\nfor start in [(0.0, 0.0), (4.0, 4.0)]:\n    w1, w2, end_score = run(rows, start[0], start[1], 0.05, 50)\n    print(\"start:\", start, \"end w1:\", round(w1, 3), \"end w2:\", round(w2, 3), \"end score:\", round(end_score, 5))\nprint(\"a different start or rate can find a different low spot\")",
      "tip": "Both starts end near the same low spot, but the end scores differ slightly after 50 rounds. A different start or rate can stop at a different score, and a rate that is too big can bounce or grow without settling.",
      "output": "start: (0.0, 0.0) end w1: 2.117 end w2: 2.898 end score: 0.00264\nstart: (4.0, 4.0) end w1: 2.448 end w2: 2.651 end score: 0.03424\na different start or rate can find a different low spot\n"
    },
    "task": "Use {{v:nudges}} = [({{n:0.2}}, {{n:0.8}}, {{n:2.2}}), ({{n:0.4}}, {{n:1.1}}, {{n:3.4}}), ({{n:0.6}}, {{n:0.5}}, {{n:2.8}}), ({{n:0.8}}, {{n:1}}, {{n:4.4}}), ({{n:1}}, {{n:0.6}}, {{n:4.2}}), ({{n:1.2}}, {{n:1.2}}, {{n:6}}), ({{n:0.3}}, {{n:0.9}}, {{n:2.7}}), ({{n:0.5}}, {{n:0.4}}, {{n:2.3}}), ({{n:0.7}}, {{n:1.3}}, {{n:4.7}}), ({{n:0.9}}, {{n:0.7}}, {{n:4.1}})]. Define {{v:score}}, {{v:slopes}} and {{v:run}}. Run fifty rounds with {{v:rate}} = {{n:0.05}} with {{v:start_one}} = ({{n:0.0}}, {{n:0.0}}) and {{v:start_two}} = ({{n:3.0}}, {{n:3.0}}). Print the end weights and scores, then print the caution line shown. Print: {{out:start: (0.0, 0.0) end w1: 2.393 end w2: 2.468 end score: 0.04413\\nstart: (3.0, 3.0) end w1: 2.666 end w2: 2.259 end score: 0.01343\\na different start or rate can find a different low spot}}",
    "expected": "start: (0.0, 0.0) end w1: 2.393 end w2: 2.468 end score: 0.04413\nstart: (3.0, 3.0) end w1: 2.666 end w2: 2.259 end score: 0.01343\na different start or rate can find a different low spot",
    "hint": "Both runs settle near the same weights, but their end scores differ after fifty rounds. A different start or rate can find a different low spot.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*nudges = \[)(?=[^]*def score\(nudges, w1, w2\):)(?=[^]*def slopes\(nudges, w1, w2\):)(?=[^]*def run\(nudges, start_w1, start_w2, rate, rounds\):)(?=[^]*for start in \[\(0\.0, 0\.0\), \(3\.0, 3\.0\)\]:)(?=[^]*w1, w2, end_score = run\(nudges, start\[0\], start\[1\], 0\.05, 50\))(?=[^]*print\("start:", start, "end w1:", round\(w1, 3\), "end w2:", round\(w2, 3\), "end score:", round\(end_score, 5\)\))(?=[^]*print\("a different start or rate can find a different low spot"\))/,
      "message": "Run from two starts and print the plain caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "scaled weights, same guesses",
    "ref": {
      "title": "scaled weights, same guesses",
      "text": "Scaling ties back to unit 75. If the original weights are w1 and w2, the scaled weights are w1 * span1 and w2 * span2, and the offset is w1 * min1 + w2 * min2.",
      "code": "scaled_w1 = w1 * span1\nscaled_w2 = w2 * span2\noffset = w1 * min1 + w2 * min2\nguess_scaled = scaled_w1 * sx1 + scaled_w2 * sx2 + offset",
      "line": "Scaling ties back to unit 75"
    },
    "lesson": {
      "lead": "Scaling ties back to unit 75. If the original weights are w1 and w2, the scaled weights are w1 * span1 and w2 * span2, and the offset is w1 * min1 + w2 * min2. Together they give the same guess for every row. Print the scaled weights and check that every guess matches the original guess.",
      "steps": [
        "Use the ten fixed rows and find min1, max1, min2, max2, span1 and span2.",
        "Set the original weights w1 = 2.0 and w2 = 3.0, then compute scaled_w1 = w1 * span1, scaled_w2 = w2 * span2 and offset = w1 * min1 + w2 * min2.",
        "Print the scaled weights rounded to 3 places.",
        "Loop over the rows, compare the original guess with the scaled guess plus offset, and print whether every guess matches."
      ],
      "code": "rows = [\n    (0.2, 1, 3.4),\n    (0.4, 0.5, 2.3),\n    (0.6, 0.9, 3.9),\n    (0.8, 1.2, 5.2),\n    (1, 0.4, 3.2),\n    (1.2, 0.8, 4.8),\n    (0.3, 1.1, 3.9),\n    (0.5, 0.6, 2.8),\n    (0.7, 1.3, 5.3),\n    (0.9, 0.7, 3.9),\n]\nx1_values = [row[0] for row in rows]\nx2_values = [row[1] for row in rows]\nmin1 = min(x1_values)\nmax1 = max(x1_values)\nmin2 = min(x2_values)\nmax2 = max(x2_values)\nspan1 = max1 - min1\nspan2 = max2 - min2\nscaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, main_strides) for x1, x2, main_strides in rows]\nw1 = 2.0\nw2 = 3.0\nscaled_w1 = w1 * span1\nscaled_w2 = w2 * span2\noffset = w1 * min1 + w2 * min2\nprint(\"scaled weights:\", round(scaled_w1, 3), round(scaled_w2, 3))\nsame = True\nfor x1, x2, main_strides in rows:\n    original_guess = w1 * x1 + w2 * x2\n    sx1 = (x1 - min1) / span1\n    sx2 = (x2 - min2) / span2\n    scaled_guess = scaled_w1 * sx1 + scaled_w2 * sx2 + offset\n    if abs(scaled_guess - original_guess) > 1e-9:\n        same = False\nprint(\"same guesses:\", same)",
      "tip": "The original weights 2.0 and 3.0 become scaled weights 2.0 and 2.7, with offset 1.6. Every scaled guess matches the original guess, so scaling the inputs changes the weights and adds an offset but keeps the predictions.",
      "output": "scaled weights: 2.0 2.7\nsame guesses: True\n"
    },
    "task": "Use {{v:tweaks}} = [({{n:0.2}}, {{n:0.8}}, {{n:2.2}}), ({{n:0.4}}, {{n:1.1}}, {{n:3.4}}), ({{n:0.6}}, {{n:0.5}}, {{n:2.8}}), ({{n:0.8}}, {{n:1}}, {{n:4.4}}), ({{n:1}}, {{n:0.6}}, {{n:4.2}}), ({{n:1.2}}, {{n:1.2}}, {{n:6}}), ({{n:0.3}}, {{n:0.9}}, {{n:2.7}}), ({{n:0.5}}, {{n:0.4}}, {{n:2.3}}), ({{n:0.7}}, {{n:1.3}}, {{n:4.7}}), ({{n:0.9}}, {{n:0.7}}, {{n:4.1}})] and the spans of both inputs. With {{v:w1}} = {{n:3.0}} and {{v:w2}} = {{n:2.0}}, set {{v:scaled_w1}} = {{v:w1}} * {{v:span1}}, {{v:scaled_w2}} = {{v:w2}} * {{v:span2}} and {{v:offset}} = {{v:w1}} * {{v:min1}} + {{v:w2}} * {{v:min2}}. Print the scaled weights, check that every scaled guess matches the original guess, and print {{v:same}} {{v:guesses}}. Print: {{out:scaled weights: 3.0 1.8\\nsame guesses: true}}",
    "expected": "scaled weights: 3.0 1.8\nsame guesses: true",
    "hint": "The scaled weights are 3.0 and 1.8. With offset 1.4 every scaled guess matches the original guess.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*tweaks = \[)(?=[^]*span1 = max1 - min1)(?=[^]*span2 = max2 - min2)(?=[^]*w1 = 3\.0)(?=[^]*w2 = 2\.0)(?=[^]*scaled_w1 = w1 \* span1)(?=[^]*scaled_w2 = w2 \* span2)(?=[^]*offset = w1 \* min1 \+ w2 \* min2)(?=[^]*print\("scaled weights:", round\(scaled_w1, 3\), round\(scaled_w2, 3\)\))(?=[^]*scaled_guess = scaled_w1 \* sx1 \+ scaled_w2 \* sx2 \+ offset)(?=[^]*print\("same guesses:", same\))/,
      "message": "Scale the weights with an offset and check that the guesses stay the same.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "rates and scaled fields",
    "intro": "Compare three rates on fresh rows, then scale the inputs and run again.",
    "task": "Use {{v:rows}} = [({{n:0.3}}, {{n:1}}, {{n:2.4}}), ({{n:0.6}}, {{n:0.8}}, {{n:3.1}}), ({{n:0.9}}, {{n:1.2}}, {{n:4.6}}), ({{n:1.2}}, {{n:0.5}}, {{n:4.0}}), ({{n:1.5}}, {{n:0.9}}, {{n:5.9}}), ({{n:0.4}}, {{n:1.3}}, {{n:3.3}}), ({{n:0.7}}, {{n:0.6}}, {{n:3.0}}), ({{n:1.0}}, {{n:1.0}}, {{n:4.7}})]. Define {{fn:score}}, {{fn:slopes}} and {{fn:run}}; {{fn:run}} takes rows, a start w1, a start w2, a rate and rounds. Run forty rounds from zero at rates {{n:0.001}}, {{n:0.05}} and {{n:0.5}}, print each rate's weights and end score, scale both inputs to {{n:0.0}} to {{n:1.0}} and rerun at rate {{n:0.05}} for forty rounds. Print the scaled weights, end score, caution line and summary line: {{out:rate: 0.001 w1: 0.268 w2: 0.267 score: 12.57693\\nrate: 0.05 w1: 2.473 w2: 2.032 score: 0.0531\\nrate: 0.5 w1: 2.843 w2: 1.685 score: 0.01632\\nscaled w1: 3.655 scaled w2: 3.186\\nscaled end score: 0.6801\\na different start or rate can find a different low spot\\nwhat you built: fast, slow and very slow rates, inputs scaled to the same range, and a plain caution.}}",
    "expected": "rate: 0.001 w1: 0.268 w2: 0.267 score: 12.57693\nrate: 0.05 w1: 2.473 w2: 2.032 score: 0.0531\nrate: 0.5 w1: 2.843 w2: 1.685 score: 0.01632\nscaled w1: 3.655 scaled w2: 3.186\nscaled end score: 0.6801\na different start or rate can find a different low spot\nwhat you built: fast, slow and very slow rates, inputs scaled to the same range, and a plain caution.",
    "require": {
      "re": /(?=[\s\S]*rows = \[)(?=[\s\S]*def score\()(?=[\s\S]*def slopes\()(?=[\s\S]*def run\()(?=[\s\S]*0\.001)(?=[\s\S]*0\.5)(?=[\s\S]*print\()/,
      "message": "Define score, slopes and run, compare the rates, scale the inputs and print the caution."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "twelve project rows",
    "ref": {
      "title": "twelve project rows",
      "text": "Start the small project with a hard-coded table of twelve rows. Each row has two inputs x1 and x2 and one answer y.",
      "code": "print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\nfor x1, x2, y in rows:\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(y).rjust(8))",
      "line": "Start the small project with a hard-coded table of twelve rows"
    },
    "lesson": {
      "lead": "Start the small project with a hard-coded table of twelve rows. Each row has two inputs x1 and x2 and one answer y. Print the aligned table and the row count. The project will score these rows, find slopes for both weights and the intercept, and run a small update loop.",
      "steps": [
        "Use the twelve fixed project rows with x1, x2 and y.",
        "Print an aligned header with x1, x2 and y.",
        "Loop over x1, x2, y in rows and print each row with the same spacing.",
        "Print the row count."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\nfor x1, x2, y in rows:\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(y).rjust(8))\nprint(\"rows:\", len(rows))",
      "tip": "There are 12 rows. The inputs x1 and x2 are small whole numbers and y is built from both inputs plus an intercept. This table is the fixed data for the whole project.",
      "output": "x1            x2       y\n1              1       6\n2              1       8\n3              1      10\n1              2       9\n2              2      11\n3              2      13\n4              1      12\n1              3      12\n2              3      14\n3              3      16\n4              2      15\n4              4      21\nrows: 12\n"
    },
    "task": "Use {{v:my_hills}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Print an aligned table of {{v:x1}}, {{v:x2}} and {{v:y}}, then print the row count. Print: {{out:x1 x2 y\\n1 2 9\\n2 1 10\\n3 1 13\\n1 3 11\\n2 2 12\\n3 2 15\\n4 1 16\\n1 4 13\\n2 3 14\\n3 3 17\\n4 2 18\\n4 4 22\\nrows: 12}}",
    "expected": "x1 x2 y\n1 2 9\n2 1 10\n3 1 13\n1 3 11\n2 2 12\n3 2 15\n4 1 16\n1 4 13\n2 3 14\n3 3 17\n4 2 18\n4 4 22\nrows: 12",
    "hint": "There are twelve my_hills. Both inputs are small whole numbers and y is built from both of them plus an intercept.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_hills = \[)(?=[^]*print\("x1"\.ljust\(8\) \+ "x2"\.rjust\(8\) \+ "y"\.rjust\(8\)\))(?=[^]*for x1, x2, y in my_hills:)(?=[^]*print\(str\(x1\)\.ljust\(8\) \+ str\(x2\)\.rjust\(8\) \+ str\(y\)\.rjust\(8\)\))(?=[^]*print\("rows:", len\(my_hills\)\))/,
      "message": "Print the twelve-row project table and its row count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "project score function",
    "ref": {
      "title": "project score function",
      "text": "Write the project score function for two weights and an intercept.",
      "code": "def score(rows, w1, w2, b):\n    total = 0\n    for x1, x2, y in rows:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(rows)",
      "line": "Write the project score function for two weights and an intercept"
    },
    "lesson": {
      "lead": "Write the project score function for two weights and an intercept. It loops over the twelve rows, computes the guess w1 * x1 + w2 * x2 + b, adds gap * gap to a total and divides by the row count. Print the score at a sample weight and intercept.",
      "steps": [
        "Use the twelve fixed project rows.",
        "Define score(rows, w1, w2, b) with total = 0 and a loop over x1, x2, y.",
        "Add gap * gap where gap = y - (w1 * x1 + w2 * x2 + b), then return total / len(rows).",
        "Print the score at w1 = 1.0, w2 = 1.0 and b = 0.0 rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    total = 0\n    for x1, x2, y in rows:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(rows)\nprint(\"score at w1=1.0, w2=1.0, b=0.0:\", round(score(rows, 1.0, 1.0, 0.0), 3))",
      "tip": "The score function turns all twelve rows into one number. At w1 = 1.0, w2 = 1.0 and b = 0.0 the score is 64.167, lower than the starting score at zero but still far from the low spot.",
      "output": "score at w1=1.0, w2=1.0, b=0.0: 64.167\n"
    },
    "task": "Use {{v:my_ridges}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define: {{fn:score}}({{v:my_ridges}}, {{v:w1}}, {{v:w2}}, {{v:my_valleys}}) as the mean squared gap with {{v:my_basins}} - ({{v:w1}} * {{v:x1}} + {{v:w2}} * {{v:x2}} + {{v:my_valleys}}). Print the score at {{v:w1}} = {{n:1.0}}, {{v:w2}} = {{n:1.0}} and {{v:my_valleys}} = {{n:0.0}} rounded to three places. Print: {{out:score at w1=1.0, w2=1.0, b=0.0: 92.167}}",
    "expected": "score at w1=1.0, w2=1.0, b=0.0: 92.167",
    "hint": "At weights 1.0 and 1.0 with intercept 0.0 the score is 92.167. That is lower than zero weights but still far from the low spot.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_ridges = \[)(?=[^]*def score\(my_ridges, w1, w2, my_valleys\):)(?=[^]*for x1, x2, my_basins in my_ridges:)(?=[^]*gap = my_basins - \(w1 \* x1 \+ w2 \* x2 \+ my_valleys\))(?=[^]*total \+= gap \* gap)(?=[^]*return total \/ len\(my_ridges\))(?=[^]*print\("score at w1=1\.0, w2=1\.0, b=0\.0:", round\(score\(my_ridges, 1\.0, 1\.0, 0\.0\), 3\)\))/,
      "message": "Define the project score function and print a sample score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "project slope for weights",
    "ref": {
      "title": "project slope for weights",
      "text": "Write the slope function for both weights by plain difference. Change w1 by 0.01 while w2 and b stay fixed to get slope1; change w2 by 0.01 while w1 and b stay fixed to get slope2. Print both slopes at the starting point w1 = 0.0, w2 = 0.0, b = 0.0.",
      "code": "slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\nslope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01",
      "line": "Write the slope function for both weights by plain difference"
    },
    "lesson": {
      "lead": "Write the slope function for both weights by plain difference. Change w1 by 0.01 while w2 and b stay fixed to get slope1; change w2 by 0.01 while w1 and b stay fixed to get slope2. Print both slopes at the starting point w1 = 0.0, w2 = 0.0, b = 0.0.",
      "steps": [
        "Use the twelve fixed project rows and define score(rows, w1, w2, b).",
        "Set w1 = 0.0, w2 = 0.0 and b = 0.0.",
        "Compute slope1 and slope2 by plain difference.",
        "Print the slope for w1 and the slope for w2 rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    main_paces = 0\n    for x1, x2, main_moves in rows:\n        gap = main_moves - (w1 * x1 + w2 * x2 + b)\n        main_paces += gap * gap\n    return main_paces / len(rows)\nw1 = 0.0\nw2 = 0.0\nb = 0.0\nslope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\nslope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\nprint(\"slope for w1:\", round(slope1, 3))\nprint(\"slope for w2:\", round(slope2, 3))",
      "tip": "At the start the slope for w1 is -66.925 and the slope for w2 is -56.948. Both slopes are negative, so both weights need to grow to lower the score.",
      "output": "slope for w1: -66.925\nslope for w2: -56.948\n"
    },
    "task": "Use {{v:my_hillsides}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define: {{fn:score}}({{v:my_hillsides}}, {{v:w1}}, {{v:w2}}, {{v:my_banks}}). At {{v:w1}} = {{n:0.0}}, {{v:w2}} = {{n:0.0}} and {{v:my_banks}} = {{n:0.0}}, compute {{v:slope1}} and {{v:slope2}} with plain differences of {{n:0.01}} and print both rounded to three places. Print: {{out:slope for w1: -77.258\\nslope for w2: -68.768}}",
    "expected": "slope for w1: -77.258\nslope for w2: -68.768",
    "hint": "At the start the slope for w1 is -77.258 and the slope for w2 is -68.768. Both are negative.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_hillsides = \[)(?=[^]*def score\(my_hillsides, w1, w2, my_banks\):)(?=[^]*w1 = 0\.0)(?=[^]*w2 = 0\.0)(?=[^]*my_banks = 0\.0)(?=[^]*slope1 = \(score\(my_hillsides, w1 \+ 0\.01, w2, my_banks\) - score\(my_hillsides, w1, w2, my_banks\)\) \/ 0\.01)(?=[^]*slope2 = \(score\(my_hillsides, w1, w2 \+ 0\.01, my_banks\) - score\(my_hillsides, w1, w2, my_banks\)\) \/ 0\.01)(?=[^]*print\("slope for w1:", round\(slope1, 3\)\))(?=[^]*print\("slope for w2:", round\(slope2, 3\)\))/,
      "message": "Compute the project slopes for both weights by plain difference.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "project slope for intercept",
    "ref": {
      "title": "project slope for intercept",
      "text": "Add the intercept slope to the project slope function. Change b by 0.01 while both weights stay fixed, and divide the score difference by 0.01. Print the slopes for w1, w2 and b at the starting point.",
      "code": "slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01",
      "line": "Add the intercept slope to the project slope function"
    },
    "lesson": {
      "lead": "Add the intercept slope to the project slope function. Change b by 0.01 while both weights stay fixed, and divide the score difference by 0.01. Print the slopes for w1, w2 and b at the starting point.",
      "steps": [
        "Use the twelve fixed project rows and define score(rows, w1, w2, b).",
        "Define slopes(rows, w1, w2, b) returning slope1, slope2 and slope_b by plain difference.",
        "Call slope1, slope2, slope_b = slopes(rows, 0.0, 0.0, 0.0).",
        "Print the slope for w1, the slope for w2 and the slope for b rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    main_shifts = 0\n    for x1, x2, main_nudges in rows:\n        gap = main_nudges - (w1 * x1 + w2 * x2 + b)\n        main_shifts += gap * gap\n    return main_shifts / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\nslope1, slope2, slope_b = slopes(rows, 0.0, 0.0, 0.0)\nprint(\"slope for w1:\", round(slope1, 3))\nprint(\"slope for w2:\", round(slope2, 3))\nprint(\"slope for b:\", round(slope_b, 3))",
      "tip": "At the start the slope for w1 is -66.925, the slope for w2 is -56.948 and the slope for b is -24.49. All three slopes are negative, so all three values need to grow.",
      "output": "slope for w1: -66.925\nslope for w2: -56.948\nslope for b: -24.49\n"
    },
    "task": "Use {{v:my_ramps}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define: {{fn:score}}({{v:my_ramps}}, {{v:w1}}, {{v:w2}}, {{v:b}}), then call: {{fn:slopes}}({{v:my_ramps}}, {{v:w1}}, {{v:w2}}, {{v:b}}), returning both weight slopes and the intercept slope {{v:slope_b}}. Call it at zero and print all three slopes rounded to three places. Print: {{out:slope for w1: -77.258\\nslope for w2: -68.768\\nslope for b: -28.323}}",
    "expected": "slope for w1: -77.258\nslope for w2: -68.768\nslope for b: -28.323",
    "hint": "At the start the slope for w1 is -77.258, for w2 is -68.768 and for b is -28.323.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_ramps = \[)(?=[^]*def score\(my_ramps, w1, w2, b\):)(?=[^]*def slopes\(my_ramps, w1, w2, b\):)(?=[^]*slope_b = \(score\(my_ramps, w1, w2, b \+ 0\.01\) - score\(my_ramps, w1, w2, b\)\) \/ 0\.01)(?=[^]*return slope1, slope2, slope_b)(?=[^]*slope1, slope2, slope_b = slopes\(my_ramps, 0\.0, 0\.0, 0\.0\))(?=[^]*print\("slope for w1:", round\(slope1, 3\)\))(?=[^]*print\("slope for w2:", round\(slope2, 3\)\))(?=[^]*print\("slope for b:", round\(slope_b, 3\)\))/,
      "message": "Add the intercept slope to the project slope function.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "project update in one round",
    "ref": {
      "title": "project update in one round",
      "text": "Use the three slopes to update both weights and the intercept in the same round. With rate 0.05, start at w1 = 0.0, w2 = 0.0, b = 0.0, take one round and print the new weights, the new intercept and the new score.",
      "code": "w1 = w1 - rate * slope1\nw2 = w2 - rate * slope2\nb = b - rate * slope_b",
      "line": "Use the three slopes to update both weights and the intercept in the same round"
    },
    "lesson": {
      "lead": "Use the three slopes to update both weights and the intercept in the same round. With rate 0.05, start at w1 = 0.0, w2 = 0.0, b = 0.0, take one round and print the new weights, the new intercept and the new score.",
      "steps": [
        "Use the twelve fixed project rows and define score(rows, w1, w2, b) and slopes(rows, w1, w2, b).",
        "Set w1 = 0.0, w2 = 0.0, b = 0.0 and rate = 0.05.",
        "Call slope1, slope2, slope_b = slopes(rows, w1, w2, b) and update w1, w2 and b in the same round.",
        "Print the new w1, w2 and b rounded to 3 places and the new score rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    main_tweaks = 0\n    for x1, x2, raw_hills in rows:\n        gap = raw_hills - (w1 * x1 + w2 * x2 + b)\n        main_tweaks += gap * gap\n    return main_tweaks / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\nw1 = 0.0\nw2 = 0.0\nb = 0.0\nrate = 0.05\nslope1, slope2, slope_b = slopes(rows, w1, w2, b)\nw1 = w1 - rate * slope1\nw2 = w2 - rate * slope2\nb = b - rate * slope_b\nprint(\"new w1:\", round(w1, 3), \"new w2:\", round(w2, 3), \"new b:\", round(b, 3))\nprint(\"new score:\", round(score(rows, w1, w2, b), 3))",
      "tip": "After one round w1 is 3.346, w2 is 2.847 and b is 1.225. The score falls from 164.75 to 12.942 because all three values moved against their slopes.",
      "output": "new w1: 3.346 new w2: 2.847 new b: 1.225\nnew score: 12.942\n"
    },
    "task": "Use {{v:my_dunes}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define: {{fn:score}}({{v:my_dunes}}, {{v:w1}}, {{v:w2}}, {{v:my_mounds}}), then call: {{fn:slopes}}({{v:my_dunes}}, {{v:w1}}, {{v:w2}}, {{v:my_mounds}}). Starting from zero with {{v:rate}} = {{n:0.05}}, update {{v:w1}}, {{v:w2}} and {{v:my_mounds}} in one round and print the new weights and new score. Print: {{out:new w1: 3.863 new w2: 3.438 new b: 1.416\\nnew score: 26.797}}",
    "expected": "new w1: 3.863 new w2: 3.438 new b: 1.416\nnew score: 26.797",
    "hint": "After one round the weights are 3.863 and 3.438 and the intercept is 1.416. The score falls from 213.167 to 26.797.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_dunes = \[)(?=[^]*def score\(my_dunes, w1, w2, my_mounds\):)(?=[^]*def slopes\(my_dunes, w1, w2, my_mounds\):)(?=[^]*w1 = 0\.0)(?=[^]*w2 = 0\.0)(?=[^]*my_mounds = 0\.0)(?=[^]*rate = 0\.05)(?=[^]*slope1, slope2, slope_b = slopes\(my_dunes, w1, w2, my_mounds\))(?=[^]*w1 = w1 - rate \* slope1)(?=[^]*w2 = w2 - rate \* slope2)(?=[^]*my_mounds = my_mounds - rate \* slope_b)(?=[^]*print\("new w1:", round\(w1, 3\), "new w2:", round\(w2, 3\), "new b:", round\(my_mounds, 3\)\))(?=[^]*print\("new score:", round\(score\(my_dunes, w1, w2, my_mounds\), 3\)\))/,
      "message": "Update both weights and the intercept in one round.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "eight rows, one round",
    "intro": "No new words. Compute three slopes on your own rows and take one step.",
    "task": "Make your own list {{v:rows}} of at least six (x1, x2, y) rows and pick your own starting weights and intercept. Define {{fn:score}}(rows, w1, w2, b) and {{fn:slopes}}(rows, w1, w2, b). Print the three starting slopes after labels such as {{s:\"slope for w1:\"}}, update all three values in one round with your own rate, and print the new weights, intercept and score after clear labels such as {{s:\"new w1:\"}} and {{s:\"new score:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+score\s*\()(?=[\s\S]*def\s+slopes\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define score and slopes, print the three starting slopes, update all three once and print the new weights and score."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "project run function",
    "ref": {
      "title": "project run function",
      "text": "Write the project run function. It takes the rows, a start dict with w1, w2 and b, a rate and a number of rounds.",
      "code": "def run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}",
      "line": "Write the project run function"
    },
    "lesson": {
      "lead": "Write the project run function. It takes the rows, a start dict with w1, w2 and b, a rate and a number of rounds. Each round computes the three slopes and updates all three values. Return the final values in a dict. Call it with start w1 = 0.0, w2 = 0.0, b = 0.0, rate 0.05 and 100 rounds.",
      "steps": [
        "Use the twelve fixed project rows and define score(rows, w1, w2, b) and slopes(rows, w1, w2, b).",
        "Define run(rows, start, rate, rounds) that reads w1, w2 and b from start, updates all three each round and returns a dict.",
        "Set start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0} and call end = run(rows, start, 0.05, 100).",
        "Print the final w1, w2 and b rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_ridges = 0\n    for x1, x2, raw_valleys in rows:\n        gap = raw_valleys - (w1 * x1 + w2 * x2 + b)\n        raw_ridges += gap * gap\n    return raw_ridges / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nprint(\"final w1:\", round(end[\"w1\"], 3), \"final w2:\", round(end[\"w2\"], 3), \"final b:\", round(end[\"b\"], 3))",
      "tip": "The run takes 100 rounds and returns a dict. The final values are w1 = 1.986, w2 = 2.99 and b = 1.048, close to the true values 2.0, 3.0 and 1.0.",
      "output": "final w1: 1.986 final w2: 2.99 final b: 1.048\n"
    },
    "task": "Use {{v:my_knolls}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define {{v:score}}, {{v:slopes}}, then call: {{fn:run}}({{v:my_knolls}}, {{v:my_crests}}, {{v:rate}}, {{v:rounds}}) as in the lesson. Start from {{{s:\"w1\"}}: {{n:0.0}}, {{s:\"w2\"}}: {{n:0.0}}, {{s:\"b\"}}: {{n:0.0}}}, run one hundred rounds with {{v:rate}} = {{n:0.05}}, and print the final {{v:w1}}, {{v:w2}} and {{v:my_peaks}}. Print: {{out:final w1: 3.077 final w2: 2.088 final b: 1.56}}",
    "expected": "final w1: 3.077 final w2: 2.088 final b: 1.56",
    "hint": "The run ends at weights 3.077 and 2.088 with intercept 1.56, close to the true values 3.0, 2.0 and 2.0.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_knolls = \[)(?=[^]*def score\(my_knolls, w1, w2, my_peaks\):)(?=[^]*def slopes\(my_knolls, w1, w2, my_peaks\):)(?=[^]*def run\(my_knolls, my_crests, rate, rounds\):)(?=[^]*w1 = my_crests\["w1"\])(?=[^]*w2 = my_crests\["w2"\])(?=[^]*my_peaks = my_crests\["b"\])(?=[^]*for round_no in range\(rounds\):)(?=[^]*return \{"w1": w1, "w2": w2, "b": my_peaks\})(?=[^]*my_crests = \{"w1": 0\.0, "w2": 0\.0, "b": 0\.0\})(?=[^]*end = run\(my_knolls, my_crests, 0\.05, 100\))(?=[^]*print\("final w1:", round\(end\["w1"\], 3\), "final w2:", round\(end\["w2"\], 3\), "final b:", round\(end\["b"\], 3\)\))/,
      "message": "Write the project run function and print the final weights.",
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
      "title": "project start and end score",
      "text": "Print the score at the start and the score at the end of the project run. The start score uses the starting weights and intercept; the end score uses the final values returned by run.",
      "code": "start_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nprint(\"score fell:\", end_score < start_score)",
      "line": "Print the score at the start and the score at the end of the project run"
    },
    "lesson": {
      "lead": "Print the score at the start and the score at the end of the project run. The start score uses the starting weights and intercept; the end score uses the final values returned by run. Print both scores and whether the score fell.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0} and call end = run(rows, start, 0.05, 100).",
        "Compute start_score and end_score with score.",
        "Print the score at the start, the score at the end rounded to 3 places, and whether the score fell."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_basins = 0\n    for x1, x2, raw_hillsides in rows:\n        gap = raw_hillsides - (w1 * x1 + w2 * x2 + b)\n        raw_basins += gap * gap\n    return raw_basins / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"score fell:\", end_score < start_score)",
      "tip": "The start score is 164.75. The end score is 0.0 when rounded to 3 places, so the score fell from the start to the end.",
      "output": "score at start: 164.75\nscore at end: 0.0\nscore fell: True\n"
    },
    "task": "Use {{v:my_saddles}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define {{v:score}}, {{v:slopes}} and {{v:run}}, start from zero and run one hundred rounds with {{v:rate}} = {{n:0.05}}. Print the start score, end score and whether the score fell. Print: {{out:score at start: 213.167\\nscore at end: 0.014\\nscore fell: true}}",
    "expected": "score at start: 213.167\nscore at end: 0.014\nscore fell: true",
    "hint": "The score falls from 213.167 to 0.014, so the score fell is true.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_saddles = \[)(?=[^]*def score\(my_saddles, w1, w2, b\):)(?=[^]*def slopes\(my_saddles, w1, w2, b\):)(?=[^]*def run\(my_saddles, start, rate, rounds\):)(?=[^]*start_score = score\(my_saddles, start\["w1"\], start\["w2"\], start\["b"\]\))(?=[^]*end_score = score\(my_saddles, end\["w1"\], end\["w2"\], end\["b"\]\))(?=[^]*print\("score at start:", round\(start_score, 3\)\))(?=[^]*print\("score at end:", round\(end_score, 3\)\))(?=[^]*print\("score fell:", end_score < start_score\))/,
      "message": "Print the project score at the start and at the end.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "project final weights dict",
    "ref": {
      "title": "project final weights dict",
      "text": "Keep the final weights and intercept in a dict with rounded values. Build final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}.",
      "code": "final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nprint(\"final weights:\", final)",
      "line": "Keep the final weights and intercept in a dict with rounded values"
    },
    "lesson": {
      "lead": "Keep the final weights and intercept in a dict with rounded values. Build final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}. Print the dict and each value by its key.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0} and call end = run(rows, start, 0.05, 100).",
        "Build final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}.",
        "Print the final weights dict, then print w1, w2 and b by their keys."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_banks = 0\n    for x1, x2, raw_ramps in rows:\n        gap = raw_ramps - (w1 * x1 + w2 * x2 + b)\n        raw_banks += gap * gap\n    return raw_banks / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nprint(\"final weights:\", final)\nprint(\"w1:\", final[\"w1\"], \"w2:\", final[\"w2\"], \"b:\", final[\"b\"])",
      "tip": "The final weights dict is {'w1': 1.986, 'w2': 2.99, 'b': 1.048}. Each value can be read by its key, so the dict keeps the three numbers together.",
      "output": "final weights: {'w1': 1.986, 'w2': 2.99, 'b': 1.048}\nw1: 1.986 w2: 2.99 b: 1.048\n"
    },
    "task": "Use {{v:my_ledges}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define {{v:score}}, {{v:slopes}} and {{v:run}}, run from zero with {{v:rate}} = {{n:0.05}} for one hundred rounds, and build the rounded final weights dict. Print the dict and then each value on one line. Print: {{out:final weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\\nw1: 3.077 w2: 2.088 b: 1.56}}",
    "expected": "final weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\nw1: 3.077 w2: 2.088 b: 1.56",
    "hint": "The final weights dict is w1 3.077, w2 2.088 and b 1.56.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_ledges = \[)(?=[^]*def score\(my_ledges, w1, w2, b\):)(?=[^]*def slopes\(my_ledges, w1, w2, b\):)(?=[^]*def run\(my_ledges, start, rate, rounds\):)(?=[^]*final = \{"w1": round\(end\["w1"\], 3\), "w2": round\(end\["w2"\], 3\), "b": round\(end\["b"\], 3\)\})(?=[^]*print\("final weights:", final\))(?=[^]*print\("w1:", final\["w1"\], "w2:", final\["w2"\], "b:", final\["b"\]\))/,
      "message": "Keep the final weights in a dict and print each value.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "project three new rows",
    "ref": {
      "title": "project three new rows",
      "text": "Use the final weights dict to guess three new rows. The new rows are (2, 1), (1, 3) and (3, 4).",
      "code": "for x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(\"row:\", (x1, x2), \"guess:\", round(guess, 3))",
      "line": "Use the final weights dict to guess three new rows"
    },
    "lesson": {
      "lead": "Use the final weights dict to guess three new rows. The new rows are (2, 1), (1, 3) and (3, 4). For each row compute guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"] and print the row and the guess rounded to 3 places.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start, call end = run(rows, start, 0.05, 100), and build the final weights dict.",
        "Set new_rows = [(2, 1), (1, 3), (3, 4)].",
        "Loop over the new rows, compute the guess with the final dict, and print the row and the guess rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_dunes = 0\n    for x1, x2, raw_mounds in rows:\n        gap = raw_mounds - (w1 * x1 + w2 * x2 + b)\n        raw_dunes += gap * gap\n    return raw_dunes / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nfor x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(\"row:\", (x1, x2), \"guess:\", round(guess, 3))",
      "tip": "The three guesses are 8.01 for (2, 1), 12.004 for (1, 3) and 18.966 for (3, 4). The true answers are 8, 12 and 19, so the guesses are close.",
      "output": "row: (2, 1) guess: 8.01\nrow: (1, 3) guess: 12.004\nrow: (3, 4) guess: 18.966\n"
    },
    "task": "Use {{v:my_shelves}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Run the project from zero with {{v:rate}} = {{n:0.05}} for one hundred rounds and build the rounded final weights dict. For {{v:new_rows}} = [({{n:2}}, {{n:1}}), ({{n:1}}, {{n:3}}), ({{n:3}}, {{n:4}})], print each row and its guess using the final weights. Print: {{out:row: (2, 1) guess: 9.802\\nrow: (1, 3) guess: 10.901\\nrow: (3, 4) guess: 19.143}}",
    "expected": "row: (2, 1) guess: 9.802\nrow: (1, 3) guess: 10.901\nrow: (3, 4) guess: 19.143",
    "hint": "The three guesses are 9.802, 10.901 and 19.143. The true answers are 9, 11 and 19.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_shelves = \[)(?=[^]*def score\(my_shelves, w1, w2, b\):)(?=[^]*def slopes\(my_shelves, w1, w2, b\):)(?=[^]*def run\(my_shelves, start, rate, rounds\):)(?=[^]*final = \{"w1": round\(end\["w1"\], 3\), "w2": round\(end\["w2"\], 3\), "b": round\(end\["b"\], 3\)\})(?=[^]*new_rows = \[\(2, 1\), \(1, 3\), \(3, 4\)\])(?=[^]*for x1, x2 in new_rows:)(?=[^]*guess = final\["w1"\] \* x1 \+ final\["w2"\] \* x2 \+ final\["b"\])(?=[^]*print\("row:", \(x1, x2\), "guess:", round\(guess, 3\)\))/,
      "message": "Guess three new my_shelves with the final weights dict.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "project full report",
    "ref": {
      "title": "project full report",
      "text": "Put the project report together. Print the row count, the start score, the end score, the final weights dict and the three new guesses.",
      "code": "print(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"new guesses:\", new_guesses)",
      "line": "Put the project report together"
    },
    "lesson": {
      "lead": "Put the project report together. Print the row count, the start score, the end score, the final weights dict and the three new guesses. This is one run with the start, rate and rounds passed in, and the score at the start and the end.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start, call end = run(rows, start, 0.05, 100), compute start_score and end_score, and build the final weights dict.",
        "Set new_rows = [(2, 1), (1, 3), (3, 4)] and build new_guesses with the final dict.",
        "Print the row count, the start score, the end score, the final weights dict and the new guesses."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_knolls = 0\n    for x1, x2, raw_crests in rows:\n        gap = raw_crests - (w1 * x1 + w2 * x2 + b)\n        raw_knolls += gap * gap\n    return raw_knolls / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nnew_guesses = [round(final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"], 3) for x1, x2 in new_rows]\nprint(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"new guesses:\", new_guesses)",
      "tip": "The report shows 12 rows, a start score of 164.75, an end score of 0.0, the final weights dict and the three new guesses. One run with a start, rate and rounds gives the whole report.",
      "output": "rows: 12\nscore at start: 164.75\nscore at end: 0.0\nfinal weights: {'w1': 1.986, 'w2': 2.99, 'b': 1.048}\nnew guesses: [8.01, 12.004, 18.966]\n"
    },
    "task": "Use {{v:my_steps}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Run the project from zero with {{v:rate}} = {{n:0.05}} for one hundred rounds and print the full report: row count, start and end scores, final weights dict and the three new guesses for {{v:new_rows}} = [({{n:2}}, {{n:1}}), ({{n:1}}, {{n:3}}), ({{n:3}}, {{n:4}})]. Print: {{out:rows: 12\\nscore at start: 213.167\\nscore at end: 0.014\\nfinal weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\\nnew guesses: [9.802, 10.901, 19.143]}}",
    "expected": "rows: 12\nscore at start: 213.167\nscore at end: 0.014\nfinal weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\nnew guesses: [9.802, 10.901, 19.143]",
    "hint": "The report shows 12 my_steps, start score 213.167, end score 0.014, final weights and guesses 9.802, 10.901 and 19.143.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_steps = \[)(?=[^]*def score\(my_steps, w1, w2, b\):)(?=[^]*def slopes\(my_steps, w1, w2, b\):)(?=[^]*def run\(my_steps, start, rate, rounds\):)(?=[^]*start = \{"w1": 0\.0, "w2": 0\.0, "b": 0\.0\})(?=[^]*end = run\(my_steps, start, 0\.05, 100\))(?=[^]*start_score = score\(my_steps, start\["w1"\], start\["w2"\], start\["b"\]\))(?=[^]*end_score = score\(my_steps, end\["w1"\], end\["w2"\], end\["b"\]\))(?=[^]*final = \{"w1": round\(end\["w1"\], 3\), "w2": round\(end\["w2"\], 3\), "b": round\(end\["b"\], 3\)\})(?=[^]*new_guesses = \[round\(final\["w1"\] \* x1 \+ final\["w2"\] \* x2 \+ final\["b"\], 3\) for x1, x2 in new_rows\])(?=[^]*print\("rows:", len\(my_steps\)\))(?=[^]*print\("score at start:", round\(start_score, 3\)\))(?=[^]*print\("score at end:", round\(end_score, 3\)\))(?=[^]*print\("final weights:", final\))(?=[^]*print\("new guesses:", new_guesses\))/,
      "message": "Print the full project report with start and end scores and new guesses.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "small project full report",
    "intro": "Run a fresh eight-row project and print a compact report and guesses.",
    "task": "Use {{v:rows}} = [({{n:1}}, {{n:1}}, {{n:7}}), ({{n:2}}, {{n:1}}, {{n:8}}), ({{n:1}}, {{n:2}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:3}}, {{n:16}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:4}}, {{n:1}}, {{n:13}})]. Define {{fn:score}}, {{fn:slopes}} and {{fn:run}}; {{fn:run}} takes rows, a start dict, a rate and rounds. Run from zero with {{v:rate}} = {{n:0.05}} for {{n:100}} rounds, then print the row count, start and end scores, the rounded final weights dict and the guesses for {{v:new_rows}} = [({{n:2}}, {{n:1}}), ({{n:1}}, {{n:3}}), ({{n:3}}, {{n:4}})]. Finish with the summary line shown. Print: {{out:rows: 8\\nscore at start: 128.0\\nscore at end: 0.308\\nfinal weights: {'w1': 2.157, 'w2': 2.605, 'b': 1.815}\\nnew guesses: [8.734, 11.787, 18.706]\\nwhat you built: a fresh project run with the final weights in a dict and three new rows guessed.}}",
    "expected": "rows: 8\nscore at start: 128.0\nscore at end: 0.308\nfinal weights: {'w1': 2.157, 'w2': 2.605, 'b': 1.815}\nnew guesses: [8.734, 11.787, 18.706]\nwhat you built: a fresh project run with the final weights in a dict and three new rows guessed.",
    "require": {
      "re": /(?=[\s\S]*rows = \[)(?=[\s\S]*def score\()(?=[\s\S]*def slopes\()(?=[\s\S]*def run\()(?=[\s\S]*0\.05)(?=[\s\S]*print\()/,
      "message": "Run the fresh project and print its report and three guesses."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project checks",
    "ref": {
      "title": "project checks",
      "text": "Add simple checks to the project report. Check that the end score is lower than the start score, that the final weights changed from the start, and that exactly three new rows were guessed.",
      "code": "checks_passed = end_score < start_score and final != start and len(new_rows) == 3\nprint(\"checks passed:\", checks_passed)",
      "line": "Add simple checks to the project report"
    },
    "lesson": {
      "lead": "Add simple checks to the project report. Check that the end score is lower than the start score, that the final weights changed from the start, and that exactly three new rows were guessed. Print each check and whether all checks passed.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start, call end = run(rows, start, 0.05, 100), compute start_score and end_score, and build the final weights dict.",
        "Set new_rows = [(2, 1), (1, 3), (3, 4)].",
        "Print whether the score fell, whether the weights changed, the number of rows guessed, and whether all checks passed."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, raw_peaks):\n    raw_saddles = 0\n    for x1, x2, raw_ledges in rows:\n        gap = raw_ledges - (w1 * x1 + w2 * x2 + raw_peaks)\n        raw_saddles += gap * gap\n    return raw_saddles / len(rows)\ndef slopes(rows, w1, w2, raw_peaks):\n    slope1 = (score(rows, w1 + 0.01, w2, raw_peaks) - score(rows, w1, w2, raw_peaks)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, raw_peaks) - score(rows, w1, w2, raw_peaks)) / 0.01\n    slope_b = (score(rows, w1, w2, raw_peaks + 0.01) - score(rows, w1, w2, raw_peaks)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    raw_peaks = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, raw_peaks)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        raw_peaks = raw_peaks - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": raw_peaks}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nprint(\"score fell:\", end_score < start_score)\nprint(\"weights changed:\", final != start)\nprint(\"rows guessed:\", len(new_rows))\nchecks_passed = end_score < start_score and final != start and len(new_rows) == 3\nprint(\"checks passed:\", checks_passed)",
      "tip": "The score fell is True, the weights changed is True, the rows guessed is 3, and checks passed is True. The checks confirm that the run moved and that three rows were guessed.",
      "output": "score fell: True\nweights changed: True\nrows guessed: 3\nchecks passed: True\n"
    },
    "task": "Use {{v:my_stairs}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Run the project from zero with {{v:rate}} = {{n:0.05}} for one hundred rounds. Print whether the score fell, whether the weights changed and how many new my_stairs were guessed, then print whether all checks passed. Print: {{out:score fell: true\\nweights changed: true\\nrows guessed: 3\\nchecks passed: true}}",
    "expected": "score fell: true\nweights changed: true\nrows guessed: 3\nchecks passed: true",
    "hint": "The score fell, the weights changed and three rows were guessed, so all checks passed.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_stairs = \[)(?=[^]*def score\(my_stairs, w1, w2, b\):)(?=[^]*def slopes\(my_stairs, w1, w2, b\):)(?=[^]*def run\(my_stairs, start, rate, rounds\):)(?=[^]*print\("score fell:", end_score < start_score\))(?=[^]*print\("weights changed:", final != start\))(?=[^]*print\("rows guessed:", len\(new_rows\)\))(?=[^]*checks_passed = end_score < start_score and final != start and len\(new_rows\) == 3)(?=[^]*print\("checks passed:", checks_passed\))/,
      "message": "Add checks that the score fell, the weights changed and three rows were guessed.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project different start",
    "ref": {
      "title": "project different start",
      "text": "Run the project from a different start to see the caution in action. Use start w1 = 1.0, w2 = 1.0, b = 0.0 with rate 0.05 and 100 rounds, and compare its end score with the run from zero. Print both end scores and the end weights for the second start.",
      "code": "start_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\nend_two = run(rows, start_two, 0.05, 100)\nprint(\"end score from zero:\", round(end_score, 4))\nprint(\"end score from one:\", round(score(rows, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"]), 4))",
      "line": "Run the project from a different start to see the caution in action"
    },
    "lesson": {
      "lead": "Run the project from a different start to see the caution in action. Use start w1 = 1.0, w2 = 1.0, b = 0.0 with rate 0.05 and 100 rounds, and compare its end score with the run from zero. Print both end scores and the end weights for the second start.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}, call end = run(rows, start, 0.05, 100), and compute end_score.",
        "Set start_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0} and call end_two = run(rows, start_two, 0.05, 100).",
        "Print both end scores rounded to 4 places, the second end weights rounded to 3 places, and the caution line."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_shelves = 0\n    for x1, x2, raw_steps in rows:\n        gap = raw_steps - (w1 * x1 + w2 * x2 + b)\n        raw_shelves += gap * gap\n    return raw_shelves / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nstart_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\nend_two = run(rows, start_two, 0.05, 100)\nprint(\"end score from zero:\", round(end_score, 4))\nprint(\"end score from one:\", round(score(rows, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"]), 4))\nprint(\"end w1:\", round(end_two[\"w1\"], 3), \"end w2:\", round(end_two[\"w2\"], 3), \"end b:\", round(end_two[\"b\"], 3))\nprint(\"a different start can stop at a different score\")",
      "tip": "The run from zero ends at score 0.0004 and the run from one ends at score 0.0011. Both are near the low spot, but the scores differ after the same 100 rounds. A different start can stop at a different score.",
      "output": "end score from zero: 0.0004\nend score from one: 0.0011\nend w1: 2.012 end w2: 3.021 end b: 0.906\na different start can stop at a different score\n"
    },
    "task": "Use {{v:my_rungs}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define {{v:score}}, {{v:slopes}} and {{v:run}}. Run one hundred rounds with {{v:rate}} = {{n:0.05}} from zero and from {{{s:\"w1\"}}: {{n:1.0}}, {{s:\"w2\"}}: {{n:1.0}}, {{s:\"b\"}}: {{n:0.0}}}. Print both end scores, the second run's end weights and the caution line shown. Print: {{out:end score from zero: 0.014\\nend score from one: 0.0281\\nend w1: 3.111 end w2: 2.125 end b: 1.375\\na different start can stop at a different score}}",
    "expected": "end score from zero: 0.014\nend score from one: 0.0281\nend w1: 3.111 end w2: 2.125 end b: 1.375\na different start can stop at a different score",
    "hint": "The run from zero ends at score 0.014 and the run from one ends at score 0.0281. A different start can stop at a different score.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_rungs = \[)(?=[^]*def score\(my_rungs, w1, w2, b\):)(?=[^]*def slopes\(my_rungs, w1, w2, b\):)(?=[^]*def run\(my_rungs, start, rate, rounds\):)(?=[^]*start_two = \{"w1": 1\.0, "w2": 1\.0, "b": 0\.0\})(?=[^]*end_two = run\(my_rungs, start_two, 0\.05, 100\))(?=[^]*print\("end score from zero:", round\(end_score, 4\)\))(?=[^]*print\("end score from one:", round\(score\(my_rungs, end_two\["w1"\], end_two\["w2"\], end_two\["b"\]\), 4\)\))(?=[^]*print\("end w1:", round\(end_two\["w1"\], 3\), "end w2:", round\(end_two\["w2"\], 3\), "end b:", round\(end_two\["b"\], 3\)\))(?=[^]*print\("a different start can stop at a different score"\))/,
      "message": "Run the project from a different start and compare the end scores.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "your own rate experiment",
    "ref": {
      "title": "project different rate",
      "text": "Run the project with a smaller rate. Use rate 0.001 and rate 0.05 for 100 rounds from zero, and print the end score each reaches. The smaller rate moves slowly and stops at a higher score after the same number of rounds.",
      "code": "for rate in [0.001, 0.05]:\n    end = run(rows, start, rate, 100)\n    print(\"rate:\", rate, \"end score:\", round(score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"]), 4))",
      "line": "Run the project with a smaller rate"
    },
    "lesson": {
      "lead": "Run the project with a smaller rate. Use rate 0.001 and rate 0.05 for 100 rounds from zero, and print the end score each reaches. The smaller rate moves slowly and stops at a higher score after the same number of rounds.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}.",
        "Loop over rate in [0.001, 0.05] and call end = run(rows, start, rate, 100).",
        "Print the rate and the end score rounded to 4 places."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_stairs = 0\n    for x1, x2, raw_rungs in rows:\n        gap = raw_rungs - (w1 * x1 + w2 * x2 + b)\n        raw_stairs += gap * gap\n    return raw_stairs / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nfor rate in [0.001, 0.05]:\n    end = run(rows, start, rate, 100)\n    print(\"rate:\", rate, \"end score:\", round(score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"]), 4))",
      "tip": "Rate 0.001 ends at score 1.6927 after 100 rounds. Rate 0.05 ends at score 0.0004. The smaller rate moves slowly and stops at a higher score after the same number of rounds.",
      "output": "rate: 0.001 end score: 1.6927\nrate: 0.05 end score: 0.0004\n"
    },
    "task": "Pick your own small list of {{v:rows}} with three numbers on each row. Define {{fn:score}}, {{fn:slopes}} and {{fn:run}}, pick a {{v:rate}} you like, and run from zero for {{n:100}} rounds. Print the start score, the end score and one short sentence of your own about how your rate changed the weights.",
    "expected": "",
    "hint": "For example rows = [(1, 1, 5), (2, 1, 7), (1, 2, 8), (3, 1, 9)], rate = 0.03, then run 100 rounds and print the two scores and a sentence.",
    "intro": "Free choice. Pick your rows and a rate, then report the scores.",
    "open": true
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project aligned guesses",
    "ref": {
      "title": "project aligned guesses",
      "text": "Print the three new rows and their guesses in an aligned table. Use the final weights dict.",
      "code": "print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\nfor x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))",
      "line": "Print the three new rows and their guesses in an aligned table"
    },
    "lesson": {
      "lead": "Print the three new rows and their guesses in an aligned table. Use the final weights dict. The header has x1, x2 and guess, and each row prints the two inputs and the guess rounded to 3 places.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start, call end = run(rows, start, 0.05, 100), and build the final weights dict.",
        "Set new_rows = [(2, 1), (1, 3), (3, 4)].",
        "Print the aligned header x1, x2 and guess, then loop over the new rows and print each row and guess rounded to 3 places."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, raw_tiers):\n    raw_layers = 0\n    for x1, x2, raw_levels in rows:\n        gap = raw_levels - (w1 * x1 + w2 * x2 + raw_tiers)\n        raw_layers += gap * gap\n    return raw_layers / len(rows)\ndef slopes(rows, w1, w2, raw_tiers):\n    slope1 = (score(rows, w1 + 0.01, w2, raw_tiers) - score(rows, w1, w2, raw_tiers)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, raw_tiers) - score(rows, w1, w2, raw_tiers)) / 0.01\n    slope_b = (score(rows, w1, w2, raw_tiers + 0.01) - score(rows, w1, w2, raw_tiers)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    raw_tiers = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, raw_tiers)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        raw_tiers = raw_tiers - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": raw_tiers}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\nfor x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))",
      "tip": "The aligned table shows x1, x2 and guess for the three new rows: 8.01, 12.004 and 18.966. The columns line up so the guesses are easy to compare.",
      "output": "x1            x2     guess\n2              1      8.01\n1              3    12.004\n3              4    18.966\n"
    },
    "task": "Use {{v:my_tiers}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Run the project from zero with {{v:rate}} = {{n:0.05}} for one hundred rounds and build the rounded final weights dict. Print an aligned table of {{v:x1}}, {{v:x2}} and the guess for {{v:new_rows}} = [({{n:2}}, {{n:1}}), ({{n:1}}, {{n:3}}), ({{n:3}}, {{n:4}})]. Print: {{out:x1 x2 guess\\n2 1 9.802\\n1 3 10.901\\n3 4 19.143}}",
    "expected": "x1 x2 guess\n2 1 9.802\n1 3 10.901\n3 4 19.143",
    "hint": "The aligned table has three rows with guesses 9.802, 10.901 and 19.143.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_tiers = \[)(?=[^]*def score\(my_tiers, w1, w2, b\):)(?=[^]*def slopes\(my_tiers, w1, w2, b\):)(?=[^]*def run\(my_tiers, start, rate, rounds\):)(?=[^]*final = \{"w1": round\(end\["w1"\], 3\), "w2": round\(end\["w2"\], 3\), "b": round\(end\["b"\], 3\)\})(?=[^]*new_rows = \[\(2, 1\), \(1, 3\), \(3, 4\)\])(?=[^]*print\("x1"\.ljust\(8\) \+ "x2"\.rjust\(8\) \+ "guess"\.rjust\(10\)\))(?=[^]*for x1, x2 in new_rows:)(?=[^]*guess = final\["w1"\] \* x1 \+ final\["w2"\] \* x2 \+ final\["b"\])(?=[^]*print\(str\(x1\)\.ljust\(8\) \+ str\(x2\)\.rjust\(8\) \+ str\(round\(guess, 3\)\)\.rjust\(10\)\))/,
      "message": "Print the three new my_tiers and guesses in an aligned table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project report with checks",
    "ref": {
      "title": "project report with checks",
      "text": "Print the project report with checks. Include the row count, the start and end scores, the final weights dict, and whether the score fell, the weights changed and three rows were guessed.",
      "code": "print(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"checks passed:\", checks_passed)",
      "line": "Print the project report with checks"
    },
    "lesson": {
      "lead": "Print the project report with checks. Include the row count, the start and end scores, the final weights dict, and whether the score fell, the weights changed and three rows were guessed. Print whether all checks passed.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start, call end = run(rows, start, 0.05, 100), compute start_score and end_score, and build the final weights dict.",
        "Set new_rows = [(2, 1), (1, 3), (3, 4)] and compute checks_passed.",
        "Print the row count, the start score, the end score, the final weights dict and whether checks passed."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_phases = 0\n    for x1, x2, raw_laps in rows:\n        gap = raw_laps - (w1 * x1 + w2 * x2 + b)\n        raw_phases += gap * gap\n    return raw_phases / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nchecks_passed = end_score < start_score and final != start and len(new_rows) == 3\nprint(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"checks passed:\", checks_passed)",
      "tip": "The report shows 12 rows, a start score of 164.75, an end score of 0.0, the final weights dict and checks passed True. The checks confirm the run lowered the score and changed the weights.",
      "output": "rows: 12\nscore at start: 164.75\nscore at end: 0.0\nfinal weights: {'w1': 1.986, 'w2': 2.99, 'b': 1.048}\nchecks passed: True\n"
    },
    "task": "Use {{v:my_layers}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Run the project from zero with {{v:rate}} = {{n:0.05}} for one hundred rounds. Print the row count, start and end scores, final weights dict and whether all checks passed. Print: {{out:rows: 12\\nscore at start: 213.167\\nscore at end: 0.014\\nfinal weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\\nchecks passed: true}}",
    "expected": "rows: 12\nscore at start: 213.167\nscore at end: 0.014\nfinal weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\nchecks passed: true",
    "hint": "The report shows 12 my_layers, start score 213.167, end score 0.014, the final weights dict and checks passed true.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_layers = \[)(?=[^]*def score\(my_layers, w1, w2, b\):)(?=[^]*def slopes\(my_layers, w1, w2, b\):)(?=[^]*def run\(my_layers, start, rate, rounds\):)(?=[^]*start = \{"w1": 0\.0, "w2": 0\.0, "b": 0\.0\})(?=[^]*end = run\(my_layers, start, 0\.05, 100\))(?=[^]*start_score = score\(my_layers, start\["w1"\], start\["w2"\], start\["b"\]\))(?=[^]*end_score = score\(my_layers, end\["w1"\], end\["w2"\], end\["b"\]\))(?=[^]*final = \{"w1": round\(end\["w1"\], 3\), "w2": round\(end\["w2"\], 3\), "b": round\(end\["b"\], 3\)\})(?=[^]*checks_passed = end_score < start_score and final != start and len\(new_rows\) == 3)(?=[^]*print\("rows:", len\(my_layers\)\))(?=[^]*print\("score at start:", round\(start_score, 3\)\))(?=[^]*print\("score at end:", round\(end_score, 3\)\))(?=[^]*print\("final weights:", final\))(?=[^]*print\("checks passed:", checks_passed\))/,
      "message": "Print the project report with checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "nine rows and checks",
    "intro": "Run a fresh nine-row project, align guesses and print its checks.",
    "task": "Use {{v:rows}} = [({{n:1}}, {{n:1}}, {{n:6}}), ({{n:2}}, {{n:1}}, {{n:9}}), ({{n:1}}, {{n:2}}, {{n:9}}), ({{n:3}}, {{n:1}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:11}}), ({{n:1}}, {{n:3}}, {{n:13}}), ({{n:3}}, {{n:2}}, {{n:14}}), ({{n:4}}, {{n:1}}, {{n:14}}), ({{n:2}}, {{n:3}}, {{n:16}})]. Define {{fn:score}}, {{fn:slopes}} and {{fn:run}}; run from zero with {{v:rate}} = {{n:0.05}} for {{n:100}} rounds. Print the report, an aligned header and the guesses for {{v:new_rows}} = [({{n:1}}, {{n:4}}), ({{n:3}}, {{n:2}}), ({{n:2}}, {{n:2}})], then the guess count, checks, caution and summary. Print: {{out:rows: 9\\nscore at start: 139.667\\nscore at end: 0.282\\nfinal weights: {'w1': 2.4, 'w2': 3.18, 'b': 0.762}\\nx1 x2 guess\\n1 4 15.882\\n3 2 14.322\\n2 2 11.922\\nrows guessed: 3\\nchecks passed: true\\na different start or rate can find a different low spot\\nwhat you built: a nine-row project with a report, three aligned guesses, checks, and a plain caution.}}",
    "expected": "rows: 9\nscore at start: 139.667\nscore at end: 0.282\nfinal weights: {'w1': 2.4, 'w2': 3.18, 'b': 0.762}\nx1 x2 guess\n1 4 15.882\n3 2 14.322\n2 2 11.922\nrows guessed: 3\nchecks passed: true\na different start or rate can find a different low spot\nwhat you built: a nine-row project with a report, three aligned guesses, checks, and a plain caution.",
    "require": {
      "re": /(?=[\s\S]*rows = \[)(?=[\s\S]*def score\()(?=[\s\S]*def slopes\()(?=[\s\S]*def run\()(?=[\s\S]*checks passed)(?=[\s\S]*print\()/,
      "message": "Run the fresh project, print aligned guesses and the checks."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project final report",
    "ref": {
      "title": "project final report",
      "text": "Print the final project report in one place. Include the row count, the start score, the end score, the final weights dict, the three aligned guesses and the checks.",
      "code": "print(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"checks passed:\", checks_passed)",
      "line": "Print the final project report in one place"
    },
    "lesson": {
      "lead": "Print the final project report in one place. Include the row count, the start score, the end score, the final weights dict, the three aligned guesses and the checks. This is the complete small project with the start, rate and rounds passed in.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start, call end = run(rows, start, 0.05, 100), compute start_score and end_score, and build the final weights dict.",
        "Set new_rows = [(2, 1), (1, 3), (3, 4)], print the aligned guesses, and compute checks_passed.",
        "Print the row count, the start score, the end score, the final weights dict, the rows guessed and whether checks passed."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_rounds = 0\n    for x1, x2, raw_turns in rows:\n        gap = raw_turns - (w1 * x1 + w2 * x2 + b)\n        raw_rounds += gap * gap\n    return raw_rounds / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nprint(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\nfor x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\nchecks_passed = end_score < start_score and final != start and len(new_rows) == 3\nprint(\"rows guessed:\", len(new_rows))\nprint(\"checks passed:\", checks_passed)",
      "tip": "The final report shows 12 rows, a start score of 164.75, an end score of 0.0, the final weights dict, the aligned guesses 8.01, 12.004 and 18.966, rows guessed 3 and checks passed True.",
      "output": "rows: 12\nscore at start: 164.75\nscore at end: 0.0\nfinal weights: {'w1': 1.986, 'w2': 2.99, 'b': 1.048}\nx1            x2     guess\n2              1      8.01\n1              3    12.004\n3              4    18.966\nrows guessed: 3\nchecks passed: True\n"
    },
    "task": "Use {{v:my_levels}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Run the project from zero with {{v:rate}} = {{n:0.05}} for one hundred rounds. Print the full report: row count, both scores, final weights dict, aligned guesses for {{v:new_rows}} = [({{n:2}}, {{n:1}}), ({{n:1}}, {{n:3}}), ({{n:3}}, {{n:4}})], my_levels guessed and whether all checks passed. Print: {{out:rows: 12\\nscore at start: 213.167\\nscore at end: 0.014\\nfinal weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\\nx1 x2 guess\\n2 1 9.802\\n1 3 10.901\\n3 4 19.143\\nrows guessed: 3\\nchecks passed: true}}",
    "expected": "rows: 12\nscore at start: 213.167\nscore at end: 0.014\nfinal weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\nx1 x2 guess\n2 1 9.802\n1 3 10.901\n3 4 19.143\nrows guessed: 3\nchecks passed: true",
    "hint": "The report shows 12 my_levels, scores 213.167 and 0.014, the final weights dict, guesses 9.802, 10.901 and 19.143, and checks passed true.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_levels = \[)(?=[^]*def score\(my_levels, w1, w2, b\):)(?=[^]*def slopes\(my_levels, w1, w2, b\):)(?=[^]*def run\(my_levels, start, rate, rounds\):)(?=[^]*start = \{"w1": 0\.0, "w2": 0\.0, "b": 0\.0\})(?=[^]*end = run\(my_levels, start, 0\.05, 100\))(?=[^]*final = \{"w1": round\(end\["w1"\], 3\), "w2": round\(end\["w2"\], 3\), "b": round\(end\["b"\], 3\)\})(?=[^]*print\("x1"\.ljust\(8\) \+ "x2"\.rjust\(8\) \+ "guess"\.rjust\(10\)\))(?=[^]*checks_passed = end_score < start_score and final != start and len\(new_rows\) == 3)(?=[^]*print\("rows guessed:", len\(new_rows\)\))(?=[^]*print\("checks passed:", checks_passed\))/,
      "message": "Print the final project report with aligned guesses and checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project report from a new start",
    "ref": {
      "title": "project report from a new start",
      "text": "Run the project report from a different start. Use start w1 = 1.0, w2 = 1.0, b = 0.0 with rate 0.05 and 100 rounds. Print the start and end scores, the final weights dict, the aligned guesses, the checks and the caution line.",
      "code": "start_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\nend_two = run(rows, start_two, 0.05, 100)\nstart_two_score = score(rows, start_two[\"w1\"], start_two[\"w2\"], start_two[\"b\"])\nend_two_score = score(rows, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"])",
      "line": "Run the project report from a different start"
    },
    "lesson": {
      "lead": "Run the project report from a different start. Use start w1 = 1.0, w2 = 1.0, b = 0.0 with rate 0.05 and 100 rounds. Print the start and end scores, the final weights dict, the aligned guesses, the checks and the caution line.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Set start_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0} and call end_two = run(rows, start_two, 0.05, 100).",
        "Compute start_two_score and end_two_score, and build final_two with rounded values.",
        "Print the row count, both scores, final_two, the aligned guesses, the checks and the caution line."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_strides = 0\n    for x1, x2, raw_paces in rows:\n        gap = raw_paces - (w1 * x1 + w2 * x2 + b)\n        raw_strides += gap * gap\n    return raw_strides / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\nend_two = run(rows, start_two, 0.05, 100)\nstart_two_score = score(rows, start_two[\"w1\"], start_two[\"w2\"], start_two[\"b\"])\nend_two_score = score(rows, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"])\nfinal_two = {\"w1\": round(end_two[\"w1\"], 3), \"w2\": round(end_two[\"w2\"], 3), \"b\": round(end_two[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nprint(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_two_score, 3))\nprint(\"score at end:\", round(end_two_score, 4))\nprint(\"final weights:\", final_two)\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\nfor x1, x2 in new_rows:\n    guess = final_two[\"w1\"] * x1 + final_two[\"w2\"] * x2 + final_two[\"b\"]\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\nchecks_two = end_two_score < start_two_score and final_two != start_two and len(new_rows) == 3\nprint(\"rows guessed:\", len(new_rows))\nprint(\"checks passed:\", checks_two)\nprint(\"a different start or rate can find a different low spot\")",
      "tip": "From the new start the score falls from 64.167 to 0.0011. The final weights are w1 = 2.012, w2 = 3.021 and b = 0.906, and the aligned guesses are 7.951, 11.981 and 19.026. The checks pass and the caution line reminds you that a different start can stop at a different score.",
      "output": "rows: 12\nscore at start: 64.167\nscore at end: 0.0011\nfinal weights: {'w1': 2.012, 'w2': 3.021, 'b': 0.906}\nx1            x2     guess\n2              1     7.951\n1              3    11.981\n3              4    19.026\nrows guessed: 3\nchecks passed: True\na different start or rate can find a different low spot\n"
    },
    "task": "Use {{v:my_stages}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define {{v:score}}, {{v:slopes}} and {{v:run}}, then run one hundred rounds with {{v:rate}} = {{n:0.05}} from {{{s:\"w1\"}}: {{n:1.0}}, {{s:\"w2\"}}: {{n:1.0}}, {{s:\"b\"}}: {{n:0.0}}}. Print the report from that start, including aligned guesses for {{v:new_rows}} = [({{n:2}}, {{n:1}}), ({{n:1}}, {{n:3}}), ({{n:3}}, {{n:4}})], the checks and the caution line shown. Print: {{out:rows: 12\\nscore at start: 92.167\\nscore at end: 0.0281\\nfinal weights: {'w1': 3.111, 'w2': 2.125, 'b': 1.375}\\nx1 x2 guess\\n2 1 9.722\\n1 3 10.861\\n3 4 19.208\\nrows guessed: 3\\nchecks passed: true\\na different start or rate can find a different low spot}}",
    "expected": "rows: 12\nscore at start: 92.167\nscore at end: 0.0281\nfinal weights: {'w1': 3.111, 'w2': 2.125, 'b': 1.375}\nx1 x2 guess\n2 1 9.722\n1 3 10.861\n3 4 19.208\nrows guessed: 3\nchecks passed: true\na different start or rate can find a different low spot",
    "hint": "From the new start the score falls from 92.167 to 0.0281. The guesses are 9.722, 10.861 and 19.208, and the checks pass.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_stages = \[)(?=[^]*def score\(my_stages, w1, w2, b\):)(?=[^]*def slopes\(my_stages, w1, w2, b\):)(?=[^]*def run\(my_stages, start, rate, rounds\):)(?=[^]*start_two = \{"w1": 1\.0, "w2": 1\.0, "b": 0\.0\})(?=[^]*end_two = run\(my_stages, start_two, 0\.05, 100\))(?=[^]*start_two_score = score\(my_stages, start_two\["w1"\], start_two\["w2"\], start_two\["b"\]\))(?=[^]*end_two_score = score\(my_stages, end_two\["w1"\], end_two\["w2"\], end_two\["b"\]\))(?=[^]*final_two = \{"w1": round\(end_two\["w1"\], 3\), "w2": round\(end_two\["w2"\], 3\), "b": round\(end_two\["b"\], 3\)\})(?=[^]*checks_two = end_two_score < start_two_score and final_two != start_two and len\(new_rows\) == 3)(?=[^]*print\("checks passed:", checks_two\))(?=[^]*print\("a different start or rate can find a different low spot"\))/,
      "message": "Run the project report from a different start and print the caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project final checks",
    "ref": {
      "title": "project final checks",
      "text": "Check both project runs. Run from zero and from one with rate 0.05 and 100 rounds. For each run check that the end score is lower than the start score, that the final weights changed from the start, and that three rows were guessed. Print both checks and whether all checks passed.",
      "code": "checks_one = end_score < start_score and final != start and len(new_rows) == 3\nchecks_two = end_two_score < start_two_score and final_two != start_two and len(new_rows) == 3\nprint(\"all checks passed:\", checks_one and checks_two)",
      "line": "Check both project runs"
    },
    "lesson": {
      "lead": "Check both project runs. Run from zero and from one with rate 0.05 and 100 rounds. For each run check that the end score is lower than the start score, that the final weights changed from the start, and that three rows were guessed. Print both checks and whether all checks passed.",
      "steps": [
        "Use the twelve fixed project rows and define score, slopes and run as before.",
        "Run from start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0} and from start_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0} with rate 0.05 and 100 rounds.",
        "Build final and final_two, set new_rows = [(2, 1), (1, 3), (3, 4)], and compute checks_one and checks_two.",
        "Print both checks, whether all checks passed, and the caution line."
      ],
      "code": "rows = [\n    (1, 1, 6),\n    (2, 1, 8),\n    (3, 1, 10),\n    (1, 2, 9),\n    (2, 2, 11),\n    (3, 2, 13),\n    (4, 1, 12),\n    (1, 3, 12),\n    (2, 3, 14),\n    (3, 3, 16),\n    (4, 2, 15),\n    (4, 4, 21),\n]\ndef score(rows, w1, w2, b):\n    raw_moves = 0\n    for x1, x2, raw_shifts in rows:\n        gap = raw_shifts - (w1 * x1 + w2 * x2 + b)\n        raw_moves += gap * gap\n    return raw_moves / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nstart_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\nend_two = run(rows, start_two, 0.05, 100)\nstart_two_score = score(rows, start_two[\"w1\"], start_two[\"w2\"], start_two[\"b\"])\nend_two_score = score(rows, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"])\nfinal_two = {\"w1\": round(end_two[\"w1\"], 3), \"w2\": round(end_two[\"w2\"], 3), \"b\": round(end_two[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nchecks_one = end_score < start_score and final != start and len(new_rows) == 3\nchecks_two = end_two_score < start_two_score and final_two != start_two and len(new_rows) == 3\nprint(\"checks from zero:\", checks_one)\nprint(\"checks from one:\", checks_two)\nprint(\"all checks passed:\", checks_one and checks_two)\nprint(\"a different start or rate can find a different low spot\")",
      "tip": "Both runs pass their checks: the score fell, the weights changed and three rows were guessed. The all checks passed line is True, and the caution line reminds you that a different start or rate can find a different low spot.",
      "output": "checks from zero: True\nchecks from one: True\nall checks passed: True\na different start or rate can find a different low spot\n"
    },
    "task": "Use {{v:my_phases}} = [({{n:1}}, {{n:2}}, {{n:9}}), ({{n:2}}, {{n:1}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:13}}), ({{n:1}}, {{n:3}}, {{n:11}}), ({{n:2}}, {{n:2}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:15}}), ({{n:4}}, {{n:1}}, {{n:16}}), ({{n:1}}, {{n:4}}, {{n:13}}), ({{n:2}}, {{n:3}}, {{n:14}}), ({{n:3}}, {{n:3}}, {{n:17}}), ({{n:4}}, {{n:2}}, {{n:18}}), ({{n:4}}, {{n:4}}, {{n:22}})]. Define {{v:score}}, {{v:slopes}} and {{v:run}}. Run one hundred rounds with {{v:rate}} = {{n:0.05}} from zero and from {{{s:\"w1\"}}: {{n:1.0}}, {{s:\"w2\"}}: {{n:1.0}}, {{s:\"b\"}}: {{n:0.0}}}. Check both runs and print whether each passed, whether all checks passed and the caution line shown. Print: {{out:checks from zero: true\\nchecks from one: true\\nall checks passed: true\\na different start or rate can find a different low spot}}",
    "expected": "checks from zero: true\nchecks from one: true\nall checks passed: true\na different start or rate can find a different low spot",
    "hint": "Both runs pass their checks: the score fell, the weights changed and three rows were guessed.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_phases = \[)(?=[^]*def score\(my_phases, w1, w2, b\):)(?=[^]*def slopes\(my_phases, w1, w2, b\):)(?=[^]*def run\(my_phases, start, rate, rounds\):)(?=[^]*start = \{"w1": 0\.0, "w2": 0\.0, "b": 0\.0\})(?=[^]*start_two = \{"w1": 1\.0, "w2": 1\.0, "b": 0\.0\})(?=[^]*checks_one = end_score < start_score and final != start and len\(new_rows\) == 3)(?=[^]*checks_two = end_two_score < start_two_score and final_two != start_two and len\(new_rows\) == 3)(?=[^]*print\("checks from zero:", checks_one\))(?=[^]*print\("checks from one:", checks_two\))(?=[^]*print\("all checks passed:", checks_one and checks_two\))(?=[^]*print\("a different start or rate can find a different low spot"\))/,
      "message": "Check both project runs and print the final checks and caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "eight-row exit project",
    "intro": "Close the unit with a fresh eight-row run, aligned guesses and checks.",
    "steps": [
      "Use the twelve fixed exit rows with x1, x2 and y.",
      "Define score(rows, w1, w2, b), slopes(rows, w1, w2, b) and run(rows, start, rate, rounds).",
      "Set start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}, call end = run(rows, start, 0.05, 100), compute start_score and end_score, and build final with rounded values.",
      "Set new_rows = [(2, 1), (1, 3), (3, 4)], print the report with aligned guesses and checks, and end with the caution line."
    ],
    "task": "Use {{v:rows}} = [({{n:1}}, {{n:1}}, {{n:5}}), ({{n:2}}, {{n:1}}, {{n:8}}), ({{n:1}}, {{n:2}}, {{n:8}}), ({{n:2}}, {{n:2}}, {{n:10}}), ({{n:3}}, {{n:1}}, {{n:11}}), ({{n:1}}, {{n:3}}, {{n:12}}), ({{n:3}}, {{n:2}}, {{n:13}}), ({{n:4}}, {{n:1}}, {{n:14}})]. Define {{fn:score}}, {{fn:slopes}} and {{fn:run}}, run from zero with {{v:rate}} = {{n:0.04}} for {{n:120}} rounds, and print the report, aligned guesses for {{v:new_rows}} = [({{n:1}}, {{n:2}}), ({{n:4}}, {{n:1}}), ({{n:2}}, {{n:3}})], the guess count, checks, caution and summary. Print: {{out:rows: 8\\nscore at start: 110.375\\nscore at end: 0.401\\nfinal weights: {'w1': 2.537, 'w2': 2.603, 'b': 0.557}\\nx1 x2 guess\\n1 2 8.3\\n4 1 13.308\\n2 3 13.44\\nrows guessed: 3\\nchecks passed: true\\na different start or rate can find a different low spot\\nwhat you built: an eight-row exit project with score, slopes, run, aligned guesses, checks and a plain caution.}}",
    "expected": "rows: 8\nscore at start: 110.375\nscore at end: 0.401\nfinal weights: {'w1': 2.537, 'w2': 2.603, 'b': 0.557}\nx1 x2 guess\n1 2 8.3\n4 1 13.308\n2 3 13.44\nrows guessed: 3\nchecks passed: true\na different start or rate can find a different low spot\nwhat you built: an eight-row exit project with score, slopes, run, aligned guesses, checks and a plain caution.",
    "require": {
      "re": /(?=[\s\S]*rows = \[)(?=[\s\S]*def score\()(?=[\s\S]*def slopes\()(?=[\s\S]*def run\()(?=[\s\S]*checks passed)(?=[\s\S]*print\()/,
      "message": "Run the fresh exit project and print its report, guesses and checks."
    }
  }
];
