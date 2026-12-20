// Build 205 (B-061): hidden cases and cheat models for regextext.
const fixedBad = (good, expected) =>
  `if False:\n${good
    .split("\n")
    .map((l) => "    " + l)
    .join("\n")}\n${expected
    .split("\n")
    .map((l) => `print(${JSON.stringify(l)})`)
    .join("\n")}`;

const S = (id, cases, good, expected, cheat = []) => ({
  key: `regextext:${id}`,
  cases,
  good: Array.isArray(good) ? good : [good],
  bad: [{ name: "prints the shown output for any input", code: fixedBad(Array.isArray(good) ? good[0] : good, expected) }],
  ...(cheat.length ? { cheat } : {})
});

const G1 = String.raw`import re
sentence = "Rain falls. Rain stops."
pattern = "Rain"
match = re.search(pattern, sentence)
print("pattern:", pattern)
print("found:", match.group())
print("span:", match.span())
print("count:", len(re.findall(pattern, sentence)))`;
const E1 = String.raw`pattern: rain
found: rain
span: (0, 4)
count: 2`;

const G2 = String.raw`import re
sentence = "parcel 21 on shelf 4, parcel 22 on shelf 9"
pattern = r"parcel \d+"
match = re.search(pattern, sentence)
print("found:", match.group())
print("span:", match.span())
missing = re.search(pattern, "no parcels")
print("missing:", missing)`;
const E2 = String.raw`found: parcel 21
span: (0, 9)
missing: none`;

const G3 = String.raw`import re
values = ["xy-045", "pre xy-045", "xy-0459"]
for value in values:
    starts = bool(re.match(r"xy-\d{3}", value))
    whole = bool(re.fullmatch(r"xy-\d{3}", value))
    print(value, "match:", starts, "fullmatch:", whole)`;
const E3 = String.raw`xy-045 match: true fullmatch: true
pre xy-045 match: false fullmatch: false
xy-0459 match: true fullmatch: false`;

const G4 = String.raw`import re
text = "price 4.25, code 4x25, file b.csv"
print("dot:", re.findall(r"4.25", text))
print("escaped:", re.findall(r"4\.25", text))
print("file pattern:", re.escape("b.csv"))
print("file matches:", re.findall(re.escape("b.csv"), text))`;
const E4 = String.raw`dot: ['4.25', '4x25']
escaped: ['4.25']
file pattern: b\.csv
file matches: ['b.csv']`;

const G5 = String.raw`import re
phrase = "X5 y7 Z2 w9"
digits = re.findall(r"\d", phrase)
letters = re.findall(r"[A-Za-z]", phrase)
lower = re.findall(r"[a-z]", phrase)
pairs = re.findall(r"[A-Za-z]\d", phrase)
print("digits:", digits)
print("letters:", letters)
print("lower:", lower)
print("pairs:", pairs)
print("counts:", len(digits), len(lower))`;
const E5 = String.raw`digits: ['5', '7', '2', '9']
letters: ['x', 'y', 'z', 'w']
lower: ['y', 'w']
pairs: ['x5', 'y7', 'z2', 'w9']
counts: 4 2`;

const G7 = String.raw`import re
lines = ["kk-34", "pre kk-34", "kk-34end", "kk-345"]
for line in lines:
    ok = bool(re.search(r"^[a-z]{2}-\d{2}$", line))
    print(line, ok)`;
const E7 = String.raw`kk-34 true
pre kk-34 false
kk-34end false
kk-345 false`;

const G8 = String.raw`import re
paragraph = "3, 45, 678, 9101, 11223"
runs = re.findall(r"\d+", paragraph)
sized = re.findall(r"\b\d{2,4}\b", paragraph)
print("runs:", runs)
print("two to four:", sized)
print("counts:", len(runs), len(sized))`;
const E8 = String.raw`runs: ['3', '45', '678', '9101', '11223']
two to four: ['45', '678', '9101']
counts: 5 3`;

const G9 = String.raw`import re
caption = "log 2025-08-17"
match = re.search(r"(\d{4})-(\d{2})-(\d{2})", caption)
print("groups:", match.groups())
print("year:", match.group(1))
print("month:", match.group(2))
print("day:", match.group(3))
print("slash:", "/".join(match.groups()))`;
const E9 = String.raw`groups: ('2025', '08', '17')
year: 2025
month: 08
day: 17
slash: 2025/08/17`;

