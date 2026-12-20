export const DATA_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "lines into records",
    "ref": {
      "title": "lines into records",
      "text": "Each line of text is one row. Loop over the lines and split each one into fields.",
      "code": "for line in lines:\n    name, size = line.split(\",\")",
      "line": "Each line of text is one row"
    },
    "lesson": {
      "lead": "A list of text lines is the usual shape of data. One line holds one record.",
      "steps": [
        "Loop over the lines.",
        "Split each line on the comma: line.split(\",\")",
        "Take the two fields into two names."
      ],
      "code": "lines = [\"leek,3\", \"fennel,5\", \"bake,4\"]\nprint(f\"{'dish':<7}{'size':>4}\")\nfor line in lines:\n    name, size = line.split(\",\")\n    print(f\"{name:<7}{size:>4}\")",
      "output": "dish   size\nleek      3\nfennel     5\nbake      4",
      "tip": "The split gives a list of two pieces. Two names on the left take them."
    },
    "task": "Loop over the lines in {{v:lines}}: {{s:\"leek,3\"}}, {{s:\"fennel,5\"}} and {{s:\"bake,2\"}}. Split each line on the comma with {{fn:split}} and print the name and size with a space between them. Exact output: {{out:leek 3\\nfennel 5\\nbake 2}}.",
    "expected": "leek 3\nfennel 5\nbake 2",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*\bfor\b[\s\S]*\bin\s+lines)(?=[\s\S]*\.split\s*\(\s*["'],["']\s*\))/,
      "message": "Split each line on the comma with line.split(\",\")."
    },
    "hint": "Use name, size = line.split(\",\") inside the loop, then print(name, size)."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "fields with spaces",
    "ref": {
      "title": "strip each field",
      "text": "Data often has stray spaces. Split first, then strip each field you will use.",
      "code": "voucher, roster = line.split(\",\")\nvoucher = voucher.strip()",
      "line": "Data often has stray spaces"
    },
    "lesson": {
      "lead": "A file often has a space after each comma. Strip each field before you use it.",
      "steps": [
        "Split first.",
        "Then strip each field you will use.",
        "A number with a space breaks int() later."
      ],
      "code": "journal = [\"beet, 3\", \"cabbage, 5\"]\nprint(f\"{'dish':<7}{'size':>4}\")\nfor line in journal:\n    docket, folio = line.split(\",\")\n    print(f\"{docket.strip():<7}{folio.strip():>4}\")",
      "output": "dish   size\nbeet      3\ncabbage     5",
      "tip": "strip() removes spaces at both ends. It does not touch the middle."
    },
    "task": "Set {{v:line}} to {{s:\"bake, 7\"}}. Split {{v:line}} on the comma, remove the spaces from both fields with {{fn:strip}}, and print the fields with a space between them. Exact output: {{out:bake 7}}.",
    "expected": "bake 7",
    "require": {
      "re": /(?=[\s\S]*\bline\s*=\s*["'])(?=[\s\S]*\.split\s*\(\s*["'],["']\s*\))(?=[\s\S]*\.strip\s*\(\s*\)[\s\S]*\.strip\s*\(\s*\))/,
      "message": "Use strip() on both fields."
    },
    "hint": "Use name, size = line.split(\",\"), then print(name.strip(), size.strip())."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "skip the header",
    "ref": {
      "title": "skip the header",
      "text": "The first line is often the column names. Start the loop after it.",
      "code": "for line in lines[1:]:",
      "line": "The first line is often the column names"
    },
    "lesson": {
      "lead": "The first line of data is often the column names. Skip it with a slice.",
      "steps": [
        "lines[1:] is the list without its first line.",
        "Loop over that.",
        "The header is a label, not a record."
      ],
      "code": "lines = [\"name,size\", \"turnip,3\", \"pumpkin,5\", \"bake,4\"]\nprint(f\"{'dish':<7}{'size':>4}\")\nfor line in lines[1:]:\n    name, size = line.split(\",\")\n    print(f\"{name:<7}{size:>4}\")",
      "output": "dish   size\nturnip      3\npumpkin     5\nbake      4",
      "tip": "A slice gives a new list. The old list is not changed."
    },
    "task": "Set {{v:lines}} to {{s:\"name,size\"}}, {{s:\"turnip,3\"}} and {{s:\"bake,4\"}}. Skip the header with a slice and print the remaining lines. Exact output: {{out:turnip,3\\nbake,4}}.",
    "expected": "turnip,3\nbake,4",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*\blines\s*\[\s*1\s*:\s*\])/,
      "message": "Use lines[1:] to skip the header."
    },
    "hint": "Loop over lines[1:] and print each line."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "skip empty lines",
    "ref": {
      "title": "skip empty lines",
      "text": "A blank line has no fields. Test it and continue.",
      "code": "if not line.strip():\n    continue",
      "line": "A blank line has no fields"
    },
    "lesson": {
      "lead": "Data often has blank lines at the end. Skip them before you split.",
      "steps": [
        "line.strip() is empty for a blank line.",
        "Test it with not.",
        "continue jumps to the next line."
      ],
      "code": "lines = [\"carrot,3\", \"\", \"shallot,5\", \"  \", \"bake,4\"]\nread = 0\nfor line in lines:\n    if not line.strip():\n        continue\n    archive, binder = line.split(\",\")\n    print(f\"{archive:<7}{binder:>4}\")\n    read = read + 1\nprint(f\"{read} rows, {len(lines) - read} skipped\")",
      "output": "carrot      3\nshallot     5\nbake      4\n3 rows, 2 skipped",
      "tip": "Without the test, split gives one empty field and the unpack fails."
    },
    "task": "Set {{v:lines}} to {{s:\"carrot,3\"}}, {{s:\"\"}}, {{s:\"bake,4\"}} and {{s:\"\"}}. Loop over {{v:lines}}. Skip blank lines with {{fn:strip}} and {{fn:continue}}, and print the lines that remain. Exact output: {{out:carrot,3\\nbake,4}}.",
    "expected": "carrot,3\nbake,4",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*\.strip\s*\(\s*\))(?=[\s\S]*\bcontinue\b)(?=[\s\S]*\bfor\b[\s\S]*\bin\s+lines)/,
      "message": "Use continue to skip the blank line."
    },
    "hint": "Use if not line.strip(): continue inside the loop, then print(line)."
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "shelf labels from messy lines",
    "intro": "A twist on splitting lines: skip a header, skip blanks and clean both fields.",
    "task": "Process the lines in {{v:lines}}: {{s:\"item,count\"}}, {{s:\"pencil, 12\"}}, {{s:\"\"}}, {{s:\"eraser, 7\"}}, {{s:\" \"}} and {{s:\"ruler, 4\"}}. Skip the header with a slice, skip blank lines with {{fn:continue}}, strip both fields with {{fn:strip}}, and print each label and count with a space between them. Exact output: {{out:pencil 12\\neraser 7\\nruler 4}}.",
    "expected": "pencil 12\neraser 7\nruler 4",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*\[\s*1\s*:\s*\])(?=[\s\S]*\bcontinue\b)(?=[\s\S]*\.strip\s*\(\s*\)[\s\S]*\.strip\s*\(\s*\))/,
      "message": "Skip the header with [1:], skip blank lines with continue, and strip() both fields."
    }
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "a number from text",
    "ref": {
      "title": "int() on a field",
      "text": "A field from text is text. Wrap it in int() before you do maths.",
      "code": "size = int(row[\"size\"])",
      "line": "A field from text is text"
    },
    "lesson": {
      "lead": "A field from text is still text. Turn it into a number before you use it.",
      "steps": [
        "\"3\" + 1 fails. int(\"3\") + 1 is 4.",
        "Convert when you read the field.",
        "int() fails on spaces, so strip first."
      ],
      "code": "hamper = [{\"name\": \"parsnip\", \"size\": \"3\"}, {\"name\": \"pepper\", \"size\": \"5\"}]\ncarton = 0\nfor caddy in hamper:\n    size = int(caddy[\"size\"])\n    carton = carton + size\n    print(f\"{caddy['name']:<7}{size:>3}\")\nprint(f\"{'total':<7}{carton:>3}\")",
      "output": "parsnip     3\npepper    5\ntotal    8",
      "tip": "Decide early: keep the field as text, or store the number."
    },
    "task": "Set {{v:ledger}} to a record with the key {{s:\"size\"}} holding the text {{s:\"8\"}}. Print int of that field plus 5. Exact output: {{out:13}}.",
    "expected": "13",
    "require": {
      "re": /(?=[\s\S]*\bledger\s*=\s*\{)(?=[\s\S]*\bint\s*\(\s*ledger\s*\[\s*["']size["']\s*\]\s*\))(?=[\s\S]*(?:\+\s*5|5\s*\+))/,
      "message": "Use int() before the addition."
    },
    "hint": "Use print(int(ledger[\"size\"]) + 5)."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "records as dictionaries",
    "ref": {
      "title": "records as dictionaries",
      "text": "Build one dictionary per line and append it to a list.",
      "code": "locker = []\nlocker.append({\"name\": name, \"size\": size})",
      "line": "Build one dictionary per line and append it to a list"
    },
    "lesson": {
      "lead": "A dictionary names each field. A list of them is a table you can read by name.",
      "steps": [
        "Start with an empty list.",
        "Make a dictionary for each line.",
        "Append it."
      ],
      "code": "lines = [\"celery,3\", \"tomato,5\", \"bake,4\"]\nchest = []\nfor line in lines:\n    name, size = line.split(\",\")\n    chest.append({\"name\": name, \"size\": int(size)})\nfor row in chest:\n    print(f\"{row['name']:<7}{row['size']:>3}\")\nprint(f\"{len(chest)} records\")",
      "output": "celery     3\ntomato    5\nbake     4\n3 records",
      "tip": "Now a field is read by name, not by position."
    },
    "task": "Build a list called {{v:invoice}} of dictionaries from the lines in {{v:lines}}: {{s:\"celery,3\"}}, {{s:\"tomato,5\"}} and {{s:\"bake,2\"}}. Each dictionary needs keys {{s:\"name\"}} and {{s:\"size\"}}. Print the name in the last row. Exact output: {{out:bake}}.",
    "expected": "bake",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*\binvoice\s*=\s*\[\s*\])(?=[\s\S]*\.append\s*\(\s*\{)(?=[\s\S]*["']name["']\s*:)(?=[\s\S]*["']size["']\s*:)/,
      "message": "Append a dictionary for each line."
    },
    "hint": "Append {\"name\": name, \"size\": size} for each line, then print(invoice[-1][\"name\"])."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "a field you compute",
    "ref": {
      "title": "a field you compute",
      "text": "Add a new key whose value comes from other keys.",
      "code": "row[\"total\"] = row[\"qty\"] * row[\"price\"]",
      "line": "Add a new key whose value comes from other keys"
    },
    "lesson": {
      "lead": "Some values are not in the data. Compute them and store them under a new key.",
      "steps": [
        "Read the fields you need.",
        "Compute the value.",
        "Store it under a new key."
      ],
      "code": "cabinet = [{\"name\": \"squash\", \"size\": 3}, {\"name\": \"aubergine\", \"size\": 5}]\nprint(f\"{'dish':<7}{'each':>4}{'pair':>5}\")\nfor rack in cabinet:\n    rack[\"double\"] = rack[\"size\"] * 2\n    print(f\"{rack['name']:<7}{rack['size']:>4}{rack['double']:>5}\")",
      "output": "dish   each pair\nsquash      3    6\naubergine     5   10",
      "tip": "A new key is fine. A dictionary can grow."
    },
    "task": "Set {{v:receipt}} to a record with {{s:\"name\"}} set to {{s:\"squash\"}} and {{s:\"size\"}} set to {{n:6}}. Store size times 4 under the key {{s:\"double\"}}, then print the new value. Exact output: {{out:24}}.",
    "expected": "24",
    "require": {
      "re": /(?=[\s\S]*\breceipt\s*=\s*\{)(?=[\s\S]*receipt\s*\[\s*["']double["']\s*\]\s*=)(?=[\s\S]*(?:\*\s*4|4\s*\*))/,
      "message": "Store the answer in receipt[\"double\"]."
    },
    "hint": "Use receipt[\"double\"] = receipt[\"size\"] * 4, then print(receipt[\"double\"])."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "find one record",
    "ref": {
      "title": "find one record",
      "text": "Loop, test the field, and break at the first match.",
      "code": "for my_shipment in rows:\n    if my_shipment[\"name\"] == \"fennel\":\n        break",
      "line": "Loop, test the field, and break at the first match"
    },
    "lesson": {
      "lead": "To find one record, loop and stop at the first match.",
      "steps": [
        "Test the field you search on.",
        "Use the record you found.",
        "break stops the loop."
      ],
      "code": "rows = [{\"name\": \"fennel\", \"size\": 3}, {\"name\": \"courgette\", \"size\": 5}, {\"name\": \"bake\", \"size\": 4}]\nchecked = 0\nfor my_receipt in rows:\n    checked = checked + 1\n    if my_receipt[\"name\"] == \"courgette\":\n        print(f\"found {my_receipt['name']} = {my_receipt['size']}\")\n        break\nprint(f\"checked {checked} rows\")",
      "output": "found courgette = 5\nchecked 2 rows",
      "tip": "Only the first match is found. Use a filter to collect them all."
    },
    "task": "Set {{v:rows}} to dictionaries for {{s:\"fennel\"}} with size {{n:3}}, {{s:\"courgette\"}} with size {{n:5}} and {{s:\"bake\"}} with size {{n:4}}. Loop over {{v:rows}}, stop with {{fn:break}} at the record whose name is {{s:\"bake\"}}, and print its size. Exact output: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bfor\b[\s\S]*\bin\s+rows)(?=[\s\S]*\bbreak\b)(?=[\s\S]*\[["']name["']\]\s*==\s*["']bake["'])(?=[\s\S]*\[["']size["']\])/,
      "message": "Stop the loop with break after the match."
    },
    "hint": "Use for row in rows: if row[\"name\"] == \"bake\": print(row[\"size\"]); break."
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "badge records and a double count",
    "intro": "Parse your own lines into records with a double field and stop early.",
    "task": "Set {{v:lines}} = [{{s:\"oak,3\"}}, {{s:\"pine,5\"}}, {{s:\"ash,4\"}}, {{s:\"elm,6\"}}] and {{v:stop_name}} = {{s:\"ash\"}}. For each line, split it on the comma, store size as an integer with int, and add a dictionary with \"name\", \"size\" and \"double\" equal to size times {{n:2}} to a list called {{v:rows}}. Loop over {{v:rows}} and stop with break at the row whose name equals {{v:stop_name}}. Print its double after {{s:\"double:\"}}.",
    "expected": "double: 8",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*\bstop_name\s*=\s*["']ash["'])(?=[\s\S]*\bint\s*\()(?=[\s\S]*\.append\s*\(\s*\{)(?=[\s\S]*\bbreak\b)(?=[\s\S]*["']double:["'])(?=[\s\S]*print\s*\()/,
      "message": "Use int(), build record dictionaries with a double field, and stop with break at stop_name."
    },
    "hint": "Split each line, use int(), append a dict with name, size and double, then loop over rows and break when the name equals stop_name."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "a list inside a record",
    "ref": {
      "title": "a list as a field",
      "text": "A record field can hold a list. Reach it with two brackets.",
      "code": "row[\"tags\"][0]",
      "line": "A record field can hold a list"
    },
    "lesson": {
      "lead": "A record can hold a list in one field.",
      "steps": [
        "row[\"tags\"] is the list.",
        "row[\"tags\"][0] is the first item.",
        "len() counts them."
      ],
      "code": "row = {\"name\": \"kale\", \"tags\": [\"soft\", \"warm\", \"cheap\"]}\nprint(f\"{row['name']} has {len(row['tags'])} tags\")\nfor tag in row[\"tags\"]:\n    print(\"-\", tag)",
      "output": "kale has 3 tags\n- soft\n- warm\n- cheap",
      "tip": "The list works like any other list once you have it."
    },
    "task": "Set {{v:ticket}} to a record with a list under the key {{s:\"tags\"}} holding {{s:\"soft\"}}, {{s:\"warm\"}} and {{s:\"fresh\"}}. Print the third item in that list. Exact output: {{out:fresh}}.",
    "expected": "fresh",
    "require": {
      "re": /(?=[\s\S]*\bticket\s*=\s*\{)(?=[\s\S]*\[["']tags["']\])(?=[\s\S]*\[\s*2\s*\])/,
      "message": "Use two brackets: ticket[\"tags\"][2]"
    },
    "hint": "Use print(ticket[\"tags\"][2])."
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "the most common item",
    "ref": {
      "title": "the most common value",
      "text": "Count first. Then max() with a key picks the value with the biggest count.",
      "code": "max(counts, key=counts.get)",
      "line": "Count first"
    },
    "lesson": {
      "lead": "After a count, max() can pick the item with the biggest count.",
      "steps": [
        "Build the counts dictionary.",
        "max(counts) compares the names, not the counts.",
        "max(counts, key=counts.get) uses the counts."
      ],
      "code": "orders = [\"chard\", \"broccoli\", \"chard\", \"bake\", \"chard\"]\ncounts = {}\nfor dish in orders:\n    counts[dish] = counts.get(dish, 0) + 1\nfor dish in sorted(counts, key=counts.get, reverse=True):\n    print(f\"{dish:<7}{counts[dish]:>2} {'#' * counts[dish]}\")\nprint(\"most:\", max(counts, key=counts.get))",
      "output": "chard    3 ###\nbroccoli   1 #\nbake    1 #\nmost: chard",
      "tip": "key= is the function that decides the winner."
    },
    "task": "Set {{v:shipment}} to a dictionary mapping {{s:\"chard\"}} to {{n:2}}, {{s:\"broccoli\"}} to {{n:5}} and {{s:\"bake\"}} to {{n:3}}. Print the key with the largest value using {{fn:max}} with shipment.get as its key function. Exact output: {{out:broccoli}}.",
    "expected": "broccoli",
    "require": {
      "re": /(?=[\s\S]*\bshipment\s*=\s*\{)(?=[\s\S]*\bmax\s*\(\s*shipment\s*,\s*key\s*=\s*(?:shipment\.get|lambda\b[\s\S]*?shipment\s*\[))/,
      "message": "Use key=shipment.get."
    },
    "hint": "Use print(max(shipment, key=shipment.get))."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "numbers in text sort wrong",
    "ref": {
      "title": "text numbers sort wrong",
      "text": "\"10\" comes before \"9\" in text order. Convert to int before you sort.",
      "code": "sorted([\"10\", \"9\"])",
      "line": "\"10\" comes before \"9\" in text order"
    },
    "lesson": {
      "lead": "Text sorts letter by letter. \"10\" comes before \"9\".",
      "steps": [
        "sorted([\"10\", \"9\"]) keeps that wrong order.",
        "Convert each one with int() first.",
        "The same trap hides in max() and min()."
      ],
      "code": "my_logbook = [\"10\", \"9\", \"100\"]\nprint(\"as text:\", sorted(my_logbook))\nmy_journal = []\nfor s in my_logbook:\n    my_journal.append(int(s))\nprint(\"as ints:\", sorted(my_journal))\nprint(\"biggest:\", max(my_journal))",
      "output": "as text: ['10', '100', '9']\nas ints: [9, 10, 100]\nbiggest: 100",
      "tip": "If a column holds numbers, make them numbers when you read the data."
    },
    "task": "Set {{v:parcel}} to the text values {{s:\"10\"}}, {{s:\"2\"}} and {{s:\"9\"}}. Convert each one with {{fn:int}} into a new list, then print that list sorted from smallest to largest. Exact output: {{out:[2, 9, 10]}}.",
    "expected": "[2, 9, 10]",
    "require": {
      "re": /(?=[\s\S]*\bparcel\s*=\s*\[)(?=[\s\S]*\bint\s*\([^)]*\))(?=[\s\S]*\bsorted\s*\()/,
      "message": "Convert each text value with int() before sorting."
    },
    "hint": "Build a new list with int(s) in a loop, then print(sorted(nums))."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "sort records by a number",
    "ref": {
      "title": "sort records by one field",
      "text": "Give sorted() a small function that returns the field to sort on.",
      "code": "def size_of(row):\n    return row[\"size\"]\n\nsorted(rows, key=size_of)",
      "line": "Give sorted() a small function that returns the field to sort on"
    },
    "lesson": {
      "lead": "To sort records, give sorted() a function that returns one field.",
      "steps": [
        "Write a small def that takes one record.",
        "Return the field.",
        "Pass it with key=."
      ],
      "code": "rows = [{\"name\": \"spinach\", \"size\": 5}, {\"name\": \"leek\", \"size\": 3}, {\"name\": \"bake\", \"size\": 4}]\ndef size_of(row):\n    return row[\"size\"]\nprint(f\"{'dish':<7}{'size':>4}\")\nfor row in sorted(rows, key=size_of):\n    print(f\"{row['name']:<7}{row['size']:>4}\")",
      "output": "dish   size\nleek      3\nbake      4\nspinach     5",
      "tip": "The function runs on each record. sorted() only reads the answer."
    },
    "task": "Set {{v:rows}} to dictionaries: {{s:\"spinach\"}} with size {{n:7}}, {{s:\"leek\"}} with size {{n:3}} and {{s:\"bake\"}} with size {{n:5}}. Define a small function that returns a row size, sort {{v:rows}} by it with {{fn:sorted}} and {{v:key}}, and print each name. Exact output: {{out:leek\\nbake\\nspinach}}.",
    "expected": "leek\nbake\nspinach",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bdef\s+\w+\s*\(\s*\w+\s*\)\s*:[\s\S]*?\breturn\b[^\n]*\[["']size["']\])(?=[\s\S]*sorted\s*\(\s*rows\s*,\s*key\s*=)/,
      "message": "Use key= with your function."
    },
    "hint": "Define size_of(row) returning row[\"size\"], loop over sorted(rows, key=size_of), and print row[\"name\"]."
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "min and max record",
    "ref": {
      "title": "min() and max() with a key",
      "text": "min() and max() take the same key function and give back a whole record.",
      "code": "max(rows, key=size_of)",
      "line": "Min() and max() take the same key function and give back a whole record"
    },
    "lesson": {
      "lead": "min() and max() take a key too, and give back the whole record.",
      "steps": [
        "Use the key function from the last lesson.",
        "max() returns the record with the biggest field.",
        "Then read the field you want to show."
      ],
      "code": "rows = [{\"name\": \"beet\", \"size\": 3}, {\"name\": \"fennel\", \"size\": 5}, {\"name\": \"bake\", \"size\": 4}]\ndef size_of(row):\n    return row[\"size\"]\nsmall = min(rows, key=size_of)\nbig = max(rows, key=size_of)\nprint(\"smallest:\", small[\"name\"], small[\"size\"])\nprint(\"biggest: \", big[\"name\"], big[\"size\"])\nprint(\"range:   \", big[\"size\"] - small[\"size\"])",
      "output": "smallest: beet 3\nbiggest:  fennel 5\nrange:    2",
      "tip": "The record comes back whole, so you can show any field."
    },
    "task": "Set {{v:rows}} to dictionaries: {{s:\"beet\"}} with size {{n:4}}, {{s:\"fennel\"}} with size {{n:9}} and {{s:\"bake\"}} with size {{n:2}}. Print the name of the row with the largest size using {{fn:max}} and a key function. Exact output: {{out:fennel}}.",
    "expected": "fennel",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bmax\s*\(\s*rows\s*,\s*key\s*=)(?=[\s\S]*\[["']name["']\])/,
      "message": "Use max() with key=."
    },
    "hint": "Define size_of(row) returning row[\"size\"], then print(max(rows, key=size_of)[\"name\"])."
  },
  {
    "id": 16,
    "kind": "challenge",
    "title": "widest shelf list",
    "intro": "Find the row with the biggest size using max with a key function.",
    "task": "Set {{v:rows}} = [{\"name\": \"oak\", \"sizes\": [2, 4]}, {\"name\": \"pine\", \"sizes\": [3, 7, 5]}, {\"name\": \"ash\", \"sizes\": [1, 9]}]. Use max with a key function to find the row whose largest size is biggest and print its name after {{s:\"biggest:\"}}. Then print the last size of the middle row after {{s:\"last:\"}} and the number of sizes in the last row after {{s:\"count:\"}}.",
    "expected": "biggest: ash\nlast: 5\ncount: 2",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*max\s*\([^)]*key\s*=)(?=[\s\S]*\[["']sizes["']\])(?=[\s\S]*["']biggest:["'])(?=[\s\S]*["']last:["'])(?=[\s\S]*["']count:["'])(?=[\s\S]*print\s*\()/,
      "message": "Use max() with a key function and read the sizes lists."
    },
    "hint": "Use max(rows, key=lambda row: max(row[\"sizes\"])), then read rows[1][\"sizes\"][-1] and len(rows[2][\"sizes\"])."
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the top three",
    "ref": {
      "title": "the top few",
      "text": "Sort first, then slice the first items.",
      "code": "sorted(rows, key=size_of, reverse=True)[:3]",
      "line": "Sort first, then slice the first items"
    },
    "lesson": {
      "lead": "A slice after a sort gives the top few records.",
      "steps": [
        "Sort the records.",
        "Take [:3] for three of them.",
        "The sort is the work; the slice is free."
      ],
      "code": "rows = [{\"name\": \"turnip\", \"size\": 3}, {\"name\": \"cabbage\", \"size\": 5}, {\"name\": \"bake\", \"size\": 4}, {\"name\": \"fry\", \"size\": 2}, {\"name\": \"stew\", \"size\": 6}]\ndef size_of(my_docket):\n    return my_docket[\"size\"]\ntop = sorted(rows, key=size_of, reverse=True)[:3]\nfor place, my_docket in enumerate(top, 1):\n    print(f\"{place}. {my_docket['name']:<6}{my_docket['size']:>3}\")",
      "output": "1. stew    6\n2. cabbage   5\n3. bake    4",
      "tip": "A slice never fails when the list is shorter. You just get fewer."
    },
    "task": "Set {{v:rows}} to dictionaries: {{s:\"turnip\"}} with size {{n:4}}, {{s:\"cabbage\"}} with size {{n:9}}, {{s:\"bake\"}} with size {{n:7}} and {{s:\"pea\"}} with size {{n:2}}. Sort them by size from largest to smallest and print the names of the top three using a slice. Exact output: {{out:cabbage\\nbake\\nturnip}}.",
    "expected": "cabbage\nbake\nturnip",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*sorted\s*\(\s*rows\s*,\s*key\s*=[\s\S]*?reverse\s*=\s*True\s*\))(?=[\s\S]*\[\s*:\s*3\s*\])/,
      "message": "Slice the first three with [:3]."
    },
    "hint": "Loop over sorted(rows, key=size_of, reverse=True)[:3] and print each name."
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "filter a list",
    "ref": {
      "title": "filter a list",
      "text": "Start a new list, test each item, and append the ones that pass.",
      "code": "keep = []\nfor my_basket in rows:\n    if my_basket[\"size\"] > 3:\n        keep.append(my_basket)",
      "line": "Start a new list, test each item, and append the ones that pass"
    },
    "lesson": {
      "lead": "A filter makes a shorter list of the records that pass a test.",
      "steps": [
        "Start an empty list.",
        "Test each record.",
        "Append the ones that pass."
      ],
      "code": "rows = [{\"name\": \"carrot\", \"size\": 3}, {\"name\": \"pumpkin\", \"size\": 5}, {\"name\": \"bake\", \"size\": 4}]\nbig = []\nfor my_binder in rows:\n    if my_binder[\"size\"] >= 4:\n        big.append(my_binder)\nprint(f\"{len(big)} of {len(rows)} rows are big\")\nfor my_binder in big:\n    print(f\"{my_binder['name']:<7}{my_binder['size']:>3}\")",
      "output": "2 of 3 rows are big\npumpkin    5\nbake     4",
      "tip": "The old list stays as it was. The filter makes a new one."
    },
    "task": "Set {{v:rows}} to a list of dictionaries: {{s:\"carrot\"}} with size {{n:3}}, {{s:\"pumpkin\"}} with size {{n:8}}, {{s:\"bake\"}} with size {{n:5}} and {{s:\"pea\"}} with size {{n:2}}. Build a new list of rows with size at least {{n:5}} and print how many rows it has. Exact output: {{out:2}}.",
    "expected": "2",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\[["']size["']\]\s*>=\s*5)(?=[\s\S]*(?:\.append\s*\(|\[[^\]\n]*\bfor\s+\w+\s+in\s+rows\b[^\]\n]*\]))(?=[\s\S]*\bprint\s*\()/,
      "message": "Append the rows that pass the test."
    },
    "hint": "Append rows where row[\"size\"] >= 5 to a new list, then print(len(big))."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "total a column",
    "ref": {
      "title": "total a column",
      "text": "Add one field from each record into a running total.",
      "code": "total = 0\nfor my_satchel in rows:\n    total = total + my_satchel[\"size\"]",
      "line": "Add one field from each record into a running total"
    },
    "lesson": {
      "lead": "A column total is a running total over the records.",
      "steps": [
        "Start at 0.",
        "Add the field each turn.",
        "Print the total after the loop."
      ],
      "code": "rows = [{\"name\": \"parsnip\", \"size\": 3}, {\"name\": \"shallot\", \"size\": 5}, {\"name\": \"bake\", \"size\": 4}]\ntotal = 0\nprint(f\"{'dish':<7}{'size':>4}{'run':>5}\")\nfor my_caddy in rows:\n    total = total + my_caddy[\"size\"]\n    print(f\"{my_caddy['name']:<7}{my_caddy['size']:>4}{total:>5}\")",
      "output": "dish   size  run\nparsnip      3    3\nshallot     5    8\nbake      4   12",
      "tip": "The total starts before the loop. The print goes after it."
    },
    "task": "Set {{v:rows}} to dictionaries with sizes {{n:4}}, {{n:7}} and {{n:2}}. Print their total using a running total. Exact output: {{out:13}}.",
    "expected": "13",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bfor\b[\s\S]*\bin\s+rows)(?=[\s\S]*(?:total\s*=\s*total\s*\+|total\s*\+=))(?=[\s\S]*\bprint\s*\()/,
      "message": "Add to the total inside the loop."
    },
    "hint": "Start total = 0, add row[\"size\"] in a loop with total = total + row[\"size\"], then print(total)."
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "average a column",
    "ref": {
      "title": "the average",
      "text": "Divide the total by the number of rows.",
      "code": "total / len(rows)",
      "line": "Divide the total by the number of rows"
    },
    "lesson": {
      "lead": "The average is the total divided by how many rows there are.",
      "steps": [
        "Total the column.",
        "Divide by len(rows).",
        "Round it for the screen."
      ],
      "code": "rows = [{\"name\": \"celery\", \"size\": 3}, {\"name\": \"pepper\", \"size\": 5}, {\"name\": \"bake\", \"size\": 4}]\ntotal = 0\nfor my_trunk in rows:\n    total = total + my_trunk[\"size\"]\navg = total / len(rows)\nprint(f\"rows {len(rows):>3}\")\nprint(f\"total {total:>3}\")\nprint(f\"mean {avg:>6.1f}\")",
      "output": "rows   3\ntotal  12\nmean    4.0",
      "tip": "A division in Python always gives a decimal, even 4.0."
    },
    "task": "Set {{v:rows}} to dictionaries with sizes {{n:6}}, {{n:9}} and {{n:3}}. Print the average size rounded to 2 decimal places with {{fn:round}} and {{fn:len}}. Exact output: {{out:6.0}}.",
    "expected": "6.0",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\blen\s*\(\s*rows\s*\))(?=[\s\S]*\bround\s*\([\s\S]*?\blen\s*\(\s*rows\s*\)\s*,\s*2\s*\))/,
      "message": "Divide by len(rows)."
    },
    "hint": "Total the sizes, then print(round(total / len(rows), 2))."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "total per group",
    "ref": {
      "title": "total per group",
      "text": "One total per group needs a dictionary. get() gives 0 for a new group.",
      "code": "totals[kind] = totals.get(kind, 0) + row[\"size\"]",
      "line": "One total per group needs a dictionary"
    },
    "lesson": {
      "lead": "One total per group needs a dictionary of totals.",
      "steps": [
        "Start with an empty dictionary.",
        "For each row, get that group's total, or 0.",
        "Add the size and store it back."
      ],
      "code": "rows = [{\"kind\": \"root\", \"size\": 3}, {\"kind\": \"root\", \"size\": 5}, {\"kind\": \"leaf\", \"size\": 2}, {\"kind\": \"leaf\", \"size\": 1}]\ntotals = {}\nfor row in rows:\n    kind = row[\"kind\"]\n    totals[kind] = totals.get(kind, 0) + row[\"size\"]\nfor kind in sorted(totals):\n    print(f\"{kind:<6}{totals[kind]:>3} {'#' * totals[kind]}\")",
      "output": "leaf    3 ###\nroot    8 ########",
      "tip": "The same line works for any number of groups."
    },
    "task": "Set {{v:rows}} to dictionaries: kind {{s:\"root\"}} with size {{n:3}}, kind {{s:\"leaf\"}} with size {{n:4}} and kind {{s:\"root\"}} with size {{n:6}}. Build a dictionary of totals per kind with {{fn:get}} and print the total for {{s:\"root\"}}. Exact output: {{out:9}}.",
    "expected": "9",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bfor\b[\s\S]*\bin\s+rows)(?=[\s\S]*\.get\s*\([^)]*,\s*0\s*\))(?=[\s\S]*\bprint\s*\()/,
      "message": "Use get(kind, 0) and add the size."
    },
    "hint": "Use totals[kind] = totals.get(kind, 0) + row[\"size\"], then print(totals[\"root\"])."
  },
  {
    "id": 22,
    "kind": "challenge",
    "title": "leafy rows over three",
    "intro": "Filter your own rows and total sizes by kind with append() and get().",
    "task": "Set {{v:rows}} = [{\"name\": \"oak\", \"kind\": \"wood\", \"size\": 4}, {\"name\": \"ash\", \"kind\": \"wood\", \"size\": 2}, {\"name\": \"pine\", \"kind\": \"tree\", \"size\": 5}, {\"name\": \"elm\", \"kind\": \"wood\", \"size\": 3}, {\"name\": \"beech\", \"kind\": \"tree\", \"size\": 6}] and {{v:kind}} = {{s:\"wood\"}}. Keep only rows with size more than {{n:3}}. Add each kept name to a list with append and total sizes by kind in a dictionary using get. Print each kept name, then the total for {{v:kind}} after {{s:\"kind total:\"}}, and how many rows were dropped after {{s:\"dropped:\"}}.",
    "expected": "oak\npine\nbeech\nkind total: 4\ndropped: 2",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bkind\s*=\s*["']wood["'])(?=[\s\S]*\.append\s*\()(?=[\s\S]*\.get\s*\()(?=[\s\S]*["']kind total:["'])(?=[\s\S]*["']dropped:["'])(?=[\s\S]*print\s*\()/,
      "message": "Use append() for kept names and get() for the kind totals."
    },
    "hint": "Filter rows with size > 3, append kept names, total sizes by kind with get, then print the names, kind total and dropped count."
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "when the filter finds nothing",
    "ref": {
      "title": "an empty result",
      "text": "A filter can find nothing. Test the list before you print a table.",
      "code": "if not rows:\n    print(\"no rows\")",
      "line": "A filter can find nothing"
    },
    "lesson": {
      "lead": "A filter can find nothing. Say so instead of printing an empty table.",
      "steps": [
        "The result is an empty list.",
        "len() is 0, and not [] is True.",
        "Print a short line instead."
      ],
      "code": "rows = [{\"name\": \"squash\", \"size\": 3}, {\"name\": \"tomato\", \"size\": 5}]\nbig = []\nfor row in rows:\n    if row[\"size\"] > 9:\n        big.append(row)\nprint(f\"found {len(big)} rows over size 9\")\nif not big:\n    print(\"nothing to show\")",
      "output": "found 0 rows over size 9\nnothing to show",
      "tip": "not [] is True. An empty list counts as false."
    },
    "task": "Set {{v:rows}} to a list with one row: name {{s:\"squash\"}} and {{s:\"size\"}} {{n:2}}. Filter for rows with size more than {{n:5}}. Print each kept name, or print {{out:no rows}} when the result is empty. Exact output: {{out:no rows}}.",
    "expected": "no rows",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\[["']size["']\]\s*>\s*5)(?=[\s\S]*(?:\.append\s*\(|\[[^\]\n]*\bfor\s+\w+\s+in\s+rows\b[^\]\n]*\]))(?=[\s\S]*(?:if\s+not\b|len\s*\([^)]*\)\s*==\s*0))(?=[\s\S]*no rows)/,
      "message": "Filter with append, test the empty list with if not, and print no rows when it is empty.",
    },
    "hint": "Build big with append, then use if not big: print(\"no rows\")."
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "group records",
    "ref": {
      "title": "groups of records",
      "text": "One key per group and one list inside it keeps the records together.",
      "code": "if kind not in groups:\n    groups[kind] = []\ngroups[kind].append(row[\"name\"])",
      "line": "One key per group and one list inside it keeps the records together"
    },
    "lesson": {
      "lead": "A dictionary of lists holds the records of each group.",
      "steps": [
        "Start with an empty dictionary.",
        "Make the list the first time you see a group.",
        "Append the name."
      ],
      "code": "rows = [{\"name\": \"fennel\", \"kind\": \"root\"}, {\"name\": \"aubergine\", \"kind\": \"root\"}, {\"name\": \"leaf\", \"kind\": \"leaf\"}]\ngroups = {}\nfor my_rack in rows:\n    kind = my_rack[\"kind\"]\n    if kind not in groups:\n        groups[kind] = []\n    groups[kind].append(my_rack[\"name\"])\nfor kind in sorted(groups):\n    print(f\"{kind:<6}{len(groups[kind])} {', '.join(groups[kind])}\")",
      "output": "leaf  1 leaf\nroot  2 fennel, aubergine",
      "tip": "Test before you append. The first record of a group makes the list."
    },
    "task": "Set {{v:rows}} to three dictionaries: names {{s:\"fennel\"}}, {{s:\"aubergine\"}} and {{s:\"bake\"}}. The first two have kind {{s:\"root\"}} and bake has kind {{s:\"side\"}}. Build a dictionary of lists with {{fn:append}} and print the list for {{s:\"root\"}}. Exact output: {{out:['fennel', 'aubergine']}}.",
    "expected": "['fennel', 'aubergine']",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*(?:\bnot\s+in\b|\.setdefault\s*\())(?=[\s\S]*\.append\s*\()(?=[\s\S]*\bprint\s*\()/,
      "message": "Test with if kind not in groups."
    },
    "hint": "Use if kind not in groups: groups[kind] = [], then append each name, then print(groups[\"root\"])."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "numbers people can read",
    "ref": {
      "title": "numbers people can read",
      "text": "Long numbers are easier with a comma every three digits. A share is easier as a percent.",
      "code": "print(f\"{1234:,}\")\nprint(f\"{0.5:.0%}\")",
      "line": "Long numbers are easier with a comma every three digits"
    },
    "lesson": {
      "lead": "Long numbers are easier with a comma every three digits. A share is easier as a percent.",
      "steps": [
        ":, adds the commas.",
        ":.0% turns 0.5 into 50%.",
        "Both go inside an f-string."
      ],
      "code": "main_receipt = [(\"kale\", 12345), (\"courgette\", 9876)]\nmain_ticket = 0\nfor main_shipment, main_parcel in main_receipt:\n    main_ticket = main_ticket + main_parcel\nfor main_shipment, main_parcel in main_receipt:\n    print(f\"{main_shipment:<7}{main_parcel:>7,}{main_parcel / main_ticket:>6.0%}\")\nprint(f\"{'total':<7}{main_ticket:>7,}{1:>6.0%}\")",
      "output": "kale    12,345   56%\ncourgette    9,876   44%\ntotal   22,221  100%",
      "tip": "The number is not changed. Only the way it looks."
    },
    "task": "Set {{v:stock}} = {{n:1250}} and {{v:rate}} = {{n:0.75}}. Print {{v:stock}} with thousands commas using an f-string format and print {{v:rate}} as a whole percent. Then print {{s:\"these numbers show the stock and the share.\"}}.",
    "expected": "1,250\n75%\nthese numbers show the stock and the share.",
    "require": {
      "re": /(?=[\s\S]*\bstock\s*=\s*1250\b)(?=[\s\S]*\brate\s*=\s*0\.75\b)(?=[\s\S]*:\s*,)(?=[\s\S]*\.0%)(?=[\s\S]*print\s*\()/,
      "message": "Set stock and rate, then use f-string formats with , for thousands and .0% for a whole percent."
    },
    "hint": "Set stock to 1250 and rate to 0.75, then print(f\"{stock:,}\"), print(f\"{rate:.0%}\") and the sentence.",
    "intro": "Free choice: pick your own numbers and show them in a friendly format."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "a report row per record",
    "ref": {
      "title": "a report row per record",
      "text": "Loop over the records and print one padded line for each.",
      "code": "for row in rows:\n    print(f\"{row['name']:<8}{row['size']:>4}\")",
      "line": "Loop over the records and print one padded line for each"
    },
    "lesson": {
      "lead": "A report is a loop over the records with a padded line for each.",
      "steps": [
        "One f-string per record.",
        "The name goes left, the number right.",
        "The widths keep the columns straight."
      ],
      "code": "main_manifest = [{\"name\": \"chard\", \"size\": 3}, {\"name\": \"broccoli\", \"size\": 5}, {\"name\": \"bake\", \"size\": 2}]\nfor row in main_manifest:\n    bars = \"#\" * row[\"size\"]\n    print(f\"{row['name']:<7}{row['size']:>3}  {bars}\")",
      "output": "chard     3  ###\nbroccoli    5  #####\nbake     2  ##",
      "tip": "Eight and four are only examples. Pick widths that fit your data."
    },
    "task": "Set {{v:food}} = {{s:\"lasagne\"}} and {{v:score}} = {{n:9}}. Print a two-column report row using an f-string: put {{v:food}} left-aligned in width {{n:8}} and {{v:score}} right-aligned in width {{n:4}}.",
    "expected": "lasagne    9",
    "require": {
      "re": /(?=[\s\S]*\bfood\s*=\s*["']lasagne["'])(?=[\s\S]*\bscore\s*=\s*9\b)(?=[\s\S]*:\s*<\s*8)(?=[\s\S]*:\s*>\s*4)(?=[\s\S]*print\s*\()/,
      "message": "Set food and score, then print() with an f-string that uses :<8 and :>4."
    },
    "hint": "Set food to \"lasagne\" and score to 9, then print(f\"{food:<8}{score:>4}\")."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "a total row",
    "ref": {
      "title": "a total row",
      "text": "Keep the total as you loop, then print it after the rows.",
      "code": "print(f\"{'total':<8}{total:>4}\")",
      "line": "Keep the total as you loop, then print it after the rows"
    },
    "lesson": {
      "lead": "A report often ends with a total row.",
      "steps": [
        "Add to the total inside the loop.",
        "Print a line for each record.",
        "Print the total after the loop."
      ],
      "code": "rows = [{\"name\": \"leek\", \"size\": 3}, {\"name\": \"spinach\", \"size\": 5}, {\"name\": \"bake\", \"size\": 4}]\ntotal = 0\nprint(f\"{'dish':<7}{'size':>4}\")\nfor row in rows:\n    total = total + row[\"size\"]\n    print(f\"{row['name']:<7}{row['size']:>4}\")\nprint(\"-\" * 11)\nprint(f\"{'total':<7}{total:>4}\")",
      "output": "dish   size\nleek      3\nspinach     5\nbake      4\n-----------\ntotal    12",
      "tip": "The total row uses the same widths as the rows above it."
    },
    "task": "Set {{v:rows}} to records for {{s:\"leek\"}} with size {{n:4}} and {{s:\"spinach\"}} with size {{n:6}}. Print a report with one line per row, then a total line. Put each name left-aligned in width 8 and each size right-aligned in width 4. Exact output: {{out:leek 4\\nspinach 6\\ntotal 10}}.",
    "expected": "leek 4\nspinach 6\ntotal 10",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*:\s*<\s*8)(?=[\s\S]*:\s*>\s*4)(?=[\s\S]*\btotal\b)/,
      "message": "Use the same widths and print a total row."
    },
    "hint": "Use print(f\"{row['name']:<8}{row['size']:>4}\") in a loop and the same widths for the total line."
  },
  {
    "id": 28,
    "kind": "challenge",
    "title": "shelf totals with commas",
    "intro": "Group your own rows and format totals with commas and padding.",
    "task": "Set {{v:rows}} = [{\"name\": \"oak\", \"kind\": \"wood\", \"size\": 1200}, {\"name\": \"ash\", \"kind\": \"wood\", \"size\": 800}, {\"name\": \"pine\", \"kind\": \"tree\", \"size\": 500}] and {{v:kind}} = {{s:\"wood\"}}. Build totals by kind with get. Print the total for {{v:kind}} with thousands commas after {{s:\"total:\"}}. Print each row with its name left-aligned in width {{n:8}} and its size right-aligned in width {{n:4}}. Then print {{v:kind}} share of all sizes as a whole percent after {{s:\"share:\"}}.",
    "expected": "total: 2,000\noak 1200\nash 800\npine 500\nshare: 80%",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bkind\s*=\s*["']wood["'])(?=[\s\S]*\.get\s*\()(?=[\s\S]*:\s*,)(?=[\s\S]*:\s*<\s*8)(?=[\s\S]*:\s*>\s*4)(?=[\s\S]*\.0%)(?=[\s\S]*total:)(?=[\s\S]*share:)(?=[\s\S]*print\s*\()/,
      "message": "Use .get() for kind totals, commas and .0% in f-string formats, and padded report rows."
    },
    "hint": "Total by kind with get, print the kind total with commas, print each padded row, then print the share with .0%."
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "text that looks like a dict",
    "ref": {
      "title": "json text",
      "text": "JSON is text: curly brackets, and double quotes around names and text. Numbers need none.",
      "code": "text = '{\"name\": \"beet\"}'",
      "line": "JSON is text: curly brackets, and double quotes around names and text"
    },
    "lesson": {
      "lead": "JSON is a way to write a dictionary as text, for files and for the web.",
      "steps": [
        "Curly brackets hold the fields.",
        "Names and text need double quotes.",
        "Numbers and true or false need none."
      ],
      "code": "text = '{\"name\": \"beet\", \"size\": 3}'\nprint(text)\nprint(\"type:\", type(text).__name__)\nprint(\"opens with:\", text[0])\nprint(\"length:\", len(text))",
      "output": "{\"name\": \"beet\", \"size\": 3}\ntype: str\nopens with: {\nlength: 27",
      "tip": "Single quotes outside let you keep the double quotes inside."
    },
    "task": "Set {{v:name}} = {{s:\"beet\"}} and {{v:size}} = {{n:3}}. Make a text variable called {{v:text}} that holds a JSON object with {{s:\"name\"}} set to {{v:name}} and {{s:\"size\"}} set to {{v:size}}, using double quotes. Print {{v:text}}.",
    "expected": "{\"name\": \"beet\", \"size\": 3}",
    "require": {
      "re": /(?=[\s\S]*\bname\s*=\s*["']beet["'])(?=[\s\S]*\bsize\s*=\s*3\b)(?=[\s\S]*\btext\s*=)(?=[\s\S]*"name"\s*:)(?=[\s\S]*"size"\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Use double quotes around name and size, store the JSON text in text, and print it."
    },
    "hint": "Set name to \"beet\" and size to 3, then build text with json.dumps or an f-string with double quotes and print(text)."
  },
  {
    "id": 30,
    "kind": "lesson",
    "title": "the json module writes it",
    "ref": {
      "title": "dumps()",
      "text": "dumps turns a dictionary into text, with the quotes in the right places.",
      "code": "import json\njson.dumps({\"name\": \"turnip\"})",
      "line": "Dumps turns a dictionary into text, with the quotes in the right places"
    },
    "lesson": {
      "lead": "The json module does the quoting and the brackets for you.",
      "steps": [
        "import json at the top.",
        "Give dumps a dictionary.",
        "You get text back."
      ],
      "code": "import json\nmain_docket = {\"name\": \"turnip\", \"size\": 3}\nprint(\"dict:\", type(main_docket).__name__)\ntext = json.dumps(main_docket)\nprint(\"json:\", type(text).__name__)\nprint(text)",
      "output": "dict: dict\njson: str\n{\"name\": \"turnip\", \"size\": 3}",
      "tip": "Do not build the text by hand when dumps can do it."
    },
    "task": "Import {{fn:json}} and set {{v:record}} to a dictionary with the keys {{s:\"name\"}} and {{s:\"size\"}}, holding {{s:\"fennel\"}} and {{n:5}}. Print it as JSON text using {{fn:json.dumps}}. Exact output: {{out:{\"name\": \"fennel\", \"size\": 5}}}.",
    "expected": "{\"name\": \"fennel\", \"size\": 5}",
    "require": {
      "re": /(?=[\s\S]*\brecord\s*=\s*\{)(?=[\s\S]*json\.dumps\s*\(\s*record\b)/,
      "message": "Use json.dumps."
    },
    "hint": "Use print(json.dumps({\"name\": \"fennel\", \"size\": 5}))."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "json for people",
    "ref": {
      "title": "indent",
      "text": "dumps with indent=2 puts one field on each line, easier to read.",
      "code": "json.dumps(row, indent=2)",
      "line": "Dumps with indent=2 puts one field on each line, easier to read"
    },
    "lesson": {
      "lead": "For people to read, write the JSON with an indent.",
      "steps": [
        "Add indent=2.",
        "Each field gets its own line.",
        "It is still the same data."
      ],
      "code": "import json\nmain_voucher = {\"name\": \"carrot\", \"size\": 3, \"tag\": \"soft\"}\nprint(json.dumps(main_voucher, indent=2))",
      "output": "{\n  \"name\": \"carrot\",\n  \"size\": 3,\n  \"tag\": \"soft\"\n}",
      "tip": "Programs read both forms. People read the indented one."
    },
    "task": "Import {{fn:json}} and set {{v:record}} to a dictionary with {{s:\"name\"}} set to {{s:\"carrot\"}} and {{s:\"size\"}} set to {{n:2}}. Print it using {{fn:json.dumps}} with {{v:indent}} set to {{n:2}}. Exact output: {{out:{\\n\"name\": \"carrot\",\\n\"size\": 2\\n}}}.",
    "expected": "{\n\"name\": \"carrot\",\n\"size\": 2\n}",
    "require": {
      "re": /(?=[\s\S]*\brecord\s*=\s*\{)(?=[\s\S]*json\.dumps\s*\(\s*record\b[^)]*indent\s*=\s*2)/,
      "message": "Add indent=2."
    },
    "hint": "Use print(json.dumps({\"name\": \"carrot\", \"size\": 2}, indent=2))."
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "text back into a dictionary",
    "ref": {
      "title": "loads()",
      "text": "loads turns json text back into a dictionary.",
      "code": "main_binder = json.loads(text)",
      "line": "Loads turns json text back into a dictionary"
    },
    "lesson": {
      "lead": "loads is the way back: text to dictionary.",
      "steps": [
        "import json.",
        "Give loads the text.",
        "Use the result like any dictionary."
      ],
      "code": "import json\ntext = '{\"name\": \"parsnip\", \"size\": 3}'\nmain_catalog = json.loads(text)\nprint(f\"{main_catalog['name']} has size {main_catalog['size']}\")\nprint(\"next size:\", main_catalog[\"size\"] + 1)",
      "output": "parsnip has size 3\nnext size: 4",
      "tip": "dumps and loads are a pair. One goes out, one comes back."
    },
    "task": "Set {{v:text}} to the JSON text that holds {{s:\"name\"}} set to {{s:\"cabbage\"}} and {{s:\"size\"}} set to {{n:5}}. Load it with {{fn:json.loads}} and print the size. Exact output: {{out:5}}.",
    "expected": "5",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["'])(?=[\s\S]*json\.loads\s*\(\s*text\s*\))(?=[\s\S]*\bprint\s*\()/,
      "message": "Use json.loads."
    },
    "hint": "Use row = json.loads(text), then print(row[\"size\"])."
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "a json list of records",
    "ref": {
      "title": "a json list",
      "text": "JSON can hold a list inside square brackets. loads gives you the list back.",
      "code": "main_trolley = json.loads(text)\nfor main_carton in main_trolley: ...",
      "line": "JSON can hold a list inside square brackets"
    },
    "lesson": {
      "lead": "JSON can hold a whole list of records.",
      "steps": [
        "The text starts and ends with square brackets.",
        "loads gives a list of dictionaries.",
        "Loop over it as usual."
      ],
      "code": "import json\ntext = '[{\"name\": \"celery\"}, {\"name\": \"pumpkin\"}, {\"name\": \"bake\"}]'\nmain_folder = json.loads(text)\nprint(f\"{len(main_folder)} rows\")\nfor main_hamper in main_folder:\n    print(\"-\", main_hamper[\"name\"])",
      "output": "3 rows\n- celery\n- pumpkin\n- bake",
      "tip": "The list and the records are the same shapes you already know."
    },
    "task": "Set {{v:text}} to the JSON text of a list with two records: names {{s:\"celery\"}} and {{s:\"pumpkin\"}}. Load it with {{fn:json.loads}} and print each name. Exact output: {{out:celery\\npumpkin}}.",
    "expected": "celery\npumpkin",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["'])(?=[\s\S]*json\.loads\s*\(\s*text\s*\))(?=[\s\S]*\bfor\b)/,
      "message": "Use json.loads, then loop."
    },
    "hint": "Loop over json.loads(text) and print row[\"name\"]."
  },
  {
    "id": 34,
    "kind": "challenge",
    "title": "round trip through json text",
    "intro": "Take your own records through json.dumps() and back with json.loads().",
    "task": "Set {{v:rows}} = [{\"name\": \"oak\", \"size\": 3}, {\"name\": \"pine\", \"size\": 5}, {\"name\": \"ash\", \"size\": 4}]. Turn the list into JSON text with json.dumps, load it straight back with json.loads, and print the size of the second record after {{s:\"second:\"}} and the total of all sizes after {{s:\"total:\"}}.",
    "expected": "second: 5\ntotal: 12",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*json\.dumps\s*\()(?=[\s\S]*json\.loads\s*\()(?=[\s\S]*["']second:["'])(?=[\s\S]*["']total:["'])(?=[\s\S]*print\s*\()/,
      "message": "Use json.dumps() and json.loads() on your list of records, then print second: and total:."
    },
    "hint": "Use text = json.dumps(rows), back = json.loads(text), then print back[1][\"size\"] and the sum of sizes."
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "a record inside a record",
    "ref": {
      "title": "a dictionary inside a record",
      "text": "One field can hold another dictionary. Use two keys in a row.",
      "code": "row[\"stats\"][\"size\"]",
      "line": "One field can hold another dictionary"
    },
    "lesson": {
      "lead": "A record field can hold another record.",
      "steps": [
        "row[\"stats\"] is a dictionary.",
        "Then [\"size\"] reads inside it.",
        "JSON has this same shape."
      ],
      "code": "main_caddy = [{\"name\": \"squash\", \"stats\": {\"size\": 3}}, {\"name\": \"shallot\", \"stats\": {\"size\": 5}}]\nprint(f\"{'dish':<7}{'size':>4}\")\nfor row in main_caddy:\n    print(f\"{row['name']:<7}{row['stats']['size']:>4}\")",
      "output": "dish   size\nsquash      3\nshallot     5",
      "tip": "Read one step at a time. Each bracket takes you one level in."
    },
    "task": "Set {{v:manifest}} to a record with a field {{s:\"stats\"}} holding another dictionary with {{s:\"size\"}} set to {{n:6}}. Print the inner size using two keys. Exact output: {{out:6}}.",
    "expected": "6",
    "require": {
      "re": /(?=[\s\S]*\bmanifest\s*=\s*\{)(?=[\s\S]*\[["']stats["']\])(?=[\s\S]*\[["']size["']\])/,
      "message": "Use two keys: manifest[\"stats\"][\"size\"]"
    },
    "hint": "Use print(manifest[\"stats\"][\"size\"])."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "columns into a record",
    "ref": {
      "title": "two lists into a dictionary",
      "text": "zip pairs the lists, and dict() turns the pairs into keys and values.",
      "code": "dict(zip([\"a\", \"b\"], [1, 2]))",
      "line": "Zip pairs the lists, and dict() turns the pairs into keys and values"
    },
    "lesson": {
      "lead": "Two columns can become one record in a single line.",
      "steps": [
        "zip pairs the two lists.",
        "dict() turns each pair into a key and a value.",
        "Both lists should be the same length."
      ],
      "code": "names = [\"fennel\", \"pepper\", \"bake\"]\nsizes = [3, 5, 4]\nmain_chest = dict(zip(names, sizes))\nprint(f\"{'dish':<7}{'size':>4}\")\nfor main_locker in main_chest:\n    print(f\"{main_locker:<7}{main_chest[main_locker]:>4}\")",
      "output": "dish   size\nfennel      3\npepper     5\nbake      4",
      "tip": "A pair is enough for dict(). It takes (key, value) pairs."
    },
    "task": "Set {{v:names}} to {{s:\"fennel\"}}, {{s:\"pepper\"}} and {{s:\"bake\"}} and {{v:sizes}} to {{n:4}}, {{n:7}} and {{n:2}}. Turn the lists into one dictionary with {{fn:dict}} and {{fn:zip}}, then print the size for {{s:\"pepper\"}}. Exact output: {{out:7}}.",
    "expected": "7",
    "require": {
      "re": /(?=[\s\S]*\bnames\s*=\s*\[)(?=[\s\S]*\bsizes\s*=\s*\[)(?=[\s\S]*\bdict\s*\(\s*zip\s*\(\s*names\s*,\s*sizes\s*\)\s*\))/,
      "message": "Use dict(zip(names, sizes))."
    },
    "hint": "Use row = dict(zip(names, sizes)), then print(row[\"pepper\"])."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "a record back to a line",
    "ref": {
      "title": "a record back to a line",
      "text": "join() turns fields into one line. The separator is the text before the dot.",
      "code": "\",\".join([row[\"name\"], str(row[\"size\"])])",
      "line": "Join() turns fields into one line"
    },
    "lesson": {
      "lead": "join is the way back from a record to one line of text.",
      "steps": [
        "Make a small list of the fields.",
        "Call \",\".join on it.",
        "Numbers need str() first."
      ],
      "code": "main_drawer = [{\"name\": \"kale\", \"size\": 3}, {\"name\": \"tomato\", \"size\": 5}]\nmain_rack = []\nfor raw_ledger in main_drawer:\n    line = \",\".join([raw_ledger[\"name\"], str(raw_ledger[\"size\"])])\n    main_rack.append(line)\n    print(line)\nprint(\"joined:\", \";\".join(main_rack))",
      "output": "kale,3\ntomato,5\njoined: kale,3;tomato,5",
      "tip": "join needs text. str() makes the number a field."
    },
    "task": "Set {{v:register}} to a record with {{s:\"name\"}} set to {{s:\"bake\"}} and {{s:\"size\"}} set to {{n:9}}. Turn it into one line of text with {{fn:join}}, using a comma between the fields. Print the line. Exact output: {{out:bake,9}}.",
    "expected": "bake,9",
    "require": {
      "re": /(?=[\s\S]*\bregister\s*=\s*\{)(?=[\s\S]*\.join\s*\()(?=[\s\S]*\[["']name["']\])(?=[\s\S]*str\s*\(\s*register\s*\[\s*["']size["']\s*\]\s*\))/,
      "message": "Use .join() on a list of the fields."
    },
    "hint": "Use \",\".join([register[\"name\"], str(register[\"size\"])])."
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "a summary function",
    "ref": {
      "title": "a function for records",
      "text": "Take the rows, do the work, and return a dictionary of answers.",
      "code": "def summary(rows):\n    return {\"count\": len(rows)}",
      "line": "Take the rows, do the work, and return a dictionary of answers"
    },
    "lesson": {
      "lead": "Wrap a report in a function that takes the rows and returns the answers.",
      "steps": [
        "The argument is the list of records.",
        "Do the count and the total inside.",
        "Return a dictionary."
      ],
      "code": "def summary(rows):\n    total = 0\n    for raw_receipt in rows:\n        total = total + raw_receipt[\"size\"]\n    return {\"count\": len(rows), \"total\": total, \"mean\": total / len(rows)}\nreport = summary([{\"size\": 3}, {\"size\": 5}, {\"size\": 4}])\nfor raw_ticket in report:\n    print(f\"{raw_ticket:<6}{report[raw_ticket]:>6}\")",
      "output": "count      3\ntotal     12\nmean     4.0",
      "tip": "One function, one dictionary, any list of records."
    },
    "task": "Write {{fn:summary}} that takes a list of records with {{s:\"size\"}} fields and returns a dictionary with {{s:\"count\"}} set to the number of records and {{s:\"total\"}} set to their size sum. Print the total for a list with sizes {{n:4}} and {{n:6}}. Exact output: {{out:10}}.",
    "expected": "10",
    "require": {
      "re": /def\s+summary[\s\S]*return\s*\{/,
      "message": "Return a dictionary from the function."
    },
    "hint": "Define def summary(rows): add the sizes and return {\"count\": len(rows), \"total\": total}, then print(summary(rows)[\"total\"])."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "a field that will not convert",
    "ref": {
      "title": "a bad field",
      "text": "A messy field breaks int(). try and except keeps the run going.",
      "code": "try:\n    raw_journal = int(text)\nexcept ValueError:\n    raw_journal = 0",
      "line": "A messy field breaks int()"
    },
    "lesson": {
      "lead": "Real data has bad fields. int() stops the program, so wrap it.",
      "steps": [
        "Put int() inside try.",
        "Set a safe value in except ValueError.",
        "Carry on with the rest of the rows."
      ],
      "code": "fields = [\"3\", \"five\", \"7\"]\nraw_parcel = 0\nfor raw_manifest in fields:\n    try:\n        raw_register = int(raw_manifest)\n    except ValueError:\n        raw_register = 0\n        print(f\"{raw_manifest:<5} skipped\")\n    else:\n        raw_parcel = raw_parcel + raw_register\n        print(f\"{raw_manifest:<5} {raw_register:>2}\")\nprint(\"total\", raw_parcel)",
      "output": "3      3\nfive  skipped\n7      7\ntotal 10",
      "tip": "A zero is a guess. A note in the report is better. Pick one and say so."
    },
    "task": "Set {{v:fields}} to the texts {{s:\"5\"}}, {{s:\"many\"}} and {{s:\"2\"}}. Loop over {{v:fields}}. Try converting each with {{fn:int}}; if {{fn:ValueError}} happens, use {{n:0}}. Print each number. Exact output: {{out:5\\n0\\n2}}.",
    "expected": "5\n0\n2",
    "require": {
      "re": /(?=[\s\S]*\bfields\s*=\s*\[)(?=[\s\S]*\bfor\b[\s\S]*\bin\s+fields)(?=[\s\S]*\btry\s*:)(?=[\s\S]*\bexcept\b[\s\S]*ValueError)(?=[\s\S]*\bint\s*\()/,
      "message": "Use try and except ValueError."
    },
    "hint": "Put size = int(text) in try and size = 0 in except ValueError, then print(size)."
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "stock report with a bad row",
    "intro": "Whole-unit exit: clean lines, skip one bad size, number the good rows and total them.",
    "task": "Set {{v:lines}} to the lines with the header {{s:\"name,kind,size\"}}: {{s:\"pencil,desk,4\"}}, {{s:\"eraser,desk,6\"}}, {{s:\"\"}}, {{s:\"ruler,pocket,oops\"}} and {{s:\"tape,pocket,5\"}}. Skip the header and empty lines. Convert size with {{fn:int}} inside try/except and skip rows where that fails. Store each good row with {{s:\"name\"}}, {{s:\"kind\"}}, {{s:\"size\"}} and {{s:\"double\"}} set to size times {{n:2}}. Print each good row with {{fn:enumerate}} starting at {{n:1}} as number, name and double separated by spaces. Build totals of double per kind and print each kind total in the order seen, then the total of all doubles and the number of rows. Exact output: {{out:1 pencil 8\\n2 eraser 12\\n3 tape 10\\ndesk 20\\npocket 10\\n30\\n3}}.",
    "expected": "1 pencil 8\n2 eraser 12\n3 tape 10\ndesk 20\npocket 10\n30\n3",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*(?:\[\s*1\s*:\s*\]|startswith\s*\(\s*["']name))(?=[\s\S]*\btry\s*:)(?=[\s\S]*\bexcept\b[\s\S]*ValueError)(?=[\s\S]*\benumerate\s*\()(?=[\s\S]*\.get\s*\()(?=[\s\S]*\bint\s*\()/,
      "message": "Use int() in try/except, enumerate() for numbering, and get() for kind totals."
    }
  }
];
