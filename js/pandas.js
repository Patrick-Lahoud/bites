// Pandas: tables of real data, one small step at a time.
// Same shape as the other topic categories: 33 lessons, a challenge every 4 or 5
// lessons, and the exit ticket last. Every lesson adds one reference sheet item.
//
// Pandas is loaded by the Python worker before learner code runs. Lessons that
// read a CSV write the file in the same run, so no real disk is needed.

export const PANDAS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "what a table is",
    "ref": {
      "title": "tables",
      "text": "A table has rows and columns. Each column has a name and holds one kind of value.",
      "code": "import pandas as pd\nfolios = pd.DataFrame({\"name\": [\"Ada\", \"Ben\"], \"score\": [10, 20]})\nprint(folios)",
      "line": "A table has rows and columns"
    },
    "lesson": {
      "lead": "A table keeps values in named columns. Each row is one record, like one person or one sale.",
      "steps": [
        "Rows go across. Each row is one record.",
        "Columns go down. Each column has a name and one kind of value.",
        "Pandas gives Python a table: the DataFrame."
      ],
      "code": "import pandas as pd\nvouchers = pd.DataFrame({\"name\": [\"Ada\", \"Ben\"], \"score\": [10, 20]})\nprint(vouchers)",
      "output": "  name  score\n0  Ada     10\n1  Ben     20",
      "tip": "The numbers down the left are row labels. Pandas calls them the index."
    },
    "task": "Set {{v:fruits}} = [{{s:\"apricot\"}}, {{s:\"nectarine\"}}, {{s:\"quince\"}}] and {{v:prices}} = [{{n:2}}, {{n:5}}, {{n:3}}]. Make ledger with pd.DataFrame and columns \"fruit\" and \"price\" from fruits and prices, then print ledger.",
    "expected": "fruit price\n0 apricot 2\n1 nectarine 5\n2 quince 3",
    "require": {
      "re": /(?=[\s\S]*\bfruits\s*=\s*\[)(?=[\s\S]*\bprices\s*=\s*\[)(?=[\s\S]*\bledger\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*["']fruit["'])(?=[\s\S]*["']price["'])(?=[\s\S]*print\s*\(\s*ledger\s*\))/,
      "message": "Set fruits and prices, make ledger with pd.DataFrame columns \"fruit\" and \"price\", then print ledger."
    },
    "hint": "Make ledger = pd.DataFrame({\"fruit\": fruits, \"price\": prices}), then print(ledger)."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "why pandas",
    "ref": {
      "title": "why pandas",
      "text": "Pandas works on a whole column at once. You give a column a name and use one call or one operator.",
      "code": "import pandas as pd\nlists = pd.DataFrame({\"score\": [10, 20, 30]})\nprint(lists[\"score\"] * 2)",
      "line": "Pandas works on a whole column at once"
    },
    "lesson": {
      "lead": "With Pandas you name a column and work on the whole column at once. No loop is needed.",
      "steps": [
        "Make a table with named columns.",
        "Pick a column by its name.",
        "Use one operator or call on the whole column."
      ],
      "code": "import pandas as pd\nindexes = pd.DataFrame({\"score\": [10, 20, 30]})\nprint(indexes[\"score\"] * 2)",
      "output": "0    20\n1    40\n2    60\nName: score, dtype: int64",
      "tip": "The answer is a Series: one labelled column. The original table still has its old values."
    },
    "task": "Set {{v:rows}} to a dictionary with column {{s:\"qty\"}} holding {{n:3}}, {{n:5}} and {{n:8}}. Make {{v:roster}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print the whole {{s:\"qty\"}} column after multiplying it by {{n:4}}.\nThe output is:\n{{out:0 12\n1 20\n2 32\nname: qty, dtype: int64}}",
    "expected": "0 12\n1 20\n2 32\nname: qty, dtype: int64",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*roster(?:\[["']qty["']\]|\.qty)\s*\*\s*4)/,
      "message": "Make roster from rows, then print roster[\"qty\"] * 4.",
    },
    "hint": "Set rows = {\"qty\": [3, 5, 8]}, make roster = pd.DataFrame(rows), then print(roster[\"qty\"] * 4).",
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "a Series",
    "ref": {
      "title": "Series",
      "text": "A Series is a single column with labels. Pandas uses a Series for one column of a table.",
      "code": "import pandas as pd\nmy_roster = pd.Series([10, 20, 30])\nprint(my_roster)",
      "line": "A Series is a single column with labels"
    },
    "lesson": {
      "lead": "A Series is a single column with labels. Pandas uses a Series for one column of a table.",
      "steps": [
        "Give a list to pd.Series.",
        "Pandas adds a label to each value, starting at 0.",
        "Print it to see the labels and values."
      ],
      "code": "import pandas as pd\nmy_ledger = pd.Series([10, 20, 30])\nprint(my_ledger)",
      "output": "0    10\n1    20\n2    30\ndtype: int64",
      "tip": "Name a Series with name=\"score\" to see the name in the printout."
    },
    "task": "Set {{v:values}} = [{{n:7}}, {{n:1}}, {{n:9}}, {{n:4}}]. Make register with pd.Series(values) and print register.",
    "expected": "0 7\n1 1\n2 9\n3 4\ndtype: int64",
    "require": {
      "re": /(?=[\s\S]*\bvalues\s*=\s*\[)(?=[\s\S]*\bregister\s*=\s*pd\.Series\s*\(\s*values\s*\))(?=[\s\S]*print\s*\(\s*register\s*\))/,
      "message": "Set values, make register with pd.Series(values), and print register."
    },
    "hint": "Set values, then register = pd.Series(values) and print(register)."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a DataFrame from lists",
    "ref": {
      "title": "DataFrame",
      "text": "A dictionary of lists makes a table. The keys become the column names, and the lists become the columns.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\", \"Cy\"], \"score\": [10, 20, 30]})\nprint(df)\nprint(list(df.columns))",
      "line": "A dictionary of lists makes a table"
    },
    "lesson": {
      "lead": "A dictionary of lists makes a table. The keys become the column names, and the lists become the columns.",
      "steps": [
        "Make a dictionary. Each key is a column name.",
        "Each value is a list of values for that column.",
        "Give the dictionary to pd.DataFrame."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\", \"Cy\"], \"score\": [10, 20, 30]})\nprint(df)\nprint(list(df.columns))",
      "output": "  name  score\n0  Ada     10\n1  Ben     20\n2   Cy     30\n['name', 'score']",
      "tip": "Every list must have the same length. One value per row."
    },
    "task": "Set {{v:cities}} = [{{s:\"Bristol\"}}, {{s:\"Ely\"}}] and {{v:days}} = [{{n:3}}, {{n:5}}]. Make catalog with pd.DataFrame and columns \"city\" and \"days\" from cities and days. Print catalog, then print list(catalog.columns).",
    "expected": "city days\n0 Bristol 3\n1 Ely 5\n['city', 'days']",
    "require": {
      "re": /(?=[\s\S]*\bcities\s*=\s*\[)(?=[\s\S]*\bdays\s*=\s*\[)(?=[\s\S]*\bcatalog\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*print\s*\(\s*catalog\s*\))(?=[\s\S]*list\s*\(\s*catalog\.columns\s*\))/,
      "message": "Set cities and days, make catalog with pd.DataFrame, print it, then print list(catalog.columns)."
    },
    "hint": "Make catalog = pd.DataFrame({\"city\": cities, \"days\": days}), then print(catalog) and print(list(catalog.columns))."
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "read CSV text",
    "ref": {
      "title": "read_csv() from text",
      "text": "read_csv() reads comma-separated rows into a DataFrame. StringIO.",
      "code": "import io\nimport pandas as pd\nmy_stock = \"name,score\\nAda,10\\nBen,20\\n\"\nmy_measurements = pd.read_csv(io.StringIO(my_stock))\nprint(my_measurements)",
      "line": "Read_csv() reads comma-separated rows into a DataFrame"
    },
    "lesson": {
      "lead": "CSV text is rows with commas. read_csv turns that text into a table, using the first line as the column names.",
      "steps": [
        "Put the CSV text in a string.",
        "Wrap it with io.StringIO so read_csv can read it.",
        "Give it to pd.read_csv."
      ],
      "code": "import io\nimport pandas as pd\nmy_register = \"name,score\\nAda,10\\nBen,20\\n\"\nmy_inventory = pd.read_csv(io.StringIO(my_register))\nprint(my_inventory)",
      "output": "  name  score\n0  Ada     10\n1  Ben     20",
      "tip": "In a CSV file, commas separate the columns and each new line starts a new row."
    },
    "task": "Set {{v:teams}} = [{{s:\"x\"}}, {{s:\"x\"}}, {{s:\"y\"}}] and {{v:qtys}} = [{{n:4}}, {{n:9}}, {{n:2}}]. Make CSV text with header \"team,qty\" and one line per team and qty pair. Read it with io.StringIO and pd.read_csv, then print the table.",
    "expected": "team qty\n0 x 4\n1 x 9\n2 y 2",
    "require": {
      "re": /(?=[\s\S]*\bteams\s*=\s*\[)(?=[\s\S]*\bqtys\s*=\s*\[)(?=[\s\S]*StringIO\s*\()(?=[\s\S]*team,qty)(?=[\s\S]*read_csv\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Set teams and qtys, build CSV text with header team,qty, read it with io.StringIO and pd.read_csv, and print the table."
    },
    "hint": "Build the CSV text from teams and qtys, read it with pd.read_csv(io.StringIO(text)), then print the table."
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "stop fares and miles csv",
    "intro": "No new words. Your own stop table and a small CSV from text.",
    "task": "Set {{v:stops}} = [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"c\"}}], {{v:fares}} = [{{n:2}}, {{n:4}}, {{n:3}}], and {{v:miles}} = [{{n:10}}, {{n:20}}]. Make table with pd.DataFrame columns \"stop\" and \"fares\" from stops and fares. Print table after {{s:\"table:\"}}, then print the \"fares\" column with 6 added after {{s:\"raised:\"}}. Then make CSV text with header \"miles\" and one row for each number in miles, read it with io.StringIO and pd.read_csv, and print the table after {{s:\"miles:\"}}.",
    "expected": "table: stop fares\n0 a 2\n1 b 4\n2 c 3\nraised: 0 8\n1 10\n2 9\nName: fares, dtype: int64\nmiles: miles\n0 10\n1 20",
    "require": {
      "re": /(?=[\s\S]*\bstops\s*=\s*\[)(?=[\s\S]*\bfares\s*=\s*\[)(?=[\s\S]*\bmiles\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*\[["']fares["']\]\s*\+\s*6)(?=[\s\S]*StringIO\s*\()(?=[\s\S]*read_csv\s*\()(?=[\s\S]*table:)(?=[\s\S]*raised:)(?=[\s\S]*miles:)(?=[\s\S]*print\s*\()/,
      "message": "Set stops, fares and miles, use pd.DataFrame, StringIO and pd.read_csv, print table:, raised: and miles:."
    },
    "hint": "Build table from stops and fares, print table and table[\"fares\"] + 6, then read the miles CSV text with io.StringIO and pd.read_csv."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "read a CSV file",
    "ref": {
      "title": "read_csv() a file",
      "text": "A CSV file is a text file with commas between values. read_csv reads the whole file into a table.",
      "code": "import pandas as pd\nwith open(\"scores.csv\", \"w\") as my_receipts:\n    my_receipts.write(\"name,score\\nAda,10\\nBen,20\\n\")\nmy_shipments = pd.read_csv(\"scores.csv\")\nprint(my_shipments)",
      "line": "A CSV file is a text file with commas between values"
    },
    "lesson": {
      "lead": "A CSV file is a text file with commas between values. read_csv reads the whole file into a table.",
      "steps": [
        "Write the CSV lines to a file.",
        "Give the file name to pd.read_csv.",
        "Pandas uses the first line as the column names."
      ],
      "code": "import pandas as pd\nwith open(\"scores.csv\", \"w\") as my_tickets:\n    my_tickets.write(\"name,score\\nAda,10\\nBen,20\\n\")\nmy_trades = pd.read_csv(\"scores.csv\")\nprint(my_trades)",
      "output": "  name  score\n0  Ada     10\n1  Ben     20",
      "tip": "In this app files live in memory while the page is open. Write the file in the same run before you read it."
    },
    "task": "Set {{v:pets}} = [{{s:\"cat\"}}, {{s:\"dog\"}}] and {{v:ages}} = [{{n:3}}, {{n:5}}]. Write {{s:\"pets.csv\"}} with header \"pet,age\" and one row per pet and age pair. Read it with pd.read_csv and print the table.",
    "expected": "pet age\n0 cat 3\n1 dog 5",
    "require": {
      "re": /(?=[\s\S]*\bpets\s*=\s*\[)(?=[\s\S]*\bages\s*=\s*\[)(?=[\s\S]*pets\.csv)(?=[\s\S]*pet,age)(?=[\s\S]*read_csv\s*\(\s*["']pets\.csv["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set pets and ages, write pets.csv with header pet,age, read it with pd.read_csv, and print the table."
    },
    "hint": "Write pet,age and one row per pet and age to pets.csv, then print(pd.read_csv(\"pets.csv\"))."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "head: the first rows",
    "ref": {
      "title": "head()",
      "text": "head(2) shows the first 2 rows of a table. With no number it shows the first 5 rows.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"nectarine\", \"peach\", \"apricot\", \"kiwi\"], \"qty\": [4, 6, 2, 8]})\nprint(df.head(2))",
      "line": "Head(2) shows the first 2 rows of a table"
    },
    "lesson": {
      "lead": "A big table is hard to read at once. head shows the first rows, so you can check the columns quickly.",
      "steps": [
        "Make a table.",
        "Call df.head with how many rows you want.",
        "Read the first rows it gives back."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"nectarine\", \"peach\", \"apricot\", \"kiwi\"], \"qty\": [4, 6, 2, 8]})\nprint(df.head(2))",
      "output": "   fruit  qty\n0  nectarine    4\n1   peach    6",
      "tip": "df.head() with empty brackets shows 5 rows."
    },
    "task": "Set {{v:names}} = [{{s:\"ada\"}}, {{s:\"ben\"}}, {{s:\"cy\"}}, {{s:\"dee\"}}] and {{v:scores}} = [{{n:11}}, {{n:22}}, {{n:33}}, {{n:44}}]. Make inventory with pd.DataFrame columns \"name\" and \"score\" from names and scores. Print the first 2 rows with inventory.head(2).",
    "expected": "name score\n0 ada 11\n1 ben 22",
    "require": {
      "re": /(?=[\s\S]*\bnames\s*=\s*\[)(?=[\s\S]*\bscores\s*=\s*\[)(?=[\s\S]*\binventory\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*inventory\.head\s*\(\s*2\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set names and scores, make inventory with pd.DataFrame, and print inventory.head(2)."
    },
    "hint": "Make inventory from names and scores, then print(inventory.head(2))."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "tail: the last rows",
    "ref": {
      "title": "tail()",
      "text": "tail(2) shows the last 2 rows of a table. With no number it shows the last 5 rows.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"peach\", \"cherry\", \"nectarine\", \"kiwi\"], \"qty\": [4, 6, 2, 8]})\nprint(df.tail(2))",
      "line": "Tail(2) shows the last 2 rows of a table"
    },
    "lesson": {
      "lead": "tail shows the end of a table. It is useful for checking the newest rows.",
      "steps": [
        "Make a table.",
        "Call df.tail with how many rows you want.",
        "Read the last rows it gives back."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"peach\", \"cherry\", \"nectarine\", \"kiwi\"], \"qty\": [4, 6, 2, 8]})\nprint(df.tail(2))",
      "output": "  fruit  qty\n2  nectarine    2\n3  kiwi    8",
      "tip": "The row labels stay with their rows. tail does not renumber them."
    },
    "task": "Set {{v:items}} = [{{s:\"peach\"}}, {{s:\"cherry\"}}, {{s:\"nectarine\"}}, {{s:\"kiwi\"}}] and {{v:qtys}} = [{{n:4}}, {{n:6}}, {{n:2}}, {{n:9}}]. Make stock with pd.DataFrame columns \"item\" and \"qty\" from items and qtys. Print the last 2 rows with stock.tail(2).",
    "expected": "item qty\n2 nectarine 2\n3 kiwi 9",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bqtys\s*=\s*\[)(?=[\s\S]*\bstock\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*stock\.tail\s*\(\s*2\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set items and qtys, make stock with pd.DataFrame, and print stock.tail(2)."
    },
    "hint": "Make stock from items and qtys, then print(stock.tail(2))."
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "shape and columns",
    "ref": {
      "title": "shape and columns",
      "text": "shape tells you how big a table is. columns tells you what each column is called.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"cherry\", \"damson\", \"peach\"], \"qty\": [4, 6, 2], \"price\": [2, 5, 4]})\nprint(df.shape)\nprint(list(df.columns))",
      "line": "shape tells you how big a table is"
    },
    "lesson": {
      "lead": "shape tells you how big a table is. columns tells you what each column is called.",
      "steps": [
        "Make a table.",
        "Read df.shape for rows and columns.",
        "Read list(df.columns) for the column names."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"cherry\", \"damson\", \"peach\"], \"qty\": [4, 6, 2], \"price\": [2, 5, 4]})\nprint(df.shape)\nprint(list(df.columns))",
      "output": "(3, 3)\n['fruit', 'qty', 'price']",
      "tip": "shape is (rows, columns), not (columns, rows)."
    },
    "task": "Set {{v:cities}} = [{{s:\"Norwich\"}}, {{s:\"Wells\"}}, {{s:\"Bath\"}}], {{v:days}} = [{{n:2}}, {{n:4}}, {{n:1}}], and {{v:rain}} = [{{n:5}}, {{n:1}}, {{n:3}}]. Make readings with pd.DataFrame columns \"city\", \"days\" and \"rain\" from cities, days and rain. Print readings.shape, then print list(readings.columns).",
    "expected": "(3, 3)\n['city', 'days', 'rain']",
    "require": {
      "re": /(?=[\s\S]*\bcities\s*=\s*\[)(?=[\s\S]*\bdays\s*=\s*\[)(?=[\s\S]*\brain\s*=\s*\[)(?=[\s\S]*\breadings\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*readings\.shape)(?=[\s\S]*list\s*\(\s*readings\.columns\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set cities, days and rain, make readings, then print readings.shape and list(readings.columns)."
    },
    "hint": "Make readings, then print(readings.shape) and print(list(readings.columns))."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "dtypes",
    "ref": {
      "title": "dtypes",
      "text": "dtypes shows the type of each column. Text columns are object.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\"], \"score\": [10, 20], \"rate\": [1.5, 2.5]})\nprint(df.dtypes)",
      "line": "Dtypes shows the type of each column"
    },
    "lesson": {
      "lead": "Each column has one type. dtypes lists the type for every column in the table.",
      "steps": [
        "Make a table with different kinds of values.",
        "Print df.dtypes.",
        "Read the type next to each column name."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\"], \"score\": [10, 20], \"rate\": [1.5, 2.5]})\nprint(df.dtypes)",
      "output": "name      object\nscore      int64\nrate     float64\ndtype: object",
      "tip": "Text is object. Whole numbers are int64. Decimals are float64."
    },
    "task": "Set {{v:items}} = [{{s:\"damson\"}}, {{s:\"greengage\"}}], {{v:qtys}} = [{{n:2}}, {{n:5}}], and {{v:prices}} = [{{n:1.5}}, {{n:2.5}}]. Make measurements with pd.DataFrame columns \"item\", \"qty\" and \"price\" from items, qtys and prices. Print measurements.dtypes.",
    "expected": "item object\nqty int64\nprice float64\ndtype: object",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bqtys\s*=\s*\[)(?=[\s\S]*\bprices\s*=\s*\[)(?=[\s\S]*\bmeasurements\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*measurements\.dtypes)(?=[\s\S]*print\s*\()/,
      "message": "Set items, qtys and prices, make measurements with pd.DataFrame, and print measurements.dtypes."
    },
    "hint": "Make measurements from items, qtys and prices, then print(measurements.dtypes)."
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "crew csv shape and tail",
    "intro": "No new words. Your own crew CSV with shape, head, tail and types.",
    "task": "Set {{v:roles}} = [{{s:\"guide\"}}, {{s:\"cook\"}}, {{s:\"clerk\"}}, {{s:\"guard\"}}] and {{v:shifts}} = [{{n:2}}, {{n:5}}, {{n:3}}, {{n:4}}]. Write {{s:\"crew.csv\"}} with header \"role,shifts\" and one row per role and shift pair. Read it with pd.read_csv, then print shape after {{s:\"shape:\"}}, column names as a list after {{s:\"columns:\"}}, first 2 rows with df.head after {{s:\"head:\"}}, the last row with df.tail after {{s:\"tail:\"}}, and column types with df.dtypes after {{s:\"types:\"}}.",
    "expected": "shape: (4, 2)\ncolumns: ['role', 'shifts']\nhead: role shifts\n0 guide 2\n1 cook 5\ntail: role shifts\n3 guard 4\ntypes: role object\nshifts int64\ndtype: object",
    "require": {
      "re": /(?=[\s\S]*\broles\s*=\s*\[)(?=[\s\S]*\bshifts\s*=\s*\[)(?=[\s\S]*crew\.csv)(?=[\s\S]*read_csv\s*\()(?=[\s\S]*\.shape)(?=[\s\S]*list\s*\([^)]*\.columns\s*\))(?=[\s\S]*\.head\s*\(\s*2\s*\))(?=[\s\S]*\.tail\s*\(\s*1\s*\))(?=[\s\S]*\.dtypes\b)(?=[\s\S]*shape:)(?=[\s\S]*columns:)(?=[\s\S]*head:)(?=[\s\S]*tail:)(?=[\s\S]*types:)(?=[\s\S]*print\s*\()/,
      "message": "Set roles and shifts, write and read crew.csv, then print shape:, columns:, head:, tail: and types: with .shape, .columns, .head, .tail and .dtypes."
    },
    "hint": "Write crew.csv from roles and shifts, read it with pd.read_csv, then print shape, columns, head(2), tail(1) and dtypes with their labels."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "pick one column",
    "ref": {
      "title": "one column",
      "text": "df[\"qty\"] gives one column as a Series. Put the column name inside square brackets after the table name.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"greengage\", \"loquat\", \"cherry\"], \"qty\": [4, 6, 2]})\nprint(df[\"qty\"])",
      "line": "Df[\"qty\"] gives one column as a Series"
    },
    "lesson": {
      "lead": "Square brackets with one column name pick that column. The result is a Series with the row labels.",
      "steps": [
        "Start with the table name.",
        "Put the column name in quotes inside brackets.",
        "Print it to see the labels and values."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"greengage\", \"loquat\", \"cherry\"], \"qty\": [4, 6, 2]})\nprint(df[\"qty\"])",
      "output": "0    4\n1    6\n2    2\nName: qty, dtype: int64",
      "tip": "df[\"qty\"] gives a Series. df[[\"qty\"]] with two brackets gives a DataFrame."
    },
    "task": "Set {{v:cities}} = [{{s:\"Exeter\"}}, {{s:\"Ripon\"}}, {{s:\"Bath\"}}] and {{v:days}} = [{{n:2}}, {{n:4}}, {{n:1}}]. Make bookings with pd.DataFrame columns \"city\" and \"days\" from cities and days. Print only the \"days\" column with bookings[\"days\"].",
    "expected": "0 2\n1 4\n2 1\nName: days, dtype: int64",
    "require": {
      "re": /(?=[\s\S]*\bcities\s*=\s*\[)(?=[\s\S]*\bdays\s*=\s*\[)(?=[\s\S]*\bbookings\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*bookings\s*\[\s*["']days["']\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Set cities and days, make bookings, then print only bookings[\"days\"]."
    },
    "hint": "Make bookings, then print(bookings[\"days\"])."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "pick several columns",
    "ref": {
      "title": "several columns",
      "text": "df[[\"fruit\", \"qty\"]] gives a new table with only those columns. Put a list of column names inside the brackets.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"loquat\", \"lychee\"], \"qty\": [4, 6], \"price\": [2, 5]})\nprint(df[[\"fruit\", \"qty\"]])",
      "line": "Df[[\"fruit\", \"qty\"]] gives a new table with only those columns"
    },
    "lesson": {
      "lead": "Two pairs of brackets pick several columns. Put a list of column names inside.",
      "steps": [
        "Start with the table name.",
        "Put a list of column names inside the outer brackets.",
        "You get a new table with just those columns."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"loquat\", \"lychee\"], \"qty\": [4, 6], \"price\": [2, 5]})\nprint(df[[\"fruit\", \"qty\"]])",
      "output": "   fruit  qty\n0  loquat    4\n1   lychee    6",
      "tip": "df[\"qty\"] is a Series. df[[\"qty\"]] is a one-column DataFrame."
    },
    "task": "Set {{v:names}} = [{{s:\"ada\"}}, {{s:\"ben\"}}, {{s:\"cy\"}}], {{v:teams}} = [{{s:\"x\"}}, {{s:\"y\"}}, {{s:\"x\"}}], and {{v:scores}} = [{{n:10}}, {{n:20}}, {{n:30}}]. Make tickets with pd.DataFrame columns \"name\", \"team\" and \"score\" from names, teams and scores. Print a table with only the \"name\" and \"score\" columns.",
    "expected": "name score\n0 ada 10\n1 ben 20\n2 cy 30",
    "require": {
      "re": /(?=[\s\S]*\bnames\s*=\s*\[)(?=[\s\S]*\bteams\s*=\s*\[)(?=[\s\S]*\bscores\s*=\s*\[)(?=[\s\S]*\btickets\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*tickets\s*\[\s*\[\s*["']name["']\s*,\s*["']score["']\s*\]\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Set names, teams and scores, make tickets, then print(tickets[[\"name\", \"score\"]])."
    },
    "hint": "Make tickets, then print(tickets[[\"name\", \"score\"]])."
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "loc: pick by label",
    "ref": {
      "title": "loc",
      "text": "loc[row, column] picks by row label and column name. loc[1, \"name\"] is row label 1 and column name.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\", \"Cy\"], \"score\": [10, 20, 30]})\nprint(df.loc[1, \"name\"])\nprint(df.loc[0, \"score\"])",
      "line": "Loc[row, column] picks by row label and column name"
    },
    "lesson": {
      "lead": "loc picks by label. Put the row label first and the column name second.",
      "steps": [
        "Start with df.loc and square brackets.",
        "Put the row label, a comma, then the column name.",
        "The answer is one value from that cell."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\", \"Cy\"], \"score\": [10, 20, 30]})\nprint(df.loc[1, \"name\"])\nprint(df.loc[0, \"score\"])",
      "output": "Ben\n10",
      "tip": "The row labels start at 0 here. loc uses the label as it appears in the left column."
    },
    "task": "Set {{v:cities}} = [{{s:\"Durham\"}}, {{s:\"Truro\"}}, {{s:\"Bath\"}}] and {{v:days}} = [{{n:2}}, {{n:4}}, {{n:1}}]. Make trades with pd.DataFrame columns \"city\" and \"days\" from cities and days. Print trades.loc[1, \"city\"], then print trades.loc[2, \"days\"].",
    "expected": "Truro\n1",
    "require": {
      "re": /(?=[\s\S]*\bcities\s*=\s*\[)(?=[\s\S]*\bdays\s*=\s*\[)(?=[\s\S]*\btrades\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*trades\.loc\s*\[\s*1\s*,\s*["']city["']\s*\])(?=[\s\S]*trades\.loc\s*\[\s*2\s*,\s*["']days["']\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Set cities and days, make trades, then print trades.loc[1, \"city\"] and trades.loc[2, \"days\"]."
    },
    "hint": "Make trades, then print(trades.loc[1, \"city\"]) and print(trades.loc[2, \"days\"])."
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "iloc: pick by position",
    "ref": {
      "title": "iloc",
      "text": "iloc[row, col] picks by number, starting at 0. iloc ignores the labels and counts positions.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\", \"Cy\"], \"score\": [10, 20, 30]})\nprint(df.iloc[1, 0])\nprint(df.iloc[2, 1])",
      "line": "Iloc[row, col] picks by number, starting at 0"
    },
    "lesson": {
      "lead": "iloc works like list positions. Row 0 is the first row, and column 0 is the first column.",
      "steps": [
        "Start with df.iloc and square brackets.",
        "Put the row position, a comma, then the column position.",
        "Count both from 0."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\", \"Cy\"], \"score\": [10, 20, 30]})\nprint(df.iloc[1, 0])\nprint(df.iloc[2, 1])",
      "output": "Ben\n30",
      "tip": "loc uses the row label. iloc uses the position, even if the labels are different."
    },
    "task": "Set {{v:teams}} = [{{s:\"crimson\"}}, {{s:\"indigo\"}}, {{s:\"green\"}}], {{v:scores}} = [{{n:10}}, {{n:20}}, {{n:30}}], and {{v:captains}} = [{{s:\"Ada\"}}, {{s:\"Ben\"}}, {{s:\"Cy\"}}]. Make invoices with pd.DataFrame columns \"team\", \"score\" and \"captain\" from teams, scores and captains. Print invoices.iloc[0, 1], then print invoices.iloc[2, 0].",
    "expected": "10\ngreen",
    "require": {
      "re": /(?=[\s\S]*\bteams\s*=\s*\[)(?=[\s\S]*\bscores\s*=\s*\[)(?=[\s\S]*\bcaptains\s*=\s*\[)(?=[\s\S]*\binvoices\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*invoices\.iloc\s*\[\s*0\s*,\s*1\s*\])(?=[\s\S]*invoices\.iloc\s*\[\s*2\s*,\s*0\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Set teams, scores and captains, make invoices, then print invoices.iloc[0, 1] and invoices.iloc[2, 0]."
    },
    "hint": "Make invoices, then print(invoices.iloc[0, 1]) and print(invoices.iloc[2, 0])."
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "filter rows with one condition",
    "ref": {
      "title": "filter rows",
      "text": "df[df[\"qty\"] > 3] keeps only rows where the test is True. Put the test inside square brackets after the table name.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"lychee\", \"mango\", \"damson\"], \"qty\": [4, 6, 2]})\nprint(df[df[\"qty\"] > 3])",
      "line": "Df[df[\"qty\"] > 3] keeps only rows where the test is True"
    },
    "lesson": {
      "lead": "A condition makes a mask of True and False. Put the mask inside df[...] to keep only the True rows.",
      "steps": [
        "Write a test on one column: df[\"qty\"] > 3.",
        "Put that test inside df[...].",
        "The answer is a new table with only the matching rows."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"lychee\", \"mango\", \"damson\"], \"qty\": [4, 6, 2]})\nprint(df[df[\"qty\"] > 3])",
      "output": "   fruit  qty\n0  lychee    4\n1   mango    6",
      "tip": "The row labels come with their rows. The old table stays the same."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"fruit\"}} and {{s:\"qty\"}} from rows {{s:\"lychee\"}}/{{n:9}}, {{s:\"mango\"}}/{{n:3}}, {{s:\"damson\"}}/{{n:12}} and {{s:\"kiwi\"}}/{{n:6}}. Make {{v:receipts}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print the rows where {{s:\"qty\"}} is over {{n:5}}.\nThe output is:\n{{out:fruit qty\n0 lychee 9\n2 damson 12\n3 kiwi 6}}",
    "expected": "fruit qty\n0 lychee 9\n2 damson 12\n3 kiwi 6",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*receipts\s*\[\s*receipts\s*\[\s*["']qty["']\s*\]\s*[<>]=?\s*\d+\s*\]\s*\))/,
      "message": "Make receipts from rows, then filter with receipts[receipts[\"qty\"] > 5].",
    },
    "hint": "Set rows = {\"fruit\": [\"lychee\", \"mango\", \"damson\", \"kiwi\"], \"qty\": [9, 3, 12, 6]}, then print(receipts[receipts[\"qty\"] > 5]).",
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "trail km loc and filter",
    "intro": "No new words. Your own trail table with .loc, .iloc and a filter.",
    "task": "Set {{v:trails}} = [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"c\"}}, {{s:\"d\"}}], {{v:kms}} = [{{n:2}}, {{n:5}}, {{n:3}}, {{n:8}}], {{v:climbs}} = [{{n:1}}, {{n:2}}, {{n:1}}, {{n:4}}], and {{v:threshold}} = {{n:4}}. Make df with pd.DataFrame columns \"trail\", \"km\" and \"climb\" from trails, kms and climbs. Print the \"km\" column doubled after {{s:\"double:\"}}, a table with only \"trail\" and \"climb\" after {{s:\"short:\"}}, the \"trail\" at label 2 with df.loc after {{s:\"loc:\"}}, the \"climb\" at row 0, column 2 with df.iloc after {{s:\"iloc:\"}}, and the rows where \"km\" is over threshold after {{s:\"long:\"}}.",
    "expected": "double: 0 4\n1 10\n2 6\n3 16\nName: km, dtype: int64\nshort: trail climb\n0 a 1\n1 b 2\n2 c 1\n3 d 4\nloc: c\niloc: 1\nlong: trail km climb\n1 b 5 2\n3 d 8 4",
    "require": {
      "re": /(?=[\s\S]*\btrails\s*=\s*\[)(?=[\s\S]*\bkms\s*=\s*\[)(?=[\s\S]*\bclimbs\s*=\s*\[)(?=[\s\S]*\bthreshold\s*=\s*4\b)(?=[\s\S]*\bdf\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*\.loc\s*\[)(?=[\s\S]*\.iloc\s*\[)(?=[\s\S]*\[["']km["']\]\s*>\s*threshold)(?=[\s\S]*double:)(?=[\s\S]*short:)(?=[\s\S]*loc:)(?=[\s\S]*iloc:)(?=[\s\S]*long:)(?=[\s\S]*print\s*\()/,
      "message": "Set trails, kms, climbs and threshold, make df, use df.loc, df.iloc and a km > threshold filter, and print all labels."
    },
    "hint": "Build df from the lists, print df[\"km\"] * 2, df[[\"trail\", \"climb\"]], df.loc[2, \"trail\"], df.iloc[0, 2] and df[df[\"km\"] > threshold]."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "two conditions with & and |",
    "ref": {
      "title": "& and |",
      "text": "& means both conditions are true. | means at least one condition is true.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"mango\", \"quince\", \"greengage\", \"kiwi\"], \"qty\": [4, 6, 2, 8], \"price\": [2, 5, 4, 3]})\nprint(df[(df[\"qty\"] > 3) & (df[\"price\"] < 4)])\nprint(df[(df[\"qty\"] > 5) | (df[\"price\"] < 3)])",
      "line": "& means both conditions are true"
    },
    "lesson": {
      "lead": "Two tests can work together. & keeps rows that pass both tests. | keeps rows that pass at least one.",
      "steps": [
        "Write each test in its own brackets.",
        "Put & between them for AND, or | for OR.",
        "Wrap the whole test inside df[...]."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"mango\", \"quince\", \"greengage\", \"kiwi\"], \"qty\": [4, 6, 2, 8], \"price\": [2, 5, 4, 3]})\nprint(df[(df[\"qty\"] > 3) & (df[\"price\"] < 4)])\nprint(df[(df[\"qty\"] > 5) | (df[\"price\"] < 3)])",
      "output": "   fruit  qty  price\n0  mango    4      2\n3   kiwi    8      3\n   fruit  qty  price\n0  mango    4      2\n1   quince    6      5\n3   kiwi    8      3",
      "tip": "Use brackets around each test. Without them, Python reads & before > and the test breaks."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"name\"}}, {{s:\"score\"}} and {{s:\"team\"}} from rows {{s:\"Ada\"}}/{{n:10}}/{{s:\"x\"}}, {{s:\"Ben\"}}/{{n:25}}/{{s:\"y\"}}, {{s:\"Cy\"}}/{{n:18}}/{{s:\"x\"}}, {{s:\"Dee\"}}/{{n:30}}/{{s:\"y\"}} and {{s:\"Eve\"}}/{{n:22}}/{{s:\"x\"}}. Make {{v:shipments}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print rows where {{s:\"team\"}} is {{s:\"x\"}} and {{s:\"score\"}} is over {{n:15}}, then rows where {{s:\"team\"}} is {{s:\"y\"}} or {{s:\"score\"}} is over {{n:20}}.\nThe output is:\n{{out:name score team\n2 cy 18 x\n4 eve 22 x\nname score team\n1 ben 25 y\n3 dee 30 y\n4 eve 22 x}}",
    "expected": "name score team\n2 cy 18 x\n4 eve 22 x\nname score team\n1 ben 25 y\n3 dee 30 y\n4 eve 22 x",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*shipments\[[\s\S]*&\s*[\s\S]*shipments\[)(?=[\s\S]*shipments\[[\s\S]*\|)/,
      "message": "Make shipments from rows and use both & and | in the two conditions.",
    },
    "hint": "Build shipments from rows, wrap each test in brackets, join with & for the first print and | for the second.",
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "add a new column",
    "ref": {
      "title": "a new column",
      "text": "Give a new column name in brackets and set it to a list or a calculation: df[\"total\"] = df[\"qty\"] * df[\"price\"]. Pandas fills every row.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"quince\", \"apricot\", \"loquat\"], \"qty\": [4, 6, 2], \"price\": [2, 5, 4]})\ndf[\"total\"] = df[\"qty\"] * df[\"price\"]\nprint(df)",
      "line": "Give a new column name in brackets and set it to a list or a calculation: df[\"total\"] =…"
    },
    "lesson": {
      "lead": "Make a new column by giving it a name and a value. A calculation on other columns fills it row by row.",
      "steps": [
        "Write the new column name in brackets after the table.",
        "Put = and then a list or a calculation.",
        "Pandas adds the column to every row."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"quince\", \"apricot\", \"loquat\"], \"qty\": [4, 6, 2], \"price\": [2, 5, 4]})\ndf[\"total\"] = df[\"qty\"] * df[\"price\"]\nprint(df)",
      "output": "   fruit  qty  price  total\n0  quince    4      2      8\n1   apricot    6      5     30\n2   loquat    2      4      8",
      "tip": "The new column goes at the right end of the table."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"item\"}}, {{s:\"qty\"}} and {{s:\"price\"}} from rows {{s:\"quince\"}}/{{n:3}}/{{n:5}}, {{s:\"apricot\"}}/{{n:7}}/{{n:2}} and {{s:\"loquat\"}}/{{n:4}}/{{n:6}}. Make {{v:ratings}} with {{fn:pd.DataFrame}} from {{v:rows}}. Add a {{s:\"total\"}} column equal to {{s:\"qty\"}} times {{s:\"price\"}}, then print the {{s:\"total\"}} column.\nThe output is:\n{{out:0 15\n1 14\n2 24\nname: total, dtype: int64}}",
    "expected": "0 15\n1 14\n2 24\nname: total, dtype: int64",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*ratings\[\s*["']total["']\s*\]\s*=)/,
      "message": "Make ratings from rows, then add the total column with ratings[\"total\"] = ratings[\"qty\"] * ratings[\"price\"].",
    },
    "hint": "Set rows with item, qty and price, make ratings = pd.DataFrame(rows), then ratings[\"total\"] = ratings[\"qty\"] * ratings[\"price\"] and print(ratings[\"total\"]).",
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "change a column",
    "ref": {
      "title": "change a column",
      "text": "Set an existing column name again to replace its values: df[\"price\"] = df[\"price\"] + 1. The old values are replaced for every row.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"apricot\", \"nectarine\"], \"price\": [2, 5]})\ndf[\"price\"] = df[\"price\"] + 1\nprint(df)",
      "line": "Set an existing column name again to replace its values: df[\"price\"] = df[\"price\"] + 1"
    },
    "lesson": {
      "lead": "To change a column, assign to the same column name. Pandas replaces every value in that column.",
      "steps": [
        "Pick the column to change.",
        "Write the same column name on the left of =.",
        "Use the old values in a calculation on the right."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"apricot\", \"nectarine\"], \"price\": [2, 5]})\ndf[\"price\"] = df[\"price\"] + 1\nprint(df)",
      "output": "   fruit  price\n0  apricot      3\n1   nectarine      6",
      "tip": "The old price values are gone. The calculation made new values for the same column."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"item\"}} and {{s:\"qty\"}} from rows {{s:\"apricot\"}}/{{n:5}}, {{s:\"nectarine\"}}/{{n:3}} and {{s:\"lychee\"}}/{{n:8}}. Make {{v:reviews}} with {{fn:pd.DataFrame}} from {{v:rows}}. Change {{s:\"qty\"}} to {{s:\"qty\"}} times {{n:2}}, then print the changed column.\nThe output is:\n{{out:0 10\n1 6\n2 16\nname: qty, dtype: int64}}",
    "expected": "0 10\n1 6\n2 16\nname: qty, dtype: int64",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*reviews\[\s*["']qty["']\s*\]\s*(?:\*=|=\s*reviews\[\s*["']qty["']\s*\]\s*\*))/,
      "message": "Make reviews from rows, then change qty with reviews[\"qty\"] = reviews[\"qty\"] * 2.",
    },
    "hint": "Make reviews from rows, then reviews[\"qty\"] = reviews[\"qty\"] * 2 and print(reviews[\"qty\"]).",
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "your own sorted table",
    "ref": {
      "title": "sort_values()",
      "text": "sort_values(\"qty\") gives a new table sorted from small to large. Use ascending=False for large to small.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"nectarine\", \"peach\", \"mango\"], \"qty\": [4, 6, 2]})\nprint(df.sort_values(\"qty\"))\nprint(df.sort_values(\"qty\", ascending=False))",
      "line": "Sort_values(\"qty\") gives a new table sorted from small to large"
    },
    "lesson": {
      "lead": "sort_values puts the rows in order by one column. The original table keeps its old order.",
      "steps": [
        "Give the column name to df.sort_values.",
        "The smallest value comes first.",
        "Add ascending=False to put the largest first."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"nectarine\", \"peach\", \"mango\"], \"qty\": [4, 6, 2]})\nprint(df.sort_values(\"qty\"))\nprint(df.sort_values(\"qty\", ascending=False))",
      "output": "   fruit  qty\n2   mango    2\n0  nectarine    4\n1   peach    6\n   fruit  qty\n1   peach    6\n0  nectarine    4\n2   mango    2",
      "tip": "Each row keeps its row label. Only the order of the rows changes."
    },
    "task": "Set {{v:items}} = [{{s:\"pear\"}}, {{s:\"fig\"}}, {{s:\"plum\"}}, {{s:\"kiwi\"}}], {{v:qtys}} = [{{n:4}}, {{n:2}}, {{n:6}}, {{n:1}}], and {{v:message}} = {{s:\"sorted by qty\"}}. Make df with pd.DataFrame columns \"item\" and \"qty\" from items and qtys. Sort the table by \"qty\" with df.sort_values and print the sorted table. Then print {{v:message}}.",
    "expected": "item qty\n3 kiwi 1\n1 fig 2\n0 pear 4\n2 plum 6\nsorted by qty",
    "hint": "Make df from items and qtys, print(df.sort_values(\"qty\")), then print(message).",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bqtys\s*=\s*\[)(?=[\s\S]*\bmessage\s*=\s*["']sorted by qty["'])(?=[\s\S]*\bdf\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*sort_values\s*\(\s*["']qty["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set items, qtys and message, make df, print df.sort_values(\"qty\"), then print message."
    },
    "intro": "Free choice. You pick the rows and the sort column."
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "missing values and isna",
    "ref": {
      "title": "isna()",
      "text": "Missing values show as NaN. isna() gives a table of True and False, True where a value is missing.",
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"peach\", \"cherry\", \"quince\"], \"qty\": [4, np.nan, 2]})\nprint(df)\nprint(df.isna().sum())",
      "line": "Missing values show as NaN"
    },
    "lesson": {
      "lead": "Real data has gaps. Pandas marks a missing number with NaN. isna finds those gaps for you.",
      "steps": [
        "Use np.nan for a missing value.",
        "df.isna() gives True where a value is missing.",
        "Add .sum() to count missing values in each column."
      ],
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"peach\", \"cherry\", \"quince\"], \"qty\": [4, np.nan, 2]})\nprint(df)\nprint(df.isna().sum())",
      "output": "   fruit  qty\n0  peach  4.0\n1   cherry  NaN\n2   quince  2.0\nfruit    0\nqty      1\ndtype: int64",
      "tip": "One missing value turns the whole number column into decimals, so the other values show as 4.0 and 2.0."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"city\"}} and {{s:\"rain\"}} from rows {{s:\"Chester\"}}/{{n:5}}, {{s:\"Salisbury\"}}/{{fn:np.nan}}, {{s:\"Bath\"}}/{{fn:np.nan}} and {{s:\"Hull\"}}/{{n:4}}. Make {{v:visits}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print the missing-value count per column with {{fn:isna}} and {{fn:sum}}.\nThe output is:\n{{out:city 0\nrain 2\ndtype: int64}}",
    "expected": "city 0\nrain 2\ndtype: int64",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*visits\.(?:isna|isnull)\s*\(\s*\)\.sum\s*\(\s*\))/,
      "message": "Make visits from rows, then print(visits.isna().sum()).",
    },
    "hint": "Set rows with np.nan in two rain values, make visits = pd.DataFrame(rows), then print(visits.isna().sum()).",
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "crate totals and missing cups",
    "intro": "No new words. Your own crate table with a gap and a total column.",
    "task": "Set {{v:crates}} = [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"c\"}}, {{s:\"d\"}}], {{v:cups}} = [2, None, 4, 1], {{v:costs}} = [{{n:3}}, {{n:2}}, {{n:5}}, {{n:4}}], and {{v:threshold}} = {{n:2}}. Make df with pd.DataFrame columns \"crate\", \"cups\" and \"cost\" from crates, cups and costs. Print the rows where \"cups\" is over threshold after {{s:\"over:\"}}, add a \"total\" column equal to \"cups\" times \"cost\" and print that column after {{s:\"total:\"}}, print the \"crate\" column sorted by \"cups\" with df.sort_values after {{s:\"sorted:\"}}, then print the missing-value count for each column with df.isna().sum() after {{s:\"missing:\"}}.",
    "expected": "over: crate cups cost\n2 c 4.0 5\ntotal: 0 6.0\n1 NaN\n2 20.0\n3 4.0\nName: total, dtype: float64\nsorted: 3 d\n0 a\n2 c\n1 b\nName: crate, dtype: object\nmissing: crate 0\ncups 1\ncost 0\ntotal 1\ndtype: int64",
    "require": {
      "re": /(?=[\s\S]*\bcrates\s*=\s*\[)(?=[\s\S]*\bcups\s*=\s*\[)(?=[\s\S]*\bcosts\s*=\s*\[)(?=[\s\S]*\bthreshold\s*=\s*2\b)(?=[\s\S]*\bdf\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*\[["']cups["']\]\s*>\s*threshold)(?=[\s\S]*\[["']cups["']\]\s*\*\s*df\s*\[\s*["']cost["']\s*\])(?=[\s\S]*sort_values\s*\(\s*["']cups["']\s*\))(?=[\s\S]*isna\s*\(\s*\)\s*\.sum\s*\(\s*\))(?=[\s\S]*over:)(?=[\s\S]*total:)(?=[\s\S]*sorted:)(?=[\s\S]*missing:)(?=[\s\S]*print\s*\()/,
      "message": "Set crates, cups, costs and threshold, make df, filter cups > threshold, add total, sort by cups, and print isna().sum() with the labels."
    },
    "hint": "Build df, filter cups > threshold, set df[\"total\"] = df[\"cups\"] * df[\"cost\"], then print total, sorted crates and isna().sum()."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "dropna",
    "ref": {
      "title": "dropna()",
      "text": "dropna() gives a table without rows that have a missing value. The old table stays the same.",
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"cherry\", \"damson\", \"apricot\"], \"qty\": [4, np.nan, 2]})\nprint(df.dropna())",
      "line": "Dropna() gives a table without rows that have a missing value"
    },
    "lesson": {
      "lead": "dropna removes the rows with a missing value. It gives you a clean copy and leaves the old table alone.",
      "steps": [
        "Start with a table that has NaN.",
        "Call df.dropna().",
        "Read the table without the missing rows."
      ],
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"cherry\", \"damson\", \"apricot\"], \"qty\": [4, np.nan, 2]})\nprint(df.dropna())",
      "output": "   fruit  qty\n0  cherry  4.0\n2   apricot  2.0",
      "tip": "dropna removes every row with at least one missing value in any column."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"city\"}} and {{s:\"rain\"}} from rows {{s:\"Carlisle\"}}/{{n:6}}, {{s:\"Chichester\"}}/{{fn:np.nan}} and {{s:\"Bath\"}}/{{n:3}}. Make {{v:events}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print the table with missing rows removed using {{fn:dropna}}.\nThe output is:\n{{out:city rain\n0 Carlisle 6.0\n2 bath 3.0}}",
    "expected": "city rain\n0 Carlisle 6.0\n2 bath 3.0",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*events\.dropna\s*\(\s*\))/,
      "message": "Make events from rows, then print(events.dropna()).",
    },
    "hint": "Make events from rows, then print(events.dropna()).",
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "fillna",
    "ref": {
      "title": "fillna()",
      "text": "fillna(0) gives a copy with every missing value replaced by 0. The old table keeps its NaN.",
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"damson\", \"greengage\", \"nectarine\"], \"qty\": [4, np.nan, 2]})\nprint(df.fillna(0))",
      "line": "Fillna(0) gives a copy with every missing value replaced by 0"
    },
    "lesson": {
      "lead": "Sometimes a missing value should become a real number. fillna replaces every NaN with the value you give.",
      "steps": [
        "Start with a table that has NaN.",
        "Call df.fillna with the replacement value.",
        "Use the filled copy for your maths."
      ],
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"damson\", \"greengage\", \"nectarine\"], \"qty\": [4, np.nan, 2]})\nprint(df.fillna(0))",
      "output": "   fruit  qty\n0  damson  4.0\n1   greengage  0.0\n2   nectarine  2.0",
      "tip": "fillna(0) makes a new table. The original table still has NaN in that row."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"city\"}} and {{s:\"rain\"}} from rows {{s:\"Lincoln\"}}/{{n:6}}, {{s:\"Hereford\"}}/{{fn:np.nan}} and {{s:\"Bath\"}}/{{n:3}}. Make {{v:sheets}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print the table with gaps filled by {{n:0}} using {{fn:fillna}}.\nThe output is:\n{{out:city rain\n0 Lincoln 6.0\n1 Hereford 0.0\n2 bath 3.0}}",
    "expected": "city rain\n0 Lincoln 6.0\n1 Hereford 0.0\n2 bath 3.0",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*sheets\.fillna\s*\(\s*0\s*\))/,
      "message": "Make sheets from rows, then print(sheets.fillna(0)).",
    },
    "hint": "Make sheets from rows, then print(sheets.fillna(0)).",
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "value_counts",
    "ref": {
      "title": "value_counts()",
      "text": "value_counts() counts how many times each value appears, from most to least.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"y\", \"x\", \"x\"]})\nprint(df[\"team\"].value_counts())",
      "line": "Value_counts() counts how many times each value appears, from most to least"
    },
    "lesson": {
      "lead": "value_counts counts each different value in a column. The most common value comes first.",
      "steps": [
        "Pick a column with repeated values.",
        "Call .value_counts() on the column.",
        "Read each value next to its count."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"y\", \"x\", \"x\"]})\nprint(df[\"team\"].value_counts())",
      "output": "team\nx    3\ny    1\nName: count, dtype: int64",
      "tip": "value_counts is for counting labels. It is not for adding numbers."
    },
    "task": "Set {{v:rows}} to a dictionary with column {{s:\"team\"}} holding {{s:\"scarlet\"}}, {{s:\"teal\"}}, {{s:\"scarlet\"}}, {{s:\"green\"}}, {{s:\"scarlet\"}} and {{s:\"teal\"}}. Make {{v:frames}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print how often each team appears with {{fn:value_counts}}.\nThe output is:\n{{out:team\nscarlet 3\nteal 2\ngreen 1\nname: count, dtype: int64}}",
    "expected": "team\nscarlet 3\nteal 2\ngreen 1\nname: count, dtype: int64",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*frames(?:\[\s*["']team["']\s*\]|\.team)\.value_counts\s*\(\s*\))/,
      "message": "Make frames from rows, then print(frames[\"team\"].value_counts()).",
    },
    "hint": "Make frames from rows, then print(frames[\"team\"].value_counts()).",
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "groupby with one key",
    "ref": {
      "title": "groupby()",
      "text": "sum() adds the score inside each team. Group rows by one column, then pick the column to total.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"y\", \"x\"], \"score\": [10, 20, 30]})\nprint(df.groupby(\"team\")[\"score\"].sum())",
      "line": "Sum() adds the score inside each team"
    },
    "lesson": {
      "lead": "groupby puts rows into groups with the same value. Then you add up a column inside each group.",
      "steps": [
        "Choose the column that makes the groups: df.groupby(\"team\").",
        "Pick the column to add: [\"score\"].",
        "Call .sum() to add inside each group."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"y\", \"x\"], \"score\": [10, 20, 30]})\nprint(df.groupby(\"team\")[\"score\"].sum())",
      "output": "team\nx    40\ny    20\nName: score, dtype: int64",
      "tip": "The group names go down the left. Each group has its own total."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"team\"}} and {{s:\"points\"}} from rows {{s:\"a\"}}/{{n:4}}, {{s:\"b\"}}/{{n:7}} and {{s:\"a\"}}/{{n:6}}. Make {{v:panels}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print the total points per team with {{fn:groupby}}.\nThe output is:\n{{out:team\na 10\nb 7\nname: points, dtype: int64}}",
    "expected": "team\na 10\nb 7\nname: points, dtype: int64",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*panels\.groupby\s*\(\s*(?:\[\s*)?["']team["']\s*\]?\s*\)\s*\[\s*["']points["']\s*\]\.sum\s*\(\s*\))/,
      "message": "Make panels from rows, then print(panels.groupby(\"team\")[\"points\"].sum()).",
    },
    "hint": "Make panels from rows, then print(panels.groupby(\"team\")[\"points\"].sum()).",
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "groupby with several keys",
    "ref": {
      "title": "groupby several keys",
      "text": "sum(). Each pair of values gets its own total.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"x\", \"y\"], \"fruit\": [\"greengage\", \"loquat\", \"greengage\"], \"qty\": [2, 3, 4]})\nprint(df.groupby([\"team\", \"fruit\"])[\"qty\"].sum())",
      "line": "Sum()"
    },
    "lesson": {
      "lead": "Group by two columns when one key is not enough. Each pair of values becomes its own group.",
      "steps": [
        "Put the group columns in a list inside groupby.",
        "Pick the column to add.",
        "Call .sum() to get one total for each pair."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"x\", \"y\"], \"fruit\": [\"greengage\", \"loquat\", \"greengage\"], \"qty\": [2, 3, 4]})\nprint(df.groupby([\"team\", \"fruit\"])[\"qty\"].sum())",
      "output": "team  fruit\nx     greengage    2\n      loquat     3\ny     greengage    4\nName: qty, dtype: int64",
      "tip": "The result has a two-level index. Each line is one pair of group values."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"team\"}}, {{s:\"fruit\"}} and {{s:\"qty\"}} from rows {{s:\"x\"}}/{{s:\"greengage\"}}/{{n:2}}, {{s:\"x\"}}/{{s:\"greengage\"}}/{{n:5}}, {{s:\"y\"}}/{{s:\"greengage\"}}/{{n:4}} and {{s:\"y\"}}/{{s:\"loquat\"}}/{{n:3}}. Make {{v:boards}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print the total {{s:\"qty\"}} for each pair of {{s:\"team\"}} and {{s:\"fruit\"}} using {{fn:groupby}}.\nThe output is:\n{{out:team fruit\nx greengage 7\ny greengage 4\nloquat 3\nname: qty, dtype: int64}}",
    "expected": "team fruit\nx greengage 7\ny greengage 4\nloquat 3\nname: qty, dtype: int64",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*boards\.groupby\s*\(\s*\[\s*["']team["']\s*,\s*["']fruit["']\s*\]\s*\)\s*\[\s*["']qty["']\s*\]\.sum\s*\(\s*\))/,
      "message": "Make boards from rows, then group by both columns with boards.groupby([\"team\", \"fruit\"])[\"qty\"].sum().",
    },
    "hint": "Make boards from rows, then boards.groupby([\"team\", \"fruit\"])[\"qty\"].sum().",
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "dock loads counts and gaps",
    "intro": "No new words. Your own dock table with counts, totals and gaps.",
    "task": "Set {{v:docks}} = [{{s:\"north\"}}, {{s:\"north\"}}, {{s:\"south\"}}, {{s:\"south\"}}, {{s:\"east\"}}], {{v:items}} = [{{s:\"box\"}}, {{s:\"crate\"}}, {{s:\"box\"}}, {{s:\"bag\"}}, {{s:\"crate\"}}], and {{v:loads}} = [4, None, 6, 2, 3]. Make df with pd.DataFrame columns \"dock\", \"item\" and \"load\" from docks, items and loads. Print the dock counts as a dict with df.value_counts after {{s:\"counts:\"}}, the total \"load\" per \"dock\" with df.groupby after {{s:\"total:\"}}, the \"load\" values as a list after df.fillna fills gaps with 0 after {{s:\"filled:\"}}, and the \"load\" values as a list after df.dropna drops the gap after {{s:\"dropped:\"}}.",
    "expected": "counts: {'north': 2, 'south': 2, 'east': 1}\ntotal: dock\neast 3.0\nnorth 4.0\nsouth 8.0\nName: load, dtype: float64\nfilled: [4.0, 0.0, 6.0, 2.0, 3.0]\ndropped: [4.0, 6.0, 2.0, 3.0]",
    "require": {
      "re": /(?=[\s\S]*\bdocks\s*=\s*\[)(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bloads\s*=\s*\[)(?=[\s\S]*\bdf\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*value_counts\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*fillna\s*\(\s*0\s*\))(?=[\s\S]*dropna\s*\(\s*\))(?=[\s\S]*counts:)(?=[\s\S]*total:)(?=[\s\S]*filled:)(?=[\s\S]*dropped:)(?=[\s\S]*print\s*\()/,
      "message": "Set docks, items and loads, make df, use value_counts, groupby, fillna(0) and dropna, and print all labels."
    },
    "hint": "Build df, use df[\"dock\"].value_counts().to_dict(), df.groupby(\"dock\")[\"load\"].sum(), df[\"load\"].fillna(0).tolist() and df[\"load\"].dropna().tolist()."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "agg: several totals",
    "ref": {
      "title": "agg()",
      "text": "agg([\"sum\", \"mean\"]) adds a total and an average for each group.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"y\", \"x\"], \"score\": [10, 20, 30]})\nprint(df.groupby(\"team\")[\"score\"].agg([\"sum\", \"mean\"]))",
      "line": "Agg([\"sum\", \"mean\"]) adds a total and an average for each group"
    },
    "lesson": {
      "lead": "agg runs several summaries together. Give it a list of summary names.",
      "steps": [
        "Group the rows and pick a column.",
        "Call .agg with a list like [\"sum\", \"mean\"].",
        "Read the new table of group answers."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"y\", \"x\"], \"score\": [10, 20, 30]})\nprint(df.groupby(\"team\")[\"score\"].agg([\"sum\", \"mean\"]))",
      "output": "      sum  mean\nteam           \nx      40  20.0\ny      20  20.0",
      "tip": "Each summary name becomes a column. The group names stay down the left."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"team\"}} and {{s:\"score\"}} from rows {{s:\"x\"}}/{{n:5}}, {{s:\"y\"}}/{{n:2}}, {{s:\"x\"}}/{{n:7}} and {{s:\"y\"}}/{{n:9}}. Make {{v:entries}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print the total and mean {{s:\"score\"}} per {{s:\"team\"}} with {{fn:agg}}.\nThe output is:\n{{out:sum mean\nteam\nx 12 6.0\ny 11 5.5}}",
    "expected": "sum mean\nteam\nx 12 6.0\ny 11 5.5",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*entries\.groupby\s*\(\s*["']team["']\s*\)\s*\[\s*["']score["']\s*\]\.(?:agg|aggregate)\s*\(\s*\[\s*["']sum["']\s*,\s*["']mean["']\s*\]\s*\))/,
      "message": "Make entries from rows, then print(entries.groupby(\"team\")[\"score\"].agg([\"sum\", \"mean\"])).",
    },
    "hint": "Make entries from rows, then print(entries.groupby(\"team\")[\"score\"].agg([\"sum\", \"mean\"])).",
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "sum, mean and count",
    "ref": {
      "title": "sum(), mean(), count()",
      "text": "sum() adds the column. mean() gives the average.",
      "code": "import pandas as pd\nmy_tallies = pd.DataFrame({\"score\": [10, 20, 30]})\nprint(my_tallies[\"score\"].sum())\nprint(my_tallies[\"score\"].mean())\nprint(my_tallies[\"score\"].count())",
      "line": "Sum() adds the column"
    },
    "lesson": {
      "lead": "Three calls answer quick questions about one column: what is the total, the average and the count?",
      "steps": [
        "Pick one column.",
        "Call .sum() for the total or .mean() for the average.",
        "Call .count() for how many values are not missing."
      ],
      "code": "import pandas as pd\nmy_records = pd.DataFrame({\"score\": [10, 20, 30]})\nprint(my_records[\"score\"].sum())\nprint(my_records[\"score\"].mean())\nprint(my_records[\"score\"].count())",
      "output": "60\n20.0\n3",
      "tip": "sum and mean skip missing values. count counts only values that are not missing."
    },
    "task": "Set {{v:scores}} to a dictionary with column {{s:\"score\"}} holding {{n:8}}, {{n:12}}, {{fn:np.nan}} and {{n:20}}. Make {{v:rows}} with {{fn:pd.DataFrame}} from {{v:scores}}. Print the {{s:\"score\"}} sum, mean and count on separate lines.\nThe output is:\n{{out:40.0\n13.333333333333334\n3}}",
    "expected": "40.0\n13.333333333333334\n3",
    "require": {
      "re": /(?=[\s\S]*\bscores\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*scores\s*\))(?=[\s\S]*rows\[\s*["']score["']\s*\]\.sum\s*\(\s*\)[\s\S]*rows\[\s*["']score["']\s*\]\.mean\s*\(\s*\)[\s\S]*rows\[\s*["']score["']\s*\]\.count\s*\(\s*\))/,
      "message": "Make rows from scores, then print rows[\"score\"].sum(), rows[\"score\"].mean() and rows[\"score\"].count().",
    },
    "hint": "Set scores = {\"score\": [8, 12, np.nan, 20]}, make rows = pd.DataFrame(scores), then print(sum, mean and count).",
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "describe",
    "ref": {
      "title": "describe()",
      "text": "describe() gives count, mean, std, min, max and quartiles for each number column. Text columns are left out.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"score\": [10, 20, 30, 40]})\nprint(df.describe())",
      "line": "Describe() gives count, mean, std, min, max and quartiles for each number column"
    },
    "lesson": {
      "lead": "describe gives a quick summary of every number column: count, mean, spread and the range.",
      "steps": [
        "Make a table with a number column.",
        "Call df.describe().",
        "Read the summary lines from count to max."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"score\": [10, 20, 30, 40]})\nprint(df.describe())",
      "output": "           score\ncount   4.000000\nmean   25.000000\nstd    12.909944\nmin    10.000000\n25%    17.500000\n50%    25.000000\n75%    32.500000\nmax    40.000000",
      "tip": "std is the standard deviation: a measure of how spread out the numbers are. 25%, 50% and 75% are quartiles."
    },
    "task": "Set {{v:prices}} to a dictionary with column {{s:\"price\"}} holding {{n:5}}, {{n:15}}, {{n:10}} and {{n:20}}. Make {{v:records}} with {{fn:pd.DataFrame}} from {{v:prices}}. Print the summary table with {{fn:describe}}.\nThe output is:\n{{out:price\ncount 4.000000\nmean 12.500000\nstd 6.454972\nmin 5.000000\n25% 8.750000\n50% 12.500000\n75% 16.250000\nmax 20.000000}}",
    "expected": "price\ncount 4.000000\nmean 12.500000\nstd 6.454972\nmin 5.000000\n25% 8.750000\n50% 12.500000\n75% 16.250000\nmax 20.000000",
    "require": {
      "re": /(?=[\s\S]*\bprices\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*prices\s*\))(?=[\s\S]*print\(\s*records\.describe\s*\(\s*\)\s*\))/,
      "message": "Make records from prices, then print(records.describe()).",
    },
    "hint": "Set prices = {\"price\": [5, 15, 10, 20]}, make records = pd.DataFrame(prices), then print(records.describe()).",
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "merge on one key",
    "ref": {
      "title": "merge()",
      "text": "merge(other, on=\"team\") joins two tables that share a column. Each row gets the matching values from the other table.",
      "code": "import pandas as pd\nteams = pd.DataFrame({\"team\": [\"x\", \"y\"], \"colour\": [\"rust\", \"cobalt\"]})\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\"], \"team\": [\"x\", \"y\"]})\nprint(df.merge(teams, on=\"team\"))",
      "line": "Merge(other, on=\"team\") joins two tables that share a column"
    },
    "lesson": {
      "lead": "merge joins two tables on a shared column. Each row finds its match in the other table.",
      "steps": [
        "Make two tables with one column name in common.",
        "Call df.merge(other, on=\"the shared column\").",
        "Read the joined table with columns from both."
      ],
      "code": "import pandas as pd\nteams = pd.DataFrame({\"team\": [\"x\", \"y\"], \"colour\": [\"rust\", \"cobalt\"]})\ndf = pd.DataFrame({\"name\": [\"Ada\", \"Ben\"], \"team\": [\"x\", \"y\"]})\nprint(df.merge(teams, on=\"team\"))",
      "output": "  name team colour\n0  Ada    x    rust\n1  Ben    y   cobalt",
      "tip": "The shared column appears once. The other columns come from both tables."
    },
    "task": "Set {{v:order_rows}} to a dictionary with columns {{s:\"item\"}} and {{s:\"shop\"}} from rows {{s:\"book\"}}/{{s:\"a\"}}, {{s:\"pen\"}}/{{s:\"b\"}} and {{s:\"bag\"}}/{{s:\"a\"}}. Make {{v:orders}} with {{fn:pd.DataFrame}} from {{v:order_rows}}. Set {{v:shop_rows}} to a dictionary with columns {{s:\"shop\"}} and {{s:\"town\"}} from rows {{s:\"a\"}}/{{s:\"Derby\"}} and {{s:\"b\"}}/{{s:\"Lichfield\"}}. Make {{v:shops}} with {{fn:pd.DataFrame}} from {{v:shop_rows}}. Print {{v:orders}}.merge with {{v:shops}} on {{s:\"shop\"}}.\nThe output is:\n{{out:item shop town\n0 book a Derby\n1 pen b Lichfield\n2 bag a Derby}}",
    "expected": "item shop town\n0 book a Derby\n1 pen b Lichfield\n2 bag a Derby",
    "require": {
      "re": /(?=[\s\S]*\border_rows\s*=\s*\{)(?=[\s\S]*\bshop_rows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*order_rows\s*\)[\s\S]*pd\.DataFrame\s*\(\s*shop_rows\s*\))(?=[\s\S]*orders\.merge\s*\(\s*shops\s*(?:,\s*how\s*=\s*["']inner["']\s*)?,\s*on\s*=\s*["']shop["']\s*\))/,
      "message": "Make both tables from their rows, then print(orders.merge(shops, on=\"shop\")).",
    },
    "hint": "Make orders from order_rows and shops from shop_rows, then print(orders.merge(shops, on=\"shop\")).",
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "site boxes agg and hubs",
    "intro": "No new words. Your own site table, totals and a merged town table.",
    "task": "Set {{v:sites}} = [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"a\"}}, {{s:\"c\"}}], {{v:boxes}} = [{{n:4}}, {{n:2}}, {{n:6}}, {{n:5}}], {{v:hub_sites}} = [{{s:\"a\"}}, {{s:\"c\"}}], and {{v:towns}} = [{{s:\"north\"}}, {{s:\"south\"}}]. Make df with pd.DataFrame columns \"site\" and \"boxes\" from sites and boxes, then make hubs with columns \"site\" and \"town\" from hub_sites and towns. Print the total and smallest \"boxes\" per \"site\" with df.agg after {{s:\"agg:\"}}, then print the \"boxes\" sum and count after {{s:\"totals:\"}}, then print the summary table of df with df.describe after {{s:\"summary:\"}}, then print the merged table with df.merge after {{s:\"merged:\"}}.",
    "expected": "agg: sum min\nsite\na 10 4\nb 2 2\nc 5 5\ntotals: sum 17\ncount 4\nName: boxes, dtype: int64\nsummary: boxes\ncount 4.000000\nmean 4.250000\nstd 1.707825\nmin 2.000000\n25% 3.500000\n50% 4.500000\n75% 5.250000\nmax 6.000000\nmerged: site boxes town\n0 a 4 north\n1 a 6 north\n2 c 5 south",
    "require": {
      "re": /(?=[\s\S]*\bsites\s*=\s*\[)(?=[\s\S]*\bboxes\s*=\s*\[)(?=[\s\S]*\bhub_sites\s*=\s*\[)(?=[\s\S]*\btowns\s*=\s*\[)(?=[\s\S]*\bdf\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*\bhubs\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*\.agg\s*\([^)]*["']sum["'][^)]*["']min["'])(?=[\s\S]*describe\s*\(\s*\))(?=[\s\S]*\.merge\s*\(\s*hubs\s*,\s*on\s*=\s*["']site["'])(?=[\s\S]*agg:)(?=[\s\S]*totals:)(?=[\s\S]*summary:)(?=[\s\S]*merged:)(?=[\s\S]*print\s*\()/,
      "message": "Set sites, boxes, hub_sites and towns, make df and hubs, use groupby with .agg(), describe() and merge(), and print all labels."
    },
    "hint": "Build df and hubs, then print df.groupby(\"site\")[\"boxes\"].agg([\"sum\", \"min\"]), df[\"boxes\"].agg([\"sum\", \"count\"]), df.describe() and df.merge(hubs, on=\"site\")."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "map or apply a function",
    "ref": {
      "title": "map() and apply()",
      "text": "map(function) runs a function on each value in the column. apply(function) does the same job.",
      "code": "import pandas as pd\ndef double(n):\n    return n * 2\ndf = pd.DataFrame({\"fruit\": [\"loquat\", \"lychee\"], \"qty\": [2, 4]})\ndf[\"double\"] = df[\"qty\"].map(double)\nprint(df)",
      "line": "Map(function) runs a function on each value in the column"
    },
    "lesson": {
      "lead": "map runs your function on every value in a column. apply does the same job on a column.",
      "steps": [
        "Write a small function with one input.",
        "Call df[\"qty\"].map(function) or .apply(function).",
        "Use the new column or print the result."
      ],
      "code": "import pandas as pd\ndef double(n):\n    return n * 2\ndf = pd.DataFrame({\"fruit\": [\"loquat\", \"lychee\"], \"qty\": [2, 4]})\ndf[\"double\"] = df[\"qty\"].map(double)\nprint(df)",
      "output": "   fruit  qty  double\n0  loquat    2       4\n1   lychee    4       8",
      "tip": "A short lambda works too: df[\"qty\"].map(lambda n: n * 2)."
    },
    "task": "Make {{v:tallies}} with {{fn:pd.DataFrame}} and column {{s:\"qty\"}} holding {{n:3}}, {{n:7}} and {{n:5}}. Write a function {{fn:triple_minus_one}} that returns {{n:3}} times its value minus {{n:1}}, add a {{s:\"result\"}} column using {{fn:map}} on the {{s:\"qty\"}} column with that function, then print the {{s:\"result\"}} column.\nThe output is:\n{{out:0 8\n1 20\n2 14\nname: result, dtype: int64}}",
    "expected": "0 8\n1 20\n2 14\nname: result, dtype: int64",
    "require": {
      "re": /\.map\s*\(/,
      "message": "Map the function with .map(...) on tallies[\"qty\"]."
    },
    "hint": "def triple_minus_one(n): return n * 3 - 1, then tallies[\"result\"] = tallies[\"qty\"].map(triple_minus_one) and print(tallies[\"result\"])."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "a first pivot_table",
    "ref": {
      "title": "pivot_table()",
      "text": "pivot_table(df, index=\"team\", columns=\"fruit\", values=\"qty\", aggfunc=\"sum\") makes a small table: one row per team, one column per fruit, totals inside. Missing pairs show NaN.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"x\", \"y\"], \"fruit\": [\"lychee\", \"mango\", \"lychee\"], \"qty\": [2, 3, 4]})\nprint(pd.pivot_table(df, index=\"team\", columns=\"fruit\", values=\"qty\", aggfunc=\"sum\"))",
      "line": "Pivot_table(df, index=\"team\", columns=\"fruit\", values=\"qty\", aggfunc=\"sum\") makes a small…"
    },
    "lesson": {
      "lead": "pivot_table turns rows into a grid. One column names the rows, another names the columns, and the numbers fill the cells.",
      "steps": [
        "Give the column for rows with index=.",
        "Give the column for columns with columns=.",
        "Give the number column with values= and the summary with aggfunc=."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"team\": [\"x\", \"x\", \"y\"], \"fruit\": [\"lychee\", \"mango\", \"lychee\"], \"qty\": [2, 3, 4]})\nprint(pd.pivot_table(df, index=\"team\", columns=\"fruit\", values=\"qty\", aggfunc=\"sum\"))",
      "output": "fruit  lychee  mango\nteam              \nx        2.0   3.0\ny        4.0   NaN",
      "tip": "A missing pair becomes NaN because no row had that team and fruit together."
    },
    "task": "Set {{v:rows}} to a dictionary with columns {{s:\"team\"}}, {{s:\"fruit\"}} and {{s:\"qty\"}} from rows {{s:\"x\"}}/{{s:\"lychee\"}}/{{n:2}}, {{s:\"x\"}}/{{s:\"mango\"}}/{{n:3}}, {{s:\"y\"}}/{{s:\"lychee\"}}/{{n:4}}, {{s:\"y\"}}/{{s:\"lychee\"}}/{{n:1}} and {{s:\"y\"}}/{{s:\"mango\"}}/{{n:5}}. Make {{v:dockets}} with {{fn:pd.DataFrame}} from {{v:rows}}. Print the pivot grid of total {{s:\"qty\"}} with {{s:\"team\"}} as the index, {{s:\"fruit\"}} as the columns using {{fn:pd.pivot_table}}.\nThe output is:\n{{out:fruit lychee mango\nteam\nx 2 3\ny 5 5}}",
    "expected": "fruit lychee mango\nteam\nx 2 3\ny 5 5",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\{)(?=[\s\S]*pd\.DataFrame\s*\(\s*rows\s*\))(?=[\s\S]*(?:pd\.pivot_table|dockets\.pivot_table)\s*\(\s*(?:dockets\s*,\s*)?(?:index\s*=\s*["']team["']|["']team["']\s*)\s*,\s*columns\s*=\s*["']fruit["']\s*,\s*values\s*=\s*["']qty["']\s*,\s*aggfunc\s*=\s*["']sum["'])/,
      "message": "Make dockets from rows, then print(pd.pivot_table(dockets, index=\"team\", columns=\"fruit\", values=\"qty\", aggfunc=\"sum\")).",
    },
    "hint": "Make dockets from rows, then print(pd.pivot_table(dockets, index=\"team\", columns=\"fruit\", values=\"qty\", aggfunc=\"sum\")).",
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "writing to_csv",
    "ref": {
      "title": "to_csv()",
      "text": "to_csv saves a table as comma-separated text. index=False keeps the file clean for other programs.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"mango\", \"quince\"], \"qty\": [4, 6]})\ndf.to_csv(\"out.csv\", index=False)\nwith open(\"out.csv\") as my_lists:\n    print(my_lists.read().strip())",
      "line": "to_csv saves a table as comma-separated text"
    },
    "lesson": {
      "lead": "to_csv saves a table as comma-separated text. index=False keeps the file clean for other programs.",
      "steps": [
        "Start with a DataFrame.",
        "Call df.to_csv(\"name.csv\", index=False).",
        "Open the file to check the CSV text."
      ],
      "code": "import pandas as pd\ndf = pd.DataFrame({\"fruit\": [\"mango\", \"quince\"], \"qty\": [4, 6]})\ndf.to_csv(\"out.csv\", index=False)\nwith open(\"out.csv\") as my_indexes:\n    print(my_indexes.read().strip())",
      "output": "fruit,qty\nmango,4\nquince,6",
      "tip": "Without index=False, each line would start with the row number and a comma."
    },
    "task": "Set {{v:items}} = [{{s:\"cake\"}}, {{s:\"tart\"}}] and {{v:qtys}} = [{{n:2}}, {{n:5}}]. Make totals with pd.DataFrame columns \"item\" and \"qty\" from items and qtys. Write it to \"pantry.csv\" with totals.to_csv(\"pantry.csv\", index=False), then read the file with open and print its text.",
    "expected": "item,qty\ncake,2\ntart,5",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bqtys\s*=\s*\[)(?=[\s\S]*\btotals\s*=\s*pd\.DataFrame\s*\()(?=[\s\S]*totals\.to_csv\s*\(\s*["']pantry\.csv["']\s*,\s*index\s*=\s*False\s*\))(?=[\s\S]*open\s*\(\s*["']pantry\.csv["'])(?=[\s\S]*print\s*\()/,
      "message": "Set items and qtys, make totals, write it with totals.to_csv(\"pantry.csv\", index=False), then open pantry.csv and print its text."
    },
    "hint": "Make totals, call totals.to_csv(\"pantry.csv\", index=False), then open the file and print f.read().strip()."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "this is where real data work happens",
    "ref": {
      "title": "real data work",
      "text": "A table from a CSV file, a filter, a groupby and a total answer a real question. Those steps are the daily work of data analysis.",
      "code": "import pandas as pd\nwith open(\"sales.csv\", \"w\") as main_stock:\n    main_stock.write(\"shop,item,qty\\nA,quince,2\\nA,apricot,3\\nB,quince,4\\n\")\nmain_measurements = pd.read_csv(\"sales.csv\")\nprint(main_measurements.groupby(\"shop\")[\"qty\"].sum())",
      "line": "A table from a CSV file, a filter, a groupby and a total answer a real question"
    },
    "lesson": {
      "lead": "Put the pieces together: read a file, group the rows and add a column. Those small steps answer real questions.",
      "steps": [
        "Write or read a table from a CSV file.",
        "Pick the rows and columns you need.",
        "Group, count or total to get the answer."
      ],
      "code": "import pandas as pd\nwith open(\"sales.csv\", \"w\") as main_roster:\n    main_roster.write(\"shop,item,qty\\nA,quince,2\\nA,apricot,3\\nB,quince,4\\n\")\nmain_catalog = pd.read_csv(\"sales.csv\")\nprint(main_catalog.groupby(\"shop\")[\"qty\"].sum())",
      "output": "shop\nA    5\nB    4\nName: qty, dtype: int64",
      "tip": "This is where real data work happens: a file of rows becomes a clear answer."
    },
    "task": "Set {{v:rows}} = [[{{s:\"cake\"}}, {{n:2}}], [{{s:\"cake\"}}, {{n:3}}], [{{s:\"tart\"}}, {{n:4}}]] and {{v:label}} = {{s:\"my grouped total is\"}}. Write {{s:\"sales.csv\"}} with header \"snack,count\" and one row per pair in rows. Read it with pd.read_csv. Print {{v:label}}, then print the grouped total with df.groupby and sum after {{s:\"totals:\"}}, then print the mean of \"count\" after {{s:\"mean:\"}}.",
    "expected": "my grouped total is\ntotals: snack\ncake 5\ntart 4\nName: count, dtype: int64\nmean: 3.0",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\blabel\s*=\s*["']my grouped total is["'])(?=[\s\S]*pd\.read_csv\s*\([^)]*sales\.csv)(?=[\s\S]*groupby\s*\([^)]*snack[^)]*\))(?=[\s\S]*\.sum\s*\(\s*\))(?=[\s\S]*\.mean\s*\(\s*\))(?=[\s\S]*totals:)(?=[\s\S]*mean:)(?=[\s\S]*print\s*\()/,
      "message": "Set rows and label, write and read sales.csv, use groupby with sum and mean, and print label, totals: and mean:."
    },
    "hint": "Write sales.csv from rows, read it with pd.read_csv, print label, then print df.groupby(\"snack\")[\"count\"].sum() and df[\"count\"].mean() with their labels."
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "zone units csv exit",
    "intro": "One pandas task. Your own orders CSV with filters, totals and counts.",
    "task": "Set {{v:names}} = [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"c\"}}, {{s:\"d\"}}], {{v:zones}} = [{{s:\"n\"}}, {{s:\"n\"}}, {{s:\"s\"}}, {{s:\"s\"}}], {{v:units}} = [{{n:4}}, {{n:7}}, {{n:2}}, {{n:5}}], and {{v:threshold}} = {{n:4}}. Write {{s:\"orders.csv\"}} with header \"name,zone,units\" and one row per name, zone and units. Read it with pd.read_csv, then print the rows with \"units\" over threshold after {{s:\"over:\"}}, the total \"units\" per \"zone\" with df.groupby after {{s:\"totals:\"}}, the mean \"units\" after {{s:\"mean:\"}}, the \"name\" column sorted by \"units\" from highest to lowest with df.sort_values after {{s:\"sorted:\"}}, and how often each \"zone\" appears as a list of pairs with df.value_counts after {{s:\"zones:\"}}.",
    "expected": "over: name zone units\n1 b n 7\n3 d s 5\ntotals: zone\nn 11\ns 7\nName: units, dtype: int64\nmean: 4.5\nsorted: 1 b\n3 d\n0 a\n2 c\nName: name, dtype: object\nzones: [('n', 2), ('s', 2)]",
    "require": {
      "re": /(?=[\s\S]*\bnames\s*=\s*\[)(?=[\s\S]*\bzones\s*=\s*\[)(?=[\s\S]*\bunits\s*=\s*\[)(?=[\s\S]*\bthreshold\s*=\s*4\b)(?=[\s\S]*orders\.csv)(?=[\s\S]*read_csv\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*sort_values\s*\(\s*["']units["']\s*,\s*ascending\s*=\s*False\s*\))(?=[\s\S]*value_counts\s*\(\s*\))(?=[\s\S]*over:)(?=[\s\S]*totals:)(?=[\s\S]*mean:)(?=[\s\S]*sorted:)(?=[\s\S]*zones:)(?=[\s\S]*print\s*\()/,
      "message": "Set names, zones, units and threshold, write and read orders.csv, use groupby, sort_values descending and value_counts, and print all labels."
    },
    "hint": "Write orders.csv from names, zones and units, read it, filter units > threshold, then print groupby totals, mean, sorted names and value_counts pairs."
  }
];
