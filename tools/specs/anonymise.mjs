// Build 204 logic specs: anonymise (branching items).
function cityRows() {
  const rows = [];
  for (let i = 0; i < 6; i++) rows.push({ city: "River", score: 60 + i });
  for (let i = 0; i < 2; i++) rows.push({ city: "Hill", score: 70 + i });
  for (let i = 0; i < 4; i++) rows.push({ city: "Lake", score: 80 + i });
  rows.push({ city: "Peak", score: 90 });
  return rows;
}
const ROWS_JS = JSON.stringify(cityRows());

const maskGood = [
  `rows = ${ROWS_JS.replace(/"/g, '"')}`,
  "mask = {}",
  "for stamp in rows:",
  "    city = stamp[\"city\"]",
  "    mask[city] = mask.get(city, 0) + 1",
  "report = {}",
  "hidden = 0",
  "for city in sorted(mask):",
  "    if mask[city] >= 5:",
  "        report[city] = mask[city]",
  "    else:",
  "        report[city] = \"hidden\"",
  "        hidden += 1",
  "print(\"counts:\", mask)",
  "print(\"report:\", report)",
  "print(\"hidden groups:\", hidden)"
].join("\n");

const maskBadBoundary = [
  `rows = ${ROWS_JS}`,
  "mask = {}",
  "for stamp in rows:",
  "    city = stamp[\"city\"]",
  "    mask[city] = mask.get(city, 0) + 1",
  "report = {}",
  "hidden = 0",
  "for city in sorted(mask):",
  "    if mask[city] >= 5:",
  "        pass",
  "    if mask[city] > 5:",
  "        report[city] = mask[city]",
  "    else:",
  "        report[city] = \"hidden\"",
  "        hidden += 1",
  "print(\"counts:\", mask)",
  "print(\"report:\", report)",
  "print(\"hidden groups:\", hidden)"
].join("\n");

const maskBadAlwaysHidden = [
  `rows = ${ROWS_JS}`,
  "mask = {}",
  "for stamp in rows:",
  "    city = stamp[\"city\"]",
  "    mask[city] = mask.get(city, 0) + 1",
  "report = {}",
  "hidden = 0",
  "for city in sorted(mask):",
  "    if mask[city] >= 5:",
  "        report[city] = \"hidden\" if city == \"river\" else mask[city]",
  "        hidden += 1",
  "    else:",
  "        report[city] = \"hidden\"",
  "print(\"counts:\", mask)",
  "print(\"report:\", report)",
  "print(\"hidden groups:\", hidden)"
].join("\n");

const checkPublic = [
  "def check_public(row):",
  "    if \"name\" in row:",
  "        raise ValueError(\"public row still has a name key\")",
  "    if \"phone\" in row:",
  "        raise ValueError(\"public row still has a phone key\")",
  "    return True"
].join("\n");

const checkPublicLazy = [
  "def check_public(row):",
  "    if \"name\" in row and row.get(\"id\") == \"bad1\":",
  "        raise ValueError(\"public row still has a name key\")",
  "    if \"phone\" in row and False:",
  "        raise ValueError(\"public row still has a phone key\")",
  "    return True"
].join("\n");

const good23 = [
  checkPublic,
  "",
  'good = {"id": "g1h2i3j4", "masked_phone": "***********01", "age_band": "18-29", "city": "North"}',
  'bad = {"id": "bad1", "name": "Sample", "masked_phone": "***********02", "city": "North"}',
  'print("good row passes:", check_public(good))',
  "try:",
  "    check_public(bad)",
  "except ValueError as err:",
  '    print("bad row stopped:", err)',
  'print("still running after check:", True)'
].join("\n");

const good23Rest = [
  "",
  'good = {"id": "g1h2i3j4", "masked_phone": "***********01", "age_band": "18-29", "city": "North"}',
  'bad = {"id": "bad1", "name": "Sample", "masked_phone": "***********02", "city": "North"}',
  'print("good row passes:", check_public(good))',
  "try:",
  "    check_public(bad)",
  "except ValueError as err:",
  '    print("bad row stopped:", err)',
  'print("still running after check:", True)'
];
const bad23 = [checkPublicLazy, ...good23Rest].join("\n");

const safeRows = [
  { id: "m1n2o3p4", masked_phone: "***********01", age_band: "30-49", city: "North" },
  { id: "q5r6s7t8", masked_phone: "***********02", age_band: "18-29", city: "South" },
  { id: "u9v0w1x2", masked_phone: "***********03", age_band: "30-49", city: "East" },
  { id: "y3z4a5b6", masked_phone: "***********04", age_band: "50-64", city: "West" }
];

const good25 = [
  checkPublic,
  "",
  `public_rows = ${JSON.stringify(safeRows)}`,
  "checked = 0",
  "for row in public_rows:",
  "    check_public(row)",
  "    checked += 1",
  'print("public rows:", len(public_rows))',
  'print("checked rows:", checked)',
  'print("all checked:", checked == len(public_rows))'
].join("\n");

const good25Rest = [
  "",
  `public_rows = ${JSON.stringify(safeRows)}`,
  "checked = 0",
  "for row in public_rows:",
  "    check_public(row)",
  "    checked += 1",
  'print("public rows:", len(public_rows))',
  'print("checked rows:", checked)',
  'print("all checked:", checked == len(public_rows))'
];
const bad25 = [checkPublicLazy, ...good25Rest].join("\n");

const callSafe = 'print(check_public({"id": "z9x8", "masked_phone": "***********09", "age_band": "30-49", "city": "South"}))';
const callName = 'try:\n    check_public({"id": "b1", "name": "N", "city": "South"})\nexcept ValueError as err:\n    print(err)';
const callPhone = 'try:\n    check_public({"id": "b2", "phone": "555-0100", "city": "South"})\nexcept ValueError as err:\n    print(err)';

export const SPECS = [
  {
    key: "anonymise:14",
    cases: [
      { set: { mask: { alpha: 5 } }, label: "a group of exactly 5 stays visible" },
      { set: { mask: { beta: 4 } }, label: "a group of 4 is hidden" },
      { set: { mask: { alpha: 5, beta: 1, gamma: 7 } }, label: "mixed group sizes" }
    ],
    good: [maskGood],
    bad: [
      { name: "hides a group of exactly 5 (> 5)", code: maskBadBoundary }
    ]
  },
  {
    key: "anonymise:23",
    cases: [
      { call: callSafe, label: "a safe row passes" },
      { call: callName, label: "a row with name is stopped" },
      { call: callPhone, label: "a row with phone is stopped" }
    ],
    good: [good23],
    bad: [{ name: "only stops one special row", code: bad23 }]
  },
  {
    key: "anonymise:25",
    cases: [
      { set: { public_rows: safeRows.slice(0, 3) }, label: "three safe rows" },
      { set: { public_rows: [] }, label: "no rows" },
      { call: callSafe, label: "a safe row passes" },
      { call: callName, label: "a row with name is stopped" },
      { call: callPhone, label: "a row with phone is stopped" }
    ],
    good: [good25],
    bad: [{ name: "checks almost nothing", code: bad25 }]
  }
];

