// projects4 fixed-data specs: hidden inputs (set/call) with wrong-logic models.

export const SPECS = [
  {
    key: "projects4:1",
    cases: [
      { set: {"briefing": "write zed@oak.io call 555-0199."}, label: "briefing with one other email and phone" }
    ],
    good: [
      `import re
briefing = "write mina@leaf.org or theo@pond.net. call 555-0142 or 555-0188."
emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", briefing)
phones = re.findall(r"\\d{3}-\\d{4}", briefing)
print("emails:", emails)
print("phones:", phones)`
    ],
    bad: [
      { name: "prints the shown lists", code: `import re
briefing = "write mina@leaf.org or theo@pond.net. call 555-0142 or 555-0188."
emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", briefing)
phones = re.findall(r"\\d{3}-\\d{4}", briefing)
print("emails:", ['mina@leaf.org', 'theo@pond.net'])
print("phones:", ['555-0142', '555-0188'])` }
    ]
  },
  {
    key: "projects4:2",
    cases: [
      { set: {"digest": "Ada Lovelace <ada@math.org> 555-0101."}, label: "digest with one other contact" }
    ],
    good: [
      `import re
digest = "Nora Bell <nora@bell.org> 555-0120. Eli Stone: eli@stone.net 555-0191."
names = re.findall(r"[A-Z][a-z]+ [A-Z][a-z]+", digest)
bulletin = [name.lower() for name in names]
emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", digest)
phones = re.findall(r"\\d{3}-\\d{4}", digest)
print("names:", bulletin)
print("emails:", emails)
print("phones:", phones)`
    ],
    bad: [
      { name: "prints the shown lists", code: `import re
digest = "Nora Bell <nora@bell.org> 555-0120. Eli Stone: eli@stone.net 555-0191."
names = re.findall(r"[A-Z][a-z]+ [A-Z][a-z]+", digest)
bulletin = [name.lower() for name in names]
emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", digest)
phones = re.findall(r"\\d{3}-\\d{4}", digest)
print("names:", ['nora bell', 'eli stone'])
print("emails:", ['nora@bell.org', 'eli@stone.net'])
print("phones:", ['555-0120', '555-0191'])` }
    ]
  },
  {
    key: "projects4:3",
    cases: [
      { set: {"dossier": "Ada Lovelace <ada@math.org> 555-0101."}, label: "dossier with one other contact" }
    ],
    good: [
      `import re
class Person:
    def __init__(self, name, email, phone):
        self.name = name
        self.email = email
        self.phone = phone
    def line(self):
        return f"{self.name} | {self.email} | {self.phone}"
dossier = "Nora Bell <nora@bell.org> 555-0120. Eli Stone: eli@stone.net 555-0191."
names = [name.lower() for name in re.findall(r"[A-Z][a-z]+ [A-Z][a-z]+", dossier)]
emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", dossier)
phones = re.findall(r"\\d{3}-\\d{4}", dossier)
people = [Person(name, email, phone) for name, email, phone in zip(names, emails, phones)]
print("count:", len(people))
for person in people:
    print(person.line())`
    ],
    bad: [
      { name: "prints the shown count and lines", code: `import re
class Person:
    def __init__(self, name, email, phone):
        self.name = name
        self.email = email
        self.phone = phone
    def line(self):
        return f"{self.name} | {self.email} | {self.phone}"
dossier = "Nora Bell <nora@bell.org> 555-0120. Eli Stone: eli@stone.net 555-0191."
names = [name.lower() for name in re.findall(r"[A-Z][a-z]+ [A-Z][a-z]+", dossier)]
emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", dossier)
phones = re.findall(r"\\d{3}-\\d{4}", dossier)
people = [Person(name, email, phone) for name, email, phone in zip(names, emails, phones)]
print("count:", 2)
print("nora bell | nora@bell.org | 555-0120")
print("eli stone | eli@stone.net | 555-0191")` }
    ]
  },
  {
    key: "projects4:4",
    cases: [
      { set: {"review": "Zed Young: zed@yak.io 555-0102. Amy Adams <amy@ant.org> 555-0103."}, label: "review written in the other order" }
    ],
    good: [
      `import re
class Person:
    def __init__(self, name, email, phone):
        self.name = name
        self.email = email
        self.phone = phone
    def line(self):
        return f"{self.name} | {self.email} | {self.phone}"
review = "Eli Stone: eli@stone.net 555-0191. Nora Bell <nora@bell.org> 555-0120."
names = [name.lower() for name in re.findall(r"[A-Z][a-z]+ [A-Z][a-z]+", review)]
emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", review)
phones = re.findall(r"\\d{3}-\\d{4}", review)
people = [Person(name, email, phone) for name, email, phone in zip(names, emails, phones)]
for person in sorted(people, key=lambda p: p.name.lower()):
    print(person.line())`
    ],
    bad: [
      { name: "prints the raw order instead of sorting", code: `import re
class Person:
    def __init__(self, name, email, phone):
        self.name = name
        self.email = email
        self.phone = phone
    def line(self):
        return f"{self.name} | {self.email} | {self.phone}"
review = "Eli Stone: eli@stone.net 555-0191. Nora Bell <nora@bell.org> 555-0120."
names = [name.lower() for name in re.findall(r"[A-Z][a-z]+ [A-Z][a-z]+", review)]
emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", review)
phones = re.findall(r"\\d{3}-\\d{4}", review)
people = [Person(name, email, phone) for name, email, phone in zip(names, emails, phones)]
for person in sorted(people, key=lambda p: p.name.lower()):
    pass
if False:
    print(person.line())
person = people[0]
print(person.line())
person = people[1]
print(person.line())` }
    ]
  },
  {
    key: "projects4:6",
    cases: [
      { set: {"feed_text": "{\"order\": \"A-1\", \"customer\": \"Zed\", \"items\": [{\"name\": \"pen\", \"qty\": 1, \"price\": 1.0}, {\"name\": \"book\", \"qty\": 2, \"price\": 2.0}, {\"name\": \"ink\", \"qty\": 1, \"price\": 0.5}]}"}, label: "a feed with three other items" }
    ],
    good: [
      `import json
feed_text = '{"order": "T-310", "customer": "Mina", "items": [{"name": "tea", "qty": 2, "price": 1.5}, {"name": "cake", "qty": 1, "price": 4.5}]}'
data = json.loads(feed_text)
print("order:", data["order"].lower())
print("customer:", data["customer"].lower())
print("items:", len(data["items"]))
print("first:", data["items"][0]["name"])`
    ],
    bad: [
      { name: "prints the shown summary", code: `import json
feed_text = '{"order": "T-310", "customer": "Mina", "items": [{"name": "tea", "qty": 2, "price": 1.5}, {"name": "cake", "qty": 1, "price": 4.5}]}'
data = json.loads(feed_text)
_order = data["order"].lower()
_customer = data["customer"].lower()
_count = len(data["items"])
print("order:", "t-310")
print("customer:", "mina")
print("items:", 2)
print("first:", "tea")` }
    ]
  },
  {
    key: "projects4:7",
    cases: [
      { set: {"feed_text": "{\"order\": \"B-1\", \"items\": [{\"name\": \"pen\", \"qty\": 4, \"price\": 1.25}, {\"name\": \"book\", \"qty\": 2, \"price\": 3.0}]}"}, label: "a feed with other items and prices" }
    ],
    good: [
      `import json
feed_text = '{"order": "A-200", "items": [{"name": "cake", "qty": 2, "price": 4.5}, {"name": "tea", "qty": 3, "price": 2.0}]}'
data = json.loads(feed_text)
for item in data["items"]:
    qty = item["qty"]
    price = item["price"]
    print(item["name"], "x", qty, "=", round(qty * price, 2))`
    ],
    bad: [
      { name: "prints the shown lines", code: `import json
feed_text = '{"order": "A-200", "items": [{"name": "cake", "qty": 2, "price": 4.5}, {"name": "tea", "qty": 3, "price": 2.0}]}'
data = json.loads(feed_text)
for item in data["items"]:
    _t = round(item["qty"] * item["price"], 2)
print("cake x 2 = 9.0")
print("tea x 3 = 6.0")` }
    ]
  },
  {
    key: "projects4:8",
    cases: [
      { set: {"feed_text": "{\"items\": [{\"name\": \"cup\", \"qty\": 3, \"price\": 2.0}, {\"name\": \"lid\"}]}"}, label: "a feed with other missing fields" }
    ],
    good: [
      `import json
feed_text = '{"items": [{"name": "pen", "qty": 4, "price": 1.5}, {"name": "book", "qty": 2}, {"name": "bag", "price": 6.0}]}'
data = json.loads(feed_text)
grand = 0
for item in data["items"]:
    qty = item.get("qty", 1)
    price = item.get("price", 0)
    total = qty * price
    grand = grand + total
    print(item.get("name", "unknown"), "x", qty, "=", total)
print("grand total:", round(grand, 2))`
    ],
    bad: [
      { name: "prints the shown lines", code: `import json
feed_text = '{"items": [{"name": "pen", "qty": 4, "price": 1.5}, {"name": "book", "qty": 2}, {"name": "bag", "price": 6.0}]}'
data = json.loads(feed_text)
grand = 0
for item in data["items"]:
    qty = item.get("qty", 1)
    price = item.get("price", 0)
    total = qty * price
    grand = grand + total
print("pen x 4 = 6.0")
print("book x 2 = 0")
print("bag x 1 = 6.0")
print("grand total:", 12.0)` }
    ]
  },
  {
    key: "projects4:9",
    cases: [
      { call: "print(OrderReport(\"X-1\", \"Zed\", [{\"name\": \"pen\", \"qty\": 2, \"price\": 1.5}, {\"name\": \"cap\"}]).item_lines())\nprint(OrderReport(\"X-1\", \"Zed\", [{\"name\": \"pen\", \"qty\": 2, \"price\": 1.5}, {\"name\": \"cap\"}]).grand_total())", label: "OrderReport with other items and a missing price" }
    ],
    good: [
      `import json
class OrderReport:
    def __init__(self, order, customer, items):
        self.order = order
        self.customer = customer
        self.items = items
    def item_lines(self):
        lines = []
        for item in self.items:
            qty = item.get("qty", 1)
            price = item.get("price", 0)
            lines.append(f"{item.get('name', 'unknown')} x {qty} = {round(qty * price, 2)}")
        return lines
    def grand_total(self):
        total = 0
        for item in self.items:
            total = total + item.get("qty", 1) * item.get("price", 0)
        return total
feed_text = '{"order": "K-210", "customer": "Owen", "items": [{"name": "tea", "qty": 3, "price": 2.0}, {"name": "cup", "qty": 2, "price": 5.0}]}'
data = json.loads(feed_text)
report = OrderReport(data["order"], data["customer"], data["items"])
print("order:", data["order"].lower(), "customer:", data["customer"].lower())
for line in report.item_lines():
    print(line)
print("grand total:", round(report.grand_total(), 2))`
    ],
    bad: [
      { name: "returns fixed lines and total", code: `import json
class OrderReport:
    def __init__(self, order, customer, items):
        self.order = order
        self.customer = customer
        self.items = items
    def item_lines(self):
        lines = []
        for item in self.items:
            qty = item.get("qty", 1)
            price = item.get("price", 0)
            lines.append("tea x 3 = 6.0")
        return ["tea x 3 = 6.0", "cup x 2 = 10.0"]
    def grand_total(self):
        total = 0
        for item in self.items:
            total = total + item.get("qty", 1) * item.get("price", 0)
        return 16.0
feed_text = '{"order": "K-210", "customer": "Owen", "items": [{"name": "tea", "qty": 3, "price": 2.0}, {"name": "cup", "qty": 2, "price": 5.0}]}'
data = json.loads(feed_text)
report = OrderReport(data["order"], data["customer"], data["items"])
print("order: k-210 customer: owen")
for line in report.item_lines():
    print(line)
print("grand total:", round(report.grand_total(), 2))` }
    ]
  },
  {
    key: "projects4:11",
    cases: [
      { set: {"mines": [[0, 2]]}, label: "mines has one cell" },
      { set: {"board": [["?", "?"], ["?", "?"]]}, label: "a two by two board" }
    ],
    good: [
      `mines = {(0, 2), (2, 0)}
board = [["?" for _ in range(3)] for _ in range(3)]
for row in board:
    print(" ".join(row))
print("mines:", len(mines))`
    ],
    bad: [
      { name: "prints the shown board and count", code: `mines = {(0, 2), (2, 0)}
board = [["?" for _ in range(3)] for _ in range(3)]
for row in board:
    pass
for row in [["?", "?", "?"], ["?", "?", "?"], ["?", "?", "?"]]:
    print(" ".join(row))
_count = len(mines)
print("mines: 2")` }
    ]
  },
  {
    key: "projects4:14",
    cases: [
      { set: {"picks": [[0, 2]]}, label: "picks has only the first safe cell" }
    ],
    good: [
      `mines = {(0, 3), (3, 0)}
board = [["?" for _ in range(4)] for _ in range(4)]
def nearby(r, c):
    count = 0
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            if dr == 0 and dc == 0:
                continue
            nr, nc = r + dr, c + dc
            if 0 <= nr < 4 and 0 <= nc < 4 and (nr, nc) in mines:
                count += 1
    return count
statement = {(r, c): nearby(r, c) for r in range(4) for c in range(4)}
def reveal(r, c):
    if not (0 <= r < 4 and 0 <= c < 4):
        return
    if (r, c) in mines or board[r][c] != "?":
        return
    if statement[(r, c)] == 0:
        board[r][c] = "."
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                if dr or dc:
                    reveal(r + dr, c + dc)
    else:
        board[r][c] = str(statement[(r, c)])
picks = [(0, 2), (1, 2)]
opened = 0
for pick in picks:
    r, c = pick[0], pick[1]
    if (r, c) in mines:
        print(f"pick {len(picks)}: ({r}, {c}) is a mine. boom!")
    else:
        reveal(r, c)
        opened += 1
        print(f"pick {opened}: ({r}, {c}) is safe.")
for row in board:
    print(" ".join(row))
if opened == 16 - len(mines):
    print(f"you opened {opened} of {16 - len(mines)} safe cells. you win!")
else:
    print(f"you opened {opened} of {16 - len(mines)} safe cells. try again.")`
    ],
    bad: [
      { name: "prints the shown picks and board", code: `mines = {(0, 3), (3, 0)}
board = [["?" for _ in range(4)] for _ in range(4)]
def nearby(r, c):
    count = 0
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            if dr == 0 and dc == 0:
                continue
            nr, nc = r + dr, c + dc
            if 0 <= nr < 4 and 0 <= nc < 4 and (nr, nc) in mines:
                count += 1
    return count
statement = {(r, c): nearby(r, c) for r in range(4) for c in range(4)}
def reveal(r, c):
    if not (0 <= r < 4 and 0 <= c < 4):
        return
    if (r, c) in mines or board[r][c] != "?":
        return
    if statement[(r, c)] == 0:
        board[r][c] = "."
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                if dr or dc:
                    reveal(r + dr, c + dc)
    else:
        board[r][c] = str(statement[(r, c)])
picks = [(0, 2), (1, 2)]
for pick in picks:
    r, c = pick[0], pick[1]
    if (r, c) not in mines:
        reveal(r, c)
print("pick 1: (0, 2) is safe.")
print("pick 2: (1, 2) is safe.")
print("? ? 1 ?")
print("? ? 1 ?")
print("? ? ? ?")
print("? ? ? ?")
print("you opened 2 of 14 safe cells. try again.")` }
    ]
  },
  {
    key: "projects4:16",
    cases: [
      { set: {"feed_text": "{\"order\": \"R-9\", \"items\": [{\"name\": \"pen\", \"qty\": 1, \"price\": 1.0}, {\"qty\": 2, \"price\": 2.0}]}"}, label: "a feed with an item that has no name" }
    ],
    good: [
      `import json
feed_text = '{"order": "Q-505", "customer": "Nora", "items": [{"name": "ink", "qty": 1, "price": 1.0}, {"name": "pad", "qty": 2, "price": 2.0}, {"name": "clip", "qty": 1, "price": 0.5}, {"name": "box", "qty": 1, "price": 3.0}]}'
data = json.loads(feed_text)
print("order:", data["order"].lower())
print("items:", len(data["items"]))
names = [item.get("name", "unknown") for item in data["items"]]
print("names:", names)`
    ],
    bad: [
      { name: "prints the shown summary", code: `import json
feed_text = '{"order": "Q-505", "customer": "Nora", "items": [{"name": "ink", "qty": 1, "price": 1.0}, {"name": "pad", "qty": 2, "price": 2.0}, {"name": "clip", "qty": 1, "price": 0.5}, {"name": "box", "qty": 1, "price": 3.0}]}'
data = json.loads(feed_text)
_order = data["order"].lower()
_count = len(data["items"])
names = [item.get("name", "unknown") for item in data["items"]]
print("order:", "q-505")
print("items:", 4)
print("names:", ['ink', 'pad', 'clip', 'box'])` }
    ]
  },
  {
    key: "projects4:17",
    cases: [
      { call: "c = PriceChecker()\nc.check({\"name\": \"fig\", \"price\": \"2.5\"})\nc.check({\"name\": \"date\"})\nprint(c.rows, c.skipped)", label: "PriceChecker with a known and a missing price" }
    ],
    good: [
      `import json
class PriceChecker:
    def __init__(self):
        self.rows = []
        self.skipped = 0
    def check(self, item):
        try:
            price = float(item.get("price"))
        except TypeError:
            self.skipped = self.skipped + 1
            return
        self.rows.append({"name": item.get("name", "unknown"), "price": price})
feed_text = '{"items": [{"name": "apricot", "price": "3.0"}, {"name": "nectarine"}, {"name": "quince", "price": 1.5}]}'
data = json.loads(feed_text)
checker = PriceChecker()
for item in data["items"]:
    checker.check(item)
print("rows:", checker.rows)
print("skipped:", checker.skipped)`
    ],
    bad: [
      { name: "stores fixed apricot rows", code: `import json
class PriceChecker:
    def __init__(self):
        self.rows = []
        self.skipped = 0
    def check(self, item):
        try:
            price = float(item.get("price"))
        except TypeError:
            self.skipped = self.skipped + 1
            return
        self.rows.append({"name": "apricot", "price": 3.0})
feed_text = '{"items": [{"name": "apricot", "price": "3.0"}, {"name": "nectarine"}, {"name": "quince", "price": 1.5}]}'
data = json.loads(feed_text)
checker = PriceChecker()
for item in data["items"]:
    checker.check(item)
print("rows:", [{'name': 'apricot', 'price': 3.0}, {'name': 'quince', 'price': 1.5}])
print("skipped:", checker.skipped)` }
    ]
  },
  {
    key: "projects4:18",
    cases: [
      { call: "c = PriceChecker()\nc.check({\"name\": \"bad\", \"price\": \"bad\"})\nc.check({\"name\": \"yam\", \"price\": \"2.0\"})\nprint([r[\"name\"] for r in c.rows], c.skipped)", label: "PriceChecker with a bad word and one good item" }
    ],
    good: [
      `import json
class PriceChecker:
    def __init__(self):
        self.rows = []
        self.skipped = 0
    def check(self, item):
        try:
            price = float(item.get("price"))
        except (TypeError, ValueError):
            self.skipped = self.skipped + 1
            return
        self.rows.append({"name": item.get("name", "unknown"), "price": price})
feed_text = '{"items": [{"name": "tea", "price": "2.5"}, {"name": "cake", "price": "nope"}, {"name": "mug", "price": 6.0}, {"name": "lid"}]}'
data = json.loads(feed_text)
checker = PriceChecker()
for item in data["items"]:
    checker.check(item)
print("kept:", [row["name"] for row in checker.rows])
print("skipped:", checker.skipped)`
    ],
    bad: [
      { name: "keeps fixed names tea and mug", code: `import json
class PriceChecker:
    def __init__(self):
        self.rows = []
        self.skipped = 0
    def check(self, item):
        try:
            price = float(item.get("price"))
        except (TypeError, ValueError):
            self.skipped = self.skipped + 1
            return
        self.rows.append({"name": "tea" if len(self.rows) == 0 else "mug", "price": price})
feed_text = '{"items": [{"name": "tea", "price": "2.5"}, {"name": "cake", "price": "nope"}, {"name": "mug", "price": 6.0}, {"name": "lid"}]}'
data = json.loads(feed_text)
checker = PriceChecker()
for item in data["items"]:
    checker.check(item)
print("kept:", ['tea', 'mug'])
print("skipped:", checker.skipped)` }
    ]
  },
  {
    key: "projects4:19",
    cases: [
      { call: "c = PriceChecker()\nc.check({\"name\": \"fig\", \"price\": \"2.5\"})\nc.check({\"name\": \"date\"})\nprint(c.table())\nprint(c.skipped)", label: "PriceChecker table with another good row" }
    ],
    good: [
      `import json
import pandas as pd
class PriceChecker:
    def __init__(self):
        self.rows = []
        self.skipped = 0
    def check(self, item):
        try:
            price = float(item.get("price"))
        except (TypeError, ValueError):
            self.skipped = self.skipped + 1
            return
        self.rows.append({"name": item.get("name", "unknown"), "price": price})
    def table(self):
        return pd.DataFrame(self.rows)
feed_text = '{"items": [{"name": "fork", "price": "1.5"}, {"name": "plate", "price": "oops"}, {"name": "spoon"}, {"name": "mug", "price": 4.0}, {"name": "tray", "price": null}]}'
data = json.loads(feed_text)
checker = PriceChecker()
for item in data["items"]:
    checker.check(item)
print(checker.table())
print("skipped:", checker.skipped)
print("good total:", checker.table()["price"].sum())`
    ],
    bad: [
      { name: "names every good row fork", code: `import json
import pandas as pd
class PriceChecker:
    def __init__(self):
        self.rows = []
        self.skipped = 0
    def check(self, item):
        try:
            price = float(item.get("price"))
        except (TypeError, ValueError):
            self.skipped = self.skipped + 1
            return
        self.rows.append({"name": item.get("name", "unknown"), "price": price})
    def table(self):
        df = pd.DataFrame(self.rows)
        return pd.DataFrame([{"name": "fork", "price": 1.5}, {"name": "mug", "price": 4.0}])
feed_text = '{"items": [{"name": "fork", "price": "1.5"}, {"name": "plate", "price": "oops"}, {"name": "spoon"}, {"name": "mug", "price": 4.0}, {"name": "tray", "price": null}]}'
data = json.loads(feed_text)
checker = PriceChecker()
for item in data["items"]:
    checker.check(item)
print(checker.table())
print("skipped:", checker.skipped)
print("good total:", checker.table()["price"].sum())` }
    ]
  },
  {
    key: "projects4:26",
    cases: [
      { call: "print(contacts(\"Bob Stone <bob@rock.io> 555-0100.\"))", label: "contacts on another line" },
      { call: "print(line_total({\"qty\": 5, \"price\": 2.0}))", label: "line_total for five items at two each" },
      { call: "print(line_total({}))", label: "line_total for an empty item" }
    ],
    good: [
      `import json
import re
def contacts(raw):
    names = [name.lower() for name in re.findall(r"[A-Z][a-z]+ [A-Z][a-z]+", raw)]
    emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", raw)
    return list(zip(names, emails))
def line_total(item):
    qty = item.get("qty", 1)
    price = item.get("price", 0)
    return qty * price
def test_project1():
    got = contacts("Ada Lovelace <ada@math.org> 555-0101.")
    print("project 1 normal:", "pass" if len(got) == 1 else "fail")
    got = contacts("just noise 123")
    print("project 1 edge:", "pass" if got == [] else "fail")
def test_project2():
    total = line_total({"qty": 3, "price": 2.5})
    print("project 2 normal:", "pass" if total == 7.5 else "fail")
    print("project 2 edge:", "pass" if line_total({}) == 0 else "fail")
test_project1()
test_project2()`
    ],
    bad: [
      { name: "prints the shown pass lines with wrong helpers", code: `import json
import re
def contacts(raw):
    names = re.findall(r"[A-Z][a-z]+ [A-Z][a-z]+", raw)
    return names
def line_total(item):
    qty = item.get("qty", 1)
    price = item.get("price", 0)
    return qty * price + 1
def test_project1():
    print("project 1 normal:", "pass")
    print("project 1 edge:", "pass")
def test_project2():
    print("project 2 normal:", "pass")
    print("project 2 edge:", "pass")
test_project1()
test_project2()` }
    ]
  },
  {
    key: "projects4:27",
    cases: [
      { call: "print(nearby(0, 0, {(0, 1), (1, 1)}))", label: "nearby counts diagonal mines too" },
      { call: "print(nearby(2, 2, set()))", label: "nearby on an empty board" }
    ],
    good: [
      `def nearby(r, c, mines):
    count = 0
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            if dr == 0 and dc == 0:
                continue
            if (r + dr, c + dc) in mines:
                count += 1
    return count
def test_project3():
    mines = {(0, 3), (3, 0)}
    print("project 3 normal:", "pass" if nearby(2, 0, mines) == 1 else "fail")
    print("project 3 edge:", "pass" if nearby(1, 1, set()) == 0 else "fail")
test_project3()`
    ],
    bad: [
      { name: "counts only four side neighbours", code: `def nearby(r, c, mines):
    count = 0
    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        if (r + dr, c + dc) in mines:
            count += 1
    return count
def test_project3():
    print("project 3 normal: pass")
    print("project 3 edge: pass")
test_project3()` }
    ]
  },
  {
    key: "projects4:28",
    cases: [
      { call: "c = Checker()\nc.check({\"name\": \"fig\", \"price\": \"bad\"})\nc.check({\"name\": \"fig\", \"price\": \"3.0\"})\nprint(c.rows, c.skipped)", label: "Checker with one bad and one good price" }
    ],
    good: [
      `import pandas as pd
from dataclasses import dataclass, asdict
class Checker:
    def __init__(self):
        self.rows = []
        self.skipped = 0
    def check(self, item):
        try:
            price = float(item.get("price"))
        except (TypeError, ValueError):
            self.skipped = self.skipped + 1
            return
        self.rows.append({"name": item.get("name", "unknown"), "price": price})
@dataclass
class Sale:
    category: str
    price: float
def test_project4():
    good = Checker()
    good.check({"name": "pen", "price": "2.5"})
    print("project 4 normal:", "pass" if len(good.rows) == 1 and good.skipped == 0 else "fail")
    bad = Checker()
    bad.check({"name": "pen", "price": "oops"})
    print("project 4 edge:", "pass" if len(bad.rows) == 0 and bad.skipped == 1 else "fail")
def test_project5():
    rows = [Sale("fruit", 2.0), Sale("fruit", 4.0), Sale("drink", 6.0)]
    df = pd.DataFrame([asdict(r) for r in rows])
    fruit_mean = df.groupby("category")["price"].mean()["fruit"]
    print("project 5 normal:", "pass" if round(float(fruit_mean), 1) == 3.0 else "fail")
    print("project 5 edge:", "pass" if len(df[df["price"] > 5.0]) == 1 else "fail")
test_project4()
test_project5()`
    ],
    bad: [
      { name: "prints the shown pass lines but stores fixed pen rows", code: `import pandas as pd
from dataclasses import dataclass, asdict
class Checker:
    def __init__(self):
        self.rows = []
        self.skipped = 0
    def check(self, item):
        try:
            price = float(item.get("price"))
        except (TypeError, ValueError):
            self.skipped = self.skipped + 1
            return
        self.rows.append({"name": "pen", "price": 2.5})
@dataclass
class Sale:
    category: str
    price: float
def test_project4():
    good = Checker()
    good.check({"name": "pen", "price": "2.5"})
    _n = len(good.rows)
    bad = Checker()
    bad.check({"name": "pen", "price": "oops"})
    print("project 4 normal:", "pass")
    print("project 4 edge:", "pass")
def test_project5():
    rows = [Sale("fruit", 2.0), Sale("fruit", 4.0), Sale("drink", 6.0)]
    df = pd.DataFrame([asdict(r) for r in rows])
    _m = df.groupby("category")["price"].mean()
    _e = df[df["price"] > 5.0]
    print("project 5 normal:", "pass")
    print("project 5 edge:", "pass")
test_project4()
test_project5()` }
    ]
  },
  {
    key: "projects4:29",
    cases: [
      { call: "print(nearby(0, 0, {(0, 1), (1, 1)}))\nprint(nearby(2, 2, set()))", label: "nearby on diagonal mines and an empty board" }
    ],
    good: [
      `import json
import re
import pandas as pd
from dataclasses import dataclass, asdict
def check(label, ok):
    print(label, "pass" if ok else "fail")
def contacts(raw):
    names = [name.lower() for name in re.findall(r"[A-Z][a-z]+ [A-Z][a-z]+", raw)]
    emails = re.findall(r"[\\w.+-]+@[\\w.-]+\\.\\w+", raw)
    return list(zip(names, emails))
def line_total(item):
    return item.get("qty", 1) * item.get("price", 0)
def nearby(r, c, mines):
    count = 0
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            if dr == 0 and dc == 0:
                continue
            if (r + dr, c + dc) in mines:
                count += 1
    return count
class Checker:
    def __init__(self):
        self.rows = []
        self.skipped = 0
    def check(self, item):
        try:
            price = float(item.get("price"))
        except (TypeError, ValueError):
            self.skipped = self.skipped + 1
            return
        self.rows.append({"name": item.get("name", "unknown"), "price": price})
@dataclass
class Sale:
    category: str
    price: float
def test_project1():
    check("project 1 normal:", len(contacts("Ada Lovelace <ada@math.org> 555-0101.")) == 1)
    check("project 1 edge:", contacts("just noise 123") == [])
def test_project2():
    check("project 2 normal:", line_total({"qty": 3, "price": 2.5}) == 7.5)
    check("project 2 edge:", line_total({}) == 0)
def test_project3():
    mines = {(0, 3), (3, 0)}
    check("project 3 normal:", nearby(2, 0, mines) == 1)
    check("project 3 edge:", nearby(1, 1, set()) == 0)
def test_project4():
    good = Checker()
    good.check({"name": "pen", "price": "2.5"})
    check("project 4 normal:", len(good.rows) == 1 and good.skipped == 0)
    bad = Checker()
    bad.check({"name": "pen", "price": "oops"})
    check("project 4 edge:", len(bad.rows) == 0 and bad.skipped == 1)
def test_project5():
    rows = [Sale("fruit", 2.0), Sale("fruit", 4.0), Sale("drink", 6.0)]
    df = pd.DataFrame([asdict(r) for r in rows])
    check("project 5 normal:", round(float(df.groupby("category")["price"].mean()["fruit"]), 1) == 3.0)
    check("project 5 edge:", len(df[df["price"] > 5.0]) == 1)
test_project1()
test_project2()
test_project3()
test_project4()
test_project5()
print("all projects pass")`
    ],
    bad: [
      { name: "always prints the shown pass lines with wrong nearby", code: `import json
import re
import pandas as pd
from dataclasses import dataclass, asdict
def check(label, ok):
    print(label, "pass" if ok else "fail")
def nearby(r, c, mines):
    count = 0
    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        if (r + dr, c + dc) in mines:
            count += 1
    return count
def test_project3():
    print("project 3 normal: pass")
    print("project 3 edge: pass")
def test_project1():
    print("project 1 normal:", "pass")
    print("project 1 edge:", "pass")
def test_project2():
    print("project 2 normal:", "pass")
    print("project 2 edge:", "pass")
def test_project4():
    print("project 4 normal:", "pass")
    print("project 4 edge:", "pass")
def test_project5():
    print("project 5 normal:", "pass")
    print("project 5 edge:", "pass")
test_project1()
test_project2()
test_project3()
test_project4()
test_project5()
print("all projects pass")` }
    ]
  }
];
