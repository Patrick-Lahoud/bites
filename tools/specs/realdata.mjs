// Build 204 logic specs: realdata unit.
const GOOD_8 = `import numpy as np
import pandas as pd
def clean_field(inventory):
    if inventory is None:
        return None
    text = str(inventory).strip()
    if text.lower() in ("", "na", "n/a", "-"):
        return None
    return text
raw = [" Ada ", "", "NA", "n/a", "-", None, " Ely "]
cleaned = [clean_field(value) for value in raw]
print("cleaned:", cleaned)
print("missing count:", sum(1 for value in cleaned if value is None))
print(pd.DataFrame({"raw": raw, "cleaned": cleaned}).to_string(index=False))
print("numpy:", [1 if value is None else 0 for value in cleaned])`;

const BAD_8 = `import numpy as np
import pandas as pd
def clean_field(inventory):
    if inventory is None:
        return None
    text = str(inventory).strip()
    if text in ("", "NA", "n/a", "-"):
        return None
    return text
raw = [" Ada ", "", "NA", "n/a", "-", None, " Ely "]
cleaned = [clean_field(value) for value in raw]
print("cleaned:", cleaned)
print("missing count:", sum(1 for value in cleaned if value is None))
print(pd.DataFrame({"raw": raw, "cleaned": cleaned}).to_string(index=False))
print("numpy:", [1 if value is None else 0 for value in cleaned])`;

const GOOD_9 = `import numpy as np
import pandas as pd
stock = ["", "NA", "  ", "0", "done"]
def normalize(value):
    if value is None:
        return None
    text = str(value).strip()
    if text.lower() in ("", "na", "n/a", "-"):
        return None
    return text
plain = [bool(value) for value in stock]
normalized = [normalize(value) for value in stock]
print("plain truth:", plain)
print("normalized:", normalized)
missing = sum(1 for value in normalized if value is None)
kept = len(normalized) - missing
print("plain true count:", sum(plain))
print("normalized missing:", missing)
print("kept count:", kept)
print(pd.DataFrame({"raw": stock, "plain": plain, "normalized": normalized}).to_string(index=False))
print("numpy:", [sum(plain), missing, kept])`;

const BAD_9 = `import numpy as np
import pandas as pd
stock = ["", "NA", "  ", "0", "done"]
def normalize(value):
    if value is None:
        return None
    text = str(value).strip()
    if text in ("", "NA", "n/a", "-"):
        return None
    return text
plain = [bool(value) for value in stock]
normalized = [normalize(value) for value in stock]
print("plain truth:", plain)
print("normalized:", normalized)
missing = sum(1 for value in normalized if value is None)
kept = len(normalized) - missing
print("plain true count:", sum(plain))
print("normalized missing:", missing)
print("kept count:", kept)
print(pd.DataFrame({"raw": stock, "plain": plain, "normalized": normalized}).to_string(index=False))
print("numpy:", [sum(plain), missing, kept])`;

const CSV_DEFAULT = `csv_text = "\\n".join([
    "name,region,amount,note",
    ' Ada ,North,1200,"called, then paid"',
    "Ben,South,,ok",
    "Charlie,east,NA,bad",
    "Dana,North,850.5,ok",
    "Eve,West,bad,bad",
])`;

const CSV_TAIL_GOOD = `kept = []
refused = []
for row in csv.DictReader(io.StringIO(csv_text)):
    name = (row.get("name") or "").strip()
    region = (row.get("region") or "").strip()
    if not name or not region:
        refused.append((name, "missing field"))
        continue
    amount, why = parse_amount(row.get("amount"))
    if why:
        refused.append((name, why))
        continue
    kept.append({"name": name, "region": region, "amount": amount})
print("kept names:", [row["name"].lower() for row in kept])
print("refused:", refused)
print("valid count:", len(kept), "refused count:", len(refused))
print(pd.DataFrame(kept, columns=["name", "region", "amount"]).to_string(index=False))
print("numpy:", [row["amount"] for row in kept])`;

const PARSE_GOOD = `def parse_amount(raw):
    if raw is None:
        return None, "blank amount"
    text = str(raw).strip()
    if text == "":
        return None, "blank amount"
    if text.upper() in ("NA", "N/A", "-"):
        return None, "missing amount"
    try:
        return float(text.replace(",", "")), None
    except ValueError:
        return None, "bad amount"`;

const HEAD = `import csv
import io
import numpy as np
import pandas as pd`;

const GOOD_12 = `${HEAD}
${CSV_DEFAULT}
${PARSE_GOOD}
${CSV_TAIL_GOOD}`;

const BAD_12_MARKERS = `${HEAD}
${CSV_DEFAULT}
def parse_amount(raw):
    if raw is None:
        return None, "blank amount"
    text = str(raw).strip()
    if text == "":
        return None, "blank amount"
    if text == "NA":
        return None, "missing amount"
    try:
        return float(text.replace(",", "")), None
    except ValueError:
        return None, "bad amount"
${CSV_TAIL_GOOD}`;

const BAD_12_NAMES = `${HEAD}
${CSV_DEFAULT}
${PARSE_GOOD}
kept = []
refused = []
for row in csv.DictReader(io.StringIO(csv_text)):
    name = (row.get("name") or "").strip()
    region = (row.get("region") or "").strip()
    amount, why = parse_amount(row.get("amount"))
    if why:
        refused.append((name, why))
        continue
    kept.append({"name": name, "region": region, "amount": amount})
print("kept names:", [row["name"].lower() for row in kept])
print("refused:", refused)
print("valid count:", len(kept), "refused count:", len(refused))
print(pd.DataFrame(kept, columns=["name", "region", "amount"]).to_string(index=False))
print("numpy:", [row["amount"] for row in kept])`;

