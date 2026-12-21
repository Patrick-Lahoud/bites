// Projects V: six projects using generators, preparation, judging, trees and shipping.
// 24 lessons, a challenge after each of the first five projects, and the exit ticket last.
// Every lesson adds one item to the Projects V reference tab.

export const PROJ5_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "read a CSV one chunk at a time",
    "ref": {
      "title": "chunk generator",
      "text": "A big CSV does not need to sit in memory all at once. read_csv with chunksize.",
      "code": "import io\nimport pandas as pd\ndef read_chunks(text, size=3):\n    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):\n        yield chunk",
      "line": "A big CSV does not need to sit in memory all at once"
    },
    "lesson": {
      "lead": "Project 1 builds a report over a CSV held in code. Start with a generator that reads the text in small chunks. Each chunk is a small DataFrame, and the loop only holds one chunk at a time.",
      "steps": [
        "Put the CSV text in a triple-quoted string.",
        "Write read_chunks(text, size=3) that loops over pd.read_csv(io.StringIO(text), chunksize=size) and yields each chunk.",
        "Loop over the chunks, count them and record each chunk size. Print the count and the sizes."
      ],
      "code": "import io\nimport pandas as pd\n\ncsv_text = \"\"\"category,item,amount\nfruit,apricot,2.5\nfruit,nectarine,1.5\ndrink,tea,3.0\nfruit,quince,2.0\ndrink,juice,4.0\nsnack,nuts,5.0\ndrink,water,1.0\nsnack,chips,2.5\"\"\"\ndef read_chunks(text, size=3):\n    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):\n        yield chunk\nsizes = []\nfor chunk in read_chunks(csv_text, 3):\n    sizes.append(len(chunk))\nprint(\"chunks:\", len(sizes))\nprint(\"chunk sizes:\", sizes)",
      "tip": "read_csv with chunksize itself yields small DataFrames. The wrapper read_chunks is a generator too. The sizes [3, 3, 2] show that no full table was built.",
      "output": "chunks: 3\nchunk sizes: [3, 3, 2]"
    },
    "task": "Read this CSV in chunks of size {{n:2}} with {{fn:read_chunks}}: rows {{s:\"fruit,apricot,4.0\"}}, {{s:\"drink,tea,2.5\"}}, {{s:\"fruit,nectarine,1.5\"}}, {{s:\"snack,nuts,5.0\"}}, {{s:\"drink,juice,3.5\"}}, {{s:\"fruit,quince,2.0\"}} and {{s:\"snack,chips,2.0\"}}. Print the chunk count and the size of each chunk: {{out:chunks: 4\\nchunk sizes: [2, 2, 2, 1]}}",
    "expected": "chunks: 4\nchunk sizes: [2, 2, 2, 1]",
    "hint": "Store the CSV text in a string, yield each chunk from read_chunks, and collect len(chunk) for every chunk. Seven rows in chunks of 2 make four chunks.",
    "require": {
      "re": /def\s+read_chunks\s*\(/,
      "message": "Write a read_chunks generator with chunksize and yield, then print the chunk count and sizes."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "total one column across chunks",
    "ref": {
      "title": "total across chunks",
      "text": "Add one number from each chunk to a running total. sum() and len(chunk) inside the same loop.",
      "code": "total = 0.0\nrows = 0\nfor chunk in read_chunks(csv_text):\n    total = total + chunk[\"amount\"].sum()\n    rows = rows + len(chunk)\nprint(\"total:\", round(total, 2))",
      "line": "Add one number from each chunk to a running total"
    },
    "lesson": {
      "lead": "Now total the amount column across every chunk. Keep one running total and one running row count. Print both numbers at the end.",
      "steps": [
        "Write the read_chunks generator for the sample CSV with chunk size 3.",
        "Set total = 0.0, rows = 0 and chunks = 0.",
        "In the loop add float(chunk[\"amount\"].sum()) to total, add len(chunk) to rows and add 1 to chunks.",
        "Print chunks, rows and the total rounded to 2 decimals."
      ],
      "code": "import io\nimport pandas as pd\n\ncsv_text = \"\"\"category,item,amount\nfruit,nectarine,2.5\nfruit,peach,1.5\ndrink,tea,3.0\nfruit,apricot,2.0\ndrink,juice,4.0\nsnack,nuts,5.0\ndrink,water,1.0\nsnack,chips,2.5\"\"\"\ndef read_chunks(bulletin, size=3):\n    for chunk in pd.read_csv(io.StringIO(bulletin), chunksize=size):\n        yield chunk\ntotal = 0.0\nrows = 0\nchunks = 0\nfor chunk in read_chunks(csv_text):\n    total = total + float(chunk[\"amount\"].sum())\n    rows = rows + len(chunk)\n    chunks = chunks + 1\nprint(\"chunks:\", chunks)\nprint(\"rows:\", rows)\nprint(\"total:\", round(total, 2))",
      "tip": "The total is the same as summing one full column, but the code only keeps one chunk at a time. Eight rows add up to 21.5.",
      "output": "chunks: 3\nrows: 8\ntotal: 21.5"
    },
    "task": "Store the seven-row CSV from lesson {{n:1}} in {{v:csv_text}} and use chunks of {{n:2}} with {{fn:read_chunks}}. Add the amount column and count rows across the chunks, then print the chunk count, row count and total: {{out:chunks: 4\\nrows: 7\\ntotal: 20.5}}",
    "expected": "chunks: 4\nrows: 7\ntotal: 20.5",
    "hint": "Start total at 0.0 and rows at 0. Inside the chunk loop add chunk[\"amount\"].sum() and len(chunk).",
    "require": {
      "re": /^(?=[\s\S]*csv_text\s*=)(?=[\s\S]*def\s+read_chunks\s*\()(?=[\s\S]*chunksize\s*=)(?=[\s\S]*\.sum\s*\(\s*\))(?=[\s\S]*print\s*\(\s*["']total:["'])/,
      "message": "Sum the amount column over every chunk and count the rows."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "category totals in one pass",
    "ref": {
      "title": "streaming group totals",
      "text": "The total for each category can be built in one pass over the chunks. Use a dict of running totals. After the loop print each category and its total in sorted order.",
      "code": "totals = {}\nfor chunk in read_chunks(csv_text):\n    grouped = chunk.groupby(\"category\")[\"amount\"].sum()\n    for name, invoice in grouped.items():\n        totals[name] = totals.get(name, 0.0) + float(invoice)",
      "line": "The total for each category can be built in one pass over the chunks"
    },
    "lesson": {
      "lead": "The total for each category can be built in one pass over the chunks. Use a dict of running totals. After the loop print each category and its total in sorted order.",
      "steps": [
        "Write read_chunks for the sample CSV with chunk size 3.",
        "Make totals = {} and loop over the chunks. For each chunk group by category and sum amount.",
        "Add each group sum into totals with totals.get(name, 0.0).",
        "Print the category count, then print each sorted category with its rounded total."
      ],
      "code": "import io\nimport pandas as pd\n\ncsv_text = \"\"\"category,item,amount\nfruit,peach,2.5\nfruit,cherry,1.5\ndrink,tea,3.0\nfruit,nectarine,2.0\ndrink,juice,4.0\nsnack,nuts,5.0\ndrink,water,1.0\nsnack,chips,2.5\"\"\"\ndef read_chunks(review, size=3):\n    for chunk in pd.read_csv(io.StringIO(review), chunksize=size):\n        yield chunk\ndef category_totals(review, size=3):\n    totals = {}\n    for chunk in read_chunks(review, size):\n        grouped = chunk.groupby(\"category\")[\"amount\"].sum()\n        for name, memo in grouped.items():\n            totals[name] = totals.get(name, 0.0) + float(memo)\n    return totals\ntotals = category_totals(csv_text)\nprint(\"categories:\", len(totals))\nfor name in sorted(totals):\n    print(name, round(totals[name], 2))",
      "tip": "One pass fills the dict. A category can appear in several chunks, and totals.get adds each piece to the same key. The sorted lines are drink 8.0, fruit 6.0 and snack 7.5.",
      "output": "categories: 3\ndrink 8.0\nfruit 6.0\nsnack 7.5"
    },
    "task": "On the same CSV with chunks of {{n:2}}, build one dictionary of category totals while the chunks pass. Print the category count and each sorted category with its rounded total: {{out:categories: 3\\ndrink 6.0\\nfruit 7.5\\nsnack 7.0}}",
    "expected": "categories: 3\ndrink 6.0\nfruit 7.5\nsnack 7.0",
    "hint": "Group each chunk by category, add each group sum into a totals dict with totals.get(name, 0.0), then print the sorted keys.",
    "require": {
      "re": /def\s+category_totals\s*\(/,
      "message": "Build one dictionary of category totals across the chunks and print sorted lines."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a generator that yields one line per category",
    "ref": {
      "title": "category line generator",
      "text": "Turn the totals into one readable line per category with a generator. The function yields text lines, so the caller can print them one at a time and count them without building a list.",
      "code": "def category_lines(text, size=3):\n    totals = category_totals(text, size)\n    for name in sorted(totals):\n        yield name + \": \" + str(round(totals[name], 2))\nfor line in category_lines(csv_text):\n    print(line)",
      "line": "Turn the totals into one readable line per category with a generator"
    },
    "lesson": {
      "lead": "Finish the report with a generator. category_lines walks the sorted totals and yields one text line for each category. The loop prints each line as it arrives.",
      "steps": [
        "Keep read_chunks and category_totals from lesson 3.",
        "Write category_lines(text, size=3) that loops over sorted category totals and yields name + \": \" + str(round(total, 2)).",
        "Loop over category_lines(csv_text), print every line and count the lines.",
        "Print the count."
      ],
      "code": "import io\nimport pandas as pd\n\ncsv_text = \"\"\"category,item,amount\nfruit,cherry,2.5\nfruit,damson,1.5\ndrink,tea,3.0\nfruit,peach,2.0\ndrink,juice,4.0\nsnack,nuts,5.0\ndrink,water,1.0\nsnack,chips,2.5\"\"\"\ndef read_chunks(text, size=3):\n    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):\n        yield chunk\ndef category_totals(text, size=3):\n    totals = {}\n    for chunk in read_chunks(text, size):\n        grouped = chunk.groupby(\"category\")[\"amount\"].sum()\n        for name, logbook in grouped.items():\n            totals[name] = totals.get(name, 0.0) + float(logbook)\n    return totals\ndef category_lines(text, size=3):\n    totals = category_totals(text, size)\n    for name in sorted(totals):\n        yield name + \": \" + str(round(totals[name], 2))\ncount = 0\nfor line in category_lines(csv_text):\n    count = count + 1\n    print(line)\nprint(\"lines:\", count)",
      "tip": "The generator yields one line at a time. The count matches the number of categories: 3. The lines show each category and its rounded total.",
      "output": "drink: 8.0\nfruit: 6.0\nsnack: 7.5\nlines: 3"
    },
    "task": "Write {{fn:category_lines}} for that CSV with chunks of {{n:2}} to yield one line per sorted category. Print each line and the line count: {{out:drink: 6.0\\nfruit: 7.5\\nsnack: 7.0\\nlines: 3}}",
    "expected": "drink: 6.0\nfruit: 7.5\nsnack: 7.0\nlines: 3",
    "hint": "Make category_lines a generator with yield. It yields one line for drink, fruit and snack, each with its total rounded to 2 decimals.",
    "require": {
      "re": /def\s+category_lines\s*\(/,
      "message": "Write the category line generator with yield and print every line and the count."
    }
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "chunked spend report",
    "intro": "Read your own CSV in chunks, count rows, total spend and yield one line per category.",
    "task": "Set {{v:categories}} = [{{s:\"food\"}}, {{s:\"travel\"}}, {{s:\"food\"}}, {{s:\"books\"}}, {{s:\"travel\"}}, {{s:\"food\"}}], {{v:items}} = [{{s:\"bread\"}}, {{s:\"bus\"}}, {{s:\"milk\"}}, {{s:\"novel\"}}, {{s:\"train\"}}, {{s:\"rice\"}}], {{v:amounts}} = [{{n:12.5}}, {{n:30.0}}, {{n:8.0}}, {{n:15.0}}, {{n:20.0}}, {{n:5.0}}] and {{v:chunk_size}} = {{n:2}}. Write the spending CSV with the header {{s:\"kind,item,amount\"}} from these rows. Write {{fn:read_chunks}} to yield chunks of size chunk_size with pandas {{s:\"chunksize=\"}}, count chunks and rows, and sum amount across chunks. Write {{fn:kind_lines}} to yield one line per sorted category with its total. Print the chunk and row counts, total rounded to 2 places, the category lines, and {{s:\"what you built: chunked spend report\"}}. Output: {{out:chunks: 3\\nrows: 6\\ntotal: 90.5\\nbooks: 15.0\\nfood: 25.5\\ntravel: 50.0\\nwhat you built: chunked spend report}}",
    "expected": "chunks: 3\nrows: 6\ntotal: 90.5\nbooks: 15.0\nfood: 25.5\ntravel: 50.0\nwhat you built: chunked spend report",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bcategories\s*=\s*\[)(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bamounts\s*=\s*\[)(?=[\s\S]*\bchunk_size\s*=)(?=[\s\S]*def\s+read_chunks\s*\()(?=[\s\S]*yield\s+chunk)(?=[\s\S]*chunksize\s*=)(?=[\s\S]*def\s+kind_lines\s*\()(?=[\s\S]*yield\s+)(?=[\s\S]*print\s*\()/,
      "message": "Write read_chunks and kind_lines with yield, use chunksize=, and print the chunk report and closing line."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines."
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "inspect the dirty CSV",
    "ref": {
      "title": "dirty table",
      "text": "Before a model can use a file, look at it. read_csv.",
      "code": "docket = pd.read_csv(io.StringIO(raw_text))\nprint(\"rows:\", len(docket))\nprint(\"missing total:\", int(docket.isna().sum().sum()))\nprint(\"price type:\", docket[\"price\"].dtype)",
      "line": "Before a model can use a file, look at it"
    },
    "lesson": {
      "lead": "Project 2 prepares a dirty CSV. Start by reading the file and looking at its rows, missing values and column types. Prices with dollar signs are text, not numbers yet.",
      "steps": [
        "Put the dirty CSV in a triple-quoted string with columns item, category, size and price.",
        "Read it with pd.read_csv(io.StringIO(raw_text)).",
        "Print the row count, the total missing values and the price dtype, then print the first rows."
      ],
      "code": "import io\nimport pandas as pd\n\nraw_text = \"\"\"item,category,size,price\ndamson,fruit,2,$4.00\ngreengage,fruit,3,$3.50\ntea,drink,,$6.00\njuice,drink,4,$8.00\nnuts,snack,5,\nchips,snack,,$3.00\ncherry,fruit,1,$2.00\nwater,drink,2,$2.50\"\"\"\njournal = pd.read_csv(io.StringIO(raw_text))\nprint(\"rows:\", len(journal))\nprint(\"missing total:\", int(journal.isna().sum().sum()))\nprint(\"price type:\", journal[\"price\"].dtype)\nprint(journal.head(4).to_string(index=False))",
      "tip": "There are 8 rows and 3 missing cells: two sizes and one price. The price column is object because of the dollar signs, so no mean or model can use it yet.",
      "output": "rows: 8\nmissing total: 3\nprice type: object\n item category  size price\ndamson    fruit   2.0 $4.00\n greengage    fruit   3.0 $3.50\n  tea    drink   NaN $6.00\njuice    drink   4.0 $8.00"
    },
    "task": "Store a dirty CSV in {{v:raw_text}} with rows {{s:\"damson,fruit,2,$5.00\"}}, {{s:\"tea,drink,,$4.00\"}}, {{s:\"juice,drink,4,$7.00\"}}, {{s:\"nuts,snack,5,\"}}, {{s:\"chips,snack,,$3.50\"}} and {{s:\"cherry,fruit,1,$2.50\"}}. Print the row count, total missing cells, price column type and the table without the index: {{out:rows: 6\\nmissing total: 3\\nprice type: object\\nitem category size price\\ndamson fruit 2.0 $5.00\\ntea drink nan $4.00\\njuice drink 4.0 $7.00\\nnuts snack 5.0 nan\\nchips snack nan $3.50\\ncherry fruit 1.0 $2.50}}",
    "expected": "rows: 6\nmissing total: 3\nprice type: object\nitem category size price\ndamson fruit 2.0 $5.00\ntea drink nan $4.00\njuice drink 4.0 $7.00\nnuts snack 5.0 nan\nchips snack nan $3.50\ncherry fruit 1.0 $2.50",
    "hint": "Read the CSV with io.StringIO and pd.read_csv. Use isna().sum().sum() for all missing cells, then print the table with to_string(index=False).",
    "require": {
      "re": /^(?=[\s\S]*raw_text\s*=)(?=[\s\S]*read_csv\s*\()(?=[\s\S]*isna\s*\(\s*\)\.sum\s*\(\s*\)\.sum\s*\(\s*\))(?=[\s\S]*to_string\s*\(\s*index\s*=\s*False\s*\))/,
      "message": "Read the dirty CSV from raw_text, then print rows, missing total, price type and the table."
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "convert text prices and fill or drop missing values",
    "ref": {
      "title": "clean_table",
      "text": "Clean a dirty table in a fixed order. to_numeric, drop rows whose price is missing, then fill the missing size with the median and the missing category with unknown.",
      "code": "parcel[\"price\"] = parcel[\"price\"].str.replace(\"$\", \"\", regex=False)\nparcel[\"price\"] = pd.to_numeric(parcel[\"price\"], errors=\"coerce\")\nparcel = parcel.dropna(subset=[\"price\"]).copy()\nparcel[\"size\"] = parcel[\"size\"].fillna(parcel[\"size\"].median())\nparcel[\"category\"] = parcel[\"category\"].fillna(\"unknown\")",
      "line": "Clean a dirty table in a fixed order"
    },
    "lesson": {
      "lead": "Clean the dirty table in one function. Turn the text price into numbers, drop rows with no price, fill missing sizes with the median and fill missing categories with unknown.",
      "steps": [
        "Write clean_table(text) that reads the CSV and removes $ and , from price.",
        "Convert price with pd.to_numeric(..., errors=\"coerce\") and drop rows where price is missing.",
        "Fill missing size with the median and missing category with unknown. Return the table with a fresh index.",
        "Print the row count, missing total, whether price is numeric, and the clean table."
      ],
      "code": "import io\nimport pandas as pd\n\nraw_text = \"\"\"item,category,size,price\ngreengage,fruit,2,$4.00\nloquat,fruit,3,$3.50\ntea,drink,,$6.00\njuice,drink,4,$8.00\nnuts,snack,5,\nchips,snack,,$3.00\ndamson,fruit,1,$2.00\nwater,drink,2,$2.50\"\"\"\ndef clean_table(text):\n    ticket = pd.read_csv(io.StringIO(text))\n    ticket[\"price\"] = ticket[\"price\"].str.replace(\"$\", \"\", regex=False)\n    ticket[\"price\"] = ticket[\"price\"].str.replace(\",\", \"\", regex=False)\n    ticket[\"price\"] = pd.to_numeric(ticket[\"price\"], errors=\"coerce\")\n    ticket = ticket.dropna(subset=[\"price\"]).copy()\n    ticket[\"size\"] = ticket[\"size\"].fillna(ticket[\"size\"].median())\n    ticket[\"category\"] = ticket[\"category\"].fillna(\"unknown\")\n    return ticket.reset_index(drop=True)\nclean = clean_table(raw_text)\nprint(\"rows:\", len(clean))\nprint(\"missing total:\", int(clean.isna().sum().sum()))\nprint(\"price numeric:\", pd.api.types.is_numeric_dtype(clean[\"price\"]))\nprint(clean.to_string(index=False))",
      "tip": "The nuts row had no price, so it is dropped. The two missing sizes become 2.0, the median of the sizes left. No missing cells remain and price is numeric.",
      "output": "rows: 7\nmissing total: 0\nprice numeric: True\n item category  size  price\ngreengage    fruit   2.0    4.0\n loquat    fruit   3.0    3.5\n  tea    drink   2.0    6.0\njuice    drink   4.0    8.0\nchips    snack   2.0    3.0\n damson    fruit   1.0    2.0\nwater    drink   2.0    2.5"
    },
    "task": "Store the dirty CSV from lesson 6 in {{v:raw_text}} with rows {{s:\"damson,fruit,2,$5.00\"}}, {{s:\"tea,drink,,$4.00\"}}, {{s:\"juice,drink,4,$7.00\"}}, {{s:\"nuts,snack,5,\"}}, {{s:\"chips,snack,,$3.50\"}} and {{s:\"cherry,fruit,1,$2.50\"}}. Remove the dollar signs, convert price to numbers, drop rows with no price, fill missing sizes with the median and fill missing categories with {{s:\"unknown\"}}. Print the row count, missing total, numeric price check and clean table without the index: {{out:rows: 5\\nmissing total: 0\\nprice numeric: true\\nitem category size price\\ndamson fruit 2.0 5.0\\ntea drink 2.0 4.0\\njuice drink 4.0 7.0\\nchips snack 2.0 3.5\\ncherry fruit 1.0 2.5}}",
    "expected": "rows: 5\nmissing total: 0\nprice numeric: true\nitem category size price\ndamson fruit 2.0 5.0\ntea drink 2.0 4.0\njuice drink 4.0 7.0\nchips snack 2.0 3.5\ncherry fruit 1.0 2.5",
    "hint": "Remove the dollar sign, use pd.to_numeric with errors=\"coerce\", drop rows with a missing price, fill size with its median and category with \"unknown\".",
    "require": {
      "re": /^(?=[\s\S]*raw_text\s*=)(?=[\s\S]*str\.replace\s*\(\s*["']\$["'])(?=[\s\S]*to_numeric\s*\()(?=[\s\S]*dropna\s*\(\s*subset\s*=\s*\[\s*["']price["']\s*\]\s*\))(?=[\s\S]*\.median\s*\(\s*\))(?=[\s\S]*fillna\s*\(\s*["']unknown["']\s*\))/,
      "message": "Clean the price column from raw_text, drop missing prices, fill missing sizes and categories, then print the checks."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "split rows into train and test with a fixed seed",
    "ref": {
      "title": "fixed seed split",
      "text": "A split must be the same every time the code runs. default_rng(seed), shuffle the row order with permutation, cut 70 percent for train and keep the rest for test.",
      "code": "rng = np.random.default_rng(7)\norder = rng.permutation(len(clean))\ncut = int(len(clean) * 0.7)\ntrain = clean.iloc[order[:cut]].reset_index(drop=True)\ntest = clean.iloc[order[cut:]].reset_index(drop=True)",
      "line": "A split must be the same every time the code runs"
    },
    "lesson": {
      "lead": "Split the cleaned rows into train and test. Use a fixed seed so the same rows land in the same side on every run. Print both counts and check that a second split matches.",
      "steps": [
        "Keep clean_table from lesson 7 and clean the sample CSV.",
        "Write split_rows(df, seed=7, train_fraction=0.7) using np.random.default_rng(seed).permutation(len(df)).",
        "Cut at int(len(df) * train_fraction), take the first part for train and the rest for test, and reset both indexes.",
        "Print train rows, test rows, total rows and whether a second call gives the same split."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\n\nraw_text = \"\"\"item,category,size,price\nloquat,fruit,2,$4.00\nlychee,fruit,3,$3.50\ntea,drink,,$6.00\njuice,drink,4,$8.00\nnuts,snack,5,\nchips,snack,,$3.00\ngreengage,fruit,1,$2.00\nwater,drink,2,$2.50\"\"\"\ndef clean_table(bundle):\n    df = pd.read_csv(io.StringIO(bundle))\n    df[\"price\"] = df[\"price\"].str.replace(\"$\", \"\", regex=False)\n    df[\"price\"] = df[\"price\"].str.replace(\",\", \"\", regex=False)\n    df[\"price\"] = pd.to_numeric(df[\"price\"], errors=\"coerce\")\n    df = df.dropna(subset=[\"price\"]).copy()\n    df[\"size\"] = df[\"size\"].fillna(df[\"size\"].median())\n    df[\"category\"] = df[\"category\"].fillna(\"unknown\")\n    return df.reset_index(drop=True)\ndef split_rows(df, seed=7, train_fraction=0.7):\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(df))\n    cut = int(len(df) * train_fraction)\n    train = df.iloc[order[:cut]].reset_index(drop=True)\n    test = df.iloc[order[cut:]].reset_index(drop=True)\n    return train, test\nclean = clean_table(raw_text)\ntrain, test = split_rows(clean)\ntrain2, test2 = split_rows(clean)\nprint(\"train rows:\", len(train))\nprint(\"test rows:\", len(test))\nprint(\"total rows:\", len(train) + len(test))\nprint(\"same split again:\", train.equals(train2) and test.equals(test2))",
      "tip": "Seven clean rows split into 4 train rows and 3 test rows. default_rng(7) always returns the same permutation, so a second call gives the same two tables.",
      "output": "train rows: 4\ntest rows: 3\ntotal rows: 7\nsame split again: True"
    },
    "task": "On the clean table from the previous lesson, split rows with {{fn:split_rows}} using {{fn:np.random.default_rng}} and seed {{n:7}}, keeping {{n:70}} percent for train. Split twice and print the train rows, test rows, total rows and repeat match: {{out:train rows: 3\\ntest rows: 2\\ntotal rows: 5\\nsame split again: true}}",
    "expected": "train rows: 3\ntest rows: 2\ntotal rows: 5\nsame split again: true",
    "hint": "Use default_rng(seed).permutation(len(df)) and cut at int(len(df) * train_fraction). Five clean rows split into 3 train and 2 test.",
    "require": {
      "re": /default_rng\s*\(\s*seed\s*\)|default_rng\s*\(\s*7\s*\)/,
      "message": "Use default_rng(seed) and permutation to split the clean rows, then print the counts and repeat check."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "one prepare function and its checks",
    "ref": {
      "title": "prepare and check",
      "text": "Hide the cleaning and splitting behind one function: prepare(text, seed=7) returns train and test. Then test the result.",
      "code": "def prepare(text, seed=7):\n    clean = clean_table(text)\n    train, test = split_rows(clean, seed=seed)\n    return train, test\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")",
      "line": "Hide the cleaning and splitting behind one function: prepare(text, seed=7) returns train and…"
    },
    "lesson": {
      "lead": "Put cleaning and splitting behind one function, prepare(text, seed=7). Then check what it returns: the total row count, no missing values, a numeric price column and a split that adds up.",
      "steps": [
        "Keep clean_table and split_rows, then write prepare(text, seed=7) that returns train, test.",
        "Write check(label, ok) that prints label and pass or fail.",
        "Call prepare on the sample CSV. Check that train plus test has 7 rows, the combined table has no missing cells, price is numeric and train has 4 rows while test has 3.",
        "Print the train and test row counts."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\n\nraw_text = \"\"\"item,category,size,price\nlychee,fruit,2,$4.00\nmango,fruit,3,$3.50\ntea,drink,,$6.00\njuice,drink,4,$8.00\nnuts,snack,5,\nchips,snack,,$3.00\nloquat,fruit,1,$2.00\nwater,drink,2,$2.50\"\"\"\ndef clean_table(text):\n    album = pd.read_csv(io.StringIO(text))\n    album[\"price\"] = album[\"price\"].str.replace(\"$\", \"\", regex=False)\n    album[\"price\"] = album[\"price\"].str.replace(\",\", \"\", regex=False)\n    album[\"price\"] = pd.to_numeric(album[\"price\"], errors=\"coerce\")\n    album = album.dropna(subset=[\"price\"]).copy()\n    album[\"size\"] = album[\"size\"].fillna(album[\"size\"].median())\n    album[\"category\"] = album[\"category\"].fillna(\"unknown\")\n    return album.reset_index(drop=True)\ndef split_rows(album, seed=7, train_fraction=0.7):\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(album))\n    cut = int(len(album) * train_fraction)\n    train = album.iloc[order[:cut]].reset_index(drop=True)\n    test = album.iloc[order[cut:]].reset_index(drop=True)\n    return train, test\ndef prepare(text, seed=7):\n    clean = clean_table(text)\n    train, test = split_rows(clean, seed=seed)\n    return train, test\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ntrain, test = prepare(raw_text)\nboth = pd.concat([train, test], ignore_index=True)\ncheck(\"row count:\", len(both) == 7)\ncheck(\"missing values:\", int(both.isna().sum().sum()) == 0)\ncheck(\"price numeric:\", pd.api.types.is_numeric_dtype(both[\"price\"]))\ncheck(\"split rows:\", len(train) == 4 and len(test) == 3)\nprint(\"train rows:\", len(train), \"test rows:\", len(test))",
      "tip": "One prepare call gives clean train and test tables. All four checks pass: 7 rows, no missing cells, numeric price, and a 4/3 split.",
      "output": "row count: pass\nmissing values: pass\nprice numeric: pass\nsplit rows: pass\ntrain rows: 4 test rows: 3"
    },
    "task": "On the dirty CSV from lesson {{n:7}}, write {{fn:prepare}} to clean and split the rows and {{fn:check}} to print {{s:\"pass\"}} or {{s:\"fail\"}} for a label. Check the row count is {{n:5}}, the missing count is {{n:0}}, price is numeric and the split has {{n:3}} train and {{n:2}} test rows. Print the checks and split counts: {{out:row count: pass\\nmissing values: pass\\nprice numeric: pass\\nsplit rows: pass\\ntrain rows: 3 test rows: 2}}",
    "expected": "row count: pass\nmissing values: pass\nprice numeric: pass\nsplit rows: pass\ntrain rows: 3 test rows: 2",
    "hint": "prepare(text, seed=7) should call clean_table and split_rows. check(label, ok) prints pass when ok is true. Print the final split counts on one line.",
    "require": {
      "re": /(?=[\s\S]*def\s+prepare\s*\()(?=[\s\S]*def\s+check\s*\()/,
      "message": "Write prepare and check, run the four checks on the cleaned rows, and print the split counts."
    }
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "dirty tool table checks",
    "intro": "Clean your own dirty CSV, fill missing values, split with your seed and run four checks.",
    "task": "Set {{v:items}} = [{{s:\"bread\"}}, {{s:\"milk\"}}, {{s:\"apple\"}}, {{s:\"soap\"}}, {{s:\"rice\"}}, {{s:\"tea\"}}], {{v:categories}} = [{{s:\"food\"}}, {{s:\"food\"}}, {{s:\"food\"}}, {{s:\"home\"}}, {{s:\"food\"}}, {{s:\"\"}}], {{v:sizes}} = [{{s:\"small\"}}, {{s:\"large\"}}, {{s:\"medium\"}}, {{s:\"\"}}, {{s:\"large\"}}, {{s:\"small\"}}], {{v:prices}} = [{{s:\"2.5\"}}, {{s:\"3.0\"}}, {{s:\"1.2\"}}, {{s:\"\"}}, {{s:\"5.0\"}}, {{s:\"4.0\"}}], {{v:seed}} = {{n:7}} and {{v:share}} = {{n:0.7}}. Write the dirty CSV with header {{s:\"item,category,size,price\"}} from these rows. Write {{fn:prepare}}(path, seed, share) using {{fn:np.random.default_rng}} to split rows into train and test. Write {{fn:check}}(label, ok) to print pass or fail. Use check to test the row count, missing count, numeric price and split rows, print the missing value count and train and test row counts, and print {{s:\"what you built: dirty tool table checks\"}}. Output: {{out:row count: pass\\nmissing count: pass\\nnumeric price: pass\\nsplit rows: pass\\nmissing values: 3\\ntrain rows: 4 test rows: 2\\nwhat you built: dirty tool table checks}}",
    "expected": "row count: pass\nmissing count: pass\nnumeric price: pass\nsplit rows: pass\nmissing values: 3\ntrain rows: 4 test rows: 2\nwhat you built: dirty tool table checks",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bcategories\s*=\s*\[)(?=[\s\S]*\bsizes\s*=\s*\[)(?=[\s\S]*\bprices\s*=\s*\[)(?=[\s\S]*\bseed\s*=\s*\d+)(?=[\s\S]*\bshare\s*=\s*\d)(?=[\s\S]*def\s+prepare\s*\()(?=[\s\S]*np\.random\.default_rng\s*\()(?=[\s\S]*rng\.permutation\s*\()(?=[\s\S]*def\s+check\s*\()(?=[\s\S]*pd\.to_numeric\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write prepare with default_rng for your split and check for pass/fail lines, then print the counts and closing line."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "prepared rows and a flat line",
    "ref": {
      "title": "flat line on prepared rows",
      "text": "Prepare the rows, split them with seed 7, then fit a flat line on the train rows only. The slope and intercept come from train.",
      "code": "xm = float(x_train.mean())\nym = float(y_train.mean())\nslope = float(((x_train - xm) * (y_train - ym)).sum() / ((x_train - xm) ** 2).sum())\nintercept = float(ym - slope * xm)\nmae = float(np.abs(slope * x_test + intercept - y_test).mean())",
      "line": "Prepare the rows, split them with seed 7, then fit a flat line on the train rows only"
    },
    "lesson": {
      "lead": "Project 3 fits and judges models on prepared rows. Start with the simplest model: a flat line fitted on train rows and scored with MAE on the test rows.",
      "steps": [
        "Use the 16-row CSV with size and price text. Convert price to float and split with np.random.default_rng(7).permutation.",
        "Fit slope and intercept on train size and price with the least squares formula.",
        "Predict the test prices, compute mean absolute error, and print train rows, test rows, slope, intercept and flat test MAE rounded to 2."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(text, seed=7):\n    my_invoice = pd.read_csv(io.StringIO(text))\n    my_invoice[\"price\"] = my_invoice[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(my_invoice))\n    cut = int(len(my_invoice) * 0.7)\n    return my_invoice.iloc[order[:cut]].reset_index(drop=True), my_invoice.iloc[order[cut:]].reset_index(drop=True)\ntrain, test = prepare_model(csv_text)\nx_train = train[\"size\"].to_numpy(float)\ny_train = train[\"price\"].to_numpy(float)\nx_test = test[\"size\"].to_numpy(float)\ny_test = test[\"price\"].to_numpy(float)\nxm = float(x_train.mean())\nym = float(y_train.mean())\nslope = float(((x_train - xm) * (y_train - ym)).sum() / ((x_train - xm) ** 2).sum())\nintercept = float(ym - slope * xm)\nflat_test = float(np.abs(slope * x_test + intercept - y_test).mean())\nprint(\"train rows:\", len(train))\nprint(\"test rows:\", len(test))\nprint(\"flat slope:\", round(slope, 4))\nprint(\"flat intercept:\", round(intercept, 4))\nprint(\"flat test MAE:\", round(flat_test, 2))",
      "tip": "The line is fitted only on the 11 train rows. On the 5 test rows it misses by 3.17 on average, because one straight line struggles with the jump from low prices to high prices.",
      "output": "train rows: 11\ntest rows: 5\nflat slope: 1.2295\nflat intercept: 6.1713\nflat test MAE: 3.17"
    },
    "task": "Build {{v:csv_text}} from {{n:16}} rows with sizes {{n:1}} to {{n:16}} and {{v:prices}} = {{s:\"[7, 10, 8, 11, 9, 12, 8, 10, 23, 26, 21, 25, 22, 27, 20, 24]\"}}. Split with seed {{n:7}}, fit a flat line on the train rows and score it with mean absolute error on the test rows. Print the row counts, slope, intercept and test error: {{out:train rows: 11\\ntest rows: 5\\nflat slope: 1.2295\\nflat intercept: 5.1713\\nflat test mae: 3.17}}",
    "expected": "train rows: 11\ntest rows: 5\nflat slope: 1.2295\nflat intercept: 5.1713\nflat test mae: 3.17",
    "hint": "Convert the price strings to numbers, split with default_rng(7).permutation and keep 70 percent for train. Fit the straight line on train only and score it on test.",
    "require": {
      "re": /^(?=[\s\S]*prices\s*=\s*\[)(?=[\s\S]*csv_text\s*=)(?=[\s\S]*def\s+prepare_model\s*\()(?=[\s\S]*abs\s*\()/,
      "message": "Prepare and split the rows from csv_text, fit the flat line on train, and print the slope, intercept and test error."
    }
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "the mean baseline on the same test rows",
    "ref": {
      "title": "mean baseline",
      "text": "A baseline is the score to beat. Predict the mean of the train prices for every test row, then score those guesses with MAE on the same test rows.",
      "code": "base_mean = float(y_train.mean())\nbase_pred = np.full(len(y_test), base_mean)\nbase_mae = float(np.abs(base_pred - y_test).mean())",
      "line": "A baseline is the score to beat"
    },
    "lesson": {
      "lead": "Judge the flat line against a mean baseline. The baseline always guesses the average train price. Score it with MAE on the same test rows and compare the two numbers.",
      "steps": [
        "Prepare and split the sample rows, then fit the flat line on train as in lesson 11.",
        "Set base_mean to the train price mean and base_pred to an array of that value for every test row.",
        "Compute baseline MAE on y_test. Print flat test MAE, baseline mean and baseline test MAE rounded to 2."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(my_atlas, seed=7):\n    my_outline = pd.read_csv(io.StringIO(my_atlas))\n    my_outline[\"price\"] = my_outline[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(my_outline))\n    cut = int(len(my_outline) * 0.7)\n    return my_outline.iloc[order[:cut]].reset_index(drop=True), my_outline.iloc[order[cut:]].reset_index(drop=True)\ntrain, test = prepare_model(csv_text)\nx_train = train[\"size\"].to_numpy(float)\ny_train = train[\"price\"].to_numpy(float)\nx_test = test[\"size\"].to_numpy(float)\ny_test = test[\"price\"].to_numpy(float)\nxm = float(x_train.mean())\nym = float(y_train.mean())\nslope = float(((x_train - xm) * (y_train - ym)).sum() / ((x_train - xm) ** 2).sum())\nintercept = float(ym - slope * xm)\nflat_test = float(np.abs(slope * x_test + intercept - y_test).mean())\nbase_mean = float(y_train.mean())\nbase_pred = np.full(len(y_test), base_mean)\nbase_mae = float(np.abs(base_pred - y_test).mean())\nprint(\"flat test MAE:\", round(flat_test, 2))\nprint(\"baseline mean:\", round(base_mean, 2))\nprint(\"baseline test MAE:\", round(base_mae, 2))",
      "tip": "The train mean is 16.45, so the baseline guesses 16.45 for every test row and misses by 7.51 on average. The flat line is much better at 3.17.",
      "output": "flat test MAE: 3.17\nbaseline mean: 16.45\nbaseline test MAE: 7.51"
    },
    "task": "Use the same CSV as lesson {{n:11}} in {{v:csv_text}} with {{v:prices}} = {{s:\"[7, 10, 8, 11, 9, 12, 8, 10, 23, 26, 21, 25, 22, 27, 20, 24]\"}}, split it with seed {{n:7}}, compute the mean train price and use it as the baseline guess for every test row. Print the flat test error, baseline mean and baseline test error: {{out:flat test mae: 3.17\\nbaseline mean: 15.45\\nbaseline test mae: 7.51}}",
    "expected": "flat test mae: 3.17\nbaseline mean: 15.45\nbaseline test mae: 7.51",
    "hint": "Compute y_train.mean() and compare that same guess with every test price using absolute error.",
    "require": {
      "re": /^(?=[\s\S]*prices\s*=\s*\[)(?=[\s\S]*csv_text\s*=)(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*abs\s*\()/,
      "message": "Prepare and split the rows from csv_text, score the flat line and the mean baseline on the same test rows."
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "a small tree in a dict",
    "ref": {
      "title": "small tree",
      "text": "A tree asks one yes or no question about a feature. Find the best split with the smallest squared error, store threshold, left and right in a dict, and use a number for a leaf guess.",
      "code": "if not isinstance(node, dict):\n    return float(node)\nif value <= node[\"threshold\"]:\n    return predict_tree(node[\"left\"], value)\nreturn predict_tree(node[\"right\"], value)",
      "line": "A tree asks one yes or no question about a feature"
    },
    "lesson": {
      "lead": "Fit one small tree on the same train rows. It picks the best threshold for size, puts a mean price in each leaf, and predicts test rows by walking from the root to a leaf. Score it with MAE on the same test rows.",
      "steps": [
        "Prepare and split the sample rows. Write best_split(x, y) that tries midpoints between sorted sizes and keeps the threshold with the smallest sum of squared errors.",
        "Write build_tree(x, y, depth=0, max_depth=1, min_rows=2) and predict_tree(node, value).",
        "Fit the tree on train size and price, then print train rows, test rows, tree root threshold, tree train MAE and tree test MAE rounded to 2."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(main_roster, seed=7):\n    main_logbook = pd.read_csv(io.StringIO(main_roster))\n    main_logbook[\"price\"] = main_logbook[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(main_logbook))\n    cut = int(len(main_logbook) * 0.7)\n    return main_logbook.iloc[order[:cut]].reset_index(drop=True), main_logbook.iloc[order[cut:]].reset_index(drop=True)\ndef sse(main_register):\n    if len(main_register) == 0:\n        return 0.0\n    mean = float(np.mean(main_register))\n    return float(((main_register - mean) ** 2).sum())\ndef best_split(x, y):\n    xs = np.unique(x)\n    best = None\n    for main_bulletin in range(len(xs) - 1):\n        th = float((xs[main_bulletin] + xs[main_bulletin + 1]) / 2)\n        err = sse(y[x <= th]) + sse(y[x > th])\n        if best is None or err < best[0]:\n            best = (err, th)\n    return None if best is None else best[1]\ndef build_tree(x, y, depth=0, max_depth=1, min_rows=2):\n    if depth >= max_depth or len(x) < 2 * min_rows:\n        return float(np.mean(y))\n    th = best_split(x, y)\n    if th is None:\n        return float(np.mean(y))\n    return {\"feature\": \"size\", \"threshold\": th, \"depth\": depth, \"left\": build_tree(x[x <= th], y[x <= th], depth + 1, max_depth, min_rows), \"right\": build_tree(x[x > th], y[x > th], depth + 1, max_depth, min_rows)}\ndef predict_tree(node, value):\n    if not isinstance(node, dict):\n        return float(node)\n    if value <= node[\"threshold\"]:\n        return predict_tree(node[\"left\"], value)\n    return predict_tree(node[\"right\"], value)\ntrain, test = prepare_model(csv_text)\nx_train = train[\"size\"].to_numpy(float)\ny_train = train[\"price\"].to_numpy(float)\nx_test = test[\"size\"].to_numpy(float)\ny_test = test[\"price\"].to_numpy(float)\ntree = build_tree(x_train, y_train, 0, 1)\ntrain_mae = float(np.abs(np.array([predict_tree(tree, main_journal) for main_journal in x_train]) - y_train).mean())\ntree_test = float(np.abs(np.array([predict_tree(tree, main_journal) for main_journal in x_test]) - y_test).mean())\nprint(\"train rows:\", len(train))\nprint(\"test rows:\", len(test))\nprint(\"tree root threshold:\", tree[\"threshold\"])\nprint(\"tree train MAE:\", round(train_mae, 2))\nprint(\"tree test MAE:\", round(tree_test, 2))",
      "tip": "One split at size 8.5 separates low prices from high prices. The tree misses train by 1.55 and test by 2.0, better than the flat line.",
      "output": "train rows: 11\ntest rows: 5\ntree root threshold: 8.5\ntree train MAE: 1.55\ntree test MAE: 2.0"
    },
    "task": "Use {{v:csv_text}} from {{v:prices}} = {{s:\"[7, 10, 8, 11, 9, 12, 8, 10, 23, 26, 21, 25, 22, 27, 20, 24]\"}} (sizes {{n:1}} to {{n:16}}), and write {{fn:sse}}, {{fn:best_split}}, {{fn:build_tree}} and {{fn:predict_tree}}. Fit a tree of depth {{n:1}} on the train rows and print the split counts, root threshold and train and test errors: {{out:train rows: 11\\ntest rows: 5\\ntree root threshold: 8.5\\ntree train mae: 1.55\\ntree test mae: 2.0}}",
    "expected": "train rows: 11\ntest rows: 5\ntree root threshold: 8.5\ntree train mae: 1.55\ntree test mae: 2.0",
    "hint": "A leaf returns the mean price. An internal node stores threshold, left and right. Walk a value down the tree using value <= threshold.",
    "require": {
      "re": /^(?=[\s\S]*prices\s*=\s*\[)(?=[\s\S]*csv_text\s*=)(?=[\s\S]*def\s+build_tree\s*\()(?=[\s\S]*def\s+predict_tree\s*\()/,
      "message": "Write the split and tree helpers, fit depth 1 on train, and print the threshold and both errors."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "print all three numbers and name the worst",
    "ref": {
      "title": "three scores",
      "text": "Put the scores side by side on one test set: flat line, tree and mean baseline. A small dict of scores and min/max finds the best and the worst.",
      "code": "scores = {\"flat\": flat_test, \"tree\": tree_test, \"baseline\": base_mae}\nbest_name = min(scores, key=scores.get)\nworst_name = max(scores, key=scores.get)\nprint(\"worst:\", worst_name)",
      "line": "Put the scores side by side on one test set: flat line, tree and mean baseline"
    },
    "lesson": {
      "lead": "Compare all three models on the same test rows. Print flat test MAE, tree test MAE and baseline test MAE, then print the best and worst names so it is plain which number is worst.",
      "steps": [
        "Prepare and split the sample rows, then compute flat_test, tree_test with depth 1, and base_mae.",
        "Put the three numbers in scores = {\"flat\": flat_test, \"tree\": tree_test, \"baseline\": base_mae}.",
        "Print each score rounded to 2, then print best and worst using min and max on scores."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(main_page, seed=7):\n    main_sheet = pd.read_csv(io.StringIO(main_page))\n    main_sheet[\"price\"] = main_sheet[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(main_sheet))\n    cut = int(len(main_sheet) * 0.7)\n    return main_sheet.iloc[order[:cut]].reset_index(drop=True), main_sheet.iloc[order[cut:]].reset_index(drop=True)\ndef sse(main_chart):\n    if len(main_chart) == 0:\n        return 0.0\n    mean = float(np.mean(main_chart))\n    return float(((main_chart - mean) ** 2).sum())\ndef best_split(raw_briefing, raw_digest):\n    xs = np.unique(raw_briefing)\n    best = None\n    for main_binder in range(len(xs) - 1):\n        th = float((xs[main_binder] + xs[main_binder + 1]) / 2)\n        err = sse(raw_digest[raw_briefing <= th]) + sse(raw_digest[raw_briefing > th])\n        if best is None or err < best[0]:\n            best = (err, th)\n    return None if best is None else best[1]\ndef build_tree(raw_briefing, raw_digest, depth=0, max_depth=1, min_rows=2):\n    if depth >= max_depth or len(raw_briefing) < 2 * min_rows:\n        return float(np.mean(raw_digest))\n    th = best_split(raw_briefing, raw_digest)\n    if th is None:\n        return float(np.mean(raw_digest))\n    return {\"feature\": \"size\", \"threshold\": th, \"depth\": depth, \"left\": build_tree(raw_briefing[raw_briefing <= th], raw_digest[raw_briefing <= th], depth + 1, max_depth, min_rows), \"right\": build_tree(raw_briefing[raw_briefing > th], raw_digest[raw_briefing > th], depth + 1, max_depth, min_rows)}\ndef predict_tree(node, raw_review):\n    if not isinstance(node, dict):\n        return float(node)\n    if raw_review <= node[\"threshold\"]:\n        return predict_tree(node[\"left\"], raw_review)\n    return predict_tree(node[\"right\"], raw_review)\ntrain, test = prepare_model(csv_text)\nx_train = train[\"size\"].to_numpy(float)\ny_train = train[\"price\"].to_numpy(float)\nx_test = test[\"size\"].to_numpy(float)\ny_test = test[\"price\"].to_numpy(float)\nxm = float(x_train.mean())\nym = float(y_train.mean())\nslope = float(((x_train - xm) * (y_train - ym)).sum() / ((x_train - xm) ** 2).sum())\nintercept = float(ym - slope * xm)\nflat_test = float(np.abs(slope * x_test + intercept - y_test).mean())\ntree = build_tree(x_train, y_train, 0, 1)\ntree_test = float(np.abs(np.array([predict_tree(tree, raw_memo) for raw_memo in x_test]) - y_test).mean())\nbase_mae = float(np.abs(np.full(len(y_test), float(y_train.mean())) - y_test).mean())\nscores = {\"flat\": flat_test, \"tree\": tree_test, \"baseline\": base_mae}\nprint(\"flat test MAE:\", round(scores[\"flat\"], 2))\nprint(\"tree test MAE:\", round(scores[\"tree\"], 2))\nprint(\"baseline test MAE:\", round(scores[\"baseline\"], 2))\nprint(\"best:\", min(scores, key=scores.get))\nprint(\"worst:\", max(scores, key=scores.get))",
      "tip": "On the same test rows the tree is best at 2.0, the flat line is 3.17 and the mean baseline is worst at 7.51. The worst label makes that clear.",
      "output": "flat test MAE: 3.17\ntree test MAE: 2.0\nbaseline test MAE: 7.51\nbest: tree\nworst: baseline"
    },
    "task": "Use the same CSV as lesson {{n:11}} in {{v:csv_text}} with {{v:prices}} = {{s:\"[7, 10, 8, 11, 9, 12, 8, 10, 23, 26, 21, 25, 22, 27, 20, 24]\"}}. Score the flat line, depth {{n:1}} tree and mean baseline on the test rows. Print all three test errors and the best and worst model names: {{out:flat test mae: 3.17\\ntree test mae: 2.0\\nbaseline test mae: 7.51\\nbest: tree\\nworst: baseline}}",
    "expected": "flat test mae: 3.17\ntree test mae: 2.0\nbaseline test mae: 7.51\nbest: tree\nworst: baseline",
    "hint": "Put the three errors in a scores dict and use min(scores, key=scores.get) and max(scores, key=scores.get).",
    "require": {
      "re": /^(?=[\s\S]*prices\s*=\s*\[)(?=[\s\S]*csv_text\s*=)(?=[\s\S]*min\s*\(\s*scores)(?=[\s\S]*max\s*\(\s*scores)/,
      "message": "Score flat, tree and baseline on the same test rows, print all three and name the best and worst."
    }
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "three models fresh split",
    "intro": "Score a flat line, a small tree and a mean baseline on a fresh test split.",
    "task": "Build {{v:csv_text}} from sizes {{n:1}} to {{n:14}} and {{v:prices}} = {{s:\"[10, 13, 11, 14, 12, 15, 11, 13, 29, 32, 27, 31, 28, 30]\"}}. Prepare and split it with seed {{n:5}}, fit a flat line and a depth {{n:1}} tree on train, then score both and the mean baseline on test rows. Print the three test errors, the worst model and closing line: {{out:flat test mae: 4.23\\ntree test mae: 5.0\\nbaseline test mae: 8.27\\nworst: baseline\\nwhat you built: a flat line, a tree and a mean baseline scored on one fresh test split.}}",
    "expected": "flat test mae: 4.23\ntree test mae: 5.0\nbaseline test mae: 8.27\nworst: baseline\nwhat you built: a flat line, a tree and a mean baseline scored on one fresh test split.",
    "require": {
      "re": /^(?=[\s\S]*prices\s*=\s*\[)(?=[\s\S]*def\s+build_tree\s*\()(?=[\s\S]*def\s+predict_tree\s*\()(?=[\s\S]*default_rng\s*\()(?=[\s\S]*["']worst:["'])(?=[\s\S]*what you built)/,
      "message": "Prepare rows with seed 5, fit the flat line, tree and baseline, print the three test errors, the worst and the closing line."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "your own question and branches",
    "ref": {
      "title": "question tree",
      "text": "A yes or no tree stores a question at each fork and an animal guess at each leaf.",
      "code": "tree = {\"question\": \"does it bark?\", \"yes\": \"dog\", \"no\": \"cat\"}",
      "line": "A yes or no tree stores a question at each fork and an animal guess at each leaf"
    },
    "lesson": {
      "lead": "Project 4 is a question tree game. Start with one question node: it holds a question, a yes branch and a no branch.",
      "steps": [
        "Make a tree dict with question, yes and no keys.",
        "Set the yes branch to one animal and the no branch to another.",
        "Print the question and both branch guesses."
      ],
      "code": "tree = {\"question\": \"does it bark?\", \"yes\": \"dog\", \"no\": \"cat\"}\nprint(\"question:\", tree[\"question\"])\nprint(\"if yes:\", tree[\"yes\"])\nprint(\"if no:\", tree[\"no\"])",
      "tip": "The same dict holds the question and both answers. A branch can also hold another question, so the tree grows as deep as you need.",
      "output": "question: does it bark?\nif yes: dog\nif no: cat"
    },
    "task": "Set {{v:question}} = {{s:\"does it bark?\"}}, {{v:yes_answer}} = {{s:\"dog\"}} and {{v:no_answer}} = {{s:\"cat\"}}. Build tree with question, yes and no keys. Print {{s:\"question:\"}}, {{s:\"if yes:\"}} and {{s:\"if no:\"}} with the three values. Output: {{out:question: does it bark?\\nif yes: dog\\nif no: cat}}",
    "expected": "question: does it bark?\nif yes: dog\nif no: cat",
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "intro": "Choose your own question and two branch answers, then print the tree.",
    "require": {
      "re": /(?=[\s\S]*\bquestion\s*=)(?=[\s\S]*\byes_answer\s*=)(?=[\s\S]*\bno_answer\s*=)(?=[\s\S]*\btree\s*=\s*\{)(?=[\s\S]*"question")(?=[\s\S]*"yes")(?=[\s\S]*"no")(?=[\s\S]*print\s*\()/,
      "message": "Build a tree dict with question, yes and no keys and print the question and both branches."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "follow the answers",
    "ref": {
      "title": "follow answers",
      "text": "Start at the tree root and move to the yes or no branch for each answer in turn.",
      "code": "node = tree\nfor answer in answers:\n    if answer == \"yes\":\n        node = node[\"yes\"]\n    else:\n        node = node[\"no\"]",
      "line": "Start at the tree root and move to the yes or no branch for each answer in turn"
    },
    "lesson": {
      "lead": "Walk the tree one answer at a time. At each question, print the question and answer, then move to the matching branch.",
      "steps": [
        "Make a tree whose root has a question, a yes branch with one more question and a no branch with a leaf.",
        "Set answers to a list of two yes or no strings.",
        "Loop over answers, print the current question and answer, and move to the yes or no branch.",
        "Print the final node as the guess."
      ],
      "code": "tree = {\n    \"question\": \"is it a pet?\",\n    \"yes\": {\"question\": \"does it bark?\", \"yes\": \"dog\", \"no\": \"cat\"},\n    \"no\": \"elephant\"\n}\nanswers = [\"yes\", \"no\"]\nnode = tree\nfor answer in answers:\n    print(node[\"question\"], \"->\", answer)\n    if answer == \"yes\":\n        node = node[\"yes\"]\n    else:\n        node = node[\"no\"]\nprint(\"i guess:\", node)",
      "tip": "Each answer moves the pointer down one level. Two answers take the root question and its next question to the leaf cat.",
      "output": "is it a pet? -> yes\ndoes it bark? -> no\ni guess: cat"
    },
    "task": "Use a tree whose root asks {{s:\"does it have wings?\"}}. Its yes branch asks {{s:\"does it swim?\"}} with leaves {{s:\"duck\"}} and {{s:\"owl\"}}, and its no branch is {{s:\"elephant\"}}. Follow {{v:answers}} set to {{s:\"yes\"}} twice. Print each question with its answer and the final guess: {{out:does it have wings? -> yes\\ndoes it swim? -> yes\\ni guess: duck}}",
    "expected": "does it have wings? -> yes\ndoes it swim? -> yes\ni guess: duck",
    "hint": "Put the second question in the yes branch of the root. Loop over the answers, print the question and answer, and move to the chosen branch.",
    "require": {
      "re": /(?=[\s\S]*for\s+answer\s+in)(?=[\s\S]*print\s*\()/,
      "message": "Loop over the answers, print each question with its answer and move to the chosen branch."
    }
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "your own question tree",
    "ref": {
      "title": "leaf guess",
      "text": "A leaf is a plain animal word instead of a dict. Print that word as one clear guess line.",
      "code": "node = tree\nfor answer in answers:\n    if answer == \"yes\":\n        node = node[\"yes\"]\n    else:\n        node = node[\"no\"]\nprint(\"i guess:\", node)",
      "line": "A leaf is a plain animal word instead of a dict"
    },
    "lesson": {
      "lead": "Follow two answers until the tree reaches a leaf. A leaf is a plain animal word, so printing it ends the round.",
      "steps": [
        "Make a short question tree with one question whose yes branch is a leaf and no branch is another question.",
        "Set answers to two strings that lead to a leaf.",
        "Move down the tree without printing every move, then print the reached leaf message and the guess."
      ],
      "code": "tree = {\n    \"question\": \"does it have wings?\",\n    \"yes\": \"eagle\",\n    \"no\": {\"question\": \"does it live in water?\", \"yes\": \"whale\", \"no\": \"elephant\"}\n}\nanswers = [\"no\", \"yes\"]\nnode = tree\nfor answer in answers:\n    if answer == \"yes\":\n        node = node[\"yes\"]\n    else:\n        node = node[\"no\"]\nprint(\"you reached a leaf.\")\nprint(\"i guess:\", node)",
      "tip": "The leaf holds a word, not another question. The answers no then yes lead to whale.",
      "output": "you reached a leaf.\ni guess: whale"
    },
    "task": "Set {{v:question}} = {{s:\"does it have wings?\"}}, {{v:yes_leaf}} = {{s:\"eagle\"}}, {{v:no_leaf}} = {{s:\"elephant\"}} and {{v:answer}} = {{s:\"no\"}}. Build tree with question, yes and no keys. Follow the tree once with answers = [answer], print {{s:\"question:\"}} and {{s:\"answer:\"}} for the step, then print {{s:\"you reached a leaf.\"}} and {{s:\"i guess:\"}} with the leaf. Output: {{out:question: does it have wings?\\nanswer: no\\nyou reached a leaf.\\ni guess: elephant}}",
    "expected": "question: does it have wings?\nanswer: no\nyou reached a leaf.\ni guess: elephant",
    "hint": "Use the named values and the requested logic, then print the shown lines.",
    "intro": "Choose your own question and leaf answers, follow your answers and print the guess.",
    "require": {
      "re": /(?=[\s\S]*\bquestion\s*=)(?=[\s\S]*\byes_leaf\s*=)(?=[\s\S]*\bno_leaf\s*=)(?=[\s\S]*\banswer\s*=)(?=[\s\S]*\btree\s*=\s*\{)(?=[\s\S]*"question")(?=[\s\S]*"yes")(?=[\s\S]*"no")(?=[\s\S]*for\s+step\s+in\s+)(?=[\s\S]*print\s*\()/,
      "message": "Build a tree dict with question, yes and no keys, follow your answer and print the question, answer and guess."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "play the animal tree game",
    "ref": {
      "title": "animal tree game",
      "text": "A full game walks a three-question tree, prints each question and answer, and ends with one animal guess.",
      "code": "tree = {\"question\": \"is it a pet?\", \"yes\": {\"question\": \"does it bark?\", \"yes\": {\"question\": \"is it small?\", \"yes\": \"corgi\", \"no\": \"hound\"}, \"no\": {\"question\": \"does it purr?\", \"yes\": \"cat\", \"no\": \"rabbit\"}}, \"no\": {\"question\": \"does it live in water?\", \"yes\": {\"question\": \"is it very big?\", \"yes\": \"whale\", \"no\": \"goldfish\"}, \"no\": {\"question\": \"can it fly?\", \"yes\": \"eagle\", \"no\": \"elephant\"}}}\nanswers = [\"yes\", \"no\", \"yes\"]\nnode = tree\nfor answer in answers:\n    print(node[\"question\"], answer)\n    node = node[answer]",
      "line": "A full game walks a three-question tree, prints each question and answer, and ends with one…"
    },
    "lesson": {
      "lead": "Now play the full game. The tree has three questions on every path. Change answers at the top and press run again to choose another path.",
      "steps": [
        "Keep the three-question tree with eight animals at its leaves.",
        "Set answers to three yes or no strings.",
        "Loop over the answers, print each question and answer and follow the chosen branch.",
        "Print one guess line and a short play-again line."
      ],
      "code": "tree = {\n    \"question\": \"is it a pet?\",\n    \"yes\": {\n        \"question\": \"does it bark?\",\n        \"yes\": {\n            \"question\": \"is it small?\",\n            \"yes\": \"corgi\",\n            \"no\": \"hound\"\n        },\n        \"no\": {\n            \"question\": \"does it purr?\",\n            \"yes\": \"cat\",\n            \"no\": \"rabbit\"\n        }\n    },\n    \"no\": {\n        \"question\": \"does it live in water?\",\n        \"yes\": {\n            \"question\": \"is it very big?\",\n            \"yes\": \"whale\",\n            \"no\": \"goldfish\"\n        },\n        \"no\": {\n            \"question\": \"can it fly?\",\n            \"yes\": \"eagle\",\n            \"no\": \"elephant\"\n        }\n    }\n}\nanswers = [\"yes\", \"no\", \"yes\"]\nnode = tree\nstep = 1\nfor answer in answers:\n    print(f\"question {step}: {node['question']}\")\n    print(f\"your answer: {answer}\")\n    if answer == \"yes\":\n        node = node[\"yes\"]\n    else:\n        node = node[\"no\"]\n    step = step + 1\nprint(f\"i guess: {node}\")\nprint(\"play again: change answers and press run.\")",
      "tip": "The answers yes, no, yes follow pet, no bark, yes purr to cat. Try no, yes, yes to reach whale.",
      "output": "question 1: is it a pet?\nyour answer: yes\nquestion 2: does it bark?\nyour answer: no\nquestion 3: does it purr?\nyour answer: yes\ni guess: cat\nplay again: change answers and press run."
    },
    "task": "Play the same game with {{v:answers}} set to {{s:\"no\"}}, {{s:\"yes\"}}, {{s:\"no\"}}. Print each question, your answer, the guess and the play-again line: {{out:question 1: is it a pet?\\nyour answer: no\\nquestion 2: does it live in water?\\nyour answer: yes\\nquestion 3: is it very big?\\nyour answer: no\\ni guess: goldfish\\nplay again: change answers and press run.}}",
    "expected": "question 1: is it a pet?\nyour answer: no\nquestion 2: does it live in water?\nyour answer: yes\nquestion 3: is it very big?\nyour answer: no\ni guess: goldfish\nplay again: change answers and press run.",
    "hint": "Keep the tree and loop. Set answers to no, yes and no; the path is not a pet, lives in water, not very big.",
    "require": {
      "re": /(?=[\s\S]*tree\s*=\s*\{)(?=[\s\S]*for\s+answer\s+in\s+answers)(?=[\s\S]*play again)/,
      "message": "Walk the full tree with the new answers, print each question and answer, the guess and the play-again line."
    }
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "shell and eight arms tree",
    "intro": "Build your own two-question tree, follow your answers and print your guess.",
    "task": "Set {{v:q1}} = {{s:\"does it fly?\"}}, {{v:yes1}} = {{s:\"bird\"}}, {{v:q2}} = {{s:\"does it swim?\"}}, {{v:yes2}} = {{s:\"fish\"}}, {{v:no2}} = {{s:\"cat\"}} and {{v:answers}} = [{{s:\"no\"}}, {{s:\"yes\"}}]. Make tree with two yes or no questions and three different answers: question q1, yes branch yes1, and no branch a second question q2 with yes2 and no2. Follow answers, printing {{s:\"question:\"}} and {{s:\"answer:\"}} at each question, then print {{s:\"you reached a leaf.\"}}, {{s:\"guess:\"}} and {{s:\"play again: change answers and press run.\"}}. Output: {{out:question: does it fly?\\nanswer: no\\nquestion: does it swim?\\nanswer: yes\\nyou reached a leaf.\\nguess: fish\\nplay again: change answers and press run.}}",
    "expected": "question: does it fly?\nanswer: no\nquestion: does it swim?\nanswer: yes\nyou reached a leaf.\nguess: fish\nplay again: change answers and press run.",
    "require": {
      "re": /(?=[\s\S]*\bq1\s*=)(?=[\s\S]*\byes1\s*=)(?=[\s\S]*\bq2\s*=)(?=[\s\S]*\byes2\s*=)(?=[\s\S]*\bno2\s*=)(?=[\s\S]*\banswers\s*=\s*\[)(?=[\s\S]*\btree\s*=\s*\{)(?=[\s\S]*for\s+answer\s+in\s+answers)(?=[\s\S]*isinstance\s*\(\s*node\s*,\s*dict\s*\))(?=[\s\S]*"yes")(?=[\s\S]*"no")(?=[\s\S]*print\s*\()/,
      "message": "Build a nested tree dict, loop over answers, then print the leaf line, guess and play-again line."
    },
    "hint": "Use the named values and the requested logic, then print the shown lines."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "wrap the chosen tree in a bundle",
    "ref": {
      "title": "ship bundle",
      "text": "A shipped tree carries everything the door needs: a version, a date, settings, scaling numbers, the tree dict, the training range and the test error.",
      "code": "bundle = {\n    \"version\": version,\n    \"date\": date,\n    \"settings\": {\"model\": \"tree\", \"feature\": \"size\", \"unit\": \"dollars\"},\n    \"scaling\": {\"mean\": mean, \"std\": std},\n    \"tree\": tree,\n    \"range\": {\"min\": min_size, \"max\": max_size},\n    \"test_error\": round(test_mae, 2),\n}",
      "line": "A shipped tree carries everything the door needs: a version, a date, settings, scaling…"
    },
    "lesson": {
      "lead": "Project 5 ships the chosen depth 1 tree. Put its settings, scaling numbers, tree, range, version and test error into one bundle dict. Print the parts and the test error.",
      "steps": [
        "Prepare the sample rows and fit the depth 1 tree on the scaled train sizes, as in the helper pack_bundle.",
        "Write pack_bundle(text, version, date) returning the bundle with version, date, settings, scaling, tree, range and test_error.",
        "Set bundle = pack_bundle(csv_text, 1, \"2026-12-16\") and print keys, version, scaling mean, scaling std, tree threshold and test error."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(text, seed=7):\n    raw_page = pd.read_csv(io.StringIO(text))\n    raw_page[\"price\"] = raw_page[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(raw_page))\n    cut = int(len(raw_page) * 0.7)\n    return raw_page.iloc[order[:cut]].reset_index(drop=True), raw_page.iloc[order[cut:]].reset_index(drop=True)\ndef sse(raw_sheet):\n    if len(raw_sheet) == 0:\n        return 0.0\n    mean = float(np.mean(raw_sheet))\n    return float(((raw_sheet - mean) ** 2).sum())\ndef best_split(raw_chart, next_briefing):\n    xs = np.unique(raw_chart)\n    next_digest = None\n    for raw_binder in range(len(xs) - 1):\n        th = float((xs[raw_binder] + xs[raw_binder + 1]) / 2)\n        err = sse(next_briefing[raw_chart <= th]) + sse(next_briefing[raw_chart > th])\n        if next_digest is None or err < next_digest[0]:\n            next_digest = (err, th)\n    return None if next_digest is None else next_digest[1]\ndef build_tree(raw_chart, next_briefing, depth=0, max_depth=1, min_rows=2):\n    if depth >= max_depth or len(raw_chart) < 2 * min_rows:\n        return float(np.mean(next_briefing))\n    th = best_split(raw_chart, next_briefing)\n    if th is None:\n        return float(np.mean(next_briefing))\n    return {\"feature\": \"size\", \"threshold\": th, \"depth\": depth, \"left\": build_tree(raw_chart[raw_chart <= th], next_briefing[raw_chart <= th], depth + 1, max_depth, min_rows), \"right\": build_tree(raw_chart[raw_chart > th], next_briefing[raw_chart > th], depth + 1, max_depth, min_rows)}\ndef predict_tree(node, next_review):\n    if not isinstance(node, dict):\n        return float(node)\n    if next_review <= node[\"threshold\"]:\n        return predict_tree(node[\"left\"], next_review)\n    return predict_tree(node[\"right\"], next_review)\ndef pack_bundle(text, version, date):\n    train, test = prepare_model(text)\n    x_train = train[\"size\"].to_numpy(float)\n    y_train = train[\"price\"].to_numpy(float)\n    x_test = test[\"size\"].to_numpy(float)\n    y_test = test[\"price\"].to_numpy(float)\n    mean = float(x_train.mean())\n    std = float(x_train.std())\n    z_train = (x_train - mean) / std\n    tree = build_tree(z_train, y_train, 0, 1)\n    z_test = (x_test - mean) / std\n    test_mae = float(np.abs(np.array([predict_tree(tree, next_memo) for next_memo in z_test]) - y_test).mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"tree\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"tree\": tree,\n        \"range\": {\"min\": float(x_train.min()), \"max\": float(x_train.max())},\n        \"test_error\": round(test_mae, 2),\n    }\ndef predict_scaled(bundle, next_statement):\n    next_invoice = (next_statement - bundle[\"scaling\"][\"mean\"]) / bundle[\"scaling\"][\"std\"]\n    return round(float(predict_tree(bundle[\"tree\"], next_invoice)), 2)\nbundle = pack_bundle(csv_text, 1, \"2026-12-16\")\nprint(\"keys:\", list(bundle.keys()))\nprint(\"version:\", bundle[\"version\"])\nprint(\"scaling mean:\", round(bundle[\"scaling\"][\"mean\"], 4))\nprint(\"scaling std:\", round(bundle[\"scaling\"][\"std\"], 4))\nprint(\"tree threshold:\", round(bundle[\"tree\"][\"threshold\"], 4))\nprint(\"test error:\", bundle[\"test_error\"])",
      "tip": "The bundle holds seven keys. Version is 1, scaling mean is 8.3636, scaling std is 4.941, the scaled root threshold is 0.0276 and the test error is 2.0.",
      "output": "keys: ['version', 'date', 'settings', 'scaling', 'tree', 'range', 'test_error']\nversion: 1\nscaling mean: 8.3636\nscaling std: 4.941\ntree threshold: 0.0276\ntest error: 2.0"
    },
    "task": "Use the CSV from lesson {{n:11}} and {{fn:pack_bundle}} with version {{n:1}} and date {{s:\"2026-12-16\"}}. Print the bundle keys, version, scaling mean, scaling std, scaled tree threshold and test error: {{out:keys: ['version', 'date', 'settings', 'scaling', 'tree', 'range', 'test_error']\\nversion: 1\\nscaling mean: 8.3636\\nscaling std: 4.941\\ntree threshold: 0.0276\\ntest error: 2.0}}",
    "expected": "keys: ['version', 'date', 'settings', 'scaling', 'tree', 'range', 'test_error']\nversion: 1\nscaling mean: 8.3636\nscaling std: 4.941\ntree threshold: 0.0276\ntest error: 2.0",
    "hint": "pack_bundle returns version, date, settings, scaling, tree, range and test_error. Scale the size values before fitting the shipped tree.",
    "require": {
      "re": /(?=[\s\S]*def\s+pack_bundle\s*\()(?=[\s\S]*test_error)/,
      "message": "Build the bundle with scaling numbers, tree, version, date, range and test error, then print its parts."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "save the bundle and open one safe door",
    "ref": {
      "title": "ModelDoor tree",
      "text": "Wrap the bundle in one class.",
      "code": "class ModelDoor:\n    def __init__(self, bundle):\n        self.bundle = bundle\n    def predict_row(self, row):\n        ...  # checks, scale, predict_tree, return (value, unit)",
      "line": "Wrap the bundle in one class"
    },
    "lesson": {
      "lead": "Save the bundle to a JSON file, read it back, and put it behind one safe door class. Call the door with a new row and check that the loaded copy works.",
      "steps": [
        "Build bundle with version 1 and date 2026-12-16. Write it to projects5_model.json with json.dump and load it into loaded.",
        "Define class ModelDoor with __init__, predict_row with missing, text and above-largest checks, scaling with loaded numbers, and predict_tree.",
        "Set door = ModelDoor(loaded), print \"saved projects5_model.json\", \"loaded version:\", loaded[\"version\"], and \"row 3.5:\", door.predict_row({\"size\": 3.5})."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(text, seed=7):\n    next_atlas = pd.read_csv(io.StringIO(text))\n    next_atlas[\"price\"] = next_atlas[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(next_atlas))\n    cut = int(len(next_atlas) * 0.7)\n    return next_atlas.iloc[order[:cut]].reset_index(drop=True), next_atlas.iloc[order[cut:]].reset_index(drop=True)\ndef sse(next_outline):\n    if len(next_outline) == 0:\n        return 0.0\n    mean = float(np.mean(next_outline))\n    return float(((next_outline - mean) ** 2).sum())\ndef best_split(next_draft, next_sketch):\n    xs = np.unique(next_draft)\n    next_note = None\n    for next_parcel in range(len(xs) - 1):\n        th = float((xs[next_parcel] + xs[next_parcel + 1]) / 2)\n        err = sse(next_sketch[next_draft <= th]) + sse(next_sketch[next_draft > th])\n        if next_note is None or err < next_note[0]:\n            next_note = (err, th)\n    return None if next_note is None else next_note[1]\ndef build_tree(next_draft, next_sketch, depth=0, max_depth=1, min_rows=2):\n    if depth >= max_depth or len(next_draft) < 2 * min_rows:\n        return float(np.mean(next_sketch))\n    th = best_split(next_draft, next_sketch)\n    if th is None:\n        return float(np.mean(next_sketch))\n    return {\"feature\": \"size\", \"threshold\": th, \"depth\": depth, \"left\": build_tree(next_draft[next_draft <= th], next_sketch[next_draft <= th], depth + 1, max_depth, min_rows), \"right\": build_tree(next_draft[next_draft > th], next_sketch[next_draft > th], depth + 1, max_depth, min_rows)}\ndef predict_tree(node, next_sheet):\n    if not isinstance(node, dict):\n        return float(node)\n    if next_sheet <= node[\"threshold\"]:\n        return predict_tree(node[\"left\"], next_sheet)\n    return predict_tree(node[\"right\"], next_sheet)\ndef pack_bundle(text, version, date):\n    train, test = prepare_model(text)\n    x_train = train[\"size\"].to_numpy(float)\n    y_train = train[\"price\"].to_numpy(float)\n    x_test = test[\"size\"].to_numpy(float)\n    y_test = test[\"price\"].to_numpy(float)\n    mean = float(x_train.mean())\n    std = float(x_train.std())\n    z_train = (x_train - mean) / std\n    tree = build_tree(z_train, y_train, 0, 1)\n    z_test = (x_test - mean) / std\n    test_mae = float(np.abs(np.array([predict_tree(tree, next_chart) for next_chart in z_test]) - y_test).mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"tree\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"tree\": tree,\n        \"range\": {\"min\": float(x_train.min()), \"max\": float(x_train.max())},\n        \"test_error\": round(test_mae, 2),\n    }\ndef predict_scaled(bundle, top_briefing):\n    top_digest = (top_briefing - bundle[\"scaling\"][\"mean\"]) / bundle[\"scaling\"][\"std\"]\n    return round(float(predict_tree(bundle[\"tree\"], top_digest)), 2)\nclass ModelDoor:\n    def __init__(self, bundle):\n        self.bundle = bundle\n    def predict_row(self, row):\n        top_briefing = row.get(\"size\")\n        if top_briefing is None:\n            raise ValueError(\"missing value: size is required\")\n        try:\n            number = float(top_briefing)\n        except (TypeError, ValueError):\n            raise ValueError(\"size must be a number, got: \" + repr(top_briefing))\n        top_bulletin = self.bundle[\"range\"][\"max\"]\n        if number > top_bulletin:\n            raise ValueError(f\"size {number} is above the largest size the model saw ({top_bulletin}), so the answer would be a guess\")\n        return predict_scaled(self.bundle, number), self.bundle[\"settings\"][\"unit\"]\nbundle = pack_bundle(csv_text, 1, \"2026-12-16\")\nwith open(\"projects5_model.json\", \"w\") as next_docket:\n    json.dump(bundle, next_docket)\nwith open(\"projects5_model.json\") as next_docket:\n    loaded = json.load(next_docket)\ndoor = ModelDoor(loaded)\nprint(\"saved projects5_model.json\")\nprint(\"loaded version:\", loaded[\"version\"])\nprint(\"row 3.5:\", door.predict_row({\"size\": 3.5}))",
      "tip": "The saved file loads with version 1 and all its scaling numbers. The door scales row 3.5, walks the tree to its left leaf, and returns 10.17 dollars.",
      "output": "saved projects5_model.json\nloaded version: 1\nrow 3.5: (10.17, 'dollars')"
    },
    "task": "Using {{fn:pack_bundle}} from lesson {{n:21}}, save the bundle as JSON to {{s:\"projects5_task.json\"}}, load it back and wrap it in a {{fn:ModelDoor}} class with {{fn:predict_row}}. Print the saved message, loaded version and the prediction for size {{n:4.0}}: {{out:saved projects5_task.json\\nloaded version: 1\\nrow 4.0: (9.17, 'dollars')}}",
    "expected": "saved projects5_task.json\nloaded version: 1\nrow 4.0: (9.17, 'dollars')",
    "hint": "Use json.dump and json.load. ModelDoor.predict_row checks the size, scales it with the bundle numbers, walks the tree and returns the answer with its unit.",
    "require": {
      "re": /^(?=[\s\S]*def\s+pack_bundle\s*\()(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*class\s+ModelDoor)/,
      "message": "Save and load the task bundle, wrap it in ModelDoor with its checks, and predict row 4.0."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "predict three new rows and refuse one bad row",
    "ref": {
      "title": "three rows and a refusal",
      "text": "Send three new rows through the same door and collect the answers. For a bad row the door raises ValueError, and the caller catches it and prints the clear message.",
      "code": "try:\n    door.predict_row({\"size\": 99.0})\nexcept ValueError as err:\n    print(\"refused:\", err)",
      "line": "Send three new rows through the same door and collect the answers"
    },
    "lesson": {
      "lead": "Predict three new sizes through the door, print each answer with its unit and the mean answer. Then send one size above the training range and catch the clear refusal message.",
      "steps": [
        "Build the sample bundle, wrap it in ModelDoor, and loop over sizes [3.5, 9.5, 14.0].",
        "For each size call door.predict_row({\"size\": size}), print \"size\", size, \"answer:\", value, unit, and collect value in answered.",
        "Print the mean of answered rounded to 2.",
        "In try/except ValueError send size 99.0 to the door and print \"refused:\", err."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(top_bundle, seed=7):\n    top_folder = pd.read_csv(io.StringIO(top_bundle))\n    top_folder[\"price\"] = top_folder[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(top_folder))\n    cut = int(len(top_folder) * 0.7)\n    return top_folder.iloc[order[:cut]].reset_index(drop=True), top_folder.iloc[order[cut:]].reset_index(drop=True)\ndef sse(top_binder):\n    if len(top_binder) == 0:\n        return 0.0\n    mean = float(np.mean(top_binder))\n    return float(((top_binder - mean) ** 2).sum())\ndef best_split(top_album, top_atlas):\n    xs = np.unique(top_album)\n    top_outline = None\n    for top_folio in range(len(xs) - 1):\n        th = float((xs[top_folio] + xs[top_folio + 1]) / 2)\n        err = sse(top_atlas[top_album <= th]) + sse(top_atlas[top_album > th])\n        if top_outline is None or err < top_outline[0]:\n            top_outline = (err, th)\n    return None if top_outline is None else top_outline[1]\ndef build_tree(top_album, top_atlas, depth=0, max_depth=1, min_rows=2):\n    if depth >= max_depth or len(top_album) < 2 * min_rows:\n        return float(np.mean(top_atlas))\n    th = best_split(top_album, top_atlas)\n    if th is None:\n        return float(np.mean(top_atlas))\n    return {\"feature\": \"size\", \"threshold\": th, \"depth\": depth, \"left\": build_tree(top_album[top_album <= th], top_atlas[top_album <= th], depth + 1, max_depth, min_rows), \"right\": build_tree(top_album[top_album > th], top_atlas[top_album > th], depth + 1, max_depth, min_rows)}\ndef predict_tree(node, value):\n    if not isinstance(node, dict):\n        return float(node)\n    if value <= node[\"threshold\"]:\n        return predict_tree(node[\"left\"], value)\n    return predict_tree(node[\"right\"], value)\ndef pack_bundle(top_bundle, version, date):\n    train, test = prepare_model(top_bundle)\n    x_train = train[\"size\"].to_numpy(float)\n    y_train = train[\"price\"].to_numpy(float)\n    x_test = test[\"size\"].to_numpy(float)\n    y_test = test[\"price\"].to_numpy(float)\n    mean = float(x_train.mean())\n    std = float(x_train.std())\n    z_train = (x_train - mean) / std\n    tree = build_tree(z_train, y_train, 0, 1)\n    z_test = (x_test - mean) / std\n    test_mae = float(np.abs(np.array([predict_tree(tree, top_note) for top_note in z_test]) - y_test).mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"tree\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"tree\": tree,\n        \"range\": {\"min\": float(x_train.min()), \"max\": float(x_train.max())},\n        \"test_error\": round(test_mae, 2),\n    }\ndef predict_scaled(bundle, top_page):\n    top_sheet = (top_page - bundle[\"scaling\"][\"mean\"]) / bundle[\"scaling\"][\"std\"]\n    return round(float(predict_tree(bundle[\"tree\"], top_sheet)), 2)\nclass ModelDoor:\n    def __init__(self, bundle):\n        self.bundle = bundle\n    def predict_row(self, row):\n        top_page = row.get(\"size\")\n        if top_page is None:\n            raise ValueError(\"missing value: size is required\")\n        try:\n            number = float(top_page)\n        except (TypeError, ValueError):\n            raise ValueError(\"size must be a number, got: \" + repr(top_page))\n        top_chart = self.bundle[\"range\"][\"max\"]\n        if number > top_chart:\n            raise ValueError(f\"size {number} is above the largest size the model saw ({top_chart}), so the answer would be a guess\")\n        return predict_scaled(self.bundle, number), self.bundle[\"settings\"][\"unit\"]\nbundle = pack_bundle(csv_text, 1, \"2026-12-16\")\ndoor = ModelDoor(bundle)\nanswered = []\nfor size in [3.5, 9.5, 14.0]:\n    value, unit = door.predict_row({\"size\": size})\n    answered.append(value)\n    print(\"size\", size, \"answer:\", value, unit)\nprint(\"mean answer:\", round(float(np.mean(answered)), 2))\ntry:\n    door.predict_row({\"size\": 99.0})\nexcept ValueError as err:\n    print(\"refused:\", err)",
      "tip": "Rows 3.5, 9.5 and 14.0 return 10.17, 24.0 and 24.0 dollars, with mean 19.39. Size 99.0 is refused because it is above the largest size the model saw (16.0).",
      "output": "size 3.5 answer: 10.17 dollars\nsize 9.5 answer: 24.0 dollars\nsize 14.0 answer: 24.0 dollars\nmean answer: 19.39\nrefused: size 99.0 is above the largest size the model saw (16.0), so the answer would be a guess"
    },
    "task": "Using the saved bundle from lesson {{n:22}}, predict sizes {{n:2.5}}, {{n:10.5}} and {{n:15.0}} through {{fn:ModelDoor}} and print each answer with its unit and the mean answer. Then try size {{n:80.0}} and catch the {{fn:ValueError}} with its refusal message: {{out:size 2.5 answer: 9.17 dollars\\nsize 10.5 answer: 23.0 dollars\\nsize 15.0 answer: 23.0 dollars\\nmean answer: 18.39\\nrefused: size 80.0 is above the largest size the model saw (16.0), so the answer would be a guess}}",
    "expected": "size 2.5 answer: 9.17 dollars\nsize 10.5 answer: 23.0 dollars\nsize 15.0 answer: 23.0 dollars\nmean answer: 18.39\nrefused: size 80.0 is above the largest size the model saw (16.0), so the answer would be a guess",
    "hint": "Collect the three values in a list, print each line and round their mean with np.mean. Send 80.0 inside try/except ValueError and print the error.",
    "require": {
      "re": /(?=[\s\S]*class\s+ModelDoor)(?=[\s\S]*except\s+ValueError)/,
      "message": "Predict the three sizes through the door, print each answer and the mean, then catch the refusal for 80.0."
    }
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "write the report to a JSON file",
    "ref": {
      "title": "report JSON",
      "text": "A small report dict carries the model version, the rows answered, the mean answer and the error gap. load, and check the gap is still there.",
      "code": "report = {\"model_version\": bundle[\"version\"], \"rows_answered\": 3, \"mean_answer\": mean_answer, \"error_gap\": bundle[\"test_error\"]}\nwith open(\"projects5_report.json\", \"w\") as spare_briefing:\n    json.dump(report, spare_briefing)",
      "line": "A small report dict carries the model version, the rows answered, the mean answer and the…"
    },
    "lesson": {
      "lead": "Write a small report for the three new predictions to a JSON file. Include the model version, answered rows, mean answer and error gap. Read the file back and print its contents.",
      "steps": [
        "Build the sample bundle and door, predict sizes [3.5, 9.5, 14.0], and store the mean answer rounded to 2.",
        "Build report = {\"model_version\": bundle[\"version\"], \"rows_answered\": 3, \"mean_answer\": mean_answer, \"error_gap\": bundle[\"test_error\"]}.",
        "Save it to projects5_report.json with json.dump, load it into back, and print saved file name, report read back and json gap."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(side_ticket, seed=7):\n    side_parcel = pd.read_csv(io.StringIO(side_ticket))\n    side_parcel[\"price\"] = side_parcel[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(side_parcel))\n    cut = int(len(side_parcel) * 0.7)\n    return side_parcel.iloc[order[:cut]].reset_index(drop=True), side_parcel.iloc[order[cut:]].reset_index(drop=True)\ndef sse(side_shipment):\n    if len(side_shipment) == 0:\n        return 0.0\n    mean = float(np.mean(side_shipment))\n    return float(((side_shipment - mean) ** 2).sum())\ndef best_split(side_batch, side_bundle):\n    xs = np.unique(side_batch)\n    side_folder = None\n    for side_roster in range(len(xs) - 1):\n        th = float((xs[side_roster] + xs[side_roster + 1]) / 2)\n        err = sse(side_bundle[side_batch <= th]) + sse(side_bundle[side_batch > th])\n        if side_folder is None or err < side_folder[0]:\n            side_folder = (err, th)\n    return None if side_folder is None else side_folder[1]\ndef build_tree(side_batch, side_bundle, depth=0, max_depth=1, min_rows=2):\n    if depth >= max_depth or len(side_batch) < 2 * min_rows:\n        return float(np.mean(side_bundle))\n    th = best_split(side_batch, side_bundle)\n    if th is None:\n        return float(np.mean(side_bundle))\n    return {\"feature\": \"size\", \"threshold\": th, \"depth\": depth, \"left\": build_tree(side_batch[side_batch <= th], side_bundle[side_batch <= th], depth + 1, max_depth, min_rows), \"right\": build_tree(side_batch[side_batch > th], side_bundle[side_batch > th], depth + 1, max_depth, min_rows)}\ndef predict_tree(node, side_atlas):\n    if not isinstance(node, dict):\n        return float(node)\n    if side_atlas <= node[\"threshold\"]:\n        return predict_tree(node[\"left\"], side_atlas)\n    return predict_tree(node[\"right\"], side_atlas)\ndef pack_bundle(side_ticket, version, date):\n    train, test = prepare_model(side_ticket)\n    x_train = train[\"size\"].to_numpy(float)\n    y_train = train[\"price\"].to_numpy(float)\n    x_test = test[\"size\"].to_numpy(float)\n    y_test = test[\"price\"].to_numpy(float)\n    mean = float(x_train.mean())\n    std = float(x_train.std())\n    z_train = (x_train - mean) / std\n    tree = build_tree(z_train, y_train, 0, 1)\n    z_test = (x_test - mean) / std\n    test_mae = float(np.abs(np.array([predict_tree(tree, side_outline) for side_outline in z_test]) - y_test).mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"tree\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"tree\": tree,\n        \"range\": {\"min\": float(x_train.min()), \"max\": float(x_train.max())},\n        \"test_error\": round(test_mae, 2),\n    }\ndef predict_scaled(bundle, side_draft):\n    side_sketch = (side_draft - bundle[\"scaling\"][\"mean\"]) / bundle[\"scaling\"][\"std\"]\n    return round(float(predict_tree(bundle[\"tree\"], side_sketch)), 2)\nclass ModelDoor:\n    def __init__(self, bundle):\n        self.bundle = bundle\n    def predict_row(self, side_note):\n        side_draft = side_note.get(\"size\")\n        if side_draft is None:\n            raise ValueError(\"missing value: size is required\")\n        try:\n            number = float(side_draft)\n        except (TypeError, ValueError):\n            raise ValueError(\"size must be a number, got: \" + repr(side_draft))\n        side_page = self.bundle[\"range\"][\"max\"]\n        if number > side_page:\n            raise ValueError(f\"size {number} is above the largest size the model saw ({side_page}), so the answer would be a guess\")\n        return predict_scaled(self.bundle, number), self.bundle[\"settings\"][\"unit\"]\nbundle = pack_bundle(csv_text, 1, \"2026-12-16\")\ndoor = ModelDoor(bundle)\nanswered = []\nfor side_digest in [3.5, 9.5, 14.0]:\n    side_atlas, unit = door.predict_row({\"size\": side_digest})\n    answered.append(side_atlas)\nmean_answer = round(float(np.mean(answered)), 2)\nreport = {\"model_version\": bundle[\"version\"], \"rows_answered\": 3, \"mean_answer\": mean_answer, \"error_gap\": bundle[\"test_error\"]}\nwith open(\"projects5_report.json\", \"w\") as side_statement:\n    json.dump(report, side_statement)\nwith open(\"projects5_report.json\") as side_statement:\n    back = json.load(side_statement)\nprint(\"saved projects5_report.json\")\nprint(\"report read back:\", back)\nprint(\"json gap:\", back[\"error_gap\"])",
      "tip": "The JSON file reads back with version 1, 3 rows answered, mean answer 19.39 and gap 2.0. Any program can now read the report without running the model again.",
      "output": "saved projects5_report.json\nreport read back: {'model_version': 1, 'rows_answered': 3, 'mean_answer': 19.39, 'error_gap': 2.0}\njson gap: 2.0"
    },
    "task": "Using {{fn:ModelDoor}} and the predictions from lesson {{n:23}}, build a report dictionary with model version, {{n:3}} rows answered, the mean answer and the error gap. Save it to {{s:\"projects5_task_report.json\"}}, load it back and print the saved message, the dictionary and its error gap: {{out:saved projects5_task_report.json\\nreport read back: {'model_version': 1, 'rows_answered': 3, 'mean_answer': 18.39, 'error_gap': 2.0}\\njson gap: 2.0}}",
    "expected": "saved projects5_task_report.json\nreport read back: {'model_version': 1, 'rows_answered': 3, 'mean_answer': 18.39, 'error_gap': 2.0}\njson gap: 2.0",
    "hint": "Put model_version, rows_answered, mean_answer and error_gap in a dict. Save with json.dump, read with json.load, and print the gap.",
    "require": {
      "re": /^(?=[\s\S]*class\s+ModelDoor)(?=[\s\S]*json\.dump\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*error_gap)/,
      "message": "Predict the rows, build the report dict, write it to JSON, read it back and print its gap."
    }
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "saved model with refusal",
    "intro": "Pack a version 2 bundle, open the safe door and write a small JSON report.",
    "task": "Build {{v:csv_text}} from sizes {{n:1}} to {{n:12}} and {{v:prices}} = {{s:\"[5, 8, 7, 9, 6, 8, 19, 22, 18, 21, 17, 20]\"}}. Pack a version {{n:2}} bundle dated {{s:\"2027-01-09\"}}, print its version, scaling mean and test error, save it to {{s:\"pf_models.json\"}} and load it. Predict sizes {{n:2.0}}, {{n:6.0}} and {{n:9.0}} with {{fn:ModelDoor}}, print each answer and the mean answer. Catch size {{n:40.0}} with a {{fn:ValueError}} and print the refusal. Save a JSON report with {{n:3}} rows, print its row count and the closing line: {{out:version: 2\\nscaling mean: 5.875\\ntest error: 1.0\\nsize 2.0 answer: 7.0 dollars\\nsize 6.0 answer: 7.0 dollars\\nsize 9.0 answer: 19.0 dollars\\nmean answer: 11.0\\nrefused: size 40.0 is above the largest size the model saw (11.0), so the answer would be a guess\\nreport rows: 3\\nwhat you built: a saved bundle, one safe door, three answers, one clear refusal and a json report.}}",
    "expected": "version: 2\nscaling mean: 5.875\ntest error: 1.0\nsize 2.0 answer: 7.0 dollars\nsize 6.0 answer: 7.0 dollars\nsize 9.0 answer: 19.0 dollars\nmean answer: 11.0\nrefused: size 40.0 is above the largest size the model saw (11.0), so the answer would be a guess\nreport rows: 3\nwhat you built: a saved bundle, one safe door, three answers, one clear refusal and a json report.",
    "require": {
      "re": /^(?=[\s\S]*prices\s*=\s*\[)(?=[\s\S]*csv_text\s*=)(?=[\s\S]*def\s+pack_bundle\s*\()(?=[\s\S]*class\s+ModelDoor)(?=[\s\S]*json\.load\s*\()(?=[\s\S]*what you built)/,
      "message": "Build and save the bundle, predict three rows through the door, catch one refusal, write and read the report, then print the closing line."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "a fixed sample check after any change",
    "ref": {
      "title": "sample check",
      "text": "Project 6 proves the shipped model still holds. Save a fixed sample of four rows with expected answers ahead of time. Check the bundle against it, then break a leaf on purpose and catch the failed check.",
      "code": "rows = json.load(f)\ngaps = np.abs(preds - expected)\nif float(gaps.max()) > 0.01:\n    raise ValueError(\"sample check failed\")",
      "line": "Project 6 proves the shipped model still holds"
    },
    "lesson": {
      "lead": "Project 6 proves the shipped model still holds. Save a fixed sample of four rows with expected answers ahead of time. Check the bundle against it, then break a leaf on purpose and catch the failed check.",
      "steps": [
        "Build the version 1 bundle from the sample CSV with pack_bundle.",
        "Set sample = [{\"size\": 2.0, \"expected\": 10.17}, {\"size\": 5.0, \"expected\": 10.17}, {\"size\": 12.0, \"expected\": 24.0}, {\"size\": 15.0, \"expected\": 24.0}] and save it to projects5_sample.json.",
        "Write check_sample(bundle, path) that loads the rows, computes abs(predict_scaled(bundle, row[\"size\"]) - row[\"expected\"]), raises ValueError(\"sample check failed\") if max gap > 0.01, and returns the mean gap.",
        "Print saved file, sample rows, sample check gap rounded to 4 and passed True. Make a deep copy broken, multiply its left leaf by 1.5, call check_sample inside try/except ValueError and print \"broken change caught:\", err."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(spare_ticket, seed=7):\n    spare_parcel = pd.read_csv(io.StringIO(spare_ticket))\n    spare_parcel[\"price\"] = spare_parcel[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(spare_parcel))\n    cut = int(len(spare_parcel) * 0.7)\n    return spare_parcel.iloc[order[:cut]].reset_index(drop=True), spare_parcel.iloc[order[cut:]].reset_index(drop=True)\ndef sse(spare_shipment):\n    if len(spare_shipment) == 0:\n        return 0.0\n    mean = float(np.mean(spare_shipment))\n    return float(((spare_shipment - mean) ** 2).sum())\ndef best_split(spare_batch, spare_bundle):\n    xs = np.unique(spare_batch)\n    spare_folder = None\n    for spare_roster in range(len(xs) - 1):\n        th = float((xs[spare_roster] + xs[spare_roster + 1]) / 2)\n        err = sse(spare_bundle[spare_batch <= th]) + sse(spare_bundle[spare_batch > th])\n        if spare_folder is None or err < spare_folder[0]:\n            spare_folder = (err, th)\n    return None if spare_folder is None else spare_folder[1]\ndef build_tree(spare_batch, spare_bundle, depth=0, max_depth=1, min_rows=2):\n    if depth >= max_depth or len(spare_batch) < 2 * min_rows:\n        return float(np.mean(spare_bundle))\n    th = best_split(spare_batch, spare_bundle)\n    if th is None:\n        return float(np.mean(spare_bundle))\n    return {\"feature\": \"size\", \"threshold\": th, \"depth\": depth, \"left\": build_tree(spare_batch[spare_batch <= th], spare_bundle[spare_batch <= th], depth + 1, max_depth, min_rows), \"right\": build_tree(spare_batch[spare_batch > th], spare_bundle[spare_batch > th], depth + 1, max_depth, min_rows)}\ndef predict_tree(node, spare_album):\n    if not isinstance(node, dict):\n        return float(node)\n    if spare_album <= node[\"threshold\"]:\n        return predict_tree(node[\"left\"], spare_album)\n    return predict_tree(node[\"right\"], spare_album)\ndef pack_bundle(spare_ticket, version, date):\n    train, test = prepare_model(spare_ticket)\n    x_train = train[\"size\"].to_numpy(float)\n    y_train = train[\"price\"].to_numpy(float)\n    x_test = test[\"size\"].to_numpy(float)\n    y_test = test[\"price\"].to_numpy(float)\n    mean = float(x_train.mean())\n    std = float(x_train.std())\n    z_train = (x_train - mean) / std\n    tree = build_tree(z_train, y_train, 0, 1)\n    z_test = (x_test - mean) / std\n    test_mae = float(np.abs(np.array([predict_tree(tree, spare_atlas) for spare_atlas in z_test]) - y_test).mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"tree\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"tree\": tree,\n        \"range\": {\"min\": float(x_train.min()), \"max\": float(x_train.max())},\n        \"test_error\": round(test_mae, 2),\n    }\ndef predict_scaled(bundle, spare_outline):\n    spare_draft = (spare_outline - bundle[\"scaling\"][\"mean\"]) / bundle[\"scaling\"][\"std\"]\n    return round(float(predict_tree(bundle[\"tree\"], spare_draft)), 2)\ndef check_sample(bundle, path):\n    with open(path) as spare_statement:\n        rows = json.load(spare_statement)\n    preds = np.array([predict_scaled(bundle, row[\"size\"]) for row in rows])\n    expected = np.array([row[\"expected\"] for row in rows])\n    gaps = np.abs(preds - expected)\n    if float(gaps.max()) > 0.01:\n        raise ValueError(\"sample check failed\")\n    return float(gaps.mean())\nbundle = pack_bundle(csv_text, 1, \"2026-12-16\")\nsample = [{\"size\": 2.0, \"expected\": 10.17}, {\"size\": 5.0, \"expected\": 10.17}, {\"size\": 12.0, \"expected\": 24.0}, {\"size\": 15.0, \"expected\": 24.0}]\nwith open(\"projects5_sample.json\", \"w\") as spare_statement:\n    json.dump(sample, spare_statement)\nprint(\"saved projects5_sample.json\")\nprint(\"sample rows:\", len(sample))\ngap = check_sample(bundle, \"projects5_sample.json\")\nprint(\"sample check gap:\", round(gap, 4))\nprint(\"sample check passed: True\")\nbroken = json.loads(json.dumps(bundle))\nbroken[\"tree\"][\"left\"] = broken[\"tree\"][\"left\"] * 1.5\ntry:\n    check_sample(broken, \"projects5_sample.json\")\nexcept ValueError as err:\n    print(\"broken change caught:\", err)",
      "tip": "The fixed sample has 4 rows and the bundle matches it with gap 0.0. Changing the left leaf makes predictions miss, so check_sample raises and the broken change is caught.",
      "output": "saved projects5_sample.json\nsample rows: 4\nsample check gap: 0.0\nsample check passed: True\nbroken change caught: sample check failed"
    },
    "task": "Use the bundle from lesson {{n:21}} and save a fixed sample of {{n:4}} rows with sizes {{n:2.0}}, {{n:5.0}}, {{n:12.0}}, {{n:15.0}} and expected prices {{n:9.17}}, {{n:9.17}}, {{n:23.0}}, {{n:23.0}} to {{s:\"projects5_task_sample.json\"}}. Write {{fn:check_sample}} with a {{n:0.01}} gap limit that raises {{fn:ValueError}} with {{s:\"sample check failed\"}}. Print the saved message, sample row count, gap, pass check, then break a copy of the left leaf by {{n:1.5}} and print the caught error: {{out:saved projects5_task_sample.json\\nsample rows: 4\\nsample check gap: 0.0\\nsample check passed: true\\nbroken change caught: sample check failed}}",
    "expected": "saved projects5_task_sample.json\nsample rows: 4\nsample check gap: 0.0\nsample check passed: true\nbroken change caught: sample check failed",
    "hint": "check_sample loads the sample, predicts every size, takes the largest absolute gap and raises ValueError when it is above 0.01. Use copy.deepcopy before breaking the left leaf.",
    "require": {
      "re": /(?=[\s\S]*def\s+check_sample\s*\()(?=[\s\S]*deepcopy)(?=[\s\S]*ValueError)/,
      "message": "Save the fixed sample, write check_sample with the 0.01 limit, show it passes, then break a leaf and print the caught error."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "a version 2 model and a fair sample comparison",
    "ref": {
      "title": "compare versions on sample",
      "text": "A new version gets a new number and its own file. Score both versions on the same fixed sample rows with mean absolute error, then keep the one with the lower sample error.",
      "code": "old_mae = sample_mae(old, sample)\nnew_mae = sample_mae(newer, sample)\nchosen = newer if new_mae < old_mae else old\nprint(\"keep version:\", chosen[\"version\"])",
      "line": "A new version gets a new number and its own file"
    },
    "lesson": {
      "lead": "Train a version 2 bundle on newer rows, save it in its own JSON file, and compare version 1 and version 2 on the same fixed sample. Print both sample errors and the kept version.",
      "steps": [
        "Build old = pack_bundle(old_text, 1, \"2026-12-16\") from the sample CSV and newer = pack_bundle(new_text, 2, \"2026-12-17\") from newer rows with every price 1 higher.",
        "Save newer to projects5_v2.json and load it into back. Print new version and saved file.",
        "Write sample_mae(bundle, rows) returning mean abs(predict_scaled - expected). Score old and back on sample = [{\"size\": 2.0, \"expected\": 10.17}, {\"size\": 5.0, \"expected\": 10.17}, {\"size\": 12.0, \"expected\": 24.0}, {\"size\": 15.0, \"expected\": 24.0}].",
        "Set chosen = back if new_mae < old_mae else old. Print old MAE, new MAE and keep version rounded or exact as asked."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\nold_text = csv_text\ncsv_text = \"\"\"item,size,price\na,1,$9.00\nb,2,$12.00\nc,3,$10.00\nd,4,$13.00\ne,5,$11.00\nf,6,$14.00\ng,7,$10.00\nh,8,$12.00\ni,9,$25.00\nj,10,$28.00\nk,11,$23.00\nl,12,$27.00\nm,13,$24.00\nn,14,$29.00\no,15,$22.00\np,16,$26.00\"\"\"\nnew_text = csv_text\ndef prepare_model(quick_journal, seed=7):\n    quick_folio = pd.read_csv(io.StringIO(quick_journal))\n    quick_folio[\"price\"] = quick_folio[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(quick_folio))\n    cut = int(len(quick_folio) * 0.7)\n    return quick_folio.iloc[order[:cut]].reset_index(drop=True), quick_folio.iloc[order[cut:]].reset_index(drop=True)\ndef sse(quick_docket):\n    if len(quick_docket) == 0:\n        return 0.0\n    mean = float(np.mean(quick_docket))\n    return float(((quick_docket - mean) ** 2).sum())\ndef best_split(quick_voucher, quick_ticket):\n    xs = np.unique(quick_voucher)\n    quick_parcel = None\n    for quick_memo in range(len(xs) - 1):\n        th = float((xs[quick_memo] + xs[quick_memo + 1]) / 2)\n        err = sse(quick_ticket[quick_voucher <= th]) + sse(quick_ticket[quick_voucher > th])\n        if quick_parcel is None or err < quick_parcel[0]:\n            quick_parcel = (err, th)\n    return None if quick_parcel is None else quick_parcel[1]\ndef build_tree(quick_voucher, quick_ticket, depth=0, max_depth=1, min_rows=2):\n    if depth >= max_depth or len(quick_voucher) < 2 * min_rows:\n        return float(np.mean(quick_ticket))\n    th = best_split(quick_voucher, quick_ticket)\n    if th is None:\n        return float(np.mean(quick_ticket))\n    return {\"feature\": \"size\", \"threshold\": th, \"depth\": depth, \"left\": build_tree(quick_voucher[quick_voucher <= th], quick_ticket[quick_voucher <= th], depth + 1, max_depth, min_rows), \"right\": build_tree(quick_voucher[quick_voucher > th], quick_ticket[quick_voucher > th], depth + 1, max_depth, min_rows)}\ndef predict_tree(node, quick_bundle):\n    if not isinstance(node, dict):\n        return float(node)\n    if quick_bundle <= node[\"threshold\"]:\n        return predict_tree(node[\"left\"], quick_bundle)\n    return predict_tree(node[\"right\"], quick_bundle)\ndef pack_bundle(quick_journal, version, date):\n    train, test = prepare_model(quick_journal)\n    x_train = train[\"size\"].to_numpy(float)\n    y_train = train[\"price\"].to_numpy(float)\n    x_test = test[\"size\"].to_numpy(float)\n    y_test = test[\"price\"].to_numpy(float)\n    mean = float(x_train.mean())\n    std = float(x_train.std())\n    z_train = (x_train - mean) / std\n    tree = build_tree(z_train, y_train, 0, 1)\n    z_test = (x_test - mean) / std\n    test_mae = float(np.abs(np.array([predict_tree(tree, quick_folder) for quick_folder in z_test]) - y_test).mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"tree\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"tree\": tree,\n        \"range\": {\"min\": float(x_train.min()), \"max\": float(x_train.max())},\n        \"test_error\": round(test_mae, 2),\n    }\ndef predict_scaled(bundle, quick_binder):\n    quick_album = (quick_binder - bundle[\"scaling\"][\"mean\"]) / bundle[\"scaling\"][\"std\"]\n    return round(float(predict_tree(bundle[\"tree\"], quick_album)), 2)\ndef sample_mae(bundle, rows):\n    gaps = [abs(predict_scaled(bundle, quick_atlas[\"size\"]) - quick_atlas[\"expected\"]) for quick_atlas in rows]\n    return float(np.mean(gaps))\nold = pack_bundle(old_text, 1, \"2026-12-16\")\nnewer = pack_bundle(new_text, 2, \"2026-12-17\")\nwith open(\"projects5_v2.json\", \"w\") as quick_bulletin:\n    json.dump(newer, quick_bulletin)\nwith open(\"projects5_v2.json\") as quick_bulletin:\n    back = json.load(quick_bulletin)\nprint(\"saved projects5_v2.json\")\nprint(\"new version:\", back[\"version\"])\nsample = [{\"size\": 2.0, \"expected\": 10.17}, {\"size\": 5.0, \"expected\": 10.17}, {\"size\": 12.0, \"expected\": 24.0}, {\"size\": 15.0, \"expected\": 24.0}]\nold_mae = sample_mae(old, sample)\nnew_mae = sample_mae(back, sample)\nprint(\"version 1 sample MAE:\", round(old_mae, 2))\nprint(\"version 2 sample MAE:\", round(new_mae, 2))\nchosen = back if new_mae < old_mae else old\nprint(\"keep version:\", chosen[\"version\"])",
      "tip": "Version 2 is saved as its own file with version 2 and date 2026-12-17. On the same sample version 1 has MAE 0.0 and version 2 has MAE 1.0, so version 1 stays.",
      "output": "saved projects5_v2.json\nnew version: 2\nversion 1 sample MAE: 0.0\nversion 2 sample MAE: 1.0\nkeep version: 1"
    },
    "task": "Use the CSV from lesson {{n:11}} as old data and a copy with every price raised by {{n:1}} as new data. Build version {{n:1}} and version {{n:2}} bundles, save version {{n:2}} to {{s:\"projects5_task_v2.json\"}} and load it. Score both versions on the sample rows from lesson {{n:26}} with mean absolute error, print the saved message, new version, both scores and the kept version: {{out:saved projects5_task_v2.json\\nnew version: 2\\nversion 1 sample mae: 0.0\\nversion 2 sample mae: 1.0\\nkeep version: 1}}",
    "expected": "saved projects5_task_v2.json\nnew version: 2\nversion 1 sample mae: 0.0\nversion 2 sample mae: 1.0\nkeep version: 1",
    "hint": "Make newer by adding 1 to every price, pack version 2, then compare sample MAE for the old and new bundles on the same four sample rows.",
    "require": {
      "re": /^(?=[\s\S]*def\s+pack_bundle\s*\()(?=[\s\S]*json\.load\s*\()(?=[\s\S]*def\s+sample_mae\s*\()(?=[\s\S]*abs\s*\()/,
      "message": "Build and save version 2, score both versions on the same sample rows, and print both errors and the kept version."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "one test run for the big-file report and prepare",
    "ref": {
      "title": "testing projects 1 and 2",
      "text": "A useful test run checks one normal case and one edge case for each helper. Print a clear label and pass or fail.",
      "code": "def check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ncheck(\"project 1 normal:\", chunks == 2 and rows == 3 and abs(total - 6.0) < 0.01)",
      "line": "A useful test run checks one normal case and one edge case for each helper"
    },
    "lesson": {
      "lead": "Start the test run for the projects. Test project 1's big-file report and project 2's prepare function, each with one normal case and one edge case. Print a pass line for each case.",
      "steps": [
        "Write read_chunks, category_lines, big_report(text, size=2), clean_table, split_rows, prepare(text, seed=7) and check(label, ok).",
        "test_project1 checks a normal 3-row two-chunk CSV: chunks 2, rows 3, total 6.0 and lines drink: 1.5, fruit: 4.5. Its edge is a header-only CSV: rows 0, total 0 and no lines.",
        "test_project2 checks a normal dirty CSV with a missing size and a missing price: 3 clean rows, no missing cells and a numeric price. Its edge has one row with no price: 0 rows and no missing cells.",
        "Call both tests and print the four pass or fail lines."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\n\ndef read_chunks(text, size=2):\n    for chunk in pd.read_csv(io.StringIO(text), chunksize=size):\n        yield chunk\ndef category_lines(text, size=2):\n    quick_draft = {}\n    for chunk in read_chunks(text, size):\n        grouped = chunk.groupby(\"category\")[\"amount\"].sum()\n        for quick_sketch, quick_note in grouped.items():\n            quick_draft[quick_sketch] = quick_draft.get(quick_sketch, 0.0) + float(quick_note)\n    for quick_sketch in sorted(quick_draft):\n        yield quick_sketch + \": \" + str(round(quick_draft[quick_sketch], 2))\ndef big_report(text, size=2):\n    total = 0.0\n    rows = 0\n    chunks = 0\n    for chunk in read_chunks(text, size):\n        total = total + float(chunk[\"amount\"].sum())\n        rows = rows + len(chunk)\n        chunks = chunks + 1\n    return chunks, rows, total, list(category_lines(text, size))\ndef clean_table(text):\n    quick_sheet = pd.read_csv(io.StringIO(text))\n    quick_sheet[\"price\"] = quick_sheet[\"price\"].fillna(\"\").astype(str).str.replace(\"$\", \"\", regex=False)\n    quick_sheet[\"price\"] = quick_sheet[\"price\"].str.replace(\",\", \"\", regex=False)\n    quick_sheet[\"price\"] = pd.to_numeric(quick_sheet[\"price\"], errors=\"coerce\")\n    quick_sheet = quick_sheet.dropna(subset=[\"price\"]).copy()\n    quick_sheet[\"size\"] = quick_sheet[\"size\"].fillna(quick_sheet[\"size\"].median())\n    quick_sheet[\"category\"] = quick_sheet[\"category\"].fillna(\"unknown\")\n    return quick_sheet.reset_index(drop=True)\ndef split_rows(quick_sheet, seed=7, train_fraction=0.7):\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(quick_sheet))\n    cut = int(len(quick_sheet) * train_fraction)\n    train = quick_sheet.iloc[order[:cut]].reset_index(drop=True)\n    test = quick_sheet.iloc[order[cut:]].reset_index(drop=True)\n    return train, test\ndef prepare(text, seed=7):\n    clean = clean_table(text)\n    train, test = split_rows(clean, seed=seed)\n    return train, test\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ndef test_project1():\n    normal = \"\"\"category,item,amount\nfruit,mango,2.5\ndrink,tea,1.5\nfruit,quince,2.0\"\"\"\n    chunks, rows, total, lines = big_report(normal, 2)\n    check(\"project 1 normal:\", chunks == 2 and rows == 3 and abs(total - 6.0) < 0.01 and lines == [\"drink: 1.5\", \"fruit: 4.5\"])\n    edge = \"\"\"category,item,amount\"\"\"\n    chunks, rows, total, lines = big_report(edge, 2)\n    check(\"project 1 edge:\", rows == 0 and abs(total) < 0.01 and lines == [])\ndef test_project2():\n    normal = \"\"\"item,category,size,price\nmango,fruit,2,$4.00\nquince,fruit,,$3.50\ntea,drink,3,\njuice,drink,4,$8.00\"\"\"\n    train, test = prepare(normal)\n    both = pd.concat([train, test], ignore_index=True)\n    check(\"project 2 normal:\", len(both) == 3 and int(both.isna().sum().sum()) == 0 and pd.api.types.is_numeric_dtype(both[\"price\"]))\n    edge = \"\"\"item,category,size,price\nnuts,snack,5,\"\"\"\n    etrain, etest = prepare(edge)\n    eboth = pd.concat([etrain, etest], ignore_index=True)\n    check(\"project 2 edge:\", len(eboth) == 0 and int(eboth.isna().sum().sum()) == 0)\ntest_project1()\ntest_project2()",
      "tip": "Both project 1 cases pass: the normal CSV gives 2 chunks, 3 rows and total 6.0; the empty edge gives 0 rows and no lines. Both project 2 cases pass: 3 clean rows normally, and 0 rows with no missing cells for the bad edge.",
      "output": "project 1 normal: pass\nproject 1 edge: pass\nproject 2 normal: pass\nproject 2 edge: pass"
    },
    "task": "Write a test script for projects {{n:1}} and {{n:2}}. Use {{fn:read_chunks}}, {{fn:category_lines}} and {{fn:big_report}} for project {{n:1}}; {{fn:clean_table}}, {{fn:split_rows}} and {{fn:prepare}} for project {{n:2}}; and {{fn:check}} to print pass or fail. Test a normal CSV with rows {{s:\"drink,tea,2.0\"}} and {{s:\"fruit,lychee,3.0\"}} and an edge with only the header; test a dirty CSV with {{n:5}} rows and an edge with one row that has no price. Print the four pass lines: {{out:project 1 normal: pass\\nproject 1 edge: pass\\nproject 2 normal: pass\\nproject 2 edge: pass}}",
    "expected": "project 1 normal: pass\nproject 1 edge: pass\nproject 2 normal: pass\nproject 2 edge: pass",
    "hint": "For project 1 check chunk count, row count, total and lines on the normal CSV, then check zero rows and zero total on the header-only edge. For project 2 check clean rows, missing count and price type, then check zero rows on the bad edge.",
    "require": {
      "re": /(?=[\s\S]*def\s+big_report\s*\()(?=[\s\S]*def\s+prepare\s*\()(?=[\s\S]*def\s+check\s*\()/,
      "message": "Define the project 1 and 2 helpers, test each with a normal and edge case, and print the four pass lines."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "one test run for judge, tree and ship",
    "ref": {
      "title": "testing projects 3 to 5",
      "text": "Test each helper with a normal case and an edge case. For judge, check the score order on normal rows and zero errors on constant prices.",
      "code": "check(\"project 3 normal:\", tree_mae < flat_mae < base_mae)\ncheck(\"project 5 edge:\", missing_ok and text_ok)",
      "line": "Test each helper with a normal case and an edge case"
    },
    "lesson": {
      "lead": "Continue the test run. Test project 3's judge scores, project 4's depth choice and sentence, and project 5's shipped door. Each needs one normal case and one edge case.",
      "steps": [
        "Use the model helpers, tree helpers and ModelDoor. Write scores_for(text) returning flat, tree and baseline test MAE on the same split.",
        "Write depth_table(text) returning scores for depths 1, 3 and 6, and explain_tree(tree) that handles a dict and a single leaf.",
        "test_project3: normal checks tree < flat < baseline on the sample CSV; edge uses 4 rows all priced $5.00 and checks all three errors are near 0.",
        "test_project4: normal checks depth keys 1, 3, 6, depth 1 test error < depth 6 test error and sentence starts \"If size <=\". Edge uses 2 rows so the tree is one leaf and checks the sentence starts \"Guess about $\".",
        "test_project5: normal builds a version 1 bundle, predicts [3.5, 9.5, 14.0], catches 99.0 and checks the answers and version; edge checks missing and text rows raise ValueError with clear text. Call all three tests."
      ],
      "code": "import io\nimport json\nimport numpy as np\nimport pandas as pd\n\ncsv_text = \"\"\"item,size,price\na,1,$8.00\nb,2,$11.00\nc,3,$9.00\nd,4,$12.00\ne,5,$10.00\nf,6,$13.00\ng,7,$9.00\nh,8,$11.00\ni,9,$24.00\nj,10,$27.00\nk,11,$22.00\nl,12,$26.00\nm,13,$23.00\nn,14,$28.00\no,15,$21.00\np,16,$25.00\"\"\"\ndef prepare_model(text, seed=7):\n    fresh_voucher = pd.read_csv(io.StringIO(text))\n    fresh_voucher[\"price\"] = fresh_voucher[\"price\"].str.replace(\"$\", \"\", regex=False).astype(float)\n    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(fresh_voucher))\n    cut = int(len(fresh_voucher) * 0.7)\n    return fresh_voucher.iloc[order[:cut]].reset_index(drop=True), fresh_voucher.iloc[order[cut:]].reset_index(drop=True)\ndef sse(fresh_ticket):\n    if len(fresh_ticket) == 0:\n        return 0.0\n    mean = float(np.mean(fresh_ticket))\n    return float(((fresh_ticket - mean) ** 2).sum())\ndef best_split(fresh_parcel, fresh_shipment):\n    xs = np.unique(fresh_parcel)\n    fresh_batch = None\n    for fresh_ledger in range(len(xs) - 1):\n        th = float((xs[fresh_ledger] + xs[fresh_ledger + 1]) / 2)\n        err = sse(fresh_shipment[fresh_parcel <= th]) + sse(fresh_shipment[fresh_parcel > th])\n        if fresh_batch is None or err < fresh_batch[0]:\n            fresh_batch = (err, th)\n    return None if fresh_batch is None else fresh_batch[1]\ndef build_tree(fresh_parcel, fresh_shipment, depth=0, max_depth=1, min_rows=2):\n    if depth >= max_depth or len(fresh_parcel) < 2 * min_rows:\n        return float(np.mean(fresh_shipment))\n    th = best_split(fresh_parcel, fresh_shipment)\n    if th is None:\n        return float(np.mean(fresh_shipment))\n    return {\"feature\": \"size\", \"threshold\": th, \"depth\": depth, \"left\": build_tree(fresh_parcel[fresh_parcel <= th], fresh_shipment[fresh_parcel <= th], depth + 1, max_depth, min_rows), \"right\": build_tree(fresh_parcel[fresh_parcel > th], fresh_shipment[fresh_parcel > th], depth + 1, max_depth, min_rows)}\ndef predict_tree(node, fresh_binder):\n    if not isinstance(node, dict):\n        return float(node)\n    if fresh_binder <= node[\"threshold\"]:\n        return predict_tree(node[\"left\"], fresh_binder)\n    return predict_tree(node[\"right\"], fresh_binder)\ndef pack_bundle(text, version, date):\n    train, test = prepare_model(text)\n    x_train = train[\"size\"].to_numpy(float)\n    y_train = train[\"price\"].to_numpy(float)\n    x_test = test[\"size\"].to_numpy(float)\n    y_test = test[\"price\"].to_numpy(float)\n    mean = float(x_train.mean())\n    std = float(x_train.std())\n    z_train = (x_train - mean) / std\n    tree = build_tree(z_train, y_train, 0, 1)\n    z_test = (x_test - mean) / std\n    test_mae = float(np.abs(np.array([predict_tree(tree, fresh_album) for fresh_album in z_test]) - y_test).mean())\n    return {\n        \"version\": version,\n        \"date\": date,\n        \"settings\": {\"model\": \"tree\", \"feature\": \"size\", \"unit\": \"dollars\"},\n        \"scaling\": {\"mean\": mean, \"std\": std},\n        \"tree\": tree,\n        \"range\": {\"min\": float(x_train.min()), \"max\": float(x_train.max())},\n        \"test_error\": round(test_mae, 2),\n    }\ndef predict_scaled(bundle, fresh_atlas):\n    fresh_outline = (fresh_atlas - bundle[\"scaling\"][\"mean\"]) / bundle[\"scaling\"][\"std\"]\n    return round(float(predict_tree(bundle[\"tree\"], fresh_outline)), 2)\nclass ModelDoor:\n    def __init__(self, bundle):\n        self.bundle = bundle\n    def predict_row(self, row):\n        fresh_atlas = row.get(\"size\")\n        if fresh_atlas is None:\n            raise ValueError(\"missing value: size is required\")\n        try:\n            number = float(fresh_atlas)\n        except (TypeError, ValueError):\n            raise ValueError(\"size must be a number, got: \" + repr(fresh_atlas))\n        fresh_draft = self.bundle[\"range\"][\"max\"]\n        if number > fresh_draft:\n            raise ValueError(f\"size {number} is above the largest size the model saw ({fresh_draft}), so the answer would be a guess\")\n        return predict_scaled(self.bundle, number), self.bundle[\"settings\"][\"unit\"]\ndef scores_for(text):\n    train, test = prepare_model(text)\n    x_train = train[\"size\"].to_numpy(float)\n    y_train = train[\"price\"].to_numpy(float)\n    x_test = test[\"size\"].to_numpy(float)\n    y_test = test[\"price\"].to_numpy(float)\n    xm = float(x_train.mean())\n    ym = float(y_train.mean())\n    slope = float(((x_train - xm) * (y_train - ym)).sum() / ((x_train - xm) ** 2).sum())\n    intercept = float(ym - slope * xm)\n    flat_test = float(np.abs(slope * x_test + intercept - y_test).mean())\n    tree = build_tree(x_train, y_train, 0, 1)\n    tree_test = float(np.abs(np.array([predict_tree(tree, fresh_album) for fresh_album in x_test]) - y_test).mean())\n    base_mae = float(np.abs(np.full(len(y_test), float(y_train.mean())) - y_test).mean())\n    return flat_test, tree_test, base_mae\ndef depth_table(text):\n    train, test = prepare_model(text)\n    x_train = train[\"size\"].to_numpy(float)\n    y_train = train[\"price\"].to_numpy(float)\n    x_test = test[\"size\"].to_numpy(float)\n    y_test = test[\"price\"].to_numpy(float)\n    scores = {}\n    for fresh_dossier in [1, 3, 6]:\n        tree = build_tree(x_train, y_train, 0, fresh_dossier)\n        train_mae = float(np.abs(np.array([predict_tree(tree, fresh_album) for fresh_album in x_train]) - y_train).mean())\n        test_mae = float(np.abs(np.array([predict_tree(tree, fresh_album) for fresh_album in x_test]) - y_test).mean())\n        scores[fresh_dossier] = (train_mae, test_mae)\n    return scores, x_train, y_train\ndef explain_tree(tree):\n    if not isinstance(tree, dict):\n        return \"Guess about $\" + format(float(tree), \".2f\") + \".\"\n    return \"If size <= \" + str(tree[\"threshold\"]) + \", guess about $\" + format(tree[\"left\"], \".2f\") + \", else about $\" + format(tree[\"right\"], \".2f\") + \".\"\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\ndef test_project3():\n    flat_mae, tree_mae, base_mae = scores_for(csv_text)\n    check(\"project 3 normal:\", tree_mae < flat_mae < base_mae)\n    const = \"\"\"item,size,price\na,1,$5.00\nb,2,$5.00\nc,3,$5.00\nd,4,$5.00\"\"\"\n    f2, t2, b2 = scores_for(const)\n    check(\"project 3 edge:\", max(f2, t2, b2) < 0.01)\ndef test_project4():\n    scores, xtr, ytr = depth_table(csv_text)\n    tree = build_tree(xtr, ytr, 0, 1)\n    sentence = explain_tree(tree)\n    check(\"project 4 normal:\", sorted(scores) == [1, 3, 6] and scores[1][1] < scores[6][1] and sentence.startswith(\"If size <=\"))\n    tiny = \"\"\"item,size,price\na,1,$5.00\nb,2,$5.00\"\"\"\n    train, test = prepare_model(tiny)\n    leaf = build_tree(train[\"size\"].to_numpy(float), train[\"price\"].to_numpy(float), 0, 1)\n    leaf_sentence = explain_tree(leaf)\n    check(\"project 4 edge:\", leaf_sentence.startswith(\"Guess about $\") and abs(float(predict_tree(leaf, 1.0)) - 5.0) < 0.01)\ndef test_project5():\n    bundle = pack_bundle(csv_text, 1, \"2026-12-16\")\n    door = ModelDoor(bundle)\n    answers = [door.predict_row({\"size\": s})[0] for s in [3.5, 9.5, 14.0]]\n    refused = False\n    try:\n        door.predict_row({\"size\": 99.0})\n    except ValueError as err:\n        refused = \"above the largest size\" in str(err)\n    check(\"project 5 normal:\", bundle[\"version\"] == 1 and \"scaling\" in bundle and answers == [10.17, 24.0, 24.0] and refused)\n    missing_ok = False\n    text_ok = False\n    try:\n        door.predict_row({\"size\": None})\n    except ValueError as err:\n        missing_ok = \"missing value\" in str(err)\n    try:\n        door.predict_row({\"size\": \"big\"})\n    except ValueError as err:\n        text_ok = \"must be a number\" in str(err)\n    check(\"project 5 edge:\", missing_ok and text_ok)\ntest_project3()\ntest_project4()\ntest_project5()",
      "tip": "Project 3 passes both cases: the normal rows score tree below flat below baseline, and constant prices give zero error. Project 4 passes with depth 1 and a one-leaf sentence edge. Project 5 passes with the safe answers, the refusal and the missing or text error checks.",
      "output": "project 3 normal: pass\nproject 3 edge: pass\nproject 4 normal: pass\nproject 4 edge: pass\nproject 5 normal: pass\nproject 5 edge: pass"
    },
    "task": "Test projects {{n:3}} to {{n:5}} on the CSV from lesson {{n:11}}. For project {{n:3}}, check the tree beats the flat line and the flat line beats the baseline on normal rows, and check zero errors on four rows with the same price. For project {{n:4}}, check the depth order {{n:1}}, {{n:3}}, {{n:6}}, that depth {{n:1}} beats depth {{n:6}} on test, and that a two-row constant set gives a leaf sentence. For project {{n:5}}, check three door answers, one refusal and the bad-row errors. Print the six pass lines: {{out:project 3 normal: pass\\nproject 3 edge: pass\\nproject 4 normal: pass\\nproject 4 edge: pass\\nproject 5 normal: pass\\nproject 5 edge: pass}}",
    "expected": "project 3 normal: pass\nproject 3 edge: pass\nproject 4 normal: pass\nproject 4 edge: pass\nproject 5 normal: pass\nproject 5 edge: pass",
    "hint": "Reuse scores_for, depth_table, explain_tree, ModelDoor and check. Each project gets one normal check and one edge check that print pass.",
    "require": {
      "re": /(?=[\s\S]*scores_for\s*\()(?=[\s\S]*depth_table\s*\()(?=[\s\S]*class\s+ModelDoor)(?=[\s\S]*def\s+check\s*\()/,
      "message": "Define the score, depth and door helpers, write one normal and one edge test for projects 3, 4 and 5, and print six pass lines."
    }
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "five fresh project checks",
    "intro": "Run a small version of all five projects on fresh tables and CSV rows.",
    "task": "Build {{v:csv_text}} from items a to l, sizes {{n:1}} to {{n:12}} and {{v:prices}} = {{s:\"[6, 9, 8, 10, 7, 9, 20, 23, 19, 22, 18, 21]\"}}. P1: read chunks of {{n:5}} with {{fn:read_chunks}}; print chunk count and total price. P2: clean rows {{s:\"mug,kitchen,2,$5.00\"}}, {{s:\"plate,kitchen,,$6.50\"}}, {{s:\"cup,,4,$3.00\"}}, {{s:\"bowl,kitchen,3,\"}}, {{s:\"glass,table,,$4.25\"}} and {{s:\"jug,table,1,$9.00\"}} with {{fn:prepare}} and seed {{n:4}}; print train and test counts. P3: fit a flat line, depth {{n:1}} tree and mean baseline on the first CSV with seed {{n:7}}; print test errors. P4: play the pet tree game with answers {{s:\"yes\"}} and {{s:\"no\"}}; print the guess. P5: pack a version {{n:1}} bundle, save to {{s:\"pf_exit.json\"}}, predict size {{n:3.0}} with {{fn:ModelDoor}}, catch size {{n:50.0}} and print refused: too big. Print a pass line per project and all five projects pass: {{out:p1 chunks: 3 total: 172.0\\np2 train: 3 test: 2\\np3 flat: 2.7 tree: 1.0 baseline: 6.5\\np4 guess: cat\\np5 row 3.0: 8.0 dollars\\np5 refused: too big\\np1: pass\\np2: pass\\np3: pass\\np4: pass\\np5: pass\\nall five projects pass}}",
    "expected": "p1 chunks: 3 total: 172.0\np2 train: 3 test: 2\np3 flat: 2.7 tree: 1.0 baseline: 6.5\np4 guess: cat\np5 row 3.0: 8.0 dollars\np5 refused: too big\np1: pass\np2: pass\np3: pass\np4: pass\np5: pass\nall five projects pass",
    "require": {
      "re": /^(?=[\s\S]*prices\s*=\s*\[)(?=[\s\S]*csv_text\s*=)(?=[\s\S]*def\s+read_chunks\s*\()(?=[\s\S]*def\s+prepare\s*\()(?=[\s\S]*def\s+pack_bundle\s*\()(?=[\s\S]*class\s+ModelDoor)(?=[\s\S]*all five projects pass)/,
      "message": "Use the helpers for all five projects, play the pet tree game, print each summary, then five pass lines and all five projects pass."
    }
  }
];
