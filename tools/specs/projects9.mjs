// Branching specs for the projects9 unit (build 204).
const GOOD_13 = `menu = {"turnip": "2.50", "pumpkin": "4.50", "bake": "3.00", "tea": "1.50"}
wallet = 800
cart = ["pumpkin", "tea"]

def to_cents(text):
    whole, part = text.split(".")
    return int(whole) * 100 + int(part)

def money(cents):
    return str(cents // 100) + "." + str(cents % 100).zfill(2)

carton = []
for item in cart:
    carton.append((item, to_cents(menu[item])))
line_sum = sum(cents for _, cents in carton)
subtotal = line_sum
tax = (subtotal * 8 + 50) // 100
crate = subtotal + tax
print("corner shop")
for item, cents in carton:
    print(item + ":", money(cents))
print("subtotal:", money(subtotal))
print("tax:", money(tax))
print("total:", money(crate))
print("total matches line sum + tax:", crate == line_sum + tax)
if wallet >= crate:
    print("change:", money(wallet - crate))
else:
    print("shortfall:", money(crate - wallet))
if crate >= 700 and crate <= wallet:
    print("you win!")
else:
    print("spend at least 7.00 to win. try again")`;

const BAD_13 = `menu = {"turnip": "2.50", "pumpkin": "4.50", "bake": "3.00", "tea": "1.50"}
wallet = 800
cart = ["pumpkin", "tea"]

def to_cents(text):
    whole, part = text.split(".")
    return int(whole) * 100 + int(part)

def money(cents):
    return str(cents // 100) + "." + str(cents % 100).zfill(2)

carton = []
for item in cart:
    carton.append((item, to_cents(menu[item])))
line_sum = sum(cents for _, cents in carton)
subtotal = line_sum
tax = 48
crate = subtotal + tax
print("corner shop")
for item, cents in carton:
    print(item + ":", money(cents))
print("subtotal:", money(subtotal))
print("tax:", money(tax))
print("total:", money(crate))
print("total matches line sum + tax:", crate == line_sum + tax)
if wallet >= crate:
    print("change:", money(wallet - crate))
else:
    print("shortfall:", money(crate - wallet))
if crate >= 700 and crate <= wallet:
    print("you win!")
else:
    print("spend at least 7.00 to win. try again")`;

const GOOD_30 = `import csv
import os
import re
import shutil
import sys
import tempfile
from pathlib import Path

def to_cents(text):
    text = str(text).strip()
    if "." in text:
        whole, part = text.split(".")
    else:
        whole, part = text, "0"
    if not whole.isdigit() or not part.isdigit():
        raise ValueError("bad price")
    return int(whole) * 100 + int(part.ljust(2, "0")[:2])

def build_report(data):
    lines = ["file,total,date"]
    skipped = []
    for path in sorted(Path(data).glob("*.csv")):
        try:
            with open(path, newline="") as handle:
                rows = list(csv.reader(handle))
            header = rows[0]
            price_col = header.index("price")
            qty_col = header.index("qty")
            note_col = header.index("note")
            subtotal = 0
            for row in rows[1:]:
                if not row:
                    continue
                subtotal += to_cents(row[price_col]) * int(row[qty_col])
            tax = (subtotal * 8 + 50) // 100
            total = subtotal + tax
            found = re.search(r"\\d{4}-\\d{2}-\\d{2}", rows[1][note_col])
            date = found.group(0) if found else ""
            lines.append(f"{path.name},{total},{date}")
        except (ValueError, IndexError):
            skipped.append(path.name)
    lines.append("skipped," + ",".join(skipped))
    return "\\n".join(lines)

def main(argv):
    if len(argv) != 1:
        print("usage: final.py <data folder>")
        return 1
    data = argv[0]
    first = build_report(data)
    chart = build_report(data)
    with open("combined.csv", "w") as handle:
        handle.write(first + "\\n")
    print("report:", "combined.csv")
    print(first)
    print("match:", first == chart)
    print("saved:", os.path.exists("combined.csv"))
    print("what you built: a tidy receipt folder report that extracts a date, totals cents, skips a bad file, checks argv, runs twice and exits 0.")
    return 0 if first == chart else 1

root = os.getcwd()
work = tempfile.mkdtemp()
os.chdir(work)
os.makedirs("data")
with open("data/a.csv", "w") as handle:
    handle.write("note,price,qty\\n")
    handle.write("Order 310: Ada paid on 2027-03-04,2.50,2\\n")
    handle.write("Order 311: Ben paid on 2027-03-05,1.25,2\\n")
with open("data/bad.csv", "w") as handle:
    handle.write("bad,x,1\\n")
with open("data/b.csv", "w") as handle:
    handle.write("note,price,qty\\n")
    handle.write("Order 312: Cy paid on 2027-04-01,4.00,1\\n")
sys.argv = ["final.py", "data"]
try:
    sys.exit(main(sys.argv[1:]))
except SystemExit as exc:
    print("exit code:", exc.code)
os.chdir(root)
shutil.rmtree(work, ignore_errors=True)`;