const GOOD_19 = `import numpy as np
import pandas as pd
orders = [("1001", "1200"), ("1002", "500"), ("1001", "1200"), ("1003", "850"), ("1002", "500"), ("1001", "1200")]
counts = {}
for key in orders:
    counts[key] = counts.get(key, 0) + 1
print("counts:", counts)
print("duplicates:", len(orders) - len(counts))
print("repeated ids:", sorted({key[0] for key, count in counts.items() if count > 1}))
rows = [{"order_id": key[0], "amount": key[1], "count": count} for key, count in counts.items()]
print(pd.DataFrame(rows, columns=["order_id", "amount", "count"]).to_string(index=False))
print("numpy:", list(counts.values()))`;

const BAD_19 = `import numpy as np
import pandas as pd
orders = [("1001", "1200"), ("1002", "500"), ("1001", "1200"), ("1003", "850"), ("1002", "500"), ("1001", "1200")]
counts = {}
for key in orders:
    counts[key] = counts.get(key, 0) + 1
print("counts:", counts)
print("duplicates:", len(orders) - len(counts))
print("repeated ids:", sorted({key[0] for key in orders[:3]}))
rows = [{"order_id": key[0], "amount": key[1], "count": count} for key, count in counts.items()]
print(pd.DataFrame(rows, columns=["order_id", "amount", "count"]).to_string(index=False))
print("numpy:", list(counts.values()))`;