const G10 = String.raw`import re
pattern = r"(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})"
log = "event 2027-02-14"
match = re.search(pattern, log)
parts = match.groupdict()
print("parts:", parts)
print("year:", parts["year"])
print("month:", parts["month"])
print("day:", parts["day"])`;
const E10 = String.raw`parts: {'year': '2027', 'month': '02', 'day': '14'}
year: 2027
month: 02
day: 14`;

const G11 = String.raw`import re
headline = "tag: oak, tag: pine, tag: ash"
pattern = r"tag: (\w+)"
print("findall:", re.findall(pattern, headline))
for index, match in enumerate(re.finditer(pattern, headline), 1):
    print("match", index, "value:", match.group(1), "span:", match.span())`;
const E11 = String.raw`findall: ['oak', 'pine', 'ash']
match 1 value: oak span: (0, 8)
match 2 value: pine span: (10, 19)
match 3 value: ash span: (21, 29)`;

const G14 = String.raw`import re
snippet = "code7 code8 code9"
changed, replaced = re.subn(r"code\d", "code", snippet)
same, missing = re.subn(r"xxx", "code", snippet)
print("changed:", changed)
print("replaced:", replaced)
print("missing count:", missing)
print("unchanged:", same)`;
const E14 = String.raw`changed: code code code
replaced: 3
missing count: 0
unchanged: code7 code8 code9`;

const G15 = String.raw`import re
excerpt = "{a} first {b} second {c}"
greedy = re.findall(r"\{.*\}", excerpt)
short = re.findall(r"\{.*?\}", excerpt)
print("greedy:", greedy)
print("non-greedy:", short)
print("counts:", len(greedy), len(short))`;
const E15 = String.raw`greedy: ['{a} first {b} second {c}']
non-greedy: ['{a}', '{b}', '{c}']
counts: 1 3`;

const G16 = String.raw`import re
quotation = "4 kg, 9 lb, 15 kg, 2 lb"
kg = re.findall(r"\d+(?= kg)", quotation)
lb = re.findall(r"\d+(?= lb)", quotation)
not_kg = re.findall(r"\b\d+\b(?! kg)", quotation)
print("kg:", kg)
print("lb:", lb)
print("not kg:", not_kg)
print("counts:", len(kg), len(lb), len(not_kg))`;
const E16 = String.raw`kg: ['4', '15']
lb: ['9', '2']
not kg: ['9', '2']
counts: 2 2 2`;

const G17 = String.raw`import re
refrain = "start 2024-11-05, end 2025-01-30, typo 2024-3-7"
pattern = r"(?P<year>\d{4})-(?P<month>\d{2})-(?P<day>\d{2})"
dates = []
years = []
for match in re.finditer(pattern, refrain):
    parts = match.groupdict()
    dates.append(parts["year"] + "-" + parts["month"] + "-" + parts["day"])
    years.append(parts["year"])
print("dates:", dates)
print("count:", len(dates))
print("years:", years)`;
const E17 = String.raw`dates: ['2024-11-05', '2025-01-30']
count: 2
years: ['2024', '2025']`;

const G19 = String.raw`import re
pattern = r"\b(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?\b"
stanza = "meet 09:05, lunch 12:40, log 07:15:30, bad 24:01"
found = re.findall(pattern, stanza)
print("times:", found)
print("count:", len(found))
print("good:", bool(re.fullmatch(pattern, "23:59")))
print("bad:", bool(re.fullmatch(pattern, "24:00")))`;
const E19 = String.raw`times: ['09:05', '12:40', '07:15:30']
count: 3
good: true
bad: false`;

const G20 = String.raw`import re
pattern = r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"
chorus = "contacts: mia@example.com, Zoe@School.Org, bad@@y, help@shop.test."
found = re.findall(pattern, chorus)
lowered = [email.lower() for email in found]
clean = sorted(set(lowered))
print("raw:", found)
print("clean:", clean)
print("count:", len(clean))`;
const E20 = String.raw`raw: ['mia@example.com', 'zoe@school.org', 'help@shop.test']
clean: ['help@shop.test', 'mia@example.com', 'zoe@school.org']
count: 3`;

