// Logic specs for the filesjson unit (build 204, B-050).
const FJ37_GOOD = `import io
import json
def load_records(text):
    return json.loads(text)
def clean_records(rows):
    kept = []
    for row in rows:
        if row["x"] < 0:
            continue
        tag = row.get("tag", "unknown")
        if tag == "":
            continue
        kept.append({"x": row["x"], "tag": tag})
    return kept
def make_features(rows):
    return [row["x"] * 2 for row in rows]
def score_rows(features):
    return sum(features)
def write_result(count, rows, score):
    out = io.StringIO()
    json.dump({"count": count, "rows": rows, "score": score}, out, sort_keys=True)
    return out.getvalue()
chest = '[{"x": 2, "tag": "a"}, {"x": -1, "tag": "b"}, {"x": 3, "tag": "a"}, {"x": 4}]'
records = load_records(chest)
clean = clean_records(records)
features = make_features(clean)
score = score_rows(features)
text = write_result(len(clean), clean, score)
back = json.loads(text)
tidy = sorted(back.keys()) == ["count", "rows", "score"] and back["count"] == len(back["rows"])
print("rows:", len(clean))
print("features:", features)
print("score:", score)
print("tidy:", tidy)`;

// Wrong: clean_records drops only the exact value -1.
const FJ37_BAD_CLEAN = FJ37_GOOD.replace('if row["x"] < 0:', 'if row["x"] == -1:');
// Wrong: make_features doubles every x except 7.
const FJ37_BAD_FEAT = FJ37_GOOD.replace('[row["x"] * 2 for row in rows]', '[row["x"] * 2 if row["x"] != 7 else 10 for row in rows]');
// Wrong: score_rows returns the shown total 18 for the shown features only.
const FJ37_BAD_SCORE = FJ37_GOOD.replace("return sum(features)", "return 18 if features == [4, 6, 8] else 0");

const FJ39_GOOD = `import json
cabinet = '[{"v": 2}, {"v": -1}, {"v": 6}, {"v": 4}]'
drawer = json.loads(cabinet)
good = [row["v"] for row in drawer if row["v"] >= 0]
shelf = json.dumps({"values": good, "count": len(good)}, sort_keys=True)
back = json.loads(shelf)
print("kept:", len(good))
print("mean:", sum(good) / len(good))
print("count:", back["count"])
print("round trip:", back["values"] == good)`;

// Wrong: keeps only values strictly above 0 (0 is dropped).
const FJ39_BAD = FJ39_GOOD.replace('if row["v"] >= 0]', 'if row["v"] > 0]');

const FJ40_GOOD = `import io
import json
import matplotlib.pyplot as plt
raw = '[{"x": 2, "y": 3, "tag": "a"}, {"x": -1, "y": 9, "tag": "b"}, {"x": 4, "y": 5, "tag": "  a  "}, {"x": 6, "y": 2, "tag": ""}, {"x": 3, "y": 7, "tag": "b"}]'
loaded = json.loads(raw)
clean = []
for row in loaded:
    tag = row["tag"].strip().lower()
    if row["x"] >= 0 and tag != "":
        clean.append({"x": row["x"], "y": row["y"], "tag": tag})
features = [row["x"] * 2 for row in clean]
scores = [feat + row["y"] for feat, row in zip(features, clean)]
mean = sum(scores) / len(scores)
stream = io.StringIO()
json.dump({"version": 1, "count": len(clean), "rows": clean, "scores": scores, "mean": mean}, stream, sort_keys=True)
stream.seek(0)
back = json.load(stream)
tidy = sorted(back.keys()) == ["count", "mean", "rows", "scores", "version"] and back["count"] == len(back["rows"])
try:
    json.loads('{"x": }')
except json.JSONDecodeError as err:
    bad_line = err.lineno
fig, axes = plt.subplots(1, 3)
axes[0].bar(range(len(loaded)), [row["x"] for row in loaded])
axes[1].bar(range(len(features)), features)
axes[2].bar(range(len(scores)), scores)
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
panels = len(axes)
print("loaded:", len(loaded))
print("kept:", len(clean))
print("features:", features)
print("mean:", back["mean"])
print("tags:", [row["tag"] for row in back["rows"]])
print("tidy:", tidy)
print("bad json line:", bad_line)
print("panels:", panels)
print("bytes:", isinstance(raw.encode("utf-8"), bytes))`;