export const SPECS = [
  {
    key: "realdata:8",
    cases: [
      { call: 'print(clean_field("na"))', label: 'clean_field("na") is None' },
      { call: 'print(clean_field("N/A"))', label: 'clean_field("N/A") is None' },
      { call: 'print(clean_field("  Pear  "))', label: 'clean_field("  Pear  ") is "Pear"' },
      { call: "print(clean_field(None))", label: "clean_field(None) is None" },
      { call: 'print(clean_field("   "))', label: 'clean_field("   ") is None' },
      { call: 'print(clean_field("-"))', label: 'clean_field("-") is None' }
    ],
    good: [GOOD_8],
    bad: [{ name: "missing markers are case-sensitive", code: BAD_8 }]
  },
  {
    key: "realdata:9",
    cases: [
      {
        set: { stock: ["", "N/A", "-", "5", " "] },
        label: 'stock = ["", "N/A", "-", "5", " "]'
      },
      {
        set: { stock: [" ", "na", "done", "N/A", "0"] },
        label: 'stock = [" ", "na", "done", "N/A", "0"]'
      },
      { call: 'print(normalize("na"))', label: 'normalize("na") is None' },
      { call: 'print(normalize("N/A"))', label: 'normalize("N/A") is None' },
      { call: 'print(normalize("  Pear "))', label: 'normalize("  Pear ") is "Pear"' },
      { call: 'print(normalize(" "))', label: 'normalize(" ") is None' }
    ],
    good: [GOOD_9],
    bad: [{ name: "missing markers are case-sensitive", code: BAD_9 }]
  },
  {
    key: "realdata:12",
    cases: [
      {
        set: {
          csv_text:
            'name,region,amount,note\n Ravi ,West,"1,250.50",ok\n,east,300,ok\nMia,South,-,no\nOmar,North,N/A,no\nZed,East,abc,no'
        },
        label: "another CSV: comma amount, missing name, dash and N/A markers, bad amount"
      },
      {
        set: {
          csv_text: 'name,region,amount,note\n Ada ,North,"2,400",ok\nBen,,12,no\nCara,South,0,ok'
        },
        label: "another CSV: missing region, zero amount and a comma amount"
      }
    ],
    good: [GOOD_12],
    bad: [
      { name: "only treats NA as a missing marker", code: BAD_12_MARKERS },
      { name: "does not refuse a missing name or region", code: BAD_12_NAMES }
    ]
  },
{
    key: "realdata:18",
    cases: [
      { set: { raw_dates: ["2027-04-01", "31/12/2026", "2027-02-29", "2028-02-29", "2027-4-9"] }, label: "a mix with one leap day and one bad format" },
      { set: { raw_dates: ["2026-12-31", "2027-01-05"] }, label: "only valid dates" }
    ],
    good: [
      'import numpy as np\nimport pandas as pd\nfrom datetime import datetime\ndef parse_date(text):\n    if text is None:\n        return None\n    try:\n        return datetime.strptime(text, "%Y-%m-%d")\n    except ValueError:\n        return None\nraw_dates = ["2027-01-18", "2027-01-05", "05/01/2027", "2027-02-29", "2026-12-31", "2027-1-5", "2027-03-02"]\nparsed = [parse_date(d) for d in raw_dates]\niso = [d.strftime("%Y-%m-%d") if d is not None else None for d in parsed]\nvalid = [x for x in iso if x is not None]\ninvalid = [raw for raw, x in zip(raw_dates, iso) if x is None]\nprint("valid count:", len(valid))\nprint("invalid raw:", invalid)\nprint("sorted iso:", sorted(valid))\nprint("newest:", sorted(valid, reverse=True))\nprint("unique dates:", len(set(valid)))\ndf = pd.DataFrame({"raw": raw_dates, "iso": [x if x is not None else "none" for x in iso]})\nprint(df.to_string(index=False))\ncounts = np.array([len(valid), len(invalid), len(set(valid))])\nprint("numpy:", counts.tolist())'
    ],
    bad: [
      {
        name: "rejects every date outside 2026 and 2027",
        code: 'import numpy as np\nimport pandas as pd\nfrom datetime import datetime\ndef parse_date(text):\n    if text is None:\n        return None\n    try:\n        d = datetime.strptime(text, "%Y-%m-%d")\n    except ValueError:\n        return None\n    return d if d.year in (2026, 2027) else None\nraw_dates = ["2027-01-18", "2027-01-05", "05/01/2027", "2027-02-29", "2026-12-31", "2027-1-5", "2027-03-02"]\nparsed = [parse_date(d) for d in raw_dates]\niso = [d.strftime("%Y-%m-%d") if d is not None else None for d in parsed]\nvalid = [x for x in iso if x is not None]\ninvalid = [raw for raw, x in zip(raw_dates, iso) if x is None]\nprint("valid count:", len(valid))\nprint("invalid raw:", invalid)\nprint("sorted iso:", sorted(valid))\nprint("newest:", sorted(valid, reverse=True))\nprint("unique dates:", len(set(valid)))\ndf = pd.DataFrame({"raw": raw_dates, "iso": [x if x is not None else "none" for x in iso]})\nprint(df.to_string(index=False))\ncounts = np.array([len(valid), len(invalid), len(set(valid))])\nprint("numpy:", counts.tolist())'
      }
    ]
  },
  {
    key: "realdata:22",
    cases: [
      { set: { rows: [["north", "100"], ["north", "1,200"], ["south", "NA"], ["south", "bad"], ["west", "50"], ["west", "300"]] }, label: "rows with a comma amount and west region" },
      { set: { rows: [["east", "10"], ["east", "20"], ["east", "30"], ["east", "40"], ["east", "50"], ["west", "NA"]] }, label: "five good east rows and one skipped west row" }
    ],
    good: [
      `import numpy as np
import pandas as pd
rows = [["north", "NA"], ["north", "bad"], ["south", "500"], ["north", "800"], ["east", ""], ["south", "300"]]
def to_number(text):
    if text is None:
        return None
    cleaned = str(text).strip()
    if cleaned.lower() in ("", "na", "n/a", "-", "null"):
        return None
    try:
        return float(cleaned.replace(",", ""))
    except ValueError:
        return None
skipped_values = []
reasons = {"missing": 0, "bad": 0}
groups = {}
for region, raw in rows:
    amount = to_number(raw)
    group = groups.setdefault(region, {"kept": 0, "skipped": 0, "sum": 0.0})
    if amount is None:
        group["skipped"] += 1
        value = str(raw).strip().lower()
        skipped_values.append(value)
        if value in ("", "na", "n/a", "-", "null"):
            reasons["missing"] += 1
        else:
            reasons["bad"] += 1
    else:
        group["kept"] += 1
        group["sum"] += amount
report = []
for region in sorted(groups):
    g = groups[region]
    average = round(g["sum"] / g["kept"], 2) if g["kept"] else 0.0
    report.append({"region": region, "kept": g["kept"], "skipped": g["skipped"], "sum": g["sum"], "average": average})
total_kept = sum(g["kept"] for g in groups.values())
total_skipped = sum(g["skipped"] for g in groups.values())
total_sum = sum(g["sum"] for g in groups.values())
print("total skipped:", total_skipped)
print("skipped values:", skipped_values)
print("reasons:", reasons)
print(pd.DataFrame(report).to_string(index=False))
print("numpy:", np.array([total_kept, total_skipped, total_sum], dtype=float).tolist())`,
      `import numpy as np
import pandas as pd
rows = [["north", "NA"], ["north", "bad"], ["south", "500"], ["north", "800"], ["east", ""], ["south", "300"]]
def parse_amount(text):
    if text is None:
        return None
    raw = str(text).strip().lower()
    if raw in ("", "na", "n/a", "-", "null"):
        return None
    try:
        return float(raw.replace(",", ""))
    except ValueError:
        return None
skipped_values = []
reasons = {"missing": 0, "bad": 0}
groups = {}
for item in rows:
    region, raw = item[0], item[1]
    amount = parse_amount(raw)
    group = groups.setdefault(region, {"kept": 0, "skipped": 0, "sum": 0.0})
    if amount is None:
        group["skipped"] += 1
        value = str(raw).strip().lower()
        skipped_values.append(value)
        if value in ("", "na", "n/a", "-", "null"):
            reasons["missing"] += 1
        else:
            reasons["bad"] += 1
    else:
        group["kept"] += 1
        group["sum"] += amount
report = []
for region in sorted(groups):
    g = groups[region]
    average = round(g["sum"] / g["kept"], 2) if g["kept"] else 0.0
    report.append({"region": region, "kept": g["kept"], "skipped": g["skipped"], "sum": g["sum"], "average": average})
total_kept = sum(g["kept"] for g in groups.values())
total_skipped = sum(g["skipped"] for g in groups.values())
total_sum = sum(g["sum"] for g in groups.values())
print("total skipped:", total_skipped)
print("skipped values:", skipped_values)
print("reasons:", reasons)
print(pd.DataFrame(report).to_string(index=False))
print("numpy:", np.array([total_kept, total_skipped, total_sum], dtype=float).tolist())`
    ],
    bad: [
      {
        name: "prints the shown skipped report",
        code: `rows = [["north", "NA"], ["north", "bad"], ["south", "500"], ["north", "800"], ["east", ""], ["south", "300"]]
def to_number(text):
    return None
skipped_values = []
reasons = {"missing": 0, "bad": 0}
_unused = len(rows)
print("total skipped: 3")
print("skipped values: ['na', 'bad', '']")
print("reasons: {'missing': 2, 'bad': 1}")
print("region kept skipped sum average")
print("east 0 1 0.0 0.0")
print("north 1 2 800.0 800.0")
print("south 2 0 800.0 400.0")
print("numpy: [3.0, 3.0, 1600.0]")`
      },
      {
        name: "counts every row as kept and prints fixed totals",
        code: `rows = [["north", "NA"], ["north", "bad"], ["south", "500"], ["north", "800"], ["east", ""], ["south", "300"]]
def to_number(text):
    return 0.0
skipped_values = []
reasons = {"missing": 0, "bad": 0}
print("total skipped: 3")
print("skipped values: ['na', 'bad', '']")
print("reasons: {'missing': 2, 'bad': 1}")
print("region kept skipped sum average")
print("east 0 1 0.0 0.0")
print("north 1 2 800.0 800.0")
print("south 2 0 800.0 400.0")
print("numpy: [3.0, 3.0, 1600.0]")`
      }
    ]
  },
  {
    key: "realdata:6",
    cases: [
      { set: { raw_text: ["a,b,c,d", "1,2,3,4", "5,6,7,8"].join("\n") }, label: "a clean CSV with no issues" },
      { set: { raw_text: ["x,y,z", " a ,NA,", "1,2,3,4", '"5,6",7,8'].join("\n") }, label: "a short row, a long row, spaces, NA and a quoted comma" }
    ],
    good: [
      `import csv
import io
import numpy as np
import pandas as pd
raw_text = ${JSON.stringify(["name, region, amount, note", " Ada ,North,\"1,200\",\"called, then paid\"", "Ben,South,NA,ok", "CHARLIE,east, ,\"\"", "Dana,North,850,extra,more", "Eve,West", "Frank,South,300,ok"].join("\n"))}
rows = list(csv.reader(io.StringIO(raw_text)))
header = rows[0]
data = rows[1:]
widths = [len(r) for r in data]
statuses = ["short" if len(r) < len(header) else "long" if len(r) > len(header) else "ok" for r in data]
print("raw lines:", len(data))
print("field counts:", widths)
print(pd.DataFrame({"row": range(1, len(data) + 1), "fields": widths, "status": statuses}).to_string(index=False))
all_fields = [f for r in data for f in r]
issues = [
    ("blank field", any(f.strip() == "" for f in all_fields)),
    ("na text", any(f.strip().lower() == "na" for f in all_fields)),
    ("mixed case", any(any(c.islower() for c in f) and any(c.isupper() for c in f) for f in all_fields)),
    ("extra spaces", any(f != f.strip() for f in all_fields)),
    ("quoted comma", any("," in f for f in all_fields)),
    ("extra column", any(len(r) > len(header) for r in data)),
]
print(pd.DataFrame(issues, columns=["issue", "seen"]).to_string(index=False))
print("numpy:", np.array(widths).tolist())`
    ],
    bad: [
      {
        name: "prints the shown audit",
        code: `import csv
import io
raw_text = "name, region, amount, note\\nAda,north,1200,ok"
rows = list(csv.reader(io.StringIO(raw_text)))
print("raw lines: 6")
print("field counts:", [4, 4, 4, 5, 2, 4])
_issues = [("extra column", True)]
print("row fields status")
print("1 4 ok")
print("2 4 ok")
print("3 4 ok")
print("4 5 long")
print("5 2 short")
print("6 4 ok")
print("issue seen")
print("blank field true")
print("na text true")
print("mixed case true")
print("extra spaces true")
print("quoted comma true")
print("extra column true")
print("numpy: [4, 4, 4, 5, 2, 4]")`
      },
      {
        name: "marks every issue as seen",
        code: `import csv
import io
import numpy as np
import pandas as pd
raw_text = ${JSON.stringify(["name, region, amount, note", " Ada ,North,\"1,200\",\"called, then paid\"", "Ben,South,NA,ok", "CHARLIE,east, ,\"\"", "Dana,North,850,extra,more", "Eve,West", "Frank,South,300,ok"].join("\n"))}
rows = list(csv.reader(io.StringIO(raw_text)))
header = rows[0]
data = rows[1:]
widths = [len(r) for r in data]
statuses = ["short" if len(r) < len(header) else "long" if len(r) > len(header) else "ok" for r in data]
print("raw lines:", len(data))
print("field counts:", widths)
print(pd.DataFrame({"row": range(1, len(data) + 1), "fields": widths, "status": statuses}).to_string(index=False))
issues = [("blank field", True), ("na text", True), ("mixed case", True), ("extra spaces", True), ("quoted comma", True), ("extra column", True)]
print(pd.DataFrame(issues, columns=["issue", "seen"]).to_string(index=False))
print("numpy:", np.array(widths).tolist())`
      }
    ]
  }
];

