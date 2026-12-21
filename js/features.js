// Features and Preparation: inspect, clean, encode, scale, split and fit.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Features and Preparation reference tab.

export const PREP_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a table with problems",
    "ref": {
      "title": "dirty table",
      "text": "Real tables have problems before you model. A column can have missing values, a text column can hold prices with a dollar sign, and two number columns can sit on very different scales.",
      "code": "import pandas as pd\nmy_registers = pd.DataFrame({...})\nprint(my_registers.head(6).to_string(index=False))",
      "line": "Real tables have problems before you model"
    },
    "lesson": {
      "lead": "Start with a messy table. It has a missing value, a price column that is text, and two number columns on very different scales. Print the first six rows to see what you are dealing with.",
      "steps": [
        "Make a table with customer, income, score, plan and price.",
        "Leave one income value missing and make price a text column with dollar signs.",
        "Print the first six rows and the row count."
      ],
      "code": "import pandas as pd\n\ncolumns = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Mia\", \"Noah\", \"Zoe\", \"Eli\", \"Ava\"],\n    \"income\": [52000.0, None, 61000.0, 58000.0, 1200000.0, 55000.0, None, 63000.0],\n    \"score\": [4.2, 4.8, 4.5, 4.9, 3.9, 4.4, 4.7, None],\n    \"plan\": [\"basic\", \"plus\", \"basic\", \"pro\", \"basic\", \"plus\", None, \"pro\"],\n    \"price\": [\"$12\", \"$18\", \"$12\", \"$25\", \"$30\", \"$18\", \"$12\", \"$25\"]\n})\nprint(columns.head(6).to_string(index=False))\nprint(\"rows:\", len(columns))",
      "tip": "The first look shows the problems: a missing income, a missing score, missing plan, price saved as text, and income in the thousands beside a score under 5. Do not fix anything yet.",
      "output": "customer    income  score  plan price\n     Ada   52000.0    4.2 basic   $12\n     Sam       NaN    4.8  plus   $18\n     Lee   61000.0    4.5 basic   $12\n     Mia   58000.0    4.9   pro   $25\n    Noah 1200000.0    3.9 basic   $30\n     Zoe   55000.0    4.4  plus   $18\nrows: 8"
    },
    "task": "Build a table with columns item, sales, rating, note and cost. Set {{v:items}} = [{{s:\"pen\"}}, {{s:\"book\"}}, {{s:\"bag\"}}, {{s:\"cup\"}}, {{s:\"lamp\"}}, {{s:\"mug\"}}], {{v:sales}} = [{{n:1200.0}}, None, {{n:1500.0}}, {{n:1800.0}}, {{n:12500.0}}, {{n:1350.0}}], {{v:rating}} = [{{n:4.1}}, {{n:4.5}}, {{n:4.2}}, {{n:4.8}}, {{n:3.9}}, {{n:4.4}}], {{v:note}} = [{{s:\"new\"}}, None, {{s:\"sale\"}}, {{s:\"new\"}}, {{s:\"sale\"}}, {{s:\"new\"}}] and {{v:cost}} = [{{s:\"$4\"}}, {{s:\"$6\"}}, {{s:\"$5\"}}, {{s:\"$7\"}}, {{s:\"$9\"}}, {{s:\"$4\"}}]. Make the table and print it with {{s:\"rows:\"}} and the row count. Output: {{out:   item    sales  rating  note cost\\n0   pen   1200.0     4.1   new   $4\\n1  book      NaN     4.5  None   $6\\n2   bag   1500.0     4.2  sale   $5\\n3   cup   1800.0     4.8   new   $7\\n4  lamp  12500.0     3.9  sale   $9\\n5   mug   1350.0     4.4   new   $4\\nrows: 6}}",
    "expected": "   item    sales  rating  note cost\n0   pen   1200.0     4.1   new   $4\n1  book      NaN     4.5  None   $6\n2   bag   1500.0     4.2  sale   $5\n3   cup   1800.0     4.8   new   $7\n4  lamp  12500.0     3.9  sale   $9\n5   mug   1350.0     4.4   new   $4\nrows: 6",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bsales\s*=\s*\[)(?=[\s\S]*\brating\s*=\s*\[)(?=[\s\S]*\bnote\s*=\s*\[)(?=[\s\S]*\bcost\s*=\s*\[)(?=[\s\S]*print\s*\()/,
      "message": "Make the five-column table with one missing sales value and text costs, then print the table and row count."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "look before you fix: rows, missing, types",
    "ref": {
      "title": "count rows and missing",
      "text": "Before any fix, measure the table. len(df) gives the row count.",
      "code": "print(\"rows:\", len(df))\nprint(df.isna().sum())\nprint(df.dtypes)",
      "line": "Before any fix, measure the table"
    },
    "lesson": {
      "lead": "Look before you fix. Count the rows, count missing values in each column, and list the column types. This profile tells you what needs work and what can stay numeric.",
      "steps": [
        "Start from the dirty table in lesson 1.",
        "Print the row count with len(df).",
        "Print df.isna().sum() for missing counts and df.dtypes for the types."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Mia\", \"Noah\", \"Zoe\", \"Eli\", \"Ava\"],\n    \"income\": [52000.0, None, 61000.0, 58000.0, 1200000.0, 55000.0, None, 63000.0],\n    \"score\": [4.2, 4.8, 4.5, 4.9, 3.9, 4.4, 4.7, None],\n    \"plan\": [\"basic\", \"plus\", \"basic\", \"pro\", \"basic\", \"plus\", None, \"pro\"],\n    \"price\": [\"$12\", \"$18\", \"$12\", \"$25\", \"$30\", \"$18\", \"$12\", \"$25\"]\n})\nprint(\"rows:\", len(df))\nprint(\"missing per column:\")\nprint(df.isna().sum().to_string())\nprint(\"types:\")\nprint(df.dtypes.to_string())",
      "tip": "income has 2 missing, score has 1, plan has 1. Price is object because it holds text, so it cannot be used in a model until you clean it.",
      "output": "rows: 8\nmissing per column:\ncustomer    0\nincome      2\nscore       1\nplan        1\nprice       0\ntypes:\ncustomer     object\nincome      float64\nscore       float64\nplan         object\nprice        object"
    },
    "task": "Use the same table from task 1: set {{v:items}} = [{{s:\"pen\"}}, {{s:\"book\"}}, {{s:\"bag\"}}, {{s:\"cup\"}}, {{s:\"lamp\"}}, {{s:\"mug\"}}], {{v:sales}} = [{{n:1200.0}}, None, {{n:1500.0}}, {{n:1800.0}}, {{n:12500.0}}, {{n:1350.0}}], {{v:rating}} = [{{n:4.1}}, {{n:4.5}}, {{n:4.2}}, {{n:4.8}}, {{n:3.9}}, {{n:4.4}}], {{v:note}} = [{{s:\"new\"}}, None, {{s:\"sale\"}}, {{s:\"new\"}}, {{s:\"sale\"}}, {{s:\"new\"}}] and {{v:cost}} = [{{s:\"$4\"}}, {{s:\"$6\"}}, {{s:\"$5\"}}, {{s:\"$7\"}}, {{s:\"$9\"}}, {{s:\"$4\"}}]. Print {{s:\"rows:\"}} with the row count, {{s:\"missing per column:\"}} with the missing count for each column, and {{s:\"types:\"}} with the column types. Output: {{out:rows: 6\\nmissing per column:\\nitem      0\\nsales     1\\nrating    0\\nnote      1\\ncost      0\\ntypes:\\nitem       object\\nsales     float64\\nrating    float64\\nnote       object\\ncost       object}}",
    "expected": "rows: 6\nmissing per column:\nitem      0\nsales     1\nrating    0\nnote      1\ncost      0\ntypes:\nitem       object\nsales     float64\nrating    float64\nnote       object\ncost       object",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bsales\s*=\s*\[)(?=[\s\S]*\brating\s*=\s*\[)(?=[\s\S]*\bnote\s*=\s*\[)(?=[\s\S]*\bcost\s*=\s*\[)(?=[\s\S]*isna\s*\(\s*\)\.sum\s*\()(?=[\s\S]*dtypes)(?=[\s\S]*print\s*\()/,
      "message": "Make the table, then print the row count, missing count per column and column types."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "min and max, your table",
    "ref": {
      "title": "read min and max",
      "text": "Read the smallest and largest number in each numeric column. The gap between min and max shows the scale and can reveal a value that is far away from the rest.",
      "code": "print(\"income min:\", df[\"income\"].min())\nprint(\"income max:\", df[\"income\"].max())",
      "line": "Read the smallest and largest number in each numeric column"
    },
    "lesson": {
      "lead": "Now read the min and max of the number columns. This shows the range of each column and helps spot an outlier or a scale difference before you change anything.",
      "steps": [
        "Start from the dirty table in lesson 1.",
        "Print income min and max.",
        "Print score min and max and compare the ranges."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Mia\", \"Noah\", \"Zoe\", \"Eli\", \"Ava\"],\n    \"income\": [52000.0, None, 61000.0, 58000.0, 1200000.0, 55000.0, None, 63000.0],\n    \"score\": [4.2, 4.8, 4.5, 4.9, 3.9, 4.4, 4.7, None],\n    \"plan\": [\"basic\", \"plus\", \"basic\", \"pro\", \"basic\", \"plus\", None, \"pro\"],\n    \"price\": [\"$12\", \"$18\", \"$12\", \"$25\", \"$30\", \"$18\", \"$12\", \"$25\"]\n})\nprint(\"income min:\", df[\"income\"].min())\nprint(\"income max:\", df[\"income\"].max())\nprint(\"score min:\", df[\"score\"].min())\nprint(\"score max:\", df[\"score\"].max())",
      "tip": "income runs from 52000 to 1200000, while score runs from 3.9 to 4.9. income is on a much bigger scale, and 1200000 is far from the rest.",
      "output": "income min: 52000.0\nincome max: 1200000.0\nscore min: 3.9\nscore max: 4.9"
    },
    "task": "Build a DataFrame {{v:df}} with one text column and two number columns. Set {{v:names}} = [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"c\"}}, {{s:\"d\"}}], {{v:first}} = [{{n:2}}, {{n:5}}, {{n:9}}, {{n:4}}], {{v:second}} = [{{n:10}}, {{n:12}}, {{n:15}}, {{n:11}}] and {{v:spread_note}} = {{s:\"first spreads more\"}}. Print {{s:\"rows:\"}} with the row count, then print the min and max of each number column with {{fn:min}} and {{fn:max}}, and print the sentence about which column spreads more. Output: {{out:rows: 4\\nfirst min and max: 2 9\\nsecond min and max: 10 15\\nfirst spreads more}}",
    "expected": "rows: 4\nfirst min and max: 2 9\nsecond min and max: 10 15\nfirst spreads more",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "intro": "Choose your own small table, then read the min and max of each number column.",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\bnames\s*=\s*\[)(?=[\s\S]*\bfirst\s*=\s*\[)(?=[\s\S]*\bsecond\s*=\s*\[)(?=[\s\S]*\bspread_note\s*=\s*["'])(?=[\s\S]*min\s*\(\s*df\s*\[\s*["']first["'])(?=[\s\S]*max\s*\(\s*df\s*\[\s*["']first["'])(?=[\s\S]*min\s*\(\s*df\s*\[\s*["']second["'])(?=[\s\S]*max\s*\(\s*df\s*\[\s*["']second["'])(?=[\s\S]*print\s*\()/,
      "message": "Build a table with one text and two number columns, print rows, min and max for both, and say which spreads more."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a missing number: drop the row",
    "ref": {
      "title": "drop the missing row",
      "text": "dropna(subset=[\"size\"]). That removes the row from the table and keeps only complete rows.",
      "code": "dropped = df.dropna(subset=[\"size\"])\nprint(\"before:\", len(df), \"after:\", len(dropped))\nprint(\"missing after:\", int(dropped[\"size\"].isna().sum()))",
      "line": "Dropna(subset=[\"size\"])"
    },
    "lesson": {
      "lead": "Fix a missing number by dropping the row. The row leaves the table, so the count goes down and no missing value is left. Check what that does to the count and the mean.",
      "steps": [
        "Make a small flat table with one missing size.",
        "Drop rows where size is missing with dropna(subset=[\"size\"]).",
        "Print the count before and after, the missing count, the mean before and after, and the kept rows."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"flat\": [\"A\", \"B\", \"C\", \"D\", \"E\"],\n    \"size\": [45.0, 52.0, None, 60.0, 75.0],\n    \"price\": [93.0, 114.0, 135.0, 139.5, 176.0]\n})\ndropped = df.dropna(subset=[\"size\"])\nprint(\"before:\", len(df), \"after:\", len(dropped))\nprint(\"missing before:\", int(df[\"size\"].isna().sum()), \"after:\", int(dropped[\"size\"].isna().sum()))\nprint(\"mean before:\", df[\"size\"].mean(), \"after:\", dropped[\"size\"].mean())\nprint(dropped.to_string(index=False))",
      "tip": "Dropping the row leaves 4 rows. The mean of the remaining size values is still 58.0, but the price 135.0 for flat C is gone too. Drop only when a missing key value makes the row unusable.",
      "output": "before: 5 after: 4\nmissing before: 1 after: 0\nmean before: 58.0 after: 58.0\nflat  size  price\n   A  45.0   93.0\n   B  52.0  114.0\n   D  60.0  139.5\n   E  75.0  176.0"
    },
    "task": "Make a table with columns car and age. Set {{v:car}} = [{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"C\"}}, {{s:\"D\"}}, {{s:\"E\"}}] and {{v:age}} = [{{n:5.0}}, None, {{n:8.0}}, {{n:12.0}}, {{n:3.0}}]. Set {{v:dropped}} = {{fn:df.dropna}}(subset=[{{s:\"age\"}}]). Print {{s:\"before:\"}} and {{s:\"after:\"}} with the row counts, {{s:\"missing before:\"}} and {{s:\"after:\"}} with the missing counts, then dropped. Output: {{out:before: 5 after: 4\\nmissing before: 1 after: 0\\n  car   age\\n0   A   5.0\\n2   C   8.0\\n3   D  12.0\\n4   E   3.0}}",
    "expected": "before: 5 after: 4\nmissing before: 1 after: 0\n  car   age\n0   A   5.0\n2   C   8.0\n3   D  12.0\n4   E   3.0",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bcar\s*=\s*\[)(?=[\s\S]*\bage\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.dropna\s*\(\s*subset\s*=\s*\[\s*["']age["']\s*\])(?=[\s\S]*isna\s*\(\s*\)\.sum\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Drop rows with missing age, print counts and missing counts before and after, then print the kept rows."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "a missing number: fill with the mean",
    "ref": {
      "title": "fill with mean",
      "text": "Another way to handle a missing number is to fill it with the mean of the column. fillna(mean) puts the mean in every empty cell.",
      "code": "mean = df[\"income\"].mean()\ndf[\"income\"] = df[\"income\"].fillna(mean)\nprint(\"filled:\", mean, \"missing:\", int(df[\"income\"].isna().sum()))",
      "line": "Another way to handle a missing number is to fill it with the mean of the column"
    },
    "lesson": {
      "lead": "Fill a missing number with the column mean. The row stays in the table and the mean stays the same. This is simple when the column has no big outlier.",
      "steps": [
        "Make a small income table with one missing value.",
        "Compute mean = df[\"income\"].mean().",
        "Fill the missing value with fillna(mean). Print the fill value, missing count and mean before and after."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Mia\", \"Noah\", \"Zoe\"],\n    \"income\": [52000.0, None, 61000.0, 58000.0, 55000.0, 63000.0]\n})\nmean_before = df[\"income\"].mean()\nmean = df[\"income\"].mean()\ndf[\"income\"] = df[\"income\"].fillna(mean)\nprint(\"mean fill value:\", mean)\nprint(\"missing after:\", int(df[\"income\"].isna().sum()))\nprint(\"mean before:\", mean_before, \"mean after:\", df[\"income\"].mean())\nprint(df.to_string(index=False))",
      "tip": "The mean of the five known incomes is 57800.0. Filling with 57800.0 leaves the mean at 57800.0 and removes the gap.",
      "output": "mean fill value: 57800.0\nmissing after: 0\nmean before: 57800.0 mean after: 57800.0\ncustomer  income\n     Ada 52000.0\n     Sam 57800.0\n     Lee 61000.0\n     Mia 58000.0\n    Noah 55000.0\n     Zoe 63000.0"
    },
    "task": "Make a table with columns month and sales. Set {{v:month}} = [{{s:\"Jan\"}}, {{s:\"Feb\"}}, {{s:\"Mar\"}}, {{s:\"Apr\"}}, {{s:\"May\"}}] and {{v:sales}} = [{{n:100.0}}, None, {{n:130.0}}, {{n:150.0}}, {{n:120.0}}]. Make {{v:folios}} from month and sales. Set {{v:mean}} to folios at {{s:\"sales\"}} with {{fn:mean}}, fill the missing sales with mean, print {{s:\"fill value:\"}} and mean, {{s:\"missing after:\"}} and the missing count, and {{s:\"mean after:\"}} and the new mean. Output: {{out:fill value: 125.0\\nmissing after: 0\\nmean after: 125.0}}",
    "expected": "fill value: 125.0\nmissing after: 0\nmean after: 125.0",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bmonth\s*=\s*\[)(?=[\s\S]*\bsales\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\bmean\s*=\s*folios\s*\[\s*["']sales["']\s*\]\.mean\s*\(\s*\))(?=[\s\S]*fillna\s*\(\s*mean\s*\))(?=[\s\S]*isna\s*\(\s*\)\.sum\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Compute the mean, fill the missing sales with it, and print the fill value, missing count and new mean."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "shop table, first look",
    "intro": "Build your own small shop table, inspect it, then fill one missing number with the mean.",
    "task": "Make a small shop DataFrame {{v:df}} with columns item, units and rating. Set {{v:items}} = [{{s:\"pen\"}}, {{s:\"book\"}}, {{s:\"bag\"}}, {{s:\"cup\"}}], {{v:units}} = [{{n:4.0}}, None, {{n:6.0}}, {{n:3.0}}] and {{v:ratings}} = [{{n:4.1}}, {{n:4.5}}, None, {{n:3.9}}]. Print the table with {{fn:to_string}}(index=False), then {{s:\"rows:\"}} with the row count and the missing counts per column with {{fn:isna}}().{{fn:sum}}().{{fn:to_string}}(). Print {{s:\"units type:\"}} with the dtype of units, then {{s:\"units min:\"}} and {{s:\"units max:\"}}. Fill missing units with the units mean, print {{s:\"units fill value:\"}} and {{s:\"missing after units:\"}} with the count left. Output: {{out:item  units  rating\\n pen    4.0     4.1\\nbook    NaN     4.5\\n bag    6.0     NaN\\n cup    3.0     3.9\\nrows: 4\\nitem      0\\nunits     1\\nrating    1\\nunits type: float64\\nunits min: 3.0 units max: 6.0\\nunits fill value: 4.33\\nmissing after units: 0}}",
    "expected": "item  units  rating\n pen    4.0     4.1\nbook    NaN     4.5\n bag    6.0     NaN\n cup    3.0     3.9\nrows: 4\nitem      0\nunits     1\nrating    1\nunits type: float64\nunits min: 3.0 units max: 6.0\nunits fill value: 4.33\nmissing after units: 0",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bunits\s*=\s*\[)(?=[\s\S]*\bratings\s*=\s*\[)(?=[\s\S]*to_string\s*\()(?=[\s\S]*isna\s*\(\s*\)\.sum\s*\()(?=[\s\S]*dtype)(?=[\s\S]*\.min\s*\(\s*\))(?=[\s\S]*\.max\s*\(\s*\))(?=[\s\S]*fillna\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Make a table with items and numbers, print missing counts, min and max, then fill units with its mean."
    },
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a missing number: fill with the median",
    "ref": {
      "title": "fill with median",
      "text": "When a column is skewed, the median is often safer than the mean. The median is the middle value after sorting, so one huge number does not move it.",
      "code": "median = df[\"income\"].median()\nfilled = df[\"income\"].fillna(median)\nprint(\"median fill:\", median, \"new mean:\", round(filled.mean(), 2))",
      "line": "When a column is skewed, the median is often safer than the mean"
    },
    "lesson": {
      "lead": "Fill a missing number with the median. On skewed data the median is a typical value and does not move when one large value is present. Compare what drop, mean fill and median fill do to the mean.",
      "steps": [
        "Make a skewed income column with one missing value.",
        "Drop the missing row, fill with the mean, and fill with the median.",
        "Print the count and mean for drop, the mean fill value, and the median fill value and new mean."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"income\": [30.0, 35.0, 40.0, 45.0, 300.0, None]\n})\ndropped = df.dropna(subset=[\"income\"])\nmean_fill = df[\"income\"].fillna(df[\"income\"].mean())\nmedian_fill = df[\"income\"].fillna(df[\"income\"].median())\nprint(\"drop rows:\", len(dropped), \"mean:\", dropped[\"income\"].mean(), \"median:\", dropped[\"income\"].median())\nprint(\"mean fill value:\", df[\"income\"].mean(), \"new mean:\", mean_fill.mean())\nprint(\"median fill value:\", df[\"income\"].median(), \"new mean:\", round(median_fill.mean(), 2))\nprint(\"drop loses a row; mean follows the 300; median stays near 40\")",
      "tip": "Dropping keeps 5 rows with mean 90.0. Mean fill uses 90.0, the value pulled up by 300. Median fill uses 40.0, so the mean moves to 81.67. The median is the safer fill on skewed data.",
      "output": "drop rows: 5 mean: 90.0 median: 40.0\nmean fill value: 90.0 new mean: 90.0\nmedian fill value: 40.0 new mean: 81.67\ndrop loses a row; mean follows the 300; median stays near 40"
    },
    "task": "Set {{v:claims}} = [{{n:20.0}}, {{n:22.0}}, {{n:24.0}}, {{n:30.0}}, {{n:400.0}}, None] and make a DataFrame df with that column. Set {{v:dropped}} = {{fn:df.dropna}}(subset=[{{s:\"claims\"}}]). Print {{s:\"drop rows:\"}} with its length, {{s:\"mean:\"}} and {{s:\"median:\"}} of claims. Fill the missing claim with the mean and with the median in turn and print {{s:\"mean fill value:\"}} and {{s:\"new mean:\"}}, then {{s:\"median fill value:\"}} and {{s:\"new mean:\"}} rounded to 2 places, then print {{s:\"median is safer on skew\"}}. Output: {{out:drop rows: 5 mean: 99.2 median: 24.0\\nmean fill value: 99.2 new mean: 99.2\\nmedian fill value: 24.0 new mean: 86.67\\nmedian is safer on skew}}",
    "expected": "drop rows: 5 mean: 99.2 median: 24.0\nmean fill value: 99.2 new mean: 99.2\nmedian fill value: 24.0 new mean: 86.67\nmedian is safer on skew",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bclaims\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*dropna\s*\(\s*subset)(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*\.median\s*\(\s*\))(?=[\s\S]*fillna\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Compare dropping the row, filling with the mean, and filling with the median, then print the skew note."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "a missing category: fill with unknown",
    "ref": {
      "title": "fill category with unknown",
      "text": "For a text category, filling with \"unknown\" keeps the row. Dropping the row would lose its other values.",
      "code": "df[\"plan\"] = df[\"plan\"].fillna(\"unknown\")\nprint(\"rows:\", len(df), \"unknowns:\", int((df[\"plan\"] == \"unknown\").sum()))",
      "line": "For a text category, filling with \"unknown\" keeps the row"
    },
    "lesson": {
      "lead": "A missing category should not throw away the whole row. Fill it with the word \"unknown\". The row stays, and the table records that this category was not given.",
      "steps": [
        "Make a small table with a customer, plan and spend.",
        "Leave one plan blank.",
        "Fill the blank with \"unknown\", then print rows before and after, the unknown count, and the table."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Mia\", \"Noah\"],\n    \"plan\": [\"basic\", \"plus\", None, \"pro\", \"basic\"],\n    \"spend\": [12.0, 18.0, 20.0, 25.0, 15.0]\n})\nrows_before = len(df)\ndf[\"plan\"] = df[\"plan\"].fillna(\"unknown\")\nprint(\"rows before:\", rows_before, \"after:\", len(df))\nprint(\"unknown count:\", int((df[\"plan\"] == \"unknown\").sum()))\nprint(df.to_string(index=False))",
      "tip": "The row stays: 5 rows before and 5 rows after. The unknown count is 1, and spend 20.0 is kept.",
      "output": "rows before: 5 after: 5\nunknown count: 1\ncustomer    plan  spend\n     Ada   basic   12.0\n     Sam    plus   18.0\n     Lee unknown   20.0\n     Mia     pro   25.0\n    Noah   basic   15.0"
    },
    "task": "Make a table with columns order, channel and amount. Set {{v:order}} = [{{s:\"A1\"}}, {{s:\"A2\"}}, {{s:\"A3\"}}, {{s:\"A4\"}}], {{v:channel}} = [{{s:\"email\"}}, None, {{s:\"shop\"}}, {{s:\"phone\"}}] and {{v:amount}} = [{{n:30.0}}, {{n:45.0}}, {{n:25.0}}, {{n:50.0}}]. Set {{v:ledgers}} to the table and {{v:before}} = the length of ledgers. Fill channel with {{s:\"unknown\"}}. Print {{s:\"rows before:\"}} with before and {{s:\"after:\"}} with the new length, print {{s:\"unknown count:\"}} and the count of unknown rows, then print ledgers with {{fn:to_string}}(index=False). Output: {{out:rows before: 4 after: 4\\nunknown count: 1\\norder channel  amount\\n   A1   email    30.0\\n   A2 unknown    45.0\\n   A3    shop    25.0\\n   A4   phone    50.0}}",
    "expected": "rows before: 4 after: 4\nunknown count: 1\norder channel  amount\n   A1   email    30.0\n   A2 unknown    45.0\n   A3    shop    25.0\n   A4   phone    50.0",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\border\s*=\s*\[)(?=[\s\S]*\bchannel\s*=\s*\[)(?=[\s\S]*\bamount\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*fillna\s*\(\s*["']unknown["']\s*\))(?=[\s\S]*unknown)(?=[\s\S]*to_string\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Fill the missing channel with unknown, keep the row, and print the counts and table."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a duplicated row: find it and count it",
    "ref": {
      "title": "find duplicates",
      "text": "A duplicate row can count one record twice and skew a mean or a model. Find the repeated rows and count them first, before you remove anything.",
      "code": "dups = df[df.duplicated()]\nprint(\"duplicate rows:\", len(dups))\nprint(dups.to_string(index=False))",
      "line": "A duplicate row can count one record twice and skew a mean or a model"
    },
    "lesson": {
      "lead": "A duplicate row can count one record twice and skew a mean or a model. Find the repeated rows and count them first, before you remove anything.",
      "steps": [
        "Make a table with an id and a value, including two repeated rows.",
        "Get dups = df[df.duplicated()].",
        "Print the duplicate count and the duplicate rows."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"id\": [1, 2, 3, 2, 4, 3, 5],\n    \"value\": [10.0, 20.0, 30.0, 20.0, 40.0, 30.0, 50.0]\n})\ndups = df[df.duplicated()]\nprint(\"duplicate rows:\", len(dups))\nprint(dups.to_string(index=False))\nprint(\"duplicate count:\", int(df.duplicated().sum()))",
      "tip": "duplicated() marks the second 2 and the second 3. There are 2 duplicate rows, both shown with their values.",
      "output": "duplicate rows: 2\n id  value\n  2   20.0\n  3   30.0\nduplicate count: 2"
    },
    "task": "Make a DataFrame with columns code and qty. Set {{v:code}} = [{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"C\"}}, {{s:\"A\"}}, {{s:\"B\"}}, {{s:\"D\"}}, {{s:\"C\"}}, {{s:\"A\"}}] and {{v:qty}} = [{{n:5}}, {{n:7}}, {{n:9}}, {{n:5}}, {{n:7}}, {{n:11}}, {{n:9}}, {{n:5}}]. Set {{v:registers}} to the table and {{v:dups}} = {{fn:registers.duplicated}} rows. Print {{s:\"duplicate rows:\"}} with their count, print dups, and print {{s:\"duplicate count:\"}} with the count. Output: {{out:duplicate rows: 4\\n  code  qty\\n3    A    5\\n4    B    7\\n6    C    9\\n7    A    5\\nduplicate count: 4}}",
    "expected": "duplicate rows: 4\n  code  qty\n3    A    5\n4    B    7\n6    C    9\n7    A    5\nduplicate count: 4",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bcode\s*=\s*\[)(?=[\s\S]*\bqty\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\bdups\s*=\s*registers\s*\[\s*registers\.duplicated\s*\(\s*\)\s*\])(?=[\s\S]*duplicated\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Find the repeated rows with duplicated(), print them, and print the count."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a duplicated row: remove it and check",
    "ref": {
      "title": "drop duplicates",
      "text": "drop_duplicates() keeps the first copy of each row and removes later copies. Check the row count before and after, and check that no duplicate rows remain.",
      "code": "clean = df.drop_duplicates().reset_index(drop=True)\nprint(\"before:\", len(df), \"after:\", len(clean))\nprint(\"duplicates left:\", int(clean.duplicated().sum()))",
      "line": "Drop_duplicates() keeps the first copy of each row and removes later copies"
    },
    "lesson": {
      "lead": "Remove the repeated rows with drop_duplicates(). Then check the row count and confirm that no duplicates remain.",
      "steps": [
        "Start with the table from lesson 9.",
        "Set clean = df.drop_duplicates().reset_index(drop=True).",
        "Print rows before and after, how many were removed, duplicates left, and the clean table."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"id\": [1, 2, 3, 2, 4, 3, 5],\n    \"value\": [10.0, 20.0, 30.0, 20.0, 40.0, 30.0, 50.0]\n})\nbefore = len(df)\nclean = df.drop_duplicates().reset_index(drop=True)\nprint(\"before:\", before, \"after:\", len(clean))\nprint(\"removed:\", before - len(clean))\nprint(\"duplicates left:\", int(clean.duplicated().sum()))\nprint(clean.to_string(index=False))",
      "tip": "The table goes from 7 rows to 5 and 2 duplicates are removed. The clean table has no repeated rows.",
      "output": "before: 7 after: 5\nremoved: 2\nduplicates left: 0\n id  value\n  1   10.0\n  2   20.0\n  3   30.0\n  4   40.0\n  5   50.0"
    },
    "task": "Make a DataFrame with columns code and qty from {{v:code}} = [{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"C\"}}, {{s:\"A\"}}, {{s:\"B\"}}, {{s:\"D\"}}, {{s:\"C\"}}, {{s:\"A\"}}] and {{v:qty}} = [{{n:5}}, {{n:7}}, {{n:9}}, {{n:5}}, {{n:7}}, {{n:11}}, {{n:9}}, {{n:5}}]. Set {{v:before}} = the length of df and {{v:clean}} = {{fn:df.drop_duplicates}}().{{fn:reset_index}}(drop=True). Print {{s:\"before:\"}} with before and {{s:\"after:\"}} with the new length, {{s:\"removed:\"}} with the difference, {{s:\"duplicates left:\"}} with the count left, then clean. Output: {{out:before: 8 after: 4\\nremoved: 4\\nduplicates left: 0\\n  code  qty\\n0    A    5\\n1    B    7\\n2    C    9\\n3    D   11}}",
    "expected": "before: 8 after: 4\nremoved: 4\nduplicates left: 0\n  code  qty\n0    A    5\n1    B    7\n2    C    9\n3    D   11",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bcode\s*=\s*\[)(?=[\s\S]*\bqty\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*drop_duplicates\s*\(\s*\))(?=[\s\S]*reset_index\s*\(\s*drop\s*=\s*True\s*\))(?=[\s\S]*duplicated\s*\(\s*\)\.sum\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Remove duplicate rows, reset the index, and print the counts and the clean table."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "text numbers: clean prices and convert",
    "ref": {
      "title": "clean text prices",
      "text": "Prices stored as text cannot be added or averaged. Clean away the dollar sign and commas, then convert the column to float. Check the new type.",
      "code": "df[\"price\"] = df[\"price\"].str.replace(\"$\", \"\", regex=False)\ndf[\"price\"] = df[\"price\"].str.replace(\",\", \"\", regex=False).astype(float)\nprint(df[\"price\"].dtype)",
      "line": "Prices stored as text cannot be added or averaged"
    },
    "lesson": {
      "lead": "Prices stored as text cannot be added or averaged. Clean away the dollar sign and commas, then convert the column to float. Check the new type.",
      "steps": [
        "Make a table with item and price as text values with dollar signs.",
        "Remove \"$\" and \",\" with .str.replace(..., regex=False).",
        "Convert with .astype(float), print the table and print the price type."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"item\": [\"pen\", \"book\", \"bag\", \"cup\"],\n    \"price\": [\"$2.50\", \"$12.00\", \"$1,200.00\", \"$0.99\"]\n})\ndf[\"price\"] = df[\"price\"].str.replace(\"$\", \"\", regex=False)\ndf[\"price\"] = df[\"price\"].str.replace(\",\", \"\", regex=False).astype(float)\nprint(df.to_string(index=False))\nprint(\"price dtype:\", df[\"price\"].dtype)",
      "tip": "The text becomes floats: 2.5, 12.0, 1200.0 and 0.99. The dtype is float64, so the column can now be used in math.",
      "output": "item   price\n pen    2.50\nbook   12.00\n bag 1200.00\n cup    0.99\nprice dtype: float64"
    },
    "task": "Make a table with {{v:items}} = [{{s:\"tea\"}}, {{s:\"cake\"}}, {{s:\"mug\"}}, {{s:\"plate\"}}] and {{v:cost}} = [{{s:\"$1,050.50\"}}, {{s:\"$3.20\"}}, {{s:\"$17.00\"}}, {{s:\"$0.75\"}}]. Make {{v:catalogs}} from items and cost. Clean cost by replacing {{s:\"$\"}} and {{s:\",\"}} with regex=False, convert with {{fn:astype}}(float), print catalogs with {{fn:to_string}}(index=False), print {{s:\"cost dtype:\"}} and the dtype of cost, and print {{s:\"total:\"}} with the total rounded to {{n:2}} places. Output: {{out: item    cost\\n  tea 1050.50\\n cake    3.20\\n  mug   17.00\\nplate    0.75\\ncost dtype: float64\\ntotal: 1071.45}}",
    "expected": " item    cost\n  tea 1050.50\n cake    3.20\n  mug   17.00\nplate    0.75\ncost dtype: float64\ntotal: 1071.45",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bcost\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*replace\s*\(\s*["']\$["'])(?=[\s\S]*replace\s*\(\s*["'],["'])(?=[\s\S]*astype\s*\(\s*float\s*\))(?=[\s\S]*\.dtype)(?=[\s\S]*\.sum\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Remove the dollar signs and commas, convert cost to float, print the table, dtype and total."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "ticket table, cleaned twice",
    "intro": "Remove your own duplicate ticket, turn text fees into numbers, fill gaps and check the clean table.",
    "task": "Make a ticket table {{v:df}} with columns ticket, fee, amount and lane. Set {{v:tickets}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:1}}, {{n:4}}], {{v:fees}} = [{{s:\"$8\"}}, {{s:\"$4\"}}, {{s:\"$6\"}}, {{s:\"$8\"}}, {{s:\"$5\"}}], {{v:amounts}} = [{{n:10.0}}, None, {{n:20.0}}, {{n:10.0}}, {{n:30.0}}] and {{v:lanes}} = [{{s:\"a\"}}, {{s:\"b\"}}, None, {{s:\"a\"}}, {{s:\"c\"}}]. Remove duplicates with {{fn:drop_duplicates}}().{{fn:reset_index}}(drop=True), clean fee with {{fn:str.replace}} for {{s:\"$\"}} and convert to float. Fill missing amount with its median and missing lane with {{s:\"unknown\"}}. Print the clean table with {{fn:to_string}}(index=False), then {{s:\"rows:\"}}, {{s:\"missing:\"}}, {{s:\"unknown lanes:\"}} and {{s:\"fee mean:\"}} with the fee mean rounded to {{n:2}} places. Output: {{out: ticket  fee  amount    lane\\n      1  8.0    10.0       a\\n      2  4.0    20.0       b\\n      3  6.0    20.0 unknown\\n      4  5.0    30.0       c\\nrows: 4\\nmissing: 0\\nunknown lanes: 1\\nfee mean: 5.75}}",
    "expected": " ticket  fee  amount    lane\n      1  8.0    10.0       a\n      2  4.0    20.0       b\n      3  6.0    20.0 unknown\n      4  5.0    30.0       c\nrows: 4\nmissing: 0\nunknown lanes: 1\nfee mean: 5.75",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\btickets\s*=\s*\[)(?=[\s\S]*\bfees\s*=\s*\[)(?=[\s\S]*\bamounts\s*=\s*\[)(?=[\s\S]*\blanes\s*=\s*\[)(?=[\s\S]*drop_duplicates\s*\(\s*\))(?=[\s\S]*str\.replace\s*\(\s*["']\$["'])(?=[\s\S]*astype\s*\(\s*float\s*\))(?=[\s\S]*fillna\s*\(.*median\s*\(\s*\))(?=[\s\S]*fillna\s*\(\s*["']unknown["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Drop duplicates, clean the fee text to float, fill amount with the median and lane with unknown."
    },
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "text numbers: test the conversion",
    "ref": {
      "title": "test converted numbers",
      "text": "After cleaning text numbers, test the result. A number column should have a numeric dtype, no missing values, and the expected min and max.",
      "code": "def check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ncheck(\"numeric:\", pd.api.types.is_numeric_dtype(df[\"price\"]))\ncheck(\"no missing:\", not df[\"price\"].isna().any())",
      "line": "After cleaning text numbers, test the result"
    },
    "lesson": {
      "lead": "A converted column needs a quick test. Check the type, the missing count, the smallest value and the largest value. Print pass or fail for each check.",
      "steps": [
        "Make the price table from lesson 11 and clean price to float.",
        "Write check(label, ok) that prints pass or fail.",
        "Check numeric dtype, no missing, min 0.99 and max 1200.0, then print the total."
      ],
      "code": "import pandas as pd\n\nmy_inventories = pd.DataFrame({\n    \"item\": [\"pen\", \"book\", \"bag\", \"cup\"],\n    \"price\": [\"$2.50\", \"$12.00\", \"$1,200.00\", \"$0.99\"]\n})\nmy_inventories[\"price\"] = my_inventories[\"price\"].str.replace(\"$\", \"\", regex=False)\nmy_inventories[\"price\"] = my_inventories[\"price\"].str.replace(\",\", \"\", regex=False).astype(float)\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ncheck(\"numeric:\", pd.api.types.is_numeric_dtype(my_inventories[\"price\"]))\ncheck(\"no missing:\", not my_inventories[\"price\"].isna().any())\ncheck(\"min:\", my_inventories[\"price\"].min() == 0.99)\ncheck(\"max:\", my_inventories[\"price\"].max() == 1200.0)\nprint(\"total:\", round(my_inventories[\"price\"].sum(), 2))",
      "tip": "All four checks print pass. The total is 1215.49. If a dollar sign had been missed, the dtype or max check would fail.",
      "output": "numeric: pass\nno missing: pass\nmin: pass\nmax: pass\ntotal: 1215.49"
    },
    "task": "Make a table with {{v:items}} = [{{s:\"tea\"}}, {{s:\"cake\"}}, {{s:\"mug\"}}] and {{v:cost}} = [{{s:\"$4.50\"}}, {{s:\"$1,000.00\"}}, {{s:\"$8.25\"}}]. Make {{v:stocks}} from items and cost. Clean cost with str.replace for {{s:\"$\"}} and {{s:\",\"}} and {{fn:astype}}(float). Set {{v:expected_min}} = {{n:4.5}} and {{v:expected_max}} = {{n:1000.0}}. Write {{fn:check}}(label, ok) printing pass or fail. Check {{s:\"numeric:\"}} with pd.api.types.is_numeric_dtype, {{s:\"no missing:\"}} with not stocks at cost with isna().any(), {{s:\"min:\"}} == expected_min, and {{s:\"max:\"}} == expected_max. Print {{s:\"total:\"}} with the total rounded to {{n:2}} places. Output: {{out:numeric: pass\\nno missing: pass\\nmin: pass\\nmax: pass\\ntotal: 1012.75}}",
    "expected": "numeric: pass\nno missing: pass\nmin: pass\nmax: pass\ntotal: 1012.75",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bcost\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\bexpected_min\s*=\s*\d)(?=[\s\S]*\bexpected_max\s*=\s*\d)(?=[\s\S]*str\.replace\s*\(\s*["']\$["'])(?=[\s\S]*astype\s*\(\s*float\s*\))(?=[\s\S]*def\s+check\s*\()(?=[\s\S]*is_numeric_dtype\s*\()(?=[\s\S]*isna\s*\(\s*\)\.any\s*\()(?=[\s\S]*\.min\s*\(\s*\)\s*==\s*expected_min)(?=[\s\S]*\.max\s*\(\s*\)\s*==\s*expected_max)(?=[\s\S]*print\s*\()/,
      "message": "Clean cost to float, then test numeric dtype, missing, min, max and print the total."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "map your own categories",
    "ref": {
      "title": "map categories",
      "text": "A model needs numbers, not words. Make a dictionary from each category name to a number.",
      "code": "plan_map = {\"basic\": 0, \"plus\": 1, \"pro\": 2, \"unknown\": 3}\ndf[\"plan_num\"] = df[\"plan\"].map(plan_map)\nprint(\"unmapped:\", int(df[\"plan_num\"].isna().sum()))",
      "line": "A model needs numbers, not words"
    },
    "lesson": {
      "lead": "Turn a text category column into numbers with map and a dictionary. Then check the mapping is complete so no category silently becomes missing.",
      "steps": [
        "Make a table with plan values basic, plus, pro and unknown.",
        "Build plan_map from each value to a number.",
        "Map plan to plan_num, print the table, print unmapped count, and print whether the mapping is complete."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Mia\", \"Noah\"],\n    \"plan\": [\"basic\", \"plus\", \"pro\", \"unknown\", \"basic\"]\n})\nplan_map = {\"basic\": 0, \"plus\": 1, \"pro\": 2, \"unknown\": 3}\ndf[\"plan_num\"] = df[\"plan\"].map(plan_map)\nprint(df.to_string(index=False))\nprint(\"unmapped:\", int(df[\"plan_num\"].isna().sum()))\nprint(\"mapping complete:\", set(df[\"plan\"]).issubset(plan_map.keys()))",
      "tip": "Every plan has a number: basic 0, plus 1, pro 2, unknown 3. unmapped is 0 and mapping complete is True. A missing key in plan_map would make unmapped larger than 0.",
      "output": "customer    plan  plan_num\n     Ada   basic         0\n     Sam    plus         1\n     Lee     pro         2\n     Mia unknown         3\n    Noah   basic         0\nunmapped: 0\nmapping complete: True"
    },
    "task": "Make a DataFrame {{v:df}} with a category column. Set {{v:labels}} = [{{s:\"red\"}}, {{s:\"blue\"}}, {{s:\"green\"}}, {{s:\"red\"}}, {{s:\"blue\"}}] and {{v:label_map}} = {{{s:\"red\"}}: {{n:0}}, {{s:\"blue\"}}: {{n:1}}, {{s:\"green\"}}: {{n:2}}}. Add {{v:label_num}} with the label column mapped by label_map. Print df with {{fn:to_string}}(index=False), print {{s:\"unmapped:\"}} with the count of missing numbers and print {{s:\"mapping complete:\"}} with whether every label is mapped. Output: {{out:label  label_num\\n  red          0\\n blue          1\\ngreen          2\\n  red          0\\n blue          1\\nunmapped: 0\\nmapping complete: True}}",
    "expected": "label  label_num\n  red          0\n blue          1\ngreen          2\n  red          0\n blue          1\nunmapped: 0\nmapping complete: True",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "intro": "Pick your own category labels and map each one to a number.",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\blabels\s*=\s*\[)(?=[\s\S]*\blabel_map\s*=\s*\{)(?=[\s\S]*\.map\s*\(\s*label_map\s*\))(?=[\s\S]*isna\s*\(\s*\)\.sum\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Map the category labels to numbers, print the table, the unmapped count and whether the mapping is complete."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "one-hot: show the table before",
    "ref": {
      "title": "one-hot before",
      "text": "One-hot encoding turns one text column into one 0/1 column for each category. Start by looking at the column before.",
      "code": "print(df.to_string(index=False))\nprint(\"categories:\", sorted(df[\"plan\"].unique().tolist()))",
      "line": "One-hot encoding turns one text column into one 0/1 column for each category"
    },
    "lesson": {
      "lead": "One-hot encoding starts with one text column. Before changing it, print the table and list the categories. That shows how many new columns you will make.",
      "steps": [
        "Make a table with customer and plan; plan has basic, plus and pro.",
        "Print the table before any change.",
        "List the sorted unique categories."
      ],
      "code": "import pandas as pd\n\nmy_tickets = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Mia\", \"Noah\"],\n    \"plan\": [\"basic\", \"plus\", \"pro\", \"basic\", \"plus\"]\n})\nprint(\"before:\")\nprint(my_tickets.to_string(index=False))\nprint(\"categories:\", sorted(my_tickets[\"plan\"].unique().tolist()))",
      "tip": "There are 5 rows and 2 columns. plan has 3 categories, so one-hot will add 3 number columns in place of the text column.",
      "output": "before:\ncustomer  plan\n     Ada basic\n     Sam  plus\n     Lee   pro\n     Mia basic\n    Noah  plus\ncategories: ['basic', 'plus', 'pro']"
    },
    "task": "Make a table with {{v:user}} = [{{s:\"u1\"}}, {{s:\"u2\"}}, {{s:\"u3\"}}, {{s:\"u4\"}}] and {{v:channel}} = [{{s:\"email\"}}, {{s:\"shop\"}}, {{s:\"phone\"}}, {{s:\"email\"}}]. Print {{s:\"before:\"}} with the table, then print {{s:\"categories:\"}} with the sorted unique categories. Output: {{out:before:\\n  user channel\\n0   u1   email\\n1   u2    shop\\n2   u3   phone\\n3   u4   email\\ncategories: ['email', 'phone', 'shop']}}",
    "expected": "before:\n  user channel\n0   u1   email\n1   u2    shop\n2   u3   phone\n3   u4   email\ncategories: ['email', 'phone', 'shop']",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\buser\s*=\s*\[)(?=[\s\S]*\bchannel\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*unique\s*\(\s*\))(?=[\s\S]*sorted\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Print the channel table before encoding and list the sorted categories."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "one-hot: three 0/1 columns after",
    "ref": {
      "title": "one-hot after",
      "text": "One-hot encoding makes one 0/1 column per category. For each row, the column for its own category gets 1 and the other two get 0.",
      "code": "df[\"plan_basic\"] = (df[\"plan\"] == \"basic\").astype(int)\ndf[\"plan_plus\"] = (df[\"plan\"] == \"plus\").astype(int)\ndf[\"plan_pro\"] = (df[\"plan\"] == \"pro\").astype(int)",
      "line": "One-hot encoding makes one 0/1 column per category"
    },
    "lesson": {
      "lead": "Now make the three 0/1 columns from the plan column. For each category, compare the plan to that category and convert True/False to 1/0 with astype(int). Print the table after.",
      "steps": [
        "Start with the table from lesson 15.",
        "Make plan_basic, plan_plus and plan_pro by comparing plan to each name and calling astype(int).",
        "Print the table after, the column list, and whether every row has exactly one 1."
      ],
      "code": "import pandas as pd\n\nmy_receipts = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Mia\", \"Noah\"],\n    \"plan\": [\"basic\", \"plus\", \"pro\", \"basic\", \"plus\"]\n})\nmy_receipts[\"plan_basic\"] = (my_receipts[\"plan\"] == \"basic\").astype(int)\nmy_receipts[\"plan_plus\"] = (my_receipts[\"plan\"] == \"plus\").astype(int)\nmy_receipts[\"plan_pro\"] = (my_receipts[\"plan\"] == \"pro\").astype(int)\nmy_invoices = [\"plan_basic\", \"plan_plus\", \"plan_pro\"]\nprint(\"after:\")\nprint(my_receipts.to_string(index=False))\nprint(\"columns:\", list(my_receipts.columns))\nprint(\"one hot per row:\", bool((my_receipts[my_invoices].sum(axis=1) == 1).all()))",
      "tip": "The plan column is still there for reference, and the three new columns hold 0 or 1. The row sums are all 1, so one hot per row is True.",
      "output": "after:\ncustomer  plan  plan_basic  plan_plus  plan_pro\n     Ada basic           1          0         0\n     Sam  plus           0          1         0\n     Lee   pro           0          0         1\n     Mia basic           1          0         0\n    Noah  plus           0          1         0\ncolumns: ['customer', 'plan', 'plan_basic', 'plan_plus', 'plan_pro']\none hot per row: True"
    },
    "task": "Make a table with {{v:user}} = [{{s:\"u1\"}}, {{s:\"u2\"}}, {{s:\"u3\"}}, {{s:\"u4\"}}] and {{v:channel}} = [{{s:\"email\"}}, {{s:\"shop\"}}, {{s:\"phone\"}}, {{s:\"email\"}}]. Set {{v:shipments}} to the table and {{v:parcels}} = [{{s:\"channel_email\"}}, {{s:\"channel_shop\"}}, {{s:\"channel_phone\"}}]. Add the three 0/1 columns with the channel comparison and {{fn:astype}}(int). Print {{s:\"after:\"}} with shipments and print {{s:\"one hot per row:\"}} with whether each row sums to one. Output: {{out:after:\\n  user channel  channel_email  channel_shop  channel_phone\\n0   u1   email              1             0              0\\n1   u2    shop              0             1              0\\n2   u3   phone              0             0              1\\n3   u4   email              1             0              0\\none hot per row: True}}",
    "expected": "after:\n  user channel  channel_email  channel_shop  channel_phone\n0   u1   email              1             0              0\n1   u2    shop              0             1              0\n2   u3   phone              0             0              1\n3   u4   email              1             0              0\none hot per row: True",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\buser\s*=\s*\[)(?=[\s\S]*\bchannel\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\bparcels\s*=\s*\[)(?=[\s\S]*astype\s*\(\s*int\s*\))(?=[\s\S]*sum\s*\(\s*axis\s*=\s*1\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Create the three 0/1 channel columns, print the after table, and check each row sums to one."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "too many categories: one plain rule",
    "ref": {
      "title": "group rare categories",
      "text": "One-hot on a column with 40 categories makes 40 new columns and adds noise.",
      "code": "top3 = df[\"city\"].value_counts().head(3).index.tolist()\ndf[\"city_group\"] = df[\"city\"].where(df[\"city\"].isin(top3), \"other\")\nprint(df[\"city_group\"].value_counts())",
      "line": "One-hot on a column with 40 categories makes 40 new columns and adds noise"
    },
    "lesson": {
      "lead": "A column with 40 values would make 40 one-hot columns. Use one plain rule: more than 10 categories means keep the top 3 and call the rest \"other\".",
      "steps": [
        "Make a city column with 40 different city names plus some repeated counts.",
        "Print the row count and the category count.",
        "Find the top 3 with value_counts().head(3), make city_group with where, and print the new category counts."
      ],
      "code": "import pandas as pd\n\ncities = [f\"city_{i:02d}\" for i in range(1, 41)]\nmy_panels = cities + [\"city_01\"] * 10 + [\"city_02\"] * 6 + [\"city_03\"] * 4\nmy_boards = pd.DataFrame({\"city\": my_panels})\nprint(\"rows:\", len(my_boards), \"categories:\", my_boards[\"city\"].nunique())\ntop3 = my_boards[\"city\"].value_counts().head(3).index.tolist()\nmy_boards[\"city_group\"] = my_boards[\"city\"].where(my_boards[\"city\"].isin(top3), \"other\")\nprint(\"top three:\", top3)\nprint(\"kept categories:\", sorted(my_boards[\"city_group\"].unique().tolist()))\nprint(my_boards[\"city_group\"].value_counts().to_string())",
      "tip": "The column has 60 rows and 40 categories. The rule keeps city_01, city_02 and city_03 and groups the other 37 rows as other. Now there are 4 groups instead of 40 columns.",
      "output": "rows: 60 categories: 40\ntop three: ['city_01', 'city_02', 'city_03']\nkept categories: ['city_01', 'city_02', 'city_03', 'other']\ncity_group\nother      37\ncity_01    11\ncity_02     7\ncity_03     5"
    },
    "task": "Set {{v:n_codes}} = {{n:40}} and {{v:extra}} = [({{s:\"code_01\"}}, {{n:8}}), ({{s:\"code_02\"}}, {{n:5}}), ({{s:\"code_03\"}}, {{n:3}})]. Make values with code_01 through code_40 using a list comprehension over range(1, n_codes + 1), then add each code in extra repeated by its count. Put values in a DataFrame tickets with column code. Print {{s:\"rows:\"}} with the length, {{s:\"categories:\"}} with nunique. Set {{v:top3}} = the top three code value counts index, set tickets at {{s:\"code_group\"}} to the code where it is in top3 else {{s:\"other\"}}. Print {{s:\"top three:\"}} with top3, {{s:\"kept categories:\"}} with sorted unique code_group, then the code_group value counts. Output: {{out:rows: 56 categories: 40\\ntop three: ['code_01', 'code_02', 'code_03']\\nkept categories: ['code_01', 'code_02', 'code_03', 'other']\\ncode_group\\nother      37\\ncode_01     9\\ncode_02     6\\ncode_03     4}}",
    "expected": "rows: 56 categories: 40\ntop three: ['code_01', 'code_02', 'code_03']\nkept categories: ['code_01', 'code_02', 'code_03', 'other']\ncode_group\nother      37\ncode_01     9\ncode_02     6\ncode_03     4",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bn_codes\s*=\s*\d+)(?=[\s\S]*\bextra\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*nunique\s*\(\s*\))(?=[\s\S]*value_counts\s*\(\s*\)\.head\s*\(\s*3\s*\))(?=[\s\S]*\.where\s*\()(?=[\s\S]*isin\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build the many-category column, find the top three, group the rest as other, and print the result."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "shelf stock, mapped and flagged",
    "intro": "Clean your own text prices, map tiers to numbers and add three one-hot columns.",
    "task": "Make a DataFrame df with columns item, price and tier. Set {{v:items}} = [{{s:\"tea\"}}, {{s:\"cake\"}}, {{s:\"mug\"}}], {{v:prices}} = [{{s:\"$2\"}}, {{s:\"$5\"}}, {{s:\"$4\"}}] and {{v:tiers}} = [{{s:\"small\"}}, {{s:\"large\"}}, {{s:\"medium\"}}]. Clean price with str.replace for {{s:\"$\"}} and convert to float. Set {{v:tier_map}} = {{{s:\"small\"}}: {{n:0}}, {{s:\"medium\"}}: {{n:1}}, {{s:\"large\"}}: {{n:2}}} and map tier into tier_num. Add tier_small, tier_medium and tier_large as 0/1 columns. Print df with {{fn:to_string}}(index=False), then {{s:\"unmapped:\"}}, {{s:\"mapping complete:\"}}, {{s:\"one hot per row:\"}} and {{s:\"average price:\"}} rounded to {{n:2}} places. Output: {{out:item  price   tier  tier_num  tier_small  tier_medium  tier_large\\n tea    2.0  small         0           1            0           0\\ncake    5.0  large         2           0            0           1\\n mug    4.0 medium         1           0            1           0\\nunmapped: 0\\nmapping complete: True\\none hot per row: True\\naverage price: 3.67}}",
    "expected": "item  price   tier  tier_num  tier_small  tier_medium  tier_large\n tea    2.0  small         0           1            0           0\ncake    5.0  large         2           0            0           1\n mug    4.0 medium         1           0            1           0\nunmapped: 0\nmapping complete: True\none hot per row: True\naverage price: 3.67",
    "require": {
      "re": /(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bprices\s*=\s*\[)(?=[\s\S]*\btiers\s*=\s*\[)(?=[\s\S]*str\.replace\s*\(\s*["']\$["'])(?=[\s\S]*astype\s*\(\s*float\s*\))(?=[\s\S]*\btier_map\s*=\s*\{)(?=[\s\S]*\.map\s*\(\s*tier_map\s*\))(?=[\s\S]*tier_small)(?=[\s\S]*tier_medium)(?=[\s\S]*tier_large)(?=[\s\S]*\.sum\s*\(\s*axis\s*=\s*1\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Clean prices, map tier to numbers, add three 0/1 flag columns and print the checks."
    },
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "a date column split into year, month and day",
    "ref": {
      "title": "split a date",
      "text": "A date column is text or a date type, but many models need numbers. day to make three number columns.",
      "code": "df[\"date\"] = pd.to_datetime(df[\"date\"])\ndf[\"year\"] = df[\"date\"].dt.year\ndf[\"month\"] = df[\"date\"].dt.month\ndf[\"day\"] = df[\"date\"].dt.day",
      "line": "A date column is text or a date type, but many models need numbers"
    },
    "lesson": {
      "lead": "A date holds useful numbers. Convert the text to a date, then split it into year, month and day columns so the table has plain numbers for a model.",
      "steps": [
        "Make a small table with sale and date text.",
        "Convert date with pd.to_datetime().",
        "Add year, month and day with .dt, then print the table and the three new type names."
      ],
      "code": "import pandas as pd\n\nmy_frames = pd.DataFrame({\n    \"sale\": [\"A\", \"B\", \"C\"],\n    \"date\": [\"2026-01-15\", \"2026-02-03\", \"2026-03-27\"]\n})\nmy_frames[\"date\"] = pd.to_datetime(my_frames[\"date\"])\nmy_frames[\"year\"] = my_frames[\"date\"].dt.year\nmy_frames[\"month\"] = my_frames[\"date\"].dt.month\nmy_frames[\"day\"] = my_frames[\"date\"].dt.day\nprint(my_frames.to_string(index=False))\nprint(\"types:\", my_frames[\"year\"].dtype, my_frames[\"month\"].dtype, my_frames[\"day\"].dtype)",
      "tip": "The date column is a date type. year, month and day are integer columns. A model can use those numbers directly.",
      "output": "sale       date  year  month  day\n   A 2026-01-15  2026      1   15\n   B 2026-02-03  2026      2    3\n   C 2026-03-27  2026      3   27\ntypes: int32 int32 int32"
    },
    "task": "Make a table with {{v:id}}[{{s:\"A\"}}, {{s:\"B\"}}, {{s:\"C\"}}] and {{v:date}}[{{s:\"2025-12-01\"}}, {{s:\"2026-04-18\"}}, {{s:\"2026-07-30\"}}]. Convert date with: {{fn:pd.to_datetime}}({{v:bookings}}[{{s:\"date\"}}]). Add {{v:bookings}}[{{s:\"year\"}}] = {{v:bookings}}[{{s:\"date\"}}].dt.year, {{v:bookings}}[{{s:\"month\"}}] = {{v:bookings}}[{{s:\"date\"}}].dt.month and {{v:bookings}}[{{s:\"day\"}}] = {{v:bookings}}[{{s:\"date\"}}].dt.day. Print the result shown below. Output: {{out:id date year month day\\na 2025-12-01 2025 12 1\\nb 2026-04-18 2026 4 18\\nc 2026-07-30 2026 7 30}}",
    "expected": "id date year month day\na 2025-12-01 2025 12 1\nb 2026-04-18 2026 4 18\nc 2026-07-30 2026 7 30",
    "hint": "The dates become 2025-12-01, 2026-04-18 and 2026-07-30 with year, month and day split into integer columns.",
    "require": {
      "re": /(?=[^]*pd\.to_datetime\(bookings\["date"\]\))(?=[^]*bookings\["year"\] = bookings\["date"\]\.dt\.year)(?=[^]*bookings\["month"\] = bookings\["date"\]\.dt\.month)(?=[^]*bookings\["day"\] = bookings\["date"\]\.dt\.day)(?=[^]*print\(bookings\.to_string\(index=False\)\))/,
      "message": "Convert the date text and add year, month and day columns, then print the table."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "scale matters for distance",
    "ref": {
      "title": "distance and scale",
      "text": "Distance adds squared differences. If one column is in thousands and another in tenths, the big column dominates the sum.",
      "code": "gap_price = abs(price[0] - price[1])\ngap_rating = abs(rating[0] - rating[1])\nfull = np.sqrt(gap_price**2 + gap_rating**2)\nprint(\"distance:\", round(float(full), 1))",
      "line": "Distance adds squared differences"
    },
    "lesson": {
      "lead": "Two columns can use very different units. Distance squares each gap, so a column in thousands drowns out a column in tenths. Compute both gaps and compare the full distance with the price-only distance.",
      "steps": [
        "Set price = np.array([1000.0, 2000.0]) and rating = np.array([4.2, 4.8]).",
        "Compute gap_price = abs(price[0] - price[1]) and gap_rating = abs(rating[0] - rating[1]).",
        "Compute full distance and price-only distance, round both to 1 decimal, and print whether the small column is ignored."
      ],
      "code": "import numpy as np\n\nprice = np.array([1000.0, 2000.0])\nrating = np.array([4.2, 4.8])\ngap_price = abs(price[0] - price[1])\ngap_rating = abs(rating[0] - rating[1])\nfull = np.sqrt(gap_price**2 + gap_rating**2)\nprice_only = np.sqrt(gap_price**2)\nprint(\"price gap:\", gap_price, \"rating gap:\", round(float(gap_rating), 1))\nprint(\"distance:\", round(float(full), 1), \"price only:\", round(float(price_only), 1))\nprint(\"small column ignored:\", round(float(full), 1) == round(float(price_only), 1))",
      "tip": "The price gap is 1000.0 and the rating gap is 0.6. The full distance is 1000.0 at one decimal, the same as price only, so the rating makes no visible difference.",
      "output": "price gap: 1000.0 rating gap: 0.6\ndistance: 1000.0 price only: 1000.0\nsmall column ignored: True"
    },
    "task": "Set {{v:weight}} = {{fn:np.array}}([{{n:3000.0}}, {{n:5000.0}}]) and {{v:score}} = {{fn:np.array}}([{{n:1.2}}, {{n:1.8}}]). Compute {{v:gap_weight}} = {{fn:abs}}({{v:weight}}[{{n:0}}] - {{v:weight}}[{{n:1}}]), {{v:gap_score}} = {{fn:abs}}({{v:score}}[{{n:0}}] - {{v:score}}[{{n:1}}]), {{v:full}} = {{fn:np.sqrt}}(gap_weight**{{n:2}} + gap_score**{{n:2}}), {{v:weight_only}} = {{fn:np.sqrt}}(gap_weight**{{n:2}}). Print the result shown below. Output: {{out:weight gap: 2000.0 score gap: 0.6\\ndistance: 2000.0 weight only: 2000.0\\nsmall column ignored: true}}",
    "expected": "weight gap: 2000.0 score gap: 0.6\ndistance: 2000.0 weight only: 2000.0\nsmall column ignored: true",
    "hint": "The weight gap is 2000.0 and the score gap is 0.6. Both distances round to 2000.0, so the score is ignored until you scale.",
    "require": {
      "re": /(?=[^]*weight = np\.array\(\[3000\.0, 5000\.0\]\))(?=[^]*score = np\.array\(\[1\.2, 1\.8\]\))(?=[^]*gap_weight = abs\(weight\[0\] - weight\[1\]\))(?=[^]*gap_score = abs\(score\[0\] - score\[1\]\))(?=[^]*np\.sqrt\(gap_weight\*\*2 \+ gap_score\*\*2\))(?=[^]*weight only:)(?=[^]*small column ignored:)(?=[^]*round\(float\(full\), 1\) == round\(float\(weight_only\), 1\))/,
      "message": "Compute both gaps, the full distance and the weight-only distance, and print whether the small column is ignored."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "min-max scaling by hand",
    "ref": {
      "title": "min-max by hand",
      "text": "Min-max scaling puts a column on a 0 to 1 ruler. Subtract the smallest value, then divide by the range (largest minus smallest).",
      "code": "smallest = x.min()\nlargest = x.max()\nscaled = (x - smallest) / (largest - smallest)\nprint(\"new min:\", scaled.min(), \"new max:\", scaled.max())",
      "line": "Min-max scaling puts a column on a 0 to 1 ruler"
    },
    "lesson": {
      "lead": "Min-max scaling is two steps by hand: subtract the column minimum, then divide by the range. Check that the new minimum is 0 and the new maximum is 1.",
      "steps": [
        "Make x = np.array([1000.0, 2000.0, 3000.0, 4000.0]).",
        "Set smallest = x.min() and largest = x.max().",
        "Compute scaled = (x - smallest) / (largest - smallest), print the scaled values rounded to 2 decimals, and print the new min and max."
      ],
      "code": "import numpy as np\n\nx = np.array([1000.0, 2000.0, 3000.0, 4000.0])\nsmallest = x.min()\nlargest = x.max()\nscaled = (x - smallest) / (largest - smallest)\nprint(\"scaled:\", np.round(scaled, 2))\nprint(\"new min:\", round(float(scaled.min()), 2), \"new max:\", round(float(scaled.max()), 2))",
      "tip": "1000 becomes 0, 2000 becomes 0.33, 3000 becomes 0.67, and 4000 becomes 1.0. The new min is 0.0 and max is 1.0.",
      "output": "scaled: [0.   0.33 0.67 1.  ]\nnew min: 0.0 new max: 1.0"
    },
    "task": "Set {{v:receipts}} = {{fn:np.array}}([{{n:5.0}}, {{n:15.0}}, {{n:20.0}}, {{n:25.0}}]). Set {{v:smallest}} = {{fn:x.min}}() and {{v:largest}} = {{fn:x.max}}(). Compute {{v:scaled}} = (receipts - smallest) / (largest - smallest). Print the result shown below. Output: {{out:scaled: [0. 0.5 0.75 1. ]\\nnew min: 0.0 new max: 1.0}}",
    "expected": "scaled: [0. 0.5 0.75 1. ]\nnew min: 0.0 new max: 1.0",
    "hint": "5 becomes 0.0, 15 becomes 0.5, 20 becomes 0.75, and 25 becomes 1.0. The new min is 0.0 and max is 1.0.",
    "require": {
      "re": /(?=[^]*receipts = np\.array\(\[5\.0, 15\.0, 20\.0, 25\.0\]\))(?=[^]*smallest = receipts\.min\(\))(?=[^]*largest = receipts\.max\(\))(?=[^]*scaled = \(receipts - smallest\) \/ \(largest - smallest\))(?=[^]*"scaled:", np\.round\(scaled, 2\))(?=[^]*"new min:", round\(float\(scaled\.min\(\)\), 2\))(?=[^]*"new max:", round\(float\(scaled\.max\(\)\), 2\))/,
      "message": "Subtract the minimum, divide by the range, and print the scaled values with the new min and max."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "standard scaling by hand",
    "ref": {
      "title": "standard scaling",
      "text": "Standard scaling puts a column in units of its spread. Subtract the mean, then divide by the standard deviation.",
      "code": "mean = x.mean()\nstd = x.std()\nz = (x - mean) / std\nprint(\"new mean:\", round(float(z.mean()), 2), \"new std:\", round(float(z.std()), 2))",
      "line": "Standard scaling puts a column in units of its spread"
    },
    "lesson": {
      "lead": "Standard scaling is also two steps by hand: subtract the mean, then divide by the standard deviation. Check that the new mean is 0 and the new spread is 1.",
      "steps": [
        "Set x = np.array([2.0, 4.0, 6.0, 8.0]).",
        "Set mean = x.mean() and std = x.std().",
        "Compute z = (x - mean) / std, print mean and std, print z rounded, and print the new mean and new std."
      ],
      "code": "import numpy as np\n\nx = np.array([2.0, 4.0, 6.0, 8.0])\nmean = x.mean()\nstd = x.std()\nz = (x - mean) / std\nprint(\"mean:\", round(float(mean), 1), \"std:\", round(float(std), 2))\nprint(\"z:\", np.round(z, 2))\nprint(\"new mean:\", round(float(z.mean()), 2), \"new std:\", round(float(z.std()), 2))",
      "tip": "The mean is 5.0 and the standard deviation is 2.24. The scaled values are about -1.34, -0.45, 0.45 and 1.34. Their mean is 0.0 and their standard deviation is 1.0.",
      "output": "mean: 5.0 std: 2.24\nz: [-1.34 -0.45  0.45  1.34]\nnew mean: 0.0 new std: 1.0"
    },
    "task": "Set {{v:invoices}} = {{fn:np.array}}([{{n:10.0}}, {{n:20.0}}, {{n:30.0}}, {{n:40.0}}, {{n:50.0}}]). Set {{v:mean}} = {{fn:x.mean}}() and {{v:std}} = {{fn:x.std}}(). Compute {{v:entries}} = (invoices - mean) / std. Print the result shown below. Output: {{out:mean: 30.0 std: 14.14\\nz: [-1.41 -0.71 0. 0.71 1.41]\\nnew mean: 0.0 new std: 1.0}}",
    "expected": "mean: 30.0 std: 14.14\nz: [-1.41 -0.71 0. 0.71 1.41]\nnew mean: 0.0 new std: 1.0",
    "hint": "The mean is 30.0 and the standard deviation is 14.14. z is about -1.41, -0.71, 0.0, 0.71 and 1.41. The new mean is 0.0 and new std is 1.0.",
    "require": {
      "re": /(?=[^]*invoices = np\.array\(\[10\.0, 20\.0, 30\.0, 40\.0, 50\.0\]\))(?=[^]*mean = invoices\.mean\(\))(?=[^]*std = invoices\.std\(\))(?=[^]*entries = \(invoices - mean\) \/ std)(?=[^]*"mean:", round\(float\(mean\), 1\))(?=[^]*"std:", round\(float\(std\), 2\))(?=[^]*"z:", np\.round\(entries, 2\))(?=[^]*"new mean:")(?=[^]*"new std:")/,
      "message": "Subtract the mean, divide by the standard deviation, and print the scaled values with the new mean and std."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "scale train and test the same way",
    "ref": {
      "title": "same scaler on test",
      "text": "Fit the scaler on the train rows only: compute the train mean and the train standard deviation. Then apply those same two numbers to both train and test.",
      "code": "mean = train.mean()\nstd = train.std()\ntrain_s = (train - mean) / std\ntest_s = (test - mean) / std",
      "line": "Fit the scaler on the train rows only: compute the train mean and the train standard deviation"
    },
    "lesson": {
      "lead": "Fit the scaling numbers on the train rows only. Then transform train and test with the same mean and standard deviation. The test rows do not get their own scaler.",
      "steps": [
        "Set train = np.array([10.0, 20.0, 30.0, 40.0]) and test = np.array([50.0, 60.0]).",
        "Set mean = train.mean() and std = train.std().",
        "Scale train and test with the same mean and std, print train mean and std, test scaled, and the numbers used."
      ],
      "code": "import numpy as np\n\ntrain = np.array([10.0, 20.0, 30.0, 40.0])\ntest = np.array([50.0, 60.0])\nmean = train.mean()\nstd = train.std()\ntrain_s = (train - mean) / std\ntest_s = (test - mean) / std\nprint(\"train mean:\", round(float(train_s.mean()), 2), \"train std:\", round(float(train_s.std()), 2))\nprint(\"test scaled:\", np.round(test_s, 2))\nprint(\"used train only:\", round(float(mean), 1), round(float(std), 2))",
      "tip": "The train mean is 25.0 and std is 11.18, so train scales to mean 0 and std 1. The test values are above the train range, so they scale to 2.24 and 3.13 with the same numbers.",
      "output": "train mean: 0.0 train std: 1.0\ntest scaled: [2.24 3.13]\nused train only: 25.0 11.18"
    },
    "task": "Set {{v:train}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}, {{n:8.0}}]) and {{v:test}} = {{fn:np.array}}([{{n:10.0}}, {{n:12.0}}]). Set {{v:mean}} = {{fn:train.mean}}(), {{v:std}} = {{fn:train.std}}(), {{v:train_s}} = (train - mean) / std, {{v:test_s}} = (test - mean) / std. Print the result shown below. Output: {{out:train mean: 0.0 train std: 1.0\\ntest scaled: [2.24 3.13]\\nused train only: 5.0 2.24}}",
    "expected": "train mean: 0.0 train std: 1.0\ntest scaled: [2.24 3.13]\nused train only: 5.0 2.24",
    "hint": "Train scales to mean 0.0 and std 1.0. Test scales to 2.24 and 3.13 using train mean 5.0 and train std 2.24.",
    "require": {
      "re": /(?=[^]*train = np\.array\(\[2\.0, 4\.0, 6\.0, 8\.0\]\))(?=[^]*test = np\.array\(\[10\.0, 12\.0\]\))(?=[^]*mean = train\.mean\(\))(?=[^]*std = train\.std\(\))(?=[^]*train_s = \(train - mean\) \/ std)(?=[^]*test_s = \(test - mean\) \/ std)(?=[^]*"train mean:")(?=[^]*"test scaled:", np\.round\(test_s, 2\))(?=[^]*"used train only:")/,
      "message": "Fit mean and std on train, apply the same numbers to train and test, and print the results."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "parcels, dates and min-max",
    "intro": "Scale your own train and test numbers, then split your own date column.",
    "task": "Set {{v:train}} = [{{n:4}}, {{n:8}}, {{n:12}}, {{n:16}}], {{v:test}} = [{{n:6}}, {{n:10}}], {{v:order}} = [{{s:\"o1\"}}, {{s:\"o2\"}}, {{s:\"o3\"}}] and {{v:dates}} = [{{s:\"2025-01-05\"}}, {{s:\"2025-02-10\"}}, {{s:\"2025-03-15\"}}]. Set {{v:smallest}} = the minimum of train and {{v:span}} = the maximum of train minus smallest. Scale train and test with smallest and span, print the scaled lists rounded to 2 places, then print {{s:\"train bounds:\"}} with both bounds. Build df with order and date from dates, convert date with {{fn:pd.to_datetime}}, add year, month and day columns with .dt and print df with {{fn:to_string}}(index=False). Output: {{out:train scaled: [0.0, 0.33, 0.67, 1.0]\\ntest scaled: [0.17, 0.5]\\ntrain bounds: 4 16\\norder       date  year  month  day\\n   o1 2025-01-05  2025      1    5\\n   o2 2025-02-10  2025      2   10\\n   o3 2025-03-15  2025      3   15}}",
    "expected": "train scaled: [0.0, 0.33, 0.67, 1.0]\ntest scaled: [0.17, 0.5]\ntrain bounds: 4 16\norder       date  year  month  day\n   o1 2025-01-05  2025      1    5\n   o2 2025-02-10  2025      2   10\n   o3 2025-03-15  2025      3   15",
    "require": {
      "re": /(?=[\s\S]*\btrain\s*=\s*\[)(?=[\s\S]*\btest\s*=\s*\[)(?=[\s\S]*\border\s*=\s*\[)(?=[\s\S]*\bdates\s*=\s*\[)(?=[\s\S]*min\s*\(\s*train\s*\))(?=[\s\S]*max\s*\(\s*train\s*\)\s*-\s*min\s*\(\s*train\s*\))(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*\.dt\.year)(?=[\s\S]*\.dt\.month)(?=[\s\S]*\.dt\.day)(?=[\s\S]*to_string\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Scale train and test with the train min and span, then split the date column with pd.to_datetime."
    },
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "the mistake that leaks: scale before splitting",
    "ref": {
      "title": "leakage in scaling",
      "text": "Scaling before splitting fits the scaler on all rows, including the test rows. Then test values pull the mean and spread, so the test set looks closer to the train set than it really is.",
      "code": "proper: mean = train.mean(); std = train.std()\nleak: mean = both.mean(); std = both.std()\ngap = abs(test_scaled.mean() - train_scaled.mean())\nprint(\"leaky gap is smaller:\", gap_leak < gap_ok)",
      "line": "Scaling before splitting fits the scaler on all rows, including the test rows"
    },
    "lesson": {
      "lead": "This is the classic leak. Scale before the split and the test rows move the mean and spread. See how the scaled test rows then sit closer to the train rows. That flatters the score.",
      "steps": [
        "Set train = np.array([10.0, 20.0, 30.0, 40.0]) and test = np.array([50.0, 60.0]).",
        "Scale with train mean and std, then scale again with the mean and std of both sets joined.",
        "Print the two means used, the train-test gap for each scaling, whether the leaky gap is smaller, and the warning line."
      ],
      "code": "import numpy as np\n\ntrain = np.array([10.0, 20.0, 30.0, 40.0])\ntest = np.array([50.0, 60.0])\nmean_ok = train.mean()\nstd_ok = train.std()\ntrain_ok = (train - mean_ok) / std_ok\ntest_ok = (test - mean_ok) / std_ok\nboth = np.concatenate([train, test])\nmean_leak = both.mean()\nstd_leak = both.std()\ntrain_leak = (train - mean_leak) / std_leak\ntest_leak = (test - mean_leak) / std_leak\ngap_ok = abs(float(test_ok.mean() - train_ok.mean()))\ngap_leak = abs(float(test_leak.mean() - train_leak.mean()))\nprint(\"mean used proper:\", mean_ok, \"leaky:\", mean_leak)\nprint(\"gap proper:\", round(gap_ok, 2), \"leaky:\", round(gap_leak, 2))\nprint(\"leaky gap is smaller:\", gap_leak < gap_ok)\nprint(\"test rows moved the scaler and flattered the score\")",
      "tip": "Proper scaling uses mean 25.0 and gap 2.68. Leaky scaling uses mean 35.0 and gap 1.76, which is smaller. The test rows were used to fit the scaler, so the test set looks easier than it is.",
      "output": "mean used proper: 25.0 leaky: 35.0\ngap proper: 2.68 leaky: 1.76\nleaky gap is smaller: True\ntest rows moved the scaler and flattered the score"
    },
    "task": "Set {{v:train}} = {{fn:np.array}}([{{n:2.0}}, {{n:4.0}}, {{n:6.0}}, {{n:8.0}}]) and {{v:test}} = {{fn:np.array}}([{{n:10.0}}, {{n:12.0}}]). Compute {{v:mean_ok}} = {{fn:train.mean}}(), {{v:std_ok}} = {{fn:train.std}}(), train_ok and test_ok with those numbers. Set {{v:both}} = {{fn:np.concatenate}}([train, test]), {{v:mean_leak}} = {{fn:both.mean}}(), {{v:std_leak}} = {{fn:both.std}}(), and train_leak and test_leak with the leaky numbers. Set {{v:gap_ok}} = {{fn:abs}}({{fn:float}}({{fn:test_ok.mean}}() - {{fn:train_ok.mean}}())) and {{v:gap_leak}} = {{fn:abs}}({{fn:float}}({{fn:test_leak.mean}}() - {{fn:train_leak.mean}}())). Print the result shown below. Output: {{out:mean used proper: 5.0 leaky: 7.0\\ngap proper: 2.68 leaky: 1.76\\nleaky gap is smaller: true\\ntest rows moved the scaler and flattered the score}}",
    "expected": "mean used proper: 5.0 leaky: 7.0\ngap proper: 2.68 leaky: 1.76\nleaky gap is smaller: true\ntest rows moved the scaler and flattered the score",
    "hint": "Proper scaling uses mean 5.0 and gap 2.68. Leaky scaling uses mean 7.0 and gap 1.76, so the test set looks closer to train than it is.",
    "require": {
      "re": /(?=[^]*mean_ok = train\.mean\(\))(?=[^]*std_ok = train\.std\(\))(?=[^]*both = np\.concatenate\(\[train, test\]\))(?=[^]*mean_leak = both\.mean\(\))(?=[^]*std_leak = both\.std\(\))(?=[^]*gap_ok = abs\(float\(test_ok\.mean\(\) - train_ok\.mean\(\)\)\))(?=[^]*gap_leak = abs\(float\(test_leak\.mean\(\) - train_leak\.mean\(\)\)\))(?=[^]*"mean used proper:")(?=[^]*"gap proper:")(?=[^]*"leaky gap is smaller:")(?=[^]*"test rows moved the scaler and flattered the score")/,
      "message": "Scale with train numbers, then with both sets together, and print the gap and leak warning."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "a whole prepare step as one function",
    "ref": {
      "title": "prepare function",
      "text": "Put the cleaning choices in one function.",
      "code": "def prepare(df):\n    out = df.copy()\n    out = out.drop_duplicates()\n    out[\"price\"] = out[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    out[\"income\"] = out[\"income\"].fillna(out[\"income\"].median())\n    out[\"plan\"] = out[\"plan\"].fillna(\"unknown\")\n    return out.reset_index(drop=True)",
      "line": "Put the cleaning choices in one function"
    },
    "lesson": {
      "lead": "Collect the cleaning steps in one function called prepare. It takes a raw table and returns a clean table. Write the function once, then call it on any table with the same columns.",
      "steps": [
        "Make a raw table with a duplicate row, a missing income, a missing plan and text prices.",
        "Write prepare(df): copy, drop duplicates, clean price to float, fill income with the median, fill plan with unknown, reset the index.",
        "Call clean = prepare(raw), print the clean table, row count and missing count."
      ],
      "code": "import pandas as pd\n\nraw = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Ada\", \"Mia\", \"Noah\"],\n    \"income\": [52.0, None, 61.0, 52.0, 58.0, 55.0],\n    \"plan\": [\"basic\", \"plus\", \"basic\", \"basic\", None, \"pro\"],\n    \"price\": [\"$12\", \"$18\", \"$20\", \"$12\", \"$25\", \"$30\"]\n})\ndef prepare(df):\n    out = df.copy()\n    out = out.drop_duplicates()\n    out[\"price\"] = out[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    out[\"income\"] = out[\"income\"].fillna(out[\"income\"].median())\n    out[\"plan\"] = out[\"plan\"].fillna(\"unknown\")\n    return out.reset_index(drop=True)\nclean = prepare(raw)\nprint(clean.to_string(index=False))\nprint(\"rows:\", len(clean), \"missing:\", int(clean.isna().sum().sum()))",
      "tip": "The duplicate Ada row is removed. Sam's missing income becomes 56.5, the median of 52, 55, 58 and 61. The missing plan becomes unknown. The clean table has 5 rows and 0 missing values.",
      "output": "customer  income    plan  price\n     Ada    52.0   basic   12.0\n     Sam    56.5    plus   18.0\n     Lee    61.0   basic   20.0\n     Mia    58.0 unknown   25.0\n    Noah    55.0     pro   30.0\nrows: 5 missing: 0"
    },
    "task": "Set {{v:order}} = [{{s:\"A1\"}}, {{s:\"A2\"}}, {{s:\"A3\"}}, {{s:\"A1\"}}, {{s:\"A4\"}}, {{s:\"A5\"}}], {{v:amount}} = [{{n:120.0}}, None, {{n:90.0}}, {{n:120.0}}, {{n:75.0}}, {{n:110.0}}], {{v:tier}} = [{{s:\"gold\"}}, {{s:\"silver\"}}, {{s:\"gold\"}}, {{s:\"gold\"}}, None, {{s:\"bronze\"}}] and {{v:fee}} = [{{s:\"$4\"}}, {{s:\"$6\"}}, {{s:\"$5\"}}, {{s:\"$4\"}}, {{s:\"$3\"}}, {{s:\"$8\"}}]. Make raw from order, amount, tier and fee. Write {{fn:prepare}}(df): copy, drop_duplicates, clean fee with str.replace for {{s:\"$\"}} and {{fn:astype}}(float), fill amount with median, fill tier with {{s:\"unknown\"}}, return out.reset_index(drop=True). Set {{v:clean}} = prepare(raw). Print clean with {{fn:to_string}}(index=False), then {{s:\"rows:\"}} with its length and {{s:\"missing:\"}} with the missing count. Output: {{out:order  amount    tier  fee\\n   A1   120.0    gold  4.0\\n   A2   100.0  silver  6.0\\n   A3    90.0    gold  5.0\\n   A4    75.0 unknown  3.0\\n   A5   110.0  bronze  8.0\\nrows: 5 missing: 0}}",
    "expected": "order  amount    tier  fee\n   A1   120.0    gold  4.0\n   A2   100.0  silver  6.0\n   A3    90.0    gold  5.0\n   A4    75.0 unknown  3.0\n   A5   110.0  bronze  8.0\nrows: 5 missing: 0",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*def\s+prepare\s*\()(?=[\s\S]*\border\s*=\s*\[)(?=[\s\S]*\bamount\s*=\s*\[)(?=[\s\S]*\btier\s*=\s*\[)(?=[\s\S]*\bfee\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*drop_duplicates\s*\(\s*\))(?=[\s\S]*str\.replace\s*\(\s*["']\$["'])(?=[\s\S]*astype\s*\(\s*float\s*\))(?=[\s\S]*median\s*\(\s*\))(?=[\s\S]*fillna\s*\(\s*["']unknown["']\s*\))(?=[\s\S]*reset_index\s*\(\s*drop\s*=\s*True\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write prepare to clean the order table, call it on raw, and print the clean table, rows and missing count."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "test the prepare function",
    "ref": {
      "title": "test prepare",
      "text": "A prepare function needs checks so a change cannot quietly break it.",
      "code": "def check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ncheck(\"row count:\", len(clean) == 5)\ncheck(\"no missing:\", not clean.isna().any().any())\ncheck(\"columns:\", list(clean.columns) == [\"customer\", \"income\", \"plan\", \"price\"])",
      "line": "A prepare function needs checks so a change cannot quietly break it"
    },
    "lesson": {
      "lead": "Test the prepare function from lesson 26. Check the row count, check that no missing values are left, and check the column names. Print pass or fail for each.",
      "steps": [
        "Use the raw table and prepare(df) from lesson 26 and set clean = prepare(raw).",
        "Write check(label, ok) that prints pass or fail.",
        "Check row count 5, no missing anywhere, and the expected column list."
      ],
      "code": "import pandas as pd\n\nraw = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Ada\", \"Mia\", \"Noah\"],\n    \"income\": [52.0, None, 61.0, 52.0, 58.0, 55.0],\n    \"plan\": [\"basic\", \"plus\", \"basic\", \"basic\", None, \"pro\"],\n    \"price\": [\"$12\", \"$18\", \"$20\", \"$12\", \"$25\", \"$30\"]\n})\ndef prepare(df):\n    out = df.copy()\n    out = out.drop_duplicates()\n    out[\"price\"] = out[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    out[\"income\"] = out[\"income\"].fillna(out[\"income\"].median())\n    out[\"plan\"] = out[\"plan\"].fillna(\"unknown\")\n    return out.reset_index(drop=True)\nclean = prepare(raw)\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ncheck(\"row count:\", len(clean) == 5)\ncheck(\"no missing:\", not clean.isna().any().any())\ncheck(\"columns:\", list(clean.columns) == [\"customer\", \"income\", \"plan\", \"price\"])",
      "tip": "All three checks print pass: the row count is 5, there are no missing values, and the columns are customer, income, plan and price.",
      "output": "row count: pass\nno missing: pass\ncolumns: pass"
    },
    "task": "Set {{v:order}} = [{{s:\"A1\"}}, {{s:\"A2\"}}, {{s:\"A3\"}}, {{s:\"A1\"}}, {{s:\"A4\"}}, {{s:\"A5\"}}], {{v:amount}} = [{{n:120.0}}, None, {{n:90.0}}, {{n:120.0}}, {{n:75.0}}, {{n:110.0}}], {{v:tier}} = [{{s:\"gold\"}}, {{s:\"silver\"}}, {{s:\"gold\"}}, {{s:\"gold\"}}, None, {{s:\"bronze\"}}], {{v:fee}} = [{{s:\"$4\"}}, {{s:\"$6\"}}, {{s:\"$5\"}}, {{s:\"$4\"}}, {{s:\"$3\"}}, {{s:\"$8\"}}] and {{v:expected_rows}} = {{n:5}}. Make raw from order, amount, tier and fee. Write {{fn:prepare}}(df) as in task 26 and set {{v:clean}} = prepare(raw). Write {{fn:check}}(label, ok) printing pass or fail. Check {{s:\"row count:\"}}, len(clean) == expected_rows; {{s:\"no missing:\"}}, not {{fn:clean.isna}}().{{fn:any}}().{{fn:any}}(); and {{s:\"columns:\"}}, list(clean.columns) == [{{s:\"order\"}}, {{s:\"amount\"}}, {{s:\"tier\"}}, {{s:\"fee\"}}]. Print {{s:\"first row:\"}} with the first order and amount. Output: {{out:row count: pass\\nno missing: pass\\ncolumns: pass\\nfirst row: A1 120.0}}",
    "expected": "row count: pass\nno missing: pass\ncolumns: pass\nfirst row: A1 120.0",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*def\s+prepare\s*\()(?=[\s\S]*\border\s*=\s*\[)(?=[\s\S]*\bamount\s*=\s*\[)(?=[\s\S]*\btier\s*=\s*\[)(?=[\s\S]*\bfee\s*=\s*\[)(?=[\s\S]*\bexpected_rows\s*=\s*\d+)(?=[\s\S]*drop_duplicates\s*\(\s*\))(?=[\s\S]*str\.replace\s*\(\s*["']\$["'])(?=[\s\S]*fillna\s*\()(?=[\s\S]*def\s+check\s*\()(?=[\s\S]*len\s*\(\s*clean\s*\)\s*==\s*expected_rows)(?=[\s\S]*isna\s*\(\s*\)\.any\s*\(\s*\)\.any\s*\(\s*\))(?=[\s\S]*list\s*\(\s*clean\.columns\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write the prepare function, run it, and print the three checks and first row."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "store the cleaning choices in a small class",
    "ref": {
      "title": "Cleaner class",
      "text": "A small class can store the column names and the fill choices once. Cleaner(price_col, income_col, plan_col) keeps those choices.",
      "code": "class Cleaner:\n    def __init__(self, price_col, income_col, plan_col):\n        self.price_col = price_col\n        self.income_col = income_col\n        self.plan_col = plan_col\n        self.cat_fill = \"unknown\"\n    def clean(self, df):\n        ...",
      "line": "A small class can store the column names and the fill choices once"
    },
    "lesson": {
      "lead": "Store the cleaning choices in a small class. Make one Cleaner with the column names and fill rule, then call clean on this month's table and next month's table.",
      "steps": [
        "Write class Cleaner with __init__(self, price_col, income_col, plan_col) storing the names and cat_fill = \"unknown\".",
        "Write clean(self, df): drop duplicates, clean the price column to float, fill the income column with median, fill the plan column with self.cat_fill, return reset_index(drop=True).",
        "Make cleaner = Cleaner(\"price\", \"income\", \"plan\"), clean month1 and month2, and print rows, missing and mean income for each."
      ],
      "code": "import pandas as pd\n\nclass Cleaner:\n    def __init__(self, price_col, income_col, plan_col):\n        self.price_col = price_col\n        self.income_col = income_col\n        self.plan_col = plan_col\n        self.cat_fill = \"unknown\"\n\n    def clean(self, df):\n        out = df.drop_duplicates().copy()\n        out[self.price_col] = out[self.price_col].str.replace(\"$\", \"\", regex=False).str.replace(\",\", \"\", regex=False).astype(float)\n        out[self.income_col] = out[self.income_col].fillna(out[self.income_col].median())\n        out[self.plan_col] = out[self.plan_col].fillna(self.cat_fill)\n        return out.reset_index(drop=True)\n\nmonth1 = pd.DataFrame({\n    \"customer\": [\"Ada\", \"Sam\", \"Lee\", \"Ada\"],\n    \"income\": [50.0, None, 60.0, 50.0],\n    \"plan\": [\"basic\", \"plus\", None, \"basic\"],\n    \"price\": [\"$12\", \"$18\", \"$20\", \"$12\"]\n})\nmonth2 = pd.DataFrame({\n    \"customer\": [\"Mia\", \"Noah\", \"Zoe\"],\n    \"income\": [70.0, None, 80.0],\n    \"plan\": [\"pro\", \"basic\", \"plus\"],\n    \"price\": [\"$25\", \"$15\", \"$30\"]\n})\ncleaner = Cleaner(\"price\", \"income\", \"plan\")\nc1 = cleaner.clean(month1)\nc2 = cleaner.clean(month2)\nprint(\"month 1 rows:\", len(c1), \"missing:\", int(c1.isna().sum().sum()), \"mean income:\", round(c1[\"income\"].mean(), 2))\nprint(\"month 2 rows:\", len(c2), \"missing:\", int(c2.isna().sum().sum()), \"mean income:\", round(c2[\"income\"].mean(), 2))\nprint(\"same cleaning choices reused\")",
      "tip": "Both months are cleaned by the same Cleaner object. Month 1 has 3 rows and mean income 55.0; month 2 has 3 rows and mean income 75.0. Both have 0 missing values.",
      "output": "month 1 rows: 3 missing: 0 mean income: 55.0\nmonth 2 rows: 3 missing: 0 mean income: 75.0\nsame cleaning choices reused"
    },
    "task": "Write class {{fn:Cleaner}} with {{fn:__init__}}(self, money_col, score_col, cat_col) storing the three column names and {{v:cat_fill}} = {{s:\"unknown\"}}. Write {{fn:clean}}(self, df): drop duplicates, clean the money column with str.replace for {{s:\"$\"}} and {{s:\",\"}} then {{fn:astype}}(float), fill score with its median, fill the category with self.cat_fill, return reset_index(drop=True). Set {{v:jan_ids}} = [{{s:\"j1\"}}, {{s:\"j2\"}}, {{s:\"j3\"}}, {{s:\"j1\"}}], {{v:jan_scores}} = [{{n:10.0}}, None, {{n:30.0}}, {{n:10.0}}], {{v:jan_tiers}} = [{{s:\"a\"}}, {{s:\"b\"}}, None, {{s:\"a\"}}], {{v:jan_fees}} = [{{s:\"$5\"}}, {{s:\"$7\"}}, {{s:\"$9\"}}, {{s:\"$5\"}}] and {{v:feb_ids}} = [{{s:\"f1\"}}, {{s:\"f2\"}}, {{s:\"f3\"}}], {{v:feb_scores}} = [{{n:40.0}}, None, {{n:60.0}}], {{v:feb_tiers}} = [{{s:\"a\"}}, None, {{s:\"b\"}}], {{v:feb_fees}} = [{{s:\"$4\"}}, {{s:\"$6\"}}, {{s:\"$8\"}}]. Make jan and feb tables. Set {{v:cleaner}} = Cleaner({{s:\"fee\"}}, {{s:\"score\"}}, {{s:\"tier\"}}), {{v:panels}} = cleaner.clean(jan) and {{v:boards}} = cleaner.clean(feb). Print jan rows, missing and mean score, feb rows, missing and mean score, then {{s:\"reused for feb\"}}. Output: {{out:jan rows: 3 missing: 0 mean score: 20.0\\nfeb rows: 3 missing: 0 mean score: 50.0\\nreused for feb}}",
    "expected": "jan rows: 3 missing: 0 mean score: 20.0\nfeb rows: 3 missing: 0 mean score: 50.0\nreused for feb",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*class\s+Cleaner)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*money_col\s*,\s*score_col\s*,\s*cat_col\s*\))(?=[\s\S]*self\.cat_fill\s*=\s*["']unknown["'])(?=[\s\S]*def\s+clean\s*\(\s*self\s*,\s*df\s*\))(?=[\s\S]*drop_duplicates\s*\(\s*\))(?=[\s\S]*str\.replace\s*\(\s*["']\$["'])(?=[\s\S]*astype\s*\(\s*float\s*\))(?=[\s\S]*self\.score_col.*fillna|fillna.*self\.score_col)(?=[\s\S]*self\.cat_col.*fillna|fillna.*self\.cat_col)(?=[\s\S]*reset_index\s*\(\s*drop\s*=\s*True\s*\))(?=[\s\S]*\bjan_ids\s*=\s*\[)(?=[\s\S]*\bfeb_ids\s*=\s*\[)(?=[\s\S]*Cleaner\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write the Cleaner class, apply it to jan and feb, and print rows, missing, mean score and the reuse line."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "outliers: find one with the quartile rule",
    "ref": {
      "title": "quartile outlier rule",
      "text": "The quartile rule finds far values. q1 is the 25th percentile and q3 is the 75th percentile.",
      "code": "q1 = df[\"price\"].quantile(0.25)\nq3 = df[\"price\"].quantile(0.75)\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\noutliers = df[(df[\"price\"] < low) | (df[\"price\"] > high)]",
      "line": "The quartile rule finds far values"
    },
    "lesson": {
      "lead": "Use the quartile rule to find an outlier. Compute q1, q3, IQR and the low and high bounds, then list the values outside the bounds.",
      "steps": [
        "Make a price column with six small values and one far value.",
        "Set q1 = df[\"price\"].quantile(0.25), q3 = df[\"price\"].quantile(0.75), iqr = q3 - q1, low = q1 - 1.5 * iqr, high = q3 + 1.5 * iqr.",
        "Find outliers below low or above high, print q1, q3, iqr, low, high, and the outlier values."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"price\": [10.0, 12.0, 13.0, 14.0, 15.0, 16.0, 100.0]})\nq1 = df[\"price\"].quantile(0.25)\nq3 = df[\"price\"].quantile(0.75)\niqr = q3 - q1\nlow = q1 - 1.5 * iqr\nhigh = q3 + 1.5 * iqr\noutliers = df[(df[\"price\"] < low) | (df[\"price\"] > high)]\nprint(\"q1:\", q1, \"q3:\", q3, \"iqr:\", iqr)\nprint(\"low:\", low, \"high:\", high)\nprint(\"outliers:\", outliers[\"price\"].tolist())",
      "tip": "q1 is 12.5, q3 is 15.5 and IQR is 3.0. The bounds are 8.0 and 20.0. Only 100.0 sits above 20.0, so it is the outlier. Finding it is not yet a reason to remove it.",
      "output": "q1: 12.5 q3: 15.5 iqr: 3.0\nlow: 8.0 high: 20.0\noutliers: [100.0]"
    },
    "task": "Set {{v:values}} = [{{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}, {{n:9.0}}, {{n:10.0}}, {{n:60.0}}] and make {{v:grids}} with column value. Compute {{v:q1}} = grids at value with {{fn:quantile}}({{n:0.25}}), {{v:q3}} = grids at value with quantile({{n:0.75}}), {{v:iqr}} = q3 - q1, {{v:frames}} = q1 - {{n:1.5}} * iqr and {{v:sheets}} = q3 + 1.5 * iqr. Find outliers below frames or above sheets. Print {{s:\"q1:\"}}, {{s:\"q3:\"}} and {{s:\"iqr:\"}}, then {{s:\"low:\"}} and {{s:\"high:\"}}, then {{s:\"outliers:\"}} with the outlier values. Output: {{out:q1: 6.5 q3: 9.5 iqr: 3.0\\nlow: 2.0 high: 14.0\\noutliers: [60.0]}}",
    "expected": "q1: 6.5 q3: 9.5 iqr: 3.0\nlow: 2.0 high: 14.0\noutliers: [60.0]",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bvalues\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*quantile\s*\(\s*0\.25\s*\))(?=[\s\S]*quantile\s*\(\s*0\.75\s*\))(?=[\s\S]*1\.5\s*\*\s*iqr)(?=[\s\S]*outlier)(?=[\s\S]*print\s*\()/,
      "message": "Compute the quartiles and IQR bounds, then print them and the outlier values."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "wash table, plan and checks",
    "intro": "Clean your own dirty table with a small plan class, checks and the quartile rule.",
    "task": "Make your own {{v:raw}} table with columns id, amount, tier and price. Set {{v:ids}} = [{{s:\"a1\"}}, {{s:\"a2\"}}, {{s:\"a3\"}}, {{s:\"a1\"}}, {{s:\"a4\"}}], {{v:amount}} = [{{n:10.0}}, None, {{n:20.0}}, {{n:10.0}}, {{n:30.0}}], {{v:tier}} = [{{s:\"x\"}}, {{s:\"y\"}}, None, {{s:\"x\"}}, {{s:\"z\"}}], {{v:price}} = [{{s:\"$2\"}}, {{s:\"$4\"}}, {{s:\"$5\"}}, {{s:\"$2\"}}, {{s:\"$6\"}}], {{v:expected_rows}} = {{n:4}} and {{v:fill_word}} = {{s:\"missing\"}}. Write class {{fn:CleanPlan}} that stores fill_word and price symbol {{s:\"$\"}}. Write {{fn:prepare}}(df, plan): copy, drop duplicates, clean price with the stored symbol, fill amount with its median, fill tier with the stored fill and return reset_index(drop=True). Set clean = prepare(raw, plan) and write {{fn:check}}(label, ok) printing pass or fail. Check {{s:\"row count:\"}} with len(clean) == expected_rows, {{s:\"no missing:\"}} with not clean.isna().any().any(), and {{s:\"columns:\"}} with list(clean.columns) == [{{s:\"id\"}}, {{s:\"amount\"}}, {{s:\"tier\"}}, {{s:\"price\"}}]. Count amount outliers with the quartile rule. Print {{s:\"rows:\"}} and {{s:\"outliers:\"}} after the checks. Output: {{out:row count: pass\\nno missing: pass\\ncolumns: pass\\nrows: 4\\noutliers: 0}}",
    "expected": "row count: pass\nno missing: pass\ncolumns: pass\nrows: 4\noutliers: 0",
    "require": {
      "re": /(?=[\s\S]*class\s+CleanPlan)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*fill_word\s*,\s*symbol\s*\))(?=[\s\S]*def\s+prepare\s*\(\s*df\s*,\s*plan\s*\))(?=[\s\S]*\bids\s*=\s*\[)(?=[\s\S]*\bamount\s*=\s*\[)(?=[\s\S]*\btier\s*=\s*\[)(?=[\s\S]*\bprice\s*=\s*\[)(?=[\s\S]*\bexpected_rows\s*=\s*\d+)(?=[\s\S]*\bfill_word\s*=\s*["'])(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*drop_duplicates\s*\(\s*\))(?=[\s\S]*plan\.symbol)(?=[\s\S]*median\s*\(\s*\))(?=[\s\S]*plan\.fill_word)(?=[\s\S]*reset_index\s*\(\s*drop\s*=\s*True\s*\))(?=[\s\S]*def\s+check\s*\()(?=[\s\S]*quantile\s*\(\s*0\.25\s*\))(?=[\s\S]*quantile\s*\(\s*0\.75\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Write CleanPlan and prepare with drop_duplicates, clean price, fillna and reset_index, then check and count outliers with both quartiles."
    },
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "outliers: keep it or cap it",
    "ref": {
      "title": "keep or cap an outlier",
      "text": "After you find an outlier, you have choices. Keep it if it is a real value; the mean stays pulled toward it.",
      "code": "kept_mean = df[\"price\"].mean()\ncapped = df[\"price\"].clip(upper=high)\nprint(\"keep mean:\", round(float(kept_mean), 2), \"cap mean:\", round(float(capped.mean()), 2))",
      "line": "After you find an outlier, you have choices"
    },
    "lesson": {
      "lead": "An outlier can be kept or capped. Keeping it is right when the value is real. Capping keeps the row but pulls the extreme value down to the upper bound. Compare the effect on the mean.",
      "steps": [
        "Start with price [10.0, 12.0, 13.0, 14.0, 15.0, 16.0, 100.0] and find high with the quartile rule.",
        "Print the mean when kept.",
        "Cap with df[\"price\"].clip(upper=high), print the cap value, the capped mean and the capped values."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"price\": [10.0, 12.0, 13.0, 14.0, 15.0, 16.0, 100.0]})\nq1 = df[\"price\"].quantile(0.25)\nq3 = df[\"price\"].quantile(0.75)\niqr = q3 - q1\nhigh = q3 + 1.5 * iqr\nkept_mean = df[\"price\"].mean()\ncapped = df[\"price\"].clip(upper=high)\nprint(\"keep mean:\", round(float(kept_mean), 2))\nprint(\"cap at:\", high, \"cap mean:\", round(float(capped.mean()), 2))\nprint(\"capped values:\", capped.tolist())",
      "tip": "The kept mean is 25.71 because 100.0 pulls it up. Capped at 20.0, the row stays with value 20.0 and the mean is 14.29. The row count does not change.",
      "output": "keep mean: 25.71\ncap at: 20.0 cap mean: 14.29\ncapped values: [10.0, 12.0, 13.0, 14.0, 15.0, 16.0, 20.0]"
    },
    "task": "Set {{v:values}} = [{{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}, {{n:9.0}}, {{n:10.0}}, {{n:60.0}}] and make {{v:plans}} with column value. Compute {{v:q1}}, {{v:q3}}, {{v:iqr}} = q3 - q1, and {{v:charts}} = q3 + {{n:1.5}} * iqr. Set {{v:kept_mean}} = plans at value with mean and {{v:capped}} = plans at value with {{fn:clip}}(upper=charts). Print {{s:\"keep mean:\"}} with kept_mean, {{s:\"cap at:\"}} with charts and {{s:\"cap mean:\"}} with rounded capped mean, then {{s:\"capped values:\"}} with capped values. Output: {{out:keep mean: 15.0\\ncap at: 14.0 cap mean: 8.43\\ncapped values: [5.0, 6.0, 7.0, 8.0, 9.0, 10.0, 14.0]}}",
    "expected": "keep mean: 15.0\ncap at: 14.0 cap mean: 8.43\ncapped values: [5.0, 6.0, 7.0, 8.0, 9.0, 10.0, 14.0]",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bvalues\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*quantile\s*\(\s*0\.25\s*\))(?=[\s\S]*quantile\s*\(\s*0\.75\s*\))(?=[\s\S]*1\.5\s*\*\s*iqr)(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*\.clip\s*\(\s*upper\s*=\s*charts\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Find the upper bound, compare the kept mean with the capped mean, and print the capped values."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "outliers: drop it",
    "ref": {
      "title": "drop an outlier",
      "text": "Another choice is to drop the outlier row. Keep only rows inside the low and high bounds.",
      "code": "clean = df[df[\"price\"] <= high]\nprint(\"rows before:\", len(df), \"rows after:\", len(clean))\nprint(\"drop mean:\", round(float(clean[\"price\"].mean()), 2))",
      "line": "Another choice is to drop the outlier row"
    },
    "lesson": {
      "lead": "Dropping is the third choice. Keep rows between the bounds, print the row counts before and after, and compare the mean without the outlier.",
      "steps": [
        "Start with price [10.0, 12.0, 13.0, 14.0, 15.0, 16.0, 100.0] and compute the quartile high bound.",
        "Set clean = df[df[\"price\"] <= high].",
        "Print rows before and after, print the mean without the outlier, and print the warning line."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"price\": [10.0, 12.0, 13.0, 14.0, 15.0, 16.0, 100.0]})\nq1 = df[\"price\"].quantile(0.25)\nq3 = df[\"price\"].quantile(0.75)\niqr = q3 - q1\nhigh = q3 + 1.5 * iqr\nclean = df[df[\"price\"] <= high]\nprint(\"rows before:\", len(df), \"rows after:\", len(clean))\nprint(\"drop mean:\", round(float(clean[\"price\"].mean()), 2))\nprint(\"drop loses a row\")",
      "tip": "Rows go from 7 to 6 and the mean falls from 25.71 to 13.33. The row is gone, so you must be sure it is not a real value you need.",
      "output": "rows before: 7 rows after: 6\ndrop mean: 13.33\ndrop loses a row"
    },
    "task": "Set {{v:values}} = [{{n:5.0}}, {{n:6.0}}, {{n:7.0}}, {{n:8.0}}, {{n:9.0}}, {{n:10.0}}, {{n:60.0}}] and make {{v:atlases}} with column value. Compute {{v:q1}}, {{v:q3}}, {{v:iqr}} = q3 - q1 and {{v:maps}} = q3 + {{n:1.5}} * iqr. Set {{v:clean}} = atlases rows where value is at most maps. Print {{s:\"rows before:\"}} and {{s:\"rows after:\"}} with the row counts, {{s:\"drop mean:\"}} with clean at value mean, then print {{s:\"drop loses a row\"}}. Output: {{out:rows before: 7 rows after: 6\\ndrop mean: 7.5\\ndrop loses a row}}",
    "expected": "rows before: 7 rows after: 6\ndrop mean: 7.5\ndrop loses a row",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bvalues\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*quantile\s*\(\s*0\.25\s*\))(?=[\s\S]*quantile\s*\(\s*0\.75\s*\))(?=[\s\S]*1\.5\s*\*\s*iqr)(?=[\s\S]*<=?\s*maps)(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Compute the upper bound, drop rows above it, and print the row counts and new mean."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "flat price model: the unprepared run",
    "ref": {
      "title": "unprepared flat model",
      "text": "Build the flat price model again on raw data to see the cost of skipping preparation. The raw table has a duplicate row, a missing age and one very large price.",
      "code": "u = raw.dropna().reset_index(drop=True)\nX = np.column_stack([u[\"size\"].to_numpy(float), u[\"age\"].to_numpy(float)])\ny = u[\"price\"].to_numpy(float)\nlr = 0.0001  # small step for unscaled columns\nprint(\"unprepared error:\", round(float(test_error), 2))",
      "line": "Build the flat price model again on raw data to see the cost of skipping preparation"
    },
    "lesson": {
      "lead": "Now build the flat price model again, first without preparation. Keep the duplicate and the huge price, do not scale the features, and use a small learning rate. Print the test error. It will show why preparation matters.",
      "steps": [
        "Make the raw flat table with 17 rows: the usual flats plus a duplicate, a missing age and a price of 900.",
        "Drop only rows with missing values, build X from size and age, y from price, and split with seed 7 and 75 percent for train.",
        "Fit 400 steps with lr = 0.0001 without scaling, and print raw rows, unprepared rows, weights, bias and unprepared error."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nraw = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0, 45.0, 64.0, 60.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0, 12.0, 6.0, np.nan],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0, 93.0, 900.0, 135.0]\n})\nprint(\"raw rows:\", len(raw))\nu = raw.dropna().reset_index(drop=True)\nX = np.column_stack([u[\"size\"].to_numpy(float), u[\"age\"].to_numpy(float)])\ny = u[\"price\"].to_numpy(float)\nrng = np.random.default_rng(7)\norder = rng.permutation(len(u))\nn_train = int(len(u) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\nw = np.zeros(2)\nb = 0.0\nlr = 0.0001\nfor _ in range(400):\n    preds = X[train_idx] @ w + b\n    miss = preds - y[train_idx]\n    w = w - lr * (2 / len(train_idx)) * (X[train_idx].T @ miss)\n    b = b - lr * 2 * miss.mean()\ntest_error = ((X[test_idx] @ w + b - y[test_idx]) ** 2).mean()\nprint(\"unprepared rows:\", len(u))\nprint(\"weights:\", np.round(w, 2), \"bias:\", round(float(b), 2))\nprint(\"unprepared error:\", round(float(test_error), 2))\nprint(\"no cleaning and no scaling\")",
      "tip": "That run has 16 rows and a test error of 4809.42. The duplicate and the 900 price distort the line, and the unscaled columns make the step tiny. This is the cost of no preparation.",
      "output": "raw rows: 17\nunprepared rows: 16\nweights: [ 3.77 -3.84] bias: -0.08\nunprepared error: 4809.42\nno cleaning and no scaling"
    },
    "task": "Set {{v:albums}} = [{{n:45.0}}, {{n:50.0}}, {{n:55.0}}, {{n:60.0}}, {{n:65.0}}, {{n:70.0}}, {{n:75.0}}, {{n:45.0}}, {{n:64.0}}, {{n:60.0}}, {{n:50.0}}, {{n:55.0}}, {{n:60.0}}], {{v:age}} = [{{n:12.0}}, {{n:10.0}}, {{n:8.0}}, {{n:6.0}}, {{n:4.0}}, {{n:2.0}}, {{n:11.0}}, {{n:12.0}}, {{n:6.0}}, np.nan, {{n:10.0}}, {{n:8.0}}, {{n:6.0}}] and {{v:price}} = [{{n:96.0}}, {{n:108.0}}, {{n:118.0}}, {{n:130.0}}, {{n:140.0}}, {{n:150.0}}, {{n:160.0}}, {{n:96.0}}, {{n:900.0}}, {{n:135.0}}, {{n:108.0}}, {{n:118.0}}, {{n:130.0}}]. Build raw from albums, age and price. Set {{v:u}} = {{fn:raw.dropna}}().{{fn:reset_index}}(drop=True). Build X from albums and age as float columns, y from price. Split with {{fn:np.random.default_rng}}({{n:7}}), {{v:order}} = {{fn:rng.permutation}}(len(u)) and {{v:n_train}} = {{fn:int}}(len(u) * {{n:0.75}}). Fit {{n:400}} steps with {{v:w}} = {{fn:np.zeros}}({{n:2}}), {{v:b}} = {{n:0.0}} and {{v:lr}} = {{n:0.0001}}. Compute test_error on test_idx. Print raw rows, unprepared rows, weights, bias, unprepared error, then {{s:\"no cleaning and no scaling\"}}. Output: {{out:raw rows: 13\\nunprepared rows: 12\\nweights: [  5.6  -12.91] bias: -0.27\\nunprepared error: 21681.44\\nno cleaning and no scaling}}",
    "expected": "raw rows: 13\nunprepared rows: 12\nweights: [  5.6  -12.91] bias: -0.27\nunprepared error: 21681.44\nno cleaning and no scaling",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\balbums\s*=\s*\[)(?=[\s\S]*\bage\s*=\s*\[)(?=[\s\S]*\bprice\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*dropna\s*\(\s*\)\.reset_index\s*\(\s*drop\s*=\s*True\s*\))(?=[\s\S]*np\.random\.default_rng\s*\(\s*7\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*int\s*\(\s*len\s*\(\s*u\s*\)\s*\*\s*0\.75\s*\))(?=[\s\S]*np\.zeros\s*\(\s*2\s*\))(?=[\s\S]*lr\s*=\s*0\.0001)(?=[\s\S]*for\s+_\s+in\s+range\s*\(\s*400\s*\))(?=[\s\S]*test_error)(?=[\s\S]*print\s*\()/,
      "message": "Drop missing rows only, fit the flat model unscaled with seed 7 and a small step, and print the error."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "flat price model: the prepared run",
    "ref": {
      "title": "prepared flat model",
      "text": "Prepare the same flat table before fitting. Remove the duplicate and the outlier, fill the missing age, scale size and age with train numbers, then fit the line and print the error.",
      "code": "my_dossiers = raw.drop_duplicates().copy()\nmy_dossiers[\"age\"] = my_dossiers[\"age\"].fillna(my_dossiers[\"age\"].median())\nmy_dossiers = my_dossiers[(my_dossiers[\"price\"] >= low) & (my_dossiers[\"price\"] <= high)].reset_index(drop=True)\nmean = X_train.mean(axis=0); spread = X_train.std(axis=0)\nprint(\"prepared error:\", round(float(test_error), 2))",
      "line": "Prepare the same flat table before fitting"
    },
    "lesson": {
      "lead": "Prepare the same flat table before fitting. Remove the duplicate and the outlier, fill the missing age, scale size and age with train numbers, then fit the line and print the error.",
      "steps": [
        "Use the raw flat table from lesson 33.",
        "Drop duplicates, fill missing age with its median, compute quartile bounds on price, and keep rows inside the bounds.",
        "Split with seed 7, scale with train mean and spread, fit 400 steps with lr = 0.1, and print prepared rows, bounds, weights, bias and prepared error."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nraw = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0, 45.0, 64.0, 60.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0, 12.0, 6.0, np.nan],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0, 93.0, 900.0, 135.0]\n})\nmy_charts = raw.drop_duplicates().copy()\nmy_charts[\"age\"] = my_charts[\"age\"].fillna(my_charts[\"age\"].median())\nq1 = my_charts[\"price\"].quantile(0.25)\nq3 = my_charts[\"price\"].quantile(0.75)\niqr = q3 - q1\nmy_plans = q1 - 1.5 * iqr\nmy_maps = q3 + 1.5 * iqr\nmy_charts = my_charts[(my_charts[\"price\"] >= my_plans) & (my_charts[\"price\"] <= my_maps)].reset_index(drop=True)\nX = np.column_stack([my_charts[\"size\"].to_numpy(float), my_charts[\"age\"].to_numpy(float)])\ny = my_charts[\"price\"].to_numpy(float)\nrng = np.random.default_rng(7)\norder = rng.permutation(len(my_charts))\nn_train = int(len(my_charts) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\nX_train, X_test = X[train_idx], X[test_idx]\ny_train, y_test = y[train_idx], y[test_idx]\nmean = X_train.mean(axis=0)\nspread = X_train.std(axis=0)\nX_train_s = (X_train - mean) / spread\nX_test_s = (X_test - mean) / spread\nmy_atlases = np.zeros(2)\nmy_albums = 0.0\nlr = 0.1\nfor _ in range(400):\n    preds = X_train_s @ my_atlases + my_albums\n    miss = preds - y_train\n    my_atlases = my_atlases - lr * (2 / len(y_train)) * (X_train_s.T @ miss)\n    my_albums = my_albums - lr * 2 * miss.mean()\ntest_preds = X_test_s @ my_atlases + my_albums\ntest_error = ((test_preds - y_test) ** 2).mean()\nprint(\"prepared rows:\", len(my_charts), \"bounds:\", round(float(my_plans), 2), round(float(my_maps), 2))\nprint(\"weights:\", np.round(my_atlases, 2), \"bias:\", round(float(my_albums), 2))\nprint(\"prepared error:\", round(float(test_error), 2))",
      "tip": "Prepared data has 15 rows. The outlier bounds are 71.44 and 205.94. The weights are [20.58, -6.78], the bias is 136.73, and the prepared error is 3.06.",
      "output": "prepared rows: 15 bounds: 71.44 205.94\nweights: [20.58 -6.78] bias: 136.73\nprepared error: 3.06"
    },
    "task": "Use raw flat table from task 33 with {{v:albums}} = [{{n:45.0}}, {{n:50.0}}, {{n:55.0}}, {{n:60.0}}, {{n:65.0}}, {{n:70.0}}, {{n:75.0}}, {{n:45.0}}, {{n:64.0}}, {{n:60.0}}, {{n:50.0}}, {{n:55.0}}, {{n:60.0}}], {{v:age}} = [{{n:12.0}}, {{n:10.0}}, {{n:8.0}}, {{n:6.0}}, {{n:4.0}}, {{n:2.0}}, {{n:11.0}}, {{n:12.0}}, {{n:6.0}}, np.nan, {{n:10.0}}, {{n:8.0}}, {{n:6.0}}] and {{v:price}} = [{{n:96.0}}, {{n:108.0}}, {{n:118.0}}, {{n:130.0}}, {{n:140.0}}, {{n:150.0}}, {{n:160.0}}, {{n:96.0}}, {{n:900.0}}, {{n:135.0}}, {{n:108.0}}, {{n:118.0}}, {{n:130.0}}]. Build raw. Set {{v:dossiers}} = {{fn:raw.drop_duplicates}}().{{fn:copy}}(), fill age with its median, compute {{v:q1}} and {{v:q3}} on price, {{v:iqr}} = q3 - q1, {{v:briefs}} = q1 - {{n:1.5}} * iqr and {{v:notes}} = q3 + 1.5 * iqr, and keep rows with price between briefs and notes, reset index. Build X from albums and age, y from price. Split with seed {{n:7}} and {{n:75}} percent. Scale X with train mean and spread. Fit {{n:400}} steps with {{v:lr}} = {{n:0.1}}. Print prepared rows and bounds, weights and bias, and prepared error. Output: {{out:prepared rows: 8 bounds: 70.0 198.0\\nweights: [20.67 -0.62] bias: 133.17\\nprepared error: 0.03}}",
    "expected": "prepared rows: 8 bounds: 70.0 198.0\nweights: [20.67 -0.62] bias: 133.17\nprepared error: 0.03",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\balbums\s*=\s*\[)(?=[\s\S]*\bage\s*=\s*\[)(?=[\s\S]*\bprice\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*drop_duplicates\s*\(\s*\)\.copy\s*\(\s*\))(?=[\s\S]*median\s*\(\s*\))(?=[\s\S]*quantile\s*\(\s*0\.25\s*\))(?=[\s\S]*quantile\s*\(\s*0\.75\s*\))(?=[\s\S]*1\.5\s*\*\s*iqr)(?=[\s\S]*np\.random\.default_rng\s*\(\s*7\s*\))(?=[\s\S]*int\s*\(\s*len\s*\(\s*dossiers\s*\)\s*\*\s*0\.75\s*\))(?=[\s\S]*X_train\.mean\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*X_train\.std\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*lr\s*=\s*0\.1)(?=[\s\S]*print\s*\()/,
      "message": "Clean and scale the flat table, fit with seed 7, and print the prepared rows, outlier bounds, weights, bias and error."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "compare prepared and unprepared error",
    "ref": {
      "title": "compare model errors",
      "text": "Use one helper that fits the flat price line and returns the test error. Call it on the unprepared rows with no scaling, and on the prepared rows with scaling.",
      "code": "u_error = flat_error(unprepared, False)\np_error = flat_error(prepared, True)\nprint(\"unprepared error:\", round(u_error, 2))\nprint(\"prepared error:\", round(p_error, 2))\nprint(\"prepared is lower:\", p_error < u_error)",
      "line": "Use one helper that fits the flat price line and returns the test error"
    },
    "lesson": {
      "lead": "Compare both runs side by side. Use a helper to fit and score, then print the unprepared error, the prepared error, and whether the prepared error is lower. Draw a bar chart of the two errors.",
      "steps": [
        "Make the raw table from lesson 33 and define flat_error(df, scale) that splits with seed 7 and fits 400 steps.",
        "Set unprepared = raw.dropna().reset_index(drop=True). Clean a copy for prepared: drop duplicates, fill age with median, remove outliers with the quartile rule, reset the index.",
        "Compute u_error = flat_error(unprepared, False) and p_error = flat_error(prepared, True). Print both, print prepared is lower, draw a bar chart, save it as prep-error.png, close it and print saved prep-error.png."
      ],
      "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\nraw = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0, 45.0, 64.0, 60.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0, 12.0, 6.0, np.nan],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0, 93.0, 900.0, 135.0]\n})\ndef flat_error(df, scale):\n    X = df[[\"size\", \"age\"]].to_numpy(float)\n    y = df[\"price\"].to_numpy(float)\n    rng = np.random.default_rng(7)\n    order = rng.permutation(len(df))\n    n_train = int(len(df) * 0.75)\n    train_idx = order[:n_train]\n    test_idx = order[n_train:]\n    if scale:\n        mean = X[train_idx].mean(axis=0)\n        spread = X[train_idx].std(axis=0)\n        X = (X - mean) / spread\n        lr = 0.1\n    else:\n        lr = 0.0001\n    my_memos = np.zeros(2)\n    my_cards = 0.0\n    for _ in range(400):\n        preds = X[train_idx] @ my_memos + my_cards\n        miss = preds - y[train_idx]\n        my_memos = my_memos - lr * (2 / len(train_idx)) * (X[train_idx].T @ miss)\n        my_cards = my_cards - lr * 2 * miss.mean()\n    return float(((X[test_idx] @ my_memos + my_cards - y[test_idx]) ** 2).mean())\n\nunprepared = raw.dropna().reset_index(drop=True)\nprepared = raw.drop_duplicates().copy()\nprepared[\"age\"] = prepared[\"age\"].fillna(prepared[\"age\"].median())\nq1 = prepared[\"price\"].quantile(0.25)\nq3 = prepared[\"price\"].quantile(0.75)\niqr = q3 - q1\nprepared = prepared[(prepared[\"price\"] >= q1 - 1.5 * iqr) & (prepared[\"price\"] <= q3 + 1.5 * iqr)].reset_index(drop=True)\nu_error = flat_error(unprepared, False)\np_error = flat_error(prepared, True)\nprint(\"unprepared error:\", round(u_error, 2))\nprint(\"prepared error:\", round(p_error, 2))\nprint(\"prepared is lower:\", p_error < u_error)\nplt.figure()\nplt.bar([0, 1], [u_error, p_error])\nplt.savefig(\"prep-error.png\")\nplt.close()\nprint(\"saved prep-error.png\")",
      "tip": "The unprepared error is 4809.42 and the prepared error is 3.06. Prepared is lower by a large amount. The chart saved as prep-error.png shows the prepared bar tiny beside the unprepared bar.",
      "output": "unprepared error: 4809.42\nprepared error: 3.06\nprepared is lower: True\nsaved prep-error.png"
    },
    "task": "Use the raw flat table from the lesson {{n:33}} task. Write: {{fn:flat_error}}(df, scale) as shown in the lesson: build X from size and age, y from price, split with seed {{n:7}} and {{n:75}} percent, scale with train mean and spread when scale is True and use {{v:lr}} = {{n:0.1}}, otherwise {{v:lr}} = {{n:0.0001}}, fit {{n:400}} steps, and return the test error. Set {{v:unprepared}} = {{fn:raw.dropna}}().{{fn:reset_index}}(drop=True). Set {{v:prepared}} = {{fn:raw.drop_duplicates}}().{{fn:copy}}(), fill age with median, remove price outliers with quartile bounds, reset the index. Set {{v:u_error}} = {{fn:flat_error}}(unprepared, False) and {{v:p_error}} = {{fn:flat_error}}(prepared, True). Print the result shown below. Output: {{out:unprepared error: 21681.44\\nprepared error: 0.03\\nprepared is lower: true\\nsaved prep-task-error.png}}",
    "expected": "unprepared error: 21681.44\nprepared error: 0.03\nprepared is lower: true\nsaved prep-task-error.png",
    "hint": "The prepared error is far lower than the unprepared error. Cleaning and scaling the data gives the line a fair chance to learn.",
    "require": {
      "re": /(?=[^]*def flat_error\(df, scale\):)(?=[^]*X = df\[\["size", "age"\]\]\.to_numpy\(float\))(?=[^]*y = df\["price"\]\.to_numpy\(float\))(?=[^]*np\.random\.default_rng\(7\))(?=[^]*unprepared = raw\.dropna\(\)\.reset_index\(drop=True\))(?=[^]*prepared = raw\.drop_duplicates\(\)\.copy\(\))(?=[^]*q1 = prepared\["price"\]\.quantile\(0\.25\))(?=[^]*q3 = prepared\["price"\]\.quantile\(0\.75\))(?=[^]*prepared = prepared\[\(prepared\["price"\] >= q1 - 1\.5 \* iqr\) & \(prepared\["price"\] <= q3 \+ 1\.5 \* iqr\)\]\.reset_index\(drop=True\))(?=[^]*u_error = flat_error\(unprepared, False\))(?=[^]*p_error = flat_error\(prepared, True\))(?=[^]*"unprepared error:", round\(u_error, 2\))(?=[^]*"prepared error:", round\(p_error, 2\))(?=[^]*"prepared is lower:", p_error < u_error)(?=[^]*plt\.bar\(\[0, 1\], \[u_error, p_error\]\))(?=[^]*savefig\("prep-task-error\.png"\))(?=[^]*"saved prep-task-error\.png")/,
      "message": "Write the flat_error helper, prepare both datasets, print both errors and which is lower, and save the bar chart."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "parcel fees, cleaned or raw",
    "intro": "Fit the same flat fee line on raw rows and on a cleaned table, then compare the errors.",
    "task": "Make raw with distance = [4.0, 6.0, 8.0, 10.0, 12.0, 5.0, 7.0, 9.0, 11.0, 13.0, 6.0, 4.0], parcels = [1.0, 2.0, 1.0, 3.0, 2.0, 1.0, 2.0, 3.0, 2.0, 4.0, None, 1.0] and fee = [14.0, 20.0, 22.0, 32.0, 34.0, 16.0, 23.0, 31.0, 36.0, 900.0, 20.0, 14.0]. Write {{fn:flat_error}}(df, scale) using distance and parcels as X and fee as y, seed 7, 75 percent train rows, 400 steps, {{v:lr}} = 0.1 when scaled and 0.0001 when not, scaling with the train mean and spread when scale is true; return the test error. Set unprepared = raw.{{fn:dropna}}().{{fn:reset_index}}(drop=True). Set prepared = raw.{{fn:drop_duplicates}}().{{fn:copy}}(), fill parcels with its median, remove fee outliers with the quartile rule and reset the index. Compute flat_error(unprepared, False) and flat_error(prepared, True). Print {{s:\"unprepared error:\"}}, {{s:\"prepared rows:\"}}, {{s:\"prepared error:\"}} and {{s:\"prepared is lower:\"}} with errors rounded to 2 places. Print exactly: {{out:unprepared error: 245461.37\\nprepared rows: 10\\nprepared error: 2.74\\nprepared is lower: True}}.",
    "expected": "unprepared error: 245461.37\nprepared rows: 10\nprepared error: 2.74\nprepared is lower: True",
    "require": {
      "re": /(?=[\s\S]*def\s+flat_error\s*\(\s*df,\s*scale\s*\):)(?=[\s\S]*np\.random\.default_rng\s*\(\s*7\s*\))(?=[\s\S]*quantile\s*\(\s*0\.25\s*\))(?=[\s\S]*quantile\s*\(\s*0\.75\s*\))(?=[\s\S]*mean\s*\(\s*axis=0\s*\))(?=[\s\S]*std\s*\(\s*axis=0\s*\))/,
      "message": "Write flat_error with seed 7, drop fee outliers with the quartile rule and scale with train mean and spread."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: look, then clean",
    "ref": {
      "title": "recap look and clean",
      "text": "Look at the table first: row count and missing counts.",
      "code": "print(\"before rows:\", len(raw), \"missing:\", int(raw.isna().sum().sum()))\nclean = raw.drop_duplicates().copy()\nprint(\"after rows:\", len(clean), \"missing:\", int(clean.isna().sum().sum()))",
      "line": "Look at the table first: row count and missing counts"
    },
    "lesson": {
      "lead": "Recap the first half of preparation. Look at the raw table, then clean it: remove duplicates, fill missing numbers and categories, and convert text prices. Print the before and after checks.",
      "steps": [
        "Make a raw table with a duplicate row, a missing sold number, a missing channel and text costs.",
        "Print rows and missing before.",
        "Drop duplicates, clean cost to float, fill sold with median, fill channel with unknown, reset index, and print rows, missing, and the table after."
      ],
      "code": "import pandas as pd\n\nraw = pd.DataFrame({\n    \"id\": [1, 2, 3, 2, 4],\n    \"sold\": [100.0, None, 150.0, None, 200.0],\n    \"channel\": [\"web\", \"shop\", None, \"shop\", \"web\"],\n    \"cost\": [\"$5\", \"$7\", \"$6\", \"$7\", \"$8\"]\n})\nprint(\"before rows:\", len(raw), \"missing:\", int(raw.isna().sum().sum()))\nclean = raw.drop_duplicates().copy()\nclean[\"cost\"] = clean[\"cost\"].str.replace(\"$\", \"\", regex=False).astype(float)\nclean[\"sold\"] = clean[\"sold\"].fillna(clean[\"sold\"].median())\nclean[\"channel\"] = clean[\"channel\"].fillna(\"unknown\")\nclean = clean.reset_index(drop=True)\nprint(\"after rows:\", len(clean), \"missing:\", int(clean.isna().sum().sum()))\nprint(clean.to_string(index=False))",
      "tip": "The raw table has 5 rows and 3 missing values. After cleaning, it has 4 rows and 0 missing values. The duplicate row 2 is gone, sold is filled with 150.0, channel has unknown, and cost is float.",
      "output": "before rows: 5 missing: 3\nafter rows: 4 missing: 0\n id  sold channel  cost\n  1 100.0     web   5.0\n  2 150.0    shop   7.0\n  3 150.0 unknown   6.0\n  4 200.0     web   8.0"
    },
    "task": "Make raw with {{v:ids}} = [{{n:1}}, {{n:2}}, {{n:3}}, {{n:2}}, {{n:4}}], {{v:qty}} = [{{n:10.0}}, None, {{n:20.0}}, None, {{n:30.0}}], {{v:source}} = [{{s:\"web\"}}, {{s:\"shop\"}}, None, {{s:\"shop\"}}, {{s:\"web\"}}] and {{v:fee}} = [{{s:\"$2\"}}, {{s:\"$4\"}}, {{s:\"$3\"}}, {{s:\"$4\"}}, {{s:\"$5\"}}]. Print {{s:\"before rows:\"}} with len(raw) and {{s:\"missing:\"}} with the total missing count. Remove duplicates, clean fee to float by removing {{s:\"$\"}}, fill qty with its median, fill source with {{s:\"unknown\"}}, reset index. Print {{s:\"after rows:\"}} with len(clean), {{s:\"missing:\"}} with the total missing count, then clean with {{fn:to_string}}(index=False). Output: {{out:before rows: 5 missing: 3\\nafter rows: 4 missing: 0\\n id  qty  source  fee\\n  1 10.0     web  2.0\\n  2 20.0    shop  4.0\\n  3 20.0 unknown  3.0\\n  4 30.0     web  5.0}}",
    "expected": "before rows: 5 missing: 3\nafter rows: 4 missing: 0\n id  qty  source  fee\n  1 10.0     web  2.0\n  2 20.0    shop  4.0\n  3 20.0 unknown  3.0\n  4 30.0     web  5.0",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*\bids\s*=\s*\[)(?=[\s\S]*\bqty\s*=\s*\[)(?=[\s\S]*\bsource\s*=\s*\[)(?=[\s\S]*\bfee\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*isna\s*\(\s*\)\.sum\s*\(\s*\)\.sum\s*\(\s*\))(?=[\s\S]*drop_duplicates\s*\(\s*\))(?=[\s\S]*str\.replace\s*\(\s*["']\$["'])(?=[\s\S]*astype\s*\(\s*float\s*\))(?=[\s\S]*median\s*\(\s*\))(?=[\s\S]*fillna\s*\(\s*["']unknown["']\s*\))(?=[\s\S]*reset_index\s*\(\s*drop\s*=\s*True\s*\))(?=[\s\S]*to_string\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Look at the raw counts, then clean duplicates, fee, qty and source, and print the after counts and table."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: encode and scale",
    "ref": {
      "title": "recap encode and scale",
      "text": "Recap the middle of preparation. Turn a text category into a number with map and check the mapping is complete.",
      "code": "df[\"plan_num\"] = df[\"plan\"].map(plan_map)\ndf[\"plan_basic\"] = (df[\"plan\"] == \"basic\").astype(int)\ndf[\"amount_minmax\"] = (x - x.min()) / (x.max() - x.min())\nz = (x - x.mean()) / x.std()",
      "line": "Recap the middle of preparation"
    },
    "lesson": {
      "lead": "Recap encoding and scaling. Map plan to numbers, add one-hot columns, and scale amount two ways: min-max to 0..1 and standard to mean 0, std 1.",
      "steps": [
        "Make a table with plan [basic, plus, pro, basic] and amount [1000, 2000, 3000, 4000].",
        "Map plan with plan_map and add plan_basic, plan_plus and plan_pro as 0/1 columns.",
        "Scale amount with min-max into amount_minmax and with (x - mean) / std into amount_z. Print the rounded table, mapping complete, the minmax range and the z mean and std."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\nmy_forms = pd.DataFrame({\n    \"plan\": [\"basic\", \"plus\", \"pro\", \"basic\"],\n    \"amount\": [1000.0, 2000.0, 3000.0, 4000.0]\n})\nplan_map = {\"basic\": 0, \"plus\": 1, \"pro\": 2}\nmy_forms[\"plan_num\"] = my_forms[\"plan\"].map(plan_map)\nmy_forms[\"plan_basic\"] = (my_forms[\"plan\"] == \"basic\").astype(int)\nmy_forms[\"plan_plus\"] = (my_forms[\"plan\"] == \"plus\").astype(int)\nmy_forms[\"plan_pro\"] = (my_forms[\"plan\"] == \"pro\").astype(int)\nx = np.array(my_forms[\"amount\"])\nsmallest = x.min()\nspan = x.max() - smallest\nmy_forms[\"amount_minmax\"] = (x - smallest) / span\nmean = x.mean()\nstd = x.std()\nz = (x - mean) / std\nmy_forms[\"amount_z\"] = z\nprint(my_forms.round(2).to_string(index=False))\nprint(\"mapping complete:\", set(my_forms[\"plan\"]).issubset(plan_map.keys()))\nprint(\"minmax range:\", round(float(my_forms[\"amount_minmax\"].min()), 2), round(float(my_forms[\"amount_minmax\"].max()), 2))\nprint(\"z mean and std:\", round(float(z.mean()), 2), round(float(z.std()), 2))",
      "tip": "Every plan maps and every row has one 1 across the three plan columns. amount_minmax runs 0.0 to 1.0. amount_z has mean 0.0 and std 1.0.",
      "output": " plan  amount  plan_num  plan_basic  plan_plus  plan_pro  amount_minmax  amount_z\nbasic  1000.0         0           1          0         0           0.00     -1.34\n plus  2000.0         1           0          1         0           0.33     -0.45\n  pro  3000.0         2           0          0         1           0.67      0.45\nbasic  4000.0         0           1          0         0           1.00      1.34\nmapping complete: True\nminmax range: 0.0 1.0\nz mean and std: 0.0 1.0"
    },
    "task": "Set {{v:tier}} = [{{s:\"small\"}}, {{s:\"medium\"}}, {{s:\"large\"}}, {{s:\"small\"}}] and {{v:values}} = [{{n:10.0}}, {{n:20.0}}, {{n:30.0}}, {{n:40.0}}]. Set {{v:tier_map}} = {{{s:\"small\"}}: {{n:0}}, {{s:\"medium\"}}: {{n:1}}, {{s:\"large\"}}: {{n:2}}}. Make {{v:cards}} from tier and value, map tier to tier_num, add tier_small, tier_medium, tier_large as 0/1 columns. Set {{v:x}} = {{fn:np.array}}(cards at value), {{v:smallest}} = x.min() and {{v:span}} = x.max() - smallest. Add value_minmax rounded to 2 places and value_z = (x - x.mean()) / x.std() rounded to 2 places. Print cards with {{fn:to_string}}(index=False), print {{s:\"mapping complete:\"}}, {{s:\"minmax range:\"}} and {{s:\"z mean and std:\"}}. Output: {{out:  tier  value  tier_num  tier_small  tier_medium  tier_large  value_minmax  value_z\\n small   10.0         0           1            0           0          0.00    -1.34\\nmedium   20.0         1           0            1           0          0.33    -0.45\\n large   30.0         2           0            0           1          0.67     0.45\\n small   40.0         0           1            0           0          1.00     1.34\\nmapping complete: True\\nminmax range: 0.0 1.0\\nz mean and std: 0.0 1.0}}",
    "expected": "  tier  value  tier_num  tier_small  tier_medium  tier_large  value_minmax  value_z\n small   10.0         0           1            0           0          0.00    -1.34\nmedium   20.0         1           0            1           0          0.33    -0.45\n large   30.0         2           0            0           1          0.67     0.45\n small   40.0         0           1            0           0          1.00     1.34\nmapping complete: True\nminmax range: 0.0 1.0\nz mean and std: 0.0 1.0",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\btier\s*=\s*\[)(?=[\s\S]*\bvalues\s*=\s*\[)(?=[\s\S]*\btier_map\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\.map\s*\(\s*tier_map\s*\))(?=[\s\S]*tier_)(?=[\s\S]*np\.array\s*\()(?=[\s\S]*\.min\s*\(\s*\))(?=[\s\S]*\.max\s*\(\s*\)\s*-\s*smallest)(?=[\s\S]*x\.mean\s*\(\s*\))(?=[\s\S]*x\.std\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Map tier, add three one-hot columns, scale value two ways, and print the rounded table and checks."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: split, fit, never leak the test rows",
    "ref": {
      "title": "recap split and fit",
      "text": "The final order is split, then fit the scaler on train rows only, apply the same scaler to test, then fit the model on train. Score the test rows at the end.",
      "code": "mean = X_train.mean(axis=0)\nspread = X_train.std(axis=0)\nX_train_s = (X_train - mean) / spread\nX_test_s = (X_test - mean) / spread\nprint(\"never leak the test rows\")",
      "line": "The final order is split, then fit the scaler on train rows only, apply the same scaler to…"
    },
    "lesson": {
      "lead": "Recap the end of the pipeline. Split the rows first, fit the scaler on train only, apply it to test, fit the line on train, and score test. Never use test rows in the scaler or the fit.",
      "steps": [
        "Make a small clean flat table with size and price.",
        "Split with np.random.default_rng(7), order = rng.permutation(len(df)), and 75 percent for train.",
        "Scale with train mean and spread, fit 400 gradient steps with lr = 0.1, compute the test error, print train and test row counts, the scaler numbers, the test error, and the no-leak line."
      ],
      "code": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"size\": [45.0, 50.0, 55.0, 60.0, 65.0, 70.0, 75.0, 80.0, 85.0, 90.0],\n    \"price\": [90.0, 102.0, 112.0, 125.0, 135.0, 148.0, 158.0, 170.0, 182.0, 192.0]\n})\nX = df[\"size\"].to_numpy(float).reshape(-1, 1)\ny = df[\"price\"].to_numpy(float)\nrng = np.random.default_rng(7)\norder = rng.permutation(len(df))\nn_train = int(len(df) * 0.75)\ntrain_idx = order[:n_train]\ntest_idx = order[n_train:]\nX_train, X_test = X[train_idx], X[test_idx]\ny_train, y_test = y[train_idx], y[test_idx]\nmean = X_train.mean(axis=0)\nspread = X_train.std(axis=0)\nX_train_s = (X_train - mean) / spread\nX_test_s = (X_test - mean) / spread\nmain_folios = np.zeros(1)\nmain_ledgers = 0.0\nlr = 0.1\nfor _ in range(400):\n    preds = X_train_s @ main_folios + main_ledgers\n    miss = preds - y_train\n    main_folios = main_folios - lr * (2 / len(y_train)) * (X_train_s.T @ miss)\n    main_ledgers = main_ledgers - lr * 2 * miss.mean()\ntest_preds = X_test_s @ main_folios + main_ledgers\ntest_error = ((test_preds - y_test) ** 2).mean()\nprint(\"train rows:\", len(train_idx), \"test rows:\", len(test_idx))\nprint(\"scaler fit on train only:\", round(float(mean[0]), 2), round(float(spread[0]), 2))\nprint(\"test error:\", round(float(test_error), 2))\nprint(\"never leak the test rows\")",
      "tip": "There are 7 train rows and 3 test rows. The scaler uses only the train mean and spread. The test error is printed at the end, and the final line reminds you: never leak the test rows.",
      "output": "train rows: 7 test rows: 3\nscaler fit on train only: 64.29 14.5\ntest error: 0.72\nnever leak the test rows"
    },
    "task": "Set {{v:forms}} = [{{n:48.0}}, {{n:52.0}}, {{n:56.0}}, {{n:60.0}}, {{n:64.0}}, {{n:68.0}}, {{n:72.0}}, {{n:76.0}}], {{v:age}} = [{{n:12.0}}, {{n:10.0}}, {{n:8.0}}, {{n:6.0}}, {{n:4.0}}, {{n:2.0}}, {{n:11.0}}, {{n:9.0}}] and {{v:price}} = [{{n:94.0}}, {{n:108.0}}, {{n:116.0}}, {{n:130.0}}, {{n:140.0}}, {{n:148.0}}, {{n:160.0}}, {{n:170.0}}]. Make a DataFrame with forms, age and price. Build X from forms and age as float columns and y from price. Split with seed {{n:7}} and {{n:75}} percent for train. Set {{v:mean}} = {{fn:X_train.mean}}(axis={{n:0}}), {{v:spread}} = {{fn:X_train.std}}(axis={{n:0}}), {{v:X_train_s}} = (X_train - mean) / spread and {{v:X_test_s}} = (X_test - mean) / spread. Fit {{n:400}} steps with {{v:lists}} = {{fn:np.zeros}}({{n:2}}), {{v:my_folios}} = {{n:0.0}} and {{v:lr}} = {{n:0.1}}. Compute test_error on test rows. Print train rows and test rows, scaler fit on train only with mean and spread, test error, then {{s:\"never leak the test rows\"}}. Output: {{out:train rows: 6 test rows: 2\\nscaler fit on train only: 64.0 9.52\\ntest error: 7.5\\nnever leak the test rows}}",
    "expected": "train rows: 6 test rows: 2\nscaler fit on train only: 64.0 9.52\ntest error: 7.5\nnever leak the test rows",
    "hint": "Use the named values and the requested cleaning or feature logic, then print the shown lines.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bforms\s*=\s*\[)(?=[\s\S]*\bage\s*=\s*\[)(?=[\s\S]*\bprice\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*np\.random\.default_rng\s*\(\s*7\s*\))(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*int\s*\(\s*len\s*\(\s*df\s*\)\s*\*\s*0\.75\s*\))(?=[\s\S]*X_train\.mean\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*X_train\.std\s*\(\s*axis\s*=\s*0\s*\))(?=[\s\S]*X_test_s\s*=\s*\(\s*X_test\s*-\s*mean\s*\)\s*\/\s*spread)(?=[\s\S]*np\.zeros\s*\(\s*2\s*\))(?=[\s\S]*lr\s*=\s*0\.1)(?=[\s\S]*test_error)(?=[\s\S]*print\s*\()/,
      "message": "Split first, scale with train numbers only, fit on train, print test error and the no-leak line."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "corner shop tidy-up",
    "intro": "Run the whole preparation pipeline on a fresh shop table and finish the unit.",
    "task": "Make raw with order = [1, 2, 3, 1, 4, 5], amount = [40.0, None, 60.0, 40.0, 50.0, 300.0], tier = [\"low\", \"mid\", None, \"low\", \"high\", \"mid\"] and fee = [\"$2\", \"$4\", \"$3\", \"$2\", \"$6\", \"$9\"]. Drop duplicates, turn fee into float, fill amount with its median and tier with {{s:\"unknown\"}}. Print {{s:\"rows:\"}} and {{s:\"missing:\"}}. Map tier (low:0, mid:1, high:2, unknown:3) into tier_num, add tier_low and tier_high 0/1 flags and print {{s:\"mapping complete:\"}} from a subset check. Remove amount outliers (quartile rule) and print {{s:\"outliers:\"}} and {{s:\"prepared rows:\"}}. Build X from fee and y from amount, split with seed 7 and 75 percent train, scale on train mean and spread, fit 400 steps at {{v:lr}} = 0.1 and get test error. Print {{s:\"train rows:\"}}, {{s:\"test rows:\"}}, {{s:\"scaler fit on train only:\"}} (mean and spread), {{s:\"test error:\"}} to 2 places, then {{s:\"unit 26 complete\"}}. Print exactly: {{out:rows: 5\\nmissing: 0\\nmapping complete: True\\noutliers: 1\\nprepared rows: 4\\ntrain rows: 3 test rows: 1\\nscaler fit on train only: 3.0 0.82\\ntest error: 584.03\\nunit 26 complete}}.",
    "expected": "rows: 5\nmissing: 0\nmapping complete: True\noutliers: 1\nprepared rows: 4\ntrain rows: 3 test rows: 1\nscaler fit on train only: 3.0 0.82\ntest error: 584.03\nunit 26 complete",
    "require": {
      "re": /(?=[\s\S]*drop_duplicates\s*\(\s*\))(?=[\s\S]*quantile\s*\(\s*0\.25\s*\))(?=[\s\S]*quantile\s*\(\s*0\.75\s*\))(?=[\s\S]*to_numpy\s*\(\s*float\s*\))(?=[\s\S]*mean\s*\(\s*axis=0\s*\))(?=[\s\S]*std\s*\(\s*axis=0\s*\))/,
      "message": "Clean, map and flag tier, remove outliers, split, scale on train, fit and print the checks."
    }
  }
];