// Wrong: keeps only x strictly above 0 (0 is dropped). Hidden raw has an x = 0 row.
const FJ40_BAD_X = FJ40_GOOD.replace('if row["x"] >= 0 and tag != "":', 'if row["x"] > 0 and tag != "":');
// Wrong: does not lowercase the tag. Hidden raw has " A ".
const FJ40_BAD_FEAT = FJ40_GOOD.replace('features = [row["x"] * 2 for row in clean]', 'features = [row["x"] * 2 if row["x"] < 5 else 10 for row in clean]');

const HIDDEN_YEAR_ROWS = '[{"x": 6, "y": 4, "tag": " A "}, {"x": -3, "y": 2, "tag": "b"}, {"x": 5, "y": 1, "tag": "  "}, {"x": 3, "y": 6, "tag": "C"}]';
const HIDDEN_ZERO_ROW = '[{"x": 0, "y": 4, "tag": " A "}, {"x": -3, "y": 2, "tag": "b"}, {"x": 5, "y": 1, "tag": "  "}, {"x": 2, "y": 6, "tag": "C"}]';

/* ---- fixed-data items (build 204) ---- */
const FJ1_GOOD = String.raw`ledger = "über"
dossier = ledger.encode("utf-8")
print(len(ledger))
print(len(dossier))
print(dossier[0])
print(dossier.decode("utf-8"))`;
const FJ1_BAD = String.raw`ledger = "über"
dossier = ledger.encode("utf-8")
print(len(ledger))
print(len(dossier))
print(dossier[0])
print(dossier.decode("utf-8") if ledger == "über" else "über")`;

const FJ3_GOOD = String.raw`folio = "olé"
binder = folio.encode("utf-8")
print(len(folio))
print(len(binder))
print(binder.decode("utf-8"))
print(binder.decode("utf-8") == folio)`;
const FJ3_BAD = String.raw`folio = "olé"
binder = folio.encode("utf-8")
_ = (len(folio), len(binder), binder.decode("utf-8"), binder.decode("utf-8") == folio)
print(3)
print(4)
print(binder.decode("utf-8") if folio == "olé" else "olé")
print(True)`;

const FJ4_GOOD = String.raw`folder = "one\r\ntwo\nthree"
print(folder.splitlines())
print(folder.replace("\r\n", "\n").count("\n"))`;
const FJ4_BAD = String.raw`folder = "one\r\ntwo\nthree"
_ = (folder.splitlines(), folder.replace("\r\n", "\n").count("\n"))
print(['one', 'two', 'three'])
print(2)`;

const FJ7_GOOD = String.raw`import io
import pandas as pd
csv_text = "name,qty\npen,2\nbook,3"
lines = csv_text.strip().splitlines()
header = lines[0].split(",")
rows = [line.split(",") for line in lines[1:]]
df = pd.read_csv(io.StringIO(csv_text))
print(header)
print(rows)
print(int(df["qty"].sum()))`;
const FJ7_BAD = String.raw`import io
import pandas as pd
csv_text = "name,qty\npen,2\nbook,3"
lines = csv_text.strip().splitlines()
_ = (lines[0].split(","), pd.read_csv(io.StringIO(csv_text)))
print(['name', 'qty'])
print([['pen', '2'], ['book', '3']])
print(5)`;

const FJ8_GOOD = String.raw`import csv
import io
csv_text = 'city,note\nBristol,"tea, cake"\nEly,plain'
lines = csv_text.strip().splitlines()
rows = list(csv.reader(io.StringIO(csv_text)))
print(rows[1][1])
print(len(rows[1]))
print(len(lines[1].split(",")))`;
const FJ8_BAD = String.raw`import csv
import io
csv_text = 'city,note\nBristol,"tea, cake"\nEly,plain'
lines = csv_text.strip().splitlines()
_ = list(csv.reader(io.StringIO(csv_text)))
_ = lines[1].split(",")
print("tea, cake")
print(2)
print(3)`;