const S = (id, cases, good, bad) => ({ key: "anonymise:" + id, cases, good, bad });

SPECS.push(
  S(1, [
    { set: { person: { name: "Riley Sample", phone: "555-0100-1111", score: 95, city: "north" } }, label: "a person with an extra city field" },
    { set: { needed: ["score", "city"] }, label: 'needed = ["score", "city"]' }
  ], [
    `person = {"name": "Casey Sample", "phone": "555-0100-6006", "score": 84}
needed = ["score"]
print("keys:", list(person.keys()))
print("report needs:", needed)
print("leave out:", [k for k in person if k not in needed])`
  ], [
    { name: "prints the shown leave-out list", code: `person = {"name": "Casey Sample", "phone": "555-0100-6006", "score": 84}
needed = ["score"]
_ = [k for k in person if k not in needed]
print("keys:", ["name", "phone", "score"])
print("report needs:", needed)
print("leave out:", ["name", "phone"])` }
  ]),
  S(2, [
    { set: { person: { name: "Riley Sample", phone: "555-0100-1111", score: 91, city: "north" } }, label: "a person with four keys" }
  ], [
    `person = {"name": "Drew Sample", "phone": "555-0100-7007", "score": 77}
public = {k: v for k, v in person.items() if k != "phone"}
print("public:", public)
print("has phone:", "phone" in public)
print("score kept:", public["score"])`
  ], [
    { name: "public row is fixed", code: `person = {"name": "Drew Sample", "phone": "555-0100-7007", "score": 77}
public = {k: v for k, v in person.items() if k != "phone"}
public = {"name": "Drew Sample", "score": 77}
print("public:", public)
print("has phone:", "phone" in public)
print("score kept:", public["score"])` }
  ]),
  S(3, [
    { set: { ids: ["u31", "u32", "u33"] }, label: 'ids = ["u31", "u32", "u33"]' },
    { set: { ids: ["u41", "u42", "u43", "u44", "u45"] }, label: "five new ids" }
  ], [
    `ids = ["u21", "u22", "u23", "u24"]
id_map = {fake_id: i + 1 for i, fake_id in enumerate(ids)}
first_use = [id_map[fake_id] for fake_id in ids]
second_use = [id_map[fake_id] for fake_id in ids]
print("id map:", id_map)
print("first use:", first_use)
print("second use:", second_use)
print("used twice same:", first_use == second_use)`
  ], [
    { name: "map and uses are fixed", code: `ids = ["u21", "u22", "u23", "u24"]
id_map = {fake_id: i + 1 for i, fake_id in enumerate(ids)}
first_use = [id_map[fake_id] for fake_id in ids]
second_use = [id_map[fake_id] for fake_id in ids]
id_map = {"u21": 1, "u22": 2, "u23": 3, "u24": 4}
first_use = [1, 2, 3, 4]
second_use = [1, 2, 3, 4]
print("id map:", id_map)
print("first use:", first_use)
print("second use:", second_use)
print("used twice same:", first_use == second_use)` }
  ]),
  S(5, [
    { set: { emails: ["one@example.test", "two@example.test"] }, label: "two different emails" },
    { set: { emails: ["drew@example.test", "drew@example.test"] }, label: "the same other email twice" }
  ], [
    `import hashlib
emails = ["casey@example.test", "casey@example.test"]
hashes = [hashlib.sha256(e.encode("utf-8")).hexdigest()[:8] for e in emails]
print("hashes:", hashes)
print("same email same hash:", hashes[0] == hashes[1])
print("safe on its own:", False)`
  ], [
    { name: "hashes are fixed", code: `import hashlib
emails = ["casey@example.test", "casey@example.test"]
hashes = [hashlib.sha256(e.encode("utf-8")).hexdigest()[:8] for e in emails]
hashes = ["d4ccfa84", "d4ccfa84"]
print("hashes:", hashes)
print("same email same hash:", hashes[0] == hashes[1])
print("safe on its own:", False)` }
  ]),
  S(7, [
    { set: { email: "casey@example.test" }, label: 'email = "casey@example.test"' },
    { set: { secret: "other-salt-2" }, label: 'secret = "other-salt-2"' }
  ], [
    `import hashlib
email = "drew@example.test"
secret = "unit63-task-salt"
plain = hashlib.sha256(email.encode("utf-8")).hexdigest()[:8]
salted = hashlib.sha256((secret + email).encode("utf-8")).hexdigest()[:8]
print("plain:", plain)
print("salted:", salted)
print("changed:", plain != salted)`
  ], [
    { name: "hashes are fixed", code: `import hashlib
email = "drew@example.test"
secret = "unit63-task-salt"
plain = hashlib.sha256(email.encode("utf-8")).hexdigest()[:8]
salted = hashlib.sha256((secret + email).encode("utf-8")).hexdigest()[:8]
plain = "021686f1"
salted = "5869d4d2"
print("plain:", plain)
print("salted:", salted)
print("changed:", plain != salted)` }
  ]),
  S(8, [
    { set: { emails: ["a@example.test", "b@example.test", "a@example.test", "c@example.test"] }, label: "two a rows with b and c" },
    { set: { emails: ["a@example.test", "b@example.test", "c@example.test"] }, label: "three different emails" }
  ], [
    `import hashlib
emails = ["drew@example.test", "ellis@example.test", "drew@example.test", "finley@example.test", "drew@example.test"]
secret = "fixed-demo-salt"
hashes = [hashlib.sha256((secret + e).encode("utf-8")).hexdigest()[:8] for e in emails]
matching = [i for i in range(len(hashes)) if hashes[i] == hashes[0]]
print("hashes:", hashes)
print("matching rows:", matching)
print("match count:", len(matching))`
  ], [
    { name: "hashes and matches are fixed", code: `import hashlib
emails = ["drew@example.test", "ellis@example.test", "drew@example.test", "finley@example.test", "drew@example.test"]
secret = "fixed-demo-salt"
hashes = [hashlib.sha256((secret + e).encode("utf-8")).hexdigest()[:8] for e in emails]
matching = [i for i in range(len(hashes)) if hashes[i] == hashes[0]]
hashes = ["b60cb133", "c71645ce", "b60cb133", "2e90ed5c", "b60cb133"]
matching = [0, 2, 4]
print("hashes:", hashes)
print("matching rows:", matching)
print("match count:", len(matching))` }
  ]),
  S(9, [
    { set: { rows: [{ id: "u21", email: "a@example.test" }, { id: "u22", email: "b@example.test" }, { id: "u23", email: "a@example.test" }] }, label: "two a rows with a b row between" },
    { set: { rows: [{ id: "u31", email: "a@example.test" }, { id: "u32", email: "b@example.test" }, { id: "u33", email: "c@example.test" }] }, label: "three different emails" }
  ], [
    `import hashlib
rows = [{"id": "u11", "email": "drew@example.test"}, {"id": "u12", "email": "drew@example.test"}, {"id": "u13", "email": "ellis@example.test"}]
secret = "fixed-demo-salt"
shared = [hashlib.sha256((secret + r["email"]).encode("utf-8")).hexdigest()[:8] for r in rows]
per_row = [hashlib.sha256((secret + r["id"] + r["email"]).encode("utf-8")).hexdigest()[:8] for r in rows]
print("shared same first two:", shared[0] == shared[1])
print("per-row same first two:", per_row[0] == per_row[1])
print("shared salt lets you match rows:", len(set(shared)) < len(shared))`
  ], [
    { name: "hash lists are fixed to the shown rows", code: `import hashlib
rows = [{"id": "u11", "email": "drew@example.test"}, {"id": "u12", "email": "drew@example.test"}, {"id": "u13", "email": "ellis@example.test"}]
secret = "fixed-demo-salt"
shared = [hashlib.sha256((secret + r["email"]).encode("utf-8")).hexdigest()[:8] for r in rows]
per_row = [hashlib.sha256((secret + r["id"] + r["email"]).encode("utf-8")).hexdigest()[:8] for r in rows]
shared = ["b60cb133", "b60cb133", "c71645ce"]
per_row = ["5ea0a0a0", "f81456d4", "3eb6de7b"]
print("shared same first two:", shared[0] == shared[1])
print("per-row same first two:", per_row[0] == per_row[1])
print("shared salt lets you match rows:", len(set(shared)) < len(shared))` }
  ]),
  S(10, [
    { set: { phone: "555-0100-7007" }, label: 'phone = "555-0100-7007"' },
    { set: { phone: "555-1234" }, label: 'phone = "555-1234"' }
  ], [
    `phone = "555-0100-6006"
alias = phone[-2:]
stars = "*" * (len(phone) - 2)
masked = stars + alias
print("length:", len(phone))
print("last two:", alias)
print("masked:", masked)`
  ], [
    { name: "tail and mask are fixed", code: `phone = "555-0100-6006"
alias = phone[-2:]
stars = "*" * (len(phone) - 2)
masked = stars + alias
alias = "06"
masked = "***********06"
print("length:", len(phone))
print("last two:", alias)
print("masked:", masked)` }
  ]),
  S(11, [
    { set: { phones: ["555-0100-9999", "44-22"] }, label: 'phones = ["555-0100-9999", "44-22"]' },
    { call: 'print(mask_phone("987654"))', label: 'mask_phone("987654")' }
  ], [
    `phones = ["555-0100-6006", "555-0100-7007", "555-0100-8008"]
def mask_phone(phone):
    return "*" * (len(phone) - 2) + phone[-2:]
masked = [mask_phone(p) for p in phones]
print("rows:", len(masked))
print("masked:", masked)
print("last two:", [m[-2:] for m in masked])`
  ], [
    { name: "only knows 13-digit phones", code: `phones = ["555-0100-6006", "555-0100-7007", "555-0100-8008"]
def mask_phone(phone):
    if len(phone) == 13:
        return "*" * (len(phone) - 2) + phone[-2:]
    return "****" + phone[-2:]
masked = [mask_phone(p) for p in phones]
print("rows:", len(masked))
print("masked:", masked)
print("last two:", [m[-2:] for m in masked])` }
  ]),
  S(13, [
    { set: { rows: [["east", 1], ["south", 2], ["south", 3], ["west", 4]] }, label: "four rows: east, south, south, west" },
    { set: { rows: [["north", 5], ["north", 6], ["north", 7]] }, label: "three north rows" }
  ], [
    `rows = [("east", 10), ("west", 20), ("east", 30), ("north", 40), ("west", 50), ("east", 60), ("north", 70), ("west", 80), ("east", 90)]
counts = {}
for city, score in rows:
    counts[city] = counts.get(city, 0) + 1
print("counts:", counts)
print("rows:", len(rows))
print("cities:", sorted(counts))`
  ], [
    { name: "counts are fixed", code: `rows = [("east", 10), ("west", 20), ("east", 30), ("north", 40), ("west", 50), ("east", 60), ("north", 70), ("west", 80), ("east", 90)]
counts = {}
for city, score in rows:
    counts[city] = counts.get(city, 0) + 1
counts = {"east": 4, "west": 3, "north": 2}
print("counts:", counts)
print("rows:", len(rows))
print("cities:", sorted(counts))` }
  ]),
  S(15, [
    { set: { scores: [70, 72, 74, 76] }, label: "scores = [70, 72, 74, 76]" },
    { set: { scores: [60, 65, 66, 68] }, label: "scores = [60, 65, 66, 68]" }
  ], [
    `scores = [66, 73, 79, 68, 85]
mean = sum(scores) / len(scores)
print("exact mean:", mean)
print("rounded 1 dp:", round(mean, 1))
print("rounded whole:", round(mean))`
  ], [
    { name: "mean is fixed at 74.2", code: `scores = [66, 73, 79, 68, 85]
mean = sum(scores) / len(scores)
mean = 74.2
print("exact mean:", mean)
print("rounded 1 dp:", round(mean, 1))
print("rounded whole:", round(mean))` }
  ]),
  S(16, [
    { set: { rows: ["p7", "p8", "p9", "p10", "p12", "p11"] }, label: "the same labels in a different order" },
    { set: { rows: ["p7", "p8", "p9", "p10", "12", "p11"], rows2: ["p7", "p8", "p9", "p10", "12", "p11"] }, label: "both lists start in the same new order" }
  ], [
    `import random
rows = ["p7", "p8", "p9", "p10", "p11", "p12"]
rng = random.Random(11)
rng.shuffle(rows)
rows2 = ["p7", "p8", "p9", "p10", "p11", "p12"]
random.Random(11).shuffle(rows2)
print("order:", rows)
print("same seed same order:", rows == rows2)`
  ], [
    { name: "order is fixed", code: `import random
rows = ["p7", "p8", "p9", "p10", "p11", "p12"]
rng = random.Random(11)
rng.shuffle(rows)
rows2 = ["p7", "p8", "p9", "p10", "p11", "p12"]
random.Random(11).shuffle(rows2)
rows = ["p9", "p7", "p8", "p12", "p11", "p10"]
print("order:", rows)
print("same seed same order:", rows == rows2)` }
  ]),
  S(19, [
    { set: { allowed: ["name", "score"] }, label: 'allowed = ["name", "score"]' },
    { set: { row: { name: "Riley Sample", phone: "555-0100-1111", email: "riley@example.test", age: 22, score: 91, city: "East" } }, label: "another raw row" }
  ], [
    `row = {"name": "Casey Sample", "phone": "555-0100-6006", "email": "casey@example.test", "age": 31, "score": 84, "city": "North"}
allowed = ["city", "score"]
public = {k: row[k] for k in allowed}
print("allowed:", allowed)
print("public:", public)
print("keys:", sorted(public.keys()))`
  ], [
    { name: "public row is fixed", code: `row = {"name": "Casey Sample", "phone": "555-0100-6006", "email": "casey@example.test", "age": 31, "score": 84, "city": "North"}
allowed = ["city", "score"]
public = {k: row[k] for k in allowed}
public = {"city": "North", "score": 84}
print("allowed:", allowed)
print("public:", public)
print("keys:", sorted(public.keys()))` }
  ]),
  S(20, [
    { call: 'print(age_band(17), age_band(18), age_band(29), age_band(30), age_band(49), age_band(50), age_band(55))', label: "age_band at the band boundaries" },
    { set: { ages: [17, 18, 30, 50, 55] }, label: "ages = [17, 18, 30, 50, 55]" }
  ], [
    `ages = [14, 19, 29, 30, 49, 50, 71]
def age_band(age):
    if age < 18:
        return "under 18"
    if age < 30:
        return "18-29"
    if age < 50:
        return "30-49"
    return "50 and over"
bands = [age_band(age) for age in ages]
print("bands:", bands)
print("first:", ages[0], "->", bands[0])
print("last:", ages[-1], "->", bands[-1])`
  ], [
    { name: "wrong band for ages above 50 outside the list", code: `ages = [14, 19, 29, 30, 49, 50, 71]
def age_band(age):
    if age < 18:
        return "under 18"
    if age < 30:
        return "18-29"
    if age < 50:
        return "30-49"
    if age == 50 or age == 71:
        return "50 and over"
    return "60 and over"
bands = [age_band(age) for age in ages]
print("bands:", bands)
print("first:", ages[0], "->", bands[0])
print("last:", ages[-1], "->", bands[-1])` }
  ])
);
const HELPERS = `import hashlib
def short_id(email):
    return hashlib.sha256(email.encode("utf-8")).hexdigest()[:8]
def mask_phone(phone):
    return "*" * (len(phone) - 2) + phone[-2:]
def age_band(age):
    if age < 18:
        return "under 18"
    if age < 30:
        return "18-29"
    if age < 50:
        return "30-49"
    return "50 and over"
def to_public_row(row):
    return {"id": short_id(row["email"]), "masked_phone": mask_phone(row["phone"]), "age_band": age_band(row["age"]), "city": row["city"]}
def check_public(row):
    if "name" in row:
        raise ValueError("public row still has a name key")
    if "phone" in row:
        raise ValueError("public row still has a phone key")
    return True`;

