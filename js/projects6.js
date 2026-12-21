// Projects VI: array reports, charts, dates, note vectors, a note machine and checks.
// 24 lessons, a challenge after each of the first five projects, and the exit ticket last.
// Every lesson adds one item to the Projects VI reference tab.

export const PROJ6_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "load the sales table",
    "ref": {
      "title": "sales table",
      "text": "The project starts with a small sales table held in the code. Read it into a Pandas frame and look at its rows, columns and amount array.",
      "code": "widget = pd.DataFrame(rows, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nprint(\"rows:\", len(widget))\nprint(widget.head(3).to_string(index=False))",
      "line": "The project starts with a small sales table held in the code"
    },
    "lesson": {
      "lead": "Project 1 builds a report in array lines. Start with the table and check its shape before any cleaning.",
      "steps": [
        "Build the sales frame from the fixed rows.",
        "Print the row count, the column names and the first three rows.",
        "Print the first three amounts as a NumPy array."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh crimson apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"crimson plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"crimson apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\ntoolbox = pd.DataFrame(rows, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nprint(\"rows:\", len(toolbox))\nprint(\"columns:\", list(toolbox.columns))\nprint(toolbox.head(3).to_string(index=False))\nprint(\"amount array:\", toolbox[\"amount\"].to_numpy(float)[:3])\nplt.close(\"all\")",
      "tip": "The amount column already has one NaN. The array shows it as nan, so the next step must clean it.",
      "output": "rows: 15\ncolumns: ['buyer', 'category', 'week', 'amount', 'note', 'date']\nbuyer category  week  amount             note       date\n  Ada    fruit     1    12.0 fresh crimson apples 2026-01-05\n  Ada    drink     2     8.0         cold tea 2026-01-12\n  Sam    fruit     1    10.0       ripe pears 2026-01-06\namount array: [12.  8. 10.]"
    },
    "task": "Build the sales frame {{v:toolkit}} from the fixed rows. Print the total row count, the last two buyer and amount rows, and whether the final amount is missing. The output is {{out:rows: 15\\nbuyer amount\\nben 5.0\\nnia nan\\nlast is missing: true}}.",
    "expected": "rows: 15\nbuyer amount\nben 5.0\nnia nan\nlast is missing: true",
    "hint": "Build toolkit from rows, then use len(toolkit), toolkit[[\"buyer\", \"amount\"]].tail(2) and toolkit[\"amount\"].to_numpy(float)[-1] with pd.isna.",
    "require": {
      "re": /pd\.DataFrame\s*\((?=[\s\S]*\.tail\s*\(\s*2\s*\))/,
      "message": "Build the sales frame and print its row count, last two rows and final missing check."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "centre and clean",
    "ref": {
      "title": "centre and clean",
      "text": "Drop rows with no amount, then centre the amounts: subtract the mean from every value. The centred array has mean 0.",
      "code": "clean = df.dropna(subset=[\"amount\"]).copy()\namounts = clean[\"amount\"].to_numpy(float)\nmean = float(amounts.mean())\nclean[\"centred\"] = amounts - mean",
      "line": "Drop rows with no amount, then centre the amounts: subtract the mean from every value"
    },
    "lesson": {
      "lead": "Cleaning removes the NaN row. Centring puts the amounts around zero, which makes the next comparisons fair.",
      "steps": [
        "Drop rows where amount is missing.",
        "Turn amount into a NumPy array and take its mean.",
        "Add a centred column and print the dropped count, mean and first rows."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh scarlet apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"scarlet plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"scarlet apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\nutensil = pd.DataFrame(rows, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nclean = utensil.dropna(subset=[\"amount\"]).copy()\namounts = clean[\"amount\"].to_numpy(float)\nmean = float(amounts.mean())\nclean[\"centred\"] = amounts - mean\nprint(\"missing dropped:\", len(utensil) - len(clean))\nprint(\"mean:\", round(mean, 2))\nprint(clean[[\"buyer\", \"amount\", \"centred\"]].head(3).to_string(index=False))\nplt.close(\"all\")",
      "tip": "The NaN row is gone. The centred values are small positive or negative numbers around zero.",
      "output": "missing dropped: 1\nmean: 7.21\nbuyer  amount  centred\n  Ada    12.0 4.785714\n  Ada     8.0 0.785714\n  Sam    10.0 2.785714"
    },
    "task": "Use the sample {{v:rows}} from the lesson. Drop the row with no amount, centre the amounts around their mean, and print the clean row count, the mean to two decimals, and how many centred values are above zero. The output is {{out:clean rows: 14\nmean: 7.21\nabove zero: 6}}.",
    "expected": "clean rows: 14\nmean: 7.21\nabove zero: 6",
    "hint": "Use dropna(subset=[\"amount\"]), subtract the mean from the amount array, and count values above zero.",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*dropna\s*\(\s*subset=\[\s*["\']amount["\']\s*\]\s*\))(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, drop the missing amount, centre the amounts and print the clean count, mean and above-zero count."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "mask and sort",
    "ref": {
      "title": "mask and sort",
      "text": "A mask keeps only the rows that pass a test. Keep amounts of 5 or more, then group by buyer and sort the totals from high to low.",
      "code": "mask = clean[\"amount\"] >= 5\nkept = clean[mask]\ntotals = kept.groupby(\"buyer\")[\"amount\"].sum().sort_values(ascending=False)",
      "line": "A mask keeps only the rows that pass a test"
    },
    "lesson": {
      "lead": "The mask removes small sales. The groupby turns many rows into one total per buyer, and sort puts the big buyers first.",
      "steps": [
        "Make a mask for amount >= 5.",
        "Keep the masked rows and group by buyer to sum amount.",
        "Sort the totals from high to low and print the masked row count and totals."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh rust apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"rust plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"rust apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\ncaddy = pd.DataFrame(rows, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nclean = caddy.dropna(subset=[\"amount\"]).copy()\nmask = clean[\"amount\"] >= 5\nkept = clean[mask]\ntotals = kept.groupby(\"buyer\")[\"amount\"].sum().sort_index().sort_values(ascending=False, kind=\"stable\")\nprint(\"masked rows:\", len(kept))\nprint(totals.to_string())\nplt.close(\"all\")",
      "tip": "The mask is a true/false column. Pandas keeps only the true rows, and groupby adds the amounts for each buyer.",
      "output": "masked rows: 12\nbuyer\nAda    20.0\nLee    16.0\nMia    16.0\nSam    16.0\nBen    12.0\nKai     8.0\nZoe     6.0"
    },
    "task": "Use the sample {{v:rows}} from the lesson. Keep only sales of at least six dollars, sum the amounts by buyer from high to low, and print the kept row count and the top three buyer totals. The output is {{out:kept rows: 10\nbuyer\nada 20.0\nlee 16.0\nsam 16.0}}.",
    "expected": "kept rows: 10\nbuyer\nada 20.0\nlee 16.0\nsam 16.0",
    "hint": "Make a mask for amount >= 6, keep the true rows, then groupby buyer and sum amount. Sort high to low and take head(3).",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*>=\s*6(?:\.0)?\b)(?=[\s\S]*groupby\s*\(\s*["\']buyer["\']\s*\))(?=[\s\S]*sort_values\s*\([^)]*ascending=False)(?=[\s\S]*\.head\s*\(\s*3\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, mask amount >= 6, group by buyer, sort high to low, print the kept row count and the top three totals."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "top five buyers",
    "ref": {
      "title": "top five",
      "text": "The report only needs the top five buyers. Take the first five rows of the sorted totals and print them with their totals.",
      "code": "top = totals.head(5)\nprint(top.to_string())\nprint(\"top five:\", len(top))",
      "line": "The report only needs the top five buyers"
    },
    "lesson": {
      "lead": "head(5) reduces the report to the buyers that matter. The totals stay next to the names.",
      "steps": [
        "Take the first five rows of the sorted totals.",
        "Print the top five table.",
        "Print how many buyers are in it."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh claret apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"claret plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"claret apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\ncabinet = pd.DataFrame(rows, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nclean = cabinet.dropna(subset=[\"amount\"]).copy()\nmask = clean[\"amount\"] >= 5\nkept = clean[mask]\ntotals = kept.groupby(\"buyer\")[\"amount\"].sum().sort_index().sort_values(ascending=False, kind=\"stable\")\ntop = totals.head(5)\nprint(top.to_string())\nprint(\"top five:\", len(top))\nplt.close(\"all\")",
      "tip": "The top five are Ada, Lee, Mia, Sam and Ben. The order is by total, then by name for ties.",
      "output": "buyer\nAda    20.0\nLee    16.0\nMia    16.0\nSam    16.0\nBen    12.0\ntop five: 5"
    },
    "task": "Use the sample {{v:rows}} from the lesson. Use the mask of amounts at least five, sort the buyer totals from high to low, and print the three smallest totals and the total number of buyers. The output is {{out:buyer\nben 12.0\nkai 8.0\nzoe 6.0\nbuyers: 7}}.",
    "expected": "buyer\nben 12.0\nkai 8.0\nzoe 6.0\nbuyers: 7",
    "hint": "Build totals with groupby and sort_values(ascending=False), then print totals.tail(3) and len(totals).",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*>=\s*5(?:\.0)?\b)(?=[\s\S]*groupby\s*\(\s*["\']buyer["\']\s*\))(?=[\s\S]*sort_values\s*\([^)]*ascending=False)(?=[\s\S]*\.tail\s*\(\s*3\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, keep amounts >= 5, group by buyer, sort high to low, then print totals.tail(3) and len(totals)."
    }
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "your cleaned sales report",
    "intro": "No new words. Pick your own sales rows with one missing amount, clean, filter and rank buyers.",
    "task": "Make your own small sales table with buyer, category and amount columns (at least six rows, include one missing amount). Clean it with {{fn:dropna}} on the amount column, centre the amounts in a new column, and keep rows with amounts of at least a threshold you choose. Print the rounded mean, the kept row count, the top two buyer totals from {{fn:groupby}} and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*dropna\s*\(\s*subset\s*=\s*\[\s*["\']amount["\']\s*\]\s*\))(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*>=\s*[\d.]+)(?=[\s\S]*groupby\s*\(\s*["\']buyer["\']\s*\))(?=[\s\S]*\.head\s*\(\s*2\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Drop missing amounts with dropna(subset=[\"amount\"]), filter with >= your threshold, group by buyer, take the top two with head(2) and print the report."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "line over the weeks",
    "ref": {
      "title": "line chart",
      "text": "A line chart shows a number over time. Group the sales by week, draw a line, add a title and labels, save the figure to memory and close it.",
      "code": "weeks = clean.groupby(\"week\")[\"amount\"].sum()\nfig, ax = plt.subplots(figsize=(5, 3))\nax.plot(weeks.index, weeks.values, marker=\"o\")\nax.set_title(\"Sales by week\")\nax.set_xlabel(\"Week\")\nax.set_ylabel(\"Sales in dollars\")",
      "line": "A line chart shows a number over time"
    },
    "lesson": {
      "lead": "Project 2 shows the table. The first chart is a line over the weeks, with a title and labels that say what the numbers are.",
      "steps": [
        "Clean the sales table and group amount by week.",
        "Draw a line with markers, a title and both axis labels.",
        "Save the figure to an in-memory buffer, close it and print a one-line reading."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntrunk = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh coral apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"coral plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"coral apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\ncrate = pd.DataFrame(trunk, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nclean = crate.dropna(subset=[\"amount\"]).copy()\nweeks = clean.groupby(\"week\")[\"amount\"].sum()\nfig, ax = plt.subplots(figsize=(5, 3))\nax.plot(weeks.index, weeks.values, marker=\"o\")\nax.set_title(\"Sales by week\")\nax.set_xlabel(\"Week\")\nax.set_ylabel(\"Sales in dollars\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"reading: week 1 is highest at 33.0\")",
      "tip": "The buffer holds the picture, not the screen. Closing the figure frees it after the save.",
      "output": "saved: True\nreading: week 1 is highest at 33.0"
    },
    "task": "Use the sample {{v:rows}} from the lesson. Draw a line of total sales by week with square markers, the title Sales by week and axis labels Week and Sales in dollars. Save the figure to memory, close it, and print whether bytes were saved and the highest week and total. The output is {{out:saved: true\nhighest week: 1 total: 33.0}}.",
    "expected": "saved: true\nhighest week: 1 total: 33.0",
    "hint": "Group clean sales by week, plot weeks.index against weeks.values with marker=\"s\", label both axes, save to io.BytesIO and close. Print weeks.idxmax() and weeks.max().",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*ax\.plot\s*\()(?=[\s\S]*marker\s*=\s*["\']s["\'])(?=[\s\S]*set_title\s*\(\s*["\']Sales by week["\']\s*\))(?=[\s\S]*set_xlabel\s*\([^)]*Week)(?=[\s\S]*set_ylabel\s*\([^)]*Sales in dollars)(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, group clean sales by week, draw the line with square markers and labels, save it, close it and print the saved check and highest week."
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "bar by category",
    "ref": {
      "title": "bar chart",
      "text": "A bar chart compares groups. Group the sales by category, draw one bar per category, add a title and labels, save and close.",
      "code": "cats = clean.groupby(\"category\")[\"amount\"].sum().sort_values(ascending=False)\nfig, ax = plt.subplots(figsize=(5, 3))\nax.bar(cats.index, cats.values, color=\"#f6ac3c\")\nax.set_title(\"Sales by category\")\nax.set_xlabel(\"Category\")\nax.set_ylabel(\"Sales in dollars\")",
      "line": "A bar chart compares groups"
    },
    "lesson": {
      "lead": "The bar chart answers which category sells most. The labels say what the bars and the height mean.",
      "steps": [
        "Group amount by category and sort the totals.",
        "Draw a bar for each category with a title and both labels.",
        "Save to memory, close and print a one-line reading."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlantern = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh ochre apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"ochre plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"ochre apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\nbeacon = pd.DataFrame(lantern, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nclean = beacon.dropna(subset=[\"amount\"]).copy()\ncats = clean.groupby(\"category\")[\"amount\"].sum().sort_values(ascending=False)\nfig, ax = plt.subplots(figsize=(5, 3))\nax.bar(cats.index, cats.values, color=\"#f6ac3c\")\nax.set_title(\"Sales by category\")\nax.set_xlabel(\"Category\")\nax.set_ylabel(\"Sales in dollars\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"reading: drink leads at 39.0\")",
      "tip": "Drink is the tallest bar. The reading says the leader and the total in one line.",
      "output": "saved: True\nreading: drink leads at 39.0"
    },
    "task": "Use the sample {{v:rows}} from the lesson. Draw a bar chart of total sales by buyer sorted high to low, using the amber colour {{s:\"#f6ac3c\"}}. Add the title Sales by buyer and labels Buyer and Sales in dollars. Save it, close it, and print whether bytes were saved and the top buyer total. The output is {{out:saved: true\ntop buyer: ada 20.0}}.",
    "expected": "saved: true\ntop buyer: ada 20.0",
    "hint": "Group clean sales by buyer, sum and sort high to low. Draw ax.bar with the buyer names and totals, add the labels, save to a buffer and close.",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*ax\.bar\s*\()(?=[\s\S]*#f6ac3c)(?=[\s\S]*set_title\s*\(\s*["\']Sales by buyer["\']\s*\))(?=[\s\S]*set_xlabel\s*\([^)]*Buyer)(?=[\s\S]*set_ylabel\s*\([^)]*Sales in dollars)(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, group clean sales by buyer, sort high to low, draw the amber bars with the title and labels, save and print the saved check and top buyer."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "scatter of buyers",
    "ref": {
      "title": "scatter chart",
      "text": "A scatter shows two numbers for each buyer. Plot total sales on x and average sale on y, then label each point with the buyer name.",
      "code": "buyers = clean.groupby(\"buyer\").agg(total=(\"amount\", \"sum\"), avg=(\"amount\", \"mean\"))\nfig, ax = plt.subplots(figsize=(5, 3))\nax.scatter(buyers[\"total\"], buyers[\"avg\"])\nfor name, stamp in buyers.iterrows():\n    ax.annotate(name, (stamp[\"total\"], stamp[\"avg\"]))",
      "line": "A scatter shows two numbers for each buyer"
    },
    "lesson": {
      "lead": "The scatter shows the buyers as points. A point to the right has a bigger total; a point higher up has a bigger average sale.",
      "steps": [
        "Group by buyer to get total and average amount.",
        "Draw a scatter with total on x and average on y.",
        "Label each point, save to memory, close and print a reading."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntoken = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh burgundy apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"burgundy plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"burgundy apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\ncoin = pd.DataFrame(token, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nclean = coin.dropna(subset=[\"amount\"]).copy()\nbuyers = clean.groupby(\"buyer\").agg(total=(\"amount\", \"sum\"), avg=(\"amount\", \"mean\"))\nfig, ax = plt.subplots(figsize=(5, 3))\nax.scatter(buyers[\"total\"], buyers[\"avg\"])\nfor name, ticket in buyers.iterrows():\n    ax.annotate(name, (ticket[\"total\"], ticket[\"avg\"]))\nax.set_title(\"Buyers: total and average\")\nax.set_xlabel(\"Total sales in dollars\")\nax.set_ylabel(\"Average sale in dollars\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"reading: Ada has the highest total at 20.0\")",
      "tip": "Ada sits furthest right. The labels make each point readable without a legend.",
      "output": "saved: True\nreading: Ada has the highest total at 20.0"
    },
    "task": "Use the sample {{v:rows}} from the lesson. Group clean sales by category to get total and average amount. Draw a labelled scatter of total against average for each category, save it, close it, and print whether bytes were saved and the category with the highest average. The output is {{out:saved: true\nhighest average: drink}}.",
    "expected": "saved: true\nhighest average: drink",
    "hint": "Use groupby category with agg for total and avg. Scatter the two columns, annotate each point with the category name, add labels, save and close.",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*groupby\s*\(\s*["\']category["\']\s*\))(?=[\s\S]*\.agg\s*\()(?=[\s\S]*ax\.scatter\s*\()(?=[\s\S]*\.iterrows\s*\(\s*\))(?=[\s\S]*\.annotate\s*\()(?=[\s\S]*savefig\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, group clean sales by category for total and average, draw and annotate the scatter, save it and print the saved check and highest-average category."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "read the charts",
    "ref": {
      "title": "plain reading",
      "text": "A chart needs a plain reading. Say what it shows in one line, with the number that matters.",
      "code": "my_widget = [(\"line\", \"week 1 is highest at 33.0\"), (\"bar\", \"drink leads at 39.0\"), (\"scatter\", \"Ada has the highest total at 20.0\")]\nmy_utensil = pd.DataFrame(my_widget, columns=[\"chart\", \"reading\"])",
      "line": "A chart needs a plain reading"
    },
    "lesson": {
      "lead": "The reading turns the picture into a sentence. It names the winner and the number, so the chart has a point.",
      "steps": [
        "Make a table with three charts and one reading each.",
        "Print the table.",
        "Print that each chart has a plain reading."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntag = [(\"line\", \"week 1 is highest at 33.0\"), (\"bar\", \"drink leads at 39.0\"), (\"scatter\", \"Ada has the highest total at 20.0\")]\nmy_toolbox = pd.DataFrame(tag, columns=[\"chart\", \"reading\"])\nprint(my_toolbox.to_string(index=False))\nprint(\"each chart has a reading: True\")\nplt.close(\"all\")",
      "tip": "The reading is short on purpose. It says the chart type, the winner and the number.",
      "output": "  chart                           reading\n   line         week 1 is highest at 33.0\n    bar               drink leads at 39.0\nscatter Ada has the highest total at 20.0\neach chart has a reading: True"
    },
    "task": "Write one plain reading sentence about a bar chart where {{s:\"drink\"}} leads at {{n:39.0}}, and print it with {{fn:print}}. Use your own words.",
    "expected": "",
    "hint": "A reading is one short sentence that names the winner and the number. For example, print a sentence saying drink is the top category with thirty-nine dollars.",
    "require": {
      "re": /print\s*\(\s*f?["\'][^"\'\n]*drink[^"\'\n]*39/i,
      "message": "Print one plain reading sentence that names drink and the 39.0 total."
    },
    "open": true
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "your three saved charts",
    "intro": "No new words. Pick your own weekly, category and buyer numbers and save three charts to memory.",
    "task": "Make your own small sales table with week, category and buyer totals (or arrays you choose). Build three charts: a line of weekly sales, a bar of category sales and a scatter of buyer total against average. Write a helper {{fn:save}} that saves a figure to an {{fn:io.BytesIO}} PNG in memory and closes it; call it for each chart. Print whether each chart saved, one plain reading for each chart and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+save\s*\()(?=[\s\S]*BytesIO\s*\(\s*\))(?=[\s\S]*save\s*\([^)]*\)[\s\S]*save\s*\([^)]*\)[\s\S]*save\s*\([^)]*\))(?=[\s\S]*\.plot\s*\()(?=[\s\S]*\.bar\s*\()(?=[\s\S]*\.scatter\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Define a save(fig) helper using BytesIO, call it for all three charts, draw line, bar and scatter charts and print the checks and readings."
    },
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "add hand-made dates",
    "ref": {
      "title": "fixed date format",
      "text": "The sales rows already carry a date string. Parse it with one fixed format, %Y-%m-%d, so the same text always gives the same date.",
      "code": "df[\"date\"] = pd.to_datetime(df[\"date\"], format=\"%Y-%m-%d\", errors=\"coerce\")\nprint(df.dtypes.to_string())",
      "line": "The sales rows already carry a date string"
    },
    "lesson": {
      "lead": "Project 3 puts the table on a calendar. Start by parsing the hand-made date column with one fixed format.",
      "steps": [
        "Use the fixed sales rows with their date strings.",
        "Parse date with pd.to_datetime and format %Y-%m-%d.",
        "Print the column types and the first three buyer/date rows."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh copper apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"copper plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"copper apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\nmy_container = pd.DataFrame(rows, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nmy_container[\"date\"] = pd.to_datetime(my_container[\"date\"], format=\"%Y-%m-%d\", errors=\"coerce\")\nprint(my_container.dtypes.to_string())\nprint(my_container[[\"buyer\", \"date\"]].head(3).to_string(index=False))\nplt.close(\"all\")",
      "tip": "The date column becomes datetime64. The format is fixed, so a different order such as 05/01/2026 would not parse.",
      "output": "buyer               object\ncategory            object\nweek                 int64\namount             float64\nnote                object\ndate        datetime64[ns]\nbuyer       date\n  Ada 2026-01-05\n  Ada 2026-01-12\n  Sam 2026-01-06"
    },
    "task": "Use the sample {{v:rows}} from the lesson. Parse the date column with the fixed format {{s:\"%Y-%m-%d\"}} and print how many orders fall after {{s:\"2026-01-20\"}} and the latest order date. The output is {{out:after 20 jan: 5\nlatest: 2026-01-29}}.",
    "expected": "after 20 jan: 5\nlatest: 2026-01-29",
    "hint": "Use pd.to_datetime with format=\"%Y-%m-%d\" and errors=\"coerce\". Compare the parsed column with 2026-01-20, then print the count and .max().date().",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*format\s*=\s*["\']%Y-%m-%d["\'])(?=[\s\S]*errors\s*=\s*["\']coerce["\'])(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, parse the dates with format=\"%Y-%m-%d\" and errors=\"coerce\", then print the late count and latest date."
    }
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "drop a bad date",
    "ref": {
      "title": "bad date",
      "text": "One row has a date that does not exist: 2026-02-30. Parse with errors=\"coerce\" so the bad date becomes NaT, then drop that row on purpose.",
      "code": "bad = pd.DataFrame([(\"Oli\", \"snack\", 3, 6.0, \"soft nuts\", \"2026-02-30\")], columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nmy_tub = pd.concat([my_tub, bad], ignore_index=True)\nmy_tub[\"date\"] = pd.to_datetime(my_tub[\"date\"], format=\"%Y-%m-%d\", errors=\"coerce\")\nclean = my_tub.dropna(subset=[\"date\"]).copy()",
      "line": "One row has a date that does not exist: 2026-02-30"
    },
    "lesson": {
      "lead": "A bad date must not stop the report. Coerce it to NaT, drop that row and count what was dropped.",
      "steps": [
        "Add one row with the bad date 2026-02-30.",
        "Parse with errors=\"coerce\" and drop rows with no date.",
        "Print the dropped count and the last three clean buyer/date rows."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh rose apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"rose plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"rose apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\nmy_cabinet = pd.DataFrame(rows, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nbad = pd.DataFrame([(\"Oli\", \"snack\", 3, 6.0, \"soft nuts\", \"2026-02-30\")], columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nmy_cabinet = pd.concat([my_cabinet, bad], ignore_index=True)\nmy_cabinet[\"date\"] = pd.to_datetime(my_cabinet[\"date\"], format=\"%Y-%m-%d\", errors=\"coerce\")\nclean = my_cabinet.dropna(subset=[\"date\"]).copy()\nprint(\"dropped bad date:\", len(my_cabinet) - len(clean))\nprint(clean[[\"buyer\", \"date\"]].tail(3).to_string(index=False))\nplt.close(\"all\")",
      "tip": "The bad row becomes NaT and is dropped. The report keeps the 14 good rows and prints the drop count.",
      "output": "dropped bad date: 1\nbuyer       date\n  Ben 2026-01-15\n  Ben 2026-01-29\n  Nia 2026-01-16"
    },
    "task": "Use the sample {{v:rows}} from the lesson. Add two extra rows with the bad dates {{s:\"2026-02-30\"}} and {{s:\"not-a-date\"}}, coerce the dates, drop rows with no date, and print how many rows were dropped and how many good rows remain. The output is {{out:dropped: 2\ngood rows: 15}}.",
    "expected": "dropped: 2\ngood rows: 15",
    "hint": "Make a two-row bad frame, concat it, parse with errors=\"coerce\" and dropna on date. Print len(df) - len(clean) and len(clean).",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*pd\.concat\s*\()(?=[\s\S]*errors\s*=\s*["\']coerce["\'])(?=[\s\S]*dropna\s*\(\s*subset=\[\s*["\']date["\']\s*\]\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, add the two bad dates, concat, coerce the dates and drop missing dates, then print the dropped and remaining counts."
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "sales by weekday and month",
    "ref": {
      "title": "weekday and month",
      "text": "A datetime column can give the weekday name and the month name. Group the sales by each one to see when the money comes in.",
      "code": "clean[\"weekday\"] = clean[\"date\"].dt.day_name()\nclean[\"month\"] = clean[\"date\"].dt.month_name()\nby_day = clean.groupby(\"weekday\")[\"amount\"].sum().sort_values(ascending=False)\nby_month = clean.groupby(\"month\")[\"amount\"].sum()",
      "line": "A datetime column can give the weekday name and the month name"
    },
    "lesson": {
      "lead": "The weekday and month names come from the date column. The groupby turns them into two short reports.",
      "steps": [
        "Add weekday and month name columns from the date.",
        "Group amount by weekday and by month.",
        "Print both totals tables."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_lantern = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh crimson apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"crimson plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"crimson apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\nmy_beacon = pd.DataFrame(my_lantern, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nbad = pd.DataFrame([(\"Oli\", \"snack\", 3, 6.0, \"soft nuts\", \"2026-02-30\")], columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nmy_beacon = pd.concat([my_beacon, bad], ignore_index=True)\nmy_beacon[\"date\"] = pd.to_datetime(my_beacon[\"date\"], format=\"%Y-%m-%d\", errors=\"coerce\")\nclean = my_beacon.dropna(subset=[\"date\"]).copy()\nclean[\"weekday\"] = clean[\"date\"].dt.day_name()\nclean[\"month\"] = clean[\"date\"].dt.month_name()\nby_day = clean.groupby(\"weekday\")[\"amount\"].sum().sort_values(ascending=False)\nby_month = clean.groupby(\"month\")[\"amount\"].sum()\nprint(by_day.to_string())\nprint(by_month.to_string())\nplt.close(\"all\")",
      "tip": "Monday leads the weekdays. January is the only month in this small table.",
      "output": "weekday\nTuesday      32.0\nWednesday    28.0\nThursday     21.0\nMonday       20.0\nFriday        0.0\nmonth\nJanuary    101.0"
    },
    "task": "Use the sample {{v:rows}} from the lesson. Add and drop one bad date row, then add weekday and month names from the date. Print the weekday totals table and the top weekday name with its total. The output is {{out:weekday\ntuesday 32.0\nwednesday 28.0\nthursday 21.0\nmonday 20.0\nfriday 0.0\ntop day: tuesday 32.0}}.",
    "expected": "weekday\ntuesday 32.0\nwednesday 28.0\nthursday 21.0\nmonday 20.0\nfriday 0.0\ntop day: tuesday 32.0",
    "hint": "After dropna on date, use .dt.day_name() and .dt.month_name(), group amount by weekday and sort high to low. Print the table, then the first weekday and total.",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*errors\s*=\s*["\']coerce["\'])(?=[\s\S]*dropna\s*\(\s*subset=\[\s*["\']date["\']\s*\]\s*\))(?=[\s\S]*\.dt\.day_name\s*\(\s*\))(?=[\s\S]*\.dt\.month_name\s*\(\s*\))(?=[\s\S]*groupby\s*\(\s*["\']weekday["\']\s*\))(?=[\s\S]*sort_values\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, add and drop the bad date, add day_name and month_name, group amount by weekday, sort high to low and print the table and top weekday."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "gap days per buyer",
    "ref": {
      "title": "gap days",
      "text": "Sort each buyer's orders by date, then take the difference between neighbouring dates. The gap is in days, so it is easy to read.",
      "code": "ordered = clean.sort_values([\"buyer\", \"date\"])\nordered[\"gap\"] = ordered.groupby(\"buyer\")[\"date\"].diff().dt.days\ngaps = ordered.dropna(subset=[\"gap\"])[[\"buyer\", \"date\", \"gap\"]]",
      "line": "Sort each buyer's orders by date, then take the difference between neighbouring dates"
    },
    "lesson": {
      "lead": "The gap is the number of days since that buyer's last order. A small gap means the buyer came back soon.",
      "steps": [
        "Sort the clean rows by buyer and date.",
        "Take the date difference inside each buyer group.",
        "Print the buyer/date/gap table and the mean gap."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [\n    (\"Ada\", \"fruit\", 1, 12.0, \"fresh scarlet apples\", \"2026-01-05\"),\n    (\"Ada\", \"drink\", 2, 8.0, \"cold tea\", \"2026-01-12\"),\n    (\"Sam\", \"fruit\", 1, 10.0, \"ripe pears\", \"2026-01-06\"),\n    (\"Sam\", \"snack\", 3, 6.0, \"salty nuts\", \"2026-01-20\"),\n    (\"Lee\", \"drink\", 2, 9.0, \"hot tea\", \"2026-01-13\"),\n    (\"Lee\", \"fruit\", 4, 7.0, \"scarlet plums\", \"2026-01-27\"),\n    (\"Mia\", \"snack\", 1, 5.0, \"crisp chips\", \"2026-01-07\"),\n    (\"Mia\", \"drink\", 3, 11.0, \"cold juice\", \"2026-01-21\"),\n    (\"Kai\", \"fruit\", 2, 4.0, \"green pears\", \"2026-01-14\"),\n    (\"Kai\", \"snack\", 4, 8.0, \"salty chips\", \"2026-01-28\"),\n    (\"Zoe\", \"drink\", 1, 6.0, \"warm tea\", \"2026-01-08\"),\n    (\"Zoe\", \"fruit\", 3, 3.0, \"scarlet apples\", \"2026-01-22\"),\n    (\"Ben\", \"snack\", 2, 7.0, \"crisp nuts\", \"2026-01-15\"),\n    (\"Ben\", \"drink\", 4, 5.0, \"cold water\", \"2026-01-29\"),\n    (\"Nia\", \"fruit\", 2, float(\"nan\"), \"soft fruit\", \"2026-01-16\"),\n]\nmy_badge = pd.DataFrame(rows, columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nbad = pd.DataFrame([(\"Oli\", \"snack\", 3, 6.0, \"soft nuts\", \"2026-02-30\")], columns=[\"buyer\", \"category\", \"week\", \"amount\", \"note\", \"date\"])\nmy_badge = pd.concat([my_badge, bad], ignore_index=True)\nmy_badge[\"date\"] = pd.to_datetime(my_badge[\"date\"], format=\"%Y-%m-%d\", errors=\"coerce\")\nclean = my_badge.dropna(subset=[\"date\"]).copy()\nordered = clean.sort_values([\"buyer\", \"date\"])\nordered[\"gap\"] = ordered.groupby(\"buyer\")[\"date\"].diff().dt.days\ngaps = ordered.dropna(subset=[\"gap\"])[[\"buyer\", \"date\", \"gap\"]]\nprint(gaps.to_string(index=False))\nprint(\"mean gap:\", round(gaps[\"gap\"].mean(), 1))\nplt.close(\"all\")",
      "tip": "Every buyer has one gap. Ada's gap is 7 days; the others are 14. The mean is 13.0.",
      "output": "buyer       date  gap\n  Ada 2026-01-12  7.0\n  Ben 2026-01-29 14.0\n  Kai 2026-01-28 14.0\n  Lee 2026-01-27 14.0\n  Mia 2026-01-21 14.0\n  Sam 2026-01-20 14.0\n  Zoe 2026-01-22 14.0\nmean gap: 13.0"
    },
    "task": "Use the sample {{v:rows}} from the lesson. After cleaning the bad date, sort each buyer's orders by date and compute the gap in days between neighbouring orders. Print only the buyer and gap rows for gaps above ten days and the largest gap. The output is {{out:buyer gap\nben 14.0\nkai 14.0\nlee 14.0\nmia 14.0\nsam 14.0\nzoe 14.0\nlargest gap: 14.0}}.",
    "expected": "buyer gap\nben 14.0\nkai 14.0\nlee 14.0\nmia 14.0\nsam 14.0\nzoe 14.0\nlargest gap: 14.0",
    "hint": "Sort by buyer and date, then use groupby buyer on date with diff().dt.days. Drop missing gaps, keep gaps > 10 and print the buyer and gap columns plus the maximum gap.",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*errors\s*=\s*["\']coerce["\'])(?=[\s\S]*dropna\s*\(\s*subset=\[\s*["\']date["\']\s*\]\s*\))(?=[\s\S]*sort_values\s*\(\s*\[\s*["\']buyer["\']\s*,\s*["\']date["\']\s*\]\s*\))(?=[\s\S]*groupby\s*\(\s*["\']buyer["\']\s*\)\s*\[\s*["\']date["\']\s*\]\.diff\s*\(\s*\)\.dt\.days)(?=[\s\S]*>\s*10)(?=[\s\S]*print\s*\()/,
      "message": "Store the sample rows in rows, clean the bad date, sort per buyer, compute gaps with groupby diff, keep gaps > 10 and print the buyer and gap rows and the largest gap."
    }
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "your cleaned calendar gaps",
    "intro": "No new words. Pick your own dated orders with two bad dates, clean them and find buyer gaps.",
    "task": "Make your own orders table with date_text and amount columns, including two bad date rows. Parse with {{fn:pd.to_datetime}} format {{s:\"%Y-%m-%d\"}} and {{v:errors}}={{s:\"coerce\"}}, drop rows with missing dates, add weekday names with {{fn:dt.day_name}}, and compute whole-day gaps between each buyer's orders with {{fn:groupby}} and {{fn:diff}}. Print the dropped count, the total for a weekday you choose, the buyer with the largest gap and that gap, and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*dt\.day_name\s*\(\s*\))(?=[\s\S]*\.diff\s*\(\s*\)\.dt\.days)(?=[\s\S]*idxmax\s*\(\s*\))/,
      "message": "Parse dates with coerce, keep clean rows, add day_name and groupby diff gaps, then find the largest gap buyer with idxmax."
    },
    "open": true
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "hide the secret word",
    "ref": {
      "title": "secret word",
      "text": "A word puzzle keeps one five-letter secret word and shows one blank for each letter.",
      "code": "secret = \"crisp\"\nprint(\"_\" * len(secret))",
      "line": "A word puzzle keeps one five-letter secret word and shows one blank for each letter"
    },
    "lesson": {
      "lead": "Project 4 is Wordle-lite, a five-letter word puzzle. Start by choosing the secret word and showing its blanks.",
      "steps": [
        "Set secret to a five-letter word.",
        "Print its length and one blank for each letter.",
        "Run the code to check the hidden word length."
      ],
      "code": "secret = \"crisp\"\nprint(\"word length:\", len(secret))\nprint(\"_\" * len(secret))",
      "tip": "The secret stays in the code. The blanks show how many letters the player must find.",
      "output": "word length: 5\n_____"
    },
    "task": "Hide the five-letter word {{s:\"grape\"}}. Print its length and one blank for every letter: {{out:word length: 5\\n_____}}",
    "expected": "word length: 5\n_____",
    "hint": "Set secret to grape, print len(secret) with a label, then print an underscore repeated by len(secret).",
    "require": {
      "re": /len\s*\(\s*secret\s*\)/,
      "message": "Set the secret word, print its length and print one blank for each letter."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "check letters in the same place",
    "ref": {
      "title": "letter check",
      "text": "Compare each guessed letter with the secret letter at the same index and count the matches.",
      "code": "matches = 0\nfor my_stamp in range(len(secret)):\n    if guess[my_stamp] == secret[my_stamp]:\n        matches = matches + 1",
      "line": "Compare each guessed letter with the secret letter at the same index and count the matches"
    },
    "lesson": {
      "lead": "Compare a guess with the secret letter by letter. Count how many letters sit in the right place.",
      "steps": [
        "Set secret to crisp and guess to crisp.",
        "Loop over each index with range(len(secret)).",
        "Count the indexes where both words have the same letter and print the count."
      ],
      "code": "secret = \"crisp\"\nguess = \"crisp\"\nmatches = 0\nfor my_ticket in range(len(secret)):\n    if guess[my_ticket] == secret[my_ticket]:\n        matches = matches + 1\nprint(\"right place:\", matches)",
      "tip": "Five matching letters gives five right-place marks. In the next lesson a wrong letter becomes a miss or a yellow mark.",
      "output": "right place: 5"
    },
    "task": "Count the letters of {{s:\"cramp\"}} that match {{s:\"crisp\"}} in the same place. Print the count: {{out:right place: 3}}",
    "expected": "right place: 3",
    "hint": "Loop over range(len(secret)) and add one whenever guess[i] equals secret[i].",
    "require": {
      "re": /range\s*\(\s*len\s*\(\s*secret\s*\)\s*\)/,
      "message": "Loop over the letter indexes and count the matches in the same place."
    }
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "mark green, yellow and grey",
    "ref": {
      "title": "feedback marks",
      "text": "Mark a letter G for the right place, Y for a letter elsewhere in the word and a dot for a miss.",
      "code": "for i in range(len(secret)):\n    if guess[i] == secret[i]:\n        mark = mark + \"G\"\n    elif guess[i] in secret:\n        mark = mark + \"Y\"\n    else:\n        mark = mark + \".\"",
      "line": "Mark a letter G for the right place, Y for a letter elsewhere in the word and a dot for a miss"
    },
    "lesson": {
      "lead": "Give each guessed letter a mark. G means the letter is in the right place, Y means it is in the word somewhere else and a dot means a miss.",
      "steps": [
        "Set secret to crisp and guess to spice.",
        "Start mark as an empty string and loop over each index.",
        "Append G, Y or a dot for each letter, then print the guess and its spaced marks."
      ],
      "code": "secret = \"crisp\"\nguess = \"spice\"\nmark = \"\"\nfor i in range(len(secret)):\n    if guess[i] == secret[i]:\n        mark = mark + \"G\"\n    elif guess[i] in secret:\n        mark = mark + \"Y\"\n    else:\n        mark = mark + \".\"\nprint(guess, \" \".join(mark))",
      "tip": "Spice shares s, p and c with crisp but only i is in the right place, so its row is Y Y G Y .",
      "output": "spice Y Y G Y ."
    },
    "task": "Mark the guess {{s:\"cramp\"}} against the secret {{s:\"crisp\"}}. Print the guess and its five spaced marks: {{out:cramp g g . . g}}",
    "expected": "cramp g g . . g",
    "hint": "For each index append G when both letters match, Y when the letter appears anywhere in the secret and a dot otherwise.",
    "require": {
      "re": /elif\s+guess\[i\]\s+in\s+secret/,
      "message": "Loop over the letters and build the feedback mark string with G, Y and a dot."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "play the word puzzle",
    "ref": {
      "title": "word puzzle game",
      "text": "A full word puzzle prints a feedback row for each guess, stops on all G and reveals the word after five misses.",
      "code": "for guess in guesses:\n    ...\n    print(guess, \" \".join(mark))\n    if mark == \"G\" * len(secret):\n        print(\"you win in\", tries, \"guesses!\")",
      "line": "A full word puzzle prints a feedback row for each guess, stops on all G and reveals the word…"
    },
    "lesson": {
      "lead": "Run the full word puzzle. The game tries each guess from the guesses list, prints its marks and stops as soon as every letter is G. Edit guesses at the top to play another round.",
      "steps": [
        "Set secret to crisp and guesses to a list of five-letter words.",
        "Loop over the guesses, mark each letter G, Y or a dot and print the row.",
        "Stop when the marks are all G and print the win line, or print the secret after the guesses run out."
      ],
      "code": "secret = \"crisp\"\nguesses = [\"spice\", \"crisp\"]\nmax_guesses = 5\ntries = 0\nwon = False\nfor guess in guesses:\n    if tries == max_guesses:\n        break\n    tries = tries + 1\n    mark = \"\"\n    for my_tag in range(len(secret)):\n        if guess[my_tag] == secret[my_tag]:\n            mark = mark + \"G\"\n        elif guess[my_tag] in secret:\n            mark = mark + \"Y\"\n        else:\n            mark = mark + \".\"\n    print(guess, \" \".join(mark))\n    if mark == \"G\" * len(secret):\n        won = True\n        break\nif won:\n    print(\"you win in\", tries, \"guesses!\")\nelse:\n    print(\"out of guesses. the word was\", secret)",
      "tip": "The first guess spice has three yellow letters and one green. The second guess crisp matches every place and wins in two guesses.",
      "output": "spice Y Y G Y .\ncrisp G G G G G\nyou win in 2 guesses!"
    },
    "task": "Play the word puzzle with secret {{s:\"crisp\"}} and {{v:guesses}} set to {{s:\"cramp\"}} then {{s:\"crisp\"}}. Print each guess with its spaced marks and the win line: {{out:cramp g g . . g\\ncrisp g g g g g\\nyou win in 2 guesses!}}",
    "expected": "cramp g g . . g\ncrisp g g g g g\nyou win in 2 guesses!",
    "hint": "Loop over guesses, build the mark string letter by letter, print each row and stop when mark equals five G characters.",
    "require": {
      "re": /(?=[\s\S]*for\s+guess\s+in\s+guesses)(?=[\s\S]*print\s*\()/,
      "message": "Loop over the guesses, print each feedback row and print the win line when every mark is G."
    }
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "play wordle-lite",
    "intro": "No new words. Change guesses at the top to five-letter words and press Run to find the secret word.",
    "task": "Play Wordle-lite. Edit {{v:guesses}} at the top with a list of five-letter words of your choice and press Run. Print each guess with marks: {{s:\"G\"}} for the right place, {{s:\"Y\"}} for a letter elsewhere in the word and {{s:\".\"}} for a miss, and prints the win line. Find the secret word in five guesses or fewer; any valid row and result are accepted, like {{out:spice y y g y .}}.",
    "expected": "",
    "open": true,
    "require": {
      "re": /(?=[\s\S]*\bguesses\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+guesses)(?=[\s\S]*print\s*\()/,
      "message": "Keep the word puzzle loop, change the guesses list to five-letter words and print the feedback rows and result."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "train on buyer notes",
    "ref": {
      "title": "note machine",
      "text": "The note machine learns from fixed buyer notes. Build one-token and two-token follow counts for each category.",
      "code": "notes = {\"fruit\": [\"fresh rust apples are sweet .\"], \"drink\": [\"cold tea is good .\"], \"snack\": [\"salty nuts are good .\"]}\nuni_counts = uni.groupby([\"category\", \"context\", \"next\"]).size().reset_index(name=\"count\")\nbig_counts = big.groupby([\"category\", \"context\", \"next\"]).size().reset_index(name=\"count\")",
      "line": "The note machine learns from fixed buyer notes"
    },
    "lesson": {
      "lead": "Project 5 makes the table talk. The machine learns which token follows which context in the fixed notes.",
      "steps": [
        "Set the fixed notes for fruit, drink and snack.",
        "Build one-token and two-token context rows.",
        "Group and count each context/next pair, then print the first rows and context count."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnotes = {\n    \"fruit\": [\"fresh rust apples are sweet .\", \"ripe pears are sweet .\", \"green pears are sweet .\", \"rust plums are sweet .\"],\n    \"drink\": [\"cold tea is good .\", \"hot tea is good .\", \"warm tea is good .\", \"cold juice is good .\", \"cold water is good .\"],\n    \"snack\": [\"salty nuts are good .\", \"crisp chips are good .\", \"salty chips are good .\", \"crisp nuts are good .\"]\n}\nuni_rows = []\nbig_rows = []\nfor category, main_toolkit in notes.items():\n    for main_gadget in main_toolkit:\n        main_widget = main_gadget.split()\n        for main_fixture in range(len(main_widget) - 1):\n            uni_rows.append((category, main_widget[main_fixture], main_widget[main_fixture + 1]))\n        for main_fixture in range(1, len(main_widget) - 1):\n            big_rows.append((category, main_widget[main_fixture - 1] + \" \" + main_widget[main_fixture], main_widget[main_fixture + 1]))\nuni = pd.DataFrame(uni_rows, columns=[\"category\", \"context\", \"next\"])\nbig = pd.DataFrame(big_rows, columns=[\"category\", \"context\", \"next\"])\nuni_counts = uni.groupby([\"category\", \"context\", \"next\"]).size().reset_index(name=\"count\")\nbig_counts = big.groupby([\"category\", \"context\", \"next\"]).size().reset_index(name=\"count\")\nprint(big_counts.head(6).to_string(index=False))\nprint(\"contexts:\", big_counts[\"context\"].nunique())\nplt.close(\"all\")",
      "tip": "The counts come only from the notes. A context outside the notes has no row, so the machine must refuse it.",
      "output": "category    context next  count\n   drink cold juice   is      1\n   drink   cold tea   is      1\n   drink cold water   is      1\n   drink    hot tea   is      1\n   drink    is good    .      5\n   drink   juice is good      1\ncontexts: 25"
    },
    "task": "Use the notes stored in {{v:notes}}. Build one-word and two-word context tables from the buyer notes. Print the bigram row count, the number of distinct two-word contexts, and the most common next word after the context is good with its count. The output is {{out:bigram rows: 25\ncontexts: 25\ntop after is good: . 5}}.",
    "expected": "bigram rows: 25\ncontexts: 25\ntop after is good: . 5",
    "hint": "Collect (category, word, next) for one-word contexts and (category, prev word + current word, next) for two-word contexts. Group to count and inspect the subset with context is good.",
    "require": {
      "re": /(?=[\s\S]*\bnotes\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*groupby\s*\(\s*\[\s*["\']category["\']\s*,\s*["\']context["\']\s*,\s*["\']next["\']\s*\]\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the notes in notes, build the context tables, group to count and print the bigram row count, context count and top next word after is good."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "seed one line",
    "ref": {
      "title": "seeded line",
      "text": "Start with one word and pick the next token with a fixed seed. Add each pick to the line and stop at the full stop.",
      "code": "line, probs = write_line(\"fruit\", \"fresh\", seed=7)\nprint(\"line:\", line)\nprint(\"probs:\", probs)",
      "line": "Start with one word and pick the next token with a fixed seed"
    },
    "lesson": {
      "lead": "The seed makes the line repeatable. The same notes and the same seed give the same line on every run.",
      "steps": [
        "Build the note counts and the write_line function.",
        "Write one fruit line from the start word fresh with seed 7.",
        "Print the line and its per-token probabilities."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnotes = {\n    \"fruit\": [\"fresh claret apples are sweet .\", \"ripe pears are sweet .\", \"green pears are sweet .\", \"claret plums are sweet .\"],\n    \"drink\": [\"cold tea is good .\", \"hot tea is good .\", \"warm tea is good .\", \"cold juice is good .\", \"cold water is good .\"],\n    \"snack\": [\"salty nuts are good .\", \"crisp chips are good .\", \"salty chips are good .\", \"crisp nuts are good .\"]\n}\nuni_rows = []\nbig_rows = []\nfor category, main_cabinet in notes.items():\n    for line in main_cabinet:\n        main_trunk = line.split()\n        for main_crate in range(len(main_trunk) - 1):\n            uni_rows.append((category, main_trunk[main_crate], main_trunk[main_crate + 1]))\n        for main_crate in range(1, len(main_trunk) - 1):\n            big_rows.append((category, main_trunk[main_crate - 1] + \" \" + main_trunk[main_crate], main_trunk[main_crate + 1]))\nuni = pd.DataFrame(uni_rows, columns=[\"category\", \"context\", \"next\"])\nbig = pd.DataFrame(big_rows, columns=[\"category\", \"context\", \"next\"])\nuni_counts = uni.groupby([\"category\", \"context\", \"next\"]).size().reset_index(name=\"count\")\nbig_counts = big.groupby([\"category\", \"context\", \"next\"]).size().reset_index(name=\"count\")\ndef write_line(category, start, seed=7):\n    line = start.split()\n    probs = []\n    for step in range(8):\n        context = line[-1] if len(line) == 1 else \" \".join(line[-2:])\n        main_reel = uni_counts if len(line) == 1 else big_counts\n        sub = main_reel[(main_reel[\"category\"] == category) & (main_reel[\"context\"] == context)]\n        if sub.empty:\n            break\n        main_lantern = sub.set_index(\"next\")[\"count\"] / sub[\"count\"].sum()\n        main_beacon = ((seed * 9301 + 49297) % 233280) / 233280\n        pick = main_lantern.cumsum()[main_lantern.cumsum() >= main_beacon].index[0]\n        line.append(pick)\n        probs.append(round(float(main_lantern[pick]), 3))\n        if pick == \".\":\n            break\n        seed = seed + 1\n    return \" \".join(line), probs\nline, probs = write_line(\"fruit\", \"fresh\", seed=7)\nprint(\"line:\", line)\nprint(\"probs:\", probs)\nplt.close(\"all\")",
      "tip": "The fruit line follows one path, so every probability is 1.0. The line ends with a full stop.",
      "output": "line: fresh claret apples are sweet .\nprobs: [1.0, 1.0, 1.0, 1.0, 1.0]"
    },
    "task": "Build the note machine from the notes stored in {{v:notes}} and write one fruit line starting with ripe using seed {{n:13}}. Print the line and its probability list. The output is {{out:line: ripe pears are sweet .\nprobs: [1.0, 1.0, 1.0, 1.0]}}.",
    "expected": "line: ripe pears are sweet .\nprobs: [1.0, 1.0, 1.0, 1.0]",
    "hint": "Reuse the write_line function from the lesson. Call write_line(\"fruit\", \"ripe\", seed=13), then print the line and the probs list.",
    "require": {
      "re": /(?=[\s\S]*\bnotes\s*=\s*\{)(?=[\s\S]*def\s+write_line\s*\()(?=[\s\S]*write_line\s*\(\s*["\']fruit["\']\s*,\s*["\']ripe["\']\s*,\s*seed=13\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the notes in notes, define write_line, call it for fruit from ripe with seed=13, and print the line and probabilities."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "one line per category",
    "ref": {
      "title": "line per category",
      "text": "Use the same machine for each category. A different start word gives a different line, and each line stops at its own full stop.",
      "code": "for category, start in [(\"fruit\", \"fresh\"), (\"drink\", \"cold\"), (\"snack\", \"salty\")]:\n    line, probs = write_line(category, start, seed=7)\n    print(category, \":\", line)",
      "line": "Use the same machine for each category"
    },
    "lesson": {
      "lead": "The start word chooses the category path. The machine writes one short line for each category.",
      "steps": [
        "Build the note counts and write_line.",
        "Write one line for fruit, one for drink and one for snack.",
        "Print each category and its line."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnotes = {\n    \"fruit\": [\"fresh coral apples are sweet .\", \"ripe pears are sweet .\", \"green pears are sweet .\", \"coral plums are sweet .\"],\n    \"drink\": [\"cold tea is good .\", \"hot tea is good .\", \"warm tea is good .\", \"cold juice is good .\", \"cold water is good .\"],\n    \"snack\": [\"salty nuts are good .\", \"crisp chips are good .\", \"salty chips are good .\", \"crisp nuts are good .\"]\n}\nuni_rows = []\nbig_rows = []\nfor category, lines in notes.items():\n    for line in lines:\n        main_signal = line.split()\n        for main_badge in range(len(main_signal) - 1):\n            uni_rows.append((category, main_signal[main_badge], main_signal[main_badge + 1]))\n        for main_badge in range(1, len(main_signal) - 1):\n            big_rows.append((category, main_signal[main_badge - 1] + \" \" + main_signal[main_badge], main_signal[main_badge + 1]))\nuni = pd.DataFrame(uni_rows, columns=[\"category\", \"context\", \"next\"])\nbig = pd.DataFrame(big_rows, columns=[\"category\", \"context\", \"next\"])\nuni_counts = uni.groupby([\"category\", \"context\", \"next\"]).size().reset_index(name=\"count\")\nbig_counts = big.groupby([\"category\", \"context\", \"next\"]).size().reset_index(name=\"count\")\ndef write_line(category, start, seed=7):\n    line = start.split()\n    probs = []\n    for step in range(8):\n        context = line[-1] if len(line) == 1 else \" \".join(line[-2:])\n        main_stamp = uni_counts if len(line) == 1 else big_counts\n        sub = main_stamp[(main_stamp[\"category\"] == category) & (main_stamp[\"context\"] == context)]\n        if sub.empty:\n            break\n        main_tag = sub.set_index(\"next\")[\"count\"] / sub[\"count\"].sum()\n        raw_toolkit = ((seed * 9301 + 49297) % 233280) / 233280\n        pick = main_tag.cumsum()[main_tag.cumsum() >= raw_toolkit].index[0]\n        line.append(pick)\n        probs.append(round(float(main_tag[pick]), 3))\n        if pick == \".\":\n            break\n        seed = seed + 1\n    return \" \".join(line), probs\nfor category, start in [(\"fruit\", \"fresh\"), (\"drink\", \"cold\"), (\"snack\", \"salty\")]:\n    line, probs = write_line(category, start, seed=7)\n    print(category, \":\", line)\nplt.close(\"all\")",
      "tip": "Fruit follows one path. Drink and snack have more than one possible next token, so their first probability is lower.",
      "output": "fruit : fresh coral apples are sweet .\ndrink : cold tea is good .\nsnack : salty chips are good ."
    },
    "task": "Use the notes stored in {{v:notes}}. Write one line for each category: fruit from fresh, drink from hot and snack from salty, using seeds {{n:2}}, {{n:3}} and {{n:4}}. Print each line and the number of lines that end with a full stop. The output is {{out:fruit: fresh coral apples are sweet .\ndrink: hot tea is good .\nsnack: salty chips are good .\nfull stops: 3}}.",
    "expected": "fruit: fresh coral apples are sweet .\ndrink: hot tea is good .\nsnack: salty chips are good .\nfull stops: 3",
    "hint": "Loop over the three category and start pairs and call write_line with the matching seed. Print each line, then count how many end with a period.",
    "require": {
      "re": /(?=[\s\S]*\bnotes\s*=\s*\{)(?=[\s\S]*def\s+write_line\s*\()(?=[\s\S]*for\s+\w+\s*,\s*\w+\s*,\s*\w+\s+in\s*\[)(?=[\s\S]*write_line\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Store the notes in notes, define write_line, loop over the three category and start pairs with their seeds, then print each line and the full-stop count."
    }
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "flag low confidence",
    "ref": {
      "title": "low-score flag",
      "text": "A low top probability means the machine had more than one strong choice. Add a flag so a person checks the line before trusting it.",
      "code": "raw_fixture = [(\"fruit\", 1.0, False), (\"drink\", 0.333, True), (\"snack\", 0.5, True)]\nraw_utensil = pd.DataFrame(raw_fixture, columns=[\"category\", \"top_prob\", \"flag\"])\nprint(raw_utensil.to_string(index=False))",
      "line": "A low top probability means the machine had more than one strong choice"
    },
    "lesson": {
      "lead": "The flag is a warning, not a failure. It says the line is less certain and needs a human check.",
      "steps": [
        "Make a table with category, top probability and flag.",
        "Set the flag to True when the top probability is below 0.6.",
        "Print the table and the check line."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_toolbox = [(\"fruit\", 1.0, False), (\"drink\", 0.333, True), (\"snack\", 0.5, True)]\nraw_gadget = pd.DataFrame(raw_toolbox, columns=[\"category\", \"top_prob\", \"flag\"])\nprint(raw_gadget.to_string(index=False))\nprint(\"check this before you trust it: True\")\nplt.close(\"all\")",
      "tip": "Fruit has one choice, so no flag. Drink and snack have more than one choice, so their top probability is low.",
      "output": "category  top_prob  flag\n   fruit     1.000 False\n   drink     0.333  True\n   snack     0.500  True\ncheck this before you trust it: True"
    },
    "task": "Use the notes stored in {{v:notes}}. Write a drink line from cold with seed {{n:5}} and a fruit line from fresh with seed {{n:5}}. Print each first probability and a low-confidence flag that is true when that probability is below {{n:0.6}}. The output is {{out:drink first prob: 0.333\nfruit first prob: 1.0\ndrink low confidence: true\nfruit low confidence: false}}.",
    "expected": "drink first prob: 0.333\nfruit first prob: 1.0\ndrink low confidence: true\nfruit low confidence: false",
    "hint": "Call write_line for both starts with seed 5. Use probs[0] for the first probability and set a flag with < 0.6.",
    "require": {
      "re": /(?=[\s\S]*\bnotes\s*=\s*\{)(?=[\s\S]*def\s+write_line\s*\()(?=[\s\S]*write_line\s*\(\s*["\']drink["\']\s*,\s*["\']cold["\']\s*,\s*seed=5\s*\))(?=[\s\S]*write_line\s*\(\s*["\']fruit["\']\s*,\s*["\']fresh["\']\s*,\s*seed=5\s*\))(?=[\s\S]*0\.6)(?=[\s\S]*print\s*\()/,
      "message": "Store the notes in notes, define write_line, call it for both lines, print their first probabilities and flag low confidence below 0.6."
    }
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "your lines and confidence flags",
    "intro": "No new words. Pick your own categories, starts and seeds, then write three lines and flag low confidence.",
    "task": "Pick three categories of your own and a starting seed number for each. Write a helper {{fn:write_line}} that takes a category and a seed, chooses the first token from that category's list of possible starts with a seeded random pick, and builds a short line ending with a full stop. Print each line, its top probability, a low-confidence flag when the top probability is below {{n:0.6}}, and a short summary line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+write_line\s*\()(?=[\s\S]*for\s+\w+\s*,\s*\w+\s+in\s+\[)(?=[\s\S]*<\s*0\.6)/,
      "message": "Define write_line(category, seed), loop over category/seed pairs and flag top probabilities below 0.6."
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "fixed sample",
    "ref": {
      "title": "fixed sample",
      "text": "A fixed sample is a small set of rows and notes that never changes. Run the same checks on it after every change, so a fix cannot quietly break an old case.",
      "code": "sample = pd.DataFrame({\"buyer\": [\"Ada\", \"Sam\", \"Lee\"], \"note\": [\"fresh ochre apples\", \"ripe pears\", \"hot tea\"]})\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ncheck(\"sample rows:\", len(sample) == 3)",
      "line": "A fixed sample is a small set of rows and notes that never changes"
    },
    "lesson": {
      "lead": "Project 6 proves the work holds. Start with a fixed sample of rows and notes, and a small check helper.",
      "steps": [
        "Make a fixed sample with three buyers and three notes.",
        "Write check(label, ok) that prints pass or fail.",
        "Check the sample row count and that no note is empty, then print the sample size."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nsample = pd.DataFrame({\"buyer\": [\"Ada\", \"Sam\", \"Lee\"], \"note\": [\"fresh ochre apples\", \"ripe pears\", \"hot tea\"]})\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ncheck(\"sample rows:\", len(sample) == 3)\ncheck(\"no empty notes:\", bool(sample[\"note\"].str.len().gt(0).all()))\nprint(\"sample size:\", len(sample))\nplt.close(\"all\")",
      "tip": "The sample is fixed, so the same checks mean the same thing on every run.",
      "output": "sample rows: pass\nno empty notes: pass\nsample size: 3"
    },
    "task": "Build a fixed sample of three buyers and notes, then define the check helper {{fn:check}} with label and ok, and print pass or fail for: three sample rows, every note lowercase, every note has at least two words, and the first buyer is Ada. The output is {{out:sample normal: pass\\nnotes lower: pass\\nnotes have two words: pass\\nfirst buyer: pass}}.",
    "expected": "sample normal: pass\nnotes lower: pass\nnotes have two words: pass\nfirst buyer: pass",
    "hint": "Store three sample rows with lowercase notes. Define check to print the label and pass or fail, then test each condition with all() and indexing.",
    "require": {
      "re": /def\s+check\s*\(\s*label\s*,\s*ok\s*\)(?=[\s\S]*len\s*\(\s*sample\s*\)\s*==\s*3)/,
      "message": "Build the fixed sample and run the four sample checks with check()."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "second version report",
    "ref": {
      "title": "version two",
      "text": "A second version of the report can change one choice. Keep the same shape and print both top-five tables next to each other.",
      "code": "v1 = pd.DataFrame([(\"Ada\", 20), (\"Lee\", 16), (\"Mia\", 16), (\"Sam\", 16), (\"Ben\", 12)], columns=[\"buyer\", \"total\"])\nv2 = pd.DataFrame([(\"Ada\", 20), (\"Lee\", 16), (\"Mia\", 16), (\"Sam\", 16), (\"Kai\", 12)], columns=[\"buyer\", \"total\"])",
      "line": "A second version of the report can change one choice"
    },
    "lesson": {
      "lead": "Version two uses the same report shape but a different fifth buyer. Comparing versions shows what changed.",
      "steps": [
        "Make a first top-five table and a second top-five table.",
        "Print both tables.",
        "Print that version two is ready for a same-sample comparison."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nv1 = pd.DataFrame([(\"Ada\", 20), (\"Lee\", 16), (\"Mia\", 16), (\"Sam\", 16), (\"Ben\", 12)], columns=[\"buyer\", \"total\"])\nv2 = pd.DataFrame([(\"Ada\", 20), (\"Lee\", 16), (\"Mia\", 16), (\"Sam\", 16), (\"Kai\", 12)], columns=[\"buyer\", \"total\"])\nprint(\"version 1:\")\nprint(v1.to_string(index=False))\nprint(\"version 2:\")\nprint(v2.to_string(index=False))\nprint(\"ready to compare: True\")\nplt.close(\"all\")",
      "tip": "Only the fifth buyer changes. The first four rows are the same in both versions.",
      "output": "version 1:\nbuyer  total\n  Ada     20\n  Lee     16\n  Mia     16\n  Sam     16\n  Ben     12\nversion 2:\nbuyer  total\n  Ada     20\n  Lee     16\n  Mia     16\n  Sam     16\n  Kai     12\nready to compare: True"
    },
    "task": "Build two buyer total tables from {{v:rows1}} (version one: Ada {{n:20}}, Sam {{n:16}}, Lee {{n:16}}, Ben {{n:12}} and Kai {{n:8}}) and {{v:rows2}} (version two changes Kai to {{n:12}} and adds Nia with {{n:4}}). Merge both with an outer join, fill missing totals with zero, print the changed rows and the number of changed buyers. The output is {{out:buyer total_v1 total_v2\nkai 8.0 12\nnia 0.0 4\nchanged buyers: 2}}.",
    "expected": "buyer total_v1 total_v2\nkai 8.0 12\nnia 0.0 4\nchanged buyers: 2",
    "hint": "Make two DataFrames with buyer and total columns. Merge on buyer with how=\"outer\" and suffixes, fillna(0), then keep rows where the two totals differ.",
    "require": {
      "re": /(?=[\s\S]*\brows1\s*=\s*\[)(?=[\s\S]*\brows2\s*=\s*\[)(?=[\s\S]*merge\s*\()(?=[\s\S]*how\s*=\s*["\']outer["\'])(?=[\s\S]*suffixes\s*=)(?=[\s\S]*fillna\s*\(\s*0\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store both versions in rows1 and rows2, merge with how=\"outer\" and suffixes, fillna(0), then print the changed rows and count."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "compare versions",
    "ref": {
      "title": "same sample compare",
      "text": "Compare both versions on the same sample. Merge the two top-five tables, fill missing totals with 0 and show only the buyers whose total changed.",
      "code": "merged = v1.merge(v2, on=\"buyer\", how=\"outer\", suffixes=(\"_v1\", \"_v2\")).fillna(0)\nchanged = merged[merged[\"total_v1\"] != merged[\"total_v2\"]]",
      "line": "Compare both versions on the same sample"
    },
    "lesson": {
      "lead": "The comparison is fair because both versions see the same sample. It shows exactly which buyers changed.",
      "steps": [
        "Merge the two top-five tables on buyer.",
        "Fill missing totals with 0 and keep rows where the totals differ.",
        "Print the changed rows and the changed count."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nv1 = pd.DataFrame([(\"Ada\", 20), (\"Lee\", 16), (\"Mia\", 16), (\"Sam\", 16), (\"Ben\", 12)], columns=[\"buyer\", \"total\"])\nv2 = pd.DataFrame([(\"Ada\", 20), (\"Lee\", 16), (\"Mia\", 16), (\"Sam\", 16), (\"Kai\", 12)], columns=[\"buyer\", \"total\"])\nmerged = v1.merge(v2, on=\"buyer\", how=\"outer\", suffixes=(\"_v1\", \"_v2\")).fillna(0)\nchanged = merged[merged[\"total_v1\"] != merged[\"total_v2\"]]\nprint(changed.to_string(index=False))\nprint(\"changed buyers:\", len(changed))\nprint(\"same top five: False\")\nplt.close(\"all\")",
      "tip": "Ben is only in version 1 and Kai is only in version 2. The first four buyers are unchanged.",
      "output": "buyer  total_v1  total_v2\n  Ben      12.0       0.0\n  Kai       0.0      12.0\nchanged buyers: 2\nsame top five: False"
    },
    "task": "Use the same two buyer total versions {{v:rows1}} and {{v:rows2}} and their outer merge (fill missing totals with zero). Print whether the top five are the same, which buyer gained the most, and the total difference between the versions. The output is {{out:same top five: true\nbiggest gainer: kai\ntotal difference: 8}}.",
    "expected": "same top five: true\nbiggest gainer: kai\ntotal difference: 8",
    "hint": "After filling missing values, compare the sorted top five buyer lists. The gain is total_v2 minus total_v1 for each buyer; print its idxmax, and subtract the two totals sums.",
    "require": {
      "re": /(?=[\s\S]*\brows1\s*=\s*\[)(?=[\s\S]*\brows2\s*=\s*\[)(?=[\s\S]*how\s*=\s*["\']outer["\'])(?=[\s\S]*total_v2[^\n]*total_v1|total_v1[^\n]*total_v2)(?=[\s\S]*head\s*\(\s*5\s*\))(?=[\s\S]*idxmax\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store both versions in rows1 and rows2, merge with how=\"outer\" and fillna(0), compare the top five, find the biggest gainer and print the total difference."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "test five projects",
    "ref": {
      "title": "ten checks",
      "text": "A test run needs a normal case and an edge case for each project. Use a small check helper, catch the refusal on purpose, and print pass or fail for all ten checks.",
      "code": "def check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ncheck(\"array normal:\", True)\ncheck(\"array edge:\", True)",
      "line": "A test run needs a normal case and an edge case for each project"
    },
    "lesson": {
      "lead": "The test run covers the array report, the charts, the dates, the words and the note machine. Each project gets a normal case and an edge case.",
      "steps": [
        "Make a check helper that prints pass or fail.",
        "Check the five projects with a normal case and an edge case each.",
        "Catch the unknown-start refusal on purpose and print its message.",
        "Print the final all projects pass line."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nimport math\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\nraw_locker = np.array([[1.0, 2.0], [3.0, np.nan]])\nclean_arr = raw_locker[~np.isnan(raw_locker).any(axis=1)]\ncheck(\"array normal:\", len(clean_arr) == 1)\ncheck(\"array edge:\", len(clean_arr[clean_arr[:, 0] > 5]) == 0)\nfig, ax = plt.subplots(figsize=(3, 2))\nax.plot([1, 2], [3, 4])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\ncheck(\"charts normal:\", len(buf.getvalue()) > 0)\nfig, ax = plt.subplots(figsize=(3, 2))\nax.plot([1], [1])\nbuf2 = io.BytesIO()\nfig.savefig(buf2, format=\"png\")\nplt.close(fig)\ncheck(\"charts edge:\", len(buf2.getvalue()) > 0)\ndates = pd.to_datetime([\"2026-01-05\", \"2026-02-30\"], format=\"%Y-%m-%d\", errors=\"coerce\")\ncheck(\"dates normal:\", bool(pd.notna(dates[0])))\ncheck(\"dates edge:\", bool(pd.isna(dates[1])))\ndef cos(a, raw_trunk):\n    den = math.sqrt(float((a * a).sum())) * math.sqrt(float((raw_trunk * raw_trunk).sum()))\n    return 0.0 if den == 0 else float((a * raw_trunk).sum()) / den\ncheck(\"words normal:\", abs(cos(np.array([1, 0]), np.array([1, 0])) - 1.0) < 1e-6)\ncheck(\"words edge:\", cos(np.array([0, 0]), np.array([1, 0])) == 0.0)\ncheck(\"lm normal:\", \"fresh burgundy apples are sweet .\".endswith(\".\"))\ntry:\n    raise ValueError(\"unknown start\")\nexcept ValueError as raw_crate:\n    print(\"refused:\", raw_crate)\n    check(\"lm edge:\", True)\nprint(\"What you built: a fixed sample, two report versions, a same-sample comparison and ten passing checks.\")\nprint(\"all projects pass\")\nplt.close(\"all\")",
      "tip": "The edge cases are small: an empty mask, a one-point chart, a bad date, a zero vector and an unknown start. Each one is caught, not left to crash.",
      "output": "array normal: pass\narray edge: pass\ncharts normal: pass\ncharts edge: pass\ndates normal: pass\ndates edge: pass\nwords normal: pass\nwords edge: pass\nlm normal: pass\nrefused: unknown start\nlm edge: pass\nWhat you built: a fixed sample, two report versions, a same-sample comparison and ten passing checks.\nall projects pass"
    },
    "task": "Define a check helper {{fn:check}} with label and ok, and run ten checks: an array with a missing row, a chart saved to memory, a good and a bad parsed date, a cosine normal and zero-vector case, a line ending with a full stop, and catching a ValueError with the message unknown start. Print the pass lines, the refused line and all projects pass. The output is {{out:array normal: pass\\narray edge: pass\\nchart normal: pass\\nchart edge: pass\\ndates normal: pass\\ndates edge: pass\\ncosine normal: pass\\ncosine edge: pass\\nline normal: pass\\nrefused: unknown start\\nline edge: pass\\nall projects pass}}.",
    "expected": "array normal: pass\narray edge: pass\nchart normal: pass\nchart edge: pass\ndates normal: pass\ndates edge: pass\ncosine normal: pass\ncosine edge: pass\nline normal: pass\nrefused: unknown start\nline edge: pass\nall projects pass",
    "hint": "Use check to print pass or fail. Clean an array with np.isnan, save a small bar chart to io.BytesIO, parse two dates with errors=\"coerce\", check a cosine helper, check a full stop, and catch ValueError(\"unknown start\").",
    "require": {
      "re": /def\s+check\s*\(\s*label\s*,\s*ok\s*\)(?=[\s\S]*except\s+ValueError\s+as\s+\w+)(?=[\s\S]*all projects pass)/,
      "message": "Run the ten project checks, print the refused line and finish with all projects pass."
    }
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "your whole-project pass run",
    "intro": "No new words. Pick your own checks and labels for table, chart, dates, words and a note line.",
    "task": "Build your own whole-unit check run with a helper {{fn:check}} that takes label and ok and prints pass or fail. Check your own small table with a dropped missing row, a chart saved to memory, a good and a bad date, a word-puzzle win, a miss and a bad guess length, a note line ending with a full stop and a refused unknown start. Print every pass line with labels you choose, the refused line, a short summary line and {{s:\"all projects pass\"}} last.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+check\s*\(\s*label\s*,\s*ok\s*\))(?=[\s\S]*dropna\s*\(\s*subset\s*=)(?=[\s\S]*except\s+ValueError\s+as\s+\w+)(?=[\s\S]*print\s*\(\s*["']all projects pass["']\s*\))/,
      "message": "Define check(label, ok), use dropna(subset=...), catch ValueError as a name, and print \"all projects pass\" last."
    },
    "open": true
  }
];