const BAD_30 = GOOD_30.replace(
  "            tax = (subtotal * 8 + 50) // 100\n",
  "            rounding = (subtotal * 8 + 50) // 100\n            tax = subtotal * 8 // 100\n"
);

const CALL_30 = `import tempfile as _tf, os as _os, shutil as _sh
_d = _tf.mkdtemp()
_os.makedirs(_os.path.join(_d, "data"))
_h = open(_os.path.join(_d, "data", "c.csv"), "w")
_h.write("note,price,qty\\nOrder 400: Dee paid on 2028-02-03,1.82,1\\n")
_h.close()
_h = open(_os.path.join(_d, "data", "d.csv"), "w")
_h.write("note,price,qty\\nOrder 401: Eve paid on 2028-02-04,2.00,1\\n")
_h.close()
_h = open(_os.path.join(_d, "data", "bad.csv"), "w")
_h.write("bad,x,1\\n")
_h.close()
print(build_report(_os.path.join(_d, "data")))
_sh.rmtree(_d)
`;

export const SPECS = [
  {
    key: "projects9:13",
    cases: [
      { set: { cart: ["turnip", "tea", "tea"] }, label: "cart = [turnip, tea, tea]" },
      { set: { cart: ["tea", "tea", "tea"] }, label: "cart = [tea, tea, tea]" }
    ],
    good: [GOOD_13],
    bad: [{ name: "tax is fixed at 48 cents", code: BAD_13 }]
  },
  {
    key: "projects9:30",
    cases: [
      { call: CALL_30, label: "build_report on a new data folder with one bad file" }
    ],
    good: [GOOD_30],
    bad: [{ name: "tax is cut down instead of rounded to the nearest cent", code: BAD_30 }]
  }
];