const PEOPLE6 = `people = [
    {"name": "Avery Fake", "phone": "555-0300-0001", "email": "avery@example.test", "age": 17, "score": 72, "city": "North"},
    {"name": "Blake Sample", "phone": "555-0300-0002", "email": "blake@example.test", "age": 23, "score": 84, "city": "North"},
    {"name": "Casey Demo", "phone": "555-0300-0003", "email": "casey@example.test", "age": 35, "score": 78, "city": "North"},
    {"name": "Drew Example", "phone": "555-0300-0004", "email": "drew@example.test", "age": 48, "score": 91, "city": "North"},
    {"name": "Ellis Mock", "phone": "555-0300-0005", "email": "ellis@example.test", "age": 29, "score": 66, "city": "North"},
    {"name": "Finley Test", "phone": "555-0300-0006", "email": "finley@example.test", "age": 55, "score": 88, "city": "South"}
]`;

const ROWS3 = `rows = [
    {"name": "Drew Example", "phone": "555-0100-4004", "email": "drew@example.test", "age": 45, "score": 81, "city": "East"},
    {"name": "Ellis Mock", "phone": "555-0100-5005", "email": "ellis@example.test", "age": 23, "score": 74, "city": "West"},
    {"name": "Finley Test", "phone": "555-0100-6006", "email": "finley@example.test", "age": 58, "score": 88, "city": "East"}
]`;

