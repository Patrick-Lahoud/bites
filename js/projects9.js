// Projects IX: six stdlib projects that join real data, regex, scripts,
// integer cents and folder reports. 24 lessons, five mixed challenges
// and the exit ticket last. Every demo and task stays deterministic.

export const PROJECTS9_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "messy csv rows",
    "ref": {
      "title": "messy csv rows",
      "text": "A messy csv text can hold spaces and short rows. reader turns each line into a list of fields, so you can see every row before you clean it.",
      "code": "import csv, io\nrows = list(csv.reader(io.StringIO(\"name,amount\\nAda,12\\n\")))\nprint(\"rows:\", len(rows))",
      "line": "A messy csv text can hold spaces and short rows"
    },
    "lesson": {
      "lead": "A messy csv text can hold spaces and short rows. csv.reader turns each line into a list of fields, so you can see every row before you clean it.",
      "steps": [
        "Make a messy csv text with a header and four data rows.",
        "Read it with csv.reader and io.StringIO.",
        "Print the row count and each row."
      ],
      "code": "import csv\nimport io\ntext = \" name , amount \\n ada , 12 \\n ben , x \\n bad \\n cy , 5 \\n\"\nrows = list(csv.reader(io.StringIO(text)))\nprint(\"rows:\", len(rows))\nfor row in rows:\n    print(row)",
      "tip": "The spaces stay in the fields at this step. The next step strips them.",
      "output": "rows: 5\n[' name ', ' amount ']\n[' ada ', ' 12 ']\n[' ben ', ' x ']\n[' bad ']\n[' cy ', ' 5 ']\n"
    },
    "task": "Set {{v:ledger}} to {{s:\"fruit, count\\n quince , 4 \\n fig , 6 \\n\"}}. Read {{v:dossier}} with {{fn:list}} and {{fn:csv.reader}} over {{fn:io.StringIO}}, print {{s:\"rows:\"}} and the length of {{v:dossier}}, then print each row with a loop.\nRequired output: {{out:rows: 3\\n['fruit', ' count']\\n[' quince ', ' 4 ']\\n[' fig ', ' 6 ']}}",
    "expected": "rows: 3\n['fruit', ' count']\n[' quince ', ' 4 ']\n[' fig ', ' 6 ']",
    "hint": "csv.reader expects lines of ledger, so wrap the string with io.StringIO and print every row.",
    "require": {
      "re": /(?=[\s\S]*csv\.reader)(?=[\s\S]*io\.StringIO)(?=[\s\S]*print\s*\()/,
      "message": "Read the fixed messy csv ledger with csv.reader and print the row count and every row."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "strip and fix fields",
    "ref": {
      "title": "strip and fix fields",
      "text": "strip removes the extra spaces around a field. lower makes a name easy to match.",
      "code": "header = [cell.strip() for cell in rows[0]]\nname = row[0].strip().lower()\namount = int(row[1].strip())",
      "line": "Strip removes the extra spaces around a field"
    },
    "lesson": {
      "lead": "strip removes the extra spaces around a field. lower makes a name easy to match. int turns the amount field into a number you can add.",
      "steps": [
        "Read a csv text with spaces around the fields.",
        "Strip the header cells.",
        "Strip and lower each name, then turn the amount into an int."
      ],
      "code": "import csv, io\ntext = \" name , amount \\n Ada , 12 \\n BEN , 5 \\n\"\nmy_register = list(csv.reader(io.StringIO(text)))\nheader = [cell.strip() for cell in my_register[0]]\nclean = []\nfor my_roster in my_register[1:]:\n    name = my_roster[0].strip().lower()\n    amount = int(my_roster[1].strip())\n    clean.append((name, amount))\nprint(\"header:\", header)\nprint(\"clean:\", clean)",
      "tip": "The header now reads name and amount with no extra spaces. Each name is lowercase and each amount is an integer.",
      "output": "header: ['name', 'amount']\nclean: [('ada', 12), ('ben', 5)]\n"
    },
    "task": "Set {{v:folio}} to {{s:\"tool, cost\\n Drill , 15 \\n Saw , 8 \\n\"}}. Read {{v:register}}, build {{v:header}} by stripping each header cell, then build {{v:clean}} with lowercase stripped names and integer amounts. Print {{s:\"header:\"}}, {{v:header}} and {{s:\"clean:\"}}, {{v:clean}}.\nRequired output: {{out:header: ['tool', 'cost']\\nclean: [('drill', 15), ('saw', 8)]}}",
    "expected": "header: ['tool', 'cost']\nclean: [('drill', 15), ('saw', 8)]",
    "hint": "Strip each header cell in a list comprehension, then append a name and amount tuple for each data row.",
    "require": {
      "re": /(?=[\s\S]*header\s*=)(?=[\s\S]*\.strip\(\)\.lower\(\))(?=[\s\S]*int\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Strip the fixed csv header and register, lower the names and convert each amount to an integer."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "drop bad rows",
    "ref": {
      "title": "drop bad rows",
      "text": "Some rows cannot be fixed. A row with the wrong field count or a word where a number belongs must be dropped.",
      "code": "if len(row) != 2:\n    dropped += 1\n    continue\ntry:\n    amount = int(row[1].strip())\nexcept ValueError:\n    dropped += 1",
      "line": "Some rows cannot be fixed"
    },
    "lesson": {
      "lead": "Some rows cannot be fixed. A row with the wrong field count or a word where a number belongs must be dropped. Keep a count so the report says how many rows were left out.",
      "steps": [
        "Make a csv text with one short row and one bad amount.",
        "Drop rows that are not two fields long.",
        "Try to parse the amount and drop rows that raise ValueError."
      ],
      "code": "import csv, io\ntext = \"name,amount\\nAda,12\\nBen,x\\nbad\\nCy,5\\n\"\nrows = list(csv.reader(io.StringIO(text)))\nclean = []\ndropped = 0\nfor row in rows[1:]:\n    if len(row) != 2:\n        dropped += 1\n        continue\n    try:\n        name = row[0].strip().lower()\n        amount = int(row[1].strip())\n    except ValueError:\n        dropped += 1\n        continue\n    clean.append((name, amount))\nprint(\"clean:\", clean)\nprint(\"dropped:\", dropped)",
      "tip": "Ben has a bad amount and the short row is bad too. Both add one to dropped, and the two good rows stay.",
      "output": "clean: [('ada', 12), ('cy', 5)]\ndropped: 2\n"
    },
    "task": "Set {{v:roster}} to {{s:\"name,price\\n Ada , 4 \\n short \\n Ben , oops \\n Cy , 7 \\n\"}}. Read {{v:logbook}}, drop logbook that are not two fields and logbook where the amount raises {{fn:ValueError}}, add one to {{v:dropped}} for each bad row, and build {{v:clean}}. Print {{s:\"clean:\"}}, {{v:clean}} and {{s:\"dropped:\"}}, {{v:dropped}}.\nRequired output: {{out:clean: [('ada', 4), ('cy', 7)]\\ndropped: 2}}",
    "expected": "clean: [('ada', 4), ('cy', 7)]\ndropped: 2",
    "hint": "Check the field count before int, catch ValueError around the amount, and count both kinds of drop.",
    "require": {
      "re": /(?=[\s\S]*if len\(row\) != 2:)(?=[\s\S]*except ValueError:)(?=[\s\S]*dropped \+= 1)(?=[\s\S]*print\s*\()/,
      "message": "Drop the fixed bad csv logbook, catch ValueError, count the dropped logbook and print the clean logbook and count."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "check tidy table",
    "ref": {
      "title": "check tidy table",
      "text": "A tidy table has a header, clean rows and a clear count. Print the table and check that the number of clean rows and dropped rows matches the input.",
      "code": "print(\"name  amount\")\nfor my_notice, amount in clean:\n    print(f\"{my_notice:<6}{amount:>6}\")\nprint(\"rows:\", len(clean), \"dropped:\", dropped)",
      "line": "A tidy table has a header, clean rows and a clear count"
    },
    "lesson": {
      "lead": "A tidy table has a header, clean rows and a clear count. Print the table and check that the number of clean rows and dropped rows matches the input.",
      "steps": [
        "Clean the same messy csv text and count dropped rows.",
        "Print a header and one aligned line per clean row.",
        "Print the clean count, the dropped count, the total and a final check."
      ],
      "code": "import csv, io\ntext = \"name,amount\\nAda,12\\nBen,x\\nbad\\nCy,5\\n\"\nrows = list(csv.reader(io.StringIO(text)))\nclean = []\ndropped = 0\nfor row in rows[1:]:\n    if len(row) != 2:\n        dropped += 1\n        continue\n    try:\n        my_bulletin = row[0].strip().lower()\n        amount = int(row[1].strip())\n    except ValueError:\n        dropped += 1\n        continue\n    clean.append((my_bulletin, amount))\nprint(\"name  amount\")\nfor my_bulletin, amount in clean:\n    print(f\"{my_bulletin:<6}{amount:>6}\")\nprint(\"rows:\", len(clean), \"dropped:\", dropped, \"total:\", sum(amount for _, amount in clean))\nprint(\"all valid:\", len(clean) == 2 and dropped == 2)",
      "tip": "The table has two rows, the total is 17, and the check is True because two rows were kept and two were dropped.",
      "output": "name  amount\nada       12\ncy         5\nrows: 2 dropped: 2 total: 17\nall valid: True\n"
    },
    "task": "Set {{v:journal}} to {{s:\"item,qty\\n Pen , 3 \\n Bad , xx \\n short \\n Pad , 4 \\n\"}}. Clean it, print {{s:\"item qty\"}}, one aligned line for each clean row, {{s:\"rows:\"}} with the clean count, {{s:\"dropped:\"}} with the dropped count, {{s:\"total:\"}} with the sum of clean amounts, and {{s:\"all valid:\"}} with whether the clean count is two and the dropped count is two.\nRequired output: {{out:item qty\\npen 3\\npad 4\\nrows: 2 dropped: 2 total: 7\\nall valid: true}}",
    "expected": "item qty\npen 3\npad 4\nrows: 2 dropped: 2 total: 7\nall valid: true",
    "hint": "Use the clean rows for the sum. The aligned line puts the name in six columns and the count in six columns.",
    "require": {
      "re": /(?=[\s\S]*print\s*\()(?=[\s\S]*sum\s*\()(?=[\s\S]*len\(clean\))(?=[\s\S]*dropped)/,
      "message": "Print the fixed tidy table with aligned rows, counts, total and final check."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "what extractor does",
    "ref": {
      "title": "what extractor does",
      "text": "A text line can hold a date, a price and a name in a fixed shape. A regex search finds each part and returns the matched text.",
      "code": "import re\nline = \"Order 104: Ada paid $12.50 on 2026-03-07.\"\ndate = re.search(r\"\\b\\d{4}-\\d{2}-\\d{2}\\b\", line)\nprint(\"date:\", date.group(0))",
      "line": "A text line can hold a date, a price and a name in a fixed shape"
    },
    "lesson": {
      "lead": "A text line can hold a date, a price and a name in a fixed shape. A regex search finds each part and returns the matched text.",
      "steps": [
        "Set one free-text line with a name, a price and a date.",
        "Search for the date, the price inside the dollar sign and the name after the order number.",
        "Print the three matched pieces."
      ],
      "code": "import re\nline = \"Order 104: Ada paid $12.50 on 2026-03-07.\"\ndate_m = re.search(r\"\\b\\d{4}-\\d{2}-\\d{2}\\b\", line)\nprice_m = re.search(r\"\\$(\\d+\\.\\d{2})\", line)\nname_m = re.search(r\"Order \\d+: ([A-Z][a-z]+)\", line)\nprint(\"date:\", date_m.group(0))\nprint(\"price:\", price_m.group(1))\nprint(\"name:\", name_m.group(1))",
      "tip": "The date uses group 0 because the whole match is the date. The price and name use group 1 to leave out the dollar sign and the order prefix.",
      "output": "date: 2026-03-07\nprice: 12.50\nname: Ada\n"
    },
    "task": "Set {{v:digest}} to {{s:\"Order 512: Mia paid $6.75 on 2027-02-18.\"}}. Search with the same date, price and name patterns from the lesson, then print {{s:\"date:\"}}, {{v:date_m}}.{{fn:group}} for group {{n:0}}, {{s:\"price:\"}}, {{v:price_m}}.{{fn:group}} for group {{n:1}}, and {{s:\"name:\"}}, {{v:name_m}}.{{fn:group}} for group {{n:1}}.\nRequired output: {{out:date: 2027-02-18\\nprice: 6.75\\nname: mia}}",
    "expected": "date: 2027-02-18\nprice: 6.75\nname: mia",
    "hint": "Use raw strings for the regex patterns and group 1 for the price and the name.",
    "require": {
      "re": /(?=[\s\S]*re\.search\s*\()(?=[\s\S]*\.group\s*\(\s*1\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Run the fixed date, price and name regex searches and print each match."
    }
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "fixed field dict",
    "ref": {
      "title": "fixed field dict",
      "text": "A dict with fixed keys keeps the result clear. Put the name, date and price in the same order every time so the printed output is stable.",
      "code": "fields = {\n    \"name\": name_m.group(1),\n    \"date\": date_m.group(0),\n    \"price\": price_m.group(1),\n}\nprint(\"fields:\", fields)",
      "line": "A dict with fixed keys keeps the result clear"
    },
    "lesson": {
      "lead": "A dict with fixed keys keeps the result clear. Put the name, date and price in the same order every time so the printed output is stable.",
      "steps": [
        "Search the line for name, date and price.",
        "Store the three pieces in a dict with keys name, date and price.",
        "Print the dict."
      ],
      "code": "import re\nline = \"Order 104: Ada paid $12.50 on 2026-03-07.\"\ndate_m = re.search(r\"\\b\\d{4}-\\d{2}-\\d{2}\\b\", line)\nprice_m = re.search(r\"\\$(\\d+\\.\\d{2})\", line)\nname_m = re.search(r\"Order \\d+: ([A-Z][a-z]+)\", line)\nfields = {\n    \"name\": name_m.group(1),\n    \"date\": date_m.group(0),\n    \"price\": price_m.group(1),\n}\nprint(\"fields:\", fields)",
      "tip": "The dict prints in insertion order: name, then date, then price. Keep that order when you write it.",
      "output": "fields: {'name': 'Ada', 'date': '2026-03-07', 'price': '12.50'}\n"
    },
    "task": "Set {{v:bulletin}} to {{s:\"Order 603: Leo paid $9.50 on 2027-03-21.\"}}. Run the same three searches and build {{v:fields}} with keys {{s:\"name\"}}, {{s:\"date\"}} and {{s:\"price\"}}. Print {{s:\"fields:\"}} and {{v:fields}}.\nRequired output: {{out:fields: {'name': 'leo', 'date': '2027-03-21', 'price': '9.50'} }}",
    "expected": "fields: {'name': 'leo', 'date': '2027-03-21', 'price': '9.50'}",
    "hint": "Build the dict in the order name, date, price so the printed order stays stable.",
    "require": {
      "re": /(?=[\s\S]*re\.search\s*\()(?=[\s\S]*fields\s*=)(?=[\s\S]*["\']price["\'])(?=[\s\S]*print\s*\()/,
      "message": "Build a fixed name, date and price dict from the line and print it."
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "handle missing fields",
    "ref": {
      "title": "handle missing fields",
      "text": "Not every line has every field. A small pick helper returns the match or the word missing.",
      "code": "def pick(pattern, line, group=0):\n    main_folio = re.search(pattern, line)\n    return main_folio.group(group) if main_folio else \"missing\"",
      "line": "Not every line has every field"
    },
    "lesson": {
      "lead": "Not every line has every field. A small pick helper returns the match or the word missing. That keeps one key in the dict and avoids a crash on None.",
      "steps": [
        "Write a pick helper that wraps re.search.",
        "Run it over two lines, one with a missing date.",
        "Print the fixed dict for each line."
      ],
      "code": "import re\ndef pick(pattern, line, group=0):\n    my_sheet = re.search(pattern, line)\n    return my_sheet.group(group) if my_sheet else \"missing\"\nlines = [\n    \"Order 104: Ada paid $12.50 on 2026-03-07.\",\n    \"Order 105: Ben paid $4.00.\",\n]\nfor line in lines:\n    fields = {\n        \"name\": pick(r\"Order \\d+: ([A-Z][a-z]+)\", line, 1),\n        \"date\": pick(r\"\\b\\d{4}-\\d{2}-\\d{2}\\b\", line),\n        \"price\": pick(r\"\\$(\\d+\\.\\d{2})\", line, 1),\n    }\n    print(fields)",
      "tip": "The second line has no date, so its date value is missing. The dict still has all three keys.",
      "output": "{'name': 'Ada', 'date': '2026-03-07', 'price': '12.50'}\n{'name': 'Ben', 'date': 'missing', 'price': '4.00'}\n"
    },
    "task": "Set {{v:lines}} to {{s:\"Order 305: Eva paid on 2027-01-09.\"}} and {{s:\"Order 306: Finn paid $8.25.\"}}. Write {{fn:pick}} like the lesson and run it on {{v:lines}}. Build the fixed name, date and price dict for each line and print each one.\nRequired output: {{out:{'name': 'eva', 'date': '2027-01-09', 'price': 'missing'}\\n{'name': 'finn', 'date': 'missing', 'price': '8.25'} }}",
    "expected": "{'name': 'eva', 'date': '2027-01-09', 'price': 'missing'}\n{'name': 'finn', 'date': 'missing', 'price': '8.25'}",
    "hint": "The helper returns the word missing when the pattern finds nothing.",
    "require": {
      "re": /(?=[\s\S]*def pick\s*\()(?=[\s\S]*"missing")(?=[\s\S]*print\s*\()/,
      "message": "Use the pick helper to fill missing fields and print the fixed dict for each line."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "check extractor",
    "ref": {
      "title": "check extractor",
      "text": "Run the extractor over a short list and count the records. Count how many records still have a missing value, so the check says what was incomplete.",
      "code": "records = [extract(main_notice) for main_notice in lines]\nmissing = sum(1 for main_parcel in records if \"missing\" in main_parcel.values())\nprint(\"records:\", len(records))\nprint(\"missing:\", missing)",
      "line": "Run the extractor over a short list and count the records"
    },
    "lesson": {
      "lead": "Run the extractor over a short list and count the records. Count how many records still have a missing value, so the check says what was incomplete.",
      "steps": [
        "Wrap the three searches in an extract function.",
        "Run it over three fixed lines.",
        "Print the records and the count with a missing field."
      ],
      "code": "import re\ndef extract(main_register):\n    def pick(pattern, group=0):\n        main_logbook = re.search(pattern, main_register)\n        return main_logbook.group(group) if main_logbook else \"missing\"\n    return {\n        \"name\": pick(r\"Order \\d+: ([A-Z][a-z]+)\", 1),\n        \"date\": pick(r\"\\b\\d{4}-\\d{2}-\\d{2}\\b\"),\n        \"price\": pick(r\"\\$(\\d+\\.\\d{2})\", 1),\n    }\nlines = [\n    \"Order 104: Ada paid $12.50 on 2026-03-07.\",\n    \"Order 105: Ben paid $4.00.\",\n    \"Order 106: Cy paid $3.25 on 2026-05-01.\",\n]\nrecords = [extract(main_register) for main_register in lines]\nmissing = sum(1 for main_journal in records if \"missing\" in main_journal.values())\nprint(\"records:\", len(records))\nfor main_journal in records:\n    print(main_journal)\nprint(\"missing:\", missing)",
      "tip": "Two records are complete and the middle one is missing its date, so missing is 1.",
      "output": "records: 3\n{'name': 'Ada', 'date': '2026-03-07', 'price': '12.50'}\n{'name': 'Ben', 'date': 'missing', 'price': '4.00'}\n{'name': 'Cy', 'date': '2026-05-01', 'price': '3.25'}\nmissing: 1\n"
    },
    "task": "Write {{fn:extract}} with the nested {{fn:pick}} helper. Set {{v:lines}} to {{s:\"Order 410: Gus paid $1.50 on 2027-06-07.\"}}, {{s:\"Order 411: Hana paid $5.25.\"}} and {{s:\"Order 412: Ivan paid $9.00 on 2027-06-09.\"}}. Run it on {{v:lines}}. Print {{s:\"records:\"}} with the count, each record, and {{s:\"missing:\"}} with the count of records that have a missing field.\nRequired output: {{out:records: 3\\n{'name': 'gus', 'date': '2027-06-07', 'price': '1.50'}\\n{'name': 'hana', 'date': 'missing', 'price': '5.25'}\\n{'name': 'ivan', 'date': '2027-06-09', 'price': '9.00'}\\nmissing: 1}}",
    "expected": "records: 3\n{'name': 'gus', 'date': '2027-06-07', 'price': '1.50'}\n{'name': 'hana', 'date': 'missing', 'price': '5.25'}\n{'name': 'ivan', 'date': '2027-06-09', 'price': '9.00'}\nmissing: 1",
    "hint": "Build the records with a list comprehension, then count records whose values include missing.",
    "require": {
      "re": /(?=[\s\S]*def extract\s*\()(?=[\s\S]*def pick\s*\()(?=[\s\S]*"missing:")(?=[\s\S]*print\(\s*"records:")/,
      "message": "Run the fixed extractor on three lines, print each record and count the missing values."
    }
  },
  {
    "id": 9,
    "kind": "challenge",
    "title": "tidy table from your memo",
    "intro": "Pick your own CSV memo rows, extract name, date and price with regex and count dropped rows.",
    "task": "Set {{v:briefing}} to your own CSV memo text with header {{s:\"name,amount,note\"}} and at least four data rows: at least two good rows like {{s:\" Ada , 6 , Order 210: Ada paid $8.00 on 2027-02-03.\"}}, plus one row with the wrong number of fields and one row whose amount is not a number. Read {{v:memo}} with {{fn:csv.reader}} and {{fn:io.StringIO}}. Drop rows that are not three fields and rows where the amount raises {{fn:ValueError}}, adding one to {{v:dropped}}. For each good row build a dict with keys {{s:\"name\"}}, {{s:\"date\"}} and {{s:\"price\"}} using {{fn:re.search}}, with {{s:\"missing\"}} for an absent part, and append name, amount and that dict to {{v:clean}}. Print {{s:\"clean rows:\"}}, the count, each clean row, {{s:\"dropped:\"}}, {{v:dropped}}, and {{s:\"what you built: a tidy table that cleans csv rows, extracts date, name and price from free text, and counts dropped rows.\"}}. Pick your own names, amounts, dates and prices.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*csv\.reader)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*re\.search\s*\()(?=[\s\S]*dropped\s*\+=\s*1)(?=[\s\S]*what you built: a tidy table)(?=[\s\S]*print\s*\()/,
      "message": "Read your memo with csv.reader(io.StringIO), drop wrong field counts and bad amounts with dropped += 1, extract fields with re.search and print clean rows and dropped."
    },
    "open": true
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "what receipt does",
    "ref": {
      "title": "what receipt does",
      "text": "Money needs integer cents. Turn a price text like 2.50 into 250 cents, so every addition stays exact. A dollar sign is not part of the number.",
      "code": "def to_cents(text):\n    whole, cents = text.strip().lstrip(\"$\").split(\".\")\n    return int(whole) * 100 + int(cents)",
      "line": "Money needs integer cents"
    },
    "lesson": {
      "lead": "Money needs integer cents. Turn a price text like 2.50 into 250 cents, so every addition stays exact. A dollar sign is not part of the number.",
      "steps": [
        "Write a to_cents helper that removes the dollar sign and splits on the dot.",
        "Convert the shop menu prices to cents.",
        "Print the cents list and their sum."
      ],
      "code": "def to_cents(text):\n    whole, cents = text.strip().lstrip(\"$\").split(\".\")\n    return int(whole) * 100 + int(cents)\n\nprices = [\"2.50\", \"4.50\", \"1.50\"]\ncent_list = [to_cents(price) for price in prices]\nprint(\"cents:\", cent_list)\nprint(\"sum:\", sum(cent_list))",
      "tip": "The helper uses int on both parts. 2.50 becomes 250, not a float that can drift.",
      "output": "cents: [250, 450, 150]\nsum: 850"
    },
    "task": "Write {{fn:to_cents}} like the lesson. Set {{v:prices}} to {{s:'[\"3.25\", \"4.75\"]'}} and build {{v:cent_list}} with {{fn:to_cents}}. Print {{s:\"cents:\"}}, {{v:cent_list}}, and {{s:\"sum:\"}}, {{fn:sum}} of {{v:cent_list}}.\nRequired output: {{out:cents: [325, 475]\\nsum: 800}}",
    "expected": "cents: [325, 475]\nsum: 800",
    "hint": "Strip spaces and the dollar sign, split on the dot, then combine whole dollars and cents with integer math.",
    "require": {
      "re": /(?=[\s\S]*def to_cents\s*\()(?=[\s\S]*prices\s*=)(?=[\s\S]*\.split\s*\()(?=[\s\S]*int\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write a to_cents helper, convert the fixed shop prices to integer cents and print the list and sum."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "build line totals",
    "ref": {
      "title": "build line totals",
      "text": "A receipt line has a quantity and a unit price. Multiply the unit cents by the quantity and add the line total to the subtotal.",
      "code": "for name, qty, price in items:\n    unit = to_cents(price)\n    total = unit * qty\n    subtotal += total\n    lines.append((name, qty, total))",
      "line": "A receipt line has a quantity and a unit price"
    },
    "lesson": {
      "lead": "A receipt line has a quantity and a unit price. Multiply the unit cents by the quantity and add the line total to the subtotal.",
      "steps": [
        "Use a small item list with name and quantity.",
        "Look up each price text in the shop menu and convert it to cents.",
        "Print the line totals, subtotal cents and formatted subtotal."
      ],
      "code": "menu = {\"leek\": \"2.50\", \"fennel\": \"4.50\", \"tea\": \"1.50\"}\n\ndef to_cents(text):\n    whole, cents = text.strip().lstrip(\"$\").split(\".\")\n    return int(whole) * 100 + int(cents)\n\nmain_carton = [(\"leek\", 2), (\"tea\", 1)]\nlines = []\nsubtotal = 0\nfor name, qty in main_carton:\n    unit = to_cents(menu[name])\n    total = unit * qty\n    subtotal += total\n    lines.append((name, qty, total))\nprint(\"lines:\", lines)\nprint(\"subtotal cents:\", subtotal)\nprint(\"formatted:\", f\"{subtotal // 100}.{subtotal % 100:02d}\")",
      "tip": "Two leek portions cost 500 cents and one tea costs 150, so the subtotal is 650 cents.",
      "output": "lines: [('leek', 2, 500), ('tea', 1, 150)]\nsubtotal cents: 650\nformatted: 6.50"
    },
    "task": "Use {{v:menu}} with {{s:\"leek\"}} at {{s:\"2.50\"}}, {{s:\"fennel\"}} at {{s:\"4.50\"}} and {{s:\"bake\"}} at {{s:\"3.00\"}}. Set {{v:notice}} to {{s:'[(\"fennel\", 1), (\"bake\", 2)]'}} and write {{fn:to_cents}}. Build {{v:parcel}} of name, quantity and line total, plus {{v:subtotal}} in cents. Print {{s:\"lines:\"}}, {{v:parcel}}, {{s:\"subtotal cents:\"}}, {{v:subtotal}} and {{s:\"formatted:\"}} with the subtotal as dollars and two decimals.\nRequired output: {{out:lines: [('fennel', 1, 450), ('bake', 2, 600)]\\nsubtotal cents: 1050\\nformatted: 10.50}}",
    "expected": "lines: [('fennel', 1, 450), ('bake', 2, 600)]\nsubtotal cents: 1050\nformatted: 10.50",
    "hint": "Multiply the unit cents by the quantity for each line, and add that line total to the subtotal.",
    "require": {
      "re": /(?=[\s\S]*def to_cents\s*\()(?=[\s\S]*for name, qty in notice:)(?=[\s\S]*subtotal \+=)(?=[\s\S]*print\s*\()/,
      "message": "Build the fixed shop line totals in integer cents and print the lines, subtotal and formatted subtotal."
    }
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "tax rounded once",
    "ref": {
      "title": "tax rounded once",
      "text": "Apply an 8 percent tax to the subtotal and round once to the nearest cent. Do the math in integer cents with (subtotal * 8 + 50) // 100, then add the tax to the total.",
      "code": "tax = (subtotal * 8 + 50) // 100\ntotal = subtotal + tax\nprint(\"tax cents:\", tax)\nprint(\"total cents:\", total)",
      "line": "Apply an 8 percent tax to the subtotal and round once to the nearest cent"
    },
    "lesson": {
      "lead": "Apply an 8 percent tax to the subtotal and round once to the nearest cent. Do the math in integer cents with (subtotal * 8 + 50) // 100, then add the tax to the total.",
      "steps": [
        "Build a subtotal from two shop lines in integer cents.",
        "Compute an 8 percent tax and round once with integer math.",
        "Print the subtotal, tax and total in cents and in dollars."
      ],
      "code": "menu = {\"beet\": \"2.50\", \"tea\": \"1.50\"}\n\ndef to_cents(main_binder):\n    whole, cents = main_binder.strip().lstrip(\"$\").split(\".\")\n    return int(whole) * 100 + int(cents)\n\nmain_ticket = [(\"beet\", 2), (\"tea\", 1)]\nsubtotal = sum(to_cents(menu[main_voucher]) * qty for main_voucher, qty in main_ticket)\ntax = (subtotal * 8 + 50) // 100\ntotal = subtotal + tax\nprint(\"subtotal cents:\", subtotal)\nprint(\"tax cents:\", tax)\nprint(\"total cents:\", total)\nprint(\"total:\", f\"{total // 100}.{total % 100:02d}\")",
      "tip": "An 8 percent tax on 650 cents is 52 cents after one round. The total is 702 cents, or 7.02.",
      "output": "subtotal cents: 650\ntax cents: 52\ntotal cents: 702\ntotal: 7.02"
    },
    "task": "Use {{v:menu}} with {{s:\"cabbage\"}} at {{s:\"4.50\"}} and {{s:\"bake\"}} at {{s:\"3.00\"}}, and {{v:packet}} set to {{s:'[(\"cabbage\", 1), (\"bake\", 1)]'}}. Sum the line cents into {{v:subtotal}}, set {{v:tax}} with {{s:\"tax = (subtotal * 8 + 50) // 100\"}}, and set {{v:total}} to {{v:subtotal}} plus {{v:tax}}. Print {{s:\"subtotal cents:\"}}, {{v:subtotal}}, {{s:\"tax cents:\"}}, {{v:tax}}, {{s:\"total cents:\"}}, {{v:total}} and {{s:\"total:\"}} with the total in dollars.\nRequired output: {{out:subtotal cents: 750\\ntax cents: 60\\ntotal cents: 810\\ntotal: 8.10}}",
    "expected": "subtotal cents: 750\ntax cents: 60\ntotal cents: 810\ntotal: 8.10",
    "hint": "Build the subtotal from unit cents and quantities, round the tax once, then add it to the subtotal.",
    "require": {
      "re": /(?=[\s\S]*\(subtotal \* 8 \+ 50\) \/\/ 100)(?=[\s\S]*total = subtotal \+ tax)(?=[\s\S]*print\s*\()/,
      "message": "Compute the fixed shop subtotal, one rounded 8 percent tax and the total in cents and dollars."
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "check receipt adds up",
    "ref": {
      "title": "check receipt adds up",
      "text": "A receipt is right when the final total equals the line sum plus tax. Print the lines, the money values and a clear check that compares the two.",
      "code": "line_sum = sum(total for _, _, total in lines)\ntotal = subtotal + tax\nprint(\"total matches line sum + tax:\", total == line_sum + tax)",
      "line": "A receipt is right when the final total equals the line sum plus tax"
    },
    "lesson": {
      "lead": "A receipt is right when the final total equals the line sum plus tax. This full Corner Shop game prints the cart lines, the money values, the add-up check and a win or try-again line.",
      "steps": [
        "Set the shop menu, wallet and cart list at the top of the code.",
        "Build the receipt lines, subtotal, rounded tax and total in integer cents.",
        "Print the lines, money values, add-up check, change or shortfall, and the win or try-again line."
      ],
      "code": "# How to play: edit cart below, then press Run.\nmenu = {\"turnip\": \"2.50\", \"pumpkin\": \"4.50\", \"bake\": \"3.00\", \"tea\": \"1.50\"}\nwallet = 800\ncart = [\"turnip\", \"tea\", \"bake\"]\n\ndef to_cents(main_receipt):\n    whole, cents = main_receipt.strip().lstrip(\"$\").split(\".\")\n    return int(whole) * 100 + int(cents)\n\ndef money(cents):\n    return f\"{cents // 100}.{cents % 100:02d}\"\n\nlines = []\nsubtotal = 0\nfor item in cart:\n    price = to_cents(menu[item])\n    subtotal += price\n    lines.append((item, price))\ntax = (subtotal * 8 + 50) // 100\ntotal = subtotal + tax\nline_sum = sum(price for item, price in lines)\nprint(\"corner shop\")\nfor item, price in lines:\n    print(f\"{item}: {money(price)}\")\nprint(\"subtotal:\", money(subtotal))\nprint(\"tax:\", money(tax))\nprint(\"total:\", money(total))\nprint(\"total matches line sum + tax:\", total == line_sum + tax)\nif total > wallet:\n    print(\"short:\", money(total - wallet))\n    print(\"try again\")\nelif total < 700:\n    print(\"change:\", money(wallet - total))\n    print(\"spend at least 7.00 to win. try again\")\nelse:\n    print(\"change:\", money(wallet - total))\n    print(\"you win!\")",
      "tip": "The total equals the line sum plus tax, so the check is True. The cart spends 7.56 from an 8.00 wallet and reaches the 7.00 target.",
      "output": "corner shop\nturnip: 2.50\ntea: 1.50\nbake: 3.00\nsubtotal: 7.00\ntax: 0.56\ntotal: 7.56\ntotal matches line sum + tax: True\nchange: 0.44\nyou win!"
    },
    "task": "Set {{v:menu}} with {{s:\"turnip\"}} at {{s:\"2.50\"}}, {{s:\"pumpkin\"}} at {{s:\"4.50\"}}, {{s:\"bake\"}} at {{s:\"3.00\"}} and {{s:\"tea\"}} at {{s:\"1.50\"}}. Set {{v:wallet}} to {{n:800}} and {{v:cart}} to {{s:'[\"pumpkin\", \"tea\"]'}}. Convert each cart item with {{fn:to_cents}}, build {{v:carton}}, {{v:subtotal}}, {{v:tax}} and {{v:crate}}, and print the shop name, each cart line, subtotal, tax, crate, the add-up check, change or shortfall, and the result line. Win at {{n:700}} cents or more within the wallet.\nRequired output: {{out:corner shop\\npumpkin: 4.50\\ntea: 1.50\\nsubtotal: 6.00\\ntax: 0.48\\ntotal: 6.48\\ntotal matches line sum + tax: true\\nchange: 1.52\\nspend at least 7.00 to win. try again}}",
    "expected": "corner shop\npumpkin: 4.50\ntea: 1.50\nsubtotal: 6.00\ntax: 0.48\ntotal: 6.48\ntotal matches line sum + tax: true\nchange: 1.52\nspend at least 7.00 to win. try again",
    "hint": "Use the same Corner Shop code as the demo, with the new menu, wallet and two-item cart.",
    "require": {
      "re": /(?=[\s\S]*def to_cents\s*\()(?=[\s\S]*def money\s*\()(?=[\s\S]*for item in cart:)(?=[\s\S]*line_sum\s*=)(?=[\s\S]*crate == line_sum \+ tax)(?=[\s\S]*print\s*\()/,
      "message": "Print the fixed Corner Shop receipt with line totals, one rounded tax, add-up check, change or shortfall and the win or try-again result."
    }
  },
  {
    "id": 14,
    "kind": "challenge",
    "title": "corner shop game",
    "intro": "Build the Corner Shop game with your own menu, wallet and cart, then print a win or try-again result.",
    "task": "Build the Corner Shop game with your own choices. Store your own item prices as dollar texts in {{v:menu}} (at least three items), set {{v:wallet}} to your own whole number of cents (at least {{n:700}}), and set {{v:cart}} to a list of at least two item names from {{v:menu}}. Convert prices with {{fn:to_cents}}, build line totals, subtotal, one rounded tax and the total, then print each line, money values, the add-up check, change or shortfall, and a result line. Print {{s:\"you win!\"}} when the total is at least {{n:700}} cents and no more than the wallet; otherwise print {{s:\"try again\"}}. Pick your own items, prices and wallet and press Run to play your choices.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*to_cents\s*\()(?=[\s\S]*for\s+\w+\s+in\s+cart\s*:)(?=[\s\S]*round\s*\()(?=[\s\S]*total\s*)(?=[\s\S]*(?:you win!|try again))(?=[\s\S]*print\s*\()/,
      "message": "Define to_cents, loop over your cart, round tax, print line totals, subtotal, tax, total, add-up check, change or shortfall, and print you win! or try again."
    },
    "open": true
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "walk small files",
    "ref": {
      "title": "walk small files",
      "text": "A folder report starts with a small data folder. glob(\"*.csv\") finds the csv files and sorted puts them in the same order every run.",
      "code": "with tempfile.TemporaryDirectory() as main_page:\n    root = Path(main_page)\n    data = root / \"data\"\n    for path in sorted(data.glob(\"*.csv\")):\n        print(path.name)",
      "line": "A folder report starts with a small data folder"
    },
    "lesson": {
      "lead": "A folder report starts with a small data folder. glob(\"*.csv\") finds the csv files and sorted puts them in the same order every run.",
      "steps": [
        "Make a fresh temporary folder with a data folder inside it.",
        "Write two small csv files in the data folder.",
        "Print the sorted csv names and the data row count for each file."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_stub:\n    root = Path(main_stub)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\nAda,4\\nBen,6\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\nCy,10\\n\")\n    print(\"files:\", sorted(main_form.name for main_form in data.glob(\"*.csv\")))\n    for path in sorted(data.glob(\"*.csv\")):\n        rows = list(csv.reader(path.read_text().splitlines()))\n        print(path.name, \"rows:\", len(rows) - 1)",
      "tip": "The data folder holds the input files. The report will be written in root, outside the data folder.",
      "output": "files: ['a.csv', 'b.csv']\na.csv rows: 2\nb.csv rows: 1\n"
    },
    "task": "Set {{v:files}} to a dict of file name and text: {{s:\"a.csv\"}} holds a header and one data row, and {{s:\"b.csv\"}} holds a header and three data rows. In a fresh temporary folder, make a {{v:data}} folder with the files in {{v:files}}. Print {{s:\"files:\"}} with the sorted csv names, then for each sorted csv file print its name and {{s:\"rows:\"}} with the data row count.\nRequired output: {{out:files: ['a.csv', 'b.csv']\\na.csv rows: 1\\nb.csv rows: 3}}",
    "expected": "files: ['a.csv', 'b.csv']\na.csv rows: 1\nb.csv rows: 3",
    "hint": "Write both files inside the data folder, then loop over sorted data.glob for the csv pattern.",
    "require": {
      "re": /(?=[\s\S]*with tempfile\.TemporaryDirectory\(\) as tmp:)(?=[\s\S]*Path\(tmp\))(?=[\s\S]*for path in sorted\(data\.glob\("\*\.csv"\)\):)(?=[\s\S]*len\(rows\) - 1)(?=[\s\S]*print\s*\()/,
      "message": "Create the fixed csv files in a temporary data folder and print their sorted names and row counts."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "total per file",
    "ref": {
      "title": "total per file",
      "text": "Read the amount column of each file and sum it. Keep one total per file name, so every result keeps a clear home.",
      "code": "main_chart = list(csv.reader(path.read_text().splitlines()))\ntotal = sum(int(raw_ledger[1]) for raw_ledger in main_chart[1:])\nprint(path.name, \"total:\", total)",
      "line": "Read the amount column of each file and sum it"
    },
    "lesson": {
      "lead": "Read the amount column of each file and sum it. Keep one total per file name, so every result keeps a clear home.",
      "steps": [
        "Make a data folder with two csv files.",
        "Read each file and sum the second column after the header.",
        "Print the file name and its total."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as main_sheet:\n    root = Path(main_sheet)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\nAda,4\\nBen,6\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\nCy,10\\nDee,20\\n\")\n    for path in sorted(data.glob(\"*.csv\")):\n        main_note = list(csv.reader(path.read_text().splitlines()))\n        total = sum(int(main_card[1]) for main_card in main_note[1:])\n        print(path.name, \"total:\", total)",
      "tip": "The total is per file. a.csv has 10 and b.csv has 30.",
      "output": "a.csv total: 10\nb.csv total: 30\n"
    },
    "task": "Set {{v:files}} to a dict of file name and text: {{s:\"a.csv\"}} with amounts {{n:4}} and {{n:2}}, and {{s:\"b.csv\"}} with amounts {{n:3}} and {{n:7}}. In a fresh temporary folder, make a {{v:binder}} folder with the files in {{v:files}}. For each sorted csv file, total its amount column and print the file name and {{s:\"total:\"}} with that total.\nRequired output: {{out:a.csv total: 6\\nb.csv total: 10}}",
    "expected": "a.csv total: 6\nb.csv total: 10",
    "hint": "Skip the header row and sum the integer second column for each file.",
    "require": {
      "re": /(?=[\s\S]*with tempfile\.TemporaryDirectory\(\) as tmp:)(?=[\s\S]*Path\(tmp\))(?=[\s\S]*for path in sorted\(binder\.glob\("\*\.csv"\)\):)(?=[\s\S]*sum\(int\(row\[1\]\) for row in rows\[1:\]\))(?=[\s\S]*print\s*\()/,
      "message": "Total the fixed amount column for each csv file in a temporary binder folder and print each file and total."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "skip broken file",
    "ref": {
      "title": "skip broken file",
      "text": "One broken file must not stop the report. Catch ValueError or IndexError for that file, add its name to skipped and continue with the rest.",
      "code": "try:\n    raw_logbook = list(csv.reader(path.read_text().splitlines()))\n    totals[path.name] = sum(int(raw_journal[1]) for raw_journal in raw_logbook[1:])\nexcept (ValueError, IndexError):\n    skipped.append(path.name)",
      "line": "One broken file must not stop the report"
    },
    "lesson": {
      "lead": "One broken file must not stop the report. Catch ValueError or IndexError for that file, add its name to skipped and continue with the rest.",
      "steps": [
        "Make a data folder with two good files and one file with a bad amount.",
        "Try to total each file and catch ValueError or IndexError.",
        "Print the good totals and the skipped file names."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_dossier:\n    root = Path(raw_dossier)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\nAda,4\\nBen,6\\n\")\n    (data / \"bad.csv\").write_text(\"name,amount\\nBad,x\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\nCy,10\\n\")\n    totals = {}\n    skipped = []\n    for path in sorted(data.glob(\"*.csv\")):\n        try:\n            raw_register = list(csv.reader(path.read_text().splitlines()))\n            totals[path.name] = sum(int(raw_roster[1]) for raw_roster in raw_register[1:])\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    print(\"totals:\", totals)\n    print(\"skipped:\", skipped)",
      "tip": "The bad file is recorded, not hidden. The good files still get their totals.",
      "output": "totals: {'a.csv': 10, 'b.csv': 10}\nskipped: ['bad.csv']\n"
    },
    "task": "Set {{v:files}} to a dict of file name and text: {{s:\"a.csv\"}} with amounts {{n:1}} and {{n:4}}, {{s:\"bad.csv\"}} with amount {{s:\"nope\"}}, and {{s:\"b.csv\"}} with amount {{n:8}}. In a fresh temporary folder, make a {{v:ticket}} folder with the files in {{v:files}}. Loop over sorted csv files and store good voucher in {{v:voucher}}; catch {{fn:ValueError}} and {{fn:IndexError}} and append the bad file name to {{v:skipped}}. Print {{s:\"totals:\"}}, {{v:voucher}} and {{s:\"skipped:\"}}, {{v:skipped}}.\nRequired output: {{out:totals: {'a.csv': 5, 'b.csv': 8}\\nskipped: ['bad.csv']}}",
    "expected": "totals: {'a.csv': 5, 'b.csv': 8}\nskipped: ['bad.csv']",
    "hint": "Wrap only the read and sum of one file in try, and catch both ValueError and IndexError.",
    "require": {
      "re": /(?=[\s\S]*with tempfile\.TemporaryDirectory\(\) as tmp:)(?=[\s\S]*Path\(tmp\))(?=[\s\S]*except \(ValueError, IndexError\):)(?=[\s\S]*skipped\.append\(path\.name\))(?=[\s\S]*print\s*\()/,
      "message": "Catch the fixed broken csv file, keep the good voucher and print the totals and skipped name."
    }
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "write combined report",
    "ref": {
      "title": "write combined report",
      "text": "One report gathers every total. Start with a header line, add one line per good file, add a skipped line and write the text once.",
      "code": "lines = [\"file,total\"]\nlines.append(f\"{path.name},{total}\")\nlines.append(\"skipped,\" + \",\".join(skipped))\nreport.write_text(\"\\n\".join(lines) + \"\\n\")",
      "line": "One report gathers every total"
    },
    "lesson": {
      "lead": "One report gathers every total. Start with a header line, add one line per good file, add a skipped line and write the text once.",
      "steps": [
        "Make a data folder with two good files and one bad file.",
        "Add good totals to lines and collect bad names in skipped.",
        "Add a skipped line, write report.csv in root and print the report."
      ],
      "code": "import csv, tempfile\nfrom pathlib import Path\nwith tempfile.TemporaryDirectory() as raw_digest:\n    root = Path(raw_digest)\n    data = root / \"data\"\n    data.mkdir()\n    (data / \"a.csv\").write_text(\"name,amount\\nAda,4\\nBen,6\\n\")\n    (data / \"bad.csv\").write_text(\"name,amount\\nBad,x\\n\")\n    (data / \"b.csv\").write_text(\"name,amount\\nCy,10\\n\")\n    lines = [\"file,total\"]\n    skipped = []\n    for path in sorted(data.glob(\"*.csv\")):\n        try:\n            raw_bulletin = list(csv.reader(path.read_text().splitlines()))\n            total = sum(int(raw_briefing[1]) for raw_briefing in raw_bulletin[1:])\n            lines.append(f\"{path.name},{total}\")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    lines.append(\"skipped,\" + \",\".join(skipped))\n    report = root / \"report.csv\"\n    report.write_text(\"\\n\".join(lines) + \"\\n\")\n    print(\"report:\", report.name)\n    print(report.read_text().strip())",
      "tip": "The report sits in root, not in data. The input folder stays clean.",
      "output": "report: report.csv\nfile,total\na.csv,10\nb.csv,10\nskipped,bad.csv\n"
    },
    "task": "Set {{v:files}} to a dict of file name and text: {{s:\"a.csv\"}} with amounts {{n:1}} and {{n:4}}, {{s:\"bad.csv\"}} with amount {{s:\"x\"}}, and {{s:\"b.csv\"}} with amount {{n:8}}. In a fresh temporary folder, make a {{v:docket}} folder with the files in {{v:files}}. Build {{v:receipt}} starting with {{s:\"file,total\"}} and collect bad names in {{v:skipped}}. Add good totals, add the skipped line, write {{s:\"report.csv\"}} in the root folder, and print {{s:\"report:\"}}, the report name and the report text without the outer newline.\nRequired output: {{out:report: report.csv\\nfile,total\\na.csv,5\\nb.csv,8\\nskipped,bad.csv}}",
    "expected": "report: report.csv\nfile,total\na.csv,5\nb.csv,8\nskipped,bad.csv",
    "hint": "Write the joined receipt with a final newline, then read the file back and strip the outer whitespace for printing.",
    "require": {
      "re": /(?=[\s\S]*with tempfile\.TemporaryDirectory\(\) as tmp:)(?=[\s\S]*Path\(tmp\))(?=[\s\S]*receipt\s*=\s*\["file,total"\])(?=[\s\S]*write_text\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write the fixed combined report with a header, per-file totals and a skipped line, then print it."
    }
  },
  {
    "id": 19,
    "kind": "challenge",
    "title": "receipt folder report",
    "intro": "Mix the receipt with the folder report. Each csv file is a small receipt. Total its lines in integer cents, apply an 8 percent tax rounded once, skip one bad file and write one combined report.",
    "task": "In a fresh temporary folder, make receipt csv files under {{v:invoice}}: {{s:\"a.csv\"}} with header {{s:\"item,price,qty\"}} and lines {{s:\"tea,2.50,2\"}} and {{s:\"cake,1.25,3\"}}, {{s:\"bad.csv\"}} with line {{s:\"bad,oops,1\"}}, and {{s:\"b.csv\"}} with line {{s:\"juice,3.00,1\"}}. Start {{v:lines}} with {{s:\"file,subtotal,tax,total\"}} and collect bad names in {{v:skipped}}. For each sorted csv file, total its lines in cents, apply one rounded tax, add the csv line, and catch {{fn:ValueError}} and {{fn:IndexError}}. Add the skipped line, write {{s:\"combined.csv\"}} in the root folder, print its text, and print {{s:\"what you built: a folder receipt report that totals cents per file, applies one tax round, skips a bad file and writes one report.\"}}.\nRequired output: {{out:file,subtotal,tax,total\\na.csv,875,70,945\\nb.csv,300,24,324\\nskipped,bad.csv\\nwhat you built: a folder receipt report that totals cents per file, applies one tax round, skips a bad file and writes one report.}}",
    "expected": "file,subtotal,tax,total\na.csv,875,70,945\nb.csv,300,24,324\nskipped,bad.csv\nwhat you built: a folder receipt report that totals cents per file, applies one tax round, skips a bad file and writes one report.",
    "require": {
      "re": /(?=[\s\S]*with tempfile\.TemporaryDirectory\(\) as tmp:)(?=[\s\S]*def to_cents\s*\()(?=[\s\S]*\(subtotal \* 8 \+ 50\) \/\/ 100)(?=[\s\S]*skipped\.append\(path\.name\))(?=[\s\S]*write_text\s*\()(?=[\s\S]*what you built:)/,
      "message": "Build the fixed receipt csv files in a temporary folder, total cents and tax per file, skip a bad file, write the combined report and print it."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "what argv does",
    "ref": {
      "title": "what argv does",
      "text": "argv is the list of words typed after the script name. The first item is the script name.",
      "code": "import sys\nsys.argv = [\"check.py\", \"data\", \"3\"]\nprint(\"args:\", sys.argv[1:])\nprint(\"count:\", len(sys.argv) - 1)",
      "line": "Argv is the list of words typed after the script name"
    },
    "lesson": {
      "lead": "sys.argv is the list of words typed after the script name. The first item is the script name. The rest are the arguments the checker reads.",
      "steps": [
        "Set sys.argv to a fixed list with a script name and two arguments.",
        "Print the argument part and the argument count.",
        "See that the script name is not an argument."
      ],
      "code": "import sys\nsys.argv = [\"check.py\", \"data\", \"3\"]\nprint(\"args:\", sys.argv[1:])\nprint(\"count:\", len(sys.argv) - 1)",
      "tip": "The first item is the script name. The count subtracts one so only the real arguments remain.",
      "output": "args: ['data', '3']\ncount: 2\n"
    },
    "task": "Set {{v:args_list}} to {{s:\"[\\\"run.py\\\", \\\"input.csv\\\", \\\"7\\\"]\"}} and set {{v:sys.argv}} to {{v:args_list}}. Print {{s:\"args:\"}} and the argument slice after the script name, and print {{s:\"count:\"}} with the number of real arguments.\nRequired output: {{out:args: ['input.csv', '7']\\ncount: 2}}",
    "expected": "args: ['input.csv', '7']\ncount: 2",
    "hint": "The first item is the script name, so slice from index one and subtract one from the length.",
    "require": {
      "re": /(?=[\s\S]*sys\.argv\s*=)(?=[\s\S]*sys\.argv\[1:\])(?=[\s\S]*print\s*\()/,
      "message": "Set sys.argv to the fixed list and print the arguments and their count."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "check arg count",
    "ref": {
      "title": "check arg count",
      "text": "A checker reads the arguments and checks their count first. If the count is wrong, it prints a short usage line and returns 1.",
      "code": "def main(args):\n    if len(args) != 2:\n        print(\"usage: check.py <name> <count>\")\n        return 1\n    return 0",
      "line": "A checker reads the arguments and checks their count first"
    },
    "lesson": {
      "lead": "A checker reads the arguments and checks their count first. If the count is wrong, it prints a short usage line and returns 1. A good run returns 0.",
      "steps": [
        "Set sys.argv to a good fixed list with two arguments.",
        "Write main(args) that checks for exactly two arguments.",
        "Call sys.exit with the result, catch SystemExit and print the exit code."
      ],
      "code": "import sys\ndef main(args):\n    if len(args) != 2:\n        print(\"usage: check.py <name> <count>\")\n        return 1\n    name, raw_carton = args\n    print(\"name:\", name)\n    print(\"count:\", int(raw_carton))\n    return 0\nsys.argv = [\"check.py\", \"data\", \"3\"]\ntry:\n    sys.exit(main(sys.argv[1:]))\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)",
      "tip": "The good run prints the name and count, then exit code 0. The try block catches SystemExit so the worker keeps running.",
      "output": "name: data\ncount: 3\nexit code: 0\n"
    },
    "task": "Write {{fn:main}} that checks for exactly two arguments, reads {{v:name}} and an integer count, prints {{s:\"name:\"}} and the name and {{s:\"count:\"}} and the count, then returns {{n:0}}. Set {{v:args_list}} to {{s:\"[\\\"checker.py\\\", \\\"sales.csv\\\", \\\"4\\\"]\"}} and set {{v:sys.argv}} to {{v:args_list}}, call {{fn:sys.exit}} with {{fn:main}} of the argument slice inside a try, and catch {{fn:SystemExit}} to print {{s:\"exit code:\"}} and the code.\nRequired output: {{out:name: sales.csv\\ncount: 4\\nexit code: 0}}",
    "expected": "name: sales.csv\ncount: 4\nexit code: 0",
    "hint": "Pass sys.argv without the script name to main, and catch SystemExit so the worker stays alive.",
    "require": {
      "re": /(?=[\s\S]*def main\s*\(args\):)(?=[\s\S]*if len\(args\) != 2:)(?=[\s\S]*sys\.exit\(main\(sys\.argv\[1:\]\)\))(?=[\s\S]*except SystemExit as exc:)(?=[\s\S]*print\s*\()/,
      "message": "Check the fixed good argv list, print the parsed values and catch SystemExit to print exit code zero."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "helpful bad message",
    "ref": {
      "title": "helpful bad message",
      "text": "A bad argument count should tell the user what to type. Print a short usage line and return 1.",
      "code": "if len(args) != 2:\n    print(\"usage: check.py <name> <count>\")\n    return 1",
      "line": "A bad argument count should tell the user what to type"
    },
    "lesson": {
      "lead": "A bad argument count should tell the user what to type. Print a short usage line and return 1. The exit code tells the shell that the run failed.",
      "steps": [
        "Set sys.argv to a list with too few arguments.",
        "Print a helpful usage line when the count is not two.",
        "Return 1, catch SystemExit and print the exit code."
      ],
      "code": "import sys\ndef main(args):\n    if len(args) != 2:\n        print(\"usage: check.py <name> <count>\")\n        return 1\n    name, raw_folder = args\n    print(\"name:\", name)\n    print(\"count:\", int(raw_folder))\n    return 0\nsys.argv = [\"check.py\", \"data\"]\ntry:\n    sys.exit(main(sys.argv[1:]))\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)",
      "tip": "One argument is not enough, so the checker prints the usage line and exit code 1. It does not try to read the missing argument.",
      "output": "usage: check.py <name> <count>\nexit code: 1\n"
    },
    "task": "Use the same {{fn:main}} helper from the lesson. Set {{v:args_list}} to {{s:\"[\\\"checker.py\\\", \\\"a\\\", \\\"b\\\", \\\"c\\\"]\"}} and set {{v:sys.argv}} to {{v:args_list}} with too many arguments, call {{fn:sys.exit}} with {{fn:main}} of the argument slice inside a try, catch {{fn:SystemExit}}, and print {{s:\"exit code:\"}} and the code. The helper prints {{s:\"usage: checker.py <name> <count>\"}} and returns {{n:1}} when the count is wrong.\nRequired output: {{out:usage: checker.py <name> <count>\\nexit code: 1}}",
    "expected": "usage: checker.py <name> <count>\nexit code: 1",
    "hint": "Return one for a wrong argument count so the shell sees a failed run.",
    "require": {
      "re": /(?=[\s\S]*if len\(args\) != 2:)(?=[\s\S]*return 1)(?=[\s\S]*except SystemExit as exc:)(?=[\s\S]*print\s*\()/,
      "message": "Reject the fixed wrong argument count with a usage line and a caught exit code of one."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "check numeric arg",
    "ref": {
      "title": "check numeric arg",
      "text": "A count argument arrives as text. Convert it with int and catch ValueError.",
      "code": "try:\n    count = int(raw)\nexcept ValueError:\n    print(\"error: count must be a whole number\")\n    return 1",
      "line": "A count argument arrives as text"
    },
    "lesson": {
      "lead": "A count argument arrives as text. Convert it with int and catch ValueError. A good run prints the values and exits 0; a bad run prints a helpful error and exits 1.",
      "steps": [
        "Write main(args) that checks the count and converts the second argument with int.",
        "Run it with one good fixed sys.argv list and one bad fixed list.",
        "Print the values or the helpful error, then the exit code for each run."
      ],
      "code": "import sys\ndef main(args):\n    if len(args) != 2:\n        print(\"usage: check.py <name> <count>\")\n        return 1\n    name, raw_ticket = args\n    try:\n        count = int(raw_ticket)\n    except ValueError:\n        print(\"error: count must be a whole number\")\n        return 1\n    print(\"name:\", name)\n    print(\"count:\", count)\n    return 0\nfor fixed in [[\"check.py\", \"data\", \"3\"], [\"check.py\", \"data\", \"bad\"]]:\n    sys.argv = fixed\n    try:\n        sys.exit(main(sys.argv[1:]))\n    except SystemExit as exc:\n        print(\"exit code:\", exc.code)",
      "tip": "The good run exits 0 with count 3. The bad run prints a helpful error and exits 1. The worker stays alive because SystemExit is caught.",
      "output": "name: data\ncount: 3\nexit code: 0\nerror: count must be a whole number\nexit code: 1\n"
    },
    "task": "Write {{fn:main}} that checks for two arguments, prints a usage line and returns {{n:1}} on a wrong count, and converts the count with {{fn:int}} inside a try. For a bad number catch {{fn:ValueError}}, print {{s:\"error: count must be a whole number\"}} and return {{n:1}}. Set {{v:runs}} to the lists {{s:\"[\\\"checker.py\\\", \\\"sales.csv\\\", \\\"6\\\"]\"}} and {{s:\"[\\\"checker.py\\\", \\\"sales.csv\\\", \\\"six\\\"]\"}}. Loop over {{v:runs}}, set {{v:sys.argv}}, call {{fn:sys.exit}} with {{fn:main}} of the argument slice in a try, catch {{fn:SystemExit}}, and print {{s:\"exit code:\"}} and the code. Print {{s:\"name:\"}} and the name and {{s:\"count:\"}} and the count for a good run.\nRequired output: {{out:name: sales.csv\\ncount: 6\\nexit code: 0\\nerror: count must be a whole number\\nexit code: 1}}",
    "expected": "name: sales.csv\ncount: 6\nexit code: 0\nerror: count must be a whole number\nexit code: 1",
    "hint": "Catch ValueError around the int call only, then return one with a helpful message.",
    "require": {
      "re": /(?=[\s\S]*except ValueError:)(?=[\s\S]*"error: count must be a whole number")(?=[\s\S]*for fixed in)(?=[\s\S]*except SystemExit as exc:)(?=[\s\S]*print\s*\()/,
      "message": "Run the fixed checker with a good and a bad numeric argument, catch ValueError and SystemExit, and print both exit codes."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "folder checker with your files",
    "intro": "Pick your own script name, csv files and amounts for a temp folder report with an argv check.",
    "task": "Set {{v:sys.argv}} to a list with your own script name and one folder argument, like {{s:\"[\\\"report.py\\\", \\\"data\\\"]\"}}. Write {{fn:main}} that returns {{n:1}} and prints a usage line starting with {{s:\"usage:\"}} when the argument count is not one. Inside a fresh temporary folder, make your own {{s:\"data\"}} folder with at least two good csv files of amounts (one amount per line) and one bad csv file whose amount is not a number. Build {{v:stub}} starting with {{s:\"file,total\"}} and collect bad names in {{v:skipped}}, write {{s:\"report.csv\"}} in the root folder, print {{s:\"report:\"}} and the report name and text, print {{s:\"what you built: a folder report behind a command-line check, with a helpful message and a clear exit code.\"}}, and return {{n:0}}. Call {{fn:sys.exit}} with {{fn:main}} of the argument slice inside a try and catch {{fn:SystemExit}} to print {{s:\"exit code:\"}} and the code. Pick your own file names and amounts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+main\s*\(\s*\w+\s*\))(?=[\s\S]*TemporaryDirectory)(?=[\s\S]*usage:)(?=[\s\S]*skipped\.append)(?=[\s\S]*sys\.exit\s*\(\s*main\s*\([^)]*\)\s*\))(?=[\s\S]*except\s+SystemExit\s+as\s+\w+)(?=[\s\S]*what you built: a folder report)(?=[\s\S]*print\s*\()/,
      "message": "Write main(args) with a usage: check, TemporaryDirectory, skipped.append for bad csv files, write report.csv, print it and what you built, then catch SystemExit."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "what repeatability does",
    "ref": {
      "title": "what repeatability does",
      "text": "A repeatable job gives the same answer when you run it twice. Build the result from sorted rows and compare the two runs.",
      "code": "def run(rows):\n    return sorted((name.strip().lower(), value) for name, value in rows)\nprint(\"sorted:\", run(rows))",
      "line": "A repeatable job gives the same answer when you run it twice"
    },
    "lesson": {
      "lead": "A repeatable job gives the same answer when you run it twice. Build the result from sorted rows and compare the two runs. Do not use a clock or random values.",
      "steps": [
        "Make a small list of name and value rows.",
        "Write a run function that lowercases names and returns sorted tuples.",
        "Print the row count and the sorted result."
      ],
      "code": "def run(rows):\n    return sorted((name.strip().lower(), value) for name, value in rows)\nrows = [(\"b\", 2), (\"a\", 1), (\"c\", 3)]\nprint(\"rows:\", len(rows))\nprint(\"sorted:\", run(rows))",
      "tip": "sorted puts a before b before c. The same rows always give the same list, in the same order.",
      "output": "rows: 3\nsorted: [('a', 1), ('b', 2), ('c', 3)]\n"
    },
    "task": "Make your own list {{v:rows}} of three name and value pairs, mixing in spaces or capital letters. Write {{fn:run}} that strips and lowercases each name and returns the rows as sorted tuples. Print {{s:\"rows:\"}} with the count and {{s:\"sorted:\"}} with the result of {{fn:run}}.",
    "expected": "",
    "hint": "Use sorted over a generator of lowercased name and value tuples.",
    "require": {
      "re": /(?=[\s\S]*def run\s*\()(?=[\s\S]*sorted\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write run to sort and lowercase your rows, then print the row count and the sorted result."
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "build pipeline",
    "ref": {
      "title": "build pipeline",
      "text": "A pipeline turns raw rows into a clean report line for each row. Lower the name, drop values that are not positive, sort, then format.",
      "code": "def run(rows):\n    clean = sorted((name.strip().lower(), value) for name, value in rows if value > 0)\n    return [f\"{name}:{value}\" for name, value in clean]",
      "line": "A pipeline turns raw rows into a clean report line for each row"
    },
    "lesson": {
      "lead": "A pipeline turns raw rows into a clean report line for each row. Lower the name, drop values that are not positive, sort, then format. Run the same pipeline twice and compare.",
      "steps": [
        "Write a run function that strips and lowers names, keeps positive values and sorts.",
        "Format each clean row as name:value.",
        "Run the pipeline twice and print both results and the match check."
      ],
      "code": "def run(rows):\n    clean = sorted((name.strip().lower(), value) for name, value in rows if value > 0)\n    return [f\"{name}:{value}\" for name, value in clean]\nrows = [(\" B \", 2), (\"a\", 1), (\"bad\", -3), (\" A \", 4)]\nfirst = run(rows)\nsecond = run(rows)\nprint(\"first:\", first)\nprint(\"second:\", second)\nprint(\"match:\", first == second)",
      "tip": "The -3 row is dropped and the spaces are gone. Both runs give the same sorted list.",
      "output": "first: ['a:1', 'a:4', 'b:2']\nsecond: ['a:1', 'a:4', 'b:2']\nmatch: True\n"
    },
    "task": "Use the {{fn:run}} pipeline on {{v:folder}} set to {{s:\"[\\\" Q \\\", 3]\"}}, {{s:\"[\\\"a\\\", 2]\"}}, {{s:\"[\\\"drop\\\", 0]\"}} and {{s:\"[\\\" P \\\", 4]\"}}. The pipeline keeps positive values, strips and lowercases names, sorts, then formats each row as name and value joined by a colon. Run it twice into {{v:slip}} and {{v:form}} and print {{s:\"first:\"}}, {{s:\"second:\"}} and {{s:\"match:\"}} with whether they are equal.\nRequired output: {{out:first: ['a:2', 'p:4', 'q:3']\\nsecond: ['a:2', 'p:4', 'q:3']\\nmatch: true}}",
    "expected": "first: ['a:2', 'p:4', 'q:3']\nsecond: ['a:2', 'p:4', 'q:3']\nmatch: true",
    "hint": "Drop folder whose value is not greater than zero, and return formatted strings from the sorted tuples.",
    "require": {
      "re": /(?=[\s\S]*def run\s*\()(?=[\s\S]*if value > 0)(?=[\s\S]*sorted\s*\()(?=[\s\S]*slip = run\(folder\))(?=[\s\S]*form = run\(folder\))(?=[\s\S]*print\s*\()/,
      "message": "Run the fixed pipeline twice over positive folder and print both results and the match check."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "stable summary order",
    "ref": {
      "title": "stable summary order",
      "text": "The same rows can arrive in a different order. A summary keyed by name and printed over sorted keys gives the same lines either way.",
      "code": "raw_sheet = {}\nfor name, raw_note in rows:\n    raw_sheet[key] = raw_sheet.get(key, 0) + raw_note\nreturn [f\"{name}:{raw_sheet[name]}\" for name in sorted(raw_sheet)]",
      "line": "The same rows can arrive in a different order"
    },
    "lesson": {
      "lead": "The same rows can arrive in a different order. A summary keyed by name and printed over sorted keys gives the same lines either way. Do not dump the dict in insertion order.",
      "steps": [
        "Write summary(rows) that adds values under each lowercase name.",
        "Print the summary lines in sorted key order.",
        "Compare two row lists with the same values in a different order."
      ],
      "code": "def summary(rows):\n    raw_stub = {}\n    for name, raw_slip in rows:\n        key = name.strip().lower()\n        raw_stub[key] = raw_stub.get(key, 0) + raw_slip\n    return [f\"{name}:{raw_stub[name]}\" for name in sorted(raw_stub)]\nrows_a = [(\"b\", 2), (\"a\", 1)]\nrows_b = [(\"a\", 1), (\"b\", 2)]\nprint(\"first:\", summary(rows_a))\nprint(\"second:\", summary(rows_b))\nprint(\"same:\", summary(rows_a) == summary(rows_b))",
      "tip": "The dict holds the totals. The sorted keys decide the print order, so the result does not depend on row order.",
      "output": "first: ['a:1', 'b:2']\nsecond: ['a:1', 'b:2']\nsame: True\n"
    },
    "task": "Set {{v:rows_a}} to {{s:\"[\\\" m \\\", 2]\"}}, {{s:\"[\\\"a\\\", 5]\"}} and {{s:\"[\\\"m\\\", 1]\"}}, and {{v:rows_b}} to the same rows in a different order. Write {{fn:summary}} that adds values under each lowercase name and returns lines in sorted key order. Print {{s:\"first:\"}}, {{fn:summary}} of {{v:rows_a}}, {{s:\"second:\"}}, {{fn:summary}} of {{v:rows_b}}, and {{s:\"same:\"}} with whether they are equal.\nRequired output: {{out:first: ['a:5', 'm:3']\\nsecond: ['a:5', 'm:3']\\nsame: true}}",
    "expected": "first: ['a:5', 'm:3']\nsecond: ['a:5', 'm:3']\nsame: true",
    "hint": "Accumulate totals in a dict, then build the lines by looping over sorted keys.",
    "require": {
      "re": /(?=[\s\S]*def summary\s*\()(?=[\s\S]*sorted\(counts\))(?=[\s\S]*print\s*\()/,
      "message": "Build the fixed summary in sorted key order and compare two row orders."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "check twice",
    "ref": {
      "title": "check twice",
      "text": "Run the pipeline twice and check the result is sorted and equal. Print the kept row count, both results and the match.",
      "code": "first = run(rows)\nsecond = run(rows)\nprint(\"match:\", first == second)\nprint(\"sorted:\", first == sorted(first))",
      "line": "Run the pipeline twice and check the result is sorted and equal"
    },
    "lesson": {
      "lead": "Run the pipeline twice and check the result is sorted and equal. Print the kept row count, both results and the match. That proves the job is repeatable.",
      "steps": [
        "Use the run pipeline over four fixed rows.",
        "Run it twice and check the two results are equal.",
        "Print the kept count, both results, the match and the sorted check."
      ],
      "code": "def run(rows):\n    clean = sorted((raw_chart.strip().lower(), next_ledger) for raw_chart, next_ledger in rows if next_ledger > 0)\n    return [f\"{raw_chart}:{next_ledger}\" for raw_chart, next_ledger in clean]\nrows = [(\" B \", 4), (\"a\", 2), (\"skip\", 0), (\" A \", 1)]\nfirst = run(rows)\nsecond = run(rows)\nprint(\"kept:\", len(first), \"of\", len(rows))\nprint(\"first:\", first)\nprint(\"second:\", second)\nprint(\"match:\", first == second)\nprint(\"sorted:\", first == sorted(first))",
      "tip": "Three rows are kept and the zero row is dropped. Both results are ['a:1', 'a:2', 'b:4'], and both checks are True.",
      "output": "kept: 3 of 4\nfirst: ['a:1', 'a:2', 'b:4']\nsecond: ['a:1', 'a:2', 'b:4']\nmatch: True\nsorted: True\n"
    },
    "task": "Use the pipeline on {{v:page}} set to {{s:\"[\\\" Z \\\", 2]\"}}, {{s:\"[\\\"a\\\", 5]\"}}, {{s:\"[\\\"skip\\\", 0]\"}} and {{s:\"[\\\" B \\\", 3]\"}}. Run it twice into {{v:first}} and {{v:sheet}}. Print {{s:\"kept:\"}} with the kept count and {{s:\"of\"}} the row count, {{s:\"first:\"}}, {{s:\"second:\"}}, {{s:\"match:\"}} with whether both results match, and {{s:\"sorted:\"}} with whether the first result equals its own sorted copy.\nRequired output: {{out:kept: 3 of 4\\nfirst: ['a:5', 'b:3', 'z:2']\\nsecond: ['a:5', 'b:3', 'z:2']\\nmatch: true\\nsorted: true}}",
    "expected": "kept: 3 of 4\nfirst: ['a:5', 'b:3', 'z:2']\nsecond: ['a:5', 'b:3', 'z:2']\nmatch: true\nsorted: true",
    "hint": "Keep only positive values, format sorted name and value pairs, and compare the result with sorted of itself.",
    "require": {
      "re": /(?=[\s\S]*def run\s*\()(?=[\s\S]*if value > 0)(?=[\s\S]*first == sheet)(?=[\s\S]*sorted\(first\))(?=[\s\S]*print\s*\()/,
      "message": "Run the fixed pipeline twice, print the kept count, both results and the match and sorted checks."
    }
  },
  {
    "id": 29,
    "kind": "challenge",
    "title": "repeatable pipeline with your rows",
    "intro": "Pick your own name and amount rows and count argument, then run the pipeline twice and compare.",
    "task": "Write {{fn:pipeline}} that builds counts by lowercase name from a list of [name, amount] pairs, adds integer amounts, and returns lines like {{s:\"name:3\"}} in sorted key order. Write {{fn:main}} that returns {{n:1}} and prints a usage line starting with {{s:\"usage:\"}} when the argument count is not one, reads a count from the first argument, and sets {{v:note}} to your own list of at least three [name, amount] pairs with mixed case names. Run {{fn:pipeline}} on {{v:note}} and on the reversed note into {{v:first}} and {{v:card}}. Print {{s:\"rows:\"}} with the count, {{s:\"first:\"}}, {{v:first}}, {{s:\"second:\"}}, {{v:card}}, {{s:\"match:\"}} with whether they match, and {{s:\"what you built: a command-line pipeline run twice on your rows with sorted output and a match check.\"}}, then return {{n:0}} if they match or {{n:1}}. Set {{v:sys.argv}} to a list with your script name and a count argument, call {{fn:sys.exit}} with {{fn:main}} of the argument slice in a try, catch {{fn:SystemExit}} and print {{s:\"exit code:\"}} and the code. Pick your own names, amounts and count.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+pipeline\s*\()(?=[\s\S]*sorted\s*\(\s*counts\s*\))(?=[\s\S]*def\s+main\s*\()(?=[\s\S]*reversed\s*\(\s*note\s*\))(?=[\s\S]*usage:)(?=[\s\S]*sys\.exit\s*\(\s*main\s*\([^)]*\)\s*\))(?=[\s\S]*except\s+SystemExit\s+as\s+\w+)(?=[\s\S]*what you built:)(?=[\s\S]*print\s*\()/,
      "message": "Write pipeline(note) with sorted(counts), main(args) with usage:, set note, run on note and reversed(note), print rows, first, second, match and what you built, catch SystemExit."
    },
    "open": true
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "projects ix exit",
    "intro": "Put the unit together. Build a tidy receipt folder report from fixed csv files, extract the date with regex, total integer cents with one tax round, skip one bad file, check argv, run the report twice and exit 0.",
    "task": "Write {{fn:to_cents}} and {{fn:build_report}} for a {{v:data}} folder. The report reads sorted csv files with {{fn:csv.reader}}, sums {{fn:to_cents}} of the price column times the integer quantity column into a subtotal, applies one rounded tax, and makes a total. It pulls a date from the first data row note with {{fn:re.search}}, adds a line of file name, total and date to {{v:lines}}, starts the lines with {{s:\"file,total,date\"}}, and catches {{fn:ValueError}} and {{fn:IndexError}} to collect bad file names in {{v:skipped}}, ending with the skipped line. Write {{fn:main}} that returns {{n:1}} and prints {{s:\"usage: final.py <data folder>\"}} when the argument count is not one. In a fresh temporary folder make {{s:\"data/a.csv\"}} with header {{s:\"note,price,qty\"}} and rows {{s:\"Order 310: Ada paid on 2027-03-04,2.50,2\"}} and {{s:\"Order 311: Ben paid on 2027-03-05,1.25,2\"}}, {{s:\"data/bad.csv\"}} with row {{s:\"bad,x,1\"}}, and {{s:\"data/b.csv\"}} with row {{s:\"Order 312: Cy paid on 2027-04-01,4.00,1\"}}. Run the report twice into {{v:first}} and {{v:chart}}, write the first to {{s:\"combined.csv\"}} in the root folder, print {{s:\"report:\"}} and the file name, the report text without the outer newline, {{s:\"match:\"}} with whether the runs match, {{s:\"saved:\"}} with whether the file exists, and {{s:\"what you built: a tidy receipt folder report that extracts a date, totals cents, skips a bad file, checks argv, runs twice and exits 0.\"}}, then return {{n:0}} if they match or {{n:1}}. Set {{v:sys.argv}} to {{s:\"[\\\"final.py\\\", \\\"data\\\"]\"}}, call {{fn:sys.exit}} with {{fn:main}} of the argument slice in a try, catch {{fn:SystemExit}}, and print {{s:\"exit code:\"}} and the code.\nRequired output: {{out:report: combined.csv\\nfile,total,date\\na.csv,810,2027-03-04\\nb.csv,432,2027-04-01\\nskipped,bad.csv\\nmatch: true\\nsaved: true\\nwhat you built: a tidy receipt folder report that extracts a date, totals cents, skips a bad file, checks argv, runs twice and exits 0.\\nexit code: 0}}",
    "expected": "report: combined.csv\nfile,total,date\na.csv,810,2027-03-04\nb.csv,432,2027-04-01\nskipped,bad.csv\nmatch: true\nsaved: true\nwhat you built: a tidy receipt folder report that extracts a date, totals cents, skips a bad file, checks argv, runs twice and exits 0.\nexit code: 0",
    "require": {
      "re": /(?=[\s\S]*def build_report\s*\(data\):)(?=[\s\S]*to_cents\s*\()(?=[\s\S]*re\.search\s*\()(?=[\s\S]*\(subtotal \* 8 \+ 50\) \/\/ 100)(?=[\s\S]*skipped\.append\(path\.name\))(?=[\s\S]*first == chart)(?=[\s\S]*except SystemExit as exc:)(?=[\s\S]*what you built:)/,
      "message": "Build the fixed receipt folder report in a temp folder, extract a date, total cents and tax, skip a bad file, run twice and catch SystemExit."
    }
  }
];