SPECS.push(...[{"key":"projects9:19","cases":[{"call":"print(to_cents('0.99'))","label":"to_cents('0.99')"},{"call":"print(to_cents('12.05'))","label":"to_cents('12.05')"}],"good":["import csv\nimport io\nimport tempfile\nfrom pathlib import Path\n\ndef to_cents(text):\n    return int(round(float(str(text)) * 100))\n\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    invoice = root / \"invoice\"\n    invoice.mkdir()\n    (invoice / \"a.csv\").write_text(\"item,price,qty\\ntea,2.50,2\\ncake,1.25,3\\n\")\n    (invoice / \"bad.csv\").write_text(\"bad,oops,1\\n\")\n    (invoice / \"b.csv\").write_text(\"juice,3.00,1\\n\")\n    lines = [\"file,subtotal,tax,total\"]\n    skipped = []\n    for path in sorted(invoice.glob(\"*.csv\")):\n        try:\n            rows = list(csv.reader(io.StringIO(path.read_text())))\n            if rows and rows[0] and rows[0][0] == \"item\":\n                rows = rows[1:]\n            subtotal = 0\n            for row in rows:\n                subtotal += to_cents(row[1]) * int(row[2])\n            tax = (subtotal * 8 + 50) // 100\n            total = subtotal + tax\n            lines.append(f\"{path.name},{subtotal},{tax},{total}\")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    lines.append(\"skipped,\" + \",\".join(skipped))\n    (root / \"combined.csv\").write_text(\"\\n\".join(lines))\n    print((root / \"combined.csv\").read_text())\nprint(\"what you built: a folder receipt report that totals cents per file, applies one tax round, skips a bad file and writes one report.\")"],"bad":[{"name":"to_cents only knows the three default prices","code":"import csv\nimport io\nimport tempfile\nfrom pathlib import Path\n\ndef to_cents(text):\n    if str(text) == \"oops\":\n        raise ValueError(\"bad price\")\n    return int(round(float(str(text)) * 100)) if str(text) in (\"2.50\", \"1.25\", \"3.00\") else 0\n\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    invoice = root / \"invoice\"\n    invoice.mkdir()\n    (invoice / \"a.csv\").write_text(\"item,price,qty\\ntea,2.50,2\\ncake,1.25,3\\n\")\n    (invoice / \"bad.csv\").write_text(\"bad,oops,1\\n\")\n    (invoice / \"b.csv\").write_text(\"juice,3.00,1\\n\")\n    lines = [\"file,subtotal,tax,total\"]\n    skipped = []\n    for path in sorted(invoice.glob(\"*.csv\")):\n        try:\n            rows = list(csv.reader(io.StringIO(path.read_text())))\n            if rows and rows[0] and rows[0][0] == \"item\":\n                rows = rows[1:]\n            subtotal = 0\n            for row in rows:\n                subtotal += to_cents(row[1]) * int(row[2])\n            tax = (subtotal * 8 + 50) // 100\n            total = subtotal + tax\n            lines.append(f\"{path.name},{subtotal},{tax},{total}\")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    lines.append(\"skipped,\" + \",\".join(skipped))\n    (root / \"combined.csv\").write_text(\"\\n\".join(lines))\n    print((root / \"combined.csv\").read_text())\nprint(\"what you built: a folder receipt report that totals cents per file, applies one tax round, skips a bad file and writes one report.\")"}],"cheat":[{"name":"helper hardcoded for the default prices","code":"import csv\nimport io\nimport tempfile\nfrom pathlib import Path\n\ndef to_cents(text):\n    if str(text) == \"oops\":\n        raise ValueError(\"bad price\")\n    return int(round(float(str(text)) * 100)) if str(text) in (\"2.50\", \"1.25\", \"3.00\") else 0\n\nwith tempfile.TemporaryDirectory() as tmp:\n    root = Path(tmp)\n    invoice = root / \"invoice\"\n    invoice.mkdir()\n    (invoice / \"a.csv\").write_text(\"item,price,qty\\ntea,2.50,2\\ncake,1.25,3\\n\")\n    (invoice / \"bad.csv\").write_text(\"bad,oops,1\\n\")\n    (invoice / \"b.csv\").write_text(\"juice,3.00,1\\n\")\n    lines = [\"file,subtotal,tax,total\"]\n    skipped = []\n    for path in sorted(invoice.glob(\"*.csv\")):\n        try:\n            rows = list(csv.reader(io.StringIO(path.read_text())))\n            if rows and rows[0] and rows[0][0] == \"item\":\n                rows = rows[1:]\n            subtotal = 0\n            for row in rows:\n                subtotal += to_cents(row[1]) * int(row[2])\n            tax = (subtotal * 8 + 50) // 100\n            total = subtotal + tax\n            lines.append(f\"{path.name},{subtotal},{tax},{total}\")\n        except (ValueError, IndexError):\n            skipped.append(path.name)\n    lines.append(\"skipped,\" + \",\".join(skipped))\n    (root / \"combined.csv\").write_text(\"\\n\".join(lines))\n    print((root / \"combined.csv\").read_text())\nprint(\"what you built: a folder receipt report that totals cents per file, applies one tax round, skips a bad file and writes one report.\")"}]}]);
