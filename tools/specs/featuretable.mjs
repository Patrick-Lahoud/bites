// Build 204 logic specs: unit featuretable.
export const SPECS = [
  {
    key: "featuretable:5",
    cases: [
      { set: { cities: ["leeds", "york"] }, label: "cities = leeds and york" },
      { set: { cities: ["hull", "york", "leeds", "durham"] }, label: "cities with four values" }
    ],
    good: [
      'cities = ["leeds", "york", "hull"]\nrows = [{"city": "leeds", "orders": 4}, {"city": "york", "orders": 9}, {"city": "hull", "orders": 6}]\nencoded = []\nfor r in rows:\n    row = {"orders": r["orders"]}\n    for city in cities:\n        row["city_" + city] = 1 if r["city"] == city else 0\n    encoded.append(row)\nprint(encoded[0])\nprint(encoded[1])\nprint("one column per value:", all(len([k for k in row if k.startswith("city_")]) == len(cities) for row in encoded))'
    ],
    bad: [
      {
        name: "prints the shown rows for any cities",
        code: 'cities = ["leeds", "york", "hull"]\nrows = [{"city": "leeds", "orders": 4}, {"city": "york", "orders": 9}, {"city": "hull", "orders": 6}]\nfor city in cities:\n    pass\nflags = [{"city_" + city: (1 if r["city"] == city else 0) for city in cities} for r in rows]\nprint("{\'orders\': 4, \'city_leeds\': 1, \'city_york\': 0, \'city_hull\': 0}")\nprint("{\'orders\': 9, \'city_leeds\': 0, \'city_york\': 1, \'city_hull\': 0}")\nprint("one column per value: true")'
      }
    ]
  }
  ,
  {
    key: "featuretable:1",
    cases: [
      { set: { ledger: [{"city_flag": 1, "orders": 4, "bought": 1}, {"city_flag": 0, "orders": 6, "bought": 0}] }, label: "ledger with two rows" }
    ],
    good: [
      `ledger = [
    {"city_flag": 1, "orders": 4, "bought": 1},
    {"city_flag": 0, "orders": 6, "bought": 0},
    {"city_flag": 1, "orders": 9, "bought": 1},
    {"city_flag": 0, "orders": 3, "bought": 0},
    {"city_flag": 1, "orders": 7, "bought": 1},
]
print("rows:", len(ledger))
print("columns:", list(ledger[0].keys()))
print("label last:", list(ledger[0].keys())[-1])`
    ],
    bad: [
      {
        name: "prints five rows for any ledger",
        code: `ledger = [{"city_flag": 1, "orders": 4, "bought": 1}]
n = len(ledger)
cols = list(ledger[0].keys())
print("rows: 5")
print("columns:", cols)
print("label last:", cols[-1])`
      }
    ]
  },
  {
    key: "featuretable:2",
    cases: [
      { set: { rows: [{"date": "2026-05-04", "city": "Bristol", "orders": 9.5, "spend": "18.5", "label": 1}] }, label: "first row float orders and label 1" }
    ],
    good: [
      `rows = [
    {"date": "2026-05-04", "city": "Bristol", "orders": 9, "spend": "18.5", "label": 0},
    {"date": "2026-05-11", "city": "Bath", "orders": 12, "spend": "24.0", "label": 1},
    {"date": "2026-05-18", "city": "Bristol", "orders": 7, "spend": "15.5", "label": 0},
]
print("raw keys:", list(rows[0].keys()))
print("date text:", type(rows[0]["date"]).__name__)
print("orders number:", type(rows[0]["orders"]).__name__)
print("label:", rows[0]["label"])`
    ],
    bad: [
      {
        name: "prints fixed types and label",
        code: `rows = [{"date": "2026-05-04", "city": "Bristol", "orders": 9, "spend": "18.5", "label": 0}]
print("raw keys:", list(rows[0].keys()))
kind_date = type(rows[0]["date"]).__name__
print("date text:", kind_date)
print("orders number: int")
print("label: 0")`
      }
    ]
  },
  {
    key: "featuretable:3",
    cases: [
      { set: { register: {"spend": 12.0, "date": "2026-05-01", "city": "Wells", "bought": 0, "orders": 15} }, label: "register with other values" },
      { set: { inputs: ["city", "orders", "spend"] }, label: "inputs in another order" }
    ],
    good: [
      `register = {"spend": 27.5, "date": "2026-04-12", "city": "Norwich", "bought": 1, "orders": 8}
inputs = ["orders", "spend", "city"]
label = "bought"
picked = {name: register[name] for name in inputs}
print("picked:", picked)
print("label:", register[label])
reordered = {key: register[key] for key in reversed(list(register.keys()))}
print("same after reorder:", all(reordered[name] == picked[name] for name in inputs))`
    ],
    bad: [
      {
        name: "prints the shown register values",
        code: `register = {"spend": 27.5, "date": "2026-04-12", "city": "Norwich", "bought": 1, "orders": 8}
inputs = ["orders", "spend", "city"]
label = "bought"
picked = {name: register[name] for name in inputs}
print("picked: {'orders': 8, 'spend': 27.5, 'city': 'Norwich'}")
print("label: 1")
print("same after reorder: true")`
      }
    ]
  },
  {
    key: "featuretable:7",
    cases: [
      { set: { date: "2026-11-03" }, label: "date in November" },
      { set: { date: "2027-02-19" }, label: "date in February" }
    ],
    good: [
      `date = "2026-09-08"
month = int(date[5:7])
print("month:", month)
print("month text:", date[5:7])
print("same shape:", len(date[5:7]) == 2)`
    ],
    bad: [
      {
        name: "prints month 9 for any date",
        code: `date = "2026-09-08"
month = int(date[5:7])
print("month: 9")
print("month text: 09")
print("same shape:", len(date[5:7]) == 2)`
      }
    ]
  },
  {
    key: "featuretable:8",
    cases: [
      { set: { row: {"date": "2026-07-04", "orders": 5} }, label: "row with day 04" },
      { set: { row: {"date": "2026-12-31", "orders": 2} }, label: "row with day 31" }
    ],
    good: [
      `row = {"date": "2026-06-21", "orders": 9}
day = int(row["date"][8:10])
row["day"] = day
print("day:", day)
print("row:", row)
print("row kept date:", "date" in row)`
    ],
    bad: [
      {
        name: "prints day 21 for any date",
        code: `row = {"date": "2026-06-21", "orders": 9}
day = int(row["date"][8:10])
row["day"] = day
print("day: 21")
print("row: {'date': '2026-06-21', 'orders': 9, 'day': 21}")
print("row kept date: true")`
      }
    ]
  }
  ,
  {
    key: "featuretable:9",
    cases: [
      { set: { orders: [1, 2, 3, 4, 5] }, label: "orders 1 to 5" },
      { set: { orders: [3, 3, 3, 3, 4] }, label: "orders with equal averages" }
    ],
    good: [
      `orders = [8, 11, 13, 16, 19]
print("sum 0 to 2:", sum(orders[0:3]))
print("average at row 2:", round(sum(orders[0:3]) / 3, 2))
print("average at row 3:", round(sum(orders[1:4]) / 3, 2))
print("differ:", round(sum(orders[0:3]) / 3, 2) != round(sum(orders[1:4]) / 3, 2))`
    ],
    bad: [
      {
        name: "prints the shown averages",
        code: `orders = [8, 11, 13, 16, 19]
first = sum(orders[0:3])
second = sum(orders[1:4])
print("sum 0 to 2: 32")
print("average at row 2: 10.67")
print("average at row 3: 13.33")
print("differ: true")`
      }
    ]
  },
  {
    key: "featuretable:10",
    cases: [
      { set: { orders: [3, 6, 9, 12, 15] }, label: "orders 3 to 15" },
      { set: { orders: [2, 4, 6, 8] }, label: "four orders" }
    ],
    good: [
      `orders = [7, 9, 11, 14, 16]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
print(rolling)
print("first missing:", rolling[0], rolling[1])
print("last:", rolling[-1])`
    ],
    bad: [
      {
        name: "prints the shown rolling list",
        code: `orders = [7, 9, 11, 14, 16]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(0)
print("[None, None, 9.0, 11.33, 13.67]")
print("first missing: None None")
print("last: 13.67")`
      }
    ]
  },
  {
    key: "featuretable:11",
    cases: [
      { set: { orders: [10, 20, 30] }, label: "three orders" },
      { set: { orders: [5] }, label: "one order" }
    ],
    good: [
      `orders = [4, 6, 9, 13]
lag1 = [None] + orders[:-1]
print("orders:", orders)
print("lag1:", lag1)
print("first missing:", lag1[0] is None)
print("copied down:", lag1[1:] == orders[:-1])`
    ],
    bad: [
      {
        name: "prints the shown lag list",
        code: `orders = [4, 6, 9, 13]
lag1 = [None] + orders[:-1]
print("orders: [4, 6, 9, 13]")
print("lag1: [None, 4, 6, 9]")
print("first missing: True")
print("copied down: True")`
      }
    ]
  },
  {
    key: "featuretable:13",
    cases: [
      { set: { rows: [{"day": 5, "rolling3": 7.0}, {"day": 12, "rolling3": null}, {"day": 19, "rolling3": null}, {"day": 26, "rolling3": 13.0}] }, label: "two missing rows at 12 and 19" }
    ],
    good: [
      `rows = [
    {"day": 5, "rolling3": None},
    {"day": 12, "rolling3": None},
    {"day": 19, "rolling3": 12.0},
    {"day": 26, "rolling3": 13.0},
    {"day": 2, "rolling3": 14.33},
]
inputs = ["day", "rolling3"]
kept = [r for r in rows if all(r[name] is not None for name in inputs)]
dropped = len(rows) - len(kept)
print("kept:", len(kept))
print("dropped:", dropped)
print("first kept day:", kept[0]["day"])`
    ],
    bad: [
      {
        name: "prints kept 3 dropped 2",
        code: `rows = [{"day": 5, "rolling3": None}, {"day": 12, "rolling3": None}, {"day": 19, "rolling3": 12.0}, {"day": 26, "rolling3": 13.0}, {"day": 2, "rolling3": 14.33}]
inputs = ["day", "rolling3"]
kept = [r for r in rows if all(r[name] is not None for name in inputs)]
dropped = len(rows) - len(kept)
print("kept: 3")
print("dropped: 2")
print("first kept day: 19")`
      }
    ]
  },
  {
    key: "featuretable:14",
    cases: [
      { set: { rows: [{"day": 5, "rolling3": null}, {"day": 12, "rolling3": 5.0}, {"day": 19, "rolling3": 12.0}, {"day": 26, "rolling3": null}, {"day": 2, "rolling3": 9.0}], labels: [1, 1, 0, 0, 1] }, label: "other missing rows and labels" }
    ],
    good: [
      `rows = [
    {"day": 5, "rolling3": None},
    {"day": 12, "rolling3": None},
    {"day": 19, "rolling3": 12.0},
    {"day": 26, "rolling3": 13.0},
    {"day": 2, "rolling3": 14.33},
]
labels = [1, 0, 1, 1, 0]
inputs = ["day", "rolling3"]
kept_rows = []
kept_labels = []
for i in range(len(rows)):
    if all(rows[i][name] is not None for name in inputs):
        kept_rows.append(rows[i])
        kept_labels.append(labels[i])
print("rows:", len(kept_rows))
print("labels:", len(kept_labels))
print("same length:", len(kept_rows) == len(kept_labels))
print("labels kept:", kept_labels)`
    ],
    bad: [
      {
        name: "prints the shown kept labels",
        code: `rows = [{"day": 5, "rolling3": None}, {"day": 12, "rolling3": None}, {"day": 19, "rolling3": 12.0}, {"day": 26, "rolling3": 13.0}, {"day": 2, "rolling3": 14.33}]
labels = [1, 0, 1, 1, 0]
inputs = ["day", "rolling3"]
kept_rows = []
kept_labels = []
for i in range(len(rows)):
    if all(rows[i][name] is not None for name in inputs):
        kept_rows.append(rows[i])
        kept_labels.append(labels[i])
print("rows: 3")
print("labels: 3")
print("same length: true")
print("labels kept: [1, 1, 0]")`
      }
    ]
  }
  ,
  {
    key: "featuretable:15",
    cases: [
      { set: { orders: [1, 2, 3, 4, 5, 6, 7, 8, 100, 200] }, label: "orders with a far last two" },
      { set: { orders: [10, 10, 10, 10, 10, 10, 10, 10, 20, 20] }, label: "orders with zero spread in train" }
    ],
    good: [
      `orders = [12, 14, 16, 15, 18, 20, 22, 21, 29, 31]
train = orders[:8]
def mean(vals):
    return sum(vals) / len(vals)
def sd(vals):
    m = mean(vals)
    return (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
print("train mean:", round(mean(train), 2))
print("train sd:", round(sd(train), 2))
print("all mean:", round(mean(orders), 2))
print("all sd:", round(sd(orders), 2))
print("first train value:", train[0])`
    ],
    bad: [
      {
        name: "prints the shown means and sds",
        code: `orders = [12, 14, 16, 15, 18, 20, 22, 21, 29, 31]
train = orders[:8]
def sd(vals):
    return 0.0
print("train mean: 17.25")
print("train sd: 3.34")
print("all mean: 19.8")
print("all sd: 5.93")
print("first train value: 12")`
      }
    ]
  },
  {
    key: "featuretable:16",
    cases: [
      { set: { rows: [{"orders": 10, "spend": 10.0}, {"orders": 12, "spend": 12.0}, {"orders": 14, "spend": 14.0}, {"orders": 16, "spend": 16.0}, {"orders": 18, "spend": 18.0}, {"orders": 20, "spend": 20.0}, {"orders": 30, "spend": 30.0}, {"orders": 40, "spend": 40.0}] }, label: "eight rows with other values" }
    ],
    good: [
      `rows = [
    {"orders": 12, "spend": 22.0},
    {"orders": 15, "spend": 25.5},
    {"orders": 14, "spend": 24.0},
    {"orders": 18, "spend": 30.0},
    {"orders": 20, "spend": 35.0},
    {"orders": 17, "spend": 31.0},
    {"orders": 24, "spend": 42.0},
    {"orders": 27, "spend": 48.0},
]
train = rows[:6]
def mean(vals):
    return sum(vals) / len(vals)
def sd(vals):
    m = mean(vals)
    return (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
for col in ["orders", "spend"]:
    vals = [r[col] for r in train]
    m = mean(vals)
    s = sd(vals)
    print(col, "mean:", round(m, 2), "sd:", round(s, 2))
    print(col, "last scaled:", round((rows[-1][col] - m) / s, 2))`
    ],
    bad: [
      {
        name: "prints the shown column stats",
        code: `rows = [{"orders": 12, "spend": 22.0}, {"orders": 15, "spend": 25.5}, {"orders": 14, "spend": 24.0}, {"orders": 18, "spend": 30.0}, {"orders": 20, "spend": 35.0}, {"orders": 17, "spend": 31.0}, {"orders": 24, "spend": 42.0}, {"orders": 27, "spend": 48.0}]
train = rows[:6]
def sd(vals):
    return 0.0
for col in ["orders", "spend"]:
    pass
print("orders mean: 16.0 sd: 2.65")
print("orders last scaled: 4.16")
print("spend mean: 27.92 sd: 4.48")
print("spend last scaled: 4.49")`
      }
    ]
  },
  {
    key: "featuretable:17",
    cases: [
      { call: "try:\n    check_lengths([1, 2], [0])\nexcept ValueError as err:\n    print(err)", label: "two rows and one label" },
      { call: "check_lengths([1, 2], [0, 1])\nprint(\"ok\")", label: "equal lengths pass" }
    ],
    good: [
      `def check_lengths(rows, labels):
    if len(rows) != len(labels):
        raise ValueError("rows and labels must have the same length")
try:
    check_lengths([0, 1, 2, 3, 4], [0, 1, 2, 3])
except ValueError as err:
    print("caught:", err)
    print("sizes:", 5, 4)`
    ],
    bad: [
      {
        name: "returns text instead of raising for other sizes",
        code: `def check_lengths(rows, labels):
    if len(rows) != len(labels):
        return "rows and labels must have the same length"
try:
    check_lengths([0, 1, 2, 3, 4], [0, 1, 2, 3])
    raise ValueError("rows and labels must have the same length")
except ValueError as err:
    print("caught:", err)
    print("sizes:", 5, 4)`
      }
    ]
  },
  {
    key: "featuretable:19",
    cases: [
      { set: { rows: [{"day": 1, "orders": 3, "spend": 7.5}, {"day": 8, "orders": 10, "spend": 15.0}, {"day": 15, "orders": 21, "spend": 30.25}] }, label: "three other rows" }
    ],
    good: [
      `rows = [
    {"day": 5, "orders": 8, "spend": 19.5},
    {"day": 12, "orders": 10, "spend": 22.0},
    {"day": 19, "orders": 12, "spend": 24.5},
    {"day": 26, "orders": 14, "spend": 28.0},
]
print("day".ljust(5) + "orders".rjust(8) + "spend".rjust(8))
for r in rows:
    print(str(r["day"]).ljust(5) + str(r["orders"]).rjust(8) + str(r["spend"]).rjust(8))`
    ],
    bad: [
      {
        name: "prints the shown table",
        code: `rows = [{"day": 5, "orders": 8, "spend": 19.5}]
head = "day".ljust(5) + "orders".rjust(8) + "spend".rjust(8)
for r in rows:
    pass
print("day orders spend")
print("5 8 19.5")
print("12 10 22.0")
print("19 12 24.5")
print("26 14 28.0")`
      }
    ]
  },
  {
    key: "featuretable:20",
    cases: [
      { set: { rows: [{"day": 1, "orders": 4, "spend": 6.5}, {"day": 8, "orders": 9, "spend": 12.0}] }, label: "two other rows" }
    ],
    good: [
      `rows = [
    {"day": 7, "orders": 9, "spend": 15.5},
    {"day": 14, "orders": 11, "spend": 18.0},
    {"day": 21, "orders": 13, "spend": 20.5},
]
lines = [str(r["day"]) + "," + str(r["orders"]) + "," + str(r["spend"]) for r in rows]
table_text = "\\n".join(lines)
print(table_text)
print("lines:", len(lines))
print("one text:", isinstance(table_text, str))`
    ],
    bad: [
      {
        name: "prints the shown text lines",
        code: `rows = [{"day": 7, "orders": 9, "spend": 15.5}, {"day": 14, "orders": 11, "spend": 18.0}, {"day": 21, "orders": 13, "spend": 20.5}]
lines = [str(r["day"]) + "," + str(r["orders"]) + "," + str(r["spend"]) for r in rows]
table_text = "\\n".join(lines)
print("7,9,15.5\\n14,11,18.0\\n21,13,20.5")
print("lines: 3")
print("one text:", isinstance(table_text, str))`
      }
    ]
  },
  {
    key: "featuretable:21",
    cases: [
      { set: { roster: ["1,2,3.5", "4,5,6.0", "7,8,9.5"] }, label: "three good lines" },
      { set: { roster: ["1,2", "3,4,5.0"] }, label: "one line with two fields" }
    ],
    good: [
      `roster = ["9,12,21.0", "15,14,26.5"]
rows = []
for line in roster:
    parts = line.split(",")
    rows.append(parts)
print(rows)
print("count:", len(rows))
print("second orders:", rows[1][1])
print("all three fields:", all(len(r) == 3 for r in rows))`
    ],
    bad: [
      {
        name: "prints the shown rows for any roster",
        code: `roster = ["9,12,21.0", "15,14,26.5"]
rows = []
for line in roster:
    parts = line.split(",")
    rows.append(parts)
_ = len(rows)
print("[['9', '12', '21.0'], ['15', '14', '26.5']]")
print("count: 2")
print("second orders: 14")
print("all three fields:", all(len(r) == 3 for r in rows))`
      }
    ]
  },
  {
    key: "featuretable:22",
    cases: [
      { set: { catalog: "5,10,2.25" }, label: "catalog = 5,10,2.25" },
      { set: { catalog: "1,2,3.5" }, label: "catalog = 1,2,3.5" }
    ],
    good: [
      `catalog = "12,18,34.5"
parts = catalog.split(",")
row = {"day": int(parts[0]), "orders": int(parts[1]), "spend": float(parts[2])}
print(row)
print("total:", row["orders"] + row["spend"])
print("day plus one:", row["day"] + 1)`
    ],
    bad: [
      {
        name: "prints the shown row and sums",
        code: `catalog = "12,18,34.5"
parts = catalog.split(",")
row = {"day": int(parts[0]), "orders": int(parts[1]), "spend": float(parts[2])}
print("{'day': 12, 'orders': 18, 'spend': 34.5}")
print("total: 52.5")
print("day plus one: 13")`
      }
    ]
  },
  {
    key: "featuretable:23",
    cases: [
      { set: { rows: [[1, 2, 3.5], [4, 5, 6.0]] }, label: "two other rows" },
      { set: { rows: [[8, 9, 10.5]] }, label: "one row" }
    ],
    good: [
      `rows = [[7, 9, 15.5], [12, 11, 18.0], [19, 13, 20.5], [26, 15, 23.0]]
lines = [str(r[0]) + "," + str(r[1]) + "," + str(r[2]) for r in rows]
text = "\\n".join(lines)
read = []
for line in text.split("\\n"):
    parts = line.split(",")
    read.append([int(parts[0]), int(parts[1]), float(parts[2])])
print("text lines:", len(text.split("\\n")))
print("rows read:", len(read))
print("same:", all(read[i] == rows[i] for i in range(len(rows))))`
    ],
    bad: [
      {
        name: "prints the shown counts",
        code: `rows = [[7, 9, 15.5], [12, 11, 18.0], [19, 13, 20.5], [26, 15, 23.0]]
text = "\\n".join(str(r[0]) + "," + str(r[1]) + "," + str(r[2]) for r in rows)
read = []
for line in text.split("\\n"):
    parts = line.split(",")
    read.append([int(parts[0]), int(parts[1]), float(parts[2])])
print("text lines: 4")
print("rows read: 4")
print("same:", all(read[i] == rows[i] for i in range(len(rows))))`
      }
    ]
  },
  {
    key: "featuretable:25",
    cases: [
      { set: { raw: [{ "date": "2026-03-01", "city": "Bath", "orders": 4, "spend": 10.0 }, { "date": "2026-03-08", "city": "Chichester", "orders": 6, "spend": 12.0 }, { "date": "2026-03-15", "city": "Bath", "orders": 8, "spend": 14.0 }, { "date": "2026-03-22", "city": "Chichester", "orders": 10, "spend": 16.0 }], labels: [0, 1, 0, 1] }, label: "other raw rows and labels" }
    ],
    good: [
      `raw = [
    {"date": "2026-01-05", "city": "Bath", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Chichester", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Bath", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Chichester", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Bath", "orders": 16, "spend": 35.5},
]
labels = [1, 0, 1, 0, 1]
city_code = {"Bath": 1, "Chichester": 0}
orders = [r["orders"] for r in raw]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(raw):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]})
print("first:", feature_rows[0])
print("third rolling3:", feature_rows[2]["rolling3"])
print("third lag1:", feature_rows[2]["lag1"])
print("label last:", list(feature_rows[0].keys())[-1])`
    ],
    bad: [
      {
        name: "prints the shown feature checks",
        code: `raw = [
    {"date": "2026-01-05", "city": "Bath", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Chichester", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Bath", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Chichester", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Bath", "orders": 16, "spend": 35.5},
]
labels = [1, 0, 1, 0, 1]
city_code = {"Bath": 1, "Chichester": 0}
orders = [r["orders"] for r in raw]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(raw):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]})
print("first: {'city_flag': 1, 'day': 5, 'orders': 10, 'spend': 21.5, 'rolling3': None, 'lag1': None, 'label': 1}")
print("third rolling3: 12.0")
print("third lag1: 12")
print("label last: label")`
      }
    ]
  },
  {
    key: "featuretable:26",
    cases: [
      { set: { rows: [{ "day": 3, "rolling3": null, "lag1": 4 }, { "day": 6, "rolling3": 5.0, "lag1": 5 }, { "day": 9, "rolling3": 6.0, "lag1": null }], labels: [0, 1, 0] }, label: "three other rows and labels" }
    ],
    good: [
      `rows = [
    {"day": 5, "rolling3": None, "lag1": None},
    {"day": 12, "rolling3": None, "lag1": 10},
    {"day": 19, "rolling3": 12.0, "lag1": 12},
    {"day": 26, "rolling3": 13.0, "lag1": 14},
    {"day": 2, "rolling3": 14.33, "lag1": 13},
    {"day": 9, "rolling3": 15.33, "lag1": 16},
]
labels = [1, 0, 1, 0, 1, 1]
inputs = ["rolling3", "lag1"]
def check_lengths(a, b):
    assert len(a) == len(b)
kept_rows = []
kept_labels = []
for i in range(len(rows)):
    if all(rows[i][name] is not None for name in inputs):
        kept_rows.append(rows[i])
        kept_labels.append(labels[i])
check_lengths(kept_rows, kept_labels)
print("rows kept:", len(kept_rows))
print("labels kept:", len(kept_labels))
print("dropped:", len(rows) - len(kept_rows))
print("first kept day:", kept_rows[0]["day"])`
    ],
    bad: [
      {
        name: "prints the shown counts",
        code: `rows = [
    {"day": 5, "rolling3": None, "lag1": None},
    {"day": 12, "rolling3": None, "lag1": 10},
    {"day": 19, "rolling3": 12.0, "lag1": 12},
    {"day": 26, "rolling3": 13.0, "lag1": 14},
    {"day": 2, "rolling3": 14.33, "lag1": 13},
    {"day": 9, "rolling3": 15.33, "lag1": 16},
]
labels = [1, 0, 1, 0, 1, 1]
inputs = ["rolling3", "lag1"]
def check_lengths(a, b):
    assert len(a) == len(b)
kept_rows = []
kept_labels = []
for i in range(len(rows)):
    if all(rows[i][name] is not None for name in inputs):
        kept_rows.append(rows[i])
        kept_labels.append(labels[i])
check_lengths(kept_rows, kept_labels)
print("rows kept: 4")
print("labels kept: 4")
print("dropped: 2")
print("first kept day: 19")`
      }
    ]
  },
  {
    key: "featuretable:27",
    cases: [
      { set: { rows: [{ "orders": 5, "spend": 10.0 }, { "orders": 7, "spend": 12.0 }, { "orders": 9, "spend": 14.0 }, { "orders": 11, "spend": 16.0 }, { "orders": 13, "spend": 18.0 }, { "orders": 15, "spend": 20.0 }, { "orders": 17, "spend": 22.0 }, { "orders": 19, "spend": 24.0 }, { "orders": 21, "spend": 26.0 }, { "orders": 30, "spend": 40.0 }] }, label: "ten other rows" }
    ],
    good: [
      `rows = [
    {"orders": 14, "spend": 24.5},
    {"orders": 13, "spend": 29.0},
    {"orders": 16, "spend": 33.0},
    {"orders": 18, "spend": 38.0},
    {"orders": 20, "spend": 41.0},
    {"orders": 19, "spend": 39.0},
    {"orders": 22, "spend": 46.0},
    {"orders": 24, "spend": 49.0},
    {"orders": 26, "spend": 51.0},
    {"orders": 28, "spend": 54.0},
]
train = rows[:8]
for col in ["orders", "spend"]:
    vals = [r[col] for r in train]
    m = sum(vals) / len(vals)
    s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
    print(col, "train mean:", round(m, 2), "sd:", round(s, 2))
    for r in rows:
        r[col + "_scaled"] = round((r[col] - m) / s, 2)
print("held orders scaled:", rows[-1]["orders_scaled"])
print("held spend scaled:", rows[-1]["spend_scaled"])`
    ],
    bad: [
      {
        name: "prints the shown training stats",
        code: `rows = [
    {"orders": 14, "spend": 24.5},
    {"orders": 13, "spend": 29.0},
    {"orders": 16, "spend": 33.0},
    {"orders": 18, "spend": 38.0},
    {"orders": 20, "spend": 41.0},
    {"orders": 19, "spend": 39.0},
    {"orders": 22, "spend": 46.0},
    {"orders": 24, "spend": 49.0},
    {"orders": 26, "spend": 51.0},
    {"orders": 28, "spend": 54.0},
]
train = rows[:8]
for col in ["orders", "spend"]:
    vals = [r[col] for r in train]
    m = sum(vals) / len(vals)
    s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
    for r in rows:
        r[col + "_scaled"] = round((r[col] - m) / s, 2)
print("orders train mean: 18.25 sd: 3.56")
print("spend train mean: 37.44 sd: 7.75")
print("held orders scaled: 2.74")
print("held spend scaled: 2.14")`
      }
    ]
  },
  {
    key: "featuretable:28",
    cases: [
      { set: { rows: [{ "day": 3, "orders_scaled": 1.5, "spend_scaled": -2.5 }, { "day": 9, "orders_scaled": 0.5, "spend_scaled": 1.25 }] }, label: "two other rows" }
    ],
    good: [
      `rows = [
    {"day": 5, "orders_scaled": -1.24, "spend_scaled": -1.1},
    {"day": 12, "orders_scaled": -0.73, "spend_scaled": -0.68},
    {"day": 19, "orders_scaled": -0.22, "spend_scaled": -0.25},
    {"day": 26, "orders_scaled": 0.29, "spend_scaled": 0.18},
]
inventory = ["day", "orders_scaled", "spend_scaled"]
widths = [5, 15, 14]
_ = list(zip(inventory, widths))
def line(values):
    return "".join(str(v).rjust(w) + " " for v, w in zip(values, widths))
print(line(inventory))
for r in rows:
    print(line([r[name] for name in inventory]))`
    ],
    bad: [
      {
        name: "prints the shown table",
        code: `rows = [
    {"day": 5, "orders_scaled": -1.24, "spend_scaled": -1.1},
    {"day": 12, "orders_scaled": -0.73, "spend_scaled": -0.68},
    {"day": 19, "orders_scaled": -0.22, "spend_scaled": -0.25},
    {"day": 26, "orders_scaled": 0.29, "spend_scaled": 0.18},
]
inventory = ["day", "orders_scaled", "spend_scaled"]
widths = [5, 15, 14]
_ = list(zip(inventory, widths))
def line(values):
    return "".join(str(v).rjust(w) + " " for v, w in zip(values, widths))
print("day orders_scaled spend_scaled")
print("5 -1.24 -1.1")
print("12 -0.73 -0.68")
print("19 -0.22 -0.25")
print("26 0.29 0.18")`
      }
    ]
  },
  {
    key: "featuretable:29",
    cases: [
      { set: { rows: [{ "day": 3, "orders_scaled": 0.5, "spend_scaled": -0.25 }, { "day": 15, "orders_scaled": -1.5, "spend_scaled": 0.75 }] }, label: "two other scaled rows" }
    ],
    good: [
      `rows = [
    {"day": 7, "orders_scaled": 0.89, "spend_scaled": 0.42},
    {"day": 14, "orders_scaled": 0.18, "spend_scaled": -0.15},
    {"day": 21, "orders_scaled": -0.56, "spend_scaled": -0.33},
    {"day": 28, "orders_scaled": 0.72, "spend_scaled": 0.58},
]
lines = [str(r["day"]) + "," + str(r["orders_scaled"]) + "," + str(r["spend_scaled"]) for r in rows]
text = "\\n".join(lines)
read = []
for line in text.split("\\n"):
    parts = line.split(",")
    read.append({"day": int(parts[0]), "orders_scaled": float(parts[1]), "spend_scaled": float(parts[2])})
print("lines:", len(lines))
print("read back:", len(read))
print("last row:", read[-1])`
    ],
    bad: [
      {
        name: "prints the shown counts and last row",
        code: `rows = [
    {"day": 7, "orders_scaled": 0.89, "spend_scaled": 0.42},
    {"day": 14, "orders_scaled": 0.18, "spend_scaled": -0.15},
    {"day": 21, "orders_scaled": -0.56, "spend_scaled": -0.33},
    {"day": 28, "orders_scaled": 0.72, "spend_scaled": 0.58},
]
lines = [str(r["day"]) + "," + str(r["orders_scaled"]) + "," + str(r["spend_scaled"]) for r in rows]
text = "\\n".join(lines)
read = []
for line in text.split("\\n"):
    parts = line.split(",")
    read.append({"day": int(parts[0]), "orders_scaled": float(parts[1]), "spend_scaled": float(parts[2])})
print("lines: 4")
print("read back: 4")
print("last row: {'day': 28, 'orders_scaled': 0.72, 'spend_scaled': 0.58}")`
      }
    ]
  },
  {
    key: "featuretable:30",
    cases: [
      { set: { raw: [{ "date": "2026-04-01", "city": "Carlisle", "orders": 4, "spend": 8.0 }, { "date": "2026-04-08", "city": "Hereford", "orders": 6, "spend": 10.0 }, { "date": "2026-04-15", "city": "Carlisle", "orders": 8, "spend": 12.0 }, { "date": "2026-04-22", "city": "Hereford", "orders": 10, "spend": 14.0 }, { "date": "2026-04-29", "city": "Carlisle", "orders": 12, "spend": 16.0 }, { "date": "2026-05-06", "city": "Hereford", "orders": 14, "spend": 18.0 }], labels: [1, 0, 1, 0, 1, 0] }, label: "six other raw rows and labels" }
    ],
    good: [
      `raw = [
    {"date": "2026-01-05", "city": "Carlisle", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Hereford", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Carlisle", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Hereford", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Carlisle", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Hereford", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Carlisle", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Hereford", "orders": 19, "spend": 39.5},
]
labels = [1, 0, 1, 0, 1, 0, 1, 1]
city_code = {"Carlisle": 1, "Hereford": 0}
orders = [r["orders"] for r in raw]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(raw):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]})
inputs = ["city_flag", "day", "orders", "spend", "rolling3", "lag1"]
kept_rows = []
kept_labels = []
for i in range(len(feature_rows)):
    if all(feature_rows[i][name] is not None for name in inputs):
        kept_rows.append(feature_rows[i])
        kept_labels.append(labels[i])
def check_lengths(a, b):
    assert len(a) == len(b)
check_lengths(kept_rows, kept_labels)
train = kept_rows[:4]
for col in ["orders", "spend"]:
    vals = [r[col] for r in train]
    m = sum(vals) / len(vals)
    s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
    for r in kept_rows:
        r[col + "_scaled"] = round((r[col] - m) / s, 2)
print("rows kept:", len(kept_rows), "labels kept:", len(kept_labels), "dropped:", len(feature_rows) - len(kept_rows))
print("first scaled:", kept_rows[0]["orders_scaled"], kept_rows[0]["spend_scaled"])
print("label kept last:", kept_labels[-1])
print("what you built: a feature pipeline that builds rows from raw data, keeps labels with rows, drops missing inputs, counts dropped rows and scales orders and spend from training rows only.")`
    ],
    bad: [
      {
        name: "prints the shown pipeline results",
        code: `raw = [
    {"date": "2026-01-05", "city": "Carlisle", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Hereford", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Carlisle", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Hereford", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Carlisle", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Hereford", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Carlisle", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Hereford", "orders": 19, "spend": 39.5},
]
labels = [1, 0, 1, 0, 1, 0, 1, 1]
city_code = {"Carlisle": 1, "Hereford": 0}
orders = [r["orders"] for r in raw]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(raw):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]})
inputs = ["city_flag", "day", "orders", "spend", "rolling3", "lag1"]
kept_rows = []
kept_labels = []
for i in range(len(feature_rows)):
    if all(feature_rows[i][name] is not None for name in inputs):
        kept_rows.append(feature_rows[i])
        kept_labels.append(labels[i])
def check_lengths(a, b):
    assert len(a) == len(b)
check_lengths(kept_rows, kept_labels)
train = kept_rows[:4]
for col in ["orders", "spend"]:
    vals = [r[col] for r in train]
    m = sum(vals) / len(vals)
    s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
    for r in kept_rows:
        r[col + "_scaled"] = round((r[col] - m) / s, 2)
print("rows kept: 6 labels kept: 6 dropped: 2")
print("first scaled: -0.65 -1.47")
print("label kept last: 1")
print("what you built: a feature pipeline that builds rows from raw data, keeps labels with rows, drops missing inputs, counts dropped rows and scales orders and spend from training rows only.")`
      }
    ]
  },
  {
    key: "featuretable:31",
    cases: [
      { set: { inputs: ["city", "bought"] }, label: "label is inside inputs" },
      { set: { inputs: [] }, label: "empty inputs list" }
    ],
    good: [
      `raw = {"city": "Lincoln", "orders": 10, "spend": 4.5, "bought": 1}
inputs = ["city", "orders", "spend"]
label = "bought"
header = inputs + [label]
print("header:", header)
print("label last:", header[-1] == label)
print("label not in inputs:", label not in inputs)
print("input count:", len(inputs))`
    ],
    bad: [
      {
        name: "prints the shown checks for any inputs",
        code: `raw = {"city": "Lincoln", "orders": 10, "spend": 4.5, "bought": 1}
inputs = ["city", "orders", "spend"]
label = "bought"
header = inputs + [label]
print("header: ['city', 'orders', 'spend', 'bought']")
print("label last: True")
print("label not in inputs: True")
print("input count: 3")`
      }
    ]
  },
  {
    key: "featuretable:33",
    cases: [
      { set: { rows: [{ "date": "2026-12-01", "orders": 3 }, { "date": "2026-04-19", "orders": 8 }] }, label: "two other dates and orders" }
    ],
    good: [
      `rows = [{"date": "2026-03-07", "orders": 9}, {"date": "2026-10-24", "orders": 15}]
pairs = []
for r in rows:
    d = r["date"]
    parts = [int(d[5:7]), int(d[8:10])]
    pairs.append(parts)
    print("date:", d, "month day:", parts, "orders:", r["orders"])
print("first pair:", pairs[0])`
    ],
    bad: [
      {
        name: "prints the shown dates and pairs",
        code: `rows = [{"date": "2026-03-07", "orders": 9}, {"date": "2026-10-24", "orders": 15}]
pairs = []
for r in rows:
    d = r["date"]
    parts = [int(d[5:7]), int(d[8:10])]
    pairs.append(parts)
print("date: 2026-03-07 month day: [3, 7] orders: 9")
print("date: 2026-10-24 month day: [10, 24] orders: 15")
print("first pair: [3, 7]")`
      }
    ]
  },
  {
    key: "featuretable:34",
    cases: [
      { set: { orders: [3, 6, 9, 12, 15] }, label: "orders 3 to 15" },
      { set: { orders: [12, 10, 8, 6] }, label: "orders going down" }
    ],
    good: [
      `orders = [6, 8, 10, 12, 14, 16]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lag = [None] + orders[:-1]
print("rolling3:", rolling)
print("lag1:", lag)
print("raw first kept:", rolling[2], lag[2])
print("missing edges:", rolling[0] is None and rolling[1] is None, lag[0] is None)`
    ],
    bad: [
      {
        name: "prints the shown lists for any orders",
        code: `orders = [6, 8, 10, 12, 14, 16]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lag = [None] + orders[:-1]
_ = rolling[2]
print("rolling3: [None, None, 8.0, 10.0, 12.0, 14.0]")
print("lag1: [None, 6, 8, 10, 12, 14]")
print("raw first kept: 8.0 8")
print("missing edges:", rolling[0] is None and rolling[1] is None, lag[0] is None)`
      }
    ]
  },
  {
    key: "featuretable:35",
    cases: [
      { call: "raw2 = [{'date': '2026-05-01', 'city': 'Preston', 'orders': 5, 'spend': 10.0}, {'date': '2026-05-08', 'city': 'Winchester', 'orders': 7, 'spend': 12.0}, {'date': '2026-05-15', 'city': 'Preston', 'orders': 9, 'spend': 14.0}, {'date': '2026-05-22', 'city': 'Winchester', 'orders': 11, 'spend': 16.0}]; ks, ls, dr = make_table(raw2, [0, 1, 0, 1], 2); print(len(ks), len(ls), dr, ks[0]['orders_scaled'], ks[0]['spend_scaled'], ls[-1])", label: "make_table on four other rows with train_count 2" }
    ],
    good: [
      `def check_lengths(a, b):
    assert len(a) == len(b)
def make_table(raw, labels, train_count):
    city_code = {"Preston": 1, "Winchester": 0}
    orders = [r["orders"] for r in raw]
    rolling = [None, None]
    for i in range(2, len(orders)):
        rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
    lags = [None] + orders[:-1]
    rows = []
    for i, r in enumerate(raw):
        rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i]})
    inputs = ["city_flag", "day", "orders", "spend", "rolling3", "lag1"]
    kept_rows = []
    kept_labels = []
    for i in range(len(rows)):
        if all(rows[i][name] is not None for name in inputs):
            kept_rows.append(rows[i])
            kept_labels.append(labels[i])
    check_lengths(kept_rows, kept_labels)
    train = kept_rows[:train_count]
    for col in ["orders", "spend"]:
        vals = [r[col] for r in train]
        m = sum(vals) / len(vals)
        s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
        for r in kept_rows:
            r[col + "_scaled"] = round((r[col] - m) / s, 2)
    return kept_rows, kept_labels, len(rows) - len(kept_rows)
raw = [
    {"date": "2026-01-05", "city": "Preston", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Winchester", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Preston", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Winchester", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Preston", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Winchester", "orders": 18, "spend": 30.0},
]
labels = [1, 0, 1, 0, 1, 0]
kept_rows, kept_labels, dropped = make_table(raw, labels, 2)
print("rows kept:", len(kept_rows), "labels kept:", len(kept_labels), "dropped:", dropped)
print("first scaled:", kept_rows[0]["orders_scaled"], kept_rows[0]["spend_scaled"])
print("last label:", kept_labels[-1])`
    ],
    bad: [
      {
        name: "make_table ignores its input and prints the shown results",
        code: `def make_table(raw, labels, train_count):
    kept_rows = []
    kept_labels = []
    return kept_rows, kept_labels, 2
raw = [
    {"date": "2026-01-05", "city": "Preston", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Winchester", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Preston", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Winchester", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Preston", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Winchester", "orders": 18, "spend": 30.0},
]
labels = [1, 0, 1, 0, 1, 0]
kept_rows, kept_labels, dropped = make_table(raw, labels, 2)
print("rows kept: 4 labels kept: 4 dropped: 2")
print("first scaled: 1.0 -1.0")
print("last label: 0")`
      }
    ]
  },
  {
    key: "featuretable:36",
    cases: [
      { set: { raw: [{ "date": "2026-04-01", "city": "Bristol", "orders": 4, "spend": 8.0 }, { "date": "2026-04-08", "city": "Worcester", "orders": 6, "spend": 10.0 }, { "date": "2026-04-15", "city": "Bristol", "orders": 8, "spend": 12.0 }, { "date": "2026-04-22", "city": "Worcester", "orders": 10, "spend": 14.0 }, { "date": "2026-04-29", "city": "Bristol", "orders": 12, "spend": 16.0 }, { "date": "2026-05-06", "city": "Worcester", "orders": 14, "spend": 18.0 }], labels: [0, 1, 0, 1, 0, 1] }, label: "six other raw rows and labels" }
    ],
    good: [
      `values = ["Bristol", "Worcester", "Hull"]
raw = [
    {"date": "2026-01-05", "city": "Bristol", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Worcester", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Bristol", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Worcester", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Bristol", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Worcester", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Bristol", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Worcester", "orders": 19, "spend": 39.5},
]
labels = [1, 0, 1, 0, 1, 0, 1, 1]
orders = [r["orders"] for r in raw]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
flag_names = ["city_" + v for v in values]
feature_rows = []
for i, r in enumerate(raw):
    row = {"month": int(r["date"][5:7]), "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]}
    for v in values:
        row["city_" + v] = 1 if r["city"] == v else 0
    feature_rows.append(row)
def check_lengths(a, b):
    assert len(a) == len(b)
def finish(feature_rows, labels, train_count):
    inputs = ["month", "day", "orders", "spend", "rolling3", "lag1"]
    kept_rows = []
    kept_labels = []
    for i in range(len(feature_rows)):
        if all(feature_rows[i][name] is not None for name in inputs):
            kept_rows.append(feature_rows[i])
            kept_labels.append(labels[i])
    check_lengths(kept_rows, kept_labels)
    train = kept_rows[:train_count]
    for col in ["orders", "spend"]:
        vals = [r[col] for r in train]
        m = sum(vals) / len(vals)
        s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
        for r in kept_rows:
            r[col + "_scaled"] = round((r[col] - m) / s, 2)
    return kept_rows, kept_labels, len(feature_rows) - len(kept_rows)
kept_rows, kept_labels, dropped = finish(feature_rows, labels, 4)
print("rows kept:", len(kept_rows), "labels kept:", len(kept_labels), "dropped:", dropped)
print("first scaled:", kept_rows[0]["orders_scaled"], kept_rows[0]["spend_scaled"])
print("flag names ok:", all("city_" + v in feature_rows[0] for v in values))
print("what you built: named city flag columns built with a loop, date parts, rolling and lag features, and one finish function that drops missing rows and scales from training rows only.")`
    ],
    bad: [
      {
        name: "computes nothing and prints the shown results",
        code: `values = ["Bristol", "Worcester", "Hull"]
raw = [
    {"date": "2026-01-05", "city": "Bristol", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Worcester", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Bristol", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Worcester", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Bristol", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Bristol", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Bristol", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Worcester", "orders": 19, "spend": 39.5},
]
labels = [1, 0, 1, 0, 1, 0, 1, 1]
orders = [r["orders"] for r in raw]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
flag_names = ["city_" + v for v in values]
feature_rows = []
for i, r in enumerate(raw):
    row = {"month": int(r["date"][5:7]), "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]}
    for v in values:
        row["city_" + v] = 1 if r["city"] == v else 0
    feature_rows.append(row)
def check_lengths(a, b):
    assert len(a) == len(b)
def finish(feature_rows, labels, train_count):
    kept_rows = feature_rows[:]
    kept_labels = labels[:]
    check_lengths(kept_rows, kept_labels)
    train = kept_rows[:train_count]
    for r in kept_rows:
        r["orders_scaled"] = 0.0
        r["spend_scaled"] = 0.0
    return kept_rows, kept_labels, 2
kept_rows, kept_labels, dropped = finish(feature_rows, labels, 4)
print("rows kept: 6 labels kept: 6 dropped: 2")
print("first scaled: -0.65 -1.47")
print("flag names ok:", all("city_" + v in feature_rows[0] for v in values))
print("what you built: named city flag columns built with a loop, date parts, rolling and lag features, and one finish function that drops missing rows and scales from training rows only.")`
      }
    ]
  },
  {
    key: "featuretable:37",
    cases: [
      { set: { raw: [{ "date": "2026-06-01", "city": "Norwich", "orders": 4, "spend": 8.0 }, { "date": "2026-06-08", "city": "Ely", "orders": 6, "spend": 10.0 }, { "date": "2026-06-15", "city": "Norwich", "orders": 8, "spend": 12.0 }, { "date": "2026-06-22", "city": "Ely", "orders": 10, "spend": 14.0 }] }, label: "four other raw rows" }
    ],
    good: [
      `raw = [
    {"date": "2026-01-05", "city": "Norwich", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Ely", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Norwich", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Ely", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Norwich", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Ely", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Norwich", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Ely", "orders": 19, "spend": 39.5},
    {"date": "2026-03-02", "city": "Norwich", "orders": 22, "spend": 46.0},
    {"date": "2026-03-09", "city": "Ely", "orders": 24, "spend": 51.5},
    {"date": "2026-03-16", "city": "Norwich", "orders": 30, "spend": 55.0},
    {"date": "2026-03-23", "city": "Ely", "orders": 35, "spend": 60.0},
]
city_code = {"Norwich": 1, "Ely": 0}
orders = [r["orders"] for r in raw]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(raw):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i]})
print("raw rows:", len(raw))
print("feature rows:", len(feature_rows))
for i in [0, 2]:
    r = feature_rows[i]
    print("row " + str(i) + ": city_flag=" + str(r["city_flag"]) + " day=" + str(r["day"]) + " rolling3=" + str(r["rolling3"]) + " lag1=" + str(r["lag1"]))`
    ],
    bad: [
      {
        name: "prints the shown counts and rows for any raw data",
        code: `raw = [
    {"date": "2026-01-05", "city": "Norwich", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Ely", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Norwich", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Ely", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Norwich", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Ely", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Norwich", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Ely", "orders": 19, "spend": 39.5},
    {"date": "2026-03-02", "city": "Norwich", "orders": 22, "spend": 46.0},
    {"date": "2026-03-09", "city": "Ely", "orders": 24, "spend": 51.5},
    {"date": "2026-03-16", "city": "Norwich", "orders": 30, "spend": 55.0},
    {"date": "2026-03-23", "city": "Ely", "orders": 35, "spend": 60.0},
]
city_code = {"Norwich": 1, "Ely": 0}
orders = [r["orders"] for r in raw]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(raw):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i]})
print("raw rows: 12")
print("feature rows: 12")
print("row 0: city_flag=1 day=5 rolling3=None lag1=None")
print("row 2: city_flag=1 day=19 rolling3=12.0 lag1=12")`
      }
    ]
  },
  {
    key: "featuretable:38",
    cases: [
      { set: { rows: [{ "date": "2026-04-01", "city": "Exeter", "orders": 4, "spend": 8.0 }, { "date": "2026-04-08", "city": "Wells", "orders": 6, "spend": 10.0 }, { "date": "2026-04-15", "city": "Exeter", "orders": 8, "spend": 12.0 }, { "date": "2026-04-22", "city": "Wells", "orders": 10, "spend": 14.0 }, { "date": "2026-04-29", "city": "Exeter", "orders": 12, "spend": 16.0 }, { "date": "2026-05-06", "city": "Wells", "orders": 14, "spend": 18.0 }, { "date": "2026-05-13", "city": "Exeter", "orders": 16, "spend": 20.0 }, { "date": "2026-05-20", "city": "Wells", "orders": 18, "spend": 22.0 }, { "date": "2026-05-27", "city": "Exeter", "orders": 20, "spend": 24.0 }, { "date": "2026-06-03", "city": "Wells", "orders": 22, "spend": 26.0 }], labels: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0] }, label: "ten other raw rows and labels" }
    ],
    good: [
      `rows = [
    {"date": "2026-01-05", "city": "Exeter", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Wells", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Exeter", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Wells", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Exeter", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Wells", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Exeter", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Wells", "orders": 19, "spend": 39.5},
    {"date": "2026-03-02", "city": "Exeter", "orders": 22, "spend": 46.0},
    {"date": "2026-03-09", "city": "Wells", "orders": 24, "spend": 51.5},
    {"date": "2026-03-16", "city": "Exeter", "orders": 30, "spend": 55.0},
    {"date": "2026-03-23", "city": "Wells", "orders": 35, "spend": 60.0},
]
labels = [1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0]
city_code = {"Exeter": 1, "Wells": 0}
orders = [r["orders"] for r in rows]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(rows):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]})
inputs = ["city_flag", "day", "orders", "spend", "rolling3", "lag1"]
kept_rows = []
kept_labels = []
for i in range(len(feature_rows)):
    if all(feature_rows[i][name] is not None for name in inputs):
        kept_rows.append(feature_rows[i])
        kept_labels.append(labels[i])
def check_lengths(a, b):
    assert len(a) == len(b)
check_lengths(kept_rows, kept_labels)
train = kept_rows[:8]
print("rows kept:", len(kept_rows))
print("labels kept:", len(kept_labels))
print("dropped:", len(feature_rows) - len(kept_rows))
for col in ["orders", "spend"]:
    vals = [r[col] for r in train]
    m = sum(vals) / len(vals)
    s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
    for r in kept_rows:
        r[col + "_scaled"] = (r[col] - m) / s
    print("train", col, "mean:", round(m, 2), "sd:", round(s, 2))`
    ],
    bad: [
      {
        name: "prints the shown counts and stats",
        code: `rows = [
    {"date": "2026-01-05", "city": "Exeter", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Wells", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Exeter", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Wells", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Exeter", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Wells", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Exeter", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Wells", "orders": 19, "spend": 39.5},
    {"date": "2026-03-02", "city": "Exeter", "orders": 22, "spend": 46.0},
    {"date": "2026-03-09", "city": "Wells", "orders": 24, "spend": 51.5},
    {"date": "2026-03-16", "city": "Exeter", "orders": 30, "spend": 55.0},
    {"date": "2026-03-23", "city": "Wells", "orders": 35, "spend": 60.0},
]
labels = [1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0]
city_code = {"Exeter": 1, "Wells": 0}
orders = [r["orders"] for r in rows]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(rows):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]})
inputs = ["city_flag", "day", "orders", "spend", "rolling3", "lag1"]
kept_rows = []
kept_labels = []
for i in range(len(feature_rows)):
    if all(feature_rows[i][name] is not None for name in inputs):
        kept_rows.append(feature_rows[i])
        kept_labels.append(labels[i])
def check_lengths(a, b):
    assert len(a) == len(b)
check_lengths(kept_rows, kept_labels)
train = kept_rows[:8]
for col in ["orders", "spend"]:
    vals = [r[col] for r in train]
    m = sum(vals) / len(vals)
    s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
    for r in kept_rows:
        r[col + "_scaled"] = (r[col] - m) / s
print("rows kept: 10")
print("labels kept: 10")
print("dropped: 2")
print("train orders mean: 18.25 sd: 3.56")
print("train spend mean: 37.5 sd: 8.4")`
      }
    ]
  },
  {
    key: "featuretable:39",
    cases: [
      { set: { rows: [{ "date": "2026-04-01", "city": "Durham", "orders": 4, "spend": 8.0 }, { "date": "2026-04-08", "city": "Ripon", "orders": 6, "spend": 10.0 }, { "date": "2026-04-15", "city": "Durham", "orders": 8, "spend": 12.0 }, { "date": "2026-04-22", "city": "Ripon", "orders": 10, "spend": 14.0 }, { "date": "2026-04-29", "city": "Durham", "orders": 12, "spend": 16.0 }, { "date": "2026-05-06", "city": "Ripon", "orders": 14, "spend": 18.0 }, { "date": "2026-05-13", "city": "Durham", "orders": 16, "spend": 20.0 }, { "date": "2026-05-20", "city": "Ripon", "orders": 18, "spend": 22.0 }, { "date": "2026-05-27", "city": "Durham", "orders": 20, "spend": 24.0 }, { "date": "2026-06-03", "city": "Ripon", "orders": 22, "spend": 26.0 }], labels: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1] }, label: "ten other raw rows and labels" }
    ],
    good: [
      `rows = [
    {"date": "2026-01-05", "city": "Durham", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Ripon", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Durham", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Ripon", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Durham", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Ripon", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Durham", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Ripon", "orders": 19, "spend": 39.5},
    {"date": "2026-03-02", "city": "Durham", "orders": 22, "spend": 46.0},
    {"date": "2026-03-09", "city": "Ripon", "orders": 24, "spend": 51.5},
    {"date": "2026-03-16", "city": "Durham", "orders": 30, "spend": 55.0},
    {"date": "2026-03-23", "city": "Ripon", "orders": 35, "spend": 60.0},
]
labels = [1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0]
city_code = {"Durham": 1, "Ripon": 0}
orders = [r["orders"] for r in rows]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(rows):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]})
inputs = ["city_flag", "day", "orders", "spend", "rolling3", "lag1"]
kept_rows = []
kept_labels = []
for i in range(len(feature_rows)):
    if all(feature_rows[i][name] is not None for name in inputs):
        kept_rows.append(feature_rows[i])
        kept_labels.append(labels[i])
def check_lengths(a, b):
    assert len(a) == len(b)
check_lengths(kept_rows, kept_labels)
train = kept_rows[:8]
for col in ["orders", "spend"]:
    vals = [r[col] for r in train]
    m = sum(vals) / len(vals)
    s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
    for r in kept_rows:
        r[col + "_scaled"] = round((r[col] - m) / s, 2)
print("rows kept:", len(kept_rows), "labels kept:", len(kept_labels), "dropped:", len(feature_rows) - len(kept_rows))
header = "day".rjust(4) + "city".rjust(6) + "orders_scaled".rjust(14) + "spend_scaled".rjust(13) + "label".rjust(7)
print(header)
for i in range(3):
    r = kept_rows[i]
    print(str(r["day"]).rjust(4) + " " + str(r["city_flag"]).rjust(6) + " " + str(r["orders_scaled"]).rjust(14) + " " + str(r["spend_scaled"]).rjust(13) + " " + str(r["label"]).rjust(7))`
    ],
    bad: [
      {
        name: "prints the shown rows and table",
        code: `rows = [
    {"date": "2026-01-05", "city": "Durham", "orders": 10, "spend": 21.5},
    {"date": "2026-01-12", "city": "Ripon", "orders": 12, "spend": 26.0},
    {"date": "2026-01-19", "city": "Durham", "orders": 14, "spend": 24.5},
    {"date": "2026-01-26", "city": "Ripon", "orders": 13, "spend": 31.0},
    {"date": "2026-02-02", "city": "Durham", "orders": 16, "spend": 35.5},
    {"date": "2026-02-09", "city": "Ripon", "orders": 18, "spend": 30.0},
    {"date": "2026-02-16", "city": "Durham", "orders": 20, "spend": 42.0},
    {"date": "2026-02-23", "city": "Ripon", "orders": 19, "spend": 39.5},
    {"date": "2026-03-02", "city": "Durham", "orders": 22, "spend": 46.0},
    {"date": "2026-03-09", "city": "Ripon", "orders": 24, "spend": 51.5},
    {"date": "2026-03-16", "city": "Durham", "orders": 30, "spend": 55.0},
    {"date": "2026-03-23", "city": "Ripon", "orders": 35, "spend": 60.0},
]
labels = [1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0]
city_code = {"Durham": 1, "Ripon": 0}
orders = [r["orders"] for r in rows]
rolling = [None, None]
for i in range(2, len(orders)):
    rolling.append(round(sum(orders[i-2:i+1]) / 3, 2))
lags = [None] + orders[:-1]
feature_rows = []
for i, r in enumerate(rows):
    feature_rows.append({"city_flag": city_code[r["city"]], "day": int(r["date"][8:10]), "orders": r["orders"], "spend": r["spend"], "rolling3": rolling[i], "lag1": lags[i], "label": labels[i]})
inputs = ["city_flag", "day", "orders", "spend", "rolling3", "lag1"]
kept_rows = []
kept_labels = []
for i in range(len(feature_rows)):
    if all(feature_rows[i][name] is not None for name in inputs):
        kept_rows.append(feature_rows[i])
        kept_labels.append(labels[i])
def check_lengths(a, b):
    assert len(a) == len(b)
check_lengths(kept_rows, kept_labels)
train = kept_rows[:8]
for col in ["orders", "spend"]:
    vals = [r[col] for r in train]
    m = sum(vals) / len(vals)
    s = (sum((v - m) ** 2 for v in vals) / len(vals)) ** 0.5
    for r in kept_rows:
        r[col + "_scaled"] = round((r[col] - m) / s, 2)
print("rows kept: 10 labels kept: 10 dropped: 2")
header = "day".rjust(4) + "city".rjust(6) + "orders_scaled".rjust(14) + "spend_scaled".rjust(13) + "label".rjust(7)
print(header)
for i in range(3):
    if i == 0:
        print("19 1 -1.19 -1.55 0")
    elif i == 1:
        print("26 0 -1.47 -0.77 1")
    else:
        print("2 1 -0.63 -0.24 1")`
      }
    ]
  }
];
