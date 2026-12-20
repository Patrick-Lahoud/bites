// Reading real data: messy csv strings, csv.reader and DictReader,
// cleaning fields, missing values, number and fixed date parsing,
// duplicate rows, grouped totals with skipped counts, json lines and
// light pandas checks from StringIO, and an end bar picture.
// 33 lessons, six challenges and the exit last.

export const REALDATA_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "messy text lines",
    "ref": {
      "title": "messy text lines",
      "text": "Real data rarely arrives clean. A fixed sample can have empty strings, the text NA for a missing value, mixed case, extra spaces, extra columns and commas inside quotes.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = \"\"\"name, region, amount, note\n  Ada , North, 1200, \"called, then paid\"\nBen, South, NA, ok\nCHARLIE, east , , \"\"\nDana, North, 850, extra, more\n\"\"\"\nlines = raw_text.strip().splitlines()\nprint(\"header:\", lines[0])",
      "line": "Real data rarely arrives clean"
    },
    "lesson": {
      "lead": "Real data rarely arrives clean. A fixed sample can have empty strings, the text NA for a missing value, mixed case, extra spaces, extra columns and commas inside quotes. Look at the raw lines first, before you trust any field.",
      "steps": [
        "Store a short messy csv sample as one text string.",
        "Print the header and each raw data line.",
        "Show the issue names in a table and print the raw line lengths as a NumPy list."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = \"\"\"name, region, amount, note\n  Ada , North, 1200, \"called, then paid\"\nBen, South, NA, ok\nCHARLIE, east , , \"\"\nDana, North, 850, extra, more\n\"\"\"\nlines = raw_text.strip().splitlines()\nprint(\"raw lines:\", len(lines))\nprint(\"header:\", lines[0])\nfor i in range(1, len(lines)):\n    print(\"row \" + str(i) + \":\", lines[i])\nissues = pd.DataFrame({\"issue\": [\"blank amount\", \"NA text\", \"mixed case\", \"extra spaces\", \"quoted comma\", \"extra column\"], \"seen\": [True, True, True, True, True, True]})\nprint(issues.to_string(index=False))\nprint(\"numpy:\", np.array([len(line) for line in lines]).tolist())\nplt.close(\"all\")",
      "tip": "The header also has spaces after the commas. Row 1 has a quoted comma, row 3 has a blank amount, and row 4 has one field more than the header. Raw text shows all of this before parsing.",
      "output": "raw lines: 5\nheader: name, region, amount, note\nrow 1:   Ada , North, 1200, \"called, then paid\"\nrow 2: Ben, South, NA, ok\nrow 3: CHARLIE, east , , \"\"\nrow 4: Dana, North, 850, extra, more\n       issue  seen\nblank amount  True\n     NA text  True\n  mixed case  True\nextra spaces  True\nquoted comma  True\nextra column  True\nnumpy: [26, 40, 18, 20, 29]\n"
    },
    "task": "Set {{v:raw_text}} to these ledger joined by newlines: {{s:\"code, town, points, note\"}}, {{s:\" X1 , \\\"Cork, IE\\\" , 12 , ok\"}}, {{s:\"Y2, Galway, NA,\"}}, {{s:\"Z3, Sligo, 8, \\\"fast, clean\\\"\"}} and {{s:\"W4, Derry, 15, extra, more\"}}. Set {{v:ledger}} to stripped splitlines of {{v:raw_text}}. Print {{s:\"raw lines:\"}} and the line count, {{s:\"header:\"}} and the first line, and one line {{s:\"row i:\"}} plus the line for each data row. Print a table with columns {{s:\"issue\"}} and {{s:\"seen\"}} for the issues blank points, NA text, mixed case, extra spaces, quoted comma and extra column, all marked {{v:True}}. Print {{s:\"numpy:\"}} with the line lengths as a list. Required output:\n{{out:raw lines: 5\\nheader: code, town, points, note\\nrow 1: x1 , \"cork, ie\" , 12 , ok\\nrow 2: y2, galway, na,\\nrow 3: z3, sligo, 8, \"fast, clean\"\\nrow 4: w4, derry, 15, extra, more\\nissue seen\\nblank points true\\nna text true\\nmixed case true\\nextra spaces true\\nquoted comma true\\nextra column true\\nnumpy: [24, 26, 15, 27, 26]}}",
    "expected": "raw lines: 5\nheader: code, town, points, note\nrow 1: x1 , \"cork, ie\" , 12 , ok\nrow 2: y2, galway, na,\nrow 3: z3, sligo, 8, \"fast, clean\"\nrow 4: w4, derry, 15, extra, more\nissue seen\nblank points true\nna text true\nmixed case true\nextra spaces true\nquoted comma true\nextra column true\nnumpy: [24, 26, 15, 27, 26]",
    "hint": "Use strip and splitlines to get the raw ledger. The header is the first line and the data rows start at line index 1.",
    "require": {
      "re": /(?=[\s\S]*raw_text =)(?=[\s\S]*\.strip\(\)\.splitlines\(\))(?=[\s\S]*issues = pd\.DataFrame)/,
      "message": "Show the raw messy ledger, header, issue table and line lengths."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "read csv rows",
    "ref": {
      "title": "read csv rows",
      "text": "StringIO to split a csv string into rows of fields. A comma inside quotes stays part of one field, so a quoted note with a comma does not add an extra column.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = \"\"\"name,region,amount,note\n  Ada ,North,1200,\"called, then paid\"\nBen,South,NA,ok\n\"\"\"\nrows = list(csv.reader(io.StringIO(raw_text)))\nheader = rows[0]\ndata = rows[1:]",
      "line": "StringIO to split a csv string into rows of fields"
    },
    "lesson": {
      "lead": "Use csv.reader over io.StringIO to split a csv string into rows of fields. A comma inside quotes stays part of one field, so a quoted note with a comma does not add an extra column.",
      "steps": [
        "Store a csv string with a quoted comma in a note.",
        "Read it with csv.reader(io.StringIO(raw_text)).",
        "Print the header, each data row, a table of row lengths and the lengths as a NumPy list."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = \"\"\"name,region,amount,note\n  Ada ,North,1200,\"called, then paid\"\nBen,South,NA,ok\nCHARLIE,east, ,\"\"\nDana,North,850,extra,more\n\"\"\"\nrows = list(csv.reader(io.StringIO(raw_text)))\nheader = rows[0]\ndata = rows[1:]\nprint(\"header:\", header)\nfor i, row in enumerate(data, 1):\n    print(\"row \" + str(i) + \":\", row)\nprint(pd.DataFrame({\"row\": [1, 2, 3, 4], \"fields\": [len(row) for row in data], \"last\": [row[-1] for row in data]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(row) for row in data]).tolist())\nplt.close(\"all\")",
      "tip": "The note called, then paid stays one field because it is inside quotes. csv.reader gives four fields for the first three rows and five for Dana, which has one field too many.",
      "output": "header: ['name', 'region', 'amount', 'note']\nrow 1: ['  Ada ', 'North', '1200', 'called, then paid']\nrow 2: ['Ben', 'South', 'NA', 'ok']\nrow 3: ['CHARLIE', 'east', ' ', '']\nrow 4: ['Dana', 'North', '850', 'extra', 'more']\n row  fields              last\n   1       4 called, then paid\n   2       4                ok\n   3       4                  \n   4       5              more\nnumpy: [4, 4, 4, 5]\n"
    },
    "task": "Set {{v:raw_text}} to a CSV string with header {{s:\"code,town,points,note\"}} and these register joined by newlines: {{s:\" X1 ,\\\"Cork, IE\\\",12,ok\"}}, {{s:\"Y2,Galway,NA,\"}}, {{s:\"Z3,Sligo,8,\\\"fast, clean\\\"\"}} and {{s:\"W4,Derry,15,extra,more\"}}. Read it into {{v:register}} with {{fn:csv.reader}} over {{fn:io.StringIO}}, set {{v:header}} to the first row and {{v:data}} to the rest. Print {{s:\"header:\"}} and the header, one line {{s:\"row i:\"}} plus each data row, a DataFrame with columns {{s:\"row\"}}, {{s:\"fields\"}} and {{s:\"last\"}} using row numbers {{n:1}} to {{n:4}}, field counts and the last field, and {{s:\"numpy:\"}} with field counts as a list. Required output:\n{{out:header: ['code', 'town', 'points', 'note']\\nrow 1: [' x1 ', 'cork, ie', '12', 'ok']\\nrow 2: ['y2', 'galway', 'na', '']\\nrow 3: ['z3', 'sligo', '8', 'fast, clean']\\nrow 4: ['w4', 'derry', '15', 'extra', 'more']\\nrow fields last\\n1 4 ok\\n2 4\\n3 4 fast, clean\\n4 5 more\\nnumpy: [4, 4, 4, 5]}}",
    "expected": "header: ['code', 'town', 'points', 'note']\nrow 1: [' x1 ', 'cork, ie', '12', 'ok']\nrow 2: ['y2', 'galway', 'na', '']\nrow 3: ['z3', 'sligo', '8', 'fast, clean']\nrow 4: ['w4', 'derry', '15', 'extra', 'more']\nrow fields last\n1 4 ok\n2 4\n3 4 fast, clean\n4 5 more\nnumpy: [4, 4, 4, 5]",
    "hint": "Wrap the text in io.StringIO so csv.reader can read lines from memory. list turns the reader into indexable register.",
    "require": {
      "re": /(?=[\s\S]*csv\.reader\(io\.StringIO\(raw_text\)\))(?=[\s\S]*data = register\[1:\])(?=[\s\S]*len\(row\))/,
      "message": "Read CSV register with csv.reader over StringIO and print the header, register, field count table and NumPy list."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "dict rows by header",
    "ref": {
      "title": "dict rows by header",
      "text": "DictReader uses the first row as field names and returns one dict per data row. Access fields by name instead of by position.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = \"\"\"name,region,amount,note\n  Ada ,North,1200,\"called, then paid\"\nBen,South,NA,ok\n\"\"\"\nrecords = list(csv.DictReader(io.StringIO(raw_text)))\nprint(records[0][\"name\"], records[0][\"note\"])",
      "line": "DictReader uses the first row as field names and returns one dict per data row"
    },
    "lesson": {
      "lead": "csv.DictReader uses the first row as field names and returns one dict per data row. Access fields by name instead of by position. A missing trailing field becomes None; extra columns need care.",
      "steps": [
        "Store a csv string with a clean header and a blank trailing field.",
        "Read dict rows with csv.DictReader(io.StringIO(raw_text)).",
        "Print the field names, each record, a table of records and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = \"\"\"name,region,amount,note\n  Ada ,North,1200,\"called, then paid\"\nBen,South,NA,ok\nCHARLIE,east,650\n\"\"\"\nreader = csv.DictReader(io.StringIO(raw_text))\nrecords = list(reader)\nprint(\"fields:\", reader.fieldnames)\nfor record in records:\n    print(record[\"name\"], \"|\", record[\"region\"], \"|\", record[\"amount\"], \"|\", record[\"note\"])\nprint(pd.DataFrame(records).to_string(index=False))\nprint(\"numpy:\", np.array([len(record) for record in records]).tolist())\nplt.close(\"all\")",
      "tip": "The header names become dict keys. Ada's note keeps its comma. CHARLIE has no note field, so DictReader puts None there instead of failing.",
      "output": "fields: ['name', 'region', 'amount', 'note']\n  Ada  | North | 1200 | called, then paid\nBen | South | NA | ok\nCHARLIE | east | 650 | None\n   name region amount              note\n   Ada   North   1200 called, then paid\n    Ben  South     NA                ok\nCHARLIE   east    650              None\nnumpy: [4, 4, 4]\n"
    },
    "task": "Set {{v:csv_text}} to a CSV string with header {{s:\"code,town,points\"}} and roster {{s:\"A1,Cork,12\"}}, {{s:\"B2,Galway\"}} and {{s:\"C3,Sligo,8,extra\"}}. Read {{v:roster}} with {{fn:csv.DictReader}} over {{fn:io.StringIO}}. Print {{s:\"row count:\"}} and the count, {{s:\"first:\"}} and the first dict, {{s:\"short row town:\"}} and the town of the short row, {{s:\"extras:\"}} and the extra value stored under key {{v:None}}, a DataFrame with columns {{s:\"code\"}}, {{s:\"town\"}} and {{s:\"points\"}}, and {{s:\"numpy:\"}} with parsed integer points for roster that have points as a list. Required output:\n{{out:row count: 3\\nfirst: {'code': 'a1', 'town': 'cork', 'points': '12'}\\nshort row town: galway\\nextras: ['extra']\\ncode town points\\na1 cork 12\\nb2 galway none\\nc3 sligo 8\\nnumpy: [12, 8]}}",
    "expected": "row count: 3\nfirst: {'code': 'a1', 'town': 'cork', 'points': '12'}\nshort row town: galway\nextras: ['extra']\ncode town points\na1 cork 12\nb2 galway none\nc3 sligo 8\nnumpy: [12, 8]",
    "hint": "DictReader uses the header for keys. A missing trailing field becomes None and extra columns land under the None key.",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader\(io\.StringIO\(csv_text\)\))(?=[\s\S]*roster\[1\]\["town"\])(?=[\s\S]*roster\[2\]\[None\])/,
      "message": "Use csv.DictReader to read roster by header name and show missing and extra fields."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "wrong field counts",
    "ref": {
      "title": "wrong field counts",
      "text": "A csv row can have too few fields or too many fields compared with the header. reader, compare len(row) with len(header).",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = list(csv.reader(io.StringIO(raw_text)))\nheader = rows[0]\nfor row in rows[1:]:\n    if len(row) < len(header):\n        status = \"short\"\n    elif len(row) > len(header):\n        status = \"long\"\n    else:\n        status = \"ok\"",
      "line": "A csv row can have too few fields or too many fields compared with the header"
    },
    "lesson": {
      "lead": "A csv row can have too few fields or too many fields compared with the header. With csv.reader, compare len(row) with len(header). With DictReader, a short row gets None and extra fields go under the key None.",
      "steps": [
        "Make a csv string with one short row and one long row.",
        "Compare each row length with the header length and give it a status.",
        "Show the DictReader result for the short and long rows, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = \"\"\"name,region,amount,note\nAda,North,1200,ok\nBen,South,NA\nCharlie,east,650,ok,extra\nDana,North,850,ok\n\"\"\"\nrows = list(csv.reader(io.StringIO(raw_text)))\nheader = rows[0]\nreport = []\nfor visits, row in enumerate(rows[1:], 1):\n    if len(row) < len(header):\n        status = \"short\"\n    elif len(row) > len(header):\n        status = \"long\"\n    else:\n        status = \"ok\"\n    report.append({\"row\": visits, \"fields\": len(row), \"status\": status})\ndict_rows = list(csv.DictReader(io.StringIO(raw_text)))\nprint(\"short note:\", dict_rows[1][\"note\"])\nprint(\"long extra:\", dict_rows[2][None])\nprint(pd.DataFrame(report).to_string(index=False))\nprint(\"numpy:\", np.array([logs[\"fields\"] for logs in report]).tolist())\nplt.close(\"all\")",
      "tip": "Ben has only three fields, so DictReader gives note None. Charlie has five fields, so the last one lands under the None key as a list. Both rows need a clear decision before cleaning.",
      "output": "short note: None\nlong extra: ['extra']\n row  fields status\n   1       4     ok\n   2       3  short\n   3       5   long\n   4       4     ok\nnumpy: [4, 3, 5, 4]\n"
    },
    "task": "Set {{v:raw_text}} to a CSV string with header {{s:\"name,region,amount,note\"}} and rows {{s:\"Ada,north,1200,ok\"}}, {{s:\"Ben,south,NA\"}}, {{s:\"Charlie,east,700,ok,extra\"}}, {{s:\"Dana,north,850,ok\"}} and {{s:\"Eve,west\"}} joined by newlines. Read with {{fn:csv.reader}} over {{fn:io.StringIO}}, split header and data, and compare each row length with the header length. Print {{s:\"short:\"}} and the short count, {{s:\"long:\"}} and the long count, a DataFrame with row, fields and status columns, and {{s:\"numpy:\"}} with row lengths as a list. Required output:\n{{out:short: 2 long: 1\\nrow fields status\\n1 4 ok\\n2 3 short\\n3 5 long\\n4 4 ok\\n5 2 short\\nnumpy: [4, 3, 5, 4, 2]}}",
    "expected": "short: 2 long: 1\nrow fields status\n1 4 ok\n2 3 short\n3 5 long\n4 4 ok\n5 2 short\nnumpy: [4, 3, 5, 4, 2]",
    "hint": "Compare len of each row with len of the header. A smaller row is short, a larger row is long and an equal row is ok.",
    "require": {
      "re": /(?=[\s\S]*csv\.reader\(io\.StringIO\(raw_text\)\))(?=[\s\S]*len\(header\))(?=[\s\S]*status\.count\("short"\))/,
      "message": "Compare each row width with the header width and print the status table and counts."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "quoted comma fields",
    "ref": {
      "title": "quoted comma fields",
      "text": "A plain split on commas breaks when a field has a quoted comma. reader understands quotes and keeps the comma inside one field.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnaive = line.split(\",\")\nproper = next(csv.reader([line]))\nprint(\"naive fields:\", len(naive), \"proper fields:\", len(proper))",
      "line": "A plain split on commas breaks when a field has a quoted comma"
    },
    "lesson": {
      "lead": "A plain split on commas breaks when a field has a quoted comma. csv.reader understands quotes and keeps the comma inside one field. Compare both methods on the same fixed lines.",
      "steps": [
        "Store a csv string with quoted notes that contain commas.",
        "Split each data line with .split(\",\") and with csv.reader.",
        "Print the field counts and note text from both methods, then a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw_text = \"\"\"name,note,amount\nAda,\"called, then paid\",1200\nBen,\"two, small, notes\",NA\n\"\"\"\nlines = raw_text.strip().splitlines()[1:]\nrows = []\nfor traces, line in enumerate(lines, 1):\n    naive = line.split(\",\")\n    proper = next(csv.reader([line]))\n    rows.append({\"row\": traces, \"naive\": len(naive), \"proper\": len(proper), \"note\": proper[1]})\nprint(pd.DataFrame(rows).to_string(index=False))\nprint(\"numpy:\", np.array([events[\"naive\"] for events in rows] + [events[\"proper\"] for events in rows]).tolist())\nplt.close(\"all\")",
      "tip": "Naive split gives Ada four fields and Ben five fields because it splits the notes at their commas. csv.reader gives three fields for both and keeps each note whole.",
      "output": " row  naive  proper              note\n   1      4       3 called, then paid\n   2      5       3 two, small, notes\nnumpy: [4, 5, 3, 3]\n"
    },
    "task": "Set {{v:csv_text}} to a CSV string with header {{s:\"name,note\"}} and rows {{s:\"Ada,\\\"called, then paid\\\"\"}} and {{s:\"Ben,ok\"}}. Split the first data line with plain {{fn:str.split}} on commas and store it in {{v:plain}}. Parse the CSV with {{fn:csv.reader}} over {{fn:io.StringIO}} and take the first data catalog in {{v:catalog}}. Print {{s:\"plain:\"}} and {{v:plain}}, {{s:\"plain fields:\"}} and its length, {{s:\"csv:\"}} and {{v:catalog}}, {{s:\"csv fields:\"}} and its length, a DataFrame with method and fields columns, and {{s:\"numpy:\"}} with both field counts. Required output:\n{{out:plain: ['ada', '\"called', ' then paid\"']\\nplain fields: 3\\ncsv: ['ada', 'called, then paid']\\ncsv fields: 2\\nmethod fields\\nplain split 3\\ncsv reader 2\\nnumpy: [3, 2]}}",
    "expected": "plain: ['ada', '\"called', ' then paid\"']\nplain fields: 3\ncsv: ['ada', 'called, then paid']\ncsv fields: 2\nmethod fields\nplain split 3\ncsv reader 2\nnumpy: [3, 2]",
    "hint": "A plain split sees the comma inside quotes and makes too many fields. csv.reader keeps the quoted comma in one field.",
    "require": {
      "re": /(?=[\s\S]*\.split\(","\))(?=[\s\S]*csv\.reader\(io\.StringIO\(csv_text\)\))/,
      "message": "Compare a plain comma split with csv.reader on a quoted comma field and print both field counts."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "messy rows audit",
    "intro": "Look at a messy csv string and count its trouble spots. Read the rows with csv.reader from StringIO, then count blank or NA fields, fields with extra spaces, fields with uppercase letters, values with a comma inside, and rows with the wrong number of fields.",
    "task": "Set {{v:raw_text}} to a CSV string with header {{s:\"name, region, amount, note\"}} and rows {{s:\" Ada ,North,\\\"1,200\\\",\\\"called, then paid\\\"\"}}, {{s:\"Ben,South,NA,ok\"}}, {{s:\"CHARLIE,east, ,\\\"\\\"\"}}, {{s:\"Dana,North,850,extra,more\"}}, {{s:\"Eve,West\"}} and {{s:\"Frank,South,300,ok\"}} joined by newlines. Parse with {{fn:csv.reader}} over {{fn:io.StringIO}}. Print {{s:\"raw lines:\"}} and the data row count, {{s:\"field counts:\"}} and the row width list, a DataFrame with columns row, fields and status using ok, short or long, a table with columns {{s:\"issue\"}} and {{s:\"seen\"}} for blank field, NA text, mixed case, extra spaces, quoted comma and extra column all true, and {{s:\"numpy:\"}} with the row widths. Required output:\n{{out:raw lines: 6\\nfield counts: [4, 4, 4, 5, 2, 4]\\nrow fields status\\n1 4 ok\\n2 4 ok\\n3 4 ok\\n4 5 long\\n5 2 short\\n6 4 ok\\nissue seen\\nblank field true\\nna text true\\nmixed case true\\nextra spaces true\\nquoted comma true\\nextra column true\\nnumpy: [4, 4, 4, 5, 2, 4]}}",
    "expected": "raw lines: 6\nfield counts: [4, 4, 4, 5, 2, 4]\nrow fields status\n1 4 ok\n2 4 ok\n3 4 ok\n4 5 long\n5 2 short\n6 4 ok\nissue seen\nblank field true\nna text true\nmixed case true\nextra spaces true\nquoted comma true\nextra column true\nnumpy: [4, 4, 4, 5, 2, 4]",
    "require": {
      "re": /(?=[\s\S]*csv\.reader\(io\.StringIO\(raw_text\)\))(?=[\s\S]*"field counts:")(?=[\s\S]*"extra column")/,
      "message": "Read the messy CSV, print field counts, row status, issues table and widths."
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "clean your own names",
    "ref": {
      "title": "spaces and case",
      "text": "Text fields often arrive with spaces around them or with mixed case. lower() before you compare, group or match values.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncleaned = value.strip().lower()\nprint(\"raw: [\" + value + \"] cleaned: [\" + cleaned + \"]\")",
      "line": "Text fields often arrive with spaces around them or with mixed case"
    },
    "lesson": {
      "lead": "Text fields often arrive with spaces around them or with mixed case. Strip the spaces with .strip() and fix case with .lower() before you compare, group or match values.",
      "steps": [
        "Store four text values with extra spaces and mixed case.",
        "Clean each value with .strip().lower().",
        "Print the before and after values, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nvalues = [\"  Ada \", \"BEN\", \" charlie\", \"DANA \"]\ncleaned = [value.strip().lower() for value in values]\nprint(\"raw:\", values)\nprint(\"cleaned:\", cleaned)\nprint(pd.DataFrame({\"raw\": values, \"cleaned\": cleaned}).to_string(index=False))\nprint(\"numpy:\", np.array([len(value) for value in cleaned]).tolist())\nplt.close(\"all\")",
      "tip": "Ada and DANA lose their outer spaces, and BEN becomes ben. The cleaned values are ready for matching and grouping because two versions of the same word now look the same.",
      "output": "raw: ['  Ada ', 'BEN', ' charlie', 'DANA ']\ncleaned: ['ada', 'ben', 'charlie', 'dana']\n     raw cleaned\n    Ada      ada\n     BEN     ben\n charlie charlie\n   DANA     dana\nnumpy: [3, 3, 7, 4]\n"
    },
    "task": "Pick three of your own names with extra spaces and mixed capitals. Set {{v:names}} to your list, clean each one with {{fn:str.strip}} and {{fn:str.lower}} into {{v:cleaned}}, print the original list and the cleaned list, then print a short sentence about your cleaned names. Use {{fn:print}}.",
    "expected": "",
    "hint": "Write cleaned = [name.strip().lower() for name in names], then print both lists.",
    "require": {
      "re": /(?=[\s\S]*\.strip\s*\()(?=[\s\S]*\.lower\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Clean each name with strip() and lower(), then print your lists."
    },
    "intro": "Free choice. Pick your own messy names and clean spaces and capitals.",
    "open": true
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "check fields first",
    "ref": {
      "title": "check fields first",
      "text": "Before you use a field, check it. A blank field, spaces only, None or text such as NA, N/A or a dash should become None.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(boards):\n    if boards is None:\n        return None\n    text = str(boards).strip().lower()\n    if text in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return text",
      "line": "Before you use a field, check it"
    },
    "lesson": {
      "lead": "Before you use a field, check it. A blank field, spaces only, None or text such as NA, N/A or a dash should become None. A small helper keeps that check in one place.",
      "steps": [
        "Define clean_field returning None for blank, spaces, missing markers and None.",
        "Run it over a fixed list of raw fields.",
        "Print the raw and cleaned values, good and missing counts, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(panels):\n    if panels is None:\n        return None\n    text = str(panels).strip().lower()\n    if text in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return text\nraw = [\" North \", \"NA\", \"\", \"  \", \"-\", \"east\", None]\ncleaned = [clean_field(panels) for panels in raw]\ngood = sum(1 for panels in cleaned if panels is not None)\nmissing = len(cleaned) - good\nprint(\"raw:\", raw)\nprint(\"cleaned:\", cleaned)\nprint(\"good:\", good, \"missing:\", missing)\nprint(pd.DataFrame({\"raw\": raw, \"clean\": cleaned}).to_string(index=False))\nprint(\"numpy:\", np.array([good, missing]).tolist())\nplt.close(\"all\")",
      "tip": "clean_field returns None for NA, empty text, spaces, a dash and None. It returns north for North with spaces. Now every caller gets the same answer for a missing field.",
      "output": "raw: [' North ', 'NA', '', '  ', '-', 'east', None]\ncleaned: ['north', None, None, None, None, 'east', None]\ngood: 2 missing: 5\n    raw clean\n North  north\n     NA  None\n         None\n         None\n      -  None\n   east  east\n   None  None\nnumpy: [2, 5]\n"
    },
    "task": "Write {{fn:clean_field}} with parameter {{v:inventory}} that returns {{v:None}} for {{v:None}}, returns {{v:None}} for blank text or the missing markers NA, N/A and a dash, and otherwise returns the stripped text. Test it on {{s:\" Ada \"}}, {{s:\"\"}}, {{s:\"NA\"}}, {{s:\"n/a\"}}, {{s:\"-\"}}, {{v:None}} and {{s:\" Ely \"}}. Print {{s:\"cleaned:\"}} and the results, {{s:\"missing count:\"}} and how many are missing, a DataFrame with raw and cleaned columns, and {{s:\"numpy:\"}} with missing flags as a list where missing is {{n:1}} and kept is {{n:0}}. Required output:\n{{out:cleaned: ['ada', none, none, none, none, none, 'Ely']\\nmissing count: 5\\nraw cleaned\\nada ada\\nnone\\nna none\\nn/a none\\n- none\\nnone none\\nEly Ely\\nnumpy: [0, 1, 1, 1, 1, 1, 0]}}",
    "expected": "cleaned: ['ada', none, none, none, none, none, 'Ely']\nmissing count: 5\nraw cleaned\nada ada\nnone\nna none\nn/a none\n- none\nnone none\nEly Ely\nnumpy: [0, 1, 1, 1, 1, 1, 0]",
    "hint": "Check for None first. Then strip the text and test whether it is empty or in the missing marker list.",
    "require": {
      "re": /(?=[\s\S]*def clean_field\(inventory\):)(?=[\s\S]*"n.a")(?=[\s\S]*"missing count:")/,
      "message": "Write clean_field that normalizes blank and missing markers to None and print the results and flags."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "blank or NA",
    "ref": {
      "title": "blank or NA",
      "text": "An empty string and the text NA can both mean missing data. Plain truthiness is not enough: an empty string is false, but the text NA is true.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nis_missing = \"\"\nis_na = \"NA\"\nprint(\"empty truthy:\", bool(is_missing), \"NA truthy:\", bool(is_na))\ncleaned = clean_field(is_na)",
      "line": "An empty string and the text NA can both mean missing data"
    },
    "lesson": {
      "lead": "An empty string and the text NA can both mean missing data. Plain truthiness is not enough: an empty string is false, but the text NA is true. Normalize both to None before you use a value.",
      "steps": [
        "List raw values with empty text, spaces, NA forms, a dash, zero and a real word.",
        "Clean each value with clean_field so missing markers become None.",
        "Show truthiness checks, cleaned values, good and missing counts, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(value):\n    if value is None:\n        return None\n    text = str(value).strip().lower()\n    if text in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return text\nraw = [\"\", \"  \", \"NA\", \"na\", \"N/A\", \"-\", \"0\", \"North\"]\ncleaned = [clean_field(value) for value in raw]\ngood = sum(1 for value in cleaned if value is not None)\nmissing = len(cleaned) - good\nprint(\"empty truthy:\", bool(raw[0]), \"NA truthy:\", bool(raw[2]))\nprint(\"cleaned:\", cleaned)\nprint(\"good:\", good, \"missing:\", missing)\nprint(pd.DataFrame({\"raw\": raw, \"clean\": cleaned}).to_string(index=False))\nprint(\"numpy:\", np.array([good, missing]).tolist())\nplt.close(\"all\")",
      "tip": "Both the empty string and the text NA become None. The string \"0\" is not missing, so it stays \"0\". Normalizing first keeps later checks simple.",
      "output": "empty truthy: False NA truthy: True\ncleaned: [None, None, None, None, None, None, '0', 'north']\ngood: 2 missing: 6\n  raw clean\n       None\n       None\n   NA  None\n   na  None\n  N/A  None\n    -  None\n    0     0\nNorth north\nnumpy: [2, 6]\n"
    },
    "task": "Set {{v:stock}} to {{s:\"\"}}, {{s:\"NA\"}}, {{s:\"  \"}}, {{s:\"0\"}} and {{s:\"done\"}}. Write {{fn:normalize}} that returns {{v:None}} for blank text or missing markers NA, N/A and a dash, and otherwise returns the stripped text. Compare plain {{fn:bool}} truth with {{v:normalize}} results. Print {{s:\"plain truth:\"}} and the boolean list, {{s:\"normalized:\"}} and the normalized list, {{s:\"plain true count:\"}} and its count, {{s:\"normalized missing:\"}} and the missing count, {{s:\"kept count:\"}} and the kept count, a DataFrame with raw, plain and normalized columns, and {{s:\"numpy:\"}} with the three counts. Required output:\n{{out:plain truth: [false, true, true, true, true]\\nnormalized: [none, none, none, '0', 'done']\\nplain true count: 4\\nnormalized missing: 3\\nkept count: 2\\nraw plain normalized\\nfalse none\\nna true none\\ntrue none\\n0 true 0\\ndone true done\\nnumpy: [4, 3, 2]}}",
    "expected": "plain truth: [false, true, true, true, true]\nnormalized: [none, none, none, '0', 'done']\nplain true count: 4\nnormalized missing: 3\nkept count: 2\nraw plain normalized\nfalse none\nna true none\ntrue none\n0 true 0\ndone true done\nnumpy: [4, 3, 2]",
    "hint": "bool of the text NA is True, but normalize turns it into None. A non-empty value like 0 stays kept.",
    "require": {
      "re": /(?=[\s\S]*def normalize\(value\):)(?=[\s\S]*bool\(value\))(?=[\s\S]*"normalized missing:")/,
      "message": "Compare plain bool truth with a normalize helper that returns None for blank or missing markers."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "to_number helper",
    "ref": {
      "title": "to number helper",
      "text": "Write a small to_number helper that returns None for blank or missing text and a float for a valid number. One helper gives every row the same rule, so bad text never reaches your arithmetic.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    try:\n        return float(cleaned)\n    except ValueError:\n        return None",
      "line": "Write a small to_number helper that returns None for blank or missing text and a float for a…"
    },
    "lesson": {
      "lead": "Write a small to_number helper that returns None for blank or missing text and a float for a valid number. One helper gives every row the same rule, so bad text never reaches your arithmetic.",
      "steps": [
        "Define to_number with missing checks and float conversion inside try/except.",
        "Run it over numbers, a decimal, NA, blank and bad text.",
        "Print parsed values, good and skipped counts, the sum, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    try:\n        return float(cleaned)\n    except ValueError:\n        return None\nraw = [\"12\", \"7.5\", \"NA\", \"\", \"abc\", \"0\"]\nparsed = [to_number(value) for value in raw]\ngood = [number for number in parsed if number is not None]\nskipped = len(parsed) - len(good)\nprint(\"parsed:\", parsed)\nprint(\"good:\", len(good), \"skipped:\", skipped, \"sum:\", sum(good))\nprint(pd.DataFrame({\"raw\": raw, \"parsed\": parsed}).to_string(index=False))\nprint(\"numpy:\", np.array([sum(good), len(good), skipped]).tolist())\nplt.close(\"all\")",
      "tip": "NA, blank and abc become None; 12 and 7.5 become floats; 0 becomes 0.0 and stays a valid value. You can now sum only the good numbers and report how many were skipped.",
      "output": "parsed: [12.0, 7.5, None, None, None, 0.0]\ngood: 3 skipped: 3 sum: 19.5\nraw  parsed\n 12    12.0\n7.5     7.5\n NA     NaN\n        NaN\nabc     NaN\n  0     0.0\nnumpy: [19.5, 3.0, 3.0]\n"
    },
    "task": "Write {{fn:to_number}} with parameter {{v:shipments}} that returns {{v:None}} for missing text or missing markers NA, N/A and a dash, removes commas, treats a trailing percent sign as a number divided by {{n:100}}, and returns a float or {{v:None}} on bad text. Test it on {{s:\"1,200\"}}, {{s:\"45.5\"}}, {{s:\"15%\"}}, {{s:\"NA\"}}, {{s:\"\"}}, {{s:\"bad\"}} and {{s:\"-3\"}}. Print {{s:\"parsed:\"}} and the result list, {{s:\"valid:\"}} and the valid count, {{s:\"sum:\"}} and their sum, a DataFrame with raw and parsed columns, and {{s:\"numpy:\"}} with the valid numbers as a list. Required output:\n{{out:parsed: [1200.0, 45.5, 0.15, none, none, none, -3.0]\\nvalid: 4\\nsum: 1242.65\\nraw parsed\\n1,200 1200.00\\n45.5 45.50\\n15% 0.15\\nna nan\\nnan\\nbad nan\\n-3 -3.00\\nnumpy: [1200.0, 45.5, 0.15, -3.0]}}",
    "expected": "parsed: [1200.0, 45.5, 0.15, none, none, none, -3.0]\nvalid: 4\nsum: 1242.65\nraw parsed\n1,200 1200.00\n45.5 45.50\n15% 0.15\nna nan\nnan\nbad nan\n-3 -3.00\nnumpy: [1200.0, 45.5, 0.15, -3.0]",
    "hint": "Handle the missing markers first, then check for a trailing percent sign before converting the cleaned text.",
    "require": {
      "re": /(?=[\s\S]*def to_number\(shipments\):)(?=[\s\S]*endswith\("%"\))(?=[\s\S]*replace\(",", ""\))/,
      "message": "Write to_number with missing checks, commas and percent support, then print the parsed values and sum."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "skip missing or crash",
    "ref": {
      "title": "skip missing or crash",
      "text": "If you skip to_number, bad values travel into your math. The text NA is truthy, float(NA) raises ValueError, and a None value breaks addition or rounding with TypeError.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nprint(\"NA truthy:\", bool(\"NA\"))\ntry:\n    float(\"NA\")\nexcept ValueError as atlases:\n    print(\"float on NA:\", type(atlases).__name__)\ntotal = 12.0 + None",
      "line": "If you skip to_number, bad values travel into your math"
    },
    "lesson": {
      "lead": "If you skip to_number, bad values travel into your math. The text NA is truthy, float(NA) raises ValueError, and a None value breaks addition or rounding with TypeError. Catch these at the field, not at the total.",
      "steps": [
        "Show that NA is truthy and that float(NA) raises ValueError.",
        "Show that adding or rounding None raises TypeError.",
        "Parse the same raw list with to_number, skip None and print the safe total, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    try:\n        return float(cleaned)\n    except ValueError:\n        return None\nraw = [\"12\", \"NA\", \"\", \"8\"]\nprint(\"NA truthy:\", bool(\"NA\"))\ntry:\n    float(\"NA\")\nexcept ValueError as maps:\n    print(\"float on NA:\", type(maps).__name__)\ntry:\n    round(None, 2)\nexcept TypeError as maps:\n    print(\"round None:\", type(maps).__name__)\nparsed = [to_number(value) for value in raw]\nkept = [number for number in parsed if number is not None]\nskipped = len(parsed) - len(kept)\nprint(\"parsed:\", parsed)\nprint(\"kept:\", kept, \"skipped:\", skipped, \"total:\", sum(kept))\nprint(pd.DataFrame({\"raw\": raw, \"parsed\": parsed}).to_string(index=False))\nprint(\"numpy:\", np.array([sum(kept), len(kept), skipped]).tolist())\nplt.close(\"all\")",
      "tip": "The unsafe calls fail, but you catch the errors to see their names. The safe path skips None and still gives the total 20.0 from 12 and 8, with two rows skipped.",
      "output": "NA truthy: True\nfloat on NA: ValueError\nround None: TypeError\nparsed: [12.0, None, None, 8.0]\nkept: [12.0, 8.0] skipped: 2 total: 20.0\nraw  parsed\n 12    12.0\n NA     NaN\n        NaN\n  8     8.0\nnumpy: [20.0, 2.0, 2.0]\n"
    },
    "task": "Set {{v:amounts}} to {{s:\"1200\"}}, {{s:\"NA\"}}, {{s:\"\"}}, {{s:\"45.5\"}} and {{s:\"bad\"}}. Define a small {{fn:to_number}} helper that skips missing pieces and bad text by returning {{v:None}}. Parse every amount into {{v:parsed}}, keep only non-None values in {{v:kept}}, and collect the raw text of skipped values. Print {{s:\"raw:\"}} and the raw list, {{s:\"values:\"}} and the kept values, {{s:\"skipped:\"}} and the skipped raw values, {{s:\"total:\"}} and their sum, {{s:\"count:\"}} and the kept count, {{s:\"average:\"}} and the average, a DataFrame with raw and kept columns, and {{s:\"numpy:\"}} with the kept values. Required output:\n{{out:raw: ['1200', 'na', '', '45.5', 'bad']\\nvalues: [1200.0, 45.5]\\nskipped: ['na', '', 'bad']\\ntotal: 1245.5\\ncount: 2\\naverage: 622.75\\nraw kept\\n1200 1200.0\\nna nan\\nnan\\n45.5 45.5\\nbad nan\\nnumpy: [1200.0, 45.5]}}",
    "expected": "raw: ['1200', 'na', '', '45.5', 'bad']\nvalues: [1200.0, 45.5]\nskipped: ['na', '', 'bad']\ntotal: 1245.5\ncount: 2\naverage: 622.75\nraw kept\n1200 1200.0\nna nan\nnan\n45.5 45.5\nbad nan\nnumpy: [1200.0, 45.5]",
    "hint": "Parse each raw amount once. Use the parsed list to decide both the kept values and which raw text was skipped.",
    "require": {
      "re": /(?=[\s\S]*def to_number\(value\):)(?=[\s\S]*skipped = )(?=[\s\S]*"average:")/,
      "message": "Parse amounts safely, skip missing and bad values, then print the kept values, skipped text and average."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "blank field parser fix",
    "intro": "A simple parser that calls float(record[\"amount\"]) crashes with ValueError on a blank field or on the text NA. Fix it with clean_field and to_number so bad amounts become None, good rows stay, and skipped rows are counted.",
    "task": "Set {{v:csv_text}} to a CSV string with header {{s:\"name,region,amount,note\"}} and rows {{s:\" Ada ,North,1200,\\\"called, then paid\\\"\"}}, {{s:\"Ben,South,,ok\"}}, {{s:\"Charlie,east,NA,bad\"}}, {{s:\"Dana,North,850.5,ok\"}} and {{s:\"Eve,West,bad,bad\"}} joined by newlines. Read records with {{fn:csv.DictReader}} over {{fn:io.StringIO}}. Clean name and region with strip, and parse amounts with a helper that handles commas and returns {{v:None}} for blank or bad values. Refuse bad amounts as {{s:\"blank amount\"}} for empty text, {{s:\"missing amount\"}} for NA or missing markers, or {{s:\"bad amount\"}} otherwise, and refuse missing names or regions as {{s:\"missing field\"}}. Keep good rows as dicts with name, region and amount. Print {{s:\"kept names:\"}} and the kept names, {{s:\"refused:\"}} and the list of name and reason pairs, {{s:\"valid count:\"}} with the kept count and {{s:\"refused count:\"}} with the refused count on one line, a DataFrame with name, region and amount columns, and {{s:\"numpy:\"}} with kept amounts as a list. Required output:\n{{out:kept names: ['ada', 'dana']\\nrefused: [('ben', 'blank amount'), ('charlie', 'missing amount'), ('eve', 'bad amount')]\\nvalid count: 2 refused count: 3\\nname region amount\\nada north 1200.0\\ndana north 850.5\\nnumpy: [1200.0, 850.5]}}",
    "expected": "kept names: ['ada', 'dana']\nrefused: [('ben', 'blank amount'), ('charlie', 'missing amount'), ('eve', 'bad amount')]\nvalid count: 2 refused count: 3\nname region amount\nada north 1200.0\ndana north 850.5\nnumpy: [1200.0, 850.5]",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader\(io\.StringIO\(csv_text\)\))(?=[\s\S]*"blank amount")(?=[\s\S]*"missing amount")(?=[\s\S]*"bad amount")/,
      "message": "Read DictReader records, clean text fields, refuse blank, missing or bad amounts and print the kept rows and reasons."
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "int or float",
    "ref": {
      "title": "int or float",
      "text": "Use int for whole counts and float for measured amounts. int(\"12\") gives 12, float(\"12\") gives 12.0, and int(\"12.5\") raises ValueError. Pick the type that matches the meaning of the field.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nprint(\"int:\", int(\"12\"), type(int(\"12\")).__name__)\nprint(\"float:\", float(\"12\"), type(float(\"12\")).__name__)\nprint(\"decimal float:\", float(\"12.5\"))",
      "line": "Use int for whole counts and float for measured amounts"
    },
    "lesson": {
      "lead": "Use int for whole counts and float for measured amounts. int(\"12\") gives 12, float(\"12\") gives 12.0, and int(\"12.5\") raises ValueError. Pick the type that matches the meaning of the field.",
      "steps": [
        "Show int and float parsing of whole text and decimals.",
        "Show that int() rejects decimal text with ValueError.",
        "Parse amounts with to_number, keep valid floats, then print a whole total, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    try:\n        return float(cleaned)\n    except ValueError:\n        return None\nbriefs = [\"12\", \"12.5\", \"NA\", \"8\"]\nprint(\"int 12:\", int(\"12\"), \"float 12:\", float(\"12\"), \"float 12.5:\", float(\"12.5\"))\ntry:\n    int(\"12.5\")\nexcept ValueError as digests:\n    print(\"int on decimal:\", type(digests).__name__)\nparsed = [to_number(value) for value in briefs]\nvalid = [amount for amount in parsed if amount is not None]\nprint(\"parsed:\", parsed)\nprint(\"sum:\", sum(valid), \"whole total:\", int(sum(valid)))\nprint(pd.DataFrame({\"raw\": briefs, \"parsed\": parsed}).to_string(index=False))\nprint(\"numpy:\", np.array([sum(valid), len(valid)]).tolist())\nplt.close(\"all\")",
      "tip": "Whole counts belong in int, while amounts can have decimals and belong in float. parse amounts with to_number, then convert only a final whole total with int() when you need a count.",
      "output": "int 12: 12 float 12: 12.0 float 12.5: 12.5\nint on decimal: ValueError\nparsed: [12.0, 12.5, None, 8.0]\nsum: 32.5 whole total: 32\n raw  parsed\n  12    12.0\n12.5    12.5\n  NA     NaN\n   8     8.0\nnumpy: [32.5, 3.0]\n"
    },
    "task": "Set {{v:bookings}} to {{s:\"12\"}}, {{s:\"12.5\"}}, {{s:\"7\"}} and {{s:\"abc\"}}. Write {{fn:try_int}} using {{fn:int}} inside try and except {{fn:ValueError}}, and {{fn:try_float}} using {{fn:float}} the same way, both returning {{v:None}} on failure. Parse every value with both helpers. Print {{s:\"int results:\"}} and the int list, {{s:\"float results:\"}} and the float list, {{s:\"int on 12.5:\"}} and the int result for {{s:\"12.5\"}}, {{s:\"float on 12.5:\"}} and the float result for {{s:\"12.5\"}}, a DataFrame with input, int and float columns, and {{s:\"numpy:\"}} with the valid float results as a list. Required output:\n{{out:int results: [12, none, 7, none]\\nfloat results: [12.0, 12.5, 7.0, none]\\nint on 12.5: none\\nfloat on 12.5: 12.5\\ninput int float\\n12 12.0 12.0\\n12.5 nan 12.5\\n7 7.0 7.0\\nabc nan nan\\nnumpy: [12.0, 12.5, 7.0]}}",
    "expected": "int results: [12, none, 7, none]\nfloat results: [12.0, 12.5, 7.0, none]\nint on 12.5: none\nfloat on 12.5: 12.5\ninput int float\n12 12.0 12.0\n12.5 nan 12.5\n7 7.0 7.0\nabc nan nan\nnumpy: [12.0, 12.5, 7.0]",
    "hint": "int rejects text with a decimal point while float accepts both decimals and whole numbers.",
    "require": {
      "re": /(?=[\s\S]*def try_int\(text\):)(?=[\s\S]*def try_float\(text\):)(?=[\s\S]*except ValueError:)/,
      "message": "Write try_int and try_float helpers and compare their results on whole, decimal and bad text."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "thousands separators",
    "ref": {
      "title": "thousands separators",
      "text": "Amounts in csv files often carry thousands separators, often inside quoted fields. Remove commas from the number text before float().",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncleaned = cleaned.replace(\",\", \"\")\ncsv_text = \"\"\"region,amount\nnorth,\"1,200\"\n\"\"\"\nrows = list(csv.reader(io.StringIO(csv_text)))",
      "line": "Amounts in csv files often carry thousands separators, often inside quoted fields"
    },
    "lesson": {
      "lead": "Amounts in csv files often carry thousands separators, often inside quoted fields. Remove commas from the number text before float(). Keep the missing-value check first.",
      "steps": [
        "Extend to_number to remove commas before float().",
        "Read a small csv string with quoted thousand amounts from StringIO.",
        "Parse each amount, print valid total and counts, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    try:\n        return float(cleaned)\n    except ValueError:\n        return None\ncsv_text = \"\"\"region,amount\nnorth,\"1,200\"\nsouth,\"2,350.5\"\nwest,NA\n\"\"\"\nrows = list(csv.reader(io.StringIO(csv_text)))[1:]\nparsed = [to_number(bulletins[1]) for bulletins in rows]\nvalid = [amount for amount in parsed if amount is not None]\nskipped = len(parsed) - len(valid)\nprint(\"parsed:\", parsed)\nprint(\"total:\", sum(valid), \"good:\", len(valid), \"skipped:\", skipped)\nprint(pd.DataFrame({\"region\": [bulletins[0] for bulletins in rows], \"amount_text\": [bulletins[1] for bulletins in rows], \"parsed\": parsed}).to_string(index=False))\nprint(\"numpy:\", np.array([sum(valid), len(valid), skipped]).tolist())\nplt.close(\"all\")",
      "tip": "The quoted \"1,200\" is one csv field. to_number removes its comma and turns it into 1200.0. The text NA is skipped, so the total is 3550.5 from two good rows.",
      "output": "parsed: [1200.0, 2350.5, None]\ntotal: 3550.5 good: 2 skipped: 1\nregion amount_text  parsed\n north       1,200  1200.0\n south     2,350.5  2350.5\n  west          NA     NaN\nnumpy: [3550.5, 2.0, 1.0]\n"
    },
    "task": "Write {{fn:to_number}} that returns {{v:None}} for missing markers NA, N/A and a dash, removes commas from the text, and converts the rest with {{fn:float}}, returning {{v:None}} on bad text. Test it on {{s:\"1,200\"}}, {{s:\"2,500.75\"}}, {{s:\"NA\"}}, {{s:\"bad\"}} and {{s:\"350\"}}. Print {{s:\"parsed:\"}} and the parsed list, {{s:\"valid:\"}} and the valid count, {{s:\"total:\"}} and their sum, a DataFrame with raw and parsed columns, and {{s:\"numpy:\"}} with the valid numbers as a list. Required output:\n{{out:parsed: [1200.0, 2500.75, none, none, 350.0]\\nvalid: 3\\ntotal: 4050.75\\nraw parsed\\n1,200 1200.00\\n2,500.75 2500.75\\nna nan\\nbad nan\\n350 350.00\\nnumpy: [1200.0, 2500.75, 350.0]}}",
    "expected": "parsed: [1200.0, 2500.75, none, none, 350.0]\nvalid: 3\ntotal: 4050.75\nraw parsed\n1,200 1200.00\n2,500.75 2500.75\nna nan\nbad nan\n350 350.00\nnumpy: [1200.0, 2500.75, 350.0]",
    "hint": "Check for missing markers before you remove commas. The comma removal must happen before float is called.",
    "require": {
      "re": /(?=[\s\S]*def to_number\(value\):)(?=[\s\S]*replace\(",", ""\))(?=[\s\S]*float\(text\))/,
      "message": "Remove thousands separators after missing checks, parse with float and print the valid numbers and total."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "parse your own percents",
    "ref": {
      "title": "percent signs",
      "text": "A percent value arrives as text such as 15% or 7.5%. Remove the percent sign, convert the number with float(), then divide by 100. Store the decimal form so sums and averages use the same scale.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\npercent = cleaned.endswith(\"%\")\nif percent:\n    cleaned = cleaned[:-1].strip()\nvalue = float(cleaned)\nif percent:\n    value = value / 100",
      "line": "A percent value arrives as text such as 15% or 7.5%"
    },
    "lesson": {
      "lead": "A percent value arrives as text such as 15% or 7.5%. Remove the percent sign, convert the number with float(), then divide by 100. Store the decimal form so sums and averages use the same scale.",
      "steps": [
        "Extend to_number to detect a trailing percent sign and divide by 100.",
        "Parse fixed percent strings and a plain number, skipping missing text.",
        "Print parsed values, the percent subset sum, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        value = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        value = value / 100\n    return value\nraw = [\"15%\", \"7.5%\", \"NA\", \"100%\"]\nparsed = [to_number(value) for value in raw]\nvalid = [value for value in parsed if value is not None]\nprint(\"parsed:\", parsed)\nprint(\"percent total:\", sum(valid))\nprint(pd.DataFrame({\"raw\": raw, \"parsed\": parsed, \"is_percent\": [raw[memos].endswith(\"%\") for memos in range(len(raw))]}).to_string(index=False))\nprint(\"numpy:\", np.array(valid).tolist())\nplt.close(\"all\")",
      "tip": "15% becomes 0.15, 7.5% becomes 0.075 and 100% becomes 1.0. The text NA still becomes None. All values now use the same decimal scale, so adding them makes sense.",
      "output": "parsed: [0.15, 0.075, None, 1.0]\npercent total: 1.225\n raw  parsed  is_percent\n 15%   0.150        True\n7.5%   0.075        True\n  NA     NaN       False\n100%   1.000        True\nnumpy: [0.15, 0.075, 1.0]\n"
    },
    "task": "Write {{fn:to_percent}} that returns {{v:None}} for missing text or text without a trailing percent sign, removes the percent sign, converts the rest to a float and divides by {{n:100}}. Pick three of your own percent texts and at least one text without a percent sign or NA. Parse them with {{fn:to_percent}}, print the raw list and the parsed list, then print a short sentence about your results. Use {{fn:print}}.",
    "expected": "",
    "hint": "Check for None and a trailing percent sign first, slice off the percent sign, then use float(...) / 100.",
    "require": {
      "re": /(?=[\s\S]*def\s+to_percent\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write to_percent and print your parsed list."
    },
    "intro": "Free choice. Pick your own percent texts and parse them with your helper.",
    "open": true
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "round only at the end",
    "ref": {
      "title": "round only at the end",
      "text": "Keep full values while you add or average, then round the final result once. Rounding every row first can change the total, because small cut-off amounts add up.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_ledger = [\"12.5%\", \"12.5%\", \"12.5%\"]\nvalues = [to_number(value) for value in my_ledger]\nrounded_first = sum(round(value, 2) for value in values)\nrounded_end = round(sum(values), 2)",
      "line": "Keep full values while you add or average, then round the final result once"
    },
    "lesson": {
      "lead": "Keep full values while you add or average, then round the final result once. Rounding every row first can change the total, because small cut-off amounts add up. Use fixed percent samples that end in halves.",
      "steps": [
        "Parse fixed percent strings into full decimal values.",
        "Round each value before adding, and also round only after adding.",
        "Print both results, a table of the stages and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef to_number(folios):\n    if folios is None:\n        return None\n    cleaned = str(folios).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        value = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        value = value / 100\n    return value\nframes = [\"12.5%\", \"12.5%\", \"12.5%\"]\nvalues = [to_number(value) for value in frames]\nraw_sum = sum(values)\nrounded_first = sum(round(value, 2) for value in values)\nrounded_end = round(raw_sum, 2)\nprint(\"values:\", values)\nprint(\"raw sum:\", raw_sum)\nprint(\"rounded first:\", rounded_first)\nprint(\"rounded end:\", rounded_end)\nprint(pd.DataFrame({\"stage\": [\"raw sum\", \"round each then sum\", \"sum then round\"], \"value\": [raw_sum, rounded_first, rounded_end]}).to_string(index=False))\nprint(\"numpy:\", np.array([rounded_first, rounded_end]).tolist())\nplt.close(\"all\")",
      "tip": "Each 12.5% is 0.125. Rounding every value to two places gives 0.12 three times, for 0.36. Rounding only the final sum of 0.375 gives 0.38. Keep full values until the report line.",
      "output": "values: [0.125, 0.125, 0.125]\nraw sum: 0.375\nrounded first: 0.36\nrounded end: 0.38\n              stage  value\n            raw sum  0.375\nround each then sum  0.360\n     sum then round  0.380\nnumpy: [0.36, 0.38]\n"
    },
    "task": "Set {{v:tickets}} to five copies of {{n:0.4}}. Round each value to {{n:0}} decimals into {{v:each}}, add the rounded tickets, and compare with adding first and rounding at the end. Print {{s:\"each rounded:\"}} and the rounded list, {{s:\"sum of rounded:\"}} and their sum, {{s:\"full sum:\"}} and the unrounded sum, {{s:\"rounded at end:\"}} and the final rounded sum, a DataFrame with an amount column holding the original tickets, and {{s:\"numpy:\"}} with the original tickets as a list. Required output:\n{{out:each rounded: [0.0, 0.0, 0.0, 0.0, 0.0]\\nsum of rounded: 0.0\\nfull sum: 2.0\\nrounded at end: 2.0\\namount\\n0.4\\n0.4\\n0.4\\n0.4\\n0.4\\nnumpy: [0.4, 0.4, 0.4, 0.4, 0.4]}}",
    "expected": "each rounded: [0.0, 0.0, 0.0, 0.0, 0.0]\nsum of rounded: 0.0\nfull sum: 2.0\nrounded at end: 2.0\namount\n0.4\n0.4\n0.4\n0.4\n0.4\nnumpy: [0.4, 0.4, 0.4, 0.4, 0.4]",
    "hint": "Rounding every small amount first loses the parts that add up. Add full tickets and round only the final sum.",
    "require": {
      "re": /(?=[\s\S]*tickets = \[0\.4)(?=[\s\S]*round\(value, 0\))(?=[\s\S]*round\(sum\(tickets\), 0\))/,
      "message": "Compare rounding each amount with rounding only the final sum and print both totals."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "dates as text",
    "ref": {
      "title": "dates as text",
      "text": "Dates in a csv string start as text. Parse them with one fixed format, such as %Y-%m-%d, and keep the raw string beside the parsed date.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef parse_date(raw):\n    if raw is None:\n        return None\n    text = str(raw).strip()\n    try:\n        return datetime.strptime(text, \"%Y-%m-%d\").date()\n    except ValueError:\n        return None",
      "line": "Dates in a csv string start as text"
    },
    "lesson": {
      "lead": "Dates in a csv string start as text. Parse them with one fixed format, such as %Y-%m-%d, and keep the raw string beside the parsed date. The parsed date lets you sort and compare; the raw string keeps the original value for checks.",
      "steps": [
        "Define parse_date with one fixed format and None for bad text.",
        "Parse a fixed list of date strings, keeping the raw strings.",
        "Show raw and parsed dates, sort by the parsed date, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef parse_date(raw):\n    if raw is None:\n        return None\n    text = str(raw).strip()\n    try:\n        return datetime.strptime(text, \"%Y-%m-%d\").date()\n    except ValueError:\n        return None\nraw_dates = [\"2026-03-18\", \"2026-02-09\", \"bad-date\", \" 2026-04-01 \"]\nmy_register = []\nvalid = []\nfor raw in raw_dates:\n    parsed = parse_date(raw)\n    my_register.append({\"raw\": raw, \"iso\": parsed.isoformat() if parsed else None, \"valid\": parsed is not None})\n    if parsed is not None:\n        valid.append((raw, parsed))\nvalid_sorted = sorted(valid, key=lambda item: item[1])\nprint(\"parsed:\", [parse_date(raw) for raw in raw_dates])\nprint(\"sorted raws:\", [raw for raw, parsed in valid_sorted])\nprint(pd.DataFrame(my_register).to_string(index=False))\nprint(\"numpy:\", np.array([parsed.day for raw, parsed in valid_sorted]).tolist())\nplt.close(\"all\")",
      "tip": "The bad date becomes None instead of stopping the program. Sorting uses the parsed date objects, while the raw list still shows the original strings, including the extra spaces around 2026-04-01.",
      "output": "parsed: [datetime.date(2026, 3, 18), datetime.date(2026, 2, 9), None, datetime.date(2026, 4, 1)]\nsorted raws: ['2026-02-09', '2026-03-18', ' 2026-04-01 ']\n         raw        iso  valid\n  2026-03-18 2026-03-18   True\n  2026-02-09 2026-02-09   True\n    bad-date       None  False\n 2026-04-01  2026-04-01   True\nnumpy: [9, 18, 1]\n"
    },
    "task": "Write {{fn:parse_date}} that returns {{v:None}} for {{v:None}} or bad text and parses good text with {{fn:datetime.strptime}} using format {{s:\"%Y-%m-%d\"}} into a date. Set {{v:raw_dates}} to {{s:\"2026-05-12\"}}, {{s:\"2025-12-01\"}}, {{s:\"2026-01-20\"}}, {{s:\"bad\"}} and {{s:\"2024-07-04\"}}. Parse them and build ISO strings. Print {{s:\"raw:\"}} and the raw list, {{s:\"parsed:\"}} and the parsed list, {{s:\"valid count:\"}} and the valid count, {{s:\"sorted iso:\"}} and the sorted ISO dates, a DataFrame with raw and iso columns, and {{s:\"numpy:\"}} with the valid count as a one-item list. Required output:\n{{out:raw: ['2026-05-12', '2025-12-01', '2026-01-20', 'bad', '2024-07-04']\\nparsed: [datetime.date(2026, 5, 12), datetime.date(2025, 12, 1), datetime.date(2026, 1, 20), none, datetime.date(2024, 7, 4)]\\nvalid count: 4\\nsorted iso: ['2024-07-04', '2025-12-01', '2026-01-20', '2026-05-12']\\nraw iso\\n2026-05-12 2026-05-12\\n2025-12-01 2025-12-01\\n2026-01-20 2026-01-20\\nbad none\\n2024-07-04 2024-07-04\\nnumpy: [4]}}",
    "expected": "raw: ['2026-05-12', '2025-12-01', '2026-01-20', 'bad', '2024-07-04']\nparsed: [datetime.date(2026, 5, 12), datetime.date(2025, 12, 1), datetime.date(2026, 1, 20), none, datetime.date(2024, 7, 4)]\nvalid count: 4\nsorted iso: ['2024-07-04', '2025-12-01', '2026-01-20', '2026-05-12']\nraw iso\n2026-05-12 2026-05-12\n2025-12-01 2025-12-01\n2026-01-20 2026-01-20\nbad none\n2024-07-04 2024-07-04\nnumpy: [4]",
    "hint": "Catch ValueError around strptime and return None for bad text. Keep the raw text beside each parsed date.",
    "require": {
      "re": /(?=[\s\S]*def parse_date\(raw\):)(?=[\s\S]*strptime\(text, "%Y-%m-%d"\))(?=[\s\S]*isoformat\(\))/,
      "message": "Parse fixed dates with strptime, return None on bad text and print the parsed list and sorted ISO dates."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "fixed date parser report",
    "intro": "Parse fixed dates, list the failures, sort and compare them, and show a table.",
    "task": "Write {{fn:parse_date}} to return {{v:None}} for {{v:None}} or bad text and use {{fn:datetime.strptime}} with {{s:\"%Y-%m-%d\"}}; {{s:\"2027-1-5\"}} also parses. Set {{v:raw_dates}} to {{s:\"2027-01-18\"}}, {{s:\"2027-01-05\"}}, {{s:\"05/01/2027\"}}, {{s:\"2027-02-29\"}}, {{s:\"2026-12-31\"}}, {{s:\"2027-1-5\"}} and {{s:\"2027-03-02\"}}. Build ISO strings or None. Print each value after its label: valid count, invalid raw list, sorted iso list, newest iso list, unique date count, then a DataFrame with raw and iso columns (use the text none for a missing iso), then {{s:\"numpy:\"}} with the three counts as plain ints. Show: {{out:valid count: 5\\ninvalid raw: ['05/01/2027', '2027-02-29']\\nsorted iso: ['2026-12-31', '2027-01-05', '2027-01-05', '2027-01-18', '2027-03-02']\\nnewest: ['2027-03-02', '2027-01-18', '2027-01-05', '2027-01-05', '2026-12-31']\\nunique dates: 4\\nraw iso\\n2027-01-18 2027-01-18\\n2027-01-05 2027-01-05\\n05/01/2027 none\\n2027-02-29 none\\n2026-12-31 2026-12-31\\n2027-1-5 2027-01-05\\n2027-03-02 2027-03-02\\nnumpy: [5, 2, 4]}}.",
    "expected": "valid count: 5\ninvalid raw: ['05/01/2027', '2027-02-29']\nsorted iso: ['2026-12-31', '2027-01-05', '2027-01-05', '2027-01-18', '2027-03-02']\nnewest: ['2027-03-02', '2027-01-18', '2027-01-05', '2027-01-05', '2026-12-31']\nunique dates: 4\nraw iso\n2027-01-18 2027-01-18\n2027-01-05 2027-01-05\n05/01/2027 none\n2027-02-29 none\n2026-12-31 2026-12-31\n2027-1-5 2027-01-05\n2027-03-02 2027-03-02\nnumpy: [5, 2, 4]",
    "require": {
      "re": /(?=[\s\S]*def\s+parse_date\s*\()(?=[\s\S]*strptime\s*\()(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*np\.array\s*\()(?=[\s\S]*"numpy:")/,
      "message": "Parse with strptime, print the counts and lists, a raw/iso table and the numpy list."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "find duplicate rows",
    "ref": {
      "title": "find duplicate rows",
      "text": "Duplicate rows repeat the same values. Turn each row into a tuple key, keep a seen set and count how many times each key appears.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nkey = tuple(row[field].strip().lower() for field in fields)\nif key in seen:\n    duplicates.append(row)\nelse:\n    seen.add(key)",
      "line": "Duplicate rows repeat the same values"
    },
    "lesson": {
      "lead": "Duplicate rows repeat the same values. Turn each row into a tuple key, keep a seen set and count how many times each key appears. That finds the copies without comparing whole rows again and again.",
      "steps": [
        "Read fixed csv rows from StringIO with csv.DictReader.",
        "Build a normalized tuple key for each row and track seen keys and copies.",
        "Print duplicate names, a table of copies and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,region,amount,order_date\nAda,north,1200,2026-03-04\nBen,south,300,2026-03-05\nAda,north,1200,2026-03-04\nCharlie,east,650,2026-04-02\nBen,south,300,2026-03-05\n\"\"\"\nfields = [\"name\", \"region\", \"amount\", \"order_date\"]\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nseen = set()\nduplicates = []\ncounts = {}\nfor row in rows:\n    key = tuple(row[field].strip().lower() for field in fields)\n    counts[key] = counts.get(key, 0) + 1\n    if key in seen:\n        duplicates.append(row)\n    else:\n        seen.add(key)\nprint(\"duplicate names:\", [row[\"name\"] for row in duplicates])\nprint(pd.DataFrame([{\"name\": key[0], \"region\": key[1], \"amount\": key[2], \"order_date\": key[3], \"copies\": count} for key, count in counts.items()]).to_string(index=False))\nprint(\"numpy:\", np.array([len(seen), len(duplicates)]).tolist())\nplt.close(\"all\")",
      "tip": "There are five rows and three unique keys. Ada and Ben each appear twice, so two rows are duplicates. The tuple key ignores extra spaces and letter case when it checks equality.",
      "output": "duplicate names: ['Ada', 'Ben']\n   name region amount order_date  copies\n    ada  north   1200 2026-03-04       2\n    ben  south    300 2026-03-05       2\ncharlie   east    650 2026-04-02       1\nnumpy: [3, 2]\n"
    },
    "task": "Set {{v:orders}} to the pairs {{s:\"1001\"}} and {{s:\"1200\"}}, {{s:\"1002\"}} and {{s:\"500\"}}, {{s:\"1001\"}} and {{s:\"1200\"}}, {{s:\"1003\"}} and {{s:\"850\"}}, {{s:\"1002\"}} and {{s:\"500\"}}, and {{s:\"1001\"}} and {{s:\"1200\"}} as tuples. Count how often each pair occurs in a dict. Print {{s:\"counts:\"}} and the dict, {{s:\"duplicates:\"}} and the number of extra copies beyond the first, {{s:\"repeated ids:\"}} and the sorted unique order ids with more than one copy, a DataFrame with order_id, amount and count columns, and {{s:\"numpy:\"}} with the counts as a list. Required output:\n{{out:counts: {('1001', '1200'): 3, ('1002', '500'): 2, ('1003', '850'): 1}\\nduplicates: 3\\nrepeated ids: ['1001', '1002']\\norder_id amount count\\n1001 1200 3\\n1002 500 2\\n1003 850 1\\nnumpy: [3, 2, 1]}}",
    "expected": "counts: {('1001', '1200'): 3, ('1002', '500'): 2, ('1003', '850'): 1}\nduplicates: 3\nrepeated ids: ['1001', '1002']\norder_id amount count\n1001 1200 3\n1002 500 2\n1003 850 1\nnumpy: [3, 2, 1]",
    "hint": "Use each tuple as a dict key and add one for every copy. The extra copy count is all rows minus unique keys.",
    "require": {
      "re": /(?=[\s\S]*orders = \[)(?=[\s\S]*counts\.get\(key, 0\) \+ 1)(?=[\s\S]*len\(orders\) - len\(counts\))/,
      "message": "Count repeated row keys, report extra copies and repeated ids, then print the counts table and array."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "choose duplicate keep",
    "ref": {
      "title": "which duplicate to keep",
      "text": "When two rows share an order id, decide a rule before you pick one. Here the rule is: keep the row with the latest valid date, and on a tie keep the row that appears later.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrank = (parsed_date, index)\nif key not in best or rank > best[key][0]:\n    best[key] = (rank, row)",
      "line": "When two rows share an order id, decide a rule before you pick one"
    },
    "lesson": {
      "lead": "When two rows share an order id, decide a rule before you pick one. Here the rule is: keep the row with the latest valid date, and on a tie keep the row that appears later. Print how many rows you dropped.",
      "steps": [
        "Read fixed csv rows with repeated order ids and different dates.",
        "Group by order_id and keep the row with the latest parsed date, breaking ties by later row.",
        "Print kept rows, dropped count, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(my_stock):\n    if my_stock is None:\n        return None\n    my_shipments = str(my_stock).strip().lower()\n    if my_shipments in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return my_shipments\ndef parse_date(my_tickets):\n    if my_tickets is None:\n        return None\n    my_shipments = str(my_tickets).strip()\n    try:\n        return datetime.strptime(my_shipments, \"%Y-%m-%d\").date()\n    except ValueError:\n        return None\ncsv_text = \"\"\"order_id,customer,region,amount,order_date\n1001,Ada,north,1200,2026-03-04\n1001,Ada,north,1250,2026-03-18\n1002,Ben,south,NA,2026-03-05\n1002,Ben,south,780,2026-03-07\n1003,Charlie,east,650,2026-04-02\n\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nmy_invoices = {}\nfor index, row in enumerate(rows):\n    my_receipts = clean_field(row[\"order_id\"])\n    parsed_date = parse_date(row[\"order_date\"])\n    rank = (parsed_date, index)\n    if my_receipts not in my_invoices or rank > my_invoices[my_receipts][0]:\n        my_invoices[my_receipts] = (rank, row)\nkept = [my_invoices[my_receipts][1] for my_receipts in sorted(my_invoices)]\ndropped = len(rows) - len(kept)\nprint(\"kept ids:\", [row[\"order_id\"] for row in kept])\nprint(\"dropped:\", dropped)\nprint(pd.DataFrame([{\"order_id\": row[\"order_id\"], \"customer\": row[\"customer\"], \"region\": row[\"region\"], \"amount\": row[\"amount\"], \"order_date\": row[\"order_date\"]} for row in kept]).to_string(index=False))\nprint(\"numpy:\", np.array([len(kept), dropped]).tolist())\nplt.close(\"all\")",
      "tip": "Order 1001 keeps 1250 from 2026-03-18 and drops the older 1200 row. Order 1002 keeps 780 from 2026-03-07, so the older NA amount leaves with its row. Three rows stay and two are dropped.",
      "output": "kept ids: ['1001', '1002', '1003']\ndropped: 2\norder_id customer region amount order_date\n    1001      Ada  north   1250 2026-03-18\n    1002      Ben  south    780 2026-03-07\n    1003  Charlie   east    650 2026-04-02\nnumpy: [3, 2]\n"
    },
    "task": "Use an in-memory list of dicts with keys order, amount and date. The entries are order {{s:\"1001\"}} amount {{s:\"1200\"}} date {{s:\"2026-03-02\"}}, order {{s:\"1002\"}} amount {{s:\"500\"}} date {{s:\"2026-03-05\"}}, order {{s:\"1001\"}} amount {{s:\"1250\"}} date {{s:\"2026-03-09\"}}, order {{s:\"1002\"}} amount {{s:\"520\"}} date {{s:\"2026-03-05\"}}, order {{s:\"1003\"}} amount {{s:\"800\"}} date {{s:\"2026-03-07\"}}, and order {{s:\"1001\"}} amount {{s:\"1100\"}} date {{s:\"2026-03-01\"}}. Parse dates with {{fn:datetime.strptime}} and format {{s:\"%Y-%m-%d\"}}. For each order id keep the row with the latest date, and on a date tie keep the row that comes later. Print {{s:\"kept ids:\"}} and sorted kept ids, {{s:\"kept amounts:\"}} and their amounts as floats, {{s:\"dropped:\"}} and the dropped count, a DataFrame with order_id, amount and raw_date columns, and {{s:\"numpy:\"}} with the kept count and dropped count. Required output:\n{{out:kept ids: ['1001', '1002', '1003']\\nkept amounts: [1250.0, 520.0, 800.0]\\ndropped: 3\\norder_id amount raw_date\\n1001 1250 2026-03-09\\n1002 520 2026-03-05\\n1003 800 2026-03-07\\nnumpy: [3, 3]}}",
    "expected": "kept ids: ['1001', '1002', '1003']\nkept amounts: [1250.0, 520.0, 800.0]\ndropped: 3\norder_id amount raw_date\n1001 1250 2026-03-09\n1002 520 2026-03-05\n1003 800 2026-03-07\nnumpy: [3, 3]",
    "hint": "Store the parsed date and the original row index with each kept row so a same-date pair can keep the later row.",
    "require": {
      "re": /(?=[\s\S]*parse_date\("2026-03-02"\)|raw = \[)(?=[\s\S]*date == old_date|date == old\[0\])(?=[\s\S]*dropped)/,
      "message": "Keep the latest dated row for each order id, break ties by later row and print the kept rows and counts."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "grouped totals messy",
    "ref": {
      "title": "grouped totals messy",
      "text": "To total messy rows by group, clean the group name, parse each amount with to_number, skip None amounts, and count, sum and average only the good values.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ngroup = clean_field(row[\"region\"]) or \"blank\"\namount = to_number(row[\"amount\"])\nif amount is None:\n    skipped += 1\n    continue",
      "line": "To total messy rows by group, clean the group name, parse each amount with to_number, skip…"
    },
    "lesson": {
      "lead": "To total messy rows by group, clean the group name, parse each amount with to_number, skip None amounts, and count, sum and average only the good values. Keep a separate skipped count so the report tells the truth.",
      "steps": [
        "Define clean_field and to_number with commas and percent support.",
        "Read a messy fixed csv string and group good amounts by cleaned region.",
        "Print skipped count, a table of count, sum and average, and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(my_visits):\n    if my_visits is None:\n        return None\n    my_logs = str(my_visits).strip().lower()\n    if my_logs in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return my_logs\ndef to_number(my_logs):\n    if my_logs is None:\n        return None\n    cleaned = str(my_logs).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        my_visits = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        my_visits = my_visits / 100\n    return my_visits\ncsv_text = \"\"\"region,amount\n North ,1200\nsouth,NA\n NORTH,800\neast,\"1,200\"\neast,650\nwest,bad\nsouth,300\n\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nmy_traces = {}\nskipped = 0\nfor my_events in rows:\n    region = clean_field(my_events[\"region\"]) or \"blank\"\n    amount = to_number(my_events[\"amount\"])\n    if amount is None:\n        skipped += 1\n        continue\n    group = my_traces.setdefault(region, {\"count\": 0, \"sum\": 0.0})\n    group[\"count\"] += 1\n    group[\"sum\"] += amount\nreport = []\nfor region in sorted(my_traces):\n    group = my_traces[region]\n    report.append({\"region\": region, \"count\": group[\"count\"], \"sum\": group[\"sum\"], \"average\": group[\"sum\"] / group[\"count\"]})\nprint(\"skipped:\", skipped)\nprint(pd.DataFrame(report).to_string(index=False))\nprint(\"numpy:\", np.array([my_events[\"sum\"] for my_events in report]).tolist())\nplt.close(\"all\")",
      "tip": "North and North become one group with two good rows, sum 2000.0 and average 1000.0. East also has two rows, sum 1850.0. The NA and bad amounts are skipped, so skipped is 2.",
      "output": "skipped: 2\nregion  count    sum  average\n  east      2 1850.0    925.0\n north      2 2000.0   1000.0\n south      1  300.0    300.0\nnumpy: [1850.0, 2000.0, 300.0]\n"
    },
    "task": "Use rows with raw group and raw amount pairs: {{s:\" North \"}} with {{s:\"1200\"}}, {{s:\"north\"}} with {{s:\"NA\"}}, {{s:\"South\"}} with {{s:\"500\"}}, {{s:\"north\"}} with {{s:\"850.5\"}}, {{s:\"east\"}} with {{s:\"bad\"}}, and {{s:\" east \"}} with {{s:\"300\"}}. Clean group names with strip and lower, parse amounts with a helper that handles missing markers and commas, skip bad amounts, and keep per-group kept count, skipped count, sum and average rounded to {{n:2}} decimals. Print {{s:\"total skipped:\"}} and the total skipped count, {{s:\"total sum:\"}} and the total sum, a DataFrame with region, kept, skipped, sum and average columns sorted by region, and {{s:\"numpy:\"}} with group sums in sorted region order. Required output:\n{{out:total skipped: 2\\ntotal sum: 2850.5\\nregion kept skipped sum average\\neast 1 1 300.0 300.00\\nnorth 2 1 2050.5 1025.25\\nsouth 1 0 500.0 500.00\\nnumpy: [2050.5, 500.0, 300.0]}}",
    "expected": "total skipped: 2\ntotal sum: 2850.5\nregion kept skipped sum average\neast 1 1 300.0 300.00\nnorth 2 1 2050.5 1025.25\nsouth 1 0 500.0 500.00\nnumpy: [2050.5, 500.0, 300.0]",
    "hint": "Clean the region before you group the rows. Count skipped amounts in their own group counter so the report stays clear.",
    "require": {
      "re": /(?=[\s\S]*raw = \[\]|stats = \{\})(?=[\s\S]*region = str\(group\)\.strip\(\)\.lower\(\))(?=[\s\S]*"skipped")(?=[\s\S]*"average")/,
      "message": "Group messy rows by cleaned region, skip bad amounts and print counts, sums and averages."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "report skipped rows",
    "ref": {
      "title": "report skipped rows",
      "text": "A good report shows kept rows, skipped rows and the reason or raw text for each skip.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ngroup = groups.setdefault(region, {\"kept\": 0, \"skipped\": 0, \"sum\": 0.0})\nif amount is None:\n    group[\"skipped\"] += 1\n    skipped_rows.append((region, row[\"amount\"].strip()))",
      "line": "A good report shows kept rows, skipped rows and the reason or raw text for each skip"
    },
    "lesson": {
      "lead": "A good report shows kept rows, skipped rows and the reason or raw text for each skip. Count skipped rows per group, keep a list of skipped values and print the total skipped row count beside the grouped totals.",
      "steps": [
        "Read a messy fixed csv string and create a group record for every region.",
        "Count kept and skipped rows per region and keep skipped raw values.",
        "Print skipped rows, total skipped, a grouped table with count, skipped, sum and average, and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(value):\n    if value is None:\n        return None\n    text = str(value).strip().lower()\n    if text in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return text\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        value = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        value = value / 100\n    return value\ncsv_text = \"\"\"region,amount\n North ,1200\nsouth,NA\n NORTH,800\neast,\"1,200\"\neast,650\nwest,bad\nsouth,300\n\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nmy_listings = {}\nskipped_rows = []\nfor row in rows:\n    region = clean_field(row[\"region\"]) or \"blank\"\n    raw_amount = row[\"amount\"].strip()\n    amount = to_number(raw_amount)\n    group = my_listings.setdefault(region, {\"kept\": 0, \"skipped\": 0, \"sum\": 0.0})\n    if amount is None:\n        group[\"skipped\"] += 1\n        skipped_rows.append((region, raw_amount))\n        continue\n    group[\"kept\"] += 1\n    group[\"sum\"] += amount\nreport = []\nfor region in sorted(my_listings):\n    group = my_listings[region]\n    average = group[\"sum\"] / group[\"kept\"] if group[\"kept\"] else None\n    report.append({\"region\": region, \"kept\": group[\"kept\"], \"skipped\": group[\"skipped\"], \"sum\": group[\"sum\"], \"average\": average})\ntotal_skipped = sum(row[\"skipped\"] for row in report)\ntotal_kept = sum(row[\"kept\"] for row in report)\nprint(\"skipped rows:\", skipped_rows)\nprint(\"total skipped:\", total_skipped)\nprint(pd.DataFrame(report).to_string(index=False))\nprint(\"numpy:\", np.array([total_kept, total_skipped]).tolist())\nplt.close(\"all\")",
      "tip": "The report now shows west with zero kept rows and one skipped row, and south with one kept and one skipped. The skipped list keeps the raw amount that failed, so a reader can check the decision.",
      "output": "skipped rows: [('south', 'NA'), ('west', 'bad')]\ntotal skipped: 2\nregion  kept  skipped    sum  average\n  east     2        0 1850.0    925.0\n north     2        0 2000.0   1000.0\n south     1        1  300.0    300.0\n  west     0        1    0.0      NaN\nnumpy: [5, 2]\n"
    },
    "task": "Set {{v:rows}} to a list of (region, amount) pairs: {{s:\"north\"}} with {{s:\"NA\"}}, {{s:\"north\"}} with {{s:\"bad\"}}, {{s:\"south\"}} with {{s:\"500\"}}, {{s:\"north\"}} with {{s:\"800\"}}, {{s:\"east\"}} with {{s:\"\"}}, and {{s:\"south\"}} with {{s:\"300\"}}. Parse amounts with a helper that returns {{v:None}} for missing or bad text. Skip those rows, collect each skipped raw value in order, and count reasons {{s:\"missing\"}} for empty or missing markers and {{s:\"bad\"}} otherwise. Build per-region kept count, skipped count, sum and average rounded to {{n:2}} decimals. Print {{s:\"total skipped:\"}} and the skipped count, {{s:\"skipped values:\"}} and the list, {{s:\"reasons:\"}} and the dict, a DataFrame with region, kept, skipped, sum and average columns sorted by region, and {{s:\"numpy:\"}} with total kept, total skipped and total sum. Required output:\n{{out:total skipped: 3\\nskipped values: ['na', 'bad', '']\\nreasons: {'missing': 2, 'bad': 1}\\nregion kept skipped sum average\\neast 0 1 0.0 0.0\\nnorth 1 2 800.0 800.0\\nsouth 2 0 800.0 400.0\\nnumpy: [3.0, 3.0, 1600.0]}}",
    "expected": "total skipped: 3\nskipped values: ['na', 'bad', '']\nreasons: {'missing': 2, 'bad': 1}\nregion kept skipped sum average\neast 0 1 0.0 0.0\nnorth 1 2 800.0 800.0\nsouth 2 0 800.0 400.0\nnumpy: [3.0, 3.0, 1600.0]",
    "hint": "Add each skipped raw value to a list and count the reason as missing or bad before you build the region report.",
    "require": {
      "re": /(?=[\s\S]*rows = \[)(?=[\s\S]*def\s+\w+\s*\()(?=[\s\S]*skipped_values = \[\])(?=[\s\S]*reasons = \{)(?=[\s\S]*"missing": 0)(?=[\s\S]*"bad": 0)/,
      "message": "Report skipped rows with raw values and reasons beside the grouped totals, table and array."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "bad row becomes zero",
    "ref": {
      "title": "bad row becomes zero",
      "text": "If a parser turns a bad amount into 0.0 with an or 0 fallback, the sum may look fine but the count and average are wrong. Skip the bad row and report skipped rows instead. Compare the two reports on the same fixed data.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\namount_bad = to_number(row[\"amount\"]) or 0.0\namount_good = to_number(row[\"amount\"])\nif amount_good is None:\n    skipped += 1\n    continue",
      "line": "If a parser turns a bad amount into 0.0 with an or 0 fallback, the sum may look fine but the count and average are wrong"
    },
    "lesson": {
      "lead": "If a parser turns a bad amount into 0.0 with an or 0 fallback, the sum may look fine but the count and average are wrong. Skip the bad row and report skipped rows instead. Compare the two reports on the same fixed data.",
      "steps": [
        "Read a fixed csv string with one NA amount and valid amounts.",
        "Build one report with or 0.0 and one with a None skip.",
        "Compare north totals, print skipped count, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(my_boards):\n    if my_boards is None:\n        return None\n    my_charts = str(my_boards).strip().lower()\n    if my_charts in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return my_charts\ndef to_number(my_charts):\n    if my_charts is None:\n        return None\n    cleaned = str(my_charts).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        my_boards = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        my_boards = my_boards / 100\n    return my_boards\ncsv_text = \"\"\"region,amount\nnorth,1200\nnorth,NA\nnorth,800\nsouth,500\n\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nbad_totals = {}\nfor row in rows:\n    region = clean_field(row[\"region\"]) or \"blank\"\n    amount = to_number(row[\"amount\"]) or 0.0\n    my_maps = bad_totals.setdefault(region, {\"count\": 0, \"sum\": 0.0})\n    my_maps[\"count\"] += 1\n    my_maps[\"sum\"] += amount\ngood_totals = {}\nskipped = 0\nfor row in rows:\n    region = clean_field(row[\"region\"]) or \"blank\"\n    amount = to_number(row[\"amount\"])\n    if amount is None:\n        skipped += 1\n        continue\n    my_maps = good_totals.setdefault(region, {\"count\": 0, \"sum\": 0.0})\n    my_maps[\"count\"] += 1\n    my_maps[\"sum\"] += amount\nbad_north = bad_totals[\"north\"]\ngood_north = good_totals[\"north\"]\nprint(\"bad north:\", bad_north[\"count\"], bad_north[\"sum\"], round(bad_north[\"sum\"] / bad_north[\"count\"], 2))\nprint(\"good north:\", good_north[\"count\"], good_north[\"sum\"], round(good_north[\"sum\"] / good_north[\"count\"], 2))\nprint(\"skipped:\", skipped)\nreport = pd.DataFrame([{\"method\": \"or zero\", \"region\": \"north\", \"count\": bad_north[\"count\"], \"sum\": bad_north[\"sum\"], \"average\": round(bad_north[\"sum\"] / bad_north[\"count\"], 2)}, {\"method\": \"skip\", \"region\": \"north\", \"count\": good_north[\"count\"], \"sum\": good_north[\"sum\"], \"average\": round(good_north[\"sum\"] / good_north[\"count\"], 2)}])\nprint(report.to_string(index=False))\nprint(\"numpy:\", np.array([bad_north[\"count\"], good_north[\"count\"], skipped]).tolist())\nplt.close(\"all\")",
      "tip": "Both methods give north sum 2000.0, but the or zero method counts three rows and averages 666.67, while the skip method counts two rows and averages 1000.0. The bad row quietly lowers the average.",
      "output": "bad north: 3 2000.0 666.67\ngood north: 2 2000.0 1000.0\nskipped: 1\n method region  count    sum  average\nor zero  north      3 2000.0   666.67\n   skip  north      2 2000.0  1000.00\nnumpy: [3, 2, 1]\n"
    },
    "task": "Use amounts {{s:\"8\"}}, {{s:\"NA\"}}, {{s:\"5\"}}, {{s:\"bad\"}} and {{s:\"4\"}}. Compare a broken parser that turns a missing or bad amount into {{n:0.0}} with a fixed parser that skips missing or bad rows. For each method compute row count, total and average rounded to {{n:2}} decimals. Print {{s:\"broken rows:\"}} and the count, {{s:\"broken total:\"}} and the sum, {{s:\"broken average:\"}} and the average, {{s:\"fixed rows:\"}} and the count, {{s:\"fixed total:\"}} and the sum, {{s:\"fixed average:\"}} and the average, {{s:\"skipped:\"}} and the fixed skipped count, a DataFrame with method, rows, sum and average columns, and {{s:\"numpy:\"}} with both averages. Required output:\n{{out:broken rows: 5\\nbroken total: 17.0\\nbroken average: 3.4\\nfixed rows: 3\\nfixed total: 17.0\\nfixed average: 5.67\\nskipped: 2\\nmethod rows sum average\\nbroken 5 17.0 3.40\\nfixed 3 17.0 5.67\\nnumpy: [3.4, 5.67]}}",
    "expected": "broken rows: 5\nbroken total: 17.0\nbroken average: 3.4\nfixed rows: 3\nfixed total: 17.0\nfixed average: 5.67\nskipped: 2\nmethod rows sum average\nbroken 5 17.0 3.40\nfixed 3 17.0 5.67\nnumpy: [3.4, 5.67]",
    "hint": "The zero fallback keeps the total the same here but lowers the average because bad rows still count in the row total.",
    "require": {
      "re": /(?=[\s\S]*broken_values =)(?=[\s\S]*fixed_values =)(?=[\s\S]*broken_average)(?=[\s\S]*fixed_average)/,
      "message": "Compare a parser that fills bad amounts with zero and one that skips them and print both reports."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "zero total with your teams",
    "intro": "Pick your own messy team amounts, then compare a zero-filled parser with one that skips bad values.",
    "task": "Set {{v:csv_text}} to your own CSV text with header {{s:\"team,amount\"}} and at least seven rows: good whole amounts, a quoted amount with a comma, a percentage like {{s:\"15%\"}}, and a missing or bad amount like {{s:\"NA\"}} or {{s:\"bad\"}}. Define {{fn:to_number}} that handles missing markers, commas and a trailing percent sign divided by {{n:100}}, returning {{v:None}} for missing or bad text. Compare a broken parser that uses zero for missing or bad amounts with a fixed parser that skips them. Print {{s:\"broken rows:\"}} and its row count, {{s:\"broken total:\"}} and sum, {{s:\"broken average:\"}} rounded to {{n:2}} decimals, {{s:\"fixed rows:\"}} and its row count, {{s:\"fixed total:\"}} and sum, {{s:\"fixed average:\"}} rounded to {{n:2}} decimals, {{s:\"skipped:\"}} and the skipped count, a DataFrame with method, rows, total and average columns, {{s:\"numpy:\"}} with both averages, and {{s:\"what you built: a cleaner that skips missing and bad values instead of counting them as zero.\"}}. Pick your own teams and amounts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+to_number\s*\(\s*\w+\s*\))(?=[\s\S]*endswith\s*\(\s*["']%["']\s*\))(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*np\.)(?=[\s\S]*what you built: a cleaner)(?=[\s\S]*print\s*\()/,
      "message": "Define to_number to handle commas and endswith('%'), parse your rows into broken and fixed lists, print both summaries, a DataFrame, numpy averages and what you built."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "json lines from string",
    "ref": {
      "title": "json lines from string",
      "text": "Json lines stores one json object per line. loads on each line.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrecords = []\nfor line in io.StringIO(jsonl_text):\n    if not line.strip():\n        continue\n    records.append(json.loads(line))",
      "line": "Json lines stores one json object per line"
    },
    "lesson": {
      "lead": "Json lines stores one json object per line. Read the lines from io.StringIO, skip empty lines, and call json.loads on each line. Missing amounts can be null in json, a blank string or the text NA.",
      "steps": [
        "Store three or four fixed json objects in one string, one per line.",
        "Read nonempty lines from StringIO and parse each with json.loads.",
        "Print line count, records, missing amount count, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\njsonl_text = \"\"\"{\"name\": \"Ada\", \"region\": \"North\", \"amount\": 1200, \"order_date\": \"2026-03-04\"}\n{\"name\": \"Ben\", \"region\": \"south\", \"amount\": null, \"order_date\": \"2026-03-05\"}\n{\"name\": \"Charlie\", \"region\": \"east \", \"amount\": \"NA\", \"order_date\": \"2026-04-02\"}\n{\"name\": \"Dana\", \"region\": \"north\", \"amount\": 850.5, \"order_date\": \"2026-03-10\"}\n\"\"\"\nrecords = []\nfor line in io.StringIO(jsonl_text):\n    if not line.strip():\n        continue\n    records.append(json.loads(line))\nmissing = sum(1 for record in records if record.get(\"amount\") is None or record.get(\"amount\") == \"NA\")\nprint(\"json lines:\", records)\nprint(\"record count:\", len(records), \"missing amounts:\", missing)\nprint(pd.DataFrame([{\"name\": my_atlases[\"name\"], \"region\": my_atlases[\"region\"].strip(), \"amount\": my_atlases.get(\"amount\"), \"order_date\": my_atlases[\"order_date\"]} for my_atlases in records]).to_string(index=False))\nprint(\"numpy:\", np.array([len(records), missing]).tolist())\nplt.close(\"all\")",
      "tip": "There are four json lines. Ben has amount null and Charlie has the text NA, so two amounts are missing. Each record is a normal dict with keys you can check before use.",
      "output": "json lines: [{'name': 'Ada', 'region': 'North', 'amount': 1200, 'order_date': '2026-03-04'}, {'name': 'Ben', 'region': 'south', 'amount': None, 'order_date': '2026-03-05'}, {'name': 'Charlie', 'region': 'east ', 'amount': 'NA', 'order_date': '2026-04-02'}, {'name': 'Dana', 'region': 'north', 'amount': 850.5, 'order_date': '2026-03-10'}]\nrecord count: 4 missing amounts: 2\n   name region amount order_date\n    Ada  North   1200 2026-03-04\n    Ben  south   None 2026-03-05\nCharlie   east     NA 2026-04-02\n   Dana  north  850.5 2026-03-10\nnumpy: [4, 2]\n"
    },
    "task": "Set {{v:json_text}} to these JSON lines joined by newlines: {{s:\"{\\\"name\\\":\\\"Ada\\\",\\\"region\\\":\\\"north\\\",\\\"amount\\\":1200}\"}}, {{s:\"{\\\"name\\\":\\\"Ben\\\",\\\"region\\\":\\\"south\\\",\\\"amount\\\":null}\"}}, {{s:\"{\\\"name\\\":\\\"Charlie\\\",\\\"region\\\":\\\"east\\\",\\\"amount\\\":\\\"1,200\\\"}\"}} and {{s:\"{\\\"name\\\":\\\"Dana\\\",\\\"region\\\":\\\"north\\\",\\\"amount\\\":\\\"NA\\\"}\"}}. Read non-empty lines with {{fn:json.loads}}. Store the raw amounts, parse them with a helper that handles commas, null and missing markers, and keep parsed amounts as {{v:None}} when missing. Print {{s:\"records:\"}} and the record count, {{s:\"raw amounts:\"}} and the raw list, {{s:\"amounts:\"}} and the parsed list, {{s:\"missing:\"}} and the missing count, a DataFrame with name, region and amount columns, and {{s:\"numpy:\"}} with valid amounts as a list. Required output:\n{{out:records: 4\\nraw amounts: [1200, none, '1,200', 'na']\\namounts: [1200.0, none, 1200.0, none]\\nmissing: 2\\nname region amount\\nada north 1200.0\\nben south nan\\ncharlie east 1200.0\\ndana north nan\\nnumpy: [1200.0, 1200.0]}}",
    "expected": "records: 4\nraw amounts: [1200, none, '1,200', 'na']\namounts: [1200.0, none, 1200.0, none]\nmissing: 2\nname region amount\nada north 1200.0\nben south nan\ncharlie east 1200.0\ndana north nan\nnumpy: [1200.0, 1200.0]",
    "hint": "Read one JSON object per non-empty line. Send every amount through the same helper so numbers, text and null share one rule.",
    "require": {
      "re": /(?=[\s\S]*json\.loads\(line\))(?=[\s\S]*raw_amounts =)(?=[\s\S]*"missing:")/,
      "message": "Parse JSON lines from a string, handle null and missing amounts and print the records, amounts and table."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "clean json lines",
    "ref": {
      "title": "clean json lines",
      "text": "The same cleaning rules work on json records. Clean text fields, parse amounts with to_number, skip None amounts and keep raw skipped values.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfor line in io.StringIO(jsonl_text):\n    record = json.loads(line)\n    region = clean_field(record.get(\"region\")) or \"blank\"\n    amount = to_number(record.get(\"amount\"))\n    if amount is None:\n        skipped.append(record.get(\"name\"))\n        continue",
      "line": "The same cleaning rules work on json records"
    },
    "lesson": {
      "lead": "The same cleaning rules work on json records. Clean text fields, parse amounts with to_number, skip None amounts and keep raw skipped values. Then group the good rows by region with count, sum and average.",
      "steps": [
        "Read fixed json lines from StringIO and clean region and amount with helpers.",
        "Skip records with None amounts and group good rows by region.",
        "Print kept names, skipped names, a grouped table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(my_dossiers):\n    if my_dossiers is None:\n        return None\n    text = str(my_dossiers).strip().lower()\n    if text in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return text\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        my_dossiers = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        my_dossiers = my_dossiers / 100\n    return my_dossiers\njsonl_text = \"\"\"{\"name\": \"Ada\", \"region\": \"North\", \"amount\": 1200, \"order_date\": \"2026-03-04\"}\n{\"name\": \"Ben\", \"region\": \"south\", \"amount\": null, \"order_date\": \"2026-03-05\"}\n{\"name\": \"Charlie\", \"region\": \"east \", \"amount\": \"NA\", \"order_date\": \"2026-04-02\"}\n{\"name\": \"Dana\", \"region\": \"north\", \"amount\": 850.5, \"order_date\": \"2026-03-10\"}\n\"\"\"\nmy_briefs = {}\nkept_names = []\nskipped = []\nfor line in io.StringIO(jsonl_text):\n    if not line.strip():\n        continue\n    record = json.loads(line)\n    name = clean_field(record.get(\"name\"))\n    region = clean_field(record.get(\"region\")) or \"blank\"\n    amount = to_number(record.get(\"amount\"))\n    if amount is None:\n        skipped.append(record.get(\"name\"))\n        continue\n    kept_names.append(name)\n    group = my_briefs.setdefault(region, {\"count\": 0, \"sum\": 0.0})\n    group[\"count\"] += 1\n    group[\"sum\"] += amount\nreport = [{\"region\": region, \"count\": my_briefs[region][\"count\"], \"sum\": my_briefs[region][\"sum\"], \"average\": my_briefs[region][\"sum\"] / my_briefs[region][\"count\"]} for region in sorted(my_briefs)]\nprint(\"kept names:\", kept_names)\nprint(\"skipped names:\", skipped)\nprint(pd.DataFrame(report).to_string(index=False))\nprint(\"numpy:\", np.array([len(kept_names), len(skipped), sum(my_digests[\"sum\"] for my_digests in report)]).tolist())\nplt.close(\"all\")",
      "tip": "Ben has null and Charlie has NA, so both are skipped. Ada and Dana both have region north after cleanup, giving one group with count two, sum 2050.5 and average 1025.25.",
      "output": "kept names: ['ada', 'dana']\nskipped names: ['Ben', 'Charlie']\nregion  count    sum  average\n north      2 2050.5  1025.25\nnumpy: [2.0, 2.0, 2050.5]\n"
    },
    "task": "Set {{v:json_text}} to these JSON lines joined by newlines: {{s:\"{\\\"name\\\":\\\" Ada \\\",\\\"region\\\":\\\" North \\\",\\\"amount\\\":\\\"1,200\\\"}\"}}, {{s:\"{\\\"name\\\":\\\"Ben\\\",\\\"region\\\":\\\"south\\\",\\\"amount\\\":\\\"NA\\\"}\"}}, {{s:\"{\\\"name\\\":\\\"Charlie\\\",\\\"region\\\":\\\"east\\\",\\\"amount\\\":650}\"}}, {{s:\"{\\\"name\\\":\\\"Dana\\\",\\\"region\\\":\\\"north\\\",\\\"amount\\\":\\\"850.5\\\"}\"}} and {{s:\"{\\\"name\\\":\\\"Eve\\\",\\\"region\\\":\\\"west\\\",\\\"amount\\\":\\\"bad\\\"}\"}}. Parse each non-empty line with {{fn:json.loads}}, clean name and region with strip and lower, and parse amounts with a helper that handles commas and missing markers. Skip rows with missing text or amounts, collect skipped raw amounts, and group good rows by region with count, sum and average rounded to {{n:2}} decimals. Print {{s:\"kept:\"}} and the kept count, {{s:\"skipped:\"}} and the skipped count, {{s:\"skipped values:\"}} and their raw amounts, {{s:\"total:\"}} and the kept sum, a DataFrame with region, count, sum and average columns sorted by region, and {{s:\"numpy:\"}} with group sums as a list. Required output:\n{{out:kept: 3\\nskipped: 2\\nskipped values: ['na', 'bad']\\ntotal: 2700.5\\nregion count sum average\\neast 1 650.0 650.00\\nnorth 2 2050.5 1025.25\\nnumpy: [650.0, 2050.5]}}",
    "expected": "kept: 3\nskipped: 2\nskipped values: ['na', 'bad']\ntotal: 2700.5\nregion count sum average\neast 1 650.0 650.00\nnorth 2 2050.5 1025.25\nnumpy: [650.0, 2050.5]",
    "hint": "Clean text fields before grouping. Keep a list of skipped raw amounts so the report shows what was dropped.",
    "require": {
      "re": /(?=[\s\S]*json\.loads\(line\))(?=[\s\S]*record\.get\("amount"\))(?=[\s\S]*"skipped values:")(?=[\s\S]*"average")/,
      "message": "Clean JSON lines, skip bad amounts and group good rows by region with counts, sums, averages and the skipped values."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "pandas read csv",
    "ref": {
      "title": "pandas read csv",
      "text": "Pandas can read the same csv string with pd.read_csv(io.StringIO(csv_text)), with no file and no download. It turns blank fields and the text NA into missing values by default, and missing values show as NaN in the table.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_notes = pd.read_csv(io.StringIO(csv_text))\nprint(\"shape:\", my_notes.shape)\nprint(\"missing:\", my_notes.isna().sum().to_dict())",
      "line": "Pandas can read the same csv string with pd.read_csv(io.StringIO(csv_text)), with no file and no download"
    },
    "lesson": {
      "lead": "Pandas can read the same csv string with pd.read_csv(io.StringIO(csv_text)), with no file and no download. It turns blank fields and the text NA into missing values by default, and missing values show as NaN in the table.",
      "steps": [
        "Store a csv string with blank and NA amounts and one blank date.",
        "Read it with pd.read_csv(io.StringIO(csv_text)).",
        "Print shape, columns, missing counts per column, the table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,region,amount,order_date\nAda,north,\"1,200\",2026-03-04\nBen,south,,\nCharlie,east,NA,2026-04-02\nDana,north,850.5,2026-03-10\n\"\"\"\nmy_bulletins = pd.read_csv(io.StringIO(csv_text))\nmissing = my_bulletins.isna().sum().to_dict()\nprint(\"shape:\", my_bulletins.shape)\nprint(\"columns:\", list(my_bulletins.columns))\nprint(\"missing:\", missing)\nprint(my_bulletins.to_string(index=False))\nprint(\"numpy:\", np.array(list(missing.values())).tolist())\nplt.close(\"all\")",
      "tip": "Pandas sees four rows and four columns in memory. Blank amount and date count as missing, and the text NA is also missing by default. The amount text 1,200 stays text until you clean it.",
      "output": "shape: (4, 4)\ncolumns: ['name', 'region', 'amount', 'order_date']\nmissing: {'name': 0, 'region': 0, 'amount': 2, 'order_date': 1}\n   name region amount order_date\n    Ada  north  1,200 2026-03-04\n    Ben  south    NaN        NaN\nCharlie   east    NaN 2026-04-02\n   Dana  north  850.5 2026-03-10\nnumpy: [0, 0, 2, 1]\n"
    },
    "task": "Set {{v:csv_text}} to a CSV string with header {{s:\"name,region,amount,order_date\"}} and rows {{s:\" Ada ,north,1200,2026-03-04\"}}, {{s:\"Ben,south,NA,2026-03-05\"}}, {{s:\"Charlie,east,,2026-04-02\"}} and {{s:\"Dana,north,850.5,\"}}. Read it with {{fn:pd.read_csv}} over {{fn:io.StringIO}} into a DataFrame. Print {{s:\"shape:\"}} and the shape, {{s:\"columns:\"}} and the column list, {{s:\"missing:\"}} and the missing count per column as a dict, and the DataFrame table with {{fn:to_string}} and index false. Required output:\n{{out:shape: (4, 4)\\ncolumns: ['name', 'region', 'amount', 'order_date']\\nmissing: {'name': 0, 'region': 0, 'amount': 2, 'order_date': 1}\\nname region amount order_date\\nada north 1200.0 2026-03-04\\nben south nan 2026-03-05\\ncharlie east nan 2026-04-02\\ndana north 850.5 nan}}",
    "expected": "shape: (4, 4)\ncolumns: ['name', 'region', 'amount', 'order_date']\nmissing: {'name': 0, 'region': 0, 'amount': 2, 'order_date': 1}\nname region amount order_date\nada north 1200.0 2026-03-04\nben south nan 2026-03-05\ncharlie east nan 2026-04-02\ndana north 850.5 nan",
    "hint": "Pandas reads the CSV text directly from StringIO. Use isna summed per column to see missing counts.",
    "require": {
      "re": /(?=[\s\S]*pd\.read_csv\(io\.StringIO\(csv_text\)\))(?=[\s\S]*isna\(\)\.sum\(\)\.to_dict\(\))(?=[\s\S]*to_string\(index=False\))/,
      "message": "Read the CSV string with pandas, then print the shape, columns, missing counts and table."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "clean with pandas",
    "ref": {
      "title": "clean with pandas",
      "text": "lower(). to_numeric(errors=\"coerce\") after removing commas, parse fixed dates, drop rows with missing needed fields and group the rest.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_folios = pd.read_csv(io.StringIO(csv_text), dtype=str, keep_default_na=False)\nmy_folios[\"region\"] = my_folios[\"region\"].str.strip().str.lower()\nmy_folios[\"amount\"] = pd.to_numeric(my_folios[\"amount\"].str.replace(\",\", \"\", regex=False), errors=\"coerce\")\nmy_folios[\"order_date\"] = pd.to_datetime(my_folios[\"order_date\"].str.strip(), format=\"%Y-%m-%d\", errors=\"coerce\")",
      "line": "Lower()"
    },
    "lesson": {
      "lead": "Read the csv as text with dtype=str and keep_default_na=False, then clean fields with .str.strip().str.lower(). Convert amounts with pd.to_numeric(errors=\"coerce\") after removing commas, parse fixed dates, drop rows with missing needed fields and group the rest.",
      "steps": [
        "Read a messy csv string as text with pandas from StringIO.",
        "Clean text fields, convert amounts and dates, and drop rows with missing fields.",
        "Print kept and skipped counts, a clean table, a grouped table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,region,amount,order_date\n Ada , North ,\"1,200\",2026-03-04\nBen,South,,2026-03-05\nCHARLIE,east,NA,2026-04-02\nDana,north,850.5,2026-03-10\nEve,west,bad,2026-03-11\n\"\"\"\nmy_memos = pd.read_csv(io.StringIO(csv_text), dtype=str, keep_default_na=False)\nbefore = len(my_memos)\nmy_memos[\"name\"] = my_memos[\"name\"].str.strip().str.lower()\nmy_memos[\"region\"] = my_memos[\"region\"].str.strip().str.lower()\nmy_memos[\"amount\"] = pd.to_numeric(my_memos[\"amount\"].str.strip().str.replace(\",\", \"\", regex=False), errors=\"coerce\")\nmy_memos[\"order_date\"] = pd.to_datetime(my_memos[\"order_date\"].str.strip(), format=\"%Y-%m-%d\", errors=\"coerce\")\nclean = my_memos.dropna(subset=[\"name\", \"region\", \"amount\", \"order_date\"]).copy()\nskipped = before - len(clean)\nreport = clean.groupby(\"region\", as_index=False).agg(count=(\"amount\", \"count\"), sum=(\"amount\", \"sum\"), mean=(\"amount\", \"mean\"))\nprint(\"kept:\", len(clean), \"skipped:\", skipped)\nprint(clean.assign(order_date=clean[\"order_date\"].dt.strftime(\"%Y-%m-%d\")).to_string(index=False))\nprint(report.to_string(index=False))\nprint(\"numpy:\", report[\"sum\"].to_numpy().tolist())\nplt.close(\"all\")",
      "tip": "Ben's blank amount, Charlie's NA and Eve's bad text all become missing after to_numeric(errors=\"coerce\"), then dropna removes those rows. North keeps Ada and Dana, count two, sum 2050.5, mean 1025.25, with three rows skipped.",
      "output": "kept: 2 skipped: 3\nname region  amount order_date\n ada  north  1200.0 2026-03-04\ndana  north   850.5 2026-03-10\nregion  count    sum    mean\n north      2 2050.5 1025.25\nnumpy: [2050.5]\n"
    },
    "task": "Set {{v:csv_text}} to a CSV string with header {{s:\"name,region,amount,order_date\"}} and rows {{s:\" Cedar , North ,\\\"2,500\\\",2026-04-01\"}}, {{s:\"Ben,South,NA,2026-04-02\"}}, {{s:\"Dana,North,1200,2026-04-04\"}}, {{s:\"Eve,east,bad,2026-04-05\"}} and {{s:\"Frank,west,450,2026-04-06\"}}. Read with {{fn:pd.read_csv}} using dtype string and {{v:keep_default_na}} false. Strip and lowercase name and region, remove commas from amount text and convert with {{fn:pd.to_numeric}} using errors coerce, parse order_date with {{fn:pd.to_datetime}} and format {{s:\"%Y-%m-%d\"}}, and drop rows with missing name, region, amount or date. Group kept rows by region with count, sum and mean rounded to {{n:2}} decimals. Print {{s:\"kept:\"}} and the kept count, {{s:\"skipped:\"}} and the skipped count on one line, the clean table with name, region, amount and order_date, the group table, and {{s:\"numpy:\"}} with group sums as a list. Required output:\n{{out:kept: 3 skipped: 2\\nname region amount order_date\\ncedar north 2500.0 2026-04-01\\ndana north 1200.0 2026-04-04\\nfrank west 450.0 2026-04-06\\nregion count sum mean\\nnorth 2 3700.0 1850.0\\nwest 1 450.0 450.0\\nnumpy: [3700.0, 450.0]}}",
    "expected": "kept: 3 skipped: 2\nname region amount order_date\ncedar north 2500.0 2026-04-01\ndana north 1200.0 2026-04-04\nfrank west 450.0 2026-04-06\nregion count sum mean\nnorth 2 3700.0 1850.0\nwest 1 450.0 450.0\nnumpy: [3700.0, 450.0]",
    "hint": "Read everything as text first so pandas does not guess types. Coerce amount and date errors to missing, then dropna.",
    "require": {
      "re": /(?=[\s\S]*keep_default_na=False)(?=[\s\S]*pd\.to_numeric\(.*errors="coerce")(?=[\s\S]*pd\.to_datetime\(.*errors="coerce")(?=[\s\S]*groupby\("region")/,
      "message": "Clean the CSV with pandas text fields, numeric and date coercion, drop bad rows and group by region."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "compare pandas and hand",
    "ref": {
      "title": "compare pandas and hand",
      "text": "DictReader and helpers, once with pandas read_csv from StringIO. Compare kept count, skipped count and grouped totals to make sure both paths agree.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nhand_report = sorted(hand_groups.items())\npandas_report = clean.groupby(\"region\", as_index=False).agg(...)\nprint(\"same totals:\", same_totals)",
      "line": "DictReader and helpers, once with pandas read_csv from StringIO"
    },
    "lesson": {
      "lead": "Run the same cleaning on the same fixed csv string twice: once by hand with csv.DictReader and helpers, once with pandas read_csv from StringIO. Compare kept count, skipped count and grouped totals to make sure both paths agree.",
      "steps": [
        "Clean the same messy csv with the hand parser into regions, count, sum and average.",
        "Clean the same text with pandas read_csv, to_numeric and groupby.",
        "Compare kept, skipped and group totals, print both tables combined, a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(my_frames):\n    if my_frames is None:\n        return None\n    text = str(my_frames).strip().lower()\n    if text in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return text\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        my_frames = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        my_frames = my_frames / 100\n    return my_frames\ncsv_text = \"\"\"name,region,amount,order_date\n Ada , North ,\"1,200\",2026-03-04\nBen,South,,2026-03-05\nCHARLIE,east,NA,2026-04-02\nDana,north,850.5,2026-03-10\nEve,west,bad,2026-03-11\n\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nhand_groups = {}\nhand_skipped = 0\nfor main_register in rows:\n    region = clean_field(main_register[\"region\"]) or \"blank\"\n    amount = to_number(main_register[\"amount\"])\n    if amount is None:\n        hand_skipped += 1\n        continue\n    group = hand_groups.setdefault(region, {\"count\": 0, \"sum\": 0.0})\n    group[\"count\"] += 1\n    group[\"sum\"] += amount\nhand_report = [{\"region\": region, \"count\": hand_groups[region][\"count\"], \"sum\": hand_groups[region][\"sum\"], \"average\": hand_groups[region][\"sum\"] / hand_groups[region][\"count\"]} for region in sorted(hand_groups)]\nmain_roster = pd.read_csv(io.StringIO(csv_text), dtype=str, keep_default_na=False)\nbefore = len(main_roster)\nmain_roster[\"name\"] = main_roster[\"name\"].str.strip().str.lower()\nmain_roster[\"region\"] = main_roster[\"region\"].str.strip().str.lower()\nmain_roster[\"amount\"] = pd.to_numeric(main_roster[\"amount\"].str.strip().str.replace(\",\", \"\", regex=False), errors=\"coerce\")\nmain_roster[\"order_date\"] = pd.to_datetime(main_roster[\"order_date\"].str.strip(), format=\"%Y-%m-%d\", errors=\"coerce\")\nclean = main_roster.dropna(subset=[\"name\", \"region\", \"amount\", \"order_date\"]).copy()\npandas_skipped = before - len(clean)\npandas_report = clean.groupby(\"region\", as_index=False).agg(count=(\"amount\", \"count\"), sum=(\"amount\", \"sum\"), average=(\"amount\", \"mean\"))\nsame_totals = len(hand_report) == len(pandas_report) and all(abs(hand_report[main_stock][\"sum\"] - pandas_report.iloc[main_stock][\"sum\"]) < 1e-9 and hand_report[main_stock][\"count\"] == pandas_report.iloc[main_stock][\"count\"] for main_stock in range(len(hand_report)))\nprint(\"hand kept:\", sum(main_register[\"count\"] for main_register in hand_report), \"pandas kept:\", len(clean))\nprint(\"hand skipped:\", hand_skipped, \"pandas skipped:\", pandas_skipped)\nprint(\"same totals:\", same_totals)\ncomparison = pd.concat([pd.DataFrame(hand_report).assign(method=\"hand\"), pandas_report.assign(method=\"pandas\")], ignore_index=True)[[\"method\", \"region\", \"count\", \"sum\", \"average\"]]\nprint(comparison.to_string(index=False))\nprint(\"numpy:\", np.array([sum(main_register[\"sum\"] for main_register in hand_report), float(pandas_report[\"sum\"].sum())]).tolist())\nplt.close(\"all\")",
      "tip": "Both paths keep two rows and skip three. Both find north with count two and sum 2050.5. A difference would point to a bug in one cleaning rule, before you trust the report.",
      "output": "hand kept: 2 pandas kept: 2\nhand skipped: 3 pandas skipped: 3\nsame totals: True\nmethod region  count    sum  average\n  hand  north      2 2050.5  1025.25\npandas  north      2 2050.5  1025.25\nnumpy: [2050.5, 2050.5]\n"
    },
    "task": "Set {{v:csv_text}} to a CSV string with header {{s:\"name,region,amount,order_date\"}} and rows {{s:\" Ada , North ,\\\"1,250\\\",2026-05-01\"}}, {{s:\"Ben,South,NA,2026-05-02\"}}, {{s:\"Charlie,east,650,2026-05-03\"}}, {{s:\"Dana,north,bad,2026-05-04\"}} and {{s:\"Eve,west,550,2026-05-05\"}}. Clean it twice: by hand with {{fn:csv.DictReader}}, strip and lower helpers, number parsing and date parsing, and with pandas using {{fn:pd.read_csv}}, numeric coercion and {{fn:pd.to_datetime}}. Compare kept count, skipped count and total. Print {{s:\"hand kept:\"}} and the count, {{s:\"pandas kept:\"}} and the count, {{s:\"hand skipped:\"}} and the count, {{s:\"pandas skipped:\"}} and the count, {{s:\"same totals:\"}} and the comparison, a DataFrame with method, kept, skipped and total columns, a DataFrame with method, region and total columns for both methods, and {{s:\"numpy:\"}} with both totals. Required output:\n{{out:hand kept: 3 pandas kept: 3\\nhand skipped: 2 pandas skipped: 2\\nsame totals: true\\nmethod kept skipped total\\nhand 3 2 2450.0\\npandas 3 2 2450.0\\nmethod region total\\nhand east 650.0\\nhand north 1250.0\\nhand west 550.0\\npandas east 650.0\\npandas north 1250.0\\npandas west 550.0\\nnumpy: [2450.0, 2450.0]}}",
    "expected": "hand kept: 3 pandas kept: 3\nhand skipped: 2 pandas skipped: 2\nsame totals: true\nmethod kept skipped total\nhand 3 2 2450.0\npandas 3 2 2450.0\nmethod region total\nhand east 650.0\nhand north 1250.0\nhand west 550.0\npandas east 650.0\npandas north 1250.0\npandas west 550.0\nnumpy: [2450.0, 2450.0]",
    "hint": "Run both cleaning paths on the same text. Compare kept rows, skipped rows and totals before you trust the result.",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader\(io\.StringIO\(csv_text\)\))(?=[\s\S]*pd\.read_csv\(io\.StringIO\(csv_text\))(?=[\s\S]*same =)(?=[\s\S]*"numpy:")/,
      "message": "Clean one CSV by hand and with pandas, compare kept, skipped and grouped totals and print the tables."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "pandas filter on your orders",
    "intro": "Pick your own orders and cutoff date, clean them with pandas, filter and group by region.",
    "task": "Set {{v:csv_text}} to your own CSV text with header {{s:\"name,region,amount,order_date\"}} and at least six rows: some good rows with mixed case and extra spaces, plus a bad amount row and a bad date row. Choose your own cutoff date like {{s:\"2026-04-10\"}}. Read with {{fn:pd.read_csv}}, strip and lowercase name and region, parse amount after removing commas with numeric coercion, parse dates with format {{s:\"%Y-%m-%d\"}}, and drop rows with missing needed fields. Set your cutoff and keep rows on or after it. Group recent rows by region with count, sum and mean rounded to {{n:2}} decimals. Print {{s:\"kept:\"}} and kept count, {{s:\"skipped:\"}} and skipped count, and {{s:\"on or after cutoff:\"}} and the recent count on one line. Print the recent table, the group table, {{s:\"numpy:\"}} with group sums as a list, and {{s:\"what you built: a pandas order report from StringIO that cleans fields, parses dates and filters recent rows.\"}}. Pick your own rows, regions, amounts, dates and cutoff.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*pd\.read_csv\s*\(\s*io\.StringIO\s*\()(?=[\s\S]*pd\.to_numeric\s*\()(?=[\s\S]*pd\.to_datetime\s*\()(?=[\s\S]*pd\.Timestamp\s*\()(?=[\s\S]*groupby\s*\()(?=[\s\S]*what you built: a pandas order report)(?=[\s\S]*print\s*\()/,
      "message": "Read with pd.read_csv(io.StringIO), clean with pd.to_numeric and pd.to_datetime, filter with pd.Timestamp(cutoff), groupby region; print counts, tables, numpy, what you built."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "json lines by date",
    "ref": {
      "title": "json lines by date",
      "text": "Dates in json lines arrive as text too.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nvalid = []\ninvalid = []\nfor main_receipts in io.StringIO(jsonl_text):\n    record = json.loads(main_receipts)\n    parsed = parse_date(record.get(\"order_date\"))\n    if parsed is None:\n        invalid.append(record.get(\"name\"))\n    else:\n        valid.append((record, parsed))",
      "line": "Dates in json lines arrive as text too"
    },
    "lesson": {
      "lead": "Dates in json lines arrive as text too. Parse them with the same fixed format, keep the raw date string, send invalid dates to a separate list and sort valid rows newest first by the parsed date.",
      "steps": [
        "Store four json lines, one with a bad date.",
        "Parse order_date with one fixed format and keep raw dates.",
        "Sort valid records newest first, print sorted names, a table, invalid names and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef parse_date(raw):\n    if raw is None:\n        return None\n    text = str(raw).strip()\n    try:\n        return datetime.strptime(text, \"%Y-%m-%d\").date()\n    except ValueError:\n        return None\njsonl_text = \"\"\"{\"name\": \"Ada\", \"region\": \"North\", \"amount\": \"1,200\", \"order_date\": \"2026-03-04\"}\n{\"name\": \"Ben\", \"region\": \"south\", \"amount\": null, \"order_date\": \"2026-03-18\"}\n{\"name\": \"Charlie\", \"region\": \"east\", \"amount\": \"65%\", \"order_date\": \"bad\"}\n{\"name\": \"Dana\", \"region\": \"north\", \"amount\": 850.5, \"order_date\": \"2026-03-10\"}\n\"\"\"\nvalid = []\ninvalid = []\nfor main_bookings in io.StringIO(jsonl_text):\n    if not main_bookings.strip():\n        continue\n    record = json.loads(main_bookings)\n    parsed = parse_date(record.get(\"order_date\"))\n    if parsed is None:\n        invalid.append(record.get(\"name\"))\n    else:\n        valid.append((record, parsed))\nvalid_sorted = sorted(valid, key=lambda main_invoices: main_invoices[1], reverse=True)\nprint(\"sorted names:\", [record[\"name\"] for record, parsed in valid_sorted])\nprint(\"invalid names:\", invalid)\nprint(pd.DataFrame([{\"name\": record[\"name\"], \"region\": record[\"region\"].strip(), \"raw_date\": record[\"order_date\"], \"iso\": parsed.isoformat()} for record, parsed in valid_sorted]).to_string(index=False))\nprint(\"numpy:\", np.array([parsed.day for record, parsed in valid_sorted]).tolist())\nplt.close(\"all\")",
      "tip": "Ben is newest with 2026-03-18, then Dana with 2026-03-10, then Ada with 2026-03-04. Charlie has a bad date and goes to invalid names without stopping the sort. Raw date text stays in the table.",
      "output": "sorted names: ['Ben', 'Dana', 'Ada']\ninvalid names: ['Charlie']\nname region   raw_date        iso\n Ben  south 2026-03-18 2026-03-18\nDana  north 2026-03-10 2026-03-10\n Ada  North 2026-03-04 2026-03-04\nnumpy: [18, 10, 4]\n"
    },
    "task": "Set {{v:json_text}} to these JSON lines joined by newlines: {{s:\"{\\\"name\\\":\\\"Ada\\\",\\\"region\\\":\\\"North\\\",\\\"date\\\":\\\"2026-03-04\\\"}\"}}, {{s:\"{\\\"name\\\":\\\"Ben\\\",\\\"region\\\":\\\"south\\\",\\\"date\\\":\\\"2026-03-18\\\"}\"}}, {{s:\"{\\\"name\\\":\\\"Charlie\\\",\\\"region\\\":\\\"east\\\",\\\"date\\\":\\\"bad\\\"}\"}}, {{s:\"{\\\"name\\\":\\\"Dana\\\",\\\"region\\\":\\\"north\\\",\\\"date\\\":\\\"2026-03-10\\\"}\"}} and {{s:\"{\\\"name\\\":\\\"Eve\\\",\\\"region\\\":\\\"west\\\",\\\"date\\\":null}\"}}. Read non-empty lines with {{fn:json.loads}} and parse dates with {{fn:datetime.strptime}} and format {{s:\"%Y-%m-%d\"}}. Send invalid dates to an invalid names list and sort valid rows newest first by parsed date. Print {{s:\"sorted names:\"}} and the valid names, {{s:\"invalid names:\"}} and the invalid names, a DataFrame with name, region, raw_date and iso columns, and {{s:\"numpy:\"}} with the day numbers of sorted valid rows. Required output:\n{{out:sorted names: ['ben', 'dana', 'ada']\\ninvalid names: ['charlie', 'eve']\\nname region raw_date iso\\nben south 2026-03-18 2026-03-18\\ndana north 2026-03-10 2026-03-10\\nada north 2026-03-04 2026-03-04\\nnumpy: [18, 10, 4]}}",
    "expected": "sorted names: ['ben', 'dana', 'ada']\ninvalid names: ['charlie', 'eve']\nname region raw_date iso\nben south 2026-03-18 2026-03-18\ndana north 2026-03-10 2026-03-10\nada north 2026-03-04 2026-03-04\nnumpy: [18, 10, 4]",
    "hint": "Keep the raw date beside the parsed date and sort valid rows by the parsed date in reverse order.",
    "require": {
      "re": /(?=[\s\S]*json\.loads\(line\))(?=[\s\S]*strptime.*%Y-%m-%d)(?=[\s\S]*reverse=True)(?=[\s\S]*\.day)/,
      "message": "Parse JSON lines with fixed dates, separate invalid dates, sort valid rows newest first and print the table."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "two sources same totals",
    "ref": {
      "title": "two sources same totals",
      "text": "The same records can arrive as csv text and as json lines. Clean both sources with the same rules and compare kept count, skipped count, sum and average.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nprint(\"csv kept:\", len(csv_kept), \"json kept:\", len(json_kept))\nprint(\"same totals:\", csv_total == json_total == pandas_total)",
      "line": "The same records can arrive as csv text and as json lines"
    },
    "lesson": {
      "lead": "The same records can arrive as csv text and as json lines. Clean both sources with the same rules and compare kept count, skipped count, sum and average. Pandas read_csv from StringIO gives a third check.",
      "steps": [
        "Store the same three orders as a csv string and as json lines.",
        "Clean csv by hand, json lines by hand and the csv with pandas.",
        "Compare kept, skipped and totals, print a side-by-side table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(main_ratings):\n    if main_ratings is None:\n        return None\n    text = str(main_ratings).strip().lower()\n    if text in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return text\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        main_ratings = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        main_ratings = main_ratings / 100\n    return main_ratings\ncsv_text = \"\"\"name,region,amount,order_date\nAda,north,\"1,200\",2026-03-04\nBen,south,NA,2026-03-05\nDana,north,850.5,2026-03-10\n\"\"\"\njsonl_text = \"\"\"{\"name\": \" Ada \", \"region\": \"North\", \"amount\": \"1,200\", \"order_date\": \"2026-03-04\"}\n{\"name\": \"Ben\", \"region\": \"south\", \"amount\": null, \"order_date\": \"2026-03-05\"}\n{\"name\": \"Dana\", \"region\": \"north\", \"amount\": 850.5, \"order_date\": \"2026-03-10\"}\n\"\"\"\ncsv_kept = []\ncsv_skipped = 0\nfor main_visits in csv.DictReader(io.StringIO(csv_text)):\n    amount = to_number(main_visits[\"amount\"])\n    if amount is None:\n        csv_skipped += 1\n        continue\n    csv_kept.append({\"name\": clean_field(main_visits[\"name\"]), \"region\": clean_field(main_visits[\"region\"]), \"amount\": amount})\njson_kept = []\njson_skipped = 0\nfor line in io.StringIO(jsonl_text):\n    if not line.strip():\n        continue\n    record = json.loads(line)\n    amount = to_number(record.get(\"amount\"))\n    if amount is None:\n        json_skipped += 1\n        continue\n    json_kept.append({\"name\": clean_field(record.get(\"name\")), \"region\": clean_field(record.get(\"region\")), \"amount\": amount})\nmain_logs = pd.read_csv(io.StringIO(csv_text), dtype=str, keep_default_na=False)\nbefore = len(main_logs)\nmain_logs[\"name\"] = main_logs[\"name\"].str.strip().str.lower()\nmain_logs[\"region\"] = main_logs[\"region\"].str.strip().str.lower()\nmain_logs[\"amount\"] = pd.to_numeric(main_logs[\"amount\"].str.strip().str.replace(\",\", \"\", regex=False), errors=\"coerce\")\nmain_logs[\"order_date\"] = pd.to_datetime(main_logs[\"order_date\"].str.strip(), format=\"%Y-%m-%d\", errors=\"coerce\")\nclean = main_logs.dropna(subset=[\"name\", \"region\", \"amount\", \"order_date\"]).copy()\npandas_skipped = before - len(clean)\ncsv_total = sum(main_visits[\"amount\"] for main_visits in csv_kept)\njson_total = sum(main_visits[\"amount\"] for main_visits in json_kept)\npandas_total = float(clean[\"amount\"].sum())\nsame_totals = abs(csv_total - json_total) < 1e-9 and abs(csv_total - pandas_total) < 1e-9\nsummary = pd.DataFrame([{\"source\": \"csv hand\", \"kept\": len(csv_kept), \"skipped\": csv_skipped, \"total\": csv_total}, {\"source\": \"json lines\", \"kept\": len(json_kept), \"skipped\": json_skipped, \"total\": json_total}, {\"source\": \"pandas csv\", \"kept\": len(clean), \"skipped\": pandas_skipped, \"total\": pandas_total}])\nprint(\"same totals:\", same_totals)\nprint(summary.to_string(index=False))\nprint(\"numpy:\", np.array([csv_total, json_total, pandas_total]).tolist())\nplt.close(\"all\")",
      "tip": "All three paths keep two rows, skip one and total 2050.5. The json line has extra spaces around Ada, and the csv has the text NA; both cleaners normalize the same way, so the reports match.",
      "output": "same totals: True\n    source  kept  skipped  total\n  csv hand     2        1 2050.5\njson lines     2        1 2050.5\npandas csv     2        1 2050.5\nnumpy: [2050.5, 2050.5, 2050.5]\n"
    },
    "task": "Use the same records in two forms. Set {{v:csv_text}} to header {{s:\"name,region,amount,order_date\"}} with rows {{s:\" Ada ,north,\\\"1,200\\\",2026-05-01\"}}, {{s:\"Ben,south,NA,2026-05-02\"}} and {{s:\"Dana,north,850.5,2026-05-03\"}}. Set {{v:json_text}} to JSON lines with name {{s:\" Ada \"}}, region {{s:\"north\"}}, amount {{s:\"1,200\"}} and date {{s:\"2026-05-01\"}}; name {{s:\"Ben\"}}, region {{s:\"south\"}}, amount {{s:\"NA\"}} and date {{s:\"2026-05-02\"}}; and name {{s:\"Dana\"}}, region {{s:\"north\"}}, amount {{s:\"850.5\"}} and date {{s:\"2026-05-03\"}}. Clean CSV by hand with {{fn:csv.DictReader}}, clean JSON lines with {{fn:json.loads}}, and clean the CSV with pandas. For each source compute kept count, skipped count, total and average. Print {{s:\"same totals:\"}} and whether all three summaries match, a DataFrame with source, kept, skipped and total columns for csv hand, json lines and pandas csv, and {{s:\"numpy:\"}} with the three totals. Required output:\n{{out:same totals: true\\nsource kept skipped total\\ncsv hand 2 1 2050.5\\njson lines 2 1 2050.5\\npandas csv 2 1 2050.5\\nnumpy: [2050.5, 2050.5, 2050.5]}}",
    "expected": "same totals: true\nsource kept skipped total\ncsv hand 2 1 2050.5\njson lines 2 1 2050.5\npandas csv 2 1 2050.5\nnumpy: [2050.5, 2050.5, 2050.5]",
    "hint": "Use one shared summary helper for both sources and pandas. Clean names, regions, numbers and dates with the same rules.",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader\(io\.StringIO\(csv_text\)\))(?=[\s\S]*json\.loads\(line\))(?=[\s\S]*pd\.read_csv\(io\.StringIO\(csv_text\))(?=[\s\S]*summarize)/,
      "message": "Clean CSV, JSON lines and pandas versions of the same records and compare their summaries and totals."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "skip reasons table",
    "ref": {
      "title": "skip reasons table",
      "text": "A skipped row should say why it was skipped. Check the row size, then required fields, then number and date parsing.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nif len(row) != len(header):\n    reason = \"wrong field count\"\nelif name is None:\n    reason = \"missing name\"\nelif amount is None:\n    reason = \"bad amount\"\nreasons[reason] = reasons.get(reason, 0) + 1",
      "line": "A skipped row should say why it was skipped"
    },
    "lesson": {
      "lead": "A skipped row should say why it was skipped. Check the row size, then required fields, then number and date parsing. Count each reason in a dict so the report shows exactly how many rows were dropped and why.",
      "steps": [
        "Define clean_field, to_number and parse_date.",
        "Read fixed csv rows and test row size, name, region, amount and date in order.",
        "Print kept rows, skipped rows with reasons, a reason count table, a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(main_entries):\n    if main_entries is None:\n        return None\n    main_listings = str(main_entries).strip().lower()\n    if main_listings in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return main_listings\ndef to_number(main_listings):\n    if main_listings is None:\n        return None\n    cleaned = str(main_listings).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        main_entries = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        main_entries = main_entries / 100\n    return main_entries\ndef parse_date(main_panels):\n    if main_panels is None:\n        return None\n    main_listings = str(main_panels).strip()\n    try:\n        return datetime.strptime(main_listings, \"%Y-%m-%d\").date()\n    except ValueError:\n        return None\ncsv_text = \"\"\"name,region,amount,order_date\n Ada ,north,1200,2026-03-04\nBen,south,NA,2026-03-05\n,west,500,2026-03-06\nCharlie,east,650,bad-date\nDana,north,bad,2026-03-08\nEve,west,300\nFrank,east,850,2026-03-09\n\"\"\"\nrows = list(csv.reader(io.StringIO(csv_text)))\nheader = rows[0]\nkept = []\nskipped = []\nreasons = {}\nreason_order = [\"wrong field count\", \"missing name\", \"missing region\", \"bad amount\", \"bad date\"]\nfor index, row in enumerate(rows[1:], 1):\n    if len(row) != len(header):\n        reason = \"wrong field count\"\n    else:\n        name = clean_field(row[0])\n        region = clean_field(row[1])\n        amount = to_number(row[2])\n        parsed = parse_date(row[3])\n        if name is None:\n            reason = \"missing name\"\n        elif region is None:\n            reason = \"missing region\"\n        elif amount is None:\n            reason = \"bad amount\"\n        elif parsed is None:\n            reason = \"bad date\"\n        else:\n            reason = None\n    if reason is not None:\n        skipped.append((index, reason))\n        reasons[reason] = reasons.get(reason, 0) + 1\n        continue\n    kept.append({\"name\": name, \"region\": region, \"amount\": amount, \"order_date\": parsed.isoformat()})\nprint(\"kept:\", [row[\"name\"] for row in kept])\nprint(\"skipped:\", skipped)\nprint(pd.DataFrame([{\"reason\": reason, \"count\": reasons.get(reason, 0)} for reason in reason_order]).to_string(index=False))\nprint(pd.DataFrame(kept).to_string(index=False))\nprint(\"numpy:\", np.array([len(kept), len(skipped)]).tolist())\nplt.close(\"all\")",
      "tip": "Ada and Frank are kept. Ben has NA and Dana has bad, so both are bad amount. The blank name is missing name, Charlie's date is bad date and Eve's short row is wrong field count.",
      "output": "kept: ['ada', 'frank']\nskipped: [(2, 'bad amount'), (3, 'missing name'), (4, 'bad date'), (5, 'bad amount'), (6, 'wrong field count')]\n           reason  count\nwrong field count      1\n     missing name      1\n   missing region      0\n       bad amount      2\n         bad date      1\n name region  amount order_date\n  ada  north  1200.0 2026-03-04\nfrank   east   850.0 2026-03-09\nnumpy: [2, 5]\n"
    },
    "task": "Use a CSV string with header {{s:\"order_id,customer,region,amount,order_date\"}} and rows {{s:\"2001,Ada,north,1200,2026-04-01\"}}, {{s:\",Dana,north,1000,2026-04-02\"}}, {{s:\"2003,Ben,south,bad,2026-04-03\"}}, {{s:\"2004,Eve,west,700,bad-date\"}}, {{s:\"2005,Frank,north\"}}, {{s:\"2006,Grace,east,500,2026-04-05,extra\"}}, {{s:\"2007,Heidi,south,NA,2026-04-06\"}} and {{s:\"2008,Ivan,east,15%,2026-04-07\"}}. Read with {{fn:csv.reader}}. For each data row number starting at {{n:1}}, check row width against the header, then required fields, then amount parsing with percent support, then date parsing with format {{s:\"%Y-%m-%d\"}}. Record reason {{s:\"wrong field count\"}}, {{s:\"missing field\"}}, {{s:\"bad amount\"}} or {{s:\"bad date\"}}, and keep good rows with cleaned lowercase customer and region. Print {{s:\"kept:\"}} and kept customer names, {{s:\"skipped:\"}} and the row number and reason pairs, a DataFrame with reason and count columns for the four reasons, and {{s:\"numpy:\"}} with the four counts. Required output:\n{{out:kept: ['ada', 'ivan']\\nskipped: [(2, 'missing field'), (3, 'bad amount'), (4, 'bad date'), (5, 'wrong field count'), (6, 'wrong field count'), (7, 'bad amount')]\\nreason count\\nwrong field count 2\\nmissing field 1\\nbad amount 2\\nbad date 1\\nnumpy: [2, 1, 2, 1]}}",
    "expected": "kept: ['ada', 'ivan']\nskipped: [(2, 'missing field'), (3, 'bad amount'), (4, 'bad date'), (5, 'wrong field count'), (6, 'wrong field count'), (7, 'bad amount')]\nreason count\nwrong field count 2\nmissing field 1\nbad amount 2\nbad date 1\nnumpy: [2, 1, 2, 1]",
    "hint": "Check the row width first, then required text and amount and date. Count each skip reason in a dict in the order the report lists.",
    "require": {
      "re": /(?=[\s\S]*csv\.reader\(io\.StringIO\(csv_text\)\))(?=[\s\S]*"wrong field count": 0)(?=[\s\S]*"bad amount": 0)(?=[\s\S]*"bad date": 0)/,
      "message": "Count skip reasons for wrong width, missing fields, bad amounts and bad dates, then print kept names, skips and counts."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "dedupe after cleaning",
    "ref": {
      "title": "dedupe after cleaning",
      "text": "Clean rows first, drop bad ones, then remove duplicates. The cleaned order id identifies the order, so Ada and ada with extra spaces now match.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmain_notes = record[\"order_id\"]\nrank = (record[\"date\"], record[\"index\"])\nif main_notes not in best or rank > best[main_notes][0]:\n    best[main_notes] = (rank, record)",
      "line": "Clean rows first, drop bad ones, then remove duplicates"
    },
    "lesson": {
      "lead": "Clean rows first, drop bad ones, then remove duplicates. The cleaned order id identifies the order, so Ada and ada with extra spaces now match. Keep the row with the latest parsed date, or the later row on a tie, and count older duplicates as skipped.",
      "steps": [
        "Define clean_field, to_number and parse_date.",
        "Read fixed csv rows, clean fields and skip bad amounts or dates.",
        "Dedupe cleaned order ids by latest date, print kept and dropped counts, table and NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(main_boards):\n    if main_boards is None:\n        return None\n    main_charts = str(main_boards).strip().lower()\n    if main_charts in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return main_charts\ndef to_number(main_charts):\n    if main_charts is None:\n        return None\n    cleaned = str(main_charts).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        main_boards = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        main_boards = main_boards / 100\n    return main_boards\ndef parse_date(main_atlases):\n    if main_atlases is None:\n        return None\n    main_charts = str(main_atlases).strip()\n    try:\n        return datetime.strptime(main_charts, \"%Y-%m-%d\").date()\n    except ValueError:\n        return None\ncsv_text = \"\"\"order_id,customer,region,amount,order_date\n1001, Ada ,North,1200,2026-03-04\n1001,ada,north,\"1,250\",2026-03-18\n1002,Ben,south,NA,2026-03-05\n1002,BEN,SOUTH,780,2026-03-07\n1003,Charlie,east,650,2026-04-02\n1001, Ada ,North,900,2026-03-01\n\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nvalid = []\nskipped = 0\nfor index, row in enumerate(rows, 1):\n    order_id = clean_field(row[\"order_id\"])\n    customer = clean_field(row[\"customer\"])\n    region = clean_field(row[\"region\"])\n    amount = to_number(row[\"amount\"])\n    parsed = parse_date(row[\"order_date\"])\n    if order_id is None or customer is None or region is None or amount is None or parsed is None:\n        skipped += 1\n        continue\n    valid.append({\"order_id\": order_id, \"customer\": customer, \"region\": region, \"amount\": amount, \"raw_date\": row[\"order_date\"].strip(), \"date\": parsed, \"index\": index})\nmain_digests = {}\ndropped = 0\nfor record in valid:\n    main_bulletins = record[\"order_id\"]\n    rank = (record[\"date\"], record[\"index\"])\n    if main_bulletins not in main_digests:\n        main_digests[main_bulletins] = (rank, record)\n    elif rank > main_digests[main_bulletins][0]:\n        dropped += 1\n        main_digests[main_bulletins] = (rank, record)\n    else:\n        dropped += 1\nkept = [main_digests[main_bulletins][1] for main_bulletins in sorted(main_digests)]\nprint(\"kept ids:\", [row[\"order_id\"] for row in kept])\nprint(\"skipped bad:\", skipped, \"dropped duplicates:\", dropped)\nprint(pd.DataFrame([{\"order_id\": row[\"order_id\"], \"customer\": row[\"customer\"], \"region\": row[\"region\"], \"amount\": row[\"amount\"], \"raw_date\": row[\"raw_date\"]} for row in kept]).to_string(index=False))\nprint(\"numpy:\", np.array([len(kept), skipped, dropped]).tolist())\nplt.close(\"all\")",
      "tip": "The NA row for order 1002 is skipped before dedupe. The other 1002 row stays. Order 1001 has three valid rows and keeps the 1250 row from 2026-03-18; two older copies are dropped. That leaves three kept, one bad skipped and two duplicate rows dropped.",
      "output": "kept ids: ['1001', '1002', '1003']\nskipped bad: 1 dropped duplicates: 2\norder_id customer region  amount   raw_date\n    1001      ada  north  1250.0 2026-03-18\n    1002      ben  south   780.0 2026-03-07\n    1003  charlie   east   650.0 2026-04-02\nnumpy: [3, 1, 2]\n"
    },
    "task": "Set {{v:csv_text}} to a CSV string with header {{s:\"order_id,customer,region,amount,order_date\"}} and rows {{s:\" 1001 , Ada ,north,\\\"1,200\\\",2026-03-02\"}}, {{s:\"1002,Ben,south,500,2026-03-05\"}}, {{s:\"1001,ada,NORTH,1250,2026-03-09\"}}, {{s:\"1003,Charlie,east,NA,2026-03-07\"}}, {{s:\"1002,Ben,south,520,2026-03-05\"}} and {{s:\"1001,ADA,north,1100,2026-03-01\"}}. Clean fields, drop bad rows and deduplicate by cleaned order_id, keeping the latest date and the later row on a tie. Count skipped bad rows and dropped duplicates. Print {{s:\"kept ids:\"}} and sorted kept ids, {{s:\"skipped bad:\"}} and the bad count, {{s:\"dropped duplicates:\"}} and the duplicate count, a DataFrame with order_id, customer, region, amount and raw_date columns sorted by order_id, and {{s:\"numpy:\"}} with kept, bad and dropped counts. Required output:\n{{out:kept ids: ['1001', '1002']\\nskipped bad: 1\\ndropped duplicates: 3\\norder_id customer region amount raw_date\\n1001 ada north 1250.0 2026-03-09\\n1002 ben south 520.0 2026-03-05\\nnumpy: [2, 1, 3]}}",
    "expected": "kept ids: ['1001', '1002']\nskipped bad: 1\ndropped duplicates: 3\norder_id customer region amount raw_date\n1001 ada north 1250.0 2026-03-09\n1002 ben south 520.0 2026-03-05\nnumpy: [2, 1, 3]",
    "hint": "Clean the order id before you use it as the dedupe key. Keep the latest date, or the later row when two dates match.",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader\(io\.StringIO\(csv_text\)\))(?=[\s\S]*skipped_bad)(?=[\s\S]*dropped_duplicates)(?=[\s\S]*date == old\["date"\])/,
      "message": "Clean fields, skip bad rows, dedupe by order id with latest date and later-row ties, then print the report."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "report total and average",
    "ref": {
      "title": "report total and average",
      "text": "A full report shows kept rows, skipped rows, total and average. Keep sums and counts exact, round the average only when you display it, and print how many rows were skipped beside the total.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ngroup = groups.setdefault(region, {\"count\": 0, \"skipped\": 0, \"sum\": 0.0})\nif amount is None:\n    group[\"skipped\"] += 1\n    total_skipped += 1\nelse:\n    average = group[\"sum\"] / group[\"count\"] if group[\"count\"] else None",
      "line": "A full report shows kept rows, skipped rows, total and average"
    },
    "lesson": {
      "lead": "A full report shows kept rows, skipped rows, total and average. Keep sums and counts exact, round the average only when you display it, and print how many rows were skipped beside the total.",
      "steps": [
        "Define clean_field and to_number with comma and percent support.",
        "Group fixed csv rows by region, counting kept and skipped rows and summing good amounts.",
        "Print a summary with rounded final average, a grouped report table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(main_folios):\n    if main_folios is None:\n        return None\n    main_frames = str(main_folios).strip().lower()\n    if main_frames in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return main_frames\ndef to_number(main_frames):\n    if main_frames is None:\n        return None\n    cleaned = str(main_frames).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        main_folios = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        main_folios = main_folios / 100\n    return main_folios\ncsv_text = \"\"\"region,amount\nnorth,1200\nnorth,NA\nnorth,850\nsouth,500\nsouth,bad\neast,15%\nwest,\"1,250\"\nwest,\n\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nraw_ledger = {}\ntotal_skipped = 0\nfor raw_register in rows:\n    region = clean_field(raw_register[\"region\"]) or \"blank\"\n    amount = to_number(raw_register[\"amount\"])\n    group = raw_ledger.setdefault(region, {\"count\": 0, \"skipped\": 0, \"sum\": 0.0})\n    if amount is None:\n        group[\"skipped\"] += 1\n        total_skipped += 1\n        continue\n    group[\"count\"] += 1\n    group[\"sum\"] += amount\ntotal_kept = sum(group[\"count\"] for group in raw_ledger.values())\ntotal_sum = sum(group[\"sum\"] for group in raw_ledger.values())\nsummary = {\"kept\": total_kept, \"skipped\": total_skipped, \"total\": total_sum, \"average\": round(total_sum / total_kept, 2)}\nreport = []\nfor region in sorted(raw_ledger):\n    group = raw_ledger[region]\n    average = round(group[\"sum\"] / group[\"count\"], 2) if group[\"count\"] else None\n    report.append({\"region\": region, \"kept\": group[\"count\"], \"skipped\": group[\"skipped\"], \"sum\": group[\"sum\"], \"average\": average})\nprint(\"summary:\", summary)\nprint(pd.DataFrame(report).to_string(index=False))\nprint(\"numpy:\", np.array([total_kept, total_skipped, total_sum]).tolist())\nplt.close(\"all\")",
      "tip": "North keeps two rows with sum 2050.0, south keeps one with 500.0, east keeps 0.15 and west keeps 1250.0. Two rows are skipped, so the kept count is 5, total is 3800.15 and the final average rounds to 760.03. Averages per region are rounded only in the table.",
      "output": "summary: {'kept': 5, 'skipped': 3, 'total': 3800.15, 'average': 760.03}\nregion  kept  skipped     sum  average\n  east     1        0    0.15     0.15\n north     2        1 2050.00  1025.00\n south     1        1  500.00   500.00\n  west     1        1 1250.00  1250.00\nnumpy: [5.0, 3.0, 3800.15]\n"
    },
    "task": "Set {{v:csv_text}} to a CSV string with header {{s:\"order_id,region,amount\"}} and rows {{s:\"1,north,1200\"}}, {{s:\"2,north,NA\"}}, {{s:\"3,south,500\"}}, {{s:\"4,east,1500\"}}, {{s:\"5,west,600\"}}, {{s:\"6,south,300\"}}, {{s:\"7,west,bad\"}} and {{s:\"8,east,150\"}}. Parse amounts safely, skip bad ones and count skipped rows per region. Build a summary dict with keys kept, skipped, total and average rounded to {{n:2}} decimals, and a region report with region, kept, skipped, sum and average. Print {{s:\"summary:\"}} and the dict, the region report table sorted by region, and {{s:\"numpy:\"}} with kept count, skipped count and total as floats. Required output:\n{{out:summary: {'kept': 6, 'skipped': 2, 'total': 4250.0, 'average': 708.33}\\nregion kept skipped sum average\\neast 2 0 1650.0 825.0\\nnorth 1 1 1200.0 1200.0\\nsouth 2 0 800.0 400.0\\nwest 1 1 600.0 600.0\\nnumpy: [6.0, 2.0, 4250.0]}}",
    "expected": "summary: {'kept': 6, 'skipped': 2, 'total': 4250.0, 'average': 708.33}\nregion kept skipped sum average\neast 2 0 1650.0 825.0\nnorth 1 1 1200.0 1200.0\nsouth 2 0 800.0 400.0\nwest 1 1 600.0 600.0\nnumpy: [6.0, 2.0, 4250.0]",
    "hint": "Keep exact sums while you add and round only the final averages. Print the skipped count beside the kept count.",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader\(io\.StringIO\(csv_text\)\))(?=[\s\S]*summary = \{)(?=[\s\S]*round\(sum_total \/ kept_total, 2\))/,
      "message": "Build a full report with summary dict, region totals and averages, and a NumPy list of kept, skipped and total."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "skipped rows report",
    "intro": "A report that drops bad rows must show how many were skipped and why. Build a messy orders report from csv text: check row size and required fields, parse amounts and dates, count skipped reasons, drop older duplicates, then print kept and skipped totals with grouped region totals.",
    "task": "Set {{v:csv_text}} to a CSV string with header {{s:\"order_id,customer,region,amount,order_date\"}} and rows {{s:\"1001,Ada,north,1200,2026-03-04\"}}, {{s:\"1002,Ben,south,NA,2026-03-05\"}}, {{s:\"1003,Charlie,east,650,bad-date\"}}, {{s:\", Dana ,north,\\\"1,200\\\",2026-03-06\"}}, {{s:\"1004,Eve,west,bad,2026-03-07\"}}, {{s:\"1005,Frank,north,800\"}}, {{s:\"1006,Grace,east,15%,2026-03-08\"}}, {{s:\"1006,grace,east,900,2026-03-09\"}}, {{s:\"1007,Heidi,south,500,2026-03-10\"}} and {{s:\"1008,Ivan,west,\\\"1,400\\\",2026-03-11\"}}. Read with {{fn:csv.reader}}. For each data row number starting at {{n:1}}, skip wrong field counts, missing required order fields, bad amounts, bad dates and older duplicates by cleaned order_id, keeping the latest date or the later row on a tie. Define number parsing that handles commas and a trailing percent sign divided by {{n:100}}, and date parsing with format {{s:\"%Y-%m-%d\"}}. Build summary keys kept, skipped, total and average rounded to {{n:2}} decimals, skip reasons for wrong field count, missing field, bad amount, bad date and duplicate older, kept rows sorted by order_id, kept row table with order_id, customer, region, amount and raw_date, region totals with count, sum and average rounded to {{n:2}} decimals, and skipped row number and reason pairs in row order. Print {{s:\"summary:\"}} and the dict, {{s:\"skipped rows:\"}} and the pairs, {{s:\"summary json:\"}} and sorted-key JSON of the summary, a DataFrame with reason and count columns in that reason order, the kept row table, the region table sorted by region, {{s:\"numpy:\"}} with kept, skipped and total, and {{s:\"what you built: a robust skipped rows report with order dedupe, skip reasons, region totals and a JSON summary.\"}}. Required output:\n{{out:summary: {'kept': 4, 'skipped': 6, 'total': 4000.0, 'average': 1000.0}\\nskipped rows: [(2, 'bad amount'), (3, 'bad date'), (4, 'missing field'), (5, 'bad amount'), (6, 'wrong field count'), (7, 'duplicate older')]\\nsummary json: {\"average\": 1000.0, \"kept\": 4, \"skipped\": 6, \"total\": 4000.0}\\nreason count\\nwrong field count 1\\nmissing field 1\\nbad amount 2\\nbad date 1\\nduplicate older 1\\norder_id customer region amount raw_date\\n1001 ada north 1200.0 2026-03-04\\n1006 grace east 900.0 2026-03-09\\n1007 heidi south 500.0 2026-03-10\\n1008 ivan west 1400.0 2026-03-11\\nregion count sum average\\neast 1 900.0 900.0\\nnorth 1 1200.0 1200.0\\nsouth 1 500.0 500.0\\nwest 1 1400.0 1400.0\\nnumpy: [4.0, 6.0, 4000.0]\\nwhat you built: a robust skipped rows report with order dedupe, skip reasons, region totals and a json summary.}}",
    "expected": "summary: {'kept': 4, 'skipped': 6, 'total': 4000.0, 'average': 1000.0}\nskipped rows: [(2, 'bad amount'), (3, 'bad date'), (4, 'missing field'), (5, 'bad amount'), (6, 'wrong field count'), (7, 'duplicate older')]\nsummary json: {\"average\": 1000.0, \"kept\": 4, \"skipped\": 6, \"total\": 4000.0}\nreason count\nwrong field count 1\nmissing field 1\nbad amount 2\nbad date 1\nduplicate older 1\norder_id customer region amount raw_date\n1001 ada north 1200.0 2026-03-04\n1006 grace east 900.0 2026-03-09\n1007 heidi south 500.0 2026-03-10\n1008 ivan west 1400.0 2026-03-11\nregion count sum average\neast 1 900.0 900.0\nnorth 1 1200.0 1200.0\nsouth 1 500.0 500.0\nwest 1 1400.0 1400.0\nnumpy: [4.0, 6.0, 4000.0]\nwhat you built: a robust skipped rows report with order dedupe, skip reasons, region totals and a json summary.",
    "require": {
      "re": /(?=[\s\S]*csv\.reader\(io\.StringIO\(csv_text\)\))(?=[\s\S]*"wrong field count": 0)(?=[\s\S]*"duplicate older": 0)(?=[\s\S]*json\.dumps\(summary, sort_keys=True\))/,
      "message": "Clean the orders CSV with row checks, skip reasons, order dedupe, region totals and a JSON summary."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "inspect messy orders",
    "ref": {
      "title": "inspect messy orders",
      "text": "This fixed orders table has ten raw data rows and six header fields.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = list(csv.reader(io.StringIO(orders_text)))\nheader = rows[0]\nshort_rows = sum(1 for row in rows[1:] if len(row) < len(header))\nlong_rows = sum(1 for row in rows[1:] if len(row) > len(header))",
      "line": "This fixed orders table has ten raw data rows and six header fields"
    },
    "lesson": {
      "lead": "This fixed orders table has ten raw data rows and six header fields. Inspect row sizes and count trouble spots before cleaning: short or long rows, extra spaces, uppercase letters, blanks or NA, and commas inside fields. The report shows the damage first.",
      "steps": [
        "Store a fixed messy orders csv string with six header fields and ten data rows.",
        "Read rows with csv.reader and count short rows, long rows, spaces, uppercase, missing or NA and commas in fields.",
        "Print a row-size table, an issue count table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\norders_text = \"\"\"order_id,customer,region,amount,order_date,note\n1001, Ada ,North,\"1,200\",2026-03-04,\"called, then paid\"\n1002,Ben,south,NA,2026-03-05,missing amount\n1003,CHARLIE,east ,650,2026-04-02,\n1004,Dana,north,850.5,2026-03-10,ok\n1005,Eve,west,bad,2026-03-09,bad amount\n1001, Ada ,North,\"1,250\",2026-03-18,second record\n1006,Frank,North,15%,2026-03-12,percent rate\n1007,Grace,south, 300 ,invalid-date,ok\n1008,Heidi,west,500,2026-03-14\n1009,Ivy,east,700,2026-03-15,ok,extra\n\"\"\"\nrows = list(csv.reader(io.StringIO(orders_text)))\nheader = rows[0]\ndata = rows[1:]\nshort_rows = sum(1 for row in data if len(row) < len(header))\nlong_rows = sum(1 for row in data if len(row) > len(header))\nfields = [field for row in data for field in row]\nextra_spaces = sum(1 for field in fields if field != field.strip())\nuppercase = sum(1 for field in fields if any(ch.isupper() for ch in field))\nmissing = sum(1 for field in fields if field.strip().lower() in (\"\", \"na\"))\nwith_comma = sum(1 for field in fields if \",\" in field)\nrow_report = [{\"row\": raw_inventory, \"fields\": len(row), \"status\": \"ok\" if len(row) == len(header) else (\"short\" if len(row) < len(header) else \"long\")} for raw_inventory, row in enumerate(data, 1)]\nissue_report = [{\"issue\": \"short rows\", \"count\": short_rows}, {\"issue\": \"long rows\", \"count\": long_rows}, {\"issue\": \"extra spaces\", \"count\": extra_spaces}, {\"issue\": \"uppercase\", \"count\": uppercase}, {\"issue\": \"missing or NA\", \"count\": missing}, {\"issue\": \"comma in field\", \"count\": with_comma}]\nprint(\"header fields:\", len(header), \"data rows:\", len(data))\nprint(pd.DataFrame(row_report).to_string(index=False))\nprint(pd.DataFrame(issue_report).to_string(index=False))\nprint(\"numpy:\", np.array([short_rows, long_rows, extra_spaces, uppercase, missing, with_comma]).tolist())\nplt.close(\"all\")",
      "tip": "Ten data rows arrive with six header fields. Row 9 is short and row 10 is long, so both have the wrong field count. The issue table counts spaces, uppercase, missing or NA fields and commas inside quoted notes before any cleaning starts.",
      "output": "header fields: 6 data rows: 10\n row  fields status\n   1       6     ok\n   2       6     ok\n   3       6     ok\n   4       6     ok\n   5       6     ok\n   6       6     ok\n   7       6     ok\n   8       6     ok\n   9       5  short\n  10       7   long\n         issue  count\n    short rows      1\n     long rows      1\n  extra spaces      4\n     uppercase     14\n missing or NA      2\ncomma in field      3\nnumpy: [1, 1, 4, 14, 2, 3]\n"
    },
    "task": "Set {{v:raw_text}} to a CSV string with header {{s:\"order_id,customer,region,amount,order_date,note\"}} and rows {{s:\"2001, Ada ,north,\\\"2,000\\\",2026-04-01,\\\"called, paid\\\"\"}}, {{s:\"2002,Ben,south,NA,2026-04-02,missing amount\"}}, {{s:\"2003,CHARLIE,east,700,2026-05-01,\"}}, {{s:\"2004,Dana,north,450.5,2026-04-10,ok\"}}, {{s:\"2005,Eve,west,bad,2026-04-09,bad amount\"}}, {{s:\"2001, Ada ,north,\\\"2,250\\\",2026-04-18,second record\"}}, {{s:\"2006,Frank,North,25%,2026-04-12,percent rate\"}}, {{s:\"2007,Grace,south, 350 ,bad-date,ok\"}}, {{s:\"2008,Heidi,west,500,2026-04-14\"}} and {{s:\"2009,Ivy,east,600,2026-04-15,ok,extra\"}} joined by newlines. Read with {{fn:csv.reader}} and compare each data row width with the header width. Print {{s:\"header fields:\"}} and the header count, and {{s:\"data rows:\"}} and the data count on one line. Print a DataFrame with row, fields and status columns using ok, short or long. Count short rows, long rows, blank fields, NA values, fields with any uppercase letter, fields with surrounding spaces and raw lines with quotes. Print an issues DataFrame with issue and count columns in that order, and {{s:\"numpy:\"}} with row widths. Required output:\n{{out:header fields: 6 data rows: 10\\nrow fields status\\n1 6 ok\\n2 6 ok\\n3 6 ok\\n4 6 ok\\n5 6 ok\\n6 6 ok\\n7 6 ok\\n8 6 ok\\n9 5 short\\n10 7 long\\nissue count\\nshort rows 1\\nlong rows 1\\nblank fields 1\\nna values 1\\nupper fields 12\\nspaced fields 3\\nquoted fields 2\\nnumpy: [6, 6, 6, 6, 6, 6, 6, 6, 5, 7]}}",
    "expected": "header fields: 6 data rows: 10\nrow fields status\n1 6 ok\n2 6 ok\n3 6 ok\n4 6 ok\n5 6 ok\n6 6 ok\n7 6 ok\n8 6 ok\n9 5 short\n10 7 long\nissue count\nshort rows 1\nlong rows 1\nblank fields 1\nna values 1\nupper fields 12\nspaced fields 3\nquoted fields 2\nnumpy: [6, 6, 6, 6, 6, 6, 6, 6, 5, 7]",
    "hint": "Count issues from the parsed data rows, except quoted raw lines which you check on the original text lines.",
    "require": {
      "re": /(?=[\s\S]*csv\.reader\(io\.StringIO\(raw_text\)\))(?=[\s\S]*"header fields:")(?=[\s\S]*"upper fields")(?=[\s\S]*"quoted fields")/,
      "message": "Inspect the messy orders table and print row widths, status table, issue counts and row widths array."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "clean messy orders",
    "ref": {
      "title": "clean messy orders",
      "text": "Now clean the orders table.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nif len(row) != len(header):\n    reason = \"wrong field count\"\nelse:\n    record = dict(zip(header, row))\n    amount = to_number(record[\"amount\"])\n    parsed = parse_date(record[\"order_date\"])",
      "line": "Now clean the orders table"
    },
    "lesson": {
      "lead": "Now clean the orders table. Skip rows with the wrong field count, clean required text fields, parse amounts and fixed dates, keep raw date strings, drop bad values with reasons and dedupe order ids by latest date. The report lists kept rows and skipped counts.",
      "steps": [
        "Define clean_field, to_number and parse_date.",
        "Read raw orders rows with csv.reader, skip wrong sizes and bad fields with reasons.",
        "Dedupe kept rows by order id and latest date, print kept and skipped tables, NumPy counts."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(raw_stock):\n    if raw_stock is None:\n        return None\n    text = str(raw_stock).strip().lower()\n    if text in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return text\ndef to_number(text):\n    if text is None:\n        return None\n    cleaned = str(text).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        raw_stock = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        raw_stock = raw_stock / 100\n    return raw_stock\ndef parse_date(raw):\n    if raw is None:\n        return None\n    text = str(raw).strip()\n    try:\n        return datetime.strptime(text, \"%Y-%m-%d\").date()\n    except ValueError:\n        return None\norders_text = \"\"\"order_id,customer,region,amount,order_date,note\n1001, Ada ,North,\"1,200\",2026-03-04,\"called, then paid\"\n1002,Ben,south,NA,2026-03-05,missing amount\n1003,CHARLIE,east ,650,2026-04-02,\n1004,Dana,north,850.5,2026-03-10,ok\n1005,Eve,west,bad,2026-03-09,bad amount\n1001, Ada ,North,\"1,250\",2026-03-18,second record\n1006,Frank,North,15%,2026-03-12,percent rate\n1007,Grace,south, 300 ,invalid-date,ok\n1008,Heidi,west,500,2026-03-14\n1009,Ivy,east,700,2026-03-15,ok,extra\n\"\"\"\nrows = list(csv.reader(io.StringIO(orders_text)))\nheader = rows[0]\nvalid = []\nskipped_rows = []\nreasons = {}\nfor index, row in enumerate(rows[1:], 1):\n    if len(row) != len(header):\n        reason = \"wrong field count\"\n    else:\n        record = dict(zip(header, row))\n        order_id = clean_field(record[\"order_id\"])\n        customer = clean_field(record[\"customer\"])\n        region = clean_field(record[\"region\"])\n        amount = to_number(record[\"amount\"])\n        parsed = parse_date(record[\"order_date\"])\n        if order_id is None or customer is None or region is None:\n            reason = \"missing field\"\n        elif amount is None:\n            reason = \"bad amount\"\n        elif parsed is None:\n            reason = \"bad date\"\n        else:\n            reason = None\n    if reason is not None:\n        skipped_rows.append((index, reason))\n        reasons[reason] = reasons.get(reason, 0) + 1\n        continue\n    valid.append({\"order_id\": order_id, \"customer\": customer, \"region\": region, \"amount\": amount, \"raw_date\": record[\"order_date\"].strip(), \"date\": parsed, \"index\": index})\nraw_shipments = {}\nfor record in valid:\n    raw_bookings = record[\"order_id\"]\n    rank = (record[\"date\"], record[\"index\"])\n    if raw_bookings not in raw_shipments:\n        raw_shipments[raw_bookings] = (rank, record)\n    elif rank > raw_shipments[raw_bookings][0]:\n        skipped_rows.append((raw_shipments[raw_bookings][1][\"index\"], \"duplicate older\"))\n        reasons[\"duplicate older\"] = reasons.get(\"duplicate older\", 0) + 1\n        raw_shipments[raw_bookings] = (rank, record)\n    else:\n        skipped_rows.append((record[\"index\"], \"duplicate older\"))\n        reasons[\"duplicate older\"] = reasons.get(\"duplicate older\", 0) + 1\nkept = [raw_shipments[raw_bookings][1] for raw_bookings in sorted(raw_shipments)]\ntotal_sum = sum(record[\"amount\"] for record in kept)\nprint(\"kept:\", len(kept), \"skipped:\", len(skipped_rows), \"total:\", total_sum)\nprint(\"skipped rows:\", skipped_rows)\nprint(pd.DataFrame([{\"order_id\": row[\"order_id\"], \"customer\": row[\"customer\"], \"region\": row[\"region\"], \"amount\": row[\"amount\"], \"raw_date\": row[\"raw_date\"]} for row in kept]).to_string(index=False))\nprint(\"numpy:\", np.array([len(kept), len(skipped_rows), total_sum]).tolist())\nplt.close(\"all\")",
      "tip": "From ten rows, four are kept: 1001 with 1250, 1003 with 650, 1004 with 850.5 and 1006 with 0.15 from 15%. Six rows are skipped: two wrong sizes, two bad amounts, one bad date and the older duplicate 1001 row.",
      "output": "kept: 4 skipped: 6 total: 2750.65\nskipped rows: [(2, 'bad amount'), (5, 'bad amount'), (8, 'bad date'), (9, 'wrong field count'), (10, 'wrong field count'), (1, 'duplicate older')]\norder_id customer region  amount   raw_date\n    1001      ada  north 1250.00 2026-03-18\n    1003  charlie   east  650.00 2026-04-02\n    1004     dana  north  850.50 2026-03-10\n    1006    frank  north    0.15 2026-03-12\nnumpy: [4.0, 6.0, 2750.65]\n"
    },
    "task": "Set {{v:raw_text}} to the same orders CSV with header {{s:\"order_id,customer,region,amount,order_date,note\"}} and ten rows: {{s:\"2001, Ada ,north,\\\"2,000\\\",2026-04-01,\\\"called, paid\\\"\"}}, {{s:\"2002,Ben,south,NA,2026-04-02,missing amount\"}}, {{s:\"2003,CHARLIE,east,700,2026-05-01,\"}}, {{s:\"2004,Dana,north,450.5,2026-04-10,ok\"}}, {{s:\"2005,Eve,west,bad,2026-04-09,bad amount\"}}, {{s:\"2001, Ada ,north,\\\"2,250\\\",2026-04-18,second record\"}}, {{s:\"2006,Frank,North,25%,2026-04-12,percent rate\"}}, {{s:\"2007,Grace,south, 350 ,bad-date,ok\"}}, {{s:\"2008,Heidi,west,500,2026-04-14\"}} and {{s:\"2009,Ivy,east,600,2026-04-15,ok,extra\"}}. Read with {{fn:csv.reader}} and clean rows: skip wrong field counts, clean text with strip and lowercase customer and region, parse amounts with commas and a trailing percent sign divided by {{n:100}}, parse dates with format {{s:\"%Y-%m-%d\"}}, and dedupe order ids by latest date or later row on a tie. Count skipped bad rows and dropped duplicates. Print {{s:\"kept:\"}}, {{s:\"skipped:\"}} and {{s:\"total:\"}} on one line, {{s:\"skipped rows:\"}} and sorted row number and reason pairs, a DataFrame with order_id, customer, region, amount and raw_date columns sorted by order_id, and {{s:\"numpy:\"}} with kept and skipped counts. Required output:\n{{out:kept: 4 skipped: 6 total: 3400.75\\nskipped rows: [(1, 'duplicate older'), (2, 'bad amount'), (5, 'bad amount'), (8, 'bad date'), (9, 'wrong field count'), (10, 'wrong field count')]\\norder_id customer region amount raw_date\\n2001 ada north 2250.00 2026-04-18\\n2003 charlie east 700.00 2026-05-01\\n2004 dana north 450.50 2026-04-10\\n2006 frank north 0.25 2026-04-12\\nnumpy: [4, 6]}}",
    "expected": "kept: 4 skipped: 6 total: 3400.75\nskipped rows: [(1, 'duplicate older'), (2, 'bad amount'), (5, 'bad amount'), (8, 'bad date'), (9, 'wrong field count'), (10, 'wrong field count')]\norder_id customer region amount raw_date\n2001 ada north 2250.00 2026-04-18\n2003 charlie east 700.00 2026-05-01\n2004 dana north 450.50 2026-04-10\n2006 frank north 0.25 2026-04-12\nnumpy: [4, 6]",
    "hint": "Check row width first, then clean fields and parse amount and date. When replacing an older order, mark the old row number as duplicate older.",
    "require": {
      "re": /(?=[\s\S]*csv\.reader\(io\.StringIO\(raw_text\)\))(?=[\s\S]*"duplicate older")(?=[\s\S]*sorted\(kept\))/,
      "message": "Clean the orders table, skip bad rows, dedupe order ids by latest date and print kept rows, skips and counts."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "messy orders report",
    "ref": {
      "title": "messy orders report",
      "text": "Finish the report on the messy orders table. Clean and dedupe the rows, group kept rows by region, show skipped reasons, round only the final averages, and save a bar picture in memory.",
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nreport.append({\"region\": region, \"count\": group[\"count\"], \"sum\": group[\"sum\"], \"average\": round(group[\"sum\"] / group[\"count\"], 2)})\nsummary = {\"kept\": len(kept), \"skipped\": len(skipped_rows), \"total\": total_sum, \"average\": round(total_sum / len(kept), 2)}",
      "line": "Finish the report on the messy orders table"
    },
    "lesson": {
      "lead": "Finish the report on the messy orders table. Clean and dedupe the rows, group kept rows by region, show skipped reasons, round only the final averages, and save a bar picture in memory. The total sum and kept plus skipped counts must agree.",
      "steps": [
        "Clean and dedupe the fixed messy orders csv with helpers and reason counts.",
        "Group kept rows by region and build a summary with final averages rounded once.",
        "Print summary, reason table, region table, memory bar picture and NumPy check."
      ],
      "code": "import io\nimport json\nimport csv\nfrom datetime import datetime\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_field(raw_tickets):\n    if raw_tickets is None:\n        return None\n    raw_invoices = str(raw_tickets).strip().lower()\n    if raw_invoices in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    return raw_invoices\ndef to_number(raw_invoices):\n    if raw_invoices is None:\n        return None\n    cleaned = str(raw_invoices).strip()\n    if cleaned.lower() in (\"\", \"na\", \"n/a\", \"-\", \"null\"):\n        return None\n    cleaned = cleaned.replace(\",\", \"\")\n    percent = cleaned.endswith(\"%\")\n    if percent:\n        cleaned = cleaned[:-1].strip()\n    try:\n        raw_tickets = float(cleaned)\n    except ValueError:\n        return None\n    if percent:\n        raw_tickets = raw_tickets / 100\n    return raw_tickets\ndef parse_date(raw_receipts):\n    if raw_receipts is None:\n        return None\n    raw_invoices = str(raw_receipts).strip()\n    try:\n        return datetime.strptime(raw_invoices, \"%Y-%m-%d\").date()\n    except ValueError:\n        return None\norders_text = \"\"\"order_id,customer,region,amount,order_date,note\n1001, Ada ,North,\"1,200\",2026-03-04,\"called, then paid\"\n1002,Ben,south,NA,2026-03-05,missing amount\n1003,CHARLIE,east ,650,2026-04-02,\n1004,Dana,north,850.5,2026-03-10,ok\n1005,Eve,west,bad,2026-03-09,bad amount\n1001, Ada ,North,\"1,250\",2026-03-18,second record\n1006,Frank,North,15%,2026-03-12,percent rate\n1007,Grace,south, 300 ,invalid-date,ok\n1008,Heidi,west,500,2026-03-14\n1009,Ivy,east,700,2026-03-15,ok,extra\n\"\"\"\nrows = list(csv.reader(io.StringIO(orders_text)))\nheader = rows[0]\nvalid = []\nskipped_rows = []\nreasons = {}\nfor index, row in enumerate(rows[1:], 1):\n    if len(row) != len(header):\n        reason = \"wrong field count\"\n    else:\n        record = dict(zip(header, row))\n        order_id = clean_field(record[\"order_id\"])\n        customer = clean_field(record[\"customer\"])\n        region = clean_field(record[\"region\"])\n        amount = to_number(record[\"amount\"])\n        parsed = parse_date(record[\"order_date\"])\n        if order_id is None or customer is None or region is None:\n            reason = \"missing field\"\n        elif amount is None:\n            reason = \"bad amount\"\n        elif parsed is None:\n            reason = \"bad date\"\n        else:\n            reason = None\n    if reason is not None:\n        skipped_rows.append((index, reason))\n        reasons[reason] = reasons.get(reason, 0) + 1\n        continue\n    valid.append({\"order_id\": order_id, \"customer\": customer, \"region\": region, \"amount\": amount, \"raw_date\": record[\"order_date\"].strip(), \"date\": parsed, \"index\": index})\nraw_logs = {}\nfor record in valid:\n    raw_traces = record[\"order_id\"]\n    rank = (record[\"date\"], record[\"index\"])\n    if raw_traces not in raw_logs:\n        raw_logs[raw_traces] = (rank, record)\n    elif rank > raw_logs[raw_traces][0]:\n        skipped_rows.append((raw_logs[raw_traces][1][\"index\"], \"duplicate older\"))\n        reasons[\"duplicate older\"] = reasons.get(\"duplicate older\", 0) + 1\n        raw_logs[raw_traces] = (rank, record)\n    else:\n        skipped_rows.append((record[\"index\"], \"duplicate older\"))\n        reasons[\"duplicate older\"] = reasons.get(\"duplicate older\", 0) + 1\nkept = [raw_logs[raw_traces][1] for raw_traces in sorted(raw_logs)]\nraw_events = {}\nfor record in kept:\n    group = raw_events.setdefault(record[\"region\"], {\"count\": 0, \"sum\": 0.0})\n    group[\"count\"] += 1\n    group[\"sum\"] += record[\"amount\"]\nreport = []\nfor region in sorted(raw_events):\n    group = raw_events[region]\n    report.append({\"region\": region, \"count\": group[\"count\"], \"sum\": group[\"sum\"], \"average\": round(group[\"sum\"] / group[\"count\"], 2)})\ntotal_sum = sum(record[\"amount\"] for record in kept)\nsummary = {\"kept\": len(kept), \"skipped\": len(skipped_rows), \"total\": total_sum, \"average\": round(total_sum / len(kept), 2)}\nprint(\"summary:\", summary)\nreason_report = pd.DataFrame([{\"reason\": reason, \"count\": reasons.get(reason, 0)} for reason in [\"wrong field count\", \"missing field\", \"bad amount\", \"bad date\", \"duplicate older\"]])\nprint(reason_report.to_string(index=False))\nprint(pd.DataFrame(report).to_string(index=False))\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar([row[\"region\"] for row in report], [row[\"sum\"] for row in report])\nax.set_title(\"kept order amount by region\")\nax.set_ylabel(\"amount\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.get_fignums())\nprint(\"numpy:\", np.array([len(kept), len(skipped_rows), total_sum]).tolist())\nplt.close(\"all\")",
      "tip": "Four rows are kept and six are skipped. The total is 2750.65 and the final average rounds to 687.66. North keeps three rows and east keeps one, and the skipped reason table adds up to six. The bar picture shows the kept sums and closes cleanly.",
      "output": "summary: {'kept': 4, 'skipped': 6, 'total': 2750.65, 'average': 687.66}\n           reason  count\nwrong field count      2\n    missing field      0\n       bad amount      2\n         bad date      1\n  duplicate older      1\nregion  count     sum  average\n  east      1  650.00   650.00\n north      3 2100.65   700.22\nsaved figure: True\nclosed: True\nnumpy: [4.0, 6.0, 2750.65]\n"
    },
    "task": "Use the same ten-row orders CSV from the clean lesson. Clean and dedupe the rows into kept orders with sorted skipped row reasons. Build summary dict with keys kept, skipped, total and average rounded to {{n:2}} decimals, and a reasons table with wrong field count, missing field, bad amount, bad date and duplicate older counts. Save a bar chart of region sums to {{fn:io.BytesIO}} as PNG and close the figure. Group kept rows by region with count, sum and average rounded to {{n:2}} decimals. Print {{s:\"summary:\"}} and the dict, the reasons table, {{s:\"saved figure:\"}} and whether bytes exist, {{s:\"closed:\"}} and whether no figures remain, the region table sorted by region, and {{s:\"numpy:\"}} with kept count, skipped count and total as floats. Required output:\n{{out:summary: {'kept': 4, 'skipped': 6, 'total': 3400.75, 'average': 850.19}\\nreason count\\nwrong field count 2\\nmissing field 0\\nbad amount 2\\nbad date 1\\nduplicate older 1\\nsaved figure: true\\nclosed: true\\nregion count sum average\\neast 1 700.00 700.00\\nnorth 3 2700.75 900.25\\nnumpy: [4.0, 6.0, 3400.75]}}",
    "expected": "summary: {'kept': 4, 'skipped': 6, 'total': 3400.75, 'average': 850.19}\nreason count\nwrong field count 2\nmissing field 0\nbad amount 2\nbad date 1\nduplicate older 1\nsaved figure: true\nclosed: true\nregion count sum average\neast 1 700.00 700.00\nnorth 3 2700.75 900.25\nnumpy: [4.0, 6.0, 3400.75]",
    "hint": "Use the cleaned kept rows for the chart and region table. Skip reasons still come from the full cleaning run.",
    "require": {
      "re": /(?=[\s\S]*csv\.reader\(io\.StringIO\(raw_text\)\))(?=[\s\S]*summary = \{)(?=[\s\S]*fig\.savefig\(buf, format="png"\))(?=[\s\S]*"closed:")/,
      "message": "Build the full orders report with summary, reasons, memory chart, region totals and counts."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "reading real data exit",
    "intro": "Whole-unit task: clean one messy fixed orders table end to end with row checks, field and number cleaning, fixed date parsing, duplicate order removal, skip reasons, grouped totals and a summary JSON.",
    "task": "Set {{v:raw_text}} to a new ten-row orders CSV with header {{s:\"order_id,customer,region,amount,order_date,note\"}} and rows {{s:\"3001, Ada ,North,\\\"1,800\\\",2026-06-01,\\\"called, paid\\\"\"}}, {{s:\"3002,Ben,south,NA,2026-06-02,missing amount\"}}, {{s:\"3003,CHARLIE,east ,750,2026-07-01,\"}}, {{s:\"3004,Dana,north,550.5,2026-06-10,ok\"}}, {{s:\"3005,Eve,west,bad,2026-06-09,bad amount\"}}, {{s:\"3001, Ada ,North,\\\"2,050\\\",2026-06-18,second record\"}}, {{s:\"3006,Frank,North,25%,2026-06-12,percent rate\"}}, {{s:\"3007,Grace,south, 420 ,bad-date,ok\"}}, {{s:\"3008,Heidi,west,600,2026-06-14\"}} and {{s:\"3009,Ivy,east,650,2026-06-15,ok,extra\"}}. Read with {{fn:csv.reader}} and skip wrong field counts, missing order fields, bad amounts and bad dates. Parse amounts with commas and a trailing percent sign divided by {{n:100}}; parse dates with format {{s:\"%Y-%m-%d\"}}. Dedupe by cleaned order_id keeping the latest date or the later row on a tie. Build summary keys kept, skipped, total and average rounded to {{n:2}} decimals, sorted skipped row number and reason pairs, reasons for wrong field count, missing field, bad amount, bad date and duplicate older, kept table sorted by order_id with order_id, customer, region, amount and raw_date, and region totals with count, sum and average rounded to {{n:2}} decimals. Print {{s:\"summary:\"}} and the dict, {{s:\"skipped rows:\"}} and the pairs, {{s:\"summary json:\"}} and sorted-key JSON of the summary, the reasons table, the kept table, the region table, {{s:\"numpy:\"}} with kept count, skipped count and total, and {{s:\"what you built: a complete real data pipeline that reads messy csv, skips bad rows, dedupes orders, groups regions and prints a report.\"}}. Required output:\n{{out:summary: {'kept': 4, 'skipped': 6, 'total': 3350.75, 'average': 837.69}\\nskipped rows: [(1, 'duplicate older'), (2, 'bad amount'), (5, 'bad amount'), (8, 'bad date'), (9, 'wrong field count'), (10, 'wrong field count')]\\nsummary json: {\"average\": 837.69, \"kept\": 4, \"skipped\": 6, \"total\": 3350.75}\\nreason count\\nwrong field count 2\\nmissing field 0\\nbad amount 2\\nbad date 1\\nduplicate older 1\\norder_id customer region amount raw_date\\n3001 ada north 2050.00 2026-06-18\\n3003 charlie east 750.00 2026-07-01\\n3004 dana north 550.50 2026-06-10\\n3006 frank north 0.25 2026-06-12\\nregion count sum average\\neast 1 750.00 750.00\\nnorth 3 2600.75 866.92\\nnumpy: [4.0, 6.0, 3350.75]\\nwhat you built: a complete real data pipeline that reads messy csv, skips bad rows, dedupes orders, groups regions and prints a report.}}",
    "expected": "summary: {'kept': 4, 'skipped': 6, 'total': 3350.75, 'average': 837.69}\nskipped rows: [(1, 'duplicate older'), (2, 'bad amount'), (5, 'bad amount'), (8, 'bad date'), (9, 'wrong field count'), (10, 'wrong field count')]\nsummary json: {\"average\": 837.69, \"kept\": 4, \"skipped\": 6, \"total\": 3350.75}\nreason count\nwrong field count 2\nmissing field 0\nbad amount 2\nbad date 1\nduplicate older 1\norder_id customer region amount raw_date\n3001 ada north 2050.00 2026-06-18\n3003 charlie east 750.00 2026-07-01\n3004 dana north 550.50 2026-06-10\n3006 frank north 0.25 2026-06-12\nregion count sum average\neast 1 750.00 750.00\nnorth 3 2600.75 866.92\nnumpy: [4.0, 6.0, 3350.75]\nwhat you built: a complete real data pipeline that reads messy csv, skips bad rows, dedupes orders, groups regions and prints a report.",
    "require": {
      "re": /(?=[\s\S]*csv\.reader\(io\.StringIO\(raw_text\)\))(?=[\s\S]*"duplicate older": 0)(?=[\s\S]*json\.dumps\(summary, sort_keys=True\))(?=[\s\S]*"what you built)/,
      "message": "Build the full real data pipeline: read messy orders, skip bad rows, dedupe, group regions and print the complete report."
    }
  }
];