const G21 = String.raw`import re
pattern = r"\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}"
letter = "call 555.020.4000 or (555) 020-4001; short 555-020"
found = re.findall(pattern, letter)
digits = [re.sub(r"\D", "", item) for item in found]
print("found:", found)
print("digits:", digits)
print("count:", len(found))`;
const E21 = String.raw`found: ['555.020.4000', '(555) 020-4001']
digits: ['5550204000', '5550204001']
count: 2`;

const G22 = String.raw`import re
pattern = r"\b[a-z]{1,2}\d[a-z\d]?\s?\d[a-z]{2}\b"
postcard = "sites: se1 7pb, b2 4ad, w1a 0ax, not 99999"
found = re.findall(pattern, postcard, re.IGNORECASE)
clean = [re.sub(r"\s+", "", item).upper() for item in found]
print("found:", found)
print("clean:", clean)
print("count:", len(clean))`;
const E22 = String.raw`found: ['se1 7pb', 'b2 4ad', 'w1a 0ax']
clean: ['se17pb', 'b24ad', 'w1a0ax']
count: 3`;

const G23 = String.raw`import re
pattern = r"\$\d+(?:\.\d{2})?"
telegram = "basket: $9.50 + $4 + $2.25"
found = re.findall(pattern, telegram)
memo = [float(item.replace("$", "")) for item in found]
total = round(sum(memo), 2)
print("found:", found)
print("values:", memo)
print("total:", total)
print("formatted:", "$" + format(total, ".2f"))`;
const E23 = String.raw`found: ['$9.50', '$4', '$2.25']
values: [9.5, 4.0, 2.25]
total: 15.75
formatted: $15.75`;

const G25 = String.raw`import re
dispatch = "topics: #DataClean, #python, #DataClean, #99, #_x"
found = [tag.lower() for tag in re.findall(r"#[A-Za-z]\w*", dispatch)]
unique = sorted(set(found))
print("found:", found)
print("unique:", unique)
print("count:", len(found))`;
const E25 = String.raw`found: ['#dataclean', '#python', '#dataclean']
unique: ['#dataclean', '#python']
count: 3`;

const G26 = String.raw`import re
column = "see http://a.example.com/home, and https://b.example.org/list; done"
raw = re.findall(r"https?://[^\s]+", column)
clean = [url.rstrip(".,);") for url in raw]
domains = [re.match(r"https?://([^/]+)", url).group(1) for url in clean]
print("raw:", raw)
print("clean:", clean)
print("domains:", domains)
print("count:", len(clean))`;
const E26 = String.raw`raw: ['http://a.example.com/home,', 'https://b.example.org/list;']
clean: ['http://a.example.com/home', 'https://b.example.org/list']
domains: ['a.example.com', 'b.example.org']
count: 2`;

const G27 = String.raw`import re
article = "north,east; south : west  up"
tokens = [part for part in re.split(r"\s*[,;:]\s*|\s+", article.strip()) if part]
print("tokens:", tokens)
print("count:", len(tokens))
print("sorted:", sorted(tokens))`;
const E27 = String.raw`tokens: ['north', 'east', 'south', 'west', 'up']
count: 5
sorted: ['east', 'north', 'south', 'up', 'west']`;

const G29 = String.raw`import re
essay = ["book: atlas; pages: 320", "book: novel; pages: 180", "book: torn; pages: none"]
pattern = r"book:\s*(?P<book>\w+);\s*pages:\s*(?P<pages>\d+)"
records = []
rejected = []
for line in essay:
    match = re.search(pattern, line)
    if match is None:
        rejected.append(line)
        continue
    parts = match.groupdict()
    records.append({"book": parts["book"].lower(), "pages": int(parts["pages"])})
total = sum(row["pages"] for row in records)
print("records:", records)
print("rejected:", rejected)
print("total pages:", total)`;
const E29 = String.raw`records: [{'book': 'atlas', 'pages': 320}, {'book': 'novel', 'pages': 180}]
rejected: ['book: torn; pages: none']
total pages: 500`;

