export const SPECS = [
  {
    key: "splits:13",
    cases: [
      {
        set: { labels: ["pass", "pass", "pass", "pass", "pass", "pass", "pass", "fail"], preds: ["pass", "pass", "pass", "pass", "pass", "pass", "pass", "pass"] },
        label: "7 pass and 1 fail label, all predicted pass (accuracy 0.88)"
      },
      {
        set: { labels: ["pass", "pass", "pass", "pass", "pass", "pass", "pass", "pass", "pass", "fail"], preds: ["pass", "pass", "pass", "pass", "pass", "pass", "pass", "pass", "pass", "fail"] },
        label: "one fail label, predicted fail"
      },
      {
        set: { labels: ["pass", "pass", "pass", "pass", "pass", "pass", "pass", "pass", "pass", "fail"], preds: ["pass", "pass", "pass", "pass", "pass", "pass", "pass", "pass", "fail", "fail"] },
        label: "accuracy exactly 0.9 with one fail caught"
      }
    ],
    good: [
      'labels = ["pass"] * 45 + ["fail"] * 5\npreds = ["pass"] * 50\naccuracy = sum(a == b for a, b in zip(labels, preds)) / len(labels)\nfail_caught = sum(a == "fail" and b == "fail" for a, b in zip(labels, preds))\nfail_total = sum(b == "fail" for b in labels)\nprint("accuracy:", round(accuracy, 2))\nprint("fail caught:", fail_caught)\nprint("fail rows total:", fail_total)\nprint("looks good:", accuracy >= 0.9)'
    ],
    bad: [
      {
        name: "looks good at 0.85 instead of 0.9",
        code: 'labels = ["pass"] * 45 + ["fail"] * 5\npreds = ["pass"] * 50\naccuracy = sum(a == b for a, b in zip(labels, preds)) / len(labels)\nfail_caught = sum(a == "fail" and b == "fail" for a, b in zip(labels, preds))\nfail_total = sum(b == "fail" for b in labels)\nprint("accuracy:", round(accuracy, 2))\nprint("fail caught:", fail_caught)\nprint("fail rows total:", fail_total)\nprint("looks good:", accuracy >= 0.85)'
      },
      {
        name: "prints the default report for any input",
        code: 'labels = ["pass"] * 45 + ["fail"] * 5\npreds = ["pass"] * 50\nprint("accuracy: 0.9")\nprint("fail caught: 0")\nprint("fail rows total: 5")\nprint("looks good:", True)'
      }
    ]
  },
  {
    key: "splits:15",
    cases: [
      { call: "print(precision(3, 1))", label: "precision(3, 1)" },
      { call: "print(precision(1, 2))", label: "precision(1, 2)" },
      { call: "print(precision(0, 4))", label: "precision(0, 4)" },
      { call: "print(precision(4, 0))", label: "precision(4, 0)" },
      { call: "print(precision(3, 7))", label: "precision(3, 7)" }
    ],
    good: [
      'def precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return round(tp / (tp + fp), 2)\n\n\nprint("precision:", precision(7, 3))\nprint("no positive guesses:", precision(0, 0))'
    ],
    bad: [
      {
        name: "returns 0.7 for every non-zero input",
        code: 'def precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return 0.7\n\n\nprint("precision:", precision(7, 3))\nprint("no positive guesses:", precision(0, 0))'
      },
      {
        name: "does not round the ratio",
        code: 'def precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return tp / (tp + fp)\n\n\nprint("precision:", precision(7, 3))\nprint("no positive guesses:", precision(0, 0))'
      }
    ]
  },
  {
    key: "splits:16",
    cases: [
      { call: "print(recall(1, 3))", label: "recall(1, 3)" },
      { call: "print(recall(2, 1))", label: "recall(2, 1)" },
      { call: "print(recall(0, 4))", label: "recall(0, 4)" },
      { call: "print(recall(5, 0))", label: "recall(5, 0)" },
      { call: "print(recall(4, 6))", label: "recall(4, 6)" }
    ],
    good: [
      'def recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return round(tp / (tp + fn), 2)\n\n\nprint("recall:", recall(3, 2))\nprint("no positive rows:", recall(0, 0))'
    ],
    bad: [
      {
        name: "returns 0.6 for every non-zero input",
        code: 'def recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return 0.6\n\n\nprint("recall:", recall(3, 2))\nprint("no positive rows:", recall(0, 0))'
      },
      {
        name: "does not round the ratio",
        code: 'def recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return tp / (tp + fn)\n\n\nprint("recall:", recall(3, 2))\nprint("no positive rows:", recall(0, 0))'
      }
    ]
  },
{
  "key": "splits:1",
  "cases": [
    {
      "set": {
        "train": [
          1,
          0,
          1,
          1
        ],
        "new": [
          0,
          0,
          0,
          0
        ]
      },
      "label": "train 0.75 and new 0.0"
    },
    {
      "set": {
        "train": [
          0,
          0,
          0,
          0
        ],
        "new": [
          1,
          1,
          1,
          1
        ]
      },
      "label": "train 0.0 and new 1.0"
    }
  ],
  "good": [
    "train = [1, 1, 1, 1, 1, 1, 1, 1]\nnew = [1, 1, 1, 0, 0, 1, 0, 0]\ntrain_acc = round(sum(train) / len(train), 2)\nnew_acc = round(sum(new) / len(new), 2)\nprint(\"train accuracy:\", train_acc)\nprint(\"new accuracy:\", new_acc)\nprint(\"gap:\", round(train_acc - new_acc, 2))"
  ],
  "bad": [
    {
      "name": "prints the fixed scores",
      "code": "train = [1, 1, 1, 1, 1, 1, 1, 1]\nnew = [1, 1, 1, 0, 0, 1, 0, 0]\nprint(\"train accuracy: 1.0\")\nprint(\"new accuracy: 0.5\")\nprint(\"gap: 0.5\")"
    }
  ]
},
{
  "key": "splits:2",
  "cases": [
    {
      "set": {
        "rows": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26,
          27,
          28,
          29
        ]
      },
      "label": "rows from 10 to 29"
    },
    {
      "set": {
        "rows": [
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111
        ]
      },
      "label": "twelve rows from 100 to 111"
    }
  ],
  "good": [
    "rows = list(range(1, 21))\ntrain = rows[:16]\ntest = rows[-4:]\nprint(\"all:\", len(rows))\nprint(\"train:\", len(train), train[0], train[-1])\nprint(\"test:\", len(test), test[0], test[-1])"
  ],
  "bad": [
    {
      "name": "prints the fixed sizes and ends",
      "code": "rows = list(range(1, 21))\ntrain = rows[:16]\ntest = rows[-4:]\nprint(\"all: 20\")\nprint(\"train: 16 1 16\")\nprint(\"test: 4 17 20\")"
    }
  ]
},
{
  "key": "splits:3",
  "cases": [
    {
      "set": {
        "sample": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ]
      },
      "label": "twenty rows"
    }
  ],
  "good": [
    "import random\nsample = list(range(1, 15))\norder = list(range(len(sample)))\nrandom.Random(7).shuffle(order)\nother = list(range(len(sample)))\nrandom.Random(7).shuffle(other)\ntrain_idx = order[:10]\ntest_idx = order[10:]\nprint(\"indices:\", order)\nprint(\"train:\", sorted(train_idx))\nprint(\"test:\", sorted(test_idx))\nprint(\"same with seed 7:\", order == other)"
  ],
  "bad": [
    {
      "name": "prints the fixed split order",
      "code": "import random\nsample = list(range(1, 15))\norder = list(range(len(sample)))\nrandom.Random(7).shuffle(order)\nother = list(range(len(sample)))\nrandom.Random(7).shuffle(other)\ntrain_idx = order[:10]\ntest_idx = order[10:]\nprint(\"indices: [3, 11, 13, 7, 9, 4, 12, 8, 1, 0, 10, 6, 2, 5]\")\nprint(\"train: [0, 1, 3, 4, 7, 8, 9, 11, 12, 13]\")\nprint(\"test: [2, 5, 6, 10]\")\nprint(\"same with seed 7:\", True)"
    }
  ]
},
{
  "key": "splits:4",
  "cases": [
    {
      "set": {
        "train": [
          2,
          4
        ],
        "test": [
          7,
          8,
          9
        ]
      },
      "label": "train [2, 4] and three test rows"
    },
    {
      "set": {
        "train": [
          10,
          20,
          30,
          40
        ],
        "test": [
          1
        ]
      },
      "label": "train mean 25.0"
    }
  ],
  "good": [
    "train = [6, 8, 10, 12, 14]\ntest = [9, 13, 11]\nmean_value = round(sum(train) / len(train), 2)\npredictions = [mean_value] * len(test)\nprint(\"train mean:\", mean_value)\nprint(\"predictions:\", predictions)"
  ],
  "bad": [
    {
      "name": "always predicts 10.0",
      "code": "train = [6, 8, 10, 12, 14]\ntest = [9, 13, 11]\nmean_value = 10.0\npredictions = [mean_value] * len(test)\nprint(\"train mean:\", mean_value)\nprint(\"predictions:\", predictions)"
    }
  ]
},
{
  "key": "splits:5",
  "cases": [
    {
      "set": {
        "train": [
          7,
          3,
          9
        ],
        "test": [
          1,
          2,
          4
        ]
      },
      "label": "train ends with 9"
    },
    {
      "set": {
        "train": [
          4,
          2
        ],
        "test": [
          8
        ]
      },
      "label": "train ends with 2"
    }
  ],
  "good": [
    "train = [6, 8, 10, 12, 14]\ntest = [9, 13, 11]\nlast_value = train[-1]\npredictions = [last_value] * len(test)\nprint(\"last value:\", last_value)\nprint(\"predictions:\", predictions)"
  ],
  "bad": [
    {
      "name": "always uses 14",
      "code": "train = [6, 8, 10, 12, 14]\ntest = [9, 13, 11]\nlast_value = 14\npredictions = [last_value] * len(test)\nprint(\"last value:\", last_value)\nprint(\"predictions:\", predictions)"
    }
  ]
},
{
  "key": "splits:7",
  "cases": [
    {
      "set": {
        "actual": [
          1,
          2
        ],
        "pred": [
          3,
          5
        ]
      },
      "label": "errors [2, 3]"
    },
    {
      "set": {
        "actual": [
          10,
          10,
          10
        ],
        "pred": [
          8,
          10,
          15
        ]
      },
      "label": "errors [2, 0, 5]"
    }
  ],
  "good": [
    "actual = [12, 15, 9, 18]\npred = [11, 17, 10, 15]\nerrors = [abs(p - a) for p, a in zip(pred, actual)]\nmae = round(sum(errors) / len(errors), 2)\nprint(\"errors:\", errors)\nprint(\"mae:\", mae)"
  ],
  "bad": [
    {
      "name": "prints the fixed errors",
      "code": "actual = [12, 15, 9, 18]\npred = [11, 17, 10, 15]\nerrors = [abs(p - a) for p, a in zip(pred, actual)]\nmae = round(sum(errors) / len(errors), 2)\nprint(\"errors: [1, 2, 1, 3]\")\nprint(\"mae: 1.75\")"
    }
  ]
},
{
  "key": "splits:8",
  "cases": [
    {
      "set": {
        "actual": [
          1,
          2,
          3
        ],
        "pred": [
          2,
          4,
          2
        ]
      },
      "label": "squared [1, 4, 1]"
    },
    {
      "set": {
        "actual": [
          5,
          5
        ],
        "pred": [
          5,
          5
        ]
      },
      "label": "no error"
    }
  ],
  "good": [
    "import math\nactual = [12, 15, 9, 18]\npred = [11, 17, 10, 15]\nerrors = [abs(p - a) for p, a in zip(pred, actual)]\nsquared = [e * e for e in errors]\nrmse = round(math.sqrt(sum(squared) / len(squared)), 2)\nprint(\"squared:\", squared)\nprint(\"rmse:\", rmse)"
  ],
  "bad": [
    {
      "name": "prints the fixed rmse",
      "code": "import math\nactual = [12, 15, 9, 18]\npred = [11, 17, 10, 15]\nerrors = [abs(p - a) for p, a in zip(pred, actual)]\nsquared = [e * e for e in errors]\nrmse = round(math.sqrt(sum(squared) / len(squared)), 2)\nprint(\"squared: [1, 4, 1, 9]\")\nprint(\"rmse: 1.94\")"
    }
  ]
},
{
  "key": "splits:9",
  "cases": [
    {
      "set": {
        "actual": [
          1,
          1,
          1,
          1
        ],
        "pred_a": [
          1,
          1,
          1,
          1
        ],
        "pred_b": [
          4,
          4,
          4,
          4
        ]
      },
      "label": "model a is exact and model b misses by 3"
    },
    {
      "set": {
        "actual": [
          5,
          5,
          5,
          5
        ],
        "pred_a": [
          6,
          6,
          6,
          6
        ],
        "pred_b": [
          5,
          7,
          5,
          7
        ]
      },
      "label": "model a rmse 1.0 and model b rmse 1.41"
    }
  ],
  "good": [
    "import math\nactual = [10, 10, 10, 10]\npred_a = [10, 10, 11, 17]\npred_b = [12, 12, 12, 12]\nerrors_a = [abs(p - a) for p, a in zip(pred_a, actual)]\nerrors_b = [abs(p - a) for p, a in zip(pred_b, actual)]\nmae_a = round(sum(errors_a) / len(errors_a), 2)\nmae_b = round(sum(errors_b) / len(errors_b), 2)\nrmse_a = round(math.sqrt(sum(e * e for e in errors_a) / len(errors_a)), 2)\nrmse_b = round(math.sqrt(sum(e * e for e in errors_b) / len(errors_b)), 2)\nprint(\"a mae:\", mae_a, \"rmse:\", rmse_a)\nprint(\"b mae:\", mae_b, \"rmse:\", rmse_b)\nprint(\"a rmse higher:\", rmse_a > rmse_b)"
  ],
  "bad": [
    {
      "name": "compares with the rounded values 3.54 and 2.0",
      "code": "import math\nactual = [10, 10, 10, 10]\npred_a = [10, 10, 11, 17]\npred_b = [12, 12, 12, 12]\nerrors_a = [abs(p - a) for p, a in zip(pred_a, actual)]\nerrors_b = [abs(p - a) for p, a in zip(pred_b, actual)]\nmae_a = round(sum(errors_a) / len(errors_a), 2)\nmae_b = round(sum(errors_b) / len(errors_b), 2)\nrmse_a = 3.54\nrmse_b = 2.0\nprint(\"a mae:\", mae_a, \"rmse:\", rmse_a)\nprint(\"b mae:\", mae_b, \"rmse:\", rmse_b)\nprint(\"a rmse higher:\", rmse_a > rmse_b)"
    }
  ]
},
{
  "key": "splits:11",
  "cases": [
    {
      "set": {
        "labels": [
          "crimson",
          "indigo",
          "indigo",
          "indigo"
        ]
      },
      "label": "indigo is the majority"
    },
    {
      "set": {
        "labels": [
          "a",
          "a",
          "b"
        ]
      },
      "label": "a appears twice out of three"
    }
  ],
  "good": [
    "from collections import Counter\nlabels = [\"crimson\", \"crimson\", \"indigo\", \"crimson\", \"indigo\", \"crimson\"]\nmajority = Counter(labels).most_common(1)[0][0]\npreds = [majority] * len(labels)\naccuracy = round(sum(a == b for a, b in zip(labels, preds)) / len(labels), 2)\nprint(\"majority:\", majority)\nprint(\"accuracy:\", accuracy)"
  ],
  "bad": [
    {
      "name": "takes the first label as the majority",
      "code": "from collections import Counter\nlabels = [\"crimson\", \"crimson\", \"indigo\", \"crimson\", \"indigo\", \"crimson\"]\n_ = Counter(labels).most_common(1)\nmajority = labels[0]\npreds = [majority] * len(labels)\naccuracy = round(sum(a == b for a, b in zip(labels, preds)) / len(labels), 2)\nprint(\"majority:\", majority)\nprint(\"accuracy:\", accuracy)"
    }
  ]
},
{
  "key": "splits:14",
  "cases": [
    {
      "call": "print(confusion([\"pass\", \"fail\", \"pass\", \"fail\"], [\"fail\", \"pass\", \"pass\", \"fail\"]))",
      "label": "one of each outcome"
    },
    {
      "call": "print(confusion([\"pass\"], [\"fail\"]))",
      "label": "one missed pass"
    }
  ],
  "good": [
    "actual = [\"pass\", \"fail\", \"pass\", \"pass\", \"fail\", \"fail\", \"pass\", \"fail\"]\npred = [\"pass\", \"pass\", \"fail\", \"pass\", \"fail\", \"pass\", \"pass\", \"fail\"]\n\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, p in zip(actual, pred):\n        if p == \"pass\" and a == \"pass\":\n            counts[\"tp\"] += 1\n        elif p == \"pass\" and a == \"fail\":\n            counts[\"fp\"] += 1\n        elif p == \"fail\" and a == \"fail\":\n            counts[\"tn\"] += 1\n        else:\n            counts[\"fn\"] += 1\n    return counts\n\nmatrix = confusion(actual, pred)\nprint(\"matrix:\", matrix)"
  ],
  "bad": [
    {
      "name": "returns the fixed matrix for any labels",
      "code": "actual = [\"pass\", \"fail\", \"pass\", \"pass\", \"fail\", \"fail\", \"pass\", \"fail\"]\npred = [\"pass\", \"pass\", \"fail\", \"pass\", \"fail\", \"pass\", \"pass\", \"fail\"]\n\ndef confusion(actual, pred):\n    return {\"tp\": 3, \"fp\": 2, \"tn\": 2, \"fn\": 1}\n\nmatrix = confusion(actual, pred)\nprint(\"matrix:\", matrix)"
    }
  ]
},
{
  "key": "splits:17",
  "cases": [
    {
      "set": {
        "actual": [
          "pass",
          "pass",
          "fail",
          "fail"
        ],
        "pred": [
          "pass",
          "fail",
          "fail",
          "pass"
        ]
      },
      "label": "one of each outcome"
    },
    {
      "set": {
        "actual": [
          "pass",
          "pass",
          "pass",
          "pass"
        ],
        "pred": [
          "pass",
          "pass",
          "pass",
          "pass"
        ]
      },
      "label": "perfect predictions"
    },
    {
      "set": {
        "actual": [
          "pass",
          "pass",
          "pass",
          "pass",
          "pass",
          "fail"
        ],
        "pred": [
          "pass",
          "pass",
          "pass",
          "pass",
          "fail",
          "fail"
        ]
      },
      "label": "high precision and high recall"
    }
  ],
  "good": [
    "actual = [\"pass\", \"pass\", \"pass\", \"pass\", \"pass\", \"fail\", \"fail\"]\npred = [\"pass\", \"fail\", \"fail\", \"fail\", \"fail\", \"fail\", \"fail\"]\n\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, p in zip(actual, pred):\n        if p == \"pass\" and a == \"pass\":\n            counts[\"tp\"] += 1\n        elif p == \"pass\" and a == \"fail\":\n            counts[\"fp\"] += 1\n        elif p == \"fail\" and a == \"fail\":\n            counts[\"tn\"] += 1\n        else:\n            counts[\"fn\"] += 1\n    return counts\n\ndef precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return round(tp / (tp + fp), 2)\n\ndef recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return round(tp / (tp + fn), 2)\n\nmatrix = confusion(actual, pred)\ntp = matrix[\"tp\"]\nfp = matrix[\"fp\"]\nfn = matrix[\"fn\"]\naccuracy = round((tp + matrix[\"tn\"]) / len(actual), 2)\np = precision(tp, fp)\nr = recall(tp, fn)\nprint(\"accuracy:\", accuracy)\nprint(\"precision:\", p)\nprint(\"recall:\", r)\nprint(\"high precision low recall:\", p > 0.8 and r < 0.5)"
  ],
  "bad": [
    {
      "name": "uses or instead of and for the trade-off",
      "code": "actual = [\"pass\", \"pass\", \"pass\", \"pass\", \"pass\", \"fail\", \"fail\"]\npred = [\"pass\", \"fail\", \"fail\", \"fail\", \"fail\", \"fail\", \"fail\"]\n\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, p in zip(actual, pred):\n        if p == \"pass\" and a == \"pass\":\n            counts[\"tp\"] += 1\n        elif p == \"pass\" and a == \"fail\":\n            counts[\"fp\"] += 1\n        elif p == \"fail\" and a == \"fail\":\n            counts[\"tn\"] += 1\n        else:\n            counts[\"fn\"] += 1\n    return counts\n\ndef precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return round(tp / (tp + fp), 2)\n\ndef recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return round(tp / (tp + fn), 2)\n\nmatrix = confusion(actual, pred)\ntp = matrix[\"tp\"]\nfp = matrix[\"fp\"]\nfn = matrix[\"fn\"]\naccuracy = round((tp + matrix[\"tn\"]) / len(actual), 2)\np = precision(tp, fp)\nr = recall(tp, fn)\nprint(\"accuracy:\", accuracy)\nprint(\"precision:\", p)\nprint(\"recall:\", r)\nprint(\"high precision low recall:\", p > 0.8 or r < 0.5)"
    }
  ]
},
{
  "key": "splits:20",
  "cases": [
    {
      "set": {
        "train_error": 0.6,
        "test_error": 0.45
      },
      "label": "train high and test low"
    },
    {
      "set": {
        "train_error": 0.2,
        "test_error": 0.9
      },
      "label": "train low and test high"
    }
  ],
  "good": [
    "train_error = 0.82\ntest_error = 0.78\nprint(\"train high:\", train_error > 0.5)\nprint(\"test high:\", test_error > 0.5)\nprint(\"underfit:\", train_error > 0.5 and test_error > 0.5)\nprint(\"gap:\", round(abs(test_error - train_error), 2))"
  ],
  "bad": [
    {
      "name": "calls it underfit when only one error is high",
      "code": "train_error = 0.82\ntest_error = 0.78\nprint(\"train high:\", train_error > 0.5)\nprint(\"test high:\", test_error > 0.5)\nprint(\"underfit:\", train_error > 0.5 or test_error > 0.5)\nprint(\"gap:\", round(abs(test_error - train_error), 2))"
    }
  ]
},
{
  "key": "splits:21",
  "cases": [
    {
      "set": {
        "train_error": 0.3,
        "test_error": 0.6
      },
      "label": "train error right on 0.3"
    },
    {
      "set": {
        "train_error": 0.1,
        "test_error": 0.4
      },
      "label": "train low and test low"
    }
  ],
  "good": [
    "train_error = 0.18\ntest_error = 0.62\nprint(\"train low:\", train_error < 0.3)\nprint(\"test high:\", test_error > 0.5)\nprint(\"overfit:\", train_error < 0.3 and test_error > 0.5)\nprint(\"gap:\", round(abs(test_error - train_error), 2))"
  ],
  "bad": [
    {
      "name": "allows train error up to 0.3",
      "code": "train_error = 0.18\ntest_error = 0.62\nprint(\"train low:\", train_error <= 0.3)\nprint(\"test high:\", test_error > 0.5)\nprint(\"overfit:\", train_error <= 0.3 and test_error > 0.5)\nprint(\"gap:\", round(abs(test_error - train_error), 2))"
    }
  ]
},
{
  "key": "splits:22",
  "cases": [
    {
      "set": {
        "share": [
          [
            1,
            0.9,
            0.5
          ],
          [
            2,
            0.7,
            0.6
          ],
          [
            3,
            0.5,
            0.8
          ]
        ]
      },
      "label": "test error rises at once"
    },
    {
      "set": {
        "share": [
          [
            1,
            0.5,
            0.5
          ],
          [
            2,
            0.6,
            0.4
          ]
        ]
      },
      "label": "train error goes up"
    }
  ],
  "good": [
    "share = [(1, 0.88, 0.84), (2, 0.68, 0.60), (3, 0.52, 0.51), (4, 0.34, 0.58), (5, 0.22, 0.72)]\ntrain_down = all(share[i + 1][1] < share[i][1] for i in range(len(share) - 1))\nbest = min(share, key=lambda row: row[2])\nmid = share[len(share) // 2]\nend_gap = share[-1][2] - share[-1][1]\nmid_gap = mid[2] - mid[1]\nprint(\"train curve down:\", train_down)\nprint(\"best test:\", best[0])\nprint(\"overfit gap grows:\", end_gap > mid_gap)\nprint(\"end gap:\", round(end_gap, 2))"
  ],
  "bad": [
    {
      "name": "always says the train curve falls",
      "code": "share = [(1, 0.88, 0.84), (2, 0.68, 0.60), (3, 0.52, 0.51), (4, 0.34, 0.58), (5, 0.22, 0.72)]\ntrain_down = True\nbest = min(share, key=lambda row: row[2])\nmid = share[len(share) // 2]\nend_gap = share[-1][2] - share[-1][1]\nmid_gap = mid[2] - mid[1]\nprint(\"train curve down:\", train_down)\nprint(\"best test:\", best[0])\nprint(\"overfit gap grows:\", end_gap > mid_gap)\nprint(\"end gap:\", round(end_gap, 2))"
    }
  ]
},
{
  "key": "splits:23",
  "cases": [
    {
      "set": {
        "complexity": [
          1,
          2,
          3
        ],
        "train_error": [
          0.5,
          0.4,
          0.3
        ],
        "test_error": [
          0.6,
          0.3,
          0.5
        ]
      },
      "label": "best test is complexity 2"
    },
    {
      "set": {
        "complexity": [
          2,
          4,
          6,
          8
        ],
        "train_error": [
          0.9,
          0.7,
          0.5,
          0.3
        ],
        "test_error": [
          0.8,
          0.6,
          0.55,
          0.6
        ]
      },
      "label": "best test is complexity 6"
    }
  ],
  "good": [
    "import io\nimport matplotlib.pyplot as plt\ncomplexity = [1, 2, 3, 4, 5]\ntrain_error = [0.88, 0.68, 0.52, 0.34, 0.22]\ntest_error = [0.84, 0.60, 0.51, 0.58, 0.72]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.plot(complexity, train_error, marker=\"o\", label=\"train error\")\nax.plot(complexity, test_error, marker=\"o\", label=\"test error\")\nax.set_title(\"Train and test error by complexity\")\nax.set_xlabel(\"Model complexity\")\nax.set_ylabel(\"Error\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nbest = complexity[test_error.index(min(test_error))]\nprint(\"lines:\", len(ax.lines))\nprint(\"best test:\", best)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)"
  ],
  "bad": [
    {
      "name": "prints the fixed receipt",
      "code": "import io\nimport matplotlib.pyplot as plt\ncomplexity = [1, 2, 3, 4, 5]\ntrain_error = [0.88, 0.68, 0.52, 0.34, 0.22]\ntest_error = [0.84, 0.60, 0.51, 0.58, 0.72]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.plot(complexity, train_error, marker=\"o\", label=\"train error\")\nax.plot(complexity, test_error, marker=\"o\", label=\"test error\")\nax.set_title(\"Train and test error by complexity\")\nax.set_xlabel(\"Model complexity\")\nax.set_ylabel(\"Error\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"lines: 2\")\nprint(\"best test: 3\")\nprint(\"saved in memory:\", True)"
    }
  ]
},
{
  "key": "splits:26",
  "cases": [
    {
      "set": {
        "train_size": 7,
        "val_size": 2,
        "test_size": 3
      },
      "label": "sizes 7, 2 and 3"
    },
    {
      "set": {
        "train_size": 10,
        "val_size": 5,
        "test_size": 1
      },
      "label": "sizes 10, 5 and 1"
    }
  ],
  "good": [
    "train_size = 12\nval_size = 4\ntest_size = 4\nprint(\"train:\", train_size, \"for fitting\")\nprint(\"validation:\", val_size, \"for choosing\")\nprint(\"test:\", test_size, \"for one final check\")"
  ],
  "bad": [
    {
      "name": "prints the fixed sizes",
      "code": "train_size = 12\nval_size = 4\ntest_size = 4\nprint(\"train: 12 for fitting\")\nprint(\"validation: 4 for choosing\")\nprint(\"test: 4 for one final check\")"
    }
  ]
},
{
  "key": "splits:27",
  "cases": [
    {
      "set": {
        "val_scores": {
          "rule a": 0.5,
          "rule b": 0.2,
          "rule c": 0.4
        }
      },
      "label": "rule b has the lowest score"
    },
    {
      "set": {
        "val_scores": {
          "rule a": 0.3,
          "rule b": 0.25
        }
      },
      "label": "rule b wins again"
    }
  ],
  "good": [
    "val_scores = {\"rule a\": 0.47, \"rule b\": 0.41, \"rule c\": 0.39}\nchosen = min(val_scores, key=val_scores.get)\nprint(\"validation scores:\", val_scores)\nprint(\"chosen:\", chosen)\nprint(\"test untouched:\", True)"
  ],
  "bad": [
    {
      "name": "always chooses rule c",
      "code": "val_scores = {\"rule a\": 0.47, \"rule b\": 0.41, \"rule c\": 0.39}\nchosen = min(val_scores, key=val_scores.get)\nchosen = \"rule c\"\nprint(\"validation scores:\", val_scores)\nprint(\"chosen:\", chosen)\nprint(\"test untouched:\", True)"
    }
  ]
},
{
  "key": "splits:28",
  "cases": [
    {
      "set": {
        "chosen": "rule a"
      },
      "label": "chosen rule a"
    },
    {
      "set": {
        "chosen": "rule c",
        "test_scores": {
          "rule a": 0.2,
          "rule b": 0.3,
          "rule c": 0.9
        }
      },
      "label": "chosen rule c with other scores"
    }
  ],
  "good": [
    "chosen = \"rule b\"\ntest_scores = {\"rule a\": 0.36, \"rule b\": 0.41, \"rule c\": 0.34}\nprint(\"chosen from validation:\", chosen)\nprint(\"final test score:\", test_scores[chosen])\nprint(\"checked once:\", True)"
  ],
  "bad": [
    {
      "name": "prints the fixed score 0.41",
      "code": "chosen = \"rule b\"\ntest_scores = {\"rule a\": 0.36, \"rule b\": 0.41, \"rule c\": 0.34}\nprint(\"chosen from validation:\", chosen)\nprint(\"final test score: 0.41\")\nprint(\"checked once:\", True)"
    }
  ]
},
{
  "key": "splits:29",
  "cases": [
    {
      "set": {
        "val_scores": {
          "rule a": 0.4,
          "rule b": 0.5,
          "rule c": 0.3
        },
        "test_scores": {
          "rule a": 0.9,
          "rule b": 0.2,
          "rule c": 0.6
        }
      },
      "label": "validation picks rule c and test likes rule a"
    },
    {
      "set": {
        "val_scores": {
          "rule a": 0.6,
          "rule b": 0.4,
          "rule c": 0.8
        },
        "test_scores": {
          "rule a": 0.3,
          "rule b": 0.5,
          "rule c": 0.4
        }
      },
      "label": "both picks are rule b"
    }
  ],
  "good": [
    "val_scores = {\"rule a\": 0.52, \"rule b\": 0.47, \"rule c\": 0.55}\ntest_scores = {\"rule a\": 0.45, \"rule b\": 0.44, \"rule c\": 0.49}\nval_pick = min(val_scores, key=val_scores.get)\ntest_best = max(test_scores, key=test_scores.get)\nprint(\"validation pick:\", val_pick)\nprint(\"best on test:\", test_best)\nprint(\"test score of validation pick:\", test_scores[val_pick])\nprint(\"test score of test pick:\", test_scores[test_best])\nprint(\"tuning on test inflates:\", test_scores[test_best] > test_scores[val_pick])"
  ],
  "bad": [
    {
      "name": "prints the fixed picks",
      "code": "val_scores = {\"rule a\": 0.52, \"rule b\": 0.47, \"rule c\": 0.55}\ntest_scores = {\"rule a\": 0.45, \"rule b\": 0.44, \"rule c\": 0.49}\nval_pick = min(val_scores, key=val_scores.get)\ntest_best = max(test_scores, key=test_scores.get)\nprint(\"validation pick: rule b\")\nprint(\"best on test: rule c\")\nprint(\"test score of validation pick: 0.44\")\nprint(\"test score of test pick: 0.49\")\nprint(\"tuning on test inflates:\", True)"
    }
  ]
},
{
  "key": "splits:31",
  "cases": [
    {
      "set": {
        "rows": [
          [
            100.0,
            "fail"
          ],
          [
            100.5,
            "pass"
          ],
          [
            101.0,
            "pass"
          ],
          [
            101.5,
            "fail"
          ],
          [
            102.0,
            "pass"
          ],
          [
            102.5,
            "pass"
          ],
          [
            103.0,
            "fail"
          ],
          [
            103.5,
            "pass"
          ],
          [
            104.0,
            "pass"
          ],
          [
            104.5,
            "fail"
          ],
          [
            105.0,
            "pass"
          ],
          [
            105.5,
            "pass"
          ],
          [
            106.0,
            "fail"
          ],
          [
            106.5,
            "pass"
          ],
          [
            107.0,
            "pass"
          ],
          [
            107.5,
            "fail"
          ],
          [
            108.0,
            "pass"
          ],
          [
            108.5,
            "pass"
          ],
          [
            109.0,
            "fail"
          ],
          [
            109.5,
            "pass"
          ],
          [
            110.0,
            "pass"
          ],
          [
            110.5,
            "fail"
          ],
          [
            111.0,
            "pass"
          ],
          [
            111.5,
            "pass"
          ]
        ]
      },
      "label": "24 other rows"
    },
    {
      "set": {
        "rows": [
          [
            0.0,
            "fail"
          ],
          [
            1.0,
            "fail"
          ],
          [
            2.0,
            "fail"
          ],
          [
            3.0,
            "fail"
          ],
          [
            4.0,
            "fail"
          ],
          [
            5.0,
            "fail"
          ],
          [
            6.0,
            "fail"
          ],
          [
            7.0,
            "fail"
          ],
          [
            8.0,
            "fail"
          ],
          [
            9.0,
            "fail"
          ],
          [
            10.0,
            "fail"
          ],
          [
            11.0,
            "fail"
          ],
          [
            12.0,
            "fail"
          ],
          [
            13.0,
            "fail"
          ],
          [
            14.0,
            "fail"
          ],
          [
            15.0,
            "fail"
          ],
          [
            16.0,
            "fail"
          ],
          [
            17.0,
            "fail"
          ],
          [
            18.0,
            "fail"
          ],
          [
            19.0,
            "fail"
          ],
          [
            20.0,
            "fail"
          ],
          [
            21.0,
            "fail"
          ],
          [
            22.0,
            "fail"
          ],
          [
            23.0,
            "fail"
          ]
        ]
      },
      "label": "24 rows labelled fail"
    }
  ],
  "good": [
    "import random\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\nprint(\"order:\", order)\nprint(\"all:\", len(rows), \"train:\", len(train_rows), \"test:\", len(test_rows))\nprint(\"first test:\", test_rows[0])\nprint(\"last test:\", test_rows[-1])"
  ],
  "bad": [
    {
      "name": "prints the fixed split",
      "code": "import random\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\nprint(\"order: [5, 18, 22, 15, 7, 14, 23, 21, 6, 19, 13, 16, 8, 0, 9, 11, 3, 17, 2, 1, 20, 12, 4, 10]\")\nprint(\"all: 24 train: 18 test: 6\")\nprint(\"first test: (2.0, 'fail')\")\nprint(\"last test: (6.0, 'pass')\")"
    }
  ]
},
{
  "key": "splits:32",
  "cases": [
    {
      "set": {
        "majority": "fail"
      },
      "label": "majority forced to fail"
    },
    {
      "set": {
        "predictions": [
          "pass",
          "fail",
          "pass",
          "fail",
          "pass",
          "fail"
        ]
      },
      "label": "mixed predictions"
    }
  ],
  "good": [
    "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\npredictions = [majority] * len(test_rows)\naccuracy = round(sum(p == t for p, t in zip(predictions, test_labels)) / len(test_labels), 2)\nprint(\"majority:\", majority)\nprint(\"predictions:\", predictions)\nprint(\"accuracy:\", accuracy)"
  ],
  "bad": [
    {
      "name": "always predicts pass",
      "code": "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\npredictions = [\"pass\"] * len(test_rows)\naccuracy = round(sum(p == t for p, t in zip(predictions, test_labels)) / len(test_labels), 2)\nprint(\"majority:\", majority)\nprint(\"predictions:\", predictions)\nprint(\"accuracy:\", accuracy)"
    },
    {
      "name": "always reports accuracy 0.5",
      "code": "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\npredictions = [majority] * len(test_rows)\naccuracy = 0.5\nprint(\"majority:\", majority)\nprint(\"predictions:\", predictions)\nprint(\"accuracy:\", accuracy)"
    }
  ]
},
{
  "key": "splits:34",
  "cases": [
    {
      "set": {
        "majority": "fail"
      },
      "label": "majority forced to fail"
    },
    {
      "call": "print(confusion([\"pass\", \"pass\", \"fail\", \"fail\"], [\"pass\", \"fail\", \"fail\", \"pass\"]))",
      "label": "one of each outcome"
    }
  ],
  "good": [
    "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, p in zip(actual, pred):\n        if p == \"pass\" and a == \"pass\":\n            counts[\"tp\"] += 1\n        elif p == \"pass\" and a == \"fail\":\n            counts[\"fp\"] += 1\n        elif p == \"fail\" and a == \"fail\":\n            counts[\"tn\"] += 1\n        else:\n            counts[\"fn\"] += 1\n    return counts\n\nbase_pred = [majority] * len(test_rows)\nmatrix = confusion(test_labels, base_pred)\nprint(\"baseline matrix:\", matrix)"
  ],
  "bad": [
    {
      "name": "always predicts pass",
      "code": "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, p in zip(actual, pred):\n        if p == \"pass\" and a == \"pass\":\n            counts[\"tp\"] += 1\n        elif p == \"pass\" and a == \"fail\":\n            counts[\"fp\"] += 1\n        elif p == \"fail\" and a == \"fail\":\n            counts[\"tn\"] += 1\n        else:\n            counts[\"fn\"] += 1\n    return counts\n\nbase_pred = [\"pass\"] * len(test_rows)\nmatrix = confusion(test_labels, base_pred)\nprint(\"baseline matrix:\", matrix)"
    }
  ]
},
{
  "key": "splits:35",
  "cases": [
    {
      "set": {
        "rows": [
          [
            6.0,
            "pass"
          ],
          [
            4.0,
            "pass"
          ],
          [
            5.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            8.0,
            "fail"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            1.0,
            "fail"
          ],
          [
            6.0,
            "pass"
          ],
          [
            2.0,
            "fail"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            7.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ],
          [
            6.0,
            "pass"
          ]
        ]
      },
      "label": "test rows include 5.0 hours and mixed labels"
    }
  ],
  "good": [
    "import random\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\ntest_labels = [label for hours, label in test_rows]\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, p in zip(actual, pred):\n        if p == \"pass\" and a == \"pass\":\n            counts[\"tp\"] += 1\n        elif p == \"pass\" and a == \"fail\":\n            counts[\"fp\"] += 1\n        elif p == \"fail\" and a == \"fail\":\n            counts[\"tn\"] += 1\n        else:\n            counts[\"fn\"] += 1\n    return counts\n\nrule_predictions = [\"pass\" if hours >= 5.0 else \"fail\" for hours, label in test_rows]\nmatrix = confusion(test_labels, rule_predictions)\nprint(\"rule matrix:\", matrix)"
  ],
  "bad": [
    {
      "name": "uses the fixed predictions",
      "code": "import random\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\ntest_labels = [label for hours, label in test_rows]\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, p in zip(actual, pred):\n        if p == \"pass\" and a == \"pass\":\n            counts[\"tp\"] += 1\n        elif p == \"pass\" and a == \"fail\":\n            counts[\"fp\"] += 1\n        elif p == \"fail\" and a == \"fail\":\n            counts[\"tn\"] += 1\n        else:\n            counts[\"fn\"] += 1\n    return counts\n\nrule_predictions = [\"fail\", \"fail\", \"fail\", \"pass\", \"fail\", \"pass\"]\nmatrix = confusion(test_labels, rule_predictions)\nprint(\"rule matrix:\", matrix)"
    },
    {
      "name": "uses > 5.0 instead of >= 5.0",
      "code": "import random\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n    (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n    (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n    (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n    (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[i] for i in order[:18]]\ntest_rows = [rows[i] for i in order[18:]]\ntest_labels = [label for hours, label in test_rows]\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, p in zip(actual, pred):\n        if p == \"pass\" and a == \"pass\":\n            counts[\"tp\"] += 1\n        elif p == \"pass\" and a == \"fail\":\n            counts[\"fp\"] += 1\n        elif p == \"fail\" and a == \"fail\":\n            counts[\"tn\"] += 1\n        else:\n            counts[\"fn\"] += 1\n    return counts\n\nrule_predictions = [\"pass\" if hours > 5.0 else \"fail\" for hours, label in test_rows]\nmatrix = confusion(test_labels, rule_predictions)\nprint(\"rule matrix:\", matrix)"
    }
  ]
},
{
  "key": "splits:37",
  "cases": [
    {
      "set": {
        "base_matrix": {
          "tp": 0,
          "fp": 0,
          "tn": 5,
          "fn": 2
        },
        "rule_matrix": {
          "tp": 4,
          "fp": 1,
          "tn": 0,
          "fn": 3
        }
      },
      "label": "zero denominators on the baseline"
    },
    {
      "set": {
        "rule_matrix": {
          "tp": 3,
          "fp": 0,
          "tn": 2,
          "fn": 0
        }
      },
      "label": "rule has no misses"
    },
    {
      "call": "print(precision(0, 0), recall(0, 0))",
      "label": "zero over zero guards"
    }
  ],
  "good": [
    "base_matrix = {\"tp\": 3, \"fp\": 3, \"tn\": 0, \"fn\": 0}\nrule_matrix = {\"tp\": 2, \"fp\": 0, \"tn\": 3, \"fn\": 1}\n\ndef precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return round(tp / (tp + fp), 2)\n\ndef recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return round(tp / (tp + fn), 2)\n\nbp = precision(base_matrix[\"tp\"], base_matrix[\"fp\"])\nbr = recall(base_matrix[\"tp\"], base_matrix[\"fn\"])\nrp = precision(rule_matrix[\"tp\"], rule_matrix[\"fp\"])\nrr = recall(rule_matrix[\"tp\"], rule_matrix[\"fn\"])\nprint(\"baseline precision, recall:\", bp, br)\nprint(\"rule precision, recall:\", rp, rr)\nprint(\"rule higher precision:\", rp > bp)\nprint(\"baseline higher recall:\", br > rr)"
  ],
  "bad": [
    {
      "name": "has no zero guards",
      "code": "base_matrix = {\"tp\": 3, \"fp\": 3, \"tn\": 0, \"fn\": 0}\nrule_matrix = {\"tp\": 2, \"fp\": 0, \"tn\": 3, \"fn\": 1}\n\ndef precision(tp, fp):\n    return round(tp / (tp + fp), 2)\n\ndef recall(tp, fn):\n    return round(tp / (tp + fn), 2)\n\nbp = precision(base_matrix[\"tp\"], base_matrix[\"fp\"])\nbr = recall(base_matrix[\"tp\"], base_matrix[\"fn\"])\nrp = precision(rule_matrix[\"tp\"], rule_matrix[\"fp\"])\nrr = recall(rule_matrix[\"tp\"], rule_matrix[\"fn\"])\nprint(\"baseline precision, recall:\", bp, br)\nprint(\"rule precision, recall:\", rp, rr)\nprint(\"rule higher precision:\", rp > bp)\nprint(\"baseline higher recall:\", br > rr)"
    },
    {
      "name": "prints the fixed pairs",
      "code": "base_matrix = {\"tp\": 3, \"fp\": 3, \"tn\": 0, \"fn\": 0}\nrule_matrix = {\"tp\": 2, \"fp\": 0, \"tn\": 3, \"fn\": 1}\n\ndef precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return round(tp / (tp + fp), 2)\n\ndef recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return round(tp / (tp + fn), 2)\n\nbp = precision(base_matrix[\"tp\"], base_matrix[\"fp\"])\nbr = recall(base_matrix[\"tp\"], base_matrix[\"fn\"])\nrp = precision(rule_matrix[\"tp\"], rule_matrix[\"fp\"])\nrr = recall(rule_matrix[\"tp\"], rule_matrix[\"fn\"])\nprint(\"baseline precision, recall: 0.5 1.0\")\nprint(\"rule precision, recall: 1.0 0.67\")\nprint(\"rule higher precision:\", True)\nprint(\"baseline higher recall:\", True)"
    }
  ]
},
{
  "key": "splits:39",
  "cases": [
    {
      "set": {
        "batch": {
          "baseline accuracy": 0.75,
          "rule accuracy": 0.5,
          "baseline matrix": {
            "tp": 1,
            "fp": 2,
            "tn": 2,
            "fn": 1
          },
          "rule matrix": {
            "tp": 2,
            "fp": 2,
            "tn": 1,
            "fn": 1
          }
        }
      },
      "label": "batch differs from fold"
    },
    {
      "set": {
        "fold": {
          "baseline accuracy": 0.6,
          "rule accuracy": 0.4,
          "baseline matrix": {
            "tp": 0,
            "fp": 0,
            "tn": 0,
            "fn": 0
          },
          "rule matrix": {
            "tp": 0,
            "fp": 0,
            "tn": 0,
            "fn": 0
          }
        }
      },
      "label": "fold differs from batch"
    }
  ],
  "good": [
    "import random\nfrom collections import Counter\n\ndef run():\n    rows = [\n        (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n        (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n        (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n        (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n        (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n        (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n    ]\n    order = list(range(len(rows)))\n    random.Random(7).shuffle(order)\n    train_rows = [rows[i] for i in order[:18]]\n    test_rows = [rows[i] for i in order[18:]]\n    train_labels = [label for hours, label in train_rows]\n    test_labels = [label for hours, label in test_rows]\n    majority = Counter(train_labels).most_common(1)[0][0]\n    base_pred = [majority] * len(test_rows)\n    base_acc = round(sum(p == t for p, t in zip(base_pred, test_labels)) / len(test_labels), 2)\n    def confusion(actual, pred):\n        counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n        for a, p in zip(actual, pred):\n            if p == \"pass\" and a == \"pass\":\n                counts[\"tp\"] += 1\n            elif p == \"pass\" and a == \"fail\":\n                counts[\"fp\"] += 1\n            elif p == \"fail\" and a == \"fail\":\n                counts[\"tn\"] += 1\n            else:\n                counts[\"fn\"] += 1\n        return counts\n    base_matrix = confusion(test_labels, base_pred)\n    rule_predictions = [\"pass\" if hours >= 5.0 else \"fail\" for hours, label in test_rows]\n    rule_acc = round(sum(p == t for p, t in zip(rule_predictions, test_labels)) / len(test_labels), 2)\n    rule_matrix = confusion(test_labels, rule_predictions)\n    return {\"baseline accuracy\": base_acc, \"rule accuracy\": rule_acc, \"baseline matrix\": base_matrix, \"rule matrix\": rule_matrix}\n\nbatch = run()\nfold = run()\nprint(\"match:\", batch == fold)\nprint(\"baseline accuracy:\", batch[\"baseline accuracy\"])\nprint(\"rule accuracy:\", batch[\"rule accuracy\"])\nprint(\"baseline matrix:\", batch[\"baseline matrix\"])\nprint(\"rule matrix:\", batch[\"rule matrix\"])"
  ],
  "bad": [
    {
      "name": "always says the runs match",
      "code": "import random\nfrom collections import Counter\n\ndef run():\n    rows = [\n        (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"),\n        (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"),\n        (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"),\n        (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"),\n        (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n        (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\"),\n    ]\n    order = list(range(len(rows)))\n    random.Random(7).shuffle(order)\n    train_rows = [rows[i] for i in order[:18]]\n    test_rows = [rows[i] for i in order[18:]]\n    train_labels = [label for hours, label in train_rows]\n    test_labels = [label for hours, label in test_rows]\n    majority = Counter(train_labels).most_common(1)[0][0]\n    base_pred = [majority] * len(test_rows)\n    base_acc = round(sum(p == t for p, t in zip(base_pred, test_labels)) / len(test_labels), 2)\n    def confusion(actual, pred):\n        counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n        for a, p in zip(actual, pred):\n            if p == \"pass\" and a == \"pass\":\n                counts[\"tp\"] += 1\n            elif p == \"pass\" and a == \"fail\":\n                counts[\"fp\"] += 1\n            elif p == \"fail\" and a == \"fail\":\n                counts[\"tn\"] += 1\n            else:\n                counts[\"fn\"] += 1\n        return counts\n    base_matrix = confusion(test_labels, base_pred)\n    rule_predictions = [\"pass\" if hours >= 5.0 else \"fail\" for hours, label in test_rows]\n    rule_acc = round(sum(p == t for p, t in zip(rule_predictions, test_labels)) / len(test_labels), 2)\n    rule_matrix = confusion(test_labels, rule_predictions)\n    return {\"baseline accuracy\": base_acc, \"rule accuracy\": rule_acc, \"baseline matrix\": base_matrix, \"rule matrix\": rule_matrix}\n\nbatch = run()\nfold = run()\n_ = batch == fold\nprint(\"match:\", True)\nprint(\"baseline accuracy:\", batch[\"baseline accuracy\"])\nprint(\"rule accuracy:\", batch[\"rule accuracy\"])\nprint(\"baseline matrix:\", batch[\"baseline matrix\"])\nprint(\"rule matrix:\", batch[\"rule matrix\"])"
    }
  ]
},
{
  "key": "splits:19",
  "cases": [
    {
      "set": {
        "subset": [
          [
            1,
            0.9,
            0.5
          ],
          [
            2,
            0.6,
            0.55
          ],
          [
            3,
            0.4,
            0.6
          ],
          [
            4,
            0.3,
            0.7
          ]
        ]
      },
      "label": "best test is complexity 1"
    },
    {
      "set": {
        "subset": [
          [
            1,
            0.7,
            0.4
          ],
          [
            2,
            0.5,
            0.3
          ],
          [
            3,
            0.4,
            0.5
          ],
          [
            4,
            0.45,
            0.42
          ]
        ]
      },
      "label": "best test is complexity 2 and test does not rise at end"
    },
    {
      "set": {
        "subset": [
          [
            1,
            0.2,
            0.3
          ],
          [
            2,
            0.5,
            0.4
          ],
          [
            3,
            0.6,
            0.45
          ],
          [
            4,
            0.8,
            0.6
          ]
        ]
      },
      "label": "train rises at the end"
    }
  ],
  "good": [
    "subset = [(1, 0.88, 0.84), (2, 0.68, 0.6), (3, 0.52, 0.51), (4, 0.34, 0.58), (5, 0.22, 0.72)]\nfor complexity, train, test in subset:\n    print(f\"complexity {complexity}: train {train} test {test}\")\nportion = min(subset, key=lambda row: row[2])\nprint(\"best test:\", portion[0], portion[2])\nprint(\"train falls:\", subset[-1][1] < subset[0][1])\nprint(\"test rises at end:\", subset[-1][2] > subset[2][2])"
  ],
  "bad": [
    {
      "name": "prints the shown best row and flags",
      "code": "subset = [(1, 0.88, 0.84), (2, 0.68, 0.6), (3, 0.52, 0.51), (4, 0.34, 0.58), (5, 0.22, 0.72)]\nfor complexity, train, test in subset:\n    print(f\"complexity {complexity}: train {train} test {test}\")\nportion = min(subset, key=lambda row: row[2])\nprint(\"best test:\", 3, 0.51)\nprint(\"train falls:\", True)\nprint(\"test rises at end:\", True)"
    }
  ]
},
{
  key: "splits:33",
  cases: [
    { set: { rows: [[1.0, "pass"], [2.0, "pass"], [3.0, "pass"], [4.0, "fail"], [5.0, "fail"], [6.0, "fail"], [7.0, "pass"], [8.0, "pass"], [9.0, "pass"], [10.0, "pass"], [11.0, "fail"], [12.0, "fail"], [13.0, "pass"], [14.0, "pass"], [15.0, "fail"], [16.0, "fail"], [17.0, "pass"], [18.0, "pass"], [19.0, "fail"], [20.0, "fail"], [21.0, "pass"], [22.0, "pass"], [23.0, "pass"], [24.0, "pass"]] }, label: "a different 24-row study" },
    { set: { rows: [[5.0, "pass"], [6.0, "pass"], [7.0, "pass"], [8.0, "pass"], [9.0, "pass"], [10.0, "pass"], [11.0, "pass"], [12.0, "pass"], [13.0, "pass"], [14.0, "pass"], [15.0, "pass"], [16.0, "pass"], [17.0, "pass"], [18.0, "pass"], [19.0, "pass"], [20.0, "pass"], [21.0, "pass"], [22.0, "pass"], [23.0, "pass"], [24.0, "pass"], [25.0, "pass"], [26.0, "pass"], [27.0, "pass"], [28.0, "pass"]] }, label: "every row pass and five hours or more" }
  ],
  good: [
    `import random
from collections import Counter
rows = [[1.0, "fail"], [1.5, "fail"], [2.0, "fail"], [2.5, "fail"], [3.0, "fail"], [3.5, "fail"], [4.0, "fail"], [4.5, "fail"], [5.0, "pass"], [5.5, "pass"], [6.0, "pass"], [6.5, "pass"], [7.0, "pass"], [7.5, "pass"], [8.0, "pass"], [8.5, "pass"], [9.0, "pass"], [9.5, "pass"], [10.0, "pass"], [10.5, "pass"], [3.5, "pass"], [4.0, "pass"], [6.0, "fail"], [6.5, "fail"]]
order = list(range(len(rows)))
random.Random(7).shuffle(order)
train_rows = [rows[i] for i in order[:18]]
test_rows = [rows[i] for i in order[18:]]
train_labels = [label for hours, label in train_rows]
test_labels = [label for hours, label in test_rows]
majority = Counter(train_labels).most_common(1)[0][0]
rule_predictions = ["pass" if hours >= 5.0 else "fail" for hours, label in test_rows]
accuracy = round(sum(a == b for a, b in zip(rule_predictions, test_labels)) / len(test_labels), 2)
print("threshold:", 5.0)
print("predictions:", rule_predictions)
print("accuracy:", accuracy)`,
    `import random
from collections import Counter
rows = [[1.0, "fail"], [1.5, "fail"], [2.0, "fail"], [2.5, "fail"], [3.0, "fail"], [3.5, "fail"], [4.0, "fail"], [4.5, "fail"], [5.0, "pass"], [5.5, "pass"], [6.0, "pass"], [6.5, "pass"], [7.0, "pass"], [7.5, "pass"], [8.0, "pass"], [8.5, "pass"], [9.0, "pass"], [9.5, "pass"], [10.0, "pass"], [10.5, "pass"], [3.5, "pass"], [4.0, "pass"], [6.0, "fail"], [6.5, "fail"]]
order = list(range(len(rows)))
random.Random(7).shuffle(order)
test_rows = [rows[i] for i in order[18:]]
test_labels = [label for hours, label in test_rows]
predictions = []
hits = 0
for hours, label in test_rows:
    guess = "pass" if hours >= 5.0 else "fail"
    predictions.append(guess)
    if guess == label:
        hits += 1
print("threshold:", 5.0)
print("predictions:", predictions)
print("accuracy:", round(hits / len(test_rows), 2))`
  ],
  bad: [
    {
      name: "prints the shown threshold report",
      code: `import random
from collections import Counter
rows = [[1.0, "fail"], [1.5, "fail"], [2.0, "fail"], [2.5, "fail"], [3.0, "fail"], [3.5, "fail"], [4.0, "fail"], [4.5, "fail"], [5.0, "pass"], [5.5, "pass"], [6.0, "pass"], [6.5, "pass"], [7.0, "pass"], [7.5, "pass"], [8.0, "pass"], [8.5, "pass"], [9.0, "pass"], [9.5, "pass"], [10.0, "pass"], [10.5, "pass"], [3.5, "pass"], [4.0, "pass"], [6.0, "fail"], [6.5, "fail"]]
order = list(range(len(rows)))
random.Random(7).shuffle(order)
test_rows = [rows[i] for i in order[18:]]
test_labels = [label for hours, label in test_rows]
rule_predictions = ["pass" if hours >= 5.0 else "fail" for hours, label in test_rows]
_unused = round(len(rule_predictions) / 100, 2)
print("threshold: 5.0")
print("predictions: ['fail', 'fail', 'fail', 'pass', 'fail', 'pass']")
print("accuracy: 0.83")`
    }
  ]
},
{
  key: "splits:38",
  cases: [
    { set: { rows: [[1.0, "pass"], [2.0, "pass"], [3.0, "pass"], [4.0, "fail"], [5.0, "fail"], [6.0, "fail"], [7.0, "pass"], [8.0, "pass"], [9.0, "pass"], [10.0, "pass"], [11.0, "fail"], [12.0, "fail"], [13.0, "pass"], [14.0, "pass"], [15.0, "fail"], [16.0, "fail"], [17.0, "pass"], [18.0, "pass"], [19.0, "fail"], [20.0, "fail"], [21.0, "pass"], [22.0, "pass"], [23.0, "pass"], [24.0, "pass"]] }, label: "a different 24-row study" },
    { set: { rows: [[5.0, "pass"], [6.0, "pass"], [7.0, "pass"], [8.0, "pass"], [9.0, "pass"], [10.0, "pass"], [11.0, "pass"], [12.0, "pass"], [13.0, "pass"], [14.0, "pass"], [15.0, "pass"], [16.0, "pass"], [17.0, "pass"], [18.0, "pass"], [19.0, "pass"], [20.0, "pass"], [21.0, "pass"], [22.0, "pass"], [23.0, "pass"], [24.0, "pass"], [25.0, "pass"], [26.0, "pass"], [27.0, "pass"], [28.0, "pass"]] }, label: "a tie where both models score 1.0" }
  ],
  good: [
    `import random
from collections import Counter
rows = [[1.0, "fail"], [1.5, "fail"], [2.0, "fail"], [2.5, "fail"], [3.0, "fail"], [3.5, "fail"], [4.0, "fail"], [4.5, "fail"], [5.0, "pass"], [5.5, "pass"], [6.0, "pass"], [6.5, "pass"], [7.0, "pass"], [7.5, "pass"], [8.0, "pass"], [8.5, "pass"], [9.0, "pass"], [9.5, "pass"], [10.0, "pass"], [10.5, "pass"], [3.5, "pass"], [4.0, "pass"], [6.0, "fail"], [6.5, "fail"]]
order = list(range(len(rows)))
random.Random(7).shuffle(order)
train_rows = [rows[i] for i in order[:18]]
test_rows = [rows[i] for i in order[18:]]
train_labels = [label for hours, label in train_rows]
test_labels = [label for hours, label in test_rows]
majority = Counter(train_labels).most_common(1)[0][0]
def confusion(actual, pred):
    counts = {"tp": 0, "fp": 0, "tn": 0, "fn": 0}
    for a, p in zip(actual, pred):
        if p == "pass" and a == "pass":
            counts["tp"] += 1
        elif p == "pass" and a == "fail":
            counts["fp"] += 1
        elif p == "fail" and a == "fail":
            counts["tn"] += 1
        else:
            counts["fn"] += 1
    return counts
def accuracy(actual, pred):
    matrix = confusion(actual, pred)
    return round((matrix["tp"] + matrix["tn"]) / len(actual), 2)
base_pred = [majority] * len(test_labels)
rule_pred = ["pass" if hours >= 5.0 else "fail" for hours, label in test_rows]
base_acc = accuracy(test_labels, base_pred)
rule_acc = accuracy(test_labels, rule_pred)
print(f"baseline accuracy: {base_acc} matrix: {confusion(test_labels, base_pred)}")
print(f"rule accuracy: {rule_acc} matrix: {confusion(test_labels, rule_pred)}")
winner = "threshold rule" if rule_acc > base_acc else "baseline"
print("winner:", winner)`
  ],
  bad: [
    {
      name: "prints the shown comparison lines",
      code: `import random
from collections import Counter
rows = [[1.0, "fail"], [1.5, "fail"], [2.0, "fail"], [2.5, "fail"], [3.0, "fail"], [3.5, "fail"], [4.0, "fail"], [4.5, "fail"], [5.0, "pass"], [5.5, "pass"], [6.0, "pass"], [6.5, "pass"], [7.0, "pass"], [7.5, "pass"], [8.0, "pass"], [8.5, "pass"], [9.0, "pass"], [9.5, "pass"], [10.0, "pass"], [10.5, "pass"], [3.5, "pass"], [4.0, "pass"], [6.0, "fail"], [6.5, "fail"]]
order = list(range(len(rows)))
random.Random(7).shuffle(order)
test_rows = [rows[i] for i in order[18:]]
test_labels = [label for hours, label in test_rows]
def confusion(actual, pred):
    return {"tp": 0, "fp": 0, "tn": 0, "fn": 0}
rule_pred = ["pass" if hours >= 5.0 else "fail" for hours, label in test_rows]
_unused = confusion(test_labels, rule_pred)
print("baseline accuracy: 0.5 matrix: {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0}")
print("rule accuracy: 0.83 matrix: {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1}")
print("winner:", "threshold rule")`
    },
    {
      name: "calls a tie a threshold rule win",
      code: `import random
from collections import Counter
rows = [[1.0, "fail"], [1.5, "fail"], [2.0, "fail"], [2.5, "fail"], [3.0, "fail"], [3.5, "fail"], [4.0, "fail"], [4.5, "fail"], [5.0, "pass"], [5.5, "pass"], [6.0, "pass"], [6.5, "pass"], [7.0, "pass"], [7.5, "pass"], [8.0, "pass"], [8.5, "pass"], [9.0, "pass"], [9.5, "pass"], [10.0, "pass"], [10.5, "pass"], [3.5, "pass"], [4.0, "pass"], [6.0, "fail"], [6.5, "fail"]]
order = list(range(len(rows)))
random.Random(7).shuffle(order)
train_rows = [rows[i] for i in order[:18]]
test_rows = [rows[i] for i in order[18:]]
train_labels = [label for hours, label in train_rows]
test_labels = [label for hours, label in test_rows]
majority = Counter(train_labels).most_common(1)[0][0]
def confusion(actual, pred):
    counts = {"tp": 0, "fp": 0, "tn": 0, "fn": 0}
    for a, p in zip(actual, pred):
        if p == "pass" and a == "pass":
            counts["tp"] += 1
        elif p == "pass" and a == "fail":
            counts["fp"] += 1
        elif p == "fail" and a == "fail":
            counts["tn"] += 1
        else:
            counts["fn"] += 1
    return counts
def accuracy(actual, pred):
    matrix = confusion(actual, pred)
    return round((matrix["tp"] + matrix["tn"]) / len(actual), 2)
base_pred = [majority] * len(test_labels)
rule_pred = ["pass" if hours >= 5.0 else "fail" for hours, label in test_rows]
base_acc = accuracy(test_labels, base_pred)
rule_acc = accuracy(test_labels, rule_pred)
print(f"baseline accuracy: {base_acc} matrix: {confusion(test_labels, base_pred)}")
print(f"rule accuracy: {rule_acc} matrix: {confusion(test_labels, rule_pred)}")
winner = "threshold rule" if rule_acc >= base_acc else "baseline"
print("winner:", winner)`
    }
  ]
}
];