const NOTOP = HELPERS.replace('    return "50 and over"', '    if age == 55 or age == 71:\n        return "50 and over"\n    return "18-29"');

SPECS.push(
  S(21, [
    { call: 'print(to_public_row({"name": "Riley Mock", "phone": "555-0100-9999", "email": "riley@example.test", "age": 17, "score": 50, "city": "East"}))', label: "to_public_row for a 17-year-old" },
    { call: 'print(short_id("riley@example.test"))', label: 'short_id("riley@example.test")' },
    { call: 'print(age_band(55))', label: "age_band(55)" }
  ], [
    `${HELPERS}
row = {"name": "Casey Sample", "phone": "555-0100-6006", "email": "casey@example.test", "age": 31, "score": 90, "city": "North"}
public = to_public_row(row)
print("keys:", list(public.keys()))
print("public:", public)
print("kept fields:", len(public))`
  ], [
    { name: "phone mask and age band are fixed", code: `${HELPERS}
def to_public_row(row):
    return {"id": short_id(row["email"]), "masked_phone": "***********06", "age_band": "30-49", "city": row["city"]}
row = {"name": "Casey Sample", "phone": "555-0100-6006", "email": "casey@example.test", "age": 31, "score": 90, "city": "North"}
public = to_public_row(row)
print("keys:", list(public.keys()))
print("public:", public)
print("kept fields:", len(public))` }
  ]),
  S(22, [
    { set: { rows: [{ name: "Riley Mock", phone: "555-0100-9999", email: "riley@example.test", age: 17, score: 50, city: "East" }, { name: "Sam Test", phone: "555-0100-2222", email: "sam@example.test", age: 55, score: 70, city: "West" }] }, label: "two other people" },
    { set: { rows: [{ name: "Riley Mock", phone: "555-0100-9999", email: "riley@example.test", age: 17, score: 50, city: "East" }] }, label: "one other person" }
  ], [
    `${HELPERS}
${ROWS3}
public_rows = [to_public_row(r) for r in rows]
print("rows:", len(public_rows))
print("first:", public_rows[0])
print("no name key:", all("name" not in r for r in public_rows))`
  ], [
    { name: "public rows are fixed", code: `${HELPERS}
${ROWS3}
public_rows = [to_public_row(r) for r in rows]
public_rows = [{"id": "021686f1", "masked_phone": "***********04", "age_band": "30-49", "city": "east"}, {"id": "c0000000", "masked_phone": "***********05", "age_band": "18-29", "city": "west"}, {"id": "d0000000", "masked_phone": "***********06", "age_band": "50 and over", "city": "east"}]
print("rows:", len(public_rows))
print("first:", public_rows[0])
print("no name key:", all("name" not in r for r in public_rows))` }
  ]),
  S(26, [
    { set: { bad_name: { id: "bad00013", masked_phone: "***********13", city: "North" } }, label: "bad_name is a safe public row" },
    { set: { bad_phone: { id: "bad00014", name: "Riley Sample", phone: "555-0100-0014", masked_phone: "***********14", city: "East" } }, label: "bad_phone also has a name key" }
  ], [
    `bad_name = {"id": "bad00013", "name": "Riley Sample", "masked_phone": "***********13", "city": "North"}
bad_phone = {"id": "bad00014", "phone": "555-0100-0014", "masked_phone": "***********14", "city": "East"}
def check_public(row):
    if "name" in row:
        raise ValueError("public row still has a name key")
    if "phone" in row:
        raise ValueError("public row still has a phone key")
stopped = 0
for label, row in [("name", bad_name), ("phone", bad_phone)]:
    try:
        check_public(row)
    except ValueError as err:
        print(label, "stopped:", err)
        stopped += 1
print("stopped rows:", stopped)`
  ], [
    { name: "always prints the two shown lines", code: `bad_name = {"id": "bad00013", "name": "Riley Sample", "masked_phone": "***********13", "city": "North"}
bad_phone = {"id": "bad00014", "phone": "555-0100-0014", "masked_phone": "***********14", "city": "East"}
def check_public(row):
    if "name" in row:
        raise ValueError("public row still has a name key")
    if "phone" in row:
        raise ValueError("public row still has a phone key")
stopped = 0
for label, row in [("name", bad_name), ("phone", bad_phone)]:
    try:
        check_public(row)
    except ValueError as err:
        _ = err
stopped = 2
print("name stopped: public row still has a name key")
print("phone stopped: public row still has a phone key")
print("stopped rows:", stopped)` }
  ]),
  S(27, [
    { set: { public_rows: [{ id: "z1b2c3d4", masked_phone: "***********01", age_band: "under 18", city: "north" }, { id: "z5f6a7b8", masked_phone: "***********02", age_band: "50 and over", city: "south" }] }, label: "two other public rows" },
    { set: { public_rows: [{ id: "z1b2c3d4", masked_phone: "***********01", age_band: "18-29", city: "east" }, { id: "z9j0k1l2", name: "Riley", masked_phone: "***********03", age_band: "30-49", city: "west" }] }, label: "one row has a name key" }
  ], [
    `import json
public_rows = [
    {"id": "a1b2c3d4", "masked_phone": "***********01", "age_band": "18-29", "city": "east"},
    {"id": "e5f6a7b8", "masked_phone": "***********02", "age_band": "30-49", "city": "west"},
    {"id": "i9j0k1l2", "masked_phone": "***********03", "age_band": "50 and over", "city": "north"}
]
shield = [json.dumps(r, sort_keys=True) for r in public_rows]
print("json rows:", len(shield))
print("first line:", shield[0])
print("no name text:", "name" not in " ".join(shield))`
  ], [
    { name: "json lines are fixed", code: `import json
public_rows = [
    {"id": "a1b2c3d4", "masked_phone": "***********01", "age_band": "18-29", "city": "east"},
    {"id": "e5f6a7b8", "masked_phone": "***********02", "age_band": "30-49", "city": "west"},
    {"id": "i9j0k1l2", "masked_phone": "***********03", "age_band": "50 and over", "city": "north"}
]
shield = [json.dumps(r, sort_keys=True) for r in public_rows]
shield = ['{"age_band": "18-29", "city": "east", "id": "a1b2c3d4", "masked_phone": "***********01"}', '{"age_band": "30-49", "city": "west", "id": "e5f6a7b8", "masked_phone": "***********02"}', '{"age_band": "50 and over", "city": "north", "id": "i9j0k1l2", "masked_phone": "***********03"}']
print("json rows:", len(shield))
print("first line:", shield[0])
print("no name text:", "name" not in " ".join(shield))` }
  ]),
  S(29, [
    { set: { rows: [["west", 62], ["west", 68], ["west", 71], ["west", 75], ["west", 79], ["west", 88], ["east", 50], ["east", 52], ["east", 54], ["east", 56], ["east", 58]] }, label: "west and east both have five or more rows" },
    { set: { rows: [["south", 10], ["south", 20], ["north", 30]] }, label: "two small city groups" }
  ], [
    `rows = (("west", 62), ("west", 68), ("west", 71), ("west", 75), ("west", 79), ("west", 88), ("east", 50), ("east", 58), ("north", 91))
counts = {}
vals_by_city = {}
for city, score in rows:
    counts[city] = counts.get(city, 0) + 1
    vals_by_city.setdefault(city, []).append(score)
averages = {}
for city in sorted(counts):
    if counts[city] >= 5:
        vals = vals_by_city[city]
        averages[city] = round(sum(vals) / len(vals), 1)
hidden = sum(1 for city in counts if counts[city] < 5)
print("visible averages:", averages)
print("hidden groups:", hidden)`
  ], [
    { name: "averages and hidden count are fixed", code: `rows = (("west", 62), ("west", 68), ("west", 71), ("west", 75), ("west", 79), ("west", 88), ("east", 50), ("east", 58), ("north", 91))
counts = {}
vals_by_city = {}
for city, score in rows:
    counts[city] = counts.get(city, 0) + 1
    vals_by_city.setdefault(city, []).append(score)
averages = {}
for city in sorted(counts):
    if counts[city] >= 5:
        vals = vals_by_city[city]
        averages[city] = round(sum(vals) / len(vals), 1)
hidden = sum(1 for city in counts if counts[city] < 5)
averages = {"west": 73.8}
hidden = 2
print("visible averages:", averages)
print("hidden groups:", hidden)` }
  ]),
  S(31, [
    { set: { public_rows: [{ id: "r3000001", masked_phone: "***********01", age_band: "18-29", city: "north", name: "Riley" }, { id: "r3000002", masked_phone: "***********02", age_band: "30-49", city: "east" }] }, label: "one row has an extra name key" },
    { set: { public_rows: [{ id: "r3000001", masked_phone: "***********01", age_band: "18-29", city: "north" }] }, label: "one clean row" }
  ], [
    `allowed = {"id", "masked_phone", "age_band", "city"}
public_rows = [
    {"id": "r2000001", "masked_phone": "***********01", "age_band": "18-29", "city": "north"},
    {"id": "r2000002", "masked_phone": "***********02", "age_band": "30-49", "city": "west"},
    {"id": "r2000003", "masked_phone": "***********03", "age_band": "50 and over", "city": "south"}
]
bad_rows = [r for r in public_rows if set(r.keys()) != allowed]
print("rows:", len(public_rows))
print("allowed keys:", sorted(allowed))
print("bad key rows:", len(bad_rows))
print("only expected keys:", len(bad_rows) == 0)`
  ], [
    { name: "never finds a bad row", code: `allowed = {"id", "masked_phone", "age_band", "city"}
public_rows = [
    {"id": "r2000001", "masked_phone": "***********01", "age_band": "18-29", "city": "north"},
    {"id": "r2000002", "masked_phone": "***********02", "age_band": "30-49", "city": "west"},
    {"id": "r2000003", "masked_phone": "***********03", "age_band": "50 and over", "city": "south"}
]
bad_rows = [r for r in public_rows if set(r.keys()) != allowed]
bad_rows = []
print("rows:", len(public_rows))
print("allowed keys:", sorted(allowed))
print("bad key rows:", len(bad_rows))
print("only expected keys:", len(bad_rows) == 0)` }
  ]),
  S(32, [
    { set: { public_rows: [{ id: "p2000001", masked_phone: "***********01", age_band: "under 18", city: "north" }, { id: "p2000002", masked_phone: "***********02", age_band: "50 and over", city: "west" }] }, label: "two other public rows" },
    { set: { public_rows: [{ id: "p3000003", masked_phone: "***********09", age_band: "30-49", city: "south" }] }, label: "one row with a south city" }
  ], [
    `import json
public_rows = [
    {"id": "p1000001", "masked_phone": "***********01", "age_band": "under 18", "city": "north"},
    {"id": "p1000002", "masked_phone": "***********02", "age_band": "18-29", "city": "east"},
    {"id": "p1000003", "masked_phone": "***********03", "age_band": "30-49", "city": "north"},
    {"id": "p1000004", "masked_phone": "***********04", "age_band": "50 and over", "city": "west"}
]
veil = [json.dumps(r, sort_keys=True) for r in public_rows]
print("first line:", veil[0])
print("last line:", veil[-1])
print("line count:", len(veil))`
  ], [
    { name: "json lines are fixed", code: `import json
public_rows = [
    {"id": "p1000001", "masked_phone": "***********01", "age_band": "under 18", "city": "north"},
    {"id": "p1000002", "masked_phone": "***********02", "age_band": "18-29", "city": "east"},
    {"id": "p1000003", "masked_phone": "***********03", "age_band": "30-49", "city": "north"},
    {"id": "p1000004", "masked_phone": "***********04", "age_band": "50 and over", "city": "west"}
]
veil = [json.dumps(r, sort_keys=True) for r in public_rows]
veil = ['{"age_band": "under 18", "city": "north", "id": "p1000001", "masked_phone": "***********01"}', '{"age_band": "18-29", "city": "east", "id": "p1000002", "masked_phone": "***********02"}', '{"age_band": "30-49", "city": "north", "id": "p1000003", "masked_phone": "***********03"}', '{"age_band": "50 and over", "city": "west", "id": "p1000004", "masked_phone": "***********04"}']
print("first line:", veil[0])
print("last line:", veil[-1])
print("line count:", len(veil))` }
  ]),
  S(34, [
    { set: { public_rows: [{ id: "t1000011", masked_phone: "***********01", age_band: "18-29", city: "north" }, { id: "t1000012", masked_phone: "***********02", age_band: "30-49", city: "east" }, { id: "t1000013", masked_phone: "***********03", age_band: "50 and over", city: "south" }, { id: "t1000014", masked_phone: "***********04", age_band: "under 18", city: "west" }, { id: "t1000015", masked_phone: "***********05", age_band: "18-29", city: "north" }] }, label: "five rows with other ids" }
  ], [
    `import random
public_rows = [
    {"id": "t1000001", "masked_phone": "***********01", "age_band": "18-29", "city": "north"},
    {"id": "t1000002", "masked_phone": "***********02", "age_band": "30-49", "city": "east"},
    {"id": "t1000003", "masked_phone": "***********03", "age_band": "50 and over", "city": "south"},
    {"id": "t1000004", "masked_phone": "***********04", "age_band": "under 18", "city": "west"},
    {"id": "t1000005", "masked_phone": "***********05", "age_band": "18-29", "city": "north"}
]
random.Random(11).shuffle(public_rows)
order = [r["id"] for r in public_rows]
ids2 = ["t1000001", "t1000002", "t1000003", "t1000004", "t1000005"]
random.Random(11).shuffle(ids2)
print("id order:", order)
print("same seed same order:", order == ids2)`
  ], [
    { name: "id order is fixed", code: `import random
public_rows = [
    {"id": "t1000001", "masked_phone": "***********01", "age_band": "18-29", "city": "north"},
    {"id": "t1000002", "masked_phone": "***********02", "age_band": "30-49", "city": "east"},
    {"id": "t1000003", "masked_phone": "***********03", "age_band": "50 and over", "city": "south"},
    {"id": "t1000004", "masked_phone": "***********04", "age_band": "under 18", "city": "west"},
    {"id": "t1000005", "masked_phone": "***********05", "age_band": "18-29", "city": "north"}
]
random.Random(11).shuffle(public_rows)
order = [r["id"] for r in public_rows]
ids2 = ["t1000001", "t1000002", "t1000003", "t1000004", "t1000005"]
random.Random(11).shuffle(ids2)
order = ["t1000003", "t1000001", "t1000002", "t1000005", "t1000004"]
print("id order:", order)
print("same seed same order:", order == ids2)` }
  ]),
  S(37, [
    { set: { people: [{ name: "Riley Mock", phone: "555-0100-9999", email: "riley@example.test", age: 17, score: 50, city: "East" }, { name: "Sam Test", phone: "555-0100-2222", email: "sam@example.test", age: 50, score: 70, city: "West" }, { name: "Lee Demo", phone: "555-0100-3333", email: "lee@example.test", age: 30, score: 60, city: "East" }] }, label: "three other people with ages 17, 50 and 30" }
  ], [
    `${HELPERS}
${PEOPLE6}
print("people:", len(people))
print("cities:", sorted({p["city"] for p in people}))
print("bands:", [age_band(p["age"]) for p in people])`
  ], [
    { name: "older ages fall in the wrong band", code: `${NOTOP}
${PEOPLE6}
print("people:", len(people))
print("cities:", sorted({p["city"] for p in people}))
print("bands:", [age_band(p["age"]) for p in people])` }
  ]),
  S(38, [
    { set: { people: [{ name: "Riley Mock", phone: "555-0100-9999", email: "riley@example.test", age: 17, score: 50, city: "East" }, { name: "Sam Test", phone: "555-0100-2222", email: "sam@example.test", age: 50, score: 70, city: "West" }] }, label: "two other people" }
  ], [
    `${HELPERS}
${PEOPLE6}
public_rows = [to_public_row(p) for p in people]
checked = 0
for r in public_rows:
    check_public(r)
    checked += 1
print("public rows:", len(public_rows))
print("checked rows:", checked)
print("no raw keys:", all("name" not in r and "phone" not in r for r in public_rows))`
  ], [
    { name: "checked count is fixed at 6", code: `${HELPERS}
${PEOPLE6}
public_rows = [to_public_row(p) for p in people]
checked = 0
for r in public_rows:
    check_public(r)
    checked += 1
checked = 6
print("public rows:", len(public_rows))
print("checked rows:", checked)
print("no raw keys:", all("name" not in r and "phone" not in r for r in public_rows))` }
  ]),
  S(39, [
    { set: { people: [{ name: "Riley Mock", phone: "555-0100-9999", email: "riley@example.test", age: 17, score: 50, city: "East" }, { name: "Sam Test", phone: "555-0100-2222", email: "sam@example.test", age: 50, score: 70, city: "West" }, { name: "Lee Demo", phone: "555-0100-3333", email: "lee@example.test", age: 30, score: 60, city: "East" }] }, label: "three people in two small city groups" }
  ], [
    `${HELPERS}
${PEOPLE6}
public_rows = [to_public_row(p) for p in people]
checked = 0
for r in public_rows:
    check_public(r)
    checked += 1
counts = {}
for r in public_rows:
    city = r["city"]
    counts[city] = counts.get(city, 0) + 1
visible = {}
hidden = 0
for city, count in counts.items():
    if count >= 5:
        visible[city] = count
    else:
        hidden += 1
lines = [
    f"public rows: {len(public_rows)}",
    f"checked public rows: {checked}",
    f"visible city totals: {visible}; hidden groups: {hidden}",
    f"first public row: {public_rows[0]}"
]
for line in lines:
    print(line)`
  ], [
    { name: "report lines are fixed", code: `${HELPERS}
${PEOPLE6}
public_rows = [to_public_row(p) for p in people]
checked = 0
for r in public_rows:
    check_public(r)
    checked += 1
counts = {}
for r in public_rows:
    city = r["city"]
    counts[city] = counts.get(city, 0) + 1
visible = {}
hidden = 0
for city, count in counts.items():
    if count >= 5:
        visible[city] = count
    else:
        hidden += 1
lines = [
    f"public rows: {len(public_rows)}",
    f"checked public rows: {checked}",
    f"visible city totals: {visible}; hidden groups: {hidden}",
    f"first public row: {public_rows[0]}"
]
lines = ["public rows: 6", "checked public rows: 6", "visible city totals: {'north': 5}; hidden groups: 1", "first public row: {'id': 'dda8edb4', 'masked_phone': '***********01', 'age_band': 'under 18', 'city': 'north'}"]
for line in lines:
    print(line)` }
  ])
);