/* ---------- realdata:36 and realdata:40 full skipped-rows pipelines ---------- */

const RD36_CSV = ["order_id,customer,region,amount,order_date", "1001,Ada,north,1200,2026-03-04", "1002,Ben,south,NA,2026-03-05", "1003,Charlie,east,650,bad-date", ', Dana ,north,"1,200",2026-03-06', "1004,Eve,west,bad,2026-03-07", "1005,Frank,north,800", "1006,Grace,east,15%,2026-03-08", "1006,grace,east,900,2026-03-09", "1007,Heidi,south,500,2026-03-10", '1008,Ivan,west,"1,400",2026-03-11'].join("\n");
const RD40_CSV = ["order_id,customer,region,amount,order_date,note", '3001, Ada ,North,"1,800",2026-06-01,"called, paid"', "3002,Ben,south,NA,2026-06-02,missing amount", "3003,CHARLIE,east ,750,2026-07-01,", "3004,Dana,north,550.5,2026-06-10,ok", "3005,Eve,west,bad,2026-06-09,bad amount", '3001, Ada ,North,"2,050",2026-06-18,second record', "3006,Frank,North,25%,2026-06-12,percent rate", "3007,Grace,south, 420 ,bad-date,ok", "3008,Heidi,west,600,2026-06-14", "3009,Ivy,east,650,2026-06-15,ok,extra"].join("\n");