const G31 = String.raw`from collections import Counter
import re
fable = "x1 x2 y1 x1 y2 x1"
tokens = re.findall(r"[a-z]\d", fable)
tale = Counter(tokens)
print("tokens:", tokens)
print("counts:", sorted(tale.items()))
print("total:", len(tokens))
print("x1:", tale["x1"])`;
const E31 = String.raw`tokens: ['x1', 'x2', 'y1', 'x1', 'y2', 'x1']
counts: [('x1', 3), ('x2', 1), ('y1', 1), ('y2', 1)]
total: 6
x1: 3`;

const G32 = String.raw`import re
def valid_date(value):
    match = re.fullmatch(r"(\d{4})-(\d{2})-(\d{2})", value)
    if match is None:
        return False
    year, month, day = map(int, match.groups())
    return 1 <= month <= 12 and 1 <= day <= 31

def valid_email(value):
    return re.fullmatch(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", value) is not None

def valid_price(value):
    return re.fullmatch(r"\d+\.\d{2}", value) is not None

poem = ["2025-06-01, mia@example.com, 14.00", "2025-15-02, leo@example.com, 6.00", "2025-06-03, bad-email, 9.00", "2025-06-04, ivy@example.org, 5.5"]
kept = []
rejected = []
for index, line in enumerate(poem, 1):
    parts = [part.strip() for part in line.split(",")]
    if len(parts) != 3:
        rejected.append((index, "wrong field count"))
        continue
    date, email, price = parts
    if not valid_date(date):
        rejected.append((index, "bad date"))
        continue
    if not valid_email(email):
        rejected.append((index, "bad email"))
        continue
    if not valid_price(price):
        rejected.append((index, "bad price"))
        continue
    kept.append({"date": date, "email": email.lower(), "price": float(price)})
print("kept:", kept)
print("rejected:", rejected)
print("counts:", len(kept), len(rejected))`;
const E32 = String.raw`kept: [{'date': '2025-06-01', 'email': 'mia@example.com', 'price': 14.0}]
rejected: [(2, 'bad date'), (3, 'bad email'), (4, 'bad price')]
counts: 1 3`;

const G33 = String.raw`import csv
import io
import re
csv_text = """order_id,email,order_date,price
c-301, Mia@Example.com ,2025-07-01,15.00
c-302,leo@example.com,2025-07-02,bad
c-303,ivy@example.org,2025-07-03,3.5
c-304,bad-email,2025-07-04,6.00
c-305,max@example.net,2025-07-05,4.25"""
def valid_date(value):
    match = re.fullmatch(r"(\d{4})-(\d{2})-(\d{2})", value)
    if match is None:
        return False
    year, month, day = map(int, match.groups())
    return 1 <= month <= 12 and 1 <= day <= 31
rows = list(csv.reader(io.StringIO(csv_text)))
header = rows[0]
kept = []
rejected = []
for index, row in enumerate(rows[1:], 1):
    fields = [field.strip() for field in row]
    if len(fields) != len(header):
        rejected.append((index, "wrong field count"))
        continue
    order_id, email, order_date, price = fields
    if not re.fullmatch(r"c-\d{3}", order_id):
        rejected.append((index, "bad id"))
        continue
    if not re.fullmatch(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", email):
        rejected.append((index, "bad email"))
        continue
    if not valid_date(order_date):
        rejected.append((index, "bad date"))
        continue
    if not re.fullmatch(r"\d+\.\d{2}", price):
        rejected.append((index, "bad price"))
        continue
    kept.append({"order_id": order_id, "email": email.lower(), "order_date": order_date, "price": float(price)})
print("kept:", kept)
print("rejected:", rejected)
print("counts:", len(kept), len(rejected))
print("total:", round(sum(row["price"] for row in kept), 2))`;
const E33 = String.raw`kept: [{'order_id': 'c-301', 'email': 'mia@example.com', 'order_date': '2025-07-01', 'price': 15.0}, {'order_id': 'c-305', 'email': 'max@example.net', 'order_date': '2025-07-05', 'price': 4.25}]
rejected: [(2, 'bad price'), (3, 'bad price'), (4, 'bad email')]
counts: 2 3
total: 19.25`;