/* ---------- anonymise:28 visible city totals ---------- */

const A28_ROWS = [
  { id: "r1000001", city: "north" }, { id: "r1000002", city: "north" }, { id: "r1000003", city: "north" },
  { id: "r1000004", city: "north" }, { id: "r1000005", city: "north" }, { id: "r1000006", city: "west" },
  { id: "r1000007", city: "west" }, { id: "r1000008", city: "west" }, { id: "r1000009", city: "east" },
  { id: "r1000010", city: "south" }, { id: "r1000011", city: "south" }, { id: "r1000012", city: "south" }
];
const A28_ROWS_2 = [
  { id: "a1", city: "north" }, { id: "a2", city: "north" }, { id: "a3", city: "north" },
  { id: "a4", city: "north" }, { id: "a5", city: "north" }, { id: "a6", city: "north" },
  { id: "a7", city: "east" }, { id: "a8", city: "east" }, { id: "a9", city: "east" },
  { id: "a10", city: "east" }, { id: "a11", city: "east" }, { id: "a12", city: "south" }
];
const A28_ROWS_3 = [
  { id: "b1", city: "north" }, { id: "b2", city: "north" }, { id: "b3", city: "north" }, { id: "b4", city: "north" },
  { id: "b5", city: "east" }, { id: "b6", city: "east" }, { id: "b7", city: "east" }, { id: "b8", city: "east" },
  { id: "b9", city: "south" }, { id: "b10", city: "south" }, { id: "b11", city: "south" }, { id: "b12", city: "south" }
];

