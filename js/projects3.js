// Projects III: six projects using Modules, NumPy, Pandas, charts, statistics, probability and both ML units.
// 24 lessons, a challenge after each of the first five projects, and the exit ticket last.
// Every lesson adds one item to the Projects III reference tab.
// Each project writes its CSV, chart or model file in the same run before reading it.

export const PROJECTS3_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "flats in a CSV",
    "ref": {
      "title": "flats in a CSV",
      "text": "read_csv(). Each row has two features, size and age, and one target, price.",
      "code": "df.to_csv(\"flats.csv\", index=False)\ndf = pd.read_csv(\"flats.csv\")\nprint(df.head())",
      "line": "Read_csv()"
    },
    "lesson": {
      "lead": "Project 1 is a flat price model. Start with a small table of flats: each row has size, age and price. Save the table to a CSV file, then read it back.",
      "steps": [
        "Make a DataFrame with size, age and price.",
        "Write it to flats.csv with to_csv and index=False.",
        "Read flats.csv again with pd.read_csv()."
      ],
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0]\n})\ndf.to_csv(\"flats.csv\", index=False)\ndf = pd.read_csv(\"flats.csv\")\nprint(\"rows:\", len(df))\nprint(\"columns:\", list(df.columns))\nprint(df.head(3))",
      "tip": "The CSV file is plain text. read_csv() turns it back into a table with the same columns.",
      "output": "rows: 14\ncolumns: ['size', 'age', 'price']\n   size   age  price\n0  45.0  12.0   93.0\n1  52.0   8.0  114.0\n2  60.0   5.0  139.5"
    },
    "task": "Set {{v:size}} = [{{n:45.0}}, {{n:60.0}}, {{n:75.0}}], {{v:age}} = [{{n:10.0}}, {{n:5.0}}, {{n:2.0}}] and {{v:price}} = [{{n:94.0}}, {{n:140.0}}, {{n:178.0}}]. Build a table with columns {{s:\"size\"}}, {{s:\"age\"}} and {{s:\"price\"}}, save it to {{s:\"flats_task.csv\"}} with {{fn:df.to_csv}} without the index, read it back with {{fn:pd.read_csv}}, then print the row count, the column list and the first {{n:2}} rows: {{out:rows: 3\\ncolumns: ['size', 'age', 'price']\\nsize age price\\n0 45.0 10.0 94.0\\n1 60.0 5.0 140.0}}.",
    "expected": "rows: 3\ncolumns: ['size', 'age', 'price']\nsize age price\n0 45.0 10.0 94.0\n1 60.0 5.0 140.0",
    "hint": "Set size, age and price, build the DataFrame, save it with to_csv(index=False), read it with read_csv, then print the row count, columns and head(2).",
    "require": {
      "re": /(?=[\s\S]*\bsize\s*=\s*\[)(?=[\s\S]*\bage\s*=\s*\[)(?=[\s\S]*\bprice\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*to_csv\s*\(\s*["']flats_task\.csv["'])(?=[\s\S]*pd\.read_csv\s*\(\s*["']flats_task\.csv["']\s*\))(?=[\s\S]*head\s*\(\s*2\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write the CSV with to_csv(), then read it with read_csv()."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "split and scale",
    "ref": {
      "title": "scale train and test",
      "text": "Fit the mean and spread on the train rows only. Subtract the train mean and divide by the train spread for both train and test.",
      "code": "mean = X_train.mean(axis=0)\nspread = X_train.std(axis=0)\nX_train_s = (X_train - mean) / spread\nX_test_s = (X_test - mean) / spread",
      "line": "Fit the mean and spread on the train rows only"
    },
    "lesson": {
      "lead": "Split the flats into train rows and test rows. Then scale size and age with the train mean and spread, so both features help the line learn.",
      "steps": [
        "Shuffle the row numbers with a seed, then take the first 75 percent for train.",
        "Build X from the two features and y from price.",
        "Subtract X_train's mean and divide by X_train's spread. Use the same mean and spread on test."
      ],
      "code": "import numpy as np\nimport pandas as pd\nminute = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0]\n})\nminute.to_csv(\"flats.csv\", index=False)\nminute = pd.read_csv(\"flats.csv\")\nX = np.column_stack([np.array(minute[\"size\"]), np.array(minute[\"age\"])])\ny = np.array(minute[\"price\"])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(minute))\nn_train = int(len(minute) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\nX_train, y_train = X[train_idx], y[train_idx]\nX_test, y_test = X[test_idx], y[test_idx]\nmean = X_train.mean(axis=0)\nspread = X_train.std(axis=0)\nX_train_s = (X_train - mean) / spread\nX_test_s = (X_test - mean) / spread\nprint(\"train rows:\", len(X_train), \"test rows:\", len(X_test))\nprint(\"train means:\", np.round(mean, 1))\nprint(\"train spreads:\", np.round(spread, 1))",
      "tip": "Use the train mean and spread on the test rows too. That keeps the test rows like new data.",
      "output": "train rows: 10 test rows: 4\ntrain means: [61.6  7.7]\ntrain spreads: [9.8 3.8]"
    },
    "task": "Set {{v:sizes}} = [{{n:45.0}}, {{n:52.0}}, {{n:60.0}}, {{n:68.0}}, {{n:75.0}}, {{n:48.0}}, {{n:55.0}}, {{n:63.0}}, {{n:70.0}}, {{n:78.0}}, {{n:50.0}}, {{n:58.0}}, {{n:66.0}}, {{n:72.0}}], {{v:ages}} = [{{n:12.0}}, {{n:8.0}}, {{n:5.0}}, {{n:9.0}}, {{n:3.0}}, {{n:15.0}}, {{n:6.0}}, {{n:4.0}}, {{n:10.0}}, {{n:2.0}}, {{n:11.0}}, {{n:7.0}}, {{n:13.0}}, {{n:1.0}}], {{v:prices}} = [{{n:93.0}}, {{n:114.0}}, {{n:139.5}}, {{n:147.0}}, {{n:176.0}}, {{n:96.0}}, {{n:124.5}}, {{n:148.0}}, {{n:150.0}}, {{n:181.5}}, {{n:106.5}}, {{n:129.0}}, {{n:138.0}}, {{n:172.0}}], {{v:seed}} = {{n:7}} and {{v:train_share}} = {{n:0.75}}. Save the table to {{s:\"flats.csv\"}} and read it back. Build {{v:X}} from size and age and {{v:y}} from price. Shuffle with {{fn:np.random.default_rng}} and split, then scale both sets with the training mean {{v:mean}} and spread {{v:spread}}. Print the train and test row counts and the training means and spreads rounded to {{n:1}} place: {{out:train rows: 10 test rows: 4\\ntrain means: [61.6 7.7]\\ntrain spreads: [9.8 3.8]}}.",
    "expected": "train rows: 10 test rows: 4\ntrain means: [61.6 7.7]\ntrain spreads: [9.8 3.8]",
    "hint": "Set the flat arrays, seed and share, save and read flats.csv, build X and y, split with rng.permutation, scale with the train mean and std along axis 0, then print counts and rounded means and spreads.",
    "require": {
      "re": /(?=[\s\S]*\bsizes\s*=\s*\[)(?=[\s\S]*\bages\s*=\s*\[)(?=[\s\S]*\bprices\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_share\s*=\s*\d)(?=[\s\S]*to_csv\s*\(\s*["']flats\.csv["'])(?=[\s\S]*pd\.read_csv\s*\(\s*["']flats\.csv["']\s*\))(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*int\s*\([^\n]*train_share)(?=[\s\S]*\.mean\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*\.std\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Get the mean and spread from X_train along axis=0."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "fit the two-feature line",
    "ref": {
      "title": "fit a two-feature line",
      "text": "Start with two weights and a bias at 0. Repeat: preds = X @ w + b, miss = preds - y, then move w and b by a small learning rate against the gradient.",
      "code": "preds = X_train_s @ w + b\nmiss = preds - y_train\nw = w - lr * (2 / len(y_train)) * (X_train_s.T @ miss)\nb = b - lr * 2 * miss.mean()",
      "line": "Start with two weights and a bias at 0"
    },
    "lesson": {
      "lead": "Now fit the line. Start with weights at 0 and take 400 small steps. Then score the fitted line on the test flats with mean squared error.",
      "steps": [
        "Split and scale the flats as in lesson 2.",
        "Loop 400 times, updating w and b with the gradient.",
        "Predict the test rows and take the mean of squared misses."
      ],
      "code": "import numpy as np\nimport pandas as pd\nstatement = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0]\n})\nstatement.to_csv(\"flats.csv\", index=False)\nstatement = pd.read_csv(\"flats.csv\")\nX = np.column_stack([np.array(statement[\"size\"]), np.array(statement[\"age\"])])\ny = np.array(statement[\"price\"])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(statement))\nn_train = int(len(statement) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\nX_train, y_train = X[train_idx], y[train_idx]\nX_test, y_test = X[test_idx], y[test_idx]\nmean = X_train.mean(axis=0)\nspread = X_train.std(axis=0)\nX_train_s = (X_train - mean) / spread\nX_test_s = (X_test - mean) / spread\nw = np.zeros(2)\nb = 0.0\nlr = 0.1\nfor _ in range(400):\n    preds = X_train_s @ w + b\n    miss = preds - y_train\n    w = w - lr * (2 / len(y_train)) * (X_train_s.T @ miss)\n    b = b - lr * 2 * miss.mean()\ntest_preds = X_test_s @ w + b\ntest_error = ((test_preds - y_test) ** 2).mean()\nprint(\"weights:\", np.round(w, 2))\nprint(\"bias:\", round(b, 2))\nprint(\"test error:\", round(test_error, 2))",
      "tip": "The test rows were not used in the updates. The test error shows how the line works on new flats.",
      "output": "weights: [21.57 -7.09]\nbias: 136.9\ntest error: 3.06"
    },
    "task": "Use the same {{n:14}} flat arrays {{v:sizes}}, {{v:ages}} and {{v:prices}}, {{v:seed}} = {{n:7}}, {{v:train_share}} = {{n:0.75}}, {{v:steps}} = {{n:400}} and {{v:lr}} = {{n:0.1}} from the scaling lesson. Start with weights {{v:w}} = {{fn:np.zeros}} of length {{n:2}} and bias {{v:b}} = {{n:0.0}}. Run {{v:steps}} gradient-descent steps using predictions {{v:preds}} and errors {{v:miss}}. Score the test rows with the scaling and print the weights, bias and test error, rounded to {{n:2}} places except bias to {{n:1}}: {{out:weights: [21.57 -7.09]\\nbias: 136.9\\ntest error: 3.06}}.",
    "expected": "weights: [21.57 -7.09]\nbias: 136.9\ntest error: 3.06",
    "hint": "Set the flat arrays, seed, share, steps and lr, save and read flats.csv, split and scale, then run the gradient loop with @, X_train_s.T @ miss and mean, and print weights, bias and test error.",
    "require": {
      "re": /(?=[\s\S]*\bsizes\s*=\s*\[)(?=[\s\S]*\bages\s*=\s*\[)(?=[\s\S]*\bprices\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_share\s*=\s*\d)(?=[\s\S]*\bsteps\s*=\s*\d)(?=[\s\S]*\blr\s*=\s*\d)(?=[\s\S]*np\.zeros\s*\(\s*2\s*\))(?=[\s\S]*@\s*w\s*\+\s*b)(?=[\s\S]*X_train_s\.T\s*@\s*miss)(?=[\s\S]*\bmean\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Predict with matrix multiplication and w, then report test_error."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "predict a new flat",
    "ref": {
      "title": "predict a new flat",
      "text": "Put the new flat's size and age in one row. Scale that row with the train mean and spread, then compute row @ w + b.",
      "code": "new_row = np.array([[62.0, 6.0]])\nnew_s = (new_row - mean) / spread\npred_price = float((new_s @ w + b)[0])",
      "line": "Put the new flat's size and age in one row"
    },
    "lesson": {
      "lead": "Finish the flat price model. Fit the line, report the test error, then predict the price of a new flat with size 62 and age 6.",
      "steps": [
        "Read the CSV, split with seed 7, scale, and fit for 400 steps.",
        "Scale the new flat with the train mean and spread.",
        "Predict its price with new_s @ w + b and print the report."
      ],
      "code": "import numpy as np\nimport pandas as pd\nledger = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0]\n})\nledger.to_csv(\"flats.csv\", index=False)\nledger = pd.read_csv(\"flats.csv\")\nX = np.column_stack([np.array(ledger[\"size\"]), np.array(ledger[\"age\"])])\nroster = np.array(ledger[\"price\"])\nrng = np.random.default_rng(7)\norder = rng.permutation(len(ledger))\nn_train = int(len(ledger) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\nX_train, y_train = X[train_idx], roster[train_idx]\nX_test, y_test = X[test_idx], roster[test_idx]\nmean = X_train.mean(axis=0)\nspread = X_train.std(axis=0)\nX_train_s = (X_train - mean) / spread\nX_test_s = (X_test - mean) / spread\nw = np.zeros(2)\nb = 0.0\nlr = 0.1\nfor _ in range(400):\n    preds = X_train_s @ w + b\n    miss = preds - y_train\n    w = w - lr * (2 / len(y_train)) * (X_train_s.T @ miss)\n    b = b - lr * 2 * miss.mean()\ntest_preds = X_test_s @ w + b\ntest_error = ((test_preds - y_test) ** 2).mean()\nnew_row = np.array([[62.0, 6.0]])\nnew_s = (new_row - mean) / spread\npred_price = float((new_s @ w + b)[0])\nprint(\"test error:\", round(test_error, 2))\nprint(\"new flat size 62, age 6\")\nprint(\"predicted price:\", round(pred_price, 1))",
      "tip": "Scale the new flat exactly as you scaled the train flats. Then the fitted weights mean the same thing.",
      "output": "test error: 3.06\nnew flat size 62, age 6\npredicted price: 140.9"
    },
    "task": "Use the same flat arrays {{v:sizes}}, {{v:ages}}, {{v:prices}}, {{v:seed}} = {{n:7}}, {{v:train_share}} = {{n:0.75}}, {{v:steps}} = {{n:400}} and {{v:lr}} = {{n:0.1}}. Fit the line as in the previous lesson, then scale the new flat {{v:new_size}} = {{n:65.0}} and {{v:new_age}} = {{n:4.0}} with the training mean and spread. Predict its price with the scaled row, {{v:w}} and {{v:b}}. Print the test error, the new flat line and its predicted price rounded to {{n:1}} place: {{out:test error: 3.06\\nnew flat size 65, age 4\\npredicted price: 151.2}}.",
    "expected": "test error: 3.06\nnew flat size 65, age 4\npredicted price: 151.2",
    "hint": "Set the flat arrays, seed, share, steps, lr, new_size and new_age, fit the line, scale the new row with the train mean and spread, predict with new_s @ w + b, then print the three lines.",
    "require": {
      "re": /(?=[\s\S]*\bsizes\s*=\s*\[)(?=[\s\S]*\bages\s*=\s*\[)(?=[\s\S]*\bprices\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_share\s*=\s*\d)(?=[\s\S]*\bsteps\s*=\s*\d)(?=[\s\S]*\blr\s*=\s*\d)(?=[\s\S]*\bnew_size\s*=\s*\d)(?=[\s\S]*\bnew_age\s*=\s*\d)(?=[\s\S]*X_train_s\.T\s*@\s*miss)(?=[\s\S]*new_s\s*@\s*w\s*\+\s*b)(?=[\s\S]*print\s*\()/,
      "message": "Scale the new row with the train mean and spread, then predict with new_s @ w + b."
    }
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "two loft prices from one fit",
    "intro": "Pick your own loft table, split it, train a line and predict prices for two new lofts.",
    "task": "Set {{v:sizes}} = [{{n:45.0}}, {{n:60.0}}, {{n:75.0}}, {{n:90.0}}, {{n:105.0}}, {{n:120.0}}], {{v:ages}} = [{{n:12.0}}, {{n:9.0}}, {{n:6.0}}, {{n:4.0}}, {{n:2.0}}, {{n:1.0}}], {{v:prices}} = [{{n:95.0}}, {{n:135.0}}, {{n:178.0}}, {{n:220.0}}, {{n:260.0}}, {{n:305.0}}], {{v:seed}} = {{n:5}}, {{v:train_share}} = {{n:0.75}}, {{v:steps}} = {{n:600}}, {{v:lr}} = {{n:0.01}}, {{v:new_rows}} = [[{{n:65.0}}, {{n:4.0}}], [{{n:85.0}}, {{n:3.0}}]] and {{v:filename}} = {{s:\"lofts.csv\"}}. Build {{v:df}} with columns {{s:\"size\"}}, {{s:\"age\"}} and {{s:\"price\"}}, save it to {{v:filename}} without the index, read it back, split with {{fn:rng.permutation}}, scale with the training mean and spread, and run gradient descent with {{s:\"@\"}} and {{fn:X_train_s.T}}. Predict the two new lofts and print the train and test row counts, final weights, bias, test error and both predicted prices: {{out:train rows: 4 test rows: 2\\nweights: [24.46, -22.2]\\nbias: 198.2\\ntest error: 165.4\\npredicted prices: [183.5, 221.2]}}.",
    "expected": "train rows: 4 test rows: 2\nweights: [24.46, -22.2]\nbias: 198.2\ntest error: 165.4\npredicted prices: [183.5, 221.2]",
    "require": {
      "re": /(?=[\s\S]*\bsizes\s*=\s*\[)(?=[\s\S]*\bages\s*=\s*\[)(?=[\s\S]*\bprices\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btrain_share\s*=\s*\d)(?=[\s\S]*\bsteps\s*=\s*\d)(?=[\s\S]*\blr\s*=\s*\d)(?=[\s\S]*\bnew_rows\s*=\s*\[)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*to_csv\s*\(\s*filename)(?=[\s\S]*pd\.read_csv\s*\(\s*filename\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*@\s*w\s*\+\s*b)(?=[\s\S]*X_train_s\.T\s*@\s*miss)(?=[\s\S]*print\s*\()/,
      "message": "Write and read the CSV, run gradient descent with @, and predict your two new lofts."
    },
    "hint": "Set the loft arrays, seed, share, steps, lr, new rows and filename, save and read the CSV, split and scale, run the gradient loop with @ key and X_train_s.T, predict the new rows and print the five lines."
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "messages as word counts",
    "ref": {
      "title": "messages and word counts",
      "text": "A message table has one row per message. Two columns hold word counts, such as win and meeting, and a label column says spam or ok.",
      "code": "register = pd.DataFrame({\"message\": [...], \"win\": [...], \"meeting\": [...], \"label\": [...]})\nprint(register[\"label\"].value_counts())",
      "line": "A message table has one row per message"
    },
    "lesson": {
      "lead": "Project 2 is a word-score classifier for short messages. Begin with a Pandas table of messages, their word counts and their labels.",
      "steps": [
        "List each short message with its count of win and meeting.",
        "Add the correct label: spam or ok.",
        "Print the table and count each label with value_counts()."
      ],
      "code": "import numpy as np\nimport pandas as pd\nlogbook = pd.DataFrame({\n    \"message\": [\"win win win\", \"win win\", \"win win win win meeting\", \"win win win meeting\", \"meeting meeting\", \"win meeting meeting\", \"meeting\", \"win meeting meeting meeting\", \"win win win win\", \"win meeting\", \"meeting meeting meeting\", \"win meeting meeting\"],\n    \"win\": [3, 2, 4, 3, 0, 1, 0, 1, 4, 1, 0, 1],\n    \"meeting\": [0, 0, 1, 1, 2, 2, 1, 3, 0, 1, 3, 2],\n    \"label\": [\"spam\", \"spam\", \"spam\", \"spam\", \"ok\", \"ok\", \"ok\", \"ok\", \"spam\", \"ok\", \"ok\", \"ok\"]\n})\nprint(logbook[[\"message\", \"win\", \"meeting\", \"label\"]])\nprint(logbook[\"label\"].value_counts())",
      "tip": "Each row is one message. The two count columns are the features, and the label is what we want to predict.",
      "output": "                        message  win  meeting label\n0                   win win win    3        0  spam\n1                       win win    2        0  spam\n2       win win win win meeting    4        1  spam\n3           win win win meeting    3        1  spam\n4               meeting meeting    0        2    ok\n5           win meeting meeting    1        2    ok\n6                       meeting    0        1    ok\n7   win meeting meeting meeting    1        3    ok\n8               win win win win    4        0  spam\n9                   win meeting    1        1    ok\n10      meeting meeting meeting    0        3    ok\n11          win meeting meeting    1        2    ok\nlabel\nok      7\nspam    5\nName: count, dtype: int64"
    },
    "task": "Set {{v:messages}} = [{{s:\"win win win\"}}, {{s:\"win win\"}}, {{s:\"meeting meeting\"}}, {{s:\"meeting\"}}], {{v:wins}} = [{{n:3}}, {{n:2}}, {{n:0}}, {{n:0}}], {{v:meetings}} = [{{n:0}}, {{n:0}}, {{n:2}}, {{n:1}}] and {{v:labels}} = [{{s:\"spam\"}}, {{s:\"spam\"}}, {{s:\"ok\"}}, {{s:\"ok\"}}]. Build the table with columns {{s:\"message\"}}, {{s:\"win\"}}, {{s:\"meeting\"}} and {{s:\"label\"}}. Print the table and the counts of {{s:\"label\"}} with {{fn:value_counts}}: {{out:message win meeting label\\n0 win win win 3 0 spam\\n1 win win 2 0 spam\\n2 meeting meeting 0 2 ok\\n3 meeting 0 1 ok\\nlabel\\nspam 2\\nok 2\\nname: count, dtype: int64}}.",
    "expected": "message win meeting label\n0 win win win 3 0 spam\n1 win win 2 0 spam\n2 meeting meeting 0 2 ok\n3 meeting 0 1 ok\nlabel\nspam 2\nok 2\nname: count, dtype: int64",
    "hint": "Set messages, wins, meetings and labels, build the DataFrame with those four columns, print it, then print value_counts on the label column.",
    "require": {
      "re": /(?=[\s\S]*\bmessages\s*=\s*\[)(?=[\s\S]*\bwins\s*=\s*\[)(?=[\s\S]*\bmeetings\s*=\s*\[)(?=[\s\S]*\blabels\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*value_counts\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Build the table with pd.DataFrame() and count labels with value_counts()."
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "learn word weights",
    "ref": {
      "title": "learn word weights",
      "text": "Use the first 8 messages as train rows. Find the mean count of each word for spam and for ok.",
      "code": "spam_means = train[train[\"label\"] == \"spam\"][[\"win\", \"meeting\"]].mean()\nok_means = train[train[\"label\"] == \"ok\"][[\"win\", \"meeting\"]].mean()\nweights = np.array(spam_means - ok_means)",
      "line": "Use the first 8 messages as train rows"
    },
    "lesson": {
      "lead": "Learn from the first 8 messages only. Compare the average word counts for spam and for ok. A word that is more common in spam gets a positive weight.",
      "steps": [
        "Split the table: first 8 rows are train, last 4 rows are new test messages.",
        "Take the mean counts for spam rows and for ok rows.",
        "Subtract the ok means from the spam means to get weights."
      ],
      "code": "import numpy as np\nimport pandas as pd\njournal = pd.DataFrame({\n    \"message\": [\"win win win\", \"win win\", \"win win win win meeting\", \"win win win meeting\", \"meeting meeting\", \"win meeting meeting\", \"meeting\", \"win meeting meeting meeting\", \"win win win win\", \"win meeting\", \"meeting meeting meeting\", \"win meeting meeting\"],\n    \"win\": [3, 2, 4, 3, 0, 1, 0, 1, 4, 1, 0, 1],\n    \"meeting\": [0, 0, 1, 1, 2, 2, 1, 3, 0, 1, 3, 2],\n    \"label\": [\"spam\", \"spam\", \"spam\", \"spam\", \"ok\", \"ok\", \"ok\", \"ok\", \"spam\", \"ok\", \"ok\", \"ok\"]\n})\ntrain = journal.iloc[:8]\ntest = journal.iloc[8:]\nspam_means = train[train[\"label\"] == \"spam\"][[\"win\", \"meeting\"]].mean()\nok_means = train[train[\"label\"] == \"ok\"][[\"win\", \"meeting\"]].mean()\nweights = np.array(spam_means - ok_means)\nX_test = np.column_stack([np.array(test[\"win\"]), np.array(test[\"meeting\"])])\nscores = X_test @ weights\npreds = np.where(scores > 0, \"spam\", \"ok\")\ny_test = np.array(test[\"label\"])\nprint(\"weights:\", np.round(weights, 2))",
      "tip": "The last 4 messages are not used to learn the weights. Keep them for the accuracy check.",
      "output": "weights: [ 2.5 -1.5]"
    },
    "task": "Set {{v:messages}}, {{v:wins}}, {{v:meetings}} and {{v:labels}} to the twelve demo rows, and set {{v:train_rows}} = {{n:8}}. Set {{v:train}} to the first {{v:train_rows}} rows and {{v:test}} to the rest. Compute {{v:spam_means}} and {{v:ok_means}} for {{s:\"win\"}} and {{s:\"meeting\"}} with {{fn:mean}}, set {{v:weights}} to the spam means minus the ok means with {{fn:np.array}}, and print the weights: {{out:weights: [ 2.5 -1.5]}}.",
    "expected": "weights: [ 2.5 -1.5]",
    "hint": "Set the message rows and train_rows, build the table, take the mean counts for spam and ok on the training rows, subtract to get weights, then print weights.",
    "require": {
      "re": /(?=[\s\S]*\bmessages\s*=\s*\[)(?=[\s\S]*\bwins\s*=\s*\[)(?=[\s\S]*\bmeetings\s*=\s*\[)(?=[\s\S]*\blabels\s*=\s*\[)(?=[\s\S]*\btrain_rows\s*=\s*\d)(?=[\s\S]*\.iloc\s*\[\s*:\s*train_rows\s*\])(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*np\.array\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Take the mean counts for each label, then subtract to get weights."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "score and pick a label",
    "ref": {
      "title": "score and pick a label",
      "text": "For each test message, score = win * w_win + meeting * w_meeting. That is X_test @ weights.",
      "code": "scores = X_test @ weights\npreds = np.where(scores > 0, \"spam\", \"ok\")",
      "line": "For each test message, score = win * w_win + meeting * w_meeting"
    },
    "lesson": {
      "lead": "Score the 4 test messages with the learned weights. A positive score calls the message spam; a score of 0 or less calls it ok.",
      "steps": [
        "Build X_test from the test win and meeting counts.",
        "Compute scores = X_test @ weights.",
        "Pick a label for each score with np.where(scores > 0, \"spam\", \"ok\")."
      ],
      "code": "import numpy as np\nimport pandas as pd\nfolio = pd.DataFrame({\n    \"message\": [\"win win win\", \"win win\", \"win win win win meeting\", \"win win win meeting\", \"meeting meeting\", \"win meeting meeting\", \"meeting\", \"win meeting meeting meeting\", \"win win win win\", \"win meeting\", \"meeting meeting meeting\", \"win meeting meeting\"],\n    \"win\": [3, 2, 4, 3, 0, 1, 0, 1, 4, 1, 0, 1],\n    \"meeting\": [0, 0, 1, 1, 2, 2, 1, 3, 0, 1, 3, 2],\n    \"label\": [\"spam\", \"spam\", \"spam\", \"spam\", \"ok\", \"ok\", \"ok\", \"ok\", \"spam\", \"ok\", \"ok\", \"ok\"]\n})\ntrain = folio.iloc[:8]\ntest = folio.iloc[8:]\nspam_means = train[train[\"label\"] == \"spam\"][[\"win\", \"meeting\"]].mean()\nok_means = train[train[\"label\"] == \"ok\"][[\"win\", \"meeting\"]].mean()\nweights = np.array(spam_means - ok_means)\nX_test = np.column_stack([np.array(test[\"win\"]), np.array(test[\"meeting\"])])\nscores = X_test @ weights\npreds = np.where(scores > 0, \"spam\", \"ok\")\ny_test = np.array(test[\"label\"])\nprint(\"scores:\", np.round(scores, 2))\nprint(\"predictions:\", preds)\nprint(\"actual:     \", y_test)",
      "tip": "The score is one number per message. Zero is the dividing line between the two labels.",
      "output": "scores: [10.   1.  -4.5 -0.5]\npredictions: ['spam' 'spam' 'ok' 'ok']\nactual:      ['spam' 'ok' 'ok' 'ok']"
    },
    "task": "Use the same {{v:messages}}, {{v:wins}}, {{v:meetings}}, {{v:labels}} and {{v:train_rows}} = {{n:8}}. Compute the word weights as in the previous lesson, build {{v:X_test}} from {{s:\"win\"}} and {{s:\"meeting\"}}, score the test rows with {{v:X_test}} multiplied by {{v:weights}}, and choose labels with {{fn:np.where}} so a score above {{n:0}} is {{s:\"spam\"}} and anything else is {{s:\"ok\"}}. Print the scores, predictions and actual labels: {{out:scores: [10. 1. -4.5 -0.5]\\npredictions: ['spam' 'spam' 'ok' 'ok']\\nactual: ['spam' 'ok' 'ok' 'ok']}}.",
    "expected": "scores: [10. 1. -4.5 -0.5]\npredictions: ['spam' 'spam' 'ok' 'ok']\nactual: ['spam' 'ok' 'ok' 'ok']",
    "hint": "Set the message rows and train_rows, fit the mean weights, build X_test, score with @ weights, pick labels with np.where(scores > 0, spam, ok), then print scores, predictions and actual.",
    "require": {
      "re": /(?=[\s\S]*\bmessages\s*=\s*\[)(?=[\s\S]*\bwins\s*=\s*\[)(?=[\s\S]*\bmeetings\s*=\s*\[)(?=[\s\S]*\blabels\s*=\s*\[)(?=[\s\S]*\btrain_rows\s*=\s*\d)(?=[\s\S]*@\s*weights)(?=[\s\S]*np\.where\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Score the test rows with matrix multiplication and weights, and pick labels with np.where()."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "right on new messages",
    "ref": {
      "title": "right on new messages",
      "text": "Count how many test predictions match the real labels. Accuracy is right divided by the number of test messages.",
      "code": "right = int((preds == y_test).sum())\naccuracy = right / len(y_test)",
      "line": "Count how many test predictions match the real labels"
    },
    "lesson": {
      "lead": "Now check the classifier on messages it did not learn from. Count the right predictions, print the accuracy, and classify one brand-new message.",
      "steps": [
        "Fit on the first 8 rows and predict the last 4 rows.",
        "Count matches with (preds == y_test).sum().",
        "Score a new message with counts [2, 0] and print its label."
      ],
      "code": "import numpy as np\nimport pandas as pd\ndocket = pd.DataFrame({\n    \"message\": [\"win win win\", \"win win\", \"win win win win meeting\", \"win win win meeting\", \"meeting meeting\", \"win meeting meeting\", \"meeting\", \"win meeting meeting meeting\", \"win win win win\", \"win meeting\", \"meeting meeting meeting\", \"win meeting meeting\"],\n    \"win\": [3, 2, 4, 3, 0, 1, 0, 1, 4, 1, 0, 1],\n    \"meeting\": [0, 0, 1, 1, 2, 2, 1, 3, 0, 1, 3, 2],\n    \"label\": [\"spam\", \"spam\", \"spam\", \"spam\", \"ok\", \"ok\", \"ok\", \"ok\", \"spam\", \"ok\", \"ok\", \"ok\"]\n})\ntrain = docket.iloc[:8]\ntest = docket.iloc[8:]\nspam_means = train[train[\"label\"] == \"spam\"][[\"win\", \"meeting\"]].mean()\nok_means = train[train[\"label\"] == \"ok\"][[\"win\", \"meeting\"]].mean()\nweights = np.array(spam_means - ok_means)\nX_test = np.column_stack([np.array(test[\"win\"]), np.array(test[\"meeting\"])])\nscores = X_test @ weights\npreds = np.where(scores > 0, \"spam\", \"ok\")\ny_test = np.array(test[\"label\"])\nright = int((preds == y_test).sum())\naccuracy = right / len(y_test)\nnew_counts = np.array([[2.0, 0.0]])\nnew_score = float((new_counts @ weights)[0])\nnew_pred = \"ok\"\nif new_score > 0:\n    new_pred = \"spam\"\nprint(\"right:\", right, \"of\", len(y_test))\nprint(\"accuracy:\", round(accuracy, 2))\nprint(\"new message label:\", new_pred)",
      "tip": "Accuracy is only measured on rows the model did not learn from. The new message is also unseen.",
      "output": "right: 3 of 4\naccuracy: 0.75\nnew message label: spam"
    },
    "task": "Use the same {{v:messages}}, {{v:wins}}, {{v:meetings}}, {{v:labels}} and {{v:train_rows}} = {{n:8}}. Fit the word weights, predict the test rows, count correct answers with {{fn:sum}}, and compute accuracy. Score a new message with {{v:new_win}} = {{n:1.0}} and {{v:new_meeting}} = {{n:3.0}}, choosing {{s:\"spam\"}} when its score is above {{n:0}} and {{s:\"ok\"}} otherwise. Print the right count out of the test row count, the accuracy and the new message label: {{out:right: 3 of 4\\naccuracy: 0.75\\nnew message label: ok}}.",
    "expected": "right: 3 of 4\naccuracy: 0.75\nnew message label: ok",
    "hint": "Set the message rows, train_rows, new_win and new_meeting, fit the weights, predict test labels with np.where, count matches with .sum(), score the new row with @ weights, then print the three lines.",
    "require": {
      "re": /(?=[\s\S]*\bmessages\s*=\s*\[)(?=[\s\S]*\bwins\s*=\s*\[)(?=[\s\S]*\bmeetings\s*=\s*\[)(?=[\s\S]*\blabels\s*=\s*\[)(?=[\s\S]*\btrain_rows\s*=\s*\d)(?=[\s\S]*\bnew_win\s*=\s*\d)(?=[\s\S]*\bnew_meeting\s*=\s*\d)(?=[\s\S]*@\s*weights)(?=[\s\S]*sum\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Count matches with .sum(), divide by the test count, and label the new message with np.where()."
    }
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "promo or inbox on new counts",
    "intro": "Pick your own messages table, learn label means and classify two new messages you choose.",
    "task": "Set {{v:sale}} = [{{n:5}}, {{n:4}}, {{n:6}}, {{n:5}}, {{n:4}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:1}}, {{n:0}}], {{v:meeting}} = [{{n:0}}, {{n:1}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:4}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:5}}], {{v:labels}} = [{{s:\"promo\"}}, {{s:\"promo\"}}, {{s:\"promo\"}}, {{s:\"promo\"}}, {{s:\"promo\"}}, {{s:\"inbox\"}}, {{s:\"inbox\"}}, {{s:\"inbox\"}}, {{s:\"inbox\"}}, {{s:\"inbox\"}}], {{v:train_rows}} = {{n:7}} and {{v:new_rows}} = [[{{n:3.0}}, {{n:0.0}}], [{{n:1.0}}, {{n:2.0}}]]. Build {{v:df}} with columns {{s:\"sale\"}}, {{s:\"meeting\"}} and {{s:\"label\"}}, use the first {{v:train_rows}} rows for training and the rest for testing. Learn weights from the mean counts for {{s:\"promo\"}} and {{s:\"inbox\"}}, score the test rows with {{s:\"@\"}} and {{v:weights}}, and choose {{s:\"promo\"}} above {{n:0}}, otherwise {{s:\"inbox\"}}. Count right answers and accuracy, classify {{v:new_rows}}, and print the weights, right count and test count, accuracy and both labels: {{out:weights: [3.8, -3.1]\\nright: 3 of 3\\naccuracy: 1.0\\nnew labels: ['promo', 'inbox']}}.",
    "expected": "weights: [3.8, -3.1]\nright: 3 of 3\naccuracy: 1.0\nnew labels: ['promo', 'inbox']",
    "require": {
      "re": /(?=[\s\S]*\bsale\s*=\s*\[)(?=[\s\S]*\bmeeting\s*=\s*\[)(?=[\s\S]*\blabels\s*=\s*\[)(?=[\s\S]*\btrain_rows\s*=\s*\d)(?=[\s\S]*\bnew_rows\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.iloc\s*\[\s*:\s*train_rows\s*\])(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*@\s*weights)(?=[\s\S]*np\.where\s*\()(?=[\s\S]*sum\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use the first train_rows as train, score with @ weights, and pick labels with np.where()."
    },
    "hint": "Set sale, meeting, labels, train_rows and new_rows, build the table, take label means on the training rows, subtract to get weights, score test and new rows with @ weights and np.where, then print the four lines."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "flowers on the clue board",
    "ref": {
      "title": "a flower table",
      "text": "A flower table has one row per flower: two measurements and one species label. Use a DataFrame and value_counts() to check the label counts.",
      "code": "ticket = pd.DataFrame({\"species\": [...], \"petal_length\": [...], \"petal_width\": [...]})\nprint(ticket[\"species\"].value_counts())",
      "line": "A flower table has one row per flower: two measurements and one species label"
    },
    "lesson": {
      "lead": "Project 3 is Flower Detective, a kNN guessing game. Start with the clue board: a small table of flowers with petal length, petal width and species.",
      "steps": [
        "Make a DataFrame with species, petal_length and petal_width.",
        "Print the table so you can see the flower clues.",
        "Count each species with value_counts()."
      ],
      "code": "import numpy as np\nimport pandas as pd\nvoucher = pd.DataFrame({\n    \"species\": [\"daisy\", \"daisy\", \"daisy\", \"daisy\", \"rose\", \"rose\", \"rose\", \"rose\", \"tulip\", \"tulip\", \"tulip\", \"tulip\"],\n    \"petal_length\": [1.2, 1.4, 1.1, 1.3, 3.8, 4.0, 3.6, 4.2, 5.8, 6.0, 5.5, 6.2],\n    \"petal_width\": [0.2, 0.3, 0.2, 0.25, 1.1, 1.3, 1.0, 1.2, 2.0, 2.2, 1.8, 2.1]\n})\nprint(voucher)\nprint(voucher[\"species\"].value_counts())",
      "tip": "There are 4 rows for each species. The two measurements are the features; the species is the label.",
      "output": "   species  petal_length  petal_width\n0    daisy           1.2         0.20\n1    daisy           1.4         0.30\n2    daisy           1.1         0.20\n3    daisy           1.3         0.25\n4     rose           3.8         1.10\n5     rose           4.0         1.30\n6     rose           3.6         1.00\n7     rose           4.2         1.20\n8    tulip           5.8         2.00\n9    tulip           6.0         2.20\n10   tulip           5.5         1.80\n11   tulip           6.2         2.10\nspecies\ndaisy    4\nrose     4\ntulip    4\nName: count, dtype: int64"
    },
    "task": "Set {{v:species}} = [{{s:\"daisy\"}}, {{s:\"rose\"}}, {{s:\"tulip\"}}], {{v:petal_length}} = [{{n:1.4}}, {{n:4.0}}, {{n:6.0}}] and {{v:petal_width}} = [{{n:0.3}}, {{n:1.2}}, {{n:2.1}}]. Build the flower table with columns {{s:\"species\"}}, {{s:\"petal_length\"}} and {{s:\"petal_width\"}}. Print the table and the counts of {{s:\"species\"}} with {{fn:value_counts}}: {{out:species petal length petal width\\n0 daisy 1.4 0.3\\n1 rose 4.0 1.2\\n2 tulip 6.0 2.1\\nspecies\\ndaisy 1\\nrose 1\\ntulip 1\\nname: count, dtype: int64}}.",
    "expected": "species petal_length petal_width\n0 daisy 1.4 0.3\n1 rose 4.0 1.2\n2 tulip 6.0 2.1\nspecies\ndaisy 1\nrose 1\ntulip 1\nname: count, dtype: int64",
    "hint": "Set species, petal_length and petal_width, build the DataFrame with those three columns, print it, then print value_counts on species.",
    "require": {
      "re": /(?=[\s\S]*\bspecies\s*=\s*\[)(?=[\s\S]*\bpetal_length\s*=\s*\[)(?=[\s\S]*\bpetal_width\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*value_counts\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Build the table with pd.DataFrame() and count species with value_counts()."
    }
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "three neighbours vote",
    "ref": {
      "title": "k=3 vote on new flowers",
      "text": "Measure the distance from a new flower to every train flower. Take the 3 closest with argsort.",
      "code": "distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\nnearest = np.argsort(distances, axis=1)[:, :k]\nvotes = y_train[nearest]",
      "line": "Measure the distance from a new flower to every train flower"
    },
    "lesson": {
      "lead": "Flower Detective asks three neighbour flowers to vote. Use the 9 train flowers to predict the 3 test flowers and see the vote work.",
      "steps": [
        "Put the first 3 flowers of each species in train; the last flower of each species goes in test.",
        "Write knn_predict: distances, argsort, take 3, then count the 3 labels.",
        "Predict the 3 test flowers and compare with the real labels."
      ],
      "code": "import numpy as np\nimport pandas as pd\nparcel = pd.DataFrame({\n    \"species\": [\"daisy\", \"daisy\", \"daisy\", \"daisy\", \"rose\", \"rose\", \"rose\", \"rose\", \"tulip\", \"tulip\", \"tulip\", \"tulip\"],\n    \"petal_length\": [1.2, 1.4, 1.1, 1.3, 3.8, 4.0, 3.6, 4.2, 5.8, 6.0, 5.5, 6.2],\n    \"petal_width\": [0.2, 0.3, 0.2, 0.25, 1.1, 1.3, 1.0, 1.2, 2.0, 2.2, 1.8, 2.1]\n})\nX = np.column_stack([np.array(parcel[\"petal_length\"]), np.array(parcel[\"petal_width\"])])\nshipment = np.array(parcel[\"species\"])\ntrain_idx = [0, 1, 2, 4, 5, 6, 8, 9, 10]\ntest_idx = [3, 7, 11]\nX_train, y_train = X[train_idx], shipment[train_idx]\nX_test, y_test = X[test_idx], shipment[test_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    labels = []\n    for batch in votes:\n        bundle, crate = np.unique(batch, return_counts=True)\n        labels.append(bundle[np.argmax(crate)])\n    return np.array(labels)\npreds = knn_predict(X_train, y_train, X_test, 3)\nprint(\"predictions:\", preds)\nprint(\"actual:     \", y_test)",
      "tip": "k = 3 means three neighbours vote. The label that appears most often among those three wins.",
      "output": "predictions: ['daisy' 'rose' 'tulip']\nactual:      ['daisy' 'rose' 'tulip']"
    },
    "task": "Set {{v:species}}, {{v:petal_length}} and {{v:petal_width}} to the twelve demo flowers, {{v:train_idx}} = [{{n:0}}, {{n:1}}, {{n:2}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:8}}, {{n:9}}, {{n:10}}], {{v:test_idx}} = [{{n:3}}, {{n:7}}, {{n:11}}] and {{v:k}} = {{n:3}}. Build {{v:X}} and {{v:y}}, define {{fn:knn_predict}} with distances along axis {{n:1}}, {{fn:np.argsort}} and a majority vote with {{fn:np.unique}}, then predict the test rows. Print the predictions and the actual labels: {{out:predictions: ['daisy' 'rose' 'tulip']\\nactual: ['daisy' 'rose' 'tulip']}}.",
    "expected": "predictions: ['daisy' 'rose' 'tulip']\nactual: ['daisy' 'rose' 'tulip']",
    "hint": "Set the flower columns, train_idx, test_idx and k, build X and y, define knn_predict using np.argsort on axis 1 and np.unique votes, then print predictions and actual labels.",
    "require": {
      "re": /(?=[\s\S]*\bspecies\s*=\s*\[)(?=[\s\S]*\bpetal_length\s*=\s*\[)(?=[\s\S]*\bpetal_width\s*=\s*\[)(?=[\s\S]*\btrain_idx\s*=\s*\[)(?=[\s\S]*\btest_idx\s*=\s*\[)(?=[\s\S]*\bk\s*=\s*\d)(?=[\s\S]*def knn_predict\s*\()(?=[\s\S]*np\.argsort\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*argmax\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use np.argsort along axis=1 for the 2D distances and np.unique() to count the 3 votes."
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "the clue board by hand",
    "ref": {
      "title": "confusion table by hand",
      "text": "A confusion table counts actual labels in rows and predicted labels in columns. Count each (actual, predicted) pair by hand with a loop, then print a Pandas table.",
      "code": "rows = []\nfor a in labels:\n    atlas = []\n    for outline in labels:\n        atlas.append(int(((y_test == a) & (preds == outline)).sum()))\n    rows.append(atlas)\ntable = pd.DataFrame(rows, index=labels, columns=labels)",
      "line": "A confusion table counts actual labels in rows and predicted labels in columns"
    },
    "lesson": {
      "lead": "A clue table shows where the player's guess and the model's answer disagree. Build the table by hand for three mystery flowers.",
      "steps": [
        "Train the k = 3 model on the 9 train flowers.",
        "Set guesses for the three mystery flowers and get the model's three answers.",
        "For each answer label and guess label, count matching mystery flowers with masks and build the table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nchest = pd.DataFrame({\n    \"species\": [\"daisy\", \"daisy\", \"daisy\", \"daisy\", \"rose\", \"rose\", \"rose\", \"rose\", \"tulip\", \"tulip\", \"tulip\", \"tulip\"],\n    \"petal_length\": [1.2, 1.4, 1.1, 1.3, 3.8, 4.0, 3.6, 4.2, 5.8, 6.0, 5.5, 6.2],\n    \"petal_width\": [0.2, 0.3, 0.2, 0.25, 1.1, 1.3, 1.0, 1.2, 2.0, 2.2, 1.8, 2.1]\n})\nX = np.column_stack([np.array(chest[\"petal_length\"]), np.array(chest[\"petal_width\"])])\ntray = np.array(chest[\"species\"])\ntrain_idx = [0, 1, 2, 4, 5, 6, 8, 9, 10]\ntest_idx = [3, 7, 11]\nX_train, y_train = X[train_idx], tray[train_idx]\nX_test, y_test = X[test_idx], tray[test_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    labels = []\n    for folder in votes:\n        binder, counts = np.unique(folder, return_counts=True)\n        labels.append(binder[np.argmax(counts)])\n    return np.array(labels)\nmystery = np.array([[1.3, 0.25], [3.9, 1.15], [5.9, 2.05]])\nguesses = [\"daisy\", \"rose\", \"rose\"]\nanswers = knn_predict(X_train, y_train, mystery, 3)\nlabels = [\"daisy\", \"rose\", \"tulip\"]\nrows = []\nfor a in labels:\n    folder = []\n    for album in labels:\n        folder.append(int(((answers == a) & (np.array(guesses) == album)).sum()))\n    rows.append(folder)\ntable = pd.DataFrame(rows, index=labels, columns=labels)\nprint(table)\nprint(\"score:\", int((answers == np.array(guesses)).sum()), \"of\", len(guesses))",
      "tip": "The diagonal counts correct guesses. The off-diagonal cell shows which flower the player missed.",
      "output": "       daisy  rose  tulip\ndaisy      1     0      0\nrose       0     1      0\ntulip      0     1      0\nscore: 2 of 3"
    },
    "task": "Train the {{fn:knn_predict}} model with {{n:3}} neighbours on the {{n:9}} train flowers from the demo. Use mystery flowers {{n:1.3}}, {{n:0.25}}; {{n:3.9}}, {{n:1.15}}; and {{n:5.9}}, {{n:2.05}}, and set {{v:guesses}} to {{s:\"daisy\"}}, {{s:\"daisy\"}} and {{s:\"tulip\"}}. Get the model answers with {{fn:knn_predict}}, count each model-answer label and guess label pair by hand with masks and {{fn:sum}}, put the rows in a Pandas table with the three labels as index and columns, and print the table and the score: {{out:daisy rose tulip\\ndaisy 1 0 0\\nrose 1 0 0\\ntulip 0 0 1\\nscore: 2 of 3}}",
    "expected": "daisy rose tulip\ndaisy 1 0 0\nrose 1 0 0\ntulip 0 0 1\nscore: 2 of 3",
    "hint": "Set mystery and guesses, get answers with knn_predict, count each label pair with masks and .sum(), then put the rows in pd.DataFrame().",
    "require": {
      "re": /(?=[\s\S]*mystery\s*=)(?=[\s\S]*guesses\s*=)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.sum\s*\(\s*\))/,
      "message": "Set mystery and guesses, count each pair with masks and .sum(), and put the rows in pd.DataFrame()."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "solve the flower case",
    "ref": {
      "title": "accuracy and a new flower",
      "text": "Accuracy is right divided by all test rows. Predict a new flower with the same k = 3 vote after finding its three nearest train flowers.",
      "code": "accuracy = (preds == y_test).mean()\nnew_flower = np.array([[4.1, 1.2]])\nnew_pred = knn_predict(X_train, y_train, new_flower, 3)[0]",
      "line": "Accuracy is right divided by all test rows"
    },
    "lesson": {
      "lead": "Finish Flower Detective: play one round by choosing guesses for three mystery flowers, see the model answers and score, then classify one new flower.",
      "steps": [
        "Set guesses for the three mystery flowers and collect the k = 3 model answers.",
        "Count correct guesses, print the score and accuracy, and print a win line for a perfect score.",
        "Classify one new flower with petal length 2.6 and petal width 0.7."
      ],
      "code": "import numpy as np\nimport pandas as pd\ndraft = pd.DataFrame({\n    \"species\": [\"daisy\", \"daisy\", \"daisy\", \"daisy\", \"rose\", \"rose\", \"rose\", \"rose\", \"tulip\", \"tulip\", \"tulip\", \"tulip\"],\n    \"petal_length\": [1.2, 1.4, 1.1, 1.3, 3.8, 4.0, 3.6, 4.2, 5.8, 6.0, 5.5, 6.2],\n    \"petal_width\": [0.2, 0.3, 0.2, 0.25, 1.1, 1.3, 1.0, 1.2, 2.0, 2.2, 1.8, 2.1]\n})\nX = np.column_stack([np.array(draft[\"petal_length\"]), np.array(draft[\"petal_width\"])])\nsketch = np.array(draft[\"species\"])\ntrain_idx = [0, 1, 2, 4, 5, 6, 8, 9, 10]\ntest_idx = [3, 7, 11]\nX_train, y_train = X[train_idx], sketch[train_idx]\nX_test, y_test = X[test_idx], sketch[test_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    labels = []\n    for my_briefing in votes:\n        my_digest, my_bulletin = np.unique(my_briefing, return_counts=True)\n        labels.append(my_digest[np.argmax(my_bulletin)])\n    return np.array(labels)\nmystery = np.array([[1.3, 0.25], [3.9, 1.15], [5.9, 2.05]])\nguesses = [\"daisy\", \"rose\", \"tulip\"]\nanswers = knn_predict(X_train, y_train, mystery, 3)\nright = 0\nfor my_dossier in range(len(guesses)):\n    ok = guesses[my_dossier] == answers[my_dossier]\n    if ok:\n        right += 1\n    print(f\"mystery {my_dossier + 1} [{mystery[my_dossier][0]}, {mystery[my_dossier][1]}]: you said {guesses[my_dossier]}, model says {answers[my_dossier]}, {'right' if ok else 'wrong'}\")\naccuracy = right / len(guesses)\nprint(f\"score: {right} of {len(guesses)}\")\nprint(f\"accuracy: {round(accuracy, 2)}\")\nif right == len(guesses):\n    print(\"you win!\")\nelse:\n    print(\"try again.\")\nnew_flower = np.array([[2.6, 0.7]])\nnew_pred = knn_predict(X_train, y_train, new_flower, 3)[0]\nprint(f\"new flower [2.6, 0.7]: {new_pred}\")",
      "tip": "A perfect score gives accuracy 1.0. A wrong guess still shows which flower the model picked.",
      "output": "mystery 1 [1.3, 0.25]: you said daisy, model says daisy, right\nmystery 2 [3.9, 1.15]: you said rose, model says rose, right\nmystery 3 [5.9, 2.05]: you said tulip, model says tulip, right\nscore: 3 of 3\naccuracy: 1.0\nyou win!\nnew flower [2.6, 0.7]: rose"
    },
    "task": "Use the game demo. Set {{v:guesses}} to {{s:\"daisy\"}}, {{s:\"rose\"}} and {{s:\"rose\"}}, get the model answers with {{fn:knn_predict}}, count correct guesses, and print each mystery result, the score, accuracy, result line and the new flower label for the flower at {{n:6.0}} and {{n:2.1}} with {{fn:knn_predict}}: {{out:mystery 1 [1.3, 0.25]: you said daisy, model says daisy, right\\nmystery 2 [3.9, 1.15]: you said rose, model says rose, right\\nmystery 3 [5.9, 2.05]: you said rose, model says tulip, wrong\\nscore: 2 of 3\\naccuracy: 0.67\\ntry again.\\nnew flower [6.0, 2.1]: tulip}}",
    "expected": "mystery 1 [1.3, 0.25]: you said daisy, model says daisy, right\nmystery 2 [3.9, 1.15]: you said rose, model says rose, right\nmystery 3 [5.9, 2.05]: you said rose, model says tulip, wrong\nscore: 2 of 3\naccuracy: 0.67\ntry again.\nnew flower [6.0, 2.1]: tulip",
    "hint": "Keep the demo game, change guesses to daisy, rose and rose, compute the new flower prediction for 6.0 and 2.1, and print every result line.",
    "require": {
      "re": /(?=[\s\S]*knn_predict\s*\(\s*X_train,\s*y_train,\s*mystery,\s*3\s*\))(?=[\s\S]*new_flower\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Run the k = 3 game for the three mystery flowers, then predict the new flower with knn_predict() and print every line."
    }
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "play Flower Detective",
    "intro": "Pick any three flower labels for the model to check. Each guess prints its answer and right or wrong, then your score, accuracy and win line.",
    "task": "Set the twelve flower rows in {{v:species}}, {{v:petal_length}} and {{v:petal_width}}, {{v:train_idx}} = [{{n:0}}, {{n:1}}, {{n:2}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:8}}, {{n:9}}, {{n:10}}], {{v:k}} = {{n:3}}, {{v:mystery}} = [[{{n:1.3}}, {{n:0.25}}], [{{n:3.9}}, {{n:1.15}}], [{{n:5.9}}, {{n:2.05}}]] and {{v:guesses}} = [{{s:\"daisy\"}}, {{s:\"rose\"}}, {{s:\"rose\"}}]. Use {{fn:knn_predict}} to get each model answer, print whether each guess is right, then print the score, accuracy and the result line for {{s:\"Flower Detective\"}}: {{out:mystery 1 [1.3, 0.25]: you said daisy, model says daisy, right\\nmystery 2 [3.9, 1.15]: you said rose, model says rose, right\\nmystery 3 [5.9, 2.05]: you said rose, model says tulip, wrong\\nscore: 2 of 3\\naccuracy: 0.67\\ntry again.}}.",
    "expected": "mystery 1 [1.3, 0.25]: you said daisy, model says daisy, right\nmystery 2 [3.9, 1.15]: you said rose, model says rose, right\nmystery 3 [5.9, 2.05]: you said rose, model says tulip, wrong\nscore: 2 of 3\naccuracy: 0.67\ntry again.",
    "require": {
      "re": /(?=[\s\S]*\bspecies\s*=\s*\[)(?=[\s\S]*\bpetal_length\s*=\s*\[)(?=[\s\S]*\bpetal_width\s*=\s*\[)(?=[\s\S]*\btrain_idx\s*=\s*\[)(?=[\s\S]*\bk\s*=\s*\d)(?=[\s\S]*\bguesses\s*=\s*\[)(?=[\s\S]*\bmystery\s*=\s*\[)(?=[\s\S]*def knn_predict\s*\()(?=[\s\S]*np\.argsort\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Keep the kNN vote and print the answer, score and result for your guesses."
    },
    "hint": "Set the flower rows, train_idx, k, mystery and guesses, define knn_predict with np.argsort and np.unique, loop over guesses to print each result, then print score, accuracy and the win or try again line."
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "monthly sales table",
    "ref": {
      "title": "a monthly sales table",
      "text": "A monthly sales table has one row per month with a month number and the sales total. Pandas can show the table and add the sales column.",
      "code": "my_minute = pd.DataFrame({\"month\": [...], \"sales\": [...]})\nprint(my_minute)\nprint(\"total sales:\", my_minute[\"sales\"].sum())",
      "line": "A monthly sales table has one row per month with a month number and the sales total"
    },
    "lesson": {
      "lead": "Project 4 is a monthly sales forecast. Start with a Pandas table of 12 months and their sales totals.",
      "steps": [
        "Make a DataFrame with a month column and a sales column.",
        "Print the table so you can see the monthly totals.",
        "Print the total of the sales column."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_memo = pd.DataFrame({\n    \"month\": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],\n    \"sales\": [120.0, 128.0, 135.0, 142.0, 150.0, 157.0, 166.0, 173.0, 180.0, 189.0, 196.0, 205.0]\n})\nprint(my_memo)\nprint(\"total sales:\", my_memo[\"sales\"].sum())",
      "tip": "The month number is the x value. Sales is the y value we want to forecast.",
      "output": "    month  sales\n0       1  120.0\n1       2  128.0\n2       3  135.0\n3       4  142.0\n4       5  150.0\n5       6  157.0\n6       7  166.0\n7       8  173.0\n8       9  180.0\n9      10  189.0\n10     11  196.0\n11     12  205.0\ntotal sales: 1941.0"
    },
    "task": "Build a sales table with {{v:month}} values {{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}} and {{n:6}}, and {{v:sales}} values {{n:50.0}}, {{n:55.0}}, {{n:53.0}}, {{n:62.0}}, {{n:68.0}} and {{n:70.0}}. Print the table and the total sales with {{fn:sum}}: {{out:month sales\\n0 1 50.0\\n1 2 55.0\\n2 3 53.0\\n3 4 62.0\\n4 5 68.0\\n5 6 70.0\\ntotal sales: 358.0}}",
    "expected": "month sales\n0 1 50.0\n1 2 55.0\n2 3 53.0\n3 4 62.0\n4 5 68.0\n5 6 70.0\ntotal sales: 358.0",
    "hint": "Make the DataFrame, print it, then print the sum of the sales column.",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*\.sum\s*\(\s*\))/,
      "message": "Build the table with pd.DataFrame() and add sales with .sum()."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the sales line chart",
    "ref": {
      "title": "a line chart of monthly sales",
      "text": "plot(). savefig(), then close it.",
      "code": "plt.figure()\nplt.plot(df[\"month\"], df[\"sales\"])\nplt.xlabel(\"month\")\nplt.ylabel(\"sales\")\nplt.title(\"Monthly sales\")\nplt.savefig(\"sales-line.png\")\nplt.close()",
      "line": "Plot()"
    },
    "lesson": {
      "lead": "A table of numbers is hard to read at a glance. Draw a line chart of the monthly sales and save it as a PNG file.",
      "steps": [
        "Make the 12-month sales table.",
        "Plot sales against month with axis labels and a title.",
        "Save the chart as sales-line.png and close the figure."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_statement = pd.DataFrame({\n    \"month\": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],\n    \"sales\": [120.0, 128.0, 135.0, 142.0, 150.0, 157.0, 166.0, 173.0, 180.0, 189.0, 196.0, 205.0]\n})\nimport matplotlib.pyplot as plt\nplt.figure()\nplt.plot(my_statement[\"month\"], my_statement[\"sales\"])\nplt.xlabel(\"month\")\nplt.ylabel(\"sales\")\nplt.title(\"Monthly sales\")\nplt.savefig(\"sales-line.png\")\nplt.close()\nprint(\"saved sales-line.png\")",
      "tip": "The chart shows the trend. You can open the saved file and see the same line.",
      "output": "saved sales-line.png"
    },
    "task": "Set {{v:months}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}], {{v:sales}} = [{{n:50.0}}, {{n:55.0}}, {{n:53.0}}, {{n:62.0}}, {{n:68.0}}, {{n:70.0}}] and {{v:filename}} = {{s:\"sales-task.png\"}}. Build the sales table with columns {{s:\"month\"}} and {{s:\"sales\"}}. Draw a line chart of {{s:\"sales\"}} against {{s:\"month\"}} with {{fn:plt.plot}}, label the axes, add the title {{s:\"Monthly sales\"}}, save it as {{v:filename}}, close the figure, and print the saved filename: {{out:saved sales-task.png}}.",
    "expected": "saved sales-task.png",
    "hint": "Set months, sales and filename, build the DataFrame, draw plt.plot(month, sales), add xlabel, ylabel and title, savefig(filename), close and print saved filename.",
    "require": {
      "re": /(?=[\s\S]*\bmonths\s*=\s*\[)(?=[\s\S]*\bsales\s*=\s*\[)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*plt\.plot\s*\()(?=[\s\S]*xlabel\s*\()(?=[\s\S]*ylabel\s*\()(?=[\s\S]*title\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*filename\s*\))(?=[\s\S]*plt\.close\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Draw with plt.plot(), save with plt.savefig(), and close with plt.close()."
    }
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "fit the monthly sales line",
    "ref": {
      "title": "fit the monthly sales line",
      "text": "mean(). The fitted line is slope * x + intercept.",
      "code": "x_diff = x - x.mean()\nslope = (x_diff * (y - y.mean())).sum() / (x_diff ** 2).sum()\nintercept = y.mean() - slope * x.mean()\nfitted = slope * x + intercept",
      "line": "Mean()"
    },
    "lesson": {
      "lead": "Fit a straight line through the monthly sales. Print its slope and intercept, and save a chart with the real sales and the fitted line.",
      "steps": [
        "Take month as x and sales as y.",
        "Compute the least-squares slope and intercept.",
        "Plot the real line and the fitted line together, add a legend, and save sales-fit.png."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_ledger = pd.DataFrame({\n    \"month\": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],\n    \"sales\": [120.0, 128.0, 135.0, 142.0, 150.0, 157.0, 166.0, 173.0, 180.0, 189.0, 196.0, 205.0]\n})\nx = np.array(my_ledger[\"month\"])\ny = np.array(my_ledger[\"sales\"])\nx_diff = x - x.mean()\nslope = (x_diff * (y - y.mean())).sum() / (x_diff ** 2).sum()\nintercept = y.mean() - slope * x.mean()\nimport matplotlib.pyplot as plt\nfitted = slope * x + intercept\nplt.figure()\nplt.plot(x, y, label=\"sales\")\nplt.plot(x, fitted, label=\"fit\")\nplt.xlabel(\"month\")\nplt.ylabel(\"sales\")\nplt.title(\"Monthly sales and fit\")\nplt.legend()\nplt.savefig(\"sales-fit.png\")\nplt.close()\nprint(\"slope:\", round(slope, 2))\nprint(\"intercept:\", round(intercept, 2))\nprint(\"saved sales-fit.png\")",
      "tip": "The fitted line smooths the monthly wiggle. Its slope says how much sales grow each month.",
      "output": "slope: 7.67\nintercept: 111.91\nsaved sales-fit.png"
    },
    "task": "Use the {{n:12}} monthly sales rows from the lesson demo. Fit a least-squares line with {{v:x}} set to the months and {{v:y}} set to the sales using {{fn:mean}} and {{fn:sum}}, draw the real sales and fitted line with a legend, save the chart as {{s:\"sales-task-fit.png\"}}, close the figure, and print the slope, intercept and saved filename: {{out:slope: 7.67\\nintercept: 111.91\\nsaved sales-task-fit.png}}",
    "expected": "slope: 7.67\nintercept: 111.91\nsaved sales-task-fit.png",
    "hint": "Compute slope and intercept from x and y, build fitted, plot both lines with a legend, and save.",
    "require": {
      "re": /(?=[\s\S]*slope\s*=)(?=[\s\S]*intercept\s*=)(?=[\s\S]*plt\.savefig\s*\()/,
      "message": "Fit slope and intercept with the least-squares formula, then save the fitted chart."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "forecast next month",
    "ref": {
      "title": "forecast the next month",
      "text": "Put the next month number into the fitted line: forecast = slope * next_month + intercept. That is the prediction for a month you have not seen.",
      "code": "next_month = 13\nforecast = slope * next_month + intercept\nprint(\"forecast:\", round(forecast, 1))",
      "line": "Put the next month number into the fitted line: forecast = slope * next_month + intercept"
    },
    "lesson": {
      "lead": "Now use the fitted line to forecast month 13. Print the slope, the intercept and the forecast for the next month.",
      "steps": [
        "Fit the sales line with x = 1 to 12.",
        "Set next_month = 13.",
        "Compute forecast = slope * next_month + intercept and print the report."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_roster = pd.DataFrame({\n    \"month\": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],\n    \"sales\": [120.0, 128.0, 135.0, 142.0, 150.0, 157.0, 166.0, 173.0, 180.0, 189.0, 196.0, 205.0]\n})\nx = np.array(my_roster[\"month\"])\nmy_logbook = np.array(my_roster[\"sales\"])\nx_diff = x - x.mean()\nslope = (x_diff * (my_logbook - my_logbook.mean())).sum() / (x_diff ** 2).sum()\nintercept = my_logbook.mean() - slope * x.mean()\nnext_month = 13\nforecast = slope * next_month + intercept\nprint(\"slope:\", round(slope, 2))\nprint(\"intercept:\", round(intercept, 2))\nprint(\"next month:\", next_month)\nprint(\"forecast:\", round(forecast, 1))",
      "tip": "The forecast is a straight-line guess. Real sales can still move around the line.",
      "output": "slope: 7.67\nintercept: 111.91\nnext month: 13\nforecast: 211.6"
    },
    "task": "Use the {{n:6}}-month sales table from the lesson: months {{n:1}} to {{n:6}} and sales {{n:50.0}}, {{n:55.0}}, {{n:53.0}}, {{n:62.0}}, {{n:68.0}} and {{n:70.0}}. Fit a least-squares line with {{fn:mean}} and {{fn:sum}}, set {{v:next_month}} to {{n:7}}, compute the forecast, and print the slope, intercept, next month and forecast: {{out:slope: 4.23\\nintercept: 44.87\\nnext month: 7\\nforecast: 74.5}}",
    "expected": "slope: 4.23\nintercept: 44.87\nnext month: 7\nforecast: 74.5",
    "hint": "Fit slope and intercept from x and y, set next_month = 7, compute forecast, and print the four lines.",
    "require": {
      "re": /(?=[\s\S]*forecast\s*=)(?=[\s\S]*next_month)/,
      "message": "Put next_month into the fitted line: forecast = slope * next_month + intercept."
    }
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "two-week signup forecast",
    "intro": "Pick your own weekly signups, fit a line, forecast the next two weeks and save a chart.",
    "task": "Set {{v:weeks}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:7}}, {{n:8}}], {{v:signups}} = [{{n:20.0}}, {{n:24.0}}, {{n:23.0}}, {{n:29.0}}, {{n:32.0}}, {{n:36.0}}, {{n:39.0}}, {{n:44.0}}], {{v:target}} = {{n:45.0}} and {{v:filename}} = {{s:\"signups-fit.png\"}}. Build {{v:df}} with columns {{s:\"week\"}} and {{s:\"signups\"}}. Fit a least-squares line, forecast the next two weeks and check whether each forecast reaches {{v:target}}. Draw the real signups and fitted line with a legend, save the chart as {{v:filename}}, close it, and print the slope, intercept, both forecasts, whether each beats the target and the saved filename: {{out:slope: 3.39\\nintercept: 15.61\\nforecast week 9: 46.1\\nforecast week 10: 49.5\\nbeats target: true true\\nsaved signups-fit.png}}.",
    "expected": "slope: 3.39\nintercept: 15.61\nforecast week 9: 46.1\nforecast week 10: 49.5\nbeats target: true true\nsaved signups-fit.png",
    "require": {
      "re": /(?=[\s\S]*\bweeks\s*=\s*\[)(?=[\s\S]*\bsignups\s*=\s*\[)(?=[\s\S]*\btarget\s*=\s*\d)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*(?:np\.polyfit\s*\(|np\.sum\s*\())(?=[\s\S]*\bslope\b)(?=[\s\S]*\bintercept\b)(?=[\s\S]*>=)(?=[\s\S]*plt\.plot\s*\()(?=[\s\S]*legend\s*\()(?=[\s\S]*plt\.savefig\s*\(\s*filename\s*\))(?=[\s\S]*plt\.close\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Fit the line, forecast your next two weeks, and save the chart with a legend."
    },
    "hint": "Set weeks, signups, target and filename, fit with np.polyfit, forecast next_week and next_week + 1, compare with target using >=, plot real and fitted lines with labels and legend, savefig(filename), close and print the report lines."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "read the weather CSV",
    "ref": {
      "title": "read a weather CSV",
      "text": "A weather CSV has one row per day: a day, a month and a temperature. read_csv() reads an empty cell.",
      "code": "df = pd.read_csv(\"weather.csv\")\nprint(df.isna().sum())",
      "line": "A weather CSV has one row per day: a day, a month and a temperature"
    },
    "lesson": {
      "lead": "Project 5 is a weather month report. Start with a CSV of days with temperatures and a few missing values. Write it, read it back and find the missing values.",
      "steps": [
        "Make a table with day, month and temp. Leave missing temperatures as np.nan.",
        "Write it to weather.csv with to_csv and read it back with read_csv.",
        "Print the table, its shape and how many temperatures are missing."
      ],
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\n    \"day\": [\"2026-01-03\", \"2026-01-07\", \"2026-01-12\", \"2026-01-18\", \"2026-01-24\", \"2026-01-29\", \"2026-02-02\", \"2026-02-06\", \"2026-02-11\", \"2026-02-15\", \"2026-02-19\", \"2026-02-25\"],\n    \"month\": [\"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Feb\", \"Feb\", \"Feb\", \"Feb\", \"Feb\", \"Feb\"],\n    \"temp\": [4.5, np.nan, 7.0, 2.0, 6.0, 5.5, 8.0, np.nan, 10.5, 9.0, 7.5, 11.0]\n})\ndf.to_csv(\"weather.csv\", index=False)\ndf = pd.read_csv(\"weather.csv\")\nprint(df)\nprint(\"rows:\", len(df))\nprint(\"missing temps:\", int(df[\"temp\"].isna().sum()))",
      "tip": "An empty cell in a CSV becomes NaN in Pandas. isna() marks each missing value as True.",
      "output": "           day month  temp\n0   2026-01-03   Jan   4.5\n1   2026-01-07   Jan   NaN\n2   2026-01-12   Jan   7.0\n3   2026-01-18   Jan   2.0\n4   2026-01-24   Jan   6.0\n5   2026-01-29   Jan   5.5\n6   2026-02-02   Feb   8.0\n7   2026-02-06   Feb   NaN\n8   2026-02-11   Feb  10.5\n9   2026-02-15   Feb   9.0\n10  2026-02-19   Feb   7.5\n11  2026-02-25   Feb  11.0\nrows: 12\nmissing temps: 2"
    },
    "task": "Set {{v:day}}, {{v:month}} and {{v:temp}} to the twelve weather rows, with the two missing temperatures. Build {{v:df}} with columns {{s:\"day\"}}, {{s:\"month\"}} and {{s:\"temp\"}}, save it to {{s:\"weather.csv\"}} without the index, read it back with {{fn:pd.read_csv}}, and print the row count, the missing temperature count, the missing January count and the missing February count using {{fn:isna}}: {{out:rows: 12\\nmissing temps: 2\\nmissing jan: 1\\nmissing feb: 1}}.",
    "expected": "rows: 12\nmissing temps: 2\nmissing jan: 1\nmissing feb: 1",
    "hint": "Set day, month and temp, build the table, write weather.csv with to_csv(index=False), read it with read_csv, then print row count and the three isna sums.",
    "require": {
      "re": /(?=[\s\S]*\bday\s*=\s*\[)(?=[\s\S]*\bmonth\s*=\s*\[)(?=[\s\S]*\btemp\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*to_csv\s*\(\s*["']weather\.csv["'])(?=[\s\S]*pd\.read_csv\s*\(\s*["']weather\.csv["']\s*\))(?=[\s\S]*isna\s*\(\s*\))(?=[\s\S]*sum\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write and read weather.csv, then count missing temperatures with isna()."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "clean the missing temperatures",
    "ref": {
      "title": "clean missing temperatures",
      "text": "The table has two missing temperatures. Clean them by filling each gap with the mean of the temperatures we have.",
      "code": "mean_temp = df[\"temp\"].mean()\ndf[\"temp\"] = df[\"temp\"].fillna(mean_temp)\nprint(df[\"temp\"].isna().sum())",
      "line": "The table has two missing temperatures"
    },
    "lesson": {
      "lead": "The table has two missing temperatures. Clean them by filling each gap with the mean of the temperatures we have.",
      "steps": [
        "Read weather.csv and compute the mean of the temp column.",
        "Fill the missing temperatures with that mean using fillna().",
        "Check that no missing temperatures remain and show the cleaned table."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_register = pd.DataFrame({\n    \"day\": [\"2026-01-03\", \"2026-01-07\", \"2026-01-12\", \"2026-01-18\", \"2026-01-24\", \"2026-01-29\", \"2026-02-02\", \"2026-02-06\", \"2026-02-11\", \"2026-02-15\", \"2026-02-19\", \"2026-02-25\"],\n    \"month\": [\"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Feb\", \"Feb\", \"Feb\", \"Feb\", \"Feb\", \"Feb\"],\n    \"temp\": [4.5, np.nan, 7.0, 2.0, 6.0, 5.5, 8.0, np.nan, 10.5, 9.0, 7.5, 11.0]\n})\nmy_register.to_csv(\"weather.csv\", index=False)\nmy_register = pd.read_csv(\"weather.csv\")\nmean_temp = my_register[\"temp\"].mean()\nmy_register[\"temp\"] = my_register[\"temp\"].fillna(mean_temp)\nprint(\"mean fill:\", round(mean_temp, 2))\nprint(\"missing after:\", int(my_register[\"temp\"].isna().sum()))\nprint(my_register)",
      "tip": "fillna() puts one value into every missing spot. The mean uses the temperatures that are present.",
      "output": "mean fill: 7.1\nmissing after: 0\n           day month  temp\n0   2026-01-03   Jan   4.5\n1   2026-01-07   Jan   7.1\n2   2026-01-12   Jan   7.0\n3   2026-01-18   Jan   2.0\n4   2026-01-24   Jan   6.0\n5   2026-01-29   Jan   5.5\n6   2026-02-02   Feb   8.0\n7   2026-02-06   Feb   7.1\n8   2026-02-11   Feb  10.5\n9   2026-02-15   Feb   9.0\n10  2026-02-19   Feb   7.5\n11  2026-02-25   Feb  11.0"
    },
    "task": "Set {{v:day}}, {{v:month}} and {{v:temp}} to the twelve weather rows, with the two missing temperatures, and save and read {{s:\"weather.csv\"}}. Compute {{v:mean_temp}} from {{s:\"temp\"}} with {{fn:mean}} and fill the missing temperatures with {{fn:fillna}}. Print the mean used rounded to {{n:2}} places, the missing count after filling, the January row count and the February row count: {{out:mean fill: 7.1\\nmissing after: 0\\njan rows: 6\\nfeb rows: 6}}.",
    "expected": "mean fill: 7.1\nmissing after: 0\njan rows: 6\nfeb rows: 6",
    "hint": "Set day, month and temp, write and read weather.csv, compute mean_temp with .mean(), fill missing values with fillna(mean_temp), then print the four lines.",
    "require": {
      "re": /(?=[\s\S]*\bday\s*=\s*\[)(?=[\s\S]*\bmonth\s*=\s*\[)(?=[\s\S]*\btemp\s*=\s*\[)(?=[\s\S]*to_csv\s*\(\s*["']weather\.csv["'])(?=[\s\S]*pd\.read_csv\s*\(\s*["']weather\.csv["']\s*\))(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*fillna\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Get the mean temperature and fill missing values with fillna()."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "monthly means and a histogram",
    "ref": {
      "title": "monthly means and a histogram",
      "text": "mean() gives one mean per month. hist() draws a histogram of the cleaned temperatures and shows how they cluster.",
      "code": "means = df.groupby(\"month\")[\"temp\"].mean()\nprint(means)\nmy_docket, edges, patches = plt.hist(df[\"temp\"], bins=5)\nplt.savefig(\"weather-hist.png\")\nplt.close()",
      "line": "Mean() gives one mean per month"
    },
    "lesson": {
      "lead": "After cleaning, summarize the temperatures. Find the mean for each month and draw a histogram of all the cleaned temperatures.",
      "steps": [
        "Clean the missing temperatures as in lesson 22.",
        "Compute the monthly means with groupby and print each month.",
        "Draw a histogram with 5 bins, save it as weather-hist.png, and close it."
      ],
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\n    \"day\": [\"2026-01-03\", \"2026-01-07\", \"2026-01-12\", \"2026-01-18\", \"2026-01-24\", \"2026-01-29\", \"2026-02-02\", \"2026-02-06\", \"2026-02-11\", \"2026-02-15\", \"2026-02-19\", \"2026-02-25\"],\n    \"month\": [\"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Feb\", \"Feb\", \"Feb\", \"Feb\", \"Feb\", \"Feb\"],\n    \"temp\": [4.5, np.nan, 7.0, 2.0, 6.0, 5.5, 8.0, np.nan, 10.5, 9.0, 7.5, 11.0]\n})\ndf.to_csv(\"weather.csv\", index=False)\ndf = pd.read_csv(\"weather.csv\")\nmean_temp = df[\"temp\"].mean()\ndf[\"temp\"] = df[\"temp\"].fillna(mean_temp)\nimport matplotlib.pyplot as plt\nmeans = df.groupby(\"month\")[\"temp\"].mean()\nprint(\"Jan mean:\", round(means[\"Jan\"], 2))\nprint(\"Feb mean:\", round(means[\"Feb\"], 2))\nplt.figure()\nmy_folio, edges, patches = plt.hist(df[\"temp\"], bins=5)\nplt.xlabel(\"temperature\")\nplt.ylabel(\"days\")\nplt.title(\"Cleaned daily temperatures\")\nplt.savefig(\"weather-hist.png\")\nplt.close()\nprint(\"bins:\", len(my_folio))\nprint(\"saved weather-hist.png\")",
      "tip": "The monthly means tell you which month was warmer. The histogram shows the spread of all the daily temperatures.",
      "output": "Jan mean: 5.35\nFeb mean: 8.85\nbins: 5\nsaved weather-hist.png"
    },
    "task": "Set {{v:day}}, {{v:month}} and {{v:temp}} to the twelve weather rows, {{v:bins}} = {{n:5}} and {{v:filename}} = {{s:\"weather-task-hist.png\"}}. Save and read {{s:\"weather.csv\"}}, fill missing temperatures with the column mean, compute monthly means with {{fn:df.groupby}}, and print the January and February means rounded to {{n:2}} places. Draw a histogram of {{s:\"temp\"}} with {{v:bins}} bins using {{fn:plt.hist}}, save it as {{v:filename}}, close the figure, and print the bin count and saved filename: {{out:jan mean: 5.35\\nfeb mean: 8.85\\nbins: 5\\nsaved weather-task-hist.png}}.",
    "expected": "jan mean: 5.35\nfeb mean: 8.85\nbins: 5\nsaved weather-task-hist.png",
    "hint": "Set the weather columns, bins and filename, write and read weather.csv, fill missing temps with mean, groupby month for means, print Jan and Feb means, draw plt.hist with bins, savefig(filename), close and print bins and saved filename.",
    "require": {
      "re": /(?=[\s\S]*\bday\s*=\s*\[)(?=[\s\S]*\bmonth\s*=\s*\[)(?=[\s\S]*\btemp\s*=\s*\[)(?=[\s\S]*\bbins\s*=\s*\d)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*to_csv\s*\(\s*["']weather\.csv["'])(?=[\s\S]*pd\.read_csv\s*\(\s*["']weather\.csv["']\s*\))(?=[\s\S]*fillna\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*plt\.hist\s*\([^)]*bins\s*=\s*bins)(?=[\s\S]*plt\.savefig\s*\(\s*filename\s*\))(?=[\s\S]*plt\.close\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Use groupby on month for monthly means and plt.hist() for the histogram."
    }
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "the weather month report",
    "ref": {
      "title": "weather summary",
      "text": "Sort the cleaned table by temp to find the hottest and coldest rows. Write a short summary with the monthly means and those two days, then save it to a text file.",
      "code": "hottest = df.sort_values(\"temp\", ascending=False).iloc[0]\ncoldest = df.sort_values(\"temp\", ascending=True).iloc[0]\nwith open(\"weather-report.txt\", \"w\") as f:\n    f.write(summary)",
      "line": "Sort the cleaned table by temp to find the hottest and coldest rows"
    },
    "lesson": {
      "lead": "Finish the weather report. Find the hottest and coldest day, write a short summary with the monthly means, and save the summary as a text file.",
      "steps": [
        "Clean the weather table and find the monthly means.",
        "Sort by temp to get the hottest and coldest rows.",
        "Build a short f-string summary, print it, and save it to weather-report.txt."
      ],
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\n    \"day\": [\"2026-01-03\", \"2026-01-07\", \"2026-01-12\", \"2026-01-18\", \"2026-01-24\", \"2026-01-29\", \"2026-02-02\", \"2026-02-06\", \"2026-02-11\", \"2026-02-15\", \"2026-02-19\", \"2026-02-25\"],\n    \"month\": [\"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Jan\", \"Feb\", \"Feb\", \"Feb\", \"Feb\", \"Feb\", \"Feb\"],\n    \"temp\": [4.5, np.nan, 7.0, 2.0, 6.0, 5.5, 8.0, np.nan, 10.5, 9.0, 7.5, 11.0]\n})\ndf.to_csv(\"weather.csv\", index=False)\ndf = pd.read_csv(\"weather.csv\")\nmean_temp = df[\"temp\"].mean()\ndf[\"temp\"] = df[\"temp\"].fillna(mean_temp)\nmeans = df.groupby(\"month\")[\"temp\"].mean()\nhottest = df.sort_values(\"temp\", ascending=False).iloc[0]\ncoldest = df.sort_values(\"temp\", ascending=True).iloc[0]\nsummary = f\"January mean {means['Jan']:.2f} C, February mean {means['Feb']:.2f} C. Hottest: {hottest['day']} at {hottest['temp']:.1f} C. Coldest: {coldest['day']} at {coldest['temp']:.1f} C.\"\nprint(summary)\nwith open(\"weather-report.txt\", \"w\") as f:\n    f.write(summary)\nprint(\"saved weather-report.txt\")",
      "tip": "A summary tells the reader the main result in a few words. The saved text file keeps that result.",
      "output": "January mean 5.35 C, February mean 8.85 C. Hottest: 2026-02-25 at 11.0 C. Coldest: 2026-01-18 at 2.0 C.\nsaved weather-report.txt"
    },
    "task": "Set {{v:day}}, {{v:month}} and {{v:temp}} to the twelve weather rows and {{v:filename}} = {{s:\"weather-task-report.txt\"}}. Save and read {{s:\"weather.csv\"}}, fill missing temperatures with the column mean, compute monthly means with {{fn:df.groupby}}, and find the hottest and coldest rows with {{fn:sort_values}} and {{fn:iloc}}. Build a summary sentence with January mean, February mean, hottest day and temperature, and coldest day and temperature. Print the summary, save it to {{v:filename}} with {{fn:f.write}}, and print the saved filename: {{out:january mean 5.35 c, february mean 8.85 c. hottest: 2026-02-25 at 11.0 c. coldest: 2026-01-18 at 2.0 c.\\nsaved weather-task-report.txt}}.",
    "expected": "january mean 5.35 c, february mean 8.85 c. hottest: 2026-02-25 at 11.0 c. coldest: 2026-01-18 at 2.0 c.\nsaved weather-task-report.txt",
    "hint": "Set the weather columns and filename, clean and group the table, sort for hottest and coldest with .iloc[0], build the summary, print it, write it with f.write in a with open block, and print saved filename.",
    "require": {
      "re": /(?=[\s\S]*\bday\s*=\s*\[)(?=[\s\S]*\bmonth\s*=\s*\[)(?=[\s\S]*\btemp\s*=\s*\[)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*to_csv\s*\(\s*["']weather\.csv["'])(?=[\s\S]*pd\.read_csv\s*\(\s*["']weather\.csv["']\s*\))(?=[\s\S]*fillna\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*sort_values\s*\()(?=[\s\S]*\.iloc\s*\[\s*0\s*\])(?=[\s\S]*open\s*\(\s*filename)(?=[\s\S]*\.write\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Find hottest and coldest with sort_values() and .iloc[0], then save the summary with f.write()."
    }
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "rainfall month report with a hist",
    "intro": "Pick your own days and rain values, save and reload the table, fill gaps and report the two monthly means.",
    "task": "Set {{v:days}}, {{v:months}} and {{v:rain}} to the eight rainy-day rows, with {{v:missing_index}} = {{n:1}} marking one missing value, {{v:bins}} = {{n:4}} and {{v:filename}} = {{s:\"rain-challenge.png\"}}. Set rain[missing_index] to {{fn:np.nan}}. Build {{v:df}} with columns {{s:\"day\"}}, {{s:\"month\"}} and {{s:\"rain\"}}, save it to {{s:\"rain-challenge.csv\"}} without the index and read it back. Fill missing rain with the column mean, compute monthly means with {{fn:df.groupby}}, find the wettest and driest rows with {{fn:sort_values}} and {{fn:iloc}}, and count days above the overall mean. Draw a histogram of {{s:\"rain\"}} with {{v:bins}} bins, save it as {{v:filename}}, close it, and print both monthly means, the wettest and driest lines, the count and saved filename: {{out:apr mean: 4.06\\nmay mean: 3.0\\nwettest: 2026-05-10 6.0\\ndriest: 2026-05-17 0.5\\nabove mean: 3\\nsaved rain-challenge.png}}.",
    "expected": "apr mean: 4.06\nmay mean: 3.0\nwettest: 2026-05-10 6.0\ndriest: 2026-05-17 0.5\nabove mean: 3\nsaved rain-challenge.png",
    "require": {
      "re": /(?=[\s\S]*\bdays\s*=\s*\[)(?=[\s\S]*\bmonths\s*=\s*\[)(?=[\s\S]*\brain\s*=\s*\[)(?=[\s\S]*\bmissing_index\s*=\s*\d)(?=[\s\S]*\bbins\s*=\s*\d)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*rain\s*\[\s*missing_index\s*\]\s*=\s*np\.nan)(?=[\s\S]*to_csv\s*\(\s*["']rain-challenge\.csv["'])(?=[\s\S]*pd\.read_csv\s*\(\s*["']rain-challenge\.csv["']\s*\))(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*fillna\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*sort_values\s*\()(?=[\s\S]*plt\.hist\s*\([^)]*bins\s*=\s*bins)(?=[\s\S]*plt\.savefig\s*\(\s*filename\s*\))(?=[\s\S]*plt\.close\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Clean with fillna(), use groupby on month for means, and save the histogram with plt.hist() and plt.savefig()."
    },
    "hint": "Set days, months, rain, missing_index, bins and filename, set rain[missing_index] = np.nan, build and round-trip the CSV, fill with mean, groupby month, sort for wettest and driest, draw plt.hist with bins, savefig(filename), close, then print the six lines."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "pick the best model",
    "ref": {
      "title": "pick the best model",
      "text": "Compare classifiers on rows they did not learn from. The one with the higher test accuracy is the best model to keep.",
      "code": "word_accuracy = (preds == y_test).mean()\nflower_accuracy = (preds == y_test).mean()\nprint(\"best:\", best)",
      "line": "Compare classifiers on rows they did not learn from"
    },
    "lesson": {
      "lead": "Project 6 saves the best model from the projects above. Compare the word-score classifier with the flower classifier on their unseen test rows.",
      "steps": [
        "Run the word-score classifier and record word_accuracy on its 4 test messages.",
        "Run the flower classifier with k = 3 and record flower_accuracy on its 3 test flowers.",
        "Compare them and pick the higher accuracy as the best model."
      ],
      "code": "import numpy as np\nimport pandas as pd\nmy_parcel = pd.DataFrame({\n    \"message\": [\"win win win\", \"win win\", \"win win win win meeting\", \"win win win meeting\", \"meeting meeting\", \"win meeting meeting\", \"meeting\", \"win meeting meeting meeting\", \"win win win win\", \"win meeting\", \"meeting meeting meeting\", \"win meeting meeting\"],\n    \"win\": [3, 2, 4, 3, 0, 1, 0, 1, 4, 1, 0, 1],\n    \"meeting\": [0, 0, 1, 1, 2, 2, 1, 3, 0, 1, 3, 2],\n    \"label\": [\"spam\", \"spam\", \"spam\", \"spam\", \"ok\", \"ok\", \"ok\", \"ok\", \"spam\", \"ok\", \"ok\", \"ok\"]\n})\ntrain = my_parcel.iloc[:8]\ntest = my_parcel.iloc[8:]\nspam_means = train[train[\"label\"] == \"spam\"][[\"win\", \"meeting\"]].mean()\nok_means = train[train[\"label\"] == \"ok\"][[\"win\", \"meeting\"]].mean()\nweights = np.array(spam_means - ok_means)\nX_test = np.column_stack([np.array(test[\"win\"]), np.array(test[\"meeting\"])])\nscores = X_test @ weights\npreds = np.where(scores > 0, \"spam\", \"ok\")\ny_test = np.array(test[\"label\"])\nword_accuracy = float((preds == y_test).mean())\nimport numpy as np\nimport pandas as pd\nmy_parcel = pd.DataFrame({\n    \"species\": [\"daisy\", \"daisy\", \"daisy\", \"daisy\", \"rose\", \"rose\", \"rose\", \"rose\", \"tulip\", \"tulip\", \"tulip\", \"tulip\"],\n    \"petal_length\": [1.2, 1.4, 1.1, 1.3, 3.8, 4.0, 3.6, 4.2, 5.8, 6.0, 5.5, 6.2],\n    \"petal_width\": [0.2, 0.3, 0.2, 0.25, 1.1, 1.3, 1.0, 1.2, 2.0, 2.2, 1.8, 2.1]\n})\nX = np.column_stack([np.array(my_parcel[\"petal_length\"]), np.array(my_parcel[\"petal_width\"])])\nmy_shipment = np.array(my_parcel[\"species\"])\ntrain_idx = [0, 1, 2, 4, 5, 6, 8, 9, 10]\ntest_idx = [3, 7, 11]\nX_train, y_train = X[train_idx], my_shipment[train_idx]\nX_test, y_test = X[test_idx], my_shipment[test_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    labels = []\n    for my_batch in votes:\n        my_bundle, my_crate = np.unique(my_batch, return_counts=True)\n        labels.append(my_bundle[np.argmax(my_crate)])\n    return np.array(labels)\npreds = knn_predict(X_train, y_train, X_test, 3)\nflower_accuracy = float((preds == y_test).mean())\nbest = \"flower\"\nif word_accuracy > flower_accuracy:\n    best = \"word\"\nprint(\"word accuracy:\", round(word_accuracy, 2))\nprint(\"flower accuracy:\", round(flower_accuracy, 2))\nprint(\"best:\", best)",
      "tip": "The flower classifier gets every test flower right, so it beats the word-score classifier.",
      "output": "word accuracy: 0.75\nflower accuracy: 1.0\nbest: flower"
    },
    "task": "A word-score model got {{n:3}} of {{n:4}} test messages right, and a flower classifier got {{n:3}} of {{n:3}} test flowers right. Compute both accuracies, store the best model name in {{v:best}}, and print both accuracies and the best model: {{out:word accuracy: 0.75\\nflower accuracy: 1.0\\nbest: flower}}",
    "expected": "word accuracy: 0.75\nflower accuracy: 1.0\nbest: flower",
    "hint": "Divide each right count by its total, keep the higher name in best, and print both accuracies and best.",
    "require": {
      "re": /(?=[\s\S]*word_accuracy)(?=[\s\S]*flower_accuracy)(?=[\s\S]*best)/,
      "message": "Compute both test accuracies and print the best model name."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "save the flower model",
    "ref": {
      "title": "save a kNN model as JSON",
      "text": "A k-nearest-neighbours model is its training rows, their labels and k. dump() so the file holds every number.",
      "code": "model = {\"k\": 3, \"train_X\": X_train.tolist(), \"train_y\": y_train.tolist()}\nwith open(\"flower-model.json\", \"w\") as my_draft:\n    json.dump(model, my_draft)",
      "line": "A k-nearest-neighbours model is its training rows, their labels and k"
    },
    "lesson": {
      "lead": "The flower classifier is the best model. Train it with k = 3, put its training rows, labels and k in a plain dict, and save the dict to flower-model.json.",
      "steps": [
        "Train and score the flower classifier with k = 3.",
        "Make model with k, train_X and train_y as lists, plus accuracy.",
        "Open flower-model.json and save the dict with json.dump()."
      ],
      "code": "import json\nimport numpy as np\nimport pandas as pd\nmy_chest = pd.DataFrame({\n    \"species\": [\"daisy\", \"daisy\", \"daisy\", \"daisy\", \"rose\", \"rose\", \"rose\", \"rose\", \"tulip\", \"tulip\", \"tulip\", \"tulip\"],\n    \"petal_length\": [1.2, 1.4, 1.1, 1.3, 3.8, 4.0, 3.6, 4.2, 5.8, 6.0, 5.5, 6.2],\n    \"petal_width\": [0.2, 0.3, 0.2, 0.25, 1.1, 1.3, 1.0, 1.2, 2.0, 2.2, 1.8, 2.1]\n})\nX = np.column_stack([np.array(my_chest[\"petal_length\"]), np.array(my_chest[\"petal_width\"])])\nmy_tray = np.array(my_chest[\"species\"])\ntrain_idx = [0, 1, 2, 4, 5, 6, 8, 9, 10]\ntest_idx = [3, 7, 11]\nX_train, y_train = X[train_idx], my_tray[train_idx]\nX_test, y_test = X[test_idx], my_tray[test_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    labels = []\n    for row in votes:\n        my_folder, my_binder = np.unique(row, return_counts=True)\n        labels.append(my_folder[np.argmax(my_binder)])\n    return np.array(labels)\npreds = knn_predict(X_train, y_train, X_test, 3)\naccuracy = float((preds == y_test).mean())\nmodel = {\"k\": 3, \"train_X\": X_train.tolist(), \"train_y\": y_train.tolist(), \"accuracy\": round(accuracy, 2)}\nwith open(\"flower-model.json\", \"w\") as my_atlas:\n    json.dump(model, my_atlas)\nprint(\"accuracy:\", round(accuracy, 2))\nprint(\"k:\", model[\"k\"])\nprint(\"rows:\", len(model[\"train_X\"]))\nprint(\"saved flower-model.json\")",
      "tip": "tolist() turns a NumPy array into a plain list, so json.dump() can write it into the file.",
      "output": "accuracy: 1.0\nk: 3\nrows: 9\nsaved flower-model.json"
    },
    "task": "Set the twelve flower rows in {{v:species}}, {{v:petal_length}} and {{v:petal_width}}, {{v:train_idx}} = [{{n:0}}, {{n:1}}, {{n:2}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:8}}, {{n:9}}, {{n:10}}], {{v:test_idx}} = [{{n:3}}, {{n:7}}, {{n:11}}], {{v:k}} = {{n:3}} and {{v:filename}} = {{s:\"flower-model.json\"}}. Train and predict with {{fn:knn_predict}}, compute the accuracy, build a model dictionary with keys {{s:\"k\"}}, {{s:\"train_X\"}}, {{s:\"train_y\"}} and {{s:\"accuracy\"}}, and save it to {{v:filename}} with {{fn:json.dump}}. Convert the arrays with {{fn:tolist}} and print the accuracy, k, training row count and saved filename: {{out:accuracy: 1.0\\nk: 3\\nrows: 9\\nsaved flower-model.json}}.",
    "expected": "accuracy: 1.0\nk: 3\nrows: 9\nsaved flower-model.json",
    "hint": "Set the flower columns, train_idx, test_idx, k and filename, train with knn_predict, compute accuracy, build the model dict with tolist arrays, save with json.dump, then print accuracy, k, rows and saved filename.",
    "require": {
      "re": /(?=[\s\S]*\bspecies\s*=\s*\[)(?=[\s\S]*\bpetal_length\s*=\s*\[)(?=[\s\S]*\bpetal_width\s*=\s*\[)(?=[\s\S]*\btrain_idx\s*=\s*\[)(?=[\s\S]*\btest_idx\s*=\s*\[)(?=[\s\S]*\bk\s*=\s*\d)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*def knn_predict\s*\()(?=[\s\S]*np\.argsort\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*tolist\s*\()(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Save the dict with json.dump() and convert the arrays with .tolist()."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "load in a fresh run",
    "ref": {
      "title": "load a model in a fresh run",
      "text": "load(). Read k and the lists from the dict.",
      "code": "with open(\"flower-model.json\") as main_minute:\n    saved = json.load(main_minute)\nprint(saved[\"k\"])\nprint(len(saved[\"train_X\"]))",
      "line": "Load()"
    },
    "lesson": {
      "lead": "Save the flower model, then treat the next step like a fresh run. A new function opens only the JSON file and reports what it finds inside.",
      "steps": [
        "Train and save the flower model to flower-model.json.",
        "Define loaded_summary(path): open the file, json.load it, and return k, rows and label count.",
        "Call loaded_summary on the file and print the report."
      ],
      "code": "import json\nimport numpy as np\nimport pandas as pd\nmy_sketch = pd.DataFrame({\n    \"species\": [\"daisy\", \"daisy\", \"daisy\", \"daisy\", \"rose\", \"rose\", \"rose\", \"rose\", \"tulip\", \"tulip\", \"tulip\", \"tulip\"],\n    \"petal_length\": [1.2, 1.4, 1.1, 1.3, 3.8, 4.0, 3.6, 4.2, 5.8, 6.0, 5.5, 6.2],\n    \"petal_width\": [0.2, 0.3, 0.2, 0.25, 1.1, 1.3, 1.0, 1.2, 2.0, 2.2, 1.8, 2.1]\n})\nX = np.column_stack([np.array(my_sketch[\"petal_length\"]), np.array(my_sketch[\"petal_width\"])])\nmain_briefing = np.array(my_sketch[\"species\"])\ntrain_idx = [0, 1, 2, 4, 5, 6, 8, 9, 10]\ntest_idx = [3, 7, 11]\nX_train, y_train = X[train_idx], main_briefing[train_idx]\nX_test, y_test = X[test_idx], main_briefing[test_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    labels = []\n    for main_digest in votes:\n        main_bulletin, main_dossier = np.unique(main_digest, return_counts=True)\n        labels.append(main_bulletin[np.argmax(main_dossier)])\n    return np.array(labels)\npreds = knn_predict(X_train, y_train, X_test, 3)\naccuracy = float((preds == y_test).mean())\nmodel = {\"k\": 3, \"train_X\": X_train.tolist(), \"train_y\": y_train.tolist(), \"accuracy\": round(accuracy, 2)}\nwith open(\"flower-model.json\", \"w\") as main_memo:\n    json.dump(model, main_memo)\ndef loaded_summary(path):\n    with open(path) as main_memo:\n        saved = json.load(main_memo)\n    return saved[\"k\"], len(saved[\"train_X\"]), len(set(saved[\"train_y\"]))\nk_loaded, rows_loaded, labels_loaded = loaded_summary(\"flower-model.json\")\nprint(\"saved accuracy:\", round(accuracy, 2))\nprint(\"loaded k:\", k_loaded)\nprint(\"loaded rows:\", rows_loaded)\nprint(\"loaded labels:\", labels_loaded)",
      "tip": "A fresh function only trusts the file. It does not need the training rows or labels from the earlier step.",
      "output": "saved accuracy: 1.0\nloaded k: 3\nloaded rows: 9\nloaded labels: 3"
    },
    "task": "Train and save the flower model from the lesson demo with {{n:3}} neighbours to {{s:\"flower-model.json\"}} as in the previous lesson. Write a function {{fn:loaded_summary}} that opens the file, reads it with {{fn:json.load}}, and returns the saved k, the number of training rows and the number of distinct labels. Call it and print the saved accuracy, loaded k, loaded rows and loaded labels: {{out:saved accuracy: 1.0\\nloaded k: 3\\nloaded rows: 9\\nloaded labels: 3}}",
    "expected": "saved accuracy: 1.0\nloaded k: 3\nloaded rows: 9\nloaded labels: 3",
    "hint": "Save the flower model, define loaded_summary with open and json.load, then print its three loaded numbers.",
    "require": {
      "re": /(?=[\s\S]*def\s+loaded_summary\s*\()(?=[\s\S]*json\.load\s*\()/,
      "message": "Write loaded_summary(path) and open the saved file with json.load()."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "predict three new rows",
    "ref": {
      "title": "predict from a loaded model",
      "text": "load(), convert train_X and train_y back to NumPy arrays. Use saved k and the same kNN vote to predict three new rows.",
      "code": "X_saved = np.array(saved[\"train_X\"])\ny_saved = np.array(saved[\"train_y\"])\npreds = knn_predict(X_saved, y_saved, new_rows, saved[\"k\"])",
      "line": "Load(), convert train_X and train_y back to NumPy arrays"
    },
    "lesson": {
      "lead": "Finish the saved model project. Train and save the flower model, then use a fresh function that loads only flower-model.json to predict three new flowers.",
      "steps": [
        "Train and save the flower model to flower-model.json.",
        "Write predict_from_file(path, new_rows): json.load the file, rebuild X and y, take its k, and run the kNN vote.",
        "Predict three new rows and print each row with its label."
      ],
      "code": "import json\nimport numpy as np\nimport pandas as pd\nmain_statement = pd.DataFrame({\n    \"species\": [\"daisy\", \"daisy\", \"daisy\", \"daisy\", \"rose\", \"rose\", \"rose\", \"rose\", \"tulip\", \"tulip\", \"tulip\", \"tulip\"],\n    \"petal_length\": [1.2, 1.4, 1.1, 1.3, 3.8, 4.0, 3.6, 4.2, 5.8, 6.0, 5.5, 6.2],\n    \"petal_width\": [0.2, 0.3, 0.2, 0.25, 1.1, 1.3, 1.0, 1.2, 2.0, 2.2, 1.8, 2.1]\n})\nX = np.column_stack([np.array(main_statement[\"petal_length\"]), np.array(main_statement[\"petal_width\"])])\ny = np.array(main_statement[\"species\"])\ntrain_idx = [0, 1, 2, 4, 5, 6, 8, 9, 10]\ntest_idx = [3, 7, 11]\nX_train, y_train = X[train_idx], y[train_idx]\nX_test, y_test = X[test_idx], y[test_idx]\ndef knn_predict(X_train, y_train, X_new, k):\n    distances = np.sqrt(((X_new[:, None, :] - X_train[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_train[nearest]\n    labels = []\n    for row in votes:\n        main_invoice, main_ledger = np.unique(row, return_counts=True)\n        labels.append(main_invoice[np.argmax(main_ledger)])\n    return np.array(labels)\npreds = knn_predict(X_train, y_train, X_test, 3)\naccuracy = float((preds == y_test).mean())\nmodel = {\"k\": 3, \"train_X\": X_train.tolist(), \"train_y\": y_train.tolist(), \"accuracy\": round(accuracy, 2)}\nwith open(\"flower-model.json\", \"w\") as main_logbook:\n    json.dump(model, main_logbook)\ndef predict_from_file(path, new_rows):\n    with open(path) as main_logbook:\n        saved = json.load(main_logbook)\n    X_saved = np.array(saved[\"train_X\"])\n    y_saved = np.array(saved[\"train_y\"])\n    k = saved[\"k\"]\n    distances = np.sqrt(((new_rows[:, None, :] - X_saved[None, :, :]) ** 2).sum(axis=2))\n    nearest = np.argsort(distances, axis=1)[:, :k]\n    votes = y_saved[nearest]\n    labels = []\n    for row in votes:\n        main_invoice, main_ledger = np.unique(row, return_counts=True)\n        labels.append(main_invoice[np.argmax(main_ledger)])\n    return np.array(labels)\nnew_rows = np.array([[1.4, 0.3], [4.1, 1.2], [5.9, 2.0]])\npred = predict_from_file(\"flower-model.json\", new_rows)\nwith open(\"flower-model.json\") as main_logbook:\n    loaded = json.load(main_logbook)\nprint(\"loaded k:\", loaded[\"k\"])\nfor row, label in zip(new_rows, pred):\n    print(f\"{row.tolist()} -> {label}\")",
      "tip": "The predictions use only the numbers stored in flower-model.json and the three new rows.",
      "output": "loaded k: 3\n[1.4, 0.3] -> daisy\n[4.1, 1.2] -> rose\n[5.9, 2.0] -> tulip"
    },
    "task": "Set the twelve flower rows in {{v:species}}, {{v:petal_length}} and {{v:petal_width}}, {{v:train_idx}} = [{{n:0}}, {{n:1}}, {{n:2}}, {{n:4}}, {{n:5}}, {{n:6}}, {{n:8}}, {{n:9}}, {{n:10}}], {{v:test_idx}} = [{{n:3}}, {{n:7}}, {{n:11}}], {{v:k}} = {{n:3}}, {{v:filename}} = {{s:\"flower-model.json\"}} and {{v:new_rows}} = [[{{n:1.4}}, {{n:0.3}}], [{{n:4.1}}, {{n:1.2}}], [{{n:5.9}}, {{n:2.0}}]]. Train the {{v:k}}-neighbour flower model with {{fn:knn_predict}}, save it to {{v:filename}} with {{fn:json.dump}}, then load it with {{fn:json.load}} and predict labels for {{v:new_rows}}. Print the loaded neighbour count and each new flower with its predicted label: {{out:loaded k: 3\\n[1.4, 0.3] -> daisy\\n[4.1, 1.2] -> rose\\n[5.9, 2.0] -> tulip}}.",
    "expected": "loaded k: 3\n[1.4, 0.3] -> daisy\n[4.1, 1.2] -> rose\n[5.9, 2.0] -> tulip",
    "hint": "Set the flower columns, indices, k, filename and new_rows, train with knn_predict, save the model dict with json.dump, load it with json.load, predict new_rows with knn_predict, then print loaded k and each row to label line.",
    "require": {
      "re": /(?=[\s\S]*\bspecies\s*=\s*\[)(?=[\s\S]*\bpetal_length\s*=\s*\[)(?=[\s\S]*\bpetal_width\s*=\s*\[)(?=[\s\S]*\btrain_idx\s*=\s*\[)(?=[\s\S]*\btest_idx\s*=\s*\[)(?=[\s\S]*\bk\s*=\s*\d)(?=[\s\S]*\bfilename\s*=\s*["'])(?=[\s\S]*\bnew_rows\s*=\s*\[)(?=[\s\S]*def knn_predict\s*\()(?=[\s\S]*np\.argsort\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Save with json.dump, load with json.load, predict with np.argsort, and print the results."
    }
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "toolkit report on fresh tables",
    "task": "Build the full report. Set {{v:flat_size}} = [{{n:45.0}}, {{n:60.0}}, {{n:75.0}}, {{n:90.0}}], {{v:flat_age}} = [{{n:10.0}}, {{n:5.0}}, {{n:2.0}}, {{n:1.0}}], {{v:flat_price}} = [{{n:95.0}}, {{n:140.0}}, {{n:178.0}}, {{n:210.0}}], {{v:flat_new}} = [{{n:65.0}}, {{n:4.0}}], {{v:lr}} = {{n:0.02}}, {{v:steps}} = {{n:500}} and {{v:flat_filename}} = {{s:\"lofts-final.csv\"}}. Save and read the flat CSV, print its row count, train on the first three rows with scaling and gradient descent using {{s:\"@\"}} and {{v:lr}}, and print the flat weights and price for {{v:flat_new}}. Set {{v:flower_species}} = [{{s:\"daisy\"}}, {{s:\"daisy\"}}, {{s:\"daisy\"}}, {{s:\"rose\"}}, {{s:\"rose\"}}, {{s:\"rose\"}}], {{v:petal_length}} = [{{n:1.2}}, {{n:1.4}}, {{n:1.1}}, {{n:3.9}}, {{n:4.1}}, {{n:4.0}}], {{v:petal_width}} = [{{n:0.2}}, {{n:0.3}}, {{n:0.2}}, {{n:1.1}}, {{n:1.2}}, {{n:1.0}}], {{v:train_idx}} = [{{n:0}}, {{n:1}}, {{n:3}}, {{n:4}}], {{v:test_idx}} = [{{n:2}}, {{n:5}}], {{v:k}} = {{n:3}}, {{v:new_flower}} = [{{n:2.0}}, {{n:0.5}}] and {{v:model_filename}} = {{s:\"toolbox-model.json\"}}. Train the flower model with {{fn:knn_predict}}, print the accuracy and the label for {{v:new_flower}}, save k, train features, train labels and accuracy to {{v:model_filename}}, load it and print the loaded k. Set {{v:months}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}] and {{v:sales}} = [{{n:50.0}}, {{n:55.0}}, {{n:53.0}}, {{n:62.0}}, {{n:68.0}}, {{n:70.0}}], fit a line and print the slope and next-month forecast. Set {{v:weather_day}}, {{v:weather_month}} and {{v:weather_temp}} with missing temperatures at {{v:missing_one}} = {{n:1}} and {{v:missing_two}} = {{n:4}}, {{v:bins}} = {{n:4}} and {{v:weather_filename}} = {{s:\"weather-final.png\"}}. Fill missing values with the mean, print both month means, save a histogram with {{v:bins}} bins, close it, print the saved filename and {{s:\"projects complete\"}}: {{out:flat rows: 4\\nflat weights: [18.01, -15.99]\\nflat price: 153.1\\nflower accuracy: 1.0\\nnew flower: daisy\\nloaded k: 3\\nmonth slope: 4.23\\nnext forecast: 74.5\\njan mean: 5.67\\nfeb mean: 8.33\\nsaved weather-final.png\\nprojects complete}}.",
    "expected": "flat rows: 4\nflat weights: [18.01, -15.99]\nflat price: 153.1\nflower accuracy: 1.0\nnew flower: daisy\nloaded k: 3\nmonth slope: 4.23\nnext forecast: 74.5\njan mean: 5.67\nfeb mean: 8.33\nsaved weather-final.png\nprojects complete",
    "require": {
      "re": /(?=[\s\S]*\bflat_size\s*=\s*\[)(?=[\s\S]*\bflat_age\s*=\s*\[)(?=[\s\S]*\bflat_price\s*=\s*\[)(?=[\s\S]*\bflat_new\s*=\s*\[)(?=[\s\S]*\blr\s*=\s*\d)(?=[\s\S]*\bsteps\s*=\s*\d)(?=[\s\S]*\bflat_filename\s*=\s*["'])(?=[\s\S]*\bflower_species\s*=\s*\[)(?=[\s\S]*\bpetal_length\s*=\s*\[)(?=[\s\S]*\bpetal_width\s*=\s*\[)(?=[\s\S]*\btrain_idx\s*=\s*\[)(?=[\s\S]*\btest_idx\s*=\s*\[)(?=[\s\S]*\bk\s*=\s*\d)(?=[\s\S]*\bnew_flower\s*=\s*\[)(?=[\s\S]*\bmodel_filename\s*=\s*["'])(?=[\s\S]*\bmonths\s*=\s*\[)(?=[\s\S]*\bsales\s*=\s*\[)(?=[\s\S]*\bweather_day\s*=\s*\[)(?=[\s\S]*\bweather_month\s*=\s*\[)(?=[\s\S]*\bweather_temp\s*=\s*\[)(?=[\s\S]*\bmissing_one\s*=\s*\d)(?=[\s\S]*\bmissing_two\s*=\s*\d)(?=[\s\S]*\bbins\s*=\s*\d)(?=[\s\S]*\bweather_filename\s*=\s*["'])(?=[\s\S]*to_csv\s*\(\s*flat_filename)(?=[\s\S]*pd\.read_csv\s*\(\s*flat_filename\s*\))(?=[\s\S]*@\s*w\s*\+\s*b)(?=[\s\S]*X_train_s\.T\s*@\s*miss)(?=[\s\S]*def knn_predict\s*\()(?=[\s\S]*np\.argsort\s*\([^)]*axis\s*=\s*1)(?=[\s\S]*np\.unique\s*\()(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*np\.polyfit\s*\()(?=[\s\S]*fillna\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*plt\.hist\s*\([^)]*bins\s*=\s*bins)(?=[\s\S]*plt\.savefig\s*\(\s*weather_filename\s*\))(?=[\s\S]*plt\.close\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Use CSV read and write, gradient descent with @, kNN with np.argsort, fillna(), a saved chart, json.dump and json.load."
    },
    "intro": "Build your own end-of-unit toolkit report from fresh flat, flower, month and weather tables you design.",
    "hint": "Set all inputs, write and read the flat CSV, run gradient descent with @, train and save/load the flower model with json, fit the sales line, fill weather gaps by setting missing indices to np.nan, save the histogram, then print the report lines."
  }
];