const G34 = String.raw`import re
price_re = re.compile(r"\$\d+\.\d{2}")
code_re = re.compile(r"[a-z]{2}\d{3}")
lyric = "total $5.50, code xy789, $9.00"
print("price pattern:", price_re.pattern)
print("prices:", price_re.findall(lyric))
print("code ok:", bool(code_re.fullmatch("xy789")))
print("code short:", bool(code_re.fullmatch("xy78")))
print("codes:", code_re.findall("xy789 zw456"))`;
const E34 = String.raw`price pattern: \$\d+\.\d{2}
prices: ['$5.50', '$9.00']
code ok: true
code short: false
codes: ['xy789', 'zw456']`;

const G35 = String.raw`import re
pattern = r"state:\s*(ready|hold)"
script = "state: READY, state: hold, state: ready"
plain = re.findall(pattern, script)
flexible = re.findall(pattern, script, re.IGNORECASE)
clean = [item.lower() for item in flexible]
print("plain:", plain)
print("ignore case:", flexible)
print("clean:", clean)
print("count:", len(clean))`;
const E35 = String.raw`plain: ['hold', 'ready']
ignore case: ['ready', 'hold', 'ready']
clean: ['ready', 'hold', 'ready']
count: 3`;

const G36 = String.raw`from collections import Counter
import csv
import io
import re
csv_text = """id,email,order_date,spend,status
2001, Mia@Example.com ,2025-08-01,15.00,Paid
2002,leo@example.com,2025-08-02,7.50,paid
2003,oops,2025-08-03,5.00,paid
2004,ivy@example.org,2025-08-04,4.5,Paid
2005,max@example.net,bad-date,6.25,paid
2006,nina@example.com,2025-08-06,8.00,Hold
2002,Leo@Example.Com,2025-08-07,9.50,paid
2007,ora@example.org,2025-08-08,3.75,Due"""
id_re = re.compile(r"\d{4}")
email_re = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", re.IGNORECASE)
date_re = re.compile(r"(\d{4})-(\d{2})-(\d{2})")
spend_re = re.compile(r"\d+\.\d{2}")
status_re = re.compile(r"(paid|due)", re.IGNORECASE)
rows = list(csv.reader(io.StringIO(csv_text)))
reasons = []
kept_rows = {}
skipped = 0
for row in rows[1:]:
    fields = [field.strip() for field in row]
    if len(fields) != 5:
        reasons.append("wrong field count")
        skipped += 1
        continue
    row_id, email, date, spend, status = fields
    if id_re.fullmatch(row_id) is None:
        reasons.append("bad id")
        skipped += 1
        continue
    if email_re.fullmatch(email) is None:
        reasons.append("bad email")
        skipped += 1
        continue
    match = date_re.fullmatch(date)
    if match is None or not (1 <= int(match.group(2)) <= 12 and 1 <= int(match.group(3)) <= 31):
        reasons.append("bad date")
        skipped += 1
        continue
    if spend_re.fullmatch(spend) is None:
        reasons.append("bad spend")
        skipped += 1
        continue
    if status_re.fullmatch(status) is None:
        reasons.append("bad status")
        skipped += 1
        continue
    record = {"id": int(row_id), "email": email.lower(), "date": date, "spend": float(spend), "status": status.lower()}
    old = kept_rows.get(record["id"])
    if old is not None:
        skipped += 1
        reasons.append("duplicate older")
        if record["date"] > old["date"]:
            kept_rows[record["id"]] = record
    else:
        kept_rows[record["id"]] = record
print("kept:", len(kept_rows), "skipped:", skipped)
print("reasons:", sorted(Counter(reasons).items()))
for record in kept_rows.values():
    print("row:", record)
totals = {}
for record in kept_rows.values():
    bucket = totals.setdefault(record["status"], [0, 0.0])
    bucket[0] += 1
    bucket[1] += record["spend"]
print("totals:", sorted(totals.items()))
print("what you built: a compiled cleanup report that reads fixed csv text, checks each field with patterns, keeps good rows and lists rejected reasons.")`;
const E36 = String.raw`kept: 3 skipped: 5
reasons: [('bad date', 1), ('bad email', 1), ('bad spend', 1), ('bad status', 1), ('duplicate older', 1)]
row: {'id': 2001, 'email': 'mia@example.com', 'date': '2025-08-01', 'spend': 15.0, 'status': 'paid'}
row: {'id': 2002, 'email': 'leo@example.com', 'date': '2025-08-07', 'spend': 9.5, 'status': 'paid'}
row: {'id': 2007, 'email': 'ora@example.org', 'date': '2025-08-08', 'spend': 3.75, 'status': 'due'}
totals: [('due', [1, 3.75]), ('paid', [2, 24.5])]
what you built: a compiled cleanup report that reads fixed csv text, checks each field with patterns, keeps good rows and lists rejected reasons.`;

