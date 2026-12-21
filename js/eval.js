// Judging a Model: split, score, compare, cross-check and test.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Judging a Model reference tab.

export const EVAL_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "always right on the data it learned",
    "ref": {
      "title": "perfect on train is not proof",
      "text": "A model can match every answer in the table it learned from. That only shows it remembered the training rows.",
      "code": "answers = np.array([20.0, 24.0, 30.0, 36.0])\ntrain_preds = 2.0 * rows\nprint(\"train error:\", round(float(np.abs(train_preds - answers).mean()), 2))\nprint(\"perfect on learned rows proves nothing\")",
      "line": "A model can match every answer in the table it learned from"
    },
    "lesson": {
      "lead": "Start with a simple model that is perfect on the rows it learned. The training error is 0. That does not prove the model works on new data. You need rows it has not seen.",
      "steps": [
        "Make rows = np.array([10.0, 12.0, 15.0, 18.0]) and answers = np.array([20.0, 24.0, 30.0, 36.0]).",
        "Set train_preds = 2.0 * rows and compute the mean absolute error.",
        "Print the train error, the prediction for a new row 20.0, and the warning line that perfect on learned rows proves nothing."
      ],
      "code": "import numpy as np\n\nrows = np.array([10.0, 12.0, 15.0, 18.0])\nanswers = np.array([20.0, 24.0, 30.0, 36.0])\ntrain_preds = 2.0 * rows\nprint(\"train error:\", round(float(np.abs(train_preds - answers).mean()), 2))\nprint(\"new row 20 gives:\", 2.0 * 20.0)\nprint(\"perfect on learned rows proves nothing\")",
      "tip": "The train error is 0.0 because the model matches the four rows. The new row gives 40.0 by the same rule, but no answer for 20.0 was in the training table, so the zero score is not proof.",
      "output": "train error: 0.0\nnew row 20 gives: 40.0\nperfect on learned rows proves nothing"
    },
    "task": "Set {{v:check}} = {{fn:np.array}}([{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}]) and {{v:answers}} = {{fn:np.array}}([{{n:4.0}}, {{n:7.0}}, {{n:10.0}}, {{n:13.0}}]). Set {{v:train_preds}} = {{n:3.0}} * check + {{n:1.0}}. Print the result shown below. Output: {{out:train error: 0.0\\nnew row 5 gives: 16.0\\nperfect on learned rows proves nothing}}",
    "expected": "train error: 0.0\nnew row 5 gives: 16.0\nperfect on learned rows proves nothing",
    "hint": "The model is perfect on the four check it learned. Print the train error and the new row prediction. The zero score does not prove it works on new check.",
    "require": {
      "re": /(?=[^]*check = np\.array\(\[1\.0, 2\.0, 3\.0, 4\.0\]\))(?=[^]*answers = np\.array\(\[4\.0, 7\.0, 10\.0, 13\.0\]\))(?=[^]*train_preds = 3\.0 \* check \+ 1\.0)(?=[^]*"train error:")(?=[^]*np\.abs\(train_preds - answers\)\.mean\(\))(?=[^]*"new row 5 gives:")(?=[^]*"perfect on learned rows proves nothing")/,
      "message": "Match the four training check, print zero train error, then print the warning that zero train error proves nothing."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "split the rows by hand with a slice",
    "ref": {
      "title": "hand split",
      "text": "To judge a model, hold some rows back. Split the table into a train part and a test part.",
      "code": "train = df.iloc[:8]\ntest = df.iloc[8:]\nprint(\"train rows:\", len(train), \"test rows:\", len(test))",
      "line": "To judge a model, hold some rows back"
    },
    "lesson": {
      "lead": "Split the rows by hand with a slice. Give the first rows to train and keep the last rows for test. The test rows must stay away from fitting and choosing.",
      "steps": [
        "Make a table of 10 flats with size and price.",
        "Set train = df.iloc[:8] and test = df.iloc[8:].",
        "Print the train and test row counts and the size values in each part."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"size\": [45.0, 50.0, 55.0, 60.0, 65.0, 70.0, 75.0, 80.0, 85.0, 90.0],\n    \"price\": [90.0, 102.0, 112.0, 125.0, 135.0, 148.0, 158.0, 170.0, 182.0, 192.0]\n})\ntrain = df.iloc[:8]\ntest = df.iloc[8:]\nprint(\"train rows:\", len(train), \"test rows:\", len(test))\nprint(\"train sizes:\", train[\"size\"].tolist())\nprint(\"test sizes:\", test[\"size\"].tolist())",
      "tip": "The first 8 rows train the model and the last 2 rows test it. A hand slice is easy to read; the next lesson makes a split that stays the same when the row order changes.",
      "output": "train rows: 8 test rows: 2\ntrain sizes: [45.0, 50.0, 55.0, 60.0, 65.0, 70.0, 75.0, 80.0]\ntest sizes: [85.0, 90.0]"
    },
    "task": "Make a table of {{n:10}} shops with {{v:hours}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:9}}, {{n:10}}] and {{v:sales}} = [{{n:12}}, {{n:20}}, {{n:28}}, {{n:36}}, {{n:44}}, {{n:50}}, {{n:58}}, {{n:66}}, {{n:72}}, {{n:80}}]. Set {{v:split}} = {{n:7}}, {{v:train}} = df at {{v:iloc}} before split and {{v:test}} = df at iloc from split. Print {{s:\"train rows:\"}} and {{s:\"test rows:\"}} with the counts, {{s:\"train hours:\"}} with the train hours list, and {{s:\"test hours:\"}} with the test hours list. Output: {{out:train rows: 7 test rows: 3\\ntrain hours: [1, 2, 3, 4, 5, 6, 7]\\ntest hours: [8, 9, 10]}}",
    "expected": "train rows: 7 test rows: 3\ntrain hours: [1, 2, 3, 4, 5, 6, 7]\ntest hours: [8, 9, 10]",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bhours\s*=\s*\[)(?=[\s\S]*\bsales\s*=\s*\[)(?=[\s\S]*\bsplit\s*=\s*\d+)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.iloc\s*\[\s*:\s*split\s*\])(?=[\s\S]*\.iloc\s*\[\s*split\s*:\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Slice the first split rows for train and the rest for test, then print counts and hour lists."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "split with a fixed seed so it never changes",
    "ref": {
      "title": "fixed seed split",
      "text": "A fixed seed makes a random split repeatable. default_rng(7) gives the same order every time.",
      "code": "rng = np.random.default_rng(7)\norder = rng.permutation(len(df))\nn_train = int(len(df) * 0.7)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]",
      "line": "A fixed seed makes a random split repeatable"
    },
    "lesson": {
      "lead": "A hand slice depends on row order. Use a fixed seed to shuffle the row numbers, take 70 percent for train, and keep the rest for test. The same seed gives the same split every time.",
      "steps": [
        "Make a 10-row flat table with size and price.",
        "Set rng = np.random.default_rng(7), order = rng.permutation(len(df)), and n_train = int(len(df) * 0.7).",
        "Build train_idx and test_idx, print both, and check that a second rng with seed 7 gives the same train_idx."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"size\": [45.0, 50.0, 55.0, 60.0, 65.0, 70.0, 75.0, 80.0, 85.0, 90.0],\n    \"price\": [90.0, 102.0, 112.0, 125.0, 135.0, 148.0, 158.0, 170.0, 182.0, 192.0]\n})\nrng = np.random.default_rng(7)\norder = rng.permutation(len(df))\nn_train = int(len(df) * 0.7)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\nprint(\"train idx:\", train_idx.tolist())\nprint(\"test idx:\", test_idx.tolist())\nagain = np.random.default_rng(7).permutation(len(df))[:n_train]\nprint(\"same split again:\", train_idx.tolist() == again.tolist())\nprint(\"train rows:\", len(train_idx), \"test rows:\", len(test_idx))",
      "tip": "Seed 7 gives the same train and test row numbers every run. same split again is True. Changing the seed changes the split; keeping the seed makes the score comparable.",
      "output": "train idx: [8, 0, 7, 1, 3, 6, 2]\ntest idx: [4, 5, 9]\nsame split again: True\ntrain rows: 7 test rows: 3"
    },
    "task": "Set {{v:n_rows}} = {{n:12}}, {{v:trial}} = [{{n:2}}, {{n:4}}, {{n:5}}, {{n:7}}, {{n:9}}, {{n:10}}, {{n:12}}, {{n:14}}, {{n:15}}, {{n:17}}, {{n:19}}, {{n:20}}], {{v:seed}} = {{n:7}} and {{v:share}} = {{n:0.7}}. Make df with x = {{fn:list}}({{fn:range}}(n_rows)) and trial. Set {{v:rng}} = {{fn:np.random.default_rng}}(seed), {{v:order}} = rng.permutation(len(df)), {{v:n_train}} = {{fn:int}}(len(df) * share), {{v:train_idx}} = order[:n_train] and {{v:test_idx}} = order[n_train:]. Run a second rng with the same seed and set {{v:same}} to whether the train indices match again. Print {{s:\"train idx:\"}} and {{s:\"test idx:\"}} with the lists, {{s:\"same split again:\"}} with same, and {{s:\"train rows:\"}} and {{s:\"test rows:\"}} with the counts. Output: {{out:train idx: [4, 6, 10, 0, 1, 3, 8, 7]\\ntest idx: [2, 5, 9, 11]\\nsame split again: True\\ntrain rows: 8 test rows: 4}}",
    "expected": "train idx: [4, 6, 10, 0, 1, 3, 8, 7]\ntest idx: [2, 5, 9, 11]\nsame split again: True\ntrain rows: 8 test rows: 4",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bn_rows\s*=\s*\d+)(?=[\s\S]*\btrial\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bshare\s*=\s*\d)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*int\s*\(\s*len\s*\(\s*df\s*\)\s*\*\s*share\s*\))(?=[\s\S]*train_idx\s*=\s*order\s*\[\s*:\s*n_train\s*\])(?=[\s\S]*test_idx\s*=\s*order\s*\[\s*n_train\s*:\s*\])(?=[\s\S]*\bsame\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Use the seed to pick train and test rows, print both index lists, and confirm a second run with the same seed gives the same split."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "score on train rows, then on test rows",
    "ref": {
      "title": "train and test side by side",
      "text": "Evaluate the same model on both parts. Compute the error on the train rows and the error on the test rows.",
      "code": "train_mae = np.abs(train_pred - train_actual).mean()\ntest_mae = np.abs(test_pred - test_actual).mean()\nprint(\"train MAE:\", round(train_mae, 2), \"test MAE:\", round(test_mae, 2))",
      "line": "Evaluate the same model on both parts"
    },
    "lesson": {
      "lead": "Now score the same model twice: once on the train rows and once on the test rows. Print the two numbers side by side and compare them.",
      "steps": [
        "Make the 10-row flat table and split it into the first 8 train rows and last 2 test rows.",
        "Predict price = 2.0 * size + 2.0 for both parts.",
        "Compute the mean absolute error on train and on test, and print both side by side."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"size\": [45.0, 50.0, 55.0, 60.0, 65.0, 70.0, 75.0, 80.0, 85.0, 90.0],\n    \"price\": [90.0, 102.0, 112.0, 125.0, 135.0, 148.0, 158.0, 170.0, 182.0, 192.0]\n})\ntrain = df.iloc[:8]\ntest = df.iloc[8:]\ntrain_pred = 2.0 * train[\"size\"].to_numpy() + 2.0\ntest_pred = 2.0 * test[\"size\"].to_numpy() + 2.0\ntrain_mae = np.abs(train_pred - train[\"price\"].to_numpy()).mean()\ntest_mae = np.abs(test_pred - test[\"price\"].to_numpy()).mean()\nprint(\"train MAE:\", round(float(train_mae), 2), \"test MAE:\", round(float(test_mae), 2))\nprint(\"gap:\", round(float(test_mae - train_mae), 2))",
      "tip": "The train MAE and test MAE are side by side. A higher test number means the model did worse on rows it did not learn from.",
      "output": "train MAE: 3.5 test MAE: 10.0\ngap: 6.5"
    },
    "task": "Set {{v:hours}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:9}}, {{n:10}}], {{v:sales}} = [{{n:12}}, {{n:20}}, {{n:28}}, {{n:36}}, {{n:44}}, {{n:50}}, {{n:58}}, {{n:66}}, {{n:72}}, {{n:80}}], {{v:split}} = {{n:7}}, {{v:slope}} = {{n:8.0}} and {{v:intercept}} = {{n:4.0}}. Make df with hours and sales. Set {{v:train}} = df at iloc before split and {{v:test}} = df at iloc from split. Predict sales = slope * hours + intercept on both parts. Compute {{v:train_mae}} and {{v:test_mae}} with {{fn:np.abs}}(prediction - sales).{{fn:mean}}(). Print {{s:\"train mae:\"}} and {{s:\"test mae:\"}} rounded to {{n:2}} places on one line. Output: {{out:train mae: 0.57 test mae: 3.33}}",
    "expected": "train mae: 0.57 test mae: 3.33",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bhours\s*=\s*\[)(?=[\s\S]*\bsales\s*=\s*\[)(?=[\s\S]*\bsplit\s*=\s*\d+)(?=[\s\S]*\bslope\s*=\s*\d)(?=[\s\S]*\bintercept\s*=\s*\d)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.iloc\s*\[\s*:\s*split\s*\])(?=[\s\S]*\.iloc\s*\[\s*split\s*:\s*\])(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*train_mae)(?=[\s\S]*test_mae)(?=[\s\S]*print\s*\()/,
      "message": "Predict both parts with the same rule, compute MAE on each part, and print the two numbers side by side."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "mean absolute error by hand",
    "ref": {
      "title": "MAE by hand",
      "text": "Mean absolute error, or MAE, is the average size of the miss. First take the gap for each row: predicted minus actual.",
      "code": "gaps = pred - actual\nabs_gaps = np.abs(gaps)\nmae = abs_gaps.mean()\nprint(\"MAE:\", round(float(mae), 2))",
      "line": "Mean absolute error, or MAE, is the average size of the miss"
    },
    "lesson": {
      "lead": "Mean absolute error starts with one gap per row. Remove the sign with abs, then take the average. The answer is in the same dollars as the answer column.",
      "steps": [
        "Set actual = np.array([10.0, 12.0, 14.0, 16.0]) and pred = np.array([11.0, 12.0, 12.0, 18.0]).",
        "Compute gaps = pred - actual and abs_gaps = np.abs(gaps).",
        "Print gaps, abs_gaps, MAE rounded to 2 decimals, and what a 3 dollar gap means."
      ],
      "code": "import numpy as np\n\nactual = np.array([10.0, 12.0, 14.0, 16.0])\npred = np.array([11.0, 12.0, 12.0, 18.0])\ngaps = pred - actual\nabs_gaps = np.abs(gaps)\nmae = abs_gaps.mean()\nprint(\"gaps:\", gaps.tolist())\nprint(\"absolute gaps:\", abs_gaps.tolist())\nprint(\"MAE:\", round(float(mae), 2))\nprint(\"a gap of 3 dollars means the average miss is 3 dollars\")",
      "tip": "The gaps are 1, 0, -2 and 2. The absolute gaps are 1, 0, 2 and 2, so MAE is 5 / 4 = 1.25. A 3 dollar MAE would mean the average miss is 3 dollars.",
      "output": "gaps: [1.0, 0.0, -2.0, 2.0]\nabsolute gaps: [1.0, 0.0, 2.0, 2.0]\nMAE: 1.25\na gap of 3 dollars means the average miss is 3 dollars"
    },
    "task": "Set {{v:actual}} = {{fn:np.array}}([{{n:20.0}}, {{n:25.0}}, {{n:30.0}}, {{n:40.0}}]) and {{v:pred}} = {{fn:np.array}}([{{n:22.0}}, {{n:24.0}}, {{n:33.0}}, {{n:38.0}}]). Set {{v:gaps}} = pred - actual and {{v:abs_gaps}} = {{fn:np.abs}}(gaps). Print the result shown below. Output: {{out:gaps: [2.0, -1.0, 3.0, -2.0]\\nabsolute gaps: [2.0, 1.0, 3.0, 2.0]\\nmae: 2.0\\na gap of 3 dollars means the average miss is 3 dollars}}",
    "expected": "gaps: [2.0, -1.0, 3.0, -2.0]\nabsolute gaps: [2.0, 1.0, 3.0, 2.0]\nmae: 2.0\na gap of 3 dollars means the average miss is 3 dollars",
    "hint": "The absolute gaps are 2, 1, 3 and 2. Their average is 2.0, so the MAE is 2.0 dollars.",
    "require": {
      "re": /(?=[^]*gaps = pred - actual)(?=[^]*abs_gaps = np\.abs\(gaps\))(?=[^]*"gaps:")(?=[^]*"absolute gaps:")(?=[^]*"MAE:", round\(float\(abs_gaps\.mean\(\)\), 2\))(?=[^]*"a gap of 3 dollars means the average miss is 3 dollars")/,
      "message": "Take the gaps, make them positive, average them, and print the meaning of a 3 dollar gap."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "seeded split with new line",
    "intro": "Make your own small table, split it with seed 11 and score your own straight line.",
    "task": "Set {{v:x}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:7}}, {{n:8}}, {{n:9}}, {{n:10}}, {{n:11}}, {{n:12}}] and {{v:y}} = [{{n:6.5}}, {{n:9.0}}, {{n:11.5}}, {{n:15.0}}, {{n:16.0}}, {{n:19.5}}, {{n:23.0}}, {{n:25.5}}, {{n:28.0}}, {{n:32.5}}, {{n:35.0}}, {{n:38.0}}]. Set {{v:slope}} = {{n:3.0}}, {{v:intercept}} = {{n:2.0}}, {{v:seed}} = {{n:11}} and {{v:share}} = {{n:0.7}}. Make {{v:df}} with x and y. Set {{v:rng}} = {{fn:np.random.default_rng}}(seed), {{v:order}} = rng.permutation(len(df)), {{v:n_train}} = int(len(df) * share), {{v:train_idx}} = order[:n_train] and {{v:test_idx}} = order[n_train:]. Set {{v:pred}} to slope * x + intercept for all rows. Compute train_mae and test_mae with {{fn:np.abs}}(y[idx] - pred[idx]).{{fn:mean}}(). Print {{s:\"train rows:\"}} and {{s:\"test rows:\"}} with the counts, then {{s:\"train mae:\"}} and {{s:\"test mae:\"}} rounded to {{n:2}} places. Output: {{out:train rows: 8 test rows: 4\\ntrain mae: 0.56 test mae: 0.75}}",
    "expected": "train rows: 8 test rows: 4\ntrain mae: 0.56 test mae: 0.75",
    "require": {
      "re": /(?=[\s\S]*\bx\s*=\s*\[)(?=[\s\S]*\by\s*=\s*\[)(?=[\s\S]*\bslope\s*=\s*\d)(?=[\s\S]*\bintercept\s*=\s*\d)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bshare\s*=\s*\d)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*int\s*\(\s*len\s*\(\s*df\s*\)\s*\*\s*share\s*\))(?=[\s\S]*train_idx\s*=\s*order\s*\[\s*:\s*n_train\s*\])(?=[\s\S]*test_idx\s*=\s*order\s*\[\s*n_train\s*:\s*\])(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Split with the seed, slice train_idx and test_idx, and compute both MAEs with np.abs()."
    },
    "hint": "Use the named values and the requested split or score logic, then print the shown lines."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "mean squared error and root mean squared error",
    "ref": {
      "title": "MSE and RMSE by hand",
      "text": "Mean squared error, or MSE, takes the same gaps, squares each one, and averages.",
      "code": "gaps = pred - actual\nsquared = gaps ** 2\nmse = squared.mean()\nrmse = np.sqrt(mse)\nprint(\"MSE:\", round(float(mse), 2), \"RMSE:\", round(float(rmse), 2))",
      "line": "Mean squared error, or MSE, takes the same gaps, squares each one, and averages"
    },
    "lesson": {
      "lead": "MSE uses the same gaps as MAE, but squares each gap before averaging. That makes a big miss count more. RMSE takes the square root so the number is back in dollars.",
      "steps": [
        "Set actual = np.array([10.0, 12.0, 14.0, 16.0]) and pred = np.array([11.0, 12.0, 12.0, 18.0]).",
        "Compute gaps = pred - actual, squared = gaps ** 2, mse = squared.mean(), and rmse = np.sqrt(mse).",
        "Print gaps, squared gaps, MAE, MSE and RMSE, then print how a big miss counts more."
      ],
      "code": "import numpy as np\n\nactual = np.array([10.0, 12.0, 14.0, 16.0])\npred = np.array([11.0, 12.0, 12.0, 18.0])\ngaps = pred - actual\nsquared = gaps ** 2\nmae = np.abs(gaps).mean()\nmse = squared.mean()\nrmse = np.sqrt(mse)\nprint(\"gaps:\", gaps.tolist())\nprint(\"squared gaps:\", squared.tolist())\nprint(\"MAE:\", round(float(mae), 2), \"MSE:\", round(float(mse), 2), \"RMSE:\", round(float(rmse), 2))\nprint(\"big miss: gaps [1, 9] give MSE 41.0 but MAE 5.0\")",
      "tip": "The gaps are 1, 0, -2 and 2. The squared gaps are 1, 0, 4 and 4. MSE is 2.25, RMSE is 1.5, and MAE is 1.25. A miss of 9 adds 81 to the squared sum while a miss of 1 adds only 1.",
      "output": "gaps: [1.0, 0.0, -2.0, 2.0]\nsquared gaps: [1.0, 0.0, 4.0, 4.0]\nMAE: 1.25 MSE: 2.25 RMSE: 1.5\nbig miss: gaps [1, 9] give MSE 41.0 but MAE 5.0"
    },
    "task": "Set {{v:actual}} = {{fn:np.array}}([{{n:20.0}}, {{n:25.0}}, {{n:30.0}}, {{n:40.0}}]) and {{v:pred}} = {{fn:np.array}}([{{n:22.0}}, {{n:24.0}}, {{n:33.0}}, {{n:38.0}}]). Set {{v:gaps}} = pred - actual and {{v:squared}} = gaps ** {{n:2}}. Print the result shown below. Output: {{out:gaps: [2.0, -1.0, 3.0, -2.0]\\nsquared gaps: [4.0, 1.0, 9.0, 4.0]\\nmae: 2.0 mse: 4.5 rmse: 2.12\\nbig miss: gaps [1, 9] give mse 41.0 but mae 5.0}}",
    "expected": "gaps: [2.0, -1.0, 3.0, -2.0]\nsquared gaps: [4.0, 1.0, 9.0, 4.0]\nmae: 2.0 mse: 4.5 rmse: 2.12\nbig miss: gaps [1, 9] give mse 41.0 but mae 5.0",
    "hint": "The gaps are 2, -1, 3 and -2. The squared gaps are 4, 1, 9 and 4, so MSE is 4.5 and RMSE is 2.12. MAE is 2.0.",
    "require": {
      "re": /(?=[^]*gaps = pred - actual)(?=[^]*squared = gaps \*\* 2)(?=[^]*"gaps:")(?=[^]*"squared gaps:")(?=[^]*"MAE:")(?=[^]*"MSE:")(?=[^]*"RMSE:")(?=[^]*np\.sqrt\(squared\.mean\(\)\))(?=[^]*"big miss: gaps \[1, 9\] give MSE 41\.0 but MAE 5\.0")/,
      "message": "Compute the gaps, squared gaps, MAE, MSE and RMSE, then print the big-miss example."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "compare two models on the same test rows",
    "ref": {
      "title": "same test, two models",
      "text": "To compare models fairly, score them on the same test rows with the same metric. A fancy model is not better just because it is complex.",
      "code": "simple_mae = np.abs(simple - actual).mean()\nfancy_mae = np.abs(fancy - actual).mean()\nprint(\"simple MAE:\", simple_mae, \"fancy MAE:\", fancy_mae)",
      "line": "To compare models fairly, score them on the same test rows with the same metric"
    },
    "lesson": {
      "lead": "Compare two models on the same test rows. The simple model and the fancy model get the same actual answers. Use MAE for both and see which is lower.",
      "steps": [
        "Set actual = np.array([12.0, 15.0, 18.0, 22.0, 25.0]).",
        "Set simple = np.array([13.0, 15.0, 19.0, 21.0, 26.0]) and fancy = np.array([10.0, 18.0, 15.0, 25.0, 22.0]).",
        "Compute both MAEs, print them, and print whether the simple model is better."
      ],
      "code": "import numpy as np\n\nactual = np.array([12.0, 15.0, 18.0, 22.0, 25.0])\nsimple = np.array([13.0, 15.0, 19.0, 21.0, 26.0])\nfancy = np.array([10.0, 18.0, 15.0, 25.0, 22.0])\nsimple_mae = np.abs(simple - actual).mean()\nfancy_mae = np.abs(fancy - actual).mean()\nprint(\"simple MAE:\", round(float(simple_mae), 2), \"fancy MAE:\", round(float(fancy_mae), 2))\nprint(\"simple is better:\", simple_mae < fancy_mae)",
      "tip": "Simple MAE is 0.8 and fancy MAE is 2.8. The simple model wins on these test rows. A fancy model must earn its place with a lower test score.",
      "output": "simple MAE: 0.8 fancy MAE: 2.8\nsimple is better: True"
    },
    "task": "Set {{v:actual}} = {{fn:np.array}}([{{n:30.0}}, {{n:32.0}}, {{n:35.0}}, {{n:40.0}}]), {{v:simple}} = {{fn:np.array}}([{{n:31.0}}, {{n:31.0}}, {{n:36.0}}, {{n:39.0}}]), and {{v:fancy}} = {{fn:np.array}}([{{n:28.0}}, {{n:36.0}}, {{n:32.0}}, {{n:44.0}}]). Compute {{v:simple_mae}} = {{fn:np.abs}}(simple - actual).{{fn:mean}}() and {{v:fancy_mae}} = {{fn:np.abs}}(fancy - actual).{{fn:mean}}(). Print the result shown below. Output: {{out:simple mae: 1.0 fancy mae: 3.25\\nsimple is better: true}}",
    "expected": "simple mae: 1.0 fancy mae: 3.25\nsimple is better: true",
    "hint": "Simple MAE is 1.0 and fancy MAE is 3.25. The simple model is better on these rows.",
    "require": {
      "re": /(?=[^]*actual = np\.array\(\[30\.0, 32\.0, 35\.0, 40\.0\]\))(?=[^]*simple_mae = np\.abs\(simple - actual\)\.mean\(\))(?=[^]*fancy_mae = np\.abs\(fancy - actual\)\.mean\(\))(?=[^]*"simple MAE:", round\(float\(simple_mae\), 2\), "fancy MAE:", round\(float\(fancy_mae\), 2\))(?=[^]*"simple is better:", simple_mae < fancy_mae)/,
      "message": "Score both models on the same test rows with MAE, print both, and tell whether the simple one is better."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a baseline you must beat: the mean",
    "ref": {
      "title": "baseline mean",
      "text": "A baseline is the simple answer to beat. For a number answer, the baseline predicts the mean of the training answers for every row.",
      "code": "mean = train_actual.mean()\nbaseline_pred = np.full(len(test_actual), mean)\nbaseline_mae = np.abs(baseline_pred - test_actual).mean()",
      "line": "A baseline is the simple answer to beat"
    },
    "lesson": {
      "lead": "A model must beat a baseline. The simplest baseline is the mean of the answer column: predict that same mean for every row. Score the baseline on the test rows, then check whether your model does better.",
      "steps": [
        "Set actual = np.array([10.0, 14.0, 18.0, 22.0]) and model = np.array([11.0, 15.0, 17.0, 21.0]).",
        "Set baseline_pred = np.full(len(actual), actual.mean()).",
        "Compute the baseline MAE and model MAE, print them with the mean, and print whether the model beats the baseline."
      ],
      "code": "import numpy as np\n\nactual = np.array([10.0, 14.0, 18.0, 22.0])\nmodel = np.array([11.0, 15.0, 17.0, 21.0])\nmean = actual.mean()\nbaseline_pred = np.full(len(actual), mean)\nbaseline_mae = np.abs(baseline_pred - actual).mean()\nmodel_mae = np.abs(model - actual).mean()\nprint(\"mean:\", mean, \"baseline preds:\", baseline_pred.tolist())\nprint(\"baseline MAE:\", round(float(baseline_mae), 2), \"model MAE:\", round(float(model_mae), 2))\nprint(\"model beats baseline:\", model_mae < baseline_mae)",
      "tip": "The mean is 16.0 and the baseline predicts 16.0 for every row. Its MAE is 4.0. The model MAE is 1.0, so the model beats the baseline.",
      "output": "mean: 16.0 baseline preds: [16.0, 16.0, 16.0, 16.0]\nbaseline MAE: 4.0 model MAE: 1.0\nmodel beats baseline: True"
    },
    "task": "Set {{v:actual}} = {{fn:np.array}}([{{n:8.0}}, {{n:12.0}}, {{n:16.0}}, {{n:20.0}}, {{n:24.0}}]) and {{v:model}} = {{fn:np.array}}([{{n:9.0}}, {{n:11.0}}, {{n:17.0}}, {{n:19.0}}, {{n:25.0}}]). Set {{v:mean}} = {{fn:actual.mean}}(), {{v:baseline_pred}} = {{fn:np.full}}({{fn:len}}(actual), mean), {{v:baseline_mae}} = {{fn:np.abs}}(baseline_pred - actual).{{fn:mean}}(), and {{v:model_mae}} = {{fn:np.abs}}(model - actual).{{fn:mean}}(). Print the result shown below. Output: {{out:baseline mae: 4.8 model mae: 1.0\\nmodel beats baseline: true}}",
    "expected": "baseline mae: 4.8 model mae: 1.0\nmodel beats baseline: true",
    "hint": "The mean is 16.0 and baseline MAE is 4.8. Model MAE is 1.0, so model beats baseline is True.",
    "require": {
      "re": /(?=[^]*mean = actual\.mean\(\))(?=[^]*baseline_pred = np\.full\(len\(actual\), mean\))(?=[^]*baseline_mae = np\.abs\(baseline_pred - actual\)\.mean\(\))(?=[^]*model_mae = np\.abs\(model - actual\)\.mean\(\))(?=[^]*"baseline MAE:", round\(float\(baseline_mae\), 2\), "model MAE:", round\(float\(model_mae\), 2\))(?=[^]*"model beats baseline:", model_mae < baseline_mae)/,
      "message": "Build the mean baseline, score it and the model with MAE, and print whether the model beats it."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "R squared in plain words: a good case",
    "ref": {
      "title": "R2 good case",
      "text": "R squared compares your model with the mean baseline. It is 1 minus the model's squared misses divided by the baseline's squared misses.",
      "code": "sse = ((actual - good) ** 2).sum()\nsst = ((actual - mean) ** 2).sum()\nr2 = 1 - sse / sst\nprint(\"R2 good:\", round(float(r2), 2))",
      "line": "R squared compares your model with the mean baseline"
    },
    "lesson": {
      "lead": "R squared is a fair comparison with the mean baseline. Compute the model's squared misses (SSE) and the baseline's squared misses (SST). One minus their ratio is R squared. Start with a good case.",
      "steps": [
        "Set actual = np.array([10.0, 14.0, 18.0, 22.0]) and good = np.array([11.0, 15.0, 17.0, 21.0]).",
        "Set mean = actual.mean(), sse = ((actual - good) ** 2).sum(), and sst = ((actual - mean) ** 2).sum().",
        "Compute r2 = 1 - sse / sst and print SSE, SST, R2 and the plain-words meaning."
      ],
      "code": "import numpy as np\n\nactual = np.array([10.0, 14.0, 18.0, 22.0])\ngood = np.array([11.0, 15.0, 17.0, 21.0])\nmean = actual.mean()\nsse = ((actual - good) ** 2).sum()\nsst = ((actual - mean) ** 2).sum()\nr2 = 1 - sse / sst\nprint(\"SSE:\", sse, \"SST:\", sst)\nprint(\"R2 good:\", round(float(r2), 2))\nprint(\"good model explains most of the spread\")",
      "tip": "SSE is 4.0 and SST is 80.0, so R squared is 0.95. The model explains 95 percent of the spread around the mean.",
      "output": "SSE: 4.0 SST: 80.0\nR2 good: 0.95\ngood model explains most of the spread"
    },
    "task": "Set {{v:actual}} = {{fn:np.array}}([{{n:5.0}}, {{n:10.0}}, {{n:15.0}}, {{n:20.0}}]) and {{v:good}} = {{fn:np.array}}([{{n:6.0}}, {{n:10.0}}, {{n:14.0}}, {{n:21.0}}]). Set {{v:mean}} = {{fn:actual.mean}}(), {{v:sse}} = ((actual - good) ** {{n:2}}).{{fn:sum}}(), and {{v:sst}} = ((actual - mean) ** {{n:2}}).{{fn:sum}}(). Compute {{v:r2}} = {{n:1}} - sse / sst. Print the result shown below. Output: {{out:sse: 3.0 sst: 125.0\\nr2 good: 0.98\\ngood model explains most of the spread}}",
    "expected": "sse: 3.0 sst: 125.0\nr2 good: 0.98\ngood model explains most of the spread",
    "hint": "SSE is 3.0 and SST is 125.0, so R squared is 0.98. The model explains 98 percent of the spread.",
    "require": {
      "re": /(?=[^]*sse = \(\(actual - good\) \*\* 2\)\.sum\(\))(?=[^]*sst = \(\(actual - mean\) \*\* 2\)\.sum\(\))(?=[^]*r2 = 1 - sse \/ sst)(?=[^]*"SSE:", sse, "SST:", sst)(?=[^]*"R2 good:", round\(float\(r2\), 2\))(?=[^]*"good model explains most of the spread")/,
      "message": "Compute SSE and SST for the good model, get R squared, and print the plain meaning."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "R squared in plain words: a bad case",
    "ref": {
      "title": "R2 bad case",
      "text": "An R squared of 1 is perfect and 0 matches the mean baseline. A negative R squared means the model is worse than just predicting the mean.",
      "code": "bad_sse = ((actual - bad) ** 2).sum()\nbad_r2 = 1 - bad_sse / sst\nprint(\"R2 bad:\", round(float(bad_r2), 2))",
      "line": "An R squared of 1 is perfect and 0 matches the mean baseline"
    },
    "lesson": {
      "lead": "Now the bad case. Use wrong predictions that are farther from the answers than the mean is. The R squared goes below zero, which says the model is worse than the baseline.",
      "steps": [
        "Set actual = np.array([10.0, 14.0, 18.0, 22.0]) and bad = np.array([20.0, 8.0, 24.0, 12.0]).",
        "Set mean = actual.mean(), bad_sse = ((actual - bad) ** 2).sum(), and sst = ((actual - mean) ** 2).sum().",
        "Compute bad_r2 = 1 - bad_sse / sst, print SSE, SST, R2 bad, and say it is worse than baseline."
      ],
      "code": "import numpy as np\n\nactual = np.array([10.0, 14.0, 18.0, 22.0])\nbad = np.array([20.0, 8.0, 24.0, 12.0])\nmean = actual.mean()\nbad_sse = ((actual - bad) ** 2).sum()\nsst = ((actual - mean) ** 2).sum()\nbad_r2 = 1 - bad_sse / sst\nprint(\"bad SSE:\", bad_sse, \"SST:\", sst)\nprint(\"R2 bad:\", round(float(bad_r2), 2))\nprint(\"negative means worse than baseline\")",
      "tip": "The bad sum of squared misses is 272 and SST is 80. R squared is -2.4. A negative value means the mean baseline would have done better.",
      "output": "bad SSE: 272.0 SST: 80.0\nR2 bad: -2.4\nnegative means worse than baseline"
    },
    "task": "Set {{v:actual}} = {{fn:np.array}}([{{n:5.0}}, {{n:10.0}}, {{n:15.0}}, {{n:20.0}}]) and {{v:bad}} = {{fn:np.array}}([{{n:15.0}}, {{n:5.0}}, {{n:25.0}}, {{n:10.0}}]). Set {{v:mean}} = {{fn:actual.mean}}(), {{v:bad_sse}} = ((actual - bad) ** {{n:2}}).{{fn:sum}}(), and {{v:sst}} = ((actual - mean) ** {{n:2}}).{{fn:sum}}(). Compute {{v:bad_r2}} = {{n:1}} - bad_sse / sst. Print the result shown below. Output: {{out:bad sse: 325.0 sst: 125.0\\nr2 bad: -1.6\\nnegative means worse than baseline}}",
    "expected": "bad sse: 325.0 sst: 125.0\nr2 bad: -1.6\nnegative means worse than baseline",
    "hint": "The bad SSE is 325 and SST is 125. R squared is -1.6, which is worse than the mean baseline.",
    "require": {
      "re": /(?=[^]*bad = np\.array\(\[15\.0, 5\.0, 25\.0, 10\.0\]\))(?=[^]*bad_sse = \(\(actual - bad\) \*\* 2\)\.sum\(\))(?=[^]*sst = \(\(actual - mean\) \*\* 2\)\.sum\(\))(?=[^]*bad_r2 = 1 - bad_sse \/ sst)(?=[^]*"bad SSE:", bad_sse, "SST:", sst)(?=[^]*"R2 bad:", round\(float\(bad_r2\), 2\))(?=[^]*"negative means worse than baseline")/,
      "message": "Compute SSE for the bad model, divide by SST, and print the negative R squared and warning."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "model against mean on fresh scores",
    "intro": "Compare your own predictions with the mean baseline using MAE, RMSE and R2.",
    "task": "Set {{v:actual}} = [{{n:10.0}}, {{n:12.0}}, {{n:15.0}}, {{n:18.0}}, {{n:22.0}}, {{n:25.0}}] and {{v:model}} = [{{n:11.0}}, {{n:13.0}}, {{n:14.0}}, {{n:19.0}}, {{n:21.0}}, {{n:26.0}}]. Compare them with the mean baseline. Set {{v:baseline_pred}} = {{fn:np.full}}(len(actual), mean of actual). Compute {{v:model_gaps}} = model - actual and {{v:base_gaps}} = baseline_pred - actual. Set {{v:sse}} = (model_gaps ** {{n:2}}).{{fn:sum}}(), {{v:sst}} = (base_gaps ** 2).sum(), {{v:r2}} = {{n:1}} - sse / sst. Print {{s:\"model MAE:\"}} and {{s:\"baseline MAE:\"}} rounded to 2 places on line one, {{s:\"model RMSE:\"}} rounded on line two, {{s:\"R2:\"}} rounded on line three, and {{s:\"beats baseline:\"}} with whether model MAE is lower on line four. Output: {{out:model MAE: 1.0 baseline MAE: 4.67\\nmodel RMSE: 1.0\\nR2: 0.96\\nbeats baseline: True}}",
    "expected": "model MAE: 1.0 baseline MAE: 4.67\nmodel RMSE: 1.0\nR2: 0.96\nbeats baseline: True",
    "require": {
      "re": /(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bmodel\s*=\s*\[)(?=[\s\S]*np\.full\s*\(\s*len\s*\(\s*actual\s*\))(?=[\s\S]*np\.array\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*model_gaps)(?=[\s\S]*base_gaps)(?=[\s\S]*\bsse\s*=)(?=[\s\S]*\bsst\s*=)(?=[\s\S]*\br2\s*=)(?=[\s\S]*\.sum\s*\(\s*\))(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use np.full for the mean baseline, compute both gap arrays, SSE, SST and R2, then print the scores."
    },
    "hint": "Use the named values and the requested split or score logic, then print the shown lines."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "a small helper for all three numbers",
    "ref": {
      "title": "score helper",
      "text": "Write one helper that takes real answers and predicted answers and returns three numbers: MAE, RMSE and R squared. Call it for every model so the score is computed the same way each time.",
      "code": "def score_model(y_true, y_pred):\n    if len(y_true) == 0:\n        return 0.0, 0.0, 0.0\n    ...\n    return round(mae, 2), round(rmse, 2), round(r2, 2)\nmae, rmse, r2 = score_model(actual, pred)",
      "line": "Write one helper that takes real answers and predicted answers and returns three numbers: MAE,…"
    },
    "lesson": {
      "lead": "Put MAE, RMSE and R squared in one helper. A helper keeps every model measured the same way and makes the tests in the next lesson easy to write.",
      "steps": [
        "Define score_model(y_true, y_pred) that converts both to float arrays.",
        "If the input is empty, return 0.0, 0.0, 0.0. Otherwise compute MAE, RMSE and R squared and return them rounded to 2 decimals.",
        "Call it on actual [10, 14, 18, 22] and pred [11, 15, 17, 21] and print the three numbers."
      ],
      "code": "import numpy as np\n\ndef score_model(y_true, y_pred):\n    y_true = np.array(y_true, dtype=float)\n    y_pred = np.array(y_pred, dtype=float)\n    if len(y_true) == 0:\n        return 0.0, 0.0, 0.0\n    gaps = y_pred - y_true\n    mae = np.abs(gaps).mean()\n    rmse = np.sqrt((gaps ** 2).mean())\n    ss_res = (gaps ** 2).sum()\n    ss_tot = ((y_true - y_true.mean()) ** 2).sum()\n    r2 = 1.0 if ss_tot == 0 else 1.0 - ss_res / ss_tot\n    return round(float(mae), 2), round(float(rmse), 2), round(float(r2), 2)\n\nactual = np.array([10.0, 14.0, 18.0, 22.0])\npred = np.array([11.0, 15.0, 17.0, 21.0])\nmae, rmse, r2 = score_model(actual, pred)\nprint(\"MAE:\", mae, \"RMSE:\", rmse, \"R2:\", r2)",
      "tip": "The helper returns (1.0, 1.0, 0.95). Every model gets the same three numbers in the same order.",
      "output": "MAE: 1.0 RMSE: 1.0 R2: 0.95"
    },
    "task": "Write {{fn:score_model}}(y_true, y_pred) with an empty guard returning {{n:0.0}}, {{n:0.0}}, {{n:0.0}} and the three numbers rounded to {{n:2}} decimals. Set {{v:actual}} = [{{n:20.0}}, {{n:25.0}}, {{n:30.0}}, {{n:40.0}}] and {{v:pred}} = [{{n:22.0}}, {{n:24.0}}, {{n:33.0}}, {{n:38.0}}]. Call score_model(actual, pred) and print {{s:\"mae:\"}}, {{s:\"rmse:\"}} and {{s:\"r2:\"}} with the three numbers on one line. Output: {{out:mae: 2.0 rmse: 2.12 r2: 0.92}}",
    "expected": "mae: 2.0 rmse: 2.12 r2: 0.92",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*def\s+score_model\s*\()(?=[\s\S]*if\s+len\s*\(\s*y_true\s*\)\s*==\s*0)(?=[\s\S]*return\s+0\.0\s*,\s*0\.0\s*,\s*0\.0)(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*np\.sqrt\s*\()(?=[\s\S]*ss_res)(?=[\s\S]*ss_tot)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bpred\s*=\s*\[)(?=[\s\S]*score_model\s*\(\s*actual\s*,\s*pred\s*\))(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write the score_model helper with the empty guard, call it, and print MAE, RMSE and R squared."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "test the helper with three cases",
    "ref": {
      "title": "test score helper",
      "text": "Test the helper like any other function. Use three cases: perfect answers, one wrong answer, and empty input.",
      "code": "check(\"perfect mae 0:\", perfect[0] == 0.0)\ncheck(\"one wrong mae:\", one_wrong[0] == 1.67)\ncheck(\"empty safe:\", empty == (0.0, 0.0, 0.0))",
      "line": "Test the helper like any other function"
    },
    "lesson": {
      "lead": "Test score_model with the three cases from the Testing patterns: perfect answers, one wrong answer, and empty input. Print pass or fail for each check.",
      "steps": [
        "Copy score_model with the empty guard.",
        "Set perfect = score_model([10, 20, 30], [10, 20, 30]), one_wrong = score_model([10, 20, 30], [10, 25, 30]), and empty = score_model([], []).",
        "Write check(label, ok) and check perfect MAE 0, perfect R2 1, one wrong MAE 1.67, one wrong RMSE 2.89, and empty equals (0.0, 0.0, 0.0)."
      ],
      "code": "import numpy as np\n\ndef score_model(y_true, y_pred):\n    y_true = np.array(y_true, dtype=float)\n    y_pred = np.array(y_pred, dtype=float)\n    if len(y_true) == 0:\n        return 0.0, 0.0, 0.0\n    gaps = y_pred - y_true\n    mae = np.abs(gaps).mean()\n    rmse = np.sqrt((gaps ** 2).mean())\n    ss_res = (gaps ** 2).sum()\n    ss_tot = ((y_true - y_true.mean()) ** 2).sum()\n    r2 = 1.0 if ss_tot == 0 else 1.0 - ss_res / ss_tot\n    return round(float(mae), 2), round(float(rmse), 2), round(float(r2), 2)\n\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\n\nperfect = score_model([10, 20, 30], [10, 20, 30])\none_wrong = score_model([10, 20, 30], [10, 25, 30])\nempty = score_model([], [])\nprint(\"perfect:\", perfect)\nprint(\"one wrong:\", one_wrong)\nprint(\"empty:\", empty)\ncheck(\"perfect mae 0:\", perfect[0] == 0.0)\ncheck(\"perfect r2 1:\", perfect[2] == 1.0)\ncheck(\"one wrong mae:\", one_wrong[0] == 1.67)\ncheck(\"one wrong rmse:\", one_wrong[1] == 2.89)\ncheck(\"empty safe:\", empty == (0.0, 0.0, 0.0))",
      "tip": "All five checks pass. Perfect answers return 0 error, one wrong answer returns MAE 1.67 and RMSE 2.89, and empty input returns (0.0, 0.0, 0.0) without a crash.",
      "output": "perfect: (0.0, 0.0, 1.0)\none wrong: (1.67, 2.89, 0.88)\nempty: (0.0, 0.0, 0.0)\nperfect mae 0: pass\nperfect r2 1: pass\none wrong mae: pass\none wrong rmse: pass\nempty safe: pass"
    },
    "task": "Copy {{fn:score_model}} with the empty guard. Set {{v:perfect_y}} = [{{n:5.0}}, {{n:10.0}}, {{n:15.0}}], {{v:perfect_p}} = [{{n:5.0}}, {{n:10.0}}, {{n:15.0}}], {{v:wrong_y}} = [{{n:4.0}}, {{n:8.0}}, {{n:12.0}}] and {{v:wrong_p}} = [{{n:4.0}}, {{n:10.0}}, {{n:12.0}}]. Set {{v:perfect}} = score_model(perfect_y, perfect_p), {{v:one_wrong}} = score_model(wrong_y, wrong_p) and {{v:empty}} = score_model([], []). Write {{fn:check}}(label, ok) printing pass or fail. Print {{s:\"perfect:\"}}, {{s:\"one wrong:\"}} and {{s:\"empty:\"}} with the tuples, then check {{s:\"perfect mae 0:\"}}, {{s:\"perfect r2 1:\"}}, {{s:\"one wrong mae:\"}}, {{s:\"one wrong rmse:\"}} and {{s:\"empty safe:\"}}. Output: {{out:perfect: (0.0, 0.0, 1.0)\\none wrong: (0.67, 1.15, 0.88)\\nempty: (0.0, 0.0, 0.0)\\nperfect mae 0: pass\\nperfect r2 1: pass\\none wrong mae: pass\\none wrong rmse: pass\\nempty safe: pass}}",
    "expected": "perfect: (0.0, 0.0, 1.0)\none wrong: (0.67, 1.15, 0.88)\nempty: (0.0, 0.0, 0.0)\nperfect mae 0: pass\nperfect r2 1: pass\none wrong mae: pass\none wrong rmse: pass\nempty safe: pass",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*def\s+score_model\s*\()(?=[\s\S]*if\s+len\s*\(\s*y_true\s*\)\s*==\s*0)(?=[\s\S]*return\s+0\.0\s*,\s*0\.0\s*,\s*0\.0)(?=[\s\S]*\bperfect_y\s*=\s*\[)(?=[\s\S]*\bperfect_p\s*=\s*\[)(?=[\s\S]*\bwrong_y\s*=\s*\[)(?=[\s\S]*\bwrong_p\s*=\s*\[)(?=[\s\S]*def\s+check\s*\()(?=[\s\S]*perfect\s*=\s*score_model\s*\()(?=[\s\S]*empty\s*=\s*score_model\s*\(\s*\[\s*\]\s*,\s*\[\s*\]\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Test the helper on perfect answers, one wrong answer and empty input, printing pass or fail for each."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "cross-check with three folds",
    "ref": {
      "title": "three folds",
      "text": "One split can be lucky or unlucky. Cross-checking cuts the rows into three parts called folds.",
      "code": "for fold in range(3):\n    hold = idx[fold * 4:(fold + 1) * 4]\n    train = np.setdiff1d(idx, hold)\n    slope, intercept = fit_line(x[train], y[train])\n    errors.append(np.abs(slope * x[hold] + intercept - y[hold]).mean())\nprint(\"average fold MAE:\", round(float(np.mean(errors)), 2))",
      "line": "One split can be lucky or unlucky"
    },
    "lesson": {
      "lead": "Cut the rows into three folds. Train a line on two folds, score the third fold, and repeat three times. Print each fold's MAE and the average of the three.",
      "steps": [
        "Make 12 rows with x = np.arange(1.0, 13.0) and y = np.array([3.0, 5.0, 7.0, 8.0, 11.0, 13.0, 15.0, 16.0, 19.0, 21.0, 23.0, 25.0]).",
        "Write fit_line(x, y) that returns slope and intercept using the means.",
        "For fold in range(3), hold out rows [fold*4:(fold+1)*4], train on the rest, compute MAE on the held rows, print each fold MAE, and print the average fold MAE."
      ],
      "code": "import numpy as np\n\nx = np.arange(1.0, 13.0)\ny = np.array([3.0, 5.0, 7.0, 8.0, 11.0, 13.0, 15.0, 16.0, 19.0, 21.0, 23.0, 25.0])\ndef fit_line(x, y):\n    xm = x.mean()\n    ym = y.mean()\n    slope = ((x - xm) * (y - ym)).sum() / ((x - xm) ** 2).sum()\n    intercept = ym - slope * xm\n    return slope, intercept\n\nrating = np.arange(len(x))\nerrors = []\nfor fold in range(3):\n    hold = rating[fold * 4:(fold + 1) * 4]\n    train = np.setdiff1d(rating, hold)\n    slope, intercept = fit_line(x[train], y[train])\n    pred = slope * x[hold] + intercept\n    mae = np.abs(pred - y[hold]).mean()\n    errors.append(mae)\n    print(\"fold\", fold + 1, \"MAE:\", round(float(mae), 2))\nprint(\"average fold MAE:\", round(float(np.mean(errors)), 2))",
      "tip": "Each fold is held out once and scored once. The average fold MAE is the main number from cross-checking, and it does not depend on one lucky split.",
      "output": "fold 1 MAE: 0.36\nfold 2 MAE: 0.33\nfold 3 MAE: 0.68\naverage fold MAE: 0.45"
    },
    "task": "Set {{v:probe}} = {{fn:np.arange}}({{n:1.0}}, {{n:10.0}}) and {{v:sample}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:5.0}}, {{n:7.0}}, {{n:9.0}}, {{n:10.0}}, {{n:12.0}}, {{n:14.0}}, {{n:15.0}}]). Write {{fn:fit_line}}(probe, sample) as in the lesson. Set {{v:audit}} = np.arange(len(probe)). For {{v:fold}} in range(3), set {{v:hold}} = audit[fold * {{n:3}}:(fold + 1) * 3] and {{v:train}} = np.setdiff1d(audit, hold), fit the line on probe and sample at train, compute mae on hold, and print {{s:\"fold\"}}, fold + {{n:1}}, {{s:\"mae:\"}}, rounded mae to {{n:2}} places. Print {{s:\"average fold mae:\"}} with the mean error rounded to 2 places. Output: {{out:fold 1 mae: 0.28\\nfold 2 mae: 0.22\\nfold 3 mae: 0.25\\naverage fold mae: 0.25}}",
    "expected": "fold 1 mae: 0.28\nfold 2 mae: 0.22\nfold 3 mae: 0.25\naverage fold mae: 0.25",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*def\s+fit_line\s*\()(?=[\s\S]*\bprobe\s*=\s*np\.arange\s*\()(?=[\s\S]*\bsample\s*=\s*np\.array\s*\()(?=[\s\S]*\baudit\s*=\s*np\.arange)(?=[\s\S]*for\s+fold\s+in\s+range\s*\(\s*3\s*\))(?=[\s\S]*hold\s*=\s*audit\s*\[)(?=[\s\S]*train\s*=\s*np\.setdiff1d\s*\()(?=[\s\S]*fit_line\s*\()(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Fit the line on two folds, score the third, repeat three times, and print each fold and the average."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "one fold gives a lucky number",
    "ref": {
      "title": "lucky fold spread",
      "text": "A single fold can look very good or very bad by luck. Print all three fold scores, then the best, the worst, the spread and the average.",
      "code": "fold_errors = np.array(errors)\nprint(\"spread:\", round(float(fold_errors.max() - fold_errors.min()), 2))\nprint(\"average:\", round(float(fold_errors.mean()), 2))",
      "line": "A single fold can look very good or very bad by luck"
    },
    "lesson": {
      "lead": "One fold can give a lucky low error. Look at the spread across folds before you trust it. Print the best fold, the worst fold, the spread and the average.",
      "steps": [
        "Use 12 rows x = np.arange(1.0, 13.0) and y = np.array([2.0, 5.0, 7.0, 9.0, 11.0, 12.0, 15.0, 17.0, 19.0, 22.0, 23.0, 26.0]).",
        "Use fit_line and three folds as in lesson 15, collecting errors.",
        "Print the fold errors, the best fold, the worst fold, the spread and the average, then print that the average is safer."
      ],
      "code": "import numpy as np\n\nx = np.arange(1.0, 13.0)\ny = np.array([2.0, 5.0, 7.0, 9.0, 11.0, 12.0, 15.0, 17.0, 19.0, 22.0, 23.0, 26.0])\ndef fit_line(x, y):\n    xm = x.mean()\n    ym = y.mean()\n    slope = ((x - xm) * (y - ym)).sum() / ((x - xm) ** 2).sum()\n    intercept = ym - slope * xm\n    return slope, intercept\n\nflags = np.arange(len(x))\nerrors = []\nfor fold in range(3):\n    hold = flags[fold * 4:(fold + 1) * 4]\n    train = np.setdiff1d(flags, hold)\n    slope, intercept = fit_line(x[train], y[train])\n    pred = slope * x[hold] + intercept\n    errors.append(np.abs(pred - y[hold]).mean())\nfold_errors = np.array(errors)\nprint(\"fold errors:\", np.round(fold_errors, 2).tolist())\nprint(\"best fold:\", round(float(fold_errors.min()), 2), \"worst fold:\", round(float(fold_errors.max()), 2))\nprint(\"spread:\", round(float(fold_errors.max() - fold_errors.min()), 2))\nprint(\"average:\", round(float(fold_errors.mean()), 2))\nprint(\"one fold can be lucky; the average is safer\")",
      "tip": "The three errors show how much a fold can move. The average uses all three folds, so one lucky fold cannot carry the whole report.",
      "output": "fold errors: [0.7, 0.39, 0.49]\nbest fold: 0.39 worst fold: 0.7\nspread: 0.31\naverage: 0.53\none fold can be lucky; the average is safer"
    },
    "task": "Set {{v:review}} = {{fn:np.arange}}({{n:1.0}}, {{n:10.0}}) and {{v:exam}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:7.0}}, {{n:9.0}}, {{n:10.0}}, {{n:13.0}}, {{n:15.0}}, {{n:16.0}}, {{n:19.0}}]). Use fit_line and three folds as in task 15 with {{v:flags}} = np.arange(len(review)). Collect the errors in a numpy array {{v:fold_errors}}. Print {{s:\"fold errors:\"}} with rounded errors, {{s:\"best fold:\"}} and {{s:\"worst fold:\"}}, {{s:\"spread:\"}}, {{s:\"average:\"}}, then print {{s:\"one fold can be lucky; the average is safer\"}}. Output: {{out:fold errors: [0.56, 0.5, 0.48]\\nbest fold: 0.48 worst fold: 0.56\\nspread: 0.08\\naverage: 0.51\\none fold can be lucky; the average is safer}}",
    "expected": "fold errors: [0.56, 0.5, 0.48]\nbest fold: 0.48 worst fold: 0.56\nspread: 0.08\naverage: 0.51\none fold can be lucky; the average is safer",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*def\s+fit_line\s*\()(?=[\s\S]*\breview\s*=\s*np\.arange\s*\()(?=[\s\S]*\bexam\s*=\s*np\.array\s*\()(?=[\s\S]*\bflags\s*=\s*np\.arange)(?=[\s\S]*for\s+fold\s+in\s+range\s*\(\s*3\s*\))(?=[\s\S]*hold\s*=\s*flags\s*\[)(?=[\s\S]*train\s*=\s*np\.setdiff1d\s*\()(?=[\s\S]*fit_line\s*\()(?=[\s\S]*fold_errors\s*=\s*np\.array\s*\()(?=[\s\S]*\.min\s*\(\s*\))(?=[\s\S]*\.max\s*\(\s*\))(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Collect the three fold errors and print the list, best, worst, spread, average and the safer-average line."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "overfitting you can see in a table",
    "ref": {
      "title": "overfit table",
      "text": "A bigger model can fit the training rows better and still do worse on test rows. Try polynomial model sizes from degree 1 to degree 8.",
      "code": "for degree in sizes:\n    coef = np.polyfit(x[train_idx], y[train_idx], degree)\n    train_rmse = np.sqrt(((np.polyval(coef, x[train_idx]) - y[train_idx]) ** 2).mean())\n    test_rmse = np.sqrt(((np.polyval(coef, x[test_idx]) - y[test_idx]) ** 2).mean())\n    print(degree, round(float(train_rmse), 2), round(float(test_rmse), 2))",
      "line": "A bigger model can fit the training rows better and still do worse on test rows"
    },
    "lesson": {
      "lead": "Fit models of different sizes on the same train rows and score them on the same test rows. Print a table of train RMSE and test RMSE for each size. Watch train error fall while test error starts to rise.",
      "steps": [
        "Make x = np.arange(1.0, 13.0) and y = np.array([3.2, 5.1, 7.0, 8.8, 11.2, 13.0, 15.1, 16.8, 19.2, 21.0, 23.1, 25.0]).",
        "Split with np.random.default_rng(7), order = rng.permutation(len(x)), 9 train rows and 3 test rows.",
        "Print the header degree train test, then for each degree from 1 to 8 fit np.polyfit, predict with np.polyval, and print degree, train RMSE and test RMSE rounded to 2 decimals."
      ],
      "code": "import numpy as np\n\nx = np.arange(1.0, 13.0)\ny = np.array([3.2, 5.1, 7.0, 8.8, 11.2, 13.0, 15.1, 16.8, 19.2, 21.0, 23.1, 25.0])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(x))\ntrain_idx = order[:9]\ntest_idx = order[9:]\nsizes = list(range(1, 9))\nprint(\"degree train test\")\nfor degree in sizes:\n    coef = np.polyfit(x[train_idx], y[train_idx], degree)\n    train_pred = np.polyval(coef, x[train_idx])\n    test_pred = np.polyval(coef, x[test_idx])\n    train_rmse = np.sqrt(((train_pred - y[train_idx]) ** 2).mean())\n    test_rmse = np.sqrt(((test_pred - y[test_idx]) ** 2).mean())\n    print(degree, round(float(train_rmse), 2), round(float(test_rmse), 2))\nprint(\"train error falls while test error rises\")",
      "tip": "Train RMSE falls from 0.15 at degree 1 to 0.0 at degree 8. Test RMSE is 0.05 at degree 1, but jumps to 3.64 at degree 6 and 11.53 at degree 7. The small model learns the pattern; the very big one memorizes noise.",
      "output": "degree train test\n1 0.15 0.05\n2 0.14 0.13\n3 0.14 0.08\n4 0.13 0.15\n5 0.13 0.11\n6 0.08 3.64\n7 0.04 11.53\n8 0.0 9.81\ntrain error falls while test error rises"
    },
    "task": "Set {{v:quiz}} = {{fn:np.arange}}({{n:2.0}}, {{n:26.0}}, {{n:2.0}}) and {{v:drill}} = {{fn:np.array}}([{{n:9.6}}, {{n:15.3}}, {{n:21.0}}, {{n:26.4}}, {{n:33.6}}, {{n:39.0}}, {{n:45.3}}, {{n:50.4}}, {{n:57.6}}, {{n:63.0}}, {{n:69.3}}, {{n:75.0}}]). Set {{v:seed}} = {{n:7}} and {{v:n_train}} = {{n:9}}. Split with {{fn:np.random.default_rng}}(seed), {{v:order}} = rng.permutation(len(quiz)), {{v:train_idx}} = order[:n_train] and {{v:test_idx}} = order[n_train:]. For degrees {{n:1}} to {{n:8}}, fit {{fn:np.polyfit}} on train, compute train and test RMSE with {{fn:np.polyval}}, and print degree, train RMSE and test RMSE rounded to {{n:2}} places. Print {{s:\"degree train test\"}} first and print {{s:\"train error falls while test error rises\"}} last. Output: {{out:degree train test\\n1 0.45 0.15\\n2 0.42 0.39\\n3 0.41 0.23\\n4 0.4 0.46\\n5 0.4 0.34\\n6 0.24 10.91\\n7 0.13 34.58\\n8 0.0 29.42\\ntrain error falls while test error rises}}",
    "expected": "degree train test\n1 0.45 0.15\n2 0.42 0.39\n3 0.41 0.23\n4 0.4 0.46\n5 0.4 0.34\n6 0.24 10.91\n7 0.13 34.58\n8 0.0 29.42\ntrain error falls while test error rises",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bquiz\s*=\s*np\.arange\s*\()(?=[\s\S]*\bdrill\s*=\s*np\.array\s*\()(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*train_idx\s*=\s*order\s*\[)(?=[\s\S]*test_idx\s*=\s*order\s*\[)(?=[\s\S]*for\s+degree\s+in\s+range\s*\(\s*1\s*,\s*9\s*\))(?=[\s\S]*np\.polyfit\s*\()(?=[\s\S]*np\.polyval\s*\()(?=[\s\S]*np\.sqrt\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Split the rows, fit degrees 1 to 8, score train and test RMSE, and print the table and overfitting line."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "three folds then degree gap",
    "intro": "Average three fold MAEs with fit_line, then compare train-test gaps on your own x and y values.",
    "task": "Set {{v:x}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}, {{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}, {{n:9.0}}, {{n:10.0}}, {{n:11.0}}, {{n:12.0}}], {{v:y}} = [{{n:3.5}}, {{n:5.0}}, {{n:7.2}}, {{n:8.8}}, {{n:11.1}}, {{n:13.3}}, {{n:15.0}}, {{n:17.2}}, {{n:19.1}}, {{n:21.3}}, {{n:23.0}}, {{n:25.4}}], {{v:seed}} = {{n:9}}, {{v:n_train}} = {{n:9}}, {{v:fold_size}} = {{n:4}} and {{v:degrees}} = [{{n:1}}, {{n:3}}]. Write {{fn:fit_line}}(x, y). Make contiguous folds of fold_size rows and compute the average fold MAE with fit_line on the other rows. Split the same x and y with {{fn:np.random.default_rng}}(seed), order = rng.permutation(len(x)), train_idx = order[:n_train] and test_idx = order[n_train:]. For each degree, fit {{fn:np.polyfit}}, compute train_rmse and test_rmse, and set gap = test_rmse - train_rmse. Print {{s:\"average fold mae:\"}} rounded to 2 places, {{s:\"gap degree 1:\"}} and {{s:\"gap degree 3:\"}} rounded to 2 places, and {{s:\"gap grows:\"}} with whether the degree 3 gap is larger. Output: {{out:average fold mae: 0.17\\ngap degree 1: 0.13\\ngap degree 3: 0.11\\ngap grows: False}}",
    "expected": "average fold mae: 0.17\ngap degree 1: 0.13\ngap degree 3: 0.11\ngap grows: False",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*def\s+fit_line\s*\()(?=[\s\S]*\bx\s*=\s*\[)(?=[\s\S]*\by\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bn_train\s*=\s*\d+)(?=[\s\S]*\bfold_size\s*=\s*\d+)(?=[\s\S]*\bdegrees\s*=\s*\[)(?=[\s\S]*for\s+fold\s+in\s+)(?=[\s\S]*fit_line\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*np\.polyfit\s*\()(?=[\s\S]*np\.polyval\s*\()(?=[\s\S]*gaps\[degree\]\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Write fit_line, average three contiguous fold MAEs, then compare polyfit gaps for degrees 1 and 3 on the seeded split."
    },
    "hint": "Use the named values and the requested split or score logic, then print the shown lines."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "chart train error and test error against model size",
    "ref": {
      "title": "overfit chart",
      "text": "Draw the train and test errors against model size. Put the model size on the x axis and RMSE on the y axis.",
      "code": "plt.plot(sizes, train_errors, marker=\"o\", label=\"train\")\nplt.plot(sizes, test_errors, marker=\"o\", label=\"test\")\nplt.axvline(crossing, linestyle=\"--\", label=\"crossing\")\nplt.savefig(\"overfit-chart.png\")",
      "line": "Draw the train and test errors against model size"
    },
    "lesson": {
      "lead": "Make the overfitting table a picture. Fit degrees 1 through 8, record train and test RMSE, find the first degree where test error is above train error, and draw both lines against model size. Mark and name the crossing point.",
      "steps": [
        "Use the 12-row data and seed 7 split from lesson 17.",
        "For each degree in range(1, 9), record train_rmse and test_rmse in lists.",
        "Find the first degree where test_rmse is above train_rmse. Print the crossing point, draw both lines with plt.plot, mark the crossing with plt.axvline, add axis labels and a legend, save overfit-chart.png, close, and print saved."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.arange(1.0, 13.0)\ny = np.array([3.2, 5.1, 7.0, 8.8, 11.2, 13.0, 15.1, 16.8, 19.2, 21.0, 23.1, 25.0])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(x))\ntrain_idx = order[:9]\ntest_idx = order[9:]\ntags = list(range(1, 9))\ntrain_errors = []\ntest_errors = []\nfor degree in tags:\n    coef = np.polyfit(x[train_idx], y[train_idx], degree)\n    train_errors.append(np.sqrt(((np.polyval(coef, x[train_idx]) - y[train_idx]) ** 2).mean()))\n    test_errors.append(np.sqrt(((np.polyval(coef, x[test_idx]) - y[test_idx]) ** 2).mean()))\ncrossing = None\nfor labels, tr_e, te_e in zip(tags, train_errors, test_errors):\n    if te_e > tr_e:\n        crossing = labels\n        break\nprint(\"crossing point: degree\", crossing)\nplt.figure()\nplt.plot(tags, train_errors, marker=\"o\", label=\"train\")\nplt.plot(tags, test_errors, marker=\"o\", label=\"test\")\nplt.axvline(crossing, linestyle=\"--\", label=\"crossing\")\nplt.xlabel(\"model size (degree)\")\nplt.ylabel(\"RMSE\")\nplt.legend()\nplt.savefig(\"overfit-chart.png\")\nplt.close()\nprint(\"saved overfit-chart.png\")",
      "tip": "The crossing point is degree 4: test error is below train error at degrees 1 to 3 and moves above it at degree 4. The chart saves the two lines and the dashed crossing mark.",
      "output": "crossing point: degree 4\nsaved overfit-chart.png"
    },
    "task": "Set {{v:sweep}} = {{fn:np.arange}}({{n:2.0}}, {{n:26.0}}, {{n:2.0}}) and {{v:scan}} = {{fn:np.array}}([{{n:9.6}}, {{n:15.3}}, {{n:21.0}}, {{n:26.4}}, {{n:33.6}}, {{n:39.0}}, {{n:45.3}}, {{n:50.4}}, {{n:57.6}}, {{n:63.0}}, {{n:69.3}}, {{n:75.0}}]). Set {{v:seed}} = {{n:7}} and {{v:n_train}} = {{n:9}}. Split with {{fn:np.random.default_rng}}(seed), order = rng.permutation(len(sweep)), train_idx = order[:n_train] and test_idx = order[n_train:]. Record train_errors and test_errors for degrees {{n:1}} through {{n:8}}. Find the first degree where test error is larger than train error and call it crossing. Print {{s:\"crossing point: degree\"}} and crossing, plot both curves with the crossing mark, save the chart as overfit-task.png, and print {{s:\"saved overfit-task.png\"}}. Output: {{out:crossing point: degree 4\\nsaved overfit-task.png}}",
    "expected": "crossing point: degree 4\nsaved overfit-task.png",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+matplotlib\.pyplot\s+as\s+plt)(?=[\s\S]*\bsweep\s*=\s*np\.arange\s*\()(?=[\s\S]*\bscan\s*=\s*np\.array\s*\()(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*for\s+degree\s+in\s+)(?=[\s\S]*np\.polyfit\s*\()(?=[\s\S]*\bcrossing\s*=)(?=[\s\S]*plt\.plot\s*\()(?=[\s\S]*plt\.axvline\s*\()(?=[\s\S]*plt\.savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Fit degrees 1 to 8, find the crossing degree, print it, plot both curves with the crossing mark, and save the chart."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "too little data cannot prove a model",
    "ref": {
      "title": "small data and rule of thumb",
      "text": "Ten rows are too few to prove a model. The test rows are only a small slice, so one changed slice moves the score a lot.",
      "code": "print(\"test slice 1 MAE:\", mae_on([7, 8]))\nprint(\"test slice 2 MAE:\", mae_on([8, 9]))\nprint(\"rule of thumb: at least 50 rows and 10 rows per feature\")",
      "line": "Ten rows are too few to prove a model"
    },
    "lesson": {
      "lead": "Why are 10 rows not enough? Score a line on three different small test slices from the same 10 rows. A score that jumps with the slice is not proof. Learn a plain rule of thumb for how many rows you want.",
      "steps": [
        "Make a 10-row table with x list(range(1, 11)) and y [3.0, 5.0, 8.0, 9.0, 12.0, 14.0, 16.0, 19.0, 21.0, 23.0].",
        "Write fit_line(x, y) and mae_on(test_idx): train on all other rows, predict the test rows with the line, return the MAE rounded to 2 decimals.",
        "Print the MAE for test slices [7, 8], [8, 9] and [7, 9], then print why 10 rows cannot prove a model and the rule of thumb."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmy_check = pd.DataFrame({\n    \"x\": list(range(1, 11)),\n    \"y\": [3.0, 5.0, 8.0, 9.0, 12.0, 14.0, 16.0, 19.0, 21.0, 23.0]\n})\nx = my_check[\"x\"].to_numpy(float)\ny = my_check[\"y\"].to_numpy(float)\ndef fit_line(x, y):\n    xm = x.mean()\n    ym = y.mean()\n    slope = ((x - xm) * (y - ym)).sum() / ((x - xm) ** 2).sum()\n    intercept = ym - slope * xm\n    return slope, intercept\ndef mae_on(test_idx):\n    train_idx = [my_trial for my_trial in range(len(x)) if my_trial not in test_idx]\n    slope, intercept = fit_line(x[train_idx], y[train_idx])\n    pred = slope * x[test_idx] + intercept\n    return round(float(np.abs(pred - y[test_idx]).mean()), 2)\nprint(\"test slice 1 MAE:\", mae_on([7, 8]))\nprint(\"test slice 2 MAE:\", mae_on([8, 9]))\nprint(\"test slice 3 MAE:\", mae_on([7, 9]))\nprint(\"10 rows cannot prove a model: scores move with the slice\")\nprint(\"rule of thumb: at least 50 rows and 10 rows per feature\")",
      "tip": "The three scores differ because each small test slice sees a different part of the noise. With only 10 rows the score is fragile. The plain rule of thumb is at least 50 rows and at least 10 rows for each feature.",
      "output": "test slice 1 MAE: 0.46\ntest slice 2 MAE: 0.12\ntest slice 3 MAE: 0.26\n10 rows cannot prove a model: scores move with the slice\nrule of thumb: at least 50 rows and 10 rows per feature"
    },
    "task": "Make a {{n:10}}-row table with x: {{fn:list}}({{fn:range}}({{n:1}}, {{n:11}})) and {{v:attempt}}[{{n:2.0}}, {{n:4.0}}, {{n:7.0}}, {{n:9.0}}, {{n:11.0}}, {{n:13.0}}, {{n:16.0}}, {{n:18.0}}, {{n:20.0}}, {{n:24.0}}]. Write: {{fn:fit_line}}(x, attempt) and: {{fn:mae_on}}(test_idx) as shown in the lesson. Print the result shown below. Output: {{out:test slice 1 mae: 0.79\\ntest slice 2 mae: 0.86\\ntest slice 3 mae: 0.86\\n10 rows cannot prove a model: scores move with the slice\\nrule of thumb: at least 50 rows and 10 rows per feature}}",
    "expected": "test slice 1 mae: 0.79\ntest slice 2 mae: 0.86\ntest slice 3 mae: 0.86\n10 rows cannot prove a model: scores move with the slice\nrule of thumb: at least 50 rows and 10 rows per feature",
    "hint": "The three slice MAEs differ. The last two lines name why 10 rows cannot prove a model and the plain rule of thumb for rows.",
    "require": {
      "re": /(?=[^]*"x": list\(range\(1, 11\)\))(?=[^]*attempt": \[2\.0, 4\.0, 7\.0, 9\.0, 11\.0, 13\.0, 16\.0, 18\.0, 20\.0, 24\.0\])(?=[^]*def fit_line\(x, y\):)(?=[^]*def mae_on\(test_idx\):)(?=[^]*train_idx = \[i for i in range\(len\(x\)\) if i not in test_idx\])(?=[^]*"test slice 1 MAE:", mae_on\(\[7, 8\]\))(?=[^]*"test slice 2 MAE:", mae_on\(\[8, 9\]\))(?=[^]*"test slice 3 MAE:", mae_on\(\[7, 9\]\))(?=[^]*"10 rows cannot prove a model: scores move with the slice")(?=[^]*"rule of thumb: at least 50 rows and 10 rows per feature")/,
      "message": "Score three tiny test slices, show that the scores move, and print the small-data warning and rule of thumb."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "a leak you can spot after the answer is known",
    "ref": {
      "title": "leak column",
      "text": "A leak is a column filled in after the answer is known. For example, refund_after only has a value after a customer churns.",
      "code": "leak_pred = (df[\"refund_after\"] > 0).astype(int)\nclean_pred = (df[\"support_calls\"] >= 2).astype(int)\nprint(\"with leak column:\", accuracy(df[\"churn\"], leak_pred))\nprint(\"without leak column:\", accuracy(df[\"churn\"], clean_pred))",
      "line": "A leak is a column filled in after the answer is known"
    },
    "lesson": {
      "lead": "Spot a column that is filled in only after the outcome is known. Using it gives a perfect score. Remove it and score an honest feature to see how much the score drops.",
      "steps": [
        "Make a 6-row table with customer, support_calls, refund_after and churn.",
        "Define accuracy(actual, pred) as the share of rows that match, rounded to 2 decimals.",
        "Score leak_pred = (refund_after > 0) and clean_pred = (support_calls >= 2). Print with leak, without leak, the score drop, and why refund_after is a leak."
      ],
      "code": "import pandas as pd\n\nmy_probe = pd.DataFrame({\n    \"customer\": [\"A\", \"B\", \"C\", \"D\", \"E\", \"F\"],\n    \"support_calls\": [1, 1, 2, 3, 1, 2],\n    \"refund_after\": [0, 50, 0, 30, 0, 40],\n    \"churn\": [0, 1, 0, 1, 0, 1]\n})\ndef accuracy(actual, pred):\n    return round(float((actual == pred).mean()), 2)\nleak_pred = (my_probe[\"refund_after\"] > 0).astype(int)\nclean_pred = (my_probe[\"support_calls\"] >= 2).astype(int)\nleak_score = accuracy(my_probe[\"churn\"], leak_pred)\nclean_score = accuracy(my_probe[\"churn\"], clean_pred)\nprint(\"with leak column:\", leak_score)\nprint(\"without leak column:\", clean_score)\nprint(\"score drop:\", round(leak_score - clean_score, 2))\nprint(\"refund_after is filled in after the answer is known\")",
      "tip": "The leak column predicts churn perfectly with accuracy 1.0. Without it, support_calls gets 0.67. The drop is 0.33. A feature filled in after the outcome is not available when you need the prediction.",
      "output": "with leak column: 1.0\nwithout leak column: 0.67\nscore drop: 0.33\nrefund_after is filled in after the answer is known"
    },
    "task": "Set {{v:customer}} = [{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"C\"}}, {{s:\"D\"}}, {{s:\"E\"}}], {{v:visits}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:1}}], {{v:closed_after}} = [{{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}] and {{v:churn}} = [{{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}]. Make the five-row table checkup. Write {{fn:accuracy}}(actual, pred) as the share of rows where they match. Set {{v:leak_pred}} = (checkup[\"closed_after\"] > 0).astype(int) and {{v:clean_pred}} = (checkup[\"visits\"] >= 3).astype(int). Print {{s:\"with leak column:\"}}, {{s:\"without leak column:\"}} and {{s:\"score drop:\"}} rounded to 2 places, then print {{s:\"closed_after is filled in after the answer is known\"}}. Output: {{out:with leak column: 1.0\\nwithout leak column: 0.6\\nscore drop: 0.4\\nclosed_after is filled in after the answer is known}}",
    "expected": "with leak column: 1.0\nwithout leak column: 0.6\nscore drop: 0.4\nclosed_after is filled in after the answer is known",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bcustomer\s*=\s*\[)(?=[\s\S]*\bvisits\s*=\s*\[)(?=[\s\S]*\bclosed_after\s*=\s*\[)(?=[\s\S]*\bchurn\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*def\s+accuracy\s*\()(?=[\s\S]*leak_pred\s*=)(?=[\s\S]*clean_pred\s*=)(?=[\s\S]*\.astype\s*\(\s*int\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Score with and without the post-answer column, print the drop, and name why closed_after is a leak."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "score by group: fine overall, bad for one kind",
    "ref": {
      "title": "score by group",
      "text": "An overall score can hide a bad group. Group the rows by a category and compute the error inside each group.",
      "code": "df[\"abs_gap\"] = (df[\"pred\"] - df[\"actual\"]).abs()\nprint(\"overall MAE:\", round(float(df[\"abs_gap\"].mean()), 2))\nby_kind = df.groupby(\"kind\")[\"abs_gap\"].mean()\nprint(by_kind.round(2).to_string())",
      "line": "An overall score can hide a bad group"
    },
    "lesson": {
      "lead": "Score the model by group. Compute the overall MAE, then take the MAE inside each category. A model that is fine overall can still be bad for one kind of row.",
      "steps": [
        "Make a table with kind [small, small, small, large, large, large], actual [10, 12, 14, 100, 110, 120], pred [11, 12, 13, 80, 90, 100].",
        "Add abs_gap = (pred - actual).abs().",
        "Print overall MAE, the mean abs_gap by kind rounded to 2, and the worst group name."
      ],
      "code": "import pandas as pd\n\nmy_audit = pd.DataFrame({\n    \"kind\": [\"small\", \"small\", \"small\", \"large\", \"large\", \"large\"],\n    \"actual\": [10.0, 12.0, 14.0, 100.0, 110.0, 120.0],\n    \"pred\": [11.0, 12.0, 13.0, 80.0, 90.0, 100.0]\n})\nmy_audit[\"abs_gap\"] = (my_audit[\"pred\"] - my_audit[\"actual\"]).abs()\nprint(\"overall MAE:\", round(float(my_audit[\"abs_gap\"].mean()), 2))\nby_kind = my_audit.groupby(\"kind\")[\"abs_gap\"].mean()\nprint(\"MAE by kind:\")\nprint(by_kind.round(2).to_string())\nprint(\"worst group:\", by_kind.idxmax())",
      "tip": "Overall MAE is 10.33. By group it is 0.67 for small and 20.0 for large. The worst group is large, hidden by the overall average.",
      "output": "overall MAE: 10.33\nMAE by kind:\nkind\nlarge    20.00\nsmall     0.67\nworst group: large"
    },
    "task": "Set {{v:region}} = [{{s:\"A\"}}, {{s:\"A\"}}, {{s:\"B\"}}, {{s:\"B\"}}, {{s:\"C\"}}, {{s:\"C\"}}], {{v:actual}} = [{{n:20}}, {{n:22}}, {{n:30}}, {{n:34}}, {{n:50}}, {{n:52}}] and {{v:pred}} = [{{n:21}}, {{n:22}}, {{n:28}}, {{n:30}}, {{n:70}}, {{n:74}}]. Make df with these columns and add {{v:abs_gap}} = (pred - actual).abs(). Print {{s:\"overall mae:\"}} rounded to 2 places, then {{s:\"mae by region:\"}}, the grouped mean table, and {{s:\"worst group:\"}} with the group name in lowercase. Output: {{out:overall mae: 8.17\\nmae by region:\\nregion\\nA     0.5\\nB     3.0\\nC    21.0\\nworst group: c}}",
    "expected": "overall mae: 8.17\nmae by region:\nregion\nA     0.5\nB     3.0\nC    21.0\nworst group: c",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bregion\s*=\s*\[)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bpred\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*abs_gap)(?=[\s\S]*\.abs\s*\(\s*\))(?=[\s\S]*\.groupby\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*idxmax\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Add the absolute gap column, print overall MAE, the MAE by region, and the worst group name."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "classification scoring: right, wrong and mistake types",
    "ref": {
      "title": "classification counts",
      "text": "For a yes or no model, count right and wrong answers. Then count the right rate inside each real category.",
      "code": "df[\"pred\"] = np.where(df[\"score\"] >= 0.5, \"spam\", \"safe\")\nprint(\"right:\", int((df[\"actual\"] == df[\"pred\"]).sum()))\nprint(\"spam marked safe:\", int(((df[\"actual\"] == \"spam\") & (df[\"pred\"] == \"safe\")).sum()))",
      "line": "For a yes or no model, count right and wrong answers"
    },
    "lesson": {
      "lead": "Classification scoring starts with counts. Count right and wrong answers, the right rate for spam rows and safe rows, and the two mistake types: spam marked safe and safe marked spam.",
      "steps": [
        "Make an 8-row table with email, actual labels and spam scores.",
        "Set pred = np.where(score >= 0.5, \"spam\", \"safe\").",
        "Print right, wrong, spam right rate, safe right rate, spam marked safe and safe marked spam counts."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmy_exam = pd.DataFrame({\n    \"email\": [\"e1\", \"e2\", \"e3\", \"e4\", \"e5\", \"e6\", \"e7\", \"e8\"],\n    \"actual\": [\"spam\", \"spam\", \"safe\", \"safe\", \"spam\", \"safe\", \"spam\", \"safe\"],\n    \"score\": [0.9, 0.4, 0.2, 0.6, 0.8, 0.3, 0.7, 0.1]\n})\nmy_exam[\"pred\"] = np.where(my_exam[\"score\"] >= 0.5, \"spam\", \"safe\")\nright = int((my_exam[\"actual\"] == my_exam[\"pred\"]).sum())\nprint(\"right:\", right, \"wrong:\", len(my_exam) - right)\nfor my_quiz in [\"spam\", \"safe\"]:\n    part = my_exam[my_exam[\"actual\"] == my_quiz]\n    print(my_quiz, \"right rate:\", round(float((part[\"actual\"] == part[\"pred\"]).mean()), 2))\nspam_safe = int(((my_exam[\"actual\"] == \"spam\") & (my_exam[\"pred\"] == \"safe\")).sum())\nsafe_spam = int(((my_exam[\"actual\"] == \"safe\") & (my_exam[\"pred\"] == \"spam\")).sum())\nprint(\"spam marked safe:\", spam_safe)\nprint(\"safe marked spam:\", safe_spam)",
      "tip": "There are 6 right and 2 wrong answers. Both spam and safe have right rate 0.75. One spam is marked safe and one safe mail is marked spam.",
      "output": "right: 6 wrong: 2\nspam right rate: 0.75\nsafe right rate: 0.75\nspam marked safe: 1\nsafe marked spam: 1"
    },
    "task": "Set {{v:ids}} = [{{s:\"m1\"}}..{{s:\"m8\"}}], {{v:actual}} = [{{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}] and {{v:score}} = [{{n:0.8}}, {{n:0.2}}, {{n:0.6}}, {{n:0.4}}, {{n:0.9}}, {{n:0.7}}, {{n:0.3}}, {{n:0.1}}]. Make benchmark with id, actual and score. Set {{v:pred}} = {{fn:np.where}}(benchmark[\"score\"] >= {{n:0.5}}, {{s:\"spam\"}}, {{s:\"safe\"}}). Print {{s:\"right:\"}} and {{s:\"wrong:\"}} counts, {{s:\"spam right rate:\"}} and {{s:\"safe right rate:\"}} rounded to 2 places, and {{s:\"spam marked safe:\"}} and {{s:\"safe marked spam:\"}} counts. Output: {{out:right: 6 wrong: 2\\nspam right rate: 0.75\\nsafe right rate: 0.75\\nspam marked safe: 1\\nsafe marked spam: 1}}",
    "expected": "right: 6 wrong: 2\nspam right rate: 0.75\nsafe right rate: 0.75\nspam marked safe: 1\nsafe marked spam: 1",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bids\s*=\s*\[)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bscore\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*benchmark\["score"\]\s*>=\s*0\.5)(?=[\s\S]*spam_rows)(?=[\s\S]*safe_rows)(?=[\s\S]*print\s*\()/,
      "message": "Make the predictions at 0.5, then print right, wrong, right rates for spam and safe, and the two mistake counts."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "team accuracy and a leak",
    "intro": "Score your own team predictions, add ok and leak_ok flags and print group accuracies.",
    "task": "Set {{v:team}} = [{{s:\"red\"}}, {{s:\"red\"}}, {{s:\"blue\"}}, {{s:\"blue\"}}, {{s:\"green\"}}, {{s:\"green\"}}, {{s:\"red\"}}, {{s:\"blue\"}}], {{v:actual}} = [{{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}], {{v:pred}} = [{{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"safe\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"spam\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}] and {{v:leak}} = [{{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}]. Make df with these four columns. Set {{v:df}}[\"ok\"] = (actual == pred).astype(int) and df[\"leak_ok\"] = (actual == leak).astype(int). Print {{s:\"overall accuracy:\"}} rounded to 2 places, then {{s:\"accuracy by group:\"}}, then each team name and its mean accuracy rounded to 2 places in sorted order, then {{s:\"leak accuracy:\"}} and {{s:\"drop:\"}} rounded to 2 places. Output: {{out:overall accuracy: 0.75\\naccuracy by group:\\nblue 0.67\\ngreen 0.5\\nred 1.0\\nleak accuracy: 1.0\\ndrop: 0.25}}",
    "expected": "overall accuracy: 0.75\naccuracy by group:\nblue 0.67\ngreen 0.5\nred 1.0\nleak accuracy: 1.0\ndrop: 0.25",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bteam\s*=\s*\[)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bpred\s*=\s*\[)(?=[\s\S]*\bleak\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.astype\s*\(\s*int\s*\))(?=[\s\S]*\.groupby\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*\.sort_index\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Add ok and leak_ok flags with astype(int), then use groupby() and print the accuracy lines."
    },
    "hint": "Use the named values and the requested split or score logic, then print the shown lines."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "sort the wrong answers into types",
    "ref": {
      "title": "wrong answer types",
      "text": "Before precision and recall, list the wrong answers. Split them into two types: spam marked safe (a miss) and safe marked spam (a false alarm).",
      "code": "errors = df[df[\"actual\"] != df[\"pred\"]].copy()\nerrors[\"mistake\"] = np.where((errors[\"actual\"] == \"spam\") & (errors[\"pred\"] == \"safe\"), \"spam marked safe\", \"safe marked spam\")\nprint(errors[\"mistake\"].value_counts().to_string())",
      "line": "Before precision and recall, list the wrong answers"
    },
    "lesson": {
      "lead": "First sort the wrong answers into types. Filter to rows where actual and predicted differ, label each mistake as spam marked safe or safe marked spam, then print the rows and the counts.",
      "steps": [
        "Make the 8-row email table with actual labels and scores from lesson 23.",
        "Set pred = np.where(score >= 0.5, \"spam\", \"safe\").",
        "Take errors where actual and pred differ, add the mistake type with np.where, print the error table, and print the mistake counts."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmy_sweep = pd.DataFrame({\n    \"email\": [\"e1\", \"e2\", \"e3\", \"e4\", \"e5\", \"e6\", \"e7\", \"e8\"],\n    \"actual\": [\"spam\", \"spam\", \"safe\", \"safe\", \"spam\", \"safe\", \"spam\", \"safe\"],\n    \"score\": [0.9, 0.4, 0.2, 0.6, 0.8, 0.3, 0.7, 0.1]\n})\nmy_sweep[\"pred\"] = np.where(my_sweep[\"score\"] >= 0.5, \"spam\", \"safe\")\nerrors = my_sweep[my_sweep[\"actual\"] != my_sweep[\"pred\"]].copy()\nerrors[\"mistake\"] = np.where((errors[\"actual\"] == \"spam\") & (errors[\"pred\"] == \"safe\"), \"spam marked safe\", \"safe marked spam\")\nprint(errors[[\"email\", \"actual\", \"pred\", \"mistake\"]].to_string(index=False))\nprint(errors[\"mistake\"].value_counts().to_string())",
      "tip": "There are two wrong answers: e2 is spam marked safe and e4 is safe marked spam. One of each mistake type.",
      "output": "email actual pred          mistake\n   e2   spam safe spam marked safe\n   e4   safe spam safe marked spam\nmistake\nspam marked safe    1\nsafe marked spam    1"
    },
    "task": "Set {{v:ids}} = [{{s:\"m1\"}}..{{s:\"m8\"}}], {{v:actual}} = [{{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}] and {{v:score}} = [{{n:0.8}}, {{n:0.2}}, {{n:0.6}}, {{n:0.4}}, {{n:0.9}}, {{n:0.7}}, {{n:0.15}}, {{n:0.1}}]. Make yardstick with id, actual and score. Set {{v:pred}} = {{fn:np.where}}(yardstick[\"score\"] >= {{n:0.5}}, {{s:\"spam\"}}, {{s:\"safe\"}}). Take {{v:errors}} = yardstick[yardstick[\"actual\"] != yardstick[\"pred\"]].copy() and add the mistake column with np.where for {{s:\"spam marked safe\"}} and {{s:\"safe marked spam\"}}. Print the error table with id, actual, pred and mistake, then print the mistake value counts. Output: {{out:id actual pred          mistake\\nm6   safe spam safe marked spam\\nm7   spam safe spam marked safe\\nmistake\\nsafe marked spam    1\\nspam marked safe    1}}",
    "expected": "id actual pred          mistake\nm6   safe spam safe marked spam\nm7   spam safe spam marked safe\nmistake\nsafe marked spam    1\nspam marked safe    1",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bids\s*=\s*\[)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bscore\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*yardstick\["actual"\]\s*!=\s*yardstick\["pred"\])(?=[\s\S]*\.copy\s*\(\s*\))(?=[\s\S]*mistake)(?=[\s\S]*value_counts\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Filter the wrong rows, label each mistake type, print the error table and the counts."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "precision and recall from the counts",
    "ref": {
      "title": "precision and recall",
      "text": "Precision asks: when the model says spam, how often is it right? It is true spam over true spam plus safe mail marked spam.",
      "code": "tp = int(((df[\"actual\"] == \"spam\") & (df[\"pred\"] == \"spam\")).sum())\nfn = int(((df[\"actual\"] == \"spam\") & (df[\"pred\"] == \"safe\")).sum())\nfp = int(((df[\"actual\"] == \"safe\") & (df[\"pred\"] == \"spam\")).sum())\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)",
      "line": "Precision asks: when the model says spam, how often is it right"
    },
    "lesson": {
      "lead": "Use the counts to compute precision and recall for spam. Then look at one place the chosen rule is worse than a careful one: it marks a safe mail as spam, so its precision is lower.",
      "steps": [
        "Make the 8-row email table and predictions at score >= 0.5.",
        "Compute tp, fn and fp for spam. Print them and compute precision = tp / (tp + fp), recall = tp / (tp + fn).",
        "Make careful predictions at score >= 0.8, compute careful precision and recall, and print where the chosen rule is worse on precision."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmy_attempt = pd.DataFrame({\n    \"email\": [\"e1\", \"e2\", \"e3\", \"e4\", \"e5\", \"e6\", \"e7\", \"e8\"],\n    \"actual\": [\"spam\", \"spam\", \"safe\", \"safe\", \"spam\", \"safe\", \"spam\", \"safe\"],\n    \"score\": [0.9, 0.4, 0.2, 0.6, 0.8, 0.3, 0.7, 0.1]\n})\nmy_attempt[\"pred\"] = np.where(my_attempt[\"score\"] >= 0.5, \"spam\", \"safe\")\ntp = int(((my_attempt[\"actual\"] == \"spam\") & (my_attempt[\"pred\"] == \"spam\")).sum())\nfn = int(((my_attempt[\"actual\"] == \"spam\") & (my_attempt[\"pred\"] == \"safe\")).sum())\nfp = int(((my_attempt[\"actual\"] == \"safe\") & (my_attempt[\"pred\"] == \"spam\")).sum())\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nprint(\"TP:\", tp, \"FN:\", fn, \"FP:\", fp)\nprint(\"chosen precision:\", round(float(precision), 2), \"chosen recall:\", round(float(recall), 2))\ncareful = np.where(my_attempt[\"score\"] >= 0.8, \"spam\", \"safe\")\ntp_c = int(((my_attempt[\"actual\"] == \"spam\") & (careful == \"spam\")).sum())\nfn_c = int(((my_attempt[\"actual\"] == \"spam\") & (careful == \"safe\")).sum())\nfp_c = int(((my_attempt[\"actual\"] == \"safe\") & (careful == \"spam\")).sum())\nprec_c = tp_c / (tp_c + fp_c) if tp_c + fp_c else 0.0\nrec_c = tp_c / (tp_c + fn_c) if tp_c + fn_c else 0.0\nprint(\"careful precision:\", round(float(prec_c), 2), \"careful recall:\", round(float(rec_c), 2))\nprint(\"chosen rule is worse on precision:\", precision < prec_c)",
      "tip": "TP is 3, FN is 1 and FP is 1, so chosen precision and recall are both 0.75. The careful rule has precision 1.0 and recall 0.5. The chosen rule is worse on precision because it marks a safe mail as spam.",
      "output": "TP: 3 FN: 1 FP: 1\nchosen precision: 0.75 chosen recall: 0.75\ncareful precision: 1.0 careful recall: 0.5\nchosen rule is worse on precision: True"
    },
    "task": "Set {{v:actual}} = [{{s:\"spam\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}] and {{v:score}} = [{{n:0.95}}, {{n:0.55}}, {{n:0.65}}, {{n:0.2}}, {{n:0.85}}, {{n:0.4}}, {{n:0.45}}, {{n:0.1}}]. Make gauge with actual and score. Set {{v:pred}} = {{fn:np.where}}(gauge[\"score\"] >= {{n:0.5}}, {{s:\"spam\"}}, {{s:\"safe\"}}) and count tp, fn and fp for spam. Set {{v:precision}} = tp / (tp + fp) and {{v:recall}} = tp / (tp + fn). Print {{s:\"tp:\"}}, tp, {{s:\"fn:\"}}, fn, {{s:\"fp:\"}}, fp, then {{s:\"chosen precision:\"}} and {{s:\"chosen recall:\"}} rounded to 2 places. Set {{v:careful}} = {{fn:np.where}}(gauge[\"score\"] >= {{n:0.8}}, {{s:\"spam\"}}, {{s:\"safe\"}}), count tp, fn and fp again, compute prec_c and rec_c, and print {{s:\"careful precision:\"}} and {{s:\"careful recall:\"}} rounded to 2 places, then {{s:\"chosen rule is worse on precision:\"}} with precision < prec_c. Output: {{out:tp: 3 fn: 1 fp: 1\\nchosen precision: 0.75 chosen recall: 0.75\\ncareful precision: 1.0 careful recall: 0.5\\nchosen rule is worse on precision: True}}",
    "expected": "tp: 3 fn: 1 fp: 1\nchosen precision: 0.75 chosen recall: 0.75\ncareful precision: 1.0 careful recall: 0.5\nchosen rule is worse on precision: True",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bscore\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*\btp\s*=)(?=[\s\S]*\bfn\s*=)(?=[\s\S]*\bfp\s*=)(?=[\s\S]*\bprecision\s*=\s*tp\s*\/\s*\(\s*tp\s*\+\s*fp\s*\))(?=[\s\S]*\brecall\s*=\s*tp\s*\/\s*\(\s*tp\s*\+\s*fn\s*\))(?=[\s\S]*np\.where\s*\([^\n]*0\.8)(?=[\s\S]*prec_c)(?=[\s\S]*rec_c)(?=[\s\S]*print\s*\()/,
      "message": "Compute TP, FN and FP, then precision and recall for the chosen and careful rules and print the precision comparison."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "the threshold: move it from 0.5 to 0.8",
    "ref": {
      "title": "move the threshold",
      "text": "Move the threshold from 0.5 to 0.8. At each cut, count spam marked safe and safe marked spam, and print accuracy. Watch the mistakes change even when accuracy stays similar.",
      "code": "for cut in [0.5, 0.8]:\n    pred = np.where(scores >= cut, \"spam\", \"safe\")\n    spam_safe = int(((actual == \"spam\") & (pred == \"safe\")).sum())\n    safe_spam = int(((actual == \"safe\") & (pred == \"spam\")).sum())",
      "line": "Move the threshold from 0.5 to 0.8"
    },
    "lesson": {
      "lead": "Move the threshold from 0.5 to 0.8. At each cut, count spam marked safe and safe marked spam, and print accuracy. Watch the mistakes change even when accuracy stays similar.",
      "steps": [
        "Make the 8-row email table with actual labels and spam scores.",
        "Loop for cut in [0.5, 0.8]: set pred = np.where(score >= cut, \"spam\", \"safe\").",
        "Count spam marked safe, safe marked spam and accuracy, print them for each cut, and say how the mistakes changed."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmy_benchmark = pd.DataFrame({\n    \"email\": [\"e1\", \"e2\", \"e3\", \"e4\", \"e5\", \"e6\", \"e7\", \"e8\"],\n    \"actual\": [\"spam\", \"spam\", \"safe\", \"safe\", \"spam\", \"safe\", \"spam\", \"safe\"],\n    \"score\": [0.9, 0.4, 0.2, 0.6, 0.8, 0.3, 0.7, 0.1]\n})\nfor cut in [0.5, 0.8]:\n    pred = np.where(my_benchmark[\"score\"] >= cut, \"spam\", \"safe\")\n    spam_safe = int(((my_benchmark[\"actual\"] == \"spam\") & (pred == \"safe\")).sum())\n    safe_spam = int(((my_benchmark[\"actual\"] == \"safe\") & (pred == \"spam\")).sum())\n    acc = float((my_benchmark[\"actual\"] == pred).mean())\n    print(\"threshold:\", cut, \"spam marked safe:\", spam_safe, \"safe marked spam:\", safe_spam, \"accuracy:\", round(acc, 2))\nprint(\"the threshold changes which mistakes are made\")",
      "tip": "At 0.5 there is 1 spam marked safe and 1 safe marked spam. At 0.8 there are 2 spam marked safe and 0 safe marked spam. Accuracy stays 0.75, but the mistakes move to the other type.",
      "output": "threshold: 0.5 spam marked safe: 1 safe marked spam: 1 accuracy: 0.75\nthreshold: 0.8 spam marked safe: 2 safe marked spam: 0 accuracy: 0.75\nthe threshold changes which mistakes are made"
    },
    "task": "Set {{v:actual}} = [{{s:\"spam\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}], {{v:score}} = [{{n:0.95}}, {{n:0.55}}, {{n:0.65}}, {{n:0.2}}, {{n:0.85}}, {{n:0.4}}, {{n:0.45}}, {{n:0.1}}] and {{v:cuts}} = [{{n:0.5}}, {{n:0.8}}]. Make meter with actual and score. Loop for cut in cuts, set {{v:pred}} = {{fn:np.where}}(meter[\"score\"] >= cut, {{s:\"spam\"}}, {{s:\"safe\"}}), count spam marked safe and safe marked spam with masks, compute acc = (meter[\"actual\"] == pred).mean(), and print {{s:\"threshold:\"}}, cut, {{s:\"spam marked safe:\"}}, spam_safe, {{s:\"safe marked spam:\"}}, safe_spam, {{s:\"accuracy:\"}}, rounded to 2 places. Print {{s:\"the threshold changes which mistakes are made\"}} after the loop. Output: {{out:threshold: 0.5 spam marked safe: 1 safe marked spam: 1 accuracy: 0.75\\nthreshold: 0.8 spam marked safe: 2 safe marked spam: 0 accuracy: 0.75\\nthe threshold changes which mistakes are made}}",
    "expected": "threshold: 0.5 spam marked safe: 1 safe marked spam: 1 accuracy: 0.75\nthreshold: 0.8 spam marked safe: 2 safe marked spam: 0 accuracy: 0.75\nthe threshold changes which mistakes are made",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bscore\s*=\s*\[)(?=[\s\S]*\bcuts\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*for\s+cut\s+in\s+cuts)(?=[\s\S]*np\.where\s*\()(?=[\s\S]*spam_safe)(?=[\s\S]*safe_spam)(?=[\s\S]*\bacc\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Loop over thresholds 0.5 and 0.8, count each mistake type and accuracy, and print that the mistakes changed."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "pick your own metric",
    "ref": {
      "title": "pick the job metric",
      "text": "Do not pick the fanciest number. Pick the number that matches the cost of mistakes.",
      "code": "print(\"job metric: recall\")\nprint(\"chosen threshold: 0.5\")\nprint(\"reason: missing fraud costs more than a false alarm\")",
      "line": "Do not pick the fanciest number"
    },
    "lesson": {
      "lead": "The best threshold depends on the job. Compute precision and recall at 0.5 and 0.8, then choose the cut whose strength matches what a mistake costs in that job.",
      "steps": [
        "Make the 8-row email table and compute precision and recall at cut 0.5 and cut 0.8.",
        "For a bank fraud alert, missing fraud costs more than a false alarm, so recall matters.",
        "Print the numbers for both cuts and print the job metric, chosen threshold and reason."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmy_yardstick = pd.DataFrame({\n    \"actual\": [\"spam\", \"spam\", \"safe\", \"safe\", \"spam\", \"safe\", \"spam\", \"safe\"],\n    \"score\": [0.9, 0.4, 0.2, 0.6, 0.8, 0.3, 0.7, 0.1]\n})\nfor cut in [0.5, 0.8]:\n    pred = np.where(my_yardstick[\"score\"] >= cut, \"spam\", \"safe\")\n    tp = int(((my_yardstick[\"actual\"] == \"spam\") & (pred == \"spam\")).sum())\n    fn = int(((my_yardstick[\"actual\"] == \"spam\") & (pred == \"safe\")).sum())\n    fp = int(((my_yardstick[\"actual\"] == \"safe\") & (pred == \"spam\")).sum())\n    precision = tp / (tp + fp) if tp + fp else 0.0\n    recall = tp / (tp + fn) if tp + fn else 0.0\n    print(\"cut:\", cut, \"precision:\", round(float(precision), 2), \"recall:\", round(float(recall), 2))\nprint(\"job metric: recall\")\nprint(\"chosen threshold: 0.5\")\nprint(\"reason: missing fraud costs more than a false alarm\")",
      "tip": "Recall is 0.75 at 0.5 and 0.5 at 0.8. For a bank fraud alert, the cut 0.5 is chosen because it catches more fraud, even with one false alarm.",
      "output": "cut: 0.5 precision: 0.75 recall: 0.75\ncut: 0.8 precision: 1.0 recall: 0.5\njob metric: recall\nchosen threshold: 0.5\nreason: missing fraud costs more than a false alarm"
    },
    "task": "Set {{v:actual}} = [{{s:\"fraud\"}}, {{s:\"fraud\"}}, {{s:\"clean\"}}, {{s:\"clean\"}}, {{s:\"fraud\"}}, {{s:\"clean\"}}], {{v:score}} = [{{n:0.9}}, {{n:0.6}}, {{n:0.7}}, {{n:0.2}}, {{n:0.8}}, {{n:0.4}}] and {{v:thresholds}} = [{{n:0.5}}, {{n:0.8}}]. Try both thresholds with {{fn:np.where}} to predict fraud or clean and compute precision and recall for fraud at each. Print {{s:\"threshold:\"}}, cut, {{s:\"precision:\"}} and {{s:\"recall:\"}} rounded to 2 places. Pick the threshold with higher precision because blocking a good customer is worse than missing a fraud, and print {{s:\"chosen threshold:\"}} and {{s:\"metric: precision\"}}. Output: {{out:threshold: 0.5 precision: 0.75 recall: 1.0\\nthreshold: 0.8 precision: 1.0 recall: 0.67\\nchosen threshold: 0.8 metric: precision}}",
    "expected": "threshold: 0.5 precision: 0.75 recall: 1.0\nthreshold: 0.8 precision: 1.0 recall: 0.67\nchosen threshold: 0.8 metric: precision",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bscore\s*=\s*\[)(?=[\s\S]*\bthresholds\s*=\s*\[)(?=[\s\S]*for\s+cut\s+in\s+thresholds)(?=[\s\S]*np\.where\s*\()(?=[\s\S]*precision)(?=[\s\S]*recall)(?=[\s\S]*print\s*\()/,
      "message": "Use np.where with two thresholds, compute precision and recall, then choose the higher-precision threshold for the job."
    },
    "intro": "Choose your own scores and two thresholds, then name the cut and metric your job needs."
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "write the check as a test: beat the baseline",
    "ref": {
      "title": "test beats baseline",
      "text": "A score alone can be read as good news. Turn it into a test: the model must beat the baseline on the test rows.",
      "code": "def check_beats_baseline(model_error, baseline_error):\n    if not model_error < baseline_error:\n        raise AssertionError(\"model does not beat baseline\")\n    return True\ntry:\n    check_beats_baseline(bad_mae, baseline_mae)\nexcept AssertionError as err:\n    print(\"caught:\", err)",
      "line": "A score alone can be read as good news"
    },
    "lesson": {
      "lead": "Write the check as a test. The model must have a lower error than the mean baseline on the test rows, or the test raises an error. Try a good model and a bad model, and catch the failure so nothing crashes.",
      "steps": [
        "Set actual = np.array([10.0, 14.0, 18.0, 22.0]). Build baseline_pred from actual.mean() and model = np.array([11.0, 15.0, 17.0, 21.0]).",
        "Define mae(y, p) and check_beats_baseline(model_error, baseline_error) that raises AssertionError when the model is not lower.",
        "Print baseline and model MAE, print beats baseline with the good model, then try bad = np.array([4.0, 8.0, 28.0, 32.0]) inside try/except AssertionError and print caught with the error."
      ],
      "code": "import numpy as np\n\nactual = np.array([10.0, 14.0, 18.0, 22.0])\nbaseline_pred = np.full(len(actual), actual.mean())\nmodel = np.array([11.0, 15.0, 17.0, 21.0])\ndef mae(y, p):\n    return float(np.abs(p - y).mean())\ndef check_beats_baseline(model_error, baseline_error):\n    if not model_error < baseline_error:\n        raise AssertionError(\"model does not beat baseline\")\n    return True\nbaseline_mae = mae(actual, baseline_pred)\nmodel_mae = mae(actual, model)\nprint(\"baseline MAE:\", round(baseline_mae, 2), \"model MAE:\", round(model_mae, 2))\nprint(\"beats baseline:\", check_beats_baseline(model_mae, baseline_mae))\nbad = np.array([4.0, 8.0, 28.0, 32.0])\ntry:\n    check_beats_baseline(mae(actual, bad), baseline_mae)\nexcept AssertionError as err:\n    print(\"caught:\", err)",
      "tip": "The good model has MAE 1.0 against baseline 4.0, so it passes and prints True. The bad model has MAE 8.0, so check_beats_baseline raises AssertionError. The except catches it and prints caught: model does not beat baseline.",
      "output": "baseline MAE: 4.0 model MAE: 1.0\nbeats baseline: True\ncaught: model does not beat baseline"
    },
    "task": "Set {{v:actual}} = {{fn:np.array}}([{{n:20.0}}, {{n:24.0}}, {{n:28.0}}, {{n:32.0}}]) and {{v:model}} = {{fn:np.array}}([{{n:21.0}}, {{n:23.0}}, {{n:29.0}}, {{n:31.0}}]). Set {{v:baseline_pred}} = {{fn:np.full}}(len(actual), actual.mean()). Write {{fn:mae}}(y, p) and {{fn:check_beats_baseline}}(model_error, baseline_error) raising AssertionError with the message {{s:\"model does not beat baseline\"}} when the model error is not lower. Print {{s:\"baseline mae:\"}} and {{s:\"model mae:\"}} rounded to 2 places, then {{s:\"beats baseline:\"}} with whether the model is lower. Check the passing case, then call the check with the errors swapped, catch the AssertionError safely and print {{s:\"caught:\"}} with the message. Output: {{out:baseline mae: 4.0 model mae: 1.0\\nbeats baseline: True\\ncaught: model does not beat baseline}}",
    "expected": "baseline mae: 4.0 model mae: 1.0\nbeats baseline: True\ncaught: model does not beat baseline",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bactual\s*=\s*np\.array\s*\()(?=[\s\S]*\bmodel\s*=\s*np\.array\s*\()(?=[\s\S]*\bbaseline_pred\s*=\s*np\.full\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*def\s+mae\s*\()(?=[\s\S]*def\s+check_beats_baseline\s*\()(?=[\s\S]*raise\s+AssertionError\s*\(\s*"model does not beat baseline"\s*\))(?=[\s\S]*try\s*:)(?=[\s\S]*except\s+AssertionError)(?=[\s\S]*print\s*\()/,
      "message": "Write the baseline check, print the passing result, then try the bad model and catch the AssertionError safely."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "fraud scores at two cuts",
    "intro": "Score your own labels and scores at two cuts, then compare precision and recall.",
    "task": "Set {{v:actual}} = [{{s:\"fraud\"}}, {{s:\"clean\"}}, {{s:\"fraud\"}}, {{s:\"clean\"}}, {{s:\"fraud\"}}, {{s:\"clean\"}}, {{s:\"fraud\"}}, {{s:\"clean\"}}, {{s:\"fraud\"}}, {{s:\"clean\"}}], {{v:score}} = [{{n:0.95}}, {{n:0.2}}, {{n:0.85}}, {{n:0.3}}, {{n:0.6}}, {{n:0.7}}, {{n:0.4}}, {{n:0.1}}, {{n:0.55}}, {{n:0.5}}] and {{v:cuts}} = [{{n:0.5}}, {{n:0.8}}]. Make df with actual and score. For each cut, set {{v:pred}} = {{fn:np.where}}(df[\"score\"] >= cut, {{s:\"fraud\"}}, {{s:\"clean\"}}), compute accuracy, precision and recall for fraud, and print {{s:\"cut:\"}}, cut, {{s:\"accuracy:\"}}, {{s:\"precision:\"}}, {{s:\"recall:\"}} rounded to 2 places. Print {{s:\"higher precision:\"}} with the cut that has larger precision and {{s:\"higher recall:\"}} with the cut that has larger recall. Output: {{out:cut: 0.5 accuracy: 0.7 precision: 0.67 recall: 0.8\\ncut: 0.8 accuracy: 0.7 precision: 1.0 recall: 0.4\\nhigher precision: 0.8\\nhigher recall: 0.5}}",
    "expected": "cut: 0.5 accuracy: 0.7 precision: 0.67 recall: 0.8\ncut: 0.8 accuracy: 0.7 precision: 1.0 recall: 0.4\nhigher precision: 0.8\nhigher recall: 0.5",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bscore\s*=\s*\[)(?=[\s\S]*\bcuts\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*for\s+cut\s+in\s+cuts)(?=[\s\S]*np\.where\s*\()(?=[\s\S]*precision)(?=[\s\S]*recall)(?=[\s\S]*print\s*\()/,
      "message": "Loop over your two cuts, use np.where for predictions, compute precision = tp / (tp + fp) and recall = tp / (tp + fn), then print the winners."
    },
    "hint": "Use the named values and the requested split or score logic, then print the shown lines."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "save the split and scores to JSON",
    "ref": {
      "title": "save evaluation JSON",
      "text": "Save an evaluation report as JSON so a run can be checked later. The report holds the seed, the train and test row numbers, and the scores.",
      "code": "report = {\"split\": {\"seed\": 7, \"train_idx\": train_idx, \"test_idx\": test_idx}, \"scores\": {\"mae\": mae, \"rmse\": rmse, \"r2\": r2}}\nwith open(\"eval_report.json\", \"w\") as my_judgment:\n    json.dump(report, my_judgment)",
      "line": "Save an evaluation report as JSON so a run can be checked later"
    },
    "lesson": {
      "lead": "Save the split and the scores to a JSON file. Store the seed, the train and test row numbers, and the model scores. Print the file name and the split sizes.",
      "steps": [
        "Make a 10-row table with x list(range(1, 11)) and y [8.0, 10.0, 12.0, 14.0, 16.0, 18.0, 20.0, 22.0, 24.0, 26.0].",
        "Split with seed 7 and n_train = int(len(df) * 0.7). Predict y_hat = 2.0 * x + 5.0, compute test MAE, RMSE and R2 on the test rows.",
        "Build report with split and scores, write it with json.dump to eval_report.json, and print saved, train rows, test rows and model MAE."
      ],
      "code": "import json\nimport numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"x\": list(range(1, 11)),\n    \"y\": [8.0, 10.0, 12.0, 14.0, 16.0, 18.0, 20.0, 22.0, 24.0, 26.0]\n})\nx = df[\"x\"].to_numpy(float)\ny = df[\"y\"].to_numpy(float)\nrng = np.random.default_rng(7)\norder = rng.permutation(len(df))\nn_train = int(len(df) * 0.7)\ntrain_idx = order[:n_train].tolist()\ntest_idx = order[n_train:].tolist()\npred = 2.0 * x + 5.0\ntest_gaps = pred[test_idx] - y[test_idx]\nmae = float(np.abs(test_gaps).mean())\nrmse = float(np.sqrt((test_gaps ** 2).mean()))\nss_tot = float(((y[test_idx] - y[test_idx].mean()) ** 2).sum())\nr2 = float(1.0 - (test_gaps ** 2).sum() / ss_tot)\nreport = {\n    \"split\": {\"seed\": 7, \"train_idx\": train_idx, \"test_idx\": test_idx},\n    \"scores\": {\"mae\": round(mae, 2), \"rmse\": round(rmse, 2), \"r2\": round(r2, 2)},\n    \"model\": \"line 2x+5\"\n}\nwith open(\"eval_report.json\", \"w\") as my_ruler:\n    json.dump(report, my_ruler)\nprint(\"saved eval_report.json\")\nprint(\"train rows:\", len(train_idx), \"test rows:\", len(test_idx))\nprint(\"model MAE:\", report[\"scores\"][\"mae\"])",
      "tip": "The report is saved with seed 7, 7 train row numbers, 3 test row numbers, and rounded MAE, RMSE and R squared for the test rows.",
      "output": "saved eval_report.json\ntrain rows: 7 test rows: 3\nmodel MAE: 1.0"
    },
    "task": "Set {{v:x}} = {{fn:list}}({{fn:range}}({{n:1}}, {{n:11}})), {{v:ruler}} = [{{n:5.0}}, {{n:8.0}}, {{n:11.0}}, {{n:14.0}}, {{n:17.0}}, {{n:20.0}}, {{n:23.0}}, {{n:26.0}}, {{n:29.0}}, {{n:32.0}}], {{v:seed}} = {{n:7}}, {{v:share}} = {{n:0.7}}, {{v:slope}} = {{n:3.0}} and {{v:intercept}} = {{n:2.0}}. Make df with x and ruler. Set {{v:rng}} = {{fn:np.random.default_rng}}(seed), order = rng.permutation(len(df)), {{v:n_train}} = {{fn:int}}(len(df) * share), train_idx = order[:n_train] and test_idx = order[n_train:]. Set {{v:y_hat}} = slope * x + intercept. Compute test MAE, RMSE and {{v:R2}}, build {{v:report}} with the split seed, train_idx, test_idx and scores, write it with {{fn:json.dump}} to run_scores.json, and print {{s:\"saved run_scores.json\"}}, {{s:\"train rows:\"}}, len(train_idx), {{s:\"test rows:\"}}, len(test_idx), {{s:\"model mae:\"}} and report[\"scores\"][\"mae\"]. Output: {{out:saved run_scores.json\\ntrain rows: 7 test rows: 3\\nmodel mae: 0.0}}",
    "expected": "saved run_scores.json\ntrain rows: 7 test rows: 3\nmodel mae: 0.0",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*import\s+json)(?=[\s\S]*\bx\s*=\s*list\s*\(\s*range\s*\()(?=[\s\S]*\bruler\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bshare\s*=\s*\d)(?=[\s\S]*\bslope\s*=\s*\d)(?=[\s\S]*\bintercept\s*=\s*\d)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*\bn_train\s*=\s*int\s*\()(?=[\s\S]*train_idx\s*=\s*order\s*\[)(?=[\s\S]*test_idx\s*=\s*order\s*\[)(?=[\s\S]*\by_hat\s*=)(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*np\.sqrt\s*\()(?=[\s\S]*\b[Rr]2\s*=)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*open\s*\(\s*"run_scores\.json")(?=[\s\S]*print\s*\()/,
      "message": "Split with seed 7, score the test rows, build the report with split and scores, write run_scores.json and print the saved receipt."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "compare your own two runs",
    "ref": {
      "title": "compare two runs",
      "text": "load, then compare two runs on the same split. Same seed and same row numbers make the comparison fair.",
      "code": "with open(\"run_a.json\") as my_verdicts:\n    run_a = json.load(my_verdicts)\nwith open(\"run_b.json\") as my_verdicts:\n    run_b = json.load(my_verdicts)\nprint(\"A is better:\", run_a[\"scores\"][\"mae\"] < run_b[\"scores\"][\"mae\"])",
      "line": "Load, then compare two runs on the same split"
    },
    "lesson": {
      "lead": "Save two runs to JSON, read both back, and compare them. Check that both used the same split, then compare their test MAE and print how much better the lower one is.",
      "steps": [
        "Use the 10-row table x list(range(1, 11)) and y [8.0, 10.0, 12.0, 14.0, 16.0, 18.0, 20.0, 22.0, 24.0, 26.0]. Split with seed 7 and 70 percent train.",
        "Model A predicts 2.0 * x + 6.0; model B predicts 2.0 * x + 7.0. Compute test MAE for both and save run_a.json and run_b.json with the same split and each score.",
        "Read both files back with json.load. Print run A MAE, run B MAE, same split, difference, and which run is lower."
      ],
      "code": "import json\nimport numpy as np\nimport pandas as pd\n\nmy_mark = pd.DataFrame({\n    \"x\": list(range(1, 11)),\n    \"y\": [8.0, 10.0, 12.0, 14.0, 16.0, 18.0, 20.0, 22.0, 24.0, 26.0]\n})\nx = my_mark[\"x\"].to_numpy(float)\ny = my_mark[\"y\"].to_numpy(float)\nrng = np.random.default_rng(7)\norder = rng.permutation(len(my_mark))\nn_train = int(len(my_mark) * 0.7)\ntrain_idx = order[:n_train].tolist()\ntest_idx = order[n_train:].tolist()\npred_a = 2.0 * x + 6.0\npred_b = 2.0 * x + 7.0\nmae_a = round(float(np.abs(pred_a[test_idx] - y[test_idx]).mean()), 2)\nmae_b = round(float(np.abs(pred_b[test_idx] - y[test_idx]).mean()), 2)\nfor my_grade, mae in [(\"run_a.json\", mae_a), (\"run_b.json\", mae_b)]:\n    with open(my_grade, \"w\") as my_rating:\n        json.dump({\"split\": {\"seed\": 7, \"train_idx\": train_idx, \"test_idx\": test_idx}, \"scores\": {\"mae\": mae}}, my_rating)\nwith open(\"run_a.json\") as my_rating:\n    run_a = json.load(my_rating)\nwith open(\"run_b.json\") as my_rating:\n    run_b = json.load(my_rating)\nprint(\"run A MAE:\", run_a[\"scores\"][\"mae\"], \"run B MAE:\", run_b[\"scores\"][\"mae\"])\nprint(\"same split:\", run_a[\"split\"] == run_b[\"split\"])\nprint(\"difference:\", round(abs(run_a[\"scores\"][\"mae\"] - run_b[\"scores\"][\"mae\"]), 2))\nprint(\"lower run:\", \"A\" if run_a[\"scores\"][\"mae\"] < run_b[\"scores\"][\"mae\"] else \"B\")",
      "tip": "Run A has MAE 0.0 and run B has MAE 1.0 on the same test rows. same split is True, difference is 1.0, and lower run is A.",
      "output": "run A MAE: 0.0 run B MAE: 1.0\nsame split: True\ndifference: 1.0\nlower run: A"
    },
    "task": "Set {{v:x}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}], {{v:y}} = [{{n:4.0}}, {{n:7.0}}, {{n:10.0}}, {{n:13.0}}], {{v:seed}} = {{n:7}}, {{v:share}} = {{n:0.75}}, {{v:a_slope}} = {{n:3.0}}, {{v:a_intercept}} = {{n:1.0}}, {{v:b_slope}} = {{n:2.0}} and {{v:b_intercept}} = {{n:2.0}}. Split the four rows with the seed and train share. Predict with both models as a straight line, compute each test MAE, save each run report to a JSON file with {{fn:json.dump}}, read both back with {{fn:json.load}}, and print one line with {{s:\"run a mae:\"}}, {{s:\"run b mae:\"}} and {{s:\"lower:\"}} naming which run is lower. Output: {{out:run a mae: 0.0 run b mae: 3.0 lower: a}}",
    "expected": "run a mae: 0.0 run b mae: 3.0 lower: a",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+json)(?=[\s\S]*\bx\s*=\s*\[)(?=[\s\S]*\by\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bshare\s*=\s*\d)(?=[\s\S]*\ba_slope\s*=\s*\d)(?=[\s\S]*\ba_intercept\s*=\s*\d)(?=[\s\S]*\bb_slope\s*=\s*\d)(?=[\s\S]*\bb_intercept\s*=\s*\d)(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*train_idx\s*=\s*order\s*\[)(?=[\s\S]*test_idx\s*=\s*order\s*\[)(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Save two run reports with json.dump, read them back with json.load and compare the MAEs."
    },
    "intro": "Pick two models of your own, save both runs as JSON and compare them after reading them back."
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "bug bank: scoring on the train rows",
    "ref": {
      "title": "bug: train score",
      "text": "A model can look great if you report its score on the train rows. That number only measures memory.",
      "code": "print(\"bug: report train MAE:\", round(train_mae, 2))\nprint(\"fix: score on test rows, MAE:\", round(test_mae, 2))\nprint(\"fix: ignore the train score when judging the model\")",
      "line": "A model can look great if you report its score on the train rows"
    },
    "lesson": {
      "lead": "This bug bank shows scoring on the train rows. Print the train score as the bug, then print the test score as the fix. Name the rule: judge a model on rows it did not learn from.",
      "steps": [
        "Set train_actual = np.array([10.0, 12.0, 14.0, 16.0]), train_pred = np.array([10.5, 11.5, 14.5, 15.5]).",
        "Set test_actual = np.array([20.0, 25.0, 30.0, 40.0]), test_pred = np.array([22.0, 24.0, 33.0, 38.0]).",
        "Compute mae for both with np.abs(pred - actual).mean(), print the bug train MAE, print the fix test MAE, and print the fix rule."
      ],
      "code": "import numpy as np\n\ntrain_actual = np.array([10.0, 12.0, 14.0, 16.0])\ntrain_pred = np.array([10.5, 11.5, 14.5, 15.5])\ntest_actual = np.array([20.0, 25.0, 30.0, 40.0])\ntest_pred = np.array([22.0, 24.0, 33.0, 38.0])\ndef mae(y, p):\n    return float(np.abs(p - y).mean())\ntrain_mae = mae(train_actual, train_pred)\ntest_mae = mae(test_actual, test_pred)\nprint(\"bug: report train MAE:\", round(train_mae, 2))\nprint(\"test rows MAE:\", round(test_mae, 2))\nprint(\"fix: score on test rows, MAE:\", round(test_mae, 2))\nprint(\"fix: ignore the train score when judging the model\")",
      "tip": "The bug reports train MAE 0.5, which looks great. The honest test MAE is 2.0. Always judge the model by the test rows.",
      "output": "bug: report train MAE: 0.5\ntest rows MAE: 2.0\nfix: score on test rows, MAE: 2.0\nfix: ignore the train score when judging the model"
    },
    "task": "Set {{v:train_actual}} = {{fn:np.array}}([{{n:5.0}}, {{n:8.0}}, {{n:10.0}}, {{n:12.0}}]), {{v:train_pred}} = {{fn:np.array}}([{{n:5.5}}, {{n:7.5}}, {{n:10.5}}, {{n:11.5}}]), {{v:test_actual}} = {{fn:np.array}}([{{n:20.0}}, {{n:24.0}}, {{n:28.0}}, {{n:32.0}}]) and {{v:test_pred}} = {{fn:np.array}}([{{n:23.0}}, {{n:23.0}}, {{n:31.0}}, {{n:30.0}}]). Write {{fn:mae}}(y, p) with the mean absolute gap. Compute {{v:train_mae}} and {{v:test_mae}}. Print {{s:\"bug: report train mae:\"}}, {{s:\"test rows mae:\"}} and {{s:\"fix: score on test rows, mae:\"}} rounded to 2 places, then print {{s:\"fix: ignore the train score when judging the model\"}}. Output: {{out:bug: report train mae: 0.5\\ntest rows mae: 2.25\\nfix: score on test rows, mae: 2.25\\nfix: ignore the train score when judging the model}}",
    "expected": "bug: report train mae: 0.5\ntest rows mae: 2.25\nfix: score on test rows, mae: 2.25\nfix: ignore the train score when judging the model",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\btrain_actual\s*=\s*np\.array\s*\()(?=[\s\S]*\btrain_pred\s*=\s*np\.array\s*\()(?=[\s\S]*\btest_actual\s*=\s*np\.array\s*\()(?=[\s\S]*\btest_pred\s*=\s*np\.array\s*\()(?=[\s\S]*def\s+mae\s*\()(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*train_mae)(?=[\s\S]*test_mae)(?=[\s\S]*print\s*\()/,
      "message": "Show the train score as the bug, then the test score as the fix, and print the rule."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "bug bank: using test rows to choose a setting",
    "ref": {
      "title": "bug: choose on test",
      "text": "Using the test rows to choose a model setting leaks them. Compare two models A and B.",
      "code": "print(\"bug: choose by test -> B, reported MAE:\", round(b_test, 2))\nprint(\"fix: choose by validation -> A, honest test MAE:\", round(a_test, 2))\nprint(\"fix: choose the setting on train or validation rows only\")",
      "line": "Using the test rows to choose a model setting leaks them"
    },
    "lesson": {
      "lead": "Show the bug of choosing a setting by test score. Compare models A and B on validation rows and on test rows. The bug picks B by its lower test error. The fix picks A by validation only and reports A's honest test number.",
      "steps": [
        "Set val_actual = np.array([10.0, 12.0, 14.0, 16.0]), test_actual = np.array([20.0, 25.0, 30.0, 40.0]).",
        "Set a_val = np.array([11.0, 12.0, 15.0, 16.0]), b_val = np.array([8.0, 14.0, 12.0, 18.0]), a_test = np.array([22.0, 24.0, 33.0, 38.0]), b_test = np.array([20.0, 25.0, 31.0, 39.0]).",
        "Compute MAE for all four predictions, print validation MAE A and B, test MAE A and B, the bug choice by test, the fix choice by validation with its honest test MAE, and the fix rule."
      ],
      "code": "import numpy as np\n\nval_actual = np.array([10.0, 12.0, 14.0, 16.0])\ntest_actual = np.array([20.0, 25.0, 30.0, 40.0])\na_val = np.array([11.0, 12.0, 15.0, 16.0])\nb_val = np.array([8.0, 14.0, 12.0, 18.0])\na_test = np.array([22.0, 24.0, 33.0, 38.0])\nb_test = np.array([20.0, 25.0, 31.0, 39.0])\ndef mae(y, p):\n    return float(np.abs(p - y).mean())\na_val_mae = mae(val_actual, a_val)\nb_val_mae = mae(val_actual, b_val)\na_test_mae = mae(test_actual, a_test)\nb_test_mae = mae(test_actual, b_test)\nprint(\"validation MAE A:\", round(a_val_mae, 2), \"B:\", round(b_val_mae, 2))\nprint(\"test MAE A:\", round(a_test_mae, 2), \"B:\", round(b_test_mae, 2))\nprint(\"bug: choose by test -> B, reported MAE:\", round(b_test_mae, 2))\nprint(\"fix: choose by validation -> A, honest test MAE:\", round(a_test_mae, 2))\nprint(\"fix: choose the setting on train or validation rows only\")",
      "tip": "Validation MAE is 0.5 for A and 2.0 for B, so validation picks A. Test MAE is 2.0 for A and 0.5 for B. The bug picks B and reports 0.5; the fix picks A and honestly reports 2.0.",
      "output": "validation MAE A: 0.5 B: 2.0\ntest MAE A: 2.0 B: 0.5\nbug: choose by test -> B, reported MAE: 0.5\nfix: choose by validation -> A, honest test MAE: 2.0\nfix: choose the setting on train or validation rows only"
    },
    "task": "Set {{v:val_actual}} = {{fn:np.array}}([{{n:10.0}}, {{n:12.0}}, {{n:14.0}}, {{n:16.0}}]), {{v:test_actual}} = {{fn:np.array}}([{{n:20.0}}, {{n:25.0}}, {{n:30.0}}, {{n:40.0}}]), {{v:a_val}} = {{fn:np.array}}([{{n:11.0}}, {{n:11.0}}, {{n:15.0}}, {{n:15.0}}]), {{v:b_val}} = {{fn:np.array}}([{{n:9.0}}, {{n:15.0}}, {{n:13.0}}, {{n:19.0}}]), {{v:a_test}} = {{fn:np.array}}([{{n:23.0}}, {{n:26.0}}, {{n:32.0}}, {{n:39.0}}]) and {{v:b_test}} = {{fn:np.array}}([{{n:20.0}}, {{n:25.0}}, {{n:30.0}}, {{n:40.0}}]). Write {{fn:mae}}(y, p). Compute validation and test MAE for a and b. Print {{s:\"validation mae a:\"}} and {{s:\"b:\"}} rounded to 2 places, then {{s:\"test mae a:\"}} and {{s:\"b:\"}} rounded to 2 places. Print {{s:\"bug: choose by test ->\"}}, the lower-test choice and {{s:\"reported mae:\"}}, then {{s:\"fix: choose by validation ->\"}}, the lower-validation choice and {{s:\"honest test mae:\"}}, then {{s:\"fix: choose the setting on train or validation rows only\"}}. Output: {{out:validation mae a: 1.0 b: 2.0\\ntest mae a: 1.75 b: 0.0\\nbug: choose by test -> b, reported mae: 0.0\\nfix: choose by validation -> a, honest test mae: 1.75\\nfix: choose the setting on train or validation rows only}}",
    "expected": "validation mae a: 1.0 b: 2.0\ntest mae a: 1.75 b: 0.0\nbug: choose by test -> b, reported mae: 0.0\nfix: choose by validation -> a, honest test mae: 1.75\nfix: choose the setting on train or validation rows only",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bval_actual\s*=\s*np\.array\s*\()(?=[\s\S]*\btest_actual\s*=\s*np\.array\s*\()(?=[\s\S]*\ba_val\s*=\s*np\.array\s*\()(?=[\s\S]*\bb_val\s*=\s*np\.array\s*\()(?=[\s\S]*\ba_test\s*=\s*np\.array\s*\()(?=[\s\S]*\bb_test\s*=\s*np\.array\s*\()(?=[\s\S]*def\s+mae\s*\()(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*val_a)(?=[\s\S]*val_b)(?=[\s\S]*test_a)(?=[\s\S]*test_b)(?=[\s\S]*print\s*\()/,
      "message": "Compute validation and test MAEs for A and B, print the buggy test-based choice and the honest validation-based choice, and print the rule."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "bug bank: a threshold chosen after the test score",
    "ref": {
      "title": "bug: threshold after test",
      "text": "Trying many thresholds on the test rows and reporting the best one makes the score look better than it is. The test rows chose the threshold.",
      "code": "best_test_cut = max(scan, key=lambda my_signals: acc(test_actual, test_scores, my_signals))\nprint(\"bug: best test threshold\", best_test_cut, \"accuracy:\", ...)\nprint(\"fix: use threshold chosen on validation:\", best_val_cut, \"test accuracy:\", ...)",
      "line": "Trying many thresholds on the test rows and reporting the best one makes the score look better…"
    },
    "lesson": {
      "lead": "Show the bug of choosing a threshold after looking at the test score. Scan thresholds on test and report the best. The fix chooses the threshold on validation rows first, then reports the test accuracy once with that locked cut.",
      "steps": [
        "Write acc(actual, scores, cut) that makes predictions with scores >= cut and returns the share correct.",
        "Validation: actual [0,1,0,1,0,1], scores [0.7,0.9,0.6,0.85,0.4,0.2]. Test: actual [1,1,0,0,1,0,1,0], scores [0.9,0.6,0.8,0.5,0.7,0.3,0.4,0.2].",
        "Print validation accuracy at 0.5 and 0.8, choose best_val_cut by validation. Bug: scan [0.2, 0.3, 0.5, 0.8] on test, pick the best, print bug threshold and accuracy. Fix: print the validation cut and its test accuracy."
      ],
      "code": "import numpy as np\n\ndef acc(actual, scores, cut):\n    pred = np.where(scores >= cut, 1, 0)\n    return float((actual == pred).mean())\nval_actual = np.array([0, 1, 0, 1, 0, 1])\nval_scores = np.array([0.7, 0.9, 0.6, 0.85, 0.4, 0.2])\ntest_actual = np.array([1, 1, 0, 0, 1, 0, 1, 0])\ntest_scores = np.array([0.9, 0.6, 0.8, 0.5, 0.7, 0.3, 0.4, 0.2])\nfor cut in [0.5, 0.8]:\n    print(\"validation threshold\", cut, \"accuracy:\", round(acc(val_actual, val_scores, cut), 2))\nbest_val_cut = max([0.5, 0.8], key=lambda my_tags: acc(val_actual, val_scores, my_tags))\nprint(\"chosen on validation:\", best_val_cut)\nscan = [0.2, 0.3, 0.5, 0.8]\nbest_test_cut = max(scan, key=lambda my_tags: acc(test_actual, test_scores, my_tags))\nprint(\"bug: best test threshold\", best_test_cut, \"accuracy:\", round(acc(test_actual, test_scores, best_test_cut), 2))\nprint(\"fix: use threshold chosen on validation:\", best_val_cut, \"test accuracy:\", round(acc(test_actual, test_scores, best_val_cut), 2))",
      "tip": "Validation accuracy is 0.83 at 0.8 and 0.5 at 0.5, so validation chooses 0.8. The bug scans test thresholds and finds 0.3 with accuracy 0.62. The fix reports the locked 0.8 cut, whose honest test accuracy is 0.5.",
      "output": "validation threshold 0.5 accuracy: 0.5\nvalidation threshold 0.8 accuracy: 0.83\nchosen on validation: 0.8\nbug: best test threshold 0.3 accuracy: 0.62\nfix: use threshold chosen on validation: 0.8 test accuracy: 0.5"
    },
    "task": "Write {{fn:acc}}(actual, scores, cut) with {{fn:np.where}}(scores >= cut, {{n:1}}, {{n:0}}) and return the mean of actual == pred rounded to {{n:2}} places. Set {{v:val_actual}} = [{{n:0}},{{n:1}},{{n:0}},{{n:1}},{{n:0}},{{n:1}}], {{v:val_scores}} = [{{n:0.75}},{{n:0.95}},{{n:0.65}},{{n:0.85}},{{n:0.35}},{{n:0.25}}], {{v:test_actual}} = [{{n:1}},{{n:1}},{{n:0}},{{n:1}},{{n:0}},{{n:0}},{{n:1}},{{n:0}}] and {{v:test_scores}} = [{{n:0.9}},{{n:0.6}},{{n:0.8}},{{n:0.45}},{{n:0.7}},{{n:0.3}},{{n:0.4}},{{n:0.2}}]. Print {{s:\"validation threshold 0.5 accuracy:\"}} and {{s:\"validation threshold 0.8 accuracy:\"}} with their scores. Choose the better validation cut and print {{s:\"chosen on validation:\"}}. Find the best test cut among {{n:0.3}}, {{n:0.5}} and {{n:0.8}}, print {{s:\"bug: best test threshold\"}} and its accuracy, then print {{s:\"fix: use threshold chosen on validation:\"}}, the chosen cut and {{s:\"test accuracy:\"}} with its test score. Output: {{out:validation threshold 0.5 accuracy: 0.5\\nvalidation threshold 0.8 accuracy: 0.83\\nchosen on validation: 0.8\\nbug: best test threshold 0.3 accuracy: 0.62\\nfix: use threshold chosen on validation: 0.8 test accuracy: 0.5}}",
    "expected": "validation threshold 0.5 accuracy: 0.5\nvalidation threshold 0.8 accuracy: 0.83\nchosen on validation: 0.8\nbug: best test threshold 0.3 accuracy: 0.62\nfix: use threshold chosen on validation: 0.8 test accuracy: 0.5",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*def\s+acc\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*round\s*\()(?=[\s\S]*\bval_actual\s*=\s*\[)(?=[\s\S]*\bval_scores\s*=\s*\[)(?=[\s\S]*\btest_actual\s*=\s*\[)(?=[\s\S]*\btest_scores\s*=\s*\[)(?=[\s\S]*chosen)(?=[\s\S]*max\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Compute validation and test accuracies, choose the validation cut, show the buggy best test threshold, and show the honest fixed result."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "save scores then reload",
    "intro": "Split your own data with seed 5, score your own line and save and reload a JSON report.",
    "task": "Set {{v:x}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:7}}, {{n:8}}], {{v:y}} = [{{n:5.0}}, {{n:7.0}}, {{n:9.0}}, {{n:11.0}}, {{n:13.0}}, {{n:15.0}}, {{n:17.0}}, {{n:19.0}}], {{v:slope}} = {{n:2.0}}, {{v:intercept}} = {{n:3.0}}, {{v:seed}} = {{n:5}} and {{v:share}} = {{n:0.7}}. Make df with x and y. Split with {{fn:np.random.default_rng}}(seed), order = rng.permutation(len(df)), {{v:n_train}} = {{fn:int}}(len(df) * share), train_idx = order[:n_train] and test_idx = order[n_train:]. Predict with slope * x + intercept. Compute the model test MAE and the baseline test MAE that predicts the train mean. Save {{v:report}} with the split, model_mae and baseline_mae to {{s:\"score_report.json\"}} with {{fn:json.dump}}, read it back with {{fn:json.load}}, and print {{s:\"model mae:\"}} and the rounded model MAE with {{s:\"baseline mae:\"}} and the rounded baseline MAE, then {{s:\"beats baseline:\"}} with whether the model is lower, then {{s:\"loaded matches:\"}} with loaded[\"model_mae\"] == model_mae, then {{s:\"rule: choose settings on train rows only\"}}. Output: {{out:model mae: 0.0 baseline mae: 5.07\\nbeats baseline: True\\nloaded matches: True\\nrule: choose settings on train rows only}}",
    "expected": "model mae: 0.0 baseline mae: 5.07\nbeats baseline: True\nloaded matches: True\nrule: choose settings on train rows only",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*import\s+json)(?=[\s\S]*\bx\s*=\s*\[)(?=[\s\S]*\by\s*=\s*\[)(?=[\s\S]*\bslope\s*=\s*\d)(?=[\s\S]*\bintercept\s*=\s*\d)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bshare\s*=\s*\d)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*\bn_train\s*=\s*int\s*\()(?=[\s\S]*train_idx\s*=\s*order\s*\[)(?=[\s\S]*test_idx\s*=\s*order\s*\[)(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*open\s*\(\s*"score_report\.json")(?=[\s\S]*print\s*\()/,
      "message": "Split with seed 5, score your line and the train-mean baseline, then save and reload the report JSON."
    },
    "hint": "Use the named values and the requested split or score logic, then print the shown lines."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: split the rows, then beat the baseline",
    "ref": {
      "title": "recap split and baseline",
      "text": "Always split the rows before you judge a model. Score on the test part, not the rows the model learned from.",
      "code": "print(\"split:\", len(train_idx), \"train,\", len(test_idx), \"test\")\nprint(\"model test MAE:\", round(model_mae, 2), \"baseline test MAE:\", round(base_mae, 2))\nprint(\"beats baseline:\", model_mae < base_mae)",
      "line": "Always split the rows before you judge a model"
    },
    "lesson": {
      "lead": "Recap the first habit: split the rows with a fixed seed and judge the model on the test part. Compare its test MAE with the mean baseline and check that it beats the baseline.",
      "steps": [
        "Make df with x [1..6] and y [6.0, 8.0, 10.0, 12.0, 14.0, 16.0]. Split with seed 7 and n_train = int(len(df) * 0.7).",
        "Model predicts 2.0 * x + 4.0. Baseline predicts the mean of the train y values for every test row.",
        "Compute test MAE for both, print the split sizes, the two MAEs, beats baseline, and the recap line."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\"x\": [1, 2, 3, 4, 5, 6], \"y\": [6.0, 8.0, 10.0, 12.0, 14.0, 16.0]})\nx = df[\"x\"].to_numpy(float)\ny = df[\"y\"].to_numpy(float)\nrng = np.random.default_rng(7)\norder = rng.permutation(len(df))\nn_train = int(len(df) * 0.7)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\nmodel_pred = 2.0 * x[test_idx] + 4.0\nbase_pred = np.full(len(test_idx), y[train_idx].mean())\nmodel_mae = float(np.abs(model_pred - y[test_idx]).mean())\nbase_mae = float(np.abs(base_pred - y[test_idx]).mean())\nprint(\"split:\", len(train_idx), \"train,\", len(test_idx), \"test\")\nprint(\"model test MAE:\", round(model_mae, 2), \"baseline test MAE:\", round(base_mae, 2))\nprint(\"beats baseline:\", model_mae < base_mae)\nprint(\"recap: split the rows, then beat the baseline\")",
      "tip": "The split is 4 train and 2 test. The model has test MAE 0.0 and the baseline is higher, so beats baseline is True.",
      "output": "split: 4 train, 2 test\nmodel test MAE: 0.0 baseline test MAE: 2.0\nbeats baseline: True\nrecap: split the rows, then beat the baseline"
    },
    "task": "Set {{v:verdict}} = [{{n:1}}..{{n:6}}], {{v:judgment}} = [{{n:7.0}}, {{n:9.0}}, {{n:11.0}}, {{n:13.0}}, {{n:15.0}}, {{n:17.0}}], {{v:seed}} = {{n:7}}, {{v:share}} = {{n:0.7}}, {{v:slope}} = {{n:2.0}} and {{v:intercept}} = {{n:5.0}}. Make df with verdict and judgment. Split with {{fn:np.random.default_rng}}(seed), order = rng.permutation(len(df)), {{v:n_train}} = {{fn:int}}(len(df) * share), train_idx = order[:n_train] and test_idx = order[n_train:]. Predict slope * verdict + intercept and compare with the baseline that predicts the train mean. Print {{s:\"split:\"}} with the train and test counts, {{s:\"model test mae:\"}} and {{s:\"baseline test mae:\"}} rounded to 2 places, {{s:\"beats baseline:\"}} with whether the model is lower, and {{s:\"recap: split the rows, then beat the baseline\"}}. Output: {{out:split: 4 train, 2 test\\nmodel test mae: 0.0 baseline test mae: 2.0\\nbeats baseline: True\\nrecap: split the rows, then beat the baseline}}",
    "expected": "split: 4 train, 2 test\nmodel test mae: 0.0 baseline test mae: 2.0\nbeats baseline: True\nrecap: split the rows, then beat the baseline",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bverdict\s*=\s*\[)(?=[\s\S]*\bjudgment\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bshare\s*=\s*\d)(?=[\s\S]*\bslope\s*=\s*\d)(?=[\s\S]*\bintercept\s*=\s*\d)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*\bn_train\s*=\s*int\s*\()(?=[\s\S]*train_idx\s*=\s*order\s*\[)(?=[\s\S]*test_idx\s*=\s*order\s*\[)(?=[\s\S]*np\.full\s*\()(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*np\.abs\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Split with seed 7, compare the line with the train-mean baseline on test rows, and print the recap."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: average the folds and watch the gap",
    "ref": {
      "title": "recap folds and gap",
      "text": "Cross-check with three folds by training and scoring three times, then average the scores. One fold can be lucky; the average is safer.",
      "code": "print(\"fold average:\", round(float(np.mean(fold_scores)), 2))\nprint(\"degree\", degree, \"train:\", round(tr, 2), \"test:\", round(te, 2), \"gap:\", round(te - tr, 2))\nprint(\"gap grows with model size:\", gap8 > gap1)",
      "line": "Cross-check with three folds by training and scoring three times, then average the scores"
    },
    "lesson": {
      "lead": "Recap folds and overfitting. Score three folds of a small line, print each fold and the average. Then fit degree 1 and degree 8 on a fixed split and compare the train-test gap.",
      "steps": [
        "Make x = np.arange(1.0, 13.0), y = 2 * x + 1 + np.array([0.5, -0.4, 0.3, 0.6, -0.5, 0.2, -0.3, 0.4, 0.1, -0.2, 0.5, -0.1]).",
        "Define fit_line(x, y) and mae(y, p). For folds [0..3], [4..7], [8..11], train on the other rows, score the fold, record the rounded score, and print fold number and MAE. Print fold average.",
        "Split with seed 7, 9 train and 3 test. Fit degrees 1 and 8 with np.polyfit, print degree, train RMSE, test RMSE and gap for each, then print whether the gap grows with model size."
      ],
      "code": "import numpy as np\n\nx = np.arange(1.0, 13.0)\ny = 2 * x + 1 + np.array([0.5, -0.4, 0.3, 0.6, -0.5, 0.2, -0.3, 0.4, 0.1, -0.2, 0.5, -0.1])\ndef fit_line(x, y):\n    xm = x.mean()\n    ym = y.mean()\n    slope = ((x - xm) * (y - ym)).sum() / ((x - xm) ** 2).sum()\n    intercept = ym - slope * xm\n    return slope, intercept\ndef mae(y, p):\n    return float(np.abs(p - y).mean())\nfolds = [list(range(0, 4)), list(range(4, 8)), list(range(8, 12))]\nfold_scores = []\nfor my_votes, fold in enumerate(folds, 1):\n    train_idx = [my_ballots for my_ballots in range(len(x)) if my_ballots not in fold]\n    slope, intercept = fit_line(x[train_idx], y[train_idx])\n    score = mae(y[fold], slope * x[fold] + intercept)\n    fold_scores.append(round(score, 2))\n    print(\"fold\", my_votes, \"MAE:\", round(score, 2))\nprint(\"fold average:\", round(float(np.mean(fold_scores)), 2))\nrng = np.random.default_rng(7)\norder = rng.permutation(len(x))\ntrain_idx = order[:9]\ntest_idx = order[9:]\ngaps = {}\nfor degree in [1, 8]:\n    coef = np.polyfit(x[train_idx], y[train_idx], degree)\n    tr = float(np.sqrt(((np.polyval(coef, x[train_idx]) - y[train_idx]) ** 2).mean()))\n    te = float(np.sqrt(((np.polyval(coef, x[test_idx]) - y[test_idx]) ** 2).mean()))\n    gaps[degree] = te - tr\n    print(\"degree\", degree, \"train:\", round(tr, 2), \"test:\", round(te, 2), \"gap:\", round(te - tr, 2))\nprint(\"gap grows with model size:\", gaps[8] > gaps[1])",
      "tip": "The three fold scores are close to one another and the average is printed. At degree 8 the train error is tiny while the test error is large, so the gap grows with model size.",
      "output": "fold 1 MAE: 0.58\nfold 2 MAE: 0.36\nfold 3 MAE: 0.22\nfold average: 0.39\ndegree 1 train: 0.4 test: 0.3 gap: -0.1\ndegree 8 train: 0.0 test: 27.94 gap: 27.94\ngap grows with model size: True"
    },
    "task": "Set {{v:mark}} = {{fn:np.arange}}({{n:1.0}}, {{n:13.0}}) and {{v:grade}} = {{n:2}} * mark + {{n:1}} + {{fn:np.array}}([{{n:0.4}}, {{n:-0.3}}, {{n:0.5}}, {{n:0.2}}, {{n:-0.4}}, {{n:0.3}}, {{n:-0.2}}, {{n:0.5}}, {{n:0.0}}, {{n:-0.3}}, {{n:0.4}}, {{n:-0.2}}]). Write {{fn:fit_line}} and {{fn:mae}}. Score three contiguous folds [{{n:0}}..{{n:3}}], [{{n:4}}..{{n:7}}] and [{{n:8}}..{{n:11}}] with a line trained on the other rows, print {{s:\"fold\"}}, the fold number and {{s:\"mae:\"}}, then print {{s:\"fold average:\"}}. Split with seed {{n:7}}, {{n:9}} train and {{n:3}} test, fit degrees {{n:1}} and {{n:8}}, and print {{s:\"degree\"}}, degree, {{s:\"train:\"}}, {{s:\"test:\"}} and {{s:\"gap:\"}}. Print {{s:\"gap grows with model size:\"}} with whether the degree 8 gap is larger. Output: {{out:fold 1 mae: 0.38\\nfold 2 mae: 0.36\\nfold 3 mae: 0.29\\nfold average: 0.34\\ndegree 1 train: 0.33 test: 0.37 gap: 0.03\\ndegree 8 train: 0.0 test: 29.23 gap: 29.23\\ngap grows with model size: True}}",
    "expected": "fold 1 mae: 0.38\nfold 2 mae: 0.36\nfold 3 mae: 0.29\nfold average: 0.34\ndegree 1 train: 0.33 test: 0.37 gap: 0.03\ndegree 8 train: 0.0 test: 29.23 gap: 29.23\ngap grows with model size: True",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*def\s+fit_line\s*\()(?=[\s\S]*def\s+mae\s*\()(?=[\s\S]*\bmark\s*=\s*np\.arange\s*\()(?=[\s\S]*\bgrade\s*=)(?=[\s\S]*for\s+\w+\s*,\s*fold\s+in\s+enumerate\s*\()(?=[\s\S]*fit_line\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*seed\s*\))(?=[\s\S]*np\.polyfit\s*\()(?=[\s\S]*np\.sqrt\s*\()(?=[\s\S]*gaps\[degree\]\s*=)(?=[\s\S]*gaps\[8\]\s*>\s*gaps\[1\])(?=[\s\S]*print\s*\()/,
      "message": "Score three folds, print the average, then compare train, test and gap at degrees 1 and 8 and print whether the gap grows."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: use the number the job cares about",
    "ref": {
      "title": "recap job metric",
      "text": "At the end, choose the score that matches the job. For fraud alerts, a missed fraud costs more, so recall matters.",
      "code": "for cut in [0.5, 0.8]:\n    print(\"cut:\", cut, \"precision:\", round(float(precision), 2), \"recall:\", round(float(recall), 2))\nprint(\"job metric: recall\")\nprint(\"chosen threshold: 0.5\")",
      "line": "At the end, choose the score that matches the job"
    },
    "lesson": {
      "lead": "Recap the job metric. Compute precision and recall at thresholds 0.5 and 0.8 for a spam model. Then choose the threshold for the job: fraud alerts care about recall.",
      "steps": [
        "Make a 6-row table with actual [\"spam\", \"spam\", \"safe\", \"safe\", \"spam\", \"safe\"] and score [0.95, 0.55, 0.45, 0.6, 0.85, 0.1].",
        "For cut in [0.5, 0.8], make pred = np.where(score >= cut, \"spam\", \"safe\"), count tp, fn and fp for spam, compute precision and recall, and print them for each cut.",
        "Print job metric recall and chosen threshold 0.5 for fraud alerts, where missing fraud costs more, and print the recap line."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmain_check = pd.DataFrame({\n    \"actual\": [\"spam\", \"spam\", \"safe\", \"safe\", \"spam\", \"safe\"],\n    \"score\": [0.95, 0.55, 0.45, 0.6, 0.85, 0.1]\n})\nfor cut in [0.5, 0.8]:\n    pred = np.where(main_check[\"score\"] >= cut, \"spam\", \"safe\")\n    tp = int(((main_check[\"actual\"] == \"spam\") & (pred == \"spam\")).sum())\n    fn = int(((main_check[\"actual\"] == \"spam\") & (pred == \"safe\")).sum())\n    fp = int(((main_check[\"actual\"] == \"safe\") & (pred == \"spam\")).sum())\n    precision = tp / (tp + fp) if tp + fp else 0.0\n    recall = tp / (tp + fn) if tp + fn else 0.0\n    print(\"cut:\", cut, \"precision:\", round(float(precision), 2), \"recall:\", round(float(recall), 2))\nprint(\"job metric: recall\")\nprint(\"chosen threshold: 0.5\")\nprint(\"recap: use the number the job cares about\")",
      "tip": "At 0.5 precision is 0.75 and recall is 1.0. At 0.8 precision is 1.0 and recall is 0.67. Fraud alerts care about recall, so the chosen threshold is 0.5.",
      "output": "cut: 0.5 precision: 0.75 recall: 1.0\ncut: 0.8 precision: 1.0 recall: 0.67\njob metric: recall\nchosen threshold: 0.5\nrecap: use the number the job cares about"
    },
    "task": "Set {{v:actual}} = [{{s:\"spam\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}, {{s:\"safe\"}}, {{s:\"spam\"}}, {{s:\"safe\"}}], {{v:score}} = [{{n:0.95}}, {{n:0.55}}, {{n:0.45}}, {{n:0.6}}, {{n:0.85}}, {{n:0.1}}] and {{v:cuts}} = [{{n:0.5}}, {{n:0.8}}]. For cut in cuts, compute precision and recall for spam with {{fn:np.where}} and print {{s:\"cut:\"}}, cut, {{s:\"precision:\"}} and {{s:\"recall:\"}} rounded to 2 places. For a newsletter filter that must not block wanted mail, print {{s:\"job metric: precision\"}}, {{s:\"chosen threshold: 0.8\"}}, and {{s:\"recap: use the number the job cares about\"}}. Output: {{out:cut: 0.5 precision: 0.75 recall: 1.0\\ncut: 0.8 precision: 1.0 recall: 0.67\\njob metric: precision\\nchosen threshold: 0.8\\nrecap: use the number the job cares about}}",
    "expected": "cut: 0.5 precision: 0.75 recall: 1.0\ncut: 0.8 precision: 1.0 recall: 0.67\njob metric: precision\nchosen threshold: 0.8\nrecap: use the number the job cares about",
    "hint": "Use the named values and the requested split or score logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*\bactual\s*=\s*\[)(?=[\s\S]*\bscore\s*=\s*\[)(?=[\s\S]*\bcuts\s*=\s*\[)(?=[\s\S]*for\s+cut\s+in\s+cuts)(?=[\s\S]*np\.where\s*\()(?=[\s\S]*precision)(?=[\s\S]*recall)(?=[\s\S]*print\s*\()/,
      "message": "Compute precision and recall at both cuts, choose precision and 0.8 for the newsletter job, and print the recap."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "full scoring check and exit report",
    "intro": "Score a model, check it beats the mean, save the report, then measure fraud precision and recall at two cuts.",
    "task": "Make {{v:df}} with {{v:x}} = {{fn:list}}({{fn:range}}({{n:1}}, {{n:9}})) and {{v:y}}[{{n:6.0}}, {{n:9.0}}, {{n:11.0}}, {{n:14.0}}, {{n:17.0}}, {{n:19.0}}, {{n:22.0}}, {{n:25.0}}]. Write {{fn:score_model}}(y_true, y_pred) returning {{n:0.0}}, {{n:0.0}}, {{n:0.0}} when empty, else MAE, RMSE and R2 rounded to {{n:2}}. Split with {{fn:np.random.default_rng}}({{n:5}}) and {{v:n_train}} = {{fn:int}}({{fn:len}}(df) * {{n:0.75}}). Score {{v:pred}} = {{n:3.0}} * x + {{n:3.0}} and the test mean baseline. Define {{fn:check}}(better, worse) raising {{fn:AssertionError}}({{s:\"model loses\"}}) when not lower; call it on model_mae and base_mae. Save {{v:report}} with split and scores to {{s:\"exit.json\"}} with {{fn:json.dump}} and load it. For fraud, with {{v:actual}} = [fraud, fraud, clean, clean, fraud, clean, fraud, clean] and {{v:score}} = [0.9, 0.55, 0.6, 0.2, 0.8, 0.35, 0.4, 0.1], compute precision and recall at cuts {{n:0.5}} and {{n:0.75}}. Print: {{out:test mae: 1.0 test r2: 0.97\\nbaseline mae: 8.0 loaded: true\\ncut 0.5 precision: 0.75 recall: 0.75\\ncut 0.75 precision: 1.0 recall: 0.5}}.",
    "expected": "test mae: 1.0 test r2: 0.97\nbaseline mae: 8.0 loaded: true\ncut 0.5 precision: 0.75 recall: 0.75\ncut 0.75 precision: 1.0 recall: 0.5",
    "require": {
      "re": /(?=[\s\S]*def\s+score_model\s*\(\s*y_true\s*,\s*y_pred\s*\):)(?=[\s\S]*len\(y_true\)\s*==\s*0)(?=[\s\S]*default_rng\(\s*5\s*\))(?=[\s\S]*n_train\s*=\s*int\(len\(df\)\s*\*\s*0\.75\))(?=[\s\S]*baseline[\s\S]*?y\[train_idx\]\.mean\(\))(?=[\s\S]*def\s+check\s*\(\s*better\s*,\s*worse\s*\):)(?=[\s\S]*raise\s+AssertionError)(?=[\s\S]*json\.dump\(report,\s*f\))(?=[\s\S]*json\.load\(f\))(?=[\s\S]*for cut in \[\s*0\.5\s*,\s*0\.75\s*\]:)/,
      "message": "Cover score_model with its empty guard, the seed-5 split, baseline check, JSON round trip and precision/recall at two cuts."
    }
  }
];
