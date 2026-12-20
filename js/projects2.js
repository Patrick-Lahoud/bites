// Projects II: six data projects, built one step at a time.
// Same shape as unit 6: 6 projects, 4 lessons each, a challenge after each of
// the first five projects, and the exit ticket last. Every lesson adds one
// reference sheet item.
//
// The projects use the tools from Modules, NumPy and Pandas. Files are written
// in the same run before they are read, so no real disk is needed.

export const PROJECTS2_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "read the story file",
    "ref": {
      "title": "a text file of words",
      "text": "write() puts text in it. read() gives the text back.",
      "code": "with open(\"story.txt\", \"w\") as stack:\n    stack.write(\"a small sweetcorn\\n\")\nwith open(\"story.txt\") as stack:\n    text = stack.read()\nprint(len(text.split()))",
      "line": "Write() puts text in it"
    },
    "lesson": {
      "lead": "This is the first project: a word report. Start by writing a small story to a file, reading it back and counting its words.",
      "steps": [
        "Write a line of text to story.txt with open(..., \"w\") and .write().",
        "Open story.txt again and read it with .read().",
        "Split the text into words and print the count with len()."
      ],
      "code": "with open(\"story.txt\", \"w\") as crate:\n    crate.write(\"a small story about a small sweetcorn\\n\")\nwith open(\"story.txt\") as crate:\n    text = crate.read()\nprint(len(text.split()))",
      "output": "7",
      "tip": "The file holds plain text. split() breaks it at spaces and new lines, so every word becomes one item in a list."
    },
    "task": "Write {{s:\"notes.txt\"}} with the line stored in {{v:line}} ({{s:\"one two three four\"}}), read it back, and print the word count with {{fn:len}} and {{fn:text.split}}. Output: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /(?=[\s\S]*\bline\s*=\s*["\'][^"\']+["\'])(?=[\s\S]*notes\.txt[\s\S]*read\s*\()(?=[\s\S]*\.split\s*\(\s*\))/,
      "message": "Set line, write notes.txt, read it back and count the words with split()."
    },
    "hint": "Write notes.txt with that line, read it with open(), then print(len(text.split()))."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "count the words",
    "ref": {
      "title": "count words with Counter",
      "text": "Counter(words) counts each word in a list. It gives back a dictionary-like object where a missing word has count 0.",
      "code": "from collections import Counter\nwords = \"leek fennel leek\".split()\ncounts = Counter(words)\nprint(counts.most_common(2))",
      "line": "Counter(words) counts each word in a list"
    },
    "lesson": {
      "lead": "Now count how many times each word appears. Counter does the counting in one call.",
      "steps": [
        "Import Counter from collections.",
        "Give it the list of words.",
        "Call most_common(n) to see the biggest counts first."
      ],
      "code": "from collections import Counter\ntext = \"leek fennel leek bake fennel leek\"\nwords = text.split()\ncounts = Counter(words)\nprint(counts.most_common(2))",
      "output": "[('leek', 3), ('fennel', 2)]",
      "tip": "most_common gives tuples: the word first and its count second. A word not in the text has count 0."
    },
    "task": "Set {{v:text}} to {{s:\"pea pea bean corn pea\"}}. Count the words with {{fn:Counter}}. Print the count for {{s:\"pea\"}}, then print {{fn:counts.most_common}} for {{n:1}}. Output: {{out:3\n[('pea', 3)]}}.",
    "expected": "3\n[('pea', 3)]",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["\'][^"\']+["\'])(?=[\s\S]*Counter\s*\()(?=[\s\S]*most_common\s*\(\s*1\s*\))/,
      "message": "Set text, count the words with Counter and print counts[\"pea\"] and most_common(1)."
    },
    "hint": "Import Counter, make counts = Counter(text.split()), then print(counts[\"pea\"]) and print(counts.most_common(1))."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "the top ten table",
    "ref": {
      "title": "top ten table",
      "text": "most_common(10) gives up to ten (word, count) pairs, biggest first. A loop prints one line per pair, with the word left in 10 and the count right in 5.",
      "code": "for word, count in counts.most_common(10):\n    print(f\"{word:<10}{count:>5}\")",
      "line": "Most_common(10) gives up to ten (word, count) pairs, biggest first"
    },
    "lesson": {
      "lead": "A list of tuples is hard to read as a report. Print the top ten as a small table with straight columns.",
      "steps": [
        "Call most_common(10) on the Counter.",
        "Loop over the word and count pairs.",
        "Print the word left in 10 and the count right in 5."
      ],
      "code": "from collections import Counter\ntray = \"beet cabbage beet bake cabbage beet apricot quince soup rice bean corn pea\"\ncounts = Counter(tray.split())\nprint(f\"{'word':<10}{'count':>5}\")\nfor word, count in counts.most_common(10):\n    print(f\"{word:<10}{count:>5}\")",
      "output": "word      count\nbeet          3\ncabbage         2\nbake          1\napricot          1\nquince          1\nsoup          1\nrice          1\nbean          1\ncorn          1\npea           1",
      "tip": "most_common(10) stops after ten rows, even when the story has more different words."
    },
    "task": "Set {{v:text}} to {{s:\"sun sun moon star sun moon\"}}. Count the words with {{fn:Counter}}. Print a header with {{v:ledger}} left in {{n:10}} and {{v:invoice}} right in {{n:5}}, then print the top {{n:3}} rows with {{fn:counts.most_common}}. Output: {{out:word count\nsun 3\nmoon 2\nstar 1}}.",
    "expected": "word count\nsun 3\nmoon 2\nstar 1",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["\'][^"\']+["\'])(?=[\s\S]*Counter\s*\()(?=[\s\S]*:<10)(?=[\s\S]*:>5)(?=[\s\S]*most_common\s*\(\s*3\s*\))/,
      "message": "Set text, count the words with Counter, use the two f-string widths and most_common(3)."
    },
    "hint": "Print the width header, then loop over counts.most_common(3) and print f\"{ledger:<10}{invoice:>5}\"."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "the full word report",
    "ref": {
      "title": "the word report",
      "text": "A word report has a title, the total number of words, the number of different words and the top ten table. Read the file, count with Counter, then print each part in order.",
      "code": "print(\"WORD REPORT\")\nprint(f\"words: {len(words)}\")\nprint(f\"different: {len(counts)}\")",
      "line": "A word report has a title, the total number of words, the number of different words and the…"
    },
    "lesson": {
      "lead": "Put the pieces together. Read the file, count the words and print a report that someone can read at a glance.",
      "steps": [
        "Read the file and split it into words.",
        "Count all words and different words with len().",
        "Print the title, two totals and the top ten table."
      ],
      "code": "from collections import Counter\nwith open(\"story.txt\", \"w\") as binder:\n    binder.write(\"the small artichoke grows in the warm ground and the small artichoke feeds the happy cook at home\\n\")\nwith open(\"story.txt\") as binder:\n    words = binder.read().split()\ncounts = Counter(words)\nprint(\"WORD REPORT\")\nprint(f\"words: {len(words)}\")\nprint(f\"different: {len(counts)}\")\nprint(f\"{'word':<10}{'count':>5}\")\nfor word, count in counts.most_common(10):\n    print(f\"{word:<10}{count:>5}\")",
      "output": "WORD REPORT\nwords: 18\ndifferent: 13\nword      count\nthe           4\nsmall         2\nartichoke        2\ngrows         1\nin            1\nwarm          1\nground        1\nand           1\nfeeds         1\nhappy         1",
      "tip": "This report is a real program. Change the text in story.txt and run it again to get a new report."
    },
    "task": "Set {{v:story}} = {{s:\"moss fern moss reed moss\"}}. Write {{v:story}} to {{s:\"story.txt\"}}, read it back, split it into words, count the words with {{fn:Counter}}, and print a report. Print {{s:\"WORD REPORT\"}} first, then {{s:\"words:\"}} and the total words, {{s:\"different:\"}} and the number of different words, then the top {{n:10}} rows with {{fn:counts.most_common}} under a header with {{s:\"word\"}} left in {{n:10}} and {{s:\"count\"}} right in {{n:5}}.",
    "expected": "WORD REPORT\nwords: 5\ndifferent: 3\nword      count\nmoss          3\nfern          1\nreed          1",
    "require": {
      "re": /(?=[\s\S]*\bstory\s*=\s*["'][^"']+["'])(?=[\s\S]*story\.txt)(?=[\s\S]*read\s*\(\))(?=[\s\S]*Counter\s*\()(?=[\s\S]*most_common\s*\()(?=[\s\S]*:\s*<\s*10)(?=[\s\S]*:\s*>\s*5)(?=[\s\S]*WORD REPORT)(?=[\s\S]*words:)(?=[\s\S]*different:)(?=[\s\S]*print\s*\()/,
      "message": "Set story, write and read story.txt, count with Counter, print WORD REPORT, words:, different: and the padded most_common table."
    },
    "hint": "Write story to story.txt and read it back, then make counts = Counter(words) and print WORD REPORT, words:, different: and the padded most_common(10) table."
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "recipe word tally",
    "intro": "No new words. Your own recipe line, counted with Counter and aligned.",
    "task": "Set {{v:recipe}} = {{s:\"oats rye oats spelt oats rye\"}}. Write {{v:recipe}} to {{s:\"recipe.txt\"}} and read it back. Count the words with {{fn:Counter}}. Print {{s:\"words:\"}} and the total words, {{s:\"different:\"}} and the number of different words, then the top {{n:3}} rows with {{fn:counts.most_common}} under a header with {{s:\"word\"}} left in {{n:10}} and {{s:\"count\"}} right in {{n:5}}.",
    "expected": "words: 6\ndifferent: 3\nword      count\noats          3\nrye           2\nspelt         1",
    "require": {
      "re": /(?=[\s\S]*\brecipe\s*=\s*["'][^"']+["'])(?=[\s\S]*recipe\.txt)(?=[\s\S]*read\s*\(\))(?=[\s\S]*Counter\s*\()(?=[\s\S]*most_common\s*\(\s*3\s*\))(?=[\s\S]*:\s*<\s*10)(?=[\s\S]*:\s*>\s*5)(?=[\s\S]*words:)(?=[\s\S]*different:)(?=[\s\S]*print\s*\()/,
      "message": "Set recipe, write and read recipe.txt, count with Counter, print words:, different: and the top three padded rows with most_common(3)."
    }
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "the spending table",
    "ref": {
      "title": "the spending table",
      "text": "A spending table has one row per spend with a day, a category and an amount. DataFrame.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"day\": [\"d1\", \"d2\"], \"category\": [\"food\", \"travel\"], \"amount\": [10.0, 4.0]})\nprint(df)\nprint(df[\"amount\"].sum())",
      "line": "A spending table has one row per spend with a day, a category and an amount"
    },
    "lesson": {
      "lead": "This is the second project: a spending tracker. Begin by putting a few spends into a Pandas table.",
      "steps": [
        "Put the days, categories and amounts in three lists.",
        "Make a DataFrame from a dictionary of lists.",
        "Print the table and the total with df[\"amount\"].sum()."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\n    \"day\": [\"2026-12-01\", \"2026-12-01\", \"2026-12-02\", \"2026-12-03\"],\n    \"category\": [\"food\", \"travel\", \"food\", \"food\"],\n    \"amount\": [12.5, 4.0, 6.0, 8.5]\n})\nprint(df)\nprint(\"total\", df[\"amount\"].sum())",
      "output": "          day category  amount\n0  2026-12-01     food    12.5\n1  2026-12-01   travel     4.0\n2  2026-12-02     food     6.0\n3  2026-12-03     food     8.5\ntotal 31.0",
      "tip": "Every spend is one row. The amount column is numbers, so Pandas can add it in one call."
    },
    "task": "Make {{v:docket}} with {{fn:pd.DataFrame}} from {{v:data}} with column {{s:\"category\"}} holding {{s:\"food\"}}, {{s:\"travel\"}}, {{s:\"food\"}} and column {{s:\"amount\"}} holding {{n:5.5}}, {{n:2.0}}, {{n:4.5}}. Print {{v:docket}}, then print {{s:\"total\"}} and the sum of the {{s:\"amount\"}} column. Output: {{out:category amount\n0 food 5.5\n1 travel 2.0\n2 food 4.5\ntotal 12.0}}.",
    "expected": "category amount\n0 food 5.5\n1 travel 2.0\n2 food 4.5\ntotal 12.0",
    "require": {
      "re": /(?=[\s\S]*\bdata\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.sum\s*\(\s*\))/,
      "message": "Store the columns in data, make docket with pd.DataFrame and add the amount column with .sum()."
    },
    "hint": "Make the table with pd.DataFrame, print it, then print(\"total\", docket[\"amount\"].sum())."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "total by category",
    "ref": {
      "title": "total for each category",
      "text": "sum() puts the rows in groups by category, then adds the amount inside each group.",
      "code": "import pandas as pd\npurse = pd.DataFrame({\"category\": [\"food\", \"travel\", \"food\"], \"amount\": [5.0, 2.0, 4.0]})\nprint(purse.groupby(\"category\")[\"amount\"].sum())",
      "line": "Sum() puts the rows in groups by category, then adds the amount inside each group"
    },
    "lesson": {
      "lead": "The tracker should say where the money went. Group the rows by category and add the amounts.",
      "steps": [
        "Pick the column to group by with groupby(\"category\").",
        "Pick the amount column.",
        "Call .sum() to add each group."
      ],
      "code": "import pandas as pd\nwallet = pd.DataFrame({\n    \"category\": [\"food\", \"travel\", \"food\", \"food\"],\n    \"amount\": [12.5, 4.0, 6.0, 8.5]\n})\nprint(wallet.groupby(\"category\")[\"amount\"].sum())",
      "output": "category\nfood      27.0\ntravel     4.0\nName: amount, dtype: float64",
      "tip": "The answer is a Series. The category names sit down the left and each total sits next to its name."
    },
    "task": "Make {{v:roster}} with {{fn:pd.DataFrame}} from {{v:data}} with column {{s:\"category\"}} holding {{s:\"books\"}}, {{s:\"food\"}}, {{s:\"books\"}} and column {{s:\"amount\"}} holding {{n:4.0}}, {{n:6.0}}, {{n:2.0}}. Print the sum of {{s:\"amount\"}} grouped by {{s:\"category\"}}. Output: {{out:category\nbooks 6.0\nfood 6.0\nname: amount, dtype: float64}}.",
    "expected": "category\nbooks 6.0\nfood 6.0\nname: amount, dtype: float64",
    "require": {
      "re": /(?=[\s\S]*\bdata\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*groupby\s*\(\s*["\']category["\']\s*\))/,
      "message": "Store the columns in data, make the table with pd.DataFrame and group by category."
    },
    "hint": "Print roster.groupby(\"category\")[\"amount\"].sum()."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "the biggest day",
    "ref": {
      "title": "the biggest day",
      "text": "sum(). Then sort_values(ascending=False) puts the biggest day first, and head(1) keeps just that row.",
      "code": "daily = df.groupby(\"day\")[\"amount\"].sum()\nprint(daily.sort_values(ascending=False).head(1))",
      "line": "Sum()"
    },
    "lesson": {
      "lead": "Which day cost the most? Total each day first, then sort the totals from big to small.",
      "steps": [
        "Group by day and sum the amounts.",
        "Sort with sort_values(ascending=False).",
        "Show the first row with head(1)."
      ],
      "code": "import pandas as pd\nsatchel = pd.DataFrame({\n    \"day\": [\"2026-12-01\", \"2026-12-01\", \"2026-12-02\", \"2026-12-03\"],\n    \"amount\": [12.5, 4.0, 6.0, 8.5]\n})\ndaily = satchel.groupby(\"day\")[\"amount\"].sum()\nprint(daily.sort_values(ascending=False).head(1))",
      "output": "day\n2026-12-01    16.5\nName: amount, dtype: float64",
      "tip": "head(1) keeps the day label with the amount, so the answer says which day it was."
    },
    "task": "Make {{v:booking}} with {{fn:pd.DataFrame}} from {{v:data}} with column {{s:\"day\"}} holding {{s:\"d1\"}}, {{s:\"d1\"}}, {{s:\"d2\"}} and column {{s:\"amount\"}} holding {{n:5.0}}, {{n:3.0}}, {{n:9.0}}. Group by {{s:\"day\"}}, sum {{s:\"amount\"}}, sort the totals from biggest to smallest with {{fn:sort_values}}, and print the top row with {{fn:head}} for {{n:1}}. Output: {{out:day\nd2 9.0\nname: amount, dtype: float64}}.",
    "expected": "day\nd2 9.0\nname: amount, dtype: float64",
    "require": {
      "re": /(?=[\s\S]*\bdata\s*=\s*\{)(?=[\s\S]*groupby\s*\(\s*["\']day["\']\s*\))(?=[\s\S]*sort_values\s*\()(?=[\s\S]*head\s*\(\s*1\s*\))/,
      "message": "Store the columns in data, group by day, sum, sort with sort_values and keep one row with head(1)."
    },
    "hint": "Make daily totals with groupby(\"day\")[\"amount\"].sum(), then print(daily.sort_values(ascending=False).head(1))."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "the spending report",
    "ref": {
      "title": "the spending report",
      "text": "A spending report prints the total, the totals by category and the biggest day. Build the table, then call groupby, sum, sort_values and head in order.",
      "code": "print(\"SPENDING REPORT\")\nprint(\"total\", df[\"amount\"].sum())\nprint(\"by category:\")\nprint(df.groupby(\"category\")[\"amount\"].sum())",
      "line": "A spending report prints the total, the totals by category and the biggest day"
    },
    "lesson": {
      "lead": "Put the tracker together. One program prints the total, the category totals and the biggest day.",
      "steps": [
        "Build the spending table.",
        "Print the total and the groupby total by category.",
        "Print the daily totals sorted big to small with head(1)."
      ],
      "code": "import pandas as pd\ntrunk = pd.DataFrame({\n    \"day\": [\"2026-12-01\", \"2026-12-01\", \"2026-12-02\", \"2026-12-03\", \"2026-12-03\"],\n    \"category\": [\"food\", \"travel\", \"food\", \"food\", \"books\"],\n    \"amount\": [12.5, 4.0, 6.0, 8.5, 15.0]\n})\nprint(\"SPENDING REPORT\")\nprint(\"total\", trunk[\"amount\"].sum())\nprint(\"by category:\")\nprint(trunk.groupby(\"category\")[\"amount\"].sum())\ndaily = trunk.groupby(\"day\")[\"amount\"].sum()\nprint(\"biggest day:\")\nprint(daily.sort_values(ascending=False).head(1))",
      "output": "SPENDING REPORT\ntotal 46.0\nby category:\ncategory\nbooks     15.0\nfood      27.0\ntravel     4.0\nName: amount, dtype: float64\nbiggest day:\nday\n2026-12-03    23.5\nName: amount, dtype: float64",
      "tip": "The report is still only a few lines. Change the rows and run it again to see a new report."
    },
    "task": "Make {{v:ticket}} with {{fn:pd.DataFrame}} from {{v:data}} with column {{s:\"day\"}} holding {{s:\"d1\"}}, {{s:\"d2\"}}, {{s:\"d2\"}}, {{s:\"category\"}} holding {{s:\"food\"}}, {{s:\"travel\"}}, {{s:\"food\"}} and {{s:\"amount\"}} holding {{n:6.0}}, {{n:4.0}}, {{n:8.0}}. Print {{s:\"SPENDING REPORT\"}}, then {{s:\"total\"}} with the amount sum, then {{s:\"by category:\"}} with the category sums, then {{s:\"biggest day:\"}} with the daily totals sorted from biggest to smallest and limited with {{fn:head}} for {{n:1}}. Output: {{out:spending report\ntotal 18.0\nby category:\ncategory\nfood 14.0\ntravel 4.0\nname: amount, dtype: float64\nbiggest day:\nday\nd2 12.0\nname: amount, dtype: float64}}.",
    "expected": "spending report\ntotal 18.0\nby category:\ncategory\nfood 14.0\ntravel 4.0\nname: amount, dtype: float64\nbiggest day:\nday\nd2 12.0\nname: amount, dtype: float64",
    "require": {
      "re": /(?=[\s\S]*\bdata\s*=\s*\{)(?=[\s\S]*groupby\s*\()(?=[\s\S]*sort_values\s*\()(?=[\s\S]*head\s*\(\s*1\s*\))/,
      "message": "Store the columns in data, then report with groupby, sort_values and head(1)."
    },
    "hint": "Print the heading and total, then ticket.groupby(\"category\")[\"amount\"].sum(), then daily totals sorted with sort_values(ascending=False).head(1)."
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "spending rows and biggest day",
    "intro": "No new words. Your own spending table, filter, totals and top day.",
    "task": "Set {{v:spend_data}} = {\"day\": [\"2026-05-01\", \"2026-05-01\", \"2026-05-02\", \"2026-05-03\"], \"category\": [\"food\", \"travel\", \"food\", \"books\"], \"amount\": [8, 4, 12, 15]} and {{v:threshold}} = {{n:9}}. Make df with {{fn:pd.DataFrame}} from {{v:spend_data}}. Print the rows where {{s:\"amount\"}} is greater than {{v:threshold}}, then print {{s:\"rows over:\"}} and how many rows remain. Print {{s:\"by category:\"}} and the total {{s:\"amount\"}} by {{s:\"category\"}} with {{fn:groupby}}. Print {{s:\"biggest day:\"}} and the name of the biggest spending day from the daily totals with {{fn:sort_values}} and {{fn:head}} for {{n:1}}.",
    "expected": "          day category  amount\n2  2026-05-02     food      12\n3  2026-05-03    books      15\nrows over: 2\nby category:\ncategory\nbooks     15\nfood      20\ntravel     4\nName: amount, dtype: int64\nbiggest day: 2026-05-03",
    "require": {
      "re": /(?=[\s\S]*\bspend_data\s*=\s*\{)(?=[\s\S]*\bthreshold\s*=\s*9\b)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\[["']amount["']\]\s*>\s*threshold)(?=[\s\S]*groupby\s*\(\s*["']category["']\s*\))(?=[\s\S]*sort_values\s*\()(?=[\s\S]*\.head\s*\(\s*1\s*\))(?=[\s\S]*rows over:)(?=[\s\S]*by category:)(?=[\s\S]*biggest day:)(?=[\s\S]*print\s*\()/,
      "message": "Set spend_data and threshold, make df, filter amount > threshold, group by category, and use sort_values with head(1) for the biggest day."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "scores in an array",
    "ref": {
      "title": "scores as an array",
      "text": "This is the third project: a grade curve. Start by putting a class's scores into one NumPy array.",
      "code": "import numpy as np\nscores = np.array([60, 70, 80, 90])\nprint(scores)\nprint(scores.mean())",
      "line": "This is the third project: a grade curve"
    },
    "lesson": {
      "lead": "This is the third project: a grade curve. Start by putting a class's scores into one NumPy array.",
      "steps": [
        "Make the array with np.array([...]).",
        "Print the array and its shape.",
        "Ask for the mean with scores.mean()."
      ],
      "code": "import numpy as np\nscores = np.array([52, 68, 75, 81, 94])\nprint(scores)\nprint(scores.shape)\nprint(scores.mean())",
      "output": "[52 68 75 81 94]\n(5,)\n74.0",
      "tip": "The shape tells you how many scores are in the array. One value per score comes back in the same order."
    },
    "task": "Make {{v:scores}} with {{fn:np.array}} holding {{n:55}}, {{n:65}}, {{n:75}}, {{n:85}}, {{n:95}}. Print {{v:scores}}, then {{v:scores.shape}}, then {{fn:scores.mean}} followed by empty brackets. Output: {{out:[55 65 75 85 95]\n(5,)\n75.0}}.",
    "expected": "[55 65 75 85 95]\n(5,)\n75.0",
    "require": {
      "re": /(?=[\s\S]*\bscores\s*=\s*np\.array\s*\([^)]*\))(?=[\s\S]*scores\.shape)(?=[\s\S]*scores\.mean\s*\(\s*\))/,
      "message": "Make scores with np.array([...]) and print the array, scores.shape and scores.mean()."
    },
    "hint": "Make scores = np.array([55, 65, 75, 85, 95]), then print scores, scores.shape and scores.mean()."
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "mean and spread",
    "ref": {
      "title": "mean and std",
      "text": "mean() is the class average. std() is the standard deviation: a measure of how far the scores spread from the mean.",
      "code": "import numpy as np\nscores = np.array([2, 4, 6, 8])\nprint(scores.mean())\nprint(round(scores.std(), 2))",
      "line": "Mean() is the class average"
    },
    "lesson": {
      "lead": "The mean says how the class did on average. The standard deviation says how spread out the scores are.",
      "steps": [
        "Find the mean with scores.mean().",
        "Find the spread with scores.std().",
        "Round the numbers to two decimals when you print them."
      ],
      "code": "import numpy as np\nscores = np.array([52, 68, 75, 81, 94])\nprint(\"mean\", scores.mean())\nprint(\"std\", round(scores.std(), 2))",
      "output": "mean 74.0\nstd 13.93",
      "tip": "A small std means the scores sit close to the mean. A big std means they are spread out."
    },
    "task": "Make {{v:scores}} with {{fn:np.array}} holding {{n:40}}, {{n:60}}, {{n:80}}, {{n:100}}. Print the mean with {{fn:scores.mean}}, then print {{fn:round}} of the spread from {{fn:scores.std}} to {{n:2}} decimal places. Output: {{out:70.0\n22.36}}.",
    "expected": "70.0\n22.36",
    "require": {
      "re": /(?=[\s\S]*\bscores\s*=\s*np\.array\s*\([^)]*\))(?=[\s\S]*scores\.mean\s*\(\s*\))(?=[\s\S]*scores\.std\s*\(\s*\))(?=[\s\S]*round\s*\()/,
      "message": "Make scores with np.array([...]) and print scores.mean() and round(scores.std(), 2)."
    },
    "hint": "Print scores.mean(), then print(round(scores.std(), 2))."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "z-scores",
    "ref": {
      "title": "z-score",
      "text": "A z-score says how many standard deviations a value sits from the mean. The whole array gets its z-scores at once with (scores - mean) / std.",
      "code": "import numpy as np\nscores = np.array([2, 4, 6, 8])\nmean = scores.mean()\nstd = scores.std()\nz = (scores - mean) / std\nprint(z)",
      "line": "A z-score says how many standard deviations a value sits from the mean"
    },
    "lesson": {
      "lead": "A raw score of 80 can be high in one class and low in another. A z-score compares it with the class mean and spread.",
      "steps": [
        "Save the mean and std in variables.",
        "Subtract the mean from the whole array.",
        "Divide by std with (scores - mean) / std."
      ],
      "code": "import numpy as np\nscores = np.array([52, 68, 75, 81, 94])\nmean = scores.mean()\nstd = scores.std()\nz = (scores - mean) / std\nfor value in z:\n    print(round(value, 2))",
      "output": "-1.58\n-0.43\n0.07\n0.5\n1.44",
      "tip": "A z-score near 0 is close to the mean. A positive z-score is above the mean; a negative one is below."
    },
    "task": "Make {{v:scores}} with {{fn:np.array}} holding {{n:50}}, {{n:70}}, {{n:90}}. Set {{v:mean}} to {{fn:scores.mean}} and {{v:std}} to {{fn:scores.std}}. Make {{v:z}} from {{v:scores}} minus {{v:mean}}, divided by {{v:std}}, and print each value with {{fn:round}} to {{n:2}} decimal places. Output: {{out:-1.22\n0.0\n1.22}}.",
    "expected": "-1.22\n0.0\n1.22",
    "require": {
      "re": /(?=[\s\S]*\bscores\s*=\s*np\.array\s*\([^)]*\))(?=[\s\S]*scores\.mean\s*\(\s*\))(?=[\s\S]*scores\.std\s*\(\s*\))(?=[\s\S]*\/\s*std\b)(?=[\s\S]*round\s*\()/,
      "message": "Use scores.mean(), scores.std() and divide by std with (scores - mean) / std."
    },
    "hint": "Set mean and std first, compute z = (scores - mean) / std, then loop over z and print(round(value, 2))."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "the curve and the pass line",
    "ref": {
      "title": "the curved score and pass mask",
      "text": "A curve adds points to every score at once: curved = scores + 5. A comparison makes a mask: pass_line = curved >= 70.",
      "code": "curved = scores + 5\npass_line = curved >= 70\nprint(curved[pass_line])\nprint(pass_line.sum())",
      "line": "A curve adds points to every score at once: curved = scores + 5"
    },
    "lesson": {
      "lead": "Now curve the scores and mark the pass line. A comparison on the array gives a mask of True and False.",
      "steps": [
        "Add the curve points to the whole array.",
        "Compare curved with the pass mark to make a mask.",
        "Filter the passing scores and count them."
      ],
      "code": "import numpy as np\nscores = np.array([52, 68, 75, 81, 94])\nmean = scores.mean()\nstd = scores.std()\nhamper = (scores - mean) / std\ncurved = scores + 5\npass_line = curved >= 70\nprint(\"GRADE CURVE\")\nprint(\"scores:\", scores)\nprint(\"mean:\", round(mean, 2))\nprint(\"std:\", round(std, 2))\nprint(\"z-scores:\")\nfor carrier in hamper:\n    print(round(carrier, 2))\nprint(\"curved:\", curved)\nprint(\"pass line: 70\")\nprint(\"mask:\", pass_line)\nprint(\"passed:\", curved[pass_line])\nprint(\"pass count:\", pass_line.sum())",
      "output": "GRADE CURVE\nscores: [52 68 75 81 94]\nmean: 74.0\nstd: 13.93\nz-scores:\n-1.58\n-0.43\n0.07\n0.5\n1.44\ncurved: [57 73 80 86 99]\npass line: 70\nmask: [False  True  True  True  True]\npassed: [73 80 86 99]\npass count: 4",
      "tip": "The mask has one True or False for each score. curved[pass_line] keeps only the scores where the mask is True."
    },
    "task": "Make {{v:scores}} with {{fn:np.array}} holding {{n:45}}, {{n:60}}, {{n:70}}, {{n:85}}, {{n:95}}. Print the mean rounded to {{n:2}} decimals and the standard deviation rounded to {{n:2}} decimals with {{fn:round}}. Set {{v:curved}} to {{v:scores}} plus {{n:5}} and {{v:pass_line}} to {{v:curved}} at least {{n:80}}. Print {{v:curved}}, {{v:pass_line}}, the passing scores with {{v:curved}} indexed by {{v:pass_line}}, then the count from {{fn:pass_line.sum}}. Output: {{out:71.0\n17.72\n[ 50 65 75 90 100]\n[false false false true true]\n[ 90 100]\n2}}.",
    "expected": "71.0\n17.72\n[ 50 65 75 90 100]\n[false false false true true]\n[ 90 100]\n2",
    "require": {
      "re": /(?=[\s\S]*scores\s*\+\s*5)(?=[\s\S]*>=\s*80)/,
      "message": "Curve with scores + 5 and make the mask with curved >= 80."
    },
    "hint": "Make curved = scores + 5 and pass_line = curved >= 80, then print the rounded mean and std, curved, pass_line, curved[pass_line] and pass_line.sum()."
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "curved marks with spread",
    "intro": "No new words. Your own scores, curve and pass mark with mean and spread.",
    "task": "Set {{v:scores_data}} = [52, 68, 75, 88, 94], {{v:curve}} = {{n:6}}, and {{v:pass_mark}} = {{n:80}}. Make scores with {{fn:np.array}} from {{v:scores_data}}. Set {{v:curved}} = {{v:scores}} + {{v:curve}} and {{v:pass_line}} = {{v:curved}} >= {{v:pass_mark}}. Print {{v:curved}} after {{s:\"curved:\"}}, {{v:pass_line}} after {{s:\"pass line:\"}}, the passing scores after {{s:\"passing:\"}}, and the pass count after {{s:\"count:\"}}. Then print the mean of {{v:curved}} rounded to {{n:2}} places after {{s:\"mean:\"}} and its spread (standard deviation) from {{fn:curved.std}} rounded to {{n:2}} places after {{s:\"spread:\"}}.",
    "expected": "curved: [ 58  74  81  94 100]\npass line: [False False  True  True  True]\npassing: [ 81  94 100]\ncount: 3\nmean: 81.4\nspread: 14.88",
    "require": {
      "re": /(?=[\s\S]*\bscores_data\s*=\s*\[)(?=[\s\S]*\bcurve\s*=\s*6\b)(?=[\s\S]*\bpass_mark\s*=\s*80\b)(?=[\s\S]*np\.array\s*\(\s*scores_data\s*\))(?=[\s\S]*\bcurved\s*=\s*scores\s*\+\s*curve\b)(?=[\s\S]*\bpass_line\s*=\s*curved\s*>=\s*pass_mark\b)(?=[\s\S]*\.std\s*\(\s*\))(?=[\s\S]*round\s*\()(?=[\s\S]*curved:)(?=[\s\S]*pass line:)(?=[\s\S]*passing:)(?=[\s\S]*count:)(?=[\s\S]*mean:)(?=[\s\S]*spread:)(?=[\s\S]*print\s*\()/,
      "message": "Set scores_data, curve and pass_mark, make scores with np.array, curve it, test with >=, and print all labels with round() and .std()."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "read the weather CSV",
    "ref": {
      "title": "the weather CSV",
      "text": "This is the fourth project: a weather log. Start by reading a small CSV file of days and temperatures.",
      "code": "import pandas as pd\nwith open(\"weather.csv\", \"w\") as my_invoice:\n    my_invoice.write(\"day,temp\\n2026-01-01,4.5\\n\")\nmy_roster = pd.read_csv(\"weather.csv\")\nprint(my_roster)",
      "line": "This is the fourth project: a weather log"
    },
    "lesson": {
      "lead": "This is the fourth project: a weather log. Start by reading a small CSV file of days and temperatures.",
      "steps": [
        "Write weather.csv with a header line: day,temp.",
        "Add one line for each day and its temperature.",
        "Read the file with pd.read_csv(\"weather.csv\")."
      ],
      "code": "import pandas as pd\nwith open(\"weather.csv\", \"w\") as carton:\n    carton.write(\"day,temp\\n2026-01-01,4.5\\n2026-01-02,6.0\\n2026-02-01,3.5\\n\")\nrack = pd.read_csv(\"weather.csv\")\nprint(rack)",
      "output": "          day  temp\n0  2026-01-01   4.5\n1  2026-01-02   6.0\n2  2026-02-01   3.5",
      "tip": "The first line gives the column names. Pandas reads temp as numbers because the values are numbers."
    },
    "task": "Set {{v:text}} to the CSV text with the header {{s:\"day,temp\"}} and the rows {{s:\"d1,8\"}}, {{s:\"d2,12\"}} and {{s:\"d3,10\"}}. Write it to {{s:\"weather.csv\"}}, read it with {{fn:pd.read_csv}} and print the table. Output: {{out:day temp\n0 d1 8\n1 d2 12\n2 d3 10}}.",
    "expected": "day temp\n0 d1 8\n1 d2 12\n2 d3 10",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["\'][^"\']+["\'])(?=[\s\S]*read_csv\s*\(\s*["\']weather\.csv["\']\s*\))/,
      "message": "Set text, write weather.csv, and read it with pd.read_csv(\"weather.csv\")."
    },
    "hint": "Write the header and rows to weather.csv, then print(pd.read_csv(\"weather.csv\"))."
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "a month column",
    "ref": {
      "title": "month from a day",
      "text": "day[:7] keeps the first seven characters of a date like 2026-01-15, which is the month 2026-01. map(month_of) to make a new month column for every row.",
      "code": "def month_of(day):\n    return day[:7]\ndf[\"month\"] = df[\"day\"].map(month_of)",
      "line": "Day[:7] keeps the first seven characters of a date like 2026-01-15, which is the month 2026-01"
    },
    "lesson": {
      "lead": "A report by month needs a month column. Take the first seven characters of each day with a small function and map.",
      "steps": [
        "Write a function that returns day[:7].",
        "Use df[\"day\"].map(month_of) to run it on every day.",
        "Save the result as df[\"month\"]."
      ],
      "code": "import pandas as pd\ndef month_of(day):\n    return day[:7]\nwith open(\"weather.csv\", \"w\") as my_ticket:\n    my_ticket.write(\"day,temp\\n2026-01-01,4.5\\n2026-01-15,6.0\\n2026-02-03,3.5\\n\")\ndf = pd.read_csv(\"weather.csv\")\ndf[\"month\"] = df[\"day\"].map(month_of)\nprint(df)",
      "output": "          day  temp    month\n0  2026-01-01   4.5  2026-01\n1  2026-01-15   6.0  2026-01\n2  2026-02-03   3.5  2026-02",
      "tip": "Now every row has its month. groupby(\"month\") can use it to make the monthly report."
    },
    "task": "Write a function {{fn:month_of}} that returns the first {{n:7}} characters of {{v:day}}. Make {{v:parcel}} with {{fn:pd.DataFrame}} from {{v:data}} with {{s:\"day\"}} holding {{s:\"2026-05-04\"}}, {{s:\"2026-05-18\"}}, {{s:\"2026-06-02\"}} and {{s:\"temp\"}} holding {{n:6.0}}, {{n:8.0}}, {{n:10.0}}. Add the {{s:\"month\"}} column by mapping {{fn:month_of}} over the {{s:\"day\"}} column, then print {{v:parcel}}. Output: {{out:day temp month\n0 2026-05-04 6.0 2026-05\n1 2026-05-18 8.0 2026-05\n2 2026-06-02 10.0 2026-06}}.",
    "expected": "day temp month\n0 2026-05-04 6.0 2026-05\n1 2026-05-18 8.0 2026-05\n2 2026-06-02 10.0 2026-06",
    "require": {
      "re": /(?=[\s\S]*def\s+month_of\s*\(\s*\w+\s*\))(?=[\s\S]*\bdata\s*=\s*\{)(?=[\s\S]*\.map\s*\([^)]*month_of)/,
      "message": "Define month_of(day), store the columns in data, then make parcel and use parcel[\"day\"].map(month_of)."
    },
    "hint": "Define month_of(day) to return day[:7], set parcel[\"month\"] = parcel[\"day\"].map(month_of), then print(parcel)."
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "fill the missing temperature",
    "ref": {
      "title": "fill a missing temperature",
      "text": "An empty CSV field becomes NaN when read_csv reads it. sum() counts the missing values in each column.",
      "code": "df[\"temp\"] = df[\"temp\"].fillna(df[\"temp\"].mean())",
      "line": "An empty CSV field becomes NaN when read_csv reads it"
    },
    "lesson": {
      "lead": "Some days have no temperature. Pandas marks the gap as NaN. Fill it with the mean so the later steps have a number to work with.",
      "steps": [
        "Read the CSV and find missing values with df.isna().sum().",
        "Find the mean of the temp column.",
        "Fill each NaN with fillna(df[\"temp\"].mean())."
      ],
      "code": "import pandas as pd\nwith open(\"weather.csv\", \"w\") as my_batch:\n    my_batch.write(\"day,temp\\n2026-01-01,4.0\\n2026-01-02,\\n2026-01-03,8.0\\n\")\ndf = pd.read_csv(\"weather.csv\")\nprint(\"missing:\")\nprint(df.isna().sum())\ndf[\"temp\"] = df[\"temp\"].fillna(df[\"temp\"].mean())\nprint(\"filled:\")\nprint(df)",
      "output": "missing:\nday     0\ntemp    1\ndtype: int64\nfilled:\n          day  temp\n0  2026-01-01   4.0\n1  2026-01-02   6.0\n2  2026-01-03   8.0",
      "tip": "fillna returns a new column. Put it back into df[\"temp\"] so the table has the filled values."
    },
    "task": "Make {{v:temps}} holding {{n:4}}, {{v:np.nan}} and {{n:10}} and make {{v:batch}} with column {{s:\"temp\"}} from {{v:temps}} using {{fn:pd.DataFrame}}. Print the missing count for each column with {{fn:df.isna}} and {{fn:sum}}. Fill the missing temperature with the column mean using {{fn:fillna}}, then print the column as a list with {{fn:tolist}}. Output: {{out:temp 1\ndtype: int64\n[4.0, 7.0, 10.0]}}.",
    "expected": "temp 1\ndtype: int64\n[4.0, 7.0, 10.0]",
    "require": {
      "re": /(?=[\s\S]*\btemps\s*=\s*\[)(?=[\s\S]*isna\s*\(\s*\)\.sum\s*\(\s*\))(?=[\s\S]*fillna\s*\([^)]*\.mean\s*\(\s*\)\s*\))(?=[\s\S]*\.tolist\s*\(\s*\))/,
      "message": "Store the values in temps, print isna().sum(), fill with fillna(batch[\"temp\"].mean()) and print tolist()."
    },
    "hint": "Print batch.isna().sum(), then set batch[\"temp\"] = batch[\"temp\"].fillna(batch[\"temp\"].mean()), then print(batch[\"temp\"].tolist())."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "the weather report",
    "ref": {
      "title": "the weather report",
      "text": "mean(), then shows the hottest and coldest day with sort_values and head(1).",
      "code": "monthly = df.groupby(\"month\")[\"temp\"].mean()\nprint(monthly)\nprint(df.sort_values(\"temp\", ascending=False).head(1))",
      "line": "Mean(), then shows the hottest and coldest day with sort_values and head(1)"
    },
    "lesson": {
      "lead": "Put the weather log together: fill the gap, add the month, then print the monthly means and the hottest and coldest days.",
      "steps": [
        "Read the CSV, add the month column and fill missing temperatures.",
        "Group by month and print the mean temperature.",
        "Sort by temperature to show the hottest and coldest day."
      ],
      "code": "import pandas as pd\ndef month_of(day):\n    return day[:7]\nwith open(\"weather.csv\", \"w\") as my_crate:\n    my_crate.write(\"day,temp\\n2026-01-03,4.0\\n2026-01-12,6.0\\n2026-01-20,\\n2026-02-02,2.0\\n2026-02-14,5.0\\n2026-02-21,9.0\\n\")\nmy_shelf = pd.read_csv(\"weather.csv\")\nmy_shelf[\"month\"] = my_shelf[\"day\"].map(month_of)\nmy_shelf[\"temp\"] = my_shelf[\"temp\"].fillna(my_shelf[\"temp\"].mean())\nprint(\"WEATHER REPORT\")\nprint(\"monthly means:\")\nprint(my_shelf.groupby(\"month\")[\"temp\"].mean())\nprint(\"hottest day:\")\nprint(my_shelf.sort_values(\"temp\", ascending=False).head(1))\nprint(\"coldest day:\")\nprint(my_shelf.sort_values(\"temp\").head(1))",
      "output": "WEATHER REPORT\nmonthly means:\nmonth\n2026-01    5.066667\n2026-02    5.333333\nName: temp, dtype: float64\nhottest day:\n          day  temp    month\n5  2026-02-21   9.0  2026-02\ncoldest day:\n          day  temp    month\n3  2026-02-02   2.0  2026-02",
      "tip": "The missing value became the mean temperature, so it does not leave a gap in the monthly mean."
    },
    "task": "Set {{v:text}} to the CSV text with the header {{s:\"day,temp\"}} and rows {{s:\"2026-01-05,2\"}}, {{s:\"2026-01-15,\"}}, {{s:\"2026-02-02,8\"}} and {{s:\"2026-02-12,12\"}}. Write it to {{s:\"weather.csv\"}}, read it, add a {{s:\"month\"}} column from the first {{n:7}} characters of each day with {{fn:month_of}}, and fill missing temperatures with the column mean. Print {{s:\"monthly means:\"}} with the monthly temperature means, then {{s:\"hottest day:\"}} with the row sorted by temperature from hottest to coldest limited with {{fn:head}} for {{n:1}}, then {{s:\"coldest day:\"}} with the row sorted from coldest to hottest limited with {{fn:head}} for {{n:1}}. Output: {{out:monthly means:\nmonth\n2026-01 4.666667\n2026-02 10.000000\nname: temp, dtype: float64\nhottest day:\nday temp month\n3 2026-02-12 12.0 2026-02\ncoldest day:\nday temp month\n0 2026-01-05 2.0 2026-01}}.",
    "expected": "monthly means:\nmonth\n2026-01 4.666667\n2026-02 10.000000\nname: temp, dtype: float64\nhottest day:\nday temp month\n3 2026-02-12 12.0 2026-02\ncoldest day:\nday temp month\n0 2026-01-05 2.0 2026-01",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["\'][^"\']+["\'])(?=[\s\S]*month_of)(?=[\s\S]*fillna\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*sort_values\s*\()(?=[\s\S]*head\s*\(\s*1\s*\))/,
      "message": "Set text, write and read weather.csv, then use month_of, fillna, groupby, sort_values and head(1)."
    },
    "hint": "Read the CSV, add df[\"month\"] with map(month_of), fillna with the temp mean, print the groupby month means, then the two sorted head(1) rows with their headings."
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "weather gaps by month",
    "intro": "No new words. Your own weather CSV, gap fill and hot and cold days.",
    "task": "Set {{v:weather_text}} to CSV text with header {{s:\"day,temp\"}} and rows {{s:\"2026-05-02,7\"}}, {{s:\"2026-05-19,\"}}, {{s:\"2026-06-03,14\"}} and {{s:\"2026-06-21,10\"}}. Write {{v:weather_text}} to {{s:\"weather.csv\"}} and read it with {{fn:pd.read_csv}}. Print {{s:\"missing before:\"}} and the missing count from {{fn:isna}} and {{fn:sum}}. Add a {{s:\"month\"}} column from the first {{n:7}} characters of each day, then fill missing temperatures with the column mean. Print {{s:\"monthly means:\"}} with the monthly means from {{fn:groupby}}, then print {{s:\"hottest day:\"}} and the day name, then {{s:\"coldest day:\"}} and the day name, using {{fn:sort_values}} and {{fn:head}} for {{n:1}}.",
    "expected": "missing before: 1\nmonthly means:\nmonth\n2026-05     8.666667\n2026-06    12.000000\nName: temp, dtype: float64\nhottest day: 2026-06-03\ncoldest day: 2026-05-02",
    "require": {
      "re": /(?=[\s\S]*\bweather_text\s*=\s*["'])(?=[\s\S]*weather\.csv)(?=[\s\S]*read_csv\s*\()(?=[\s\S]*isna\s*\(\s*\))(?=[\s\S]*\.sum\s*\(\s*\))(?=[\s\S]*:\s*7\s*\])(?=[\s\S]*fillna\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*sort_values\s*\()(?=[\s\S]*\.head\s*\(\s*1\s*\))(?=[\s\S]*missing before:)(?=[\s\S]*monthly means:)(?=[\s\S]*hottest day:)(?=[\s\S]*coldest day:)(?=[\s\S]*print\s*\()/,
      "message": "Set weather_text, write and read weather.csv, use isna().sum(), month from the first 7 characters, fillna with the mean, groupby, and sort_values with head(1) for hottest and coldest."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "a seeded roll",
    "ref": {
      "title": "the seeded dice",
      "text": "default_rng(seed) makes a random number generator. integers(1, 7, count) picks whole numbers from 1 to 6, count times.",
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nprint(rng.integers(1, 7, 10))",
      "line": "Default_rng(seed) makes a random number generator"
    },
    "lesson": {
      "lead": "Program 5 is Dice Duel, a dice game against the computer. Start with a seeded NumPy generator so every run gives the same dice.",
      "steps": [
        "Make the generator with default_rng(seed).",
        "Ask for whole numbers from 1 to 6 with rng.integers(1, 7, count).",
        "Print the rolls. Run again: the same seed gives the same array."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nrolls = rng.integers(1, 7, 10)\nprint(rolls)",
      "output": "[6 4 5 6 4 5 6 2 1 2]",
      "tip": "The upper number 7 is not included. That makes the six possible faces 1, 2, 3, 4, 5 and 6."
    },
    "task": "Set {{v:seed}} to {{n:4}} and make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}. Roll {{n:8}} whole numbers from {{n:1}} to {{n:6}} with {{fn:rng.integers}} and print the array. Output: {{out:[5 6 6 4 6 6 6 1]}}.",
    "expected": "[5 6 6 4 6 6 6 1]",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*integers\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Set seed, make rng with default_rng(seed) and print rng.integers(1, 7, 8)."
    },
    "hint": "Make rng = np.random.default_rng(4), then print(rng.integers(1, 7, 8))."
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "the expected count",
    "ref": {
      "title": "expected count per face",
      "text": "A fair die has six faces. If you roll it total times, each face should come up about total / 6 times.",
      "code": "total = 600\nexpected = total / 6\nprint(round(expected, 1))",
      "line": "A fair die has six faces"
    },
    "lesson": {
      "lead": "In Dice Duel, each die should land on each face about once in six rolls. Before you look at the rolls, work out that expected count.",
      "steps": [
        "Take the total number of rolls.",
        "Divide by 6 for the expected count of one face.",
        "Round it to one decimal for the report."
      ],
      "code": "total = 1000\nexpected = total / 6\nprint(\"expected each:\", round(expected, 1))",
      "output": "expected each: 166.7",
      "tip": "The expected count is not a promise for one run. With many rolls, the actual counts sit near it."
    },
    "task": "Set {{v:bundle}} to {{n:1200}} and {{v:expected}} to {{v:bundle}} divided by {{n:6}}. Print {{fn:round}} of {{v:expected}} to {{n:1}} decimal place. Output: {{out:200.0}}.",
    "expected": "200.0",
    "require": {
      "re": /(?=[\s\S]*\bbundle\s*=\s*\d+)(?=[\s\S]*bundle\s*\/\s*6)(?=[\s\S]*round\s*\()/,
      "message": "Set bundle, divide bundle by 6 and print round(expected, 1)."
    },
    "hint": "Set bundle = 1200, expected = bundle / 6, then print(round(expected, 1))."
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "actual counts with masks",
    "ref": {
      "title": "count a face with a mask",
      "text": "rolls == 1 makes a True/False mask the same length as rolls. sum() is how many times face 1 came up.",
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nrolls = rng.integers(1, 7, 12)\nprint((rolls == 1).sum())",
      "line": "Rolls == 1 makes a True/False mask the same length as rolls"
    },
    "lesson": {
      "lead": "Now count the real rolls. A comparison makes a True or False mask, and .sum() counts the True values for one face.",
      "steps": [
        "Roll the dice into a NumPy array.",
        "Compare the array with a face number to make a mask.",
        "Add .sum() to count how many rolls match."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nrolls = rng.integers(1, 7, 1000)\nprint(\"face 1:\", (rolls == 1).sum())\nprint(\"face 6:\", (rolls == 6).sum())",
      "output": "face 1: 157\nface 6: 180",
      "tip": "Each face has its own mask. The masks do not change the rolls array."
    },
    "task": "Set {{v:seed}} to {{n:8}} and make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}. Roll {{n:30}} times from {{n:1}} to {{n:6}} into {{v:rolls}}. Print the count for face {{n:2}} and then the count for face {{n:5}} using masks and {{fn:sum}}. Output: {{out:8\n3}}.",
    "expected": "8\n3",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rolls\s*==\s*[25]\s*\)\.sum\s*\()/,
      "message": "Set seed, use default_rng(seed) and count faces 2 and 5 with masks and .sum()."
    },
    "hint": "Roll the dice with rng.integers(1, 7, 30), then print((rolls == 2).sum()) and print((rolls == 5).sum())."
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "the dice duel",
    "ref": {
      "title": "the dice simulation report",
      "text": "A dice report runs one seeded simulation, prints the expected count for each face, prints the actual count for each face with a mask, and ends with one line that compares them.",
      "code": "for face in range(1, 7):\n    print(face, (rolls == face).sum())",
      "line": "A dice report runs one seeded simulation, prints the expected count for each face, prints the…"
    },
    "lesson": {
      "lead": "Now build Dice Duel. You get one roll and choose which dice to keep; the rest are rerolled. Then the computer rolls. Edit seed and keep at the top, then run the whole game.",
      "steps": [
        "Set seed and keep at the top. True keeps a die and False rerolls it.",
        "Roll your five dice, reroll the rest with np.where, then roll the computer's five dice.",
        "Print both dice and totals, then print you win, cpu wins or a tie."
      ],
      "code": "import numpy as np\n\nseed = 7\nkeep = [True, False, True, False, True]\n\nrng = np.random.default_rng(seed)\nplayer = rng.integers(1, 7, 5)\nrerolled = rng.integers(1, 7, 5)\nplayer = np.where(keep, player, rerolled)\ncpu = rng.integers(1, 7, 5)\nplayer_total = int(player.sum())\ncpu_total = int(cpu.sum())\nprint(\"your dice:\", player.tolist(), \"total:\", player_total)\nprint(\"cpu dice:\", cpu.tolist(), \"total:\", cpu_total)\nif player_total > cpu_total:\n    print(\"you win!\")\nelif player_total < cpu_total:\n    print(\"cpu wins!\")\nelse:\n    print(\"a tie!\")",
      "output": "your dice: [6, 6, 5, 1, 4] total: 22\ncpu dice: [2, 6, 6, 1, 3] total: 18\nyou win!",
      "tip": "Change keep or seed and run again for a new duel. The same seed and keep always give the same result."
    },
    "task": "Build Dice Duel. Set {{v:seed}} to {{n:11}} and {{v:keep}} to a list of five booleans: False, True, False, True, False. Roll five dice with {{fn:rng.integers}}, reroll the dice not kept with {{fn:np.where}}, then roll five CPU dice. Print your dice and total, the CPU dice and total, and the result. Required output: {{out:your dice: [4, 1, 1, 3, 1] total: 10\\ncpu dice: [3, 6, 4, 1, 4] total: 18\\ncpu wins!}}.",
    "expected": "your dice: [4, 1, 1, 3, 1] total: 10\ncpu dice: [3, 6, 4, 1, 4] total: 18\ncpu wins!",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bkeep\s*=\s*\[)(?=[\s\S]*np\.where\s*\()(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set seed and keep, use default_rng(seed), reroll with np.where, and print the dice, totals and result."
    },
    "hint": "Start with seed = 11 and keep = [False, True, False, True, False], roll five dice, reroll with np.where, roll five CPU dice and print the result."
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "play: dice duel",
    "intro": "No new words. Play Dice Duel with your own seed and keep list.",
    "task": "Set {{v:seed}} = {{n:11}} and {{v:keep}} = [True, False, True, False, True]. Build Dice Duel with {{fn:np.random.default_rng}} from {{v:seed}} and {{fn:np.where}}. Roll five dice with your generator, keep the dice marked True in {{v:keep}} and reroll the rest with a second roll of five dice, then roll five CPU dice. Print your dice and total after {{s:\"your dice:\"}}, the CPU dice and total after {{s:\"cpu dice:\"}}, and a {{s:\"result:\"}} line with {{s:\"you win\"}}, {{s:\"cpu wins\"}} or {{s:\"tie\"}}.",
    "expected": "your dice: [1, 5, 5, 3, 4] total: 18\ncpu dice: [3, 6, 4, 1, 4] total: 18\nresult: tie",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*11\b)(?=[\s\S]*\bkeep\s*=\s*\[)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*np\.where\s*\(\s*keep\b)(?=[\s\S]*your dice:)(?=[\s\S]*cpu dice:)(?=[\s\S]*result:)(?=[\s\S]*print\s*\()/,
      "message": "Set seed and keep, use default_rng(seed) and np.where, then print your dice, the cpu dice and the result."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "two small tables",
    "ref": {
      "title": "two tables to join",
      "text": "A join starts with two small tables that share a key column. One table holds the orders and the key; the other holds the key and a detail, like the town.",
      "code": "import pandas as pd\norders = pd.DataFrame({\"item\": [\"quince\"], \"shop\": [\"a\"]})\nshops = pd.DataFrame({\"shop\": [\"a\"], \"town\": [\"Bristol\"]})\nprint(orders)\nprint(shops)",
      "line": "A join starts with two small tables that share a key column"
    },
    "lesson": {
      "lead": "This is the last project: joining two tables. Start by making two small tables that share a shop column.",
      "steps": [
        "Make the orders table with item, shop and qty.",
        "Make the shops table with shop and town.",
        "Print both tables and check the shared column name."
      ],
      "code": "import pandas as pd\norders = pd.DataFrame({\n    \"item\": [\"quince\", \"nectarine\", \"quince\", \"apricot\"],\n    \"shop\": [\"a\", \"b\", \"b\", \"a\"],\n    \"qty\": [2, 3, 4, 1]\n})\nshops = pd.DataFrame({\n    \"shop\": [\"a\", \"b\"],\n    \"town\": [\"Bristol\", \"Ely\"]\n})\nprint(orders)\nprint(shops)",
      "output": "    item shop  qty\n0  quince    a    2\n1   nectarine    b    3\n2  quince    b    4\n3   apricot    a    1\n  shop   town\n0    a  Bristol\n1    b   Ely",
      "tip": "The shop column is the key. Both tables use the same name for it so merge can match the rows."
    },
    "task": "Make {{v:orders}} with {{fn:pd.DataFrame}} from {{v:order_data}} with {{s:\"item\"}} {{s:\"turnip\"}}, {{s:\"pumpkin\"}}, {{s:\"turnip\"}}, {{s:\"shop\"}} {{s:\"a\"}}, {{s:\"b\"}}, {{s:\"a\"}} and {{s:\"qty\"}} {{n:2}}, {{n:1}}, {{n:3}}. Make {{v:shops}} with {{fn:pd.DataFrame}} from {{v:shop_data}} with {{s:\"shop\"}} {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"town\"}} {{s:\"Bristol\"}}, {{s:\"Ely\"}}. Print {{v:orders}}, then {{v:shops}}. Output: {{out:item shop qty\n0 turnip a 2\n1 pumpkin b 1\n2 turnip a 3\nshop town\n0 a Bristol\n1 b Ely}}.",
    "expected": "item shop qty\n0 turnip a 2\n1 pumpkin b 1\n2 turnip a 3\nshop town\n0 a Bristol\n1 b Ely",
    "require": {
      "re": /(?=[\s\S]*\border_data\s*=\s*\{)(?=[\s\S]*\bshop_data\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Store the columns in order_data and shop_data, make both tables with pd.DataFrame, then print each table."
    },
    "hint": "Make both tables with pd.DataFrame, then print each table."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "merge on the key",
    "ref": {
      "title": "join on shop",
      "text": "merge(shops, on=\"shop\") joins the tables on the shared shop column. Each order row gets the town from its matching shop row.",
      "code": "joined = orders.merge(shops, on=\"shop\")\nprint(joined)",
      "line": "Merge(shops, on=\"shop\") joins the tables on the shared shop column"
    },
    "lesson": {
      "lead": "Now join the tables. Each order finds its shop's town through the shared shop column.",
      "steps": [
        "Call orders.merge(shops, on=\"shop\").",
        "Keep the result in joined.",
        "Print the joined table and find the new town column."
      ],
      "code": "import pandas as pd\norders = pd.DataFrame({\n    \"item\": [\"apricot\", \"peach\", \"apricot\", \"nectarine\"],\n    \"shop\": [\"a\", \"b\", \"b\", \"a\"],\n    \"qty\": [2, 3, 4, 1]\n})\nshops = pd.DataFrame({\"shop\": [\"a\", \"b\"], \"town\": [\"Norwich\", \"Wells\"]})\njoined = orders.merge(shops, on=\"shop\")\nprint(joined)",
      "output": "    item shop  qty   town\n0  apricot    a    2  Norwich\n1   peach    b    3   Wells\n2  apricot    b    4   Wells\n3   nectarine    a    1  Norwich",
      "tip": "The shared shop column appears once. The town column comes from the shops table."
    },
    "task": "Make {{v:orders}} with {{fn:pd.DataFrame}} from {{v:order_data}} with {{s:\"item\"}} {{s:\"nectarine\"}}, {{s:\"peach\"}}, {{s:\"nectarine\"}}, {{s:\"shop\"}} {{s:\"b\"}}, {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"qty\"}} {{n:4}}, {{n:2}}, {{n:1}}. Make {{v:shops}} with {{fn:pd.DataFrame}} from {{v:shop_data}} with {{s:\"shop\"}} {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"town\"}} {{s:\"Norwich\"}}, {{s:\"Wells\"}}. Print the result of merging {{v:orders}} with {{v:shops}} on {{s:\"shop\"}} using {{fn:orders.merge}}. Output: {{out:item shop qty town\n0 nectarine b 4 Wells\n1 peach a 2 Norwich\n2 nectarine b 1 Wells}}.",
    "expected": "item shop qty town\n0 nectarine b 4 Wells\n1 peach a 2 Norwich\n2 nectarine b 1 Wells",
    "require": {
      "re": /(?=[\s\S]*\border_data\s*=\s*\{)(?=[\s\S]*\bshop_data\s*=\s*\{)(?=[\s\S]*merge\s*\(\s*shops\s*,\s*on\s*=\s*["\']shop["\']\s*\))/,
      "message": "Store the columns in order_data and shop_data, make both tables and join with orders.merge(shops, on=\"shop\")."
    },
    "hint": "Make both tables, then print(orders.merge(shops, on=\"shop\"))."
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "summary per town",
    "ref": {
      "title": "summary by town",
      "text": "agg([\"sum\", \"count\"]) gives one summary row per town: the total quantity and the number of orders. agg lets you ask for more than one total at once.",
      "code": "summary = joined.groupby(\"town\")[\"qty\"].agg([\"sum\", \"count\"])\nprint(summary)",
      "line": "Agg([\"sum\", \"count\"]) gives one summary row per town: the total quantity and the number of…"
    },
    "lesson": {
      "lead": "The joined table has a town for every order. Group by town to see the total and the number of orders in each one.",
      "steps": [
        "Start from the joined table.",
        "Group by town and pick qty.",
        "Call .agg([\"sum\", \"count\"]) for the two totals."
      ],
      "code": "import pandas as pd\norders = pd.DataFrame({\n    \"item\": [\"nectarine\", \"cherry\", \"nectarine\", \"peach\"],\n    \"shop\": [\"a\", \"b\", \"b\", \"a\"],\n    \"qty\": [2, 3, 4, 1]\n})\nshops = pd.DataFrame({\"shop\": [\"a\", \"b\"], \"town\": [\"Exeter\", \"Ripon\"]})\njoined = orders.merge(shops, on=\"shop\")\nprint(joined.groupby(\"town\")[\"qty\"].agg([\"sum\", \"count\"]))",
      "output": "       sum  count\ntown             \nExeter    3      2\nRipon     7      2",
      "tip": "Each summary name becomes a column. The town names stay down the left."
    },
    "task": "Make {{v:orders}} with {{fn:pd.DataFrame}} from {{v:order_data}} with {{s:\"item\"}} {{s:\"carrot\"}}, {{s:\"shallot\"}}, {{s:\"carrot\"}}, {{s:\"cherry\"}}, {{s:\"shop\"}} {{s:\"a\"}}, {{s:\"b\"}}, {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"qty\"}} {{n:5}}, {{n:2}}, {{n:3}}, {{n:4}}. Make {{v:shops}} with {{fn:pd.DataFrame}} from {{v:shop_data}} with {{s:\"shop\"}} {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"town\"}} {{s:\"Exeter\"}}, {{s:\"Ripon\"}}. Merge on {{s:\"shop\"}}, group {{v:qty}} by {{s:\"town\"}} using {{fn:groupby}}, and print the sum and count with {{fn:agg}}. Output: {{out:sum count\ntown\nExeter 8 2\nRipon 6 2}}.",
    "expected": "sum count\ntown\nExeter 8 2\nRipon 6 2",
    "require": {
      "re": /(?=[\s\S]*\border_data\s*=\s*\{)(?=[\s\S]*\bshop_data\s*=\s*\{)(?=[\s\S]*merge\s*\()(?=[\s\S]*groupby\s*\(\s*["\']town["\']\s*\))(?=[\s\S]*\.agg\s*\()/,
      "message": "Store the columns in order_data and shop_data, merge the tables, then ask for both summaries with .agg([\"sum\", \"count\"])."
    },
    "hint": "After the merge, print(joined.groupby(\"town\")[\"qty\"].agg([\"sum\", \"count\"]))."
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "save the summary to CSV",
    "ref": {
      "title": "save a group summary",
      "text": "A summary is more useful when it is saved. Write the town summary to a CSV file and read it back to check.",
      "code": "summary.to_csv(\"summary.csv\")\nwith open(\"summary.csv\") as my_tray:\n    print(my_tray.read().strip())",
      "line": "A summary is more useful when it is saved"
    },
    "lesson": {
      "lead": "A summary is more useful when it is saved. Write the town summary to a CSV file and read it back to check.",
      "steps": [
        "Join the tables and make the town summary.",
        "Save it with summary.to_csv(\"summary.csv\").",
        "Open the file and print its text to check the result."
      ],
      "code": "import pandas as pd\norders = pd.DataFrame({\n    \"item\": [\"peach\", \"damson\", \"peach\", \"cherry\"],\n    \"shop\": [\"a\", \"b\", \"b\", \"a\"],\n    \"qty\": [2, 3, 4, 1]\n})\nshops = pd.DataFrame({\"shop\": [\"a\", \"b\"], \"town\": [\"Durham\", \"Truro\"]})\njoined = orders.merge(shops, on=\"shop\")\nsummary = joined.groupby(\"town\")[\"qty\"].agg([\"sum\", \"count\"])\nprint(\"JOINED ORDERS\")\nprint(joined)\nprint(\"SUMMARY\")\nprint(summary)\nsummary.to_csv(\"summary.csv\")\nprint(\"SAVED summary.csv\")\nwith open(\"summary.csv\") as my_queue:\n    print(my_queue.read().strip())",
      "output": "JOINED ORDERS\n    item shop  qty   town\n0  peach    a    2  Durham\n1   damson    b    3   Truro\n2  peach    b    4   Truro\n3   cherry    a    1  Durham\nSUMMARY\n       sum  count\ntown             \nDurham    3      2\nTruro     7      2\nSAVED summary.csv\ntown,sum,count\nDurham,3,2\nTruro,7,2",
      "tip": "to_csv saves the table as text with commas. The town column is there because it is the group name."
    },
    "task": "Make {{v:orders}} with {{fn:pd.DataFrame}} from {{v:order_data}} with {{s:\"item\"}} {{s:\"parsnip\"}}, {{s:\"pepper\"}}, {{s:\"parsnip\"}}, {{s:\"damson\"}}, {{s:\"shop\"}} {{s:\"a\"}}, {{s:\"b\"}}, {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"qty\"}} {{n:2}}, {{n:4}}, {{n:3}}, {{n:1}}. Make {{v:shops}} with {{fn:pd.DataFrame}} from {{v:shop_data}} with {{s:\"shop\"}} {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"town\"}} {{s:\"Durham\"}}, {{s:\"Truro\"}}. Merge on {{s:\"shop\"}}, group {{v:qty}} by {{s:\"town\"}} and print the sum and count with {{fn:agg}}. Save the summary to {{s:\"report.csv\"}} with {{fn:to_csv}}, then open {{s:\"report.csv\"}} and print its text. Output: {{out:sum count\ntown\nDurham 5 2\nTruro 5 2\ntown,sum,count\nDurham,5,2\nTruro,5,2}}.",
    "expected": "sum count\ntown\nDurham 5 2\nTruro 5 2\ntown,sum,count\nDurham,5,2\nTruro,5,2",
    "require": {
      "re": /(?=[\s\S]*\border_data\s*=\s*\{)(?=[\s\S]*\bshop_data\s*=\s*\{)(?=[\s\S]*groupby\s*\(\s*["\']town["\']\s*\))(?=[\s\S]*\.agg\s*\()(?=[\s\S]*to_csv\s*\(\s*["\']report\.csv["\']\s*\))/,
      "message": "Store the columns in order_data and shop_data, make the summary with groupby and agg, then save it with summary.to_csv(\"report.csv\")."
    },
    "hint": "Print the town summary from groupby and agg, call summary.to_csv(\"report.csv\"), then open report.csv and print f.read().strip()."
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "pantry report with duel and towns",
    "intro": "One final program: word counts, spending, a curve, a weather gap, Dice Duel and a town summary saved to CSV.",
    "task": "Build the final report from all projects. Print the top word with {{fn:Counter}} for {{v:words}} = {{s:\"oats rice oats oats rice millet\"}}, the amount total for categories travel, food, travel with amounts {{n:6.0}}, {{n:3.0}}, {{n:5.0}}, and the pass count for {{fn:np.array}} scores {{n:55}}, {{n:71}}, {{n:86}} plus {{n:5}} with a pass line of {{n:80}}. Write {{s:\"weather.csv\"}} (header {{s:\"day,temp\"}}, rows {{s:\"2026-07-01,5\"}}, {{s:\"2026-07-02,\"}}, {{s:\"2026-08-01,11\"}}, stored in {{v:weather_text}}), read it, fill the gap with the column mean and print the rounded mean temperature. Play Dice Duel with {{v:duel_seed}} = {{n:9}} and keep mask True, False, True, False, True, then print the result line with both totals. Merge orders (item oats, rice, oats; shop n, s, s; qty {{n:3}}, {{n:2}}, {{n:1}}) with shops (shop n, s; town Derby, Hull) on {{s:\"shop\"}}, print the town summary with sum and count, save it to {{s:\"totals.csv\"}} with {{fn:to_csv}} and print {{s:\"saved totals.csv\"}}. Show: {{out:top: [('oats', 3)]\ntotal: 14.0\npassed: 1\nmean temp: 8.0\nduel: cpu wins 19 to 29\nsum count\ntown\nDerby 3 1\nHull 3 2\nsaved totals.csv}}.",
    "expected": "top: [('oats', 3)]\ntotal: 14.0\npassed: 1\nmean temp: 8.0\nduel: cpu wins 19 to 29\nsum count\ntown\nDerby 3 1\nHull 3 2\nsaved totals.csv",
    "require": {
      "re": /(?=[\s\S]*\bwords\s*=\s*["\'][^"\']+["\'])(?=[\s\S]*Counter\s*\()(?=[\s\S]*\bweather_text\s*=\s*["\'][^"\']+["\'])(?=[\s\S]*\bduel_seed\s*=\s*\d+)(?=[\s\S]*np\.where\s*\()(?=[\s\S]*read_csv\s*\()(?=[\s\S]*fillna\s*\()(?=[\s\S]*merge\s*\()(?=[\s\S]*to_csv\s*\()/,
      "message": "Use words for Counter, weather_text for the CSV, duel_seed for Dice Duel with np.where, read_csv with fillna, merge and to_csv."
    }
  }
];
