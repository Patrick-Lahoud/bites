// Searching for a Good Setting: fixed scores, best-so-far loops, max with key,
// hand-aligned tables, threshold grids with round, short and long lists, tie rules,
// held-out checks, warnings about tiny samples, charts, nested grids, test-set
// inflation and a 20-row tuning project with a bar chart of score per k.

export const TUNING_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a setting is a choice",
    "ref": {
      "title": "a setting is a choice",
      "text": "A setting such as k or a threshold is a choice. Fixed trial scores show that some choices score better than others.",
      "code": "k_scores = {1: 64, 3: 78, 5: 86}\nprint(\"best k:\", max(k_scores, key=k_scores.get))\nprint(\"best score:\", max(k_scores.values()))",
      "line": "A setting such as k or a threshold is a choice"
    },
    "lesson": {
      "lead": "A setting such as k or a threshold is a choice. Fixed trial scores show that some choices score better than others. The job is to try the choices and compare their scores.",
      "steps": [
        "Store a small fixed dict of scores for three settings.",
        "Find the setting with the highest score with max(..., key=...).",
        "Print the scores, the best setting and the best score."
      ],
      "code": "k_scores = {1: 64, 3: 78, 5: 86}\nprint(\"k=1 score:\", k_scores[1])\nprint(\"k=3 score:\", k_scores[3])\nprint(\"k=5 score:\", k_scores[5])\nprint(\"best k:\", max(k_scores, key=k_scores.get))",
      "tip": "Setting 5 has the highest score, 86. The choice of setting changes the score. A tuning search tries the settings and keeps the one with the best score.",
      "output": "k=1 score: 64\nk=3 score: 78\nk=5 score: 86\nbest k: 5\n"
    },
    "task": "Build {{v:k_scores}} = { {{n:1}}: {{n:58}}, {{n:2}}: {{n:71}}, {{n:3}}: {{n:66}}, {{n:4}}: {{n:79}}, {{n:5}}: {{n:74}} }. Print the list of choices, the best setting and the best score: {{out:choices: [1, 2, 3, 4, 5]\\nbest k: 4\\nbest score: 79}}",
    "expected": "choices: [1, 2, 3, 4, 5]\nbest k: 4\nbest score: 79",
    "hint": "Store the scores in k_scores, then print list(k_scores.keys()), max(k_scores, key=k_scores.get) and max(k_scores.values()).",
    "require": {
      "re": /print\s*\([\s\S]*max\s*\([\s\S]*k_scores/,
      "message": "Store the fixed scores, print the choices list, and find the best setting and best score with max()."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a score function",
    "ref": {
      "title": "score(k) returns one number",
      "text": "Put the fixed score table inside a function score(k). Each call returns one number for one setting.",
      "code": "def score(k):\n    table = {1: 62, 2: 70, 3: 78, 4: 84, 5: 89, 6: 86, 7: 82, 8: 79, 9: 74}\n    return table[k]\nfor k in range(1, 10):\n    print(\"k:\", k, \"score:\", score(k))",
      "line": "Put the fixed score table inside a function score(k)"
    },
    "lesson": {
      "lead": "Put the fixed score table inside a function score(k). Each call returns one number for one setting. A loop can call score(k) for k = 1 to 9 and print each result.",
      "steps": [
        "Define score(k) with a fixed hard-coded table inside it and return table[k].",
        "Loop for k in range(1, 10) to try k = 1 to 9.",
        "Print k and score(k) on one line for each setting."
      ],
      "code": "def score(k):\n    table = {1: 62, 2: 70, 3: 78, 4: 84, 5: 89, 6: 86, 7: 82, 8: 79, 9: 74}\n    return table[k]\nfor k in range(1, 10):\n    print(\"k:\", k, \"score:\", score(k))",
      "tip": "range(1, 10) stops before 10, so the loop tries k = 1 to 9. The best k is 5 with 89 points. The score function keeps the numbers in one place.",
      "output": "k: 1 score: 62\nk: 2 score: 70\nk: 3 score: 78\nk: 4 score: 84\nk: 5 score: 89\nk: 6 score: 86\nk: 7 score: 82\nk: 8 score: 79\nk: 9 score: 74\n"
    },
    "task": "Put the fixed knob {{v:knob}} = { {{n:1}}: {{n:55}}, {{n:2}}: {{n:64}}, {{n:3}}: {{n:72}}, {{n:4}}: {{n:80}}, {{n:5}}: {{n:85}}, {{n:6}}: {{n:81}}, {{n:7}}: {{n:76}} } inside a function {{fn:score}} that returns the score for {{v:k}}. Loop {{v:k}} from {{n:1}} to {{n:7}} inclusive and print each setting with its score: {{out:k: 1 score: 55\\nk: 2 score: 64\\nk: 3 score: 72\\nk: 4 score: 80\\nk: 5 score: 85\\nk: 6 score: 81\\nk: 7 score: 76}}",
    "expected": "k: 1 score: 55\nk: 2 score: 64\nk: 3 score: 72\nk: 4 score: 80\nk: 5 score: 85\nk: 6 score: 81\nk: 7 score: 76",
    "hint": "Define score(k) with the table inside and return knob[k]. Use for k in range(1, 8) and print \"k:\", k, \"score:\", score(k).",
    "require": {
      "re": /def\s+score\s*\([\s\S]*for\s+k\s+in\s+range\s*\(\s*1\s*,\s*8\s*\)[\s\S]*print/,
      "message": "Put the fixed score knob inside score(k), call it for k = 1 to 7 in a loop, and print every result."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "keep the best so far",
    "ref": {
      "title": "a running best",
      "text": "A loop can keep the best setting so far. Start with best_k = 1 and best_score = score(1).",
      "code": "best_k = 1\nbest_score = score(1)\nfor k in range(2, 10):\n    s = score(k)\n    if s > best_score:\n        best_score = s\n        best_k = k",
      "line": "A loop can keep the best setting so far"
    },
    "lesson": {
      "lead": "A loop can keep the best setting so far. Start with best_k = 1 and best_score = score(1). For each later k, compare s = score(k) with best_score and replace both values only when s is higher.",
      "steps": [
        "Define score(k) with the fixed table.",
        "Start best_k = 1 and best_score = score(1).",
        "Loop k in range(2, 10). When s > best_score, set best_score = s and best_k = k, then print both."
      ],
      "code": "def score(k):\n    table = {1: 62, 2: 70, 3: 78, 4: 84, 5: 89, 6: 86, 7: 82, 8: 79, 9: 74}\n    return table[k]\nbest_k = 1\nbest_score = score(1)\nfor k in range(2, 10):\n    s = score(k)\n    if s > best_score:\n        best_score = s\n        best_k = k\nprint(\"best k:\", best_k)\nprint(\"best score:\", best_score)",
      "tip": "The loop visits k = 2 to 9. A new best must be strictly higher than the old one. At the end best_k is 5 and best_score is 89.",
      "output": "best k: 5\nbest score: 89\n"
    },
    "task": "Use {{v:dial}} = { {{n:1}}: {{n:66}}, {{n:2}}: {{n:73}}, {{n:3}}: {{n:81}}, {{n:4}}: {{n:77}}, {{n:5}}: {{n:81}}, {{n:6}}: {{n:70}} } inside {{fn:score}}. Start {{v:best_k}} = {{n:1}} and {{v:best_score}} = {{fn:score}}({{n:1}}). Loop {{v:k}} from {{n:2}} to {{n:6}} inclusive, set {{v:s}} = {{fn:score}}({{v:k}}), and update both values only when {{v:s}} is greater than {{v:best_score}}. Print the best setting and best score: {{out:best k: 3\\nbest score: 81}}",
    "expected": "best k: 3\nbest score: 81",
    "hint": "Keep best_k = 1 and best_score = score(1). In the loop use if s > best_score: then set best_score = s and best_k = k.",
    "require": {
      "re": /def\s+score\s*\([\s\S]*if\s+s\s*>\s*best_score[\s\S]*print/,
      "message": "Write score(k), loop over the settings, and keep the running best setting and score with a strict greater-than check."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "max with key",
    "ref": {
      "title": "max with key=score",
      "text": "max(range(1, 10), key=score) returns the k with the highest score. It returns the setting k, not the score.",
      "code": "best_k = max(range(1, 10), key=score)\nprint(\"best k:\", best_k)\nprint(\"best score:\", score(best_k))",
      "line": "Max(range(1, 10), key=score) returns the k with the highest score"
    },
    "lesson": {
      "lead": "max(range(1, 10), key=score) returns the k with the highest score. It returns the setting k, not the score. When two settings tie, max keeps the first one, which is the smaller k in an ordered range.",
      "steps": [
        "Define score(k) with the fixed table.",
        "Call best_k = max(range(1, 10), key=score).",
        "Print best_k, score(best_k) and the type of best_k."
      ],
      "code": "def score(k):\n    table = {1: 62, 2: 70, 3: 78, 4: 84, 5: 89, 6: 86, 7: 82, 8: 79, 9: 74}\n    return table[k]\nbest_k = max(range(1, 10), key=score)\nprint(\"best k:\", best_k)\nprint(\"best score:\", score(best_k))\nprint(\"type:\", type(best_k).__name__)",
      "tip": "The call returns 5, which is the setting k. score(5) gives 89. The key function tells max how to score each candidate, so max does not compare the raw k values.",
      "output": "best k: 5\nbest score: 89\ntype: int\n"
    },
    "task": "Use {{v:switch}} = { {{n:1}}: {{n:68}}, {{n:2}}: {{n:74}}, {{n:3}}: {{n:81}}, {{n:4}}: {{n:88}}, {{n:5}}: {{n:79}}, {{n:6}}: {{n:70}} } inside {{fn:score}}. Set {{v:best_k}} = {{fn:max}}({{fn:range}}({{n:1}}, {{n:7}}), key={{fn:score}}). Print the best setting, its score and the type name of the setting: {{out:best k: 4\\nbest score: 88\\ntype: int}}",
    "expected": "best k: 4\nbest score: 88\ntype: int",
    "hint": "Pass key=score to max, not score(). Print type(best_k).__name__ to show that max returns the setting itself.",
    "require": {
      "re": /max\s*\(\s*range\s*\(\s*1\s*,\s*7\s*\)\s*,\s*key\s*=\s*score\s*\)[\s\S]*print/,
      "message": "Use max(range(1, 7), key=score) to choose the best setting and print the setting, its score and its type."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "aligned table by hand",
    "ref": {
      "title": "aligned table by hand",
      "text": "A small table of k and score is easy to read when the columns line up. rjust(5).",
      "code": "print(\"k  score\")\nfor k in range(1, 10):\n    print(str(k) + \"  \" + str(score(k)).rjust(5))",
      "line": "A small table of k and score is easy to read when the columns line up"
    },
    "lesson": {
      "lead": "A small table of k and score is easy to read when the columns line up. Build each row with str(k), two spaces and str(score(k)).rjust(5). No f-string tricks are needed, and the score column stays under the header.",
      "steps": [
        "Define score(k) with the fixed table.",
        "Print the header \"k  score\".",
        "Loop k in range(1, 10) and print str(k) + \"  \" + str(score(k)).rjust(5), one line per k."
      ],
      "code": "def score(k):\n    table = {1: 62, 2: 70, 3: 78, 4: 84, 5: 89, 6: 86, 7: 82, 8: 79, 9: 74}\n    return table[k]\nprint(\"k  score\")\nfor k in range(1, 10):\n    print(str(k) + \"  \" + str(score(k)).rjust(5))",
      "tip": "The header has k, two spaces and score. Each row has the single digit k, two spaces and the score padded to five characters. The numbers line up under score without f-strings.",
      "output": "k  score\n1     62\n2     70\n3     78\n4     84\n5     89\n6     86\n7     82\n8     79\n9     74\n"
    },
    "task": "Use {{v:lever}} = { {{n:1}}: {{n:54}}, {{n:2}}: {{n:63}}, {{n:3}}: {{n:71}}, {{n:4}}: {{n:68}}, {{n:5}}: {{n:60}} } inside {{fn:score}}. Print the header {{s:\"k  score\"}} and then each row by joining {{fn:str}} of {{v:k}}, two spaces, and {{fn:str}} of {{fn:score}} of {{v:k}} padded on the left to width {{n:5}} with {{fn:rjust}}. Do not use an f-string: {{out:k score\\n1 54\\n2 63\\n3 71\\n4 68\\n5 60}}",
    "expected": "k score\n1 54\n2 63\n3 71\n4 68\n5 60",
    "hint": "Print \"k  score\", then loop for k in range(1, 6) and print str(k) + \"  \" + str(score(k)).rjust(5).",
    "require": {
      "re": /print[\s\S]*rjust\s*\(\s*5\s*\)/,
      "message": "Print the header and one row per setting using str() and rjust(5), without f-strings."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your setting search",
    "intro": "No new words. Pick your own score table and search it for the best setting with a strict update.",
    "task": "Pick your own score table {{v:scores}} that maps at least five whole-number settings to scores. Define {{fn:score}} to return {{v:scores}}[{{v:handle}}]. Start {{v:best_k}} at the smallest key and {{v:best_score}} at its score. Loop {{v:handle}} over the sorted keys and update both only when {{v:slider}} is strictly higher than {{v:best_score}}. Print the best setting, best score, whether {{fn:max}} with the same key agrees, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bscores\s*=\s*\{)(?=[\s\S]*def\s+score\s*\()(?=[\s\S]*>\s*best_score)(?=[\s\S]*max\s*\([^\n]*key\s*=\s*score)(?=[\s\S]*print\s*\()/,
      "message": "Write a score function, update only on a strictly higher score, check max with the same key and print the report."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a threshold is a choice",
    "ref": {
      "title": "thresholds change labels",
      "text": "A threshold is one number between 0 and 1. A value at or above the threshold is called high; a value below it is low.",
      "code": "for t in [0.3, 0.5, 0.7]:\n    labels = [\"high\" if v >= t else \"low\" for v in values]\n    print(\"threshold:\", t, \"labels:\", labels)",
      "line": "A threshold is one number between 0 and 1"
    },
    "lesson": {
      "lead": "A threshold is one number between 0 and 1. A value at or above the threshold is called high; a value below it is low. A different threshold gives different labels for the same rows.",
      "steps": [
        "Store values = [0.2, 0.4, 0.6, 0.8].",
        "For each threshold in [0.3, 0.5, 0.7], build labels with a list comprehension that compares v >= t.",
        "Print the threshold and the labels."
      ],
      "code": "values = [0.2, 0.4, 0.6, 0.8]\nfor t in [0.3, 0.5, 0.7]:\n    labels = [\"high\" if v >= t else \"low\" for v in values]\n    print(\"threshold:\", t, \"labels:\", labels)",
      "tip": "At threshold 0.3 only 0.2 is low. At threshold 0.5 the values 0.2 and 0.4 are low. At threshold 0.7 the values 0.2, 0.4 and 0.6 are low. The threshold is a choice, so it needs a score.",
      "output": "threshold: 0.3 labels: ['low', 'high', 'high', 'high']\nthreshold: 0.5 labels: ['low', 'low', 'high', 'high']\nthreshold: 0.7 labels: ['low', 'low', 'low', 'high']\n"
    },
    "task": "Set {{v:gauge}} = [{{n:0.15}}, {{n:0.35}}, {{n:0.55}}, {{n:0.75}}, {{n:0.95}}]. Loop {{v:t}} over [{{n:0.2}}, {{n:0.6}}, {{n:0.9}}] and build {{v:labels}} with {{s:\"high\"}} when {{v:v}} is at least {{v:t}} and {{s:\"low\"}} otherwise. Print the threshold and the labels each time: {{out:threshold: 0.2 labels: ['low', 'high', 'high', 'high', 'high']\\nthreshold: 0.6 labels: ['low', 'low', 'low', 'high', 'high']\\nthreshold: 0.9 labels: ['low', 'low', 'low', 'low', 'high']}}",
    "expected": "threshold: 0.2 labels: ['low', 'high', 'high', 'high', 'high']\nthreshold: 0.6 labels: ['low', 'low', 'low', 'high', 'high']\nthreshold: 0.9 labels: ['low', 'low', 'low', 'low', 'high']",
    "hint": "Use [ \"high\" if v >= t else \"low\" for v in gauge ] inside the loop and print threshold and labels.",
    "require": {
      "re": /for\s+t\s+in\s+\[[\s\S]*if\s+v\s*>=\s*t\s+else[\s\S]*print/,
      "message": "Loop over the three thresholds, label each value high or low with a list comprehension, and print each result."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "steps of 0.1 with round",
    "ref": {
      "title": "build the threshold grid",
      "text": "To search thresholds from 0 to 1 in steps of 0.1, loop i in range(11) and compute round(i * 0.1, 1). The round call keeps 0.30000000000000004 out of the grid and gives clean numbers such as 0.3.",
      "code": "thresholds = []\nfor i in range(11):\n    thresholds.append(round(i * 0.1, 1))\nprint(\"count:\", len(thresholds))",
      "line": "To search thresholds from 0 to 1 in steps of 0.1, loop i in range(11) and compute round(i * 0.1, 1)"
    },
    "lesson": {
      "lead": "To search thresholds from 0 to 1 in steps of 0.1, loop i in range(11) and compute round(i * 0.1, 1). The round call keeps 0.30000000000000004 out of the grid and gives clean numbers such as 0.3.",
      "steps": [
        "Start thresholds = [].",
        "Loop for i in range(11) and append round(i * 0.1, 1).",
        "Print the list, its count and its last value."
      ],
      "code": "thresholds = []\nfor i in range(11):\n    thresholds.append(round(i * 0.1, 1))\nprint(\"thresholds:\", thresholds)\nprint(\"count:\", len(thresholds))\nprint(\"last:\", thresholds[-1])",
      "tip": "range(11) gives 0 to 10, so the grid runs from 0.0 to 1.0 and has 11 values. round(i * 0.1, 1) keeps one decimal place, so every value is clean.",
      "output": "thresholds: [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]\ncount: 11\nlast: 1.0\n"
    },
    "task": "Set {{v:size}} to {{n:10}}. Build {{v:thresholds}} with a loop over {{v:i}} from {{n:0}} to {{v:size}} that appends round of {{v:i}} times {{n:0.1}}, rounded to {{n:1}} place. Print the first value, the last value and the count:\n{{out:first: 0.0\nlast: 1.0\ncount: 11}}",
    "expected": "first: 0.0\nlast: 1.0\ncount: 11",
    "hint": "Set size = 10, start thresholds = [], append round(i * 0.1, 1) for i in range(size + 1), then print thresholds[0], thresholds[-1] and len(thresholds).",
    "require": {
      "re": /size\s*=\s*10[\s\S]*range\s*\(\s*size \+ 1\s*\)[\s\S]*append\s*\(\s*round\s*\([\s\S]*len\s*\(\s*thresholds\s*\)/,
      "message": "Build the 0.0 to 1.0 grid in steps of 0.1 with range(11) and round(), then print its first value, last value and count."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "best threshold",
    "ref": {
      "title": "search the thresholds",
      "text": "A threshold score table gives one number for each threshold. Loop over the thresholds, start from the first one and keep the best threshold and score with a strict greater-than check.",
      "code": "for i in range(11):\n    t = round(i * 0.1, 1)\n    s = scores[t]\n    if s > best_score:\n        best_score = s\n        best_t = t",
      "line": "A threshold score table gives one number for each threshold"
    },
    "lesson": {
      "lead": "A threshold score table gives one number for each threshold. Loop over the thresholds, start from the first one and keep the best threshold and score with a strict greater-than check.",
      "steps": [
        "Store the fixed threshold score table.",
        "Start best_t = 0.0 and best_score = scores[0.0].",
        "Loop i in range(11), set t = round(i * 0.1, 1) and s = scores[t], then update both when s > best_score. Print the best threshold and score."
      ],
      "code": "scores = {0.0: 0.50, 0.1: 0.57, 0.2: 0.64, 0.3: 0.71, 0.4: 0.78, 0.5: 0.84, 0.6: 0.88, 0.7: 0.85, 0.8: 0.79, 0.9: 0.70, 1.0: 0.58}\nbest_t = 0.0\nbest_score = scores[0.0]\nfor i in range(11):\n    t = round(i * 0.1, 1)\n    s = scores[t]\n    if s > best_score:\n        best_score = s\n        best_t = t\nprint(\"best threshold:\", best_t)\nprint(\"best score:\", best_score)",
      "tip": "The best threshold is 0.6 with a score of 0.88. The loop uses the same grid of 11 thresholds and only updates when a score is strictly higher.",
      "output": "best threshold: 0.6\nbest score: 0.88\n"
    },
    "task": "Use {{v:scores}} = { {{n:0.0}}: {{n:0.48}}, {{n:0.1}}: {{n:0.55}}, {{n:0.2}}: {{n:0.61}}, {{n:0.3}}: {{n:0.68}}, {{n:0.4}}: {{n:0.73}}, {{n:0.5}}: {{n:0.79}}, {{n:0.6}}: {{n:0.86}}, {{n:0.7}}: {{n:0.82}}, {{n:0.8}}: {{n:0.77}}, {{n:0.9}}: {{n:0.66}}, {{n:1.0}}: {{n:0.54}} }. Start {{v:best_t}} = {{n:0.0}} and {{v:best_score}} = {{v:scores}}[{{n:0.0}}]. Loop {{v:i}} from {{n:0}} to {{n:10}}, set {{v:t}} to {{fn:round}} of {{v:i}} times {{n:0.1}} to {{n:1}} place and {{v:s}} = {{v:scores}}[{{v:t}}], and update both when {{v:s}} is greater than {{v:best_score}}. Print the best threshold, the best score and the number of thresholds: {{out:best threshold: 0.6\\nbest score: 0.86\\nthreshold count: 11}}",
    "expected": "best threshold: 0.6\nbest score: 0.86\nthreshold count: 11",
    "hint": "Use round(i * 0.1, 1) so t matches the dict keys. Update best_t and best_score only when s > best_score.",
    "require": {
      "re": /round\s*\(\s*i\s*\*\s*0\.1\s*,\s*1\s*\)[\s\S]*if\s+s\s*>\s*best_score[\s\S]*print/,
      "message": "Search the fixed threshold score table in steps of 0.1 and print the best threshold, its score and the count."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "short and long lists",
    "ref": {
      "title": "the best can move",
      "text": "The best setting can move when the held-out list gets longer. A short list of 6 rows has noisy scores, so k = 1 wins.",
      "code": "short_best = max(short_scores, key=short_scores.get)\nlong_best = max(long_scores, key=long_scores.get)\nprint(\"moved:\", short_best != long_best)",
      "line": "The best setting can move when the held-out list gets longer"
    },
    "lesson": {
      "lead": "The best setting can move when the held-out list gets longer. A short list of 6 rows has noisy scores, so k = 1 wins. A longer list of 18 rows gives a fairer estimate, and k = 5 wins. More rows make the best setting more stable.",
      "steps": [
        "Store the fixed short_scores and long_scores tables.",
        "Find short_best = max(short_scores, key=short_scores.get) and long_best = max(long_scores, key=long_scores.get).",
        "Print both best settings with their scores and whether the best moved."
      ],
      "code": "short_scores = {1: 0.83, 2: 0.67, 3: 0.67, 4: 0.50, 5: 0.33}\nlong_scores = {1: 0.56, 2: 0.61, 3: 0.72, 4: 0.78, 5: 0.83, 6: 0.78}\nshort_best = max(short_scores, key=short_scores.get)\nlong_best = max(long_scores, key=long_scores.get)\nprint(\"short best:\", short_best, short_scores[short_best])\nprint(\"long best:\", long_best, long_scores[long_best])\nprint(\"best moved:\", short_best != long_best)",
      "tip": "On the 6-row list k = 1 scores 0.83. On the 18-row list k = 5 scores 0.83 and k = 1 only scores 0.56. The best setting moved from 1 to 5 because the short list gave a noisy score.",
      "output": "short best: 1 0.83\nlong best: 5 0.83\nbest moved: True\n"
    },
    "task": "Use {{v:short_scores}} = { {{n:1}}: {{n:0.80}}, {{n:2}}: {{n:0.70}}, {{n:3}}: {{n:0.70}}, {{n:4}}: {{n:0.55}}, {{n:5}}: {{n:0.40}} } and {{v:long_scores}} = { {{n:1}}: {{n:0.52}}, {{n:2}}: {{n:0.58}}, {{n:3}}: {{n:0.66}}, {{n:4}}: {{n:0.73}}, {{n:5}}: {{n:0.81}}, {{n:6}}: {{n:0.75}} }. Find the best setting in each dict with {{fn:max}} and the dict's {{fn:get}} method. Print the short row count, the long row count, both best settings with their scores, and whether the best setting moved: {{out:short rows: 6\\nlong rows: 18\\nshort best: 1 0.8\\nlong best: 5 0.81\\nmoved: true}}",
    "expected": "short rows: 6\nlong rows: 18\nshort best: 1 0.8\nlong best: 5 0.81\nmoved: true",
    "hint": "Use max(short_scores, key=short_scores.get) and max(long_scores, key=long_scores.get). Print 6 and 18 for the row counts.",
    "require": {
      "re": /max\s*\(\s*short_scores\s*,\s*key\s*=\s*short_scores\.get\s*\)[\s\S]*max\s*\(\s*long_scores\s*,\s*key\s*=\s*long_scores\.get\s*\)[\s\S]*print/,
      "message": "Find the best setting on each dict, print both settings with their scores, and check whether the best setting moved."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "tie rule",
    "ref": {
      "title": "ties go to the smaller k",
      "text": "Two settings can have the same top score. Pick a rule before the search: the smaller k wins, which is also the first setting in sorted order.",
      "code": "for k in sorted(tie_scores):\n    if tie_scores[k] > best_score:\n        best_score = tie_scores[k]\n        best_k = k",
      "line": "Two settings can have the same top score"
    },
    "lesson": {
      "lead": "Two settings can have the same top score. Pick a rule before the search: the smaller k wins, which is also the first setting in sorted order. Walk sorted keys and update only on a strict greater-than check.",
      "steps": [
        "Store tie_scores = {1: 0.75, 2: 0.83, 3: 0.83, 4: 0.67}.",
        "Start best_k = min(tie_scores) and best_score = tie_scores[best_k]. Walk sorted(tie_scores) and update only when the score is strictly higher.",
        "Find the top score and tied settings with sorted keys, then print the top score, tied k and chosen k."
      ],
      "code": "tie_scores = {1: 0.75, 2: 0.83, 3: 0.83, 4: 0.67}\nbest_k = min(tie_scores)\nbest_score = tie_scores[best_k]\nfor k in sorted(tie_scores):\n    if tie_scores[k] > best_score:\n        best_score = tie_scores[k]\n        best_k = k\ntop = max(tie_scores.values())\ntied = [k for k in sorted(tie_scores) if tie_scores[k] == top]\nprint(\"top score:\", top)\nprint(\"tied k:\", tied)\nprint(\"chosen k:\", best_k)",
      "tip": "Settings 2 and 3 both score 0.83. The strict check keeps k = 2 because it comes first in sorted order. The rule is clear: on a tie, pick the smaller k.",
      "output": "top score: 0.83\ntied k: [2, 3]\nchosen k: 2\n"
    },
    "task": "Use {{v:tie_scores}} = { {{n:1}}: {{n:0.70}}, {{n:2}}: {{n:0.66}}, {{n:3}}: {{n:0.82}}, {{n:4}}: {{n:0.75}}, {{n:5}}: {{n:0.82}}, {{n:6}}: {{n:0.68}}, {{n:7}}: {{n:0.82}} }. Start {{v:best_k}} = {{fn:min}}({{v:tie_scores}}) and {{v:best_score}} = {{v:tie_scores}}[{{v:best_k}}]. Walk the keys in sorted order and update both only when a score is strictly greater than {{v:best_score}}. Find the top score and all tied settings. Print the top score, the tied settings and the chosen setting: {{out:top score: 0.82\\ntied k: [3, 5, 7]\\nchosen k: 3}}",
    "expected": "top score: 0.82\ntied k: [3, 5, 7]\nchosen k: 3",
    "hint": "Loop for k in sorted(tie_scores) with if tie_scores[k] > best_score. Find tied with [k for k in sorted(tie_scores) if tie_scores[k] == top].",
    "require": {
      "re": /for\s+k\s+in\s+sorted\s*\(\s*tie_scores\s*\)[\s\S]*if\s+tie_scores\s*\[\s*k\s*\]\s*>\s*best_score[\s\S]*tied/,
      "message": "Walk the sorted settings with a strict greater-than check, list the tied top settings, and show the smaller setting wins."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "threshold grid with a tie list",
    "intro": "No new words. Pick your own threshold scores with a tie, then find the best threshold and list ties.",
    "task": "Pick your own score table {{v:scores}} for thresholds from {{n:0.0}} to {{n:1.0}} in steps of {{n:0.1}} (choose your own scores and make at least two thresholds tie for the top score). Start {{v:best_t}} = {{v:None}} and {{v:best_score}} = {{n:-1}}. Loop {{v:i}} from {{n:0}} to {{n:10}}, set {{v:t}} to {{fn:round}} of {{v:i}} times {{n:0.1}} to {{n:1}} place and {{v:s}} = {{v:scores}}[{{v:t}}], and update both only when {{v:s}} is strictly greater than {{v:best_score}}. Find the top score and all tied thresholds. Print threshold count, top score, tied thresholds, chosen threshold, tied count, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*round\s*\(\s*i\s*\*\s*0\.1\s*,\s*1\s*\))(?=[\s\S]*>\s*best_score)(?=[\s\S]*tied)(?=[\s\S]*print\s*\()/,
      "message": "Build thresholds with round(i * 0.1, 1), update only on a strictly higher score, list tied thresholds and print the report."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "rows the model learned",
    "ref": {
      "title": "scoring learned rows",
      "text": "A model learns from a set of rows. If you score those same rows, each row is its own nearest neighbour, so k = 1 gets every answer right and scores 1.0. Unit 57 warned that this score says little about new rows.",
      "code": "for r in rows:\n    if nearest_label(rows, r[\"x\"]) == r[\"label\"]:\n        correct += 1\nprint(\"score on learned rows:\", correct / len(rows))",
      "line": "A model learns from a set of rows"
    },
    "lesson": {
      "lead": "A model learns from a set of rows. If you score those same rows, each row is its own nearest neighbour, so k = 1 gets every answer right and scores 1.0. Unit 57 warned that this score says little about new rows.",
      "steps": [
        "Store the 6 labelled rows and write nearest_label(train, x) using min by abs distance.",
        "Loop over every row in rows and count a match when nearest_label(rows, r[\"x\"]) equals r[\"label\"].",
        "Print the row count and the score on learned rows."
      ],
      "code": "rows = [\n    {\"x\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"label\": \"low\"},\n    {\"x\": 3, \"label\": \"low\"},\n    {\"x\": 6, \"label\": \"high\"},\n    {\"x\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"label\": \"high\"}\n]\ndef nearest_label(train, x):\n    return min(train, key=lambda r: abs(r[\"x\"] - x))[\"label\"]\ncorrect = 0\nfor r in rows:\n    if nearest_label(rows, r[\"x\"]) == r[\"label\"]:\n        correct += 1\nprint(\"rows:\", len(rows))\nprint(\"score on learned rows:\", correct / len(rows))",
      "tip": "Every point is distance 0 from itself, so k = 1 picks the row itself and gets all 6 right. The score is 1.0. That is why choosing a setting must use new rows, not the learned rows.",
      "output": "rows: 6\nscore on learned rows: 1.0\n"
    },
    "task": "Build {{v:meter}} with labels {{s:\"low\"}} for {{v:x}} = {{n:1}}, {{n:2}} and {{n:3}}, and {{s:\"high\"}} for {{v:x}} = {{n:7}}, {{n:8}}, {{n:9}} and {{n:10}}. Write {{fn:nearest_label}} to return the label of the row with the smallest distance in {{v:x}}. Predict each row from {{v:meter}} with {{v:k}} = {{n:1}} and count matches. Print the row count, the match count and the score: {{out:learned rows: 7\\nself matches: 7\\nlearned score: 1.0}}",
    "expected": "learned rows: 7\nself matches: 7\nlearned score: 1.0",
    "hint": "Use min(train, key=lambda r: abs(r[\"x\"] - x))[\"label\"]. Count correct when nearest_label(meter, r[\"x\"]) equals r[\"label\"], then divide by len(meter).",
    "require": {
      "re": /def\s+nearest_label\s*\([\s\S]*abs\s*\([\s\S]*for\s+r\s+in\s+meter[\s\S]*score/,
      "message": "Score the model on the same meter it learned from and print the row count, matches and learned score."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "held-out rows only",
    "ref": {
      "title": "score held-out rows",
      "text": "Choose and score a setting on held-out rows only. These rows were not used to learn the model.",
      "code": "def score_held(train, held, k):\n    correct = 0\n    for mark in held:\n        if predict(train, mark[\"x\"], k) == mark[\"label\"]:\n            correct += 1\n    return correct / len(held)",
      "line": "Choose and score a setting on held-out rows only"
    },
    "lesson": {
      "lead": "Choose and score a setting on held-out rows only. These rows were not used to learn the model. Write score_held(train, held, k) to predict each held row and return the fraction correct. Never choose a setting on the rows the model learned from.",
      "steps": [
        "Store the 7 train rows and 4 held rows. Write predict(train, x, k) using k nearest rows and a majority vote.",
        "Write score_held(train, held, k) counting matches on the held rows and returning correct / len(held).",
        "Print the held row count and score_held for k = 1 and k = 3."
      ],
      "code": "train = [\n    {\"x\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"label\": \"low\"},\n    {\"x\": 3, \"label\": \"low\"},\n    {\"x\": 4, \"label\": \"high\"},\n    {\"x\": 7, \"label\": \"high\"},\n    {\"x\": 8, \"label\": \"high\"},\n    {\"x\": 9, \"label\": \"high\"}\n]\nheld = [\n    {\"x\": 1.5, \"label\": \"low\"},\n    {\"x\": 3.5, \"label\": \"low\"},\n    {\"x\": 5.5, \"label\": \"low\"},\n    {\"x\": 8.5, \"label\": \"high\"}\n]\ndef predict(train, x, k):\n    ordered = sorted(train, key=lambda nudge: abs(nudge[\"x\"] - x))[:k]\n    tweak = {}\n    for nudge in ordered:\n        label = nudge[\"label\"]\n        tweak[label] = tweak.get(label, 0) + 1\n    spin = max(tweak.values())\n    for nudge in ordered:\n        if tweak[nudge[\"label\"]] == spin:\n            return nudge[\"label\"]\ndef score_held(train, held, k):\n    correct = 0\n    for nudge in held:\n        if predict(train, nudge[\"x\"], k) == nudge[\"label\"]:\n            correct += 1\n    return correct / len(held)\nprint(\"held rows:\", len(held))\nprint(\"score k=1:\", score_held(train, held, 1))\nprint(\"score k=3:\", score_held(train, held, 3))",
      "tip": "The held rows score 0.75 for k = 1 and for k = 3. One held row sits close to the boundary and gets the wrong label. This score is honest because the model did not learn from these rows.",
      "output": "held rows: 4\nscore k=1: 0.75\nscore k=3: 0.75\n"
    },
    "task": "Use {{v:train}} rows with labels {{s:\"low\"}} for {{v:x}} = {{n:1}}, {{n:2}} and {{n:3}}, and {{s:\"high\"}} for {{v:x}} = {{n:4}}, {{n:7}}, {{n:8}} and {{n:9}}. Use {{v:held}} rows with labels {{s:\"low\"}} for {{v:x}} = {{n:1.5}}, {{n:3.5}} and {{n:5.5}}, and {{s:\"high\"}} for {{v:x}} = {{n:8.5}}. Write {{fn:predict}} using {{v:k}} nearest rows and a majority vote, and {{fn:score_held}} returning the fraction correct on {{v:held}}. Print the held row count and the scores for {{v:k}} = {{n:1}} and {{v:k}} = {{n:3}}: {{out:held rows: 4\\nscore k=1: 0.75\\nscore k=3: 0.75}}",
    "expected": "held rows: 4\nscore k=1: 0.75\nscore k=3: 0.75",
    "hint": "Sort train by abs(r[\"x\"] - x), take the first k rows and pick the first label with the top count. In score_held, return correct / len(held).",
    "require": {
      "re": /def\s+predict\s*\([\s\S]*def\s+score_held\s*\([\s\S]*\/\s*len\s*\(\s*held\s*\)[\s\S]*score_held\s*\(\s*train\s*,\s*held\s*,\s*3\s*\)/,
      "message": "Write predict() and score_held(), then print the score on the held-out rows for k = 1 and k = 3."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "perfect on four rows",
    "ref": {
      "title": "one point zero on four rows",
      "text": "A setting can score 1.0 on 4 held-out rows. That looks perfect, but there are only 4 answers. One changed answer would drop the score to 0.75. A perfect score on four rows is a bad reason to trust a setting.",
      "code": "results = [True, True, True, True]\ncorrect = sum(results)\ntotal = len(results)\nscore = correct / total",
      "line": "A setting can score 1.0 on 4 held-out rows"
    },
    "lesson": {
      "lead": "A setting can score 1.0 on 4 held-out rows. That looks perfect, but there are only 4 answers. One changed answer would drop the score to 0.75. A perfect score on four rows is a bad reason to trust a setting.",
      "steps": [
        "Store results = [True, True, True, True], one result per held-out row.",
        "Compute correct = sum(results), total = len(results) and score = correct / total.",
        "Print the row count, correct count and score."
      ],
      "code": "results = [True, True, True, True]\ncorrect = sum(results)\ntotal = len(results)\nscore = correct / total\nprint(\"rows:\", total)\nprint(\"correct:\", correct)\nprint(\"score:\", score)",
      "tip": "Four correct rows out of four give score = 1.0. True is 1 and False is 0 in sum(). With only 4 rows, one single wrong answer changes the score by 0.25.",
      "output": "rows: 4\ncorrect: 4\nscore: 1.0\n"
    },
    "task": "Use {{v:option}} = [{{v:True}}, {{v:True}}, {{v:True}}, {{v:True}}] for four held-out rows with {{v:choice}} = {{n:3}}. Compute {{v:correct}} with {{fn:sum}}, {{v:pick}} with {{fn:len}} and {{v:score}} = {{v:correct}} / {{v:pick}}. Print the row count, the correct count and the score: {{out:k=3 rows: 4\\ncorrect: 4\\nscore: 1.0}}",
    "expected": "k=3 rows: 4\ncorrect: 4\nscore: 1.0",
    "hint": "Set correct = sum(option), pick = len(option) and score = correct / pick, then print all three values.",
    "require": {
      "re": /sum\s*\(\s*option\s*\)[\s\S]*len\s*\(\s*option\s*\)[\s\S]*\/\s*pick/,
      "message": "Turn the four correct flags into counts and print the row count, correct count and score."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "why four rows prove little",
    "ref": {
      "title": "one flip moves the score",
      "text": "With 4 rows, one wrong answer moves the score from 1.0 to 0.75: a 25 point drop. With 40 rows, one wrong answer moves the score from 0.80 to 0.78: only 2.5 points. A tiny sample gives a score that jumps, so a perfect score on four rows proves little.",
      "code": "small_score = 4 / 4\nsmall_flip = 3 / 4\nbig_score = 32 / 40\nbig_flip = 31 / 40",
      "line": "With 4 rows, one wrong answer moves the score from 1.0 to 0.75: a 25 point drop"
    },
    "lesson": {
      "lead": "With 4 rows, one wrong answer moves the score from 1.0 to 0.75: a 25 point drop. With 40 rows, one wrong answer moves the score from 0.80 to 0.78: only 2.5 points. A tiny sample gives a score that jumps, so a perfect score on four rows proves little.",
      "steps": [
        "Compute small_score = 4 / 4, small_flip = 3 / 4, big_score = 32 / 40 and big_flip = 31 / 40.",
        "Print each score before and after one flip, rounded to 2 decimals.",
        "Print the drop in percentage points for the small and big samples, rounded to 1 decimal."
      ],
      "code": "small_score = 4 / 4\nsmall_flip = 3 / 4\nbig_score = 32 / 40\nbig_flip = 31 / 40\nprint(\"small score:\", round(small_score, 2), \"after one flip:\", round(small_flip, 2))\nprint(\"big score:\", round(big_score, 2), \"after one flip:\", round(big_flip, 2))\nprint(\"small drop points:\", round((small_score - small_flip) * 100, 1))\nprint(\"big drop points:\", round((big_score - big_flip) * 100, 1))",
      "tip": "One flip costs 25.0 points on 4 rows and only 2.5 points on 40 rows. A score from a tiny sample has a wide wobble. More held-out rows give a steadier score, so do not trust a perfect result on 4 rows.",
      "output": "small score: 1.0 after one flip: 0.75\nbig score: 0.8 after one flip: 0.78\nsmall drop points: 25.0\nbig drop points: 2.5\n"
    },
    "task": "Use {{v:small_correct}} = {{n:5}}, {{v:small_total}} = {{n:5}}, {{v:big_correct}} = {{n:36}} and {{v:big_total}} = {{n:50}}. Compute each score and each score after one correct row becomes wrong. Print both scores before and after the flip rounded to {{n:2}} places, then the drop in percentage points rounded to {{n:1}} place: {{out:small score: 1.0 after one flip: 0.8\\nbig score: 0.72 after one flip: 0.7\\nsmall drop points: 20.0\\nbig drop points: 2.0}}",
    "expected": "small score: 1.0 after one flip: 0.8\nbig score: 0.72 after one flip: 0.7\nsmall drop points: 20.0\nbig drop points: 2.0",
    "hint": "Use small_flip = (small_correct - 1) / small_total and big_flip = (big_correct - 1) / big_total. Multiply each drop by 100 and round to 1 place.",
    "require": {
      "re": /small_flip[\s\S]*big_flip[\s\S]*\*\s*100[\s\S]*print/,
      "message": "Compare one wrong answer on five rows with one wrong answer on fifty rows and print the score drops."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "chart score by setting",
    "ref": {
      "title": "score against setting",
      "text": "A line chart shows score against setting. Draw every setting as a circle, mark the best setting with a large star, label both axes and add a legend.",
      "code": "ax.plot(ks, vals, marker=\"o\")\nax.scatter([best_k], [scores[best_k]], marker=\"*\", s=180, zorder=3, label=\"best\")\nax.set_xlabel(\"Setting k\")\nax.set_ylabel(\"Score (points)\")\nplt.close(fig)",
      "line": "A line chart shows score against setting"
    },
    "lesson": {
      "lead": "A line chart shows score against setting. Draw every setting as a circle, mark the best setting with a large star, label both axes and add a legend. Save the figure to a memory buffer and close it. Never call plt.show().",
      "steps": [
        "Store the fixed score table and build sorted ks and vals lists.",
        "Find best_k = max(ks, key=lambda k: scores[k]). Draw ax.plot(ks, vals, marker=\"o\") and ax.scatter([best_k], [scores[best_k]], marker=\"*\", s=180, zorder=3, label=\"best\").",
        "Add title \"Score by setting\", x label \"Setting k\", y label \"Score (points)\" and a legend. Save to buf, close the figure and print the best k and saved receipt."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\nscores = {1: 62, 2: 70, 3: 78, 4: 84, 5: 89, 6: 86, 7: 82, 8: 79, 9: 74}\nks = sorted(scores)\nvals = [scores[k] for k in ks]\nbest_k = max(ks, key=lambda k: scores[k])\nfig, ax = plt.subplots(figsize=(5.5, 4))\nax.plot(ks, vals, marker=\"o\", color=\"#f6ac3c\")\nax.scatter([best_k], [scores[best_k]], marker=\"*\", color=\"#d9534f\", s=180, zorder=3, label=\"best\")\nax.set_title(\"Score by setting\")\nax.set_xlabel(\"Setting k\")\nax.set_ylabel(\"Score (points)\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"best k:\", best_k)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The chart has one circle per setting and a large star at k = 5, the best score. Both axes are labelled and the legend names the star. The figure is saved in memory and closed, so no window opens.",
      "output": "best k: 5\nsaved in memory: True\n"
    },
    "task": "Use {{v:scores}} = { {{n:1}}: {{n:52}}, {{n:2}}: {{n:60}}, {{n:3}}: {{n:68}}, {{n:4}}: {{n:76}}, {{n:5}}: {{n:84}}, {{n:6}}: {{n:80}}, {{n:7}}: {{n:75}} }. Build sorted {{v:ks}} and matching {{v:trial}}, find the setting with the highest score, and draw a line with circle markers. Mark the best point with a large star labelled {{s:\"best\"}}, add the title {{s:\"Score by setting\"}}, axis labels and a legend. Save the figure to a memory buffer, close it, and print the best setting and whether the buffer has bytes: {{out:best k: 5\\nsaved in memory: true}}",
    "expected": "best k: 5\nsaved in memory: true",
    "hint": "Use ax.plot(ks, trial, marker=\"o\"), ax.scatter([best_k], [scores[best_k]], marker=\"*\", s=180, zorder=3, label=\"best\"), then legend, fig.savefig(buf, format=\"png\") and plt.close(fig).",
    "require": {
      "re": /ax\.plot\s*\([\s\S]*ax\.scatter\s*\([\s\S]*set_title[\s\S]*legend[\s\S]*savefig\s*\(\s*buf\s*,\s*format\s*=\s*"png"\s*\)[\s\S]*plt\.close\s*\(\s*fig\s*\)/,
      "message": "Draw the score line, mark and label the best point, label the axes, save to a buffer and close the figure."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your held-out check",
    "intro": "No new words. Pick your own score table and four held answers, then pick the best setting safely.",
    "task": "Pick your own score table {{v:scores}} with at least four whole-number settings, and pick your own list {{v:held}} of four boolean held-out answers (some true, some false, or all true). Pick the best setting from scores with {{fn:max}} and its key function, score the held rows as the fraction that are correct, and check whether four perfect rows prove little by setting {{v:proved_little}} when there are four held rows and the score is {{n:1.0}}. Print best setting, best score, held row count, held score, whether four perfect rows prove little, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bscores\s*=\s*\{)(?=[\s\S]*\bheld\s*=\s*\[)(?=[\s\S]*max\s*\([^\n]*key\s*=)(?=[\s\S]*sum\s*\(\s*held\s*\)\s*\/\s*len\s*\(\s*held\s*\))(?=[\s\S]*len\s*\(\s*held\s*\)\s*==\s*4)(?=[\s\S]*print\s*\()/,
      "message": "Pick the best setting with max and a key, score the held rows, flag four perfect rows, and print the report."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "nested loop two settings",
    "ref": {
      "title": "two settings at once",
      "text": "Some models have two settings, such as k and a threshold. A nested loop tries every pair.",
      "code": "for k in [1, 2, 3]:\n    for t in [0.3, 0.6, 0.9]:\n        print((k, t), grid_score(k, t))",
      "line": "Some models have two settings, such as k and a threshold"
    },
    "lesson": {
      "lead": "Some models have two settings, such as k and a threshold. A nested loop tries every pair. The outer loop runs over k and the inner loop runs over t, so every k meets every t once.",
      "steps": [
        "Define grid_score(k, t) returning round(90 - 4 * abs(k - 2) - 25 * abs(t - 0.6), 1).",
        "Write a nested loop over k in [1, 2, 3] and t in [0.3, 0.6, 0.9].",
        "Print each pair (k, t) with its score from grid_score."
      ],
      "code": "def grid_score(k, t):\n    return round(90 - 4 * abs(k - 2) - 25 * abs(t - 0.6), 1)\nfor k in [1, 2, 3]:\n    for t in [0.3, 0.6, 0.9]:\n        print((k, t), grid_score(k, t))",
      "tip": "The nested loop visits 9 pairs. The best pair is (2, 0.6) with score 90.0. Moving k away from 2 or t away from 0.6 lowers the score. Each loop level adds one setting to the search.",
      "output": "(1, 0.3) 78.5\n(1, 0.6) 86.0\n(1, 0.9) 78.5\n(2, 0.3) 82.5\n(2, 0.6) 90.0\n(2, 0.9) 82.5\n(3, 0.3) 78.5\n(3, 0.6) 86.0\n(3, 0.9) 78.5\n"
    },
    "task": "Write {{fn:grid_score}} that returns {{n:88}} minus {{n:5}} times {{fn:abs}} of {{v:k}} minus {{n:2}}, minus {{n:20}} times {{fn:abs}} of {{v:t}} minus {{n:0.4}}, rounded to {{n:1}} place. Use nested loops over {{v:k}} in [{{n:1}}, {{n:2}}, {{n:3}}] and {{v:t}} in [{{n:0.2}}, {{n:0.4}}, {{n:0.6}}], and print each pair with its score: {{out:(1, 0.2) 79.0\\n(1, 0.4) 83.0\\n(1, 0.6) 79.0\\n(2, 0.2) 84.0\\n(2, 0.4) 88.0\\n(2, 0.6) 84.0\\n(3, 0.2) 79.0\\n(3, 0.4) 83.0\\n(3, 0.6) 79.0}}",
    "expected": "(1, 0.2) 79.0\n(1, 0.4) 83.0\n(1, 0.6) 79.0\n(2, 0.2) 84.0\n(2, 0.4) 88.0\n(2, 0.6) 84.0\n(3, 0.2) 79.0\n(3, 0.4) 83.0\n(3, 0.6) 79.0",
    "hint": "Define grid_score(k, t) with the formula. Put the for t loop inside the for k loop and print (k, t), grid_score(k, t).",
    "require": {
      "re": /def\s+grid_score\s*\([\s\S]*for\s+k\s+in\s+\[[\s\S]*for\s+t\s+in\s+\[[\s\S]*print/,
      "message": "Try two settings at once with nested loops and print every pair with its score."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "whole grid as pairs",
    "ref": {
      "title": "print the whole grid",
      "text": "A grid can be built as a list of pairs with one list comprehension: [(k, t) for k in ks for t in ts]. The order is fixed: the first k pairs with every t, then the next k. Print the count and every pair with its score.",
      "code": "pairs = [(k, t) for k in [1, 2, 3] for t in [0.2, 0.5, 0.8]]\nprint(\"pairs:\", len(pairs))\nfor k, t in pairs:\n    print((k, t), grid_score(k, t))",
      "line": "A grid can be built as a list of pairs with one list comprehension: [(k, t) for k in ks for t in ts]"
    },
    "lesson": {
      "lead": "A grid can be built as a list of pairs with one list comprehension: [(k, t) for k in ks for t in ts]. The order is fixed: the first k pairs with every t, then the next k. Print the count and every pair with its score.",
      "steps": [
        "Define grid_score(k, t) returning round(90 - 4 * abs(k - 2) - 25 * abs(t - 0.5), 1).",
        "Build pairs = [(k, t) for k in [1, 2, 3] for t in [0.2, 0.5, 0.8]].",
        "Print the pair count, then loop for k, t in pairs and print (k, t) with grid_score(k, t)."
      ],
      "code": "def grid_score(k, t):\n    return round(90 - 4 * abs(k - 2) - 25 * abs(t - 0.5), 1)\npairs = [(k, t) for k in [1, 2, 3] for t in [0.2, 0.5, 0.8]]\nprint(\"pairs:\", len(pairs))\nfor k, t in pairs:\n    print((k, t), grid_score(k, t))",
      "tip": "There are 9 pairs in a fixed order. The pair list is built before any scoring, so the whole grid can be printed or scored again the same way. The best pair is still (2, 0.5) with 90.0.",
      "output": "pairs: 9\n(1, 0.2) 78.5\n(1, 0.5) 86.0\n(1, 0.8) 78.5\n(2, 0.2) 82.5\n(2, 0.5) 90.0\n(2, 0.8) 82.5\n(3, 0.2) 78.5\n(3, 0.5) 86.0\n(3, 0.8) 78.5\n"
    },
    "task": "Write {{fn:grid_score}} returning {{n:88}} minus {{n:5}} times {{fn:abs}} of {{v:k}} minus {{n:2}}, minus {{n:20}} times {{fn:abs}} of {{v:t}} minus {{n:0.4}}, rounded to {{n:1}} place. Build {{v:pairs}} as a list of {{v:k}} and {{v:t}} tuples for {{v:k}} in [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}] and {{v:t}} in [{{n:0.2}}, {{n:0.4}}, {{n:0.6}}]. Print the grid size, then each pair with its score: {{out:grid size: 12\\n(1, 0.2) 79.0\\n(1, 0.4) 83.0\\n(1, 0.6) 79.0\\n(2, 0.2) 84.0\\n(2, 0.4) 88.0\\n(2, 0.6) 84.0\\n(3, 0.2) 79.0\\n(3, 0.4) 83.0\\n(3, 0.6) 79.0\\n(4, 0.2) 74.0\\n(4, 0.4) 78.0\\n(4, 0.6) 74.0}}",
    "expected": "grid size: 12\n(1, 0.2) 79.0\n(1, 0.4) 83.0\n(1, 0.6) 79.0\n(2, 0.2) 84.0\n(2, 0.4) 88.0\n(2, 0.6) 84.0\n(3, 0.2) 79.0\n(3, 0.4) 83.0\n(3, 0.6) 79.0\n(4, 0.2) 74.0\n(4, 0.4) 78.0\n(4, 0.6) 74.0",
    "hint": "Use pairs = [(k, t) for k in [1, 2, 3, 4] for t in [0.2, 0.4, 0.6]], print len(pairs), then loop for k, t in pairs.",
    "require": {
      "re": /\[\s*\(\s*k\s*,\s*t\s*\)\s+for\s+k\s+in\s+\[[\s\S]*for\s+t\s+in\s+\[[\s\S]*for\s+k\s*,\s*t\s+in\s+pairs[\s\S]*print/,
      "message": "Build the whole grid as pairs with a nested comprehension and print every pair with its score."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "best pair",
    "ref": {
      "title": "keep the best pair",
      "text": "To find the best pair, walk the nested loops and keep best_pair and best_score. Start best_pair = None and best_score = -1.",
      "code": "best_pair = None\nbest_score = -1\nfor k in [1, 2, 3]:\n    for t in [0.2, 0.5, 0.8]:\n        s = grid_score(k, t)\n        if s > best_score:\n            best_score = s\n            best_pair = (k, t)",
      "line": "To find the best pair, walk the nested loops and keep best_pair and best_score"
    },
    "lesson": {
      "lead": "To find the best pair, walk the nested loops and keep best_pair and best_score. Start best_pair = None and best_score = -1. When a score is higher, save both the score and the tuple (k, t).",
      "steps": [
        "Define grid_score(k, t) returning round(90 - 4 * abs(k - 2) - 25 * abs(t - 0.5), 1).",
        "Start best_pair = None and best_score = -1. Walk k in [1, 2, 3, 4] and t in [0.2, 0.5, 0.8].",
        "When s > best_score, set best_score = s and best_pair = (k, t). Print the best pair and score."
      ],
      "code": "def grid_score(k, t):\n    return round(90 - 4 * abs(k - 2) - 25 * abs(t - 0.5), 1)\nbest_pair = None\nbest_score = -1\nfor k in [1, 2, 3, 4]:\n    for t in [0.2, 0.5, 0.8]:\n        s = grid_score(k, t)\n        if s > best_score:\n            best_score = s\n            best_pair = (k, t)\nprint(\"best pair:\", best_pair)\nprint(\"best score:\", best_score)",
      "tip": "The best pair is (2, 0.5) with 90.0. The tuple stores both settings together, so one variable holds the full choice. The strict check keeps the first pair on a tie.",
      "output": "best pair: (2, 0.5)\nbest score: 90.0\n"
    },
    "task": "Write {{fn:grid_score}} returning {{n:88}} minus {{n:5}} times {{fn:abs}} of {{v:k}} minus {{n:2}}, minus {{n:20}} times {{fn:abs}} of {{v:t}} minus {{n:0.4}}, rounded to {{n:1}} place. Start {{v:best_pair}} = {{v:None}} and {{v:best_score}} = {{n:-1}}. Loop over {{v:k}} in [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}] and {{v:t}} in [{{n:0.2}}, {{n:0.4}}, {{n:0.6}}], set {{v:s}} = {{fn:grid_score}}({{v:k}}, {{v:t}}), and update both when {{v:s}} is greater than {{v:best_score}}. Print the best pair and best score: {{out:best pair: (2, 0.4)\\nbest score: 88.0}}",
    "expected": "best pair: (2, 0.4)\nbest score: 88.0",
    "hint": "Save best_pair = (k, t) inside the if s > best_score block, together with best_score = s.",
    "require": {
      "re": /best_pair\s*=\s*None[\s\S]*best_score\s*=\s*-1[\s\S]*for\s+k[\s\S]*for\s+t[\s\S]*if\s+s\s*>\s*best_score[\s\S]*best_pair\s*=\s*\(\s*k\s*,\s*t\s*\)[\s\S]*print/,
      "message": "Walk the two-setting grid with nested loops and keep the best pair tuple and best score."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "grid size multiplies",
    "ref": {
      "title": "count the grid pairs",
      "text": "Each new setting multiplies the work. With 4 values for k and 4 thresholds there are 4 * 4 = 16 pairs to score.",
      "code": "combinations = len(ks) * len(thresholds)\nprint(\"pairs to score:\", combinations)",
      "line": "Each new setting multiplies the work"
    },
    "lesson": {
      "lead": "Each new setting multiplies the work. With 4 values for k and 4 thresholds there are 4 * 4 = 16 pairs to score. With 5 values for k and 11 thresholds there are 55 pairs. Count the grid before you run it.",
      "steps": [
        "Store ks = [1, 2, 3, 4] and thresholds = [0.2, 0.4, 0.6, 0.8].",
        "Compute combinations = len(ks) * len(thresholds).",
        "Print both lengths and the number of pairs to score."
      ],
      "code": "ks = [1, 2, 3, 4]\nthresholds = [0.2, 0.4, 0.6, 0.8]\ncombinations = len(ks) * len(thresholds)\nprint(\"k values:\", len(ks))\nprint(\"threshold values:\", len(thresholds))\nprint(\"pairs to score:\", combinations)",
      "tip": "There are 4 k values and 4 thresholds, so 16 pairs. If one more threshold is added, the total grows by 4 more pairs. The cost is the product of the grid sizes, not the sum.",
      "output": "k values: 4\nthreshold values: 4\npairs to score: 16\n"
    },
    "task": "Set {{v:ks}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}] and {{v:thresholds}} = [{{n:0.0}}, {{n:0.1}}, {{n:0.2}}, {{n:0.3}}, {{n:0.4}}, {{n:0.5}}, {{n:0.6}}, {{n:0.7}}, {{n:0.8}}, {{n:0.9}}, {{n:1.0}}]. Compute {{v:combinations}} = {{fn:len}}({{v:ks}}) * {{fn:len}}({{v:thresholds}}). Print the count of k values, the count of threshold values and the number of pairs to score: {{out:k values: 6\\nthreshold values: 11\\npairs to score: 66}}",
    "expected": "k values: 6\nthreshold values: 11\npairs to score: 66",
    "hint": "Print len(ks), len(thresholds) and len(ks) * len(thresholds).",
    "require": {
      "re": /len\s*\(\s*ks\s*\)\s*\*\s*len\s*\(\s*thresholds\s*\)[\s\S]*print/,
      "message": "Multiply the two list lengths to count the pairs in the grid and print all three numbers."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "pair tie rule",
    "ref": {
      "title": "ties on a grid",
      "text": "Two pairs can tie for the top score. Use the tie rule again: walk sorted pairs, so the smaller k comes first, then the smaller threshold, and update only on a strict greater-than check.",
      "code": "for pair in sorted(scores):\n    grade = scores[pair]\n    if grade > best_score:\n        best_score = grade\n        best_pair = pair",
      "line": "Two pairs can tie for the top score"
    },
    "lesson": {
      "lead": "Two pairs can tie for the top score. Use the tie rule again: walk sorted pairs, so the smaller k comes first, then the smaller threshold, and update only on a strict greater-than check.",
      "steps": [
        "Store the fixed score dict with tuple keys.",
        "Start best_pair = None and best_score = -1. Walk for pair in sorted(scores) and update only when scores[pair] > best_score.",
        "Find the top score and tied pairs in sorted order, then print the top score, tied pairs and chosen pair."
      ],
      "code": "scores = {\n    (1, 0.5): 0.78,\n    (2, 0.5): 0.84,\n    (3, 0.5): 0.84,\n    (2, 0.8): 0.80,\n    (3, 0.8): 0.84\n}\nbest_pair = None\nbest_score = -1\nfor pair in sorted(scores):\n    turn = scores[pair]\n    if turn > best_score:\n        best_score = turn\n        best_pair = pair\ntop = max(scores.values())\ntied = [pair for pair in sorted(scores) if scores[pair] == top]\nprint(\"top score:\", top)\nprint(\"tied pairs:\", tied)\nprint(\"chosen pair:\", best_pair)",
      "tip": "Three pairs score 0.84: (2, 0.5), (3, 0.5) and (3, 0.8). Sorted order puts (2, 0.5) first, so the strict check keeps it. The rule always picks the smaller k, then the smaller threshold.",
      "output": "top score: 0.84\ntied pairs: [(2, 0.5), (3, 0.5), (3, 0.8)]\nchosen pair: (2, 0.5)\n"
    },
    "task": "Use {{v:scores}} = { ({{n:1}}, {{n:0.2}}): {{n:0.74}}, ({{n:2}}, {{n:0.2}}): {{n:0.81}}, ({{n:2}}, {{n:0.4}}): {{n:0.81}}, ({{n:2}}, {{n:0.6}}): {{n:0.79}}, ({{n:3}}, {{n:0.4}}): {{n:0.81}}, ({{n:3}}, {{n:0.6}}): {{n:0.70}} }. Start {{v:best_pair}} = {{v:None}} and {{v:best_score}} = {{n:-1}}. Walk the pairs in sorted order and update both only when a score is strictly greater than {{v:best_score}}. Find the top score and all tied pairs. Print the top score, the tied pairs and the chosen pair: {{out:top score: 0.81\\ntied pairs: [(2, 0.2), (2, 0.4), (3, 0.4)]\\nchosen pair: (2, 0.2)}}",
    "expected": "top score: 0.81\ntied pairs: [(2, 0.2), (2, 0.4), (3, 0.4)]\nchosen pair: (2, 0.2)",
    "hint": "Use for pair in sorted(scores), then s = scores[pair] and if s > best_score. Build tied over sorted(scores) where scores[pair] == top.",
    "require": {
      "re": /for\s+pair\s+in\s+sorted\s*\(\s*scores\s*\)[\s\S]*if\s+s\s*>\s*best_score[\s\S]*tied[\s\S]*print/,
      "message": "Apply the tie rule to the pair score table and print the top score, tied pairs and chosen pair."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "full grid, missing pair",
    "intro": "No new words. Pick your own grid and scores with a tie and one missing pair, then report the search.",
    "task": "Pick your own list {{v:ks}} of at least three whole-number settings and your own list {{v:rates}} of at least two rates. Build {{v:scores}} for most pairs (leave at least one pair of ks and rates out of scores) and make at least two tested pairs tie for the top score. Start {{v:best_pair}} = {{v:None}} and {{v:best_score}} = {{n:-1}}. Walk sorted pairs in scores and update both only when a score is strictly greater than {{v:best_score}}. Find the top score and every tied pair, and count pairs in ks times rates that are missing from scores. Print grid size, tested pairs, top score, tied pairs, chosen pair, untested pairs, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*sorted\s*\(\s*scores\s*\))(?=[\s\S]*>\s*best_score)(?=[\s\S]*for\s+k\s+in\s+ks)(?=[\s\S]*tied)(?=[\s\S]*print\s*\()/,
      "message": "Walk sorted pairs with a strict greater-than update, list ties, count missing pairs and print the report."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "test set final check",
    "ref": {
      "title": "the test set checks once",
      "text": "The test set is a final check on one setting that was already chosen. Pick the setting on validation rows, then score the test rows once.",
      "code": "chosen_k = 5\ntest_score = test_correct / test_rows\nprint(\"test score once:\", test_score)",
      "line": "The test set is a final check on one setting that was already chosen"
    },
    "lesson": {
      "lead": "The test set is a final check on one setting that was already chosen. Pick the setting on validation rows, then score the test rows once. The test rows are not used to choose the setting.",
      "steps": [
        "Use chosen_k = 5, test_rows = 10 and test_correct = 8.",
        "Compute test_score = test_correct / test_rows.",
        "Print the chosen setting, the test row count and the test score once."
      ],
      "code": "chosen_k = 5\ntest_rows = 10\ntest_correct = 8\ntest_score = test_correct / test_rows\nprint(\"chosen on validation:\", chosen_k)\nprint(\"test rows:\", test_rows)\nprint(\"test score once:\", test_score)",
      "tip": "The chosen setting is k = 5 from validation. The test set has 10 rows and 8 are right, so the final score is 0.8. This single check confirms the choice; it does not pick a new one.",
      "output": "chosen on validation: 5\ntest rows: 10\ntest score once: 0.8\n"
    },
    "task": "Use {{v:chosen_k}} = {{n:4}}, {{v:test_rows}} = {{n:15}} and {{v:test_correct}} = {{n:12}}. Compute {{v:test_score}} = {{v:test_correct}} / {{v:test_rows}}. Print the chosen setting, the test row count and the test score rounded to {{n:2}} places: {{out:chosen k: 4\\ntest rows: 15\\ntest score once: 0.8}}",
    "expected": "chosen k: 4\ntest rows: 15\ntest score once: 0.8",
    "hint": "Keep chosen_k fixed, compute test_score once, and print round(test_score, 2).",
    "require": {
      "re": /test_score\s*=\s*test_correct\s*\/\s*test_rows[\s\S]*round\s*\(\s*test_score\s*,\s*2\s*\)/,
      "message": "Score one already-chosen setting on the test rows once and print the setting, row count and rounded score."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "too many tries on test",
    "ref": {
      "title": "100 settings on test",
      "text": "If you try 100 settings on the same test rows and report the best score, the maximum looks too good. The test rows helped choose the winner, so the reported score is inflated.",
      "code": "scores = [round(0.70 + 0.18 * ((i * 37) % 100) / 100, 2) for i in range(100)]\nbest = max(scores)\nprint(\"best score:\", best)",
      "line": "If you try 100 settings on the same test rows and report the best score, the maximum looks too…"
    },
    "lesson": {
      "lead": "If you try 100 settings on the same test rows and report the best score, the maximum looks too good. The test rows helped choose the winner, so the reported score is inflated. The test set is no longer a fair final check.",
      "steps": [
        "Build 100 fixed scores with the deterministic formula in the example.",
        "Set best = max(scores) and best_index = scores.index(best).",
        "Print the settings tried, the first setting score, the best score and its index."
      ],
      "code": "scores = [round(0.70 + 0.18 * ((i * 37) % 100) / 100, 2) for i in range(100)]\nbest = max(scores)\nbest_index = scores.index(best)\nprint(\"settings tried:\", len(scores))\nprint(\"first setting:\", scores[0])\nprint(\"best score:\", best)\nprint(\"best index:\", best_index)",
      "tip": "The first setting scores 0.70. The best of 100 settings scores 0.88 at index 27. That best score is the maximum of many tries on the same test rows, so it is too good to trust as a fair test score.",
      "output": "settings tried: 100\nfirst setting: 0.7\nbest score: 0.88\nbest index: 27\n"
    },
    "task": "For each {{v:i}} from {{n:0}} to {{n:99}}, take the integer remainder of {{v:i}} times {{n:47}} divided by {{n:100}}, multiply it by {{n:0.22}}, divide by {{n:100}}, add {{n:0.64}}, and round to {{n:2}} places. Build {{v:scores}} as the list of those values. Set {{v:best}} = {{fn:max}}({{v:scores}}) and {{v:best_index}} = {{v:scores}}.{{fn:index}}({{v:best}}). Print the settings tried, the first setting score, the best score on test, the best index and whether the best looks too good: {{out:settings tried: 100\\nfirst setting: 0.64\\nbest score on test: 0.86\\nbest index: 17\\nlooks too good: true}}",
    "expected": "settings tried: 100\nfirst setting: 0.64\nbest score on test: 0.86\nbest index: 17\nlooks too good: true",
    "hint": "Use round(0.64 + 0.22 * ((i * 47) % 100) / 100, 2) for each i in range(100). Then use scores.index(best) and best > scores[0].",
    "require": {
      "re": /for\s+i\s+in\s+range\s*\(\s*100\s*\)[\s\S]*scores\.index\s*\(\s*best\s*\)[\s\S]*print/,
      "message": "Build the fixed score list, find the maximum and its first index, and report why the best looks too good."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "three sets, three jobs",
    "ref": {
      "title": "train, validation and test",
      "text": "Split the rows into three sets with different jobs. Train rows fit the model.",
      "code": "for name in [\"train\", \"validation\", \"test\"]:\n    print(name, rows[name], roles[name])",
      "line": "Split the rows into three sets with different jobs"
    },
    "lesson": {
      "lead": "Split the rows into three sets with different jobs. Train rows fit the model. Validation rows choose the setting. Test rows check the chosen setting once at the end. A setting search must not use test rows for the choice.",
      "steps": [
        "Store rows = {\"train\": 12, \"validation\": 4, \"test\": 4} and a fixed roles dict.",
        "Loop over the names train, validation and test in that order.",
        "Print the name, row count and role for each set."
      ],
      "code": "rows = {\"train\": 12, \"validation\": 4, \"test\": 4}\nroles = {\"train\": \"fit the model\", \"validation\": \"choose the setting\", \"test\": \"check once\"}\nfor name in [\"train\", \"validation\", \"test\"]:\n    print(name, rows[name], roles[name])",
      "tip": "Train rows fit the model, validation rows choose the setting, and test rows check the final choice once. The three jobs must stay separate, or the scores stop being honest.",
      "output": "train 12 fit the model\nvalidation 4 choose the setting\ntest 4 check once\n"
    },
    "task": "Use {{v:probe}} = { {{s:\"train\"}}: {{n:24}}, {{s:\"validation\"}}: {{n:6}}, {{s:\"test\"}}: {{n:6}} } and {{v:roles}} = { {{s:\"train\"}}: {{s:\"fit the model\"}}, {{s:\"validation\"}}: {{s:\"choose the setting\"}}, {{s:\"test\"}}: {{s:\"check once\"}} }. Loop over train, validation and test in that order and print each name with its row count and role. Then print whether test was used before choosing: {{out:train 24 fit the model\\nvalidation 6 choose the setting\\ntest 6 check once\\ntest used before choosing: false}}",
    "expected": "train 24 fit the model\nvalidation 6 choose the setting\ntest 6 check once\ntest used before choosing: false",
    "hint": "Loop for name in [\"train\", \"validation\", \"test\"] and print name, probe[name], roles[name]. Then print False for test used before choosing.",
    "require": {
      "re": /for\s+name\s+in\s+\[[\s\S]*probe\s*\[\s*name\s*\][\s\S]*roles\s*\[\s*name\s*\][\s\S]*print/,
      "message": "Print the three data sets with their row counts and jobs, then print that test was not used to choose."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "report best setting",
    "ref": {
      "title": "setting and score together",
      "text": "A result is a setting and a score together. Pick the best k on validation with the smaller-k tie rule, then print k and its rounded score.",
      "code": "for k in sorted(validation_scores):\n    if validation_scores[k] > best_score:\n        best_score = validation_scores[k]\n        best_k = k\nprint(round(best_score, 2))",
      "line": "A result is a setting and a score together"
    },
    "lesson": {
      "lead": "A result is a setting and a score together. Pick the best k on validation with the smaller-k tie rule, then print k and its rounded score. A percent line helps a reader see the size of the score.",
      "steps": [
        "Store validation_scores = {1: 0.60, 2: 0.66, 3: 0.74, 4: 0.80, 5: 0.80, 6: 0.76}.",
        "Start best_k = min(validation_scores) and best_score = validation_scores[best_k]. Walk sorted keys and update only on a strict greater-than check.",
        "Print the best k, the score rounded to 2 decimals and the percent rounded to 1 decimal."
      ],
      "code": "validation_scores = {1: 0.60, 2: 0.66, 3: 0.74, 4: 0.80, 5: 0.80, 6: 0.76}\nbest_k = min(validation_scores)\nbest_score = validation_scores[best_k]\nfor k in sorted(validation_scores):\n    if validation_scores[k] > best_score:\n        best_score = validation_scores[k]\n        best_k = k\nprint(\"best k:\", best_k)\nprint(\"score:\", round(best_score, 2))\nprint(\"percent:\", round(best_score * 100, 1))",
      "tip": "Settings 4 and 5 tie at 0.80, so the smaller k = 4 wins. The report prints k = 4, score 0.8 and percent 80.0. The setting and score belong in the same report line.",
      "output": "best k: 4\nscore: 0.8\npercent: 80.0\n"
    },
    "task": "Use {{v:validation_scores}} = { {{n:1}}: {{n:0.56}}, {{n:2}}: {{n:0.66}}, {{n:3}}: {{n:0.72}}, {{n:4}}: {{n:0.72}}, {{n:5}}: {{n:0.61}}, {{n:6}}: {{n:0.58}} }. Start {{v:best_k}} = {{fn:min}}({{v:validation_scores}}) and {{v:best_score}} = {{v:validation_scores}}[{{v:best_k}}]. Walk the sorted keys and update both only when a score is strictly greater than {{v:best_score}}. Print the best setting, the score rounded to {{n:2}} places and the percentage rounded to {{n:1}} place: {{out:best k: 3\\nscore: 0.72\\npercent: 72.0}}",
    "expected": "best k: 3\nscore: 0.72\npercent: 72.0",
    "hint": "Update on validation_scores[k] > best_score so the first setting on a tie stays. Print round(best_score, 2) and round(best_score * 100, 1).",
    "require": {
      "re": /for\s+k\s+in\s+sorted\s*\(\s*validation_scores\s*\)[\s\S]*if\s+validation_scores\s*\[\s*k\s*\]\s*>\s*best_score[\s\S]*round\s*\(\s*best_score\s*\*\s*100\s*,\s*1\s*\)/,
      "message": "Choose the best validation setting with the smaller-k tie rule and print the setting, rounded score and percentage."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "keep test locked",
    "ref": {
      "title": "test comes last",
      "text": "Follow a fixed order: fit on train, choose on validation, lock the setting, then check test once. After you see the test score, do not go back and change the setting with that score.",
      "code": "steps = [\"fit on train\", \"choose on validation\", \"lock the setting\", \"check test once\"]\nfor my_dial, step in enumerate(steps, start=1):\n    print(my_dial, step)",
      "line": "Follow a fixed order: fit on train, choose on validation, lock the setting, then check test once"
    },
    "lesson": {
      "lead": "Follow a fixed order: fit on train, choose on validation, lock the setting, then check test once. After you see the test score, do not go back and change the setting with that score. That keeps the test check honest.",
      "steps": [
        "Store steps = [\"fit on train\", \"choose on validation\", \"lock the setting\", \"check test once\"].",
        "Print each step with its number using enumerate(steps, start=1).",
        "Print that test is used to choose: False."
      ],
      "code": "steps = [\"fit on train\", \"choose on validation\", \"lock the setting\", \"check test once\"]\nfor my_knob, step in enumerate(steps, start=1):\n    print(my_knob, step)\nprint(\"test used to choose:\", False)",
      "tip": "The four steps run in order. The setting is locked before the test rows are scored, so the test score cannot call a new search. The test set stays a fair final check.",
      "output": "1 fit on train\n2 choose on validation\n3 lock the setting\n4 check test once\ntest used to choose: False\n"
    },
    "task": "Use {{v:steps}} = [{{s:\"fit on train rows\"}}, {{s:\"choose on validation rows\"}}, {{s:\"lock the chosen setting\"}}, {{s:\"check the test rows once\"}}]. Print each step with a number starting at {{n:1}} using {{fn:enumerate}}, then print whether test was used to choose: {{out:1 fit on train rows\\n2 choose on validation rows\\n3 lock the chosen setting\\n4 check the test rows once\\ntest used to choose: false}}",
    "expected": "1 fit on train rows\n2 choose on validation rows\n3 lock the chosen setting\n4 check the test rows once\ntest used to choose: false",
    "hint": "Loop for i, step in enumerate(steps, start=1) and print i, step. Then print False for test used to choose.",
    "require": {
      "re": /enumerate\s*\(\s*steps\s*,\s*start\s*=\s*1\s*\)[\s\S]*print/,
      "message": "Print the four tuning steps in order with numbers, then state that test was not used to choose."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "your test set check",
    "intro": "No new words. Pick your own validation and test scores, choose on validation and check test once.",
    "task": "Pick your own validation score table {{v:validation_scores}} and your own test score table {{v:test_scores}} for the same whole-number settings. Start {{v:best_k}} at the smallest validation key and {{v:best_score}} at its validation score. Walk the sorted validation keys and update both only when a validation score is strictly greater than {{v:best_score}}. Print the chosen validation setting, its validation score, its test score, whether test was used for choosing (always false), and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bvalidation_scores\s*=\s*\{)(?=[\s\S]*\btest_scores\s*=\s*\{)(?=[\s\S]*sorted\s*\(\s*validation_scores\s*\))(?=[\s\S]*validation_scores\s*\[[^\]]+\]\s*>\s*best_score)(?=[\s\S]*test_scores\s*\[\s*best_k\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Pick the best setting from sorted validation keys with a strict update, check its test score once and print the report."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "train and validation gap",
    "ref": {
      "title": "train scores look higher",
      "text": "Training scores often look higher than validation scores. The model has seen the training rows.",
      "code": "print(\"best on train:\", best_train, train_scores[best_train])\nprint(\"best on validation:\", best_val, validation_scores[best_val])\nprint(\"gap at k=1:\", round(train_scores[1] - validation_scores[1], 2))",
      "line": "Training scores often look higher than validation scores"
    },
    "lesson": {
      "lead": "Training scores often look higher than validation scores. The model has seen the training rows. Compare the best setting on each set and the gap at the same setting. Choose on validation, not on the rosy training score.",
      "steps": [
        "Store fixed train_scores and validation_scores dicts.",
        "Find best_train = max(train_scores, key=train_scores.get) and best_val = max(validation_scores, key=validation_scores.get).",
        "Print both best settings with scores, whether the picks differ and the gap at k = 1."
      ],
      "code": "train_scores = {1: 0.92, 2: 0.86, 3: 0.80}\nvalidation_scores = {1: 0.58, 2: 0.66, 3: 0.74}\nbest_train = max(train_scores, key=train_scores.get)\nbest_val = max(validation_scores, key=validation_scores.get)\nprint(\"best on train:\", best_train, train_scores[best_train])\nprint(\"best on validation:\", best_val, validation_scores[best_val])\nprint(\"picks differ:\", best_train != best_val)\nprint(\"gap at k=1:\", round(train_scores[1] - validation_scores[1], 2))",
      "tip": "Training picks k = 1 at 0.92, while validation picks k = 3 at 0.74. The gap at k = 1 is 0.34. The training score is higher because those rows were learned, so validation gives the better choice.",
      "output": "best on train: 1 0.92\nbest on validation: 3 0.74\npicks differ: True\ngap at k=1: 0.34\n"
    },
    "task": "Use {{v:train_scores}} = { {{n:1}}: {{n:0.90}}, {{n:2}}: {{n:0.84}}, {{n:3}}: {{n:0.79}}, {{n:4}}: {{n:0.72}} } and {{v:validation_scores}} = { {{n:1}}: {{n:0.55}}, {{n:2}}: {{n:0.62}}, {{n:3}}: {{n:0.70}}, {{n:4}}: {{n:0.68}} }. Find the best setting in each dict with {{fn:max}} and its key. Print the best training setting with its score, the best validation setting with its score, whether the picks differ and the gap at {{v:attempt}} = {{n:1}} rounded to {{n:2}} places: {{out:best on train: 1 0.9\\nbest on validation: 3 0.7\\npicks differ: true\\ngap at k=1: 0.35}}",
    "expected": "best on train: 1 0.9\nbest on validation: 3 0.7\npicks differ: true\ngap at k=1: 0.35",
    "hint": "Use max(train_scores, key=train_scores.get) and the same for validation. The gap is round(train_scores[1] - validation_scores[1], 2).",
    "require": {
      "re": /max\s*\(\s*train_scores\s*,\s*key\s*=\s*train_scores\.get\s*\)[\s\S]*max\s*\(\s*validation_scores\s*,\s*key\s*=\s*validation_scores\.get\s*\)[\s\S]*print/,
      "message": "Compare the best setting on training and validation rows and print both picks and the gap at attempt = 1."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "bar chart score per k",
    "ref": {
      "title": "bars for every setting",
      "text": "A bar chart shows the score for each k side by side. Use a bright colour for the best k and a softer colour for the rest.",
      "code": "ax.bar([str(k) for k in ks], vals, color=colors)\nax.set_xlabel(\"Setting k\")\nax.set_ylabel(\"Score\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "line": "A bar chart shows the score for each k side by side"
    },
    "lesson": {
      "lead": "A bar chart shows the score for each k side by side. Use a bright colour for the best k and a softer colour for the rest. Label both axes, save the figure to a memory buffer and close it. Never call plt.show().",
      "steps": [
        "Store fixed scores for k = 1 to 9, build ks = sorted(scores) and vals = [scores[k] for k in ks].",
        "Find best_k, make colors with a list comprehension that highlights best_k, and draw ax.bar([str(k) for k in ks], vals, color=colors).",
        "Add title \"Score by k\", x label \"Setting k\", y label \"Score\". Save to buf, close the figure and print best_k and the saved receipt."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\nscores = {1: 0.58, 2: 0.66, 3: 0.72, 4: 0.78, 5: 0.84, 6: 0.80, 7: 0.76, 8: 0.70, 9: 0.64}\nks = sorted(scores)\nvals = [scores[k] for k in ks]\nbest_k = max(ks, key=lambda k: scores[k])\ncolors = [\"#f6ac3c\" if k == best_k else \"#7fb3d5\" for k in ks]\nfig, ax = plt.subplots(figsize=(5.5, 4))\nax.bar([str(k) for k in ks], vals, color=colors)\nax.set_title(\"Score by k\")\nax.set_xlabel(\"Setting k\")\nax.set_ylabel(\"Score\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"best k:\", best_k)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The tallest bar is k = 5 at 0.84, shown in amber. The other k values are softer indigo bars. The axes are labelled and the figure is saved in memory and closed, ready for the project chart.",
      "output": "best k: 5\nsaved in memory: True\n"
    },
    "task": "Use {{v:scores}} = { {{n:1}}: {{n:0.54}}, {{n:2}}: {{n:0.61}}, {{n:3}}: {{n:0.68}}, {{n:4}}: {{n:0.75}}, {{n:5}}: {{n:0.82}}, {{n:6}}: {{n:0.80}}, {{n:7}}: {{n:0.76}}, {{n:8}}: {{n:0.71}} }. Build sorted {{v:ks}}, matching {{v:sweep}}, the best setting and a colour list that highlights the best setting. Draw a bar chart with string setting labels, the title {{s:\"Score by k\"}}, an x label {{s:\"Setting k\"}} and a y label {{s:\"Score\"}}. Save it to a memory buffer, close the figure, and print the best setting and whether the buffer has bytes: {{out:best k: 5\\nsaved in memory: true}}",
    "expected": "best k: 5\nsaved in memory: true",
    "hint": "Use colors = [\"#f6ac3c\" if k == best_k else \"#7fb3d5\" for k in ks] and ax.bar([str(k) for k in ks], sweep, color=colors). Finish with fig.savefig(buf, format=\"png\") and plt.close(fig).",
    "require": {
      "re": /ax\.bar\s*\([\s\S]*set_title[\s\S]*savefig\s*\(\s*buf\s*,\s*format\s*=\s*"png"\s*\)[\s\S]*plt\.close\s*\(\s*fig\s*\)[\s\S]*print/,
      "message": "Draw a bar chart of score per setting with the best bar highlighted, save it to a buffer, close it and print the receipt."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "round your own score",
    "ref": {
      "title": "round the score before print",
      "text": "A score such as 17 / 20 is clean, but other fractions give long decimals. Round the score to 2 decimals and a percent to 1 decimal before printing.",
      "code": "print(\"correct:\", correct, \"of\", total)\nprint(\"score:\", round(score, 2))\nprint(\"percent:\", round(score * 100, 1))",
      "line": "A score such as 17 / 20 is clean, but other fractions give long decimals"
    },
    "lesson": {
      "lead": "A score such as 17 / 20 is clean, but other fractions give long decimals. Round the score to 2 decimals and a percent to 1 decimal before printing. Short numbers keep a report easy to read.",
      "steps": [
        "Use correct = 16, total = 20 and score = correct / total.",
        "Print the correct count and total on one line.",
        "Print the score rounded to 2 decimals and the percent rounded to 1 decimal."
      ],
      "code": "correct = 16\ntotal = 20\nscore = correct / total\nprint(\"correct:\", correct, \"of\", total)\nprint(\"score:\", round(score, 2))\nprint(\"percent:\", round(score * 100, 1))",
      "tip": "16 of 20 gives 0.8, which prints as 0.8 with round(score, 2). The percent line prints 80.0. Rounding before print keeps the report lines stable and short.",
      "output": "correct: 16 of 20\nscore: 0.8\npercent: 80.0\n"
    },
    "task": "Pick your own whole number {{v:correct}} and a larger whole number {{v:total}}. Compute {{v:score}} = {{v:correct}} / {{v:total}}. Print the counts, the score rounded to {{n:2}} places, the percentage rounded to {{n:1}} place, and one short sentence about your result.",
    "expected": "",
    "hint": "Set correct and total to your own numbers, compute score = correct / total, then print round(score, 2) and round(score * 100, 1).",
    "intro": "Choose your own correct count and total, then print the rounded score and percent.",
    "open": true
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "write your own split note",
    "ref": {
      "title": "write a plain note",
      "text": "A short note in plain words compares two searches. State the setting and score each search picked, then say why the small result is not enough.",
      "code": "note = \"train picked k=5 at 0.80; 5 test rows picked k=1 at 1.00; 5 rows are too few to choose.\"\nprint(\"note:\", note)",
      "line": "A short note in plain words compares two searches"
    },
    "lesson": {
      "lead": "A short note in plain words compares two searches. State the setting and score each search picked, then say why the small result is not enough. No symbols or markdown are needed in the note text.",
      "steps": [
        "Use train_best = 5, train_score = 0.80, test_best = 1 and test_score = 1.00.",
        "Build note with the fixed sentence that compares both results and names the 5-row limit.",
        "Print the train line, the test-only line and the note."
      ],
      "code": "train_best = 5\ntrain_score = 0.80\ntest_best = 1\ntest_score = 1.00\nnote = \"train picked k=5 at 0.80; 5 test rows picked k=1 at 1.00; 5 rows are too few to choose.\"\nprint(\"train:\", train_best, train_score)\nprint(\"test only:\", test_best, test_score)\nprint(\"note:\", note)",
      "tip": "The note names both picks and warns that 5 rows are too few to choose. It gives a reader the difference in one line: training chose k = 5 at 0.80, while 5 test rows chose k = 1 at 1.00.",
      "output": "train: 5 0.8\ntest only: 1 1.0\nnote: train picked k=5 at 0.80; 5 test rows picked k=1 at 1.00; 5 rows are too few to choose.\n"
    },
    "task": "Pick your own training best setting {{v:train_best}} and score {{v:train_score}}, and your own test-only best setting {{v:test_best}} and score {{v:test_score}}. Write a short note that names both settings and both scores and says why a small test set is weak proof. Print the training line, the test line and your note.",
    "expected": "",
    "hint": "Choose four values, build a note with an f-string, then print the training line, the test line and the note.",
    "intro": "Pick training and test scores, then write your own note about a small test set.",
    "open": true
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "same range both searches",
    "ref": {
      "title": "range 1 to 11",
      "text": "Use list(range(1, 12)) for k = 1 to 11. range stops before its second number, so 12 is not included and 11 is.",
      "code": "ks = list(range(1, 12))\nprint(\"count:\", len(ks))\nprint(\"has 11:\", 11 in ks)",
      "line": "Use list(range(1, 12)) for k = 1 to 11"
    },
    "lesson": {
      "lead": "Use list(range(1, 12)) for k = 1 to 11. range stops before its second number, so 12 is not included and 11 is. Every search must use the same candidate range so the best settings can be compared fairly.",
      "steps": [
        "Set ks = list(range(1, 12)).",
        "Print the first value ks[0], the last value ks[-1] and len(ks).",
        "Print whether 11 is in ks."
      ],
      "code": "ks = list(range(1, 12))\nprint(\"first:\", ks[0])\nprint(\"last:\", ks[-1])\nprint(\"count:\", len(ks))\nprint(\"has 11:\", 11 in ks)",
      "tip": "range(1, 12) gives 1 to 11, so the list has 11 values. The last value is 11 and 11 in ks is True. The same list is ready for both the 20-row search and the 5-row test search.",
      "output": "first: 1\nlast: 11\ncount: 11\nhas 11: True\n"
    },
    "task": "Set {{v:size}} to {{n:12}} and set {{v:ks}} = list(range({{n:1}}, {{v:size}} + {{n:1}})). Print the first value, the last value, the count and whether {{n:12}} is in the list:\n{{out:first: 1\nlast: 12\ncount: 12\nhas 12: true}}",
    "expected": "first: 1\nlast: 12\ncount: 12\nhas 12: true",
    "hint": "Set size = 12 and ks = list(range(1, size + 1)). Print ks[0], ks[-1], len(ks) and 12 in ks.",
    "require": {
      "re": /size\s*=\s*12[\s\S]*list\s*\(\s*range\s*\(\s*1\s*,\s*size \+ 1\s*\)\s*\)[\s\S]*print/,
      "message": "Build the k range from 1 to 12 and print its first value, last value, count and whether 12 is present."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "your score report",
    "intro": "No new words. Pick your own score table, search it and print a short rounded report.",
    "task": "Pick your own score table {{v:scores}} with at least five whole-number settings. Start {{v:best_k}} at the smallest key and {{v:best_score}} at its score. Walk the sorted keys and update both only when a score is strictly greater than {{v:best_score}}. Set {{v:ks}} = {{fn:list}}({{fn:range}}({{fn:min}}(scores), {{fn:max}}(scores) + {{n:1}})). Print the best setting, its score rounded to {{n:2}} places, its percentage rounded to {{n:1}} place, whether every key shares the same range, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*for\s+k\s+in\s+sorted\s*\(\s*scores\s*\))(?=[\s\S]*>\s*best_score)(?=[\s\S]*list\s*\(\s*range\s*\()(?=[\s\S]*all\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Search sorted keys with a strict update, build the range with list(range(...)), check all keys and print the rounded report."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project rows and score",
    "ref": {
      "title": "twenty rows and score(k)",
      "text": "The project has 20 hard-coded rows. Each row has one number x and a label, low or high.",
      "code": "def score(k):\n    correct = 0\n    for i in range(len(rows)):\n        train = [my_option for my_choice, my_option in enumerate(rows) if my_choice != i]\n        if predict(train, rows[i][\"x\"], k) == rows[i][\"label\"]:\n            correct += 1\n    return correct / len(rows)",
      "line": "The project has 20 hard-coded rows"
    },
    "lesson": {
      "lead": "The project has 20 hard-coded rows. Each row has one number x and a label, low or high. Leaves-one-out scoring for a setting k hides row i, predicts row i from the other 19 rows with the k nearest neighbours, and returns the fraction correct.",
      "steps": [
        "Store the 20 project rows with x from 1 to 20 and low or high labels.",
        "Write predict(train, x, k) with a majority vote, then score(k) using leave-one-out on the 20 rows.",
        "Print the row count, the low row count, score(1) and score(5)."
      ],
      "code": "rows = [\n    {\"x\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"label\": \"low\"},\n    {\"x\": 3, \"label\": \"low\"},\n    {\"x\": 4, \"label\": \"low\"},\n    {\"x\": 5, \"label\": \"high\"},\n    {\"x\": 6, \"label\": \"low\"},\n    {\"x\": 7, \"label\": \"low\"},\n    {\"x\": 8, \"label\": \"high\"},\n    {\"x\": 9, \"label\": \"low\"},\n    {\"x\": 10, \"label\": \"low\"},\n    {\"x\": 11, \"label\": \"high\"},\n    {\"x\": 12, \"label\": \"high\"},\n    {\"x\": 13, \"label\": \"high\"},\n    {\"x\": 14, \"label\": \"high\"},\n    {\"x\": 15, \"label\": \"low\"},\n    {\"x\": 16, \"label\": \"high\"},\n    {\"x\": 17, \"label\": \"high\"},\n    {\"x\": 18, \"label\": \"high\"},\n    {\"x\": 19, \"label\": \"high\"},\n    {\"x\": 20, \"label\": \"high\"}\n]\n\ndef predict(train, x, k):\n    ordered = sorted(train, key=lambda my_handle: abs(my_handle[\"x\"] - x))[:k]\n    my_slider = {}\n    for my_handle in ordered:\n        label = my_handle[\"label\"]\n        my_slider[label] = my_slider.get(label, 0) + 1\n    my_gauge = max(my_slider.values())\n    for my_handle in ordered:\n        if my_slider[my_handle[\"label\"]] == my_gauge:\n            return my_handle[\"label\"]\n\ndef score(k):\n    correct = 0\n    for i in range(len(rows)):\n        train = [my_handle for my_setting, my_handle in enumerate(rows) if my_setting != i]\n        if predict(train, rows[i][\"x\"], k) == rows[i][\"label\"]:\n            correct += 1\n    return correct / len(rows)\nprint(\"rows:\", len(rows))\nprint(\"low rows:\", sum(1 for my_handle in rows if my_handle[\"label\"] == \"low\"))\nprint(\"score k=1:\", score(1))\nprint(\"score k=5:\", score(5))",
      "tip": "There are 20 rows: 9 low and 11 high. Leave-one-out score is 0.65 at k = 1 and 0.8 at k = 5. Every row gets a fair prediction from the other 19 rows, and the score function returns one number for one k.",
      "output": "rows: 20\nlow rows: 9\nscore k=1: 0.65\nscore k=5: 0.8\n"
    },
    "task": "Store {{n:20}} rows with {{v:scan}} from {{n:1}} to {{n:20}}. Label {{v:scan}} = {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:6}}, {{n:7}}, {{n:9}}, {{n:10}} and {{n:15}} as {{s:\"low\"}}, and all other rows as {{s:\"high\"}}. Write {{fn:predict}} using {{v:loop}} nearest rows with a majority vote, and {{fn:score}} using leave-one-out scoring over all rows. Print the row count, the low-row count, the score for {{v:loop}} = {{n:1}} and the score for {{v:loop}} = {{n:5}}: {{out:rows: 20\\nlow rows: 9\\nscore k=1: 0.65\\nscore k=5: 0.8}}",
    "expected": "rows: 20\nlow rows: 9\nscore k=1: 0.65\nscore k=5: 0.8",
    "hint": "In score(loop), build train as [r for j, r in enumerate(rows) if j != i] and return correct / len(rows). Print score(1) and score(5).",
    "require": {
      "re": /def\s+predict\s*\([\s\S]*def\s+score\s*\([\s\S]*enumerate\s*\(\s*rows\s*\)[\s\S]*return\s+correct\s*\/\s*len\s*\(\s*rows\s*\)[\s\S]*print/,
      "message": "Store the twenty project rows and write predict() and leave-one-out score(loop), then print the row counts and two scores."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project two searches",
    "ref": {
      "title": "train search and test search",
      "text": "Search k = 1 to 11 on the 20 rows with score(k), then run the same search on the 5 test rows with test_score(k). The train search picks k = 5 at 0.80. The 5 test rows alone pick k = 1 at 1.00. Write a short note to explain the difference.",
      "code": "best_train_k = max(range(1, 12), key=score)\nbest_test_k = max(range(1, 12), key=test_score)\nprint(\"best train k:\", best_train_k, \"score:\", score(best_train_k))\nprint(\"best test-only k:\", best_test_k, \"score:\", test_score(best_test_k))",
      "line": "Search k = 1 to 11 on the 20 rows with score(k), then run the same search on the 5 test rows with test_score(k)"
    },
    "lesson": {
      "lead": "Search k = 1 to 11 on the 20 rows with score(k), then run the same search on the 5 test rows with test_score(k). The train search picks k = 5 at 0.80. The 5 test rows alone pick k = 1 at 1.00. Write a short note to explain the difference.",
      "steps": [
        "Store the 20 rows and the 5 test rows. Write predict, score(k) with leave-one-out and test_score(k) against the 20 train rows.",
        "Set best_train_k = max(range(1, 12), key=score) and best_test_k = max(range(1, 12), key=test_score).",
        "Print the best train k with its score, the best test-only k with its score and the fixed note line."
      ],
      "code": "rows = [\n    {\"x\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"label\": \"low\"},\n    {\"x\": 3, \"label\": \"low\"},\n    {\"x\": 4, \"label\": \"low\"},\n    {\"x\": 5, \"label\": \"high\"},\n    {\"x\": 6, \"label\": \"low\"},\n    {\"x\": 7, \"label\": \"low\"},\n    {\"x\": 8, \"label\": \"high\"},\n    {\"x\": 9, \"label\": \"low\"},\n    {\"x\": 10, \"label\": \"low\"},\n    {\"x\": 11, \"label\": \"high\"},\n    {\"x\": 12, \"label\": \"high\"},\n    {\"x\": 13, \"label\": \"high\"},\n    {\"x\": 14, \"label\": \"high\"},\n    {\"x\": 15, \"label\": \"low\"},\n    {\"x\": 16, \"label\": \"high\"},\n    {\"x\": 17, \"label\": \"high\"},\n    {\"x\": 18, \"label\": \"high\"},\n    {\"x\": 19, \"label\": \"high\"},\n    {\"x\": 20, \"label\": \"high\"}\n]\ntest = [\n    {\"x\": 4.5, \"label\": \"low\"},\n    {\"x\": 5.5, \"label\": \"high\"},\n    {\"x\": 8.5, \"label\": \"high\"},\n    {\"x\": 11.5, \"label\": \"high\"},\n    {\"x\": 15.5, \"label\": \"low\"}\n]\ndef predict(train, x, k):\n    ordered = sorted(train, key=lambda my_pick: abs(my_pick[\"x\"] - x))[:k]\n    my_trial = {}\n    for my_pick in ordered:\n        label = my_pick[\"label\"]\n        my_trial[label] = my_trial.get(label, 0) + 1\n    my_probe = max(my_trial.values())\n    for my_pick in ordered:\n        if my_trial[my_pick[\"label\"]] == my_probe:\n            return my_pick[\"label\"]\n\ndef score(k):\n    correct = 0\n    for my_attempt in range(len(rows)):\n        train = [my_pick for my_sweep, my_pick in enumerate(rows) if my_sweep != my_attempt]\n        if predict(train, rows[my_attempt][\"x\"], k) == rows[my_attempt][\"label\"]:\n            correct += 1\n    return correct / len(rows)\n\ndef test_score(k):\n    correct = 0\n    for my_pick in test:\n        if predict(rows, my_pick[\"x\"], k) == my_pick[\"label\"]:\n            correct += 1\n    return correct / len(test)\nbest_train_k = max(range(1, 12), key=score)\nbest_test_k = max(range(1, 12), key=test_score)\nprint(\"best train k:\", best_train_k, \"score:\", score(best_train_k))\nprint(\"best test-only k:\", best_test_k, \"score:\", test_score(best_test_k))\nprint(\"note: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.\")",
      "tip": "The 20-row search picks k = 5 at 0.80. The 5 test rows alone pick k = 1 at 1.00. The note says why: 5 test rows are too few to choose a setting, and searching on them makes the best score look too good.",
      "output": "best train k: 5 score: 0.8\nbest test-only k: 1 score: 1.0\nnote: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.\n"
    },
    "task": "Use {{n:20}} training rows with {{v:x}} from {{n:1}} to {{n:20}}: labels {{s:\"low\"}} at {{v:x}} = {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:6}}, {{n:7}}, {{n:9}}, {{n:10}} and {{n:15}}, and labels {{s:\"high\"}} at the rest. Use {{n:5}} test rows: {{v:x}} = {{n:4.5}} with {{s:\"low\"}}, {{n:5.5}} with {{s:\"high\"}}, {{n:8.5}} with {{s:\"high\"}}, {{n:11.5}} with {{s:\"high\"}} and {{n:15.5}} with {{s:\"low\"}}. Write {{fn:predict}}, leave-one-out {{fn:score}} and {{fn:test_score}}. Search {{v:k}} values from {{n:1}} to {{n:11}} inclusive with {{fn:max}} for each search. Print the best training setting with its score, the best test-only setting with its score, and the note line shown: {{out:best train k: 5 score: 0.8\\nbest test-only k: 1 score: 1.0\\nnote: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.}}",
    "expected": "best train k: 5 score: 0.8\nbest test-only k: 1 score: 1.0\nnote: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.",
    "hint": "test_score(k) predicts each test row with predict(rows, r[\"x\"], k). Use range(1, 12) for both searches and print the fixed note sentence.",
    "require": {
      "re": /def\s+predict\s*\([\s\S]*def\s+score\s*\([\s\S]*def\s+test_score\s*\([\s\S]*range\s*\(\s*1\s*,\s*12\s*\)[\s\S]*print/,
      "message": "Search k = 1 to 11 on the twenty project rows and on the five test rows only, then print both best settings and a short note."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project chart and report",
    "ref": {
      "title": "chart score per k",
      "text": "Finish the project with one bar chart of score per k for k = 1 to 11. Highlight the best k bar, label both axes, save to a memory buffer and close the figure.",
      "code": "ax.bar([str(k) for k in ks], [train_scores[k] for k in ks], color=colors)\nax.set_title(\"Score by k on 20 rows\")\nax.set_xlabel(\"Setting k\")\nax.set_ylabel(\"Score\")\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "line": "Finish the project with one bar chart of score per k for k = 1 to 11"
    },
    "lesson": {
      "lead": "Finish the project with one bar chart of score per k for k = 1 to 11. Highlight the best k bar, label both axes, save to a memory buffer and close the figure. Print the train best, the test-only best, the short note and the saved receipt.",
      "steps": [
        "Store the 20 rows and 5 test rows. Write predict, score(k), test_score(k) and the k list list(range(1, 12)).",
        "Build train_scores = {k: score(k) for k in ks}, find best_train_k and best_test_k, and make colors that highlight the best training k.",
        "Draw ax.bar([str(k) for k in ks], [train_scores[k] for k in ks], color=colors), add title \"Score by k on 20 rows\", x label \"Setting k\" and y label \"Score\". Save to buf, close the figure, then print the best train line, best test-only line, note line and saved receipt."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\nrows = [\n    {\"x\": 1, \"label\": \"low\"},\n    {\"x\": 2, \"label\": \"low\"},\n    {\"x\": 3, \"label\": \"low\"},\n    {\"x\": 4, \"label\": \"low\"},\n    {\"x\": 5, \"label\": \"high\"},\n    {\"x\": 6, \"label\": \"low\"},\n    {\"x\": 7, \"label\": \"low\"},\n    {\"x\": 8, \"label\": \"high\"},\n    {\"x\": 9, \"label\": \"low\"},\n    {\"x\": 10, \"label\": \"low\"},\n    {\"x\": 11, \"label\": \"high\"},\n    {\"x\": 12, \"label\": \"high\"},\n    {\"x\": 13, \"label\": \"high\"},\n    {\"x\": 14, \"label\": \"high\"},\n    {\"x\": 15, \"label\": \"low\"},\n    {\"x\": 16, \"label\": \"high\"},\n    {\"x\": 17, \"label\": \"high\"},\n    {\"x\": 18, \"label\": \"high\"},\n    {\"x\": 19, \"label\": \"high\"},\n    {\"x\": 20, \"label\": \"high\"}\n]\ntest = [\n    {\"x\": 4.5, \"label\": \"low\"},\n    {\"x\": 5.5, \"label\": \"high\"},\n    {\"x\": 8.5, \"label\": \"high\"},\n    {\"x\": 11.5, \"label\": \"high\"},\n    {\"x\": 15.5, \"label\": \"low\"}\n]\ndef predict(train, x, k):\n    ordered = sorted(train, key=lambda my_loop: abs(my_loop[\"x\"] - x))[:k]\n    my_cycle = {}\n    for my_loop in ordered:\n        label = my_loop[\"label\"]\n        my_cycle[label] = my_cycle.get(label, 0) + 1\n    my_step = max(my_cycle.values())\n    for my_loop in ordered:\n        if my_cycle[my_loop[\"label\"]] == my_step:\n            return my_loop[\"label\"]\n\ndef score(k):\n    correct = 0\n    for my_stride in range(len(rows)):\n        train = [my_loop for my_move, my_loop in enumerate(rows) if my_move != my_stride]\n        if predict(train, rows[my_stride][\"x\"], k) == rows[my_stride][\"label\"]:\n            correct += 1\n    return correct / len(rows)\n\ndef test_score(k):\n    correct = 0\n    for my_loop in test:\n        if predict(rows, my_loop[\"x\"], k) == my_loop[\"label\"]:\n            correct += 1\n    return correct / len(test)\nks = list(range(1, 12))\ntrain_scores = {k: score(k) for k in ks}\nbest_train_k = max(ks, key=lambda k: train_scores[k])\ncolors = [\"#f6ac3c\" if k == best_train_k else \"#7fb3d5\" for k in ks]\nfig, ax = plt.subplots(figsize=(5.5, 4))\nax.bar([str(k) for k in ks], [train_scores[k] for k in ks], color=colors)\nax.set_title(\"Score by k on 20 rows\")\nax.set_xlabel(\"Setting k\")\nax.set_ylabel(\"Score\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nbest_test_k = max(ks, key=test_score)\nprint(\"best train k:\", best_train_k, \"score:\", train_scores[best_train_k])\nprint(\"best test-only k:\", best_test_k, \"score:\", test_score(best_test_k))\nprint(\"note: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.\")\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The chart has 11 bars for k = 1 to 11, with k = 5 highlighted in amber. The train report line shows best train k 5 score 0.8. The test-only line shows best test-only k 1 score 1.0. The note explains the difference, and the saved receipt is True.",
      "output": "best train k: 5 score: 0.8\nbest test-only k: 1 score: 1.0\nnote: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.\nsaved in memory: True\n"
    },
    "task": "Use {{n:20}} training rows with {{v:x}} from {{n:1}} to {{n:20}}: labels {{s:\"low\"}} at {{v:x}} = {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:6}}, {{n:7}}, {{n:9}}, {{n:10}} and {{n:15}}, and labels {{s:\"high\"}} at the rest. Use {{n:5}} test rows: {{v:x}} = {{n:4.5}} with {{s:\"low\"}}, {{n:5.5}} with {{s:\"high\"}}, {{n:8.5}} with {{s:\"high\"}}, {{n:11.5}} with {{s:\"high\"}} and {{n:15.5}} with {{s:\"low\"}}. Write {{fn:predict}}, leave-one-out {{fn:score}} and {{fn:test_score}}. Build {{v:ks}} as the values from {{n:1}} to {{n:11}} inclusive and {{v:train_scores}} mapping each {{v:k}} to its score. Highlight the best training bar, draw a bar chart of training score per setting with the title {{s:\"Score by k on 20 rows\"}} and labelled axes, save it to a memory buffer and close the figure. Print the best training line, the best test-only line, the note line and whether the buffer has bytes: {{out:best train k: 5 score: 0.8\\nbest test-only k: 1 score: 1.0\\nnote: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.\\nsaved in memory: true}}",
    "expected": "best train k: 5 score: 0.8\nbest test-only k: 1 score: 1.0\nnote: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.\nsaved in memory: true",
    "hint": "Use colors = [\"#f6ac3c\" if k == best_train_k else \"#7fb3d5\" for k in ks], save with fig.savefig(buf, format=\"png\") and close with plt.close(fig). Print the note sentence with 0.80, 1.00 and 5 rows.",
    "require": {
      "re": /def\s+predict\s*\([\s\S]*def\s+score\s*\([\s\S]*def\s+test_score\s*\([\s\S]*train_scores\s*=[\s\S]*ax\.bar\s*\([\s\S]*set_title[\s\S]*savefig\s*\(\s*buf\s*,\s*format\s*=\s*"png"\s*\)[\s\S]*plt\.close\s*\(\s*fig\s*\)[\s\S]*print/,
      "message": "Run the full project search, save one labelled bar chart to a buffer, close it and print the four report lines."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "exit ticket: tuning",
    "intro": "Show the whole project in one script: 20 rows, score(step) for step = 1 to 11, the best train step with its score, the same search on 5 test rows only, a short note on the difference, and one bar chart of score per step. Save the chart silently, print only the three summary lines, then the closing sentence.",
    "steps": [
      "Store the 20 project rows and the 5 test rows. Import io and matplotlib.pyplot as plt.",
      "Write predict, leave-one-out score(k), test_score(k), and search with max(range(1, 12), key=...).",
      "Draw the bar chart of score per k with the best training bar highlighted, labelled axes, a buffer save and plt.close(fig). Do not print a saved line.",
      "Print the best train line, the best test-only line, the note line, then the closing sentence as the fourth line."
    ],
    "task": "Use {{n:20}} training rows with {{v:cycle}} from {{n:1}} to {{n:20}}: labels {{s:\"low\"}} at {{v:cycle}} = {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:6}}, {{n:7}}, {{n:9}}, {{n:10}} and {{n:15}}, and labels {{s:\"high\"}} at the rest. Use {{n:5}} test rows: {{v:cycle}} = {{n:4.5}} with {{s:\"low\"}}, {{n:5.5}} with {{s:\"high\"}}, {{n:8.5}} with {{s:\"high\"}}, {{n:11.5}} with {{s:\"high\"}} and {{n:15.5}} with {{s:\"low\"}}. Write {{fn:predict}}, leave-one-out {{fn:score}} and {{fn:test_score}}, search {{v:step}} from {{n:1}} to {{n:11}} for both searches, and build the training score dict. Draw a bar chart of training score per setting with the best bar highlighted and the title {{s:\"Score by k on 20 rows\"}}, save it to a memory buffer and close the figure without printing about the buffer. Print the best training line, the best test-only line, the note line, then the closing line shown: {{out:best train k: 5 score: 0.8\\nbest test-only k: 1 score: 1.0\\nnote: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.\\nwhat you built: a full tuning project with twenty rows, a score function, a train search, a test-only search, a plain note and one saved bar chart.}}",
    "expected": "best train k: 5 score: 0.8\nbest test-only k: 1 score: 1.0\nnote: train picked 5 at 0.80; 5 test rows picked 1 at 1.00; 5 rows are too few to choose.\nwhat you built: a full tuning project with twenty rows, a score function, a train search, a test-only search, a plain note and one saved bar chart.",
    "require": {
      "re": /def\s+predict\s*\([\s\S]*def\s+score\s*\([\s\S]*def\s+test_score\s*\([\s\S]*train_scores\s*=[\s\S]*ax\.bar\s*\([\s\S]*set_title[\s\S]*savefig\s*\(\s*buf\s*,\s*format\s*=\s*"png"\s*\)[\s\S]*plt\.close\s*\(\s*fig\s*\)[\s\S]*print/,
      "message": "Run the whole tuning project, save one bar chart silently, and print the two best settings, the note and the closing sentence."
    }
  }
];
