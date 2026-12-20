// Testing on the Future: dated rows must be tested in date order.
// Position splits, row count checks, a train-only threshold, the overall
// mean and scale leaks, the honest score beside them, a baseline, rolling
// backtests with summaries and worst rows, and a twelve-row project.
// 33 lessons, six challenges and the exit last. All rows are fixed.

export const BACKTEST_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "random rows peek ahead",
    "ref": {
      "title": "random rows peek ahead",
      "text": "When rows arrive in date order, the newest rows are the future. A test set made of rows picked at random from the whole table puts some future rows on the train side.",
      "code": "rows = [(\"day 1\", 10), (\"day 2\", 12), (\"day 3\", 11), (\"day 4\", 13)]\ntest_idx = [1, 3]\nprint(\"test dates:\", [rows[slot][0] for slot in test_idx])\nprint(\"a test row inside the timeline lets the model peek at the future\")",
      "line": "When rows arrive in date order, the newest rows are the future"
    },
    "lesson": {
      "lead": "The idea: if the rows are days in date order, a test set made of rows picked at random lets the model peek at the future. Use ten dated rows and one fixed mixed test index list. Print which dates landed in test, which dates stayed in train, and whether any train date comes after the first test date.",
      "steps": [
        "Use the ten fixed dated rows. Set shuffled_test_idx = [1, 4, 8] for this bad split.",
        "Walk over the row positions. Put a date in test_dates when its position is in shuffled_test_idx, else in train_dates.",
        "Print the two date lists and whether max(train_dates) is later than min(test_dates)."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\nshuffled_test_idx = [1, 4, 8]\ntrain_dates = []\ntest_dates = []\nfor span in range(len(rows)):\n    if span in shuffled_test_idx:\n        test_dates.append(rows[span][0])\n    else:\n        train_dates.append(rows[span][0])\nprint(\"test dates:\", test_dates)\nprint(\"train dates:\", train_dates)\nprint(\"train goes past test:\", max(train_dates) > min(test_dates))\nprint(\"a shuffled test set lets the model peek at the future\")",
      "tip": "The test dates are 2026-03-02, 2026-03-05 and 2026-03-09. The train list still holds 2026-03-10, which is later than the first test date, so train goes past test is True. A fixed list of mixed positions keeps future rows on the train side.",
      "output": "test dates: ['2026-03-02', '2026-03-05', '2026-03-09']\ntrain dates: ['2026-03-01', '2026-03-03', '2026-03-04', '2026-03-06', '2026-03-07', '2026-03-08', '2026-03-10']\ntrain goes past test: True\na shuffled test set lets the model peek at the future\n"
    },
    "task": "Use these ten fixed dated rows: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Each row holds a date, a count and a label. Set {{v:shuffled_test_idx}} = [{{n:2}}, {{n:5}}, {{n:8}}]. Walk over the row positions and put a date in {{v:test_dates}} when its position is in {{v:shuffled_test_idx}}, otherwise in {{v:train_dates}}. Print the test dates, the train dates, whether the latest train date is later than the earliest test date, and {{s:\"a shuffled test set lets the model peek at the future\"}}. Show these exact output lines:\n{{out:test dates: ['2026-05-03', '2026-05-06', '2026-05-09']\\ntrain dates: ['2026-05-01', '2026-05-02', '2026-05-04', '2026-05-05', '2026-05-07', '2026-05-08', '2026-05-10']\\ntrain goes past test: true\\na shuffled test set lets the model peek at the future}}",
    "expected": "test dates: ['2026-05-03', '2026-05-06', '2026-05-09']\ntrain dates: ['2026-05-01', '2026-05-02', '2026-05-04', '2026-05-05', '2026-05-07', '2026-05-08', '2026-05-10']\ntrain goes past test: true\na shuffled test set lets the model peek at the future",
    "hint": "Check membership with if i in shuffled_test_idx. Compare max(train_dates) with min(test_dates).",
    "require": {
      "re": /shuffled_test_idx\s*=\s*\[[\s\S]*for\s+i\s+in\s+range\s*\(\s*len\s*\(\s*rows\s*\)\s*\)[\s\S]*if\s+i\s+in\s+shuffled_test_idx[\s\S]*train goes past test:[\s\S]*a shuffled test set lets the model peek at the future/,
      "message": "Split the dated rows by the mixed index list and test whether any train date comes after a test date.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "rows in date order",
    "ref": {
      "title": "rows in date order",
      "text": "A dated table has one row per day, sorted from oldest to newest. Each row holds a date, a count and a label.",
      "code": "rows = [(\"2026-03-01\", 10, 0), (\"2026-03-02\", 12, 0), (\"2026-03-03\", 11, 0)]\nprint(\"first date:\", rows[0][0])\nprint(\"the model says whether a day is busy from its count.\")",
      "line": "A dated table has one row per day, sorted from oldest to newest"
    },
    "lesson": {
      "lead": "Hard-code ten dated rows, each with a date, a count and a label. Check that the dates are already in order. Print the row count, the order check, the first and last dates, and one plain line saying what the model is for.",
      "steps": [
        "Use the ten fixed rows in date order. Each row is (date, count, label).",
        "Build dates = [row[0] for row in rows]. Check dates == sorted(dates).",
        "Print rows, dates in order, first date, last date, and the plain sentence about what the model does."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\ndates = [row[0] for row in rows]\nprint(\"rows:\", len(rows))\nprint(\"dates in order:\", dates == sorted(dates))\nprint(\"first date:\", rows[0][0], \"last date:\", rows[-1][0])\nprint(\"the model says whether a day is busy from its count.\")",
      "tip": "The ten rows run from 2026-03-01 to 2026-03-10 with no date out of place. Each row has a count and a busy label. The plain line says what the model is for, so the score later has a clear meaning.",
      "output": "rows: 10\ndates in order: True\nfirst date: 2026-03-01 last date: 2026-03-10\nthe model says whether a day is busy from its count.\n"
    },
    "task": "Use these ten fixed dated rows: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Build {{v:dates}} from the date column. Print the row count, whether the dates are in sorted order, the first and last dates, and {{s:\"the model says whether a day is busy from its count.\"}} Show these exact output lines:\n{{out:rows: 10\\ndates in order: true\\nfirst date: 2026-05-01 last date: 2026-05-10\\nthe model says whether a day is busy from its count.}}",
    "expected": "rows: 10\ndates in order: true\nfirst date: 2026-05-01 last date: 2026-05-10\nthe model says whether a day is busy from its count.",
    "hint": "The dates sort correctly because they use the same year and month with two-digit days.",
    "require": {
      "re": /dates\s*=\s*\[row\[0\]\s+for\s+row\s+in\s+rows\][\s\S]*dates in order:[\s\S]*first date:[\s\S]*the model says whether a day is busy from its count\./,
      "message": "Print the row count, sorted-date check, first and last date and the plain model sentence.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "split your own dated rows",
    "ref": {
      "title": "split by position",
      "text": "The simplest honest split for dated rows uses position. Take the first 8 rows for training and the last 4 rows for testing.",
      "code": "rows = list(range(1, 13))\ntrain = rows[:8]\ntest = rows[8:]\nprint(\"train:\", len(train), \"test:\", len(test))\nprint(\"no shuffling: train stays first\")",
      "line": "The simplest honest split for dated rows uses position"
    },
    "lesson": {
      "lead": "Use twelve dated rows. Split them by position with train = rows[:8] and test = rows[8:]. Print the train and test lengths, the first and last dates on each side, and the line that the order was kept with no shuffling.",
      "steps": [
        "Use the twelve fixed dated rows. Slice rows[:8] into train and rows[8:] into test.",
        "Print the train length with its first and last date, and the test length with its first and last date.",
        "Check that the twelve original dates stay in order across train then test."
      ],
      "code": "rows = [\n    (\"2026-08-01\", 10, 0),\n    (\"2026-08-02\", 12, 0),\n    (\"2026-08-03\", 11, 0),\n    (\"2026-08-04\", 13, 1),\n    (\"2026-08-05\", 12, 0),\n    (\"2026-08-06\", 14, 1),\n    (\"2026-08-07\", 12, 0),\n    (\"2026-08-08\", 12, 0),\n    (\"2026-08-09\", 15, 1),\n    (\"2026-08-10\", 13, 0),\n    (\"2026-08-11\", 14, 1),\n    (\"2026-08-12\", 16, 1)\n]\ntrain = rows[:8]\ntest = rows[8:]\nprint(\"train rows:\", len(train), \"first:\", train[0][0], \"last:\", train[-1][0])\nprint(\"test rows:\", len(test), \"first:\", test[0][0], \"last:\", test[-1][0])\nprint(\"all rows stay in date order:\", [row[0] for row in train + test] == sorted(row[0] for row in rows))\nprint(\"no shuffling: the first 8 rows train, the last 4 rows test\")",
      "tip": "The train slice holds the first 8 days, 2026-08-01 to 2026-08-08. The test slice holds the last 4 days, 2026-08-09 to 2026-08-12. Both slices stay in date order because no row moved. Position alone makes the cut.",
      "output": "train rows: 8 first: 2026-08-01 last: 2026-08-08\ntest rows: 4 first: 2026-08-09 last: 2026-08-12\nall rows stay in date order: True\nno shuffling: the first 8 rows train, the last 4 rows test\n"
    },
    "task": "Make your own list of at least six dated rows with the shape [{{v:date}}, {{v:value}}, {{v:label}}], using dates and values you choose. Split the list by position so the train part holds about two thirds of the rows. Print the train count, the test count and the test dates.",
    "expected": "",
    "hint": "Write rows = [[date, value, label], ...], pick a split point n, slice rows[:n] and rows[n:], then print the counts and test dates.",
    "intro": "Split a dated table you build yourself.",
    "open": true
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "row count and order checks",
    "ref": {
      "title": "row count and order checks",
      "text": "Before using a split, check it. The two lengths must add up to the full row count.",
      "code": "train = rows[:8]\ntest = rows[8:]\nprint(\"lengths add up:\", len(train) + len(test) == len(rows))\nprint(\"test comes after train:\", min(row[0] for row in test) > max(row[0] for row in train))",
      "line": "Before using a split, check it"
    },
    "lesson": {
      "lead": "Use the twelve dated rows and the same position split. Print the two lengths, then three checks: the lengths add up to the full count, every test row comes after every train row, and no date appears on both sides.",
      "steps": [
        "Slice train = rows[:8] and test = rows[8:].",
        "Check len(train) + len(test) == len(rows).",
        "Check min(test date) > max(train date). Check that the set of train dates and test dates share nothing."
      ],
      "code": "rows = [\n    (\"2026-08-01\", 10, 0),\n    (\"2026-08-02\", 12, 0),\n    (\"2026-08-03\", 11, 0),\n    (\"2026-08-04\", 13, 1),\n    (\"2026-08-05\", 12, 0),\n    (\"2026-08-06\", 14, 1),\n    (\"2026-08-07\", 12, 0),\n    (\"2026-08-08\", 12, 0),\n    (\"2026-08-09\", 15, 1),\n    (\"2026-08-10\", 13, 0),\n    (\"2026-08-11\", 14, 1),\n    (\"2026-08-12\", 16, 1)\n]\ntrain = rows[:8]\ntest = rows[8:]\ntrain_dates = {row[0] for row in train}\ntest_dates = {row[0] for row in test}\nprint(\"train:\", len(train), \"test:\", len(test))\nprint(\"lengths add up:\", len(train) + len(test) == len(rows))\nprint(\"test comes after train:\", min(test_dates) > max(train_dates))\nprint(\"no date on both sides:\", len(train_dates & test_dates) == 0)",
      "tip": "The lengths are 8 and 4, which add to 12. The earliest test date is 2026-08-09 and the latest train date is 2026-08-08, so test comes after train is True. The shared date set is empty, so no row leaked across the cut.",
      "output": "train: 8 test: 4\nlengths add up: True\ntest comes after train: True\nno date on both sides: True\n"
    },
    "task": "Use these twelve fixed dated trial: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:trial}}[:{{n:7}}] and {{v:test}} = {{v:trial}}[{{n:7}}:]. Build date sets {{v:train_dates}} and {{v:test_dates}}. Print the train and test lengths, then checks that the lengths add up, that the earliest test date comes after the latest train date, and that no date is on both sides. Show these exact output lines:\n{{out:train: 7 test: 5\\nlengths add up: true\\ntest comes after train: true\\nno date on both sides: true}}",
    "expected": "train: 7 test: 5\nlengths add up: true\ntest comes after train: true\nno date on both sides: true",
    "hint": "Use curly brace set comprehensions for both date sets and count their intersection.",
    "require": {
      "re": /train\s*=\s*trial\s*\[\s*:\s*7\s*\][\s\S]*test\s*=\s*trial\s*\[\s*7\s*:\s*\][\s\S]*train_dates\s*=\s*\{[\s\S]*test_dates\s*=\s*\{[\s\S]*lengths add up:[\s\S]*test comes after train:[\s\S]*no date on both sides:/,
      "message": "Check the split lengths, the date order between sides and that no date appears in both sets.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "a rule from train rows",
    "ref": {
      "title": "a rule from train rows",
      "text": "Learn one simple rule from the train rows only. Take the mean count of the train rows as a cut.",
      "code": "train = rows[:8]\ntest = rows[8:]\ncut = sum(row[1] for row in train) / len(train)\nprint(\"cut from train:\", round(cut, 2))",
      "line": "Learn one simple rule from the train rows only"
    },
    "lesson": {
      "lead": "Use the twelve dated rows, train = rows[:8] and test = rows[8:]. Compute the train mean count as cut, predict 1 when a test count is greater than cut, and score the predictions against the test labels. Print the cut, the test labels, the test predictions and the accuracy.",
      "steps": [
        "Use the twelve fixed dated rows. Slice the first 8 for train and the last 4 for test.",
        "Compute cut = sum(row[1] for row in train) / len(train). Build test_labels and test_preds from the test rows with count > cut.",
        "Count correct predictions and print the cut, labels, predictions and accuracy rounded to two decimals."
      ],
      "code": "rows = [\n    (\"2026-08-01\", 10, 0),\n    (\"2026-08-02\", 12, 0),\n    (\"2026-08-03\", 11, 0),\n    (\"2026-08-04\", 13, 1),\n    (\"2026-08-05\", 12, 0),\n    (\"2026-08-06\", 14, 1),\n    (\"2026-08-07\", 12, 0),\n    (\"2026-08-08\", 12, 0),\n    (\"2026-08-09\", 15, 1),\n    (\"2026-08-10\", 13, 0),\n    (\"2026-08-11\", 14, 1),\n    (\"2026-08-12\", 16, 1)\n]\ntrain = rows[:8]\ntest = rows[8:]\ncut = sum(row[1] for row in train) / len(train)\ntest_labels = [row[2] for row in test]\ntest_preds = [1 if row[1] > cut else 0 for row in test]\ncorrect = sum(pred == label for pred, label in zip(test_preds, test_labels))\nprint(\"train rows:\", len(train), \"test rows:\", len(test))\nprint(\"cut from train:\", round(cut, 2))\nprint(\"test labels:\", test_labels)\nprint(\"test predictions:\", test_preds)\nprint(\"test accuracy:\", round(correct / len(test), 2))",
      "tip": "The first 8 counts have a mean of 12.0. All 4 test counts are above 12, so every prediction is busy. Three of the four test labels are 1, so the accuracy is 0.75. The cut came from the train rows only and the score came from one pass over the test rows.",
      "output": "train rows: 8 test rows: 4\ncut from train: 12.0\ntest labels: [1, 0, 1, 1]\ntest predictions: [1, 1, 1, 1]\ntest accuracy: 0.75\n"
    },
    "task": "Use these twelve fixed dated probe: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:probe}}[:{{n:7}}] and {{v:test}} = {{v:probe}}[{{n:7}}:]. Set {{v:cut}} to the mean train count. Build {{v:test_labels}} from column {{n:2}} and {{v:test_preds}} with {{n:1}} when a test count is greater than {{v:cut}} else {{n:0}}. Count matches with {{fn:sum}} and a zip comprehension. Print the train and test lengths, the rounded cut, the test labels, the test predictions and the test accuracy rounded to two places. Show these exact output lines:\n{{out:train rows: 7 test rows: 5\\ncut from train: 22.0\\ntest labels: [1, 0, 1, 1, 1]\\ntest predictions: [1, 1, 1, 1, 1]\\ntest accuracy: 0.8}}",
    "expected": "train rows: 7 test rows: 5\ncut from train: 22.0\ntest labels: [1, 0, 1, 1, 1]\ntest predictions: [1, 1, 1, 1, 1]\ntest accuracy: 0.8",
    "hint": "The rule is learned from train probe only. Use row[1] for the count and row[2] for the label.",
    "require": {
      "re": /cut\s*=\s*sum\s*\(\s*row\[1\]\s+for\s+row\s+in\s+train\s*\)\s*\/\s*len\s*\(\s*train\s*\)[\s\S]*test_labels\s*=\s*\[row\[2\]\s+for\s+row\s+in\s+test\][\s\S]*test_preds\s*=\s*\[1\s+if\s+row\[1\]\s*>\s*cut\s+else\s+0\s+for\s+row\s+in\s+test\][\s\S]*test accuracy:/,
      "message": "Learn the mean cut on train probe, predict on test probe and print labels, predictions and accuracy.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your own dates, first split",
    "intro": "No new words. Pick ten dated rows and test one train-only rule.",
    "task": "Pick {{n:10}} rows of your own, each with a date, a count and a label {{n:0}} or {{n:1}}, saved in date order in a list called {{v:audit}}. Build {{v:dates}} from the rows and print the row count and whether the dates are in order. Slice {{v:train}} = {{v:audit}}[:{{n:6}}] and {{v:test}} = {{v:audit}}[{{n:6}}:]. Print both lengths, the lengths-add-up check and whether the test comes after train. Compute {{v:cut}} from the train counts only, print the rounded cut, predict {{n:1}} when a test count is above {{v:cut}}, and print the test accuracy rounded to two places. Pick your own dates, counts and labels.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*train\s*=\s*\w+\[:6\])(?=[\s\S]*test\s*=\s*\w+\[6:\])(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Split the rows into first six and last four, compute the cut from train, and print the checks and test accuracy."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "the overall mean leak",
    "ref": {
      "title": "the overall mean leak",
      "text": "A leak is when the test rows help make the rule they are scored on.",
      "code": "train_mean = sum(cycle[1] for cycle in rows[:6]) / 6\noverall_mean = sum(cycle[1] for cycle in rows) / len(rows)\nprint(\"train mean:\", round(train_mean, 2))\nprint(\"overall mean:\", round(overall_mean, 2))",
      "line": "A leak is when the test rows help make the rule they are scored on"
    },
    "lesson": {
      "lead": "Use the ten dated rows, with the first 6 for train and the last 4 for test. Compute the overall mean count from all ten rows and use it as the cut. Print the train mean, the overall mean and the leaked test accuracy, then the line that the test rows helped choose the cut.",
      "steps": [
        "Use the ten fixed dated rows. Slice train = rows[:6] and test = rows[6:].",
        "Compute train_mean from train and overall_mean from rows. Use count > cut as the rule.",
        "Score the cut overall_mean on the test rows and print its accuracy rounded to two decimals."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\ntrain = rows[:6]\ntest = rows[6:]\ntrain_mean = sum(session[1] for session in train) / len(train)\noverall_mean = sum(session[1] for session in rows) / len(rows)\ncorrect = 0\nfor date, count, label in test:\n    pred = 1 if count > overall_mean else 0\n    if pred == label:\n        correct += 1\nprint(\"train mean:\", round(train_mean, 2))\nprint(\"overall mean:\", round(overall_mean, 2))\nprint(\"leaked test score:\", round(correct / len(test), 2))\nprint(\"the test rows helped choose the overall mean\")",
      "tip": "The train mean is 12.0 and the overall mean is 13.0. With the cut at 13.0 the test count 13 is called quiet while the other three are called busy, so all four test rows are right and the leaked score is 1.0. The overall mean used the test rows, so that perfect score is not honest.",
      "output": "train mean: 12.0\noverall mean: 13.0\nleaked test score: 1.0\nthe test rows helped choose the overall mean\n"
    },
    "task": "Use these ten fixed dated check: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Slice {{v:train}} = {{v:check}}[:{{n:6}}] and {{v:test}} = {{v:check}}[{{n:6}}:]. Compute {{v:train_mean}} from train counts and {{v:overall_mean}} from all counts. Score the rule count above {{v:overall_mean}} on the test check and count correct predictions. Print the rounded train mean, the rounded overall mean, the leaked test score rounded to two places, and {{s:\"the test rows helped choose the overall mean\"}}. Show these exact output lines:\n{{out:train mean: 22.0\\noverall mean: 23.0\\nleaked test score: 1.0\\nthe test rows helped choose the overall mean}}",
    "expected": "train mean: 22.0\noverall mean: 23.0\nleaked test score: 1.0\nthe test rows helped choose the overall mean",
    "hint": "The overall mean uses all rows, including the test check, so the test score is leaked.",
    "require": {
      "re": /train_mean\s*=\s*sum\s*\(\s*row\[1\]\s+for\s+row\s+in\s+train\s*\)[\s\S]*overall_mean\s*=\s*sum\s*\(\s*row\[1\]\s+for\s+row\s+in\s+check\s*\)[\s\S]*leaked test score:[\s\S]*the test rows helped choose the overall mean/,
      "message": "Use the overall mean as the cut, score the test check and print the leaked score with the warning line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "honest beside leaked",
    "ref": {
      "title": "honest beside leaked",
      "text": "The honest version takes the same kind of number, a mean count, but from the train rows only. Use that train-only cut on the test rows once.",
      "code": "overall_mean = sum(row[1] for row in rows) / len(rows)\ntrain_mean = sum(row[1] for row in rows[:6]) / 6\nprint(\"leaked score:\", leaked)\nprint(\"honest score:\", honest)",
      "line": "The honest version takes the same kind of number, a mean count, but from the train rows only"
    },
    "lesson": {
      "lead": "Use the same ten dated rows. Score two cuts on the last 4 rows: the overall mean from all rows and the mean of the first 6 rows. Print the leaked score, the honest score and whether the honest score is lower than the leaked score.",
      "steps": [
        "Use the ten fixed dated rows. Slice train = rows[:6] and test = rows[6:].",
        "Write a small helper accuracy(cut) that predicts 1 when count > cut and returns the correct share on test.",
        "Print the leaked score from the overall mean, the honest score from the train mean, and the comparison."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\ntrain = rows[:6]\ntest = rows[6:]\ntrain_mean = sum(row[1] for row in train) / len(train)\noverall_mean = sum(row[1] for row in rows) / len(rows)\ndef accuracy(cut):\n    correct = 0\n    for date, count, label in test:\n        pred = 1 if count > cut else 0\n        if pred == label:\n            correct += 1\n    return round(correct / len(test), 2)\nleaked = accuracy(overall_mean)\nhonest = accuracy(train_mean)\nprint(\"leaked score:\", leaked)\nprint(\"honest score:\", honest)\nprint(\"honest lower than leaked:\", honest < leaked)\nprint(\"honest cut comes from train rows only\")",
      "tip": "The leaked cut 13.0 scores 1.0. The honest cut 12.0 calls all four test rows busy, missing the quiet row with count 13, so it scores 0.75. The honest score is printed right beside the leaked one and is lower, which is the honest picture.",
      "output": "leaked score: 1.0\nhonest score: 0.75\nhonest lower than leaked: True\nhonest cut comes from train rows only\n"
    },
    "task": "Use these ten fixed dated review: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Slice {{v:train}} = {{v:review}}[:{{n:6}}] and {{v:test}} = {{v:review}}[{{n:6}}:]. Compute {{v:train_mean}} and {{v:overall_mean}}. Write {{fn:accuracy}} that takes a cut, predicts {{n:1}} when count is above the cut else {{n:0}}, and returns the rounded test accuracy. Set {{v:leaked}} and {{v:honest}}, then print both scores, whether honest is lower than leaked, and {{s:\"honest cut comes from train rows only\"}}. Show these exact output lines:\n{{out:leaked score: 1.0\\nhonest score: 0.75\\nhonest lower than leaked: true\\nhonest cut comes from train rows only}}",
    "expected": "leaked score: 1.0\nhonest score: 0.75\nhonest lower than leaked: true\nhonest cut comes from train rows only",
    "hint": "Compare the two cuts on the same four test review. The honest cut uses only the first six review.",
    "require": {
      "re": /def\s+accuracy\s*\(\s*cut\s*\)[\s\S]*leaked\s*=\s*accuracy\s*\(\s*overall_mean\s*\)[\s\S]*honest\s*=\s*accuracy\s*\(\s*train_mean\s*\)[\s\S]*honest lower than leaked:/,
      "message": "Write an accuracy helper, score the leaked and honest cuts, and compare them.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "the scale leak example",
    "ref": {
      "title": "the scale leak example",
      "text": "The mean is not the only number that can leak. A minimum or a maximum taken from all rows lets the test rows set the scale.",
      "code": "all_counts = [period[1] for period in rows]\ntrain_counts = [period[1] for period in rows[:6]]\nprint(\"all min and max:\", min(all_counts), max(all_counts))\nprint(\"train min and max:\", min(train_counts), max(train_counts))",
      "line": "The mean is not the only number that can leak"
    },
    "lesson": {
      "lead": "Use the ten dated rows. Compare the minimum and maximum count from all ten rows with the minimum and maximum from the first 6 rows. Print both ranges, whether the test rows changed the range, and the line that using all rows would leak the future scale.",
      "steps": [
        "Use the ten fixed rows. Build all_counts from rows and train_counts from rows[:6].",
        "Find the minimum and maximum of each list.",
        "Print both pairs, compare them as tuples, and print the plain warning line."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\nall_counts = [term[1] for term in rows]\ntrain_counts = [term[1] for term in rows[:6]]\nall_range = (min(all_counts), max(all_counts))\ntrain_range = (min(train_counts), max(train_counts))\nprint(\"all rows min and max:\", all_range[0], all_range[1])\nprint(\"train rows min and max:\", train_range[0], train_range[1])\nprint(\"test rows changed the range:\", all_range != train_range)\nprint(\"using all rows would leak the future scale\")",
      "tip": "All ten counts range from 10 to 16, but the first 6 range only from 10 to 14. The test rows pushed the top to 16, so test rows changed the range is True. A scale built from 10 to 16 already knows the future test rows. Here the numbers are only an example of the leak, not a new scaling lesson.",
      "output": "all rows min and max: 10 16\ntrain rows min and max: 10 14\ntest rows changed the range: True\nusing all rows would leak the future scale\n"
    },
    "task": "Use these ten fixed dated rows: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Build {{v:all_counts}} from all counts and {{v:train_counts}} from the first {{n:6}} rows only. Set {{v:all_range}} and {{v:train_range}} to the minimum and maximum count pairs. Print the all-rows range, the train-rows range, whether the test rows changed the range, and {{s:\"using all rows would leak the future scale\"}}. Show these exact output lines:\n{{out:all rows min and max: 20 26\\ntrain rows min and max: 20 24\\ntest rows changed the range: true\\nusing all rows would leak the future scale}}",
    "expected": "all rows min and max: 20 26\ntrain rows min and max: 20 24\ntest rows changed the range: true\nusing all rows would leak the future scale",
    "hint": "Use min and max on each count list. Compare the two ranges as tuples.",
    "require": {
      "re": /all_range\s*=\s*\(\s*min\s*\(\s*all_counts\s*\)\s*,\s*max\s*\(\s*all_counts\s*\)\s*\)[\s\S]*train_range\s*=\s*\(\s*min\s*\(\s*train_counts\s*\)\s*,\s*max\s*\(\s*train_counts\s*\)\s*\)[\s\S]*test rows changed the range:[\s\S]*using all rows would leak the future scale/,
      "message": "Compare the count ranges from all rows and train rows and print the scale-leak warning.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a train-only threshold",
    "ref": {
      "title": "a train-only threshold",
      "text": "A threshold rule turns a count into a busy or quiet answer. Choose the threshold from the train rows.",
      "code": "cut = sum(row[1] for row in rows[:6]) / 6\npreds = [1 if row[1] > cut else 0 for row in rows[6:]]\nprint(\"predictions:\", preds)",
      "line": "A threshold rule turns a count into a busy or quiet answer"
    },
    "lesson": {
      "lead": "Use the ten dated rows. Learn cut from the first 6 rows only. Build the test labels and test predictions for the last 4 rows, count how many match, and print the cut, labels, predictions, match count and accuracy.",
      "steps": [
        "Use the ten fixed rows with train = rows[:6] and test = rows[6:].",
        "Compute cut from train counts. Build test_labels and test_preds = [1 if count > cut else 0 for each test row].",
        "Count correct = sum(pred == label for pred, label in zip(test_preds, test_labels)).",
        "Print the cut rounded, the labels, the predictions, correct out of the test count, and the accuracy rounded."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\ntrain = rows[:6]\ntest = rows[6:]\ncut = sum(row[1] for row in train) / len(train)\ntest_labels = [row[2] for row in test]\ntest_preds = [1 if row[1] > cut else 0 for row in test]\ncorrect = sum(pred == label for pred, label in zip(test_preds, test_labels))\nprint(\"cut from train:\", round(cut, 2))\nprint(\"test labels:\", test_labels)\nprint(\"test predictions:\", test_preds)\nprint(\"correct:\", correct, \"of\", len(test))\nprint(\"test accuracy:\", round(correct / len(test), 2))",
      "tip": "The train mean is 12.0. Every test count is above 12, so every prediction is 1. The test labels are 1, 0, 1 and 1, so three of four rows match and the accuracy is 0.75. The threshold and the score use separate rows.",
      "output": "cut from train: 12.0\ntest labels: [1, 0, 1, 1]\ntest predictions: [1, 1, 1, 1]\ncorrect: 3 of 4\ntest accuracy: 0.75\n"
    },
    "task": "Use these ten fixed dated exam: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Slice {{v:train}} = {{v:exam}}[:{{n:6}}] and {{v:test}} = {{v:exam}}[{{n:6}}:]. Compute {{v:cut}} from train counts only. Build {{v:test_labels}} and {{v:test_preds}} using {{n:1}} when count is above the cut else {{n:0}}, and count matches {{v:correct}}. Print the rounded cut, test labels, test predictions, the match count out of the test row count, and test accuracy rounded to two places. Show these exact output lines:\n{{out:cut from train: 22.0\\ntest labels: [1, 0, 1, 1]\\ntest predictions: [1, 1, 1, 1]\\ncorrect: 3 of 4\\ntest accuracy: 0.75}}",
    "expected": "cut from train: 22.0\ntest labels: [1, 0, 1, 1]\ntest predictions: [1, 1, 1, 1]\ncorrect: 3 of 4\ntest accuracy: 0.75",
    "hint": "Use row[2] for the test label and row[1] for the count. Print correct with the word of and len(test).",
    "require": {
      "re": /cut\s*=\s*sum\s*\(\s*row\[1\]\s+for\s+row\s+in\s+train\s*\)[\s\S]*test_labels\s*=\s*\[row\[2\][\s\S]*test_preds\s*=\s*\[1\s+if\s+row\[1\]\s*>\s*cut[\s\S]*correct:[\s\S]*test accuracy:/,
      "message": "Fit the threshold on train, predict on test and print the cut, labels, predictions, match count and accuracy.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "baseline on your own labels",
    "ref": {
      "title": "the majority baseline",
      "text": "A baseline is the simple answer a real model must beat. For a busy or quiet label, the baseline always predicts the most common label in the train rows.",
      "code": "train_labels = [row[2] for row in rows[:6]]\nprint(\"train label ones:\", sum(train_labels))\nprint(\"baseline: most common train label\")",
      "line": "A baseline is the simple answer a real model must beat"
    },
    "lesson": {
      "lead": "Use the ten dated rows. Count the 0 and 1 labels in the first 6 rows and pick the most common label as the baseline. Score that baseline on the last 4 rows. Score the honest train-mean threshold on the same rows and print both accuracies and whether the honest rule beats the baseline.",
      "steps": [
        "Use the ten fixed rows with train = rows[:6] and test = rows[6:].",
        "Count zero labels and one labels in train with one loop. The baseline is 1 only when ones is greater than zeros, else 0.",
        "Score the baseline on test labels. Score the honest rule using cut = mean train counts and count > cut.",
        "Print both train label counts, the baseline label and accuracy, the honest accuracy, and honest beats baseline."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\ntrain = rows[:6]\ntest = rows[6:]\ncounts = {0: 0, 1: 0}\nfor date, count, label in train:\n    counts[label] += 1\nbaseline = 1 if counts[1] > counts[0] else 0\ncorrect_baseline = 0\nfor date, count, label in test:\n    if baseline == label:\n        correct_baseline += 1\nbaseline_score = round(correct_baseline / len(test), 2)\ncut = sum(row[1] for row in train) / len(train)\ncorrect_honest = 0\nfor date, count, label in test:\n    pred = 1 if count > cut else 0\n    if pred == label:\n        correct_honest += 1\nhonest_score = round(correct_honest / len(test), 2)\nprint(\"train zero labels:\", counts[0], \"train one labels:\", counts[1])\nprint(\"baseline label:\", baseline)\nprint(\"baseline accuracy:\", baseline_score)\nprint(\"honest accuracy:\", honest_score)\nprint(\"honest beats baseline:\", honest_score > baseline_score)",
      "tip": "The first 6 labels are 0, 0, 0, 1, 1 and 0, so zero wins 4 to 2 and the baseline always says 0. On the test labels 1, 0, 1 and 1 it is right only once, for 0.25. The honest threshold rule is right three times, for 0.75, so it beats the baseline.",
      "output": "train zero labels: 4 train one labels: 2\nbaseline label: 0\nbaseline accuracy: 0.25\nhonest accuracy: 0.75\nhonest beats baseline: True\n"
    },
    "task": "Make your own list of at least eight dated rows with labels you choose ({{n:0}} or {{n:1}}). Pick the majority label as your baseline, predict it for every held-back row, and print the baseline label and its accuracy.",
    "expected": "",
    "hint": "Split rows into train and test, count the zeros and ones in train, pick the larger as the baseline, then score it on test.",
    "intro": "The majority label is a simple baseline. Try it on your own rows.",
    "open": true
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "your own quiz, honest cut",
    "intro": "No new words. Pick ten dated rows and compare a leaked cut with an honest one.",
    "task": "Pick {{n:10}} rows of your own, each with a date, a count and a label {{n:0}} or {{n:1}}, saved in date order in a list called {{v:quiz}}. Slice {{v:train}} = {{v:quiz}}[:{{n:6}}] and {{v:test}} = {{v:quiz}}[{{n:6}}:]. Compute {{v:train_mean}} and {{v:overall_mean}}. Write {{fn:accuracy}} for a cut on test. Set {{v:leaked}} using the overall mean and {{v:honest}} using the train mean. Count zero and one labels in train with a dictionary, pick {{v:baseline}} as the most common label, and score it on test as {{v:baseline_score}}. Print the rounded means, leaked and honest scores, whether honest is lower, the baseline label and accuracy, and whether honest beats baseline. Use your own dates, counts and labels.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+accuracy\s*\()(?=[\s\S]*train\s*=\s*\w+\[:6\])(?=[\s\S]*test\s*=\s*\w+\[6:\])(?=[\s\S]*for\s+\w+\s+in\s+)(?=[\s\S]*print\s*\()/,
      "message": "Split at six, write accuracy(cut, rows), use the train mean for the honest score and score the train majority label on test."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "rolling one step ahead",
    "ref": {
      "title": "rolling one step ahead",
      "text": "A rolling backtest tests the rule the way real days arrive. Train on the first 6 rows and test the 7th row.",
      "code": "train = rows[:6]\ntest_row = rows[6]\nprint(\"step 1 trains on\", len(train), \"rows and tests\", test_row[0])",
      "line": "A rolling backtest tests the rule the way real days arrive"
    },
    "lesson": {
      "lead": "Use the ten dated rows. Start with the first 6 rows as train and test row 7. Then add one row to train and test the next row, until row 10 is tested. Print an aligned header and one line per step: step, test date, cut, prediction, label and score.",
      "steps": [
        "Use the ten fixed rows. Loop i over range(6, 10), with train = rows[:i] and test row rows[i].",
        "Compute cut from the train counts. Predict 1 when the test count is greater than cut else 0.",
        "Set score to 1.0 when pred equals label, else 0.0. Step is i - 5.",
        "Print the header \"step\".ljust(6) + \"date\".ljust(12) + \"cut\".rjust(8) + \"pred\".rjust(6) + \"label\".rjust(7) + \"score\".rjust(7)."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\nheader = \"step\".ljust(6) + \"date\".ljust(12) + \"cut\".rjust(8) + \"pred\".rjust(6) + \"label\".rjust(7) + \"score\".rjust(7)\nprint(header)\nfor i in range(6, 10):\n    train = rows[:i]\n    date, count, label = rows[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count > cut else 0\n    score = 1.0 if pred == label else 0.0\n    step = i - 5\n    print(str(step).ljust(6) + date.ljust(12) + str(round(cut, 2)).rjust(8) + str(pred).rjust(6) + str(label).rjust(7) + str(score).rjust(7))",
      "tip": "Step 1 trains on the first 6 rows with cut 12.0 and tests 2026-03-07, where count 15 is called busy and the label is 1, so the score is 1.0. Step 2 uses cut 12.43 on 2026-03-08, where count 13 is still called busy but the label is 0, so the score is 0.0. The train list grows by one row each step and never contains a later row.",
      "output": "step  date             cut  pred  label  score\n1     2026-03-07      12.0     1      1    1.0\n2     2026-03-08     12.43     1      0    0.0\n3     2026-03-09      12.5     1      1    1.0\n4     2026-03-10     12.67     1      1    1.0\n"
    },
    "task": "Use these ten fixed dated drill: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Loop {{v:i}} over {{fn:range}} from {{n:6}} up to {{n:10}}. For each step use {{v:train}} = {{v:drill}}[:{{v:i}}] and test row {{v:drill}}[{{v:i}}]. Compute {{v:cut}} as the mean train count, {{v:pred}} from count above the cut, {{v:score}} as {{n:1}} or {{n:0}}, and {{v:step}} = {{v:i}} - {{n:5}}. Print an aligned header for step, date, cut, pred, label and score, then one aligned row per step. Show these exact output lines:\n{{out:step date cut pred label score\\n1 2026-05-07 22.0 1 1 1.0\\n2 2026-05-08 22.43 1 0 0.0\\n3 2026-05-09 22.5 1 1 1.0\\n4 2026-05-10 22.67 1 1 1.0}}",
    "expected": "step date cut pred label score\n1 2026-05-07 22.0 1 1 1.0\n2 2026-05-08 22.43 1 0 0.0\n3 2026-05-09 22.5 1 1 1.0\n4 2026-05-10 22.67 1 1 1.0",
    "hint": "Use widths 6, 12, 8, 6, 7 and 7 with ljust and rjust. Round cut to two places for display.",
    "require": {
      "re": /for\s+i\s+in\s+range\s*\(\s*6\s*,\s*10\s*\)[\s\S]*step\s*=\s*i\s*-\s*5[\s\S]*\.ljust\s*\(\s*6\s*\)[\s\S]*\.ljust\s*\(\s*12\s*\)/,
      "message": "Run the rolling loop from row 7 to row 10 and print the aligned step table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "one score per step",
    "ref": {
      "title": "one score per step",
      "text": "A backtest is useful when its steps are collected. Start with an empty scores list.",
      "code": "scores = []\nfor i in range(6, 10):\n    scores.append(score)\nprint(\"count:\", len(scores), \"mean:\", round(sum(scores) / len(scores), 2))",
      "line": "A backtest is useful when its steps are collected"
    },
    "lesson": {
      "lead": "Use the ten dated rows and the same rolling loop from rows 7 to 10. Start with scores = []. Append one score per step, then print the scores list, the step count and the mean score rounded to two decimals.",
      "steps": [
        "Use the ten fixed rows. Start with scores = [].",
        "Loop i over range(6, 10). Train on rows[:i], test rows[i], and append 1.0 when pred equals label else 0.0.",
        "Print the scores list, len(scores), and round(sum(scores) / len(scores), 2)."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\nscores = []\nfor i in range(6, 10):\n    train = rows[:i]\n    date, count, label = rows[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count > cut else 0\n    scores.append(1.0 if pred == label else 0.0)\nprint(\"scores:\", scores)\nprint(\"count:\", len(scores))\nprint(\"mean score:\", round(sum(scores) / len(scores), 2))",
      "tip": "The four steps score 1.0, 0.0, 1.0 and 1.0. The list has 4 entries, so the count is 4. The sum is 3.0 and the mean is 0.75. Each entry in the list came from exactly one later row tested after its train rows.",
      "output": "scores: [1.0, 0.0, 1.0, 1.0]\ncount: 4\nmean score: 0.75\n"
    },
    "task": "Use these ten fixed dated sweep: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Start with {{v:scores}} = []. Loop {{v:i}} over {{fn:range}} from {{n:6}} up to {{n:10}}, with {{v:train}} = {{v:sweep}}[:{{v:i}}], compute the train mean cut, predict {{n:1}} when the test count is above the cut else {{n:0}}, and append {{n:1}} when the prediction matches the label else {{n:0}}. Print the scores list, the step count and the mean score rounded to two places. Show these exact output lines:\n{{out:scores: [1.0, 0.0, 1.0, 1.0]\\ncount: 4\\nmean score: 0.75}}",
    "expected": "scores: [1.0, 0.0, 1.0, 1.0]\ncount: 4\nmean score: 0.75",
    "hint": "Append one score inside the loop, then divide their sum by len(scores).",
    "require": {
      "re": /scores\s*=\s*\[\][\s\S]*for\s+i\s+in\s+range\s*\(\s*6\s*,\s*10\s*\)[\s\S]*scores\.append\s*\(\s*1\.0\s+if\s+pred\s*==\s*label\s+else\s+0\.0\s*\)[\s\S]*mean score:/,
      "message": "Collect one rolling score per step and print the scores, count and mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "the step summary table",
    "ref": {
      "title": "the step summary table",
      "text": "The summary of a rolling backtest has four numbers: the step count, the mean of the scores, the best step and the worst step. Print them as a short aligned table.",
      "code": "print(\"step\".ljust(6) + \"date\".ljust(12) + \"score\".rjust(7))\nprint(\"count\".ljust(10) + str(len(scores)).rjust(6))",
      "line": "The summary of a rolling backtest has four numbers: the step count, the mean of the scores,…"
    },
    "lesson": {
      "lead": "Use the ten dated rows. Run the rolling loop and keep one record per step with step, date and score. Print an aligned step table, then a short aligned summary table with lines for count, mean, best step and worst step.",
      "steps": [
        "Use the ten fixed rows. Loop i over range(6, 10), compute cut, pred and score, and store (step, date, score) in records.",
        "Build scores from records. Find best step and worst step with a loop, keeping the earliest step when scores tie.",
        "Print the header \"step\".ljust(6) + \"date\".ljust(12) + \"score\".rjust(7) and one row per record.",
        "Print summary rows with name.ljust(10) + str(value).rjust(6) for count, mean, best step and worst step."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\nrecords = []\nfor i in range(6, 10):\n    train = rows[:i]\n    date, count, label = rows[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count > cut else 0\n    score = 1.0 if pred == label else 0.0\n    records.append((i - 5, date, score))\nscores = [record[2] for record in records]\nbest_step = records[0][0]\nbest_score = records[0][2]\nworst_step = records[0][0]\nworst_score = records[0][2]\nfor step, date, score in records[1:]:\n    if score > best_score:\n        best_step = step\n        best_score = score\n    if score < worst_score:\n        worst_step = step\n        worst_score = score\nprint(\"step\".ljust(6) + \"date\".ljust(12) + \"score\".rjust(7))\nfor step, date, score in records:\n    print(str(step).ljust(6) + date.ljust(12) + str(score).rjust(7))\nsummary = [(\"count\", len(scores)), (\"mean\", round(sum(scores) / len(scores), 2)), (\"best step\", best_step), (\"worst step\", worst_step)]\nfor name, value in summary:\n    print(name.ljust(10) + str(value).rjust(6))",
      "tip": "The step table lists the four test days with scores 1.0, 0.0, 1.0 and 1.0. The summary table shows count 4, mean 0.75, best step 1 and worst step 2. Step 1 and step 3 both score 1.0, so the earliest one, step 1, is the best step. Step 2 is the only zero, so it is the worst step.",
      "output": "step  date          score\n1     2026-03-07      1.0\n2     2026-03-08      0.0\n3     2026-03-09      1.0\n4     2026-03-10      1.0\ncount          4\nmean        0.75\nbest step      1\nworst step     2\n"
    },
    "task": "Use these ten fixed dated rows: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Run the rolling loop from {{n:6}} up to {{n:10}} and store a record for each step as {{v:step}}, the test date and the score. Build {{v:scores}} from the records. Find {{v:best_step}} and {{v:worst_step}} using strict greater-than and less-than checks so the earliest step wins a tie. Print an aligned step table with headers step, date and score, then an aligned summary table with rows for count, mean, best step and worst step. Show these exact output lines:\n{{out:step date score\\n1 2026-05-07 1.0\\n2 2026-05-08 0.0\\n3 2026-05-09 1.0\\n4 2026-05-10 1.0\\ncount 4\\nmean 0.75\\nbest step 1\\nworst step 2}}",
    "expected": "step date score\n1 2026-05-07 1.0\n2 2026-05-08 0.0\n3 2026-05-09 1.0\n4 2026-05-10 1.0\ncount 4\nmean 0.75\nbest step 1\nworst step 2",
    "hint": "Use widths 6, 12 and 7 for the step table, and 10 and 6 for summary names and values.",
    "require": {
      "re": /records\s*=\s*\[\][\s\S]*for\s+i\s+in\s+range\s*\(\s*6\s*,\s*10\s*\)[\s\S]*best_step[\s\S]*worst_step[\s\S]*step.*date.*score[\s\S]*best step[\s\S]*worst step/,
      "message": "Store rolling records, find the earliest best and worst steps, print the step table and the summary table.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "the worst step row",
    "ref": {
      "title": "the worst step row",
      "text": "The worst step matters more than the mean. It names the day where the rule was most wrong.",
      "code": "worst = records[worst_index]\nprint(\"worst step:\", worst[0], \"date:\", worst[1])\nprint(\"look at this row: count\", worst[3], \"label\", worst[4])",
      "line": "The worst step matters more than the mean"
    },
    "lesson": {
      "lead": "Use the ten dated rows. Run the rolling loop, keep step, date, count, label, cut, pred and score for each row. Find the earliest step with the lowest score. Print the worst step and date, then print the row details: count, label, cut and prediction, with a plain line saying to look at the row.",
      "steps": [
        "Use the ten fixed rows and loop i over range(6, 10). Store a tuple per step with step, date, count, label, round(cut, 2), pred and score.",
        "Find the record with the lowest score, keeping the earliest step on a tie.",
        "Print the worst step with its date, then count, label, cut and predicted, then the plain line about looking at the row."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\nrecords = []\nfor i in range(6, 10):\n    train = rows[:i]\n    date, count, label = rows[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count > cut else 0\n    score = 1.0 if pred == label else 0.0\n    records.append((i - 5, date, count, label, round(cut, 2), pred, score))\nworst = records[0]\nfor record in records[1:]:\n    if record[6] < worst[6]:\n        worst = record\nstep, date, count, label, cut, pred, score = worst\nprint(\"worst step:\", step, \"date:\", date)\nprint(\"row count:\", count, \"label:\", label, \"predicted:\", pred, \"cut:\", cut)\nprint(\"score:\", score)\nprint(\"look at this row: the count sat above the cut but the day was quiet\")",
      "tip": "The lowest score is 0.0 at step 2, on 2026-03-08. The count is 13, the label is 0 and the cut is 12.43, so the rule predicted 1. Looking at the row shows the cut is just below 13 on a quiet day. That is more useful than only knowing the mean score.",
      "output": "worst step: 2 date: 2026-03-08\nrow count: 13 label: 0 predicted: 1 cut: 12.43\nscore: 0.0\nlook at this row: the count sat above the cut but the day was quiet\n"
    },
    "task": "Use these ten fixed dated rows: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Run the rolling loop from {{n:6}} up to {{n:10}} and store for each step: step, date, count, label, rounded cut, prediction and score. Find {{v:worst}}, the earliest record with the lowest score, unpack it, and print the worst step and date, then the row count, label, predicted value, cut, score, and {{s:\"look at this row: the count sat above the cut but the day was quiet\"}}. Show these exact output lines:\n{{out:worst step: 2 date: 2026-05-08\\nrow count: 23 label: 0 predicted: 1 cut: 22.43\\nscore: 0.0\\nlook at this row: the count sat above the cut but the day was quiet}}",
    "expected": "worst step: 2 date: 2026-05-08\nrow count: 23 label: 0 predicted: 1 cut: 22.43\nscore: 0.0\nlook at this row: the count sat above the cut but the day was quiet",
    "hint": "Update worst only when record[6] is strictly lower, so ties keep the earlier step.",
    "require": {
      "re": /records\.append\s*\(\s*\(\s*i\s*-\s*5,\s*date,\s*count,\s*label,\s*round\s*\(\s*cut\s*,\s*2\s*\),\s*pred,\s*score\s*\)\s*\)[\s\S]*worst\s*=\s*records\[0\][\s\S]*worst step:[\s\S]*row count:[\s\S]*look at this row:/,
      "message": "Store full rolling records, find the earliest worst row and print its details and the look-at-this-row line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "keep newest rows back",
    "ref": {
      "title": "keep newest rows back",
      "text": "The rule of thumb in plain words: keep the newest rows back, score on them once, and never tune on them. The newest rows act like days that have not happened yet.",
      "code": "sentence = \"keep the newest rows back, score on them once, and never tune on them.\"\nprint(sentence)",
      "line": "The rule of thumb in plain words: keep the newest rows back, score on them once, and never…"
    },
    "lesson": {
      "lead": "Use the ten dated rows. Hold back the last 4 rows as test. Print how many rows are held back, that they are scored once, and that none are used for tuning. Print the rule of thumb sentence in full.",
      "steps": [
        "Use the ten fixed rows. Set test = rows[6:] and leave the last 4 rows out of every decision.",
        "Print test rows, scored once, and used for tuning with the values 4, 1 and 0.",
        "Print the exact sentence: keep the newest rows back, score on them once, and never tune on them."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\ntest = rows[6:]\nprint(\"test rows:\", len(test))\nprint(\"scored once:\", 1)\nprint(\"used for tuning:\", 0)\nprint(\"keep the newest rows back, score on them once, and never tune on them.\")",
      "tip": "The last 4 rows are held back. They are scored once and used for tuning zero times. The rule of thumb is short on purpose: keeping the newest rows back only works if you leave them alone until the single score.",
      "output": "test rows: 4\nscored once: 1\nused for tuning: 0\nkeep the newest rows back, score on them once, and never tune on them.\n"
    },
    "task": "Use these ten fixed dated rows: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Hold back the last {{n:4}} rows as {{v:test}} = {{v:rows}}[{{n:6}}:]. Print the test row count, the number of times the test rows are scored once, the number of test rows used for tuning, and {{s:\"keep the newest rows back, score on them once, and never tune on them.\"}} Show these exact output lines:\n{{out:test rows: 4\\nscored once: 1\\nused for tuning: 0\\nkeep the newest rows back, score on them once, and never tune on them.}}",
    "expected": "test rows: 4\nscored once: 1\nused for tuning: 0\nkeep the newest rows back, score on them once, and never tune on them.",
    "hint": "Use len(test) for the row count. The two fixed counts are 1 for scored once and 0 for used in tuning.",
    "require": {
      "re": /test\s*=\s*rows\s*\[\s*6\s*:\s*\][\s\S]*test rows:[\s\S]*scored once:[\s\S]*used for tuning:[\s\S]*keep the newest rows back/,
      "message": "Set test to the last four rows and print the held-back count, scoring count, tuning count and rule of thumb.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "six rows, honest score lower",
    "intro": "A rolling check where the test days dip below the train days.",
    "task": "Use these six rows: [{{s:\"2028-04-01\"}}, {{n:16}}, {{n:0}}], [{{s:\"2028-04-02\"}}, {{n:14}}, {{n:0}}], [{{s:\"2028-04-03\"}}, {{n:15}}, {{n:0}}], [{{s:\"2028-04-04\"}}, {{n:12}}, {{n:1}}], [{{s:\"2028-04-05\"}}, {{n:11}}, {{n:1}}], [{{s:\"2028-04-06\"}}, {{n:14}}, {{n:1}}]. Split {{v:train}} = {{v:rows}}[:{{n:3}}] and {{v:test}} = {{v:rows}}[{{n:3}}:]. Predict {{n:1}} if the value is above the cut, else {{n:0}}; round to 2 places. Print row count, date order, split sizes, test-after-train, train mean, all mean, leaked score (all cut), honest score (train cut), majority train label, its accuracy, whether honest beats it. Loop {{n:3}} to {{n:6}} on past rows; print table, scores, count, mean score, first worst step: {{out:rows: 6 dates ok: true train: 3 test: 3 test after train: true\\ntrain mean: 15.0 all mean: 13.67\\nleaked score: 0.33 honest score: 0.0\\nbaseline label: 0 accuracy: 0.0 honest beats baseline: false\\nstep date cut pred label score\\n1 2028-04-04 15.0 0 1 0.0\\n2 2028-04-05 14.25 0 1 0.0\\n3 2028-04-06 13.6 1 1 1.0\\nscores: [0.0, 0.0, 1.0] count: 3 mean score: 0.33\\nworst step: 1}}",
    "expected": "rows: 6 dates ok: true train: 3 test: 3 test after train: true\ntrain mean: 15.0 all mean: 13.67\nleaked score: 0.33 honest score: 0.0\nbaseline label: 0 accuracy: 0.0 honest beats baseline: false\nstep date cut pred label score\n1 2028-04-04 15.0 0 1 0.0\n2 2028-04-05 14.25 0 1 0.0\n3 2028-04-06 13.6 1 1 1.0\nscores: [0.0, 0.0, 1.0] count: 3 mean score: 0.33\nworst step: 1",
    "require": {
      "re": /(?=[\s\S]*sum\s*\()(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*3\s*,\s*6\s*\))(?=[\s\S]*\[:3\])(?=[\s\S]*\[3:\])/,
      "message": "Split rows[:3] and rows[3:], use sum() over past rows, and loop with range(3, 6)."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "test rows pull the cut",
    "ref": {
      "title": "test rows pull the cut",
      "text": "Why does the overall mean leak help the test score? The test rows are in the overall mean, so the overall mean sits closer to the test mean than the train mean does.",
      "code": "test_mean = sum(epoch[1] for epoch in rows[6:]) / 4\nprint(\"test mean:\", round(test_mean, 2))\nprint(\"the overall mean moves toward the test rows\")",
      "line": "Why does the overall mean leak help the test score"
    },
    "lesson": {
      "lead": "Use the ten dated rows with first 6 train and last 4 test. Compute the train mean, overall mean and test mean of counts. Print all three means and whether the overall mean is closer to the test mean than the train mean is.",
      "steps": [
        "Use the ten fixed rows. Slice train = rows[:6] and test = rows[6:].",
        "Compute train_mean, overall_mean and test_mean from counts.",
        "Print the three means rounded to two decimals, the comparison abs(test_mean - overall_mean) < abs(test_mean - train_mean), and the plain line that the overall mean moved toward test."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\ntrain = rows[:6]\ntest = rows[6:]\ntrain_mean = sum(season[1] for season in train) / len(train)\noverall_mean = sum(season[1] for season in rows) / len(rows)\ntest_mean = sum(season[1] for season in test) / len(test)\nprint(\"train mean:\", round(train_mean, 2), \"overall mean:\", round(overall_mean, 2), \"test mean:\", round(test_mean, 2))\nprint(\"overall closer to test:\", abs(test_mean - overall_mean) < abs(test_mean - train_mean))\nprint(\"the overall mean moved toward the test rows\")",
      "tip": "The train mean is 12.0, the overall mean is 13.0 and the test mean is 14.5. The overall mean is 1.5 away from the test mean, while the train mean is 2.5 away. The test rows pulled the overall mean up, so the leaked cut matched the test rows better.",
      "output": "train mean: 12.0 overall mean: 13.0 test mean: 14.5\noverall closer to test: True\nthe overall mean moved toward the test rows\n"
    },
    "task": "Use these ten fixed dated scan: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Slice {{v:train}} = {{v:scan}}[:{{n:6}}] and {{v:test}} = {{v:scan}}[{{n:6}}:]. Compute {{v:train_mean}}, {{v:overall_mean}} and {{v:test_mean}} from counts. Print all three rounded means, whether the overall mean is closer to the test mean than the train mean is, and {{s:\"the overall mean moved toward the test rows\"}}. Show these exact output lines:\n{{out:train mean: 22.0 overall mean: 23.0 test mean: 24.5\\noverall closer to test: true\\nthe overall mean moved toward the test rows}}",
    "expected": "train mean: 22.0 overall mean: 23.0 test mean: 24.5\noverall closer to test: true\nthe overall mean moved toward the test rows",
    "hint": "Use abs to compare the two distances to the test mean. The overall mean includes the test scan.",
    "require": {
      "re": /train_mean\s*=\s*sum[\s\S]*overall_mean\s*=\s*sum[\s\S]*test_mean\s*=\s*sum[\s\S]*overall closer to test:[\s\S]*the overall mean moved toward the test scan/,
      "message": "Print the three means and test whether the overall mean sits closer to the test mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "the train mean baseline",
    "ref": {
      "title": "the train mean baseline",
      "text": "For a count target, the baseline always predicts the train mean. It ignores the date and the count of the day.",
      "code": "train_mean = sum(row[1] for row in rows[:6]) / 6\nbaseline_preds = [train_mean for row in rows[6:]]\nprint(\"baseline predictions:\", baseline_preds)",
      "line": "For a count target, the baseline always predicts the train mean"
    },
    "lesson": {
      "lead": "Use the ten dated rows. Take the mean count of the first 6 rows. Predict that same train mean for each of the last 4 rows. Compute the absolute error on each test row and the mean absolute error. Print the baseline predictions, errors and mean error, and say the baseline is the number to beat.",
      "steps": [
        "Use the ten fixed rows. Slice train = rows[:6] and test = rows[6:].",
        "Set train_mean from train counts. Build baseline_preds with train_mean repeated len(test) times.",
        "Build errors = [round(abs(row[1] - pred), 2) for row, pred in zip(test, baseline_preds)].",
        "Print predictions, errors, the mean of errors and the line that a model must score lower than the baseline."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\ntrain = rows[:6]\ntest = rows[6:]\ntrain_mean = sum(row[1] for row in train) / len(train)\nbaseline_preds = [train_mean for row in test]\nerrors = [round(abs(row[1] - pred), 2) for row, pred in zip(test, baseline_preds)]\nprint(\"baseline predictions:\", baseline_preds)\nprint(\"errors:\", errors)\nprint(\"mean absolute error:\", round(sum(errors) / len(errors), 2))\nprint(\"a model must score lower than the baseline to be worth using\")",
      "tip": "Every baseline prediction is 12.0. The four test counts are 15, 13, 14 and 16, so the absolute errors are 3.0, 1.0, 2.0 and 4.0. Their mean is 2.5. A real model must get a lower mean absolute error than 2.5 on the same test rows.",
      "output": "baseline predictions: [12.0, 12.0, 12.0, 12.0]\nerrors: [3.0, 1.0, 2.0, 4.0]\nmean absolute error: 2.5\na model must score lower than the baseline to be worth using\n"
    },
    "task": "Use these ten fixed dated attempt: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Slice {{v:train}} = {{v:attempt}}[:{{n:6}}] and {{v:test}} = {{v:attempt}}[{{n:6}}:]. Compute {{v:train_mean}} from train counts. Set {{v:baseline_preds}} to the train mean repeated once per test row, then compute each absolute error rounded to two places in {{v:errors}}. Print the baseline predictions, errors, mean absolute error rounded to two places, and {{s:\"a model must score lower than the baseline to be worth using\"}}. Show these exact output lines:\n{{out:baseline predictions: [22.0, 22.0, 22.0, 22.0]\\nerrors: [3.0, 1.0, 2.0, 4.0]\\nmean absolute error: 2.5\\na model must score lower than the baseline to be worth using}}",
    "expected": "baseline predictions: [22.0, 22.0, 22.0, 22.0]\nerrors: [3.0, 1.0, 2.0, 4.0]\nmean absolute error: 2.5\na model must score lower than the baseline to be worth using",
    "hint": "Subtract each test count from its prediction and take abs. Average the four errors at the end.",
    "require": {
      "re": /baseline_preds\s*=\s*\[train_mean\s+for\s+row\s+in\s+test\][\s\S]*errors\s*=\s*\[round\s*\(\s*abs\s*\([\s\S]*mean absolute error:[\s\S]*a model must score lower than the baseline/,
      "message": "Build the train-mean baseline, compute absolute test errors and print the errors, mean absolute error and the baseline sentence.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "rolling uses past rows only",
    "ref": {
      "title": "rolling uses past rows only",
      "text": "In a rolling backtest the train set must stay behind the test row. At step 1 the train positions are 0 to 5 and the test position is 6.",
      "code": "train_positions = list(range(6))\nprint(\"largest train position:\", max(train_positions))\nprint(\"test position: 6\")\nprint(\"past only:\", max(train_positions) < 6)",
      "line": "In a rolling backtest the train set must stay behind the test row"
    },
    "lesson": {
      "lead": "Use the ten dated rows. Loop i over range(6, 10). For each step build train_positions = list(range(i)) and print the step, the train row count, the test position i, and whether the largest train position is smaller than i.",
      "steps": [
        "Use the ten fixed rows. Loop i over range(6, 10).",
        "Set train_positions = list(range(i)) and step = i - 5.",
        "Print one line per step with the step, len(train_positions), i, and max(train_positions) < i."
      ],
      "code": "rows = [\n    (\"2026-03-01\", 10, 0),\n    (\"2026-03-02\", 12, 0),\n    (\"2026-03-03\", 11, 0),\n    (\"2026-03-04\", 13, 1),\n    (\"2026-03-05\", 14, 1),\n    (\"2026-03-06\", 12, 0),\n    (\"2026-03-07\", 15, 1),\n    (\"2026-03-08\", 13, 0),\n    (\"2026-03-09\", 14, 1),\n    (\"2026-03-10\", 16, 1)\n]\nfor i in range(6, 10):\n    train_positions = list(range(i))\n    step = i - 5\n    print(\"step:\", step, \"train rows:\", len(train_positions), \"test position:\", i, \"past only:\", max(train_positions) < i)",
      "tip": "At step 1 the largest train position is 5 and the test position is 6, so past only is True. Each later step adds one earlier row to train and moves test forward one row. The train set never includes the test row or any row after it.",
      "output": "step: 1 train rows: 6 test position: 6 past only: True\nstep: 2 train rows: 7 test position: 7 past only: True\nstep: 3 train rows: 8 test position: 8 past only: True\nstep: 4 train rows: 9 test position: 9 past only: True\n"
    },
    "task": "Use these ten fixed dated rows: [{{s:\"2026-05-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-05-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-06\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-05-07\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-05-08\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-05-09\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-05-10\"}}, {{n:26}}, {{n:1}}]. Loop {{v:i}} over {{fn:range}} from {{n:6}} up to {{n:10}}. For each step set {{v:train_positions}} = {{fn:list}} of {{fn:range}} up to {{v:i}} and {{v:step}} = {{v:i}} - {{n:5}}. Print the step, the train row count, the test position and whether the largest train position is smaller than the test position. Show these exact output lines:\n{{out:step: 1 train rows: 6 test position: 6 past only: true\\nstep: 2 train rows: 7 test position: 7 past only: true\\nstep: 3 train rows: 8 test position: 8 past only: true\\nstep: 4 train rows: 9 test position: 9 past only: true}}",
    "expected": "step: 1 train rows: 6 test position: 6 past only: true\nstep: 2 train rows: 7 test position: 7 past only: true\nstep: 3 train rows: 8 test position: 8 past only: true\nstep: 4 train rows: 9 test position: 9 past only: true",
    "hint": "list(range(i)) gives positions 0 up to i - 1, so its largest value is i - 1.",
    "require": {
      "re": /for\s+i\s+in\s+range\s*\(\s*6\s*,\s*10\s*\)[\s\S]*train_positions\s*=\s*list\s*\(\s*range\s*\(\s*i\s*\)\s*\)[\s\S]*past only:[\s\S]*max\s*\(\s*train_positions\s*\)\s*<\s*i/,
      "message": "Show that each rolling step trains only on positions before the test position.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "a time split helper",
    "ref": {
      "title": "a time split helper",
      "text": "A small helper keeps the dated split in one place. time_split(rows, n_train) returns the first n_train rows and the rest.",
      "code": "def time_split(rows, n_train):\n    train = rows[:n_train]\n    test = rows[n_train:]\n    assert len(train) + len(test) == len(rows)\n    return train, test",
      "line": "A small helper keeps the dated split in one place"
    },
    "lesson": {
      "lead": "Write time_split(rows, n_train) that slices the rows and asserts that the lengths add up and that the test rows come after the train rows. Use it on the twelve project rows with n_train = 7. Print train and test lengths, the first and last date on each side, and two check lines.",
      "steps": [
        "Use the twelve project rows. Define time_split(rows, n_train) with train = rows[:n_train] and test = rows[n_train:].",
        "Assert len(train) + len(test) == len(rows) and min(test date) > max(train date). Return train, test.",
        "Call train, test = time_split(rows, 7). Print lengths and first and last dates, then the two True checks."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ndef time_split(rows, n_train):\n    train = rows[:n_train]\n    test = rows[n_train:]\n    assert len(train) + len(test) == len(rows)\n    assert min(era[0] for era in test) > max(era[0] for era in train)\n    return train, test\ntrain, test = time_split(rows, 7)\nprint(\"train rows:\", len(train), \"first:\", train[0][0], \"last:\", train[-1][0])\nprint(\"test rows:\", len(test), \"first:\", test[0][0], \"last:\", test[-1][0])\nprint(\"lengths add up:\", len(train) + len(test) == len(rows))\nprint(\"test after train:\", min(era[0] for era in test) > max(era[0] for era in train))",
      "tip": "The helper returns 7 train rows and 5 test rows. The train side ends on 2026-02-07 and the test side starts on 2026-02-08. Both length and order checks print True. If a slice were off by one, the assert would raise an error before any score ran.",
      "output": "train rows: 7 first: 2026-02-01 last: 2026-02-07\ntest rows: 5 first: 2026-02-08 last: 2026-02-12\nlengths add up: True\ntest after train: True\n"
    },
    "task": "Use these twelve fixed dated rows: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Write {{fn:time_split}} with parameters rows and n_train that slices train and test, asserts that the lengths add up to the full rows and that the earliest test date is after the latest train date, and returns both parts. Call {{fn:time_split}} with {{v:n_train}} = {{n:8}}. Print the train and test lengths with their first and last dates, the lengths-add-up check, and the test-after-train check. Show these exact output lines:\n{{out:train rows: 8 first: 2026-06-01 last: 2026-06-08\\ntest rows: 4 first: 2026-06-09 last: 2026-06-12\\nlengths add up: true\\ntest after train: true}}",
    "expected": "train rows: 8 first: 2026-06-01 last: 2026-06-08\ntest rows: 4 first: 2026-06-09 last: 2026-06-12\nlengths add up: true\ntest after train: true",
    "hint": "Use assert for both conditions inside the helper, then print the checks again outside.",
    "require": {
      "re": /def\s+time_split\s*\(\s*rows\s*,\s*n_train\s*\)[\s\S]*assert\s+len\s*\(\s*train\s*\)\s*\+\s*len\s*\(\s*test\s*\)\s*==\s*len\s*\(\s*rows\s*\)[\s\S]*assert\s+min\s*\([\s\S]*return\s+train\s*,\s*test[\s\S]*time_split\s*\(\s*rows\s*,\s*8\s*\)/,
      "message": "Write time_split with two asserts, call it with eight train rows and print the split dates and checks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "a cut helper from rows",
    "ref": {
      "title": "a cut helper from rows",
      "text": "The same helper idea works for the threshold. cut_from(rows) returns the mean count of the rows it is given.",
      "code": "def cut_from(rows):\n    return sum(row[1] for row in rows) / len(rows)\nprint(\"train cut:\", round(cut_from(rows[:7]), 2))\nprint(\"all rows cut:\", round(cut_from(rows), 2))",
      "line": "The same helper idea works for the threshold"
    },
    "lesson": {
      "lead": "Write cut_from(rows) returning the mean count. Use the twelve project rows, with train = rows[:7]. Print the cut from train rows, the cut from all rows, and whether the two numbers differ. Print the line that the all-rows cut uses test rows.",
      "steps": [
        "Use the twelve project rows. Define cut_from(rows) returning sum(row[1] for row in rows) / len(rows).",
        "Set train = rows[:7], train_cut = cut_from(train) and all_cut = cut_from(rows).",
        "Print both cuts rounded to two decimals, whether they differ, and the plain line about the all-rows cut using test rows."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ndef cut_from(rows):\n    return sum(row[1] for row in rows) / len(rows)\ntrain = rows[:7]\ntrain_cut = cut_from(train)\nall_cut = cut_from(rows)\nprint(\"cut from train rows:\", round(train_cut, 2))\nprint(\"cut from all rows:\", round(all_cut, 2))\nprint(\"the two cuts differ:\", train_cut != all_cut)\nprint(\"the all-rows cut uses the test rows\")",
      "tip": "The first 7 counts sum to 84, so cut_from(train) returns 12.0. All 12 counts sum to 156, so cut_from(rows) returns 13.0. The two cuts differ, and only the second one read the last 5 rows. The helper did not leak by itself; the list passed to it decided that.",
      "output": "cut from train rows: 12.0\ncut from all rows: 13.0\nthe two cuts differ: True\nthe all-rows cut uses the test rows\n"
    },
    "task": "Use these twelve fixed dated rows: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Write {{fn:cut_from}} that returns the mean count of the rows it receives. Set {{v:train}} = {{v:rows}}[:{{n:7}}], then compute {{v:train_cut}} and {{v:all_cut}} with the helper. Print both rounded cuts, whether the two cuts differ, and {{s:\"the all-rows cut uses the test rows\"}}. Show these exact output lines:\n{{out:cut from train rows: 22.0\\ncut from all rows: 23.0\\nthe two cuts differ: true\\nthe all-rows cut uses the test rows}}",
    "expected": "cut from train rows: 22.0\ncut from all rows: 23.0\nthe two cuts differ: true\nthe all-rows cut uses the test rows",
    "hint": "The helper divides the sum of column 1 by len(rows). Compare the two cuts with !=.",
    "require": {
      "re": /def\s+cut_from\s*\(\s*rows\s*\)[\s\S]*return\s+sum\s*\(\s*row\[1\]\s+for\s+row\s+in\s+rows\s*\)\s*\/\s*len\s*\(\s*rows\s*\)[\s\S]*train_cut\s*=\s*cut_from\s*\(\s*train\s*\)[\s\S]*all_cut\s*=\s*cut_from\s*\(\s*rows\s*\)[\s\S]*the two cuts differ:[\s\S]*the all-rows cut uses the test rows/,
      "message": "Write cut_from and compare the train-only cut with the all-rows cut.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "scrambled dates, honest drop",
    "intro": "Sort first, then use two helpers for the split and the cut.",
    "task": "Use these eight rows in scrambled date order: [{{s:\"2028-05-07\"}}, {{n:17}}, {{n:0}}], [{{s:\"2028-05-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2028-05-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2028-05-01\"}}, {{n:24}}, {{n:0}}], [{{s:\"2028-05-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2028-05-06\"}}, {{n:23}}, {{n:1}}], [{{s:\"2028-05-03\"}}, {{n:23}}, {{n:1}}], [{{s:\"2028-05-04\"}}, {{n:25}}, {{n:0}}]. Sort {{v:rows}} by date. Write {{fn:split_rows}} with parameters {{v:data}} and {{v:n}} returning two lists and {{fn:cut_mean}} with parameter {{v:data}} returning the mean rounded to 2 places. Split at {{n:5}}; predict {{n:1}} when the value is above the cut, else {{n:0}}. Print sorted check, train and test ranges, both cuts, leaked and honest scores, whether honest is lower, majority train label, its accuracy, whether honest beats baseline: {{out:sorted dates: true\\ntrain: 5 2028-05-01..2028-05-05 test: 3 2028-05-06..2028-05-08\\ncut from train: 23.6 cut from all: 22.88\\nleaked score: 1.0 honest score: 0.67 honest lower: true\\nbaseline label: 0 accuracy: 0.33 honest beats baseline: true}}",
    "expected": "sorted dates: true\ntrain: 5 2028-05-01..2028-05-05 test: 3 2028-05-06..2028-05-08\ncut from train: 23.6 cut from all: 22.88\nleaked score: 1.0 honest score: 0.67 honest lower: true\nbaseline label: 0 accuracy: 0.33 honest beats baseline: true",
    "require": {
      "re": /(?=[\s\S]*def\s+split_rows\s*\()(?=[\s\S]*def\s+cut_mean\s*\()(?=[\s\S]*sorted\s*\()/,
      "message": "Sort by date, then write split_rows(data, n) and cut_mean(data)."
    }
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "project: the 12 rows",
    "ref": {
      "title": "project: the 12 rows",
      "text": "The project starts with twelve hard-coded dated rows in date order. Each row has a date, a count and a busy label.",
      "code": "rows = [(\"2026-02-01\", 10, 0), (\"2026-02-02\", 12, 0)]\nprint(\"rows:\", len(rows))\nprint(\"the model says whether a day is busy from its count.\")",
      "line": "The project starts with twelve hard-coded dated rows in date order"
    },
    "lesson": {
      "lead": "Use the twelve project rows. Print the row count, whether the dates are in order, the first and last dates, the number of busy labels, and the plain line saying what the model is for.",
      "steps": [
        "Use the twelve fixed project rows in date order.",
        "Build dates = [row[0] for row in rows] and check dates == sorted(dates).",
        "Print rows, dates in order, first and last date, busy rows (sum of labels), and the plain model line."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ndates = [row[0] for row in rows]\nprint(\"rows:\", len(rows))\nprint(\"dates in order:\", dates == sorted(dates))\nprint(\"first date:\", rows[0][0], \"last date:\", rows[-1][0])\nprint(\"busy rows:\", sum(row[2] for row in rows))\nprint(\"the model says whether a day is busy from its count.\")",
      "tip": "The project has 12 rows from 2026-02-01 to 2026-02-12 with no date out of order. Counting the label column gives 6 busy rows and 6 quiet rows. The plain sentence states the purpose before any score appears.",
      "output": "rows: 12\ndates in order: True\nfirst date: 2026-02-01 last date: 2026-02-12\nbusy rows: 6\nthe model says whether a day is busy from its count.\n"
    },
    "task": "Use these twelve fixed project rows: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Build {{v:dates}} from the date column. Print the row count, whether dates are in order, the first and last dates, the number of busy labels, and {{s:\"the model says whether a day is busy from its count.\"}} Show these exact output lines:\n{{out:rows: 12\\ndates in order: true\\nfirst date: 2026-06-01 last date: 2026-06-12\\nbusy rows: 6\\nthe model says whether a day is busy from its count.}}",
    "expected": "rows: 12\ndates in order: true\nfirst date: 2026-06-01 last date: 2026-06-12\nbusy rows: 6\nthe model says whether a day is busy from its count.",
    "hint": "Busy rows equal sum(row[2] for row in rows). Dates are in order when dates equals sorted(dates).",
    "require": {
      "re": /dates\s*=\s*\[row\[0\]\s+for\s+row\s+in\s+rows\][\s\S]*busy rows:[\s\S]*the model says whether a day is busy from its count\./,
      "message": "Print the row count, date order, date range, busy label count and the plain model sentence.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "project: position split",
    "ref": {
      "title": "project: position split",
      "text": "The project split uses position, not chance. Train on the first 7 rows and test on the last 5 rows with train = rows[:7] and test = rows[7:].",
      "code": "train = rows[:7]\ntest = rows[7:]\nprint(\"train:\", len(train), \"test:\", len(test))\nprint(\"lengths add up:\", len(train) + len(test) == len(rows))",
      "line": "The project split uses position, not chance"
    },
    "lesson": {
      "lead": "Use the twelve project rows. Split with train = rows[:7] and test = rows[7:]. Print both lengths with their first and last dates, the lengths-add-up check, and the test-comes-after-train check.",
      "steps": [
        "Use the twelve fixed project rows. Slice train = rows[:7] and test = rows[7:].",
        "Print train rows and its first and last dates, then test rows and its first and last dates.",
        "Print lengths add up and test comes after train as True checks."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ntrain = rows[:7]\ntest = rows[7:]\nprint(\"train rows:\", len(train), \"first:\", train[0][0], \"last:\", train[-1][0])\nprint(\"test rows:\", len(test), \"first:\", test[0][0], \"last:\", test[-1][0])\nprint(\"lengths add up:\", len(train) + len(test) == len(rows))\nprint(\"test comes after train:\", min(row[0] for row in test) > max(row[0] for row in train))",
      "tip": "The train slice has 7 rows, 2026-02-01 to 2026-02-07. The test slice has 5 rows, 2026-02-08 to 2026-02-12. Seven plus five is twelve and 2026-02-08 is later than 2026-02-07, so both checks are True. No row was shuffled.",
      "output": "train rows: 7 first: 2026-02-01 last: 2026-02-07\ntest rows: 5 first: 2026-02-08 last: 2026-02-12\nlengths add up: True\ntest comes after train: True\n"
    },
    "task": "Use these twelve fixed project sample: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:sample}}[:{{n:7}}] and {{v:test}} = {{v:sample}}[{{n:7}}:]. Print both lengths with their first and last dates, the lengths-add-up check, and whether the test comes after train. Show these exact output lines:\n{{out:train rows: 7 first: 2026-06-01 last: 2026-06-07\\ntest rows: 5 first: 2026-06-08 last: 2026-06-12\\nlengths add up: true\\ntest comes after train: true}}",
    "expected": "train rows: 7 first: 2026-06-01 last: 2026-06-07\ntest rows: 5 first: 2026-06-08 last: 2026-06-12\nlengths add up: true\ntest comes after train: true",
    "hint": "Use train[0][0] and train[-1][0] for the first and last train dates, and the same for test.",
    "require": {
      "re": /train\s*=\s*sample\s*\[\s*:\s*7\s*\][\s\S]*test\s*=\s*sample\s*\[\s*7\s*:\s*\][\s\S]*train sample:[\s\S]*test sample:[\s\S]*lengths add up:[\s\S]*test comes after train:/,
      "message": "Slice the project sample seven and five, print both date ranges and check lengths and order.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "project: train-only cut",
    "ref": {
      "title": "project: train-only cut",
      "text": "The train-only number for the project is the mean count of the first 7 rows. Compute it from train alone.",
      "code": "train = rows[:7]\ncut = sum(my_trial[1] for my_trial in train) / len(train)\nprint(\"train-only cut:\", round(cut, 2))",
      "line": "The train-only number for the project is the mean count of the first 7 rows"
    },
    "lesson": {
      "lead": "Use the twelve project rows with train = rows[:7] and test = rows[7:]. Print the cut from train rows, the cut from all rows and the test mean count. Print the line that the train-only cut used the first 7 rows only.",
      "steps": [
        "Use the twelve fixed rows. Slice train = rows[:7] and test = rows[7:].",
        "Compute train_cut from train, all_cut from rows and test_mean from test.",
        "Print all three rounded to two decimals and the plain line about the train-only cut."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ntrain = rows[:7]\ntest = rows[7:]\ntrain_cut = sum(week[1] for week in train) / len(train)\nall_cut = sum(week[1] for week in rows) / len(rows)\ntest_mean = sum(week[1] for week in test) / len(test)\nprint(\"cut from train rows:\", round(train_cut, 2))\nprint(\"cut from all rows:\", round(all_cut, 2))\nprint(\"test mean:\", round(test_mean, 2))\nprint(\"the train-only cut used the first 7 rows only\")",
      "tip": "The first 7 counts sum to 84, so the train-only cut is 12.0. All 12 counts sum to 156, so the overall cut is 13.0. The test mean is 14.4. The overall cut sits between the train cut and the test mean because it already includes the test rows.",
      "output": "cut from train rows: 12.0\ncut from all rows: 13.0\ntest mean: 14.4\nthe train-only cut used the first 7 rows only\n"
    },
    "task": "Use these twelve fixed project rows: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:rows}}[:{{n:7}}] and {{v:test}} = {{v:rows}}[{{n:7}}:]. Compute {{v:train_cut}} from train counts, {{v:all_cut}} from all rows, and {{v:test_mean}} from test counts. Print all three rounded values and {{s:\"the train-only cut used the first 7 rows only\"}}. Show these exact output lines:\n{{out:cut from train rows: 22.0\\ncut from all rows: 23.0\\ntest mean: 24.4\\nthe train-only cut used the first 7 rows only}}",
    "expected": "cut from train rows: 22.0\ncut from all rows: 23.0\ntest mean: 24.4\nthe train-only cut used the first 7 rows only",
    "hint": "Use the mean of column 1 for each group. The train-only cut ignores the last five rows.",
    "require": {
      "re": /train_cut\s*=\s*sum[\s\S]*all_cut\s*=\s*sum[\s\S]*test_mean\s*=\s*sum[\s\S]*cut from train rows:[\s\S]*cut from all rows:[\s\S]*test mean:[\s\S]*the train-only cut used the first 7 rows only/,
      "message": "Print the train cut, all-rows cut and test mean and the train-only cut note.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "project: leaked and honest",
    "ref": {
      "title": "project: leaked and honest",
      "text": "Now score both project cuts on the five test rows with the same busy rule. The honest cut is the train-only mean.",
      "code": "leaked = accuracy(all_cut)\nhonest = accuracy(train_cut)\nprint(\"leaked score:\", leaked, \"honest score:\", honest)",
      "line": "Now score both project cuts on the five test rows with the same busy rule"
    },
    "lesson": {
      "lead": "Use the twelve project rows with train = rows[:7] and test = rows[7:]. Compute train_cut and all_cut. Write accuracy(cut) that predicts 1 when count > cut and returns round(correct / len(test), 2). Print the leaked score, the honest score, whether honest is lower, and the plain line that leaked looks better but used the test rows.",
      "steps": [
        "Use the twelve fixed rows and the 7 and 5 split.",
        "Compute train_cut from train and all_cut from rows. Define accuracy(cut) on test rows with pred = 1 if count > cut else 0.",
        "Set leaked = accuracy(all_cut) and honest = accuracy(train_cut).",
        "Print leaked score and honest score on separate labelled lines, then honest lower than leaked and the plain leak line."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ntrain = rows[:7]\ntest = rows[7:]\ntrain_cut = sum(row[1] for row in train) / len(train)\nall_cut = sum(row[1] for row in rows) / len(rows)\ndef accuracy(cut):\n    correct = 0\n    for date, count, label in test:\n        pred = 1 if count > cut else 0\n        if pred == label:\n            correct += 1\n    return round(correct / len(test), 2)\nleaked = accuracy(all_cut)\nhonest = accuracy(train_cut)\nprint(\"leaked score:\", leaked)\nprint(\"honest score:\", honest)\nprint(\"honest lower than leaked:\", honest < leaked)\nprint(\"leaked looks better but used the test rows\")",
      "tip": "The honest cut 12.0 calls every test row busy because every test count is above 12, so it misses the quiet day with count 13 and scores 0.8. The leaked cut 13.0 calls that count 13 quiet, so it scores 1.0. The honest 0.8 is printed beside the leaked 1.0, and the report says plainly that the leaked score used the test rows.",
      "output": "leaked score: 1.0\nhonest score: 0.8\nhonest lower than leaked: True\nleaked looks better but used the test rows\n"
    },
    "task": "Use these twelve fixed project block: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:block}}[:{{n:7}}] and {{v:test}} = {{v:block}}[{{n:7}}:]. Compute {{v:train_cut}} and {{v:all_cut}}. Write {{fn:accuracy}} for a cut on test. Set {{v:leaked}} and {{v:honest}}. Print both scores, whether honest is lower than leaked, and {{s:\"leaked looks better but used the test rows\"}}. Show these exact output lines:\n{{out:leaked score: 1.0\\nhonest score: 0.8\\nhonest lower than leaked: true\\nleaked looks better but used the test rows}}",
    "expected": "leaked score: 1.0\nhonest score: 0.8\nhonest lower than leaked: true\nleaked looks better but used the test rows",
    "hint": "The leaked cut includes the test block in its mean, so it flatters the score.",
    "require": {
      "re": /def\s+accuracy[\s\S]*leaked\s*=\s*accuracy\s*\(\s*all_cut\s*\)[\s\S]*honest\s*=\s*accuracy\s*\(\s*train_cut\s*\)[\s\S]*leaked looks better but used the test block/,
      "message": "Score the leaked and honest cuts on the project test block and compare them.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "project: five rolling steps",
    "ref": {
      "title": "project: five rolling steps",
      "text": "Use the twelve project rows. Loop i over range(7, 12). Train on rows[:i], test rows[i], compute cut from train counts, pred and score, with step = i - 6. Print the aligned step table, then print the scores list, count and mean score.",
      "code": "scores = []\nfor i in range(7, 12):\n    scores.append(score)\nprint(\"count:\", len(scores), \"mean score:\", round(sum(scores) / len(scores), 2))",
      "line": "Use the twelve project rows"
    },
    "lesson": {
      "lead": "Use the twelve project rows. Loop i over range(7, 12). Train on rows[:i], test rows[i], compute cut from train counts, pred and score, with step = i - 6. Print the aligned step table, then print the scores list, count and mean score.",
      "steps": [
        "Use the twelve fixed rows. Start with scores = []. Loop i over range(7, 12).",
        "Train = rows[:i], test row = rows[i], cut = mean train counts, pred = 1 if count > cut else 0, score = 1.0 if pred == label else 0.0, step = i - 6.",
        "Print the header \"step\".ljust(6) + \"date\".ljust(12) + \"cut\".rjust(8) + \"pred\".rjust(6) + \"label\".rjust(7) + \"score\".rjust(7) and one row per step.",
        "Append score to scores. Print scores, count and mean score rounded to two decimals."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\nscores = []\nprint(\"step\".ljust(6) + \"date\".ljust(12) + \"cut\".rjust(8) + \"pred\".rjust(6) + \"label\".rjust(7) + \"score\".rjust(7))\nfor i in range(7, 12):\n    train = rows[:i]\n    date, count, label = rows[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count > cut else 0\n    score = 1.0 if pred == label else 0.0\n    scores.append(score)\n    step = i - 6\n    print(str(step).ljust(6) + date.ljust(12) + str(round(cut, 2)).rjust(8) + str(pred).rjust(6) + str(label).rjust(7) + str(score).rjust(7))\nprint(\"scores:\", scores)\nprint(\"count:\", len(scores))\nprint(\"mean score:\", round(sum(scores) / len(scores), 2))",
      "tip": "The five steps test 2026-02-08 to 2026-02-12. Step 1 tests count 15 with cut 12.0 and is right. Step 2 tests count 13 with cut 12.38 and is wrong, scoring 0.0. Steps 3, 4 and 5 are right. The scores are 1.0, 0.0, 1.0, 1.0 and 1.0, so the count is 5 and the mean is 0.8.",
      "output": "step  date             cut  pred  label  score\n1     2026-02-08      12.0     1      1    1.0\n2     2026-02-09     12.38     1      0    0.0\n3     2026-02-10     12.44     1      1    1.0\n4     2026-02-11      12.6     1      1    1.0\n5     2026-02-12     12.91     1      1    1.0\nscores: [1.0, 0.0, 1.0, 1.0, 1.0]\ncount: 5\nmean score: 0.8\n"
    },
    "task": "Use these twelve fixed project chunk: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Loop {{v:i}} over {{fn:range}} from {{n:7}} up to {{n:12}}. Use {{v:train}} = {{v:chunk}}[:{{v:i}}] and test row {{v:chunk}}[{{v:i}}]. Compute the cut from train counts, prediction, score and {{v:step}} = {{v:i}} - {{n:6}}. Print the aligned header and one row per step. Append each score to {{v:scores}} and print the scores list, count and mean score rounded to two places. Show these exact output lines:\n{{out:step date cut pred label score\\n1 2026-06-08 22.0 1 1 1.0\\n2 2026-06-09 22.38 1 0 0.0\\n3 2026-06-10 22.44 1 1 1.0\\n4 2026-06-11 22.6 1 1 1.0\\n5 2026-06-12 22.91 1 1 1.0\\nscores: [1.0, 0.0, 1.0, 1.0, 1.0]\\ncount: 5\\nmean score: 0.8}}",
    "expected": "step date cut pred label score\n1 2026-06-08 22.0 1 1 1.0\n2 2026-06-09 22.38 1 0 0.0\n3 2026-06-10 22.44 1 1 1.0\n4 2026-06-11 22.6 1 1 1.0\n5 2026-06-12 22.91 1 1 1.0\nscores: [1.0, 0.0, 1.0, 1.0, 1.0]\ncount: 5\nmean score: 0.8",
    "hint": "Use widths 6, 12, 8, 6, 7 and 7 for the table. There are five rolling steps.",
    "require": {
      "re": /for\s+i\s+in\s+range\s*\(\s*7\s*,\s*12\s*\)[\s\S]*scores\.append\s*\(\s*score\s*\)[\s\S]*scores:[\s\S]*mean score:/,
      "message": "Run the five project rolling steps, print the aligned table, then print scores, count and mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "eight rows, high test mean",
    "intro": "The all-row cut is pulled up by the test days and scores worse.",
    "task": "Use these rows: [{{s:\"2028-06-01\"}}, {{n:14}}, {{n:0}}], [{{s:\"2028-06-02\"}}, {{n:16}}, {{n:0}}], [{{s:\"2028-06-03\"}}, {{n:15}}, {{n:0}}], [{{s:\"2028-06-04\"}}, {{n:17}}, {{n:0}}], [{{s:\"2028-06-05\"}}, {{n:16}}, {{n:1}}], [{{s:\"2028-06-06\"}}, {{n:19}}, {{n:1}}], [{{s:\"2028-06-07\"}}, {{n:15.8}}, {{n:1}}], [{{s:\"2028-06-08\"}}, {{n:21}}, {{n:1}}]. Split {{v:train}} = {{v:rows}}[:{{n:5}}] and {{v:test}} = {{v:rows}}[{{n:5}}:]. Predict {{n:1}} if the value is above the cut, else {{n:0}}; round to 2 places. Print train cut, all cut, test mean, leaked score (all), honest score (train), leaked lower, baseline label, its accuracy, honest beats baseline. Loop {{n:5}} to {{n:8}} on past rows; print table, scores, count, mean score, worst step: {{out:cut from train: 15.6 all cut: 16.73 test mean: 18.6\\nleaked score: 0.67 honest score: 1.0 leaked lower: true\\nbaseline label: 0 accuracy: 0.0 honest beats baseline: true\\nstep date cut pred label score\\n1 2028-06-06 15.6 1 1 1.0\\n2 2028-06-07 16.17 0 1 0.0\\n3 2028-06-08 16.11 1 1 1.0\\nscores: [1.0, 0.0, 1.0] count: 3 mean score: 0.67\\nworst step: 2}}",
    "expected": "cut from train: 15.6 all cut: 16.73 test mean: 18.6\nleaked score: 0.67 honest score: 1.0 leaked lower: true\nbaseline label: 0 accuracy: 0.0 honest beats baseline: true\nstep date cut pred label score\n1 2028-06-06 15.6 1 1 1.0\n2 2028-06-07 16.17 0 1 0.0\n3 2028-06-08 16.11 1 1 1.0\nscores: [1.0, 0.0, 1.0] count: 3 mean score: 0.67\nworst step: 2",
    "require": {
      "re": /(?=[\s\S]*def\s+accuracy\s*\()(?=[\s\S]*sum\s*\()(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*5\s*,\s*8\s*\))(?=[\s\S]*\[:5\])(?=[\s\S]*\[5:\])/,
      "message": "Split at 5, write accuracy(), and loop with range(5, 8) over past rows."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project: step summary",
    "ref": {
      "title": "project: step summary",
      "text": "Summarise the five project rolling steps in a short aligned table. Print the step, date and score for each step first.",
      "code": "print(\"count\".ljust(10) + str(len(scores)).rjust(6))\nprint(\"mean\".ljust(10) + str(round(sum(scores) / len(scores), 2)).rjust(6))",
      "line": "Summarise the five project rolling steps in a short aligned table"
    },
    "lesson": {
      "lead": "Use the twelve project rows. Run the five rolling steps from position 7 to 11 and store step, date and score for each. Print the aligned step table, then the aligned summary table with count, mean, best step and worst step.",
      "steps": [
        "Use the twelve fixed rows. Loop i over range(7, 12), compute cut, pred and score, and append (i - 6, date, score) to records.",
        "Build scores from records. Find best_step and worst_step with strict > and < checks so the earliest step wins a tie.",
        "Print header \"step\".ljust(6) + \"date\".ljust(12) + \"score\".rjust(7), then one row per record.",
        "Print summary rows with name.ljust(10) + str(value).rjust(6) for count, mean, best step and worst step."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\nrecords = []\nfor i in range(7, 12):\n    train = rows[:i]\n    date, count, label = rows[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count > cut else 0\n    score = 1.0 if pred == label else 0.0\n    records.append((i - 6, date, score))\nscores = [record[2] for record in records]\nbest_step = records[0][0]\nbest_score = records[0][2]\nworst_step = records[0][0]\nworst_score = records[0][2]\nfor step, date, score in records[1:]:\n    if score > best_score:\n        best_step = step\n        best_score = score\n    if score < worst_score:\n        worst_step = step\n        worst_score = score\nprint(\"step\".ljust(6) + \"date\".ljust(12) + \"score\".rjust(7))\nfor step, date, score in records:\n    print(str(step).ljust(6) + date.ljust(12) + str(score).rjust(7))\nsummary = [(\"count\", len(scores)), (\"mean\", round(sum(scores) / len(scores), 2)), (\"best step\", best_step), (\"worst step\", worst_step)]\nfor name, value in summary:\n    print(name.ljust(10) + str(value).rjust(6))",
      "tip": "The step table shows scores 1.0, 0.0, 1.0, 1.0 and 1.0 across the five test days. The summary table reads count 5, mean 0.8, best step 1 and worst step 2. Step 1 is the earliest of the four perfect steps, so it wins the tie; step 2 is the only zero, so it is the worst.",
      "output": "step  date          score\n1     2026-02-08      1.0\n2     2026-02-09      0.0\n3     2026-02-10      1.0\n4     2026-02-11      1.0\n5     2026-02-12      1.0\ncount          5\nmean         0.8\nbest step      1\nworst step     2\n"
    },
    "task": "Use these twelve fixed project rows: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Run the rolling loop from {{n:7}} up to {{n:12}} and store step, date and score for each step in records. Build scores, find the earliest best and worst steps with strict comparisons, print the aligned step table with headers step, date and score, then print the aligned summary table for count, mean, best step and worst step. Show these exact output lines:\n{{out:step date score\\n1 2026-06-08 1.0\\n2 2026-06-09 0.0\\n3 2026-06-10 1.0\\n4 2026-06-11 1.0\\n5 2026-06-12 1.0\\ncount 5\\nmean 0.8\\nbest step 1\\nworst step 2}}",
    "expected": "step date score\n1 2026-06-08 1.0\n2 2026-06-09 0.0\n3 2026-06-10 1.0\n4 2026-06-11 1.0\n5 2026-06-12 1.0\ncount 5\nmean 0.8\nbest step 1\nworst step 2",
    "hint": "Use widths 6, 12 and 7 for the step table, and 10 and 6 for summary names and values.",
    "require": {
      "re": /for\s+i\s+in\s+range\s*\(\s*7\s*,\s*12\s*\)[\s\S]*records\.append\s*\(\s*\(\s*i\s*-\s*6,\s*date,\s*score\s*\)\s*\)[\s\S]*summary\s*=\s*\[[\s\S]*best step[\s\S]*worst step/,
      "message": "Build five rolling records, find the earliest best and worst steps, and print the step and summary tables.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project: worst step look",
    "ref": {
      "title": "project: worst step look",
      "text": "Use the twelve project rows. Run the five rolling steps and store step, date, count, label, cut, pred and score. Find the earliest step with the lowest score. Print the worst step and date, the row details, the score and the plain line asking you to look at the row.",
      "code": "print(\"worst step:\", worst_step, \"date:\", worst_date)\nprint(\"row count:\", worst_count, \"label:\", worst_label, \"predicted:\", worst_pred, \"cut:\", worst_cut)",
      "line": "Use the twelve project rows"
    },
    "lesson": {
      "lead": "Use the twelve project rows. Run the five rolling steps and store step, date, count, label, cut, pred and score. Find the earliest step with the lowest score. Print the worst step and date, the row details, the score and the plain line asking you to look at the row.",
      "steps": [
        "Use the twelve fixed rows. Loop i over range(7, 12) and append (step, date, count, label, round(cut, 2), pred, score) to records.",
        "Find worst = the earliest record with the lowest score.",
        "Unpack and print worst step and date, row count, label, predicted and cut, the score, and the plain look-at-this-row line."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\nrecords = []\nfor i in range(7, 12):\n    train = rows[:i]\n    date, count, label = rows[i]\n    cut = sum(row[1] for row in train) / len(train)\n    pred = 1 if count > cut else 0\n    score = 1.0 if pred == label else 0.0\n    records.append((i - 6, date, count, label, round(cut, 2), pred, score))\nworst = records[0]\nfor record in records[1:]:\n    if record[6] < worst[6]:\n        worst = record\nstep, date, count, label, cut, pred, score = worst\nprint(\"worst step:\", step, \"date:\", date)\nprint(\"row count:\", count, \"label:\", label, \"predicted:\", pred, \"cut:\", cut)\nprint(\"score:\", score)\nprint(\"look at this row: the count sat above the cut but the day was quiet\")",
      "tip": "The lowest score is 0.0 at step 2, on 2026-02-09. The row has count 13 and label 0, while the cut was 12.38, so the rule predicted 1. Looking at the row shows how close the cut was to the count. That is more useful than only quoting the mean 0.8.",
      "output": "worst step: 2 date: 2026-02-09\nrow count: 13 label: 0 predicted: 1 cut: 12.38\nscore: 0.0\nlook at this row: the count sat above the cut but the day was quiet\n"
    },
    "task": "Use these twelve fixed project rows: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Run the rolling loop from {{n:7}} up to {{n:12}} and store step, date, count, label, rounded cut, prediction and score for each step. Find {{v:worst}}, the earliest record with the lowest score, unpack it, and print the worst step and date, the row count, label, predicted value, cut, score, and {{s:\"look at this row: the count sat above the cut but the day was quiet\"}}. Show these exact output lines:\n{{out:worst step: 2 date: 2026-06-09\\nrow count: 23 label: 0 predicted: 1 cut: 22.38\\nscore: 0.0\\nlook at this row: the count sat above the cut but the day was quiet}}",
    "expected": "worst step: 2 date: 2026-06-09\nrow count: 23 label: 0 predicted: 1 cut: 22.38\nscore: 0.0\nlook at this row: the count sat above the cut but the day was quiet",
    "hint": "The worst record is the earliest step with score 0.0. Update only when record[6] < worst[6].",
    "require": {
      "re": /for\s+i\s+in\s+range\s*\(\s*7\s*,\s*12\s*\)[\s\S]*records\.append\s*\(\s*\(\s*i\s*-\s*6,\s*date,\s*count,\s*label,\s*round\s*\(\s*cut\s*,\s*2\s*\),\s*pred,\s*score\s*\)\s*\)[\s\S]*worst\s*=\s*records\[0\][\s\S]*worst step:[\s\S]*look at this row:/,
      "message": "Store detailed rolling records, find the earliest worst row and print its details and the look-at-this-row line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project: baseline check",
    "ref": {
      "title": "project: baseline check",
      "text": "Give the project a baseline to beat. Count the busy and quiet labels in the first 7 rows and always predict the most common one for each test row.",
      "code": "baseline = 0 if counts[0] > counts[1] else 1\nprint(\"baseline label:\", baseline)\nprint(\"baseline accuracy:\", baseline_score)",
      "line": "Give the project a baseline to beat"
    },
    "lesson": {
      "lead": "Use the twelve project rows with train = rows[:7] and test = rows[7:]. Count zero and one labels in train, pick the most common label as baseline, score it on test, score the honest train-mean rule on test, and print the baseline label, both accuracies and whether the honest rule beats the baseline.",
      "steps": [
        "Use the twelve fixed rows and the 7 and 5 split.",
        "Count zero and one labels in train. Set baseline = 1 if counts[1] > counts[0] else 0.",
        "Score baseline on test labels as baseline_score. Score the honest cut from train counts on test as honest_score.",
        "Print the train label counts, baseline label, baseline accuracy, honest accuracy and honest beats baseline."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ntrain = rows[:7]\ntest = rows[7:]\ncounts = {0: 0, 1: 0}\nfor date, count, label in train:\n    counts[label] += 1\nbaseline = 1 if counts[1] > counts[0] else 0\ncorrect_baseline = 0\nfor date, count, label in test:\n    if baseline == label:\n        correct_baseline += 1\nbaseline_score = round(correct_baseline / len(test), 2)\ncut = sum(row[1] for row in train) / len(train)\ncorrect_honest = 0\nfor date, count, label in test:\n    pred = 1 if count > cut else 0\n    if pred == label:\n        correct_honest += 1\nhonest_score = round(correct_honest / len(test), 2)\nprint(\"train zero labels:\", counts[0], \"train one labels:\", counts[1])\nprint(\"baseline label:\", baseline)\nprint(\"baseline accuracy:\", baseline_score)\nprint(\"honest accuracy:\", honest_score)\nprint(\"honest beats baseline:\", honest_score > baseline_score)",
      "tip": "The train labels hold 5 zeros and 2 ones, so the baseline always predicts 0. On the test labels 1, 0, 1, 1 and 1 it is right only on the single 0, scoring 0.2. The honest threshold scores 0.8, so honest beats baseline is True. The baseline is weak here because most test days are busy.",
      "output": "train zero labels: 5 train one labels: 2\nbaseline label: 0\nbaseline accuracy: 0.2\nhonest accuracy: 0.8\nhonest beats baseline: True\n"
    },
    "task": "Use these twelve fixed project stage: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:stage}}[:{{n:7}}] and {{v:test}} = {{v:stage}}[{{n:7}}:]. Count zero and one labels in train with a dictionary, set {{v:baseline}} to the most common label, and score it on test as {{v:baseline_score}}. Compute {{v:honest_score}} for the train mean threshold on test. Print the train label counts, baseline label, baseline accuracy, honest accuracy, and whether honest beats baseline. Show these exact output lines:\n{{out:train zero labels: 5 train one labels: 2\\nbaseline label: 0\\nbaseline accuracy: 0.2\\nhonest accuracy: 0.8\\nhonest beats baseline: true}}",
    "expected": "train zero labels: 5 train one labels: 2\nbaseline label: 0\nbaseline accuracy: 0.2\nhonest accuracy: 0.8\nhonest beats baseline: true",
    "hint": "Set baseline to 1 only if counts[1] is greater than counts[0]. Round both accuracies to two places.",
    "require": {
      "re": /counts\s*=\s*\{0:\s*0,\s*1:\s*0\}[\s\S]*baseline\s*=\s*1\s+if\s+counts\[1\]\s*>\s*counts\[0\]\s+else\s+0[\s\S]*baseline accuracy:[\s\S]*honest accuracy:[\s\S]*honest beats baseline:/,
      "message": "Score the majority-label baseline and the train-mean rule on the project test stage and compare them.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: three aligned rows",
    "ref": {
      "title": "project: three aligned rows",
      "text": "A report needs a few rows a reader can check by eye. Print an aligned table with date, count, label and the honest prediction for the first 3 test rows.",
      "code": "header = \"date\".ljust(12) + \"count\".rjust(6) + \"label\".rjust(7) + \"pred\".rjust(6)\nprint(header)\nfor row in test[:3]:\n    print(row[0].ljust(12) + str(row[1]).rjust(6) + str(row[2]).rjust(7) + str(pred).rjust(6))",
      "line": "A report needs a few rows a reader can check by eye"
    },
    "lesson": {
      "lead": "Use the twelve project rows with train = rows[:7] and test = rows[7:]. Compute the honest cut from train counts. Print the aligned header for date, count, label and pred, then print the first 3 test rows with their honest predictions.",
      "steps": [
        "Use the twelve fixed rows and the 7 and 5 split.",
        "Compute cut = sum(row[1] for row in train) / len(train).",
        "Print the header \"date\".ljust(12) + \"count\".rjust(6) + \"label\".rjust(7) + \"pred\".rjust(6).",
        "Loop over test[:3], set pred = 1 if count > cut else 0, and print date.ljust(12) + str(count).rjust(6) + str(label).rjust(7) + str(pred).rjust(6)."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ntrain = rows[:7]\ntest = rows[7:]\ncut = sum(row[1] for row in train) / len(train)\nprint(\"date\".ljust(12) + \"count\".rjust(6) + \"label\".rjust(7) + \"pred\".rjust(6))\nfor date, count, label in test[:3]:\n    pred = 1 if count > cut else 0\n    print(date.ljust(12) + str(count).rjust(6) + str(label).rjust(7) + str(pred).rjust(6))",
      "tip": "The honest cut is 12.0, so all three shown rows have prediction 1. The first shown row is 2026-02-08 with count 15 and label 1, the second is 2026-02-09 with count 13 and label 0, and the third is 2026-02-10 with count 14 and label 1. The second row is the one miss, easy to spot in the table.",
      "output": "date         count  label  pred\n2026-02-08      15      1     1\n2026-02-09      13      0     1\n2026-02-10      14      1     1\n"
    },
    "task": "Use these twelve fixed project phase: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:phase}}[:{{n:7}}] and {{v:test}} = {{v:phase}}[{{n:7}}:]. Compute {{v:cut}} from train counts only. Print an aligned header for date, count, label and prediction, then print the first {{n:3}} test phase with the honest prediction for each. Show these exact output lines:\n{{out:date count label pred\\n2026-06-08 25 1 1\\n2026-06-09 23 0 1\\n2026-06-10 24 1 1}}",
    "expected": "date count label pred\n2026-06-08 25 1 1\n2026-06-09 23 0 1\n2026-06-10 24 1 1",
    "hint": "Use widths 12, 6, 7 and 6 with ljust and rjust. Slice test[:3] for the first three rows.",
    "require": {
      "re": /cut\s*=\s*sum\s*\(\s*row\[1\]\s+for\s+row\s+in\s+train\s*\)[\s\S]*print\s*\(\s*"date"\.ljust\s*\(\s*12\s*\)[\s\S]*for\s+date,\s*count,\s*label\s+in\s+test\s*\[\s*:\s*3\s*\]/,
      "message": "Fit the train cut and print the header and first three test phase with their predictions.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project: report checks",
    "ref": {
      "title": "project: report checks",
      "text": "Before sharing the project report, run simple checks. The table must have 12 rows, the split lengths must add up, the dates must be in order, and the test rows must come after the train rows.",
      "code": "print(\"rows are 12:\", len(rows) == 12)\nprint(\"split lengths add up:\", len(train) + len(test) == len(rows))\nprint(\"dates in order:\", dates == sorted(dates))",
      "line": "Before sharing the project report, run simple checks"
    },
    "lesson": {
      "lead": "Use the twelve project rows and the full split, cuts, leak and baseline calculation. Print seven labelled checks: rows are 12, split lengths add, dates in order, test comes after train, scores within 0 and 1, leaked looks better, and honest beats baseline.",
      "steps": [
        "Use the twelve fixed rows with train = rows[:7] and test = rows[7:].",
        "Compute dates, train_cut, all_cut and the honest, leaked and baseline scores on test.",
        "Set the seven boolean checks and print each one with a lowercase plain label.",
        "End with the line that all checks passed."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ntrain = rows[:7]\ntest = rows[7:]\ndates = [row[0] for row in rows]\ntrain_cut = sum(row[1] for row in train) / len(train)\nall_cut = sum(row[1] for row in rows) / len(rows)\ndef accuracy(cut):\n    correct = 0\n    for date, count, label in test:\n        pred = 1 if count > cut else 0\n        if pred == label:\n            correct += 1\n    return round(correct / len(test), 2)\nleaked = accuracy(all_cut)\nhonest = accuracy(train_cut)\nmy_probe = {0: 0, 1: 0}\nfor date, count, label in train:\n    my_probe[label] += 1\nbaseline = 1 if my_probe[1] > my_probe[0] else 0\nbaseline_score = round(sum(1 for date, count, label in test if label == baseline) / len(test), 2)\nscores = [leaked, honest, baseline_score]\ncheck_rows = len(rows) == 12\ncheck_split = len(train) + len(test) == len(rows)\ncheck_order = dates == sorted(dates)\ncheck_future = min(row[0] for row in test) > max(row[0] for row in train)\ncheck_scores = all(0 <= score <= 1 for score in scores)\ncheck_leak = leaked > honest\ncheck_baseline = honest > baseline_score\nprint(\"rows are 12:\", check_rows)\nprint(\"split lengths add up:\", check_split)\nprint(\"dates in order:\", check_order)\nprint(\"test comes after train:\", check_future)\nprint(\"scores within 0 and 1:\", check_scores)\nprint(\"leaked looks better:\", check_leak)\nprint(\"honest beats baseline:\", check_baseline)\nprint(\"all checks passed:\", all([check_rows, check_split, check_order, check_future, check_scores, check_leak, check_baseline]))",
      "tip": "All seven checks print True. The table has 12 rows, the split is 7 plus 5, the dates are sorted, and every test date is after every train date. The three scores 1.0, 0.8 and 0.2 are between 0 and 1, the leaked score is above the honest one, and the honest score is above the baseline.",
      "output": "rows are 12: True\nsplit lengths add up: True\ndates in order: True\ntest comes after train: True\nscores within 0 and 1: True\nleaked looks better: True\nhonest beats baseline: True\nall checks passed: True\n"
    },
    "task": "Use these twelve fixed project spell: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:spell}}[:{{n:7}}] and {{v:test}} = {{v:spell}}[{{n:7}}:]. Compute dates, {{v:train_cut}}, {{v:all_cut}}, {{v:leaked}}, {{v:honest}} using an accuracy helper, and {{v:baseline_score}}. Set seven checks: row count is twelve, split lengths add up, dates are in order, test comes after train, all scores lie between zero and one, leaked looks better than honest, and honest beats baseline. Print each labelled check and a final line for all checks passed. Show these exact output lines:\n{{out:rows are 12: true\\nsplit lengths add up: true\\ndates in order: true\\ntest comes after train: true\\nscores within 0 and 1: true\\nleaked looks better: true\\nhonest beats baseline: true\\nall checks passed: true}}",
    "expected": "rows are 12: true\nsplit lengths add up: true\ndates in order: true\ntest comes after train: true\nscores within 0 and 1: true\nleaked looks better: true\nhonest beats baseline: true\nall checks passed: true",
    "hint": "Put the scores in a list and use all(0 <= score <= 1 for score in scores). Combine the seven checks with all.",
    "require": {
      "re": /check_rows\s*=\s*len\s*\(\s*spell\s*\)\s*==\s*12[\s\S]*check_split\s*=[\s\S]*check_order\s*=[\s\S]*check_future\s*=[\s\S]*check_scores\s*=[\s\S]*check_leak\s*=[\s\S]*check_baseline\s*=[\s\S]*spell are 12:[\s\S]*all checks passed:/,
      "message": "Compute the project split, leak, baseline and seven checks, then print each check and whether all passed.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "mean errors and worst step row",
    "intro": "Compare the honest score with a train-mean baseline, then inspect the worst step.",
    "task": "Use these six rows: [{{s:\"2028-07-01\"}}, {{n:22}}, {{n:0}}], [{{s:\"2028-07-02\"}}, {{n:24}}, {{n:0}}], [{{s:\"2028-07-03\"}}, {{n:23}}, {{n:0}}], [{{s:\"2028-07-04\"}}, {{n:25}}, {{n:1}}], [{{s:\"2028-07-05\"}}, {{n:24}}, {{n:1}}], [{{s:\"2028-07-06\"}}, {{n:30}}, {{n:1}}]. Split {{v:train}} = {{v:rows}}[:{{n:4}}] and {{v:test}} = {{v:rows}}[{{n:4}}:]. Predict {{n:1}} if value > cut, else {{n:0}}; round to 2 places. Print train cut, all cut, leaked score (all), honest score (train), leaked lower, baseline label, its accuracy, honest beats baseline. Print train-mean errors on test values and their mean. Loop {{n:4}} to {{n:6}} on past rows; print table, scores, count, mean score, worst step/date and worst row: {{out:cut from train: 23.5 all cut: 24.67\\nleaked score: 0.5 honest score: 1.0 leaked lower: true\\nbaseline label: 0 accuracy: 0.0 beats baseline: true\\nbaseline errors: [0.5, 6.5] mean error: 3.5\\nstep date cut pred label score\\n1 2028-07-05 23.5 1 1 1.0\\n2 2028-07-06 23.6 1 1 1.0\\nscores: [1.0, 1.0] count: 2 mean score: 1.0\\nworst step: 1 date: 2028-07-05 row: 24 1 1 cut 23.5}}",
    "expected": "cut from train: 23.5 all cut: 24.67\nleaked score: 0.5 honest score: 1.0 leaked lower: true\nbaseline label: 0 accuracy: 0.0 beats baseline: true\nbaseline errors: [0.5, 6.5] mean error: 3.5\nstep date cut pred label score\n1 2028-07-05 23.5 1 1 1.0\n2 2028-07-06 23.6 1 1 1.0\nscores: [1.0, 1.0] count: 2 mean score: 1.0\nworst step: 1 date: 2028-07-05 row: 24 1 1 cut 23.5",
    "require": {
      "re": /(?=[\s\S]*abs\s*\()(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*4\s*,\s*6\s*\))(?=[\s\S]*def\s+(?:pred|predict|accuracy)\s*\()/,
      "message": "Write a prediction or accuracy helper, use abs() for baseline errors, and loop with range(4, 6)."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "project: compact report",
    "ref": {
      "title": "project: compact report",
      "text": "A compact report puts the key project numbers on one short line each.",
      "code": "print(\"rows:\", len(rows))\nprint(\"train:\", len(train), \"test:\", len(test))\nprint(\"honest score:\", honest, \"leaked score:\", leaked)",
      "line": "A compact report puts the key project numbers on one short line each"
    },
    "lesson": {
      "lead": "Use the twelve project rows and the full 7 and 5 split, cuts, leak score and five rolling steps. Print one labelled line each for rows, train, test, train cut, all rows cut, leaked score, honest score, rolling steps, rolling mean and worst step.",
      "steps": [
        "Use the twelve fixed rows with train = rows[:7] and test = rows[7:]. Compute train_cut, all_cut, leaked and honest.",
        "Run the five rolling steps from range(7, 12), collect scores and find the earliest step with the lowest score.",
        "Print the ten labelled lines in order: rows, train, test, train cut, all rows cut, leaked score, honest score, rolling steps, rolling mean, worst step."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ntrain = rows[:7]\ntest = rows[7:]\ntrain_cut = sum(my_check[1] for my_check in train) / len(train)\nall_cut = sum(my_check[1] for my_check in rows) / len(rows)\ndef accuracy(cut):\n    correct = 0\n    for date, count, label in test:\n        pred = 1 if count > cut else 0\n        if pred == label:\n            correct += 1\n    return round(correct / len(test), 2)\nleaked = accuracy(all_cut)\nhonest = accuracy(train_cut)\nscores = []\nfor my_audit in range(7, 12):\n    train_rows = rows[:my_audit]\n    date, count, label = rows[my_audit]\n    cut = sum(my_check[1] for my_check in train_rows) / len(train_rows)\n    pred = 1 if count > cut else 0\n    scores.append(1.0 if pred == label else 0.0)\nworst_step = 1\nworst_score = scores[0]\nfor my_audit in range(1, len(scores)):\n    if scores[my_audit] < worst_score:\n        worst_step = my_audit + 1\n        worst_score = scores[my_audit]\nprint(\"rows:\", len(rows))\nprint(\"train:\", len(train), \"test:\", len(test))\nprint(\"train cut:\", round(train_cut, 2), \"all rows cut:\", round(all_cut, 2))\nprint(\"leaked score:\", leaked, \"honest score:\", honest)\nprint(\"rolling steps:\", len(scores), \"rolling mean:\", round(sum(scores) / len(scores), 2))\nprint(\"worst step:\", worst_step)",
      "tip": "The compact report prints rows 12, train 7 and test 5, train cut 12.0 and all rows cut 13.0, leaked score 1.0 and honest score 0.8, five rolling steps with mean 0.8, and worst step 2. Every number is labelled on its line.",
      "output": "rows: 12\ntrain: 7 test: 5\ntrain cut: 12.0 all rows cut: 13.0\nleaked score: 1.0 honest score: 0.8\nrolling steps: 5 rolling mean: 0.8\nworst step: 2\n"
    },
    "task": "Use these twelve fixed project stint: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:stint}}[:{{n:7}}] and {{v:test}} = {{v:stint}}[{{n:7}}:]. Compute {{v:train_cut}}, {{v:all_cut}}, {{v:leaked}} and {{v:honest}} using an accuracy helper. Run the rolling loop from {{n:7}} up to {{n:12}}, collect scores, and find the earliest lowest step as {{v:worst_step}}. Print one labelled line each for stint, train and test sizes, both cuts, leaked and honest scores, rolling step count and mean, and worst step. Show these exact output lines:\n{{out:rows: 12\\ntrain: 7 test: 5\\ntrain cut: 22.0 all rows cut: 23.0\\nleaked score: 1.0 honest score: 0.8\\nrolling steps: 5 rolling mean: 0.8\\nworst step: 2}}",
    "expected": "rows: 12\ntrain: 7 test: 5\ntrain cut: 22.0 all rows cut: 23.0\nleaked score: 1.0 honest score: 0.8\nrolling steps: 5 rolling mean: 0.8\nworst step: 2",
    "hint": "Use scores.index or a loop with strict less-than to find worst_step, starting from step 1.",
    "require": {
      "re": /train_cut\s*=\s*sum[\s\S]*all_cut\s*=\s*sum[\s\S]*def\s+accuracy[\s\S]*for\s+i\s+in\s+range\s*\(\s*7\s*,\s*12\s*\)[\s\S]*rolling steps:[\s\S]*rolling mean:[\s\S]*worst step:/,
      "message": "Print the compact project report with sizes, cuts, leak, rolling mean and worst step.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "project: rolling report",
    "ref": {
      "title": "project: rolling report",
      "text": "The rolling part of the project report shows the evidence, not only the mean.",
      "code": "print(\"step\".ljust(6) + \"date\".ljust(12) + \"cut\".rjust(8) + \"pred\".rjust(6) + \"label\".rjust(7) + \"score\".rjust(7))\nprint(\"scores:\", scores)",
      "line": "The rolling part of the project report shows the evidence, not only the mean"
    },
    "lesson": {
      "lead": "Use the twelve project rows. Print rows and split sizes, run the five rolling steps from range(7, 12) and print the aligned rolling table, the scores list, the count and mean, the summary table, the worst step row details and the rule of thumb sentence.",
      "steps": [
        "Use the twelve fixed rows with train = rows[:7] and test = rows[7:]. Print rows, train and test.",
        "Loop i over range(7, 12), compute cut, pred and score, store a record per step and print one aligned row.",
        "Print scores, count and mean, then the summary table for count, mean, best step and worst step.",
        "Find the earliest lowest record and print its step, date, count, label, prediction, cut and score, then print the rule of thumb."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ntrain = rows[:7]\ntest = rows[7:]\nprint(\"rows:\", len(rows), \"train:\", len(train), \"test:\", len(test))\nrecords = []\nscores = []\nprint(\"step\".ljust(6) + \"date\".ljust(12) + \"cut\".rjust(8) + \"pred\".rjust(6) + \"label\".rjust(7) + \"score\".rjust(7))\nfor i in range(7, 12):\n    train_rows = rows[:i]\n    date, count, label = rows[i]\n    cut = sum(row[1] for row in train_rows) / len(train_rows)\n    pred = 1 if count > cut else 0\n    score = 1.0 if pred == label else 0.0\n    scores.append(score)\n    step = i - 6\n    records.append((step, date, count, label, round(cut, 2), pred, score))\n    print(str(step).ljust(6) + date.ljust(12) + str(round(cut, 2)).rjust(8) + str(pred).rjust(6) + str(label).rjust(7) + str(score).rjust(7))\nprint(\"scores:\", scores)\nprint(\"count:\", len(scores), \"mean score:\", round(sum(scores) / len(scores), 2))\nbest_step = records[0][0]\nbest_score = records[0][6]\nworst = records[0]\nfor record in records[1:]:\n    if record[6] > best_score:\n        best_step = record[0]\n        best_score = record[6]\n    if record[6] < worst[6]:\n        worst = record\nsummary = [(\"count\", len(scores)), (\"mean\", round(sum(scores) / len(scores), 2)), (\"best step\", best_step), (\"worst step\", worst[0])]\nfor my_review, my_exam in summary:\n    print(my_review.ljust(10) + str(my_exam).rjust(6))\nstep, date, count, label, cut, pred, score = worst\nprint(\"worst step:\", step, \"date:\", date)\nprint(\"row count:\", count, \"label:\", label, \"predicted:\", pred, \"cut:\", cut)\nprint(\"score:\", score)\nprint(\"look at this row: the count sat above the cut but the day was quiet\")\nprint(\"keep the newest rows back, score on them once, and never tune on them.\")",
      "tip": "The aligned table lists all 5 test days with cuts, predictions, labels and scores. The scores list is 1.0, 0.0, 1.0, 1.0 and 1.0. The summary table prints count 5, mean 0.8, best step 1 and worst step 2. The worst step line names step 2 on 2026-02-09 with count 13, label 0, predicted 1 and cut 12.38.",
      "output": "rows: 12 train: 7 test: 5\nstep  date             cut  pred  label  score\n1     2026-02-08      12.0     1      1    1.0\n2     2026-02-09     12.38     1      0    0.0\n3     2026-02-10     12.44     1      1    1.0\n4     2026-02-11      12.6     1      1    1.0\n5     2026-02-12     12.91     1      1    1.0\nscores: [1.0, 0.0, 1.0, 1.0, 1.0]\ncount: 5 mean score: 0.8\ncount          5\nmean         0.8\nbest step      1\nworst step     2\nworst step: 2 date: 2026-02-09\nrow count: 13 label: 0 predicted: 1 cut: 12.38\nscore: 0.0\nlook at this row: the count sat above the cut but the day was quiet\nkeep the newest rows back, score on them once, and never tune on them.\n"
    },
    "task": "Use these twelve fixed project stretch: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:stretch}}[:{{n:7}}] and {{v:test}} = {{v:stretch}}[{{n:7}}:]. Print the row count with train and test sizes. Run the rolling loop from {{n:7}} up to {{n:12}} and store records with step, date, count, label, rounded cut, prediction and score. Print the aligned rolling table, scores list, count and mean score, the summary table with count, mean, best step and worst step, the earliest worst step row details, its score, the look-at-this-row line, and {{s:\"keep the newest rows back, score on them once, and never tune on them.\"}} Show these exact output lines:\n{{out:rows: 12 train: 7 test: 5\\nstep date cut pred label score\\n1 2026-06-08 22.0 1 1 1.0\\n2 2026-06-09 22.38 1 0 0.0\\n3 2026-06-10 22.44 1 1 1.0\\n4 2026-06-11 22.6 1 1 1.0\\n5 2026-06-12 22.91 1 1 1.0\\nscores: [1.0, 0.0, 1.0, 1.0, 1.0]\\ncount: 5 mean score: 0.8\\ncount 5\\nmean 0.8\\nbest step 1\\nworst step 2\\nworst step: 2 date: 2026-06-09\\nrow count: 23 label: 0 predicted: 1 cut: 22.38\\nscore: 0.0\\nlook at this row: the count sat above the cut but the day was quiet\\nkeep the newest rows back, score on them once, and never tune on them.}}",
    "expected": "rows: 12 train: 7 test: 5\nstep date cut pred label score\n1 2026-06-08 22.0 1 1 1.0\n2 2026-06-09 22.38 1 0 0.0\n3 2026-06-10 22.44 1 1 1.0\n4 2026-06-11 22.6 1 1 1.0\n5 2026-06-12 22.91 1 1 1.0\nscores: [1.0, 0.0, 1.0, 1.0, 1.0]\ncount: 5 mean score: 0.8\ncount 5\nmean 0.8\nbest step 1\nworst step 2\nworst step: 2 date: 2026-06-09\nrow count: 23 label: 0 predicted: 1 cut: 22.38\nscore: 0.0\nlook at this row: the count sat above the cut but the day was quiet\nkeep the newest rows back, score on them once, and never tune on them.",
    "hint": "Use strict comparisons for best and worst so the earliest step wins a tie. Print the rule line last.",
    "require": {
      "re": /print\s*\(\s*"rows:"[\s\S]*for\s+i\s+in\s+range\s*\(\s*7\s*,\s*12\s*\)[\s\S]*scores:[\s\S]*summary\s*=\s*\[[\s\S]*worst step:[\s\S]*keep the newest stretch back/,
      "message": "Print the full rolling project report with step table, scores, summary, worst row details and the rule of thumb.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "final project report",
    "ref": {
      "title": "final project report",
      "text": "The final project report brings every part together in order.",
      "code": "print(\"rows:\", len(rows), \"first:\", rows[0][0], \"last:\", rows[-1][0])\nprint(\"train rows:\", len(train), \"test rows:\", len(test))\nprint(\"leaked score:\", leaked, \"honest score:\", honest)",
      "line": "The final project report brings every part together in order"
    },
    "lesson": {
      "lead": "Use the twelve project rows. Print the full report: rows and date range, split with both checks, cuts and test mean, leaked and honest scores side by side, baseline comparison, five rolling steps and summary, worst step row, three aligned test rows with the honest prediction, and the rule of thumb sentence.",
      "steps": [
        "Use the twelve fixed rows with train = rows[:7] and test = rows[7:]. Print row count, date range and split checks.",
        "Print train cut, all rows cut, test mean, leaked score, honest score, honest lower than leaked, baseline label, baseline accuracy, honest accuracy and honest beats baseline.",
        "Print the rolling header and five step rows, scores, count, mean, summary table, worst step line and worst row details.",
        "Print the aligned table header and the first 3 test rows with the honest prediction, then print the rule of thumb sentence."
      ],
      "code": "rows = [\n    (\"2026-02-01\", 10, 0),\n    (\"2026-02-02\", 12, 0),\n    (\"2026-02-03\", 11, 0),\n    (\"2026-02-04\", 13, 1),\n    (\"2026-02-05\", 12, 0),\n    (\"2026-02-06\", 14, 1),\n    (\"2026-02-07\", 12, 0),\n    (\"2026-02-08\", 15, 1),\n    (\"2026-02-09\", 13, 0),\n    (\"2026-02-10\", 14, 1),\n    (\"2026-02-11\", 16, 1),\n    (\"2026-02-12\", 14, 1)\n]\ntrain = rows[:7]\ntest = rows[7:]\ndates = [row[0] for row in rows]\ntrain_cut = sum(row[1] for row in train) / len(train)\nall_cut = sum(row[1] for row in rows) / len(rows)\ntest_mean = sum(row[1] for row in test) / len(test)\ndef accuracy(cut):\n    correct = 0\n    for date, count, label in test:\n        pred = 1 if count > cut else 0\n        if pred == label:\n            correct += 1\n    return round(correct / len(test), 2)\nleaked = accuracy(all_cut)\nhonest = accuracy(train_cut)\ncounts = {0: 0, 1: 0}\nfor date, count, label in train:\n    counts[label] += 1\nbaseline = 1 if counts[1] > counts[0] else 0\nbaseline_score = round(sum(1 for date, count, label in test if label == baseline) / len(test), 2)\nprint(\"rows:\", len(rows), \"first:\", rows[0][0], \"last:\", rows[-1][0])\nprint(\"dates in order:\", dates == sorted(dates))\nprint(\"train rows:\", len(train), \"test rows:\", len(test), \"lengths add up:\", len(train) + len(test) == len(rows))\nprint(\"test comes after train:\", min(row[0] for row in test) > max(row[0] for row in train))\nprint(\"cut from train rows:\", round(train_cut, 2), \"cut from all rows:\", round(all_cut, 2), \"test mean:\", round(test_mean, 2))\nprint(\"leaked score:\", leaked)\nprint(\"honest score:\", honest)\nprint(\"honest lower than leaked:\", honest < leaked)\nprint(\"leaked looks better but used the test rows\")\nprint(\"train zero labels:\", counts[0], \"train one labels:\", counts[1], \"baseline label:\", baseline)\nprint(\"baseline accuracy:\", baseline_score, \"honest accuracy:\", honest, \"honest beats baseline:\", honest > baseline_score)\nrecords = []\nscores = []\nprint(\"step\".ljust(6) + \"date\".ljust(12) + \"cut\".rjust(8) + \"pred\".rjust(6) + \"label\".rjust(7) + \"score\".rjust(7))\nfor my_quiz in range(7, 12):\n    train_rows = rows[:my_quiz]\n    date, count, label = rows[my_quiz]\n    cut = sum(row[1] for row in train_rows) / len(train_rows)\n    pred = 1 if count > cut else 0\n    score = 1.0 if pred == label else 0.0\n    scores.append(score)\n    step = my_quiz - 6\n    records.append((step, date, count, label, round(cut, 2), pred, score))\n    print(str(step).ljust(6) + date.ljust(12) + str(round(cut, 2)).rjust(8) + str(pred).rjust(6) + str(label).rjust(7) + str(score).rjust(7))\nprint(\"scores:\", scores)\nprint(\"count:\", len(scores), \"mean score:\", round(sum(scores) / len(scores), 2))\nbest_step = records[0][0]\nbest_score = records[0][6]\nworst = records[0]\nfor record in records[1:]:\n    if record[6] > best_score:\n        best_step = record[0]\n        best_score = record[6]\n    if record[6] < worst[6]:\n        worst = record\nsummary = [(\"count\", len(scores)), (\"mean\", round(sum(scores) / len(scores), 2)), (\"best step\", best_step), (\"worst step\", worst[0])]\nfor my_drill, my_sweep in summary:\n    print(my_drill.ljust(10) + str(my_sweep).rjust(6))\nstep, date, count, label, cut, pred, score = worst\nprint(\"worst step:\", step, \"date:\", date)\nprint(\"row count:\", count, \"label:\", label, \"predicted:\", pred, \"cut:\", cut)\nprint(\"score:\", score)\nprint(\"look at this row: the count sat above the cut but the day was quiet\")\nprint(\"date\".ljust(12) + \"count\".rjust(6) + \"label\".rjust(7) + \"pred\".rjust(6))\nfor date, count, label in test[:3]:\n    pred = 1 if count > train_cut else 0\n    print(date.ljust(12) + str(count).rjust(6) + str(label).rjust(7) + str(pred).rjust(6))\nprint(\"keep the newest rows back, score on them once, and never tune on them.\")",
      "tip": "The report shows 12 rows from 2026-02-01 to 2026-02-12, a 7 and 5 split with both checks True, train cut 12.0 and all rows cut 13.0, leaked score 1.0 and honest score 0.8, baseline label 0 with 0.2 against honest 0.8, five rolling steps with mean 0.8, summary best step 1 and worst step 2, worst row 2026-02-09 count 13 label 0 predicted 1 cut 12.38, and three aligned test rows. It ends with the rule of thumb.",
      "output": "rows: 12 first: 2026-02-01 last: 2026-02-12\ndates in order: True\ntrain rows: 7 test rows: 5 lengths add up: True\ntest comes after train: True\ncut from train rows: 12.0 cut from all rows: 13.0 test mean: 14.4\nleaked score: 1.0\nhonest score: 0.8\nhonest lower than leaked: True\nleaked looks better but used the test rows\ntrain zero labels: 5 train one labels: 2 baseline label: 0\nbaseline accuracy: 0.2 honest accuracy: 0.8 honest beats baseline: True\nstep  date             cut  pred  label  score\n1     2026-02-08      12.0     1      1    1.0\n2     2026-02-09     12.38     1      0    0.0\n3     2026-02-10     12.44     1      1    1.0\n4     2026-02-11      12.6     1      1    1.0\n5     2026-02-12     12.91     1      1    1.0\nscores: [1.0, 0.0, 1.0, 1.0, 1.0]\ncount: 5 mean score: 0.8\ncount          5\nmean         0.8\nbest step      1\nworst step     2\nworst step: 2 date: 2026-02-09\nrow count: 13 label: 0 predicted: 1 cut: 12.38\nscore: 0.0\nlook at this row: the count sat above the cut but the day was quiet\ndate         count  label  pred\n2026-02-08      15      1     1\n2026-02-09      13      0     1\n2026-02-10      14      1     1\nkeep the newest rows back, score on them once, and never tune on them.\n"
    },
    "task": "Use these twelve fixed project window: [{{s:\"2026-06-01\"}}, {{n:20}}, {{n:0}}], [{{s:\"2026-06-02\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-03\"}}, {{n:21}}, {{n:0}}], [{{s:\"2026-06-04\"}}, {{n:23}}, {{n:1}}], [{{s:\"2026-06-05\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-06\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-07\"}}, {{n:22}}, {{n:0}}], [{{s:\"2026-06-08\"}}, {{n:25}}, {{n:1}}], [{{s:\"2026-06-09\"}}, {{n:23}}, {{n:0}}], [{{s:\"2026-06-10\"}}, {{n:24}}, {{n:1}}], [{{s:\"2026-06-11\"}}, {{n:26}}, {{n:1}}], [{{s:\"2026-06-12\"}}, {{n:24}}, {{n:1}}]. Slice {{v:train}} = {{v:window}}[:{{n:7}}] and {{v:test}} = {{v:window}}[{{n:7}}:]. Compute dates, {{v:train_cut}}, {{v:all_cut}}, {{v:test_mean}}, {{v:leaked}}, {{v:honest}}, train label counts with baseline and {{v:baseline_score}}. Print the full report: row count and date range, date order, split sizes with lengths-add-up and test-after-train checks, cuts with test mean, leaked and honest scores with comparison and warning, train label counts with baseline label, baseline and honest accuracy with beats-baseline check. Run the rolling loop from {{n:7}} up to {{n:12}} into records and scores, print the aligned table, scores, count and mean, the summary table, the worst step row details, the look-at-this-row line, an aligned head with date, count, label and honest prediction followed by the first {{n:3}} test window, and end with {{s:\"keep the newest rows back, score on them once, and never tune on them.\"}} Show these exact output lines:\n{{out:rows: 12 first: 2026-06-01 last: 2026-06-12\\ndates in order: true\\ntrain rows: 7 test rows: 5 lengths add up: true\\ntest comes after train: true\\ncut from train rows: 22.0 cut from all rows: 23.0 test mean: 24.4\\nleaked score: 1.0\\nhonest score: 0.8\\nhonest lower than leaked: true\\nleaked looks better but used the test rows\\ntrain zero labels: 5 train one labels: 2 baseline label: 0\\nbaseline accuracy: 0.2 honest accuracy: 0.8 honest beats baseline: true\\nstep date cut pred label score\\n1 2026-06-08 22.0 1 1 1.0\\n2 2026-06-09 22.38 1 0 0.0\\n3 2026-06-10 22.44 1 1 1.0\\n4 2026-06-11 22.6 1 1 1.0\\n5 2026-06-12 22.91 1 1 1.0\\nscores: [1.0, 0.0, 1.0, 1.0, 1.0]\\ncount: 5 mean score: 0.8\\ncount 5\\nmean 0.8\\nbest step 1\\nworst step 2\\nworst step: 2 date: 2026-06-09\\nrow count: 23 label: 0 predicted: 1 cut: 22.38\\nscore: 0.0\\nlook at this row: the count sat above the cut but the day was quiet\\ndate count label pred\\n2026-06-08 25 1 1\\n2026-06-09 23 0 1\\n2026-06-10 24 1 1\\nkeep the newest rows back, score on them once, and never tune on them.}}",
    "expected": "rows: 12 first: 2026-06-01 last: 2026-06-12\ndates in order: true\ntrain rows: 7 test rows: 5 lengths add up: true\ntest comes after train: true\ncut from train rows: 22.0 cut from all rows: 23.0 test mean: 24.4\nleaked score: 1.0\nhonest score: 0.8\nhonest lower than leaked: true\nleaked looks better but used the test rows\ntrain zero labels: 5 train one labels: 2 baseline label: 0\nbaseline accuracy: 0.2 honest accuracy: 0.8 honest beats baseline: true\nstep date cut pred label score\n1 2026-06-08 22.0 1 1 1.0\n2 2026-06-09 22.38 1 0 0.0\n3 2026-06-10 22.44 1 1 1.0\n4 2026-06-11 22.6 1 1 1.0\n5 2026-06-12 22.91 1 1 1.0\nscores: [1.0, 0.0, 1.0, 1.0, 1.0]\ncount: 5 mean score: 0.8\ncount 5\nmean 0.8\nbest step 1\nworst step 2\nworst step: 2 date: 2026-06-09\nrow count: 23 label: 0 predicted: 1 cut: 22.38\nscore: 0.0\nlook at this row: the count sat above the cut but the day was quiet\ndate count label pred\n2026-06-08 25 1 1\n2026-06-09 23 0 1\n2026-06-10 24 1 1\nkeep the newest rows back, score on them once, and never tune on them.",
    "hint": "Keep each section in order: window and checks, cuts and leak, baseline, rolling table, summary, worst row, three aligned window and the rule line.",
    "require": {
      "re": /window\s*=\s*\[[\s\S]*dates\s*=\s*\[row\[0\][\s\S]*leaked\s*=\s*accuracy\s*\(\s*all_cut\s*\)[\s\S]*baseline\s*=\s*1\s+if\s+counts\[1\]\s*>\s*counts\[0\][\s\S]*for\s+i\s+in\s+range\s*\(\s*7\s*,\s*12\s*\)[\s\S]*worst step:[\s\S]*for\s+date,\s*count,\s*label\s+in\s+test\s*\[\s*:\s*3\s*\][\s\S]*keep the newest window back/,
      "message": "Print the complete final project report with all checks, cuts, leak, baseline, rolling table, summary, worst row, three aligned window and rule line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\bshutil\b|\bos\.|\bsys\.|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|__file__|sys\.stdout\s*=|\bpandas\b|\bseaborn\b|\brandom\b|plt\.show|savefig\s*\((?!\s*buf\s*,\s*format\s*=\s*"png"\s*\))|(?:^|[^\w.])import\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b|(?:^|[^\w.])from\s+(?:random|os|sys|time|datetime|subprocess|shutil|socket|urllib|requests|pandas|seaborn|secrets)\b))/,
        "message": "Use only fixed tables and plain Python. Do not use random, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "six days, one verdict",
    "intro": "One last program that joins the whole backtest toolkit.",
    "steps": [
      "Use the twelve fixed exit rows. Print row count and date order, split 7 train and 5 test, print both sides and check lengths add and test comes after train.",
      "Compute train cut, all rows cut and test mean. Write accuracy(cut) and print leaked score, honest score, honest lower than leaked and the plain leak line.",
      "Score the majority train label baseline and print baseline label, baseline accuracy, honest accuracy and honest beats baseline.",
      "Loop over the five newest rows, print the aligned rolling table, scores, count and mean, the summary table and the worst step row details.",
      "Print the aligned header and first 3 test rows with the honest prediction, print the rule of thumb sentence, and finish with the closing sentence."
    ],
    "task": "Use these six rows: [{{s:\"2029-01-05\"}}, {{n:41}}, {{n:0}}], [{{s:\"2029-01-06\"}}, {{n:43}}, {{n:0}}], [{{s:\"2029-01-07\"}}, {{n:42}}, {{n:0}}], [{{s:\"2029-01-08\"}}, {{n:44}}, {{n:1}}], [{{s:\"2029-01-09\"}}, {{n:43}}, {{n:1}}], [{{s:\"2029-01-10\"}}, {{n:47}}, {{n:1}}]. Split {{v:train}} = {{v:rows}}[:{{n:4}}] and {{v:test}} = {{v:rows}}[{{n:4}}:]. Predict {{n:1}} if value > cut, else {{n:0}}; round to 2 places. Print train and test ranges, both cuts, test mean, leaked (all) and honest (train) scores, leaked lower, baseline label and accuracy, honest beats baseline. Loop {{n:4}} to {{n:6}} on past rows; print table, scores, count, mean score, worst step/date, worst row: {{out:train: 4 2029-01-05..2029-01-08 test: 2 2029-01-09..2029-01-10\\ncut from train: 42.5 all cut: 43.33 test mean: 45.0\\nleaked score: 0.5 honest score: 1.0 leaked lower: true\\nbaseline label: 0 accuracy: 0.0 beats baseline: true\\nstep date cut pred label score\\n1 2029-01-09 42.5 1 1 1.0\\n2 2029-01-10 42.6 1 1 1.0\\nscores: [1.0, 1.0] count: 2 mean score: 1.0\\nworst step: 1 date: 2029-01-09 row: 43 1 1 cut 42.5}}",
    "expected": "train: 4 2029-01-05..2029-01-08 test: 2 2029-01-09..2029-01-10\ncut from train: 42.5 all cut: 43.33 test mean: 45.0\nleaked score: 0.5 honest score: 1.0 leaked lower: true\nbaseline label: 0 accuracy: 0.0 beats baseline: true\nstep date cut pred label score\n1 2029-01-09 42.5 1 1 1.0\n2 2029-01-10 42.6 1 1 1.0\nscores: [1.0, 1.0] count: 2 mean score: 1.0\nworst step: 1 date: 2029-01-09 row: 43 1 1 cut 42.5",
    "require": {
      "re": /(?=[\s\S]*sum\s*\()(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*4\s*,\s*6\s*\))(?=[\s\S]*\[:4\])(?=[\s\S]*\[4:\])/,
      "message": "Split rows[:4] and rows[4:], loop with range(4, 6) over past rows, and print the report."
    }
  }
];