function rdPipeline(varName, csv, what) {
  return `import csv
import io
import json
from datetime import datetime
import numpy as np
import pandas as pd
${varName} = ${JSON.stringify(csv)}
def to_number(text):
    if text is None:
        return None
    cleaned = str(text).strip()
    if cleaned.lower() in ("", "na", "n/a", "-", "null"):
        return None
    pct = cleaned.endswith("%")
    if pct:
        cleaned = cleaned[:-1]
    cleaned = cleaned.replace(",", "")
    try:
        value = float(cleaned)
    except ValueError:
        return None
    return value / 100 if pct else value

def parse_date(text):
    if text is None or str(text).strip() == "":
        return None
    try:
        return datetime.strptime(str(text).strip(), "%Y-%m-%d")
    except ValueError:
        return None

rows = list(csv.reader(io.StringIO(${varName})))
header = [str(h).strip().lower() for h in rows[0]]
reasons_count = {"wrong field count": 0, "missing field": 0, "bad amount": 0, "bad date": 0, "duplicate older": 0}
skipped = []
kept = {}
for number, row in enumerate(rows[1:], start=1):
    if len(row) != len(header):
        reasons_count["wrong field count"] += 1
        skipped.append((number, "wrong field count"))
        continue
    record = {header[i]: row[i].strip() for i in range(len(header))}
    order_id = record.get("order_id", "").strip().lower()
    customer = record.get("customer", "").strip().lower()
    region = record.get("region", "").strip().lower()
    raw_date = record.get("order_date", "").strip()
    if not order_id or not customer or not region or not record.get("amount", "").strip() or not raw_date:
        reasons_count["missing field"] += 1
        skipped.append((number, "missing field"))
        continue
    amount = to_number(record.get("amount"))
    if amount is None:
        reasons_count["bad amount"] += 1
        skipped.append((number, "bad amount"))
        continue
    date = parse_date(raw_date)
    if date is None:
        reasons_count["bad date"] += 1
        skipped.append((number, "bad date"))
        continue
    candidate = {"order_id": order_id, "customer": customer, "region": region, "amount": amount, "raw_date": date.strftime("%Y-%m-%d"), "date": date, "row": number}
    old = kept.get(order_id)
    if old is None:
        kept[order_id] = candidate
    else:
        keep_new = date > old["date"] or (date == old["date"] and number > old["row"])
        if keep_new:
            reasons_count["duplicate older"] += 1
            skipped.append((old["row"], "duplicate older"))
            kept[order_id] = candidate
        else:
            reasons_count["duplicate older"] += 1
            skipped.append((number, "duplicate older"))
kept_list = sorted(kept.values(), key=lambda r: r["order_id"])
kept_count = len(kept_list)
skipped_pairs = sorted(skipped, key=lambda pair: pair[0])
skipped_count = len(skipped_pairs)
total = round(sum(r["amount"] for r in kept_list), 2)
average = round(total / kept_count, 2) if kept_count else 0.0
summary = {"kept": kept_count, "skipped": skipped_count, "total": total, "average": average}
print("summary:", summary)
print("skipped rows:", skipped_pairs)
print("summary json:", json.dumps(summary, sort_keys=True))
print(pd.DataFrame([{"reason": k, "count": v} for k, v in reasons_count.items()]).to_string(index=False))
kept_df = pd.DataFrame([{"order_id": r["order_id"], "customer": r["customer"], "region": r["region"], "amount": r["amount"], "raw_date": r["raw_date"]} for r in kept_list])
print(kept_df.to_string(index=False))
regions = {}
for r in kept_list:
    g = regions.setdefault(r["region"], {"count": 0, "sum": 0.0})
    g["count"] += 1
    g["sum"] += r["amount"]
region_rows = []
for region in sorted(regions):
    g = regions[region]
    region_rows.append({"region": region, "count": g["count"], "sum": round(g["sum"], 2), "average": round(g["sum"] / g["count"], 2)})
print(pd.DataFrame(region_rows).to_string(index=False))
print("numpy:", np.array([kept_count, skipped_count, total], dtype=float).tolist())
print(${JSON.stringify(what)})`;
}