const FJ9_GOOD = String.raw`import io
import pandas as pd
csv_text = "a,b\n5,\n,6\n7,8"
df = pd.read_csv(io.StringIO(csv_text))
print(int(df.isna().sum().sum()))
filled = df.fillna(0)
print(float(filled["a"].sum()))`;
const FJ9_BAD = String.raw`import io
import pandas as pd
csv_text = "a,b\n5,\n,6\n7,8"
df = pd.read_csv(io.StringIO(csv_text))
_ = (df.isna().sum().sum(), df.fillna(0))
print(2)
print(12.0)`;

const FJ10_GOOD = String.raw`import csv
import io
csv_text = "item,price\nquince,3\napricot,4"
reader = csv.DictReader(io.StringIO(csv_text))
rows = list(reader)
print(reader.fieldnames)
print([row["item"] for row in rows])
print(sum(int(row["price"]) for row in rows))`;
const FJ10_BAD = String.raw`import csv
import io
csv_text = "item,price\nquince,3\napricot,4"
reader = csv.DictReader(io.StringIO(csv_text))
rows = list(reader)
_ = (reader.fieldnames, sum(int(row["price"]) for row in rows))
print(['item', 'price'])
print(['quince', 'apricot'])
print(7)`;

const FJ13_GOOD = String.raw`import json
docket = '{"city":"Norwich","ok":true,"count":4}'
voucher = json.loads(docket)
print(type(docket).__name__)
print(type(voucher).__name__)
print(voucher["ok"], voucher["count"])`;
const FJ13_BAD = String.raw`import json
docket = '{"city":"Norwich","ok":true,"count":4}'
voucher = json.loads(docket)
_ = (type(docket).__name__, type(voucher).__name__, voucher["ok"])
print("str")
print("dict")
print(True, 4)`;

const FJ14_GOOD = String.raw`import json
receipt = {"a": 2, "b": [3, 1], "ok": False}
text = json.dumps(receipt, sort_keys=True)
print(text)
print(json.loads(text) == receipt)`;
const FJ14_BAD = String.raw`import json
receipt = {"a": 2, "b": [3, 1], "ok": False}
text = json.dumps(receipt, sort_keys=True)
_ = json.loads(text) == receipt
print('{"a": 2, "b": [3, 1], "ok": false}')
print(True)`;

const FJ16_GOOD = String.raw`import json
from datetime import datetime
def to_json(invoice):
    if isinstance(invoice, set):
        return sorted(invoice)
    if isinstance(invoice, datetime):
        return invoice.isoformat()
    return str(invoice)
data = {"tags": {"b", "a"}, "when": datetime(2025, 1, 2, 3, 4, 5), "count": 2}
payload = json.dumps(data, default=to_json, sort_keys=True)
back = json.loads(payload)
print(back["tags"])
print(back["when"])
print(back["count"])`;
const FJ16_BAD_SET = FJ16_GOOD.replace("return sorted(invoice)", 'return sorted(invoice) if invoice == {"a", "b"} else []');
const FJ16_BAD_TIME = FJ16_GOOD.replace("return invoice.isoformat()", 'return invoice.isoformat() if invoice.year == 2025 else "1970-01-01T00:00:00"');

const FJ17_GOOD = String.raw`import json
register = {"version": 3, "rows": [{"id": "a", "x": 2}, {"id": "b", "x": 5}]}
text = json.dumps(register)
back = json.loads(text)
print(back["version"])
print(len(back["rows"]))
print(back["rows"][1]["x"])`;
const FJ17_BAD = String.raw`import json
register = {"version": 3, "rows": [{"id": "a", "x": 2}, {"id": "b", "x": 5}]}
text = json.dumps(register)
back = json.loads(text)
_ = (back["version"], len(back["rows"]), back["rows"][1]["x"])
print(3)
print(2)
print(5)`;

const FJ19_GOOD = String.raw`import json
logbook = json.loads('[{"name":"a","score":4},{"name":"b","score":7},{"name":"c","score":9}]')
names = [row["name"] for row in logbook]
scores = [row["score"] for row in logbook]
print(names)
print(sum(scores))`;
const FJ19_BAD = String.raw`import json
logbook = json.loads('[{"name":"a","score":4},{"name":"b","score":7},{"name":"c","score":9}]')
_ = [row["name"] for row in logbook]
scores = [row["score"] for row in logbook]
_ = sum(scores)
print(['a', 'b', 'c'])
print(20)`;

