// Saving a Model for Later: a finished model is numbers and a rule.
// A threshold dict, a predict function with no globals, key=value text
// lines in memory, hand-written version and trained date, a training
// function, two datasets, validation, column checks, label counts, model
// comparison, the caution with training-node count and test score, and a
// twelve-row project. 33 lessons, six challenges and the exit last.

export const SAVEDMODEL_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "training ends, model stays",
    "ref": {
      "title": "a model for tomorrow",
      "text": "Training ends, but the thing you made has to still work tomorrow. A finished model is just numbers and a rule.",
      "code": "print(\"training ends\")\nprint(\"the saved model must still work tomorrow\")\nprint(\"a model is numbers and a rule\")",
      "line": "Training ends, but the thing you made has to still work tomorrow"
    },
    "lesson": {
      "lead": "Training ends, but the thing you made has to still work tomorrow. A finished model is just numbers and a rule. If those numbers live only inside one run, the next run starts from nothing. Save the numbers and the rule in a form you can read again, then use them on new rows.",
      "steps": [
        "Use the eight fixed rows with date, count and label.",
        "Print the row count with len(rows).",
        "Print the three plain lines about training ending, working tomorrow, and numbers and a rule."
      ],
      "code": "rows = [\n    {\"date\": \"2026-03-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-03-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-03-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-03-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-03-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-03-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-03-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-03-08\", \"count\": 16, \"label\": 1}\n]\nprint(\"rows:\", len(rows))\nprint(\"training ends\")\nprint(\"the saved model must still work tomorrow\")\nprint(\"a model is numbers and a rule\")",
      "tip": "The eight rows are only the training data. The useful thing left after training is a small rule with its numbers. Saving that rule lets a later run predict new rows without training again.",
      "output": "rows: 8\ntraining ends\nthe saved model must still work tomorrow\na model is numbers and a rule\n"
    },
    "task": "Use these eight fixed bundle: {{{s:\"date\"}}: {{s:\"2026-04-01\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-02\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-03\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-04\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-05\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-06\"}}, {{s:\"count\"}}: {{n:26}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-07\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-08\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}. Print {{s:\"rows:\"}}, {{fn:len}}({{v:bundle}}); {{s:\"training ends\"}}; {{s:\"the saved model must still work tomorrow\"}}; and {{s:\"a model is numbers and a rule\"}}.\nShow these exact output lines:\n{{out:rows: 8\\ntraining ends\\nthe saved model must still work tomorrow\\na model is numbers and a rule}}",
    "expected": "rows: 8\ntraining ends\nthe saved model must still work tomorrow\na model is numbers and a rule",
    "hint": "The row count is 8. The three printed lines state the idea in plain words: training stops, the saved model stays, and the model is numbers plus a rule.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*bundle = \[)(?=[^]*print\("rows:", len\(bundle\)\))(?=[^]*print\("training ends"\))(?=[^]*print\("the saved model must still work tomorrow"\))(?=[^]*print\("a model is numbers and a rule"\))/,
      "message": "Print the training row count and the three plain lines about a saved model.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "your own limit and count",
    "ref": {
      "title": "a tiny trained rule",
      "text": "A tiny trained rule has a threshold and two labels. The threshold is one number.",
      "code": "limit = 12.5\nbelow = 0\nabove = 1\nprint(\"limit:\", limit)\nprint(\"if count < limit: label = below else label = above\")",
      "line": "A tiny trained rule has a threshold and two labels"
    },
    "lesson": {
      "lead": "A tiny trained rule has a threshold and two labels. The threshold is one number. The rule is one line: if the value is below the threshold, return the below label; otherwise return the above label. Here the threshold is 12.5, below is 0 and above is 1.",
      "steps": [
        "Set limit = 12.5, below = 0 and above = 1.",
        "Print the limit and the plain rule sentence.",
        "Print the line that the rule is one number and one line of code."
      ],
      "code": "limit = 12.5\nbelow = 0\nabove = 1\nprint(\"limit:\", limit)\nprint(\"if count < limit: label = below else label = above\")\nprint(\"one number and one line of code\")",
      "tip": "The rule has only one number to learn: the limit 12.5. The two labels say what to answer on each side. A count of 12 is below 12.5 and returns 0; a count of 13 is not below and returns 1.",
      "output": "limit: 12.5\nif count < limit: label = below else label = above\none number and one line of code\n"
    },
    "task": "Pick your own limit and your own count. Set {{v:limit}} to your number, {{v:below}} to {{n:0}} and {{v:above}} to {{n:1}}, then print the limit, the line {{s:\"if count < limit: label = below else label = above\"}} and the label your rule gives for your chosen count. Use {{fn:print}}.",
    "expected": "",
    "hint": "Choose any two numbers, compare count < limit, then print the label and a short note.",
    "require": {
      "re": /(?=[\s\S]*\bif\b)(?=[\s\S]*print\s*\()/,
      "message": "Use an if line for your count and print the answer."
    },
    "intro": "Free choice. Pick your own threshold limit and count, then print the label.",
    "open": true
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "the model as a plain dict",
    "ref": {
      "title": "the model dict",
      "text": "Store the whole model in a plain dict. The keys name the parts: kind, limit, below, above and trained_on.",
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nprint(model)\nprint(\"keys:\", list(model.keys()))",
      "line": "Store the whole model in a plain dict"
    },
    "lesson": {
      "lead": "Store the whole model in a plain dict. The keys name the parts: kind, limit, below, above and trained_on. The value of kind says which rule to use. The value of trained_on says how many rows trained it. A plain dict is easy to print, compare and turn into text.",
      "steps": [
        "Set model to the exact dict with the five keys.",
        "Print model and list(model.keys()).",
        "Print the kind and the limit."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nprint(model)\nprint(\"keys:\", list(model.keys()))\nprint(\"kind:\", model[\"kind\"])\nprint(\"limit:\", model[\"limit\"])",
      "tip": "The dict holds all five parts in one object. The keys are kind, limit, below, above and trained_on. The kind is threshold and the limit is 12.5. Nothing else is needed to make a prediction.",
      "output": "{'kind': 'threshold', 'limit': 12.5, 'below': 0, 'above': 1, 'trained_on': 8}\nkeys: ['kind', 'limit', 'below', 'above', 'trained_on']\nkind: threshold\nlimit: 12.5\n"
    },
    "task": "Build {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}}. Print model; {{s:\"keys:\"}}, {{fn:list}}({{v:model}}.{{fn:keys}}()); {{s:\"kind:\"}}, {{v:model}}[{{s:\"kind\"}}]; and {{s:\"limit:\"}}, {{v:model}}[{{s:\"limit\"}}].\nShow these exact output lines:\n{{out:{'kind': 'threshold', 'limit': 24.5, 'below': 0, 'above': 1, 'trained_on': 8}\\nkeys: ['kind', 'limit', 'below', 'above', 'trained_on']\\nkind: threshold\\nlimit: 24.5}}",
    "expected": "{'kind': 'threshold', 'limit': 24.5, 'below': 0, 'above': 1, 'trained_on': 8}\nkeys: ['kind', 'limit', 'below', 'above', 'trained_on']\nkind: threshold\nlimit: 24.5",
    "hint": "Keep the key names exactly as shown. The dict prints with single quotes in Python, but the keys and values are the same.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*print\(model\))(?=[^]*print\("keys:", list\(model\.keys\(\)\)\))(?=[^]*print\("kind:", model\["kind"\]\))(?=[^]*print\("limit:", model\["limit"\]\))/,
      "message": "Build the plain threshold model dict and print it with its keys, kind and limit.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "predict with no globals",
    "ref": {
      "title": "predict with no globals",
      "text": "The predict function takes the model dict and one row value. It returns the below label when the value is below the limit, else the above label.",
      "code": "def predict(model, value):\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nprint(predict(model, 12))",
      "line": "The predict function takes the model dict and one row value"
    },
    "lesson": {
      "lead": "The predict function takes the model dict and one row value. It returns the below label when the value is below the limit, else the above label. It reads no global variables. Everything it needs comes in through its two arguments, so the same function works for any saved model.",
      "steps": [
        "Define predict(model, value) that returns model[\"below\"] when value < model[\"limit\"], else model[\"above\"].",
        "Set model to the fixed dict with limit 12.5.",
        "Print predict(model, 12), predict(model, 12.5), predict(model, 13), and the no-globals line."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\ndef predict(model, value):\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nprint(\"predict 12:\", predict(model, 12))\nprint(\"predict 12.5:\", predict(model, 12.5))\nprint(\"predict 13:\", predict(model, 13))\nprint(\"no globals used\")",
      "tip": "The value 12 is below 12.5, so predict returns 0. The value 12.5 is not below the limit, so it returns 1. The value 13 also returns 1. The function reads only its arguments.",
      "output": "predict 12: 0\npredict 12.5: 1\npredict 13: 1\nno globals used\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}}. Define {{fn:predict}} with parameters model, {{v:package}} with no globals. Print {{s:\"predict 24:\"}}, {{fn:predict}}({{v:model}}, {{n:24}}); {{s:\"predict 24.5:\"}}, {{fn:predict}}({{v:model}}, {{n:24.5}}); {{s:\"predict 25:\"}}, {{fn:predict}}({{v:model}}, {{n:25}}); and {{s:\"no globals used\"}}.\nShow these exact output lines:\n{{out:predict 24: 0\\npredict 24.5: 1\\npredict 25: 1\\nno globals used}}",
    "expected": "predict 24: 0\npredict 24.5: 1\npredict 25: 1\nno globals used",
    "hint": "24 is below 24.5 and returns 0. 24.5 is equal to the limit, not below it, so it returns 1. 25 returns 1.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*def predict\(model, package\):)(?=[^]*if package < model\["limit"\]:)(?=[^]*return model\["below"\])(?=[^]*return model\["above"\])(?=[^]*print\("predict 24:", predict\(model, 24\)\))(?=[^]*print\("predict 24\.5:", predict\(model, 24\.5\)\))(?=[^]*print\("predict 25:", predict\(model, 25\)\))(?=[^]*print\("no globals used"\))/,
      "message": "Write predict(model, package) with no globals and print predictions at, below and above the limit.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "new rows and label counts",
    "ref": {
      "title": "new rows and label counts",
      "text": "Use the saved model on new rows in a loop. Each new row has a date and a count.",
      "code": "ones = 0\nzeros = 0\nfor row in new_rows:\n    label = predict(model, row[\"count\"])\n    print(row[\"date\"], row[\"count\"], \"->\", label)",
      "line": "Use the saved model on new rows in a loop"
    },
    "lesson": {
      "lead": "Use the saved model on new rows in a loop. Each new row has a date and a count. Call predict with the model and the count, print the row and its label, and count how many labels are 1 and how many are 0. The counts show the mix of answers at a glance.",
      "steps": [
        "Set model to the fixed dict with limit 12.5 and new_rows to the four fixed new rows.",
        "Define predict(model, value). Start ones = 0 and zeros = 0.",
        "Loop over new_rows, get label = predict(model, row[\"count\"]), print the row, and add one to ones or zeros.",
        "Print the ones and zeros counts."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nnew_rows = [\n    {\"date\": \"2026-03-21\", \"count\": 10},\n    {\"date\": \"2026-03-22\", \"count\": 13},\n    {\"date\": \"2026-03-23\", \"count\": 12},\n    {\"date\": \"2026-03-24\", \"count\": 16}\n]\ndef predict(model, value):\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nones = 0\nzeros = 0\nfor row in new_rows:\n    label = predict(model, row[\"count\"])\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\n    print(row[\"date\"], row[\"count\"], \"->\", label)\nprint(\"ones:\", ones, \"zeros:\", zeros)",
      "tip": "The counts 10 and 12 are below 12.5 and get label 0. The counts 13 and 16 are not below and get label 1. The loop prints two 1s and two 0s. The model did not change while predicting.",
      "output": "2026-03-21 10 -> 0\n2026-03-22 13 -> 1\n2026-03-23 12 -> 0\n2026-03-24 16 -> 1\nones: 2 zeros: 2\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}} and use these four fixed new rows: {{{s:\"date\"}}: {{s:\"2026-04-21\"}}, {{s:\"count\"}}: {{n:22}}}; {{{s:\"date\"}}: {{s:\"2026-04-22\"}}, {{s:\"count\"}}: {{n:25}}}; {{{s:\"date\"}}: {{s:\"2026-04-23\"}}, {{s:\"count\"}}: {{n:24}}}; {{{s:\"date\"}}: {{s:\"2026-04-24\"}}, {{s:\"count\"}}: {{n:28}}}. Define {{fn:predict}} with parameters model, {{v:carton}}. Loop over {{v:new_rows}}, print {{v:parcel}}[{{s:\"date\"}}], {{v:parcel}}[{{s:\"count\"}}], {{s:\"->\"}}, {{v:label}}, and count ones and {{v:zeros}}. Print {{s:\"ones:\"}}, {{v:ones}}, {{s:\"zeros:\"}}, {{v:zeros}}.\nShow these exact output lines:\n{{out:2026-04-21 22 -> 0\\n2026-04-22 25 -> 1\\n2026-04-23 24 -> 0\\n2026-04-24 28 -> 1\\nones: 2 zeros: 2}}",
    "expected": "2026-04-21 22 -> 0\n2026-04-22 25 -> 1\n2026-04-23 24 -> 0\n2026-04-24 28 -> 1\nones: 2 zeros: 2",
    "hint": "The counts 22 and 24 are below 24.5 and get 0. The counts 25 and 28 get 1. The loop prints two 1s and two 0s.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*new_rows = \[)(?=[^]*def predict\(model, carton\):)(?=[^]*ones = 0)(?=[^]*zeros = 0)(?=[^]*for parcel in new_rows:)(?=[^]*label = predict\(model, parcel\["count"\]\))(?=[^]*print\(parcel\["date"\], parcel\["count"\], "->", label\))(?=[^]*print\("ones:", ones, "zeros:", zeros\))/,
      "message": "Predict four new rows with the saved dict and print each row plus the counts of 1s and 0s.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "threshold model on fresh rows",
    "intro": "No new words. Pick your own threshold and rows, then predict and count labels.",
    "task": "Set {{v:model}} to a dict of your own with {{s:\"kind\"}} equal to {{s:\"threshold\"}}, a {{s:\"limit\"}} number of your choice, {{s:\"below\"}} set to {{n:0}}, {{s:\"above\"}} set to {{n:1}} and {{s:\"trained_on\"}} set to the number of rows you trained on. Define {{fn:predict}} with parameters model and value that uses no globals and returns model[{{s:\"below\"}}] when value is below model[{{s:\"limit\"}}], else model[{{s:\"above\"}}]. Make four new rows of your own as dicts with keys {{s:\"date\"}} and {{s:\"count\"}} and save them in {{v:new_rows}}. Print model: and the model, then loop over new_rows and print the date, the count, -> and the label from predict(model, count). Count labels in a dict and print ones: and zeros:.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+predict\s*\(\s*model\s*,\s*value\s*\))(?=[\s\S]*predict\s*\()(?=[\s\S]*"model:")(?=[\s\S]*"->")(?=[\s\S]*"ones:")(?=[\s\S]*"zeros:")/,
      "message": "Write predict(model, value) with no globals, print your model and rows, and count ones and zeros."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "dict to key=value lines",
    "ref": {
      "title": "dict to key=value lines",
      "text": "Turn the model dict into text lines with a loop. For each key and value, join the key, an equals sign and the value.",
      "code": "lines = []\nfor key, value in model.items():\n    lines.append(str(key) + \"=\" + str(value))\nprint(\"\\n\".join(lines))",
      "line": "Turn the model dict into text lines with a loop"
    },
    "lesson": {
      "lead": "Turn the model dict into text lines with a loop. For each key and value, join the key, an equals sign and the value. One line per key keeps the text easy to read and easy to split back apart. The order follows the dict order, so the output is fixed.",
      "steps": [
        "Set model to the fixed dict with limit 12.5.",
        "Start lines = []. Loop over model.items() and append str(key) + \"=\" + str(value).",
        "Join lines with newline characters and print the result."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nlines = []\nfor key, value in model.items():\n    lines.append(str(key) + \"=\" + str(value))\nprint(\"\\n\".join(lines))",
      "tip": "The loop makes five lines: kind=threshold, limit=12.5, below=0, above=1 and trained_on=8. Each line has one key, one equals sign and one value. The text holds the whole model in memory.",
      "output": "kind=threshold\nlimit=12.5\nbelow=0\nabove=1\ntrained_on=8\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}}. Loop over the items from model.items, append this: {{fn:str}}({{v:packet}}) + {{s:\"=\"}} + {{fn:str}}({{v:crate}}) to chest, and print {{s:\"\\n\"}}.{{fn:join}}({{v:chest}}).\nShow these exact output chest:\n{{out:kind=threshold\\nlimit=24.5\\nbelow=0\\nabove=1\\ntrained_on=8}}",
    "expected": "kind=threshold\nlimit=24.5\nbelow=0\nabove=1\ntrained_on=8",
    "hint": "The five chest are kind=threshold, limit=24.5, below=0, above=1 and trained_on=8. The newline join prints each line on its own row.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*chest = \[\])(?=[^]*for packet, crate in model\.items\(\):)(?=[^]*chest\.append\(str\(packet\) \+ "=" \+ str\(crate\)\))(?=[^]*print\("\\n"\.join\(chest\)\))/,
      "message": "Turn the model dict into packet=crate text chest with a loop and print them.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "read key=value lines",
    "ref": {
      "title": "read key=value lines",
      "text": "Read the text lines back into a dict in memory. Use splitlines() to get one line at a time, then split(\"=\") to get the key and the text value.",
      "code": "for line in text.splitlines():\n    key, value = line.split(\"=\")\n    print(key, \"->\", value)",
      "line": "Read the text lines back into a dict in memory"
    },
    "lesson": {
      "lead": "Read the text lines back into a dict in memory. Use splitlines() to get one line at a time, then split(\"=\") to get the key and the text value. Turn whole-number text into int, decimal text into float, and leave other text as a string. No file is opened.",
      "steps": [
        "Set text to the five fixed key=value lines joined by newline characters.",
        "Define parse_value(text) that returns int for digits, float when possible, else the text.",
        "Define text_to_model(text) using splitlines() and split(\"=\").",
        "Load model = text_to_model(text) and print model, the limit with its type, and trained_on with its type."
      ],
      "code": "text = \"kind=threshold\\nlimit=12.5\\nbelow=0\\nabove=1\\ntrained_on=8\"\ndef parse_value(text):\n    if text.isdigit():\n        return int(text)\n    try:\n        return float(text)\n    except ValueError:\n        return text\ndef text_to_model(text):\n    model = {}\n    for line in text.splitlines():\n        key, value = line.split(\"=\")\n        model[key] = parse_value(value)\n    return model\nmodel = text_to_model(text)\nprint(\"model:\", model)\nprint(\"limit:\", model[\"limit\"], type(model[\"limit\"]).__name__)\nprint(\"trained_on:\", model[\"trained_on\"], type(model[\"trained_on\"]).__name__)\nprint(\"kind:\", model[\"kind\"])",
      "tip": "The loaded dict has kind threshold, limit 12.5, below 0, above 1 and trained_on 8. The limit is a float and trained_on is an int. The kind stays a string. The text was split in memory, so no file was read.",
      "output": "model: {'kind': 'threshold', 'limit': 12.5, 'below': 0, 'above': 1, 'trained_on': 8}\nlimit: 12.5 float\ntrained_on: 8 int\nkind: threshold\n"
    },
    "task": "Set {{v:trunk}} = {{s:\"kind=threshold\\nlimit=24.5\\nbelow=0\\nabove=1\\ntrained_on=8\"}}. Define {{fn:parse_value}} with parameters trunk and {{fn:text_to_model}} with parameters trunk using splitlines with parameters  and split with parameters {{s:\"=\"}}. Load {{v:model}} = {{fn:text_to_model}}({{v:trunk}}). Print {{s:\"model:\"}}, {{v:model}}; {{s:\"limit:\"}}, {{v:model}}[{{s:\"limit\"}}], {{fn:type}}({{v:model}}[{{s:\"limit\"}}]).{{v:__name__}}; {{s:\"trained_on:\"}}, {{v:model}}[{{s:\"trained_on\"}}], {{fn:type}}({{v:model}}[{{s:\"trained_on\"}}]).{{v:__name__}}; and {{s:\"kind:\"}}, {{v:model}}[{{s:\"kind\"}}].\nShow these exact output lines:\n{{out:model: {'kind': 'threshold', 'limit': 24.5, 'below': 0, 'above': 1, 'trained_on': 8}\\nlimit: 24.5 float\\ntrained_on: 8 int\\nkind: threshold}}",
    "expected": "model: {'kind': 'threshold', 'limit': 24.5, 'below': 0, 'above': 1, 'trained_on': 8}\nlimit: 24.5 float\ntrained_on: 8 int\nkind: threshold",
    "hint": "splitlines() gives five lines. split(\"=\") gives two parts per line. 24.5 becomes a float, 0 and 8 become ints, and threshold stays a string.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*trunk = "kind=threshold\\nlimit=24\.5\\nbelow=0\\nabove=1\\ntrained_on=8")(?=[^]*def parse_value\(trunk\):)(?=[^]*def text_to_model\(trunk\):)(?=[^]*for line in trunk\.splitlines\(\):)(?=[^]*key, value = line\.split\("="\))(?=[^]*model = text_to_model\(trunk\))(?=[^]*print\("model:", model\))(?=[^]*print\("limit:", model\["limit"\], type\(model\["limit"\]\)\.__name__\))(?=[^]*print\("trained_on:", model\["trained_on"\], type\(model\["trained_on"\]\)\.__name__\))(?=[^]*print\("kind:", model\["kind"\]\))/,
      "message": "Read fixed key=value trunk back into a dict in memory with splitlines and split, then print the types.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "the text round trip",
    "ref": {
      "title": "the text round trip",
      "text": "A round trip saves the dict as text and loads it back. The loaded dict must equal the original dict.",
      "code": "text = model_to_text(model)\nloaded = text_to_model(text)\nprint(\"loaded equals model:\", loaded == model)",
      "line": "A round trip saves the dict as text and loads it back"
    },
    "lesson": {
      "lead": "A round trip saves the dict as text and loads it back. The loaded dict must equal the original dict. Check the equality and print the number of text lines. If a value loses its type or a key goes missing, the equality check turns False and the problem shows at once.",
      "steps": [
        "Set model to the fixed dict with limit 12.5.",
        "Define model_to_text(model) using model.items() and text_to_model(text) using splitlines(), split(\"=\") and parse_value.",
        "Set text = model_to_text(model) and loaded = text_to_model(text).",
        "Print the number of text lines, loaded == model, and loaded[\"limit\"]."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\ndef model_to_text(model):\n    lines = []\n    for key, value in model.items():\n        lines.append(str(key) + \"=\" + str(value))\n    return \"\\n\".join(lines)\ndef parse_value(text):\n    if text.isdigit():\n        return int(text)\n    try:\n        return float(text)\n    except ValueError:\n        return text\n\ndef text_to_model(text):\n    model = {}\n    for my_folio in text.splitlines():\n        key, value = my_folio.split(\"=\")\n        model[key] = parse_value(value)\n    return model\ntext = model_to_text(model)\nloaded = text_to_model(text)\nprint(\"text lines:\", len(text.splitlines()))\nprint(\"loaded equals model:\", loaded == model)\nprint(\"loaded limit:\", loaded[\"limit\"])",
      "tip": "The text has 5 lines. The loaded dict has the same keys, values and types as the original, so loaded equals model is True. The loaded limit is 12.5. The round trip stayed in memory.",
      "output": "text lines: 5\nloaded equals model: True\nloaded limit: 12.5\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}}. Define {{fn:model_to_text}} with parameters model and {{fn:text_to_model}} with parameters {{v:locker}}. Set {{v:locker}} = {{fn:model_to_text}}({{v:model}}) and {{v:loaded}} = {{fn:text_to_model}}({{v:locker}}). Print {{s:\"text lines:\"}}, {{fn:len}}({{v:locker}}.{{fn:splitlines}}()); {{s:\"loaded equals model:\"}}, {{v:loaded}} == model; and {{s:\"loaded limit:\"}}, {{v:loaded}}[{{s:\"limit\"}}].\nShow these exact output lines:\n{{out:text lines: 5\\nloaded equals model: true\\nloaded limit: 24.5}}",
    "expected": "text lines: 5\nloaded equals model: true\nloaded limit: 24.5",
    "hint": "The five lines load back to the same five keys and values. The limit 24.5 becomes a float again, so the dicts compare equal.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*def model_to_text\(model\):)(?=[^]*def text_to_model\(locker\):)(?=[^]*locker = model_to_text\(model\))(?=[^]*loaded = text_to_model\(locker\))(?=[^]*print\("text lines:", len\(locker\.splitlines\(\)\)\))(?=[^]*print\("loaded equals model:", loaded == model\))(?=[^]*print\("loaded limit:", loaded\["limit"\]\))/,
      "message": "Save the model dict to locker and load it back in memory, then check equality and the line count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "version and trained date",
    "ref": {
      "title": "version and trained date",
      "text": "Add two hand-written stamps to the model: a version tag and a trained date. The version names the rule and schema, so a later reader knows what the numbers mean.",
      "code": "model[\"version\"] = \"v1\"\nmodel[\"trained_date\"] = \"2026-03-09\"\nprint(\"version:\", model[\"version\"])\nprint(\"trained_date:\", model[\"trained_date\"])",
      "line": "Add two hand-written stamps to the model: a version tag and a trained date"
    },
    "lesson": {
      "lead": "Add two hand-written stamps to the model: a version tag and a trained date. The version names the rule and schema, so a later reader knows what the numbers mean. The trained date says which day the training rows came from. Write both by hand as fixed text, never from the clock, so every run gives the same file.",
      "steps": [
        "Set model to the fixed dict with limit 12.5.",
        "Set model[\"version\"] = \"v1\" and model[\"trained_date\"] = \"2026-03-09\".",
        "Print version and trained_date, then the three lines about naming the rule, saying when the rows were read, and writing both by hand."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nmodel[\"version\"] = \"v1\"\nmodel[\"trained_date\"] = \"2026-03-09\"\nprint(\"version:\", model[\"version\"])\nprint(\"trained_date:\", model[\"trained_date\"])\nprint(\"version names the rule and schema\")\nprint(\"trained date says when the training rows were read\")\nprint(\"both are written by hand, never from the clock\")",
      "tip": "The model now carries version v1 and trained_date 2026-03-09. The version tells a reader which rule and keys to expect. The date tells when the training rows came from. Both are fixed text, so the saved file never changes between runs.",
      "output": "version: v1\ntrained_date: 2026-03-09\nversion names the rule and schema\ntrained date says when the training rows were read\nboth are written by hand, never from the clock\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}}. Set {{v:version}} to {{s:\"v1\"}} and {{v:trained_date}} to {{s:\"2026-04-09\"}}. Add {{v:model}}[{{s:\"version\"}}] = {{v:version}} and {{v:model}}[{{s:\"trained_date\"}}] = {{v:trained_date}}. Print {{s:\"version:\"}}, {{v:model}}[{{s:\"version\"}}]; {{s:\"trained_date:\"}}, {{v:model}}[{{s:\"trained_date\"}}]; {{s:\"version names the rule and schema\"}}; {{s:\"trained date says when the training rows were read\"}}; and {{s:\"both are written by hand, never from the clock\"}}.\nShow these exact output lines:\n{{out:version: v1\\ntrained_date: 2026-04-09\\nversion names the rule and schema\\ntrained date says when the training rows were read\\nboth are written by hand, never from the clock}}",
    "expected": "version: v1\ntrained_date: 2026-04-09\nversion names the rule and schema\ntrained date says when the training rows were read\nboth are written by hand, never from the clock",
    "hint": "The version is v1 and the trained date is 2026-04-09. Both are strings. Do not call a clock function to make the date; type the fixed date.",
    "require": {
      "re": /model\s*=\s*\{[\s\S]*version[\s\S]*trained_date[\s\S]*print\s*\(/,
      "message": "Add a hand-written version tag and trained date to the model and print why both belong in the file.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "train returns a dict",
    "ref": {
      "title": "train returns a dict",
      "text": "Write a training function that returns the model dict.",
      "code": "def train_threshold(rows):\n    my_roster = [row[\"count\"] for row in rows if row[\"label\"] == 0]\n    my_ticket = [row[\"count\"] for row in rows if row[\"label\"] == 1]\n    limit = (sum(my_roster) / len(my_roster) + sum(my_ticket) / len(my_ticket)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}",
      "line": "Write a training function that returns the model dict"
    },
    "lesson": {
      "lead": "Write a training function that returns the model dict. It reads the training rows, finds the mean count of the below-label rows and the mean count of the above-label rows, and puts the limit halfway between them. It also stores trained_on as the row count. The function returns the dict and prints nothing itself.",
      "steps": [
        "Define train_threshold(rows) using the mean count of label 0 rows and label 1 rows.",
        "Set limit to the midpoint of the two means, rounded to two decimals.",
        "Return the dict with kind, limit, below, above and trained_on.",
        "Call model = train_threshold(rows) and print model, limit and trained_on."
      ],
      "code": "rows = [\n    {\"date\": \"2026-03-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-03-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-03-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-03-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-03-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-03-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-03-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-03-08\", \"count\": 16, \"label\": 1}\n]\ndef train_threshold(rows):\n    my_ledger = [row[\"count\"] for row in rows if row[\"label\"] == 0]\n    my_register = [row[\"count\"] for row in rows if row[\"label\"] == 1]\n    limit = (sum(my_ledger) / len(my_ledger) + sum(my_register) / len(my_register)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\nmodel = train_threshold(rows)\nprint(\"model:\", model)\nprint(\"limit:\", model[\"limit\"])\nprint(\"trained_on:\", model[\"trained_on\"])",
      "tip": "The label 0 counts average 10.0 and the label 1 counts average 15.0. Halfway between them is 12.5. The returned dict has limit 12.5 and trained_on 8. The function returned the dict without printing anything.",
      "output": "model: {'kind': 'threshold', 'limit': 12.5, 'below': 0, 'above': 1, 'trained_on': 8}\nlimit: 12.5\ntrained_on: 8\n"
    },
    "task": "Use these eight fixed cabinet: {{{s:\"date\"}}: {{s:\"2026-04-01\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-02\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-03\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-04\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-05\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-06\"}}, {{s:\"count\"}}: {{n:26}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-07\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-08\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}. Define {{fn:train_threshold}} with parameters cabinet that finds the mean count of label {{n:0}} cabinet and label {{n:1}} cabinet, sets limit to the midpoint rounded to two decimals, and returns {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: limit, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: len with parameters cabinet}. Call {{v:model}} = {{fn:train_threshold}}({{v:cabinet}}) and print {{s:\"model:\"}}, {{v:model}}; {{s:\"limit:\"}}, {{v:model}}[{{s:\"limit\"}}]; and {{s:\"trained_on:\"}}, {{v:model}}[{{s:\"trained_on\"}}].\nShow these exact output lines:\n{{out:model: {'kind': 'threshold', 'limit': 24.5, 'below': 0, 'above': 1, 'trained_on': 8}\\nlimit: 24.5\\ntrained_on: 8}}",
    "expected": "model: {'kind': 'threshold', 'limit': 24.5, 'below': 0, 'above': 1, 'trained_on': 8}\nlimit: 24.5\ntrained_on: 8",
    "hint": "The label 0 counts average 22.0 and the label 1 counts average 27.0. The midpoint is 24.5. The dict has trained_on 8.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*cabinet = \[)(?=[^]*def train_threshold\(cabinet\):)(?=[^]*low = \[row\["count"\] for row in cabinet if row\["label"\] == 0\])(?=[^]*high = \[row\["count"\] for row in cabinet if row\["label"\] == 1\])(?=[^]*limit = \(sum\(low\) \/ len\(low\) \+ sum\(high\) \/ len\(high\)\) \/ 2)(?=[^]*return \{"kind": "threshold", "limit": round\(limit, 2\), "below": 0, "above": 1, "trained_on": len\(cabinet\)\})(?=[^]*model = train_threshold\(cabinet\))(?=[^]*print\("model:", model\))(?=[^]*print\("limit:", model\["limit"\]\))(?=[^]*print\("trained_on:", model\["trained_on"\]\))/,
      "message": "Write a training function that returns the threshold dict and run it on the fixed cabinet.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "your own rows, saved text",
    "intro": "No new words. Pick own rows, train a threshold, save it to text and load it back.",
    "task": "Make {{n:8}} rows of your own as dicts with keys {{s:\"date\"}}, {{s:\"count\"}} and {{s:\"label\"}} ({{n:0}} or {{n:1}}), saved in a list called {{v:drawer}}. Define {{fn:train_threshold}} with parameter drawer that returns the threshold dict with limit halfway between the label {{n:0}} mean and label {{n:1}} mean, rounded to {{n:2}} places, and {{s:\"trained_on\"}} equal to len(drawer). Set {{v:model}} = {{fn:train_threshold}}({{v:drawer}}), add {{v:model}}[{{s:\"version\"}}] = {{s:\"v1\"}} and a {{s:\"trained_date\"}} of your choice. Define {{fn:model_to_text}}, {{fn:parse_value}} and {{fn:text_to_model}}, save the model to lines in {{s:\"model.txt\"}}, read the lines back, rebuild the dict, and print model:, saved lines:, loaded equals model:, and version: with trained_date:.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+train_threshold\s*\()(?=[\s\S]*def\s+model_to_text\s*\()(?=[\s\S]*def\s+parse_value\s*\()(?=[\s\S]*def\s+text_to_model\s*\()(?=[\s\S]*open\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write train_threshold, model_to_text, parse_value and text_to_model, save and reload model.txt, then print the round-trip checks."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "one trainer, two models",
    "ref": {
      "title": "one trainer, two models",
      "text": "The same training function works on any rows with the same columns. Run it on one hard-coded dataset and it returns one model.",
      "code": "model_a = train_threshold(rows_a)\nmodel_b = train_threshold(rows_b)\nprint(\"limit a:\", model_a[\"limit\"], \"limit b:\", model_b[\"limit\"])",
      "line": "The same training function works on any rows with the same columns"
    },
    "lesson": {
      "lead": "The same training function works on any rows with the same columns. Run it on one hard-coded dataset and it returns one model. Run it on a different hard-coded dataset and it returns a different model. The function stays the same; only the rows change the limit and the training-node count.",
      "steps": [
        "Define train_threshold(rows) returning the threshold dict.",
        "Set model_a = train_threshold(rows_a) and model_b = train_threshold(rows_b).",
        "Print limit and trained_on for each model, and the same-function line."
      ],
      "code": "rows_a = [\n    {\"date\": \"2026-03-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-03-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-03-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-03-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-03-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-03-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-03-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-03-08\", \"count\": 16, \"label\": 1}\n]\nrows_b = [\n    {\"date\": \"2026-03-11\", \"count\": 20, \"label\": 0},\n    {\"date\": \"2026-03-12\", \"count\": 21, \"label\": 0},\n    {\"date\": \"2026-03-13\", \"count\": 22, \"label\": 0},\n    {\"date\": \"2026-03-14\", \"count\": 23, \"label\": 0},\n    {\"date\": \"2026-03-15\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-03-16\", \"count\": 25, \"label\": 0},\n    {\"date\": \"2026-03-17\", \"count\": 27, \"label\": 1},\n    {\"date\": \"2026-03-18\", \"count\": 28, \"label\": 1},\n    {\"date\": \"2026-03-19\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-03-20\", \"count\": 30, \"label\": 1}\n]\ndef train_threshold(rows):\n    my_voucher = [my_docket[\"count\"] for my_docket in rows if my_docket[\"label\"] == 0]\n    my_receipt = [my_docket[\"count\"] for my_docket in rows if my_docket[\"label\"] == 1]\n    limit = (sum(my_voucher) / len(my_voucher) + sum(my_receipt) / len(my_receipt)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\nmodel_a = train_threshold(rows_a)\nmodel_b = train_threshold(rows_b)\nprint(\"model a limit:\", model_a[\"limit\"], \"trained_on:\", model_a[\"trained_on\"])\nprint(\"model b limit:\", model_b[\"limit\"], \"trained_on:\", model_b[\"trained_on\"])\nprint(\"same function, two models: True\")",
      "tip": "The first dataset gives limit 12.5 and trained_on 8. The second gives limit 25.5 and trained_on 10. The function did not change; the rows changed the numbers. That is why the rows belong beside the saved model.",
      "output": "model a limit: 12.5 trained_on: 8\nmodel b limit: 25.5 trained_on: 10\nsame function, two models: True\n"
    },
    "task": "Use these eight tray for {{v:rows_a}}: {{{s:\"date\"}}: {{s:\"2026-04-01\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-02\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-03\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-04\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-05\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-06\"}}, {{s:\"count\"}}: {{n:26}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-07\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-08\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}. Use these ten tray for {{v:rows_b}}: {{{s:\"date\"}}: {{s:\"2026-04-11\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-12\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-13\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-14\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-15\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-16\"}}, {{s:\"count\"}}: {{n:25}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-17\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-18\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-19\"}}, {{s:\"count\"}}: {{n:29}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-20\"}}, {{s:\"count\"}}: {{n:30}}, {{s:\"label\"}}: {{n:1}}}. Define {{fn:train_threshold}} with parameters {{v:tray}}. Set {{v:model_a}} = {{fn:train_threshold}}({{v:rows_a}}) and {{v:model_b}} = {{fn:train_threshold}}({{v:rows_b}}). Print {{s:\"model a limit:\"}}, {{v:model_a}}[{{s:\"limit\"}}], {{s:\"trained_on:\"}}, {{v:model_a}}[{{s:\"trained_on\"}}]; {{s:\"model b limit:\"}}, {{v:model_b}}[{{s:\"limit\"}}], {{s:\"trained_on:\"}}, {{v:model_b}}[{{s:\"trained_on\"}}]; and {{s:\"same function, two models: True\"}}.\nShow these exact output lines:\n{{out:model a limit: 24.5 trained_on: 8\\nmodel b limit: 25.5 trained_on: 10\\nsame function, two models: true}}",
    "expected": "model a limit: 24.5 trained_on: 8\nmodel b limit: 25.5 trained_on: 10\nsame function, two models: true",
    "hint": "rows_a has eight tray and gives limit 12.5. rows_b has ten tray and gives limit 25.5. Both calls use the same function.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows_a = \[)(?=[^]*rows_b = \[)(?=[^]*def train_threshold\(tray\):)(?=[^]*model_a = train_threshold\(rows_a\))(?=[^]*model_b = train_threshold\(rows_b\))(?=[^]*print\("model a limit:", model_a\["limit"\], "trained_on:", model_a\["trained_on"\]\))(?=[^]*print\("model b limit:", model_b\["limit"\], "trained_on:", model_b\["trained_on"\]\))(?=[^]*print\("same function, two models: True"\))/,
      "message": "Run one training function on two fixed datasets and print the two different models.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "required keys present",
    "ref": {
      "title": "required keys present",
      "text": "A loaded model must have every required key. List the required keys and check each one with in.",
      "code": "required = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\"]\nfor key in required:\n    print(key, \"present:\", key in model)",
      "line": "A loaded model must have every required key"
    },
    "lesson": {
      "lead": "A loaded model must have every required key. List the required keys and check each one with in. If a key is missing, the model is not complete. Checking keys first gives a clear, plain reason before any prediction runs.",
      "steps": [
        "Set model to the fixed dict with limit 12.5.",
        "Set required = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\"].",
        "Loop over required and print key, present, and key in model.",
        "Print all required keys present with all(key in model for key in required)."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\"]\nfor key in required:\n    print(key, \"present:\", key in model)\nprint(\"all required keys present:\", all(key in model for key in required))",
      "tip": "All five keys print present True. The all check is True because every required key is in the dict. A missing key would print False and the all check would turn False.",
      "output": "kind present: True\nlimit present: True\nbelow present: True\nabove present: True\ntrained_on present: True\nall required keys present: True\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}}. Set {{v:required}} = [{{s:\"kind\"}}, {{s:\"limit\"}}, {{s:\"below\"}}, {{s:\"above\"}}, {{s:\"trained_on\"}}]. Loop over required and print tub, {{s:\"present:\"}}, {{v:tub}} in {{v:model}}. Print {{s:\"all required keys present:\"}}, {{fn:all}}({{v:tub}} in {{v:model}} for {{v:tub}} in {{v:required}}).\nShow these exact output lines:\n{{out:kind present: true\\nlimit present: true\\nbelow present: true\\nabove present: true\\ntrained_on present: true\\nall required keys present: true}}",
    "expected": "kind present: true\nlimit present: true\nbelow present: true\nabove present: true\ntrained_on present: true\nall required keys present: true",
    "hint": "The five keys are kind, limit, below, above and trained_on. Each is in the dict, so each line ends True and the all check is True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*required = \["kind", "limit", "below", "above", "trained_on"\])(?=[^]*for tub in required:)(?=[^]*print\(tub, "present:", tub in model\))(?=[^]*print\("all required keys present:", all\(tub in model for tub in required\)\))/,
      "message": "Check that every required tub is present in the model dict and print each result.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "types must be right",
    "ref": {
      "title": "types must be right",
      "text": "A key can be present and still hold the wrong kind of value. Check the types: kind is text, limit is a number, below and above are whole numbers, and trained_on is a whole number.",
      "code": "print(\"kind is text:\", isinstance(model[\"kind\"], str))\nprint(\"limit is number:\", isinstance(model[\"limit\"], (int, float)))\nprint(\"trained_on is whole number:\", isinstance(model[\"trained_on\"], int))",
      "line": "A key can be present and still hold the wrong kind of value"
    },
    "lesson": {
      "lead": "A key can be present and still hold the wrong kind of value. Check the types: kind is text, limit is a number, below and above are whole numbers, and trained_on is a whole number. A limit stored as text would break the comparison later, so catch it at load time.",
      "steps": [
        "Set model to the fixed dict with limit 12.5.",
        "Use isinstance to check kind is str, limit is int or float, and below, above and trained_on are int.",
        "Print each check with a plain label."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nprint(\"kind is text:\", isinstance(model[\"kind\"], str))\nprint(\"limit is number:\", isinstance(model[\"limit\"], (int, float)))\nprint(\"below is whole number:\", isinstance(model[\"below\"], int))\nprint(\"above is whole number:\", isinstance(model[\"above\"], int))\nprint(\"trained_on is whole number:\", isinstance(model[\"trained_on\"], int))",
      "tip": "All five type checks print True. The kind is a string, the limit is a float, and the three counts are ints. A wrong type would print False and tell you which field to fix.",
      "output": "kind is text: True\nlimit is number: True\nbelow is whole number: True\nabove is whole number: True\ntrained_on is whole number: True\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}}. Print {{s:\"kind is text:\"}}, {{fn:isinstance}}({{v:model}}[{{s:\"kind\"}}], str); {{s:\"limit is number:\"}}, {{fn:isinstance}}({{v:model}}[{{s:\"limit\"}}], (int, float)); {{s:\"below is whole number:\"}}, {{fn:isinstance}}({{v:model}}[{{s:\"below\"}}], int); {{s:\"above is whole number:\"}}, {{fn:isinstance}}({{v:model}}[{{s:\"above\"}}], int); and {{s:\"trained_on is whole number:\"}}, {{fn:isinstance}}({{v:model}}[{{s:\"trained_on\"}}], int).\nShow these exact output lines:\n{{out:kind is text: true\\nlimit is number: true\\nbelow is whole number: true\\nabove is whole number: true\\ntrained_on is whole number: true}}",
    "expected": "kind is text: true\nlimit is number: true\nbelow is whole number: true\nabove is whole number: true\ntrained_on is whole number: true",
    "hint": "isinstance(value, (int, float)) accepts both whole numbers and decimals for the limit. The labels and trained_on are checked as int.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*print\("kind is text:", isinstance\(model\["kind"\], str\)\))(?=[^]*print\("limit is number:", isinstance\(model\["limit"\], \(int, float\)\)\))(?=[^]*print\("below is whole number:", isinstance\(model\["below"\], int\)\))(?=[^]*print\("above is whole number:", isinstance\(model\["above"\], int\)\))(?=[^]*print\("trained_on is whole number:", isinstance\(model\["trained_on"\], int\)\))/,
      "message": "Print five type checks for the model dict fields.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "loud plain errors",
    "ref": {
      "title": "loud plain errors",
      "text": "When a required key is missing, stop with a loud, plain error. Raise ValueError with a message that names the missing key.",
      "code": "def check_required(model, required):\n    for key in required:\n        if key not in model:\n            raise ValueError(\"model is missing key: \" + key)\n    return True",
      "line": "When a required key is missing, stop with a loud, plain error"
    },
    "lesson": {
      "lead": "When a required key is missing, stop with a loud, plain error. Raise ValueError with a message that names the missing key. Do not return a default and keep going. Catch the error in a small test so the demo can print the message and show that the bad model was stopped.",
      "steps": [
        "Set model to the fixed dict with limit 12.5 and required to the five key names.",
        "Define check_required(model, required) raising ValueError(\"model is missing key: \" + key) when a key is missing.",
        "Make bad = dict(model), delete bad[\"limit\"], call check_required in try/except ValueError and print caught: err.",
        "Print the line that a loud error stops a bad model before it predicts."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\"]\ndef check_required(model, required):\n    for key in required:\n        if key not in model:\n            raise ValueError(\"model is missing key: \" + key)\n    return True\nbad = dict(model)\ndel bad[\"limit\"]\ntry:\n    check_required(bad, required)\nexcept ValueError as err:\n    print(\"caught:\", err)\nprint(\"a loud error stops a bad model before it predicts\")",
      "tip": "The copy is missing limit, so check_required raises ValueError with the message model is missing key: limit. The except block catches it and prints the message. The bad model never reaches a prediction.",
      "output": "caught: model is missing key: limit\na loud error stops a bad model before it predicts\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}} and {{v:required}} = [{{s:\"kind\"}}, {{s:\"limit\"}}, {{s:\"below\"}}, {{s:\"above\"}}, {{s:\"trained_on\"}}]. Define {{fn:check_required}} with parameters model, {{v:required}} raising ValueError with parameters {{s:\"model is missing key: \"}} + {{v:album}}. Make {{v:bad}} = {{fn:dict}}({{v:model}}), delete {{v:bad}}[{{s:\"trained_on\"}}], call {{fn:check_required}} in try/except ValueError, print {{s:\"caught:\"}}, {{v:err}}, and print {{s:\"a loud error stops a bad model before it predicts\"}}.\nShow these exact output lines:\n{{out:caught: model is missing key: trained_on\\na loud error stops a bad model before it predicts}}",
    "expected": "caught: model is missing key: trained_on\na loud error stops a bad model before it predicts",
    "hint": "The copy is missing trained_on, so the message is model is missing album: trained_on. The error is caught only so the demo can print it; the check still stops a bad model.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*def check_required\(model, required\):)(?=[^]*raise ValueError\("model is missing key: " \+ album\))(?=[^]*bad = dict\(model\))(?=[^]*del bad\["trained_on"\])(?=[^]*except ValueError as err:)(?=[^]*print\("caught:", err\))(?=[^]*print\("a loud error stops a bad model before it predicts"\))/,
      "message": "Raise a loud plain error for a missing model album and catch it to print the message.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the validate helper",
    "ref": {
      "title": "the validate helper",
      "text": "Put the checks in one helper, validate_model(model, required). It checks that every required key is present, then checks the types and the allowed values.",
      "code": "def validate_model(model, required):\n    for key in required:\n        if key not in model:\n            raise ValueError(\"model is missing key: \" + key)\n    return True",
      "line": "Put the checks in one helper, validate_model(model, required)"
    },
    "lesson": {
      "lead": "Put the checks in one helper, validate_model(model, required). It checks that every required key is present, then checks the types and the allowed values. It returns True for a good model and raises ValueError with a plain message for a bad one. One call checks a loaded model before use.",
      "steps": [
        "Define validate_model(model, required) with the required-key loop and type checks.",
        "Check kind equals threshold, limit is int or float, below and above are 0 or 1, and trained_on is a positive int.",
        "Set model to the fixed dict with limit 12.5 and required to the five keys.",
        "Print valid and the number of checked keys."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\"]\ndef validate_model(model, required):\n    for key in required:\n        if key not in model:\n            raise ValueError(\"model is missing key: \" + key)\n    if model[\"kind\"] != \"threshold\":\n        raise ValueError(\"kind must be threshold\")\n    if not isinstance(model[\"limit\"], (int, float)) or isinstance(model[\"limit\"], bool):\n        raise ValueError(\"limit must be a number\")\n    for key in [\"below\", \"above\"]:\n        if model[key] not in (0, 1) or isinstance(model[key], bool):\n            raise ValueError(key + \" must be 0 or 1\")\n    if not isinstance(model[\"trained_on\"], int) or isinstance(model[\"trained_on\"], bool) or model[\"trained_on\"] <= 0:\n        raise ValueError(\"trained_on must be a positive whole number\")\n    if \"version\" in model and (not isinstance(model[\"version\"], str) or not model[\"version\"]):\n        raise ValueError(\"version must be text\")\n    if \"trained_date\" in model and (not isinstance(model[\"trained_date\"], str) or not model[\"trained_date\"]):\n        raise ValueError(\"trained_date must be text\")\n    if \"test_score\" in model and (not isinstance(model[\"test_score\"], (int, float)) or isinstance(model[\"test_score\"], bool) or not (0 <= model[\"test_score\"] <= 1)):\n        raise ValueError(\"test_score must be a number from 0 to 1\")\n    return True\nprint(\"valid:\", validate_model(model, required))\nprint(\"checked keys:\", len(required))",
      "tip": "The model passes every check, so valid is True. The helper checked five required keys. A missing key or a wrong type would raise ValueError with a plain message instead of returning True.",
      "output": "valid: True\nchecked keys: 5\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}} and {{v:required}} = [{{s:\"kind\"}}, {{s:\"limit\"}}, {{s:\"below\"}}, {{s:\"above\"}}, {{s:\"trained_on\"}}]. Define {{fn:validate_model}} with parameters model, {{v:required}} with required-key, {{v:kind}}, {{v:limit}}, {{v:below}}, {{v:above}} and {{v:trained_on}} checks. Print {{s:\"valid:\"}}, {{fn:validate_model}}({{v:model}}, {{v:required}}) and {{s:\"checked keys:\"}}, {{fn:len}}({{v:required}}).\nShow these exact output lines:\n{{out:valid: true\\nchecked keys: 5}}",
    "expected": "valid: true\nchecked keys: 5",
    "hint": "The model is valid, so the helper returns True. The five required keys are checked before the type checks run.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*required = \["kind", "limit", "below", "above", "trained_on"\])(?=[^]*def validate_model\(model, required\):)(?=[^]*if model\["kind"\] != "threshold":)(?=[^]*if not isinstance\(model\["limit"\], \(int, float\)\))(?=[^]*print\("valid:", validate_model\(model, required\)\))(?=[^]*print\("checked keys:", len\(required\)\))/,
      "message": "Write validate_model with key and type checks and print that the fixed model is valid.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "your own rows, model check",
    "intro": "No new words. Pick own rows, train a model and validate a good and a bad copy.",
    "task": "Make {{n:8}} rows of your own as dicts with keys {{s:\"date\"}}, {{s:\"count\"}} and {{s:\"label\"}} ({{n:0}} or {{n:1}}), saved in a list called {{v:binder}}. Define {{fn:train_threshold}} with parameter binder returning the threshold dict with limit halfway between the two label means rounded to {{n:2}} places and {{s:\"trained_on\"}} equal to len(binder). Set {{v:model}} = {{fn:train_threshold}}({{v:binder}}), add {{v:model}}[{{s:\"version\"}}] = {{s:\"v1\"}} and a {{s:\"trained_date\"}} of your choice. Set {{v:required}} = [{{s:\"kind\"}}, {{s:\"limit\"}}, {{s:\"below\"}}, {{s:\"above\"}}, {{s:\"trained_on\"}}]. Define {{fn:validate_model}} with parameters model and required, with key and type checks that raise {{fn:ValueError}} with a clear message. Print model:, good model valid: with {{fn:validate_model}}({{v:model}}, {{v:required}}), make a copy with {{fn:dict}}, delete its limit key, call validate_model in try/except ValueError, print caught: with the error, and print bad model stopped: True.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+train_threshold\s*\()(?=[\s\S]*def\s+validate_model\s*\()(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*print\s*\()/,
      "message": "Write train_threshold and validate_model with key and type checks, then test a good model and a copy with no limit key."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "row keys at predict time",
    "ref": {
      "title": "row keys at predict time",
      "text": "A saved model expects each new row to have the column it was trained on. This threshold model expects count.",
      "code": "for row in new_rows:\n    print(row[\"date\"], \"has count:\", \"count\" in row)",
      "line": "A saved model expects each new row to have the column it was trained on"
    },
    "lesson": {
      "lead": "A saved model expects each new row to have the column it was trained on. This threshold model expects count. Before predicting, check that the row has that key. A row with a different column name is not a row this model can read, even if the number looks right.",
      "steps": [
        "Set model to the fixed dict with limit 12.5 and new_rows to the four fixed new rows.",
        "Print the line that the model expects column count.",
        "Loop over new_rows and print row[\"date\"], has count, and \"count\" in row."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nnew_rows = [\n    {\"date\": \"2026-03-21\", \"count\": 10},\n    {\"date\": \"2026-03-22\", \"count\": 13},\n    {\"date\": \"2026-03-23\", \"count\": 12},\n    {\"date\": \"2026-03-24\", \"count\": 16}\n]\nprint(\"model expects column: count\")\nfor row in new_rows:\n    print(row[\"date\"], \"has count:\", \"count\" in row)",
      "tip": "Every new row has a date and a count. The check prints True for all four rows. If a row used value instead of count, the check would print False and the model could not read it.",
      "output": "model expects column: count\n2026-03-21 has count: True\n2026-03-22 has count: True\n2026-03-23 has count: True\n2026-03-24 has count: True\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}} and use these four fixed new rows: {{{s:\"date\"}}: {{s:\"2026-04-21\"}}, {{s:\"count\"}}: {{n:22}}}; {{{s:\"date\"}}: {{s:\"2026-04-22\"}}, {{s:\"count\"}}: {{n:25}}}; {{{s:\"date\"}}: {{s:\"2026-04-23\"}}, {{s:\"count\"}}: {{n:24}}}; {{{s:\"date\"}}: {{s:\"2026-04-24\"}}, {{s:\"count\"}}: {{n:28}}}. Print {{s:\"model expects column: count\"}}. Loop over {{v:new_rows}} and print {{v:dossier}}[{{s:\"date\"}}], {{s:\"has count:\"}}, {{s:\"count\"}} in {{v:dossier}}.\nShow these exact output lines:\n{{out:model expects column: count\\n2026-04-21 has count: true\\n2026-04-22 has count: true\\n2026-04-23 has count: true\\n2026-04-24 has count: true}}",
    "expected": "model expects column: count\n2026-04-21 has count: true\n2026-04-22 has count: true\n2026-04-23 has count: true\n2026-04-24 has count: true",
    "hint": "The model reads the count column. Each of the four rows has count, so each line ends True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*new_rows = \[)(?=[^]*print\("model expects column: count"\))(?=[^]*for dossier in new_rows:)(?=[^]*print\(dossier\["date"\], "has count:", "count" in dossier\))/,
      "message": "Check that each new dossier has the count column the model expects.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "missing column message",
    "ref": {
      "title": "missing column message",
      "text": "When a row lacks the expected column, stop with a clear message. Raise ValueError that names the missing column, such as row is missing column: count.",
      "code": "def predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]",
      "line": "When a row lacks the expected column, stop with a clear message"
    },
    "lesson": {
      "lead": "When a row lacks the expected column, stop with a clear message. Raise ValueError that names the missing column, such as row is missing column: count. A plain message tells the reader what to fix. Catch it in a small test so the demo can print the message.",
      "steps": [
        "Set model to the fixed dict with limit 12.5.",
        "Define predict_row(model, row) with the count check and the threshold rule.",
        "Set bad_row = {\"date\": \"2026-03-21\", \"value\": 13}.",
        "Call predict_row in try/except ValueError, print caught: err, and print the line about the count column."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nbad_row = {\"date\": \"2026-03-21\", \"value\": 13}\ntry:\n    predict_row(model, bad_row)\nexcept ValueError as err:\n    print(\"caught:\", err)\nprint(\"the row must have the count column\")",
      "tip": "The bad row has value, not count. predict_row raises ValueError with the message row is missing column: count. The except block prints that message. The row is rejected before any comparison runs.",
      "output": "caught: row is missing column: count\nthe row must have the count column\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}}. Define {{fn:predict_row}} with parameters model, {{v:folio}} that raises ValueError with parameters {{s:\"row is missing column: count\"}} when count is missing. Set {{v:bad_row}} = {{{s:\"date\"}}: {{s:\"2026-04-21\"}}, {{s:\"value\"}}: {{n:25}}}. Call {{fn:predict_row}} in try/except ValueError, print {{s:\"caught:\"}}, {{v:err}}, and print {{s:\"the row must have the count column\"}}.\nShow these exact output lines:\n{{out:caught: row is missing column: count\\nthe row must have the count column}}",
    "expected": "caught: row is missing column: count\nthe row must have the count column",
    "hint": "The bad folio has value instead of count, so the caught message is folio is missing column: count. The check runs before the limit comparison.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*def predict_row\(model, folio\):)(?=[^]*if "count" not in folio:)(?=[^]*raise ValueError\("row is missing column: count"\))(?=[^]*bad_row = \{"date": "2026-04-21", "value": 25\})(?=[^]*except ValueError as err:)(?=[^]*print\("caught:", err\))(?=[^]*print\("the row must have the count column"\))/,
      "message": "Raise a clear missing-column error at predict time and catch it to print the message.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "predict_row helper",
    "ref": {
      "title": "predict_row helper",
      "text": "Wrap the column check and the threshold rule in one helper, predict_row(model, row). It checks that count is present, reads the value, and returns the below or above label from the model.",
      "code": "def predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]",
      "line": "Wrap the column check and the threshold rule in one helper, predict_row(model, row)"
    },
    "lesson": {
      "lead": "Wrap the column check and the threshold rule in one helper, predict_row(model, row). It checks that count is present, reads the value, and returns the below or above label from the model. The helper reads no globals, so it works with any saved threshold model and any row with count.",
      "steps": [
        "Set model to the fixed dict with limit 12.5 and new_rows to the four fixed new rows.",
        "Define predict_row(model, row) with the count check and threshold rule.",
        "Set preds = []. Loop over new_rows and append predict_row(model, row).",
        "Print predictions: preds."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nnew_rows = [\n    {\"date\": \"2026-03-21\", \"count\": 10},\n    {\"date\": \"2026-03-22\", \"count\": 13},\n    {\"date\": \"2026-03-23\", \"count\": 12},\n    {\"date\": \"2026-03-24\", \"count\": 16}\n]\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\npreds = []\nfor row in new_rows:\n    preds.append(predict_row(model, row))\nprint(\"predictions:\", preds)",
      "tip": "The counts 10 and 12 are below 12.5 and return 0. The counts 13 and 16 return 1. The helper returns the labels in row order, so predictions is [0, 1, 0, 1].",
      "output": "predictions: [0, 1, 0, 1]\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}} and use these four fixed rows for {{v:new_rows}}: {{{s:\"date\"}}: {{s:\"2026-04-21\"}}, {{s:\"count\"}}: {{n:22}}}; {{{s:\"date\"}}: {{s:\"2026-04-22\"}}, {{s:\"count\"}}: {{n:25}}}; {{{s:\"date\"}}: {{s:\"2026-04-23\"}}, {{s:\"count\"}}: {{n:24}}}; {{{s:\"date\"}}: {{s:\"2026-04-24\"}}, {{s:\"count\"}}: {{n:28}}}. Define {{fn:predict_row}} with parameters model, {{v:ledger}}. Set {{v:preds}} = [], loop over {{v:new_rows}}, append this: {{fn:predict_row}}({{v:model}}, {{v:ledger}}), and print {{s:\"predictions:\"}}, {{v:preds}}.\nShow these exact output lines:\n{{out:predictions: [0, 1, 0, 1]}}",
    "expected": "predictions: [0, 1, 0, 1]",
    "hint": "The counts 22 and 24 are below 24.5 and return 0. The counts 25 and 28 return 1. The list is [0, 1, 0, 1].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*new_rows = \[)(?=[^]*def predict_row\(model, ledger\):)(?=[^]*if "count" not in ledger:)(?=[^]*preds = \[\])(?=[^]*for ledger in new_rows:)(?=[^]*preds\.append\(predict_row\(model, ledger\)\))(?=[^]*print\("predictions:", preds\))/,
      "message": "Write predict_row with the column check and use it to predict four new rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "your own three predictions",
    "ref": {
      "title": "predict and count labels",
      "text": "Predict new rows in a loop with predict_row and count the labels. Print each row with its label, then print how many labels are 1 and how many are 0.",
      "code": "ones = 0\nzeros = 0\nfor row in new_rows:\n    label = predict_row(model, row)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\n    print(row[\"date\"], row[\"count\"], \"->\", label)",
      "line": "Predict new rows in a loop with predict_row and count the labels"
    },
    "lesson": {
      "lead": "Predict new rows in a loop with predict_row and count the labels. Print each row with its label, then print how many labels are 1 and how many are 0. The counts come from the loop itself, so they always match the printed rows.",
      "steps": [
        "Set model to the fixed dict with limit 12.5 and new_rows to the four fixed new rows.",
        "Define predict_row(model, row). Start ones = 0 and zeros = 0.",
        "Loop over new_rows, get label = predict_row(model, row), update ones or zeros, and print the row.",
        "Print ones and zeros."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nnew_rows = [\n    {\"date\": \"2026-03-21\", \"count\": 10},\n    {\"date\": \"2026-03-22\", \"count\": 13},\n    {\"date\": \"2026-03-23\", \"count\": 12},\n    {\"date\": \"2026-03-24\", \"count\": 16}\n]\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    my_note = row[\"count\"]\n    if my_note < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nones = 0\nzeros = 0\nfor row in new_rows:\n    label = predict_row(model, row)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\n    print(row[\"date\"], row[\"count\"], \"->\", label)\nprint(\"ones:\", ones, \"zeros:\", zeros)",
      "tip": "The loop prints four rows with labels 0, 1, 0, 1. The counts are two 1s and two 0s. Each count is updated in the same loop that prints the row, so the totals cannot drift from the labels.",
      "output": "2026-03-21 10 -> 0\n2026-03-22 13 -> 1\n2026-03-23 12 -> 0\n2026-03-24 16 -> 1\nones: 2 zeros: 2\n"
    },
    "task": "Pick your own three counts. Set {{v:model}} to a dict with {{s:\"limit\"}} {{n:20}}, {{s:\"below\"}} {{n:0}} and {{s:\"above\"}} {{n:1}}. Set {{v:counts}} to your list of three numbers. For each count, print the count and the label your rule gives, then print how many ones and how many zeros you got. Use {{fn:print}}.",
    "expected": "",
    "hint": "Write model = {\"limit\": 20, \"below\": 0, \"above\": 1}, loop over your counts, and print each label and the totals.",
    "intro": "Free choice. Pick three counts and see which labels your threshold model gives.",
    "open": true
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "skip a bad row",
    "ref": {
      "title": "skip a bad row",
      "text": "Check every row inside the prediction loop. If a row lacks count, print its date and a clear skipped message, then continue to the next row.",
      "code": "for row in new_rows:\n    if \"count\" not in row:\n        print(row[\"date\"], \"skipped: row is missing column: count\")\n        continue\n    label = predict_row(model, row)",
      "line": "Check every row inside the prediction loop"
    },
    "lesson": {
      "lead": "Check every row inside the prediction loop. If a row lacks count, print its date and a clear skipped message, then continue to the next row. Valid rows still get a prediction and still update the counts of 1s and 0s. One bad row does not stop the whole batch.",
      "steps": [
        "Set model to the fixed dict with limit 12.5, set new_rows to the four fixed new rows, and append {\"date\": \"2026-03-25\", \"value\": 14}.",
        "Define predict_row(model, row). Start ones = 0 and zeros = 0.",
        "Loop over new_rows: skip a row without count with the clear message and continue; otherwise predict, print the row, and update ones or zeros.",
        "Print ones and zeros."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nnew_rows = [\n    {\"date\": \"2026-03-21\", \"count\": 10},\n    {\"date\": \"2026-03-22\", \"count\": 13},\n    {\"date\": \"2026-03-23\", \"count\": 12},\n    {\"date\": \"2026-03-24\", \"count\": 16}\n]\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    value = row[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nnew_rows.append({\"date\": \"2026-03-25\", \"value\": 14})\nones = 0\nzeros = 0\nfor row in new_rows:\n    if \"count\" not in row:\n        print(row[\"date\"], \"skipped: row is missing column: count\")\n        continue\n    label = predict_row(model, row)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\n    print(row[\"date\"], row[\"count\"], \"->\", label)\nprint(\"ones:\", ones, \"zeros:\", zeros)",
      "tip": "The bad row prints its date and the skipped message, then continue moves to the next row. The four valid rows still print labels 0, 1, 0 and 1, so the counts stay two 1s and two 0s. The batch finishes with a clear note about the bad row.",
      "output": "2026-03-21 10 -> 0\n2026-03-22 13 -> 1\n2026-03-23 12 -> 0\n2026-03-24 16 -> 1\n2026-03-25 skipped: row is missing column: count\nones: 2 zeros: 2\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}} and use these four fixed new rows: {{{s:\"date\"}}: {{s:\"2026-04-21\"}}, {{s:\"count\"}}: {{n:22}}}; {{{s:\"date\"}}: {{s:\"2026-04-22\"}}, {{s:\"count\"}}: {{n:25}}}; {{{s:\"date\"}}: {{s:\"2026-04-23\"}}, {{s:\"count\"}}: {{n:24}}}; {{{s:\"date\"}}: {{s:\"2026-04-24\"}}, {{s:\"count\"}}: {{n:28}}}. Append {{{s:\"date\"}}: {{s:\"2026-04-25\"}}, {{s:\"value\"}}: {{n:26}}} to {{v:new_rows}}. Define {{fn:predict_row}} with parameters model, {{v:register}}. Loop over {{v:new_rows}}: if count is missing, print {{v:register}}[{{s:\"date\"}}], {{s:\"skipped: row is missing column: count\"}} and continue. Otherwise {{fn:predict}}, print {{v:register}}[{{s:\"date\"}}], {{v:register}}[{{s:\"count\"}}], {{s:\"->\"}}, {{v:label}}, and count ones and {{v:zeros}}. Print {{s:\"ones:\"}}, {{v:ones}}, {{s:\"zeros:\"}}, {{v:zeros}}.\nShow these exact output lines:\n{{out:2026-04-21 22 -> 0\\n2026-04-22 25 -> 1\\n2026-04-23 24 -> 0\\n2026-04-24 28 -> 1\\n2026-04-25 skipped: row is missing column: count\\nones: 2 zeros: 2}}",
    "expected": "2026-04-21 22 -> 0\n2026-04-22 25 -> 1\n2026-04-23 24 -> 0\n2026-04-24 28 -> 1\n2026-04-25 skipped: row is missing column: count\nones: 2 zeros: 2",
    "hint": "The bad register is skipped with the clear message. The four valid rows still give labels 0, 1, 0 and 1, so the counts are two 1s and two 0s.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*new_rows = \[)(?=[^]*def predict_row\(model, register\):)(?=[^]*new_rows\.append\(\{"date": "2026-04-25", "value": 26\}\))(?=[^]*if "count" not in register:)(?=[^]*print\(register\["date"\], "skipped: row is missing column: count"\))(?=[^]*continue)(?=[^]*label = predict_row\(model, register\))(?=[^]*print\(register\["date"\], register\["count"\], "->", label\))(?=[^]*print\("ones:", ones, "zeros:", zeros\))/,
      "message": "Loop over new rows, skip a row without count with a clear message, and still count the labels of valid rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "missing count skip loop",
    "intro": "No new words. Pick your own threshold and rows; skip the row with no count.",
    "task": "Set {{v:model}} to a threshold dict of your own with {{s:\"kind\"}} equal to {{s:\"threshold\"}}, a {{s:\"limit\"}} number of your choice, {{s:\"below\"}} set to {{n:0}}, {{s:\"above\"}} set to {{n:1}} and {{s:\"trained_on\"}} set to a number of your choice. Set {{v:rows}} to five dicts of your own with a {{s:\"date\"}} key and a count on four of them; leave the count key out of one row. Define {{fn:predict_row}} with parameters model and row that raises {{fn:ValueError}}({{s:\"row is missing column: count\"}}) when count is missing, and otherwise returns the threshold label. Loop over the rows: call predict_row in a try block and print the date, the count, -> and the label; catch {{fn:ValueError}} as {{v:err}} and print skipped: and {{v:err}}. Print ones: and zeros:.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+predict_row\s*\(\s*model\s*,\s*row\s*\))(?=[\s\S]*missing column: count)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*"skipped:")(?=[\s\S]*"ones:")(?=[\s\S]*"zeros:")/,
      "message": "Raise the missing column error, catch it to print skipped, and count the predicted labels."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "compare two models",
    "ref": {
      "title": "compare two models",
      "text": "To see what changed between two saved models, compare the dicts key by key. Walk the keys in order and print only the keys whose values differ, with the old value and the new value.",
      "code": "def changed_keys(a, b):\n    keys = list(a.keys())\n    for key in b.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed",
      "line": "To see what changed between two saved models, compare the dicts key by key"
    },
    "lesson": {
      "lead": "To see what changed between two saved models, compare the dicts key by key. Walk the keys in order and print only the keys whose values differ, with the old value and the new value. Equal keys stay quiet, so the report shows only the real changes.",
      "steps": [
        "Define train_threshold(rows) and changed_keys(a, b).",
        "Set model_a = train_threshold(rows_a) and model_b = train_threshold(rows_b).",
        "Set changed = changed_keys(model_a, model_b). Loop over changed and print key, model_a[key], ->, model_b[key].",
        "Print changed keys: changed."
      ],
      "code": "rows_a = [\n    {\"date\": \"2026-03-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-03-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-03-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-03-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-03-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-03-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-03-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-03-08\", \"count\": 16, \"label\": 1}\n]\nrows_b = [\n    {\"date\": \"2026-03-11\", \"count\": 20, \"label\": 0},\n    {\"date\": \"2026-03-12\", \"count\": 21, \"label\": 0},\n    {\"date\": \"2026-03-13\", \"count\": 22, \"label\": 0},\n    {\"date\": \"2026-03-14\", \"count\": 23, \"label\": 0},\n    {\"date\": \"2026-03-15\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-03-16\", \"count\": 25, \"label\": 0},\n    {\"date\": \"2026-03-17\", \"count\": 27, \"label\": 1},\n    {\"date\": \"2026-03-18\", \"count\": 28, \"label\": 1},\n    {\"date\": \"2026-03-19\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-03-20\", \"count\": 30, \"label\": 1}\n]\ndef train_threshold(rows):\n    my_card = [my_badge[\"count\"] for my_badge in rows if my_badge[\"label\"] == 0]\n    main_bundle = [my_badge[\"count\"] for my_badge in rows if my_badge[\"label\"] == 1]\n    limit = (sum(my_card) / len(my_card) + sum(main_bundle) / len(main_bundle)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    for key in b.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows_a)\nmodel_b = train_threshold(rows_b)\nchanged = changed_keys(model_a, model_b)\nfor key in changed:\n    print(key + \":\", model_a[key], \"->\", model_b[key])\nprint(\"changed keys:\", changed)",
      "tip": "Only limit and trained_on differ. The limit changes from 12.5 to 25.5 and trained_on changes from 8 to 10. The keys kind, below and above are equal, so they are not printed.",
      "output": "limit: 12.5 -> 25.5\ntrained_on: 8 -> 10\nchanged keys: ['limit', 'trained_on']\n"
    },
    "task": "Use these eight rows for {{v:rows_a}}: {{{s:\"date\"}}: {{s:\"2026-04-01\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-02\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-03\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-04\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-05\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-06\"}}, {{s:\"count\"}}: {{n:26}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-07\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-08\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}. Use these ten rows for {{v:rows_b}}: {{{s:\"date\"}}: {{s:\"2026-04-11\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-12\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-13\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-14\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-15\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-16\"}}, {{s:\"count\"}}: {{n:25}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-17\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-18\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-19\"}}, {{s:\"count\"}}: {{n:29}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-20\"}}, {{s:\"count\"}}: {{n:30}}, {{s:\"label\"}}: {{n:1}}}. Define {{fn:train_threshold}} with parameters rows and {{fn:changed_keys}} with parameters a, {{v:roster}}. Set {{v:model_a}} = {{fn:train_threshold}}({{v:rows_a}}) and {{v:model_b}} = {{fn:train_threshold}}({{v:rows_b}}). Set {{v:changed}} = {{fn:changed_keys}}({{v:model_a}}, {{v:model_b}}). Loop over changed and print ticket + {{s:\":\"}}, {{v:model_a}}[{{v:ticket}}], {{s:\"->\"}}, {{v:model_b}}[{{v:ticket}}]. Print {{s:\"changed keys:\"}}, {{v:changed}}.\nShow these exact output lines:\n{{out:limit: 24.5 -> 25.5\\ntrained_on: 8 -> 10\\nchanged keys: ['limit', 'trained_on']}}",
    "expected": "limit: 24.5 -> 25.5\ntrained_on: 8 -> 10\nchanged keys: ['limit', 'trained_on']",
    "hint": "The limit changes from 24.5 to 25.5 and trained_on changes from 8 to 10. Only those two keys differ, so only those two lines print.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows_a = \[)(?=[^]*rows_b = \[)(?=[^]*def train_threshold\(rows\):)(?=[^]*def changed_keys\(a, roster\):)(?=[^]*model_a = train_threshold\(rows_a\))(?=[^]*model_b = train_threshold\(rows_b\))(?=[^]*changed = changed_keys\(model_a, model_b\))(?=[^]*for ticket in changed:)(?=[^]*print\(ticket \+ ":", model_a\[ticket\], "->", model_b\[ticket\]\))(?=[^]*print\("changed keys:", changed\))/,
      "message": "Compare two trained model dicts ticket by ticket and print only the keys that differ.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "same model, no changes",
    "ref": {
      "title": "same model, no changes",
      "text": "Compare a model with a copy of itself. Every key has the same value, so the changed list is empty.",
      "code": "changed = changed_keys(model_a, model_b)\nif len(changed) == 0:\n    print(\"no keys changed\")\nelse:\n    for key in changed:\n        print(key)",
      "line": "Compare a model with a copy of itself"
    },
    "lesson": {
      "lead": "Compare a model with a copy of itself. Every key has the same value, so the changed list is empty. Print no keys changed and print that the same model check is True. An empty change list is a useful result: it says the two saved models match.",
      "steps": [
        "Define train_threshold(rows) and changed_keys(a, b).",
        "Set model_a = train_threshold(rows) and model_b = dict(model_a).",
        "Set changed = changed_keys(model_a, model_b). If len(changed) == 0, print no keys changed; else print each changed key.",
        "Print same model: True."
      ],
      "code": "rows = [\n    {\"date\": \"2026-03-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-03-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-03-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-03-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-03-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-03-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-03-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-03-08\", \"count\": 16, \"label\": 1}\n]\ndef train_threshold(rows):\n    main_package = [main_carton[\"count\"] for main_carton in rows if main_carton[\"label\"] == 0]\n    main_parcel = [main_carton[\"count\"] for main_carton in rows if main_carton[\"label\"] == 1]\n    limit = (sum(main_package) / len(main_package) + sum(main_parcel) / len(main_parcel)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef changed_keys(a, b):\n    keys = list(a.keys())\n    for key in b.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != b.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_b = dict(model_a)\nchanged = changed_keys(model_a, model_b)\nif len(changed) == 0:\n    print(\"no keys changed\")\nelse:\n    for key in changed:\n        print(key)\nprint(\"same model: True\")",
      "tip": "The copy has the same five keys and values, so changed is empty. The loop does not print any key. The line no keys changed and the same model line confirm the match.",
      "output": "no keys changed\nsame model: True\n"
    },
    "task": "Use these eight fixed docket: {{{s:\"date\"}}: {{s:\"2026-04-01\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-02\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-03\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-04\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-05\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-06\"}}, {{s:\"count\"}}: {{n:26}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-07\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-08\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}. Define {{fn:train_threshold}} with parameters docket and {{fn:changed_keys}} with parameters a, {{v:voucher}}. Set {{v:model_a}} = {{fn:train_threshold}}({{v:docket}}) and {{v:model_b}} = {{fn:dict}}({{v:model_a}}). Set {{v:changed}} = {{fn:changed_keys}}({{v:model_a}}, {{v:model_b}}). If: {{fn:len}}({{v:changed}}) == {{n:0}}, print {{s:\"no keys changed\"}}; else print each changed {{v:receipt}}. Print {{s:\"same model: True\"}}.\nShow these exact output lines:\n{{out:no keys changed\\nsame model: true}}",
    "expected": "no keys changed\nsame model: true",
    "hint": "The copy is equal to the original, so changed_keys returns an empty list. Print no keys changed and same model: True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*docket = \[)(?=[^]*def train_threshold\(docket\):)(?=[^]*def changed_keys\(a, voucher\):)(?=[^]*model_a = train_threshold\(docket\))(?=[^]*model_b = dict\(model_a\))(?=[^]*changed = changed_keys\(model_a, model_b\))(?=[^]*if len\(changed\) == 0:)(?=[^]*print\("no keys changed"\))(?=[^]*print\("same model: True"\))/,
      "message": "Compare a model with a copy of itself and print that no keys changed.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "the saved model caution",
    "ref": {
      "title": "the saved model caution",
      "text": "A saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.",
      "code": "print(\"trained_on:\", model[\"trained_on\"])\nprint(\"test_score:\", model[\"test_score\"])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")",
      "line": "A saved model is only as honest as the rows it was trained on, so keep the training-node count…"
    },
    "lesson": {
      "lead": "A saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it. Saving the dict does not make the training rows better or more complete. The count shows how much data trained the model, and the score shows how well it did on held-out rows.",
      "steps": [
        "Set model to the fixed dict with limit 12.5, then add version v1, trained_date 2026-03-09 and test_score 0.75.",
        "Print trained_on and test_score.",
        "Print the exact caution sentence with the training-node count and the test score beside the model."
      ],
      "code": "model = {\"kind\": \"threshold\", \"limit\": 12.5, \"below\": 0, \"above\": 1, \"trained_on\": 8}\nmodel[\"version\"] = \"v1\"\nmodel[\"trained_date\"] = \"2026-03-09\"\nmodel[\"test_score\"] = 0.75\nprint(\"trained_on:\", model[\"trained_on\"])\nprint(\"test_score:\", model[\"test_score\"])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")",
      "tip": "The model says trained_on 8 and test_score 0.75. The caution reminds the reader that the saved numbers inherit the limits of the training rows. The count and score sit beside the model so nobody reads the rule without that context.",
      "output": "trained_on: 8\ntest_score: 0.75\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\n"
    },
    "task": "Set {{v:model}} = {{{s:\"kind\"}}: {{s:\"threshold\"}}, {{s:\"limit\"}}: {{n:24.5}}, {{s:\"below\"}}: {{n:0}}, {{s:\"above\"}}: {{n:1}}, {{s:\"trained_on\"}}: {{n:8}}}, then add {{v:model}}[{{s:\"version\"}}] = {{s:\"v1\"}}, {{v:model}}[{{s:\"trained_date\"}}] = {{s:\"2026-04-09\"}} and {{v:model}}[{{s:\"test_score\"}}] = {{n:0.75}}. Print {{s:\"trained_on:\"}}, {{v:model}}[{{s:\"trained_on\"}}]; {{s:\"test_score:\"}}, {{v:model}}[{{s:\"test_score\"}}]; and the exact caution sentence: a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\nShow these exact output lines:\n{{out:trained_on: 8\\ntest_score: 0.75\\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.}}",
    "expected": "trained_on: 8\ntest_score: 0.75\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.",
    "hint": "Print trained_on 8, test_score 0.75, and the caution sentence exactly. The score is a decimal from 0 to 1.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*model = \{"kind": "threshold", "limit": 24\.5, "below": 0, "above": 1, "trained_on": 8\})(?=[^]*model\["version"\] = "v1")(?=[^]*model\["trained_date"\] = "2026-04-09")(?=[^]*model\["test_score"\] = 0\.75)(?=[^]*print\("trained_on:", model\["trained_on"\]\))(?=[^]*print\("test_score:", model\["test_score"\]\))(?=[^]*print\("a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it\."\))/,
      "message": "Print the training-node count, the test score and the exact caution sentence beside the model.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "test score beside it",
    "ref": {
      "title": "test score beside it",
      "text": "Compute the test score on held-out rows and store it in the model. For each test row, predict the label and compare it with the true label.",
      "code": "def score_model(model, rows):\n    correct = 0\n    for row in rows:\n        pred = predict_row(model, row)\n        if pred == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)",
      "line": "Compute the test score on held-out rows and store it in the model"
    },
    "lesson": {
      "lead": "Compute the test score on held-out rows and store it in the model. For each test row, predict the label and compare it with the true label. The score is the fraction correct, rounded to two decimals. The test rows are separate from the training rows, so the score is an honest check.",
      "steps": [
        "Define predict_row(model, row) and score_model(model, rows).",
        "Set model = train_threshold(rows) on the eight project rows.",
        "Set model[\"test_score\"] = score_model(model, test_rows) on the four held-out test rows.",
        "Print test rows, test score, trained_on and the line that the test score sits beside the model."
      ],
      "code": "rows = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\ntest_rows = [\n    {\"date\": \"2026-10-21\", \"count\": 13, \"label\": 1},\n    {\"date\": \"2026-10-22\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-23\", \"count\": 11, \"label\": 1},\n    {\"date\": \"2026-10-24\", \"count\": 15, \"label\": 1}\n]\ndef train_threshold(rows):\n    main_packet = [row[\"count\"] for row in rows if row[\"label\"] == 0]\n    main_crate = [row[\"count\"] for row in rows if row[\"label\"] == 1]\n    limit = (sum(main_packet) / len(main_packet) + sum(main_crate) / len(main_crate)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    main_trunk = row[\"count\"]\n    if main_trunk < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        pred = predict_row(model, row)\n        if pred == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\nmodel = train_threshold(rows)\nmodel[\"test_score\"] = score_model(model, test_rows)\nprint(\"test rows:\", len(test_rows))\nprint(\"test score:\", model[\"test_score\"])\nprint(\"trained_on:\", model[\"trained_on\"])\nprint(\"test score sits beside the model\")",
      "tip": "The model predicts three of the four test rows correctly, so the test score is 0.75. The training count is 8. The score is stored in the same dict as the limit, so it travels with the model.",
      "output": "test rows: 4\ntest score: 0.75\ntrained_on: 8\ntest score sits beside the model\n"
    },
    "task": "Use these eight training rows for {{v:memo}}: {{{s:\"date\"}}: {{s:\"2026-04-01\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-02\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-03\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-04\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-05\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-06\"}}, {{s:\"count\"}}: {{n:26}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-07\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-08\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}. Use these four held-out test rows for {{v:test_rows}}: {{{s:\"date\"}}: {{s:\"2026-04-09\"}}, {{s:\"count\"}}: {{n:25}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-10\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-11\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-12\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}. Define {{fn:train_threshold}} with parameters memo, {{fn:predict_row}} with parameters model, {{v:invoice}} and {{fn:score_model}} with parameters model, {{v:memo}}. Set {{v:model}} = {{fn:train_threshold}}({{v:memo}}) and {{v:model}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model}}, {{v:test_rows}}). Print {{s:\"test rows:\"}}, {{fn:len}}({{v:test_rows}}); {{s:\"test score:\"}}, {{v:model}}[{{s:\"test_score\"}}]; {{s:\"trained_on:\"}}, {{v:model}}[{{s:\"trained_on\"}}]; and {{s:\"test score sits beside the model\"}}.\nShow these exact output lines:\n{{out:test rows: 4\\ntest score: 0.75\\ntrained_on: 8\\ntest score sits beside the model}}",
    "expected": "test rows: 4\ntest score: 0.75\ntrained_on: 8\ntest score sits beside the model",
    "hint": "The model limit is 24.5. It predicts three of the four test memo correctly, so the test score is 0.75. The training count is 8.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*memo = \[)(?=[^]*test_rows = \[)(?=[^]*def train_threshold\(memo\):)(?=[^]*def predict_row\(model, invoice\):)(?=[^]*def score_model\(model, memo\):)(?=[^]*model = train_threshold\(memo\))(?=[^]*model\["test_score"\] = score_model\(model, test_rows\))(?=[^]*print\("test rows:", len\(test_rows\)\))(?=[^]*print\("test score:", model\["test_score"\]\))(?=[^]*print\("trained_on:", model\["trained_on"\]\))(?=[^]*print\("test score sits beside the model"\))/,
      "message": "Score the trained model on held-out memo, store test_score in the dict and print it beside trained_on.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "training-node count",
    "ref": {
      "title": "training-node count",
      "text": "The training-node count is the number of rows that trained the model. It is stored as trained_on.",
      "code": "print(\"model a trained_on:\", model_a[\"trained_on\"], \"test_score:\", model_a[\"test_score\"])\nprint(\"model b trained_on:\", model_b[\"trained_on\"], \"test_score:\", model_b[\"test_score\"])",
      "line": "The training-node count is the number of rows that trained the model"
    },
    "lesson": {
      "lead": "The training-node count is the number of rows that trained the model. It is stored as trained_on. Print it beside the test score for two models trained on different rows. The count shows how much data stood behind each rule, and the score shows how each rule did on the same held-out test rows.",
      "steps": [
        "Define train_threshold(rows), predict_row(model, row) and score_model(model, rows).",
        "Set model_a = train_threshold(rows_a) and model_b = train_threshold(rows_b).",
        "Set test_score for each model with score_model on the same test_rows.",
        "Print trained_on and test_score for each model, then the exact caution sentence."
      ],
      "code": "rows_a = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\nrows_b = [\n    {\"date\": \"2026-10-11\", \"count\": 20, \"label\": 0},\n    {\"date\": \"2026-10-12\", \"count\": 21, \"label\": 0},\n    {\"date\": \"2026-10-13\", \"count\": 22, \"label\": 0},\n    {\"date\": \"2026-10-14\", \"count\": 23, \"label\": 0},\n    {\"date\": \"2026-10-15\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-10-16\", \"count\": 25, \"label\": 0},\n    {\"date\": \"2026-10-17\", \"count\": 27, \"label\": 1},\n    {\"date\": \"2026-10-18\", \"count\": 28, \"label\": 1},\n    {\"date\": \"2026-10-19\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-10-20\", \"count\": 30, \"label\": 1}\n]\ntest_rows = [\n    {\"date\": \"2026-10-21\", \"count\": 13, \"label\": 1},\n    {\"date\": \"2026-10-22\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-23\", \"count\": 11, \"label\": 1},\n    {\"date\": \"2026-10-24\", \"count\": 15, \"label\": 1}\n]\ndef train_threshold(rows):\n    main_locker = [row[\"count\"] for row in rows if row[\"label\"] == 0]\n    main_cabinet = [row[\"count\"] for row in rows if row[\"label\"] == 1]\n    limit = (sum(main_locker) / len(main_locker) + sum(main_cabinet) / len(main_cabinet)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    main_shelf = row[\"count\"]\n    if main_shelf < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        pred = predict_row(model, row)\n        if pred == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\nmodel_a = train_threshold(rows_a)\nmodel_b = train_threshold(rows_b)\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nprint(\"model a trained_on:\", model_a[\"trained_on\"], \"test_score:\", model_a[\"test_score\"])\nprint(\"model b trained_on:\", model_b[\"trained_on\"], \"test_score:\", model_b[\"test_score\"])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")",
      "tip": "Model a was trained on 8 rows and scores 0.75 on the test rows. Model b was trained on 10 rows and scores 0.25 on the same test rows. The count and score together show the data behind each model and how it did.",
      "output": "model a trained_on: 8 test_score: 0.75\nmodel b trained_on: 10 test_score: 0.25\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\n"
    },
    "task": "Use these eight rows for {{v:rows_a}}: {{{s:\"date\"}}: {{s:\"2026-04-01\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-02\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-03\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-04\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-05\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-06\"}}, {{s:\"count\"}}: {{n:26}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-07\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-08\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}. Use these ten rows for {{v:rows_b}}: {{{s:\"date\"}}: {{s:\"2026-04-11\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-12\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-13\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-14\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-15\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-16\"}}, {{s:\"count\"}}: {{n:25}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-17\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-18\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-19\"}}, {{s:\"count\"}}: {{n:29}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-20\"}}, {{s:\"count\"}}: {{n:30}}, {{s:\"label\"}}: {{n:1}}}. Use these four test rows for {{v:test_rows}}: {{{s:\"date\"}}: {{s:\"2026-04-09\"}}, {{s:\"count\"}}: {{n:25}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-10\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-04-11\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-04-12\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}. Define {{fn:train_threshold}} with parameters rows, {{fn:predict_row}} with parameters model, {{v:note}} and {{fn:score_model}} with parameters model, {{v:rows}}. Set {{v:model_a}} = {{fn:train_threshold}}({{v:rows_a}}) and {{v:model_b}} = {{fn:train_threshold}}({{v:rows_b}}). Set {{v:test_score}} for each model with {{fn:score_model}} on {{v:test_rows}}. Print {{s:\"model a trained_on:\"}}, {{v:model_a}}[{{s:\"trained_on\"}}], {{s:\"test_score:\"}}, {{v:model_a}}[{{s:\"test_score\"}}]; {{s:\"model b trained_on:\"}}, {{v:model_b}}[{{s:\"trained_on\"}}], {{s:\"test_score:\"}}, {{v:model_b}}[{{s:\"test_score\"}}]; and the exact caution sentence: a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\nShow these exact output lines:\n{{out:model a trained_on: 8 test_score: 0.75\\nmodel b trained_on: 10 test_score: 0.5\\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.}}",
    "expected": "model a trained_on: 8 test_score: 0.75\nmodel b trained_on: 10 test_score: 0.5\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.",
    "hint": "Model a has trained_on 8 and test_score 0.75. Model b has trained_on 10 and test_score 0.5 on the same test rows. Print both lines and the caution sentence.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows_a = \[)(?=[^]*rows_b = \[)(?=[^]*test_rows = \[)(?=[^]*def train_threshold\(rows\):)(?=[^]*def predict_row\(model, note\):)(?=[^]*def score_model\(model, rows\):)(?=[^]*model_a = train_threshold\(rows_a\))(?=[^]*model_b = train_threshold\(rows_b\))(?=[^]*model_a\["test_score"\] = score_model\(model_a, test_rows\))(?=[^]*model_b\["test_score"\] = score_model\(model_b, test_rows\))(?=[^]*print\("model a trained_on:", model_a\["trained_on"\], "test_score:", model_a\["test_score"\]\))(?=[^]*print\("model b trained_on:", model_b\["trained_on"\], "test_score:", model_b\["test_score"\]\))(?=[^]*print\("a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it\."\))/,
      "message": "Print the training-node count and test score for two models trained on different rows, with the caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "two models with caution",
    "intro": "Train two fresh models, compare them key by key, and print the saved-model caution.",
    "task": "Define {{fn:train_threshold}}, {{fn:predict_row}}, {{fn:score_model}} and {{fn:changed_keys}} as in the lessons. Set {{v:rows_a}} to four dicts with dates 2026-07-01 to 2026-07-04, counts 26, 28, 34, 36 and labels 0, 0, 1, 1. Set {{v:rows_b}} to six dicts with dates 2026-07-11 to 2026-07-16, counts 32, 34, 36, 46, 48, 50 and labels 0, 0, 0, 1, 1, 1. Set {{v:test_rows}} to four dicts with dates 2026-07-21 to 2026-07-24, counts 28, 30, 32, 42 and labels 0, 1, 0, 1. Train {{v:model_a}} on rows_a and {{v:model_b}} on rows_b. Add {{s:\"version\"}}, {{s:\"trained_date\"}} and {{s:\"test_score\"}} to both: {{s:\"v1\"}} and {{s:\"2026-07-05\"}} for model_a, {{s:\"v2\"}} and {{s:\"2026-07-20\"}} for model_b. Print each changed key as key: old -> new, then print the caution sentence. Show: {{out:limit: 31.0 -> 41.0\\ntrained_on: 4 -> 6\\nversion: v1 -> v2\\ntrained_date: 2026-07-05 -> 2026-07-20\\ntest_score: 0.5 -> 0.75\\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.}}.",
    "expected": "limit: 31.0 -> 41.0\ntrained_on: 4 -> 6\nversion: v1 -> v2\ntrained_date: 2026-07-05 -> 2026-07-20\ntest_score: 0.5 -> 0.75\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.",
    "require": {
      "re": /(?=[\s\S]*def\s+train_threshold\s*\()(?=[\s\S]*def\s+predict_row\s*\()(?=[\s\S]*def\s+score_model\s*\()(?=[\s\S]*def\s+changed_keys\s*\()(?=[\s\S]*train_threshold\s*\(\s*rows_a\s*\))(?=[\s\S]*train_threshold\s*\(\s*rows_b\s*\))(?=[\s\S]*changed_keys\s*\([^)]*\))(?=[\s\S]*"version")(?=[\s\S]*"test_score")/,
      "message": "Write the four helpers, stamp both models, and print the changed keys and the caution."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project: train the model",
    "ref": {
      "title": "project: train the model",
      "text": "Start the small project with eight hard-coded rows. Each row has a date, a count and a label.",
      "code": "model = train_threshold(rows)\nprint(\"rows:\", len(rows))\nprint(\"model:\", model)\nprint(\"limit:\", model[\"limit\"], \"trained_on:\", model[\"trained_on\"])",
      "line": "Start the small project with eight hard-coded rows"
    },
    "lesson": {
      "lead": "Start the small project with eight hard-coded rows. Each row has a date, a count and a label. Train a threshold model with train_threshold. The function returns the dict with limit 12.5 and trained_on 8. Print the row count, the model dict, the limit and the training-node count.",
      "steps": [
        "Set rows to the eight fixed project rows.",
        "Define train_threshold(rows) returning the threshold dict.",
        "Set model = train_threshold(rows).",
        "Print rows, model, limit and trained_on."
      ],
      "code": "rows = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\ndef train_threshold(rows):\n    main_rack = [row[\"count\"] for row in rows if row[\"label\"] == 0]\n    main_tray = [row[\"count\"] for row in rows if row[\"label\"] == 1]\n    limit = (sum(main_rack) / len(main_rack) + sum(main_tray) / len(main_tray)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\nmodel = train_threshold(rows)\nprint(\"rows:\", len(rows))\nprint(\"model:\", model)\nprint(\"limit:\", model[\"limit\"], \"trained_on:\", model[\"trained_on\"])",
      "tip": "The eight rows have five label 0 counts averaging 10.0 and three label 1 counts averaging 15.0. The midpoint is 12.5. The model dict has kind threshold, limit 12.5, below 0, above 1 and trained_on 8.",
      "output": "rows: 8\nmodel: {'kind': 'threshold', 'limit': 12.5, 'below': 0, 'above': 1, 'trained_on': 8}\nlimit: 12.5 trained_on: 8\n"
    },
    "task": "Use these eight fixed project rows for {{v:card}}: {{{s:\"date\"}}: {{s:\"2026-11-01\"}}, {{s:\"count\"}}: {{n:8}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-02\"}}, {{s:\"count\"}}: {{n:9}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-03\"}}, {{s:\"count\"}}: {{n:10}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-04\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-05\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-06\"}}, {{s:\"count\"}}: {{n:14}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-07\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-08\"}}, {{s:\"count\"}}: {{n:16}}, {{s:\"label\"}}: {{n:1}}}. Define {{fn:train_threshold}} with parameters {{v:card}}. Set {{v:model}} = {{fn:train_threshold}}({{v:card}}). Print {{s:\"rows:\"}}, {{fn:len}}({{v:card}}); {{s:\"model:\"}}, {{v:model}}; and {{s:\"limit:\"}}, {{v:model}}[{{s:\"limit\"}}], {{s:\"trained_on:\"}}, {{v:model}}[{{s:\"trained_on\"}}].\nShow these exact output lines:\n{{out:rows: 8\\nmodel: {'kind': 'threshold', 'limit': 12.5, 'below': 0, 'above': 1, 'trained_on': 8}\\nlimit: 12.5 trained_on: 8}}",
    "expected": "rows: 8\nmodel: {'kind': 'threshold', 'limit': 12.5, 'below': 0, 'above': 1, 'trained_on': 8}\nlimit: 12.5 trained_on: 8",
    "hint": "The label 0 mean is 10.0 and the label 1 mean is 15.0, so the limit is 12.5. The dict has trained_on 8.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*card = \[)(?=[^]*def train_threshold\(card\):)(?=[^]*model = train_threshold\(card\))(?=[^]*print\("rows:", len\(card\)\))(?=[^]*print\("model:", model\))(?=[^]*print\("limit:", model\["limit"\], "trained_on:", model\["trained_on"\]\))/,
      "message": "Train the project threshold model on the eight fixed card and print the dict and counts.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project: save and load",
    "ref": {
      "title": "project: save and load",
      "text": "Stamp the project model with version v1 and a hand-written trained date. Score it on the four held-out test rows and store test_score.",
      "code": "text = model_to_text(model)\nloaded = text_to_model(text)\nprint(\"saved lines:\", len(text.splitlines()))\nprint(\"loaded equals model:\", loaded == model)\nprint(\"valid:\", validate_model(loaded, required))",
      "line": "Stamp the project model with version v1 and a hand-written trained date"
    },
    "lesson": {
      "lead": "Stamp the project model with version v1 and a hand-written trained date. Score it on the four held-out test rows and store test_score. Turn the dict into key=value text lines, load it back in memory, and validate the loaded model. Print the line count, the equality check, the validation result and the loaded fields.",
      "steps": [
        "Set rows to the eight project rows and test_rows to the four held-out rows.",
        "Define train_threshold, predict_row, score_model, model_to_text, parse_value, text_to_model and validate_model.",
        "Set model = train_threshold(rows), add version v1, trained_date 2026-10-29 and test_score = score_model(model, test_rows).",
        "Set required to the eight keys. Save text = model_to_text(model), load loaded = text_to_model(text), and print the checks and loaded fields."
      ],
      "code": "rows = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\ntest_rows = [\n    {\"date\": \"2026-10-21\", \"count\": 13, \"label\": 1},\n    {\"date\": \"2026-10-22\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-23\", \"count\": 11, \"label\": 1},\n    {\"date\": \"2026-10-24\", \"count\": 15, \"label\": 1}\n]\ndef train_threshold(rows):\n    main_tub = [main_album[\"count\"] for main_album in rows if main_album[\"label\"] == 0]\n    main_binder = [main_album[\"count\"] for main_album in rows if main_album[\"label\"] == 1]\n    limit = (sum(main_tub) / len(main_tub) + sum(main_binder) / len(main_binder)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, main_album):\n    if \"count\" not in main_album:\n        raise ValueError(\"row is missing column: count\")\n    value = main_album[\"count\"]\n    if value < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for main_album in rows:\n        pred = predict_row(model, main_album)\n        if pred == main_album[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    lines = []\n    for key, value in model.items():\n        lines.append(str(key) + \"=\" + str(value))\n    return \"\\n\".join(lines)\ndef parse_value(text):\n    if text.isdigit():\n        return int(text)\n    try:\n        return float(text)\n    except ValueError:\n        return text\n\ndef text_to_model(text):\n    model = {}\n    for line in text.splitlines():\n        key, value = line.split(\"=\")\n        model[key] = parse_value(value)\n    return model\ndef validate_model(model, required):\n    for key in required:\n        if key not in model:\n            raise ValueError(\"model is missing key: \" + key)\n    if model[\"kind\"] != \"threshold\":\n        raise ValueError(\"kind must be threshold\")\n    if not isinstance(model[\"limit\"], (int, float)) or isinstance(model[\"limit\"], bool):\n        raise ValueError(\"limit must be a number\")\n    for key in [\"below\", \"above\"]:\n        if model[key] not in (0, 1) or isinstance(model[key], bool):\n            raise ValueError(key + \" must be 0 or 1\")\n    if not isinstance(model[\"trained_on\"], int) or isinstance(model[\"trained_on\"], bool) or model[\"trained_on\"] <= 0:\n        raise ValueError(\"trained_on must be a positive whole number\")\n    if \"version\" in model and (not isinstance(model[\"version\"], str) or not model[\"version\"]):\n        raise ValueError(\"version must be text\")\n    if \"trained_date\" in model and (not isinstance(model[\"trained_date\"], str) or not model[\"trained_date\"]):\n        raise ValueError(\"trained_date must be text\")\n    if \"test_score\" in model and (not isinstance(model[\"test_score\"], (int, float)) or isinstance(model[\"test_score\"], bool) or not (0 <= model[\"test_score\"] <= 1)):\n        raise ValueError(\"test_score must be a number from 0 to 1\")\n    return True\nmodel = train_threshold(rows)\nmodel[\"version\"] = \"v1\"\nmodel[\"trained_date\"] = \"2026-10-29\"\nmodel[\"test_score\"] = score_model(model, test_rows)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"version\", \"trained_date\", \"test_score\"]\ntext = model_to_text(model)\nloaded = text_to_model(text)\nprint(\"saved lines:\", len(text.splitlines()))\nprint(\"loaded equals model:\", loaded == model)\nprint(\"valid:\", validate_model(loaded, required))\nprint(\"loaded limit:\", loaded[\"limit\"], \"trained_on:\", loaded[\"trained_on\"], \"test_score:\", loaded[\"test_score\"])",
      "tip": "The stamped model has eight keys, so the text has 8 lines. The loaded dict equals the original and passes validation. The loaded limit is 12.5, trained_on is 8 and test_score is 0.75. The text stayed in memory.",
      "output": "saved lines: 8\nloaded equals model: True\nvalid: True\nloaded limit: 12.5 trained_on: 8 test_score: 0.75\n"
    },
    "task": "Use these eight training rows for {{v:badge}}: {{{s:\"date\"}}: {{s:\"2026-11-01\"}}, {{s:\"count\"}}: {{n:8}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-02\"}}, {{s:\"count\"}}: {{n:9}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-03\"}}, {{s:\"count\"}}: {{n:10}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-04\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-05\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-06\"}}, {{s:\"count\"}}: {{n:14}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-07\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-08\"}}, {{s:\"count\"}}: {{n:16}}, {{s:\"label\"}}: {{n:1}}}. Use these four held-out test rows for {{v:test_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-21\"}}, {{s:\"count\"}}: {{n:13}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-22\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-23\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-24\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}. Define {{fn:train_threshold}}, {{fn:predict_row}}, {{fn:score_model}}, {{fn:model_to_text}}, {{fn:parse_value}}, {{fn:text_to_model}} and {{fn:validate_model}}. Set {{v:model}} = {{fn:train_threshold}}({{v:badge}}), add {{v:model}}[{{s:\"version\"}}] = {{s:\"v1\"}}, {{v:model}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-29\"}} and {{v:model}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model}}, {{v:test_rows}}). Set {{v:required}} = [{{s:\"kind\"}}, {{s:\"limit\"}}, {{s:\"below\"}}, {{s:\"above\"}}, {{s:\"trained_on\"}}, {{s:\"version\"}}, {{s:\"trained_date\"}}, {{s:\"test_score\"}}]. Set {{v:my_bundle}} = {{fn:model_to_text}}({{v:model}}) and {{v:loaded}} = {{fn:text_to_model}}({{v:my_bundle}}). Print {{s:\"saved lines:\"}}, {{fn:len}}({{v:my_bundle}}.{{fn:splitlines}}()); {{s:\"loaded equals model:\"}}, {{v:loaded}} == model; {{s:\"valid:\"}}, {{fn:validate_model}}({{v:loaded}}, {{v:required}}); and {{s:\"loaded limit:\"}}, {{v:loaded}}[{{s:\"limit\"}}], {{s:\"trained_on:\"}}, {{v:loaded}}[{{s:\"trained_on\"}}], {{s:\"test_score:\"}}, {{v:loaded}}[{{s:\"test_score\"}}].\nShow these exact output lines:\n{{out:saved lines: 8\\nloaded equals model: true\\nvalid: true\\nloaded limit: 12.5 trained_on: 8 test_score: 0.75}}",
    "expected": "saved lines: 8\nloaded equals model: true\nvalid: true\nloaded limit: 12.5 trained_on: 8 test_score: 0.75",
    "hint": "The eight keys make 8 my_bundle lines. The loaded dict equals the original and passes validation. The loaded limit is 12.5, trained_on is 8 and test_score is 0.75.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*badge = \[)(?=[^]*test_rows = \[)(?=[^]*def train_threshold\(badge\):)(?=[^]*def predict_row\(model, row\):)(?=[^]*def score_model\(model, badge\):)(?=[^]*def model_to_text\(model\):)(?=[^]*def text_to_model\(my_bundle\):)(?=[^]*def validate_model\(model, required\):)(?=[^]*model = train_threshold\(badge\))(?=[^]*model\["version"\] = "v1")(?=[^]*model\["trained_date"\] = "2026-11-29")(?=[^]*model\["test_score"\] = score_model\(model, test_rows\))(?=[^]*required = \["kind", "limit", "below", "above", "trained_on", "version", "trained_date", "test_score"\])(?=[^]*my_bundle = model_to_text\(model\))(?=[^]*loaded = text_to_model\(my_bundle\))(?=[^]*print\("saved lines:", len\(my_bundle\.splitlines\(\)\)\))(?=[^]*print\("loaded equals model:", loaded == model\))(?=[^]*print\("valid:", validate_model\(loaded, required\)\))(?=[^]*print\("loaded limit:", loaded\["limit"\], "trained_on:", loaded\["trained_on"\], "test_score:", loaded\["test_score"\]\))/,
      "message": "Stamp, score, save to key=value lines, load back and validate the project model.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project: predict four rows",
    "ref": {
      "title": "project: predict four rows",
      "text": "Predict the four new project rows with the saved model. Print an aligned table header with date, count and pred.",
      "code": "print(\"date\".ljust(12) + \"count\".rjust(6) + \"pred\".rjust(6))\nfor main_docket, row in enumerate(new_rows):\n    label = predict_row(model, row)\n    if main_docket < 3:\n        print(row[\"date\"].ljust(12) + str(row[\"count\"]).rjust(6) + str(label).rjust(6))",
      "line": "Predict the four new project rows with the saved model"
    },
    "lesson": {
      "lead": "Predict the four new project rows with the saved model. Print an aligned table header with date, count and pred. Show the first three aligned rows, count all four labels, and print the counts of 1s and 0s. The aligned columns make the rows easy to scan.",
      "steps": [
        "Set rows to the eight project rows and new_rows to the four fixed new rows.",
        "Define train_threshold(rows) and predict_row(model, row). Set model = train_threshold(rows).",
        "Print the aligned header with date ljust 12, count rjust 6 and pred rjust 6. Loop over new_rows with enumerate, predict each label, count ones and zeros, and print the first three aligned rows.",
        "Print ones and zeros."
      ],
      "code": "rows = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\nnew_rows = [\n    {\"date\": \"2026-10-25\", \"count\": 10},\n    {\"date\": \"2026-10-26\", \"count\": 13},\n    {\"date\": \"2026-10-27\", \"count\": 12},\n    {\"date\": \"2026-10-28\", \"count\": 16}\n]\ndef train_threshold(rows):\n    main_ledger = [row[\"count\"] for row in rows if row[\"label\"] == 0]\n    main_register = [row[\"count\"] for row in rows if row[\"label\"] == 1]\n    limit = (sum(main_ledger) / len(main_ledger) + sum(main_register) / len(main_register)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    main_ticket = row[\"count\"]\n    if main_ticket < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\nmodel = train_threshold(rows)\nprint(\"date\".ljust(12) + \"count\".rjust(6) + \"pred\".rjust(6))\nones = 0\nzeros = 0\nfor main_voucher, row in enumerate(new_rows):\n    label = predict_row(model, row)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\n    if main_voucher < 3:\n        print(row[\"date\"].ljust(12) + str(row[\"count\"]).rjust(6) + str(label).rjust(6))\nprint(\"ones:\", ones, \"zeros:\", zeros)",
      "tip": "The four new counts are 10, 13, 12 and 16. They give labels 0, 1, 0 and 1, so ones is 2 and zeros is 2. The first three aligned rows are 2026-10-25 with 10 and 0, 2026-10-26 with 13 and 1, and 2026-10-27 with 12 and 0.",
      "output": "date         count  pred\n2026-10-25      10     0\n2026-10-26      13     1\n2026-10-27      12     0\nones: 2 zeros: 2\n"
    },
    "task": "Use these eight training rows for {{v:my_carton}}: {{{s:\"date\"}}: {{s:\"2026-11-01\"}}, {{s:\"count\"}}: {{n:8}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-02\"}}, {{s:\"count\"}}: {{n:9}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-03\"}}, {{s:\"count\"}}: {{n:10}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-04\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-05\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-06\"}}, {{s:\"count\"}}: {{n:14}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-07\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-08\"}}, {{s:\"count\"}}: {{n:16}}, {{s:\"label\"}}: {{n:1}}}. Use these four new rows for {{v:new_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-25\"}}, {{s:\"count\"}}: {{n:10}}}; {{{s:\"date\"}}: {{s:\"2026-11-26\"}}, {{s:\"count\"}}: {{n:13}}}; {{{s:\"date\"}}: {{s:\"2026-11-27\"}}, {{s:\"count\"}}: {{n:12}}}; {{{s:\"date\"}}: {{s:\"2026-11-28\"}}, {{s:\"count\"}}: {{n:16}}}. Define {{fn:train_threshold}} with parameters my_carton and {{fn:predict_row}} with parameters model, {{v:my_package}}. Set {{v:model}} = {{fn:train_threshold}}({{v:my_carton}}). Print {{s:\"date\"}}.{{fn:ljust}}({{n:12}}) + {{s:\"count\"}}.{{fn:rjust}}({{n:6}}) + {{s:\"pred\"}}.{{fn:rjust}}({{n:6}}). Loop over {{v:new_rows}} with enumerate, {{fn:predict}} each label, {{v:my_parcel}} ones and zeros, and print the first three aligned my_carton with date ljust {{n:12}}, {{v:my_parcel}} rjust {{n:6}} and pred rjust {{n:6}}. Print {{s:\"ones:\"}}, {{v:ones}}, {{s:\"zeros:\"}}, {{v:zeros}}.\nShow these exact output lines:\n{{out:date count pred\\n2026-11-25 10 0\\n2026-11-26 13 1\\n2026-11-27 12 0\\nones: 2 zeros: 2}}",
    "expected": "date count pred\n2026-11-25 10 0\n2026-11-26 13 1\n2026-11-27 12 0\nones: 2 zeros: 2",
    "hint": "The counts 10, 13, 12 and 16 give labels 0, 1, 0 and 1. The first three aligned my_carton use dates 2026-11-25, 2026-11-26 and 2026-11-27. Print ones 2 and zeros 2.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_carton = \[)(?=[^]*new_rows = \[)(?=[^]*def train_threshold\(my_carton\):)(?=[^]*def predict_row\(model, my_package\):)(?=[^]*model = train_threshold\(my_carton\))(?=[^]*print\("date"\.ljust\(12\) \+ "count"\.rjust\(6\) \+ "pred"\.rjust\(6\)\))(?=[^]*for i, my_package in enumerate\(new_rows\):)(?=[^]*label = predict_row\(model, my_package\))(?=[^]*if i < 3:)(?=[^]*print\(my_package\["date"\]\.ljust\(12\) \+ str\(my_package\["count"\]\)\.rjust\(6\) \+ str\(label\)\.rjust\(6\)\))(?=[^]*print\("ones:", ones, "zeros:", zeros\))/,
      "message": "Predict four new project my_carton, print three aligned my_carton and print the counts of 1s and 0s.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: second model",
    "ref": {
      "title": "project: second model",
      "text": "Train a second model on ten different hard-coded rows. Stamp it with version v2 and its own hand-written trained date.",
      "code": "changed = changed_keys(model_a, model_b)\nfor key in changed:\n    print(key + \":\", model_a[key], \"->\", model_b[key])",
      "line": "Train a second model on ten different hard-coded rows"
    },
    "lesson": {
      "lead": "Train a second model on ten different hard-coded rows. Stamp it with version v2 and its own hand-written trained date. Score it on the same four held-out test rows. Compare the two full dicts key by key and print only the keys that differ, with old and new values.",
      "steps": [
        "Set rows to the eight project rows, alt_rows to the ten alternate rows, and test_rows to the four held-out rows.",
        "Define train_threshold, predict_row, score_model and changed_keys.",
        "Build model_a with version v1, trained_date 2026-10-29 and test_score. Build model_b with version v2, trained_date 2026-10-21 and test_score.",
        "Set changed = changed_keys(model_a, model_b). Loop over changed and print key + \":\", model_a[key], \"->\", model_b[key]."
      ],
      "code": "rows = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\nalt_rows = [\n    {\"date\": \"2026-10-11\", \"count\": 20, \"label\": 0},\n    {\"date\": \"2026-10-12\", \"count\": 21, \"label\": 0},\n    {\"date\": \"2026-10-13\", \"count\": 22, \"label\": 0},\n    {\"date\": \"2026-10-14\", \"count\": 23, \"label\": 0},\n    {\"date\": \"2026-10-15\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-10-16\", \"count\": 25, \"label\": 0},\n    {\"date\": \"2026-10-17\", \"count\": 27, \"label\": 1},\n    {\"date\": \"2026-10-18\", \"count\": 28, \"label\": 1},\n    {\"date\": \"2026-10-19\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-10-20\", \"count\": 30, \"label\": 1}\n]\ntest_rows = [\n    {\"date\": \"2026-10-21\", \"count\": 13, \"label\": 1},\n    {\"date\": \"2026-10-22\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-23\", \"count\": 11, \"label\": 1},\n    {\"date\": \"2026-10-24\", \"count\": 15, \"label\": 1}\n]\ndef train_threshold(rows):\n    main_receipt = [main_invoice[\"count\"] for main_invoice in rows if main_invoice[\"label\"] == 0]\n    main_memo = [main_invoice[\"count\"] for main_invoice in rows if main_invoice[\"label\"] == 1]\n    limit = (sum(main_receipt) / len(main_receipt) + sum(main_memo) / len(main_memo)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, main_invoice):\n    if \"count\" not in main_invoice:\n        raise ValueError(\"row is missing column: count\")\n    main_card = main_invoice[\"count\"]\n    if main_card < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for main_invoice in rows:\n        pred = predict_row(model, main_invoice)\n        if pred == main_invoice[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef changed_keys(a, main_badge):\n    keys = list(a.keys())\n    for key in main_badge.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != main_badge.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-10-29\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nmodel_b = train_threshold(alt_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-10-21\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nchanged = changed_keys(model_a, model_b)\nfor key in changed:\n    print(key + \":\", model_a[key], \"->\", model_b[key])",
      "tip": "The limit changes from 12.5 to 25.5, trained_on from 8 to 10, version from v1 to v2, trained_date from 2026-10-29 to 2026-10-21, and test_score from 0.75 to 0.25. The keys kind, below and above are equal, so they do not print.",
      "output": "limit: 12.5 -> 25.5\ntrained_on: 8 -> 10\nversion: v1 -> v2\ntrained_date: 2026-10-29 -> 2026-10-21\ntest_score: 0.75 -> 0.25\n"
    },
    "task": "Use these eight my_packet for {{v:my_packet}}: {{{s:\"date\"}}: {{s:\"2026-11-01\"}}, {{s:\"count\"}}: {{n:8}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-02\"}}, {{s:\"count\"}}: {{n:9}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-03\"}}, {{s:\"count\"}}: {{n:10}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-04\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-05\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-06\"}}, {{s:\"count\"}}: {{n:14}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-07\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-08\"}}, {{s:\"count\"}}: {{n:16}}, {{s:\"label\"}}: {{n:1}}}. Use these ten my_packet for {{v:alt_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-11\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-12\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-13\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-14\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-15\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-16\"}}, {{s:\"count\"}}: {{n:25}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-17\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-18\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-19\"}}, {{s:\"count\"}}: {{n:29}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-20\"}}, {{s:\"count\"}}: {{n:30}}, {{s:\"label\"}}: {{n:1}}}. Use these four test rows for {{v:test_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-21\"}}, {{s:\"count\"}}: {{n:13}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-22\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-23\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-24\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}. Define {{fn:train_threshold}}, {{fn:predict_row}}, {{fn:score_model}} and {{fn:changed_keys}}. Build {{v:model_a}} = {{fn:train_threshold}}({{v:my_packet}}) with {{v:model_a}}[{{s:\"version\"}}] = {{s:\"v1\"}}, {{v:model_a}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-29\"}} and {{v:model_a}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model_a}}, {{v:test_rows}}). Build {{v:model_b}} = {{fn:train_threshold}}({{v:alt_rows}}) with {{v:model_b}}[{{s:\"version\"}}] = {{s:\"v2\"}}, {{v:model_b}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-21\"}} and {{v:model_b}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model_b}}, {{v:test_rows}}). Set {{v:changed}} = {{fn:changed_keys}}({{v:model_a}}, {{v:model_b}}). Loop over changed and print my_crate + {{s:\":\"}}, {{v:model_a}}[{{v:my_crate}}], {{s:\"->\"}}, {{v:model_b}}[{{v:my_crate}}].\nShow these exact output lines:\n{{out:limit: 12.5 -> 25.5\\ntrained_on: 8 -> 10\\nversion: v1 -> v2\\ntrained_date: 2026-11-29 -> 2026-11-21\\ntest_score: 0.75 -> 0.25}}",
    "expected": "limit: 12.5 -> 25.5\ntrained_on: 8 -> 10\nversion: v1 -> v2\ntrained_date: 2026-11-29 -> 2026-11-21\ntest_score: 0.75 -> 0.25",
    "hint": "The changed keys are limit 12.5 to 25.5, trained_on 8 to 10, version v1 to v2, trained_date 2026-11-29 to 2026-11-21, and test_score 0.75 to 0.25.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*my_packet = \[)(?=[^]*alt_rows = \[)(?=[^]*test_rows = \[)(?=[^]*def train_threshold\(my_packet\):)(?=[^]*def predict_row\(model, row\):)(?=[^]*def score_model\(model, my_packet\):)(?=[^]*def changed_keys\(a, b\):)(?=[^]*model_a = train_threshold\(my_packet\))(?=[^]*model_a\["version"\] = "v1")(?=[^]*model_a\["trained_date"\] = "2026-11-29")(?=[^]*model_a\["test_score"\] = score_model\(model_a, test_rows\))(?=[^]*model_b = train_threshold\(alt_rows\))(?=[^]*model_b\["version"\] = "v2")(?=[^]*model_b\["trained_date"\] = "2026-11-21")(?=[^]*model_b\["test_score"\] = score_model\(model_b, test_rows\))(?=[^]*changed = changed_keys\(model_a, model_b\))(?=[^]*for my_crate in changed:)(?=[^]*print\(my_crate \+ ":", model_a\[my_crate\], "->", model_b\[my_crate\]\))/,
      "message": "Train a second project model on different my_packet, stamp and score it, then print only the keys that differ.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project: compact report",
    "ref": {
      "title": "project: compact report",
      "text": "Print a compact project report.",
      "code": "print(\"rows:\", len(rows))\nprint(\"model limit:\", loaded[\"limit\"], \"trained_on:\", loaded[\"trained_on\"], \"test_score:\", loaded[\"test_score\"])\nprint(\"loaded equals model:\", loaded == model)\nprint(\"valid:\", validate_model(loaded, required))",
      "line": "Print a compact project report"
    },
    "lesson": {
      "lead": "Print a compact project report. Show the row count, the loaded model's limit, training-node count and test score, the round-trip and validation checks, the counts of 1s and 0s from four new rows, the changed keys against the second model, and the caution sentence. Keep every line short and plain.",
      "steps": [
        "Set rows, test_rows, new_rows and alt_rows to the fixed project data.",
        "Define train_threshold, predict_row, score_model, model_to_text, parse_value, text_to_model, validate_model and changed_keys. Build model_a with version v1, trained_date 2026-10-29 and test_score. Save to text, load, validate with the eight required keys.",
        "Predict new_rows with predict_row and count ones and zeros.",
        "Build model_b with version v2, trained_date 2026-10-21 and test_score. Compare changed keys. Print rows, model limit/trained_on/test_score, loaded equals model, valid, ones/zeros, changed keys and the exact caution sentence."
      ],
      "code": "rows = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\nalt_rows = [\n    {\"date\": \"2026-10-11\", \"count\": 20, \"label\": 0},\n    {\"date\": \"2026-10-12\", \"count\": 21, \"label\": 0},\n    {\"date\": \"2026-10-13\", \"count\": 22, \"label\": 0},\n    {\"date\": \"2026-10-14\", \"count\": 23, \"label\": 0},\n    {\"date\": \"2026-10-15\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-10-16\", \"count\": 25, \"label\": 0},\n    {\"date\": \"2026-10-17\", \"count\": 27, \"label\": 1},\n    {\"date\": \"2026-10-18\", \"count\": 28, \"label\": 1},\n    {\"date\": \"2026-10-19\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-10-20\", \"count\": 30, \"label\": 1}\n]\ntest_rows = [\n    {\"date\": \"2026-10-21\", \"count\": 13, \"label\": 1},\n    {\"date\": \"2026-10-22\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-23\", \"count\": 11, \"label\": 1},\n    {\"date\": \"2026-10-24\", \"count\": 15, \"label\": 1}\n]\nnew_rows = [\n    {\"date\": \"2026-10-25\", \"count\": 10},\n    {\"date\": \"2026-10-26\", \"count\": 13},\n    {\"date\": \"2026-10-27\", \"count\": 12},\n    {\"date\": \"2026-10-28\", \"count\": 16}\n]\ndef train_threshold(rows):\n    raw_bundle = [row[\"count\"] for row in rows if row[\"label\"] == 0]\n    raw_package = [row[\"count\"] for row in rows if row[\"label\"] == 1]\n    limit = (sum(raw_bundle) / len(raw_bundle) + sum(raw_package) / len(raw_package)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    raw_parcel = row[\"count\"]\n    if raw_parcel < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        pred = predict_row(model, row)\n        if pred == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    lines = []\n    for raw_packet, raw_parcel in model.items():\n        lines.append(str(raw_packet) + \"=\" + str(raw_parcel))\n    return \"\\n\".join(lines)\ndef parse_value(text):\n    if text.isdigit():\n        return int(text)\n    try:\n        return float(text)\n    except ValueError:\n        return text\n\ndef text_to_model(text):\n    model = {}\n    for line in text.splitlines():\n        raw_packet, raw_parcel = line.split(\"=\")\n        model[raw_packet] = parse_value(raw_parcel)\n    return model\ndef validate_model(model, required):\n    for raw_packet in required:\n        if raw_packet not in model:\n            raise ValueError(\"model is missing key: \" + raw_packet)\n    if model[\"kind\"] != \"threshold\":\n        raise ValueError(\"kind must be threshold\")\n    if not isinstance(model[\"limit\"], (int, float)) or isinstance(model[\"limit\"], bool):\n        raise ValueError(\"limit must be a number\")\n    for raw_packet in [\"below\", \"above\"]:\n        if model[raw_packet] not in (0, 1) or isinstance(model[raw_packet], bool):\n            raise ValueError(raw_packet + \" must be 0 or 1\")\n    if not isinstance(model[\"trained_on\"], int) or isinstance(model[\"trained_on\"], bool) or model[\"trained_on\"] <= 0:\n        raise ValueError(\"trained_on must be a positive whole number\")\n    if \"version\" in model and (not isinstance(model[\"version\"], str) or not model[\"version\"]):\n        raise ValueError(\"version must be text\")\n    if \"trained_date\" in model and (not isinstance(model[\"trained_date\"], str) or not model[\"trained_date\"]):\n        raise ValueError(\"trained_date must be text\")\n    if \"test_score\" in model and (not isinstance(model[\"test_score\"], (int, float)) or isinstance(model[\"test_score\"], bool) or not (0 <= model[\"test_score\"] <= 1)):\n        raise ValueError(\"test_score must be a number from 0 to 1\")\n    return True\ndef changed_keys(a, raw_chest):\n    keys = list(a.keys())\n    for raw_packet in raw_chest.keys():\n        if raw_packet not in keys:\n            keys.append(raw_packet)\n    changed = []\n    for raw_packet in keys:\n        if a.get(raw_packet) != raw_chest.get(raw_packet):\n            changed.append(raw_packet)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-10-29\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"version\", \"trained_date\", \"test_score\"]\ntext = model_to_text(model_a)\nloaded = text_to_model(text)\nones = 0\nzeros = 0\nfor row in new_rows:\n    label = predict_row(loaded, row)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\nmodel_b = train_threshold(alt_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-10-21\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nchanged = changed_keys(model_a, model_b)\nprint(\"rows:\", len(rows))\nprint(\"model limit:\", loaded[\"limit\"], \"trained_on:\", loaded[\"trained_on\"], \"test_score:\", loaded[\"test_score\"])\nprint(\"loaded equals model:\", loaded == model_a)\nprint(\"valid:\", validate_model(loaded, required))\nprint(\"ones:\", ones, \"zeros:\", zeros)\nprint(\"changed keys:\", changed)\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")",
      "tip": "The compact report shows 8 rows, limit 12.5, trained_on 8 and test_score 0.75. The loaded model equals the original and is valid. The four new rows give two 1s and two 0s. The changed keys are limit, trained_on, version, trained_date and test_score. The caution closes the report.",
      "output": "rows: 8\nmodel limit: 12.5 trained_on: 8 test_score: 0.75\nloaded equals model: True\nvalid: True\nones: 2 zeros: 2\nchanged keys: ['limit', 'trained_on', 'version', 'trained_date', 'test_score']\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\n"
    },
    "task": "Use these eight rows for {{v:rows}}: {{{s:\"date\"}}: {{s:\"2026-11-01\"}}, {{s:\"count\"}}: {{n:8}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-02\"}}, {{s:\"count\"}}: {{n:9}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-03\"}}, {{s:\"count\"}}: {{n:10}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-04\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-05\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-06\"}}, {{s:\"count\"}}: {{n:14}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-07\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-08\"}}, {{s:\"count\"}}: {{n:16}}, {{s:\"label\"}}: {{n:1}}}. Use these ten alternate rows for {{v:alt_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-11\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-12\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-13\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-14\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-15\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-16\"}}, {{s:\"count\"}}: {{n:25}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-17\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-18\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-19\"}}, {{s:\"count\"}}: {{n:29}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-20\"}}, {{s:\"count\"}}: {{n:30}}, {{s:\"label\"}}: {{n:1}}}. Use these four test rows for {{v:test_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-21\"}}, {{s:\"count\"}}: {{n:13}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-22\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-23\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-24\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}. Use these four new rows for {{v:new_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-25\"}}, {{s:\"count\"}}: {{n:10}}}; {{{s:\"date\"}}: {{s:\"2026-11-26\"}}, {{s:\"count\"}}: {{n:13}}}; {{{s:\"date\"}}: {{s:\"2026-11-27\"}}, {{s:\"count\"}}: {{n:12}}}; {{{s:\"date\"}}: {{s:\"2026-11-28\"}}, {{s:\"count\"}}: {{n:16}}}. Define {{fn:train_threshold}}, {{fn:predict_row}}, {{fn:score_model}}, {{fn:model_to_text}}, {{fn:parse_value}}, {{fn:text_to_model}}, {{fn:validate_model}} and {{fn:changed_keys}}. Build {{v:model_a}} = {{fn:train_threshold}}({{v:rows}}) with {{v:model_a}}[{{s:\"version\"}}] = {{s:\"v1\"}}, {{v:model_a}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-29\"}} and {{v:model_a}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model_a}}, {{v:test_rows}}). Set {{v:required}} = [{{s:\"kind\"}}, {{s:\"limit\"}}, {{s:\"below\"}}, {{s:\"above\"}}, {{s:\"trained_on\"}}, {{s:\"version\"}}, {{s:\"trained_date\"}}, {{s:\"test_score\"}}]. Set {{v:my_chest}} = {{fn:model_to_text}}({{v:model_a}}) and {{v:loaded}} = {{fn:text_to_model}}({{v:my_chest}}). Predict {{v:new_rows}} using the function {{fn:predict_row}} on loaded, {{v:my_trunk}} and count ones and {{v:zeros}}. Build {{v:model_b}} = {{fn:train_threshold}}({{v:alt_rows}}) with {{v:model_b}}[{{s:\"version\"}}] = {{s:\"v2\"}}, {{v:model_b}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-21\"}} and {{v:model_b}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model_b}}, {{v:test_rows}}). Set {{v:changed}} = {{fn:changed_keys}}({{v:model_a}}, {{v:model_b}}). Print {{s:\"rows:\"}}, {{fn:len}}({{v:rows}}); {{s:\"model limit:\"}}, {{v:loaded}}[{{s:\"limit\"}}], {{s:\"trained_on:\"}}, {{v:loaded}}[{{s:\"trained_on\"}}], {{s:\"test_score:\"}}, {{v:loaded}}[{{s:\"test_score\"}}]; {{s:\"loaded equals model:\"}}, {{v:loaded}} == {{v:model_a}}; {{s:\"valid:\"}}, {{fn:validate_model}}({{v:loaded}}, {{v:required}}); {{s:\"ones:\"}}, {{v:ones}}, {{s:\"zeros:\"}}, {{v:zeros}}; {{s:\"changed keys:\"}}, {{v:changed}}; and the exact caution sentence: a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\nShow these exact output lines:\n{{out:rows: 8\\nmodel limit: 12.5 trained_on: 8 test_score: 0.75\\nloaded equals model: true\\nvalid: true\\nones: 2 zeros: 2\\nchanged keys: ['limit', 'trained_on', 'version', 'trained_date', 'test_score']\\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.}}",
    "expected": "rows: 8\nmodel limit: 12.5 trained_on: 8 test_score: 0.75\nloaded equals model: true\nvalid: true\nones: 2 zeros: 2\nchanged keys: ['limit', 'trained_on', 'version', 'trained_date', 'test_score']\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.",
    "hint": "The compact report shows 8 rows, limit 12.5, trained_on 8 and test_score 0.75. The loaded model equals the original and is valid. The new rows give two 1s and two 0s. The changed keys are limit, trained_on, version, trained_date and test_score.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*alt_rows = \[)(?=[^]*test_rows = \[)(?=[^]*new_rows = \[)(?=[^]*def train_threshold\(rows\):)(?=[^]*def predict_row\(model, my_trunk\):)(?=[^]*def score_model\(model, rows\):)(?=[^]*def model_to_text\(model\):)(?=[^]*def text_to_model\(my_chest\):)(?=[^]*def validate_model\(model, required\):)(?=[^]*def changed_keys\(a, b\):)(?=[^]*model_a = train_threshold\(rows\))(?=[^]*model_a\["version"\] = "v1")(?=[^]*model_a\["trained_date"\] = "2026-11-29")(?=[^]*model_a\["test_score"\] = score_model\(model_a, test_rows\))(?=[^]*my_chest = model_to_text\(model_a\))(?=[^]*loaded = text_to_model\(my_chest\))(?=[^]*for my_trunk in new_rows:)(?=[^]*label = predict_row\(loaded, my_trunk\))(?=[^]*model_b = train_threshold\(alt_rows\))(?=[^]*model_b\["version"\] = "v2")(?=[^]*model_b\["trained_date"\] = "2026-11-21")(?=[^]*model_b\["test_score"\] = score_model\(model_b, test_rows\))(?=[^]*changed = changed_keys\(model_a, model_b\))(?=[^]*print\("rows:", len\(rows\)\))(?=[^]*print\("model limit:", loaded\["limit"\], "trained_on:", loaded\["trained_on"\], "test_score:", loaded\["test_score"\]\))(?=[^]*print\("loaded equals model:", loaded == model_a\))(?=[^]*print\("valid:", validate_model\(loaded, required\)\))(?=[^]*print\("ones:", ones, "zeros:", zeros\))(?=[^]*print\("changed keys:", changed\))(?=[^]*print\("a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it\."\))/,
      "message": "Build the compact project report with save, load, validation, predictions, second model, changed keys and caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "compact saved model report",
    "intro": "Train, save and reload one model, predict two rows, then compare a second model.",
    "task": "Helpers: train_threshold, predict_row, score_model, model_to_text, text_to_model, validate_model, changed_keys. Rows are dicts with keys date, count and label. Set {{v:rows}} to count/label rows 14/0, 16/0, 20/1, 22/1; {{v:alt_rows}} to 14/0, 16/0, 18/0, 22/1, 24/1, 26/1; {{v:test_rows}} to 16/0, 18/1, 21/1, 24/1. Set {{v:new_rows}} to rows {{s:\"2026-12-02\"}}/17 and {{s:\"2026-12-03\"}}/18. Train {{v:model_a}} on rows with {{s:\"version\"}} {{s:\"v1\"}}, {{s:\"trained_date\"}} {{s:\"2026-11-15\"}} and {{s:\"test_score\"}}; train {{v:model_b}} on alt_rows with {{s:\"v2\"}}, {{s:\"2026-11-28\"}} and its test_score. Save model_a with model_to_text; reload with text_to_model; print {{s:\"ok:\"}} for loaded == model_a and validate_model. Print {{s:\"date count pred\"}}, then each new row's date, count and label, then ones and zeros. Print each changed key as key: old -> new. Show: {{out:ok: true\\ndate count pred\\n2026-12-02 17 0\\n2026-12-03 18 1\\nones: 1 zeros: 1\\nlimit: 18.0 -> 20.0\\ntrained_on: 4 -> 6\\nversion: v1 -> v2\\ntrained_date: 2026-11-15 -> 2026-11-28\\ntest_score: 1.0 -> 0.75}}.",
    "expected": "ok: true\ndate count pred\n2026-12-02 17 0\n2026-12-03 18 1\nones: 1 zeros: 1\nlimit: 18.0 -> 20.0\ntrained_on: 4 -> 6\nversion: v1 -> v2\ntrained_date: 2026-11-15 -> 2026-11-28\ntest_score: 1.0 -> 0.75",
    "require": {
      "re": /(?=[\s\S]*def\s+train_threshold\s*\()(?=[\s\S]*def\s+predict_row\s*\()(?=[\s\S]*def\s+score_model\s*\()(?=[\s\S]*def\s+model_to_text\s*\()(?=[\s\S]*def\s+text_to_model\s*\()(?=[\s\S]*def\s+validate_model\s*\()(?=[\s\S]*def\s+changed_keys\s*\()(?=[\s\S]*model_to_text\s*\([^)]*\))(?=[\s\S]*text_to_model\s*\([^)]*\))(?=[\s\S]*changed_keys\s*\([^)]*\))/,
      "message": "Write the saved-model helpers, save and reload model_a, predict two rows and compare model_b."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project: full report",
    "ref": {
      "title": "project: full report",
      "text": "Print the full project report. Show the row count, the loaded model dict, the saved line count, the round-trip equality check and the validation result.",
      "code": "print(\"rows:\", len(rows))\nprint(\"model:\", loaded)\nprint(\"saved lines:\", len(text.splitlines()))\nprint(\"loaded equals model:\", loaded == model_a)\nprint(\"valid:\", validate_model(loaded, required))",
      "line": "Print the full project report"
    },
    "lesson": {
      "lead": "Print the full project report. Show the row count, the loaded model dict, the saved line count, the round-trip equality check and the validation result. Print the aligned header and the first three new rows, then the counts of 1s and 0s. Compare the second model key by key, print only the differing keys, and close with the caution sentence.",
      "steps": [
        "Set rows, alt_rows, test_rows and new_rows to the fixed project data.",
        "Define train_threshold, predict_row, score_model, model_to_text, parse_value, text_to_model, validate_model and changed_keys. Build model_a with version v1, trained_date 2026-10-29 and test_score. Save to text, load and validate with the eight required keys.",
        "Print rows, model, saved lines, loaded equals model, valid, the aligned header and first three new rows, and ones and zeros.",
        "Build model_b with version v2, trained_date 2026-10-21 and test_score. Print each changed key as key: old -> new, then the exact caution sentence."
      ],
      "code": "rows = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\nalt_rows = [\n    {\"date\": \"2026-10-11\", \"count\": 20, \"label\": 0},\n    {\"date\": \"2026-10-12\", \"count\": 21, \"label\": 0},\n    {\"date\": \"2026-10-13\", \"count\": 22, \"label\": 0},\n    {\"date\": \"2026-10-14\", \"count\": 23, \"label\": 0},\n    {\"date\": \"2026-10-15\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-10-16\", \"count\": 25, \"label\": 0},\n    {\"date\": \"2026-10-17\", \"count\": 27, \"label\": 1},\n    {\"date\": \"2026-10-18\", \"count\": 28, \"label\": 1},\n    {\"date\": \"2026-10-19\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-10-20\", \"count\": 30, \"label\": 1}\n]\ntest_rows = [\n    {\"date\": \"2026-10-21\", \"count\": 13, \"label\": 1},\n    {\"date\": \"2026-10-22\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-23\", \"count\": 11, \"label\": 1},\n    {\"date\": \"2026-10-24\", \"count\": 15, \"label\": 1}\n]\nnew_rows = [\n    {\"date\": \"2026-10-25\", \"count\": 10},\n    {\"date\": \"2026-10-26\", \"count\": 13},\n    {\"date\": \"2026-10-27\", \"count\": 12},\n    {\"date\": \"2026-10-28\", \"count\": 16}\n]\ndef train_threshold(rows):\n    raw_trunk = [row[\"count\"] for row in rows if row[\"label\"] == 0]\n    raw_locker = [row[\"count\"] for row in rows if row[\"label\"] == 1]\n    limit = (sum(raw_trunk) / len(raw_trunk) + sum(raw_locker) / len(raw_locker)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    raw_drawer = row[\"count\"]\n    if raw_drawer < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        pred = predict_row(model, row)\n        if pred == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    lines = []\n    for key, raw_drawer in model.items():\n        lines.append(str(key) + \"=\" + str(raw_drawer))\n    return \"\\n\".join(lines)\ndef parse_value(text):\n    if text.isdigit():\n        return int(text)\n    try:\n        return float(text)\n    except ValueError:\n        return text\n\ndef text_to_model(text):\n    model = {}\n    for line in text.splitlines():\n        key, raw_drawer = line.split(\"=\")\n        model[key] = parse_value(raw_drawer)\n    return model\ndef validate_model(model, required):\n    for key in required:\n        if key not in model:\n            raise ValueError(\"model is missing key: \" + key)\n    if model[\"kind\"] != \"threshold\":\n        raise ValueError(\"kind must be threshold\")\n    if not isinstance(model[\"limit\"], (int, float)) or isinstance(model[\"limit\"], bool):\n        raise ValueError(\"limit must be a number\")\n    for key in [\"below\", \"above\"]:\n        if model[key] not in (0, 1) or isinstance(model[key], bool):\n            raise ValueError(key + \" must be 0 or 1\")\n    if not isinstance(model[\"trained_on\"], int) or isinstance(model[\"trained_on\"], bool) or model[\"trained_on\"] <= 0:\n        raise ValueError(\"trained_on must be a positive whole number\")\n    if \"version\" in model and (not isinstance(model[\"version\"], str) or not model[\"version\"]):\n        raise ValueError(\"version must be text\")\n    if \"trained_date\" in model and (not isinstance(model[\"trained_date\"], str) or not model[\"trained_date\"]):\n        raise ValueError(\"trained_date must be text\")\n    if \"test_score\" in model and (not isinstance(model[\"test_score\"], (int, float)) or isinstance(model[\"test_score\"], bool) or not (0 <= model[\"test_score\"] <= 1)):\n        raise ValueError(\"test_score must be a number from 0 to 1\")\n    return True\ndef changed_keys(a, raw_rack):\n    keys = list(a.keys())\n    for key in raw_rack.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != raw_rack.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-10-29\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"version\", \"trained_date\", \"test_score\"]\ntext = model_to_text(model_a)\nloaded = text_to_model(text)\nprint(\"rows:\", len(rows))\nprint(\"model:\", loaded)\nprint(\"saved lines:\", len(text.splitlines()))\nprint(\"loaded equals model:\", loaded == model_a)\nprint(\"valid:\", validate_model(loaded, required))\nprint(\"date\".ljust(12) + \"count\".rjust(6) + \"pred\".rjust(6))\nones = 0\nzeros = 0\nfor raw_tray, row in enumerate(new_rows):\n    label = predict_row(loaded, row)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\n    if raw_tray < 3:\n        print(row[\"date\"].ljust(12) + str(row[\"count\"]).rjust(6) + str(label).rjust(6))\nprint(\"ones:\", ones, \"zeros:\", zeros)\nmodel_b = train_threshold(alt_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-10-21\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nchanged = changed_keys(model_a, model_b)\nfor key in changed:\n    print(key + \":\", model_a[key], \"->\", model_b[key])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")",
      "tip": "The report shows 8 rows, the loaded model with limit 12.5, trained_on 8 and test_score 0.75, 8 saved lines, True for the round trip and True for valid. The first three aligned rows are 2026-10-25 with 10 and 0, 2026-10-26 with 13 and 1, and 2026-10-27 with 12 and 0. The counts are two 1s and two 0s. The changed keys are limit, trained_on, version, trained_date and test_score. The caution closes the report.",
      "output": "rows: 8\nmodel: {'kind': 'threshold', 'limit': 12.5, 'below': 0, 'above': 1, 'trained_on': 8, 'version': 'v1', 'trained_date': '2026-10-29', 'test_score': 0.75}\nsaved lines: 8\nloaded equals model: True\nvalid: True\ndate         count  pred\n2026-10-25      10     0\n2026-10-26      13     1\n2026-10-27      12     0\nones: 2 zeros: 2\nlimit: 12.5 -> 25.5\ntrained_on: 8 -> 10\nversion: v1 -> v2\ntrained_date: 2026-10-29 -> 2026-10-21\ntest_score: 0.75 -> 0.25\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\n"
    },
    "task": "Use these eight rows for {{v:rows}}: {{{s:\"date\"}}: {{s:\"2026-11-01\"}}, {{s:\"count\"}}: {{n:8}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-02\"}}, {{s:\"count\"}}: {{n:9}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-03\"}}, {{s:\"count\"}}: {{n:10}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-04\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-05\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-06\"}}, {{s:\"count\"}}: {{n:14}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-07\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-08\"}}, {{s:\"count\"}}: {{n:16}}, {{s:\"label\"}}: {{n:1}}}. Use these ten alternate rows for {{v:alt_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-11\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-12\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-13\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-14\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-15\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-16\"}}, {{s:\"count\"}}: {{n:25}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-17\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-18\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-19\"}}, {{s:\"count\"}}: {{n:29}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-20\"}}, {{s:\"count\"}}: {{n:30}}, {{s:\"label\"}}: {{n:1}}}. Use these four test rows for {{v:test_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-21\"}}, {{s:\"count\"}}: {{n:13}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-22\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-23\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-24\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}. Use these four new rows for {{v:new_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-25\"}}, {{s:\"count\"}}: {{n:10}}}; {{{s:\"date\"}}: {{s:\"2026-11-26\"}}, {{s:\"count\"}}: {{n:13}}}; {{{s:\"date\"}}: {{s:\"2026-11-27\"}}, {{s:\"count\"}}: {{n:12}}}; {{{s:\"date\"}}: {{s:\"2026-11-28\"}}, {{s:\"count\"}}: {{n:16}}}. Define {{fn:train_threshold}}, {{fn:predict_row}}, {{fn:score_model}}, {{fn:model_to_text}}, {{fn:parse_value}}, {{fn:text_to_model}}, {{fn:validate_model}} and {{fn:changed_keys}}. Build {{v:model_a}} = {{fn:train_threshold}}({{v:rows}}) with {{v:model_a}}[{{s:\"version\"}}] = {{s:\"v1\"}}, {{v:model_a}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-29\"}} and {{v:model_a}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model_a}}, {{v:test_rows}}). Set {{v:required}} = [{{s:\"kind\"}}, {{s:\"limit\"}}, {{s:\"below\"}}, {{s:\"above\"}}, {{s:\"trained_on\"}}, {{s:\"version\"}}, {{s:\"trained_date\"}}, {{s:\"test_score\"}}]. Set {{v:my_locker}} = {{fn:model_to_text}}({{v:model_a}}) and {{v:loaded}} = {{fn:text_to_model}}({{v:my_locker}}). Print {{s:\"rows:\"}}, {{fn:len}}({{v:rows}}); {{s:\"model:\"}}, {{v:loaded}}; {{s:\"saved lines:\"}}, {{fn:len}}({{v:my_locker}}.{{fn:splitlines}}()); {{s:\"loaded equals model:\"}}, {{v:loaded}} == {{v:model_a}}; {{s:\"valid:\"}}, {{fn:validate_model}}({{v:loaded}}, {{v:required}}). Print {{s:\"date\"}}.{{fn:ljust}}({{n:12}}) + {{s:\"count\"}}.{{fn:rjust}}({{n:6}}) + {{s:\"pred\"}}.{{fn:rjust}}({{n:6}}). Loop over {{v:new_rows}} with enumerate, {{fn:predict}} {{v:label}} = {{fn:predict_row}}({{v:loaded}}, {{v:my_cabinet}}), {{v:my_drawer}} ones and zeros, and print the first three aligned rows with date ljust {{n:12}}, {{v:my_drawer}} rjust {{n:6}} and pred rjust {{n:6}}. Print {{s:\"ones:\"}}, {{v:ones}}, {{s:\"zeros:\"}}, {{v:zeros}}. Build {{v:model_b}} = {{fn:train_threshold}}({{v:alt_rows}}) with {{v:model_b}}[{{s:\"version\"}}] = {{s:\"v2\"}}, {{v:model_b}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-21\"}} and {{v:model_b}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model_b}}, {{v:test_rows}}). Set {{v:changed}} = {{fn:changed_keys}}({{v:model_a}}, {{v:model_b}}). Loop over changed and print my_shelf + {{s:\":\"}}, {{v:model_a}}[{{v:my_shelf}}], {{s:\"->\"}}, {{v:model_b}}[{{v:my_shelf}}]. Print the exact caution sentence: a saved model is only as honest as the rows it was trained on, so keep the training-node my_drawer and the test score beside it.\nShow these exact output lines:\n{{out:rows: 8\\nmodel: {'kind': 'threshold', 'limit': 12.5, 'below': 0, 'above': 1, 'trained_on': 8, 'version': 'v1', 'trained_date': '2026-11-29', 'test_score': 0.75}\\nsaved lines: 8\\nloaded equals model: true\\nvalid: true\\ndate count pred\\n2026-11-25 10 0\\n2026-11-26 13 1\\n2026-11-27 12 0\\nones: 2 zeros: 2\\nlimit: 12.5 -> 25.5\\ntrained_on: 8 -> 10\\nversion: v1 -> v2\\ntrained_date: 2026-11-29 -> 2026-11-21\\ntest_score: 0.75 -> 0.25\\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.}}",
    "expected": "rows: 8\nmodel: {'kind': 'threshold', 'limit': 12.5, 'below': 0, 'above': 1, 'trained_on': 8, 'version': 'v1', 'trained_date': '2026-11-29', 'test_score': 0.75}\nsaved lines: 8\nloaded equals model: true\nvalid: true\ndate count pred\n2026-11-25 10 0\n2026-11-26 13 1\n2026-11-27 12 0\nones: 2 zeros: 2\nlimit: 12.5 -> 25.5\ntrained_on: 8 -> 10\nversion: v1 -> v2\ntrained_date: 2026-11-29 -> 2026-11-21\ntest_score: 0.75 -> 0.25\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.",
    "hint": "The report shows 8 rows, the loaded model with limit 12.5, trained_on 8 and test_score 0.75, 8 saved lines, True for the round trip and True for valid. The first three aligned rows use dates 2026-11-25, 2026-11-26 and 2026-11-27. The counts are two 1s and two 0s. The changed keys are limit, trained_on, version, trained_date and test_score.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*alt_rows = \[)(?=[^]*test_rows = \[)(?=[^]*new_rows = \[)(?=[^]*def train_threshold\(rows\):)(?=[^]*def predict_row\(model, my_cabinet\):)(?=[^]*def score_model\(model, rows\):)(?=[^]*def model_to_text\(model\):)(?=[^]*def text_to_model\(my_locker\):)(?=[^]*def validate_model\(model, required\):)(?=[^]*def changed_keys\(a, b\):)(?=[^]*model_a = train_threshold\(rows\))(?=[^]*model_a\["version"\] = "v1")(?=[^]*model_a\["trained_date"\] = "2026-11-29")(?=[^]*model_a\["test_score"\] = score_model\(model_a, test_rows\))(?=[^]*my_locker = model_to_text\(model_a\))(?=[^]*loaded = text_to_model\(my_locker\))(?=[^]*print\("rows:", len\(rows\)\))(?=[^]*print\("model:", loaded\))(?=[^]*print\("saved lines:", len\(my_locker\.splitlines\(\)\)\))(?=[^]*print\("loaded equals model:", loaded == model_a\))(?=[^]*print\("valid:", validate_model\(loaded, required\)\))(?=[^]*for i, my_cabinet in enumerate\(new_rows\):)(?=[^]*label = predict_row\(loaded, my_cabinet\))(?=[^]*if i < 3:)(?=[^]*model_b = train_threshold\(alt_rows\))(?=[^]*model_b\["version"\] = "v2")(?=[^]*model_b\["trained_date"\] = "2026-11-21")(?=[^]*model_b\["test_score"\] = score_model\(model_b, test_rows\))(?=[^]*changed = changed_keys\(model_a, model_b\))(?=[^]*for my_shelf in changed:)(?=[^]*print\(my_shelf \+ ":", model_a\[my_shelf\], "->", model_b\[my_shelf\]\))(?=[^]*print\("a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it\."\))/,
      "message": "Print the full project report with the loaded model, aligned rows, counts, changed keys and caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project: aligned report",
    "ref": {
      "title": "project: aligned report",
      "text": "Focus on the aligned rows. Print the header with date, count and pred, then the first three new rows with the same column widths.",
      "code": "print(\"date\".ljust(12) + \"count\".rjust(6) + \"pred\".rjust(6))\nfor raw_ledger, raw_register in enumerate(new_rows):\n    label = predict_row(model, raw_register)\n    if raw_ledger < 3:\n        print(raw_register[\"date\"].ljust(12) + str(raw_register[\"count\"]).rjust(6) + str(label).rjust(6))",
      "line": "Focus on the aligned rows"
    },
    "lesson": {
      "lead": "Focus on the aligned rows. Print the header with date, count and pred, then the first three new rows with the same column widths. Print the counts of 1s and 0s for all four new rows, then print the training-node count and test score beside the model. Close with the caution sentence.",
      "steps": [
        "Set rows, test_rows and new_rows to the fixed project data.",
        "Define train_threshold, predict_row and score_model. Set model = train_threshold(rows), add version v1, trained_date 2026-10-29 and test_score.",
        "Print the aligned header and loop over new_rows with enumerate, predicting each label, counting ones and zeros, and printing the first three aligned rows.",
        "Print ones and zeros, trained_on and test_score, and the exact caution sentence."
      ],
      "code": "rows = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\ntest_rows = [\n    {\"date\": \"2026-10-21\", \"count\": 13, \"label\": 1},\n    {\"date\": \"2026-10-22\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-23\", \"count\": 11, \"label\": 1},\n    {\"date\": \"2026-10-24\", \"count\": 15, \"label\": 1}\n]\nnew_rows = [\n    {\"date\": \"2026-10-25\", \"count\": 10},\n    {\"date\": \"2026-10-26\", \"count\": 13},\n    {\"date\": \"2026-10-27\", \"count\": 12},\n    {\"date\": \"2026-10-28\", \"count\": 16}\n]\ndef train_threshold(rows):\n    raw_tub = [raw_album[\"count\"] for raw_album in rows if raw_album[\"label\"] == 0]\n    raw_binder = [raw_album[\"count\"] for raw_album in rows if raw_album[\"label\"] == 1]\n    limit = (sum(raw_tub) / len(raw_tub) + sum(raw_binder) / len(raw_binder)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, raw_album):\n    if \"count\" not in raw_album:\n        raise ValueError(\"row is missing column: count\")\n    raw_dossier = raw_album[\"count\"]\n    if raw_dossier < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for raw_album in rows:\n        pred = predict_row(model, raw_album)\n        if pred == raw_album[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\nmodel = train_threshold(rows)\nmodel[\"version\"] = \"v1\"\nmodel[\"trained_date\"] = \"2026-10-29\"\nmodel[\"test_score\"] = score_model(model, test_rows)\nprint(\"date\".ljust(12) + \"count\".rjust(6) + \"pred\".rjust(6))\nones = 0\nzeros = 0\nfor raw_folio, raw_album in enumerate(new_rows):\n    label = predict_row(model, raw_album)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\n    if raw_folio < 3:\n        print(raw_album[\"date\"].ljust(12) + str(raw_album[\"count\"]).rjust(6) + str(label).rjust(6))\nprint(\"ones:\", ones, \"zeros:\", zeros)\nprint(\"trained_on:\", model[\"trained_on\"], \"test_score:\", model[\"test_score\"])\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")",
      "tip": "The aligned header is date, count and pred. The first three rows are 2026-10-25 with 10 and 0, 2026-10-26 with 13 and 1, and 2026-10-27 with 12 and 0. The four rows give two 1s and two 0s. The model has trained_on 8 and test_score 0.75.",
      "output": "date         count  pred\n2026-10-25      10     0\n2026-10-26      13     1\n2026-10-27      12     0\nones: 2 zeros: 2\ntrained_on: 8 test_score: 0.75\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\n"
    },
    "task": "Use these eight training rows for {{v:rows}}: {{{s:\"date\"}}: {{s:\"2026-11-01\"}}, {{s:\"count\"}}: {{n:8}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-02\"}}, {{s:\"count\"}}: {{n:9}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-03\"}}, {{s:\"count\"}}: {{n:10}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-04\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-05\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-06\"}}, {{s:\"count\"}}: {{n:14}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-07\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-08\"}}, {{s:\"count\"}}: {{n:16}}, {{s:\"label\"}}: {{n:1}}}. Use these four test rows for {{v:test_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-21\"}}, {{s:\"count\"}}: {{n:13}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-22\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-23\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-24\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}. Use these four new rows for {{v:new_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-25\"}}, {{s:\"count\"}}: {{n:10}}}; {{{s:\"date\"}}: {{s:\"2026-11-26\"}}, {{s:\"count\"}}: {{n:13}}}; {{{s:\"date\"}}: {{s:\"2026-11-27\"}}, {{s:\"count\"}}: {{n:12}}}; {{{s:\"date\"}}: {{s:\"2026-11-28\"}}, {{s:\"count\"}}: {{n:16}}}. Define {{fn:train_threshold}}, {{fn:predict_row}} and {{fn:score_model}}. Set {{v:model}} = {{fn:train_threshold}}({{v:rows}}), add {{v:model}}[{{s:\"version\"}}] = {{s:\"v1\"}}, {{v:model}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-29\"}} and {{v:model}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model}}, {{v:test_rows}}). Print {{s:\"date\"}}.{{fn:ljust}}({{n:12}}) + {{s:\"count\"}}.{{fn:rjust}}({{n:6}}) + {{s:\"pred\"}}.{{fn:rjust}}({{n:6}}). Loop over {{v:new_rows}} with enumerate, {{fn:predict}} {{v:label}} = {{fn:predict_row}}({{v:model}}, {{v:my_rack}}), {{v:my_tray}} ones and zeros, and print the first three aligned rows with date ljust {{n:12}}, {{v:my_tray}} rjust {{n:6}} and pred rjust {{n:6}}. Print {{s:\"ones:\"}}, {{v:ones}}, {{s:\"zeros:\"}}, {{v:zeros}}; {{s:\"trained_on:\"}}, {{v:model}}[{{s:\"trained_on\"}}], {{s:\"test_score:\"}}, {{v:model}}[{{s:\"test_score\"}}]; and the exact caution sentence: a saved model is only as honest as the rows it was trained on, so keep the training-node my_tray and the test score beside it.\nShow these exact output lines:\n{{out:date count pred\\n2026-11-25 10 0\\n2026-11-26 13 1\\n2026-11-27 12 0\\nones: 2 zeros: 2\\ntrained_on: 8 test_score: 0.75\\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.}}",
    "expected": "date count pred\n2026-11-25 10 0\n2026-11-26 13 1\n2026-11-27 12 0\nones: 2 zeros: 2\ntrained_on: 8 test_score: 0.75\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.",
    "hint": "The first three aligned rows use dates 2026-11-25, 2026-11-26 and 2026-11-27. The four rows give two 1s and two 0s. The model has trained_on 8 and test_score 0.75.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*test_rows = \[)(?=[^]*new_rows = \[)(?=[^]*def train_threshold\(rows\):)(?=[^]*def predict_row\(model, my_rack\):)(?=[^]*def score_model\(model, rows\):)(?=[^]*model = train_threshold\(rows\))(?=[^]*model\["version"\] = "v1")(?=[^]*model\["trained_date"\] = "2026-11-29")(?=[^]*model\["test_score"\] = score_model\(model, test_rows\))(?=[^]*print\("date"\.ljust\(12\) \+ "count"\.rjust\(6\) \+ "pred"\.rjust\(6\)\))(?=[^]*for i, my_rack in enumerate\(new_rows\):)(?=[^]*label = predict_row\(model, my_rack\))(?=[^]*if i < 3:)(?=[^]*print\(my_rack\["date"\]\.ljust\(12\) \+ str\(my_rack\["count"\]\)\.rjust\(6\) \+ str\(label\)\.rjust\(6\)\))(?=[^]*print\("ones:", ones, "zeros:", zeros\))(?=[^]*print\("trained_on:", model\["trained_on"\], "test_score:", model\["test_score"\]\))(?=[^]*print\("a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it\."\))/,
      "message": "Print the aligned project report with three aligned rows, label counts, trained_on, test_score and caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "final saved model report",
    "ref": {
      "title": "final saved model report",
      "text": "Print the final project report with checks.",
      "code": "print(\"round trip ok:\", loaded == model_a)\nprint(\"model valid:\", validate_model(loaded, required))\nprint(\"predictions counted:\", ones + zeros == len(new_rows))\nprint(\"changed keys found:\", len(changed) > 0)",
      "line": "Print the final project report with checks"
    },
    "lesson": {
      "lead": "Print the final project report with checks. Show the row count, saved line count, round-trip equality, validation result, aligned first three rows, label counts, changed keys and four plain checks. End with the caution sentence. The checks make it easy to see that the saved model is complete and ready for new rows.",
      "steps": [
        "Set rows, alt_rows, test_rows and new_rows to the fixed project data.",
        "Define train_threshold, predict_row, score_model, model_to_text, parse_value, text_to_model, validate_model and changed_keys. Build model_a with version v1, trained_date 2026-10-29 and test_score. Save to text, load and validate with the eight required keys.",
        "Print rows, saved lines, loaded equals model, valid, the aligned header and first three new rows, and ones and zeros.",
        "Build model_b with version v2, trained_date 2026-10-21 and test_score. Print each changed key as key: old -> new. Print the four checks: round trip ok, model valid, predictions counted, changed keys found. Print the exact caution sentence."
      ],
      "code": "rows = [\n    {\"date\": \"2026-10-01\", \"count\": 8, \"label\": 0},\n    {\"date\": \"2026-10-02\", \"count\": 9, \"label\": 0},\n    {\"date\": \"2026-10-03\", \"count\": 10, \"label\": 0},\n    {\"date\": \"2026-10-04\", \"count\": 11, \"label\": 0},\n    {\"date\": \"2026-10-05\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-06\", \"count\": 14, \"label\": 1},\n    {\"date\": \"2026-10-07\", \"count\": 15, \"label\": 1},\n    {\"date\": \"2026-10-08\", \"count\": 16, \"label\": 1}\n]\nalt_rows = [\n    {\"date\": \"2026-10-11\", \"count\": 20, \"label\": 0},\n    {\"date\": \"2026-10-12\", \"count\": 21, \"label\": 0},\n    {\"date\": \"2026-10-13\", \"count\": 22, \"label\": 0},\n    {\"date\": \"2026-10-14\", \"count\": 23, \"label\": 0},\n    {\"date\": \"2026-10-15\", \"count\": 24, \"label\": 0},\n    {\"date\": \"2026-10-16\", \"count\": 25, \"label\": 0},\n    {\"date\": \"2026-10-17\", \"count\": 27, \"label\": 1},\n    {\"date\": \"2026-10-18\", \"count\": 28, \"label\": 1},\n    {\"date\": \"2026-10-19\", \"count\": 29, \"label\": 1},\n    {\"date\": \"2026-10-20\", \"count\": 30, \"label\": 1}\n]\ntest_rows = [\n    {\"date\": \"2026-10-21\", \"count\": 13, \"label\": 1},\n    {\"date\": \"2026-10-22\", \"count\": 12, \"label\": 0},\n    {\"date\": \"2026-10-23\", \"count\": 11, \"label\": 1},\n    {\"date\": \"2026-10-24\", \"count\": 15, \"label\": 1}\n]\nnew_rows = [\n    {\"date\": \"2026-10-25\", \"count\": 10},\n    {\"date\": \"2026-10-26\", \"count\": 13},\n    {\"date\": \"2026-10-27\", \"count\": 12},\n    {\"date\": \"2026-10-28\", \"count\": 16}\n]\ndef train_threshold(rows):\n    raw_roster = [row[\"count\"] for row in rows if row[\"label\"] == 0]\n    raw_ticket = [row[\"count\"] for row in rows if row[\"label\"] == 1]\n    limit = (sum(raw_roster) / len(raw_roster) + sum(raw_ticket) / len(raw_ticket)) / 2\n    return {\"kind\": \"threshold\", \"limit\": round(limit, 2), \"below\": 0, \"above\": 1, \"trained_on\": len(rows)}\ndef predict_row(model, row):\n    if \"count\" not in row:\n        raise ValueError(\"row is missing column: count\")\n    raw_docket = row[\"count\"]\n    if raw_docket < model[\"limit\"]:\n        return model[\"below\"]\n    return model[\"above\"]\ndef score_model(model, rows):\n    correct = 0\n    for row in rows:\n        pred = predict_row(model, row)\n        if pred == row[\"label\"]:\n            correct += 1\n    return round(correct / len(rows), 2)\ndef model_to_text(model):\n    lines = []\n    for key, raw_docket in model.items():\n        lines.append(str(key) + \"=\" + str(raw_docket))\n    return \"\\n\".join(lines)\ndef parse_value(text):\n    if text.isdigit():\n        return int(text)\n    try:\n        return float(text)\n    except ValueError:\n        return text\n\ndef text_to_model(text):\n    model = {}\n    for line in text.splitlines():\n        key, raw_docket = line.split(\"=\")\n        model[key] = parse_value(raw_docket)\n    return model\ndef validate_model(model, required):\n    for key in required:\n        if key not in model:\n            raise ValueError(\"model is missing key: \" + key)\n    if model[\"kind\"] != \"threshold\":\n        raise ValueError(\"kind must be threshold\")\n    if not isinstance(model[\"limit\"], (int, float)) or isinstance(model[\"limit\"], bool):\n        raise ValueError(\"limit must be a number\")\n    for key in [\"below\", \"above\"]:\n        if model[key] not in (0, 1) or isinstance(model[key], bool):\n            raise ValueError(key + \" must be 0 or 1\")\n    if not isinstance(model[\"trained_on\"], int) or isinstance(model[\"trained_on\"], bool) or model[\"trained_on\"] <= 0:\n        raise ValueError(\"trained_on must be a positive whole number\")\n    if \"version\" in model and (not isinstance(model[\"version\"], str) or not model[\"version\"]):\n        raise ValueError(\"version must be text\")\n    if \"trained_date\" in model and (not isinstance(model[\"trained_date\"], str) or not model[\"trained_date\"]):\n        raise ValueError(\"trained_date must be text\")\n    if \"test_score\" in model and (not isinstance(model[\"test_score\"], (int, float)) or isinstance(model[\"test_score\"], bool) or not (0 <= model[\"test_score\"] <= 1)):\n        raise ValueError(\"test_score must be a number from 0 to 1\")\n    return True\ndef changed_keys(a, raw_invoice):\n    keys = list(a.keys())\n    for key in raw_invoice.keys():\n        if key not in keys:\n            keys.append(key)\n    changed = []\n    for key in keys:\n        if a.get(key) != raw_invoice.get(key):\n            changed.append(key)\n    return changed\nmodel_a = train_threshold(rows)\nmodel_a[\"version\"] = \"v1\"\nmodel_a[\"trained_date\"] = \"2026-10-29\"\nmodel_a[\"test_score\"] = score_model(model_a, test_rows)\nrequired = [\"kind\", \"limit\", \"below\", \"above\", \"trained_on\", \"version\", \"trained_date\", \"test_score\"]\ntext = model_to_text(model_a)\nloaded = text_to_model(text)\nprint(\"rows:\", len(rows))\nprint(\"saved lines:\", len(text.splitlines()))\nprint(\"loaded equals model:\", loaded == model_a)\nprint(\"valid:\", validate_model(loaded, required))\nprint(\"date\".ljust(12) + \"count\".rjust(6) + \"pred\".rjust(6))\nones = 0\nzeros = 0\nfor raw_memo, row in enumerate(new_rows):\n    label = predict_row(loaded, row)\n    if label == 1:\n        ones += 1\n    else:\n        zeros += 1\n    if raw_memo < 3:\n        print(row[\"date\"].ljust(12) + str(row[\"count\"]).rjust(6) + str(label).rjust(6))\nprint(\"ones:\", ones, \"zeros:\", zeros)\nmodel_b = train_threshold(alt_rows)\nmodel_b[\"version\"] = \"v2\"\nmodel_b[\"trained_date\"] = \"2026-10-21\"\nmodel_b[\"test_score\"] = score_model(model_b, test_rows)\nchanged = changed_keys(model_a, model_b)\nfor key in changed:\n    print(key + \":\", model_a[key], \"->\", model_b[key])\nprint(\"round trip ok:\", loaded == model_a)\nprint(\"model valid:\", validate_model(loaded, required))\nprint(\"predictions counted:\", ones + zeros == len(new_rows))\nprint(\"changed keys found:\", len(changed) > 0)\nprint(\"a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\")",
      "tip": "The report shows 8 rows, 8 saved lines, True for the round trip and True for valid. The first three aligned rows are 2026-10-25 with 10 and 0, 2026-10-26 with 13 and 1, and 2026-10-27 with 12 and 0. The counts are two 1s and two 0s. The changed keys are limit, trained_on, version, trained_date and test_score. All four checks print True, and the caution closes the report.",
      "output": "rows: 8\nsaved lines: 8\nloaded equals model: True\nvalid: True\ndate         count  pred\n2026-10-25      10     0\n2026-10-26      13     1\n2026-10-27      12     0\nones: 2 zeros: 2\nlimit: 12.5 -> 25.5\ntrained_on: 8 -> 10\nversion: v1 -> v2\ntrained_date: 2026-10-29 -> 2026-10-21\ntest_score: 0.75 -> 0.25\nround trip ok: True\nmodel valid: True\npredictions counted: True\nchanged keys found: True\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.\n"
    },
    "task": "Use these eight rows for {{v:rows}}: {{{s:\"date\"}}: {{s:\"2026-11-01\"}}, {{s:\"count\"}}: {{n:8}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-02\"}}, {{s:\"count\"}}: {{n:9}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-03\"}}, {{s:\"count\"}}: {{n:10}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-04\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-05\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-06\"}}, {{s:\"count\"}}: {{n:14}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-07\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-08\"}}, {{s:\"count\"}}: {{n:16}}, {{s:\"label\"}}: {{n:1}}}. Use these ten alternate rows for {{v:alt_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-11\"}}, {{s:\"count\"}}: {{n:20}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-12\"}}, {{s:\"count\"}}: {{n:21}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-13\"}}, {{s:\"count\"}}: {{n:22}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-14\"}}, {{s:\"count\"}}: {{n:23}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-15\"}}, {{s:\"count\"}}: {{n:24}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-16\"}}, {{s:\"count\"}}: {{n:25}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-17\"}}, {{s:\"count\"}}: {{n:27}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-18\"}}, {{s:\"count\"}}: {{n:28}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-19\"}}, {{s:\"count\"}}: {{n:29}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-20\"}}, {{s:\"count\"}}: {{n:30}}, {{s:\"label\"}}: {{n:1}}}. Use these four test rows for {{v:test_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-21\"}}, {{s:\"count\"}}: {{n:13}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-22\"}}, {{s:\"count\"}}: {{n:12}}, {{s:\"label\"}}: {{n:0}}}; {{{s:\"date\"}}: {{s:\"2026-11-23\"}}, {{s:\"count\"}}: {{n:11}}, {{s:\"label\"}}: {{n:1}}}; {{{s:\"date\"}}: {{s:\"2026-11-24\"}}, {{s:\"count\"}}: {{n:15}}, {{s:\"label\"}}: {{n:1}}}. Use these four new rows for {{v:new_rows}}: {{{s:\"date\"}}: {{s:\"2026-11-25\"}}, {{s:\"count\"}}: {{n:10}}}; {{{s:\"date\"}}: {{s:\"2026-11-26\"}}, {{s:\"count\"}}: {{n:13}}}; {{{s:\"date\"}}: {{s:\"2026-11-27\"}}, {{s:\"count\"}}: {{n:12}}}; {{{s:\"date\"}}: {{s:\"2026-11-28\"}}, {{s:\"count\"}}: {{n:16}}}. Define {{fn:train_threshold}}, {{fn:predict_row}}, {{fn:score_model}}, {{fn:model_to_text}}, {{fn:parse_value}}, {{fn:text_to_model}}, {{fn:validate_model}} and {{fn:changed_keys}}. Build {{v:model_a}} = {{fn:train_threshold}}({{v:rows}}) with {{v:model_a}}[{{s:\"version\"}}] = {{s:\"v1\"}}, {{v:model_a}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-29\"}} and {{v:model_a}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model_a}}, {{v:test_rows}}). Set {{v:required}} = [{{s:\"kind\"}}, {{s:\"limit\"}}, {{s:\"below\"}}, {{s:\"above\"}}, {{s:\"trained_on\"}}, {{s:\"version\"}}, {{s:\"trained_date\"}}, {{s:\"test_score\"}}]. Set {{v:my_tub}} = {{fn:model_to_text}}({{v:model_a}}) and {{v:loaded}} = {{fn:text_to_model}}({{v:my_tub}}). Print {{s:\"rows:\"}}, {{fn:len}}({{v:rows}}); {{s:\"saved lines:\"}}, {{fn:len}}({{v:my_tub}}.{{fn:splitlines}}()); {{s:\"loaded equals model:\"}}, {{v:loaded}} == {{v:model_a}}; {{s:\"valid:\"}}, {{fn:validate_model}}({{v:loaded}}, {{v:required}}). Print {{s:\"date\"}}.{{fn:ljust}}({{n:12}}) + {{s:\"count\"}}.{{fn:rjust}}({{n:6}}) + {{s:\"pred\"}}.{{fn:rjust}}({{n:6}}). Loop over {{v:new_rows}} with enumerate, {{fn:predict}} {{v:label}} = {{fn:predict_row}}({{v:loaded}}, {{v:my_album}}), {{v:my_binder}} ones and zeros, and print the first three aligned rows with date ljust {{n:12}}, {{v:my_binder}} rjust {{n:6}} and pred rjust {{n:6}}. Print {{s:\"ones:\"}}, {{v:ones}}, {{s:\"zeros:\"}}, {{v:zeros}}. Build {{v:model_b}} = {{fn:train_threshold}}({{v:alt_rows}}) with {{v:model_b}}[{{s:\"version\"}}] = {{s:\"v2\"}}, {{v:model_b}}[{{s:\"trained_date\"}}] = {{s:\"2026-11-21\"}} and {{v:model_b}}[{{s:\"test_score\"}}] = {{fn:score_model}}({{v:model_b}}, {{v:test_rows}}). Set {{v:changed}} = {{fn:changed_keys}}({{v:model_a}}, {{v:model_b}}). Loop over changed and print my_dossier + {{s:\":\"}}, {{v:model_a}}[{{v:my_dossier}}], {{s:\"->\"}}, {{v:model_b}}[{{v:my_dossier}}]. Print {{s:\"round trip ok:\"}}, {{v:loaded}} == {{v:model_a}}; {{s:\"model valid:\"}}, {{fn:validate_model}}({{v:loaded}}, {{v:required}}); {{s:\"predictions counted:\"}}, {{v:ones}} + {{v:zeros}} == {{fn:len}}({{v:new_rows}}); {{s:\"changed keys found:\"}}, {{fn:len}}({{v:changed}}) > {{n:0}}; and the exact caution sentence: a saved model is only as honest as the rows it was trained on, so keep the training-node my_binder and the test score beside it.\nShow these exact output lines:\n{{out:rows: 8\\nsaved lines: 8\\nloaded equals model: true\\nvalid: true\\ndate count pred\\n2026-11-25 10 0\\n2026-11-26 13 1\\n2026-11-27 12 0\\nones: 2 zeros: 2\\nlimit: 12.5 -> 25.5\\ntrained_on: 8 -> 10\\nversion: v1 -> v2\\ntrained_date: 2026-11-29 -> 2026-11-21\\ntest_score: 0.75 -> 0.25\\nround trip ok: true\\nmodel valid: true\\npredictions counted: true\\nchanged keys found: true\\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.}}",
    "expected": "rows: 8\nsaved lines: 8\nloaded equals model: true\nvalid: true\ndate count pred\n2026-11-25 10 0\n2026-11-26 13 1\n2026-11-27 12 0\nones: 2 zeros: 2\nlimit: 12.5 -> 25.5\ntrained_on: 8 -> 10\nversion: v1 -> v2\ntrained_date: 2026-11-29 -> 2026-11-21\ntest_score: 0.75 -> 0.25\nround trip ok: true\nmodel valid: true\npredictions counted: true\nchanged keys found: true\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.",
    "hint": "The report shows 8 rows, 8 saved lines, True for the round trip and True for valid. The first three aligned rows use dates 2026-11-25, 2026-11-26 and 2026-11-27. The counts are two 1s and two 0s. The changed keys are limit, trained_on, version, trained_date and test_score. All four checks print True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*alt_rows = \[)(?=[^]*test_rows = \[)(?=[^]*new_rows = \[)(?=[^]*def train_threshold\(rows\):)(?=[^]*def predict_row\(model, my_album\):)(?=[^]*def score_model\(model, rows\):)(?=[^]*def model_to_text\(model\):)(?=[^]*def text_to_model\(my_tub\):)(?=[^]*def validate_model\(model, required\):)(?=[^]*def changed_keys\(a, b\):)(?=[^]*model_a = train_threshold\(rows\))(?=[^]*model_a\["version"\] = "v1")(?=[^]*model_a\["trained_date"\] = "2026-11-29")(?=[^]*model_a\["test_score"\] = score_model\(model_a, test_rows\))(?=[^]*my_tub = model_to_text\(model_a\))(?=[^]*loaded = text_to_model\(my_tub\))(?=[^]*print\("rows:", len\(rows\)\))(?=[^]*print\("saved lines:", len\(my_tub\.splitlines\(\)\)\))(?=[^]*print\("loaded equals model:", loaded == model_a\))(?=[^]*print\("valid:", validate_model\(loaded, required\)\))(?=[^]*for i, my_album in enumerate\(new_rows\):)(?=[^]*label = predict_row\(loaded, my_album\))(?=[^]*if i < 3:)(?=[^]*model_b = train_threshold\(alt_rows\))(?=[^]*model_b\["version"\] = "v2")(?=[^]*model_b\["trained_date"\] = "2026-11-21")(?=[^]*model_b\["test_score"\] = score_model\(model_b, test_rows\))(?=[^]*changed = changed_keys\(model_a, model_b\))(?=[^]*for my_dossier in changed:)(?=[^]*print\(my_dossier \+ ":", model_a\[my_dossier\], "->", model_b\[my_dossier\]\))(?=[^]*print\("round trip ok:", loaded == model_a\))(?=[^]*print\("model valid:", validate_model\(loaded, required\)\))(?=[^]*print\("predictions counted:", ones \+ zeros == len\(new_rows\)\))(?=[^]*print\("changed keys found:", len\(changed\) > 0\))(?=[^]*print\("a saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it\."\))/,
      "message": "Print the final project report with aligned rows, changed keys, four plain checks and the caution.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "saved model full exit report",
    "intro": "Run a full saved-model report: train two models, reload text, skip a bad row and print the caution.",
    "steps": [
      "Use the eight fixed training rows, ten alternate rows, four held-out test rows and four new rows.",
      "Define train_threshold, predict_row, score_model, model_to_text, parse_value, text_to_model, validate_model and changed_keys. Build model_a with version v1, trained_date 2027-01-09 and test_score. Save to text, load and validate with the eight required keys.",
      "Print rows, saved lines, loaded equals model, valid, the aligned header and first three new rows, and ones and zeros.",
      "Build model_b with version v2, trained_date 2027-02-09 and test_score. Print each changed key as key: old -> new, then the exact caution sentence."
    ],
    "task": "Rows are dicts: date, count, label. Set {{v:rows}} to count/label rows 24/0, 26/0, 32/1, 34/1; {{v:alt_rows}} to 24/0, 26/0, 28/0, 32/1, 34/1, 36/1; {{v:test_rows}} to 26/0, 29/1, 31/0, 34/1. Set {{v:new_rows}} to {{s:\"2027-02-21\"}}/28, {{s:\"2027-02-22\"}} (no count) and {{s:\"2027-02-23\"}}/30. Train {{v:model_a}} on rows and {{v:model_b}} on alt_rows with train_threshold; add {{s:\"test_score\"}} from score_model to both. Save model_a with model_to_text; reload with text_to_model; print {{s:\"ok:\"}} for loaded == model_a and validate_model. Print {{s:\"date count pred\"}}, then each new row's date, count and label via predict_row; on {{fn:ValueError}} as err print {{s:\"skipped:\"}} and err. Print changed_keys that differ as key: old -> new, then the caution sentence. Show: {{out:ok: true\\ndate count pred\\n2027-02-21 28 0\\nskipped: row is missing column: count\\n2027-02-23 30 1\\nlimit: 29.0 -> 30.0\\ntrained_on: 4 -> 6\\ntest_score: 0.75 -> 0.5\\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.}}.",
    "expected": "ok: true\ndate count pred\n2027-02-21 28 0\nskipped: row is missing column: count\n2027-02-23 30 1\nlimit: 29.0 -> 30.0\ntrained_on: 4 -> 6\ntest_score: 0.75 -> 0.5\na saved model is only as honest as the rows it was trained on, so keep the training-node count and the test score beside it.",
    "require": {
      "re": /(?=[\s\S]*def\s+train_threshold\s*\()(?=[\s\S]*def\s+predict_row\s*\()(?=[\s\S]*def\s+score_model\s*\()(?=[\s\S]*def\s+model_to_text\s*\()(?=[\s\S]*def\s+text_to_model\s*\()(?=[\s\S]*def\s+validate_model\s*\()(?=[\s\S]*def\s+changed_keys\s*\()(?=[\s\S]*except\s+ValueError)(?=[\s\S]*"skipped:")(?=[\s\S]*model_to_text\s*\([^)]*\))(?=[\s\S]*changed_keys\s*\([^)]*\))/,
      "message": "Write the saved-model helpers, reload model_a, skip the bad row, compare models and print the report."
    }
  }
];