const G37 = String.raw`import re
notice = "todo one\nskip\ntodo two"
plain = re.findall(r"^todo.*$", notice)
multi = re.findall(r"^todo.*$", notice, re.MULTILINE)
print("plain:", plain)
print("multiline:", multi)
print("count:", len(multi))`;
const E37 = String.raw`plain: []
multiline: ['todo one', 'todo two']
count: 2`;

const G38 = String.raw`name = "report_2025_10.csv"
print("ends csv:", name.endswith(".csv"))
print("starts report:", name.startswith("report"))
print("underscores:", name.count("_"))
print("parts:", name.split("_"))
print("renamed:", name.replace(".csv", ".txt"))`;
const E38 = String.raw`ends csv: true
starts report: true
underscores: 2
parts: ['report', '2025', '10.csv']
renamed: report_2025_10.txt`;

const G39 = String.raw`import csv
import io
import json
json_text = '{"id": 9, "tags": ["green", "gold"]}'
record = json.loads(json_text)
csv_text = "item,qty\npen,4\nink,5"
note = list(csv.DictReader(io.StringIO(csv_text)))
total = sum(int(row["qty"]) for row in note)
print("id:", record["id"], "tags:", record["tags"], "tag count:", len(record["tags"]))
print("rows:", note)
print("total qty:", total)`;
const E39 = String.raw`id: 9 tags: ['green', 'gold'] tag count: 2
rows: [{'item': 'pen', 'qty': '4'}, {'item': 'ink', 'qty': '5'}]
total qty: 9`;

const G40 = String.raw`from collections import Counter
import csv
import io
import re
raw_text = """order_id,email,order_date,price,tags,status,note
B-201, Mia@Example.com ,2025-09-01,$13.50,#FreshData #deal,Paid,"ok, then paid"
B-202,leo@example.com,2025-15-02,$9.00,#data,paid,bad month
B-203,ivy@example.org,2025-09-03,$6.25,#deal,Paid,ok
B-204,bad-email,2025-09-04,$8.00,#data,Due,bad email
B-205,max@example.net,2025-09-05,$7.5,#data,paid,bad price
B-206,nina@example.com,2025-09-06,$10.00,#NewTag #data,Hold,bad status
B-207,ora@example.org,2025-09-07,$4.50,#data #deal,paid,ok"""
id_re = re.compile(r"[a-z]-\d{3}", re.IGNORECASE)
email_re = re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+")
date_re = re.compile(r"(\d{4})-(\d{2})-(\d{2})")
price_re = re.compile(r"\$(?P<amount>\d+\.\d{2})")
status_re = re.compile(r"(paid|due)", re.IGNORECASE)
tag_re = re.compile(r"#[A-Za-z]\w*")
rows = list(csv.reader(io.StringIO(raw_text)))
header = rows[0]
kept = []
rejected = []
for index, row in enumerate(rows[1:], 2):
    fields = [field.strip() for field in row]
    if len(fields) != len(header):
        rejected.append((index, "wrong field count"))
        continue
    order_id, email, order_date, price, tags, status, note = fields
    if id_re.fullmatch(order_id) is None:
        rejected.append((index, "bad id"))
        continue
    if email_re.fullmatch(email) is None:
        rejected.append((index, "bad email"))
        continue
    match = date_re.fullmatch(order_date)
    if match is None or not (1 <= int(match.group(2)) <= 12 and 1 <= int(match.group(3)) <= 31):
        rejected.append((index, "bad date"))
        continue
    price_match = price_re.fullmatch(price)
    if price_match is None:
        rejected.append((index, "bad price"))
        continue
    if status_re.fullmatch(status) is None:
        rejected.append((index, "bad status"))
        continue
    clean_note = re.sub(r"\s+", " ", note).strip()
    clean_tags = sorted(tag.lower() for tag in tag_re.findall(tags))
    kept.append({
        "order_id": order_id.lower(),
        "email": email.lower(),
        "order_date": order_date,
        "price": float(price_match.group("amount")),
        "status": status.lower(),
        "tags": clean_tags,
        "note": clean_note,
    })
tag_counts = Counter(tag for row in kept for tag in row["tags"])
total_spend = sum(row["price"] for row in kept)
print("kept:", len(kept), "rejected:", len(rejected))
print("reasons:", sorted(Counter(reason for _, reason in rejected).items()))
print("kept rows:", kept)
print("tag counts:", sorted(tag_counts.items()))
print("total spend: $" + format(total_spend, ".2f"))
print("what you built: a text cleanup report that reads fixed csv text, checks fields with compiled patterns, extracts tags, counts kept and rejected rows, and prints the final total.")`;
const E40 = String.raw`kept: 3 rejected: 4
reasons: [('bad date', 1), ('bad email', 1), ('bad price', 1), ('bad status', 1)]
kept rows: [{'order_id': 'b-201', 'email': 'mia@example.com', 'order_date': '2025-09-01', 'price': 13.5, 'status': 'paid', 'tags': ['#deal', '#freshdata'], 'note': 'ok, then paid'}, {'order_id': 'b-203', 'email': 'ivy@example.org', 'order_date': '2025-09-03', 'price': 6.25, 'status': 'paid', 'tags': ['#deal'], 'note': 'ok'}, {'order_id': 'b-207', 'email': 'ora@example.org', 'order_date': '2025-09-07', 'price': 4.5, 'status': 'paid', 'tags': ['#data', '#deal'], 'note': 'ok'}]
tag counts: [('#data', 1), ('#deal', 3), ('#freshdata', 1)]
total spend: $24.25
what you built: a text cleanup report that reads fixed csv text, checks fields with compiled patterns, extracts tags, counts kept and rejected rows, and prints the final total.`;