const FJ20_GOOD = String.raw`journal = [{"name": "a", "note": "hi"}, {"name": "b"}, {"name": "c"}]
try:
    journal[1]["note"]
except KeyError as err:
    print(type(err).__name__)
notes = [row.get("note", "missing") for row in journal]
print(notes)
print(journal[1].get("note") is None)`;
const FJ20_BAD = String.raw`journal = [{"name": "a", "note": "hi"}, {"name": "b"}, {"name": "c"}]
try:
    journal[2]["note"]
except KeyError:
    print("keyerror")
notes = [row.get("note", "missing") for row in journal]
print(['hi', 'missing', 'missing'])
print(journal[1].get("note") is None)`;

const FJ21_GOOD = String.raw`import pandas as pd
digest = [{"name": "a", "x": 1, "y": 4}, {"name": "b", "x": 3, "y": 2}, {"name": "c", "x": 5, "y": 6}]
bulletin = pd.DataFrame(digest)
print(bulletin.shape)
print(list(bulletin.columns))
print(int(bulletin["y"].sum()))`;
const FJ21_BAD = String.raw`import pandas as pd
digest = [{"name": "a", "x": 1, "y": 4}, {"name": "b", "x": 3, "y": 2}, {"name": "c", "x": 5, "y": 6}]
bulletin = pd.DataFrame(digest)
_ = (bulletin.shape, list(bulletin.columns), bulletin["y"].sum())
print("(3, 3)")
print("['name', 'x', 'y']")
print(12)`;

const FJ23_GOOD = String.raw`import io
import json
memo = [{"id": "p", "v": 2}, {"id": "q", "v": 4}, {"id": "r", "v": 6}]
notice = "\n".join(json.dumps(row) for row in memo)
stream = io.StringIO(notice)
parsed = [json.loads(line) for line in stream]
print(len(parsed))
print([row["id"] for row in parsed])
print(sum(row["v"] for row in parsed))`;
const FJ23_BAD = String.raw`import io
import json
memo = [{"id": "p", "v": 2}, {"id": "q", "v": 4}, {"id": "r", "v": 6}]
notice = "\n".join(json.dumps(row) for row in memo)
stream = io.StringIO(notice)
parsed = [json.loads(line) for line in stream]
_ = sum(row["v"] for row in parsed)
print(3)
print(['p', 'q', 'r'])
print(12)`;

const FJ27_GOOD = String.raw`import io
import json
model = {"name": "liner", "weights": [2.0, 1.0], "bias": 0.5}
stream = io.StringIO()
json.dump(model, stream, sort_keys=True)
text = stream.getvalue()
back = json.loads(text)
print(back["name"])
print(back["weights"])
print(back["bias"])
print(sum(back["weights"]))`;
const FJ27_BAD = String.raw`import io
import json
model = {"name": "liner", "weights": [2.0, 1.0], "bias": 0.5}
stream = io.StringIO()
json.dump(model, stream, sort_keys=True)
text = stream.getvalue()
back = json.loads(text)
_ = sum(back["weights"])
print("liner")
print([2.0, 1.0])
print(0.5)
print(3.0)`;

const FJ29_GOOD = String.raw`import json
broken = '{"x": 1, "y": }'
try:
    json.loads(broken)
except json.JSONDecodeError as err:
    print(err.lineno)
    print(err.colno)
    print("could not read json")
fallback = {"x": 0, "y": 0}
print(fallback["x"])`;
const FJ29_BAD = String.raw`import json
broken = '{"x": 1, "y": }'
try:
    json.loads(broken)
except json.JSONDecodeError as err:
    _ = (err.lineno, err.colno)
    print(1)
    print(15)
    print("could not read json")
fallback = {"x": 0, "y": 0}
print(fallback["x"])`;

const FJ34_GOOD = String.raw`import io
def first_line(stream):
    return stream.readline().strip()
def count_lines(stream):
    count = 0
    while True:
        line = stream.readline()
        if not line:
            break
        count += 1
    return count
stream = io.StringIO("a\nb\nc\nd\n")
print(first_line(stream))
stream.seek(0)
print(count_lines(stream))
print(stream.tell() > 0)`;
const FJ34_BAD = String.raw`import io
def first_line(stream):
    return stream.readline().strip()
def count_lines(stream):
    line = stream.readline()
    return 4 if line else 0
stream = io.StringIO("a\nb\nc\nd\n")
print(first_line(stream))
stream.seek(0)
print(count_lines(stream))
print(stream.tell() > 0)`;