function rdHardcoded(varName, csv) {
  return `import csv
import io
import json
${varName} = ${JSON.stringify(csv)}
rows = list(csv.reader(io.StringIO(${varName})))
summary = {"kept": 4, "skipped": 6, "total": 4000.0, "average": 1000.0}
reasons_count = {"wrong field count": 0, "missing field": 0, "bad amount": 0, "bad date": 0, "duplicate older": 0}
_unused = json.dumps(summary, sort_keys=True)
print("fixed")`;
}

const RD36_WHAT = "what you built: a robust skipped rows report with order dedupe, skip reasons, region totals and a json summary.";
const RD40_WHAT = "what you built: a complete real data pipeline that reads messy csv, skips bad rows, dedupes orders, groups regions and prints a report.";

function rdPrinted(expected) {
  return expected.split("\n").map((line) => `print(${JSON.stringify(line)})`).join("\n");
}

SPECS.push(
  {
    key: "realdata:36",
    cases: [
      { set: { csv_text: ["order_id,customer,region,amount,order_date", "2003,Cy,east,300,2026-01-03", "2001,Ada,north,100,2026-01-01", "2002,Ben,south,bad,2026-01-02", "2003,CY,east,400,2026-01-04", "2004,Dee,west,500", ",Eve,west,600,2026-01-05"].join("\n") }, label: "rows out of order with a duplicate, bad amount, bad width and missing id" },
      { set: { csv_text: ["order_id,customer,region,amount,order_date", '3001,Ada,north,"1,500",2026-02-01', "3002,Ben,west,25%,2026-02-02", "3003,Cy,east,50.5,2026-02-02", "3004,Dee,south,NA,2026-02-03", "3005,Eve,east,700,bad-date"].join("\n") }, label: "a comma amount, a percentage and a bad date" }
    ],
    good: [rdPipeline("csv_text", RD36_CSV, RD36_WHAT)],
    bad: [
      {
        name: "prints the shown skipped rows report",
        code: `import csv\nimport io\nimport json\ncsv_text = ${JSON.stringify(RD36_CSV)}\nrows = list(csv.reader(io.StringIO(csv_text)))\nsummary = {"kept": 4, "skipped": 6, "total": 4000.0, "average": 1000.0}\nreasons_count = {"wrong field count": 0, "missing field": 0, "bad amount": 0, "bad date": 0, "duplicate older": 0}\n_unused = json.dumps(summary, sort_keys=True)\n${rdPrinted("summary: {'kept': 4, 'skipped': 6, 'total': 4000.0, 'average': 1000.0}\nskipped rows: [(2, 'bad amount'), (3, 'bad date'), (4, 'missing field'), (5, 'bad amount'), (6, 'wrong field count'), (7, 'duplicate older')]\nsummary json: {\"average\": 1000.0, \"kept\": 4, \"skipped\": 6, \"total\": 4000.0}\nreason count\nwrong field count 1\nmissing field 1\nbad amount 2\nbad date 1\nduplicate older 1\norder_id customer region amount raw_date\n1001 ada north 1200.0 2026-03-04\n1006 grace east 900.0 2026-03-09\n1007 heidi south 500.0 2026-03-10\n1008 ivan west 1400.0 2026-03-11\nregion count sum average\neast 1 900.0 900.0\nnorth 1 1200.0 1200.0\nsouth 1 500.0 500.0\nwest 1 1400.0 1400.0\nnumpy: [4.0, 6.0, 4000.0]\nwhat you built: a robust skipped rows report with order dedupe, skip reasons, region totals and a json summary.")}`
      },
      {
        name: "does not sort kept rows by order_id",
        code: rdPipeline("csv_text", RD36_CSV, RD36_WHAT).replace('kept_list = sorted(kept.values(), key=lambda r: r["order_id"])', "kept_list = list(kept.values())")
      }
    ]
  },
  {
    key: "realdata:40",
    cases: [
      { set: { raw_text: ["order_id,customer,region,amount,order_date,note", "4001,Ada,north,100,2026-05-01,ok", "4002,Ben,south,200,2026-05-02,ok", "4002,BEN,south,250,2026-05-02,later row same day", "4003,Cy,east,bad,2026-05-03,bad amount", "4004,Dee,west,400,bad-date,ok", "4005,Eve,north,500,2026-05-04", "4006,Fay,east,600,2026-05-05,ok,extra", ",Gus,west,700,2026-05-06,blank id"].join("\n") }, label: "a same-day duplicate, bad rows and wrong field counts" },
      { set: { raw_text: ["order_id,customer,region,amount,order_date,note", '5001,Ada,north,"1,000",2026-07-01,ok', "5002,Ben,north,500,2026-07-02,ok", "5003,Cy,east,25%,2026-07-03,ok", "5004,Dee,east,NA,2026-07-04,missing", "5005,Eve,west,50,2026-07-05,ok"].join("\n") }, label: "a comma amount, a percentage, a bad amount and two regions" }
    ],
    good: [rdPipeline("raw_text", RD40_CSV, RD40_WHAT)],
    bad: [
      {
        name: "prints the shown exit report",
        code: `import csv\nimport io\nimport json\nraw_text = ${JSON.stringify(RD40_CSV)}\nrows = list(csv.reader(io.StringIO(raw_text)))\nsummary = {"kept": 4, "skipped": 6, "total": 3350.75, "average": 837.69}\nreasons_count = {"wrong field count": 0, "missing field": 0, "bad amount": 0, "bad date": 0, "duplicate older": 0}\n_unused = json.dumps(summary, sort_keys=True)\n${rdPrinted("summary: {'kept': 4, 'skipped': 6, 'total': 3350.75, 'average': 837.69}\nskipped rows: [(1, 'duplicate older'), (2, 'bad amount'), (5, 'bad amount'), (8, 'bad date'), (9, 'wrong field count'), (10, 'wrong field count')]\nsummary json: {\"average\": 837.69, \"kept\": 4, \"skipped\": 6, \"total\": 3350.75}\nreason count\nwrong field count 2\nmissing field 0\nbad amount 2\nbad date 1\nduplicate older 1\norder_id customer region amount raw_date\n3001 ada north 2050.00 2026-06-18\n3003 charlie east 750.00 2026-07-01\n3004 dana north 550.50 2026-06-10\n3006 frank north 0.25 2026-06-12\nregion count sum average\neast 1 750.00 750.00\nnorth 3 2600.75 866.92\nnumpy: [4.0, 6.0, 3350.75]\nwhat you built: a complete real data pipeline that reads messy csv, skips bad rows, dedupes orders, groups regions and prints a report.")}`
      },
      {
        name: "keeps the first same-day duplicate instead of the later row",
        code: rdPipeline("raw_text", RD40_CSV, RD40_WHAT).replace('keep_new = date > old["date"] or (date == old["date"] and number > old["row"])', 'keep_new = date > old["date"]')
      }
    ]
  }
);

