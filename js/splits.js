// Splitting Data and Judging a Model: a seeded train/test split, mean
// and last-value baselines, MAE and RMSE by hand, label accuracy,
// the majority baseline, a loop-built confusion matrix, precision and
// recall with zero guards, train and test error curves, underfitting,
// overfitting, validation and a 24-row study project. 33 lessons, six
// challenges and the exit last.

export const SPLITS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "seen data is not enough",
    "ref": {
      "title": "seen and unseen rows",
      "text": "A model can do well on the rows it learned from and still fail on new rows. A perfect training score tells you that the model fit the old rows.",
      "code": "train = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]\nnew = [1, 1, 0, 0, 1, 0, 0, 1, 0, 0]\nprint(\"train accuracy:\", round(sum(train) / len(train), 2))\nprint(\"new accuracy:\", round(sum(new) / len(new), 2))",
      "line": "A model can do well on the rows it learned from and still fail on new rows"
    },
    "lesson": {
      "lead": "Compare a training score with a score on new rows.",
      "steps": [
        "Make a list of training scores and a list of new scores.",
        "Print the mean of each list.",
        "Print the gap between the two scores."
      ],
      "code": "train = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]\nnew = [1, 1, 0, 0, 1, 0, 0, 1, 0, 0]\nprint(\"train accuracy:\", round(sum(train) / len(train), 2))\nprint(\"new accuracy:\", round(sum(new) / len(new), 2))\nprint(\"gap:\", round((sum(train) - sum(new)) / len(train), 2))",
      "tip": "A perfect score on old rows is not proof. You need rows that the model did not learn from.",
      "output": "train accuracy: 1.0\nnew accuracy: 0.4\ngap: 0.6\n"
    },
    "task": "Set {{v:train}} = [{{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}] and {{v:new}} = [{{n:1}}, {{n:1}}, {{n:1}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:0}}]. Print {{s:\"train accuracy:\"}} rounded to {{n:2}} decimals, {{s:\"new accuracy:\"}} rounded to {{n:2}} decimals, and {{s:\"gap:\"}} the training score minus the new score, rounded to {{n:2}} decimals. Print these lines: {{out:train accuracy: 1.0\\nnew accuracy: 0.5\\ngap: 0.5}}.",
    "expected": "train accuracy: 1.0\nnew accuracy: 0.5\ngap: 0.5",
    "hint": "Divide sum(train) by len(train) and sum(new) by len(new), then subtract the two scores and round.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*train accuracy:)(?=[^]*new accuracy:)(?=[^]*gap:)/,
      "message": "Compare the training score with the score on new rows and print the gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "split rows by hand with slices",
    "ref": {
      "title": "slice the rows",
      "text": "The simplest train/test split uses list slices. Keep the first rows for training and the last rows for testing.",
      "code": "rows = list(range(1, 26))\ntrain = rows[:20]\ntest = rows[-5:]\nprint(\"train:\", len(train), train[0], train[-1])\nprint(\"test:\", len(test), test[0], test[-1])",
      "line": "The simplest train/test split uses list slices"
    },
    "lesson": {
      "lead": "Use slices to split 25 rows into the first 20 for training and the last 5 for testing.",
      "steps": [
        "Make rows = list(range(1, 26)).",
        "Set train = rows[:20] and test = rows[-5:].",
        "Print the length, first and last row of each part."
      ],
      "code": "rows = list(range(1, 26))\ntrain = rows[:20]\ntest = rows[-5:]\nprint(\"all:\", len(rows))\nprint(\"train:\", len(train), train[0], train[-1])\nprint(\"test:\", len(test), test[0], test[-1])",
      "tip": "The two slices do not overlap. Every row is in exactly one side. The test rows are now held out.",
      "output": "all: 25\ntrain: 20 1 20\ntest: 5 21 25\n"
    },
    "task": "Make {{v:rows}} = {{fn:list}} of {{fn:range}} from {{n:1}} to {{n:20}}. Use a slice for the first {{n:16}} rows as {{v:train}} and a slice for the last {{n:4}} rows as {{v:test}}. Print {{s:\"all:\"}} with the row count, {{s:\"train:\"}} with its length, first row and last row, and {{s:\"test:\"}} with its length, first row and last row. Print these lines: {{out:all: 20\\ntrain: 16 1 16\\ntest: 4 17 20}}.",
    "expected": "all: 20\ntrain: 16 1 16\ntest: 4 17 20",
    "hint": "Use rows[:16] for training and rows[-4:] for testing, then print len, first and last values.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows\[:16\])(?=[^]*rows\[-4:\])(?=[^]*train:)(?=[^]*test:)/,
      "message": "Split the rows with slices for the first 16 and last 4.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "split rows with a fixed seed",
    "ref": {
      "title": "seeded shuffle",
      "text": "A hard-coded list may be in a hidden order. Shuffle the row numbers before you split them.",
      "code": "import random\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_idx = order[:8]\ntest_idx = order[8:]",
      "line": "A hard-coded list may be in a hidden order"
    },
    "lesson": {
      "lead": "Shuffle row numbers with random.Random(7) and split them into train and test indices.",
      "steps": [
        "Import random.",
        "Make order = list(range(len(rows))).",
        "Shuffle with random.Random(7).shuffle(order) and split at the cut."
      ],
      "code": "import random\nrows = list(range(1, 11))\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_idx = order[:8]\ntest_idx = order[8:]\norder2 = list(range(len(rows)))\nrandom.Random(7).shuffle(order2)\nprint(\"indices:\", order)\nprint(\"train:\", sorted(train_idx))\nprint(\"test:\", sorted(test_idx))\nprint(\"same with seed 7:\", order == order2)",
      "tip": "With the same seed, the order is always the same. A different seed would give a different split, so write the seed down.",
      "output": "indices: [8, 3, 1, 4, 7, 0, 9, 6, 2, 5]\ntrain: [0, 1, 3, 4, 6, 7, 8, 9]\ntest: [2, 5]\nsame with seed 7: True\n"
    },
    "task": "Use {{v:sample}} = {{fn:list}} of {{fn:range}} from {{n:1}} to {{n:14}}. Shuffle row positions with {{fn:random.Random}} seed {{n:7}}, then use the first {{n:10}} positions for {{v:train_idx}} and the rest for {{v:test_idx}}. Shuffle a second order list with seed {{n:7}} too. Print {{s:\"indices:\"}}, {{s:\"train:\"}} with sorted indices, {{s:\"test:\"}} with sorted indices, and {{s:\"same with seed 7:\"}} with whether the two orders match. Print these lines: {{out:indices: [3, 11, 13, 7, 9, 4, 12, 8, 1, 0, 10, 6, 2, 5]\\ntrain: [0, 1, 3, 4, 7, 8, 9, 11, 12, 13]\\ntest: [2, 5, 6, 10]\\nsame with seed 7: true}}.",
    "expected": "indices: [3, 11, 13, 7, 9, 4, 12, 8, 1, 0, 10, 6, 2, 5]\ntrain: [0, 1, 3, 4, 7, 8, 9, 11, 12, 13]\ntest: [2, 5, 6, 10]\nsame with seed 7: true",
    "hint": "Create order = list(range(len(sample))), call random.Random(7).shuffle(order), then slice at 10.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*random\.Random\(7\))(?=[^]*shuffle\(order\))(?=[^]*train_idx)(?=[^]*test_idx)(?=[^]*same with seed 7:)/,
      "message": "Shuffle with random.Random(7) and keep train and test indices.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "baseline: predict the mean",
    "ref": {
      "title": "mean baseline",
      "text": "A baseline is a simple guess that a real model must beat. For numbers, one baseline predicts the mean of the training values for every test row.",
      "code": "train = [10, 12, 9]\ntest = [15, 11]\nmean_value = round(sum(train) / len(train), 2)\npredictions = [mean_value] * len(test)",
      "line": "A baseline is a simple guess that a real model must beat"
    },
    "lesson": {
      "lead": "Compute the training mean and use it as the forecast for every test row.",
      "steps": [
        "Make a short train list and a test list.",
        "Compute mean_value from train only.",
        "Make predictions with one mean per test row."
      ],
      "code": "train = [10, 12, 9]\ntest = [15, 11]\nmean_value = round(sum(train) / len(train), 2)\npredictions = [mean_value] * len(test)\nprint(\"train mean:\", mean_value)\nprint(\"predictions:\", predictions)",
      "tip": "The mean comes from the training rows only. The test values 15 and 11 are not used to compute it.",
      "output": "train mean: 10.33\npredictions: [10.33, 10.33]\n"
    },
    "task": "Set {{v:train}} = [{{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}, {{n:14}}] and {{v:test}} = [{{n:9}}, {{n:13}}, {{n:11}}]. Compute {{v:mean_value}} from {{v:train}} only, rounded to {{n:2}} decimals, and make {{v:predictions}} with one mean per test row. Print {{s:\"train mean:\"}} and {{s:\"predictions:\"}}. Print these lines: {{out:train mean: 10.0\\npredictions: [10.0, 10.0, 10.0]}}.",
    "expected": "train mean: 10.0\npredictions: [10.0, 10.0, 10.0]",
    "hint": "Compute mean_value = round(sum(train) / len(train), 2), then repeat it with [mean_value] * len(test).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*mean_value)(?=[^]*predictions:)/,
      "message": "Predict the training mean for every test row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "baseline: predict last value",
    "ref": {
      "title": "last-value baseline",
      "text": "Another simple baseline for numbers predicts the last training value for every test row. It is useful when values move slowly, like a daily count.",
      "code": "train = [10, 12, 9]\ntest = [15, 11]\nlast_value = train[-1]\npredictions = [last_value] * len(test)",
      "line": "Another simple baseline for numbers predicts the last training value for every test row"
    },
    "lesson": {
      "lead": "Use the last value in the training list as the forecast for every test row.",
      "steps": [
        "Make a train list and a test list.",
        "Set last_value = train[-1].",
        "Build predictions with that value and print them."
      ],
      "code": "train = [10, 12, 9]\ntest = [15, 11]\nlast_value = train[-1]\npredictions = [last_value] * len(test)\nprint(\"last value:\", last_value)\nprint(\"predictions:\", predictions)",
      "tip": "The last-value baseline is easy to compute. If a model cannot beat it, the model has not learned much useful.",
      "output": "last value: 9\npredictions: [9, 9]\n"
    },
    "task": "Set {{v:train}} = [{{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}, {{n:14}}] and {{v:test}} = [{{n:9}}, {{n:13}}, {{n:11}}]. Set {{v:last_value}} to the last training value, make {{v:predictions}} with one copy per test row, and print {{s:\"last value:\"}} and {{s:\"predictions:\"}}. Print these lines: {{out:last value: 14\\npredictions: [14, 14, 14]}}.",
    "expected": "last value: 14\npredictions: [14, 14, 14]",
    "hint": "Read the last item with train[-1], then repeat it with [last_value] * len(test).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*last_value)(?=[^]*predictions:)/,
      "message": "Predict the last training value for every test row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "split and baselines",
    "intro": "No new words. Pick your own numbers and seed, then split them and report two baselines.",
    "task": "Pick your own list of at least twelve rising numbers for {{v:values}} and choose your own seed. Shuffle {{fn:list}} of {{fn:range}} over the values with {{fn:random.Random}} at your seed. Use the first {{n:9}} positions for {{v:train_idx}} and the rest for {{v:test_idx}}, then build {{v:train}}. Print {{s:\"order:\"}}, {{s:\"train idx:\"}} sorted, {{s:\"test idx:\"}} sorted, {{s:\"mean baseline:\"}} rounded to two decimals, {{s:\"last baseline:\"}}, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+random)(?=[\s\S]*random\.Random\s*\()(?=[\s\S]*\.shuffle\s*\()(?=[\s\S]*mean baseline:)(?=[\s\S]*last baseline:)(?=[\s\S]*print\s*\()/,
      "message": "Shuffle the positions with random.Random(seed).shuffle, build the train and test split, then print order, sorted indices, both baselines and the summary."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "MAE by hand",
    "ref": {
      "title": "mean absolute error",
      "text": "The mean absolute error, or MAE, measures how far the predictions are from the actual values. Subtract each prediction from its actual value, take the absolute value, then take the mean.",
      "code": "errors = [abs(segment - section) for segment, section in zip(pred, actual)]\nmae = sum(errors) / len(errors)\nprint(\"errors:\", errors)\nprint(\"mae:\", round(mae, 2))",
      "line": "The mean absolute error, or MAE, measures how far the predictions are from the actual values"
    },
    "lesson": {
      "lead": "Take the absolute error for each pair, then average the errors by hand.",
      "steps": [
        "Zip pred with actual.",
        "Make each gap positive with abs.",
        "Add the errors, divide by how many and round to two decimals."
      ],
      "code": "actual = [10, 12, 9, 15]\npred = [11, 10, 9, 13]\nerrors = [abs(block - chunk) for block, chunk in zip(pred, actual)]\nmae = sum(errors) / len(errors)\nprint(\"errors:\", errors)\nprint(\"mae:\", round(mae, 2))",
      "tip": "The errors are 1, 2, 0 and 2. Their sum is 5 and the mean is 1.25.",
      "output": "errors: [1, 2, 0, 2]\nmae: 1.25\n"
    },
    "task": "Set {{v:actual}} = [{{n:12}}, {{n:15}}, {{n:9}}, {{n:18}}] and {{v:pred}} = [{{n:11}}, {{n:17}}, {{n:10}}, {{n:15}}]. Build {{v:errors}} with the absolute gap for each pair, then print {{s:\"errors:\"}} and {{s:\"mae:\"}} with their mean rounded to {{n:2}} decimals. Print these lines: {{out:errors: [1, 2, 1, 3]\\nmae: 1.75}}.",
    "expected": "errors: [1, 2, 1, 3]\nmae: 1.75",
    "hint": "Use [abs(p - a) for p, a in zip(pred, actual)], then sum(errors) / len(errors).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*abs\()(?=[^]*sum\(errors\))(?=[^]*mae:)/,
      "message": "Take absolute errors, average them and print the MAE.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "RMSE by hand",
    "ref": {
      "title": "root mean squared error",
      "text": "sqrt. Squaring makes every error positive and gives big misses more weight.",
      "code": "import math\nerrors = [abs(shard - wedge) for shard, wedge in zip(pred, actual)]\nsquared = [sliver * sliver for sliver in errors]\nrmse = math.sqrt(sum(squared) / len(squared))",
      "line": "Sqrt"
    },
    "lesson": {
      "lead": "Square the errors, average them and take the square root with math.sqrt.",
      "steps": [
        "Import math.",
        "Make the absolute errors.",
        "Square each error, average the squares, then take math.sqrt."
      ],
      "code": "import math\nactual = [10, 12, 9, 15]\npred = [11, 10, 9, 13]\nerrors = [abs(part - piece) for part, piece in zip(pred, actual)]\nsquared = [slab * slab for slab in errors]\nrmse = math.sqrt(sum(squared) / len(squared))\nprint(\"squared:\", squared)\nprint(\"rmse:\", round(rmse, 2))",
      "tip": "The squared errors are 1, 4, 0 and 4. Their mean is 2.25, and the square root is 1.5.",
      "output": "squared: [1, 4, 0, 4]\nrmse: 1.5\n"
    },
    "task": "Import {{v:math}}. Use {{v:actual}} = [{{n:12}}, {{n:15}}, {{n:9}}, {{n:18}}] and {{v:pred}} = [{{n:11}}, {{n:17}}, {{n:10}}, {{n:15}}]. Make the absolute errors, square each one in {{v:squared}}, average the squares and take the square root. Print {{s:\"squared:\"}} and {{s:\"rmse:\"}} rounded to {{n:2}} decimals. Print these lines: {{out:squared: [1, 4, 1, 9]\\nrmse: 1.94}}.",
    "expected": "squared: [1, 4, 1, 9]\nrmse: 1.94",
    "hint": "Square each absolute error, average the squares, then call math.sqrt on the result.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import math)(?=[^]*math\.sqrt)(?=[^]*squared:)(?=[^]*rmse:)/,
      "message": "Square the errors, average them, take math.sqrt and print the RMSE.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "RMSE punishes big misses",
    "ref": {
      "title": "same MAE, different RMSE",
      "text": "Two models can have the same MAE and different RMSE. The model with one big miss gets a higher RMSE because squaring makes a large error grow much more.",
      "code": "errors_a = [1, 1, 1, 5]\nerrors_b = [2, 2, 2, 2]\nmae_a = sum(errors_a) / len(errors_a)\nrmse_a = math.sqrt(sum(crop * crop for crop in errors_a) / len(errors_a))",
      "line": "Two models can have the same MAE and different RMSE"
    },
    "lesson": {
      "lead": "Compare two sets of errors with the same MAE and different RMSE.",
      "steps": [
        "Define two error lists: [1, 1, 1, 5] and [2, 2, 2, 2].",
        "Compute MAE and RMSE for each list.",
        "Print both pairs and check which RMSE is higher."
      ],
      "code": "import math\nerrors_a = [1, 1, 1, 5]\nerrors_b = [2, 2, 2, 2]\nmae_a = sum(errors_a) / len(errors_a)\nrmse_a = math.sqrt(sum(offcut * offcut for offcut in errors_a) / len(errors_a))\nmae_b = sum(errors_b) / len(errors_b)\nrmse_b = math.sqrt(sum(offcut * offcut for offcut in errors_b) / len(errors_b))\nprint(\"a mae:\", round(mae_a, 2), \"rmse:\", round(rmse_a, 2))\nprint(\"b mae:\", round(mae_b, 2), \"rmse:\", round(rmse_b, 2))\nprint(\"a rmse higher:\", round(rmse_a, 2) > round(rmse_b, 2))",
      "tip": "Both models have MAE 2.0. Model a has one miss of 5, so its RMSE is 2.65. Model b has four misses of 2, so its RMSE stays 2.0.",
      "output": "a mae: 2.0 rmse: 2.65\nb mae: 2.0 rmse: 2.0\na rmse higher: True\n"
    },
    "task": "Import {{v:math}}. Use {{v:actual}} = [{{n:10}}, {{n:10}}, {{n:10}}, {{n:10}}], {{v:pred_a}} = [{{n:10}}, {{n:10}}, {{n:11}}, {{n:17}}] and {{v:pred_b}} = [{{n:12}}, {{n:12}}, {{n:12}}, {{n:12}}]. Compute MAE and RMSE for both models. Print {{s:\"a mae:\"}}, {{s:\"a rmse:\"}}, {{s:\"b mae:\"}}, {{s:\"b rmse:\"}} and {{s:\"a rmse higher:\"}} with whether the rounded RMSE of model a is higher. Print these lines: {{out:a mae: 2.0 rmse: 3.54\\nb mae: 2.0 rmse: 2.0\\na rmse higher: true}}.",
    "expected": "a mae: 2.0 rmse: 3.54\nb mae: 2.0 rmse: 2.0\na rmse higher: true",
    "hint": "Build absolute errors for each model, average them for MAE, and use math.sqrt of the average squared error for RMSE.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rmse_a)(?=[^]*mae_a)(?=[^]*higher:)/,
      "message": "Compare MAE and RMSE for two models with the same MAE.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "accuracy for labels",
    "ref": {
      "title": "accuracy",
      "text": "Accuracy is the share of labels the model gets right. Zip the predictions with the actual labels, count the matches, and divide by the number of rows.",
      "code": "matches = sum(p == a for p, a in zip(pred, actual))\naccuracy = matches / len(actual)\nprint(\"correct:\", matches)\nprint(\"accuracy:\", round(accuracy, 2))",
      "line": "Accuracy is the share of labels the model gets right"
    },
    "lesson": {
      "lead": "Count the matching labels and divide by the number of rows.",
      "steps": [
        "Make actual and pred label lists.",
        "Count matches with sum(p == a for ...).",
        "Divide by len(actual) and round to two decimals."
      ],
      "code": "actual = [\"pass\", \"fail\", \"pass\", \"pass\", \"fail\"]\npred = [\"pass\", \"fail\", \"fail\", \"pass\", \"pass\"]\nmatches = sum(p == a for p, a in zip(pred, actual))\naccuracy = matches / len(actual)\nprint(\"correct:\", matches)\nprint(\"total:\", len(actual))\nprint(\"accuracy:\", round(accuracy, 2))",
      "tip": "Three of the five labels match. Accuracy is 3 / 5 = 0.6. It treats every class as equally important.",
      "output": "correct: 3\ntotal: 5\naccuracy: 0.6\n"
    },
    "task": "Choose your own lists of actual labels in {{v:actual}} and predicted labels in {{v:pred}}, with the same number of items. Loop over both lists together, count the matching pairs, and print {{s:\"accuracy:\"}} with the matching count divided by the total and rounded to {{n:2}} decimals. Use your own labels and print a sensible report.",
    "expected": "",
    "hint": "Write actual and pred with your own labels, loop with zip(actual, pred), count matches, then print accuracy with round(hits / len(actual), 2).",
    "require": {
      "re": /(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bpred\s*=\s*\[)(?=[\s\S]*zip\s*\(\s*(?:actual\s*,\s*pred|pred\s*,\s*actual)\s*\))(?=[\s\S]*round\s*\([^)]*\/[^)]*,\s*2\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use actual and pred lists, loop over zip(actual, pred), count matches and print accuracy rounded to 2 decimals."
    },
    "intro": "Choose your own labels and predictions, then print the accuracy.",
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "baseline: most common class",
    "ref": {
      "title": "majority class",
      "text": "For labels, a baseline predicts the most common class from the training data for every test row. most_common(1) finds that class.",
      "code": "trial = Counter(labels)\nmajority = trial.most_common(1)[0][0]\npreds = [majority] * len(labels)\nprint(\"majority:\", majority)",
      "line": "For labels, a baseline predicts the most common class from the training data for every test row"
    },
    "lesson": {
      "lead": "Predict the most common training label for every row and score that baseline.",
      "steps": [
        "Import Counter from collections.",
        "Find majority = Counter(labels).most_common(1)[0][0].",
        "Make one prediction per row, count matches and print accuracy."
      ],
      "code": "from collections import Counter\nlabels = [\"pass\", \"pass\", \"fail\", \"pass\", \"pass\"]\nmajority = Counter(labels).most_common(1)[0][0]\npreds = [majority] * len(labels)\nmatches = sum(harvest == probe for harvest, probe in zip(preds, labels))\nprint(\"majority:\", majority)\nprint(\"accuracy:\", round(matches / len(labels), 2))",
      "tip": "The majority class is pass with four rows. Always saying pass gets 4 out of 5 right, so 0.8. That is the baseline to beat.",
      "output": "majority: pass\naccuracy: 0.8\n"
    },
    "task": "Use {{v:labels}} = [{{s:\"crimson\"}}, {{s:\"crimson\"}}, {{s:\"indigo\"}}, {{s:\"crimson\"}}, {{s:\"indigo\"}}, {{s:\"crimson\"}}]. Find the most common label with {{fn:Counter}} and {{fn:most_common}} for {{n:1}}, predict it for every row, and print {{s:\"majority:\"}} and {{s:\"accuracy:\"}} rounded to {{n:2}} decimals. Print these lines: {{out:majority: crimson\\naccuracy: 0.67}}.",
    "expected": "majority: crimson\naccuracy: 0.67",
    "hint": "Import Counter, take most_common(1)[0][0], make preds = [majority] * len(labels), then count matches.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*Counter)(?=[^]*most_common\(1\))(?=[^]*majority:)(?=[^]*accuracy:)/,
      "message": "Find the most common training class and use it for every test row.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "error and accuracy scores",
    "intro": "No new words. Pick your own forecasts and labels, then report error and accuracy scores.",
    "task": "Import {{fn:math}}. Pick your own four actual numbers and four predicted numbers for {{v:actual}} and {{v:pred}}. Pick your own five actual labels and five guesses for {{v:labels}} and {{v:guesses}} using {{s:\"pass\"}} or {{s:\"fail\"}}. Compute absolute errors, {{v:mae}} and {{v:rmse}}. Compute label accuracy. Print {{s:\"mae:\"}}, {{s:\"rmse:\"}}, {{s:\"accuracy:\"}} rounded to {{n:2}} decimals, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+math)(?=[\s\S]*math\.sqrt\s*\()(?=[\s\S]*mae:)(?=[\s\S]*rmse:)(?=[\s\S]*accuracy:)(?=[\s\S]*print\s*\()/,
      "message": "Import math, compute the errors with math.sqrt, and print mae, rmse, accuracy and the summary."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "accuracy can hide a bad model",
    "ref": {
      "title": "the accuracy trap",
      "text": "Suppose 9 of 10 test rows are pass and 1 is fail. A model that always says pass gets 90% accuracy.",
      "code": "labels = [\"pass\"] * 9 + [\"fail\"]\npreds = [\"pass\"] * 10\naccuracy = sum(review == quiz for review, quiz in zip(preds, labels)) / len(labels)\nfail_caught = sum(review == \"fail\" and quiz == \"fail\" for review, quiz in zip(preds, labels))",
      "line": "Suppose 9 of 10 test rows are pass and 1 is fail"
    },
    "lesson": {
      "lead": "Show a model with 90% accuracy that never predicts the rare fail class.",
      "steps": [
        "Make 9 pass labels and 1 fail label.",
        "Predict pass for all 10 rows.",
        "Print accuracy, fail rows caught and total fail rows."
      ],
      "code": "labels = [\"pass\"] * 9 + [\"fail\"]\npreds = [\"pass\"] * 10\naccuracy = sum(check == audit for check, audit in zip(preds, labels)) / len(labels)\nfail_caught = sum(check == \"fail\" and audit == \"fail\" for check, audit in zip(preds, labels))\nfail_total = sum(audit == \"fail\" for audit in labels)\nprint(\"accuracy:\", round(accuracy, 2))\nprint(\"fail caught:\", fail_caught)\nprint(\"fail rows total:\", fail_total)\nprint(\"looks good:\", accuracy >= 0.9)",
      "tip": "The accuracy is 0.9 and it looks good. But the model missed the only fail row. High accuracy alone does not prove a useful model.",
      "output": "accuracy: 0.9\nfail caught: 0\nfail rows total: 1\nlooks good: True\n"
    },
    "task": "Make {{v:labels}} with {{n:45}} copies of {{s:\"pass\"}} and {{n:5}} copies of {{s:\"fail\"}}, and {{v:preds}} with {{n:50}} copies of {{s:\"pass\"}}. Print {{s:\"accuracy:\"}} rounded to {{n:2}} decimals, {{s:\"fail caught:\"}}, {{s:\"fail rows total:\"}}, and {{s:\"looks good:\"}} with whether accuracy is at least {{n:0.9}}. Print these lines: {{out:accuracy: 0.9\\nfail caught: 0\\nfail rows total: 5\\nlooks good: true}}.",
    "expected": "accuracy: 0.9\nfail caught: 0\nfail rows total: 5\nlooks good: true",
    "hint": "Compute accuracy from matching labels, count rows where both pred and label are fail, and compare accuracy >= 0.9.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*accuracy:)(?=[^]*fail caught:)(?=[^]*looks good:)/,
      "message": "Show the high accuracy and the zero fail rows caught.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "a confusion matrix with a loop",
    "ref": {
      "title": "four counts",
      "text": "A confusion matrix for two classes has four counts. Use pass as the positive class.",
      "code": "counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\nfor a, module in zip(actual, pred):\n    if module == \"pass\" and a == \"pass\": counts[\"tp\"] += 1\n    elif module == \"pass\" and a == \"fail\": counts[\"fp\"] += 1\n    elif module == \"fail\" and a == \"fail\": counts[\"tn\"] += 1\n    else: counts[\"fn\"] += 1",
      "line": "A confusion matrix for two classes has four counts"
    },
    "lesson": {
      "lead": "Build a dict with tp, fp, tn and fn counts by looping over label pairs.",
      "steps": [
        "Start counts with tp, fp, tn and fn at zero.",
        "Loop over actual and pred together.",
        "Add one to the right count for each pair and print the dict."
      ],
      "code": "def confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, exam in zip(actual, pred):\n        if exam == \"pass\" and a == \"pass\":\n            counts[\"tp\"] += 1\n        elif exam == \"pass\" and a == \"fail\":\n            counts[\"fp\"] += 1\n        elif exam == \"fail\" and a == \"fail\":\n            counts[\"tn\"] += 1\n        else:\n            counts[\"fn\"] += 1\n    return counts\nactual = [\"pass\", \"fail\", \"pass\", \"pass\", \"fail\", \"pass\"]\npred = [\"pass\", \"fail\", \"fail\", \"pass\", \"pass\", \"pass\"]\nprint(\"matrix:\", confusion(actual, pred))",
      "tip": "There are 3 true positives, 1 false positive, 1 true negative and 1 false negative. The four counts add up to 6 rows.",
      "output": "matrix: {'tp': 3, 'fp': 1, 'tn': 1, 'fn': 1}\n"
    },
    "task": "Use {{v:actual}} = [{{s:\"pass\"}}, {{s:\"fail\"}}, {{s:\"pass\"}}, {{s:\"pass\"}}, {{s:\"fail\"}}, {{s:\"fail\"}}, {{s:\"pass\"}}, {{s:\"fail\"}}] and {{v:pred}} = [{{s:\"pass\"}}, {{s:\"pass\"}}, {{s:\"fail\"}}, {{s:\"pass\"}}, {{s:\"fail\"}}, {{s:\"pass\"}}, {{s:\"pass\"}}, {{s:\"fail\"}}]. Write {{fn:confusion}} that counts true positive, false positive, true negative and false negative labels in a dict with keys {{s:\"tp\"}}, {{s:\"fp\"}}, {{s:\"tn\"}} and {{s:\"fn\"}}. Print {{s:\"matrix:\"}} with the result. Print these lines: {{out:matrix: {'tp': 3, 'fp': 2, 'tn': 2, 'fn': 1} }}.",
    "expected": "matrix: {'tp': 3, 'fp': 2, 'tn': 2, 'fn': 1}",
    "hint": "Use four branches: pass/pass to tp, pass/fail to fp, fail/fail to tn, and the remaining case to fn.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def confusion)(?=[^]*tp)(?=[^]*fp)(?=[^]*tn)(?=[^]*fn)(?=[^]*matrix:)/,
      "message": "Build the four-count confusion matrix with a loop.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "precision with a zero guard",
    "ref": {
      "title": "precision",
      "text": "Precision asks: when the model says pass, how often is it right? It is tp divided by tp + fp.",
      "code": "def precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return round(tp / (tp + fp), 2)\nprint(\"precision:\", precision(3, 1))",
      "line": "Precision asks: when the model says pass, how often is it right"
    },
    "lesson": {
      "lead": "Compute precision from tp and fp and guard the zero denominator.",
      "steps": [
        "Define precision(tp, fp).",
        "Return 0.0 when tp + fp is zero.",
        "Otherwise return tp / (tp + fp), rounded to two decimals."
      ],
      "code": "def precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return round(tp / (tp + fp), 2)\nprint(\"precision:\", precision(3, 1))\nprint(\"no positive guesses:\", precision(0, 0))",
      "tip": "Three of four pass guesses are right, so precision is 0.75. With no pass guesses, the guard returns 0.0.",
      "output": "precision: 0.75\nno positive guesses: 0.0\n"
    },
    "task": "Write {{fn:precision}} from true positives and false positives. Return {{n:0.0}} when the denominator is zero, otherwise round the ratio to {{n:2}} decimals. Print {{s:\"precision:\"}} for {{n:7}} and {{n:3}}, and {{s:\"no positive guesses:\"}} for {{n:0}} and {{n:0}}. Print these lines: {{out:precision: 0.7\\nno positive guesses: 0.0}}.",
    "expected": "precision: 0.7\nno positive guesses: 0.0",
    "hint": "Check tp + fp == 0 first and return 0.0, then return round(tp / (tp + fp), 2).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def precision)(?=[^]*tp \+ fp == 0)(?=[^]*precision:)/,
      "message": "Compute precision with a guard for zero predicted positives.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "recall with a zero guard",
    "ref": {
      "title": "recall",
      "text": "Recall asks: of all the rows that really are pass, how many did the model find? It is tp divided by tp + fn.",
      "code": "def recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return round(tp / (tp + fn), 2)\nprint(\"recall:\", recall(3, 1))",
      "line": "Recall asks: of all the rows that really are pass, how many did the model find"
    },
    "lesson": {
      "lead": "Compute recall from tp and fn and guard the zero denominator.",
      "steps": [
        "Define recall(tp, fn).",
        "Return 0.0 when tp + fn is zero.",
        "Otherwise return tp / (tp + fn), rounded to two decimals."
      ],
      "code": "def recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return round(tp / (tp + fn), 2)\nprint(\"recall:\", recall(3, 1))\nprint(\"no positive rows:\", recall(0, 0))",
      "tip": "Three of four real pass rows are found, so recall is 0.75. With no real pass rows, the guard returns 0.0.",
      "output": "recall: 0.75\nno positive rows: 0.0\n"
    },
    "task": "Write {{fn:recall}} from true positives and false negatives. Return {{n:0.0}} when the denominator is zero, otherwise round the ratio to {{n:2}} decimals. Print {{s:\"recall:\"}} for {{n:3}} and {{n:2}}, and {{s:\"no positive rows:\"}} for {{n:0}} and {{n:0}}. Print these lines: {{out:recall: 0.6\\nno positive rows: 0.0}}.",
    "expected": "recall: 0.6\nno positive rows: 0.0",
    "hint": "Check tp + fn == 0 first and return 0.0, then return round(tp / (tp + fn), 2).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def recall)(?=[^]*tp \+ fn == 0)(?=[^]*recall:)/,
      "message": "Compute recall with a guard for zero real positives.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "read precision and recall",
    "ref": {
      "title": "precision and recall",
      "text": "Precision and recall tell different stories. A model can be right every time it says pass and still miss most pass rows.",
      "code": "print(\"accuracy:\", accuracy)\nprint(\"precision:\", precision)\nprint(\"recall:\", recall)\nprint(\"high precision low recall:\", precision > 0.8 and recall < 0.5)",
      "line": "Precision and recall tell different stories"
    },
    "lesson": {
      "lead": "Compute accuracy, precision and recall for one model and read the trade-off.",
      "steps": [
        "Define confusion, precision and recall with zero guards.",
        "Score actual and pred label lists.",
        "Print accuracy, precision, recall and whether precision is high while recall is low."
      ],
      "code": "def confusion(actual, pred):\n    bundle = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, packet in zip(actual, pred):\n        if packet == \"pass\" and a == \"pass\": bundle[\"tp\"] += 1\n        elif packet == \"pass\" and a == \"fail\": bundle[\"fp\"] += 1\n        elif packet == \"fail\" and a == \"fail\": bundle[\"tn\"] += 1\n        else: bundle[\"fn\"] += 1\n    return bundle\ndef precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return round(tp / (tp + fp), 2)\ndef recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return round(tp / (tp + fn), 2)\nactual = [\"pass\", \"pass\", \"pass\", \"fail\", \"fail\"]\npred = [\"pass\", \"fail\", \"fail\", \"fail\", \"fail\"]\nlot = confusion(actual, pred)\naccuracy = round(sum(packet == a for packet, a in zip(pred, actual)) / len(actual), 2)\npacket = precision(lot[\"tp\"], lot[\"fp\"])\nmy_sample = recall(lot[\"tp\"], lot[\"fn\"])\nprint(\"accuracy:\", accuracy)\nprint(\"precision:\", packet)\nprint(\"recall:\", my_sample)\nprint(\"high precision low recall:\", packet > 0.8 and my_sample < 0.5)",
      "tip": "The one pass guess is correct, so precision is 1.0. But two of three real pass rows are missed, so recall is only 0.33.",
      "output": "accuracy: 0.6\nprecision: 1.0\nrecall: 0.33\nhigh precision low recall: True\n"
    },
    "task": "Use {{v:actual}} = [{{s:\"pass\"}}, {{s:\"pass\"}}, {{s:\"pass\"}}, {{s:\"pass\"}}, {{s:\"pass\"}}, {{s:\"fail\"}}, {{s:\"fail\"}}] and {{v:pred}} = [{{s:\"pass\"}}, {{s:\"fail\"}}, {{s:\"fail\"}}, {{s:\"fail\"}}, {{s:\"fail\"}}, {{s:\"fail\"}}, {{s:\"fail\"}}]. Write {{fn:confusion}}, {{fn:precision}} and {{fn:recall}} with zero guards. Print {{s:\"accuracy:\"}}, {{s:\"precision:\"}}, {{s:\"recall:\"}}, and {{s:\"high precision low recall:\"}} with whether precision is above {{n:0.8}} and recall is below {{n:0.5}}. Print these lines: {{out:accuracy: 0.43\\nprecision: 1.0\\nrecall: 0.2\\nhigh precision low recall: true}}.",
    "expected": "accuracy: 0.43\nprecision: 1.0\nrecall: 0.2\nhigh precision low recall: true",
    "hint": "Build the matrix, compute precision and recall from its counts, then compare p > 0.8 and r < 0.5.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*precision)(?=[^]*recall)(?=[^]*high precision low recall:)/,
      "message": "Compute accuracy, precision and recall and print the trade-off.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "matrix, precision and recall",
    "intro": "No new words. Pick your own labels and guesses, then build the matrix and scores.",
    "task": "Pick your own six actual labels and six predicted labels for {{v:actual}} and {{v:pred}} using {{s:\"pass\"}} or {{s:\"fail\"}}. Write {{fn:confusion}}, {{fn:precision}} and {{fn:recall}} with zero guards. Print {{s:\"matrix:\"}}, {{s:\"precision:\"}}, {{s:\"recall:\"}}, {{s:\"accuracy:\"}} rounded to {{n:2}} decimals, {{s:\"zero guard:\"}} with precision for zero counts, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+confusion\s*\()(?=[\s\S]*def\s+precision\s*\()(?=[\s\S]*def\s+recall\s*\()(?=[\s\S]*==\s*0)(?=[\s\S]*matrix:)(?=[\s\S]*zero guard:)(?=[\s\S]*print\s*\()/,
      "message": "Define confusion, precision and recall with zero guards, then print matrix, precision, recall, accuracy, zero guard and the summary."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "read the train and test table",
    "ref": {
      "title": "read the error table",
      "text": "A table of train and test error by model complexity shows what happens as the model gets more flexible. Train error usually falls.",
      "code": "table = [(1, 0.90, 0.80), (2, 0.70, 0.55), (3, 0.50, 0.40), (4, 0.35, 0.45), (5, 0.25, 0.60)]\nfor complexity, train, test in table:\n    print(f\"complexity {complexity}: train {train} test {test}\")",
      "line": "A table of train and test error by model complexity shows what happens as the model gets more…"
    },
    "lesson": {
      "lead": "Print a hard-coded table of complexity, train error and test error, then read it.",
      "steps": [
        "Make table with five rows of (complexity, train error, test error).",
        "Loop over the rows and print each one.",
        "Print the best test row and whether train falls while test rises at the end."
      ],
      "code": "table = [(1, 0.90, 0.80), (2, 0.70, 0.55), (3, 0.50, 0.40), (4, 0.35, 0.45), (5, 0.25, 0.60)]\nfor complexity, train, test in table:\n    print(f\"complexity {complexity}: train {train} test {test}\")\nbest = min(table, key=lambda row: row[2])\nprint(\"best test:\", best[0], best[2])\nprint(\"train falls:\", table[-1][1] < table[0][1])\nprint(\"test rises at end:\", table[-1][2] > table[2][2])",
      "tip": "Train error falls from 0.9 to 0.25. Test error is lowest at complexity 3 with 0.4, then rises to 0.6. The best test row is not the most complex model.",
      "output": "complexity 1: train 0.9 test 0.8\ncomplexity 2: train 0.7 test 0.55\ncomplexity 3: train 0.5 test 0.4\ncomplexity 4: train 0.35 test 0.45\ncomplexity 5: train 0.25 test 0.6\nbest test: 3 0.4\ntrain falls: True\ntest rises at end: True\n"
    },
    "task": "Use {{v:subset}} = [({{n:1}}, {{n:0.88}}, {{n:0.84}}), ({{n:2}}, {{n:0.68}}, {{n:0.60}}), ({{n:3}}, {{n:0.52}}, {{n:0.51}}), ({{n:4}}, {{n:0.34}}, {{n:0.58}}), ({{n:5}}, {{n:0.22}}, {{n:0.72}})]. Loop over rows to print each complexity, train error and test error. Find {{v:portion}} by the lowest test error. Print {{s:\"best test:\"}} with its complexity and test error, {{s:\"train falls:\"}} with whether the last train error is lower than the first, and {{s:\"test rises at end:\"}} with whether the last test error is higher than the middle test error. Print these lines: {{out:complexity 1: train 0.88 test 0.84\\ncomplexity 2: train 0.68 test 0.6\\ncomplexity 3: train 0.52 test 0.51\\ncomplexity 4: train 0.34 test 0.58\\ncomplexity 5: train 0.22 test 0.72\\nbest test: 3 0.51\\ntrain falls: true\\ntest rises at end: true}}.",
    "expected": "complexity 1: train 0.88 test 0.84\ncomplexity 2: train 0.68 test 0.6\ncomplexity 3: train 0.52 test 0.51\ncomplexity 4: train 0.34 test 0.58\ncomplexity 5: train 0.22 test 0.72\nbest test: 3 0.51\ntrain falls: true\ntest rises at end: true",
    "hint": "Use min(subset, key=lambda row: row[2]) for the best test row and compare the first, third and last rows.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*for complexity, train, test in subset)(?=[^]*portion)(?=[^]*best test:)(?=[^]*train falls:)/,
      "message": "Build the train and test error subset and read the best test complexity.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "underfitting: both errors high",
    "ref": {
      "title": "underfitting",
      "text": "Underfitting means the model is too simple for the pattern. It does badly on the training rows and badly on the test rows.",
      "code": "train_error = 0.80\ntest_error = 0.78\nprint(\"train high:\", train_error > 0.5)\nprint(\"test high:\", test_error > 0.5)\nprint(\"underfit:\", train_error > 0.5 and test_error > 0.5)",
      "line": "Underfitting means the model is too simple for the pattern"
    },
    "lesson": {
      "lead": "Read a pair of high errors and decide whether the model is underfit.",
      "steps": [
        "Set train_error and test_error to high values.",
        "Check whether each error is above 0.5.",
        "Print whether the model is underfit and the gap."
      ],
      "code": "train_error = 0.80\ntest_error = 0.78\ngap = round(abs(test_error - train_error), 2)\nprint(\"train high:\", train_error > 0.5)\nprint(\"test high:\", test_error > 0.5)\nprint(\"underfit:\", train_error > 0.5 and test_error > 0.5)\nprint(\"gap:\", gap)",
      "tip": "Both errors are high and close. The model misses on old rows and new rows, so it is underfit.",
      "output": "train high: True\ntest high: True\nunderfit: True\ngap: 0.02\n"
    },
    "task": "Set {{v:train_error}} = {{n:0.82}} and {{v:test_error}} = {{n:0.78}}. Print {{s:\"train high:\"}} with whether the training error is above {{n:0.5}}, {{s:\"test high:\"}} with whether the test error is above {{n:0.5}}, {{s:\"underfit:\"}} with whether both are above {{n:0.5}}, and {{s:\"gap:\"}} with the absolute difference rounded to {{n:2}} decimals. Print these lines: {{out:train high: true\\ntest high: true\\nunderfit: true\\ngap: 0.04}}.",
    "expected": "train high: true\ntest high: true\nunderfit: true\ngap: 0.04",
    "hint": "Compare each error with 0.5, combine both checks for underfit, and compute abs(test_error - train_error).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*underfit:)(?=[^]*train high:)(?=[^]*test high:)/,
      "message": "Read the two errors and print whether the model is underfit.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "overfitting: a wide gap",
    "ref": {
      "title": "overfitting",
      "text": "Overfitting means the model learned the training rows too well, including their noise. Train error is low, but test error is high.",
      "code": "train_error = 0.20\ntest_error = 0.70\nprint(\"train low:\", train_error < 0.3)\nprint(\"test high:\", test_error > 0.5)\nprint(\"overfit:\", train_error < 0.3 and test_error > 0.5)",
      "line": "Overfitting means the model learned the training rows too well, including their noise"
    },
    "lesson": {
      "lead": "Read a low train error and a high test error and decide whether the model is overfit.",
      "steps": [
        "Set train_error low and test_error high.",
        "Check the two thresholds.",
        "Print whether the model is overfit and the gap."
      ],
      "code": "train_error = 0.20\ntest_error = 0.70\ngap = round(abs(test_error - train_error), 2)\nprint(\"train low:\", train_error < 0.3)\nprint(\"test high:\", test_error > 0.5)\nprint(\"overfit:\", train_error < 0.3 and test_error > 0.5)\nprint(\"gap:\", gap)",
      "tip": "The training error is 0.2 but the test error is 0.7. The wide gap is the warning sign of overfitting.",
      "output": "train low: True\ntest high: True\noverfit: True\ngap: 0.5\n"
    },
    "task": "Set {{v:train_error}} = {{n:0.18}} and {{v:test_error}} = {{n:0.62}}. Print {{s:\"train low:\"}} with whether the training error is below {{n:0.3}}, {{s:\"test high:\"}} with whether the test error is above {{n:0.5}}, {{s:\"overfit:\"}} with whether both hold, and {{s:\"gap:\"}} with the absolute difference rounded to {{n:2}} decimals. Print these lines: {{out:train low: true\\ntest high: true\\noverfit: true\\ngap: 0.44}}.",
    "expected": "train low: true\ntest high: true\noverfit: true\ngap: 0.44",
    "hint": "Check train_error < 0.3 and test_error > 0.5, then print the combined overfit check and the gap.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*overfit:)(?=[^]*train low:)(?=[^]*test high:)/,
      "message": "Read the two errors and print whether the model is overfit.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "the shape of the two curves",
    "ref": {
      "title": "two curve shapes",
      "text": "As complexity grows, the train curve keeps going down. The test curve goes down, reaches a low point, then goes back up.",
      "code": "train_falls = all(table[my_block+1][1] < table[my_block][1] for my_block in range(len(table)-1))\ngap = round(table[-1][2] - table[-1][1], 2)\nprint(\"train curve down:\", train_falls)",
      "line": "As complexity grows, the train curve keeps going down"
    },
    "lesson": {
      "lead": "Read the shape of the train and test curves from the error table.",
      "steps": [
        "Use the same five-row error table.",
        "Check that train error falls at every step.",
        "Find the best test row and check that the end gap grows."
      ],
      "code": "table = [(1, 0.90, 0.80), (2, 0.70, 0.55), (3, 0.50, 0.40), (4, 0.35, 0.45), (5, 0.25, 0.60)]\ntrain_falls = all(table[my_batch + 1][1] < table[my_batch][1] for my_batch in range(len(table) - 1))\nbest = min(table, key=lambda row: row[2])\ngap = round(table[-1][2] - table[-1][1], 2)\nmid_gap = round(table[2][2] - table[2][1], 2)\nprint(\"train curve down:\", train_falls)\nprint(\"best test:\", best[0])\nprint(\"overfit gap grows:\", gap > mid_gap)\nprint(\"end gap:\", gap)",
      "tip": "The train curve goes down at every step. The test curve bottoms at complexity 3. At complexity 5 the gap is 0.35, much wider than at complexity 3.",
      "output": "train curve down: True\nbest test: 3\noverfit gap grows: True\nend gap: 0.35\n"
    },
    "task": "Use {{v:share}} = [({{n:1}}, {{n:0.88}}, {{n:0.84}}), ({{n:2}}, {{n:0.68}}, {{n:0.60}}), ({{n:3}}, {{n:0.52}}, {{n:0.51}}), ({{n:4}}, {{n:0.34}}, {{n:0.58}}), ({{n:5}}, {{n:0.22}}, {{n:0.72}})]. Check that train error falls at every step, find the best test complexity, and compare the last gap with the middle gap. Print {{s:\"train curve down:\"}}, {{s:\"best test:\"}}, {{s:\"overfit gap grows:\"}}, and {{s:\"end gap:\"}} rounded to {{n:2}} decimals. Print these lines: {{out:train curve down: true\\nbest test: 3\\noverfit gap grows: true\\nend gap: 0.5}}.",
    "expected": "train curve down: true\nbest test: 3\noverfit gap grows: true\nend gap: 0.5",
    "hint": "Use all() over consecutive train errors, min by row[2] for the best test row, and compare row[-1] test minus train against row[2].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*train curve down:)(?=[^]*best test:)(?=[^]*overfit gap grows:)/,
      "message": "Read the shape of both curves from the table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "chart train and test error",
    "ref": {
      "title": "two error lines",
      "text": "A chart makes the shape clear. Plot complexity on the x axis and error on the y axis.",
      "code": "import io\nimport matplotlib.pyplot as plt\nfig, ax = plt.subplots(figsize=(6, 3))\nax.plot(complexity, train_error, marker=\"o\", label=\"train error\")\nax.plot(complexity, test_error, marker=\"o\", label=\"test error\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "line": "A chart makes the shape clear"
    },
    "lesson": {
      "lead": "Plot train and test error against model complexity and save the chart in memory.",
      "steps": [
        "Import io and matplotlib.pyplot.",
        "Plot both error lines with markers and labels.",
        "Add a title, axis labels and a legend, save to buf, close and print the receipt."
      ],
      "code": "import io\nimport matplotlib.pyplot as plt\ncomplexity = [1, 2, 3, 4, 5]\ntrain_error = [0.90, 0.70, 0.50, 0.35, 0.25]\ntest_error = [0.80, 0.55, 0.40, 0.45, 0.60]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.plot(complexity, train_error, marker=\"o\", label=\"train error\")\nax.plot(complexity, test_error, marker=\"o\", label=\"test error\")\nax.set_title(\"Train and test error by complexity\")\nax.set_xlabel(\"Model complexity\")\nax.set_ylabel(\"Error\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"lines:\", 2)\nprint(\"best test:\", complexity[test_error.index(min(test_error))])\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The two lines show the gap opening after complexity 3. The chart is saved in memory and the figure is closed.",
      "output": "lines: 2\nbest test: 3\nsaved in memory: True\n"
    },
    "task": "Import {{v:io}} and {{v:matplotlib.pyplot}} as {{v:plt}}. Use {{v:complexity}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}], {{v:train_error}} = [{{n:0.88}}, {{n:0.68}}, {{n:0.52}}, {{n:0.34}}, {{n:0.22}}] and {{v:test_error}} = [{{n:0.84}}, {{n:0.60}}, {{n:0.51}}, {{n:0.58}}, {{n:0.72}}]. Draw both error lines with markers and labels {{s:\"train error\"}} and {{s:\"test error\"}}. Add the title {{s:\"Train and test error by complexity\"}}, x label {{s:\"Model complexity\"}}, y label {{s:\"Error\"}} and a legend. Save the figure to an in-memory buffer named {{v:buf}} and close the figure. Print {{s:\"lines:\"}} with {{n:2}}, {{s:\"best test:\"}} with the complexity of the lowest test error, and {{s:\"saved in memory:\"}} with whether the buffer has bytes. Print these lines: {{out:lines: 2\\nbest test: 3\\nsaved in memory: true}}.",
    "expected": "lines: 2\nbest test: 3\nsaved in memory: true",
    "hint": "Use fig, ax = plt.subplots with figsize, two ax.plot calls with labels, then set title, axis labels and legend, save to buf and close.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*plt\.subplots\()(?=[^]*ax\.plot\()(?=[^]*label=)(?=[^]*legend)(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*saved in memory:)/,
      "message": "Draw the train and test error lines with labels, a title and a legend, save to a buffer and close.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "read the error curves",
    "intro": "No new words. Pick your own error table, check underfit and overfit, and chart both lines.",
    "task": "Pick your own table of five rows (complexity, train_error, test_error) for {{v:table}}. Make the first row have both errors above {{n:0.5}} and at least one later row have train error below {{n:0.3}} and test error above {{n:0.5}}. Find whether the table has an underfit row and an overfit row with those tests. Draw both lines with labels {{s:\"train error\"}} and {{s:\"test error\"}}, a title, axis labels and a legend; save it as PNG to an in-memory {{v:buf}} and close it. Print {{s:\"table:\"}}, {{s:\"underfit:\"}}, {{s:\"overfit:\"}}, {{s:\"lines:\"}} with {{n:2}}, {{s:\"saved in memory:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+io)(?=[\s\S]*import\s+matplotlib\.pyplot\s+as\s+plt)(?=[\s\S]*plt\.subplots\s*\()(?=[\s\S]*ax\.plot\s*\()(?=[\s\S]*label=)(?=[\s\S]*legend)(?=[\s\S]*fig\.savefig\s*\(\s*buf\s*,\s*format="png"\s*\))(?=[\s\S]*plt\.close\s*\(\s*fig\s*\))(?=[\s\S]*underfit:)(?=[\s\S]*overfit:)(?=[\s\S]*print\s*\()/,
      "message": "Draw both labelled error lines, save the chart to buf and close it, then print the table, underfit, overfit, lines, saved check and summary."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "keep the test set untouched",
    "ref": {
      "title": "the test set is for the end",
      "text": "The test set is your final check. Keep it untouched while you fit models and choose settings.",
      "code": "test_rows = [\"test \" + str(my_part) for my_part in range(1, 6)]\nprint(\"test rows:\", len(test_rows))\nprint(\"used for tuning:\", 0)\nprint(\"final checks allowed:\", 1)",
      "line": "The test set is your final check"
    },
    "lesson": {
      "lead": "Keep the test rows separate and count how often they are used.",
      "steps": [
        "Make a separate list of test rows.",
        "Print how many test rows there are.",
        "Print that zero were used for tuning and one final check is allowed."
      ],
      "code": "test_rows = [\"test \" + str(my_section) for my_section in range(1, 6)]\nprint(\"test rows:\", len(test_rows))\nprint(\"used for tuning:\", 0)\nprint(\"final checks allowed:\", 1)",
      "tip": "The test rows are counted once and kept apart. Tuning uses other rows, so the final score stays honest.",
      "output": "test rows: 5\nused for tuning: 0\nfinal checks allowed: 1\n"
    },
    "task": "Make a list of test rows of your own in {{v:test_rows}}. Print {{s:\"test rows:\"}} with its length, {{s:\"used for tuning:\"}} with {{n:0}}, and {{s:\"final checks allowed:\"}} with {{n:1}}. Keep the test rows separate from tuning.",
    "expected": "",
    "hint": "Create a separate list named test_rows, print its length, then print the two fixed counts.",
    "require": {
      "re": /^(?=[^]*test_rows\s*=\s*\[)(?=[^]*len\s*\(\s*test_rows\s*\))(?=[^]*test rows:)(?=[^]*used for tuning:)(?=[^]*final checks allowed:)/,
      "message": "Keep the test rows in a separate list and show they are not used for tuning.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "what a validation set is for",
    "ref": {
      "title": "train, validation, test",
      "text": "A validation set is a third part of the data. Fit the model on the training rows.",
      "code": "train_size = 14\nval_size = 5\ntest_size = 5\nprint(\"train:\", train_size, \"for fitting\")\nprint(\"validation:\", val_size, \"for choosing\")\nprint(\"test:\", test_size, \"for one final check\")",
      "line": "A validation set is a third part of the data"
    },
    "lesson": {
      "lead": "Name the job of the training, validation and test rows.",
      "steps": [
        "Set the three sizes.",
        "Print the job of the training rows.",
        "Print the job of the validation rows and the test rows."
      ],
      "code": "train_size = 14\nval_size = 5\ntest_size = 5\nprint(\"train:\", train_size, \"for fitting\")\nprint(\"validation:\", val_size, \"for choosing\")\nprint(\"test:\", test_size, \"for one final check\")",
      "tip": "Training fits the model. Validation chooses between models. The test set answers one final question: how does the chosen model do on fresh rows?",
      "output": "train: 14 for fitting\nvalidation: 5 for choosing\ntest: 5 for one final check\n"
    },
    "task": "Set {{v:train_size}} = {{n:12}}, {{v:val_size}} = {{n:4}} and {{v:test_size}} = {{n:4}}. Print {{s:\"train:\"}} with its size and {{s:\"for fitting\"}}, {{s:\"validation:\"}} with its size and {{s:\"for choosing\"}}, and {{s:\"test:\"}} with its size and {{s:\"for one final check\"}}. Print these lines: {{out:train: 12 for fitting\\nvalidation: 4 for choosing\\ntest: 4 for one final check}}.",
    "expected": "train: 12 for fitting\nvalidation: 4 for choosing\ntest: 4 for one final check",
    "hint": "Use three print statements in the order train, validation, test with the matching job phrases.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*validation:)(?=[^]*for choosing)(?=[^]*one final check)/,
      "message": "Name the train, validation and test jobs.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "choose with validation",
    "ref": {
      "title": "pick by validation score",
      "text": "Compare candidate models on the validation rows, not on the test rows. A lower validation error is better here.",
      "code": "val_scores = {\"rule a\": 0.40, \"rule b\": 0.35}\nchosen = min(val_scores, key=val_scores.get)\nprint(\"validation scores:\", val_scores)\nprint(\"chosen:\", chosen)",
      "line": "Compare candidate models on the validation rows, not on the test rows"
    },
    "lesson": {
      "lead": "Use validation scores to choose one model and keep the test set untouched.",
      "steps": [
        "Make a dict of validation scores.",
        "Find the model with the lowest score using min.",
        "Print the scores, the chosen model and that the test set is untouched."
      ],
      "code": "val_scores = {\"rule a\": 0.40, \"rule b\": 0.35}\nchosen = min(val_scores, key=val_scores.get)\nprint(\"validation scores:\", val_scores)\nprint(\"chosen:\", chosen)\nprint(\"test untouched:\", True)",
      "tip": "Rule b has the lower validation score, 0.35. The test rows were not needed to choose it.",
      "output": "validation scores: {'rule a': 0.4, 'rule b': 0.35}\nchosen: rule b\ntest untouched: True\n"
    },
    "task": "Use {{v:val_scores}} = { {{s:\"rule a\"}}: {{n:0.47}}, {{s:\"rule b\"}}: {{n:0.41}}, {{s:\"rule c\"}}: {{n:0.39}} }. Choose the model with the lowest validation score into {{v:chosen}} using {{fn:min}} and {{fn:val_scores.get}}. Print {{s:\"validation scores:\"}}, {{s:\"chosen:\"}} and {{s:\"test untouched:\"}} with {{v:True}}. Print these lines: {{out:validation scores: {'rule a': 0.47, 'rule b': 0.41, 'rule c': 0.39}\\nchosen: rule c\\ntest untouched: true}}.",
    "expected": "validation scores: {'rule a': 0.47, 'rule b': 0.41, 'rule c': 0.39}\nchosen: rule c\ntest untouched: true",
    "hint": "Use chosen = min(val_scores, key=val_scores.get), then print the dict, chosen and True.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*val_scores)(?=[^]*min\()(?=[^]*test untouched:)/,
      "message": "Choose the model with the lowest validation score and keep the test untouched.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "one final test check",
    "ref": {
      "title": "final test check",
      "text": "After validation picks a model, open the test rows once. Report the test score for that chosen model.",
      "code": "chosen = \"rule b\"\ntest_scores = {\"rule a\": 0.36, \"rule b\": 0.39}\nprint(\"chosen from validation:\", chosen)\nprint(\"final test score:\", test_scores[chosen])\nprint(\"checked once:\", True)",
      "line": "After validation picks a model, open the test rows once"
    },
    "lesson": {
      "lead": "Report the chosen model on the test set once.",
      "steps": [
        "Keep the validation choice fixed.",
        "Look up that model in the test scores.",
        "Print the chosen model, its final test score and that it was checked once."
      ],
      "code": "chosen = \"rule b\"\ntest_scores = {\"rule a\": 0.36, \"rule b\": 0.39}\nprint(\"chosen from validation:\", chosen)\nprint(\"final test score:\", test_scores[chosen])\nprint(\"checked once:\", True)",
      "tip": "Validation chose rule b. Its test score is 0.39, and that is the number you report. Rule a was not picked, so its test score is not used for choosing.",
      "output": "chosen from validation: rule b\nfinal test score: 0.39\nchecked once: True\n"
    },
    "task": "Set {{v:chosen}} = {{s:\"rule b\"}} and {{v:test_scores}} = { {{s:\"rule a\"}}: {{n:0.36}}, {{s:\"rule b\"}}: {{n:0.41}}, {{s:\"rule c\"}}: {{n:0.34}} }. Print {{s:\"chosen from validation:\"}}, {{s:\"final test score:\"}} with the test score for {{v:chosen}}, and {{s:\"checked once:\"}} with {{v:True}}. Print these lines: {{out:chosen from validation: rule b\\nfinal test score: 0.41\\nchecked once: true}}.",
    "expected": "chosen from validation: rule b\nfinal test score: 0.41\nchecked once: true",
    "hint": "Look up test_scores[chosen] for the final score, then print the three labels.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*final test score:)(?=[^]*checked once:)/,
      "message": "Report the chosen model on the test set once.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "tuning on test is leakage",
    "ref": {
      "title": "test leakage",
      "text": "If you try many rules on the test set and report the best one, you have used the test set to choose. The reported score is then too optimistic.",
      "code": "val_pick = min(val_scores, key=val_scores.get)\ntest_best = max(test_scores, key=test_scores.get)\nprint(\"validation pick:\", val_pick)\nprint(\"best on test:\", test_best)",
      "line": "If you try many rules on the test set and report the best one, you have used the test set to…"
    },
    "lesson": {
      "lead": "Compare the validation pick with the best model on test and show the inflated score.",
      "steps": [
        "Make validation scores and test scores for three rules.",
        "Pick the lowest validation score and the highest test score.",
        "Print both picks, both test scores and whether tuning on test inflates the score."
      ],
      "code": "val_scores = {\"rule a\": 0.40, \"rule b\": 0.35, \"rule c\": 0.38}\ntest_scores = {\"rule a\": 0.39, \"rule b\": 0.37, \"rule c\": 0.43}\nval_pick = min(val_scores, key=val_scores.get)\ntest_best = max(test_scores, key=test_scores.get)\nprint(\"validation pick:\", val_pick)\nprint(\"best on test:\", test_best)\nprint(\"test score of validation pick:\", test_scores[val_pick])\nprint(\"test score of test pick:\", test_scores[test_best])\nprint(\"tuning on test inflates:\", test_scores[test_best] > test_scores[val_pick])",
      "tip": "Validation picks rule b with a test score of 0.37. If you choose by test, rule c looks better at 0.43, but that score helped pick it. The test set is no longer a fresh check.",
      "output": "validation pick: rule b\nbest on test: rule c\ntest score of validation pick: 0.37\ntest score of test pick: 0.43\ntuning on test inflates: True\n"
    },
    "task": "Use {{v:val_scores}} = { {{s:\"rule a\"}}: {{n:0.52}}, {{s:\"rule b\"}}: {{n:0.47}}, {{s:\"rule c\"}}: {{n:0.55}} } and {{v:test_scores}} = { {{s:\"rule a\"}}: {{n:0.45}}, {{s:\"rule b\"}}: {{n:0.44}}, {{s:\"rule c\"}}: {{n:0.49}} }. Pick {{v:val_pick}} with the lowest validation score and {{v:test_best}} with the highest test score. Print {{s:\"validation pick:\"}}, {{s:\"best on test:\"}}, {{s:\"test score of validation pick:\"}}, {{s:\"test score of test pick:\"}}, and {{s:\"tuning on test inflates:\"}} with whether the test pick has the higher test score. Print these lines: {{out:validation pick: rule b\\nbest on test: rule c\\ntest score of validation pick: 0.44\\ntest score of test pick: 0.49\\ntuning on test inflates: true}}.",
    "expected": "validation pick: rule b\nbest on test: rule c\ntest score of validation pick: 0.44\ntest score of test pick: 0.49\ntuning on test inflates: true",
    "hint": "Use min for the validation pick and max for the test pick, then look up both names in test_scores.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*tuning on test inflates:)/,
      "message": "Compare the validation pick with the best test pick and show the inflated score.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "choose then check once",
    "intro": "No new words. Pick your own model scores and choose by validation, not by test.",
    "task": "Pick your own three model names and give each a validation score in {{v:val_scores}} and a test score in {{v:test_scores}} (scores between {{n:0}} and {{n:1}}). Choose the model with the lowest validation score into {{v:chosen}}. Print {{s:\"chosen:\"}}, {{s:\"test untouched while choosing:\"}} with {{s:\"True\"}}, {{s:\"final test score:\"}} with the test score of your chosen model, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bval_scores\s*=)(?=[\s\S]*\btest_scores\s*=)(?=[\s\S]*\bchosen\s*=)(?=[\s\S]*min\s*\()(?=[\s\S]*chosen:)(?=[\s\S]*test untouched while choosing:)(?=[\s\S]*final test score:)(?=[\s\S]*print\s*\()/,
      "message": "Pick the lowest validation score with min(), report the chosen model, the untouched-test flag and its test score."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project: 24 rows and a seed",
    "ref": {
      "title": "the study rows",
      "text": "Now build a small project with 24 hard-coded rows of hours studied and whether the student passed. Random(7).",
      "code": "rows = [(1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"), (3.0, \"fail\"), (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"), (5.0, \"pass\"), (5.5, \"pass\"), (6.0, \"pass\"), (6.5, \"pass\"), (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"), (8.5, \"pass\"), (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"), (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\")]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[my_offcut] for my_offcut in order[:18]]\ntest_rows = [rows[my_offcut] for my_offcut in order[18:]]",
      "line": "Now build a small project with 24 hard-coded rows of hours studied and whether the student…"
    },
    "lesson": {
      "lead": "Store the 24 rows, shuffle row numbers with seed 7 and split 18 train and 6 test rows.",
      "steps": [
        "Import random and store the 24 (hours, result) rows.",
        "Shuffle order with random.Random(7) and split at 18.",
        "Build train_rows and test_rows and print the counts and the test ends."
      ],
      "code": "import random\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"), (3.0, \"fail\"),\n    (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"), (5.0, \"pass\"), (5.5, \"pass\"),\n    (6.0, \"pass\"), (6.5, \"pass\"), (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"),\n    (8.5, \"pass\"), (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\")\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[my_sliver] for my_sliver in order[:18]]\ntest_rows = [rows[my_sliver] for my_sliver in order[18:]]\nprint(\"order:\", order)\nprint(\"all:\", len(rows), \"train:\", len(train_rows), \"test:\", len(test_rows))\nprint(\"first test:\", test_rows[0])\nprint(\"last test:\", test_rows[-1])",
      "tip": "The seed makes this split repeat on every run. Row index 2 is first in test: 2.0 hours, fail. Row index 10 is last: 6.0 hours, pass.",
      "output": "order: [5, 18, 22, 15, 7, 14, 23, 21, 6, 19, 13, 16, 8, 0, 9, 11, 3, 17, 2, 1, 20, 12, 4, 10]\nall: 24 train: 18 test: 6\nfirst test: (2.0, 'fail')\nlast test: (6.0, 'pass')\n"
    },
    "task": "Use the {{n:24}} study rows from the project in the same order. Shuffle their positions with {{fn:random.Random}} seed {{n:7}} and split into {{n:18}} training rows and {{n:6}} test rows. Print {{s:\"order:\"}}, {{s:\"all:\"}} with the total, train and test counts on the same line, {{s:\"first test:\"}} and {{s:\"last test:\"}}. Print these lines: {{out:order: [5, 18, 22, 15, 7, 14, 23, 21, 6, 19, 13, 16, 8, 0, 9, 11, 3, 17, 2, 1, 20, 12, 4, 10]\\nall: 24 train: 18 test: 6\\nfirst test: (2.0, 'fail')\\nlast test: (6.0, 'pass')}}.",
    "expected": "order: [5, 18, 22, 15, 7, 14, 23, 21, 6, 19, 13, 16, 8, 0, 9, 11, 3, 17, 2, 1, 20, 12, 4, 10]\nall: 24 train: 18 test: 6\nfirst test: (2.0, 'fail')\nlast test: (6.0, 'pass')",
    "hint": "Use order[:18] and order[18:], map those positions through rows, then print len values and the first and last test row.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*random\.Random\(7\))(?=[^]*shuffle\(order\))(?=[^]*train_rows)(?=[^]*test_rows)(?=[^]*first test:)/,
      "message": "Split the 24 rows with random.Random(7) and print the test ends.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project: majority baseline",
    "ref": {
      "title": "majority baseline",
      "text": "The baseline predicts the most common result in the training rows. Count the training labels with Counter, take the majority class, and predict it for all six test rows.",
      "code": "train_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\npredictions = [majority] * len(test_rows)\naccuracy = round(sum(my_trial == my_check for my_trial, my_check in zip(predictions, test_labels)) / len(test_labels), 2)",
      "line": "The baseline predicts the most common result in the training rows"
    },
    "lesson": {
      "lead": "Find the majority training class and score that baseline on the test rows.",
      "steps": [
        "Collect the training and test labels.",
        "Find the majority class in the training labels only.",
        "Predict it for every test row, compare with the test labels and print accuracy."
      ],
      "code": "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"), (3.0, \"fail\"),\n    (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"), (5.0, \"pass\"), (5.5, \"pass\"),\n    (6.0, \"pass\"), (6.5, \"pass\"), (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"),\n    (8.5, \"pass\"), (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\")\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[my_crop] for my_crop in order[:18]]\ntest_rows = [rows[my_crop] for my_crop in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\npredictions = [majority] * len(test_rows)\naccuracy = round(sum(my_harvest == my_probe for my_harvest, my_probe in zip(predictions, test_labels)) / len(test_labels), 2)\nprint(\"majority:\", majority)\nprint(\"predictions:\", predictions)\nprint(\"accuracy:\", accuracy)",
      "tip": "The training rows have 11 pass and 7 fail, so the majority is pass. Always saying pass gets 3 of the 6 test rows right: accuracy 0.5. That is the baseline to beat.",
      "output": "majority: pass\npredictions: ['pass', 'pass', 'pass', 'pass', 'pass', 'pass']\naccuracy: 0.5\n"
    },
    "task": "Using the project split and labels, find the majority training label with {{fn:Counter}}. Predict it for every test row, compare with the test labels, and print {{s:\"majority:\"}}, {{s:\"predictions:\"}} and {{s:\"accuracy:\"}} rounded to {{n:2}} decimals. Print these lines: {{out:majority: pass\\npredictions: ['pass', 'pass', 'pass', 'pass', 'pass', 'pass']\\naccuracy: 0.5}}.",
    "expected": "majority: pass\npredictions: ['pass', 'pass', 'pass', 'pass', 'pass', 'pass']\naccuracy: 0.5",
    "hint": "Find majority from train_labels only, make predictions = [majority] * len(test_rows), then count matches against test_labels.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*Counter)(?=[^]*most_common\(1\))(?=[^]*majority:)(?=[^]*accuracy:)(?=[^]*predictions:)/,
      "message": "Find the majority training class and score that baseline on the test rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project: threshold rule",
    "ref": {
      "title": "threshold rule",
      "text": "Predict pass when hours are at least 5.0 and score the rule on the test rows.",
      "code": "rule_predictions = [\"pass\" if hours >= 5.0 else \"fail\" for hours, label in test_rows]\naccuracy = round(sum(my_exam == my_module for my_exam, my_module in zip(rule_predictions, test_labels)) / len(test_labels), 2)",
      "line": "Predict pass when hours are at least 5.0 and score the rule on the test rows"
    },
    "lesson": {
      "lead": "Predict pass when hours are at least 5.0 and score the rule on the test rows.",
      "steps": [
        "Use test_rows and test_labels from the split.",
        "Build rule_predictions with a conditional expression.",
        "Compare with test_labels and print the threshold, predictions and accuracy."
      ],
      "code": "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"), (3.0, \"fail\"),\n    (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"), (5.0, \"pass\"), (5.5, \"pass\"),\n    (6.0, \"pass\"), (6.5, \"pass\"), (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"),\n    (8.5, \"pass\"), (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\")\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[my_audit] for my_audit in order[:18]]\ntest_rows = [rows[my_audit] for my_audit in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\nrule_predictions = [\"pass\" if hours >= 5.0 else \"fail\" for hours, label in test_rows]\naccuracy = round(sum(my_review == my_quiz for my_review, my_quiz in zip(rule_predictions, test_labels)) / len(test_labels), 2)\nprint(\"threshold:\", 5.0)\nprint(\"predictions:\", rule_predictions)\nprint(\"accuracy:\", accuracy)",
      "tip": "The rule gets 5 of the 6 test rows right. It misses one pass row at 3.5 hours, so accuracy is 0.83. That beats the 0.5 baseline.",
      "output": "threshold: 5.0\npredictions: ['fail', 'fail', 'fail', 'pass', 'fail', 'pass']\naccuracy: 0.83\n"
    },
    "task": "Set {{v:rows}} to the 24 project rows from the lesson, split with seed {{n:7}} into 18 train and 6 test rows, and use the test rows. Predict {{s:\"pass\"}} when hours are at least {{n:5.0}} and {{s:\"fail\"}} otherwise. Score the rule against the test labels and print {{s:\"threshold:\"}} with {{n:5.0}}, {{s:\"predictions:\"}} and {{s:\"accuracy:\"}} rounded to {{n:2}} decimals. Print these lines: {{out:threshold: 5.0\\npredictions: ['fail', 'fail', 'fail', 'pass', 'fail', 'pass']\\naccuracy: 0.83}}.",
    "expected": "threshold: 5.0\npredictions: ['fail', 'fail', 'fail', 'pass', 'fail', 'pass']\naccuracy: 0.83",
    "hint": "Build predictions with a conditional expression over test_rows, then count matches against test_labels.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*Random\(7\))(?=[^]*hours >= 5\.0)(?=[^]*threshold:)(?=[^]*accuracy:)(?=[^]*predictions:)/,
      "message": "Build the threshold rule and score it on the test rows.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: baseline matrix",
    "ref": {
      "title": "baseline matrix",
      "text": "The baseline always predicts pass. Build a confusion matrix with pass as the positive class.",
      "code": "def confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, my_lot in zip(actual, pred):\n        if my_lot == \"pass\" and a == \"pass\": counts[\"tp\"] += 1\n        elif my_lot == \"pass\" and a == \"fail\": counts[\"fp\"] += 1\n        elif my_lot == \"fail\" and a == \"fail\": counts[\"tn\"] += 1\n        else: counts[\"fn\"] += 1\n    return counts\nbase_matrix = confusion(test_labels, [majority] * len(test_rows))",
      "line": "The baseline always predicts pass"
    },
    "lesson": {
      "lead": "Build the baseline confusion matrix by looping over the test labels and predictions.",
      "steps": [
        "Define confusion(actual, pred) with a dict of four counts.",
        "Make base_pred = [majority] * len(test_rows).",
        "Call confusion(test_labels, base_pred) and print the matrix."
      ],
      "code": "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"), (3.0, \"fail\"),\n    (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"), (5.0, \"pass\"), (5.5, \"pass\"),\n    (6.0, \"pass\"), (6.5, \"pass\"), (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"),\n    (8.5, \"pass\"), (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\")\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[my_bundle] for my_bundle in order[:18]]\ntest_rows = [rows[my_bundle] for my_bundle in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, my_packet in zip(actual, pred):\n        if my_packet == \"pass\" and a == \"pass\": counts[\"tp\"] += 1\n        elif my_packet == \"pass\" and a == \"fail\": counts[\"fp\"] += 1\n        elif my_packet == \"fail\" and a == \"fail\": counts[\"tn\"] += 1\n        else: counts[\"fn\"] += 1\n    return counts\nbase_pred = [majority] * len(test_rows)\nbase_matrix = confusion(test_labels, base_pred)\nprint(\"baseline matrix:\", base_matrix)",
      "tip": "The baseline gets all 3 pass rows right (tp = 3) but calls all 3 fail rows pass (fp = 3). It makes no fail predictions, so tn and fn are 0.",
      "output": "baseline matrix: {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0}\n"
    },
    "task": "Using the project split and {{v:majority}}, write {{fn:confusion}} with a loop over test labels and predictions that counts true positive, false positive, true negative and false negative labels. Make {{v:base_pred}} with the majority for each test row and print {{s:\"baseline matrix:\"}} with the result. Print these lines: {{out:baseline matrix: {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0} }}.",
    "expected": "baseline matrix: {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0}",
    "hint": "Use four branches for pass/pass, pass/fail, fail/fail and the remaining case, then call confusion on test_labels and base_pred.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def confusion)(?=[^]*tp)(?=[^]*fp)(?=[^]*tn)(?=[^]*fn)(?=[^]*matrix:)/,
      "message": "Build the four-count confusion matrix with a loop for the baseline.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project: rule matrix",
    "ref": {
      "title": "rule matrix",
      "text": "Now score the threshold rule the same way. Build rule_predictions from the test rows, then pass them to confusion with the test labels.",
      "code": "rule_predictions = [\"pass\" if hours >= 5.0 else \"fail\" for hours, label in test_rows]\nrule_matrix = confusion(test_labels, rule_predictions)\nprint(\"rule matrix:\", rule_matrix)",
      "line": "Now score the threshold rule the same way"
    },
    "lesson": {
      "lead": "Build the rule confusion matrix for the test rows.",
      "steps": [
        "Build rule_predictions from test_rows.",
        "Call confusion(test_labels, rule_predictions).",
        "Print the rule matrix."
      ],
      "code": "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"), (3.0, \"fail\"),\n    (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"), (5.0, \"pass\"), (5.5, \"pass\"),\n    (6.0, \"pass\"), (6.5, \"pass\"), (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"),\n    (8.5, \"pass\"), (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\")\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[main_sample] for main_sample in order[:18]]\ntest_rows = [rows[main_sample] for main_sample in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for main_subset, main_portion in zip(actual, pred):\n        if main_portion == \"pass\" and main_subset == \"pass\": counts[\"tp\"] += 1\n        elif main_portion == \"pass\" and main_subset == \"fail\": counts[\"fp\"] += 1\n        elif main_portion == \"fail\" and main_subset == \"fail\": counts[\"tn\"] += 1\n        else: counts[\"fn\"] += 1\n    return counts\nrule_predictions = [\"pass\" if hours >= 5.0 else \"fail\" for hours, label in test_rows]\nrule_matrix = confusion(test_labels, rule_predictions)\nprint(\"rule matrix:\", rule_matrix)",
      "tip": "The rule gets 2 pass rows right and 3 fail rows right. It has no false positives. It misses 1 pass row at 3.5 hours, so fn = 1.",
      "output": "rule matrix: {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1}\n"
    },
    "task": "Using the project split and the threshold rule for {{n:5.0}} hours, write {{fn:confusion}} with the four counts. Build {{v:rule_predictions}} for the test rows and print {{s:\"rule matrix:\"}} with the confusion result. Print these lines: {{out:rule matrix: {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1} }}.",
    "expected": "rule matrix: {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1}",
    "hint": "Use the threshold conditional for rule_predictions, then call confusion on test_labels and rule_predictions.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def confusion)(?=[^]*tp)(?=[^]*fp)(?=[^]*tn)(?=[^]*fn)(?=[^]*matrix:)/,
      "message": "Build the four-count confusion matrix with a loop for the threshold rule.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "a small seeded check",
    "intro": "No new words. Pick your own study rows, seed and threshold, then compare two simple models.",
    "task": "Import {{fn:random}} and {{fn:Counter}}. Pick your own seed and your own list of fourteen (hours, label) rows for {{v:rows}} with labels {{s:\"pass\"}} or {{s:\"fail\"}}, and choose your own threshold in hours. Shuffle positions with your seed, use the first {{n:10}} rows for training and the last {{n:4}} for testing. Find the majority training label. Print {{s:\"majority:\"}}, {{s:\"baseline accuracy:\"}} for the majority baseline and {{s:\"rule accuracy:\"}} for the rule that predicts {{s:\"pass\"}} at your threshold hours or more, both rounded to {{n:2}} decimals, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+random)(?=[\s\S]*Counter\s*\()(?=[\s\S]*most_common\s*\(\s*1\s*\))(?=[\s\S]*>=)(?=[\s\S]*majority:)(?=[\s\S]*baseline accuracy:)(?=[\s\S]*rule accuracy:)(?=[\s\S]*print\s*\()/,
      "message": "Shuffle with random.Random, find the majority label with Counter and most_common(1), score a >= threshold rule on the test rows and print the labels."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project: precision and recall",
    "ref": {
      "title": "precision and recall report",
      "text": "Read precision and recall for both models from their matrices. The baseline finds every real pass row but has false positives.",
      "code": "bp = precision(base_matrix[\"tp\"], base_matrix[\"fp\"])\nbr = recall(base_matrix[\"tp\"], base_matrix[\"fn\"])\nrp = precision(rule_matrix[\"tp\"], rule_matrix[\"fp\"])\nrr = recall(rule_matrix[\"tp\"], rule_matrix[\"fn\"])",
      "line": "Read precision and recall for both models from their matrices"
    },
    "lesson": {
      "lead": "Compute precision and recall for the baseline and the rule from their matrices.",
      "steps": [
        "Define precision and recall with zero guards.",
        "Compute both scores for base_matrix and rule_matrix.",
        "Print each pair and compare which model is stronger on each score."
      ],
      "code": "def confusion(actual, pred):\n    main_share = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for main_batch, main_fold in zip(actual, pred):\n        if main_fold == \"pass\" and main_batch == \"pass\": main_share[\"tp\"] += 1\n        elif main_fold == \"pass\" and main_batch == \"fail\": main_share[\"fp\"] += 1\n        elif main_fold == \"fail\" and main_batch == \"fail\": main_share[\"tn\"] += 1\n        else: main_share[\"fn\"] += 1\n    return main_share\ndef precision(tp, fp):\n    if tp + fp == 0:\n        return 0.0\n    return round(tp / (tp + fp), 2)\ndef recall(tp, fn):\n    if tp + fn == 0:\n        return 0.0\n    return round(tp / (tp + fn), 2)\nbase_matrix = {\"tp\": 3, \"fp\": 3, \"tn\": 0, \"fn\": 0}\nrule_matrix = {\"tp\": 2, \"fp\": 0, \"tn\": 3, \"fn\": 1}\nbp = precision(base_matrix[\"tp\"], base_matrix[\"fp\"])\nbr = recall(base_matrix[\"tp\"], base_matrix[\"fn\"])\nrp = precision(rule_matrix[\"tp\"], rule_matrix[\"fp\"])\nrr = recall(rule_matrix[\"tp\"], rule_matrix[\"fn\"])\nprint(\"baseline precision, recall:\", bp, br)\nprint(\"rule precision, recall:\", rp, rr)\nprint(\"rule higher precision:\", rp > bp)\nprint(\"baseline higher recall:\", br > rr)",
      "tip": "The baseline has recall 1.0 but precision 0.5 because it calls every row pass. The rule has precision 1.0 but recall 0.67 because it misses one pass row.",
      "output": "baseline precision, recall: 0.5 1.0\nrule precision, recall: 1.0 0.67\nrule higher precision: True\nbaseline higher recall: True\n"
    },
    "task": "Use {{v:base_matrix}} = { {{s:\"tp\"}}: {{n:3}}, {{s:\"fp\"}}: {{n:3}}, {{s:\"tn\"}}: {{n:0}}, {{s:\"fn\"}}: {{n:0}} } and {{v:rule_matrix}} = { {{s:\"tp\"}}: {{n:2}}, {{s:\"fp\"}}: {{n:0}}, {{s:\"tn\"}}: {{n:3}}, {{s:\"fn\"}}: {{n:1}} }. Write {{fn:precision}} and {{fn:recall}} with zero guards. Print {{s:\"baseline precision, recall:\"}}, {{s:\"rule precision, recall:\"}}, {{s:\"rule higher precision:\"}} and {{s:\"baseline higher recall:\"}} with the comparisons. Print these lines: {{out:baseline precision, recall: 0.5 1.0\\nrule precision, recall: 1.0 0.67\\nrule higher precision: true\\nbaseline higher recall: true}}.",
    "expected": "baseline precision, recall: 0.5 1.0\nrule precision, recall: 1.0 0.67\nrule higher precision: true\nbaseline higher recall: true",
    "hint": "Use tp with fp for precision and tp with fn for recall on each matrix, then compare rp > bp and br > rr.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def precision)(?=[^]*def recall)(?=[^]*baseline precision, recall:)(?=[^]*rule precision, recall:)/,
      "message": "Compute precision and recall for both models from their matrices.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project: short comparison",
    "ref": {
      "title": "compare the two models",
      "text": "Print one short comparison of the baseline and the threshold rule. Include accuracy and the confusion matrix for each, then say which one wins on the test rows.",
      "code": "print(f\"baseline accuracy: {base_acc} matrix: {base_matrix}\")\nprint(f\"rule accuracy: {rule_acc} matrix: {rule_matrix}\")\nprint(\"winner:\", \"threshold rule\" if rule_acc > base_acc else \"baseline\")",
      "line": "Print one short comparison of the baseline and the threshold rule"
    },
    "lesson": {
      "lead": "Print the accuracy and matrix for both models and name the winner.",
      "steps": [
        "Compute the baseline and rule predictions and matrices.",
        "Round both accuracies to two decimals.",
        "Print the two short lines and the winner."
      ],
      "code": "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"), (3.0, \"fail\"),\n    (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"), (5.0, \"pass\"), (5.5, \"pass\"),\n    (6.0, \"pass\"), (6.5, \"pass\"), (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"),\n    (8.5, \"pass\"), (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\")\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[main_block] for main_block in order[:18]]\ntest_rows = [rows[main_block] for main_block in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\ndef confusion(actual, pred):\n    counts = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for main_chunk, main_segment in zip(actual, pred):\n        if main_segment == \"pass\" and main_chunk == \"pass\": counts[\"tp\"] += 1\n        elif main_segment == \"pass\" and main_chunk == \"fail\": counts[\"fp\"] += 1\n        elif main_segment == \"fail\" and main_chunk == \"fail\": counts[\"tn\"] += 1\n        else: counts[\"fn\"] += 1\n    return counts\nbase_pred = [majority] * len(test_rows)\nrule_pred = [\"pass\" if hours >= 5.0 else \"fail\" for hours, label in test_rows]\nbase_acc = round(sum(main_segment == main_section for main_segment, main_section in zip(base_pred, test_labels)) / len(test_labels), 2)\nrule_acc = round(sum(main_segment == main_section for main_segment, main_section in zip(rule_pred, test_labels)) / len(test_labels), 2)\nbase_matrix = confusion(test_labels, base_pred)\nrule_matrix = confusion(test_labels, rule_pred)\nprint(\"baseline accuracy:\", base_acc, \"matrix:\", base_matrix)\nprint(\"rule accuracy:\", rule_acc, \"matrix:\", rule_matrix)\nprint(\"winner:\", \"threshold rule\" if rule_acc > base_acc else \"baseline\")",
      "tip": "The rule wins on test accuracy, 0.83 to 0.5. The matrices show why: the baseline has false positives, while the rule has one false negative and none false positive.",
      "output": "baseline accuracy: 0.5 matrix: {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0}\nrule accuracy: 0.83 matrix: {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1}\nwinner: threshold rule\n"
    },
    "task": "Set {{v:rows}} to the 24 project rows from the lesson and split with seed {{n:7}} into 18 train and 6 test rows. Use the majority baseline and the threshold rule for {{n:5.0}} hours. Write {{fn:confusion}} with four counts and compute both accuracies rounded to {{n:2}} decimals and both matrices. Print {{s:\"baseline accuracy:\"}} with its accuracy and matrix on one line, {{s:\"rule accuracy:\"}} with its accuracy and matrix on one line, and {{s:\"winner:\"}} with {{s:\"threshold rule\"}} if the rule has higher accuracy else {{s:\"baseline\"}}. Print these lines: {{out:baseline accuracy: 0.5 matrix: {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0}\\nrule accuracy: 0.83 matrix: {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1}\\nwinner: threshold rule}}.",
    "expected": "baseline accuracy: 0.5 matrix: {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0}\nrule accuracy: 0.83 matrix: {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1}\nwinner: threshold rule",
    "hint": "Reuse the split, majority, rule predictions and confusion helper, then print the two model lines and the winner.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*rows = \[)(?=[^]*Random\(7\))(?=[^]*def confusion\()(?=[^]*baseline accuracy:)(?=[^]*rule accuracy:)(?=[^]*winner:)/,
      "message": "Print the short comparison lines for both models.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "project: run twice and check",
    "ref": {
      "title": "run it twice",
      "text": "Put the whole project in a function called run and call it twice. Both results should match because the split uses the fixed seed 7 and there is no clock or random draw without a seed.",
      "code": "def run():\n    ...\n    return {\"baseline accuracy\": base_acc, \"rule accuracy\": rule_acc, \"baseline matrix\": base_matrix, \"rule matrix\": rule_matrix}\nfirst = run()\nmain_offcut = run()\nprint(\"match:\", first == main_offcut)",
      "line": "Put the whole project in a function called run and call it twice"
    },
    "lesson": {
      "lead": "Wrap the project in run(), call it twice and check that both results match.",
      "steps": [
        "Put the rows, split, models and matrices inside def run().",
        "Return a dict with both accuracies and both matrices.",
        "Call run() twice, print the match check and the first result."
      ],
      "code": "import random\nfrom collections import Counter\nrows = [\n    (1.0, \"fail\"), (1.5, \"fail\"), (2.0, \"fail\"), (2.5, \"fail\"), (3.0, \"fail\"),\n    (3.5, \"fail\"), (4.0, \"fail\"), (4.5, \"fail\"), (5.0, \"pass\"), (5.5, \"pass\"),\n    (6.0, \"pass\"), (6.5, \"pass\"), (7.0, \"pass\"), (7.5, \"pass\"), (8.0, \"pass\"),\n    (8.5, \"pass\"), (9.0, \"pass\"), (9.5, \"pass\"), (10.0, \"pass\"), (10.5, \"pass\"),\n    (3.5, \"pass\"), (4.0, \"pass\"), (6.0, \"fail\"), (6.5, \"fail\")\n]\norder = list(range(len(rows)))\nrandom.Random(7).shuffle(order)\ntrain_rows = [rows[main_piece] for main_piece in order[:18]]\ntest_rows = [rows[main_piece] for main_piece in order[18:]]\ntrain_labels = [label for hours, label in train_rows]\ntest_labels = [label for hours, label in test_rows]\nmajority = Counter(train_labels).most_common(1)[0][0]\ndef confusion(actual, pred):\n    main_slab = {\"tp\": 0, \"fp\": 0, \"tn\": 0, \"fn\": 0}\n    for a, main_shard in zip(actual, pred):\n        if main_shard == \"pass\" and a == \"pass\": main_slab[\"tp\"] += 1\n        elif main_shard == \"pass\" and a == \"fail\": main_slab[\"fp\"] += 1\n        elif main_shard == \"fail\" and a == \"fail\": main_slab[\"tn\"] += 1\n        else: main_slab[\"fn\"] += 1\n    return main_slab\ndef run():\n    base_pred = [majority] * len(test_rows)\n    rule_pred = [\"pass\" if hours >= 5.0 else \"fail\" for hours, label in test_rows]\n    base_acc = round(sum(main_shard == main_wedge for main_shard, main_wedge in zip(base_pred, test_labels)) / len(test_labels), 2)\n    rule_acc = round(sum(main_shard == main_wedge for main_shard, main_wedge in zip(rule_pred, test_labels)) / len(test_labels), 2)\n    return {\n        \"baseline accuracy\": base_acc,\n        \"rule accuracy\": rule_acc,\n        \"baseline matrix\": confusion(test_labels, base_pred),\n        \"rule matrix\": confusion(test_labels, rule_pred),\n    }\nfirst = run()\nmain_sliver = run()\nprint(\"match:\", first == main_sliver)\nprint(\"first:\", first)",
      "tip": "Both calls return the same dict because the seed fixes the split. A repeatable score is easier to trust and to compare with later changes.",
      "output": "match: True\nfirst: {'baseline accuracy': 0.5, 'rule accuracy': 0.83, 'baseline matrix': {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0}, 'rule matrix': {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1}}\n"
    },
    "task": "Wrap the project {{n:24}}-row split, baseline and threshold rule in {{fn:run}}. Return a dict with keys {{s:\"baseline accuracy\"}}, {{s:\"rule accuracy\"}}, {{s:\"baseline matrix\"}} and {{s:\"rule matrix\"}}. Call {{v:batch}} = {{fn:run}} and {{v:fold}} = {{fn:run}}. Print {{s:\"match:\"}} with whether the results match, then print the baseline accuracy, rule accuracy, baseline matrix and rule matrix from {{v:batch}} on four labeled lines. Print these lines: {{out:match: true\\nbaseline accuracy: 0.5\\nrule accuracy: 0.83\\nbaseline matrix: {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0}\\nrule matrix: {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1} }}.",
    "expected": "match: true\nbaseline accuracy: 0.5\nrule accuracy: 0.83\nbaseline matrix: {'tp': 3, 'fp': 3, 'tn': 0, 'fn': 0}\nrule matrix: {'tp': 2, 'fp': 0, 'tn': 3, 'fn': 1}",
    "hint": "Put the split, predictions and confusion helper inside run(), return the dict, call run() twice, then print each key from batch on its own line.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*def run\(\))(?=[^]*batch == fold)(?=[^]*match:)/,
      "message": "Run the project twice and check that both results match.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\(7\))|plt\.show))/,
        "message": "Use only local data, fixed seeds, standard Python, NumPy or matplotlib. Do not read the clock, use unseeded random, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "project: judge the study model",
    "intro": "Whole-unit task. Pick your own 24 study rows, seed and threshold, then judge both models on the test rows.",
    "task": "Whole-unit task: pick your own 24 study rows as (hours, label) pairs for {{v:rows}} with labels {{s:\"pass\"}} or {{s:\"fail\"}}, your own seed and your own threshold. Import {{v:random}} and {{fn:Counter}}. Split with your seed into {{n:18}} train rows and {{n:6}} test rows. Find the majority training label. Build the majority baseline and the rule that predicts {{s:\"pass\"}} when hours are at least your threshold, else {{s:\"fail\"}}. Write {{fn:confusion}}, {{fn:precision}} and {{fn:recall}} with a loop and zero guards. Compute both test accuracies rounded to {{n:2}} decimals and both matrices. Print {{s:\"rows:\"}}, {{s:\"train:\"}} and {{s:\"test:\"}} counts, {{s:\"majority:\"}}, {{s:\"baseline accuracy:\"}}, {{s:\"baseline matrix:\"}}, {{s:\"rule accuracy:\"}}, {{s:\"rule matrix:\"}}, {{s:\"baseline precision, recall:\"}}, {{s:\"rule precision, recall:\"}}, {{s:\"best:\"}} with {{s:\"threshold rule\"}} if it has higher accuracy else {{s:\"baseline\"}}, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+random)(?=[\s\S]*Counter)(?=[\s\S]*most_common\s*\(\s*1\s*\))(?=[\s\S]*>=)(?=[\s\S]*def\s+confusion)(?=[\s\S]*def\s+precision)(?=[\s\S]*def\s+recall)(?=[\s\S]*==\s*0)(?=[\s\S]*baseline accuracy:)(?=[\s\S]*rule accuracy:)(?=[\s\S]*best:)(?=[\s\S]*print\s*\()/,
      "message": "Split with random.Random, find the majority with Counter, score a >= threshold rule, define confusion, precision and recall with zero guards, and print the full comparison."
    },
    "open": true
  }
];