const FJ35_GOOD = String.raw`import json
records = [{"id": "a", "x": 1}, {"id": "b", "x": 2}, {"id": "c", "x": 3}]
crate = {"version": 2, "count": len(records), "rows": records}
text = json.dumps(crate, sort_keys=True)
back = json.loads(text)
print(set(back.keys()) == {"version", "count", "rows"})
print(back["count"] == len(back["rows"]))
print(all(set(row.keys()) == {"id", "x"} for row in back["rows"]))
print(sum(row["x"] for row in back["rows"]))`;
const FJ35_BAD = String.raw`import json
records = [{"id": "a", "x": 1}, {"id": "b", "x": 2}, {"id": "c", "x": 3}]
crate = {"version": 2, "count": len(records), "rows": records}
text = json.dumps(crate, sort_keys=True)
back = json.loads(text)
_ = (set(back.keys()), back["count"] == len(back["rows"]), all(set(row.keys()) == {"id", "x"} for row in back["rows"]))
print(True)
print(True)
print(True)
print(6)`;

export const SPECS = [
  {
    key: "filesjson:37",
    cases: [
      {
        call: 'print(load_records(\'[{"x": 7, "tag": "z"}, {"x": 1}]\'))',
        expect: "[{'x': 7, 'tag': 'z'}, {'x': 1}]",
        label: 'load_records on a two-row JSON text'
      },
      {
        call: 'rows = [{"x": 1, "tag": "a"}, {"x": -2, "tag": "b"}, {"x": 5, "tag": ""}, {"x": 2}]\ncleaned = clean_records(rows)\nprint([r["x"] for r in cleaned])\nprint(sorted(r["tag"] for r in cleaned))',
        expect: "[1, 2]\n['a', 'unknown']",
        label: "clean_records on 1, -2, 5 (empty tag) and 2 (no tag)"
      },
      {
        call: 'print(make_features([{"x": 2, "tag": "a"}, {"x": 7, "tag": "b"}]))',
        expect: "[4, 14]",
        label: "make_features on x = 2 and x = 7"
      },
      {
        call: "print(score_rows([3, 4, 5]))",
        expect: "12",
        label: "score_rows([3, 4, 5])"
      }
    ],
    good: [FJ37_GOOD],
    bad: [
      { name: "drops only x = -1", code: FJ37_BAD_CLEAN },
      { name: "feature is wrong for x = 7", code: FJ37_BAD_FEAT },
      { name: "score is fixed at 18", code: FJ37_BAD_SCORE }
    ]
  },
  {
    key: "filesjson:39",
    cases: [{ set: { cabinet: '[{"v": 6}, {"v": -2}, {"v": 0}, {"v": 3}]' }, label: 'cabinet with v = 6, -2, 0 and 3' }],
    good: [FJ39_GOOD],
    bad: [{ name: "keeps only v > 0 (drops 0)", code: FJ39_BAD }]
  },
  {
    key: "filesjson:40",
    cases: [
      { set: { raw: HIDDEN_YEAR_ROWS }, label: "a JSON text with a padded tag, an empty tag, a negative x and a missing tag" },
      { set: { raw: HIDDEN_ZERO_ROW }, label: "a JSON text with an x = 0 row" }
    ],
    good: [FJ40_GOOD],
    bad: [
      { name: "keeps only x > 0 (drops 0)", code: FJ40_BAD_X },
      { name: "featurizes x >= 5 as 10", code: FJ40_BAD_FEAT }
    ]
  },
  {
    key: "filesjson:1",
    cases: [
      { set: { ledger: "naïve" }, label: 'ledger = "naïve"' },
      { set: { ledger: "tea" }, label: 'ledger = "tea"' }
    ],
    good: [FJ1_GOOD],
    bad: [{ name: "decodes the shown word for any text", code: FJ1_BAD }]
  },
  {
    key: "filesjson:3",
    cases: [{ set: { folio: "naïve" }, label: 'folio = "naïve"' }],
    good: [FJ3_GOOD],
    bad: [{ name: "prints the shown counts and word", code: FJ3_BAD }]
  },
  {
    key: "filesjson:4",
    cases: [
      { set: { folder: "alpha\r\nbeta\ngamma\ndelta" }, label: "a folder with one Windows line mark and three newlines" }
    ],
    good: [FJ4_GOOD],
    bad: [{ name: "prints the shown lines and count", code: FJ4_BAD }]
  },
  {
    key: "filesjson:7",
    cases: [{ set: { csv_text: "name,qty\nfig,4\nplum,6\nkiwi,1" }, label: "a CSV with three rows" }],
    good: [FJ7_GOOD],
    bad: [{ name: "prints the shown rows and total", code: FJ7_BAD }]
  },
  {
    key: "filesjson:8",
    cases: [{ set: { csv_text: 'city,note\nLeeds,"tea, cake, jam"\nEly,plain' }, label: "a quoted note with two commas" }],
    good: [FJ8_GOOD],
    bad: [{ name: "prints the shown note, field count and split count", code: FJ8_BAD }]
  },
  {
    key: "filesjson:9",
    cases: [{ set: { csv_text: "a,b\n1,2\n,4\n3,\n5,6" }, label: "a CSV with two missing values and four rows" }],
    good: [FJ9_GOOD],
    bad: [{ name: "prints the shown missing count and sum", code: FJ9_BAD }]
  },
  {
    key: "filesjson:10",
    cases: [{ set: { csv_text: "item,price\nfig,5\nplum,2\nkiwi,1" }, label: "three item rows" }],
    good: [FJ10_GOOD],
    bad: [{ name: "prints the shown fields, items and total", code: FJ10_BAD }]
  },
  {
    key: "filesjson:13",
    cases: [{ set: { docket: '{"city":"Ely","ok":false,"count":9}' }, label: "a docket with ok false and count 9" }],
    good: [FJ13_GOOD],
    bad: [{ name: "prints the shown ok and count", code: FJ13_BAD }]
  },
  {
    key: "filesjson:14",
    cases: [{ set: { receipt: { a: 5, b: [1], ok: true } }, label: 'receipt = {"a": 5, "b": [1], "ok": true}' }],
    good: [FJ14_GOOD],
    bad: [{ name: "prints the shown JSON text", code: FJ14_BAD }]
  },
  {
    key: "filesjson:16",
    cases: [
      { call: "print(to_json({3, 1, 2}))", expect: "[1, 2, 3]", label: "to_json on a set of 3, 1 and 2" },
      { call: "print(to_json(datetime(2024, 12, 31, 23, 59)))", expect: "2024-12-31T23:59:00", label: "to_json on another datetime" },
      { call: "print(to_json(5))", expect: "5", label: "to_json on the number 5" }
    ],
    good: [FJ16_GOOD],
    bad: [
      { name: "only knows the shown set", code: FJ16_BAD_SET },
      { name: "datetime is fixed to the shown time", code: FJ16_BAD_TIME }
    ]
  },
  {
    key: "filesjson:17",
    cases: [
      { set: { register: { version: 7, rows: [{ id: "k", x: 1 }, { id: "m", x: 9 }, { id: "n", x: 4 }] } }, label: "version 7 with three rows" }
    ],
    good: [FJ17_GOOD],
    bad: [{ name: "prints the shown version, count and x", code: FJ17_BAD }]
  },
  {
    key: "filesjson:19",
    cases: [{ set: { logbook: [{ name: "x", score: 2 }, { name: "y", score: 5 }] }, label: "two rows with scores 2 and 5" }],
    good: [FJ19_GOOD],
    bad: [{ name: "prints the shown names and sum", code: FJ19_BAD }]
  },
  {
    key: "filesjson:20",
    cases: [
      { set: { journal: [{ name: "a" }, { name: "b", note: "yo" }, { name: "c" }] }, label: "the second row has a note" },
      { set: { journal: [{ name: "a", note: "ok" }, { name: "b" }, { name: "c" }] }, label: "the first row has another note" }
    ],
    good: [FJ20_GOOD],
    bad: [{ name: "prints the shown error and list", code: FJ20_BAD }]
  },
  {
    key: "filesjson:21",
    cases: [{ set: { digest: [{ name: "p", x: 2, y: 3 }, { name: "q", x: 4, y: 5 }] }, label: "two records with y = 3 and 5" }],
    good: [FJ21_GOOD],
    bad: [{ name: "prints the shown shape, columns and sum", code: FJ21_BAD }]
  },
  {
    key: "filesjson:23",
    cases: [{ set: { memo: [{ id: "a", v: 1 }, { id: "b", v: 2 }, { id: "c", v: 3 }, { id: "d", v: 4 }] }, label: "four records with v = 1, 2, 3 and 4" }],
    good: [FJ23_GOOD],
    bad: [{ name: "prints the shown count, ids and sum", code: FJ23_BAD }]
  },
  {
    key: "filesjson:27",
    cases: [{ set: { model: { name: "ridge", weights: [1.5], bias: 0.25 } }, label: "a model called ridge with one weight" }],
    good: [FJ27_GOOD],
    bad: [{ name: "prints the shown fields and sum", code: FJ27_BAD }]
  },
  {
    key: "filesjson:29",
    cases: [
      { set: { broken: '{\n  "x": 1,\n  "y": }' }, label: "a broken JSON text on line 3" },
      { set: { broken: '{"a": 1, "b": 2, "c": }' }, label: "a broken JSON text with a different column" }
    ],
    good: [FJ29_GOOD],
    bad: [{ name: "prints line 1 and column 15 for any text", code: FJ29_BAD }]
  },
  {
    key: "filesjson:34",
    cases: [
      { call: 'print(first_line(io.StringIO("  tea  \\nx\\n")))', expect: "tea", label: "first_line on a padded line" },
      { call: 'print(count_lines(io.StringIO("p\\nq\\nr\\ns\\nt\\n")))', expect: "5", label: "count_lines on five lines" },
      { call: 'print(count_lines(io.StringIO("")))', expect: "0", label: "count_lines on an empty stream" }
    ],
    good: [FJ34_GOOD],
    bad: [{ name: "count_lines returns 4 for any non-empty stream", code: FJ34_BAD }]
  },
  {
    key: "filesjson:35",
    cases: [{ set: { records: [{ id: "p", x: 5 }, { id: "q", x: 6 }] }, label: "two records with x = 5 and 6" }],
    good: [FJ35_GOOD],
    bad: [{ name: "prints the shown checks and sum", code: FJ35_BAD }]
  }

];