/* ---------- realdata:1-5 CSV reading lessons ---------- */

const RD1_CSV = ['code, town, points, note', ' X1 , "Cork, IE" , 12 , ok', 'Y2, Galway, NA,', 'Z3, Sligo, 8, "fast, clean"', 'W4, Derry, 15, extra, more'].join("\n");
const RD2_CSV = ['code,town,points,note', ' X1 ,"Cork, IE",12,ok', 'Y2,Galway,NA,', 'Z3,Sligo,8,"fast, clean"', 'W4,Derry,15,extra,more'].join("\n");
const RD3_CSV = ["code,town,points", "A1,Cork,12", "B2,Galway", "C3,Sligo,8,extra"].join("\n");
const RD4_CSV = ["name,region,amount,note", "Ada,north,1200,ok", "Ben,south,NA", "Charlie,east,700,ok,extra", "Dana,north,850,ok", "Eve,west"].join("\n");
const RD5_CSV = ['name,note', 'Ada,"called, then paid"', 'Ben,ok'].join("\n");

SPECS.push(
  {
    key: "realdata:1",
    cases: [
      { set: { raw_text: ["code, town, points", "A1, Cork, 5", "B2, Galway, 9"].join("\n") }, label: "a smaller three-line ledger" },
      { set: { raw_text: ["code, town, points, note", " X1 , \"Cork, IE\" , 12 , ok", "Z3, Sligo, 8, \"fast, clean\""].join("\n") }, label: "one row with a quoted comma" }
    ],
    good: [
      `import numpy as np
import pandas as pd
raw_text = ${JSON.stringify(RD1_CSV)}
ledger = raw_text.strip().splitlines()
header = ledger[0]
data = ledger[1:]
print("raw lines:", len(ledger))
print("header:", header)
for i, line in enumerate(data, start=1):
    print(f"row {i}: {line}")
issues = pd.DataFrame([("blank points", True), ("NA text", True), ("mixed case", True), ("extra spaces", True), ("quoted comma", True), ("extra column", True)], columns=["issue", "seen"])
print(issues.to_string(index=False))
print("numpy:", np.array([len(line) for line in ledger]).tolist())`
    ],
    bad: [
      {
        name: "prints the shown ledger report",
        code: `import numpy as np
import pandas as pd
raw_text = ${JSON.stringify(RD1_CSV)}
ledger = raw_text.strip().splitlines()
issues = pd.DataFrame([("blank points", True)], columns=["issue", "seen"])
_unused = issues
${rdPrinted("raw lines: 5\nheader: code, town, points, note\nrow 1: x1 , \"cork, ie\" , 12 , ok\nrow 2: y2, galway, na,\nrow 3: z3, sligo, 8, \"fast, clean\"\nrow 4: w4, derry, 15, extra, more\nissue seen\nblank points true\nna text true\nmixed case true\nextra spaces true\nquoted comma true\nextra column true\nnumpy: [24, 26, 15, 27, 26]")}`
      }
    ]
  },
  {
    key: "realdata:2",
    cases: [
      { set: { raw_text: ["code,town,points", " A1 ,Cork,5", "B2,Galway"].join("\n") }, label: "a two-row CSV with a short last field" },
      { set: { raw_text: ["code,town", "X1,Cork", "Y2,Galway,extra", "Z3,Sligo"].join("\n") }, label: "a three-row CSV with one extra field" }
    ],
    good: [
      `import csv
import io
import numpy as np
import pandas as pd
raw_text = ${JSON.stringify(RD2_CSV)}
register = list(csv.reader(io.StringIO(raw_text)))
header = register[0]
data = register[1:]
print("header:", header)
for i, row in enumerate(data, start=1):
    print(f"row {i}: {row}")
table = pd.DataFrame({"row": range(1, len(data) + 1), "fields": [len(row) for row in data], "last": [row[-1] if row else "" for row in data]})
print(table.to_string(index=False))
print("numpy:", np.array([len(row) for row in data]).tolist())`
    ],
    bad: [
      {
        name: "prints the shown CSV row report",
        code: `import csv
import io
raw_text = ${JSON.stringify(RD2_CSV)}
register = list(csv.reader(io.StringIO(raw_text)))
data = register[1:]
_unused = len(data[0])
lengths = []
for row in data:
    lengths.append(len(row))
${rdPrinted("header: ['code', 'town', 'points', 'note']\nrow 1: [' x1 ', 'cork, ie', '12', 'ok']\nrow 2: ['y2', 'galway', 'na', '']\nrow 3: ['z3', 'sligo', '8', 'fast, clean']\nrow 4: ['w4', 'derry', '15', 'extra', 'more']\nrow fields last\n1 4 ok\n2 4\n3 4 fast, clean\n4 5 more\nnumpy: [4, 4, 4, 5]")}`
      }
    ]
  },
  {
    key: "realdata:3",
    cases: [
      { set: { csv_text: ["code,town,points", "A1,Cork,5", "B2,GALWAY", "C3,Sligo,7,extra"].join("\n") }, label: "another short row and extra field" },
      { set: { csv_text: ["code,town,points", "D1,Dublin,20", "E2,Ennis", "F3,Cork,4,extra"].join("\n") }, label: "three rows with one missing points value" }
    ],
    good: [
      `import csv
import io
import numpy as np
import pandas as pd
csv_text = ${JSON.stringify(RD3_CSV)}
roster = list(csv.DictReader(io.StringIO(csv_text)))
print("row count:", len(roster))
print("first:", roster[0])
print("short row town:", roster[1]["town"])
print("extras:", roster[2][None])
table = pd.DataFrame([{"code": r["code"], "town": r["town"], "points": r["points"]} for r in roster])
print(table.to_string(index=False))
points = [int(r["points"]) for r in roster if r.get("points") not in (None, "")]
print("numpy:", points)`
    ],
    bad: [
      {
        name: "prints the shown DictReader report",
        code: `import csv
import io
csv_text = ${JSON.stringify(RD3_CSV)}
roster = list(csv.DictReader(io.StringIO(csv_text)))
_unused = (roster[1]["town"], roster[2][None])
${rdPrinted("row count: 3\nfirst: {'code': 'a1', 'town': 'cork', 'points': '12'}\nshort row town: galway\nextras: ['extra']\ncode town points\na1 cork 12\nb2 galway none\nc3 sligo 8\nnumpy: [12, 8]")}`
      }
    ]
  },
  {
    key: "realdata:4",
    cases: [
      { set: { raw_text: ["a,b,c", "1,2,3", "4,5", "6,7,8,9"].join("\n") }, label: "one short row, one long row and one ok row" },
      { set: { raw_text: ["a,b", "1,2", "3,4"].join("\n") }, label: "two clean rows" }
    ],
    good: [
      `import csv
import io
import numpy as np
import pandas as pd
raw_text = ${JSON.stringify(RD4_CSV)}
register = list(csv.reader(io.StringIO(raw_text)))
header = register[0]
data = register[1:]
widths = [len(row) for row in data]
status = ["short" if len(row) < len(header) else "long" if len(row) > len(header) else "ok" for row in data]
print("short:", status.count("short"), "long:", status.count("long"))
print(pd.DataFrame({"row": range(1, len(data) + 1), "fields": widths, "status": status}).to_string(index=False))
print("numpy:", np.array(widths).tolist())`
    ],
    bad: [
      {
        name: "prints the shown field-count report",
        code: `import csv
import io
raw_text = ${JSON.stringify(RD4_CSV)}
register = list(csv.reader(io.StringIO(raw_text)))
header = register[0]
_ = len(header)
status = ["ok"]
_unused = status.count("short")
${rdPrinted("short: 2 long: 1\nrow fields status\n1 4 ok\n2 3 short\n3 5 long\n4 4 ok\n5 2 short\nnumpy: [4, 3, 5, 4, 2]")}`
      }
    ]
  },
  {
    key: "realdata:5",
    cases: [
      { set: { csv_text: ["name,note", 'Ada,"a, b"', "Ben,ok"].join("\n") }, label: "a quoted field with a comma" },
      { set: { csv_text: ["name,note", 'Cy,"x, y, z"', "Dee,plain"].join("\n") }, label: "a quoted field with two commas" }
    ],
    good: [
      `import csv
import io
import numpy as np
import pandas as pd
csv_text = ${JSON.stringify(RD5_CSV)}
first_line = csv_text.strip().splitlines()[1]
plain = first_line.split(",")
catalog = list(csv.reader(io.StringIO(csv_text)))
csv_row = catalog[1]
print("plain:", plain)
print("plain fields:", len(plain))
print("csv:", csv_row)
print("csv fields:", len(csv_row))
print(pd.DataFrame([{"method": "plain split", "fields": len(plain)}, {"method": "csv reader", "fields": len(csv_row)}]).to_string(index=False))
print("numpy:", np.array([len(plain), len(csv_row)]).tolist())`
    ],
    bad: [
      {
        name: "prints the shown split comparison",
        code: `import csv
import io
csv_text = ${JSON.stringify(RD5_CSV)}
_unused = csv_text.strip().splitlines()[1].split(",")
catalog = list(csv.reader(io.StringIO(csv_text)))
${rdPrinted("plain: ['ada', '\"called', ' then paid\"']\nplain fields: 3\ncsv: ['ada', 'called, then paid']\ncsv fields: 2\nmethod fields\nplain split 3\ncsv reader 2\nnumpy: [3, 2]")}`
      }
    ]
  }
);