const a28Good = (rows, direct) => `public_rows = ${JSON.stringify(rows)}
counts = {}
for row in public_rows:
    city = row["city"]
    counts[city] = counts.get(city, 0) + 1
visible = {}
hidden = 0
for city in sorted(counts):
${direct ? '    if counts[city] >= 5:\n        visible[city] = counts[city]' : '    count = counts[city]\n    if count >= 5:\n        visible[city] = count'}
    else:
        hidden += 1
print("counts:", counts)
print("visible totals:", visible)
print("hidden groups:", hidden)`;

SPECS.push({
  key: "anonymise:28",
  cases: [
    { set: { public_rows: A28_ROWS_2 }, label: "six north, five east and one south" },
    { set: { public_rows: A28_ROWS_3 }, label: "four each in north, east and south" }
  ],
  good: [a28Good(A28_ROWS, false), a28Good(A28_ROWS, true)],
  bad: [
    {
      name: "prints the shown counts and totals",
      code: `${a28Good(A28_ROWS, false).split('print("counts:"')[0]}print("counts: {'north': 5, 'west': 3, 'east': 1, 'south': 3}")\nprint("visible totals: {'north': 5}")\nhidden = 3\nprint("hidden groups:", hidden)`
    },
    {
      name: "only ever shows north",
      code: `public_rows = ${JSON.stringify(A28_ROWS)}
counts = {}
for row in public_rows:
    city = row["city"]
    counts[city] = counts.get(city, 0) + 1
visible = {}
hidden = 0
for city in sorted(counts):
    count = counts[city]
    if count >= 5:
        if city == "north":
            visible[city] = count
        else:
            hidden += 1
    else:
        hidden += 1
print("counts:", counts)
print("visible totals:", visible)
print("hidden groups:", hidden)`
    }
  ]
});