// Build 205 (B-061): cheat-proof specs for filesjson strict lessons.
const hardcode = (good, expected) => {
  const prints = String(expected).split("\n").map((l) => `print(${JSON.stringify(l)})`).join("\n");
  const dead = good.split("\n").map((l) => "    " + l).join("\n");
  return `${prints}\nif False:\n${dead}`;
};

const FJ2_GOOD = String.raw`import io
text = "crimson\nindigo\n"
stream = io.StringIO(text)
whole = stream.read()
print(whole.count("\n"))
stream.seek(0)
lines = []
while True:
    line = stream.readline()
    if not line:
        break
    lines.append(line.strip())
print(lines)
print(len(lines))`;

const FJ5_GOOD = String.raw`import io
first = "first\n"
second = "second\n"
third = "third\n"
stream = io.StringIO()
stream.write(first)
stream.write(second)
print(stream.getvalue().splitlines())
stream.seek(0, io.SEEK_END)
stream.write(third)
print(stream.getvalue().splitlines())
print(len(stream.getvalue().splitlines()))`;

const FJ11_GOOD = String.raw`import io
import csv
rows = [[1, 0.5], [2, 0.75]]
stream = io.StringIO()
writer = csv.writer(stream, lineterminator="\n")
writer.writerow(["id", "score"])
for row in rows:
    writer.writerow(row)
lines = stream.getvalue().splitlines()
print(lines)
print(len(lines))`;

