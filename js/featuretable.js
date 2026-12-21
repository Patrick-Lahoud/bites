// Building a Feature Table: clean feature rows, column names, two-value and
// one-hot flags, date slices, rolling averages and lags, missing rows and
// aligned labels, train-only scaling, length checks, aligned table text,
// comma round trips and a 12-row feature table project.
// 33 lessons, six challenges and the exit last. All tables are fixed.

export const FEATURE_TABLE_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "one row per example",
    "ref": {
      "title": "feature table",
      "text": "One row for each example. One column for each thing the model may use as input.",
      "code": "table = [\n    {\"city_flag\": 1, \"orders\": 10, \"bought\": 1},\n    {\"city_flag\": 0, \"orders\": 14, \"bought\": 0}\n]\nprint(len(table), list(table[0].keys()))",
      "line": "One row for each example"
    },
    "lesson": {
      "lead": "A feature table is the clean table a model reads. Each row is one example. Each input column is one thing the model may use. The answer column, called the label, sits at the end.",
      "steps": [
        "Make one row for each example.",
        "Give each input its own column.",
        "Keep the label column last, separate from the inputs."
      ],
      "code": "table = [\n    {\"city_flag\": 1, \"orders\": 10, \"bought\": 1},\n    {\"city_flag\": 0, \"orders\": 14, \"bought\": 0},\n    {\"city_flag\": 1, \"orders\": 18, \"bought\": 1}\n]\nprint(\"rows:\", len(table))\nprint(\"columns:\", list(table[0].keys()))\nprint(\"label last:\", list(table[0].keys())[-1] == \"bought\")",
      "tip": "Count the rows to check each example is there. Columns have names so the model can use them by name. The label sits last so it is easy to keep it out of the inputs.",
      "output": "rows: 3\ncolumns: ['city_flag', 'orders', 'bought']\nlabel last: True\n"
    },
    "task": "Build {{v:ledger}} with {{n:5}} rows and three keys in this order: {{s:\"city_flag\"}}, {{s:\"orders\"}}, {{s:\"bought\"}}. Print the row count, the column names and the last key name: {{out:rows: 5\\ncolumns: ['city_flag', 'orders', 'bought']\\nlabel last: bought}}",
    "expected": "rows: 5\ncolumns: ['city_flag', 'orders', 'bought']\nlabel last: bought",
    "hint": "Make five dicts with city_flag, orders and bought. Print len(ledger), list(ledger[0].keys()) and list(ledger[0].keys())[-1].",
    "require": {
      "re": /len\s*\(\s*ledger\s*\)[\s\S]*keys\s*\(\)[\s\S]*\[-1\]/,
      "message": "Build a five-row clean ledger and print its row count, column names and last key name."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "mixed raw rows",
    "ref": {
      "title": "raw rows",
      "text": "Raw rows often mix text, numbers and missing pieces. A date is text, a city is text, a price may be text, and some rows have gaps.",
      "code": "row = {\"date\": \"2026-01-05\", \"city\": \"Bristol\", \"orders\": \"10\", \"spend\": \"21.5\"}\nprint(type(row[\"date\"]).__name__, type(row[\"orders\"]).__name__)",
      "line": "Raw rows often mix text, numbers and missing pieces"
    },
    "lesson": {
      "lead": "Raw rows are the records you start with. They mix a date string, a city name, a count and a price. A model cannot read that mix directly. Dates must become numbers, city names must become flags, and text numbers must become real numbers.",
      "steps": [
        "Look at each field and its type.",
        "Find text fields that should be numbers.",
        "Find columns that need a flag or a date part."
      ],
      "code": "rows = [\n    {\"date\": \"2026-01-05\", \"city\": \"Bristol\", \"orders\": \"10\", \"spend\": \"21.5\", \"label\": 1},\n    {\"date\": \"2026-02-12\", \"city\": \"Ely\", \"orders\": \"12\", \"spend\": \"26.0\", \"label\": 0},\n    {\"date\": \"2026-03-19\", \"city\": \"Bristol\", \"orders\": \"14\", \"spend\": \"24.5\", \"label\": 1}\n]\nstock = rows[0]\nprint(\"row:\", stock)\nprint(\"date is text:\", isinstance(stock[\"date\"], str))\nprint(\"orders is text:\", isinstance(stock[\"orders\"], str))\nprint(\"spend is text:\", isinstance(stock[\"spend\"], str))",
      "tip": "The date is a fixed string. The city is a name. The order count and the price are saved as text here. The label is already a number, and it stays last.",
      "output": "row: {'date': '2026-01-05', 'city': 'Bristol', 'orders': '10', 'spend': '21.5', 'label': 1}\ndate is text: True\norders is text: True\nspend is text: True\n"
    },
    "task": "Start with three raw rows shaped like { {{s:\"date\"}}: {{s:\"2026-05-04\"}}, {{s:\"city\"}}: {{s:\"Bristol\"}}, {{s:\"orders\"}}: {{n:9}}, {{s:\"spend\"}}: {{s:\"18.5\"}}, {{s:\"label\"}}: {{n:0}} } and two more rows in the same order. Print the raw keys, the type name of the date field, the type name of the orders field and the first row's label: {{out:raw keys: ['date', 'city', 'orders', 'spend', 'label']\\ndate text: str\\norders number: int\\nlabel: 0}}",
    "expected": "raw keys: ['date', 'city', 'orders', 'spend', 'label']\ndate text: str\norders number: int\nlabel: 0",
    "hint": "Use type(rows[0][\"date\"]).__name__ and type(rows[0][\"orders\"]).__name__ to print the type names.",
    "require": {
      "re": /list\s*\(\s*rows\s*\[\s*0\s*\]\s*\.keys\s*\(\)\s*\)[\s\S]*type\s*\(\s*rows\s*\[\s*0\s*\]\s*\[\s*"date"\s*\]\s*\)[\s\S]*print/,
      "message": "Show the raw row keys, the types of the date and orders fields, and the first label."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "pick by name",
    "ref": {
      "title": "columns by name",
      "text": "Choose input columns and the label column by name. Write the input names in a list.",
      "code": "row = {\"spend\": 31.0, \"orders\": 13, \"city\": \"Wells\", \"date\": \"2026-01-26\", \"bought\": 0}\ninputs = [\"orders\", \"spend\", \"city\"]\nprint({name: row[name] for name in inputs}, row[\"bought\"])",
      "line": "Choose input columns and the label column by name"
    },
    "lesson": {
      "lead": "Pick columns by name, never by position. Say the input names in a list and the label name in its own text. If the raw row columns move around, picking by name still gets the right fields.",
      "steps": [
        "Write the input names in a list: inputs = [\"orders\", \"spend\", \"city\"].",
        "Write the label name as text: label = \"bought\".",
        "Read each field with row[name], not row[0] or row[1]."
      ],
      "code": "raw = {\"date\": \"2026-01-05\", \"city\": \"Norwich\", \"orders\": 10, \"spend\": 21.5, \"bought\": 1}\ninputs = [\"city\", \"orders\", \"spend\"]\nlabel = \"bought\"\npicked = {name: raw[name] for name in inputs}\nshipments = raw[label]\nprint(\"picked:\", picked)\nprint(\"label:\", shipments)\nprint(\"by position would get:\", list(raw.values())[0])",
      "tip": "The picked dict keeps the input names. row[\"city\"] is still the city when the raw columns change order. A position like row[0] would now point at a date instead.",
      "output": "picked: {'city': 'Norwich', 'orders': 10, 'spend': 21.5}\nlabel: 1\nby position would get: 2026-01-05\n"
    },
    "task": "Use {{v:register}} = { {{s:\"spend\"}}: {{n:27.5}}, {{s:\"date\"}}: {{s:\"2026-04-12\"}}, {{s:\"city\"}}: {{s:\"Norwich\"}}, {{s:\"bought\"}}: {{n:1}}, {{s:\"orders\"}}: {{n:8}} }. Set {{v:inputs}} = [{{s:\"orders\"}}, {{s:\"spend\"}}, {{s:\"city\"}}] and {{v:label}} = {{s:\"bought\"}}. Build {{v:picked}} by reading each input name from {{v:register}}, then print the picked dict, the label and whether the same values come back after the column order changes: {{out:picked: {'orders': 8, 'spend': 27.5, 'city': 'Norwich'}\\nlabel: 1\\nsame after reorder: true}}",
    "expected": "picked: {'orders': 8, 'spend': 27.5, 'city': 'Norwich'}\nlabel: 1\nsame after reorder: true",
    "hint": "Use picked = {name: register[name] for name in inputs}. Reverse the raw items into a new dict and read the same names to compare.",
    "require": {
      "re": /inputs\s*=\s*\[[\s\S]*label\s*=\s*"bought"[\s\S]*picked\s*=\s*\{[\s\S]*for\s+name\s+in\s+inputs[\s\S]*print/,
      "message": "Read the inputs and label by name and show that a different column order does not change the values."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "your own category flags",
    "ref": {
      "title": "two-value encoding",
      "text": "A column with only two values can become one number column. Make a dict that maps each value to 1 or 0.",
      "code": "city_code = {\"Exeter\": 1, \"Ripon\": 0}\nrows = [{\"city\": \"Exeter\"}, {\"city\": \"Ripon\"}]\nflags = [city_code[invoices[\"city\"]] for invoices in rows]\nprint(flags)",
      "line": "A column with only two values can become one number column"
    },
    "lesson": {
      "lead": "A two-value column, like city with Exeter and Ripon, can become one 0 or 1 column. Make a dict with one code for each value. Then use a comprehension to code every row.",
      "steps": [
        "Make the code dict: city_code = {\"Exeter\": 1, \"Ripon\": 0}.",
        "Loop over rows in a list comprehension.",
        "Look up each row value in the dict to get 0 or 1."
      ],
      "code": "rows = [\n    {\"city\": \"Exeter\", \"orders\": 10},\n    {\"city\": \"Ripon\", \"orders\": 12},\n    {\"city\": \"Exeter\", \"orders\": 14},\n    {\"city\": \"Ripon\", \"orders\": 15}\n]\ncity_code = {\"Exeter\": 1, \"Ripon\": 0}\nflags = [city_code[bookings[\"city\"]] for bookings in rows]\nprint(\"codes:\", city_code)\nprint(\"flags:\", flags)\nprint(\"count:\", len(flags))",
      "tip": "The dict maps each city to one number. The comprehension visits each row and makes the flag list. Every city with the same code gets the same 0 or 1.",
      "output": "codes: {'Exeter': 1, 'Ripon': 0}\nflags: [1, 0, 1, 0]\ncount: 4\n"
    },
    "task": "Pick two or three categories of your own and at least {{n:4}} rows that use them. Map each category to {{n:0}} or {{n:1}} in a dict, build the flags for your rows with a list comprehension, and print the dict, the flags and one short sentence of your own about them.",
    "expected": "",
    "hint": "For example rows = [{\"pet\": \"cat\", \"visits\": 3}, {\"pet\": \"dog\", \"visits\": 5}], pet_code = {\"cat\": 1, \"dog\": 0}, flags = [pet_code[r[\"pet\"]] for r in rows], then print and add a sentence.",
    "intro": "Free choice. Pick your categories and make your own flags.",
    "open": true
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "one column per value",
    "ref": {
      "title": "one-hot by loop",
      "text": "A column with three or more values needs one 0 or 1 column for each value. Loop over the values and set a 1 only in the column for the row's value.",
      "code": "row = {\"city\": \"Truro\"}\nvalues = [\"Durham\", \"Truro\", \"Hull\"]\nout = {}\nfor ratings in values:\n    out[\"city_\" + ratings] = 1 if row[\"city\"] == ratings else 0\nprint(out)",
      "line": "A column with three or more values needs one 0 or 1 column for each value"
    },
    "lesson": {
      "lead": "When a column has three or more values, make one 0 or 1 column per value. Build the columns with a loop. Each row gets a 1 in exactly one value column and 0 in the rest.",
      "steps": [
        "List every value: cities = [\"leeds\", \"york\", \"hull\"].",
        "Loop over rows, then loop over the values.",
        "Set city_ + value to 1 when the row matches, else 0."
      ],
      "code": "rows = [\n    {\"city\": \"Durham\", \"orders\": 10},\n    {\"city\": \"Truro\", \"orders\": 12},\n    {\"city\": \"Hull\", \"orders\": 14}\n]\ncities = [\"Hull\", \"Durham\", \"Truro\"]\nout = []\nfor receipts in rows:\n    row = {\"orders\": receipts[\"orders\"]}\n    for city in cities:\n        row[\"city_\" + city] = 1 if receipts[\"city\"] == city else 0\n    out.append(row)\nfor receipts in out[:2]:\n    print(receipts)\nprint(\"flag columns:\", [name for name in out[0] if name.startswith(\"city_\")])",
      "tip": "Each row gets three new columns: city_Hull, city_Leeds and city_York. One of them is 1 and the other two are 0. The loop creates the columns for every value.",
      "output": "{'orders': 10, 'city_Hull': 0, 'city_Leeds': 1, 'city_York': 0}\n{'orders': 12, 'city_Hull': 0, 'city_Leeds': 0, 'city_York': 1}\nflag columns: ['city_Hull', 'city_Leeds', 'city_York']\n"
    },
    "task": "Use rows with city {{s:\"leeds\"}} and orders {{n:4}}, city {{s:\"york\"}} and orders {{n:9}}, and city {{s:\"hull\"}} and orders {{n:6}}. Loop over the cities {{s:\"leeds\"}}, {{s:\"york\"}} and {{s:\"hull\"}} to build flag columns named city_ followed by the city name, with {{n:1}} for a match and {{n:0}} otherwise. Print the encoded first two rows and whether each row has one column per city: {{out:{'orders': 4, 'city_leeds': 1, 'city_york': 0, 'city_hull': 0}\\n{'orders': 9, 'city_leeds': 0, 'city_york': 1, 'city_hull': 0}\\none column per value: true}}",
    "expected": "{'orders': 4, 'city_leeds': 1, 'city_york': 0, 'city_hull': 0}\n{'orders': 9, 'city_leeds': 0, 'city_york': 1, 'city_hull': 0}\none column per value: true",
    "hint": "Start each output row with the orders value, then loop for city in cities and set row[\"city_\" + city] = 1 if r[\"city\"] == city else 0.",
    "require": {
      "re": /for\s+city\s+in\s+cities[\s\S]*city_\s*[\s\S]*if\s+r\s*\[\s*"city"\s*\]\s*==\s*city\s+else\s+0[\s\S]*print/,
      "message": "Use a loop to make one flag column per city value and print the encoded rows and a check for the flag columns."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "your first clean table",
    "intro": "No new words. Pick your own raw rows, code channels and add city flag columns.",
    "task": "Pick your own five raw rows, each a dict with {{s:\"date\"}}, {{s:\"city\"}}, {{s:\"channel\"}}, {{s:\"orders\"}}, {{s:\"spend\"}} and {{s:\"bought\"}}. Use {{v:orders}} and {{v:spend}} as inputs and {{v:bought}} as the label, keeping the label last. Code {{v:channel}} with a dict and comprehension (for example {{s:\"web\"}} as {{n:1}} and {{s:\"shop\"}} as {{n:0}}). Add three city flag columns named {{s:\"city_\"}} plus each city value in your rows with a loop, and keep the label last. Print row count, first clean row, last key name, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*inputs\s*=\s*\[)(?=[\s\S]*label\s*=\s*["']bought["'])(?=[\s\S]*channel\s*=\s*\{[^}\n]*for\s+)(?=[\s\S]*for\s+city\s+in\s+cities)(?=[\s\S]*row\s*\[\s*label\s*\]\s*=\s*r\s*\[\s*label\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Pick inputs and label by name, code channel with a dict comprehension, add city flags with a loop and keep the label last."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "month from a slice",
    "ref": {
      "title": "date slice: month",
      "text": "A date saved as text like 2026-01-05 has a fixed shape. Take a slice to get the month: date[5:7] gives the two month digits.",
      "code": "date = \"2026-01-05\"\nmonth = int(date[5:7])\nprint(month)",
      "line": "A date saved as text like 2026-01-05 has a fixed shape"
    },
    "lesson": {
      "lead": "A date text like 2026-01-05 holds the year, month and day in fixed places. A slice picks the month digits. int() turns them into a number the model can use. No clock is read; the feature comes from the saved date text.",
      "steps": [
        "Find the month characters: positions 5 and 6.",
        "Take the slice date[5:7].",
        "Turn it into a number with int()."
      ],
      "code": "dates = [\"2026-01-05\", \"2026-02-12\", \"2026-12-23\"]\nmonths = [int(reviews[5:7]) for reviews in dates]\nprint(\"months:\", months)\nprint(\"first date:\", dates[0])\nprint(\"first month text:\", dates[0][5:7])",
      "tip": "The month slice starts at position 5 and stops before position 7. int(\"01\") becomes 1. Every row gets its own month from its own date text.",
      "output": "months: [1, 2, 12]\nfirst date: 2026-01-05\nfirst month text: 01\n"
    },
    "task": "Use {{v:date}} = {{s:\"2026-09-08\"}}. Take the month slice from positions {{n:5}} to {{n:7}} and convert it with {{fn:int}}. Print the month number, the two-digit slice and whether the slice has two digits: {{out:month: 9\\nmonth text: 09\\nsame shape: true}}",
    "expected": "month: 9\nmonth text: 09\nsame shape: true",
    "hint": "Set month = int(date[5:7]), then print month, date[5:7] and len(date[5:7]) == 2.",
    "require": {
      "re": /int\s*\(\s*date\s*\[\s*5\s*:\s*7\s*\]\s*\)[\s\S]*print/,
      "message": "Take the month slice from the date text, convert it with int(), and print the number, slice and shape check."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "day from a slice",
    "ref": {
      "title": "date slice: day",
      "text": "The day of the month is another slice of the same date text. date[8:10] gives the two day digits.",
      "code": "date = \"2026-04-03\"\nday = int(date[8:10])\nprint(day)",
      "line": "The day of the month is another slice of the same date text"
    },
    "lesson": {
      "lead": "The day of the month is in the last two places of the date text. The slice date[8:10] takes those two characters. int() turns them into a number. This is an honest feature because it comes from the row's own date text.",
      "steps": [
        "Find the day characters: positions 8 and 9.",
        "Take the slice date[8:10].",
        "Turn it into a number with int()."
      ],
      "code": "dates = [\"2026-01-05\", \"2026-02-12\", \"2026-12-23\"]\ndays = [int(logs[8:10]) for logs in dates]\nprint(\"days:\", days)\nprint(\"last two:\", dates[2][8:10])\nprint(\"first day text:\", dates[0][8:10])",
      "tip": "date[8:10] takes only the day digits. int(\"05\") becomes 5, so the leading zero goes away. A day column is a number from 1 to 31.",
      "output": "days: [5, 12, 23]\nlast two: 23\nfirst day text: 05\n"
    },
    "task": "Start with {{v:row}} = { {{s:\"date\"}}: {{s:\"2026-06-21\"}}, {{s:\"orders\"}}: {{n:9}} }. Take the day slice from positions {{n:8}} to {{n:10}}, convert it with {{fn:int}} and store it in {{s:\"day\"}}. Print the day, the whole row and whether the date text is still in the row: {{out:day: 21\\nrow: {'date': '2026-06-21', 'orders': 9, 'day': 21}\\nrow kept date: true}}",
    "expected": "day: 21\nrow: {'date': '2026-06-21', 'orders': 9, 'day': 21}\nrow kept date: true",
    "hint": "Use day = int(row[\"date\"][8:10]) and row[\"day\"] = day. Check that row[\"date\"] is still \"2026-06-21\".",
    "require": {
      "re": /int\s*\(\s*row\s*\[\s*"date"\s*\]\s*\[\s*8\s*:\s*10\s*\]\s*\)[\s\S]*row\s*\[\s*"day"\s*\]\s*=[\s\S]*print/,
      "message": "Read the day slice, convert it with int(), store it in the row and print the row and checks."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "three-row average",
    "ref": {
      "title": "rolling average",
      "text": "A 3-row moving average smooths a count column. For row 2, add rows 0, 1 and 2 and divide by 3.",
      "code": "orders = [10, 12, 14, 13, 16]\navg = round(sum(orders[0:3]) / 3, 2)\nprint(avg)",
      "line": "A 3-row moving average smooths a count column"
    },
    "lesson": {
      "lead": "A moving average smooths a noisy count. For a 3-row window, each average uses the current row and the two rows before it. The first average is at position 2. Then the window slides down one row.",
      "steps": [
        "For row 2, take the slice orders[0:3].",
        "Add the three values and divide by 3.",
        "Round to two places and repeat with the next window."
      ],
      "code": "orders = [10, 12, 14, 13, 16]\nevents = orders[0] + orders[1] + orders[2]\navg = round(events / 3, 2)\nprint(\"first three:\", orders[:3])\nprint(\"sum:\", events)\nprint(\"average:\", avg)\nprint(\"next three average:\", round(sum(orders[1:4]) / 3, 2))",
      "tip": "The first window holds three counts. The next window drops the first count and adds the fourth. sum(orders[1:4]) / 3 gives 13.0.",
      "output": "first three: [10, 12, 14]\nsum: 36\naverage: 12.0\nnext three average: 13.0\n"
    },
    "task": "Use {{v:orders}} = [{{n:8}}, {{n:11}}, {{n:13}}, {{n:16}}, {{n:19}}]. Sum the first three values and divide by {{n:3}} for the average at row {{n:2}}; do the same for the next three values for row {{n:3}}; round each average to {{n:2}} places. Print the first sum, both averages and whether they differ: {{out:sum 0 to 2: 32\\naverage at row 2: 10.67\\naverage at row 3: 13.33\\ndiffer: true}}",
    "expected": "sum 0 to 2: 32\naverage at row 2: 10.67\naverage at row 3: 13.33\ndiffer: true",
    "hint": "Use orders[0:3] and orders[1:4]. Compute sum(...) / 3 and round each result to 2 places.",
    "require": {
      "re": /orders\s*\[\s*0\s*:\s*3\s*\][\s\S]*orders\s*\[\s*1\s*:\s*4\s*\]/,
      "message": "Use two three-value slices, sum and divide each by 3, and print the sum and both rounded averages."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "rolling edges None",
    "ref": {
      "title": "rolling with None",
      "text": "The first two rows cannot have a 3-row average because there are not three rows yet. Mark them with None.",
      "code": "orders = [10, 12, 14, 13]\nrolling = [None, None]\nfor i in range(2, len(orders)):\n    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))\nprint(rolling)",
      "line": "The first two rows cannot have a 3-row average because there are not three rows yet"
    },
    "lesson": {
      "lead": "The first two rows are too short for a 3-row window. Mark their rolling value as None instead of inventing a number. Start the rolling list with two None values, then loop from position 2 and append each new average.",
      "steps": [
        "Start the list with two missing marks: [None, None].",
        "Loop i from 2 to the end of the count list.",
        "Append the average of orders[i-2:i+1]."
      ],
      "code": "orders = [10, 12, 14, 13, 16, 18]\nrolling = [None, None]\nfor i in range(2, len(orders)):\n    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))\nfor i in range(len(orders)):\n    print(i, orders[i], rolling[i])\nprint(\"missing at start:\", rolling[0] is None, rolling[1] is None)",
      "tip": "The rolling list has the same length as the count list. Positions 0 and 1 are None. Position 2 holds the average of the first three counts.",
      "output": "0 10 None\n1 12 None\n2 14 12.0\n3 13 13.0\n4 16 14.33\n5 18 15.67\nmissing at start: True True\n"
    },
    "task": "Use {{v:orders}} = [{{n:7}}, {{n:9}}, {{n:11}}, {{n:14}}, {{n:16}}]. Start {{v:rolling}} = [{{v:None}}, {{v:None}}] and loop {{v:i}} from {{n:2}} to the end of the list, appending the average of the last three orders at each step rounded to {{n:2}} places. Print the rolling list, the first two missing marks and the last average: {{out:[none, none, 9.0, 11.33, 13.67]\\nfirst missing: none none\\nlast: 13.67}}",
    "expected": "[none, none, 9.0, 11.33, 13.67]\nfirst missing: none none\nlast: 13.67",
    "hint": "Loop for i in range(2, len(orders)) and append round(sum(orders[i-2:i+1]) / 3, 2). Print rolling, rolling[0] and rolling[1], then rolling[-1].",
    "require": {
      "re": /rolling\s*=\s*\[\s*None\s*,\s*None\s*\][\s\S]*range\s*\(\s*2\s*,\s*len\s*\(\s*orders\s*\)\s*\)[\s\S]*append\s*\([\s\S]*print/,
      "message": "Build the rolling list with two None marks and a three-row average for every later row."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "yesterday's count",
    "ref": {
      "title": "lag feature",
      "text": "A lag feature copies a value from an earlier row into the current row. For a one-row lag, the value at row i is the count at row i - 1.",
      "code": "orders = [10, 12, 14]\nlag1 = [None] + orders[:-1]\nprint(lag1)",
      "line": "A lag feature copies a value from an earlier row into the current row"
    },
    "lesson": {
      "lead": "A lag feature gives a row the count from the row before it. It is like yesterday's count copied down one row. The very first row has nothing before it, so its lag is None.",
      "steps": [
        "Make the list start with None.",
        "Add the count list without its last value: orders[:-1].",
        "Check that each row i holds orders[i - 1]."
      ],
      "code": "orders = [10, 12, 14, 13, 16]\nlag1 = [None] + orders[:-1]\nfor i in range(len(orders)):\n    print(i, orders[i], lag1[i])\nprint(\"first is None:\", lag1[0] is None)",
      "tip": "orders[:-1] drops the last count. That leaves the counts shifted down one place. The None at the front fills the first row. The lengths stay the same.",
      "output": "0 10 None\n1 12 10\n2 14 12\n3 13 14\n4 16 13\nfirst is None: True\n"
    },
    "task": "Use {{v:orders}} = [{{n:4}}, {{n:6}}, {{n:9}}, {{n:13}}]. Build {{v:lag1}} with {{v:None}} first followed by every order except the last. Print the orders, the lag list, whether the first lag is {{v:None}} and whether the tail copies the orders: {{out:orders: [4, 6, 9, 13]\\nlag1: [none, 4, 6, 9]\\nfirst missing: true\\ncopied down: true}}",
    "expected": "orders: [4, 6, 9, 13]\nlag1: [none, 4, 6, 9]\nfirst missing: true\ncopied down: true",
    "hint": "Set lag1 = [None] + orders[:-1]. Check lag1[1:] == orders[:-1] for copied down.",
    "require": {
      "re": /lag1\s*=\s*\[\s*None\s*\]\s*\+\s*orders\s*\[\s*:\s*-1\s*\][\s\S]*print/,
      "message": "Shift the orders down one row with None at the front and print the lag and checks."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "date and window features",
    "intro": "No new words. Pick your own dated rows and orders, then add month, day, rolling and lag features.",
    "task": "Pick your own six rows with a {{s:\"date\"}} as YYYY-MM-DD text and an {{s:\"orders\"}} number. Add {{s:\"month\"}} and {{s:\"day\"}} numbers from date slices, a {{n:3}}-row rolling average with {{v:None}} in the first two rows, and a one-row lag with {{v:None}} in the first row. Attach all features to each row. Print the first row, third row, first four rolling values, first three lag values, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*rolling\s*=\s*\[\s*None\s*,\s*None\s*\])(?=[\s\S]*lags\s*=\s*\[\s*None\s*\]\s*\+)(?=[\s\S]*\[\s*5\s*:\s*7\s*\])(?=[\s\S]*\[\s*8\s*:\s*10\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Slice month and day from the date text, add rolling3 with two None edges and lag1 with one None edge, then print the results."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "drop missing rows",
    "ref": {
      "title": "drop missing",
      "text": "A missing value is written as None. Many models cannot use None in an input column.",
      "code": "rows = [{\"day\": 5, \"lag1\": None}, {\"day\": 12, \"lag1\": 10}]\nkept = [panels for panels in rows if panels[\"lag1\"] is not None]\nprint(len(rows) - len(kept))",
      "line": "A missing value is written as None"
    },
    "lesson": {
      "lead": "A missing value is None. If any input column is None, drop that row. Use all() over the input names to test every input. Then count the rows that went: before minus after.",
      "steps": [
        "List the input column names.",
        "Keep a row only when every input is not None.",
        "Count the dropped rows: len(rows) - len(kept)."
      ],
      "code": "rows = [\n    {\"day\": 5, \"rolling3\": None, \"lag1\": None},\n    {\"day\": 12, \"rolling3\": None, \"lag1\": 10},\n    {\"day\": 19, \"rolling3\": 12.0, \"lag1\": 12},\n    {\"day\": 26, \"rolling3\": 13.0, \"lag1\": 14},\n    {\"day\": 2, \"rolling3\": 14.33, \"lag1\": 13}\n]\ninputs = [\"day\", \"rolling3\", \"lag1\"]\nkept = [entries for entries in rows if all(entries[listings] is not None for listings in inputs)]\ndropped = len(rows) - len(kept)\nprint(\"rows before:\", len(rows))\nprint(\"rows after:\", len(kept))\nprint(\"dropped:\", dropped)",
      "tip": "The first two rows have None in rolling3, so they go. The last three rows have every input, so they stay. The count shows exactly how many rows the table lost.",
      "output": "rows before: 5\nrows after: 3\ndropped: 2\n"
    },
    "task": "Use rows with {{v:day}} and {{v:rolling3}} values: ({{n:5}}, {{v:None}}), ({{n:12}}, {{v:None}}), ({{n:19}}, {{n:12.0}}), ({{n:26}}, {{n:13.0}}), ({{n:2}}, {{n:14.33}}). Keep only rows where every listed input is not {{v:None}}, using {{v:inputs}} = [{{s:\"day\"}}, {{s:\"rolling3\"}}]. Print the kept count, the dropped count and the first kept day: {{out:kept: 3\\ndropped: 2\\nfirst kept day: 19}}",
    "expected": "kept: 3\ndropped: 2\nfirst kept day: 19",
    "hint": "Use kept = [r for r in rows if all(r[name] is not None for name in inputs)]. The dropped count is len(rows) - len(kept).",
    "require": {
      "re": /all\s*\([\s\S]*is\s+not\s+None[\s\S]*for\s+name\s+in\s+inputs[\s\S]*dropped[\s\S]*print/,
      "message": "Keep only rows with no None in the listed inputs and print the kept count, dropped count and first day."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "labels stay lined up",
    "ref": {
      "title": "aligned labels",
      "text": "When a row drops, its label must drop too. Keep rows and labels in two lists and add both in the same turn of the loop.",
      "code": "rows = [{\"day\": 19, \"lag1\": 12}, {\"day\": 26, \"lag1\": 14}]\nlabels = [0, 1]\nkept_rows = []\nkept_labels = []\nfor boards in range(len(rows)):\n    kept_rows.append(rows[boards])\n    kept_labels.append(labels[boards])\nprint(len(kept_rows) == len(kept_labels))",
      "line": "When a row drops, its label must drop too"
    },
    "lesson": {
      "lead": "A row and its label are a pair. If you drop a row and keep the label list whole, every label after it points at the wrong row. Drop them together. Then check the two lists have the same length.",
      "steps": [
        "Keep two empty lists: kept_rows and kept_labels.",
        "In one loop, add a row and its label at the same index.",
        "Print both lengths and check they match."
      ],
      "code": "rows = [\n    {\"day\": 5, \"rolling3\": None},\n    {\"day\": 12, \"rolling3\": None},\n    {\"day\": 19, \"rolling3\": 12.0},\n    {\"day\": 26, \"rolling3\": 13.0},\n    {\"day\": 2, \"rolling3\": 14.33}\n]\nlabels = [0, 1, 0, 1, 1]\ninputs = [\"day\", \"rolling3\"]\nkept_rows = []\nkept_labels = []\nfor grids in range(len(rows)):\n    if all(rows[grids][sheets] is not None for sheets in inputs):\n        kept_rows.append(rows[grids])\n        kept_labels.append(labels[grids])\nprint(\"rows:\", len(kept_rows))\nprint(\"labels:\", len(kept_labels))\nprint(\"same length:\", len(kept_rows) == len(kept_labels))\nprint(\"labels kept:\", kept_labels)",
      "tip": "Only rows 2, 3 and 4 pass the test, so their labels are labels[2], labels[3] and labels[4]. Both lists have length 3. The labels are still on the correct rows.",
      "output": "rows: 3\nlabels: 3\nsame length: True\nlabels kept: [0, 1, 1]\n"
    },
    "task": "Use five rows with day and {{v:rolling3}}: ({{n:5}}, {{v:None}}), ({{n:12}}, {{v:None}}), ({{n:19}}, {{n:12.0}}), ({{n:26}}, {{n:13.0}}), ({{n:2}}, {{n:14.33}}), with matching {{v:labels}} = [{{n:1}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:0}}]. Drop rows with a missing input and keep the matching label in the same loop using {{v:inputs}} = [{{s:\"day\"}}, {{s:\"rolling3\"}}]. Print the kept row count, the kept label count, whether the lengths match and the kept labels: {{out:rows: 3\\nlabels: 3\\nsame length: true\\nlabels kept: [1, 1, 0]}}",
    "expected": "rows: 3\nlabels: 3\nsame length: true\nlabels kept: [1, 1, 0]",
    "hint": "Loop over indices and append rows[i] and labels[i] in the same if block. Print len(kept_rows) == len(kept_labels).",
    "require": {
      "re": /kept_rows\s*=\s*\[\][\s\S]*kept_labels\s*=\s*\[\][\s\S]*append\s*\(\s*rows\s*\[\s*i\s*\]\s*\)[\s\S]*append\s*\(\s*labels\s*\[\s*i\s*\]\s*\)[\s\S]*print/,
      "message": "Drop missing rows and their labels together in one loop, then print the lengths, the length check and the kept labels."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "train rows set scale",
    "ref": {
      "title": "train-only stats",
      "text": "Scaling uses a mean and a standard deviation. Take them from the training rows only.",
      "code": "train = [10, 12, 14, 16]\nmean = sum(train) / len(train)\nsd = (sum((v - mean) ** 2 for v in train) / len(train)) ** 0.5\nprint(round(mean, 2), round(sd, 2))",
      "line": "Scaling uses a mean and a standard deviation"
    },
    "lesson": {
      "lead": "A scale needs a mean and a standard deviation (sd). Learn them from the training rows only. Do not include test rows. If test rows change the mean or sd, information from the test set leaks into the model, as unit 58 showed.",
      "steps": [
        "Split the rows into train first, then test.",
        "Compute mean and sd from the train values only.",
        "Reuse those train numbers on the test rows."
      ],
      "code": "orders = [14, 13, 16, 18, 20, 19, 22, 24, 30, 35]\ntrain = orders[:8]\nheld = orders[8:]\ndef mean(charts):\n    return sum(charts) / len(charts)\ndef sd(charts):\n    maps = mean(charts)\n    return round((sum((v - maps) ** 2 for v in charts) / len(charts)) ** 0.5, 2)\nprint(\"train mean:\", round(mean(train), 2))\nprint(\"train sd:\", sd(train))\nprint(\"all mean:\", round(mean(orders), 2))\nprint(\"all sd:\", sd(orders))\nprint(\"held rows:\", len(held))",
      "tip": "The train mean is 18.25 and the train sd is about 3.56. The all-row sd is larger because the held rows have higher values. A scaler must not see those held values.",
      "output": "train mean: 18.25\ntrain sd: 3.56\nall mean: 21.1\nall sd: 6.62\nheld rows: 2\n"
    },
    "task": "Use {{v:orders}} = [{{n:12}}, {{n:14}}, {{n:16}}, {{n:15}}, {{n:18}}, {{n:20}}, {{n:22}}, {{n:21}}, {{n:29}}, {{n:31}}]. Write {{fn:mean}} and {{fn:sd}} for a list of values. Compute the mean and standard deviation with the first eight values only, and compare them with the mean and standard deviation of all ten values. Print the training mean, training standard deviation, all-row mean, all-row standard deviation rounded to {{n:2}} places each, and the first training value: {{out:train mean: 17.25\\ntrain sd: 3.34\\nall mean: 19.8\\nall sd: 5.93\\nfirst train value: 12}}",
    "expected": "train mean: 17.25\ntrain sd: 3.34\nall mean: 19.8\nall sd: 5.93\nfirst train value: 12",
    "hint": "Set train = orders[:8]. In sd(), use (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5, then round to 2 places.",
    "require": {
      "re": /train\s*=\s*orders\s*\[\s*:\s*8\s*\][\s\S]*def\s+sd[\s\S]*print/,
      "message": "Compute mean and standard deviation on the first eight values only and print them beside the all-row values."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "scale two columns",
    "ref": {
      "title": "apply train scale",
      "text": "To scale a column, subtract the train mean and divide by the train sd. Do this for both number columns.",
      "code": "train = [10, 12, 14]\ncards = sum(train) / 3\ns = (sum((forms - cards) ** 2 for forms in train) / 3) ** 0.5\nprint(round((12 - cards) / s, 2))",
      "line": "To scale a column, subtract the train mean and divide by the train sd"
    },
    "lesson": {
      "lead": "Scaling turns a value into the number of standard deviations it sits from the mean. Use the train mean and train sd for every row. The same train numbers scale both train rows and test rows, so the columns stay comparable.",
      "steps": [
        "Compute the train mean and sd for one column.",
        "For each row, do (value - mean) / sd.",
        "Round the result and repeat for the second column."
      ],
      "code": "rows = [\n    {\"orders\": 14, \"spend\": 24.5},\n    {\"orders\": 13, \"spend\": 31.0},\n    {\"orders\": 16, \"spend\": 35.5},\n    {\"orders\": 18, \"spend\": 30.0},\n    {\"orders\": 20, \"spend\": 42.0},\n    {\"orders\": 19, \"spend\": 39.5},\n    {\"orders\": 22, \"spend\": 46.0},\n    {\"orders\": 24, \"spend\": 51.5},\n    {\"orders\": 30, \"spend\": 55.0},\n    {\"orders\": 35, \"spend\": 60.0}\n]\ndef mean(dossiers):\n    return sum(dossiers) / len(dossiers)\ndef sd(dossiers):\n    briefs = mean(dossiers)\n    return (sum((digests - briefs) ** 2 for digests in dossiers) / len(dossiers)) ** 0.5\ntrain = rows[:8]\ndef scaled(notes, value):\n    dossiers = [memos[notes] for memos in train]\n    return round((value - mean(dossiers)) / sd(dossiers), 2)\nfor notes in [\"orders\", \"spend\"]:\n    dossiers = [memos[notes] for memos in train]\n    print(notes, \"mean:\", round(mean(dossiers), 2), \"sd:\", round(sd(dossiers), 2))\nprint(\"first scaled:\", scaled(\"orders\", rows[0][\"orders\"]), scaled(\"spend\", rows[0][\"spend\"]))\nprint(\"test scaled:\", scaled(\"orders\", rows[8][\"orders\"]), scaled(\"spend\", rows[8][\"spend\"]))",
      "tip": "Both columns get a train mean and a train sd. Each value is shifted by the mean and divided by the sd. Row 0 is below the mean in both columns. The test row is above it in both columns.",
      "output": "orders mean: 18.25 sd: 3.56\nspend mean: 37.5 sd: 8.4\nfirst scaled: -1.19 -1.55\ntest scaled: 3.3 2.08\n"
    },
    "task": "Use eight rows with orders and spend: ({{n:12}}, {{n:22.0}}), ({{n:15}}, {{n:25.5}}), ({{n:14}}, {{n:24.0}}), ({{n:18}}, {{n:30.0}}), ({{n:20}}, {{n:35.0}}), ({{n:17}}, {{n:31.0}}), ({{n:24}}, {{n:42.0}}), ({{n:27}}, {{n:48.0}}). Use the first six rows as training rows. For each column, compute the training mean and standard deviation, then scale the last row with those training values rounded to {{n:2}} places. Print each column's mean, standard deviation and last scaled value: {{out:orders mean: 16.0 sd: 2.65\\norders last scaled: 4.16\\nspend mean: 27.92 sd: 4.48\\nspend last scaled: 4.49}}",
    "expected": "orders mean: 16.0 sd: 2.65\norders last scaled: 4.16\nspend mean: 27.92 sd: 4.48\nspend last scaled: 4.49",
    "hint": "Set train = rows[:6]. For col in [\"orders\", \"spend\"], compute m and s from train only and print round((rows[-1][col] - m) / s, 2).",
    "require": {
      "re": /train\s*=\s*rows\s*\[\s*:\s*6\s*\][\s\S]*for\s+col\s+in\s+\[[\s\S]*spend[\s\S]*print/,
      "message": "Scale both number columns with the training mean and standard deviation and print the last row's scaled values."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "fail loudly",
    "ref": {
      "title": "length check",
      "text": "A check function stops the script when rows and labels have different lengths. Use if and raise ValueError.",
      "code": "def check_lengths(rows, labels):\n    if len(rows) != len(labels):\n        raise ValueError(\"rows and labels must have the same length\")\ncheck_lengths([1, 2], [0, 1])\nprint(\"ok\")",
      "line": "A check function stops the script when rows and labels have different lengths"
    },
    "lesson": {
      "lead": "A length check is a small function that compares len(rows) and len(labels). If they differ, it raises ValueError. The script stops at once. A loud stop is safer than a model that silently pairs a row with the wrong label.",
      "steps": [
        "Write def check_lengths(rows, labels):.",
        "If len(rows) != len(labels), raise ValueError with a clear message.",
        "Call it after every drop and catch the error to show the message."
      ],
      "code": "def check_lengths(rows, labels):\n    if len(rows) != len(labels):\n        raise ValueError(\"rows and labels must have the same length\")\nrows = [{\"day\": 19}, {\"day\": 26}, {\"day\": 2}]\nlabels = [0, 1, 1]\ncheck_lengths(rows, labels)\nprint(\"check passed:\", len(rows), len(labels))\ntry:\n    check_lengths(rows, [0, 1])\nexcept ValueError as err:\n    print(\"caught:\", err)",
      "tip": "A correct pair passes and prints the counts. A mismatch raises ValueError, and the try block catches it so you can see the message. In normal use, the error stops the run before any wrong training happens.",
      "output": "check passed: 3 3\ncaught: rows and labels must have the same length\n"
    },
    "task": "Write {{fn:check_lengths}} that raises {{v:ValueError}} with the message {{s:\"rows and labels must have the same length\"}} when the row and label counts differ. Call it with {{n:5}} rows and {{n:4}} labels inside a {{v:try}} block, catch the error and print the caught message and both sizes: {{out:caught: rows and labels must have the same length\\nsizes: 5 4}}",
    "expected": "caught: rows and labels must have the same length\nsizes: 5 4",
    "hint": "Inside check_lengths use if len(rows) != len(labels): raise ValueError(...). Catch with except ValueError as err: and print err.",
    "require": {
      "re": /def\s+check_lengths\s*\([\s\S]*raise\s+ValueError[\s\S]*except\s+ValueError[\s\S]*print/,
      "message": "Raise ValueError when the row and label lengths differ, catch it and print the message and both sizes."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "clean, check, scale",
    "intro": "No new words. Pick your own eight rows, drop missing inputs and scale from the first four kept rows.",
    "task": "Pick your own eight rows with fields {{s:\"day\"}}, {{s:\"orders\"}}, {{s:\"spend\"}}, {{s:\"rolling3\"}} and {{s:\"label\"}}; make two rows have {{v:None}} as rolling3. Treat day and rolling3 as inputs, drop rows with a missing input together with their label in one loop into {{v:kept_rows}} and {{v:kept_labels}}, call {{fn:check_lengths}} on the kept rows and labels, and use the first four kept rows as train. Compute means and standard deviations for orders and spend from train only and scale both columns on every kept row. Print the orders and spend train means and sds rounded to {{n:2}} places, counts of kept rows, kept labels and dropped rows, the first kept row scaled orders and spend, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*kept_rows\s*=\s*\[\])(?=[\s\S]*kept_labels\s*=\s*\[\])(?=[\s\S]*check_lengths\s*\(\s*kept_rows\s*,\s*kept_labels\s*\))(?=[\s\S]*train\s*=\s*kept_rows\s*\[\s*:\s*4\s*\])(?=[\s\S]*for\s+col\s+in\s+\[)(?=[\s\S]*print\s*\()/,
      "message": "Drop rows with missing inputs while keeping labels in line, check lengths, scale from the first four kept rows and print the results."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "three-column table",
    "ref": {
      "title": "aligned table",
      "text": "A small table is easy to read when its columns line up. Print a header line, then one line per row.",
      "code": "rows = [{\"day\": 19, \"orders\": 14, \"spend\": 24.5}]\nprint(\"day\".ljust(5) + \"orders\".rjust(8) + \"spend\".rjust(8))\nfor my_register in rows:\n    print(str(my_register[\"day\"]).ljust(5) + str(my_register[\"orders\"]).rjust(8) + str(my_register[\"spend\"]).rjust(8))",
      "line": "A small table is easy to read when its columns line up"
    },
    "lesson": {
      "lead": "A small table has three parts: a header, the fixed column widths and one line per row. Put the day on the left with ljust(). Push the numbers to the right with rjust(). One print for the header, one print inside the loop for each row.",
      "steps": [
        "Print the header names with the same widths as the data.",
        "Loop over the rows, one line each.",
        "Join str(value).ljust(width) and str(value).rjust(width) pieces."
      ],
      "code": "rows = [\n    {\"day\": 19, \"orders\": 14, \"spend\": 24.5},\n    {\"day\": 26, \"orders\": 13, \"spend\": 31.0},\n    {\"day\": 2, \"orders\": 16, \"spend\": 35.5}\n]\nprint(\"day\".ljust(5) + \"orders\".rjust(8) + \"spend\".rjust(8))\nfor my_ledger in rows:\n    print(str(my_ledger[\"day\"]).ljust(5) + str(my_ledger[\"orders\"]).rjust(8) + str(my_ledger[\"spend\"]).rjust(8))",
      "tip": "The header and every row use the same widths: 5 for day, 8 for orders and 8 for spend. The score column is pushed to the right. The table needs no extra library.",
      "output": "day    orders   spend\n19         14    24.5\n26         13    31.0\n2          16    35.5\n"
    },
    "task": "Use four rows with day, orders and spend: ({{n:5}}, {{n:8}}, {{n:19.5}}), ({{n:12}}, {{n:10}}, {{n:22.0}}), ({{n:19}}, {{n:12}}, {{n:24.5}}), ({{n:26}}, {{n:14}}, {{n:28.0}}). Print a header and the four rows as a three-column table: day left-aligned in width {{n:5}} with {{fn:ljust}}, orders right-aligned in width {{n:8}} with {{fn:rjust}}, and spend right-aligned in width {{n:8}} with {{fn:rjust}}: {{out:day orders spend\\n5 8 19.5\\n12 10 22.0\\n19 12 24.5\\n26 14 28.0}}",
    "expected": "day orders spend\n5 8 19.5\n12 10 22.0\n19 12 24.5\n26 14 28.0",
    "hint": "Print \"day\".ljust(5) + \"orders\".rjust(8) + \"spend\".rjust(8), then loop over rows and build each line with str(value) and the same widths.",
    "require": {
      "re": /ljust\s*\(\s*5\s*\)[\s\S]*rjust\s*\(\s*8\s*\)[\s\S]*for\s+r\s+in\s+rows[\s\S]*print/,
      "message": "Print the aligned header and each row in three columns using ljust() and rjust()."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "write plain lines",
    "ref": {
      "title": "comma text lines",
      "text": "A table can become plain text lines kept in memory. For each row, join the three values as text with a comma between them.",
      "code": "rows = [{\"day\": 19, \"orders\": 14, \"spend\": 24.5}]\nlines = [str(my_catalog[\"day\"]) + \",\" + str(my_catalog[\"orders\"]) + \",\" + str(my_catalog[\"spend\"]) for my_catalog in rows]\nprint(\"\\n\".join(lines))",
      "line": "A table can become plain text lines kept in memory"
    },
    "lesson": {
      "lead": "A table can be saved as plain text in memory. Each row becomes one line with commas between the values. All values are turned to text with str(). Join the lines with a newline. Do not open a file for this.",
      "steps": [
        "Turn each row into one line: day, a comma, orders, a comma, spend.",
        "Put the lines in a list.",
        "Join them with \"\\n\".join(lines) and print the text."
      ],
      "code": "rows = [\n    {\"day\": 19, \"orders\": 14, \"spend\": 24.5},\n    {\"day\": 26, \"orders\": 13, \"spend\": 31.0},\n    {\"day\": 2, \"orders\": 16, \"spend\": 35.5}\n]\nlines = [str(my_roster[\"day\"]) + \",\" + str(my_roster[\"orders\"]) + \",\" + str(my_roster[\"spend\"]) for my_roster in rows]\ntable_text = \"\\n\".join(lines)\nprint(table_text)\nprint(\"lines:\", len(lines))\nprint(\"one text:\", isinstance(table_text, str))",
      "tip": "Each row becomes text like 19,14,24.5. The newline piece joins the lines into one text block. The list still holds one line per row, so you can count them.",
      "output": "19,14,24.5\n26,13,31.0\n2,16,35.5\nlines: 3\none text: True\n"
    },
    "task": "Use three rows with day, orders and spend: ({{n:7}}, {{n:9}}, {{n:15.5}}), ({{n:14}}, {{n:11}}, {{n:18.0}}), ({{n:21}}, {{n:13}}, {{n:20.5}}). Turn each row into a comma-separated line in memory using {{fn:str}}, join the lines with a newline into {{v:table_text}}, and print the text, the line count and whether the result is one string: {{out:7,9,15.5\\n14,11,18.0\\n21,13,20.5\\nlines: 3\\none text: true}}",
    "expected": "7,9,15.5\n14,11,18.0\n21,13,20.5\nlines: 3\none text: true",
    "hint": "Build lines with str(r[\"day\"]) + \",\" + str(r[\"orders\"]) + \",\" + str(r[\"spend\"]) in a comprehension, then join with \"\\n\". Use isinstance(table_text, str).",
    "require": {
      "re": /str\s*\(\s*r\s*\[\s*"day"\s*\]\s*\)[\s\S]*join\s*\(\s*lines\s*\)[\s\S]*isinstance\s*\(\s*table_text\s*,\s*str\s*\)/,
      "message": "Write the rows as comma-separated text lines in memory, join them with a newline and print the text and checks."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "read lines back",
    "ref": {
      "title": "split by comma",
      "text": "The split() method cuts text at a mark. split(\",\") cuts a comma text line into a list of three text pieces.",
      "code": "line = \"19,14,24.5\"\nparts = line.split(\",\")\nprint(parts)",
      "line": "The split() method cuts text at a mark"
    },
    "lesson": {
      "lead": "To read comma text lines back, call split(\",\") on each line. Each line becomes a list of three text pieces. Check how many pieces you get from each line. Nothing is read from a file.",
      "steps": [
        "Loop over the lines.",
        "Call line.split(\",\") on each line.",
        "Print the pieces and count how many fields each line has."
      ],
      "code": "lines = [\"19,14,24.5\", \"26,13,31.0\", \"2,16,35.5\"]\nfor line in lines:\n    parts = line.split(\",\")\n    print(parts)\nprint(\"first day text:\", lines[0].split(\",\")[0])\nprint(\"fields per line:\", [len(line.split(\",\")) for line in lines])",
      "tip": "split(\",\") gives [\"19\", \"14\", \"24.5\"] for the first line. Every piece is still text. A count of fields shows whether each line has the three pieces you expect.",
      "output": "['19', '14', '24.5']\n['26', '13', '31.0']\n['2', '16', '35.5']\nfirst day text: 19\nfields per line: [3, 3, 3]\n"
    },
    "task": "Use {{v:roster}} = [{{s:\"9,12,21.0\"}}, {{s:\"15,14,26.5\"}}]. Split each line on commas, collect the pieces for each row, and print the pieces, the row count, the second row's orders text and whether each line has three fields: {{out:[['9', '12', '21.0'], ['15', '14', '26.5']]\\ncount: 2\\nsecond orders: 14\\nall three fields: true}}",
    "expected": "[['9', '12', '21.0'], ['15', '14', '26.5']]\ncount: 2\nsecond orders: 14\nall three fields: true",
    "hint": "Loop over roster, set parts = line.split(\",\"), append parts to rows, then print rows, len(rows), rows[1][1] and all(len(r) == 3 for r in rows).",
    "require": {
      "re": /split\s*\(\s*","\s*\)[\s\S]*len\s*\(\s*rows\s*\)[\s\S]*all\s*\(\s*len\s*\(/,
      "message": "Split the comma text roster into pieces and print the pieces, row count and field checks."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "numbers from text",
    "ref": {
      "title": "parse pieces",
      "text": "split(\",\") gives text, not numbers. Turn the day and orders pieces into int(), and the spend piece into float().",
      "code": "parts = \"19,14,24.5\".split(\",\")\nrow = {\"day\": int(parts[0]), \"orders\": int(parts[1]), \"spend\": float(parts[2])}\nprint(row)",
      "line": "Split(\",\") gives text, not numbers"
    },
    "lesson": {
      "lead": "Text pieces from split() must be turned back into numbers before maths or a model can use them. Use int() for whole counts and float() for prices with decimals. Keep the field names from the table.",
      "steps": [
        "Split one line with split(\",\").",
        "Apply int() to the day and orders pieces.",
        "Apply float() to the spend piece and build a dict."
      ],
      "code": "my_inventory = [\"19,14,24.5\", \"26,13,31.0\", \"2,16,35.5\"]\nparsed = []\nfor line in my_inventory:\n    parts = line.split(\",\")\n    parsed.append({\"day\": int(parts[0]), \"orders\": int(parts[1]), \"spend\": float(parts[2])})\nfor my_stock in parsed:\n    print(my_stock)\nprint(\"orders type:\", type(parsed[0][\"orders\"]).__name__)\nprint(\"spend type:\", type(parsed[0][\"spend\"]).__name__)",
      "tip": "The pieces look like numbers but they are text. int(\"14\") gives 14. float(\"24.5\") gives 24.5. Now each field has its numeric type.",
      "output": "{'day': 19, 'orders': 14, 'spend': 24.5}\n{'day': 26, 'orders': 13, 'spend': 31.0}\n{'day': 2, 'orders': 16, 'spend': 35.5}\norders type: int\nspend type: float\n"
    },
    "task": "Use {{v:catalog}} = {{s:\"12,18,34.5\"}}. Split on commas and build a row dict with day and orders as {{fn:int}} and spend as {{fn:float}}. Print the row, orders plus spend and day plus {{n:1}}: {{out:{'day': 12, 'orders': 18, 'spend': 34.5}\\ntotal: 52.5\\nday plus one: 13}}",
    "expected": "{'day': 12, 'orders': 18, 'spend': 34.5}\ntotal: 52.5\nday plus one: 13",
    "hint": "Set parts = catalog.split(\",\") and build row = {\"day\": int(parts[0]), \"orders\": int(parts[1]), \"spend\": float(parts[2])}.",
    "require": {
      "re": /split\s*\(\s*","\s*\)[\s\S]*int\s*\(\s*parts\s*\[\s*0\s*\]\s*\)[\s\S]*float\s*\(\s*parts\s*\[\s*2\s*\]\s*\)[\s\S]*print/,
      "message": "Split the line, parse each piece to a number with int() or float(), then print the row and sums."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "round trip counts",
    "ref": {
      "title": "round trip check",
      "text": "A round trip writes rows as text and reads them back. Check the row count before and after.",
      "code": "rows = [{\"day\": 19, \"orders\": 14, \"spend\": 24.5}]\nline = str(rows[0][\"day\"]) + \",\" + str(rows[0][\"orders\"]) + \",\" + str(rows[0][\"spend\"])\nparts = line.split(\",\")\nprint(int(parts[0]) == rows[0][\"day\"])",
      "line": "A round trip writes rows as text and reads them back"
    },
    "lesson": {
      "lead": "A round trip is write then read back. Turn the rows into comma text, split the text back into pieces, parse the numbers and compare with the start. Check the count and the values. This proves the plain text kept the table intact.",
      "steps": [
        "Write the rows as comma text in memory.",
        "Split and parse the text back into number rows.",
        "Compare the count and every value with the start."
      ],
      "code": "rows = [\n    {\"day\": 19, \"orders\": 14, \"spend\": 24.5},\n    {\"day\": 26, \"orders\": 13, \"spend\": 31.0},\n    {\"day\": 2, \"orders\": 16, \"spend\": 35.5}\n]\nlines = [str(my_shipments[\"day\"]) + \",\" + str(my_shipments[\"orders\"]) + \",\" + str(my_shipments[\"spend\"]) for my_shipments in rows]\ntext = \"\\n\".join(lines)\nread_back = []\nfor line in text.split(\"\\n\"):\n    parts = line.split(\",\")\n    read_back.append([int(parts[0]), int(parts[1]), float(parts[2])])\nprint(\"rows before:\", len(rows))\nprint(\"rows after:\", len(read_back))\nprint(\"values match:\", read_back[0] == [19, 14, 24.5])\nprint(\"all match:\", read_back == [[my_shipments[\"day\"], my_shipments[\"orders\"], my_shipments[\"spend\"]] for my_shipments in rows])",
      "tip": "The text uses 24.5 and float(\"24.5\") gives the same number. The count is 3 on both sides. Every row matches, so the round trip lost nothing.",
      "output": "rows before: 3\nrows after: 3\nvalues match: True\nall match: True\n"
    },
    "task": "Use four rows with day, orders and spend: ({{n:7}}, {{n:9}}, {{n:15.5}}), ({{n:12}}, {{n:11}}, {{n:18.0}}), ({{n:19}}, {{n:13}}, {{n:20.5}}), ({{n:26}}, {{n:15}}, {{n:23.0}}). Write them as comma text in memory, join with newlines, split the text back and parse each row with {{fn:int}} and {{fn:float}}. Print the line count, the read-back row count and whether every parsed row matches the start: {{out:text lines: 4\\nrows read: 4\\nsame: true}}",
    "expected": "text lines: 4\nrows read: 4\nsame: true",
    "hint": "Join the lines with \"\\n\", split with text.split(\"\\n\"), then parse each piece with int() and float() and compare with the original row values.",
    "require": {
      "re": /text\s*\.split\s*\(\s*"\\n"\s*\)[\s\S]*int\s*\(\s*parts\s*\[\s*0\s*\]\s*\)[\s\S]*float\s*\(\s*parts\s*\[\s*2\s*\]\s*\)[\s\S]*==/,
      "message": "Round trip the four rows through comma text and parsed numbers, then print the counts and equality check."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "table and text",
    "intro": "No new words. Pick your own four rows, print an aligned table and round-trip them through comma text.",
    "task": "Pick your own four rows with {{s:\"day\"}}, {{s:\"orders\"}} and {{s:\"spend\"}}. Print an aligned table with the header {{s:\"day orders spend\"}}, day in width {{n:5}} using {{fn:ljust}}, and orders and spend in width {{n:8}} using {{fn:rjust}}. Write the same rows as comma text lines in memory, split them back and parse day and orders with {{fn:int}} and spend with {{fn:float}}. Print the lines written, rows read, whether every parsed row matches the start, and a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*ljust\s*\(\s*5\s*\))(?=[\s\S]*rjust\s*\(\s*8\s*\))(?=[\s\S]*split\s*\(\s*["'],["']\s*\))(?=[\s\S]*int\s*\(\s*parts)(?=[\s\S]*float\s*\(\s*parts)(?=[\s\S]*print\s*\()/,
      "message": "Align day with ljust(5) and the numbers with rjust(8), round-trip through comma text with int() and float(), and print the check."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "build a feature row",
    "ref": {
      "title": "feature row builder",
      "text": "One handler builds each feature row from a raw row. It adds the city flag, month, day, rolling3 and lag1, then puts the label last.",
      "code": "raw = {\"date\": \"2026-01-05\", \"city\": \"Bath\", \"orders\": 10, \"spend\": 21.5}\ncity_code = {\"Bath\": 1, \"Chichester\": 0}\nrow = {\"city_flag\": city_code[raw[\"city\"]], \"day\": int(raw[\"date\"][8:10]), \"orders\": raw[\"orders\"], \"label\": 1}\nprint(row)",
      "line": "One handler builds each feature row from a raw row"
    },
    "lesson": {
      "lead": "A feature row builder turns each raw row into a clean row. Build a new dict, not a changed raw row. Add city_flag with the dict, month and day with date slices, the rolling average and the lag, then put the label last.",
      "steps": [
        "Make a city code dict and compute rolling and lag lists first.",
        "For each raw row, build a new row with named numeric fields.",
        "Add the label last and append the row to the table."
      ],
      "code": "raw = [\n    {\"date\": \"2026-01-05\", \"city\": \"Bath\", \"orders\": 10, \"spend\": 21.5},\n    {\"date\": \"2026-01-12\", \"city\": \"Chichester\", \"orders\": 12, \"spend\": 26.0},\n    {\"date\": \"2026-01-19\", \"city\": \"Bath\", \"orders\": 14, \"spend\": 24.5},\n    {\"date\": \"2026-01-26\", \"city\": \"Chichester\", \"orders\": 13, \"spend\": 31.0},\n    {\"date\": \"2026-02-02\", \"city\": \"Bath\", \"orders\": 16, \"spend\": 35.5},\n    {\"date\": \"2026-02-09\", \"city\": \"Chichester\", \"orders\": 18, \"spend\": 30.0}\n]\nlabels = [1, 0, 1, 0, 1, 0]\ncity_code = {\"Bath\": 1, \"Chichester\": 0}\norders = [my_bookings[\"orders\"] for my_bookings in raw]\nrolling = [None, None]\nfor my_tickets in range(2, len(orders)):\n    rolling.append(round(sum(orders[my_tickets-2:my_tickets+1]) / 3, 2))\nlags = [None] + orders[:-1]\ntable = []\nfor my_tickets in range(len(raw)):\n    my_bookings = raw[my_tickets]\n    table.append({\n        \"city_flag\": city_code[my_bookings[\"city\"]],\n        \"month\": int(my_bookings[\"date\"][5:7]),\n        \"day\": int(my_bookings[\"date\"][8:10]),\n        \"orders\": my_bookings[\"orders\"],\n        \"spend\": my_bookings[\"spend\"],\n        \"rolling3\": rolling[my_tickets],\n        \"lag1\": lags[my_tickets],\n        \"label\": labels[my_tickets]\n    })\nfor row in table[:2]:\n    print(row)\nprint(\"label last:\", list(table[0].keys())[-1] == \"label\")",
      "tip": "The builder adds month and day from the date slices, city_flag from the code dict, rolling3 and lag1 from the count list, and the label last. Each raw field name survives, and the text date and city are no longer inputs.",
      "output": "{'city_flag': 1, 'month': 1, 'day': 5, 'orders': 10, 'spend': 21.5, 'rolling3': None, 'lag1': None, 'label': 1}\n{'city_flag': 0, 'month': 1, 'day': 12, 'orders': 12, 'spend': 26.0, 'rolling3': None, 'lag1': 10, 'label': 0}\nlabel last: True\n"
    },
    "task": "Use five raw rows with fields date, city, orders and spend: ({{s:\"2026-01-05\"}}, {{s:\"Bath\"}}, {{n:10}}, {{n:21.5}}), ({{s:\"2026-01-12\"}}, {{s:\"Chichester\"}}, {{n:12}}, {{n:26.0}}), ({{s:\"2026-01-19\"}}, {{s:\"Bath\"}}, {{n:14}}, {{n:24.5}}), ({{s:\"2026-01-26\"}}, {{s:\"Chichester\"}}, {{n:13}}, {{n:31.0}}), ({{s:\"2026-02-02\"}}, {{s:\"Bath\"}}, {{n:16}}, {{n:35.5}}), with {{v:labels}} = [{{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}]. Map {{s:\"Bath\"}} to {{n:1}} and {{s:\"Chichester\"}} to {{n:0}}. Build a rolling average with {{v:None}} in the first two rows and a one-row lag with {{v:None}} in the first row. Build one feature row per raw row with keys {{v:city_flag}}, day, orders, spend, {{v:rolling3}}, {{v:lag1}} and label last. Print the first feature row, the third row's {{v:rolling3}} and {{v:lag1}}, and the last column name: {{out:first: {'city_flag': 1, 'day': 5, 'orders': 10, 'spend': 21.5, 'rolling3': none, 'lag1': none, 'label': 1}\\nthird rolling3: 12.0\\nthird lag1: 12\\nlabel last: label}}",
    "expected": "first: {'city_flag': 1, 'day': 5, 'orders': 10, 'spend': 21.5, 'rolling3': none, 'lag1': none, 'label': 1}\nthird rolling3: 12.0\nthird lag1: 12\nlabel last: label",
    "hint": "Build rolling with [None, None] and a loop from 2, and lags with [None] + orders[:-1]. For each raw row make a new dict with city_flag, day, orders, spend, rolling3, lag1 and label.",
    "require": {
      "re": /city_code\s*=\s*\{[\s\S]*rolling\s*=\s*\[\s*None\s*,\s*None\s*\][\s\S]*lags\s*=\s*\[\s*None\s*\]\s*\+\s*orders[\s\S]*"rolling3"[\s\S]*"lag1"[\s\S]*"label"/,
      "message": "Build the five feature rows with city_flag, day, rolling3, lag1 and the label last, then print the checks."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "drop and count by name",
    "ref": {
      "title": "inputs list",
      "text": "Keep an inputs list with the names of every model input. Drop a row when any name in that list holds None.",
      "code": "rows = [{\"day\": 5, \"lag1\": None}, {\"day\": 12, \"lag1\": 10}]\nlabels = [0, 1]\ninputs = [\"day\", \"lag1\"]\nkept = [rows[my_receipts] for my_receipts in range(len(rows)) if all(rows[my_receipts][n] is not None for n in inputs)]\nprint(len(rows) - len(kept))",
      "line": "Keep an inputs list with the names of every model input"
    },
    "lesson": {
      "lead": "The inputs list names every column the model may use. The label is not in that list. Use all() to test that no input is None. Drop the row and its label together when one input is missing. Then print rows kept, labels kept and dropped.",
      "steps": [
        "Write inputs with only the feature names.",
        "Loop over indices and add a row and its label when every input is not None.",
        "Check lengths and print the counts."
      ],
      "code": "rows = [\n    {\"day\": 5, \"orders\": 10, \"spend\": 21.5, \"rolling3\": None, \"lag1\": None, \"label\": 1},\n    {\"day\": 12, \"orders\": 12, \"spend\": 26.0, \"rolling3\": None, \"lag1\": 10, \"label\": 0},\n    {\"day\": 19, \"orders\": 14, \"spend\": 24.5, \"rolling3\": 12.0, \"lag1\": 12, \"label\": 1},\n    {\"day\": 26, \"orders\": 13, \"spend\": 31.0, \"rolling3\": 13.0, \"lag1\": 14, \"label\": 0},\n    {\"day\": 2, \"orders\": 16, \"spend\": 35.5, \"rolling3\": 14.33, \"lag1\": 13, \"label\": 1}\n]\nlabels = [1, 0, 1, 0, 1]\ninputs = [\"day\", \"orders\", \"spend\", \"rolling3\", \"lag1\"]\nkept_rows = []\nkept_labels = []\nfor my_invoices in range(len(rows)):\n    if all(rows[my_invoices][name] is not None for name in inputs):\n        kept_rows.append(rows[my_invoices])\n        kept_labels.append(labels[my_invoices])\ndef check_lengths(rows, labels):\n    if len(rows) != len(labels):\n        raise ValueError(\"rows and labels must have the same length\")\ncheck_lengths(kept_rows, kept_labels)\nprint(\"rows kept:\", len(kept_rows))\nprint(\"labels kept:\", len(kept_labels))\nprint(\"dropped:\", len(rows) - len(kept_rows))",
      "tip": "The inputs list has five feature names and no label. Rows 0 and 1 have None in rolling3, so they go with labels[0] and labels[1]. Three rows and three labels remain, in the same order.",
      "output": "rows kept: 3\nlabels kept: 3\ndropped: 2\n"
    },
    "task": "Use six rows with fields day, {{v:rolling3}} and {{v:lag1}}: ({{n:5}}, {{v:None}}, {{v:None}}), ({{n:12}}, {{v:None}}, {{n:10}}), ({{n:19}}, {{n:12.0}}, {{n:12}}), ({{n:26}}, {{n:13.0}}, {{n:14}}), ({{n:2}}, {{n:14.33}}, {{n:13}}), ({{n:9}}, {{n:15.33}}, {{n:16}}), with matching {{v:labels}} = [{{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:1}}]. Set {{v:inputs}} = [{{s:\"rolling3\"}}, {{s:\"lag1\"}}]. Drop rows with a missing input and keep the matching label in one loop, call {{fn:check_lengths}} on the kept lists, and print the kept row count, kept label count, dropped count and first kept day: {{out:rows kept: 4\\nlabels kept: 4\\ndropped: 2\\nfirst kept day: 19}}",
    "expected": "rows kept: 4\nlabels kept: 4\ndropped: 2\nfirst kept day: 19",
    "hint": "Keep rows and labels in one loop using all(rows[i][name] is not None for name in inputs). The dropped count is len(rows) - len(kept_rows). Define check_lengths to compare both lengths.",
    "require": {
      "re": /inputs\s*=\s*\[[\s\S]*rolling3[\s\S]*lag1[\s\S]*kept_rows\.append[\s\S]*kept_labels\.append[\s\S]*check_lengths\s*\([\s\S]*print/,
      "message": "Drop rows by the named inputs, keep rows and labels lined up, check the lengths and print the counts."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "scale from first eight",
    "ref": {
      "title": "first 8 train",
      "text": "Split the kept rows in order. The first 8 rows are the training rows.",
      "code": "train = [10, 12, 14]\ndef mean(my_events):\n    return sum(my_events) / len(my_events)\nprint(round(mean(train), 2))",
      "line": "Split the kept rows in order"
    },
    "lesson": {
      "lead": "You can pick the first 8 kept rows as the training rows. Compute the mean and sd for each number column from those 8 rows only. Then loop over every row and write the scaled value. The held rows use the same train mean and sd.",
      "steps": [
        "Set train = rows[:8] before you compute anything.",
        "Compute mean and sd for orders and for spend on train only.",
        "Scale every row and store the result in a new column."
      ],
      "code": "rows = [\n    {\"day\": 19, \"orders\": 14, \"spend\": 24.5},\n    {\"day\": 26, \"orders\": 13, \"spend\": 29.0},\n    {\"day\": 2, \"orders\": 16, \"spend\": 33.0},\n    {\"day\": 9, \"orders\": 18, \"spend\": 38.0},\n    {\"day\": 16, \"orders\": 20, \"spend\": 41.0},\n    {\"day\": 23, \"orders\": 19, \"spend\": 39.0},\n    {\"day\": 2, \"orders\": 22, \"spend\": 46.0},\n    {\"day\": 9, \"orders\": 24, \"spend\": 49.0},\n    {\"day\": 16, \"orders\": 26, \"spend\": 51.0},\n    {\"day\": 23, \"orders\": 28, \"spend\": 54.0}\n]\ndef mean(my_ratings):\n    return sum(my_ratings) / len(my_ratings)\ndef sd(my_ratings):\n    my_reviews = mean(my_ratings)\n    return (sum((my_visits - my_reviews) ** 2 for my_visits in my_ratings) / len(my_ratings)) ** 0.5\ntrain = rows[:8]\nfor my_logs in [\"orders\", \"spend\"]:\n    my_ratings = [my_traces[my_logs] for my_traces in train]\n    my_reviews = mean(my_ratings)\n    s = sd(my_ratings)\n    for my_traces in rows:\n        my_traces[my_logs + \"_scaled\"] = round((my_traces[my_logs] - my_reviews) / s, 2)\n    print(my_logs, \"train mean:\", round(my_reviews, 2), \"sd:\", round(s, 2))\nprint(\"row 0:\", rows[0])\nprint(\"row 9:\", rows[9])",
      "tip": "The first 8 rows set the mean and sd for orders and for spend. The last two rows are held rows, and they use the same train numbers. Their scaled values show how far they sit from the training pattern.",
      "output": "orders train mean: 18.25 sd: 3.56\nspend train mean: 37.44 sd: 7.75\nrow 0: {'day': 19, 'orders': 14, 'spend': 24.5, 'orders_scaled': -1.19, 'spend_scaled': -1.67}\nrow 9: {'day': 23, 'orders': 28, 'spend': 54.0, 'orders_scaled': 2.74, 'spend_scaled': 2.14}\n"
    },
    "task": "Use ten rows with orders and spend: ({{n:14}}, {{n:24.5}}), ({{n:13}}, {{n:29.0}}), ({{n:16}}, {{n:33.0}}), ({{n:18}}, {{n:38.0}}), ({{n:20}}, {{n:41.0}}), ({{n:19}}, {{n:39.0}}), ({{n:22}}, {{n:46.0}}), ({{n:24}}, {{n:49.0}}), ({{n:26}}, {{n:51.0}}), ({{n:28}}, {{n:54.0}}). Use the first eight rows to compute the mean and standard deviation for each column, then scale every row with those training values. Print each column's training mean and standard deviation rounded to {{n:2}} places, and the last row's scaled orders and scaled spend: {{out:orders train mean: 18.25 sd: 3.56\\nspend train mean: 37.44 sd: 7.75\\nheld orders scaled: 2.74\\nheld spend scaled: 2.14}}",
    "expected": "orders train mean: 18.25 sd: 3.56\nspend train mean: 37.44 sd: 7.75\nheld orders scaled: 2.74\nheld spend scaled: 2.14",
    "hint": "Set train = rows[:8]. For col in [\"orders\", \"spend\"], compute m and s from train, then set r[col + \"_scaled\"] = round((r[col] - m) / s, 2) for every row.",
    "require": {
      "re": /train\s*=\s*rows\s*\[\s*:\s*8\s*\][\s\S]*for\s+col\s+in\s+\[[\s\S]*spend[\s\S]*for\s+r\s+in\s+rows[\s\S]*_scaled[\s\S]*print/,
      "message": "Fit mean and standard deviation on the first eight rows, scale both columns with those training values, and print the checks."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "aligned from features",
    "ref": {
      "title": "feature table print",
      "text": "To print chosen feature columns, name them in a list and give each a width. Build the header and each row with a small loop over the names and widths.",
      "code": "cols = [\"day\", \"orders\", \"spend\"]\nwidths = [5, 8, 8]\nheader = \"\"\nfor name, width in zip(cols, widths):\n    header = header + name.rjust(width) + \" \"\nprint(header)",
      "line": "To print chosen feature columns, name them in a list and give each a width"
    },
    "lesson": {
      "lead": "When a feature table has many columns, choose the ones you want to show. Keep their names and widths in two lists. Loop over zip(cols, widths) to build the header and every row with the same spacing. One line per row.",
      "steps": [
        "List the chosen columns and their widths.",
        "Build the header with a loop over zip(cols, widths).",
        "Build each row with the same loop and print the line."
      ],
      "code": "rows = [\n    {\"day\": 19, \"orders_scaled\": -0.82, \"spend_scaled\": -0.70},\n    {\"day\": 26, \"orders_scaled\": -0.49, \"spend_scaled\": -0.30},\n    {\"day\": 2, \"orders_scaled\": -0.16, \"spend_scaled\": 0.15}\n]\ncols = [\"day\", \"orders_scaled\", \"spend_scaled\"]\nwidths = [5, 15, 14]\nheader = \"\"\nfor name, width in zip(cols, widths):\n    header = header + name.rjust(width) + \" \"\nprint(header)\nfor my_entries in rows:\n    line = \"\"\n    for name, width in zip(cols, widths):\n        line = line + str(my_entries[name]).rjust(width) + \" \"\n    print(line)",
      "tip": "The header and rows use the same widths: 5, 15 and 14, plus one space. If you add another column, you only add its name and width to the lists. The table stays aligned and prints one line per row.",
      "output": "  day   orders_scaled   spend_scaled \n   19           -0.82           -0.7 \n   26           -0.49           -0.3 \n    2           -0.16           0.15 \n"
    },
    "task": "Use four rows with day, {{v:orders_scaled}} and {{v:spend_scaled}}: ({{n:5}}, {{n:-1.24}}, {{n:-1.1}}), ({{n:12}}, {{n:-0.73}}, {{n:-0.68}}), ({{n:19}}, {{n:-0.22}}, {{n:-0.25}}), ({{n:26}}, {{n:0.29}}, {{n:0.18}}). Build a header and one line per row by looping over {{v:inventory}} = [{{s:\"day\"}}, {{s:\"orders_scaled\"}}, {{s:\"spend_scaled\"}}] and {{v:widths}} = [{{n:5}}, {{n:15}}, {{n:14}}] with {{fn:zip}}. Right-align each cell with {{fn:rjust}} and add one space after each cell. Print the header then the four rows: {{out:day orders_scaled spend_scaled\\n5 -1.24 -1.1\\n12 -0.73 -0.68\\n19 -0.22 -0.25\\n26 0.29 0.18}}",
    "expected": "day orders_scaled spend_scaled\n5 -1.24 -1.1\n12 -0.73 -0.68\n19 -0.22 -0.25\n26 0.29 0.18",
    "hint": "Build header and each line by concatenating str(cell).rjust(width) + \" \" for name, width in zip(inventory, widths). Print the header once, then loop over rows.",
    "require": {
      "re": /inventory\s*=\s*\[[\s\S]*widths\s*=\s*\[[\s\S]*zip\s*\(\s*inventory\s*,\s*widths\s*\)[\s\S]*rjust\s*\([\s\S]*print/,
      "message": "Build the header and each aligned row with a loop over column names and widths and print the table."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "text round trip",
    "ref": {
      "title": "feature lines",
      "text": "The same comma text lines work for a scaled feature table. Write the chosen fields as text in memory, join with newlines, split the text back on commas and parse the numbers.",
      "code": "rows = [{\"day\": 19, \"orders_scaled\": -0.82, \"spend_scaled\": -0.70}]\nline = str(rows[0][\"day\"]) + \",\" + str(rows[0][\"orders_scaled\"]) + \",\" + str(rows[0][\"spend_scaled\"])\nparts = line.split(\",\")\nprint(parts)",
      "line": "The same comma text lines work for a scaled feature table"
    },
    "lesson": {
      "lead": "Scaled numbers are floats, so text round trips work the same way. Put the day, orders_scaled and spend_scaled into comma text lines in memory. Split them back with split(\",\") and parse with int() and float(). Print the counts and the last parsed row.",
      "steps": [
        "Write each row as a comma text line with three values.",
        "Join the lines with newlines, then loop over text.split(\"\\n\").",
        "Parse the pieces with split(\",\"), int() and float()."
      ],
      "code": "rows = [\n    {\"day\": 19, \"orders\": 14, \"spend\": 24.5},\n    {\"day\": 26, \"orders\": 13, \"spend\": 29.0},\n    {\"day\": 2, \"orders\": 16, \"spend\": 33.0}\n]\nlines = [str(my_listings[\"day\"]) + \",\" + str(my_listings[\"orders\"]) + \",\" + str(my_listings[\"spend\"]) for my_listings in rows]\ntext = \"\\n\".join(lines)\nread_rows = []\nfor line in text.split(\"\\n\"):\n    parts = line.split(\",\")\n    read_rows.append({\"day\": int(parts[0]), \"orders\": int(parts[1]), \"spend\": float(parts[2])})\nprint(\"lines:\", len(text.split(\"\\n\")))\nprint(\"read back:\", len(read_rows))\nprint(\"last row:\", read_rows[-1])",
      "tip": "The text lines hold day, orders and spend in order. The split gives text pieces, then int() and float() give numbers. The last row comes back exactly as 2, 16 and 33.0.",
      "output": "lines: 3\nread back: 3\nlast row: {'day': 2, 'orders': 16, 'spend': 33.0}\n"
    },
    "task": "Use four scaled rows with day, {{v:orders_scaled}} and {{v:spend_scaled}}: ({{n:7}}, {{n:0.89}}, {{n:0.42}}), ({{n:14}}, {{n:0.18}}, {{n:-0.15}}), ({{n:21}}, {{n:-0.56}}, {{n:-0.33}}), ({{n:28}}, {{n:0.72}}, {{n:0.58}}). Write them as comma text lines, join with newlines, split back on newlines and commas, and parse day with {{fn:int}} and both scaled values with {{fn:float}}. Print the line count, the read-back count and the last parsed row: {{out:lines: 4\\nread back: 4\\nlast row: {'day': 28, 'orders_scaled': 0.72, 'spend_scaled': 0.58} }}",
    "expected": "lines: 4\nread back: 4\nlast row: {'day': 28, 'orders_scaled': 0.72, 'spend_scaled': 0.58}",
    "hint": "Split with text.split(\"\\n\") and line.split(\",\"). Build each read-back row as {\"day\": int(parts[0]), \"orders_scaled\": float(parts[1]), \"spend_scaled\": float(parts[2])}.",
    "require": {
      "re": /lines\s*=[\s\S]*text\s*\.split\s*\(\s*"\\n"\s*\)[\s\S]*line\s*\.split\s*\(\s*","\s*\)[\s\S]*"orders_scaled"\s*:\s*float[\s\S]*print/,
      "message": "Write the scaled rows as comma text, parse them back with int() and float(), and print the counts and last row."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "small feature pipeline",
    "intro": "Build a small feature table from raw rows, keep labels in line, drop missing inputs, count them, scale two columns with the first training rows and print the result.",
    "task": "Use eight raw rows with fields date, city, orders and spend: ({{s:\"2026-01-05\"}}, {{s:\"Carlisle\"}}, {{n:10}}, {{n:21.5}}), ({{s:\"2026-01-12\"}}, {{s:\"Hereford\"}}, {{n:12}}, {{n:26.0}}), ({{s:\"2026-01-19\"}}, {{s:\"Carlisle\"}}, {{n:14}}, {{n:24.5}}), ({{s:\"2026-01-26\"}}, {{s:\"Hereford\"}}, {{n:13}}, {{n:31.0}}), ({{s:\"2026-02-02\"}}, {{s:\"Carlisle\"}}, {{n:16}}, {{n:35.5}}), ({{s:\"2026-02-09\"}}, {{s:\"Hereford\"}}, {{n:18}}, {{n:30.0}}), ({{s:\"2026-02-16\"}}, {{s:\"Carlisle\"}}, {{n:20}}, {{n:42.0}}), ({{s:\"2026-02-23\"}}, {{s:\"Hereford\"}}, {{n:19}}, {{n:39.5}}), with {{v:labels}} = [{{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:1}}]. Map {{s:\"Carlisle\"}} to {{n:1}} and {{s:\"Hereford\"}} to {{n:0}}, add day from the date slice, {{v:rolling3}} with {{v:None}} in the first two rows and {{v:lag1}} with {{v:None}} in the first row. Keep only rows with no missing input in {{v:city_flag}}, day, orders, spend, {{v:rolling3}} and {{v:lag1}}, keeping their labels in line, and call {{fn:check_lengths}}. Use the first four kept rows as train and scale orders and spend with their train mean and standard deviation. Print rows kept, labels kept, dropped, the first kept row's scaled orders and spend, the last kept label and the closing line shown: {{out:rows kept: 6 labels kept: 6 dropped: 2\\nfirst scaled: -0.65 -1.47\\nlabel kept last: 1\\nwhat you built: a feature pipeline that builds rows from raw data, keeps labels with rows, drops missing inputs, counts dropped rows and scales orders and spend from training rows only.}}",
    "expected": "rows kept: 6 labels kept: 6 dropped: 2\nfirst scaled: -0.65 -1.47\nlabel kept last: 1\nwhat you built: a feature pipeline that builds rows from raw data, keeps labels with rows, drops missing inputs, counts dropped rows and scales orders and spend from training rows only.",
    "require": {
      "re": /city_code\s*=\s*\{[\s\S]*rolling\s*=\s*\[\s*None\s*,\s*None\s*\][\s\S]*lags\s*=\s*\[\s*None\s*\]\s*\+\s*orders[\s\S]*check_lengths\s*\([\s\S]*train\s*=\s*kept_rows\s*\[\s*:\s*4\s*\][\s\S]*for\s+col\s+in\s+\[[\s\S]*print/,
      "message": "Build the feature rows from raw data, drop missing rows with labels kept, check lengths, scale from the first four kept rows and print the results."
    }
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "labels are not inputs",
    "ref": {
      "title": "exclude label",
      "text": "The label is the answer the model should predict. It sits last in the table.",
      "code": "raw = {\"city\": \"Lincoln\", \"orders\": 10, \"bought\": 1}\ninputs = [\"city\", \"orders\"]\nlabel = \"bought\"\nheader = inputs + [label]\nprint(header, label not in inputs)",
      "line": "The label is the answer the model should predict"
    },
    "lesson": {
      "lead": "The label column sits at the end for a reason. It is not an input. Keep the input names and the label name in separate places. Check that the label is not in the inputs list before you train.",
      "steps": [
        "List only the feature columns in inputs.",
        "Keep the label name in its own variable.",
        "Check that label not in inputs is True."
      ],
      "code": "raw = {\"city\": \"Lincoln\", \"orders\": 10, \"spend\": 21.5, \"bought\": 1}\ninputs = [\"city\", \"orders\", \"spend\"]\nlabel = \"bought\"\nheader = inputs + [label]\nprint(\"header:\", header)\nprint(\"label last:\", header[-1] == label)\nprint(\"inputs exclude label:\", label not in inputs)",
      "tip": "The header puts the label last. The inputs list holds only the three feature names. label not in inputs is True, so the answer cannot leak into the features.",
      "output": "header: ['city', 'orders', 'spend', 'bought']\nlabel last: True\ninputs exclude label: True\n"
    },
    "task": "Start with a raw row containing the keys {{s:\"city\"}}, {{s:\"orders\"}}, {{s:\"spend\"}} and {{s:\"bought\"}}. Set {{v:inputs}} = [{{s:\"city\"}}, {{s:\"orders\"}}, {{s:\"spend\"}}] and {{v:label}} = {{s:\"bought\"}}. Build {{v:header}} = {{v:inputs}} + [{{v:label}}]. Print the header, whether the label is last, whether the label is not in the inputs and the input count: {{out:header: ['city', 'orders', 'spend', 'bought']\\nlabel last: true\\nlabel not in inputs: true\\ninput count: 3}}",
    "expected": "header: ['city', 'orders', 'spend', 'bought']\nlabel last: true\nlabel not in inputs: true\ninput count: 3",
    "hint": "Build header = inputs + [label]. Print header[-1] == label, label not in inputs and len(inputs).",
    "require": {
      "re": /inputs\s*=\s*\[[\s\S]*label\s*=\s*"bought"[\s\S]*header\s*=\s*inputs\s*\+\s*\[\s*label\s*\][\s\S]*label\s+not\s+in\s+inputs[\s\S]*print/,
      "message": "Build the header with the label last and check that the label is not in the inputs list."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "your own channel flags",
    "ref": {
      "title": "named flags",
      "text": "Name each flag column from the value itself: \"channel_\" + value. Loop over the values for every row.",
      "code": "values = [\"web\", \"shop\"]\nfor value in values:\n    print(\"channel_\" + value)",
      "line": "Name each flag column from the value itself: \"channel_\" + value"
    },
    "lesson": {
      "lead": "A flag column name can be built from the value: \"channel_\" + value. Use that pattern inside the loop for each row. The names then say what each 0 or 1 means. If a value is missing from a row, the row still gets the column with 0.",
      "steps": [
        "List the values that the column can hold.",
        "For each row, build \"channel_\" + value for every value.",
        "Set 1 only for the row's value and 0 for the rest."
      ],
      "code": "rows = [\n    {\"city\": \"Derby\", \"orders\": 10},\n    {\"city\": \"Lichfield\", \"orders\": 12},\n    {\"city\": \"Hull\", \"orders\": 14}\n]\nvalues = [\"Derby\", \"Lichfield\", \"Hull\"]\nfor my_panels in rows:\n    my_grids = {\"orders\": my_panels[\"orders\"]}\n    for value in values:\n        my_grids[\"city_\" + value] = 1 if my_panels[\"city\"] == value else 0\n    print(my_grids)\nprint(\"names:\", [\"city_\" + value for value in values])",
      "tip": "The names are city_Leeds, city_York and city_Hull. Each row has one 1 and two 0s across those three columns. The name builder works the same for any number of values.",
      "output": "{'orders': 10, 'city_Leeds': 1, 'city_York': 0, 'city_Hull': 0}\n{'orders': 12, 'city_Leeds': 0, 'city_York': 1, 'city_Hull': 0}\n{'orders': 14, 'city_Leeds': 0, 'city_York': 0, 'city_Hull': 1}\nnames: ['city_Leeds', 'city_York', 'city_Hull']\n"
    },
    "task": "Pick three channel names of your own and three rows with an {{s:\"orders\"}} number for each. Loop over your channel values to build one output dict per row with the key {{s:\"orders\"}} and flag columns named channel_ plus each value, set {{n:1}} for the matching channel and {{n:0}} for the others. Print each encoded row, the list of column names and one short sentence of your own about the table.",
    "expected": "",
    "hint": "For example rows = [{\"channel\": \"email\", \"orders\": 5}, {\"channel\": \"phone\", \"orders\": 8}, {\"channel\": \"visit\", \"orders\": 3}], then loop over [\"email\", \"phone\", \"visit\"] and print each dict.",
    "intro": "Free choice. Choose channels and print your own flag columns.",
    "open": true
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "month and day columns",
    "ref": {
      "title": "two date columns",
      "text": "Keep both date features: month and day. Take month from date[5:7] and day from date[8:10], then int() both.",
      "code": "my_charts = \"2026-11-30\"\nprint(int(my_charts[5:7]), int(my_charts[8:10]))",
      "line": "Keep both date features: month and day"
    },
    "lesson": {
      "lead": "One date text can give two useful number columns. Month comes from date[5:7] and day comes from date[8:10]. Both use int(). They come from the row's own text, so the features stay honest and repeatable.",
      "steps": [
        "Slice the month with date[5:7] and the day with date[8:10].",
        "Turn both slices into numbers with int().",
        "Add month and day as separate columns."
      ],
      "code": "rows = [\n    {\"date\": \"2026-01-05\", \"orders\": 10},\n    {\"date\": \"2026-02-12\", \"orders\": 12},\n    {\"date\": \"2026-12-23\", \"orders\": 14}\n]\nfor my_sheets in rows:\n    my_boards = my_sheets[\"date\"]\n    print(\"month:\", int(my_boards[5:7]), \"day:\", int(my_boards[8:10]), \"orders:\", my_sheets[\"orders\"])\nprint(\"month first:\", int(rows[0][\"date\"][5:7]), \"day first:\", int(rows[0][\"date\"][8:10]))",
      "tip": "January 5 gives month 1 and day 5. December 23 gives month 12 and day 23. The two features are separate columns, and both are whole numbers.",
      "output": "month: 1 day: 5 orders: 10\nmonth: 2 day: 12 orders: 12\nmonth: 12 day: 23 orders: 14\nmonth first: 1 day first: 5\n"
    },
    "task": "Use two rows with dates {{s:\"2026-03-07\"}} and {{s:\"2026-10-24\"}}, with orders {{n:9}} and {{n:15}}. For each row, slice month and day from the date text, convert both with {{fn:int}}, and print the date, the month-day pair and orders. Then print the first pair: {{out:date: 2026-03-07 month day: [3, 7] orders: 9\\ndate: 2026-10-24 month day: [10, 24] orders: 15\\nfirst pair: [3, 7]}}",
    "expected": "date: 2026-03-07 month day: [3, 7] orders: 9\ndate: 2026-10-24 month day: [10, 24] orders: 15\nfirst pair: [3, 7]",
    "hint": "Use [int(d[5:7]), int(d[8:10])] for the pair. Print date, \"month day:\", parts, \"orders:\", r[\"orders\"], then print the first pair.",
    "require": {
      "re": /int\s*\(\s*d\s*\[\s*5\s*:\s*7\s*\]\s*\)[\s\S]*int\s*\(\s*d\s*\[\s*8\s*:\s*10\s*\]\s*\)[\s\S]*print/,
      "message": "Take month and day from both date strings with slices and int(), then print the pairs and orders."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "rolling and lag together",
    "ref": {
      "title": "two window features",
      "text": "A row can have more than one window feature. rolling3 uses the current count and the two before it.",
      "code": "orders = [10, 12, 14, 13]\nrolling = [None, None] + [round(sum(orders[my_dossiers-2:my_dossiers+1]) / 3, 2) for my_dossiers in range(2, len(orders))]\nlag = [None] + orders[:-1]\nprint(rolling, lag)",
      "line": "A row can have more than one window feature"
    },
    "lesson": {
      "lead": "Rolling and lag features answer two different questions. rolling3 smooths the last three counts. lag1 carries the one count before. Build both lists with the same length as the count list, then attach both to each row.",
      "steps": [
        "Build rolling3 with two None values at the start.",
        "Build lag1 with one None value at the start.",
        "Attach both values to each row at the same index."
      ],
      "code": "orders = [10, 12, 14, 13, 16]\nrolling = [None, None]\nfor my_maps in range(2, len(orders)):\n    rolling.append(round(sum(orders[my_maps-2:my_maps+1]) / 3, 2))\nlag = [None] + orders[:-1]\nfor my_maps in range(len(orders)):\n    print(my_maps, \"orders:\", orders[my_maps], \"rolling3:\", rolling[my_maps], \"lag1:\", lag[my_maps])\nprint(\"missing edges:\", rolling[0] is None, rolling[1] is None, lag[0] is None)",
      "tip": "At position 2, rolling3 uses positions 0, 1 and 2, while lag1 uses position 1 only. Position 0 has both values None. Position 1 has rolling None but a real lag.",
      "output": "0 orders: 10 rolling3: None lag1: None\n1 orders: 12 rolling3: None lag1: 10\n2 orders: 14 rolling3: 12.0 lag1: 12\n3 orders: 13 rolling3: 13.0 lag1: 14\n4 orders: 16 rolling3: 14.33 lag1: 13\nmissing edges: True True True\n"
    },
    "task": "Use {{v:orders}} = [{{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}, {{n:14}}, {{n:16}}]. Build {{v:rolling}} with {{v:None}} for the first two rows and the average of the last three orders for each later row, rounded to {{n:2}} places. Build {{v:lag}} with {{v:None}} first then every order except the last. Print both lists, the values at row {{n:2}} and whether both lists start with the right missing marks: {{out:rolling3: [none, none, 8.0, 10.0, 12.0, 14.0]\\nlag1: [none, 6, 8, 10, 12, 14]\\nraw first kept: 8.0 8\\nmissing edges: true true}}",
    "expected": "rolling3: [none, none, 8.0, 10.0, 12.0, 14.0]\nlag1: [none, 6, 8, 10, 12, 14]\nraw first kept: 8.0 8\nmissing edges: true true",
    "hint": "Build rolling = [None, None] and append averages from index 2. Set lag = [None] + orders[:-1]. Print rolling[2] and lag[2] for the row-2 line.",
    "require": {
      "re": /rolling\s*=\s*\[\s*None\s*,\s*None\s*\][\s\S]*lag\s*=\s*\[\s*None\s*\]\s*\+\s*orders[\s\S]*rolling\s*\[\s*2\s*\][\s\S]*print/,
      "message": "Build rolling3 and lag1 together, print both lists and the row-2 values, and check the missing edges."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "one pipeline function",
    "ref": {
      "title": "pipeline steps",
      "text": "Put the steps in one function: build features, keep rows with labels, check lengths, scale with train rows. Call it once.",
      "code": "def add(a, main_ledger):\n    return a + main_ledger\nmain_register = add(2, 3)\nprint(main_register)",
      "line": "Put the steps in one function: build features, keep rows with labels, check lengths, scale…"
    },
    "lesson": {
      "lead": "A pipeline function runs the steps in one fixed order: build each feature row, drop missing inputs with labels kept, check the lengths, then scale two columns with the first train rows. It returns the clean rows, the labels and the dropped count.",
      "steps": [
        "Define one function that takes raw rows, labels and a train count.",
        "Inside it, build features, drop missing rows, check lengths and scale two columns.",
        "Return kept_rows, kept_labels and dropped, then print the counts."
      ],
      "code": "def check_lengths(rows, labels):\n    if len(rows) != len(labels):\n        raise ValueError(\"rows and labels must have the same length\")\ndef make_table(raw, labels, train_count):\n    city_code = {\"Preston\": 1, \"Winchester\": 0}\n    orders = [my_briefs[\"orders\"] for my_briefs in raw]\n    rolling = [None, None]\n    for my_digests in range(2, len(orders)):\n        rolling.append(round(sum(orders[my_digests-2:my_digests+1]) / 3, 2))\n    lags = [None] + orders[:-1]\n    rows = []\n    for my_digests in range(len(raw)):\n        my_briefs = raw[my_digests]\n        rows.append({\n            \"city_flag\": city_code[my_briefs[\"city\"]],\n            \"day\": int(my_briefs[\"date\"][8:10]),\n            \"orders\": my_briefs[\"orders\"],\n            \"spend\": my_briefs[\"spend\"],\n            \"rolling3\": rolling[my_digests],\n            \"lag1\": lags[my_digests]\n        })\n    inputs = [\"city_flag\", \"day\", \"orders\", \"spend\", \"rolling3\", \"lag1\"]\n    kept_rows = []\n    kept_labels = []\n    for my_digests in range(len(rows)):\n        if all(rows[my_digests][my_notes] is not None for my_notes in inputs):\n            kept_rows.append(rows[my_digests])\n            kept_labels.append(labels[my_digests])\n    check_lengths(kept_rows, kept_labels)\n    train = kept_rows[:train_count]\n    def mean(my_memos):\n        return sum(my_memos) / len(my_memos)\n    def sd(my_memos):\n        my_cards = mean(my_memos)\n        return (sum((v - my_cards) ** 2 for v in my_memos) / len(my_memos)) ** 0.5\n    for my_forms in [\"orders\", \"spend\"]:\n        my_memos = [my_briefs[my_forms] for my_briefs in train]\n        my_cards = mean(my_memos)\n        s = sd(my_memos)\n        for my_briefs in kept_rows:\n            my_briefs[my_forms + \"_scaled\"] = round((my_briefs[my_forms] - my_cards) / s, 2)\n    return kept_rows, kept_labels, len(rows) - len(kept_rows)\nraw = [\n    {\"date\": \"2026-01-05\", \"city\": \"Preston\", \"orders\": 10, \"spend\": 21.5},\n    {\"date\": \"2026-01-12\", \"city\": \"Winchester\", \"orders\": 12, \"spend\": 26.0},\n    {\"date\": \"2026-01-19\", \"city\": \"Preston\", \"orders\": 14, \"spend\": 24.5},\n    {\"date\": \"2026-01-26\", \"city\": \"Winchester\", \"orders\": 13, \"spend\": 31.0},\n    {\"date\": \"2026-02-02\", \"city\": \"Preston\", \"orders\": 16, \"spend\": 35.5},\n    {\"date\": \"2026-02-09\", \"city\": \"Winchester\", \"orders\": 18, \"spend\": 30.0},\n    {\"date\": \"2026-02-16\", \"city\": \"Preston\", \"orders\": 20, \"spend\": 42.0},\n    {\"date\": \"2026-02-23\", \"city\": \"Winchester\", \"orders\": 19, \"spend\": 39.5}\n]\nlabels = [1, 0, 1, 0, 1, 0, 1, 1]\nkept_rows, kept_labels, dropped = make_table(raw, labels, 4)\nprint(\"rows kept:\", len(kept_rows), \"labels kept:\", len(kept_labels), \"dropped:\", dropped)\nprint(\"first scaled:\", kept_rows[0][\"orders_scaled\"], kept_rows[0][\"spend_scaled\"])\nprint(\"last label:\", kept_labels[-1])",
      "tip": "The function returns three values. The call saves them in one line. The kept row count and the kept label count match, and the dropped count is 2. The first row shows its scaled orders and spend.",
      "output": "rows kept: 6 labels kept: 6 dropped: 2\nfirst scaled: -0.65 -1.47\nlast label: 1\n"
    },
    "task": "Use six raw rows with fields date, city, orders and spend: ({{s:\"2026-01-05\"}}, {{s:\"Preston\"}}, {{n:10}}, {{n:21.5}}), ({{s:\"2026-01-12\"}}, {{s:\"Winchester\"}}, {{n:12}}, {{n:26.0}}), ({{s:\"2026-01-19\"}}, {{s:\"Preston\"}}, {{n:14}}, {{n:24.5}}), ({{s:\"2026-01-26\"}}, {{s:\"Winchester\"}}, {{n:13}}, {{n:31.0}}), ({{s:\"2026-02-02\"}}, {{s:\"Preston\"}}, {{n:16}}, {{n:35.5}}), ({{s:\"2026-02-09\"}}, {{s:\"Winchester\"}}, {{n:18}}, {{n:30.0}}), with {{v:labels}} = [{{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}]. Write {{fn:make_table}} with build, drop, check and scale steps, taking raw rows, labels and a training count. Run it with a training count of {{n:2}} and print the kept row and label counts, the dropped count, the first scaled orders and spend and the last kept label: {{out:rows kept: 4 labels kept: 4 dropped: 2\\nfirst scaled: 1.0 -1.0\\nlast label: 0}}",
    "expected": "rows kept: 4 labels kept: 4 dropped: 2\nfirst scaled: 1.0 -1.0\nlast label: 0",
    "hint": "Inside make_table build the feature rows, drop with all(... is not None), call check_lengths, set train = kept_rows[:train_count], scale orders and spend, then return kept_rows, kept_labels, len(rows) - len(kept_rows).",
    "require": {
      "re": /def\s+make_table\s*\([\s\S]*return\s+kept_rows\s*,\s*kept_labels\s*,[\s\S]*make_table\s*\([\s\S]*print/,
      "message": "Put the build, drop, check and scale steps in one function and call it on the six raw rows with train_count 2."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "named feature table",
    "intro": "Build named city flag columns with a loop, add month and day from date slices, add rolling3 and lag1, then use one function to drop missing rows, check labels and scale two columns from the first training rows.",
    "task": "Use eight raw rows with fields date, city, orders and spend: ({{s:\"2026-01-05\"}}, {{s:\"Bristol\"}}, {{n:10}}, {{n:21.5}}), ({{s:\"2026-01-12\"}}, {{s:\"Worcester\"}}, {{n:12}}, {{n:26.0}}), ({{s:\"2026-01-19\"}}, {{s:\"Bristol\"}}, {{n:14}}, {{n:24.5}}), ({{s:\"2026-01-26\"}}, {{s:\"Worcester\"}}, {{n:13}}, {{n:31.0}}), ({{s:\"2026-02-02\"}}, {{s:\"Bristol\"}}, {{n:16}}, {{n:35.5}}), ({{s:\"2026-02-09\"}}, {{s:\"Worcester\"}}, {{n:18}}, {{n:30.0}}), ({{s:\"2026-02-16\"}}, {{s:\"Bristol\"}}, {{n:20}}, {{n:42.0}}), ({{s:\"2026-02-23\"}}, {{s:\"Worcester\"}}, {{n:19}}, {{n:39.5}}), with {{v:labels}} = [{{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:1}}]. Loop over the values {{s:\"Bristol\"}}, {{s:\"Worcester\"}} and {{s:\"Hull\"}} to build flag columns {{v:city_Leeds}}, {{v:city_York}} and {{v:city_Hull}}. Add month, day, orders, spend, {{v:rolling3}} with {{v:None}} in the first two rows and {{v:lag1}} with {{v:None}} in the first row. Write {{fn:finish}} taking feature rows, labels and a training count to drop rows with a missing input, keep labels in line, check lengths and scale orders and spend with the training mean and standard deviation. Use a training count of {{n:4}}. Print rows kept, labels kept, dropped, the first row's scaled orders and spend, whether the three flag names exist and the closing line shown: {{out:rows kept: 6 labels kept: 6 dropped: 2\\nfirst scaled: -0.65 -1.47\\nflag names ok: true\\nwhat you built: named city flag columns built with a loop, date parts, rolling and lag features, and one finish function that drops missing rows and scales from training rows only.}}",
    "expected": "rows kept: 6 labels kept: 6 dropped: 2\nfirst scaled: -0.65 -1.47\nflag names ok: true\nwhat you built: named city flag columns built with a loop, date parts, rolling and lag features, and one finish function that drops missing rows and scales from training rows only.",
    "require": {
      "re": /values\s*=\s*\[[\s\S]*city_\s*[\s\S]*"rolling3"[\s\S]*"lag1"[\s\S]*def\s+finish\s*\([\s\S]*check_lengths\s*\([\s\S]*train\s*=\s*kept_rows\s*\[\s*:\s*train_count\s*\][\s\S]*finish\s*\([\s\S]*flag names ok[\s\S]*print/,
      "message": "Build named city flag columns and date/window features, then use finish() to drop missing rows, check labels and scale from the first training rows."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "twelve raw rows",
    "ref": {
      "title": "project rows",
      "text": "The project starts with 12 fixed rows of date, city, orders and spend, plus 12 labels. Turn each raw row into a feature row with city_flag, day, orders, spend, rolling3 and lag1.",
      "code": "raw = [{\"date\": \"2026-01-05\", \"city\": \"Norwich\", \"orders\": 10, \"spend\": 21.5}]\ncity_code = {\"Norwich\": 1, \"Ely\": 0}\nprint(city_code[raw[0][\"city\"]], int(raw[0][\"date\"][8:10]))",
      "line": "The project starts with 12 fixed rows of date, city, orders and spend, plus 12 labels"
    },
    "lesson": {
      "lead": "The project uses 12 fixed rows. Each row has a date, a city, an order count and a spend. The labels sit in their own list of 12 numbers. Build the feature rows with city_flag, day, orders, spend, rolling3 and lag1. The first two rolling values and the first lag value are None.",
      "steps": [
        "Store the 12 raw rows and the 12 labels.",
        "Make city_code and the rolling3 and lag1 lists.",
        "Build one feature row for each raw row with named fields."
      ],
      "code": "raw = [\n    {\"date\": \"2026-01-05\", \"city\": \"Norwich\", \"orders\": 10, \"spend\": 21.5},\n    {\"date\": \"2026-01-12\", \"city\": \"Ely\", \"orders\": 12, \"spend\": 26.0},\n    {\"date\": \"2026-01-19\", \"city\": \"Norwich\", \"orders\": 14, \"spend\": 24.5},\n    {\"date\": \"2026-01-26\", \"city\": \"Ely\", \"orders\": 13, \"spend\": 31.0},\n    {\"date\": \"2026-02-02\", \"city\": \"Norwich\", \"orders\": 16, \"spend\": 35.5}\n]\ncity_code = {\"Norwich\": 1, \"Ely\": 0}\norders = [main_roster[\"orders\"] for main_roster in raw]\nrolling = [None, None]\nfor main_catalog in range(2, len(orders)):\n    rolling.append(round(sum(orders[main_catalog-2:main_catalog+1]) / 3, 2))\nlags = [None] + orders[:-1]\nfeature_rows = []\nfor main_catalog in range(len(raw)):\n    main_roster = raw[main_catalog]\n    feature_rows.append({\n        \"city_flag\": city_code[main_roster[\"city\"]],\n        \"day\": int(main_roster[\"date\"][8:10]),\n        \"orders\": main_roster[\"orders\"],\n        \"spend\": main_roster[\"spend\"],\n        \"rolling3\": rolling[main_catalog],\n        \"lag1\": lags[main_catalog]\n    })\nprint(\"raw rows:\", len(raw))\nprint(\"feature rows:\", len(feature_rows))\nprint(\"row 0:\", \"city_flag=\" + str(feature_rows[0][\"city_flag\"]), \"day=\" + str(feature_rows[0][\"day\"]), \"rolling3=\" + str(feature_rows[0][\"rolling3\"]), \"lag1=\" + str(feature_rows[0][\"lag1\"]))\nprint(\"row 2:\", \"city_flag=\" + str(feature_rows[2][\"city_flag\"]), \"day=\" + str(feature_rows[2][\"day\"]), \"rolling3=\" + str(feature_rows[2][\"rolling3\"]), \"lag1=\" + str(feature_rows[2][\"lag1\"]))",
      "tip": "The fixed rows use dates in January and February 2026. Norwich maps to 1 and Ely maps to 0. Row 0 has rolling3 None and lag1 None. Row 2 has rolling3 12.0 from orders 10, 12 and 14, and lag1 12.",
      "output": "raw rows: 5\nfeature rows: 5\nrow 0: city_flag=1 day=5 rolling3=None lag1=None\nrow 2: city_flag=1 day=19 rolling3=12.0 lag1=12\n"
    },
    "task": "Use the twelve rows with fields date, city, orders, spend: ({{s:\"2026-01-05\"}}, {{s:\"Norwich\"}}, {{n:10}}, {{n:21.5}}), ({{s:\"2026-01-12\"}}, {{s:\"Ely\"}}, {{n:12}}, {{n:26.0}}), ({{s:\"2026-01-19\"}}, {{s:\"Norwich\"}}, {{n:14}}, {{n:24.5}}), ({{s:\"2026-01-26\"}}, {{s:\"Ely\"}}, {{n:13}}, {{n:31.0}}), ({{s:\"2026-02-02\"}}, {{s:\"Norwich\"}}, {{n:16}}, {{n:35.5}}), ({{s:\"2026-02-09\"}}, {{s:\"Ely\"}}, {{n:18}}, {{n:30.0}}), ({{s:\"2026-02-16\"}}, {{s:\"Norwich\"}}, {{n:20}}, {{n:42.0}}), ({{s:\"2026-02-23\"}}, {{s:\"Ely\"}}, {{n:19}}, {{n:39.5}}), ({{s:\"2026-03-02\"}}, {{s:\"Norwich\"}}, {{n:22}}, {{n:46.0}}), ({{s:\"2026-03-09\"}}, {{s:\"Ely\"}}, {{n:24}}, {{n:51.5}}), ({{s:\"2026-03-16\"}}, {{s:\"Norwich\"}}, {{n:30}}, {{n:55.0}}), ({{s:\"2026-03-23\"}}, {{s:\"Ely\"}}, {{n:35}}, {{n:60.0}}). Build {{v:city_flag}} by mapping {{s:\"Norwich\"}} to {{n:1}} and {{s:\"Ely\"}} to {{n:0}}, day from the date slice, {{v:rolling3}} with {{v:None}} in the first two rows and {{v:lag1}} with {{v:None}} in the first row. Build one feature row for every raw row with keys {{v:city_flag}}, day, orders, spend, {{v:rolling3}}, {{v:lag1}}. Print the raw row count, the feature row count, and rows at index {{n:0}} and {{n:2}} showing {{v:city_flag}}, day, {{v:rolling3}} and {{v:lag1}}: {{out:raw rows: 12\\nfeature rows: 12\\nrow 0: city_flag=1 day=5 rolling3=none lag1=none\\nrow 2: city_flag=1 day=19 rolling3=12.0 lag1=12}}",
    "expected": "raw rows: 12\nfeature rows: 12\nrow 0: city_flag=1 day=5 rolling3=none lag1=none\nrow 2: city_flag=1 day=19 rolling3=12.0 lag1=12",
    "hint": "Build rolling with [None, None] and a loop from 2, and lags with [None] + orders[:-1]. For rows 0 and 2 print each field with str() and \"name=\" labels.",
    "require": {
      "re": /raw\s*=\s*\[[\s\S]*city_code\s*=\s*\{[\s\S]*"rolling3"\s*:\s*rolling[\s\S]*"lag1"\s*:\s*lags[\s\S]*print/,
      "message": "Build the twelve project feature rows with city_flag, day, rolling3 and lag1, then print the counts and rows 0 and 2."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "drop and scale",
    "ref": {
      "title": "project clean",
      "text": "Drop each project row with a missing value in any input. Count the dropped rows and keep rows and labels matched.",
      "code": "rows = [{\"day\": 5, \"rolling3\": None}, {\"day\": 19, \"rolling3\": 12.0}]\nkept = [main_ratings for main_ratings in rows if main_ratings[\"rolling3\"] is not None]\nprint(len(rows) - len(kept))",
      "line": "Drop each project row with a missing value in any input"
    },
    "lesson": {
      "lead": "The project drops every row that has None in any of the six inputs. Keep the matching label with each kept row. The first 8 kept rows are the training rows for scaling. Compute the mean and sd of orders and spend from those 8 rows only, then scale every kept row with those numbers.",
      "steps": [
        "Drop rows with a None input and add kept rows and labels together.",
        "Check lengths, then take train = kept_rows[:8].",
        "Scale orders and spend with the train mean and sd and print counts."
      ],
      "code": "main_inventory = [\n    {\"date\": \"2026-01-05\", \"city\": \"Exeter\", \"orders\": 10, \"spend\": 21.5},\n    {\"date\": \"2026-01-12\", \"city\": \"Wells\", \"orders\": 12, \"spend\": 26.0},\n    {\"date\": \"2026-01-19\", \"city\": \"Exeter\", \"orders\": 14, \"spend\": 24.5},\n    {\"date\": \"2026-01-26\", \"city\": \"Wells\", \"orders\": 13, \"spend\": 31.0},\n    {\"date\": \"2026-02-02\", \"city\": \"Exeter\", \"orders\": 16, \"spend\": 35.5}\n]\ncity_code = {\"Exeter\": 1, \"Wells\": 0}\norders = [main_stock[\"orders\"] for main_stock in main_inventory]\nrolling = [None, None]\nfor main_shipments in range(2, len(orders)):\n    rolling.append(round(sum(orders[main_shipments-2:main_shipments+1]) / 3, 2))\nlags = [None] + orders[:-1]\nfeature_rows = []\nfor main_shipments in range(len(main_inventory)):\n    main_stock = main_inventory[main_shipments]\n    feature_rows.append({\n        \"city_flag\": city_code[main_stock[\"city\"]],\n        \"day\": int(main_stock[\"date\"][8:10]),\n        \"orders\": main_stock[\"orders\"],\n        \"spend\": main_stock[\"spend\"],\n        \"rolling3\": rolling[main_shipments],\n        \"lag1\": lags[main_shipments]\n    })\nlabels = [1, 0, 1, 0, 1]\ninputs = [\"city_flag\", \"day\", \"orders\", \"spend\", \"rolling3\", \"lag1\"]\nkept_rows = []\nkept_labels = []\nfor main_shipments in range(len(feature_rows)):\n    if all(feature_rows[main_shipments][main_bookings] is not None for main_bookings in inputs):\n        kept_rows.append(feature_rows[main_shipments])\n        kept_labels.append(labels[main_shipments])\ndropped = len(feature_rows) - len(kept_rows)\ndef check_lengths(rows, labels):\n    if len(rows) != len(labels):\n        raise ValueError(\"rows and labels must have the same length\")\ncheck_lengths(kept_rows, kept_labels)\ndef mean(main_tickets):\n    return sum(main_tickets) / len(main_tickets)\ndef sd(main_tickets):\n    main_invoices = mean(main_tickets)\n    return (sum((v - main_invoices) ** 2 for v in main_tickets) / len(main_tickets)) ** 0.5\ntrain = kept_rows[:2]\nfor main_receipts in [\"orders\", \"spend\"]:\n    main_tickets = [main_stock[main_receipts] for main_stock in train]\n    main_invoices = mean(main_tickets)\n    s = sd(main_tickets)\n    for main_stock in kept_rows:\n        main_stock[main_receipts + \"_scaled\"] = round((main_stock[main_receipts] - main_invoices) / s, 2)\nprint(\"rows kept:\", len(kept_rows))\nprint(\"labels kept:\", len(kept_labels))\nprint(\"dropped:\", dropped)\nfor main_receipts in [\"orders\", \"spend\"]:\n    main_tickets = [main_stock[main_receipts] for main_stock in train]\n    print(\"train\", main_receipts, \"mean:\", round(mean(main_tickets), 2), \"sd:\", round(sd(main_tickets), 2))",
      "tip": "On the five sample rows, two rows drop and three stay. The first two kept rows set the train mean and sd. The dropped rows have None in rolling3 or lag1, so they cannot be used as inputs.",
      "output": "rows kept: 3\nlabels kept: 3\ndropped: 2\ntrain orders mean: 13.5 sd: 0.5\ntrain spend mean: 27.75 sd: 3.25\n"
    },
    "task": "Use the twelve rows with fields date, city, orders, spend: ({{s:\"2026-01-05\"}}, {{s:\"Exeter\"}}, {{n:10}}, {{n:21.5}}), ({{s:\"2026-01-12\"}}, {{s:\"Wells\"}}, {{n:12}}, {{n:26.0}}), ({{s:\"2026-01-19\"}}, {{s:\"Exeter\"}}, {{n:14}}, {{n:24.5}}), ({{s:\"2026-01-26\"}}, {{s:\"Wells\"}}, {{n:13}}, {{n:31.0}}), ({{s:\"2026-02-02\"}}, {{s:\"Exeter\"}}, {{n:16}}, {{n:35.5}}), ({{s:\"2026-02-09\"}}, {{s:\"Wells\"}}, {{n:18}}, {{n:30.0}}), ({{s:\"2026-02-16\"}}, {{s:\"Exeter\"}}, {{n:20}}, {{n:42.0}}), ({{s:\"2026-02-23\"}}, {{s:\"Wells\"}}, {{n:19}}, {{n:39.5}}), ({{s:\"2026-03-02\"}}, {{s:\"Exeter\"}}, {{n:22}}, {{n:46.0}}), ({{s:\"2026-03-09\"}}, {{s:\"Wells\"}}, {{n:24}}, {{n:51.5}}), ({{s:\"2026-03-16\"}}, {{s:\"Exeter\"}}, {{n:30}}, {{n:55.0}}), ({{s:\"2026-03-23\"}}, {{s:\"Wells\"}}, {{n:35}}, {{n:60.0}}), with labels [{{n:1}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}]. Build {{v:city_flag}}, day, {{v:rolling3}} and {{v:lag1}} feature rows, keep only rows with no {{v:None}} in the six inputs {{v:city_flag}}, day, orders, spend, {{v:rolling3}} and {{v:lag1}} together with their labels, check the lengths, and use the first {{n:8}} kept rows as train. Scale orders and spend with the train mean and standard deviation. Print rows kept, labels kept, dropped, the train orders mean and standard deviation, and the train spend mean and standard deviation rounded to {{n:2}} places each: {{out:rows kept: 10\\nlabels kept: 10\\ndropped: 2\\ntrain orders mean: 18.25 sd: 3.56\\ntrain spend mean: 37.5 sd: 8.4}}",
    "expected": "rows kept: 10\nlabels kept: 10\ndropped: 2\ntrain orders mean: 18.25 sd: 3.56\ntrain spend mean: 37.5 sd: 8.4",
    "hint": "Drop rows with all(feature_rows[i][name] is not None for name in inputs), append rows[i] and labels[i] together, then set train = kept_rows[:8]. Print \"train\", col, \"mean:\", round(mean(vals), 2), \"sd:\", round(sd(vals), 2).",
    "require": {
      "re": /inputs\s*=\s*\[[\s\S]*rolling3[\s\S]*kept_labels\.append[\s\S]*check_lengths\s*\([\s\S]*train\s*=\s*kept_rows\s*\[\s*:\s*8\s*\][\s\S]*_scaled[\s\S]*print/,
      "message": "Drop missing rows with labels kept, scale orders and spend from the first eight kept rows, and print the counts and training statistics."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "three aligned rows",
    "ref": {
      "title": "project table",
      "text": "Print the project table by hand. Show the header and the first 3 kept rows.",
      "code": "print(\"day\".rjust(4) + \"city\".rjust(6) + \"orders_scaled\".rjust(14) + \"spend_scaled\".rjust(13) + \"label\".rjust(7))",
      "line": "Print the project table by hand"
    },
    "lesson": {
      "lead": "The final project print is small and clean. One line shows the row count, label count and dropped count. Then the header and the first 3 kept rows use fixed widths with rjust(). The numbers line up under their column names.",
      "steps": [
        "Print one line with rows kept, labels kept and dropped.",
        "Print the aligned header for day, city, orders_scaled, spend_scaled and label.",
        "Print the first 3 kept rows with the same widths."
      ],
      "code": "main_reviews = [\n    {\"date\": \"2026-01-05\", \"city\": \"Durham\", \"orders\": 10, \"spend\": 21.5},\n    {\"date\": \"2026-01-12\", \"city\": \"Ripon\", \"orders\": 12, \"spend\": 26.0},\n    {\"date\": \"2026-01-19\", \"city\": \"Durham\", \"orders\": 14, \"spend\": 24.5},\n    {\"date\": \"2026-01-26\", \"city\": \"Ripon\", \"orders\": 13, \"spend\": 31.0},\n    {\"date\": \"2026-02-02\", \"city\": \"Durham\", \"orders\": 16, \"spend\": 35.5}\n]\ncity_code = {\"Durham\": 1, \"Ripon\": 0}\norders = [main_visits[\"orders\"] for main_visits in main_reviews]\nrolling = [None, None]\nfor main_logs in range(2, len(orders)):\n    rolling.append(round(sum(orders[main_logs-2:main_logs+1]) / 3, 2))\nlags = [None] + orders[:-1]\nfeature_rows = []\nfor main_logs in range(len(main_reviews)):\n    main_visits = main_reviews[main_logs]\n    feature_rows.append({\n        \"city_flag\": city_code[main_visits[\"city\"]],\n        \"day\": int(main_visits[\"date\"][8:10]),\n        \"orders\": main_visits[\"orders\"],\n        \"spend\": main_visits[\"spend\"],\n        \"rolling3\": rolling[main_logs],\n        \"lag1\": lags[main_logs]\n    })\nlabels = [1, 0, 1, 0, 1]\ninputs = [\"city_flag\", \"day\", \"orders\", \"spend\", \"rolling3\", \"lag1\"]\nkept_rows = []\nkept_labels = []\nfor main_logs in range(len(feature_rows)):\n    if all(feature_rows[main_logs][main_traces] is not None for main_traces in inputs):\n        kept_rows.append(feature_rows[main_logs])\n        kept_labels.append(labels[main_logs])\ndropped = len(feature_rows) - len(kept_rows)\ndef check_lengths(rows, labels):\n    if len(rows) != len(labels):\n        raise ValueError(\"rows and labels must have the same length\")\ncheck_lengths(kept_rows, kept_labels)\ndef mean(main_events):\n    return sum(main_events) / len(main_events)\ndef sd(main_events):\n    main_entries = mean(main_events)\n    return (sum((v - main_entries) ** 2 for v in main_events) / len(main_events)) ** 0.5\ntrain = kept_rows[:2]\nfor main_listings in [\"orders\", \"spend\"]:\n    main_events = [main_visits[main_listings] for main_visits in train]\n    main_entries = mean(main_events)\n    s = sd(main_events)\n    for main_visits in kept_rows:\n        main_visits[main_listings + \"_scaled\"] = round((main_visits[main_listings] - main_entries) / s, 2)\nprint(\"rows kept:\", len(kept_rows), \"labels kept:\", len(kept_labels), \"dropped:\", dropped)\nheader = \"day\".rjust(4) + \"city\".rjust(6) + \"orders_scaled\".rjust(14) + \"spend_scaled\".rjust(13) + \"label\".rjust(7)\nprint(header)\nfor main_logs in range(len(kept_rows)):\n    main_visits = kept_rows[main_logs]\n    line = str(main_visits[\"day\"]).rjust(4) + str(main_visits[\"city_flag\"]).rjust(6) + str(main_visits[\"orders_scaled\"]).rjust(14) + str(main_visits[\"spend_scaled\"]).rjust(13) + str(kept_labels[main_logs]).rjust(7)\n    print(line)",
      "tip": "The widths are 4, 6, 14, 13 and 7. The header uses the same widths as each row. Each of the three rows lines up: day, city flag, scaled orders, scaled spend and the label from kept_labels.",
      "output": "rows kept: 3 labels kept: 3 dropped: 2\n day  city orders_scaled spend_scaled  label\n  19     1           1.0         -1.0      1\n  26     0          -1.0          1.0      0\n   2     1           5.0         2.38      1\n"
    },
    "task": "Use the twelve rows with fields date, city, orders, spend: ({{s:\"2026-01-05\"}}, {{s:\"Durham\"}}, {{n:10}}, {{n:21.5}}), ({{s:\"2026-01-12\"}}, {{s:\"Ripon\"}}, {{n:12}}, {{n:26.0}}), ({{s:\"2026-01-19\"}}, {{s:\"Durham\"}}, {{n:14}}, {{n:24.5}}), ({{s:\"2026-01-26\"}}, {{s:\"Ripon\"}}, {{n:13}}, {{n:31.0}}), ({{s:\"2026-02-02\"}}, {{s:\"Durham\"}}, {{n:16}}, {{n:35.5}}), ({{s:\"2026-02-09\"}}, {{s:\"Ripon\"}}, {{n:18}}, {{n:30.0}}), ({{s:\"2026-02-16\"}}, {{s:\"Durham\"}}, {{n:20}}, {{n:42.0}}), ({{s:\"2026-02-23\"}}, {{s:\"Ripon\"}}, {{n:19}}, {{n:39.5}}), ({{s:\"2026-03-02\"}}, {{s:\"Durham\"}}, {{n:22}}, {{n:46.0}}), ({{s:\"2026-03-09\"}}, {{s:\"Ripon\"}}, {{n:24}}, {{n:51.5}}), ({{s:\"2026-03-16\"}}, {{s:\"Durham\"}}, {{n:30}}, {{n:55.0}}), ({{s:\"2026-03-23\"}}, {{s:\"Ripon\"}}, {{n:35}}, {{n:60.0}}), with labels [{{n:1}}, {{n:0}}, {{n:0}}, {{n:1}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}, {{n:1}}, {{n:0}}]. Build the six feature columns {{v:city_flag}}, day, orders, spend, {{v:rolling3}} and {{v:lag1}}, drop rows with a missing input and keep their labels, check the lengths, and scale orders and spend from the first {{n:8}} kept rows. Print one line with rows kept, labels kept and dropped. Then print an aligned header and the first {{n:3}} kept rows for day, city, {{v:orders_scaled}}, {{v:spend_scaled}} and label, right-aligned in widths {{n:4}}, {{n:6}}, {{n:14}}, {{n:13}} and {{n:7}}: {{out:rows kept: 10 labels kept: 10 dropped: 2\\nday city orders_scaled spend_scaled label\\n19 1 -1.19 -1.55 0\\n26 0 -1.47 -0.77 1\\n2 1 -0.63 -0.24 1}}",
    "expected": "rows kept: 10 labels kept: 10 dropped: 2\nday city orders_scaled spend_scaled label\n19 1 -1.19 -1.55 0\n26 0 -1.47 -0.77 1\n2 1 -0.63 -0.24 1",
    "hint": "Build the header with \"day\".rjust(4) + \"city\".rjust(6) + \"orders_scaled\".rjust(14) + \"spend_scaled\".rjust(13) + \"label\".rjust(7), then loop over the first three kept rows and use str(value).rjust(width) for each cell.",
    "require": {
      "re": /inputs\s*=\s*\[[\s\S]*check_lengths\s*\([\s\S]*train\s*=\s*kept_rows\s*\[\s*:\s*8\s*\][\s\S]*header\s*=\s*"day"\.rjust\s*\(\s*4\s*\)[\s\S]*for\s+i\s+in\s+range\s*\(\s*3\s*\)[\s\S]*print/,
      "message": "Run the project up to scaling, print the counts line, then print the aligned header and first three kept rows."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "seven-row feature table exit",
    "intro": "One last feature table. Pick your own seven rows, drop missing rows and scale from the first three kept rows.",
    "steps": [
      "Store the 12 fixed rows and 12 labels.",
      "Build city_flag, day, orders, spend, rolling3 and lag1; drop missing rows with their labels; check lengths.",
      "Use the first 8 kept rows to get mean and sd for orders and spend, then scale all kept rows.",
      "Print rows kept, labels kept and dropped; print the number of train rows, the first scaled row, the aligned header and the first 3 aligned rows. Then print the closing sentence."
    ],
    "task": "Pick your own seven rows with fields {{s:\"date\"}}, {{s:\"city\"}}, {{s:\"orders\"}}, {{s:\"spend\"}} and a list of seven {{s:\"label\"}} values. Build a city flag for one city, day from the date slice, orders, spend, a three-row {{v:rolling3}} with {{v:None}} in the first two rows, and a one-row {{v:lag1}} with {{v:None}} in the first row. Drop rows with a missing input, keep labels aligned in {{v:kept_rows}} and {{v:kept_labels}}, and call {{fn:check_lengths}}. Scale orders and spend from the first {{n:3}} kept rows. Print kept rows, kept labels and dropped counts, train row count used for scale, first scaled row values, an aligned table header and your first {{n:3}} kept rows with day, city flag, scaled orders, scaled spend and label, then a closing line starting {{s:\"what you built:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*rolling\s*=\s*\[\s*None\s*,\s*None\s*\])(?=[\s\S]*lag1)(?=[\s\S]*check_lengths\s*\(\s*kept_rows\s*,\s*kept_labels\s*\))(?=[\s\S]*train\s*=\s*kept_rows\s*\[\s*:\s*3\s*\])(?=[\s\S]*rjust\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Build rolling and lag features, drop missing rows with labels kept, check lengths, scale from the first three kept rows and print the aligned table."
    },
    "open": true
  }
];