export const SPECS = [
  S(1, [{ set: { sentence: "Snow falls. Rain stops. Rain starts." }, label: 'sentence = "Snow falls. Rain stops. Rain starts."' }], G1, E1),
  S(2, [{ set: { sentence: "parcel 77 on shelf 2" }, label: 'sentence = "parcel 77 on shelf 2"' }], G2, E2),
  S(3, [{ set: { values: ["xy-123", "pre xy-123", "xy-1234", "xy-12"] }, label: "other xy values" }], G3, E3),
  S(4, [{ set: { text: "price 5.30, code 5x30, file c.csv" }, label: 'text = "price 5.30, code 5x30, file c.csv"' }], G4, E4),
  S(5, [{ set: { phrase: "A3 b4 Z7 c8" }, label: 'phrase = "A3 b4 Z7 c8"' }], G5, E5),
  S(7, [{ set: { lines: ["ab-12", "x ab-12", "ab-12x", "ab-123"] }, label: "other kk lines" }], G7, E7),
  S(8, [{ set: { paragraph: "7, 12, 345, 6789, 12345" }, label: 'paragraph = "7, 12, 345, 6789, 12345"' }], G8, E8),
  S(9, [{ set: { caption: "log 2031-12-09" }, label: 'caption = "log 2031-12-09"' }], G9, E9),
  S(10, [{ set: { log: "event 2031-11-09" }, label: 'log = "event 2031-11-09"' }], G10, E10),
  S(11, [{ set: { headline: "tag: elm, tag: yew" }, label: 'headline = "tag: elm, tag: yew"' }], G11, E11),
  S(14, [{ set: { snippet: "code1 code2" }, label: 'snippet = "code1 code2"' }], G14, E14),
  S(15, [{ set: { excerpt: "{x} one {y} two {z}" }, label: 'excerpt = "{x} one {y} two {z}"' }], G15, E15),
  S(16, [{ set: { quotation: "7 kg, 3 lb, 11 kg" }, label: 'quotation = "7 kg, 3 lb, 11 kg"' }], G16, E16),
  S(17, [{ set: { refrain: "start 2030-01-02, typo 2030-3-4" }, label: "other dates in refrain" }], G17, E17),
  S(19, [{ set: { stanza: "meet 08:15, bad 25:00" }, label: 'stanza = "meet 08:15, bad 25:00"' }], G19, E19),
  S(20, [{ set: { chorus: "contacts: Amy@Example.com, amy@example.com, bad@@y, support@shop.test." }, label: "other emails in chorus" }], G20, E20),
  S(21, [{ set: { letter: "call 555-123-4567 or (555) 765-4321" }, label: "other phone numbers" }], G21, E21),
  S(22, [{ set: { postcard: "sites: ec1a 1bb, m1 1ae" }, label: 'postcard = "sites: ec1a 1bb, m1 1ae"' }], G22, E22),
  S(23, [{ set: { telegram: "basket: $5 + $1.25" }, label: 'telegram = "basket: $5 + $1.25"' }], G23, E23),
  S(25, [{ set: { dispatch: "topics: #AI, #ML, #ai, #9" }, label: 'dispatch = "topics: #AI, #ML, #ai, #9"' }], G25, E25),
  S(26, [{ set: { column: "see https://c.example.net/a. and http://d.example.io/b)" }, label: "other urls in column" }], G26, E26),
  S(27, [{ set: { article: "red, green; blue : yellow  pink" }, label: 'article = "red, green; blue : yellow  pink"' }], G27, E27),
  S(29, [{ set: { essay: ["book: zine; pages: 12", "book: note; pages: xx", "book: map; pages: 8"] }, label: "other essay lines" }], G29, E29),
  S(31, [{ set: { fable: "y2 x1 z3 x1 y2" }, label: 'fable = "y2 x1 z3 x1 y2"' }], G31, E31),
  S(
    32,
    [
      {
        set: {
          poem: [
            "2026-01-05, ORA@Example.org, 8.00",
            "2026-02-30, bad-email, 7.5",
            "2026-05-09, leo@example.com, 4.25",
            "too,short"
          ]
        },
        label: "other poem rows"
      }
    ],
    G32,
    E32
  ),
  S(
    33,
    [
      {
        set: {
          csv_text:
            "order_id,email,order_date,price\nc-401,Ada@Example.com,2025-06-01,10.00\nc-402,bad-email,2025-06-02,5.00\nc-403,leo@example.org,2025-13-01,2.00\nc-404,max@example.net,2025-06-04,1.5"
        },
        label: "other csv_text rows"
      }
    ],
    G33,
    E33
  ),
  S(34, [{ set: { lyric: "total $12.25, code ab123, $8.50" }, label: 'lyric = "total $12.25, code ab123, $8.50"' }], G34, E34),
  S(35, [{ set: { script: "state: HOLD, state: ready" }, label: 'script = "state: HOLD, state: ready"' }], G35, E35),
  S(
    36,
    [
      {
        set: {
          csv_text:
            "id,email,order_date,spend,status\n3001,Ada@Example.com,2026-01-02,12.50,Paid\n3001,ada@example.com,2026-01-05,9.00,paid\n3002,leo@example.org,2026-02-03,4.5,paid\n3003,ora@example.org,2026-03-04,6.25,Due\n3004,ivy@example.org,2026-03-05,7.00,Hold"
        },
        label: "other csv_text rows"
      }
    ],
    G36,
    E36
  ),
  S(37, [{ set: { notice: "todo alpha\ntodo beta\nskip" }, label: 'notice = "todo alpha\\ntodo beta\\nskip"' }], G37, E37),
  S(38, [{ set: { name: "data_2026_01.csv" }, label: 'name = "data_2026_01.csv"' }], G38, E38),
  S(
    39,
    [
      { set: { json_text: '{"id": 4, "tags": ["red"]}' }, label: 'json_text with id 4 and one tag' },
      { set: { csv_text: "item,qty\ncup,2\nplate,6" }, label: 'csv_text with cup 2 and plate 6' }
    ],
    G39,
    E39
  ),
  S(
    40,
    [
      {
        set: {
          raw_text:
            "order_id,email,order_date,price,tags,status,note\nC-301, Ada@Example.com ,2026-02-01,$10.00,#New #deal,Paid,ok\nC-302,bad-email,2026-02-02,$5.00,#data,paid,bad email\nC-303,leo@example.org,2026-13-01,$3.00,#data,paid,bad date\nC-304,ora@example.org,2026-02-04,$2.5,#data,paid,bad price\nC-305,ivy@example.org,2026-02-05,$4.50,#Deal #New,paid,ok"
        },
        label: "other raw_text rows"
      }
    ],
    G40,
    E40
  )
];