const FJ26_GOOD = String.raw`from pathlib import PurePosixPath
path_text = "/home/data/report.csv"
path = PurePosixPath(path_text)
print(path.name)
print(path.suffix)
print(path.stem)
print(path.with_suffix(".json").name)
print(path.parent / "archive" / "old.csv")`;

const FJ31_GOOD = String.raw`import json
import io
count = 50
factor = 2
lines = [json.dumps({"i": i, "v": i * factor}) for i in range(1, count + 1)]
stream = io.StringIO("\n".join(lines))
whole = stream.read()
parsed = [json.loads(line) for line in whole.splitlines()]
print(len(parsed))
print(parsed[0]["i"], parsed[-1]["i"])
print(sum(r["v"] for r in parsed))`;

const FJ32_GOOD = String.raw`import json
import io
count = 35
size = 10
stream = io.StringIO("\n".join(json.dumps({"i": i}) for i in range(1, count + 1)))
batches = []
sizes = []
batch = []
last = 0
total = 0
while True:
    line = stream.readline()
    if not line:
        break
    batch.append(json.loads(line))
    if len(batch) == size:
        batches.append(batch)
        sizes.append(len(batch))
        last = len(batch)
        total += len(batch)
        batch = []
if batch:
    batches.append(batch)
    sizes.append(len(batch))
    last = len(batch)
    total += len(batch)
print(sizes)
print(total)
print(last)
print(sum(r["i"] for b in batches for r in b))`;

