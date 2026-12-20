// Build 204 branching specs: scripts (argv checks and script exit codes).

const fixedBadScripts = (good, expected) =>
  "if False:\n" + good.split("\n").map((l) => "    " + l).join("\n") + "\n" +
  expected.split("\n").map((l) => "print(" + JSON.stringify(l) + ")").join("\n");
const SCRIPT_SPEC = (id, cases, good, expected) => ({
  key: "scripts:" + id,
  cases,
  good: [good],
  bad: [{ name: "prints the shown output for any input", code: fixedBadScripts(good, expected) }]
});

export const SPECS = [
  {
    key: "scripts:8",
    cases: [
      { set: { args: ["crate.txt"] }, label: 'args = ["crate.txt"]' },
      { set: { args: ["in.txt", "out.txt"] }, label: 'args = ["in.txt", "out.txt"]' }
    ],
    good: [
      'import sys\nsys.argv = ["move.py"]\nargs = sys.argv[1:]\nif not args:\n    print("usage: move.py <source>")\n    print("exit code: 1")\nelse:\n    print("name:", args[0])'
    ],
    bad: [
      {
        name: "always prints the usage",
        code: 'import sys\nsys.argv = ["move.py"]\nargs = sys.argv[1:]\nif not args or len(args) > 0:\n    print("usage: move.py <source>")\n    print("exit code: 1")\nelse:\n    print("name:", args[0])'
      }
    ]
  },
  {
    key: "scripts:35",
    cases: [
      { call: 'run([["paris", "10"], ["bern", "5"]])', label: 'run([["paris", "10"], ["bern", "5"]])' },
      { call: 'run([["oslo", "bad"]])', label: 'run([["oslo", "bad"]])' }
    ],
    good: [
      'import sys\ndef run(rows):\n    total = 0\n    for name, amount_text in rows:\n        try:\n            total += int(amount_text)\n        except ValueError:\n            print("error: bad amount for", name)\n            return 1\n    print("summary: rows", len(rows), "total", total)\n    return 0\ntry:\n    sys.exit(run([["rome", "4"], ["oslo", "bad"]]))\nexcept SystemExit as exc:\n    print("exit code:", exc.code)'
    ],
    bad: [
      {
        name: "total is one too high",
        code: 'import sys\ndef run(rows):\n    total = 0\n    for name, amount_text in rows:\n        try:\n            total += int(amount_text)\n        except ValueError:\n            print("error: bad amount for", name)\n            return 1\n    print("summary: rows", len(rows), "total", total + 1)\n    return 0\ntry:\n    sys.exit(run([["rome", "4"], ["oslo", "bad"]]))\nexcept SystemExit as exc:\n    print("exit code:", exc.code)'
      }
    ]
  }
,
  {
    key: "scripts:11",
    cases: [
      { call: "main([\"a\", \"b\"])", label: "main with two rows" },
      { call: "main([])", label: "main with no rows" }
    ],
    good: [
      "import sys\ndef main(toolkit):\n    if not toolkit:\n        print(\"error: no rows found\")\n        return 1\n    print(\"rows:\", len(toolkit))\n    return 0\ntry:\n    sys.exit(main([]))\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)"
    ],
    bad: [
      {
        name: "prints rows: 1 for any list",
        code: "import sys\ndef main(toolkit):\n    if not toolkit:\n        print(\"error: no rows found\")\n        return 1\n    print(\"rows:\", 1)\n    return 0\ntry:\n    sys.exit(main([]))\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)"
      }
    ]
  }
,
  SCRIPT_SPEC(4, [{ set: { args: ["parse.py", "red", "blue"] }, label: 'args = ["parse.py", "red", "blue"]' }], String.raw`import sys
args = ["parse.py", "crimson", "green", "indigo"]
sys.argv = args
print("program:", sys.argv[0])
print("args:", sys.argv[1:])
print("count:", len(sys.argv) - 1)`, String.raw`program: parse.py
args: ['crimson', 'green', 'indigo']
count: 3`),
  SCRIPT_SPEC(5, [{ set: { args: ["quiz.py", "art", "music"] }, label: 'args = ["quiz.py", "art", "music"]' }], String.raw`import sys
args = ["quiz.py", "math", "sci", "art"]
sys.argv = args
print("name:", sys.argv[0])
print("total items:", len(sys.argv))
print("arguments:", len(sys.argv) - 1)
print("last:", sys.argv[-1])`, String.raw`name: quiz.py
total items: 4
arguments: 3
last: art`),
  SCRIPT_SPEC(7, [{ set: { args: ["stats.py", "2", "4", "6"] }, label: 'args = ["stats.py", "2", "4", "6"]' }], String.raw`import sys
args = ["stats.py", "5", "10", "15", "20"]
sys.argv = args
values = [int(arg) for arg in sys.argv[1:]]
print("values:", values)
print("total:", sum(values))
print("count:", len(values))`, String.raw`values: [5, 10, 15, 20]
total: 50
count: 4`),
  SCRIPT_SPEC(12, [
    { call: 'print(run("pass"))', label: 'run("pass")' },
    { call: 'print(run("fail"))', label: 'run("fail")' },
    { call: 'print(run("other"))', label: 'run("other")' }
  ], String.raw`import sys
def run(value):
    if value == "pass":
        print("check: ok")
        return 0
    print("check: failed")
    return 1
for value in ["pass", "fail", "pass"]:
    try:
        sys.exit(run(value))
    except SystemExit as exc:
        print("exit code:", exc.code)
print("what you built: a script that returns clear exit codes for success and failure, and reports the failure in plain words.")`, String.raw`check: ok
exit code: 0
check: failed
exit code: 1
check: ok
exit code: 0
what you built: a script that returns clear exit codes for success and failure, and reports the failure in plain words.`),
  SCRIPT_SPEC(13, [{ set: { text: "red\n\nblue\ngreen\n" }, label: 'text with three non-empty lines' }], String.raw`import io
import sys
text = "north\neast\n\nwest\nsouth\n"
sys.stdin = io.StringIO(text)
lines = [line.strip() for line in sys.stdin if line.strip()]
print("lines:", lines)
print("count:", len(lines))`, String.raw`lines: ['north', 'east', 'west', 'south']
count: 4`),
  SCRIPT_SPEC(14, [{ set: { text: "2\n6\n10\n" }, label: 'text with 2, 6 and 10' }], String.raw`import io
import sys
text = "4\n8\n12\n16\n"
sys.stdin = io.StringIO(text)
numbers = [int(line) for line in sys.stdin if line.strip()]
print("numbers:", numbers)
print("total:", sum(numbers))
print("count:", len(numbers))`, String.raw`numbers: [4, 8, 12, 16]
total: 40
count: 4`),
  SCRIPT_SPEC(15, [{ set: { raw: "add:4\nadd:6\nskip\n" }, label: 'raw with add:4, add:6 and skip' }], String.raw`import io
import sys
raw = "add:5\nskip\nadd:9\nstop\n"
sys.stdin = io.StringIO(raw)
kept = []
skipped = 0
for line in sys.stdin:
    text = line.strip()
    if not text:
        continue
    if text.startswith("add:"):
        kept.append(int(text.split(":")[1]))
    else:
        skipped += 1
print("kept:", kept)
print("skipped:", skipped)
print("total:", sum(kept))`, String.raw`kept: [5, 9]
skipped: 2
total: 14`),
  SCRIPT_SPEC(17, [{ set: { gadget: ["red", "blue", "green"] }, label: 'gadget = ["red", "blue", "green"]' }], String.raw`import io
import sys
from contextlib import redirect_stderr
gadget = ["rust", "green", "cobalt", "gold"]
err = io.StringIO()
with redirect_stderr(err):
    for index, item in enumerate(gadget, 1):
        print("item", index, "of", len(gadget), file=sys.stderr)
print("summary:", len(gadget), "items")
print("progress:", err.getvalue().strip().splitlines())`, String.raw`summary: 4 items
progress: ['item 1 of 4', 'item 2 of 4', 'item 3 of 4', 'item 4 of 4']`),
  SCRIPT_SPEC(19, [{ set: { cli: ["express"] }, label: 'cli = ["express"]' }], String.raw`import argparse
parser = argparse.ArgumentParser(prog="tag.py")
parser.add_argument("tag")
cli = ["urgent"]
args = parser.parse_args(cli)
print("tag:", args.tag)`, String.raw`tag: urgent`),
  SCRIPT_SPEC(20, [
    { set: { cli: ["drafts"] }, label: 'cli = ["drafts"] (quiet off)' },
    { set: { cli: ["outbox", "--quiet"] }, label: 'cli = ["outbox", "--quiet"]' }
  ], String.raw`import argparse
parser = argparse.ArgumentParser(prog="send.py")
parser.add_argument("target")
parser.add_argument("--quiet", action="store_true")
cli = ["inbox", "--quiet"]
args = parser.parse_args(cli)
print("target:", args.target)
print("quiet:", args.quiet)`, String.raw`target: inbox
quiet: true`),
  SCRIPT_SPEC(22, [{ set: { cli: ["sing", "--times", "3"] }, label: 'cli = ["sing", "--times", "3"]' }], String.raw`import argparse
parser = argparse.ArgumentParser(prog="chant.py")
parser.add_argument("word")
parser.add_argument("--times", type=int, default=1)
cli = ["go", "--times", "4"]
args = parser.parse_args(cli)
print("times:", args.times)
print("type:", type(args.times).__name__)
print("text:", args.word * args.times)`, String.raw`times: 4
type: int
text: gogogogo`),
  SCRIPT_SPEC(26, [{ set: { limit: "15" }, label: 'limit = "15"' }], String.raw`import os
limit = os.environ.get("BYTEKEYS_LIMIT", "8")
print("limit:", limit)
print("next:", int(limit) + 1)`, String.raw`limit: 8
next: 9`),
  SCRIPT_SPEC(27, [{ set: { rows: [["item", "qty"], ["tea", "2"], ["mug", "10"]] }, label: 'rows with item, tea and mug' }], String.raw`rows = [["fruit", "count"], ["apricot", "3"], ["quince", "12"]]
widths = [max(len(row[i]) for row in rows) for i in range(2)]
print("widths:", widths)
print(rows[0][0].ljust(widths[0]), rows[0][1].ljust(widths[1]))
for row in rows[1:]:
    print(row[0].ljust(widths[0]), row[1].ljust(widths[1]))`, String.raw`widths: [7, 5]
fruit count
apricot 3
quince 12`),
  SCRIPT_SPEC(28, [{ set: { rows: [["item", "qty"], ["tea", "2"], ["mug", "10"]] }, label: 'rows with item, tea and mug' }], String.raw`rows = [["fruit", "count"], ["nectarine", "3"], ["apricot", "12"]]
widths = [max(len(row[i]) for row in rows) for i in range(2)]
print(rows[0][0].ljust(widths[0]), "|", rows[0][1].rjust(widths[1]))
print("-" * (widths[0] + widths[1] + 3))
for row in rows[1:]:
    print(row[0].ljust(widths[0]), "|", row[1].rjust(widths[1]))`, String.raw`fruit | count
-----------------
nectarine | 3
apricot | 12`),
  SCRIPT_SPEC(33, [{ set: { rows_text: "city,visits,state\nparis,2,open\nbern,4,closed\n" }, label: "rows_text with paris and bern" }], String.raw`import csv
import io
rows_text = """city,visits,state
rome,5,open
oslo,7,closed
lima,3,open"""
widget = list(csv.reader(io.StringIO(rows_text)))
header = widget[0]
print("header:", header)
print("rows:", widget[1:])
print("count:", len(widget) - 1)`, String.raw`header: ['city', 'visits', 'state']
rows: [['rome', '5', 'open'], ['oslo', '7', 'closed'], ['lima', '3', 'open']]
count: 3`),
  SCRIPT_SPEC(34, [{ set: { rows_text: "city,amount,status\nparis,5,ok\nrome,8,skip\nbern,3,ok\n" }, label: "rows_text with paris, rome and bern" }], String.raw`import csv
import io
rows_text = """city,amount,status
rome,14,ok
oslo,6,skip
lima,9,ok
bern,11,ok"""
kept = []
skipped = 0
for row in list(csv.reader(io.StringIO(rows_text)))[1:]:
    city, amount_text, status = row
    if status != "ok":
        skipped += 1
        continue
    kept.append((city, int(amount_text)))
print("kept:", kept)
print("skipped:", skipped)
print("total:", sum(amount for _, amount in kept))`, String.raw`kept: [('rome', 14), ('lima', 9), ('bern', 11)]
skipped: 1
total: 34`),
  SCRIPT_SPEC(38, [
    { call: 'print(count_ok(["open", "open", "closed", "open"]))', label: 'count_ok with three open rows' },
    { call: 'print(count_ok([]))', label: 'count_ok with no rows' }
  ], String.raw`def count_ok(utility):
    count = 0
    for row in utility:
        if row == "open":
            count += 1
    return count

def main():
    print("open rows:", count_ok(["open", "closed", "open"]))
    print("all rows: 3")

if __name__ == "__main__":
    main()`, String.raw`open rows: 2
all rows: 3`),
  SCRIPT_SPEC(39, [
    { call: 'print(count_ok(["open", "closed", "open", "open"]))', label: 'count_ok with three open rows' },
    { call: 'print(count_ok([]))', label: 'count_ok with no rows' }
  ], String.raw`def count_ok(helper):
    return sum(1 for row in helper if row == "open")
print("check one:", count_ok(["open", "closed", "open"]) == 2)
print("check empty:", count_ok([]) == 0)`, String.raw`check one: true
check empty: true`),
  SCRIPT_SPEC(40, [
    {
      call: 'sys.argv = ["summary.py", "weekly", "--min", "12"]\nsys.stdin = io.StringIO("city,amount,status\\nrome,17,ok\\nlima,6,ok\\nbern,12,skip\\nparis,14,ok\\n")\nmain()',
      label: 'main with weekly and --min 12'
    }
  ], String.raw`import argparse
import csv
import io
import os
import sys
from pathlib import PurePosixPath
from contextlib import redirect_stderr

sys.argv = ["summary.py", "daily", "--min", "10"]
sys.stdin = io.StringIO("city,amount,status\nrome,17,ok\noslo,bad,ok\nlima,6,ok\nbern,12,skip\nparis,14,ok\n")

def main():
    parser = argparse.ArgumentParser(prog="summary.py")
    parser.add_argument("report", help="report name")
    parser.add_argument("--min", type=int, default=10, help="minimum amount")
    args = parser.parse_args()
    err = io.StringIO()
    with redirect_stderr(err):
        rows = list(csv.reader(sys.stdin))
        header = rows[0]
        print("progress: read", len(rows) - 1, "rows", file=sys.stderr)
        kept = []
        skipped = 0
        bad = False
        for index, row in enumerate(rows[1:], 1):
            if len(row) != len(header):
                skipped += 1
                continue
            city, amount_text, status = row
            if status != "ok":
                skipped += 1
                continue
            try:
                amount = int(amount_text)
            except ValueError:
                print("error: bad amount on row", index, file=sys.stderr)
                bad = True
                skipped += 1
                continue
            if amount < args.min:
                skipped += 1
                continue
            kept.append((city, amount))
    total = sum(amount for _, amount in kept)
    print("command:", args.report, "min:", args.min)
    print("kept:", kept)
    print("skipped:", skipped)
    print("total:", total)
    widths = [max(len("city"), max(len(city) for city, _ in kept)), max(len("amount"), max(len(str(amount)) for _, amount in kept))]
    print("city".ljust(widths[0]), "|", "amount".rjust(widths[1]))
    print("-" * (widths[0] + widths[1] + 3))
    for city, amount in kept:
        print(city.ljust(widths[0]), "|", str(amount).rjust(widths[1]))
    report_path = os.path.join("reports", "2025", "summary.txt")
    print("report path:", report_path)
    print("report name:", PurePosixPath(report_path).name)
    print("stderr:", err.getvalue().strip().splitlines())
    print("what you built: a complete command-line script that reads fixed stdin rows, parses fixed arguments, filters and totals data, prints a table and report path, reports progress on standard error and returns a clear exit code.")
    return 1 if bad else 0

if __name__ == "__main__":
    try:
        sys.exit(main())
    except SystemExit as exc:
        print("exit code:", exc.code)`, String.raw`command: daily min: 10
kept: [('rome', 17), ('paris', 14)]
skipped: 3
total: 31
city | amount
--------------
rome | 17
paris | 14
report path: reports/2025/summary.txt
report name: summary.txt
stderr: ['progress: read 5 rows', 'error: bad amount on row 2']
what you built: a complete command-line script that reads fixed stdin rows, parses fixed arguments, filters and totals data, prints a table and report path, reports progress on standard error and returns a clear exit code.
exit code: 1`)

];
