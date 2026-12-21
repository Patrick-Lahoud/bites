// Trees and Many Trees: readable rules, stumps, depth, forests and JSON.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Trees and Many Trees reference tab.

export const TREES_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a hand-written rule",
    "ref": {
      "title": "hand rule",
      "text": "A tree starts as a rule a person can write by hand. Ask one yes-or-no question about a column.",
      "code": "df[\"guess\"] = np.where(df[\"size\"] > 3, 24.0, 10.0)\ndf[\"gap\"] = (df[\"price\"] - df[\"guess\"]).abs()",
      "line": "A tree starts as a rule a person can write by hand"
    },
    "lesson": {
      "lead": "Write one simple rule by hand: if size is above 3, guess 24; else guess 10. Score it on a small table by taking the absolute gap on each row and averaging them.",
      "steps": [
        "Make a 6-row table with size [1, 2, 3, 4, 5, 6] and price [8.0, 9.0, 11.0, 20.0, 24.0, 28.0].",
        "Add guess with np.where(df[\"size\"] > 3, 24.0, 10.0) and gap with (df[\"price\"] - df[\"guess\"]).abs().",
        "Print the table, the hand rule MAE rounded to 2 decimals, and the rule text."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"size\": [1, 2, 3, 4, 5, 6],\n    \"price\": [8.0, 9.0, 11.0, 20.0, 24.0, 28.0]\n})\ndf[\"guess\"] = np.where(df[\"size\"] > 3, 24.0, 10.0)\ndf[\"gap\"] = (df[\"price\"] - df[\"guess\"]).abs()\nprint(df[[\"size\", \"price\", \"guess\", \"gap\"]].to_string(index=False))\nprint(\"hand rule MAE:\", round(float(df[\"gap\"].mean()), 2))\nprint(\"rule: if size > 3 guess 24 else 10\")",
      "tip": "The rule guesses 10 for the first three rows and 24 for the last three. The gaps are 2, 1, 1, 4, 0 and 4, so the hand rule MAE is 12 / 6 = 2.0. A human can read this rule out loud.",
      "output": " size  price  guess  gap\n    1    8.0   10.0  2.0\n    2    9.0   10.0  1.0\n    3   11.0   10.0  1.0\n    4   20.0   24.0  4.0\n    5   24.0   24.0  0.0\n    6   28.0   24.0  4.0\nhand rule MAE: 2.0\nrule: if size > 3 guess 24 else 10"
    },
    "task": "Set {{v:size}} to the six numbers {{n:1}} to {{n:6}} and {{v:price}} to {{n:6.0}}, {{n:8.0}}, {{n:10.0}}, {{n:18.0}}, {{n:22.0}}, {{n:26.0}}. Make the {{n:6}}-row table {{v:df}} with {{v:size}} and {{v:price}}. Add {{v:guess}} with {{fn:np.where}} at {{v:size}} > {{n:3}}: {{n:21.0}} above and {{n:9.0}} otherwise. Add {{v:gap}} as the absolute difference between {{v:price}} and {{v:guess}}. Print the table, the mean gap rounded to {{n:2}} decimals, and the rule line. {{out:size price guess gap\\n1 6.0 9.0 3.0\\n2 8.0 9.0 1.0\\n3 10.0 9.0 1.0\\n4 18.0 21.0 3.0\\n5 22.0 21.0 1.0\\n6 26.0 21.0 5.0\\nhand rule mae: 2.33\\nrule: if size > 3 guess 21 else 9}}",
    "expected": "size price guess gap\n1 6.0 9.0 3.0\n2 8.0 9.0 1.0\n3 10.0 9.0 1.0\n4 18.0 21.0 3.0\n5 22.0 21.0 1.0\n6 26.0 21.0 5.0\nhand rule mae: 2.33\nrule: if size > 3 guess 21 else 9",
    "hint": "The gaps are 3, 1, 1, 3, 1 and 5, so the mean gap is 2.33. Print the rule line with the two guess values.",
    "require": {
      "re": /(?=[\s\S]*\bsize\s*=)(?=[\s\S]*\bprice\s*=)(?=[\s\S]*np\.where)(?=[\s\S]*\.abs\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use np.where for the guess and .abs() for the gap."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "one question, two groups",
    "ref": {
      "title": "two groups",
      "text": "One question cuts the rows into two groups. Use the first group where the column is at or below the threshold, and the second group above it.",
      "code": "left = df[df[\"size\"] <= 3.5][\"price\"]\nright = df[df[\"size\"] > 3.5][\"price\"]\nprint(left.mean(), right.mean())",
      "line": "One question cuts the rows into two groups"
    },
    "lesson": {
      "lead": "Split the rows with one yes-or-no question: size at or below 3.5, or above 3.5. Predict the mean price of each group, then show the group sizes and means.",
      "steps": [
        "Make the 6-row table with size [1..6] and price [8.0, 10.0, 12.0, 20.0, 24.0, 28.0].",
        "Set left = df[df[\"size\"] <= 3.5][\"price\"] and right = df[df[\"size\"] > 3.5][\"price\"].",
        "Print left and right counts, the two means rounded to 2 decimals, and a table of size and prediction for each row."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"size\": [1, 2, 3, 4, 5, 6],\n    \"price\": [8.0, 10.0, 12.0, 20.0, 24.0, 28.0]\n})\nleft = df[df[\"size\"] <= 3.5][\"price\"]\nright = df[df[\"size\"] > 3.5][\"price\"]\nleft_mean = float(left.mean())\nright_mean = float(right.mean())\nprint(\"left count:\", len(left), \"right count:\", len(right))\nprint(\"left mean:\", round(left_mean, 2), \"right mean:\", round(right_mean, 2))\npred = np.where(df[\"size\"] <= 3.5, round(left_mean, 2), round(right_mean, 2))\nprint(df.assign(pred=pred)[[\"size\", \"pred\"]].to_string(index=False))",
      "tip": "The question size <= 3.5 makes two groups of 3 rows. Their mean prices are 10.0 and 24.0, so each row in a group gets that group's mean as its prediction.",
      "output": "left count: 3 right count: 3\nleft mean: 10.0 right mean: 24.0\n size  pred\n    1  10.0\n    2  10.0\n    3  10.0\n    4  24.0\n    5  24.0\n    6  24.0"
    },
    "task": "Make the {{n:6}}-row table with {{v:bough}} {{n:1}} to {{n:6}} and {{v:price}} {{n:6.0}}, {{n:9.0}}, {{n:12.0}}, {{n:20.0}}, {{n:26.0}}, {{n:32.0}}. Split at {{v:bough}} <= {{n:3.5}} into {{v:twig}} and {{v:leaf}} price Series. Print both counts and means rounded to {{n:2}} decimals, then show {{v:bough}} and {{v:pred}} where each row gets its group mean. {{out:left count: 3 right count: 3\\nleft mean: 9.0 right mean: 26.0\\nsize pred\\n1 9.0\\n2 9.0\\n3 9.0\\n4 26.0\\n5 26.0\\n6 26.0}}",
    "expected": "left count: 3 right count: 3\nleft mean: 9.0 right mean: 26.0\nsize pred\n1 9.0\n2 9.0\n3 9.0\n4 26.0\n5 26.0\n6 26.0",
    "hint": "The left mean is 9.0 and the right mean is 26.0. Round each prediction to 2 decimals.",
    "require": {
      "re": /(?=[\s\S]*<=\s*3\.5)(?=[\s\S]*\.mean\s*\()/,
      "message": "Split at 3.5 and use the mean of each side."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "the error of that split versus the overall mean",
    "ref": {
      "title": "split error",
      "text": "Score a split by adding the absolute gaps after the split. Compare that total with the error of one overall mean for every row.",
      "code": "split_pred = np.where(x <= cut, left.mean(), right.mean())\nsplit_total = np.abs(y - split_pred).sum()\noverall_total = np.abs(y - y.mean()).sum()",
      "line": "Score a split by adding the absolute gaps after the split"
    },
    "lesson": {
      "lead": "Measure the split's error by adding all the absolute gaps. Do the same for the overall mean that ignores the question. Put the two totals side by side to see if the split helped.",
      "steps": [
        "Make the 6-row table with size [1..6] and price [8.0, 10.0, 12.0, 20.0, 24.0, 28.0].",
        "Split at 3.5, predict each group mean, and add the absolute gaps to get split_total.",
        "Compute overall_total from the overall mean, print both totals and whether the split is better."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmy_hill = pd.DataFrame({\n    \"size\": [1, 2, 3, 4, 5, 6],\n    \"price\": [8.0, 10.0, 12.0, 20.0, 24.0, 28.0]\n})\nmy_ridge = my_hill[\"size\"].to_numpy(float)\ny = my_hill[\"price\"].to_numpy(float)\nleft_mean = float(y[my_ridge <= 3.5].mean())\nright_mean = float(y[my_ridge > 3.5].mean())\nsplit_pred = np.where(my_ridge <= 3.5, left_mean, right_mean)\nsplit_total = float(np.abs(y - split_pred).sum())\noverall_total = float(np.abs(y - y.mean()).sum())\nprint(\"split total error:\", split_total)\nprint(\"overall mean error:\", overall_total)\nprint(\"split is better:\", split_total < overall_total)",
      "tip": "The split total error is 12.0. The overall mean total error is 42.0. The split total is much smaller, so split is better is True.",
      "output": "split total error: 12.0\noverall mean error: 42.0\nsplit is better: True"
    },
    "task": "Make the {{n:6}}-row table with {{v:root}} {{n:1}} to {{n:6}} and {{v:price}} {{n:6.0}}, {{n:9.0}}, {{n:12.0}}, {{n:20.0}}, {{n:26.0}}, {{n:32.0}}. Set {{v:stem}} and {{v:bud}} as float arrays, split at {{n:3.5}}, and compute {{v:split_total}} from the two group means and {{v:overall_total}} from {{fn:y.mean}}. Print both errors and whether the split is better. {{out:split total error: 18.0\\noverall mean error: 51.0\\nsplit is better: true}}",
    "expected": "split total error: 18.0\noverall mean error: 51.0\nsplit is better: true",
    "hint": "The split gives gaps 3, 0, 3 on the left and 6, 0, 6 on the right. Compare their total with the overall mean total.",
    "require": {
      "re": /(?=[\s\S]*np\.abs)(?=[\s\S]*\.sum\s*\()(?=[\s\S]*\.mean\s*\()/,
      "message": "Add the absolute gaps for the split and for the overall mean."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "try three thresholds and compare the errors",
    "ref": {
      "title": "three thresholds",
      "text": "A split needs a threshold. Try three cut values, score each one by its total absolute gap, and put the scores in a table.",
      "code": "for cut in [1.5, 3.5, 5.0]:\n    pred = np.where(x <= cut, y[x <= cut].mean(), y[x > cut].mean())\n    error = np.abs(y - pred).sum()",
      "line": "A split needs a threshold"
    },
    "lesson": {
      "lead": "Try three thresholds: 1.5, 3.5 and 5.0. For each cut, split the rows and predict each group mean. Put the cut, group sizes and total error in a table, then print the best threshold.",
      "steps": [
        "Make the 6-row table with x [1..6] and y [8.0, 10.0, 12.0, 20.0, 24.0, 28.0] as float arrays.",
        "For cut in [1.5, 3.5, 5.0], split with x <= cut, predict each side's mean, and compute total error as the sum of absolute gaps.",
        "Put the rows in a DataFrame with columns cut, left, right and total error. Print the table and the best threshold."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nx = np.arange(1.0, 7.0)\ny = np.array([8.0, 10.0, 12.0, 20.0, 24.0, 28.0])\nrows = []\nfor cut in [1.5, 3.5, 5.0]:\n    left = y[x <= cut]\n    right = y[x > cut]\n    pred = np.where(x <= cut, left.mean(), right.mean())\n    total = float(np.abs(y - pred).sum())\n    rows.append({\"cut\": cut, \"left\": len(left), \"right\": len(right), \"total error\": round(total, 2)})\ntable = pd.DataFrame(rows)\nprint(table.to_string(index=False))\nbest_cut = table.loc[table[\"total error\"].idxmin(), \"cut\"]\nprint(\"best threshold:\", best_cut)",
      "tip": "At cut 1.5 the total error is 31.2. At cut 3.5 it is 12.0. At cut 5.0 it is 28.8. The table shows 3.5 is the best of the three.",
      "output": " cut  left  right  total error\n 1.5     1      5         31.2\n 3.5     3      3         12.0\n 5.0     5      1         28.8\nbest threshold: 3.5"
    },
    "task": "Set {{v:bloom}} = {{fn:np.arange}} {{n:1.0}} to {{n:7.0}} and {{v:nest}} = {{n:6.0}}, {{n:9.0}}, {{n:12.0}}, {{n:20.0}}, {{n:26.0}}, {{n:32.0}}. For cuts {{n:1.5}}, {{n:3.5}} and {{n:5.0}}, split rows, predict each side's mean and total the absolute gaps. Print a table with cut, left, right and total error rounded to {{n:2}} decimals, then the best threshold. {{out:cut left right total error\\n1.5 1 5 37.2\\n3.5 3 3 18.0\\n5.0 5 1 33.6\\nbest threshold: 3.5}}",
    "expected": "cut left right total error\n1.5 1 5 37.2\n3.5 3 3 18.0\n5.0 5 1 33.6\nbest threshold: 3.5",
    "hint": "The total errors are 37.2, 18.0 and 33.6. The smallest one picks the best threshold.",
    "require": {
      "re": /(?=[\s\S]*1\.5[\s\S]*3\.5[\s\S]*5\.0)(?=[\s\S]*(?:idxmin\s*\(|min\s*\())/,
      "message": "Score the three cuts and pick the smallest error."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "the best split as a small function",
    "ref": {
      "title": "best_split",
      "text": "Wrap the search in one small function.",
      "code": "def best_split(x, y):\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    # score each cut and keep the smallest total error\n    return best_cut, best_err",
      "line": "Wrap the search in one small function"
    },
    "lesson": {
      "lead": "Write best_split(x, y) once. It tries every cut between neighboring values, skips any cut that leaves an empty group, scores each split by total absolute error, and returns the best threshold and its error.",
      "steps": [
        "Make x = np.arange(1.0, 7.0) and y = np.array([8.0, 10.0, 12.0, 20.0, 24.0, 28.0]).",
        "In best_split(x, y), sort unique x, build cuts = (xs[:-1] + xs[1:]) / 2, and test left_mask = x <= cut.",
        "Skip cuts with an empty side. Predict each side mean, sum the absolute gaps, keep the lowest error, and print best threshold and total error."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\nx = np.arange(1.0, 7.0)\ny = np.array([8.0, 10.0, 12.0, 20.0, 24.0, 28.0])\nthreshold, error = best_split(x, y)\nprint(\"best threshold:\", threshold)\nprint(\"total error:\", round(error, 2))",
      "tip": "best_split tries cuts at 1.5, 2.5, 3.5, 4.5 and 5.5. It returns threshold 3.5 with total error 12.0. The same function works on any column and answer pair.",
      "output": "best threshold: 3.5\ntotal error: 12.0"
    },
    "task": "Write {{fn:best_split}} taking {{v:x}} and {{v:y}} to sort unique x, build midpoint cuts, skip empty sides, predict both group means and keep the cut with the smallest total absolute error. Use {{v:x}} = {{n:1.0}} to {{n:6.0}} and {{v:y}} = {{n:4.0}}, {{n:8.0}}, {{n:12.0}}, {{n:22.0}}, {{n:26.0}}, {{n:30.0}}. Print the best threshold and total error. {{out:best threshold: 3.5\\ntotal error: 16.0}}",
    "expected": "best threshold: 3.5\ntotal error: 16.0",
    "hint": "Try every midpoint between neighboring values and keep the lowest total absolute error.",
    "require": {
      "re": /def\s+best_split[\s\S]*np\.unique[\s\S]*return/,
      "message": "Write best_split with midpoint cuts and return the best threshold and error."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "orchard cut beats average",
    "intro": "Find the best split on your own x and y values and compare it with the overall mean.",
    "task": "Set {{v:x}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}] and {{v:y}} = [{{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:20.0}}, {{n:21.0}}, {{n:22.0}}, {{n:23.0}}]. Write {{fn:best_split}}(x, y) to skip empty sides and return the best cut and error. Predict every row with its group mean at the best cut. Compute the split error and the overall mean error. Print {{s:\"best threshold:\"}}, {{s:\"split error:\"}}, {{s:\"overall error:\"}} rounded to 2 places, and {{s:\"split is better:\"}} with whether the split error is lower. Output: {{out:best threshold: 4.5\\nsplit error: 1.0\\noverall error: 9.0\\nsplit is better: True}}",
    "expected": "best threshold: 4.5\nsplit error: 1.0\noverall error: 9.0\nsplit is better: True",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bx\s*=\s*\[)(?=[\s\S]*\by\s*=\s*\[)(?=[\s\S]*def\s+best_split\s*\()(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*np\.where\s*\()(?=[\s\S]*split_error)(?=[\s\S]*overall_error)(?=[\s\S]*print\s*\()/,
      "message": "Write best_split with np.abs and mean, compare the split error with the overall mean error, and print the result."
    },
    "hint": "Use the named values and the requested tree logic, then print the shown lines."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a stump: one question and a leaf",
    "ref": {
      "title": "stump class",
      "text": "A stump is the smallest tree: one question, then a leaf with a number on each side. Wrap it in a class, as in unit 23.",
      "code": "class Stump:\n    def fit(self, x, y):\n        self.threshold, _ = best_split(x, y)\n        self.left = float(y[x <= self.threshold].mean())\n        self.right = float(y[x > self.threshold].mean())\n        return self",
      "line": "A stump is the smallest tree: one question, then a leaf with a number on each side"
    },
    "lesson": {
      "lead": "Wrap one question and two leaves in a class. fit learns the threshold and the mean of each side. predict sends each new row left or right and returns that leaf's number.",
      "steps": [
        "Make x = np.arange(1.0, 7.0) and y = np.array([8.0, 10.0, 12.0, 20.0, 24.0, 28.0]). Define best_split(x, y) from lesson 5.",
        "Write class Stump with __init__, fit(self, x, y) and predict(self, x). In fit, set self.threshold, self.left and self.right; in predict, return np.where(x <= self.threshold, self.left, self.right).",
        "Fit the stump, print threshold, left leaf, right leaf, and the predictions for x."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\nclass Stump:\n    def __init__(self):\n        self.threshold = None\n        self.left = None\n        self.right = None\n    def fit(self, x, y):\n        x = np.asarray(x, dtype=float)\n        y = np.asarray(y, dtype=float)\n        self.threshold, _ = best_split(x, y)\n        self.left = float(y[x <= self.threshold].mean())\n        self.right = float(y[x > self.threshold].mean())\n        return self\n    def predict(self, x):\n        x = np.asarray(x, dtype=float)\n        return np.where(x <= self.threshold, self.left, self.right)\n\nx = np.arange(1.0, 7.0)\ny = np.array([8.0, 10.0, 12.0, 20.0, 24.0, 28.0])\nstump = Stump().fit(x, y)\nprint(\"threshold:\", stump.threshold)\nprint(\"left leaf:\", round(stump.left, 2), \"right leaf:\", round(stump.right, 2))\nprint(\"predictions:\", [round(float(v), 2) for v in stump.predict(x)])",
      "tip": "The stump learns threshold 3.5. Its left leaf is 10.0 and its right leaf is 24.0. Every row in the table goes to one of those two leaves.",
      "output": "threshold: 3.5\nleft leaf: 10.0 right leaf: 24.0\npredictions: [10.0, 10.0, 10.0, 24.0, 24.0, 24.0]"
    },
    "task": "Use {{v:burrow}} = {{n:1.0}} to {{n:6.0}} and {{v:hive}} = {{n:6.0}}, {{n:9.0}}, {{n:12.0}}, {{n:20.0}}, {{n:26.0}}, {{n:32.0}}. Write {{fn:best_split}} and a {{fn:Stump}} class with {{fn:fit}} and {{fn:predict}}. Fit the stump and print its threshold, left leaf, right leaf, and predictions for every row. {{out:threshold: 3.5\\nleft leaf: 9.0 right leaf: 26.0\\npredictions: [9.0, 9.0, 9.0, 26.0, 26.0, 26.0]}}",
    "expected": "threshold: 3.5\nleft leaf: 9.0 right leaf: 26.0\npredictions: [9.0, 9.0, 9.0, 26.0, 26.0, 26.0]",
    "hint": "fit stores the best threshold and the mean of each side. predict uses np.where to return the matching leaf.",
    "require": {
      "re": /class\s+Stump[\s\S]*def\s+fit[\s\S]*def\s+predict/,
      "message": "Write the Stump class with fit and predict."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "test the stump on a known table",
    "ref": {
      "title": "test stump",
      "text": "A test locks the expected answer. On a known small table, check that the stump finds the expected threshold, the two leaf means, and the right leaf for a new row.",
      "code": "stump = Stump().fit(x, y)\nassert stump.threshold == 3.5\nassert round(stump.left, 2) == 5.0\nprint(\"stump tests: pass\")",
      "line": "A test locks the expected answer"
    },
    "lesson": {
      "lead": "Test the stump on a known small table. Check the threshold, both leaf means and the prediction for two new rows. Use assert so a wrong answer stops the run at once.",
      "steps": [
        "Make x = np.arange(1.0, 7.0) and y = np.array([4.0, 5.0, 6.0, 14.0, 16.0, 22.0]). Define best_split and class Stump.",
        "Fit stump. Check stump.threshold == 3.5, round(stump.left, 2) == 5.0, and round(stump.right, 2) == 17.33 with assert.",
        "Call stump.predict(np.array([2.0, 5.0])) and check the two values, then print \"stump tests: pass\"."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\nclass Stump:\n    def fit(self, x, y):\n        x = np.asarray(x, dtype=float)\n        y = np.asarray(y, dtype=float)\n        self.threshold, _ = best_split(x, y)\n        self.left = float(y[x <= self.threshold].mean())\n        self.right = float(y[x > self.threshold].mean())\n        return self\n    def predict(self, x):\n        x = np.asarray(x, dtype=float)\n        return np.where(x <= self.threshold, self.left, self.right)\n\nx = np.arange(1.0, 7.0)\ny = np.array([4.0, 5.0, 6.0, 14.0, 16.0, 22.0])\nstump = Stump().fit(x, y)\nassert stump.threshold == 3.5\nassert round(stump.left, 2) == 5.0\nassert round(stump.right, 2) == 17.33\ncheck = stump.predict(np.array([2.0, 5.0]))\nassert round(float(check[0]), 2) == 5.0\nassert round(float(check[1]), 2) == 17.33\nprint(\"threshold:\", stump.threshold, \"left leaf:\", round(stump.left, 2), \"right leaf:\", round(stump.right, 2))\nprint(\"stump tests: pass\")",
      "tip": "The known table splits at 3.5. The left leaf mean is 5.0 and the right leaf mean is 17.33. A new row at 2.0 takes the left leaf and a row at 5.0 takes the right leaf. All asserts pass.",
      "output": "threshold: 3.5 left leaf: 5.0 right leaf: 17.33\nstump tests: pass"
    },
    "task": "Use {{v:mound}} = {{n:1.0}} to {{n:6.0}} and {{v:hill}} = {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:15.0}}, {{n:19.0}}, {{n:21.0}}. Define {{fn:best_split}} and {{fn:Stump}}, fit the stump, and use assert to check the threshold {{n:3.5}}, left leaf {{n:4.0}}, right leaf {{n:18.33}}, and predictions for new rows at {{n:2.0}} and {{n:5.0}}. Print the pass line. {{out:stump tests: pass}}",
    "expected": "stump tests: pass",
    "hint": "Check both leaves and both new rows with assert so the test stops on the first wrong value.",
    "require": {
      "re": /class\s+Stump[\s\S]*assert[\s\S]*pass/,
      "message": "Fit the stump, assert its values, and print the pass line."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "test the empty group case",
    "ref": {
      "title": "empty group",
      "text": "A split must never leave an empty group. A leaf mean of no rows has no answer.",
      "code": "def leaf_mean(values):\n    if len(values) == 0:\n        raise ValueError(\"empty group\")\n    return float(values.mean())",
      "line": "A split must never leave an empty group"
    },
    "lesson": {
      "lead": "Test what happens when a threshold makes an empty group. A helper that raises ValueError catches the bad case safely. The fallback uses the overall mean when a group has no rows.",
      "steps": [
        "Set x = np.arange(1.0, 7.0) and y = np.array([5.0, 7.0, 9.0, 15.0, 17.0, 19.0]).",
        "Write leaf_mean(values) that raises ValueError(\"empty group\") when len(values) == 0, else returns float(values.mean()).",
        "Try leaf_mean(y[x > 99]) inside try/except ValueError and print caught with the error. Print the empty right count and the fallback y.mean() rounded to 2."
      ],
      "code": "import numpy as np\n\nx = np.arange(1.0, 7.0)\ny = np.array([5.0, 7.0, 9.0, 15.0, 17.0, 19.0])\ndef leaf_mean(values):\n    values = np.asarray(values, dtype=float)\n    if len(values) == 0:\n        raise ValueError(\"empty group\")\n    return float(values.mean())\ntry:\n    leaf_mean(y[x > 99])\nexcept ValueError as err:\n    print(\"caught:\", err)\nprint(\"empty right count:\", int((x > 99).sum()))\nprint(\"empty group fallback:\", round(float(y.mean()), 2))",
      "tip": "The threshold 99 leaves the right group with 0 rows, so leaf_mean raises ValueError. The except catches it and prints caught: empty group. The fallback is the overall mean 12.0.",
      "output": "caught: empty group\nempty right count: 0\nempty group fallback: 12.0"
    },
    "task": "Set {{v:ridge}} = {{n:1.0}} to {{n:6.0}} and {{v:peak}} = {{n:4.0}}, {{n:8.0}}, {{n:12.0}}, {{n:18.0}}, {{n:22.0}}, {{n:26.0}}. Write {{fn:leaf_mean}} to raise {{fn:ValueError}} with message {{s:\"empty group\"}} for an empty group and return the mean otherwise. Try it on the right side of cut {{n:99}}, catch the error, then print the caught error, the empty right count and the overall mean fallback. {{out:caught: empty group\\nempty right count: 0\\nempty group fallback: 15.0}}",
    "expected": "caught: empty group\nempty right count: 0\nempty group fallback: 15.0",
    "hint": "The right side above 99 has 0 rows. Catch ValueError and fall back to peak.mean rounded to 2 decimals.",
    "require": {
      "re": /def\s+leaf_mean[\s\S]*raise\s+ValueError[\s\S]*except\s+ValueError/,
      "message": "Raise ValueError for an empty group and catch it."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a depth of two: a second question inside each group",
    "ref": {
      "title": "depth two",
      "text": "After the first question, ask a second question inside each group. Each group splits into two smaller groups, so the tree has four leaves at depth two.",
      "code": "left_mask = x <= root_cut\nleft_cut, _ = best_split(x[left_mask], y[left_mask])\nright_cut, _ = best_split(x[~left_mask], y[~left_mask])",
      "line": "After the first question, ask a second question inside each group"
    },
    "lesson": {
      "lead": "Grow a tree of depth two. Find the root threshold. Then find the best second threshold inside the left group and inside the right group. Put each row in one of the four leaves and print the counts and leaf means.",
      "steps": [
        "Make x = np.arange(1.0, 9.0) and y = np.array([5.0, 6.0, 7.0, 9.0, 20.0, 22.0, 24.0, 26.0]). Define best_split(x, y).",
        "Find root_cut with best_split(x, y). With left_mask = x <= root_cut, find left_cut on the left rows and right_cut on the right rows.",
        "Make leaf labels LL, LR, RL and RR with np.where, then print root, left and right thresholds, and each leaf's row count and mean."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\nx = np.arange(1.0, 9.0)\ny = np.array([5.0, 6.0, 7.0, 9.0, 20.0, 22.0, 24.0, 26.0])\nroot_cut, _ = best_split(x, y)\nleft_mask = x <= root_cut\nleft_cut, _ = best_split(x[left_mask], y[left_mask])\nright_cut, _ = best_split(x[~left_mask], y[~left_mask])\nleaf = np.where(left_mask, np.where(x <= left_cut, \"LL\", \"LR\"), np.where(x <= right_cut, \"RL\", \"RR\"))\nprint(\"root threshold:\", root_cut)\nprint(\"left threshold:\", left_cut, \"right threshold:\", right_cut)\nfor my_canyon in [\"LL\", \"LR\", \"RL\", \"RR\"]:\n    my_gorge = y[leaf == my_canyon]\n    print(my_canyon, \"rows:\", int((leaf == my_canyon).sum()), \"leaf mean:\", round(float(my_gorge.mean()), 2))",
      "tip": "The root splits at 4.5. The left group asks size <= 3.5 and the right group asks size <= 5.5. LL has 3 rows with mean 6.0, LR has 1 row with mean 9.0, RL has 1 row with mean 20.0, and RR has 3 rows with mean 24.0.",
      "output": "root threshold: 4.5\nleft threshold: 3.5 right threshold: 5.5\nLL rows: 3 leaf mean: 6.0\nLR rows: 1 leaf mean: 9.0\nRL rows: 1 leaf mean: 20.0\nRR rows: 3 leaf mean: 24.0"
    },
    "task": "Use {{v:valley}} = {{n:1.0}} to {{n:8.0}} and {{v:basin}} = {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:8.0}}, {{n:18.0}}, {{n:20.0}}, {{n:22.0}}, {{n:24.0}}. Define {{fn:best_split}}, find the root cut and the best second cut in each side, label leaves LL, LR, RL and RR, and print every threshold plus each leaf's row count and mean. {{out:root threshold: 4.5\\nleft threshold: 3.5 right threshold: 5.5\\nll rows: 3 leaf mean: 5.0\\nlr rows: 1 leaf mean: 8.0\\nrl rows: 1 leaf mean: 18.0\\nrr rows: 3 leaf mean: 22.0}}",
    "expected": "root threshold: 4.5\nleft threshold: 3.5 right threshold: 5.5\nll rows: 3 leaf mean: 5.0\nlr rows: 1 leaf mean: 8.0\nrl rows: 1 leaf mean: 18.0\nrr rows: 3 leaf mean: 22.0",
    "hint": "Split the left side and the right side separately with best_split, then count and average each leaf.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*best_split\s*\([^)]*\)[\s\S]*best_split\s*\([^)]*\)[\s\S]*best_split\s*\([^)]*\))/,
      "message": "Use best_split for the root and for each side."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "grow by hand for three questions and follow the path",
    "ref": {
      "title": "path in a tree",
      "text": "A tree of depth two has three questions: one at the root and one inside each group.",
      "code": "while isinstance(node, dict):\n    if row[node[\"feature\"]] <= node[\"threshold\"]:\n        path.append(\"left\")\n        node = node[\"left\"]\n    else:\n        path.append(\"right\")\n        node = node[\"right\"]",
      "line": "A tree of depth two has three questions: one at the root and one inside each group"
    },
    "lesson": {
      "lead": "Build a depth-two tree by hand with three questions. Then predict a new row by starting at the root and following left or right at each question. Print every step of the path and the leaf number.",
      "steps": [
        "Use the tree with root feature size threshold 4.5, left child threshold 3.5 with leaves 6.0 and 9.0, and right child threshold 5.5 with leaves 20.0 and 24.0.",
        "Write walk(node, row, path) that loops while node is a dict, compares row[node[\"feature\"]] with node[\"threshold\"], records left or right in path, and moves to that child.",
        "Predict new_row = {\"size\": 2.0}, print each path line, then print the prediction."
      ],
      "code": "tree = {\n    \"feature\": \"size\",\n    \"threshold\": 4.5,\n    \"left\": {\n        \"feature\": \"size\",\n        \"threshold\": 3.5,\n        \"left\": 6.0,\n        \"right\": 9.0,\n    },\n    \"right\": {\n        \"feature\": \"size\",\n        \"threshold\": 5.5,\n        \"left\": 20.0,\n        \"right\": 24.0,\n    },\n}\ndef walk(node, row, path):\n    while isinstance(node, dict):\n        if row[node[\"feature\"]] <= node[\"threshold\"]:\n            path.append(f\"{node['feature']} <= {node['threshold']} -> left\")\n            node = node[\"left\"]\n        else:\n            path.append(f\"{node['feature']} > {node['threshold']} -> right\")\n            node = node[\"right\"]\n    return float(node)\nnew_row = {\"size\": 2.0}\npath = []\npred = walk(tree, new_row, path)\nprint(\"path:\")\nfor step in path:\n    print(step)\nprint(\"prediction:\", pred)",
      "tip": "The new row has size 2.0. It takes size <= 4.5 to the left, then size <= 3.5 to the left again. The path lands on leaf 6.0.",
      "output": "path:\nsize <= 4.5 -> left\nsize <= 3.5 -> left\nprediction: 6.0"
    },
    "task": "Build a tree with thresholds {{n:4.5}} at the root, {{n:3.5}} on the left and {{n:5.5}} on the right, and leaves {{n:5.0}}, {{n:8.0}}, {{n:18.0}} and {{n:22.0}}. Write {{fn:walk}} to follow a row to a leaf, predict the row with {{v:canyon}} {{n:5.0}}, and print the path steps and prediction. {{out:path:\\nsize > 4.5 -> right\\nsize <= 5.5 -> left\\nprediction: 18.0}}",
    "expected": "path:\nsize > 4.5 -> right\nsize <= 5.5 -> left\nprediction: 18.0",
    "hint": "At 5.0 the row goes right at the root, then left at 5.5, landing on leaf 18.0.",
    "require": {
      "re": /def\s+walk[\s\S]*print\s*\(/,
      "message": "Write walk to follow the row and print the path and prediction."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "two-question tree paths",
    "intro": "Fit your own root stump, ask a second question on each side and print both paths.",
    "task": "Set {{v:x}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}], {{v:y}} = [{{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:20.0}}, {{n:21.0}}, {{n:22.0}}, {{n:23.0}}], {{v:query1}} = {{n:2.0}} and {{v:query2}} = {{n:7.0}}. Write {{fn:best_split}} and a {{fn:Stump}} class with {{fn:fit}} and {{fn:predict}}. Fit the root stump, then ask a second question inside each side to build a depth-two tree dict. Print {{s:\"root threshold:\"}}, {{s:\"root left mean:\"}} and {{s:\"root right mean:\"}} rounded to 2 places, {{s:\"left question:\"}} and {{s:\"right question:\"}}, then the path and prediction for query1 and query2. Output: {{out:root threshold: 4.5\\nroot left mean: 3.5\\nroot right mean: 21.5\\nleft question: 1.5\\nright question: 5.5\\nquery 2.0 path: left -> right -> leaf 4.0 prediction: 4.0\\nquery 7.0 path: right -> right -> leaf 22.0 prediction: 22.0}}",
    "expected": "root threshold: 4.5\nroot left mean: 3.5\nroot right mean: 21.5\nleft question: 1.5\nright question: 5.5\nquery 2.0 path: left -> right -> leaf 4.0 prediction: 4.0\nquery 7.0 path: right -> right -> leaf 22.0 prediction: 22.0",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bx\s*=\s*\[)(?=[\s\S]*\by\s*=\s*\[)(?=[\s\S]*\bquery1\s*=)(?=[\s\S]*\bquery2\s*=)(?=[\s\S]*def\s+best_split\s*\()(?=[\s\S]*class\s+Stump)(?=[\s\S]*def\s+fit\s*\()(?=[\s\S]*def\s+predict\s*\()(?=[\s\S]*def\s+walk\s*\()(?=[\s\S]*tree\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Write best_split, Stump with fit and predict, and walk; build the depth-two tree and print both paths and predictions."
    },
    "hint": "Use the named values and the requested tree logic, then print the shown lines."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "grow it with a loop: split the worst group again",
    "ref": {
      "title": "grow loop",
      "text": "A loop can grow a tree. Start with the two groups from the root.",
      "code": "while any(leaf[\"depth\"] < max_depth for leaf in leaves):\n    # score each leaf, pick the worst, split it with best_split\n    leaves.pop(pos)\n    leaves.extend([left_new, right_new])",
      "line": "A loop can grow a tree"
    },
    "lesson": {
      "lead": "Grow a depth-two tree with a loop. Score every leaf by its total gap around its leaf mean. Split the worst leaf again with best_split, and print each split and the final leaves.",
      "steps": [
        "Make x = np.arange(1.0, 9.0) and y = np.array([5.0, 6.0, 7.0, 9.0, 20.0, 22.0, 24.0, 26.0]). Define best_split(x, y).",
        "Start with the two root leaves from best_split, each with its row index list and depth 1. Set max_depth = 2.",
        "Loop while a leaf has depth < max_depth and at least 2 rows. Score each leaf by sum of absolute gaps from its mean, split the worst with best_split, replace it with two children at depth + 1, and print each split. Then print every final leaf's depth, row count and mean."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\nx = np.arange(1.0, 9.0)\ny = np.array([5.0, 6.0, 7.0, 9.0, 20.0, 22.0, 24.0, 26.0])\nroot_cut, _ = best_split(x, y)\nleft_idx = np.where(x <= root_cut)[0]\nright_idx = np.where(x > root_cut)[0]\nleaves = [{\"idx\": left_idx.tolist(), \"depth\": 1}, {\"idx\": right_idx.tolist(), \"depth\": 1}]\nmax_depth = 2\nwhile True:\n    cands = [(my_rung, leaf) for my_rung, leaf in enumerate(leaves) if leaf[\"depth\"] < max_depth and len(leaf[\"idx\"]) >= 2]\n    if not cands:\n        break\n    errs = [float(np.abs(y[leaf[\"idx\"]] - y[leaf[\"idx\"]].mean()).sum()) for _, leaf in cands]\n    my_level = errs.index(max(errs))\n    my_rung, leaf = cands[my_level]\n    cut, child_err = best_split(x[leaf[\"idx\"]], y[leaf[\"idx\"]])\n    gain = errs[my_level] - child_err if cut is not None else 0.0\n    print(\"split worst group:\", [int(v) for v in x[leaf[\"idx\"]]], \"error:\", round(errs[my_level], 2), \"gain:\", round(gain, 2))\n    lm = x[leaf[\"idx\"]] <= cut\n    left_new = {\"idx\": np.array(leaf[\"idx\"])[lm].tolist(), \"depth\": leaf[\"depth\"] + 1}\n    right_new = {\"idx\": np.array(leaf[\"idx\"])[~lm].tolist(), \"depth\": leaf[\"depth\"] + 1}\n    leaves.pop(my_rung)\n    leaves.extend([left_new, right_new])\nprint(\"leaves after growth:\")\nfor leaf in leaves:\n    print(\"depth:\", leaf[\"depth\"], \"rows:\", len(leaf[\"idx\"]), \"leaf mean:\", round(float(y[leaf[\"idx\"]].mean()), 2))",
      "tip": "The loop splits the right group first because its error is 8.0, larger than the left group's 5.0. Then it splits the left group. Four depth-two leaves remain, with means 6.0, 9.0, 20.0 and 24.0.",
      "output": "split worst group: [5, 6, 7, 8] error: 8.0 gain: 4.0\nsplit worst group: [1, 2, 3, 4] error: 5.0 gain: 3.0\nleaves after growth:\ndepth: 2 rows: 1 leaf mean: 20.0\ndepth: 2 rows: 3 leaf mean: 24.0\ndepth: 2 rows: 3 leaf mean: 6.0\ndepth: 2 rows: 1 leaf mean: 9.0"
    },
    "task": "Use {{v:gorge}} = {{n:1.0}} to {{n:8.0}} and {{v:ledge}} = {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:8.0}}, {{n:18.0}}, {{n:20.0}}, {{n:22.0}}, {{n:24.0}}. Grow a depth-two tree with a loop: score every leaf by its total gap from its mean, split the worst leaf again, and print each split plus every final leaf's depth, row count and mean. {{out:split worst group: [5, 6, 7, 8] error: 8.0 gain: 4.0\\nsplit worst group: [1, 2, 3, 4] error: 5.0 gain: 3.0\\nleaves after growth:\\ndepth: 2 rows: 1 leaf mean: 18.0\\ndepth: 2 rows: 3 leaf mean: 22.0\\ndepth: 2 rows: 3 leaf mean: 5.0\\ndepth: 2 rows: 1 leaf mean: 8.0}}",
    "expected": "split worst group: [5, 6, 7, 8] error: 8.0 gain: 4.0\nsplit worst group: [1, 2, 3, 4] error: 5.0 gain: 3.0\nleaves after growth:\ndepth: 2 rows: 1 leaf mean: 18.0\ndepth: 2 rows: 3 leaf mean: 22.0\ndepth: 2 rows: 3 leaf mean: 5.0\ndepth: 2 rows: 1 leaf mean: 8.0",
    "hint": "The right leaf has the larger error, so split it first. Then split the left leaf and print all four leaves.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*(?:while|for)\s)(?=[\s\S]*print)/,
      "message": "Grow the tree with a loop and print each split and final leaf."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "read the tree as indented lines",
    "ref": {
      "title": "print a tree",
      "text": "A tree is easy to read when it prints as indented questions. Each if line shows one question.",
      "code": "def show(node, space=\"\"):\n    if not isinstance(node, dict):\n        print(space + \"guess \" + str(node))\n        return\n    print(space + f\"if {node['feature']} <= {node['threshold']}:\")\n    show(node[\"left\"], space + \"  \")",
      "line": "A tree is easy to read when it prints as indented questions"
    },
    "lesson": {
      "lead": "Print a depth-two tree as indented lines. Recursive show prints if question for a split node, indents the left branch by two spaces, prints else, and indents the right branch. Leaves print guess plus the number.",
      "steps": [
        "Build the same tree dict with root size <= 4.5, left child size <= 3.5 with leaves 6.0 and 9.0, and right child size <= 5.5 with leaves 20.0 and 24.0.",
        "Write show(node, space=\"\"): if node is not a dict, print space + \"guess \" + str(node) and return.",
        "For a dict, print space + \"if size <= threshold:\", call show on the left child with space + \"  \", print space + \"else:\", then call show on the right child with the same deeper space. Call show(tree)."
      ],
      "code": "tree = {\n    \"feature\": \"size\",\n    \"threshold\": 4.5,\n    \"left\": {\"feature\": \"size\", \"threshold\": 3.5, \"left\": 6.0, \"right\": 9.0},\n    \"right\": {\"feature\": \"size\", \"threshold\": 5.5, \"left\": 20.0, \"right\": 24.0},\n}\ndef show(node, space=\"\"):\n    if not isinstance(node, dict):\n        print(space + \"guess \" + str(node))\n        return\n    print(space + f\"if {node['feature']} <= {node['threshold']}:\")\n    show(node[\"left\"], space + \"  \")\n    print(space + \"else:\")\n    show(node[\"right\"], space + \"  \")\nshow(tree)",
      "tip": "The printed tree reads from top to bottom. The root asks size <= 4.5. Below it, two indented questions ask size <= 3.5 on the left and size <= 5.5 on the right, with one guess under each branch.",
      "output": "if size <= 4.5:\n  if size <= 3.5:\n    guess 6.0\n  else:\n    guess 9.0\nelse:\n  if size <= 5.5:\n    guess 20.0\n  else:\n    guess 24.0"
    },
    "task": "Set {{v:root_threshold}} = {{n:4.5}}, {{v:left_threshold}} = {{n:3.5}}, {{v:right_threshold}} = {{n:5.5}}, {{v:leaf_ll}} = {{n:6.0}}, {{v:leaf_lr}} = {{n:9.0}}, {{v:leaf_rl}} = {{n:20.0}} and {{v:leaf_rr}} = {{n:24.0}}. Build tree with feature {{s:\"size\"}}, threshold root_threshold, left child with threshold left_threshold and leaves leaf_ll and leaf_lr, and right child with threshold right_threshold and leaves leaf_rl and leaf_rr. Print it with a recursive {{fn:show}}(node, space=\"\") function using two-space indents. Output: {{out:if size <= 4.5:\\n  if size <= 3.5:\\n    guess 6.0\\n  else:\\n    guess 9.0\\nelse:\\n  if size <= 5.5:\\n    guess 20.0\\n  else:\\n    guess 24.0}}",
    "expected": "if size <= 4.5:\n  if size <= 3.5:\n    guess 6.0\n  else:\n    guess 9.0\nelse:\n  if size <= 5.5:\n    guess 20.0\n  else:\n    guess 24.0",
    "hint": "Use the named values and the requested tree logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\broot_threshold\s*=)(?=[\s\S]*\bleft_threshold\s*=)(?=[\s\S]*\bright_threshold\s*=)(?=[\s\S]*\bleaf_ll\s*=)(?=[\s\S]*\bleaf_lr\s*=)(?=[\s\S]*\bleaf_rl\s*=)(?=[\s\S]*\bleaf_rr\s*=)(?=[\s\S]*\btree\s*=\s*\{)(?=[\s\S]*def\s+show\s*\()(?=[\s\S]*isinstance\s*\(\s*node\s*,\s*dict\s*\))(?=[\s\S]*show\s*\(\s*tree\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write show so it prints the question lines, indents the left and right branches, prints leaves, and call show on the tree."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "depth and overfitting: depth 1, 3 and 8",
    "ref": {
      "title": "depth overfitting",
      "text": "A deeper tree fits the training rows better. Past a point it learns noise, so the test error rises while the train error keeps falling.",
      "code": "for depth in [1, 3, 8]:\n    tree = build_tree(x_train, y_train, 0, depth)\n    print(depth, train_rmse, test_rmse)",
      "line": "A deeper tree fits the training rows better"
    },
    "lesson": {
      "lead": "Fit trees at depth 1, 3 and 8 on the train rows. Score each tree on the train rows and on the test rows. Show that train error falls as depth grows while test error rises.",
      "steps": [
        "Make x = np.arange(1.0, 13.0) and y = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0]). Split with seed 7, 9 train and 3 test.",
        "Define best_split(x, y), build_tree(x, y, depth, max_depth) returning a leaf mean at the limit or a dict with threshold, left and right, and predict_tree(tree, x).",
        "For depth in [1, 3, 8], fit on train, compute train and test RMSE with np.sqrt(mean squared gap), and print depth, train and test rounded to 2."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef build_tree(x, y, depth, max_depth):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    if depth >= max_depth or len(x) < 2 or np.unique(x).size < 2:\n        return float(y.mean())\n    cut, _ = best_split(x, y)\n    if cut is None:\n        return float(y.mean())\n    lm = x <= cut\n    return {\n        \"feature\": \"x\",\n        \"threshold\": float(cut),\n        \"left\": build_tree(x[lm], y[lm], depth + 1, max_depth),\n        \"right\": build_tree(x[~lm], y[~lm], depth + 1, max_depth),\n    }\n\ndef predict_tree(tree, x):\n    out = []\n    for my_floor in np.asarray(x, dtype=float):\n        node = tree\n        while isinstance(node, dict):\n            node = node[\"left\"] if my_floor <= node[\"threshold\"] else node[\"right\"]\n        out.append(float(node))\n    return np.array(out)\n\nx = np.arange(1.0, 13.0)\ny = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(x))\ntrain_idx = order[:9]\ntest_idx = order[9:]\nprint(\"depth train test\")\nfor depth in [1, 3, 8]:\n    tree = build_tree(x[train_idx], y[train_idx], 0, depth)\n    train_rmse = float(np.sqrt(((predict_tree(tree, x[train_idx]) - y[train_idx]) ** 2).mean()))\n    test_rmse = float(np.sqrt(((predict_tree(tree, x[test_idx]) - y[test_idx]) ** 2).mean()))\n    print(depth, round(train_rmse, 2), round(test_rmse, 2))\nprint(\"train error falls while test error rises\")",
      "tip": "At depth 1 train RMSE is 5.69 and test RMSE is 9.97. At depth 3 train RMSE falls to 1.67 and test RMSE rises to 13.01. At depth 8 train RMSE is 0.0 and test RMSE rises to 14.49. The deeper tree memorized the training rows.",
      "output": "depth train test\n1 5.69 9.97\n3 1.67 13.01\n8 0.0 14.49\ntrain error falls while test error rises"
    },
    "task": "Use {{v:stair}} = {{n:1.0}} to {{n:12.0}} and {{v:rung}} = {{n:22.0}}, {{n:17.0}}, {{n:26.0}}, {{n:24.0}}, {{n:9.0}}, {{n:19.0}}, {{n:19.0}}, {{n:9.0}}, {{n:15.0}}, {{n:4.0}}, {{n:16.0}}, {{n:9.0}}. Write {{fn:best_split}}, {{fn:build_tree}} and {{fn:predict_tree}}. Split with seed {{n:7}} into {{n:9}} train and {{n:3}} test rows, fit depths {{n:1}}, {{n:3}} and {{n:8}}, and print train and test RMSE rounded to {{n:2}} decimals for each depth, then the lesson line. {{out:depth train test\\n1 3.71 6.89\\n3 1.78 8.28\\n8 0.0 9.49\\ntrain error falls while test error rises}}",
    "expected": "depth train test\n1 3.71 6.89\n3 1.78 8.28\n8 0.0 9.49\ntrain error falls while test error rises",
    "hint": "Train error should fall as depth grows. Test error should rise once the tree starts memorising the training rows.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*def\s+build_tree)(?=[\s\S]*def\s+predict_tree)(?=[\s\S]*for\s+depth)/,
      "message": "Write best_split, build_tree and predict_tree, then score each depth."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "stopping rule: a smallest group size",
    "ref": {
      "title": "min group size",
      "text": "A tree can keep splitting until every leaf has one row, which memorizes noise. A stopping rule stops growth before that.",
      "code": "if depth >= max_depth or len(x) < 2 * min_rows:\n    return float(y.mean())",
      "line": "A tree can keep splitting until every leaf has one row, which memorizes noise"
    },
    "lesson": {
      "lead": "Stop growth with a smallest group size. Build a depth-three tree twice: first with min_rows 1, then with min_rows 3. Count leaves and show how the rule stops small groups from splitting.",
      "steps": [
        "Make x = np.arange(1.0, 9.0) and y = np.array([5.0, 6.0, 7.0, 9.0, 20.0, 22.0, 24.0, 26.0]). Define best_split(x, y).",
        "Write build(x, y, depth, max_depth, min_rows) that returns y.mean() when depth >= max_depth or len(x) < 2 * min_rows, else splits with best_split and returns a dict.",
        "Write count_leaves(tree). For min_rows in [1, 3], build max_depth 3 and print the min group size and leaf count."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef build(x, y, depth, max_depth, min_rows):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    if depth >= max_depth or len(x) < 2 * min_rows or np.unique(x).size < 2:\n        return float(y.mean())\n    cut, _ = best_split(x, y)\n    if cut is None:\n        return float(y.mean())\n    lm = x <= cut\n    return {\"threshold\": float(cut), \"left\": build(x[lm], y[lm], depth + 1, max_depth, min_rows), \"right\": build(x[~lm], y[~lm], depth + 1, max_depth, min_rows)}\n\ndef count_leaves(tree):\n    if not isinstance(tree, dict):\n        return 1\n    return count_leaves(tree[\"left\"]) + count_leaves(tree[\"right\"])\n\nx = np.arange(1.0, 9.0)\ny = np.array([5.0, 6.0, 7.0, 9.0, 20.0, 22.0, 24.0, 26.0])\nfor min_rows in [1, 3]:\n    tree = build(x, y, 0, 3, min_rows)\n    print(\"min group size\", min_rows, \"leaves:\", count_leaves(tree))",
      "tip": "With min_rows 1 the tree has 6 leaves and keeps splitting small groups. With min_rows 3 the root splits into two groups of 4, then stops, so it has 2 leaves. The rule blocks small splits.",
      "output": "min group size 1 leaves: 6\nmin group size 3 leaves: 2"
    },
    "task": "Use {{v:level}} = {{n:1.0}} to {{n:8.0}} and {{v:layer}} = {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:8.0}}, {{n:18.0}}, {{n:20.0}}, {{n:22.0}}, {{n:24.0}}. Write {{fn:best_split}}, a build function that stops when a side has fewer than twice {{v:min_rows}} rows, and {{fn:count_leaves}}. For {{v:min_rows}} {{n:1}} and {{n:3}} at max depth {{n:3}}, print the leaf count for each. {{out:min group size 1 leaves: 6\\nmin group size 3 leaves: 2}}",
    "expected": "min group size 1 leaves: 6\nmin group size 3 leaves: 2",
    "hint": "A larger smallest group blocks more splits, so fewer leaves remain.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*min_rows)(?=[\s\S]*count_leaves)/,
      "message": "Stop when a side is smaller than twice min_rows and count the leaves."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "stopping rule: a smallest useful gain",
    "ref": {
      "title": "min gain",
      "text": "A split is useful only when it removes enough error. Compute parent error around the parent mean.",
      "code": "parent_err = np.abs(y - y.mean()).sum()\ncut, child_err = best_split(x, y)\ngain = parent_err - child_err\nif gain <= min_gain:\n    return float(y.mean())",
      "line": "A split is useful only when it removes enough error"
    },
    "lesson": {
      "lead": "Add a smallest useful gain to the stopping rule. Measure the error around the parent mean, compare it with the split error, and stop when the gain is too small. Show leaf counts for min_gain 0.5 and 5.0.",
      "steps": [
        "Use x = np.arange(1.0, 9.0) and y = np.array([5.0, 6.0, 7.0, 9.0, 20.0, 22.0, 24.0, 26.0]). Define best_split and count_leaves.",
        "Write build(x, y, depth, max_depth, min_gain): compute parent_err, get cut and child_err, compute gain, and return y.mean() when gain <= min_gain. Otherwise recurse into left and right.",
        "For min_gain in [0.5, 5.0] with max_depth 3, build the tree and print \"min gain\", min_gain, \"leaves:\", count_leaves(tree)."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef build(x, y, depth, max_depth, min_gain):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    if depth >= max_depth or len(x) < 2 or np.unique(x).size < 2:\n        return float(y.mean())\n    parent_err = float(np.abs(y - y.mean()).sum())\n    cut, child_err = best_split(x, y)\n    if cut is None:\n        return float(y.mean())\n    gain = parent_err - child_err\n    if gain <= min_gain:\n        return float(y.mean())\n    lm = x <= cut\n    return {\"threshold\": float(cut), \"left\": build(x[lm], y[lm], depth + 1, max_depth, min_gain), \"right\": build(x[~lm], y[~lm], depth + 1, max_depth, min_gain)}\n\ndef count_leaves(tree):\n    if not isinstance(tree, dict):\n        return 1\n    return count_leaves(tree[\"left\"]) + count_leaves(tree[\"right\"])\n\nx = np.arange(1.0, 9.0)\ny = np.array([5.0, 6.0, 7.0, 9.0, 20.0, 22.0, 24.0, 26.0])\nfor min_gain in [0.5, 5.0]:\n    tree = build(x, y, 0, 3, min_gain)\n    print(\"min gain\", min_gain, \"leaves:\", count_leaves(tree))",
      "tip": "With min_gain 0.5 the tree keeps splitting and has 6 leaves. With min_gain 5.0 the small gains after the root are rejected, so the tree stops with 2 leaves.",
      "output": "min gain 0.5 leaves: 6\nmin gain 5.0 leaves: 2"
    },
    "task": "Use {{v:tier}} = {{n:1.0}} to {{n:8.0}} and {{v:shelf}} = {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:8.0}}, {{n:18.0}}, {{n:20.0}}, {{n:22.0}}, {{n:24.0}}. Write {{fn:best_split}}, {{fn:count_leaves}} and a build function that stops when the gain is at most {{v:min_gain}}. For {{v:min_gain}} {{n:0.5}} and {{n:5.0}} at max depth {{n:3}}, print the leaf count for each. {{out:min gain 0.5 leaves: 6\\nmin gain 5.0 leaves: 2}}",
    "expected": "min gain 0.5 leaves: 6\nmin gain 5.0 leaves: 2",
    "hint": "Compare the parent error with the two child errors. Stop when the gain is too small.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*min_gain)(?=[\s\S]*count_leaves)/,
      "message": "Stop when the gain is too small and count the leaves."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "small groups stop the tree",
    "intro": "Build a tree on your own x and y values with a smallest group size stop and predict two rows.",
    "task": "Set {{v:x}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}], {{v:y}} = [{{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:20.0}}, {{n:21.0}}, {{n:22.0}}, {{n:23.0}}], {{v:max_depth}} = {{n:3}}, {{v:min_rows}} = {{n:2}}, {{v:query1}} = {{n:2.0}} and {{v:query2}} = {{n:7.0}}. Write {{fn:best_split}}, {{fn:build_tree}}, {{fn:count_leaves}} and {{fn:predict_tree}}. Build with max_depth and min_rows. Print {{s:\"leaf count:\"}}, {{s:\"min group size:\"}} and predictions for query1 and query2 rounded to 2 places. Output: {{out:leaf count: 4\\nmin group size: 2\\nquery 2.0 prediction: 2.5\\nquery 7.0 prediction: 22.5}}",
    "expected": "leaf count: 4\nmin group size: 2\nquery 2.0 prediction: 2.5\nquery 7.0 prediction: 22.5",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bx\s*=\s*\[)(?=[\s\S]*\by\s*=\s*\[)(?=[\s\S]*\bmax_depth\s*=)(?=[\s\S]*\bmin_rows\s*=)(?=[\s\S]*\bquery1\s*=)(?=[\s\S]*\bquery2\s*=)(?=[\s\S]*def\s+best_split\s*\()(?=[\s\S]*def\s+build_tree\s*\()(?=[\s\S]*\bmin_rows\b)(?=[\s\S]*def\s+count_leaves\s*\()(?=[\s\S]*def\s+predict_tree\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write best_split, build_tree with min_rows, count_leaves and predict_tree, then print the leaves and predictions."
    },
    "hint": "Use the named values and the requested tree logic, then print the shown lines."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "a tree for yes or no answers",
    "ref": {
      "title": "majority leaf",
      "text": "A classification tree predicts a label, not a number. Each leaf takes the majority answer in its group.",
      "code": "counts = pd.Series(labels).value_counts()\nmajority = counts.idxmax()\nprint(counts.to_dict(), majority)",
      "line": "A classification tree predicts a label, not a number"
    },
    "lesson": {
      "lead": "Use a yes-or-no answer column. After one split, count each answer in both groups and let each group predict its majority answer. Print the counts and the majority for the left and right groups.",
      "steps": [
        "Make df with hours [1, 2, 3, 4, 5, 6] and passed [\"no\", \"no\", \"yes\", \"yes\", \"yes\", \"no\"].",
        "Write majority(labels) returning pd.Series(labels).value_counts().idxmax().",
        "Split at hours <= 3 for left and right. For each group print counts as a sorted dict and the majority."
      ],
      "code": "import pandas as pd\n\ndef majority(labels):\n    counts = pd.Series(labels).value_counts()\n    return counts.idxmax()\n\ndf = pd.DataFrame({\n    \"hours\": [1, 2, 3, 4, 5, 6],\n    \"passed\": [\"no\", \"no\", \"yes\", \"yes\", \"yes\", \"no\"]\n})\nleft = df[df[\"hours\"] <= 3]\nright = df[df[\"hours\"] > 3]\nfor my_crown, part in [(\"left\", left), (\"right\", right)]:\n    counts = part[\"passed\"].value_counts().sort_index()\n    print(my_crown, \"counts:\", counts.to_dict(), \"majority:\", majority(part[\"passed\"]))",
      "tip": "The left group has 2 no answers and 1 yes answer, so its majority is no. The right group has 1 no and 2 yes, so its majority is yes.",
      "output": "left counts: {'no': 2, 'yes': 1} majority: no\nright counts: {'no': 1, 'yes': 2} majority: yes"
    },
    "task": "Make a table with hours {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:7}} and passed no, yes, yes, yes, no, no. Write {{fn:majority}} with {{fn:value_counts}} and {{fn:idxmax}}. Split at {{v:hours}} <= {{n:4}} and print the sorted counts and majority for each side. {{out:left counts: {'no': 1, 'yes': 2} majority: yes\\nright counts: {'no': 2, 'yes': 1} majority: no}}",
    "expected": "left counts: {'no': 1, 'yes': 2} majority: yes\nright counts: {'no': 2, 'yes': 1} majority: no",
    "hint": "Count the labels in each side, sort the counts, and pick the label with the most votes.",
    "require": {
      "re": /(?=[\s\S]*def\s+majority)(?=[\s\S]*value_counts)(?=[\s\S]*idxmax)/,
      "message": "Use value_counts and idxmax to pick each side's majority."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "score the classification tree: right answers",
    "ref": {
      "title": "right answers",
      "text": "Score a classification tree first by counting right and wrong answers. Compare the actual label with the predicted label on each row.",
      "code": "correct = df[\"actual\"] == df[\"pred\"]\nprint(\"right:\", int(correct.sum()), \"wrong:\", len(df) - int(correct.sum()))\nprint(\"accuracy:\", round(float(correct.mean()), 2))",
      "line": "Score a classification tree first by counting right and wrong answers"
    },
    "lesson": {
      "lead": "Give a small table labels from a classification tree. Count the right answers and the wrong answers, then print accuracy as the share that are right.",
      "steps": [
        "Make df with hours [1, 2, 3, 4, 5, 6] and actual [\"no\", \"no\", \"no\", \"yes\", \"yes\", \"no\"].",
        "Add pred with np.where(df[\"hours\"] <= 3, \"no\", \"yes\").",
        "Set correct = df[\"actual\"] == df[\"pred\"], print right and wrong counts, and print accuracy rounded to 2 decimals."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"hours\": [1, 2, 3, 4, 5, 6],\n    \"actual\": [\"no\", \"no\", \"no\", \"yes\", \"yes\", \"no\"]\n})\ndf[\"pred\"] = np.where(df[\"hours\"] <= 3, \"no\", \"yes\")\ncorrect = df[\"actual\"] == df[\"pred\"]\nright = int(correct.sum())\nprint(\"right:\", right, \"wrong:\", len(df) - right)\nprint(\"accuracy:\", round(float(correct.mean()), 2))",
      "tip": "There are 5 right answers and 1 wrong answer. The wrong answer is row 6, where actual is no but pred is yes. Accuracy is 5 / 6 = 0.83.",
      "output": "right: 5 wrong: 1\naccuracy: 0.83"
    },
    "task": "Make a table with hours {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:7}} and actual no, no, yes, yes, no, no. Predict no at {{v:hours}} <= {{n:4}} and yes above. Print right, wrong and accuracy rounded to {{n:2}} decimals. {{out:right: 3 wrong: 3\\naccuracy: 0.5}}",
    "expected": "right: 3 wrong: 3\naccuracy: 0.5",
    "hint": "Compare actual with pred row by row. There are 3 right and 3 wrong answers.",
    "require": {
      "re": /(?=[\s\S]*np\.where)(?=[\s\S]*(?:\.mean\s*\(|\.sum\s*\())/,
      "message": "Predict with np.where and score the right answers."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "precision and recall for the smaller class",
    "ref": {
      "title": "precision and recall",
      "text": "For a yes-or-no tree, pick the smaller class as the positive class. Precision is true positives over true positives plus false positives.",
      "code": "tp = ((actual == \"yes\") & (pred == \"yes\")).sum()\nfn = ((actual == \"yes\") & (pred == \"no\")).sum()\nfp = ((actual == \"no\") & (pred == \"yes\")).sum()\nprecision = tp / (tp + fp)  # recall uses tp + fn",
      "line": "For a yes-or-no tree, pick the smaller class as the positive class"
    },
    "lesson": {
      "lead": "Use the classification table and count true positives, false negatives and false positives for the smaller class yes. Compute precision and recall from those counts and print them.",
      "steps": [
        "Make df with hours [1, 2, 3, 4, 5, 6] and actual [\"no\", \"no\", \"no\", \"yes\", \"yes\", \"no\"]. Add pred with np.where(df[\"hours\"] <= 3, \"no\", \"yes\").",
        "Set actual and pred as arrays. Count tp for actual yes and pred yes, fn for actual yes and pred no, and fp for actual no and pred yes.",
        "Compute precision = tp / (tp + fp) and recall = tp / (tp + fn). Print TP, FN, FP, precision, recall and the smaller class."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"hours\": [1, 2, 3, 4, 5, 6],\n    \"actual\": [\"no\", \"no\", \"no\", \"yes\", \"yes\", \"no\"]\n})\ndf[\"pred\"] = np.where(df[\"hours\"] <= 3, \"no\", \"yes\")\nactual = df[\"actual\"]\npred = df[\"pred\"]\ntp = int(((actual == \"yes\") & (pred == \"yes\")).sum())\nfn = int(((actual == \"yes\") & (pred == \"no\")).sum())\nfp = int(((actual == \"no\") & (pred == \"yes\")).sum())\nprecision = tp / (tp + fp) if tp + fp else 0.0\nrecall = tp / (tp + fn) if tp + fn else 0.0\nprint(\"TP:\", tp, \"FN:\", fn, \"FP:\", fp)\nprint(\"precision:\", round(float(precision), 2), \"recall:\", round(float(recall), 2))\nprint(\"smaller class: yes\")",
      "tip": "TP is 2, FN is 0 and FP is 1. Precision is 2 / 3 = 0.67. Recall is 2 / 2 = 1.0. Yes is the smaller class with 2 real rows.",
      "output": "TP: 2 FN: 0 FP: 1\nprecision: 0.67 recall: 1.0\nsmaller class: yes"
    },
    "task": "Make the same hours and actual table, predict no at {{v:hours}} <= {{n:4}} and yes above. For yes, count true positives, false negatives and false positives, print them with precision and recall rounded to {{n:2}} decimals, and name the smaller class. {{out:tp: 1 fn: 1 fp: 2\\nprecision: 0.33 recall: 0.5\\nsmaller class: yes}}",
    "expected": "tp: 1 fn: 1 fp: 2\nprecision: 0.33 recall: 0.5\nsmaller class: yes",
    "hint": "Precision is tp divided by tp plus fp. Recall is tp divided by tp plus fn.",
    "require": {
      "re": /(?=[\s\S]*precision)(?=[\s\S]*recall)(?=[\s\S]*print)/,
      "message": "Count tp, fn and fp, then print precision and recall."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "one tree is jumpy: two halves, two top questions",
    "ref": {
      "title": "jumpy tree",
      "text": "Change the rows a little and the top question of a tree can change a lot. Grow one tree on the first half of the data and another tree on the second half.",
      "code": "tree1_cut, _ = best_split(half1[\"x\"], half1[\"y\"])\ntree2_cut, _ = best_split(half2[\"x\"], half2[\"y\"])\nprint(\"different top question:\", tree1_cut != tree2_cut)",
      "line": "Change the rows a little and the top question of a tree can change a lot"
    },
    "lesson": {
      "lead": "Split the table into two halves. Grow a stump on each half with best_split and print the top question of each. Show that the two trees ask different first questions.",
      "steps": [
        "Make df with half repeated [\"a\", \"a\", \"a\", \"a\", \"b\", \"b\", \"b\", \"b\"], x [1, 2, 3, 4, 1, 2, 3, 4], and y [5.0, 5.0, 15.0, 16.0, 3.0, 11.0, 12.0, 13.0].",
        "Define best_split(x, y). Set half1 = df[df[\"half\"] == \"a\"] and half2 = df[df[\"half\"] == \"b\"].",
        "Find cut1 on half1 and cut2 on half2. Print each tree's top question, and whether the top questions differ."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndf = pd.DataFrame({\n    \"half\": [\"a\", \"a\", \"a\", \"a\", \"b\", \"b\", \"b\", \"b\"],\n    \"x\": [1, 2, 3, 4, 1, 2, 3, 4],\n    \"y\": [5.0, 5.0, 15.0, 16.0, 3.0, 11.0, 12.0, 13.0]\n})\nhalf1 = df[df[\"half\"] == \"a\"]\nhalf2 = df[df[\"half\"] == \"b\"]\ncut1, _ = best_split(half1[\"x\"], half1[\"y\"])\ncut2, _ = best_split(half2[\"x\"], half2[\"y\"])\nprint(\"tree 1 question: x <=\", cut1)\nprint(\"tree 2 question: x <=\", cut2)\nprint(\"different top question:\", cut1 != cut2)",
      "tip": "Tree 1 asks x <= 2.5 and tree 2 asks x <= 1.5. The two halves produce different top questions, so one tree is jumpy.",
      "output": "tree 1 question: x <= 2.5\ntree 2 question: x <= 1.5\ndifferent top question: True"
    },
    "task": "Make a table with half a four times then b four times, {{v:deck}} {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}} repeated, and {{v:floor}} {{n:4.0}}, {{n:5.0}}, {{n:5.0}}, {{n:15.0}}, {{n:2.0}}, {{n:10.0}}, {{n:11.0}}, {{n:11.0}}. Find the best top question in each half and print both cuts and whether they differ. {{out:tree 1 question: x <= 3.5\\ntree 2 question: x <= 1.5\\ndifferent top question: true}}",
    "expected": "tree 1 question: x <= 3.5\ntree 2 question: x <= 1.5\ndifferent top question: true",
    "hint": "Split the two halves into separate groups and run best_split on each one.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*half)(?=[\s\S]*best_split\s*\()/,
      "message": "Find the best top question separately in each half."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "many trees: grow 9 trees on random slices",
    "ref": {
      "title": "grow trees",
      "text": "One tree can jump. Grow many trees instead.",
      "code": "rng = np.random.default_rng(7)\nfor i in range(9):\n    idx = rng.integers(0, len(x), size=len(x))\n    trees.append(build_tree(x[idx], y[idx], 0, 2))",
      "line": "One tree can jump"
    },
    "lesson": {
      "lead": "Prepare a forest: grow 9 small trees. Each tree gets a bootstrap slice: pick len(x) row numbers at random with replacement using seed 7. Fit depth 2 on each slice and print the root thresholds.",
      "steps": [
        "Make x = np.arange(1.0, 13.0) and y = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0]).",
        "Define best_split(x, y) and build_tree(x, y, depth, max_depth) as in lesson 15.",
        "Set rng = np.random.default_rng(7). For i in range(9), draw idx = rng.integers(0, len(x), size=len(x)), fit build_tree(x[idx], y[idx], 0, 2), append it. Print trees grown, root thresholds and distinct roots count."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef build_tree(x, y, depth, max_depth):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    if depth >= max_depth or len(x) < 2 or np.unique(x).size < 2:\n        return float(y.mean())\n    cut, _ = best_split(x, y)\n    if cut is None:\n        return float(y.mean())\n    lm = x <= cut\n    return {\"feature\": \"x\", \"threshold\": float(cut), \"left\": build_tree(x[lm], y[lm], depth + 1, max_depth), \"right\": build_tree(x[~lm], y[~lm], depth + 1, max_depth)}\n\nx = np.arange(1.0, 13.0)\ny = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0])\nrng = np.random.default_rng(7)\ntrees = []\nfor i in range(9):\n    idx = rng.integers(0, len(x), size=len(x))\n    trees.append(build_tree(x[idx], y[idx], 0, 2))\nroots = [round(float(main_twig[\"threshold\"]), 2) for main_twig in trees]\nprint(\"trees grown:\", len(trees))\nprint(\"root thresholds:\", roots)\nprint(\"distinct roots:\", len(set(roots)))",
      "tip": "Nine depth-two trees are grown, each on a different bootstrap slice from seed 7. Their root thresholds are not all the same, so the trees look at different first questions.",
      "output": "trees grown: 9\nroot thresholds: [11.5, 3.0, 11.0, 1.5, 11.0, 11.5, 11.5, 1.5, 7.5]\ndistinct roots: 5"
    },
    "task": "Use {{v:fork}} = {{n:1.0}} to {{n:12.0}} and {{v:limb}} = {{n:5.0}}, {{n:11.0}}, {{n:8.0}}, {{n:15.0}}, {{n:20.0}}, {{n:13.0}}, {{n:24.0}}, {{n:18.0}}, {{n:28.0}}, {{n:21.0}}, {{n:32.0}}, {{n:24.0}}. Grow {{n:9}} bootstrap trees at depth {{n:2}} with {{v:rng}} seeded at {{n:7}}. Print the tree count, each root threshold rounded to {{n:2}} decimals, and the number of distinct roots. {{out:trees grown: 9\\nroot thresholds: [8.5, 8.0, 6.5, 8.5, 6.5, 7.5, 6.5, 6.5, 8.5]\\ndistinct roots: 4}}",
    "expected": "trees grown: 9\nroot thresholds: [8.5, 8.0, 6.5, 8.5, 6.5, 7.5, 6.5, 6.5, 8.5]\ndistinct roots: 4",
    "hint": "Sample row indices with replacement for each tree, fit it, and keep its root threshold.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*(?:default_rng|seed))(?=[\s\S]*(?:integers|choice|randint))/,
      "message": "Resample rows with a seeded random generator for each tree."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "class score and stump roots",
    "intro": "Score your own pass predictions and grow seeded bootstrap stumps on your own x and y values.",
    "task": "Set {{v:hours}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}], {{v:labels}} = [{{s:\"fail\"}}, {{s:\"fail\"}}, {{s:\"fail\"}}, {{s:\"pass\"}}, {{s:\"fail\"}}, {{s:\"pass\"}}, {{s:\"pass\"}}, {{s:\"pass\"}}], {{v:threshold}} = {{n:4.0}}, {{v:x}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}], {{v:y}} = [{{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:20.0}}, {{n:21.0}}, {{n:22.0}}, {{n:23.0}}], {{v:seed}} = {{n:11}} and {{v:n_stumps}} = {{n:7}}. Predict pass when hours is above threshold with {{fn:np.where}}. Print right and wrong counts, and precision and recall for pass rounded to 2 places. Write {{fn:best_split}}, grow n_stumps depth-1 stumps on bootstrap slices with {{v:rng}} = {{fn:np.random.default_rng}}(seed), and print {{s:\"stump count:\"}} and {{s:\"distinct roots:\"}} with the unique rounded best thresholds. Output: {{out:right: 6 wrong: 2\\nprecision: 0.75 recall: 0.75\\nstump count: 7\\ndistinct roots: [4.0, 4.5, 5.0]}}",
    "expected": "right: 6 wrong: 2\nprecision: 0.75 recall: 0.75\nstump count: 7\ndistinct roots: [4.0, 4.5, 5.0]",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bhours\s*=\s*\[)(?=[\s\S]*\blabels\s*=\s*\[)(?=[\s\S]*\bthreshold\s*=)(?=[\s\S]*\bx\s*=\s*\[)(?=[\s\S]*\by\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bn_stumps\s*=\s*\d+)(?=[\s\S]*np\.where\s*\()(?=[\s\S]*precision)(?=[\s\S]*recall)(?=[\s\S]*def\s+best_split\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.integers\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Score your pass predictions with np.where, precision and recall, then grow seven seeded bootstrap stumps with best_split."
    },
    "hint": "Use the named values and the requested tree logic, then print the shown lines."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "average their answers",
    "ref": {
      "title": "average trees",
      "text": "Each tree in the forest gives its own prediction for a new row. The forest prediction is the average of all the tree predictions.",
      "code": "all_preds = np.array(tree_preds)\naveraged = np.mean(all_preds, axis=0)\nprint(\"averaged predictions:\", np.round(averaged, 2))",
      "line": "Each tree in the forest gives its own prediction for a new row"
    },
    "lesson": {
      "lead": "Grow 9 small trees on seeded slices. Ask every tree to predict the same four new rows, put the answers in a 9 by 4 table, and average across the trees.",
      "steps": [
        "Make x = np.arange(1.0, 13.0) and y = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0]). Define best_split, build_tree depth 2, and predict_tree.",
        "With rng = np.random.default_rng(7), grow 9 trees on bootstrap slices idx = rng.integers(0, len(x), size=len(x)). Predict on x_test = np.array([2.5, 6.5, 9.5, 11.5]) with every tree and collect each list.",
        "Put the predictions in all_preds, average with np.mean(all_preds, axis=0), and print single tree predictions, averaged predictions, and that the average uses 9 trees."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef build_tree(x, y, depth, max_depth):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    if depth >= max_depth or len(x) < 2 or np.unique(x).size < 2:\n        return float(y.mean())\n    cut, _ = best_split(x, y)\n    if cut is None:\n        return float(y.mean())\n    lm = x <= cut\n    return {\"feature\": \"x\", \"threshold\": float(cut), \"left\": build_tree(x[lm], y[lm], depth + 1, max_depth), \"right\": build_tree(x[~lm], y[~lm], depth + 1, max_depth)}\n\ndef predict_tree(tree, x):\n    out = []\n    for main_stem in np.asarray(x, dtype=float):\n        node = tree\n        while isinstance(node, dict):\n            node = node[\"left\"] if main_stem <= node[\"threshold\"] else node[\"right\"]\n        out.append(float(node))\n    return np.array(out)\n\nx = np.arange(1.0, 13.0)\ny = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0])\nx_test = np.array([2.5, 6.5, 9.5, 11.5])\nrng = np.random.default_rng(7)\ntrees = []\nfor main_bud in range(9):\n    idx = rng.integers(0, len(x), size=len(x))\n    trees.append(build_tree(x[idx], y[idx], 0, 2))\ntree_preds = [predict_tree(main_bloom, x_test) for main_bloom in trees]\nall_preds = np.array(tree_preds)\naveraged = np.mean(all_preds, axis=0)\nprint(\"single tree predictions:\", np.round(tree_preds[0], 2).tolist())\nprint(\"averaged predictions:\", np.round(averaged, 2).tolist())\nprint(\"average uses all 9 trees:\", all_preds.shape[0] == 9)",
      "tip": "The forest has 9 rows of predictions, one per tree, and 4 columns, one per test row. Averaging down the 9 trees gives the forest prediction for each row. The averaged numbers sit between the single tree's jumps.",
      "output": "single tree predictions: [16.0, 16.0, 16.0, 12.5]\naveraged predictions: [22.68, 17.07, 16.1, 17.56]\naverage uses all 9 trees: True"
    },
    "task": "Use {{v:trunk}} = {{n:1.0}} to {{n:12.0}} and {{v:crown}} = {{n:5.0}}, {{n:11.0}}, {{n:8.0}}, {{n:15.0}}, {{n:20.0}}, {{n:13.0}}, {{n:24.0}}, {{n:18.0}}, {{n:28.0}}, {{n:21.0}}, {{n:32.0}}, {{n:24.0}}. Grow {{n:9}} depth-{{n:2}} bootstrap trees with {{v:rng}} seeded at {{n:7}} and predict test sizes {{n:2.5}}, {{n:6.5}}, {{n:9.5}} and {{n:11.5}}. Print one tree's predictions, the averaged predictions rounded to {{n:2}} decimals and whether all trees were used. {{out:single tree predictions: [6.5, 18.0, 29.0, 29.0]\\naveraged predictions: [10.61, 15.33, 26.46, 28.12]\\naverage uses all 9 trees: true}}",
    "expected": "single tree predictions: [6.5, 18.0, 29.0, 29.0]\naveraged predictions: [10.61, 15.33, 26.46, 28.12]\naverage uses all 9 trees: true",
    "hint": "Collect every tree's predictions in an array, then average across the trees, not across the test rows.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*(?:default_rng|seed))(?=[\s\S]*(?:mean\s*\(|average))/,
      "message": "Grow bootstrap trees and average their predictions."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "averaging helps: single tree error versus averaged error",
    "ref": {
      "title": "averaging helps",
      "text": "Compare one deep tree with a small forest of 9 shallow trees on the same test rows. The deep tree memorizes the train rows; its test error is higher.",
      "code": "single_mae = np.abs(predict_tree(single, x_test) - y_test).mean()\naveraged_mae = np.abs(np.mean(preds, axis=0) - y_test).mean()\nprint(\"averaging helps:\", averaged_mae < single_mae)",
      "line": "Compare one deep tree with a small forest of 9 shallow trees on the same test rows"
    },
    "lesson": {
      "lead": "Fit one deep tree and a forest of 9 small trees on the same train rows. Score both on the same test rows with mean absolute error. Compare the two numbers and see whether averaging helps.",
      "steps": [
        "Make x = np.arange(1.0, 13.0) and y = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0]). Split with seed 7 into 9 train and 3 test rows.",
        "Define best_split, build_tree, predict_tree. Fit single = build_tree on all train rows at depth 8.",
        "With forest_rng = np.random.default_rng(7), grow 9 depth-2 trees on bootstrap slices of the train rows. Predict test rows, average the 9 predictions, compute single and averaged MAE, print both and whether averaging helps."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef build_tree(x, y, depth, max_depth):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    if depth >= max_depth or len(x) < 2 or np.unique(x).size < 2:\n        return float(y.mean())\n    cut, _ = best_split(x, y)\n    if cut is None:\n        return float(y.mean())\n    lm = x <= cut\n    return {\"feature\": \"x\", \"threshold\": float(cut), \"left\": build_tree(x[lm], y[lm], depth + 1, max_depth), \"right\": build_tree(x[~lm], y[~lm], depth + 1, max_depth)}\n\ndef predict_tree(tree, x):\n    out = []\n    for main_mound in np.asarray(x, dtype=float):\n        node = tree\n        while isinstance(node, dict):\n            node = node[\"left\"] if main_mound <= node[\"threshold\"] else node[\"right\"]\n        out.append(float(node))\n    return np.array(out)\n\nx = np.arange(1.0, 13.0)\ny = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(x))\ntrain_idx = order[:9]\ntest_idx = order[9:]\nx_train, y_train = x[train_idx], y[train_idx]\nsingle = build_tree(x_train, y_train, 0, 8)\nforest_rng = np.random.default_rng(7)\npreds = []\nfor _ in range(9):\n    main_hill = forest_rng.integers(0, len(train_idx), size=len(train_idx))\n    tree = build_tree(x_train[main_hill], y_train[main_hill], 0, 2)\n    preds.append(predict_tree(tree, x[test_idx]))\navg_pred = np.mean(preds, axis=0)\nsingle_mae = float(np.abs(predict_tree(single, x[test_idx]) - y[test_idx]).mean())\navg_mae = float(np.abs(avg_pred - y[test_idx]).mean())\nprint(\"single tree MAE:\", round(single_mae, 2))\nprint(\"averaged tree MAE:\", round(avg_mae, 2))\nprint(\"averaging helps:\", avg_mae < single_mae)",
      "tip": "On the same test rows the deep single tree has a higher MAE than the average of 9 shallow trees. Averaging helps is True. The forest trades a little training fit for a steadier test score.",
      "output": "single tree MAE: 14.0\naveraged tree MAE: 9.62\naveraging helps: True"
    },
    "task": "Use the same {{v:my_branch}} and {{v:my_bough}} as lesson {{n:25}}. Split with seed {{n:7}} into {{n:9}} train and {{n:3}} test rows. Compare a depth-{{n:8}} single tree with an average of {{n:9}} depth-{{n:2}} bootstrap trees on the test rows. Print both mean absolute errors rounded to {{n:2}} decimals and whether averaging helps. {{out:single tree mae: 7.33\\naveraged tree mae: 5.63\\naveraging helps: true}}",
    "expected": "single tree mae: 7.33\naveraged tree mae: 5.63\naveraging helps: true",
    "hint": "Fit the single tree on all train rows. Resample the train rows for each forest tree, then average their test predictions.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*abs)(?=[\s\S]*mean)(?=[\s\S]*(?:default_rng|seed))/,
      "message": "Compare the single tree error with the averaged forest error."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "why it works: wrong trees cancel out",
    "ref": {
      "title": "why averaging works",
      "text": "One tree can be wrong in one direction. Another tree can be wrong in the other direction.",
      "code": "errors = np.array([4.0, -4.0, 3.0, -3.0, 0.0])\nprint(\"average error:\", np.mean(errors))\nprint(\"averaged prediction:\", truth + np.mean(errors))",
      "line": "One tree can be wrong in one direction"
    },
    "lesson": {
      "lead": "Use five simple tree errors around a true answer. Some are too high and some are too low. Show the single tree average miss, then show that the mean error cancels to near zero.",
      "steps": [
        "Set truth = 20.0 and errors = np.array([4.0, -4.0, 3.0, -3.0, 0.0]).",
        "Set preds = truth + errors. Print the tree errors, the single tree average miss with np.abs(errors).mean(), the average error with np.mean(errors), and the averaged prediction with np.mean(preds).",
        "Print whether the averaged prediction equals truth and that they cancel out."
      ],
      "code": "import numpy as np\n\ntruth = 20.0\nerrors = np.array([4.0, -4.0, 3.0, -3.0, 0.0])\npreds = truth + errors\nprint(\"tree errors:\", errors.tolist())\nprint(\"single tree average miss:\", round(float(np.abs(errors).mean()), 2))\nprint(\"average error:\", round(float(np.mean(errors)), 2))\nprint(\"averaged prediction:\", round(float(np.mean(preds)), 2))\nprint(\"they cancel out:\", abs(float(np.mean(errors))) < 0.1)",
      "tip": "The single tree average miss is 2.8, but the average error is 0.0 because the plus and minus errors cancel. The averaged prediction is exactly 20.0, the truth.",
      "output": "tree errors: [4.0, -4.0, 3.0, -3.0, 0.0]\nsingle tree average miss: 2.8\naverage error: 0.0\naveraged prediction: 20.0\nthey cancel out: True"
    },
    "task": "Set {{v:truth}} = {{n:20.0}} and {{v:errors}} = [{{n:4.0}}, {{n:-4.0}}, {{n:3.0}}, {{n:-3.0}}, {{n:0.0}}], five small errors that add up to zero. Make predictions by adding each error to truth. Print {{s:\"tree errors:\"}} with the errors, {{s:\"single tree average miss:\"}}, {{s:\"average error:\"}} and {{s:\"averaged prediction:\"}} rounded to 2 places. Output: {{out:tree errors: [4.0, -4.0, 3.0, -3.0, 0.0]\\nsingle tree average miss: 2.8\\naverage error: 0.0\\naveraged prediction: 20.0}}",
    "expected": "tree errors: [4.0, -4.0, 3.0, -3.0, 0.0]\nsingle tree average miss: 2.8\naverage error: 0.0\naveraged prediction: 20.0",
    "hint": "Use the named values and the requested tree logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\btruth\s*=)(?=[\s\S]*\berrors\s*=\s*\[)(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set truth and a list of five errors, then print their mean absolute miss, mean error and averaged prediction."
    },
    "intro": "Choose your own true value and five errors that cancel out, then average the predictions."
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "vary the questions too: random columns for each tree",
    "ref": {
      "title": "random columns",
      "text": "A forest can vary more than the rows. Before growing each tree, let it choose a random set of columns.",
      "code": "chosen = list(rng.choice(columns, size=2, replace=False))\n# find the best split using only the chosen columns",
      "line": "A forest can vary more than the rows"
    },
    "lesson": {
      "lead": "Give each tree a random set of two columns from the table. Grow four trees with seed 7. For each tree print its chosen columns and the best question among them, then show that the trees look different.",
      "steps": [
        "Make df with size [40, 50, 60, 70, 80, 45, 55, 65], age [12, 10, 8, 6, 4, 11, 9, 7], rooms [1, 2, 2, 3, 4, 1, 2, 3], and price [94, 112, 134, 158, 182, 98, 122, 146].",
        "Write best_split(x, y). Set columns = [\"size\", \"age\", \"rooms\"] and rng = np.random.default_rng(7).",
        "For i in range(4), choose chosen = list(rng.choice(columns, size=2, replace=False)), score each chosen column with best_split, pick the lowest error, and print the tree number, columns and top question. Print whether the trees look different."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndf = pd.DataFrame({\n    \"size\": [40, 50, 60, 70, 80, 45, 55, 65],\n    \"age\": [12, 10, 8, 6, 4, 11, 9, 7],\n    \"rooms\": [1, 2, 2, 3, 4, 1, 2, 3],\n    \"price\": [94.0, 112.0, 134.0, 158.0, 182.0, 98.0, 122.0, 146.0]\n})\ny = df[\"price\"].to_numpy(float)\ncolumns = [\"size\", \"age\", \"rooms\"]\nrng = np.random.default_rng(7)\nseen = []\nfor i in range(4):\n    chosen = list(rng.choice(columns, size=2, replace=False))\n    seen.append(tuple(sorted(chosen)))\n    best = None\n    for main_ridge in chosen:\n        cut, err = best_split(df[main_ridge].to_numpy(float), y)\n        if best is None or err < best[3]:\n            best = (main_ridge, cut, err, err)\n    print(\"tree\", i + 1, \"columns:\", chosen, \"top question:\", best[0], \"<=\", round(float(best[1]), 2))\nprint(\"trees look different:\", len(set(seen)) > 1)",
      "tip": "Each tree chooses two columns from size, age and rooms. The chosen column sets differ, so the trees ask different questions. The random column choice makes the trees less alike.",
      "output": "tree 1 columns: ['age', 'rooms'] top question: age <= 8.5\ntree 2 columns: ['age', 'rooms'] top question: age <= 8.5\ntree 3 columns: ['size', 'age'] top question: size <= 57.5\ntree 4 columns: ['size', 'rooms'] top question: size <= 57.5\ntrees look different: True"
    },
    "task": "Make a table with size {{n:30}}, {{n:40}}, {{n:50}}, {{n:60}}, {{n:70}}, {{n:80}}, {{n:35}}, {{n:45}}, age {{n:15}}, {{n:12}}, {{n:10}}, {{n:8}}, {{n:5}}, {{n:2}}, {{n:14}}, {{n:11}}, garage {{n:0}}, {{n:1}}, {{n:1}}, {{n:2}}, {{n:2}}, {{n:3}}, {{n:0}}, {{n:1}}, and price {{n:70.0}}, {{n:86.0}}, {{n:104.0}}, {{n:126.0}}, {{n:150.0}}, {{n:176.0}}, {{n:76.0}}, {{n:94.0}}. For {{n:4}} trees with {{v:rng}} seeded at {{n:7}}, choose two columns without replacement, print each column pair and best top question, then whether the trees differ. {{out:tree 1 columns: ['age', 'garage'] top question: age <= 9.0\\ntree 2 columns: ['age', 'garage'] top question: age <= 9.0\\ntree 3 columns: ['size', 'age'] top question: size <= 55.0\\ntree 4 columns: ['size', 'garage'] top question: size <= 55.0\\ntrees look different: true}}",
    "expected": "tree 1 columns: ['age', 'garage'] top question: age <= 9.0\ntree 2 columns: ['age', 'garage'] top question: age <= 9.0\ntree 3 columns: ['size', 'age'] top question: size <= 55.0\ntree 4 columns: ['size', 'garage'] top question: size <= 55.0\ntrees look different: true",
    "hint": "For each tree, choose two columns, score every column with best_split, and keep the question with the lowest error.",
    "require": {
      "re": /(?=[\s\S]*best_split)(?=[\s\S]*(?:default_rng|seed))(?=[\s\S]*choice)/,
      "message": "Choose columns with the seeded generator and score each with best_split."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "bug bank: a split that leaves an empty group",
    "ref": {
      "title": "bug: empty group",
      "text": "A bad split can leave one group with no rows. Its mean is not a number, so predicts break.",
      "code": "try:\n    bad_split(x, y, 99.0)\nexcept ValueError as err:\n    print(\"bug caught:\", err)",
      "line": "A bad split can leave one group with no rows"
    },
    "lesson": {
      "lead": "Show the empty-group bug safely. A bad_split helper raises ValueError when a side is empty; catch it and print the message. Then use a fixed best_split that skips empty sides and print the safe threshold, group sizes and error.",
      "steps": [
        "Set x = np.arange(1.0, 7.0) and y = np.array([5.0, 7.0, 9.0, 15.0, 17.0, 19.0]).",
        "Write bad_split(x, y, cut) that raises ValueError(\"split leaves an empty group\") when either side has 0 rows. Try bad_split(x, y, 99.0) inside try/except ValueError and print bug caught.",
        "Write best_split that skips cuts with an empty side, call it, and print the fixed threshold, left and right counts, and error."
      ],
      "code": "import numpy as np\n\nx = np.arange(1.0, 7.0)\ny = np.array([5.0, 7.0, 9.0, 15.0, 17.0, 19.0])\ndef bad_split(x, y, cut):\n    left = y[x <= cut]\n    right = y[x > cut]\n    if len(left) == 0 or len(right) == 0:\n        raise ValueError(\"split leaves an empty group\")\n    return float(left.mean()), float(right.mean())\ntry:\n    bad_split(x, y, 99.0)\nexcept ValueError as err:\n    print(\"bug caught:\", err)\nprint(\"fix: skip thresholds with an empty group\")\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\ncut, err = best_split(x, y)\nprint(\"fixed threshold:\", cut, \"left:\", int((x <= cut).sum()), \"right:\", int((x > cut).sum()), \"error:\", round(float(err), 2))",
      "tip": "The bad cut 99 leaves the right group empty, so bad_split raises ValueError and the except catches it. best_split only tries cuts between neighboring values, so both sides are nonempty. It returns 3.5 with 3 rows on each side and error 8.0.",
      "output": "bug caught: split leaves an empty group\nfix: skip thresholds with an empty group\nfixed threshold: 3.5 left: 3 right: 3 error: 8.0"
    },
    "task": "Set {{v:my_twig}} = {{n:1.0}} to {{n:7.0}} and {{v:my_leaf}} = {{n:4.0}}, {{n:6.0}}, {{n:8.0}}, {{n:18.0}}, {{n:20.0}}, {{n:22.0}}, {{n:24.0}}. Write {{fn:bad_split}} that raises {{fn:ValueError}} with message {{s:\"split leaves an empty group\"}} for an empty side, catch it at cut {{n:99}}, then write a safe {{fn:best_split}} that skips empty sides. Print the caught error, the fix line, and the fixed threshold, group sizes and error. {{out:bug caught: split leaves an empty group\\nfix: skip thresholds with an empty group\\nfixed threshold: 3.5 left: 3 right: 4 error: 12.0}}",
    "expected": "bug caught: split leaves an empty group\nfix: skip thresholds with an empty group\nfixed threshold: 3.5 left: 3 right: 4 error: 12.0",
    "hint": "Catch the ValueError from cut 99 first. Then best_split should skip any cut with no rows on one side.",
    "require": {
      "re": /(?=[\s\S]*def\s+bad_split)(?=[\s\S]*ValueError)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*def\s+best_split)/,
      "message": "Catch the empty-side ValueError and write a safe best_split."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "bootstrap stumps on two queries",
    "intro": "Find the best split on your own x and y values and average seven seeded bootstrap stumps.",
    "task": "Set {{v:x}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}], {{v:y}} = [{{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:20.0}}, {{n:21.0}}, {{n:22.0}}, {{n:23.0}}], {{v:query1}} = {{n:2.0}}, {{v:query2}} = {{n:7.0}}, {{v:seed}} = {{n:5}} and {{v:n_stumps}} = {{n:7}}. Write {{fn:best_split}} that skips empty sides. Print {{s:\"best threshold:\"}}, {{s:\"group sizes:\"}}, {{s:\"split error:\"}}. Grow n_stumps bootstrap stumps with {{v:rng}} = {{fn:np.random.default_rng}}(seed) and print the average prediction at query1 and query2 rounded to 2 decimals. Output: {{out:best threshold: 4.5\\ngroup sizes: 4 4\\nsplit error: 1.0\\nquery 2.0 average: 3.4\\nquery 7.0 average: 21.71}}",
    "expected": "best threshold: 4.5\ngroup sizes: 4 4\nsplit error: 1.0\nquery 2.0 average: 3.4\nquery 7.0 average: 21.71",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bx\s*=\s*\[)(?=[\s\S]*\by\s*=\s*\[)(?=[\s\S]*\bquery1\s*=)(?=[\s\S]*\bquery2\s*=)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bn_stumps\s*=\s*\d+)(?=[\s\S]*def\s+best_split\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.integers\s*\()(?=[\s\S]*np\.mean\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write best_split, grow seven bootstrap stumps with default_rng(5), average their predictions and print the labels."
    },
    "hint": "Use the named values and the requested tree logic, then print the shown lines."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "bug bank: choosing depth on the test rows",
    "ref": {
      "title": "bug: test depth",
      "text": "Choosing a tree depth by its test score uses the test rows to make a choice. That score looks better than it should.",
      "code": "bug_depth = min(scores, key=lambda main_rung: scores[main_rung][1])\nfix_depth = min(scores, key=lambda main_rung: scores[main_rung][0])\nprint(\"bug: best test depth\", bug_depth)",
      "line": "Choosing a tree depth by its test score uses the test rows to make a choice"
    },
    "lesson": {
      "lead": "Show the bug of choosing depth from test error. Fit depth 1 to 8 on train rows, score validation and test rows, let the bug pick the test winner, then let the fix pick by validation and report its honest test RMSE.",
      "steps": [
        "Make x = np.arange(1.0, 13.0) and y = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0]). With seed 7, set train_idx = order[:7], val_idx = order[7:9] and test_idx = order[9:].",
        "Define best_split, build_tree and predict_tree. For depth in range(1, 9), fit on train, compute validation and test RMSE, store scores[depth] = (val_rmse, test_rmse), and print the row.",
        "Find bug_depth by smallest test RMSE and fix_depth by smallest validation RMSE. Print the bug line and the honest fix line."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef build_tree(x, y, depth, max_depth):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    if depth >= max_depth or len(x) < 2 or np.unique(x).size < 2:\n        return float(y.mean())\n    cut, _ = best_split(x, y)\n    if cut is None:\n        return float(y.mean())\n    lm = x <= cut\n    return {\"threshold\": float(cut), \"left\": build_tree(x[lm], y[lm], depth + 1, max_depth), \"right\": build_tree(x[~lm], y[~lm], depth + 1, max_depth)}\n\ndef predict_tree(tree, x):\n    out = []\n    for main_canyon in np.asarray(x, dtype=float):\n        node = tree\n        while isinstance(node, dict):\n            node = node[\"left\"] if main_canyon <= node[\"threshold\"] else node[\"right\"]\n        out.append(float(node))\n    return np.array(out)\n\nx = np.arange(1.0, 13.0)\ny = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(x))\ntrain_idx = order[:7]\nval_idx = order[7:9]\ntest_idx = order[9:]\nscores = {}\nprint(\"depth val test\")\nfor depth in range(1, 9):\n    tree = build_tree(x[train_idx], y[train_idx], 0, depth)\n    val_rmse = float(np.sqrt(((predict_tree(tree, x[val_idx]) - y[val_idx]) ** 2).mean()))\n    test_rmse = float(np.sqrt(((predict_tree(tree, x[test_idx]) - y[test_idx]) ** 2).mean()))\n    scores[depth] = (val_rmse, test_rmse)\n    print(depth, round(val_rmse, 2), round(test_rmse, 2))\nbug_depth = min(scores, key=lambda main_ledge: scores[main_ledge][1])\nfix_depth = min(scores, key=lambda main_ledge: scores[main_ledge][0])\nprint(\"bug: best test depth\", bug_depth, \"test RMSE:\", round(scores[bug_depth][1], 2))\nprint(\"fix: validation picks depth\", fix_depth, \"honest test RMSE:\", round(scores[fix_depth][1], 2))",
      "tip": "The bug uses test rows to pick its depth, so its test RMSE looks lower. The fix picks depth 3 on validation and reports its honest test RMSE. Choosing depth on test rows makes the test score unfair.",
      "output": "depth val test\n1 4.34 10.65\n2 6.41 10.62\n3 5.48 12.88\n4 5.15 13.96\n5 6.08 14.49\n6 6.08 14.49\n7 6.08 14.49\n8 6.08 14.49\nbug: best test depth 2 test RMSE: 10.62\nfix: validation picks depth 1 honest test RMSE: 10.65"
    },
    "task": "Use {{v:my_root}} = {{n:1.0}} to {{n:12.0}} and {{v:my_stem}} = {{n:5.0}}, {{n:11.0}}, {{n:8.0}}, {{n:15.0}}, {{n:20.0}}, {{n:13.0}}, {{n:24.0}}, {{n:18.0}}, {{n:28.0}}, {{n:21.0}}, {{n:32.0}}, {{n:24.0}}. Split with seed {{n:7}} into {{n:7}} train, {{n:2}} validation and {{n:3}} test rows. For depths {{n:1}} to {{n:8}}, print validation and test RMSE rounded to {{n:2}} decimals, then print the buggy test-picked depth and the honest validation-picked depth. {{out:depth val test\\n1 5.89 8.12\\n2 7.91 6.16\\n3 4.74 7.44\\n4 4.74 7.35\\n5 4.74 7.35\\n6 4.74 7.35\\n7 4.74 7.35\\n8 4.74 7.35\\nbug: best test depth 2 test rmse: 6.16\\nfix: validation picks depth 3 honest test rmse: 7.44}}",
    "expected": "depth val test\n1 5.89 8.12\n2 7.91 6.16\n3 4.74 7.44\n4 4.74 7.35\n5 4.74 7.35\n6 4.74 7.35\n7 4.74 7.35\n8 4.74 7.35\nbug: best test depth 2 test rmse: 6.16\nfix: validation picks depth 3 honest test rmse: 7.44",
    "hint": "Store each depth's validation and test score. Picking the best test score is the bug; the validation score is the honest guide.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*build_tree)(?=[\s\S]*validat(?:e|ion))(?=[\s\S]*test)/,
      "message": "Score each depth on validation and test rows and compare the two picks."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "bug bank: trees that all learned from the same rows",
    "ref": {
      "title": "bug: same rows",
      "text": "Averaging identical trees changes nothing. If every tree learns from the same rows with no slices, all their predictions match one tree.",
      "code": "print(\"bug: all trees learned from the same rows\")\nprint(\"fix: slice rows for each tree\")",
      "line": "Averaging identical trees changes nothing"
    },
    "lesson": {
      "lead": "Show the bug of averaging trees that all learned from the same rows. Their predictions are identical, so the averaged error equals one tree. Then give each tree its own seeded slice and show that the averaged error improves.",
      "steps": [
        "Use x = np.arange(1.0, 13.0) and y = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0]); split with seed 7 into 9 train and 3 test rows.",
        "Define best_split and build_tree. Make 5 depth-3 trees on the full train rows, average their test predictions, and print the identical-trees check and bug averaged MAE.",
        "For the fix, use forest_rng = np.random.default_rng(7) and grow 9 depth-2 trees on bootstrap slices of the train rows. Print distinct roots, fix averaged MAE and whether the fix helps."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef build_tree(x, y, depth, max_depth):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    if depth >= max_depth or len(x) < 2 or np.unique(x).size < 2:\n        return float(y.mean())\n    cut, _ = best_split(x, y)\n    if cut is None:\n        return float(y.mean())\n    lm = x <= cut\n    return {\"threshold\": float(cut), \"left\": build_tree(x[lm], y[lm], depth + 1, max_depth), \"right\": build_tree(x[~lm], y[~lm], depth + 1, max_depth)}\n\ndef predict_tree(tree, x):\n    out = []\n    for main_shelf in np.asarray(x, dtype=float):\n        node = tree\n        while isinstance(node, dict):\n            node = node[\"left\"] if main_shelf <= node[\"threshold\"] else node[\"right\"]\n        out.append(float(node))\n    return np.array(out)\n\nx = np.arange(1.0, 13.0)\ny = np.array([11.0, 29.0, 22.0, 13.0, 6.0, 24.0, 14.0, 19.0, 20.0, 11.0, 13.0, 28.0])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(x))\ntrain_idx = order[:9]\ntest_idx = order[9:]\nx_train, y_train = x[train_idx], y[train_idx]\nbug_trees = [build_tree(x_train, y_train, 0, 3) for _ in range(5)]\nbug_preds = [predict_tree(main_deck, x[test_idx]) for main_deck in bug_trees]\nbug_mae = float(np.abs(np.mean(bug_preds, axis=0) - y[test_idx]).mean())\nprint(\"bug: all trees learned from the same rows\")\nprint(\"bug trees identical:\", all(np.allclose(bug_preds[0], main_floor) for main_floor in bug_preds))\nprint(\"bug averaged MAE:\", round(bug_mae, 2))\nprint(\"fix: slice rows for each tree\")\nforest_rng = np.random.default_rng(7)\nfix_trees = []\nfix_preds = []\nfor _ in range(9):\n    main_fork = forest_rng.integers(0, len(train_idx), size=len(train_idx))\n    tree = build_tree(x_train[main_fork], y_train[main_fork], 0, 2)\n    fix_trees.append(tree)\n    fix_preds.append(predict_tree(tree, x[test_idx]))\nfix_mae = float(np.abs(np.mean(fix_preds, axis=0) - y[test_idx]).mean())\nroots = [round(float(main_deck[\"threshold\"]), 2) for main_deck in fix_trees]\nprint(\"fix distinct roots:\", len(set(roots)))\nprint(\"fix averaged MAE:\", round(fix_mae, 2))\nprint(\"fix helps:\", fix_mae < bug_mae)",
      "tip": "All 5 bug trees use the same train rows, so their predictions are identical and averaging gives the same MAE. The fixed trees use different bootstrap slices, have distinct roots, and lower the averaged MAE.",
      "output": "bug: all trees learned from the same rows\nbug trees identical: True\nbug averaged MAE: 12.67\nfix: slice rows for each tree\nfix distinct roots: 6\nfix averaged MAE: 9.62\nfix helps: True"
    },
    "task": "Use the same {{v:my_bud}} and {{v:my_bloom}} as lesson {{n:31}} and split with seed {{n:7}} into {{n:9}} train and {{n:3}} test rows. Build {{n:5}} depth-{{n:3}} trees on the same train rows and show they are identical with one mean absolute error. Then grow {{n:9}} depth-{{n:2}} trees on bootstrap train slices with {{v:rng}} seeded at {{n:7}} and print distinct roots, averaged error and whether it helps. {{out:bug: all trees learned from the same rows\\nbug trees identical: true\\nbug averaged mae: 8.0\\nfix: slice rows for each tree\\nfix distinct roots: 7\\nfix averaged mae: 5.63\\nfix helps: true}}",
    "expected": "bug: all trees learned from the same rows\nbug trees identical: true\nbug averaged mae: 8.0\nfix: slice rows for each tree\nfix distinct roots: 7\nfix averaged mae: 5.63\nfix helps: true",
    "hint": "Trees fitted on identical rows make identical predictions. Bootstrap slices give each tree different rows.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*(?:default_rng|seed))(?=[\s\S]*mean)/,
      "message": "Fit trees on identical rows and on bootstrap slices, then compare."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "a real small table: price from size and age",
    "ref": {
      "title": "tree on flats",
      "text": "Use a real small table of flats with size, age and price. Fit a small tree on both features and compare its test MAE with the flat line model from Projects III.",
      "code": "tree_pred = predict_tree(tree, X_test)\nprint(\"tree test MAE:\", round(tree_mae, 2))\nprint(\"flat line test MAE:\", round(line_mae, 2))",
      "line": "Use a real small table of flats with size, age and price"
    },
    "lesson": {
      "lead": "Fit a depth-two tree on the 14 flats from Projects III using size and age. Fit the flat line model on the same train rows with the same split and scaling. Compare both test MAEs and print the tree's top question.",
      "steps": [
        "Make the 14-flat df: size [45, 52, 60, 68, 75, 48, 55, 63, 70, 78, 50, 58, 66, 72], age [12, 8, 5, 9, 3, 15, 6, 4, 10, 2, 11, 7, 13, 1], price [93, 114, 139.5, 147, 176, 96, 124.5, 148, 150, 181.5, 106.5, 129, 138, 172].",
        "Split with seed 7 and 75 percent train. Scale X_train and X_test with train mean and spread. Fit the flat line with w = np.zeros(2), b = 0.0, lr = 0.1 and 400 steps.",
        "Write best_split, best_split_xy and build_tree_multi depth 2, predict with the tree, print tree and flat line test MAE, and print the tree's top question and that a tree is easier to read."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndef best_split(main_limb, main_trunk):\n    main_limb = np.asarray(main_limb, dtype=float)\n    main_trunk = np.asarray(main_trunk, dtype=float)\n    xs = np.sort(np.unique(main_limb))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = main_limb <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, main_trunk[left_mask].mean(), main_trunk[right_mask].mean())\n        err = float(np.abs(main_trunk - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef best_split_xy(X, main_trunk):\n    main_crown = None\n    for raw_branch in range(X.shape[1]):\n        cut, err = best_split(X[:, raw_branch], main_trunk)\n        if cut is not None and (main_crown is None or err < main_crown[2]):\n            main_crown = (raw_branch, float(cut), float(err))\n    return main_crown\n\ndef build_tree_multi(X, main_trunk, depth, max_depth):\n    if depth >= max_depth or len(main_trunk) < 2:\n        return float(main_trunk.mean())\n    main_crown = best_split_xy(X, main_trunk)\n    if main_crown is None:\n        return float(main_trunk.mean())\n    raw_branch, cut, _ = main_crown\n    lm = X[:, raw_branch] <= cut\n    if lm.sum() == 0 or (~lm).sum() == 0:\n        return float(main_trunk.mean())\n    return {\"feature_index\": raw_branch, \"threshold\": cut, \"left\": build_tree_multi(X[lm], main_trunk[lm], depth + 1, max_depth), \"right\": build_tree_multi(X[~lm], main_trunk[~lm], depth + 1, max_depth)}\n\ndef predict_tree_multi(tree, X):\n    out = []\n    for raw_leaf in X:\n        node = tree\n        while isinstance(node, dict):\n            node = node[\"left\"] if raw_leaf[node[\"feature_index\"]] <= node[\"threshold\"] else node[\"right\"]\n        out.append(float(node))\n    return np.array(out)\n\ndf = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0]\n})\nX = np.column_stack([df[\"size\"].to_numpy(float), df[\"age\"].to_numpy(float)])\nmain_trunk = df[\"price\"].to_numpy(float)\nrng = np.random.default_rng(7)\norder = rng.permutation(len(df))\nn_train = int(len(df) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\nX_train, y_train = X[train_idx], main_trunk[train_idx]\nX_test, y_test = X[test_idx], main_trunk[test_idx]\nmean = X_train.mean(axis=0)\nspread = X_train.std(axis=0)\nX_train_s = (X_train - mean) / spread\nX_test_s = (X_test - mean) / spread\nw = np.zeros(2)\nb = 0.0\nlr = 0.1\nfor _ in range(400):\n    preds = X_train_s @ w + b\n    miss = preds - y_train\n    w = w - lr * (2 / len(y_train)) * (X_train_s.T @ miss)\n    b = b - lr * 2 * miss.mean()\nline_pred = X_test_s @ w + b\ntree = build_tree_multi(X_train, y_train, 0, 2)\ntree_pred = predict_tree_multi(tree, X_test)\nline_mae = float(np.abs(line_pred - y_test).mean())\ntree_mae = float(np.abs(tree_pred - y_test).mean())\nroot_feature = [\"size\", \"age\"][tree[\"feature_index\"]]\nprint(\"tree top question:\", root_feature, \"<=\", round(tree[\"threshold\"], 2))\nprint(\"tree test MAE:\", round(tree_mae, 2))\nprint(\"flat line test MAE:\", round(line_mae, 2))\nprint(\"tree is easier to read: True\")",
      "tip": "The tree asks a simple question about size or age at the top and splits into four leaves. Both models are scored on the same test flats: the printed tree MAE and flat line MAE show how the readable tree compares with the line.",
      "output": "tree top question: size <= 59.0\ntree test MAE: 11.69\nflat line test MAE: 1.68\ntree is easier to read: True"
    },
    "task": "Make a {{n:12}}-flat table with size {{n:42}}, {{n:50}}, {{n:58}}, {{n:65}}, {{n:72}}, {{n:80}}, {{n:46}}, {{n:54}}, {{n:62}}, {{n:69}}, {{n:76}}, {{n:84}}, age {{n:14}}, {{n:11}}, {{n:8}}, {{n:6}}, {{n:4}}, {{n:2}}, {{n:13}}, {{n:10}}, {{n:7}}, {{n:5}}, {{n:3}}, {{n:1}}, and price {{n:88}}, {{n:105}}, {{n:124}}, {{n:140}}, {{n:160}}, {{n:184}}, {{n:92}}, {{n:112}}, {{n:132}}, {{n:148}}, {{n:170}}, {{n:196}}. Split with seed {{n:7}} into {{n:75}} percent train and the rest test. Fit a depth-{{n:2}} tree and a scaled flat line with {{n:400}} steps at rate {{n:0.1}}, then print the tree top question, both test MAEs and the readable line. {{out:tree top question: size <= 60.0\\ntree test mae: 22.33\\nflat line test mae: 7.04\\ntree is easier to read: true}}",
    "expected": "tree top question: size <= 60.0\ntree test mae: 22.33\nflat line test mae: 7.04\ntree is easier to read: true",
    "hint": "Scale size and age before fitting the flat line. Score both models on the same test rows.",
    "require": {
      "re": /(?=[\s\S]*best_split)(?=[\s\S]*mae)(?=[\s\S]*(?:lr|0\.1))/,
      "message": "Fit the depth-two tree and the scaled flat line and score both."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "save the tree to JSON",
    "ref": {
      "title": "save tree JSON",
      "text": "A tree made of dicts and numbers can be saved as JSON. dump writes the dict to a file.",
      "code": "with open(\"tree.json\", \"w\") as f:\n    json.dump(tree, f)",
      "line": "A tree made of dicts and numbers can be saved as JSON"
    },
    "lesson": {
      "lead": "Build a depth-two tree dict and save it to a JSON file. Print the file name, the root question and the number of leaves. The file can be read back in the next lesson.",
      "steps": [
        "Make tree with feature size, threshold 4.5, left child threshold 3.5 with leaves 6.0 and 9.0, and right child threshold 5.5 with leaves 20.0 and 24.0.",
        "Write count_leaves(node) returning 1 for a leaf and the sum of both children for a dict.",
        "Use with open(\"tree.json\", \"w\") as f: json.dump(tree, f). Print saved, root question, and leaf count."
      ],
      "code": "import json\n\ntree = {\n    \"feature\": \"size\",\n    \"threshold\": 4.5,\n    \"left\": {\"feature\": \"size\", \"threshold\": 3.5, \"left\": 6.0, \"right\": 9.0},\n    \"right\": {\"feature\": \"size\", \"threshold\": 5.5, \"left\": 20.0, \"right\": 24.0},\n}\ndef count_leaves(node):\n    if not isinstance(node, dict):\n        return 1\n    return count_leaves(node[\"left\"]) + count_leaves(node[\"right\"])\nwith open(\"tree.json\", \"w\") as f:\n    json.dump(tree, f)\nprint(\"saved tree.json\")\nprint(\"root question: size <=\", tree[\"threshold\"])\nprint(\"leaf count:\", count_leaves(tree))",
      "tip": "tree.json holds the root question size <= 4.5, both second questions and all four leaf numbers. The file has 4 leaves and can be loaded again.",
      "output": "saved tree.json\nroot question: size <= 4.5\nleaf count: 4"
    },
    "task": "Build a depth-two tree with thresholds {{n:4.5}}, {{n:3.5}} and {{n:5.5}} and leaves {{n:5.0}}, {{n:8.0}}, {{n:18.0}} and {{n:22.0}}. Write {{fn:count_leaves}}, save the tree to tree_task.json with {{fn:json.dump}}, and print the saved line, root question and leaf count. {{out:saved tree_task.json\\nroot question: size <= 4.5\\nleaf count: 4}}",
    "expected": "saved tree_task.json\nroot question: size <= 4.5\nleaf count: 4",
    "hint": "Use json.dump to write the dict to a file and count_leaves to walk it.",
    "require": {
      "re": /(?=[\s\S]*json\.dump)(?=[\s\S]*count_leaves)(?=[\s\S]*print)/,
      "message": "Save the tree with json.dump and print its root and leaf count."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "read the tree back and predict from the loaded copy",
    "ref": {
      "title": "load tree JSON",
      "text": "load and predict from that loaded dict. The loaded tree is plain dicts and numbers again.",
      "code": "with open(\"tree_task.json\") as f:\n    loaded = json.load(f)\npred, path = walk(loaded, 5.0)",
      "line": "Load and predict from that loaded dict"
    },
    "lesson": {
      "lead": "Save a tree, load it back with json.load, and predict a new row from the loaded copy. Print the loaded root threshold, the path taken, the prediction, and whether it matches the original tree.",
      "steps": [
        "Make the tree with thresholds 4.5, 3.5 and 5.5 and leaves 5.0, 8.0, 18.0 and 22.0. Write walk(node, value) returning the leaf and path, and save the tree to tree_task.json.",
        "Read the file with with open(\"tree_task.json\") as f: loaded = json.load(f).",
        "Walk loaded with value 5.0. Print loaded root threshold, loaded path, loaded prediction, and whether the prediction matches walking the original tree."
      ],
      "code": "import json\n\ntree = {\n    \"feature\": \"size\",\n    \"threshold\": 4.5,\n    \"left\": {\"feature\": \"size\", \"threshold\": 3.5, \"left\": 5.0, \"right\": 8.0},\n    \"right\": {\"feature\": \"size\", \"threshold\": 5.5, \"left\": 18.0, \"right\": 22.0},\n}\ndef walk(node, value):\n    path = []\n    while isinstance(node, dict):\n        if value <= node[\"threshold\"]:\n            path.append(\"left\")\n            node = node[\"left\"]\n        else:\n            path.append(\"right\")\n            node = node[\"right\"]\n    return float(node), path\nwith open(\"tree_task.json\", \"w\") as f:\n    json.dump(tree, f)\nwith open(\"tree_task.json\") as f:\n    loaded = json.load(f)\noriginal_pred, _ = walk(tree, 5.0)\npred, path = walk(loaded, 5.0)\nprint(\"loaded root threshold:\", loaded[\"threshold\"])\nprint(\"loaded path:\", path)\nprint(\"loaded prediction:\", pred)\nprint(\"matches original:\", pred == original_pred)",
      "tip": "The loaded root threshold is 4.5. Value 5.0 goes right at the root, then left at 5.5, so the path is right, left and the loaded prediction is 18.0. It matches the original tree.",
      "output": "loaded root threshold: 4.5\nloaded path: ['right', 'left']\nloaded prediction: 18.0\nmatches original: True"
    },
    "task": "Build a tree with root {{v:my_nest}} <= {{n:4.5}}, left {{v:my_nest}} <= {{n:3.5}} with leaves {{n:6.0}} and {{n:9.0}}, and right {{v:my_nest}} <= {{n:5.5}} with leaves {{n:20.0}} and {{n:24.0}}. Save it to tree.json, load it back, walk the row with my_nest {{n:2.0}}, and print the loaded root threshold, path, prediction and whether it matches the original. {{out:loaded root threshold: 4.5\\nloaded path: ['left', 'left']\\nloaded prediction: 6.0\\nmatches original: true}}",
    "expected": "loaded root threshold: 4.5\nloaded path: ['left', 'left']\nloaded prediction: 6.0\nmatches original: true",
    "hint": "Walk the original and the loaded dict with the same walk function and compare the two leaf numbers.",
    "require": {
      "re": /(?=[\s\S]*json\.dump)(?=[\s\S]*json\.load)(?=[\s\S]*def\s+walk)/,
      "message": "Save, load and walk the same row with the loaded tree."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "save and reload a homes stump",
    "intro": "Find the best cut on your own rooms and rents, save the tree, load it and walk a row.",
    "task": "Set {{v:rooms}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}], {{v:rent}} = [{{n:400.0}}, {{n:420.0}}, {{n:450.0}}, {{n:900.0}}, {{n:950.0}}, {{n:1000.0}}] and {{v:query}} = {{n:2.0}}. Write {{fn:best_split}} and {{fn:walk}}. Find the best rooms cut, build a one-question tree with feature {{s:\"rooms\"}}, threshold, left and right means, save it to {{s:\"homes_tree.json\"}} with {{fn:json.dump}}, and load it back with {{fn:json.load}}. Print {{s:\"saved homes_tree.json\"}}, {{s:\"best threshold:\"}}, {{s:\"split error:\"}}, {{s:\"path:\"}}, {{s:\"prediction:\"}} and {{s:\"loaded matches:\"}} with whether the loaded prediction matches the original. Output: {{out:saved homes_tree.json\\nbest threshold: 3.5\\nsplit error: 25.56\\npath: left\\nprediction: 423.33\\nloaded matches: True}}",
    "expected": "saved homes_tree.json\nbest threshold: 3.5\nsplit error: 25.56\npath: left\nprediction: 423.33\nloaded matches: True",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+json)(?=[\s\S]*\brooms\s*=\s*\[)(?=[\s\S]*\brent\s*=\s*\[)(?=[\s\S]*\bquery\s*=)(?=[\s\S]*def\s+best_split\s*\()(?=[\s\S]*def\s+walk\s*\()(?=[\s\S]*\btree\s*=)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*open\s*\(\s*"homes_tree\.json")(?=[\s\S]*print\s*\()/,
      "message": "Write best_split and walk, save and load the tree JSON, then print the saved line, threshold, path, prediction and match."
    },
    "hint": "Use the named values and the requested tree logic, then print the shown lines."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: a chain of questions you can read",
    "ref": {
      "title": "recap readable tree",
      "text": "A tree is a chain of simple questions. Print each question and guess as indented lines, then follow a new row from the root to a leaf.",
      "code": "print(space + f\"if {node['feature']} <= {node['threshold']}:\")\nshow(node[\"left\"], space + \"  \")",
      "line": "A tree is a chain of simple questions"
    },
    "lesson": {
      "lead": "Recap the readable tree. Print a small tree as indented lines, follow a new row through its questions, and print the path and prediction.",
      "steps": [
        "Make tree with root feature size threshold 3.5, left leaf 8.0, and right dict with feature age threshold 6.5, left leaf 18.0 and right leaf 26.0.",
        "Write show(node, space=\"\") to print if feature <= threshold, indent the left branch by two spaces, print else, and indent the right branch.",
        "Write walk(node, row, path) following the row's feature value. Predict row {\"size\": 4.0, \"age\": 5.0}, print each path step, the prediction, and the recap line."
      ],
      "code": "tree = {\n    \"feature\": \"size\",\n    \"threshold\": 3.5,\n    \"left\": 8.0,\n    \"right\": {\"feature\": \"age\", \"threshold\": 6.5, \"left\": 18.0, \"right\": 26.0},\n}\ndef show(node, space=\"\"):\n    if not isinstance(node, dict):\n        print(space + \"guess \" + str(node))\n        return\n    print(space + f\"if {node['feature']} <= {node['threshold']}:\")\n    show(node[\"left\"], space + \"  \")\n    print(space + \"else:\")\n    show(node[\"right\"], space + \"  \")\ndef walk(node, row, path):\n    while isinstance(node, dict):\n        if row[node[\"feature\"]] <= node[\"threshold\"]:\n            path.append(f\"{node['feature']} <= {node['threshold']} -> left\")\n            node = node[\"left\"]\n        else:\n            path.append(f\"{node['feature']} > {node['threshold']} -> right\")\n            node = node[\"right\"]\n    return float(node)\nshow(tree)\npath = []\npred = walk(tree, {\"size\": 4.0, \"age\": 5.0}, path)\nprint(\"path:\")\nfor step in path:\n    print(step)\nprint(\"prediction:\", pred)\nprint(\"recap: a chain of questions you can read\")",
      "tip": "The root asks size <= 3.5. The row size 4.0 goes right, then age <= 6.5 goes left to leaf 18.0. The tree prints as readable questions.",
      "output": "if size <= 3.5:\n  guess 8.0\nelse:\n  if age <= 6.5:\n    guess 18.0\n  else:\n    guess 26.0\npath:\nsize > 3.5 -> right\nage <= 6.5 -> left\nprediction: 18.0\nrecap: a chain of questions you can read"
    },
    "task": "Build a tree with root {{v:size}} <= {{n:4.5}}, a left child {{v:age}} <= {{n:5.5}} with leaves {{n:12.0}} and {{n:16.0}}, and a right leaf {{n:22.0}}. Write {{fn:show}} and {{fn:walk}}, show the tree, predict the row with size {{n:3.0}} and age {{n:6.0}}, print the path steps, prediction and recap line. {{out:if size <= 4.5:\\nif age <= 5.5:\\nguess 12.0\\nelse:\\nguess 16.0\\nelse:\\nguess 22.0\\npath:\\nsize <= 4.5 -> left\\nage > 5.5 -> right\\nprediction: 16.0\\nrecap: a chain of questions you can read}}",
    "expected": "if size <= 4.5:\nif age <= 5.5:\nguess 12.0\nelse:\nguess 16.0\nelse:\nguess 22.0\npath:\nsize <= 4.5 -> left\nage > 5.5 -> right\nprediction: 16.0\nrecap: a chain of questions you can read",
    "hint": "The row goes left at the root, then right at the age question, landing on leaf 16.0.",
    "require": {
      "re": /(?=[\s\S]*def\s+show)(?=[\s\S]*def\s+walk)(?=[\s\S]*print)/,
      "message": "Write show and walk, then print the tree, path and prediction."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: split for error, stop with a rule",
    "ref": {
      "title": "recap split and stop",
      "text": "A tree chooses each split by lower error, then stops with a rule. The best split returns the threshold and its absolute error.",
      "code": "if len(x) < 2 * min_rows or parent_err - child_err <= min_gain:\n    return float(y.mean())",
      "line": "A tree chooses each split by lower error, then stops with a rule"
    },
    "lesson": {
      "lead": "Recap the split and the stopping rule. Find the best threshold and its error, then build a small tree with a smallest group size and smallest gain. Print the threshold, error, leaf count and recap line.",
      "steps": [
        "Set x = np.arange(1.0, 7.0) and y = np.array([5.0, 6.0, 7.0, 20.0, 22.0, 24.0]). Define best_split(x, y).",
        "Write build(x, y, depth, max_depth, min_rows, min_gain) that stops on depth, len(x) < 2 * min_rows, or gain <= min_gain. Write count_leaves.",
        "Call best_split, build with max_depth 3, min_rows 2 and min_gain 5.0, and print best threshold, split error, leaf count, the two rules, and the recap line."
      ],
      "code": "import numpy as np\n\ndef best_split(x, y):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    xs = np.sort(np.unique(x))\n    cuts = (xs[:-1] + xs[1:]) / 2\n    best_cut = None\n    best_err = None\n    for cut in cuts:\n        left_mask = x <= cut\n        right_mask = ~left_mask\n        if left_mask.sum() == 0 or right_mask.sum() == 0:\n            continue\n        pred = np.where(left_mask, y[left_mask].mean(), y[right_mask].mean())\n        err = float(np.abs(y - pred).sum())\n        if best_err is None or err < best_err:\n            best_err = err\n            best_cut = float(cut)\n    return best_cut, best_err\n\ndef build(x, y, depth, max_depth, min_rows, min_gain):\n    x = np.asarray(x, dtype=float)\n    y = np.asarray(y, dtype=float)\n    if depth >= max_depth or len(x) < 2 * min_rows or np.unique(x).size < 2:\n        return float(y.mean())\n    parent_err = float(np.abs(y - y.mean()).sum())\n    cut, child_err = best_split(x, y)\n    if cut is None:\n        return float(y.mean())\n    if parent_err - child_err <= min_gain:\n        return float(y.mean())\n    lm = x <= cut\n    return {\"threshold\": float(cut), \"left\": build(x[lm], y[lm], depth + 1, max_depth, min_rows, min_gain), \"right\": build(x[~lm], y[~lm], depth + 1, max_depth, min_rows, min_gain)}\n\ndef count_leaves(node):\n    if not isinstance(node, dict):\n        return 1\n    return count_leaves(node[\"left\"]) + count_leaves(node[\"right\"])\n\nx = np.arange(1.0, 7.0)\ny = np.array([5.0, 6.0, 7.0, 20.0, 22.0, 24.0])\ncut, err = best_split(x, y)\ntree = build(x, y, 0, 3, 2, 5.0)\nprint(\"best threshold:\", cut, \"split error:\", round(float(err), 2))\nprint(\"min group size:\", 2, \"min gain:\", 5.0, \"leaves:\", count_leaves(tree))\nprint(\"recap: split for error, stop with a rule\")",
      "tip": "The best split is at 3.5 with error 6.0. The root split is allowed, then the two child groups stop under the rules, leaving 2 leaves. The recap line closes the idea.",
      "output": "best threshold: 3.5 split error: 6.0\nmin group size: 2 min gain: 5.0 leaves: 2\nrecap: split for error, stop with a rule"
    },
    "task": "Set {{v:my_hive}} = {{n:1.0}} to {{n:6.0}} and {{v:my_mound}} = {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:18.0}}, {{n:20.0}}, {{n:22.0}}. Write {{fn:best_split}} and a build function that stops at max depth, a smallest group, or a small gain. Build with max depth {{n:3}}, minimum group {{n:2}} and minimum gain {{n:5.0}}, then print the best cut and error, the two limits, the leaf count and the recap line. {{out:best threshold: 3.5 split error: 6.0\\nmin group size: 2 min gain: 5.0 leaves: 2\\nrecap: split for error, stop with a rule}}",
    "expected": "best threshold: 3.5 split error: 6.0\nmin group size: 2 min gain: 5.0 leaves: 2\nrecap: split for error, stop with a rule",
    "hint": "The three stopping rules protect the tree. Check the cut and error first, then count the leaves.",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*min_rows)(?=[\s\S]*min_gain)(?=[\s\S]*count_leaves)/,
      "message": "Use all three stopping rules and print the best split and leaf count."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: average many to calm it down",
    "ref": {
      "title": "recap averaging",
      "text": "One tree can be wrong in a jumpy way. Average many trees and their unalike errors cancel.",
      "code": "print(\"single tree average miss:\", round(float(np.abs(errors).mean()), 2))\nprint(\"averaged prediction:\", round(float(np.mean(preds)), 2))",
      "line": "One tree can be wrong in a jumpy way"
    },
    "lesson": {
      "lead": "Recap averaging many trees to calm them down. Use five tree errors around a true answer, print the single tree average miss and the averaged prediction, then close with the recap line.",
      "steps": [
        "Set truth = 40.0 and errors = np.array([6.0, -6.0, 4.0, -4.0, 0.0]). Set preds = truth + errors.",
        "Print tree errors, the single tree average miss with np.abs(errors).mean(), the average error with np.mean(errors), the averaged prediction with np.mean(preds), and whether the errors cancel.",
        "Print \"recap: average many to calm it down\"."
      ],
      "code": "import numpy as np\n\ntruth = 40.0\nerrors = np.array([6.0, -6.0, 4.0, -4.0, 0.0])\npreds = truth + errors\nprint(\"tree errors:\", errors.tolist())\nprint(\"single tree average miss:\", round(float(np.abs(errors).mean()), 2))\nprint(\"average error:\", round(float(np.mean(errors)), 2))\nprint(\"averaged prediction:\", round(float(np.mean(preds)), 2))\nprint(\"they cancel out:\", abs(float(np.mean(errors))) < 0.1)\nprint(\"recap: average many to calm it down\")",
      "tip": "The single tree average miss is 4.0, but the average error is 0.0, so the averaged prediction is exactly 40.0. Many unalike errors cancel and calm the answer.",
      "output": "tree errors: [6.0, -6.0, 4.0, -4.0, 0.0]\nsingle tree average miss: 4.0\naverage error: 0.0\naveraged prediction: 40.0\nthey cancel out: True\nrecap: average many to calm it down"
    },
    "task": "Set {{v:truth}} = {{n:20.0}} and tree errors {{n:4.0}}, -{{n:4.0}}, {{n:3.0}}, -{{n:3.0}}, {{n:0.0}}, then predictions equal truth plus error. Print the errors, the single tree's mean absolute miss, the mean error, the averaged prediction, whether they cancel out and the recap line. {{out:tree errors: [4.0, -4.0, 3.0, -3.0, 0.0]\\nsingle tree average miss: 2.8\\naverage error: 0.0\\naveraged prediction: 20.0\\nthey cancel out: true\\nrecap: average many to calm it down}}",
    "expected": "tree errors: [4.0, -4.0, 3.0, -3.0, 0.0]\nsingle tree average miss: 2.8\naverage error: 0.0\naveraged prediction: 20.0\nthey cancel out: true\nrecap: average many to calm it down",
    "hint": "The signed errors cancel to 0.0, so the averaged prediction equals the truth.",
    "require": {
      "re": /(?=[\s\S]*errors)(?=[\s\S]*mean\s*\()(?=[\s\S]*print)/,
      "message": "Compare the single average miss with the cancellation of signed errors."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "grove tree and label score",
    "intro": "Close the unit with one report: save a tree, walk a row, score labels, and average tree errors.",
    "task": "Build a tree on {{v:x}} = {{fn:np.arange}}({{n:1.0}}, {{n:7.0}}) and {{v:y}} = {{n:7.0}}, {{n:9.0}}, {{n:11.0}}, {{n:23.0}}, {{n:27.0}}, {{n:31.0}} with {{fn:best_split}}, save it to {{s:\"grove_tree.json\"}}, load it back and walk {{n:5.0}}. Print the best threshold, split error, path, prediction and whether the loaded copy matches. Make a table with hours {{n:1}} to {{n:7}} and actual {{s:\"no\"}}, {{s:\"no\"}}, {{s:\"yes\"}}, {{s:\"yes\"}}, {{s:\"no\"}}, {{s:\"yes\"}}, {{s:\"yes\"}}. Predict yes when {{v:hours}} > {{n:3}} and print right, wrong, precision and recall rounded to {{n:2}} decimals. Set {{v:truth}} = {{n:50.0}} and errors {{n:6.0}}, -{{n:6.0}}, {{n:3.0}}, -{{n:3.0}}, {{n:0.0}}; print the single tree mean miss and the averaged prediction. {{out:best threshold: 3.5\\nsplit error: 12.0\\npath: ['right'] prediction 5.0: 27.0\\nloaded matches: true\\nright: 5 wrong: 2\\nprecision: 0.75 recall: 0.75\\nsingle tree average miss: 3.6\\naveraged prediction: 50.0}}",
    "expected": "best threshold: 3.5\nsplit error: 12.0\npath: ['right'] prediction 5.0: 27.0\nloaded matches: true\nright: 5 wrong: 2\nprecision: 0.75 recall: 0.75\nsingle tree average miss: 3.6\naveraged prediction: 50.0",
    "require": {
      "re": /(?=[\s\S]*def\s+best_split)(?=[\s\S]*json\.dump)(?=[\s\S]*json\.load)(?=[\s\S]*precision)(?=[\s\S]*recall)/,
      "message": "Save and load the tree, score the labels and average the tree errors."
    }
  }
];