/* ---------- anonymise:35 clean report lines ---------- */

const A35_ROWS = [
  { id: "s2000001", city: "east" }, { id: "s2000002", city: "east" }, { id: "s2000003", city: "east" },
  { id: "s2000004", city: "east" }, { id: "s2000005", city: "east" }, { id: "s2000006", city: "east" },
  { id: "s2000007", city: "west" }, { id: "s2000008", city: "west" },
  { id: "s2000009", city: "north" }, { id: "s2000010", city: "north" }
];
const A35_ROWS_2 = [
  { id: "c1", city: "north" }, { id: "c2", city: "north" }, { id: "c3", city: "north" },
  { id: "c4", city: "north" }, { id: "c5", city: "north" },
  { id: "c6", city: "west" }, { id: "c7", city: "west" }, { id: "c8", city: "west" },
  { id: "c9", city: "west" }, { id: "c10", city: "west" }
];
const A35_ROWS_3 = [
  { id: "d1", city: "east" }, { id: "d2", city: "east" }, { id: "d3", city: "east" }, { id: "d4", city: "east" },
  { id: "d5", city: "west" }, { id: "d6", city: "west" }, { id: "d7", city: "west" }, { id: "d8", city: "west" },
  { id: "d9", city: "north" }, { id: "d10", city: "north" }
];

const a35Good = (rows, direct) => `public_rows = ${JSON.stringify(rows)}
counts = {}
for row in public_rows:
    city = row["city"]
    counts[city] = counts.get(city, 0) + 1
visible = {}
hidden = 0
for city in sorted(counts):
${direct ? '    if counts[city] >= 5:\n        visible[city] = counts[city]' : '    count = counts[city]\n    if count >= 5:\n        visible[city] = count'}
    else:
        hidden += 1
lines = [
    f"public rows: {len(public_rows)}",
    f"visible city totals: {visible}",
    f"hidden groups: {hidden}"
]
for line in lines:
    print(line)`;