const FJ205_SPECS = [
  {
    key: "filesjson:2",
    cases: [
      { set: { text: "amber\ngreen\nblue\n" }, expect: "3\n['amber', 'green', 'blue']\n3", label: "text = three lines" },
      { set: { text: "plum\n" }, expect: "1\n['plum']\n1", label: "text = one line" }
    ],
    good: [FJ2_GOOD],
    bad: [{ name: "hardcodes the default lines", code: hardcode(FJ2_GOOD, "2\n['crimson', 'indigo']\n2") }]
  },
  {
    key: "filesjson:5",
    cases: [
      { set: { first: "red\n", second: "blue\n", third: "green\n" }, expect: "['red', 'blue']\n['red', 'blue', 'green']\n3", label: "three other lines" },
      { set: { first: "alpha\nbeta\n", second: "gamma\n", third: "delta\n" }, expect: "['alpha', 'beta', 'gamma']\n['alpha', 'beta', 'gamma', 'delta']\n4", label: "first text has two lines" }
    ],
    good: [FJ5_GOOD],
    bad: [{ name: "hardcodes the default lines", code: hardcode(FJ5_GOOD, "['first', 'second']\n['first', 'second', 'third']\n3") }]
  },
  {
    key: "filesjson:11",
    cases: [
      { set: { rows: [[3, 0.25], [4, 0.5], [5, 0.75]] }, expect: "['id,score', '3,0.25', '4,0.5', '5,0.75']\n4", label: "rows = three other rows" },
      { set: { rows: [] }, expect: "['id,score']\n1", label: "rows = no data rows" }
    ],
    good: [FJ11_GOOD],
    bad: [{ name: "hardcodes the default lines", code: hardcode(FJ11_GOOD, "['id,score', '1,0.5', '2,0.75']\n3") }]
  },
  {
    key: "filesjson:26",
    cases: [
      { set: { path_text: "/srv/logs/daily.log" }, expect: "daily.log\n.log\ndaily\ndaily.json\n/srv/logs/archive/old.csv", label: "path_text = /srv/logs/daily.log" },
      { set: { path_text: "/data/a.b.csv" }, expect: "a.b.csv\n.csv\na.b\na.b.json\n/data/archive/old.csv", label: "path_text = /data/a.b.csv" }
    ],
    good: [FJ26_GOOD],
    bad: [{ name: "hardcodes the default path", code: hardcode(FJ26_GOOD, "report.csv\n.csv\nreport\nreport.json\n/home/data/archive/old.csv") }]
  },
  {
    key: "filesjson:31",
    cases: [
      { set: { count: 5, factor: 3 }, expect: "5\n1 5\n45", label: "count = 5 and factor = 3" },
      { set: { count: 3, factor: 4 }, expect: "3\n1 3\n24", label: "count = 3 and factor = 4" }
    ],
    good: [FJ31_GOOD],
    bad: [{ name: "hardcodes the default record count and sum", code: hardcode(FJ31_GOOD, "50\n1 50\n2550") }]
  },
  {
    key: "filesjson:32",
    cases: [
      { set: { count: 12, size: 5 }, expect: "[5, 5, 2]\n12\n2\n78", label: "count = 12 and size = 5" },
      { set: { count: 7, size: 10 }, expect: "[7]\n7\n7\n28", label: "count = 7 and size = 10" }
    ],
    good: [FJ32_GOOD],
    bad: [{ name: "hardcodes the default batches and sum", code: hardcode(FJ32_GOOD, "[10, 10, 10, 5]\n35\n5\n630") }]
  }
];

for (const spec of FJ205_SPECS) SPECS.push(spec);