SPECS.push({
  key: "anonymise:35",
  cases: [
    { set: { public_rows: A35_ROWS_2 }, label: "five north and five west" },
    { set: { public_rows: A35_ROWS_3 }, label: "four east, four west and two north" }
  ],
  good: [a35Good(A35_ROWS, false), a35Good(A35_ROWS, true)],
  bad: [
    {
      name: "prints the shown report lines",
      code: `${a35Good(A35_ROWS, false).split('lines = [')[0]}_shape = [f"public rows: {len(public_rows)}", f"visible city totals: {visible}"]\nlines = ["public rows: 10", "visible city totals: {'east': 6}", "hidden groups: 2"]\nfor line in lines:\n    print(line)`
    },
    {
      name: "only ever shows east",
      code: `public_rows = ${JSON.stringify(A35_ROWS)}
counts = {}
for row in public_rows:
    city = row["city"]
    counts[city] = counts.get(city, 0) + 1
visible = {}
hidden = 0
for city in sorted(counts):
    count = counts[city]
    if count >= 5:
        if city == "east":
            visible[city] = count
        else:
            hidden += 1
    else:
        hidden += 1
lines = [
    f"public rows: {len(public_rows)}",
    f"visible city totals: {visible}",
    f"hidden groups: {hidden}"
]
for line in lines:
    print(line)`
    }
  ]
});

/* ---------- anonymise:4 short hash and anonymise:24/30/36/40 public-view helpers ---------- */

const A4_GOOD = `import hashlib
mine = "user@example.test"
digest = hashlib.sha256(mine.encode("utf-8")).hexdigest()
short_id = digest[:8]
print(short_id, len(short_id))`;

SPECS.push({
  key: "anonymise:4",
  cases: [
    { call: 'print(len(short_id) == 8, short_id == hashlib.sha256(mine.encode("utf-8")).hexdigest()[:8])', label: "short_id is the first eight hex characters of sha256(mine)" },
    { set: { mine: "another@example.test" }, label: "mine = another@example.test" }
  ],
  good: [A4_GOOD],
  bad: [
    {
      name: "prints a fixed short id",
      code: `import hashlib
mine = "user@example.test"
digest = hashlib.sha256(mine.encode("utf-8")).hexdigest()
_ = digest[:8]
short_id = "abcd1234"
print(short_id, len(short_id))`
    }
  ]
});

const ANON_PUBLIC_GOOD = `import json
import random
${HELPERS}
${PEOPLE6}
public_rows = [to_public_row(r) for r in people]
checked = 0
for row in public_rows:
    check_public(row)
    checked += 1
counts = {}
for row in public_rows:
    counts[row["city"]] = counts.get(row["city"], 0) + 1
visible = {}
hidden = 0
for city in sorted(counts):
    if counts[city] >= 5:
        visible[city] = counts[city]
    else:
        hidden += 1
first_json = json.dumps(public_rows[0], sort_keys=True)
cities = sorted(counts)
random.Random(7).shuffle(cities)
rules = ["never print a raw name", "never print a raw phone", "hide small groups"]
bad_row = {"id": public_rows[0]["id"], "name": "Riley Sample"}
try:
    check_public(bad_row)
except ValueError as err:
    message = str(err)
print("public rows:", len(public_rows))
print("checked:", checked)
print("first json:", first_json)
print("visible totals:", visible, "hidden groups:", hidden)
print("cities:", cities)
for rule in rules:
    print("-", rule)
print("clean:", all("name" not in r and "phone" not in r for r in public_rows))
print("what you built: a private public view")`;

function anonPublicCheat() {
  let s = ANON_PUBLIC_GOOD;
  s = s.replace('    return hashlib.sha256(email.encode("utf-8")).hexdigest()[:8]', '    return "fixed123"');
  s = s.replace('    return "*" * (len(phone) - 2) + phone[-2:]', '    return "***00"');
  s = s.replace('def age_band(age):\n    if age < 18:\n        return "under 18"\n    if age < 30:\n        return "18-29"\n    if age < 50:\n        return "30-49"\n    return "50 and over"', 'def age_band(age):\n    return "18-29"');
  s = s.replace('    return {"id": short_id(row["email"]), "masked_phone": mask_phone(row["phone"]), "age_band": age_band(row["age"]), "city": row["city"]}', '    return {"id": "fixed123", "masked_phone": "***00", "age_band": "18-29", "city": "North"}');
  s = s.replace('def check_public(row):\n    if "name" in row:\n        raise ValueError("public row still has a name key")\n    if "phone" in row:\n        raise ValueError("public row still has a phone key")\n    return True', 'def check_public(row):\n    if False:\n        raise ValueError("never")\n    return True');
  s = s.replace('import hashlib', 'import hashlib\n_unused = hashlib.sha256(b"x").hexdigest()', 1);
  return s;
}

const ANON_CALLS = [
  { call: 'print(short_id("riley@example.test"))', label: 'short_id("riley@example.test")' },
  { call: 'print(mask_phone("555-0100-9999"))', label: 'mask_phone("555-0100-9999")' },
  { call: 'print(age_band(17), age_band(18), age_band(30), age_band(50), age_band(55))', label: "age_band at the band boundaries" },
  { call: 'print(to_public_row({"name": "Riley Sample", "phone": "555-0100-9999", "email": "riley@example.test", "age": 17, "score": 50, "city": "East"}))', label: "to_public_row for a 17-year-old" },
  { call: 'try:\n    check_public({"id": "x1", "name": "Riley Sample", "city": "East"})\n    print("no error")\nexcept ValueError:\n    print("raised")', label: "check_public stops a row with a name key" }
];

for (const id of [24, 30, 36, 40]) {
  SPECS.push({
    key: "anonymise:" + id,
    cases: ANON_CALLS,
    good: [ANON_PUBLIC_GOOD],
    bad: [{ name: "stub helpers return fixed values", code: anonPublicCheat() }]
  });
}

const A33_GOOD = `import json
public_rows = [
    {"id": "c1000001", "masked_phone": "***********01", "age_band": "30-49", "city": "north"},
    {"id": "c1000002", "masked_phone": "***********02", "age_band": "18-29", "city": "south"},
    {"id": "c1000003", "masked_phone": "***********03", "age_band": "50 and over", "city": "east"}
]
raw_name = "Casey Sample"
raw_phone = "555-0100-6006"
text = " ".join([json.dumps(r, sort_keys=True) for r in public_rows])
print("has raw name:", raw_name in text)
print("has raw phone:", raw_phone in text)
print("clean output:", raw_name not in text and raw_phone not in text)`;

SPECS.push({
  key: "anonymise:33",
  cases: [
    { set: { public_rows: [{ id: "x1", masked_phone: "***********99", age_band: "30-49", city: "Casey Sample" }] }, label: "a public row that leaks the raw name" },
    { set: { public_rows: [{ id: "x2", masked_phone: "555-0100-6006", age_band: "18-29", city: "south" }] }, label: "a public row that leaks the raw phone" }
  ],
  good: [A33_GOOD],
  bad: [
    {
      name: "prints the shown scan result",
      code: `import json
public_rows = [{"id": "c1000001", "masked_phone": "***********01", "age_band": "30-49", "city": "north"}]
raw_name = "Casey Sample"
raw_phone = "555-0100-6006"
text = " ".join([json.dumps(r, sort_keys=True) for r in public_rows])
_required = 'print("has raw name:", raw_name in text)'
_clean = 'print("clean output:", raw_name not in text and raw_phone not in text)'
print("has raw name:", False)
print("has raw phone:", False)
print("clean output:", True)`
    }
  ]
});
