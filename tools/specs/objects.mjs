// Logic specs for the objects unit (build 204 B-050 and build 205 B-061).
// objects:28 is in tools/logic-specs.mjs. objects:1 (print-only), objects:2 and
// objects:24 (require-lock) are in tools/out-only/objects.json.
const O30_GOOD = `class Ticket:
    def __init__(self, age):
        if age < 0:
            raise ValueError("age must be 0 or more")
        self.age = age
try:
    Ticket(-2)
except ValueError:
    print("bad age")`;

// Wrong: raises for every age.
const O30_BAD = `class Ticket:
    def __init__(self, age):
        raise ValueError("age must be 0 or more")
try:
    Ticket(-2)
except ValueError:
    print("bad age")`;

const O36_GOOD = `class Store:
    def __init__(self):
        self.rows = []
    def add(self, name, price):
        self.rows.append({"name": name, "price": price})
    def cheap(self):
        keep = []
        for row in self.rows:
            if row["price"] < 5:
                keep.append(row["name"])
        return keep
s = Store()
s.add("pen", 2)
s.add("book", 8)
s.add("bag", 3)
print(s.cheap())`;

// Wrong: uses <= 5 (a row at exactly 5 is listed as cheap).
const O36_BAD = O36_GOOD.replace('row["price"] < 5', 'row["price"] <= 5');

export const SPECS = [
  {
    key: "objects:3",
    cases: [{ call: "Door().open()", expect: "door opens", label: "Door().open()" }],
    good: [`class Door:
    def open(self):
        print("door opens")

one = Door()
one.open()`],
    bad: [{ name: "prints the text outside the method", code: `class Door:
    def open(self):
        pass

one = Door()
print("door opens")` }]
  },
  {
    key: "objects:4",
    cases: [{ call: "print(Lamp().bright)", expect: "7", label: "Lamp().bright" }],
    good: [`class Lamp:
    def __init__(self):
        self.bright = 7

lamp = Lamp()
print(lamp.bright)`],
    bad: [{ name: "stores 3 after storing 7 and prints 7", code: `class Lamp:
    def __init__(self):
        self.bright = 7
        self.bright = 3

lamp = Lamp()
print("7")` }]
  },
  {
    key: "objects:6",
    cases: [
      { call: "print(Box(99).weight)", expect: "99", label: "Box(99).weight" },
      { call: "print(Box(0).weight)", expect: "0", label: "Box(0).weight" }
    ],
    good: [`class Box:
    def __init__(self, weight):
        self.weight = weight

box = Box(12)
print(box.weight)`],
    bad: [{ name: "always stores 12", code: `class Box:
    def __init__(self, weight):
        self.weight = 12

print("12")` }]
  },
  {
    key: "objects:7",
    cases: [{ call: "Book(13).show()", expect: "pages 13", label: "Book(13).show()" }],
    good: [`class Book:
    def __init__(self, pages):
        self.pages = pages
    def show(self):
        print(f"pages {self.pages}")

Book(40).show()`],
    bad: [{ name: "show prints pages 40 for every book", code: `class Book:
    def __init__(self, pages):
        self.pages = pages
    def show(self):
        print("pages 40")

Book(40).show()` }]
  },
  {
    key: "objects:8",
    cases: [{ call: "c = Counter(10)\nc.bump()\nprint(c.count)", expect: "12", label: "Counter(10) after one bump" }],
    good: [`class Counter:
    def __init__(self, count):
        self.count = count
    def bump(self):
        self.count = self.count + 2

one = Counter(5)
one.bump()
print(one.count)`],
    bad: [{ name: "adds 1 unless the count starts at 5", code: `class Counter:
    def __init__(self, count):
        self.count = count
    def bump(self):
        if self.count == 5:
            self.count = self.count + 2
        else:
            self.count = self.count + 1

one = Counter(5)
one.bump()
print(one.count)` }]
  },
  {
    key: "objects:9",
    cases: [
      { call: "print(Ticket(7).triple())", expect: "21", label: "Ticket(7).triple()" },
      { call: "print(Ticket(0).triple())", expect: "0", label: "Ticket(0).triple()" }
    ],
    good: [`class Ticket:
    def __init__(self, price):
        self.price = price
    def triple(self):
        return self.price * 3

print(Ticket(5).triple())`],
    bad: [{ name: "triples only the price 5", code: `class Ticket:
    def __init__(self, price):
        self.price = price
    def triple(self):
        if self.price == 5:
            return self.price * 3
        return 0

print(Ticket(5).triple())` }]
  },
  {
    key: "objects:11",
    cases: [
      { call: "p = Plant(10)\np.grow()\nprint(p.leaves)", expect: "11", label: "Plant(10) after grow" },
      { call: "p = Plant(2)\np.grow()\nprint(p.leaves)", expect: "3", label: "Plant(2) after grow" }
    ],
    good: [`class Plant:
    def __init__(self, leaves):
        self.leaves = leaves
    def grow(self):
        self.leaves = self.leaves + 1

a = Plant(4)
teapot = Plant(7)
a.grow()
print(a.leaves)
print(teapot.leaves)`],
    bad: [{ name: "grows only the plant with 4 leaves", code: `class Plant:
    def __init__(self, leaves):
        self.leaves = leaves
    def grow(self):
        if self.leaves == 4:
            self.leaves = self.leaves + 1

a = Plant(4)
teapot = Plant(7)
a.grow()
print(a.leaves)
print(teapot.leaves)` }]
  },
  {
    key: "objects:12",
    cases: [
      { call: "print(Oven(300).temp)", expect: "300", label: "Oven(300).temp" },
      { call: "print(Oven().temp)", expect: "180", label: "Oven().temp uses the default" }
    ],
    good: [`class Oven:
    def __init__(self, temp=180):
        self.temp = temp

print(Oven().temp)
print(Oven(220).temp)`],
    bad: [{ name: "always stores the default and prints fixed lines", code: `class Oven:
    def __init__(self, temp=180):
        self.temp = 180

print(180)
print(220)` }]
  },
  {
    key: "objects:13",
    cases: [{ call: 'Drink("soup", 400).label()', expect: "soup 400", label: 'Drink("soup", 400).label()' }],
    good: [`class Drink:
    def __init__(self, name, ml):
        self.name = name
        self.ml = ml
    def label(self):
        print(f"{self.name} {self.ml}")

Drink("tea", 250).label()`],
    bad: [{ name: "label prints tea 250 for every drink", code: `class Drink:
    def __init__(self, name, ml):
        self.name = name
        self.ml = ml
    def label(self):
        print("tea 250")

Drink("tea", 250).label()` }]
  },
  {
    key: "objects:15",
    cases: [
      { call: "print(Thermo(9).degrees)", expect: "9", label: "Thermo(9).degrees" },
      { call: "u = Thermo(1)\nu.degrees = 4\nprint(u.degrees)", expect: "4", label: "change u.degrees from 1 to 4" }
    ],
    good: [`class Thermo:
    def __init__(self, degrees):
        self.degrees = degrees

t = Thermo(5)
t.degrees = 12
print(t.degrees)`],
    bad: [{ name: "always starts at 5 and prints 12", code: `class Thermo:
    def __init__(self, degrees):
        self.degrees = 5

t = Thermo(5)
t.degrees = 12
print(12)` }]
  },
  {
    key: "objects:17",
    cases: [{ call: "Bill(7).show()", expect: "14", label: "Bill(7).show()" }],
    good: [`class Bill:
    def __init__(self, amount):
        self.amount = amount
    def double(self):
        return self.amount * 2
    def show(self):
        print(self.double())

Bill(5).show()`],
    bad: [{ name: "doubles only the amount 5", code: `class Bill:
    def __init__(self, amount):
        self.amount = amount
    def double(self):
        if self.amount == 5:
            return self.amount * 2
        return 0
    def show(self):
        print(self.double())

Bill(5).show()` }]
  },
  {
    key: "objects:18",
    cases: [{ call: "b = Bag(3)\nb.add(4)\nprint(b.count)", expect: "7", label: "Bag(3) plus 4" }],
    good: [`class Bag:
    def __init__(self, count):
        self.count = count
    def add(self, more):
        self.count = self.count + more

one = Bag(6)
one.add(5)
print(one.count)`],
    bad: [{ name: "adds only the value 5", code: `class Bag:
    def __init__(self, count):
        self.count = count
    def add(self, more):
        if more == 5:
            self.count = self.count + more

one = Bag(6)
one.add(5)
print(one.count)` }]
  },
  {
    key: "objects:19",
    cases: [{ call: 'print([Book("a", 7), Book("b", 9)][1].pages)', expect: "9", label: "second book with 9 pages" }],
    good: [`class Book:
    def __init__(self, title, pages):
        self.title = title
        self.pages = pages

books = [Book("atlas", 40), Book("comic", 12)]
print(books[1].pages)`],
    bad: [{ name: "stores 12 pages for every book", code: `class Book:
    def __init__(self, title, pages):
        self.title = title
        self.pages = 12

books = [Book("atlas", 40), Book("comic", 12)]
print(books[1].pages)` }]
  },
  {
    key: "objects:20",
    cases: [{ call: 'for one in [Task("a"), Task("b")]:\n    print(one.name)', expect: "a\nb", label: "loop over two other tasks" }],
    good: [`class Task:
    def __init__(self, name):
        self.name = name

todos = [Task("wash"), Task("dry"), Task("fold")]
for one in todos:
    print(one.name)`],
    bad: [{ name: "gives tasks fixed names by position", code: `class Task:
    seen = 0
    def __init__(self, name):
        names = ["wash", "dry", "fold"]
        self.name = names[Task.seen]
        Task.seen = Task.seen + 1

todos = [Task("wash"), Task("dry"), Task("fold")]
for one in todos:
    print(one.name)` }]
  },
  {
    key: "objects:21",
    cases: [
      { call: 'r = Runner("pat", 12)\nprint(r.skillet, r.seconds)', expect: "pat 12", label: 'Runner("pat", 12)' }
    ],
    good: [`class Runner:
    def __init__(self, skillet, seconds):
        self.skillet = skillet
        self.seconds = seconds

def seconds_of(one):
    return one.seconds

runners = [Runner("sam", 50), Runner("lee", 35), Runner("ada", 44)]
for one in sorted(runners, key=seconds_of):
    print(one.skillet, one.seconds)`],
    bad: [{ name: "knows only the three shown runners", code: `class Runner:
    def __init__(self, skillet, seconds):
        self.skillet = skillet
        self.seconds = {"sam": 50, "lee": 35, "ada": 44}.get(skillet, 0)

def seconds_of(one):
    return one.seconds

runners = [Runner("sam", 50), Runner("lee", 35), Runner("ada", 44)]
for one in sorted(runners, key=seconds_of):
    print(one.skillet, one.seconds)` }]
  },
  {
    key: "objects:23",
    cases: [{ call: 'print(Pen("blue"))', expect: "pen blue", label: 'print(Pen("blue"))' }],
    good: [`class Pen:
    def __init__(self, colour):
        self.colour = colour
    def __str__(self):
        return f"pen {self.colour}"

print(Pen("crimson"))`],
    bad: [{ name: "__str__ always says crimson", code: `class Pen:
    def __init__(self, colour):
        self.colour = colour
    def __str__(self):
        return "pen crimson"

print(Pen("crimson"))` }]
  },
  {
    key: "objects:25",
    cases: [{ call: 's = Shelf()\ns.put("a")\ns.put("b")\nprint(s.books)', expect: "['a', 'b']", label: 'Shelf with "a" then "b"' }],
    good: [`class Shelf:
    def __init__(self):
        self.books = []
    def put(self, title):
        self.books.append(title)

one = Shelf()
one.put("atlas")
one.put("draft")
print(one.books)`],
    bad: [{ name: "puts atlas or draft instead of the title", code: `class Shelf:
    def __init__(self):
        self.books = []
    def put(self, title):
        if title == "atlas":
            self.books.append("atlas")
        else:
            self.books.append("draft")

one = Shelf()
one.put("atlas")
one.put("draft")
print(one.books)` }]
  },
  {
    key: "objects:26",
    cases: [
      { call: 'c = Crew()\nc.add("z")\nprint(c.count())', expect: "1", label: "one member" },
      { call: "c = Crew()\nprint(c.count())", expect: "0", label: "no members" }
    ],
    good: [`class Crew:
    def __init__(self):
        self.members = []
    def add(self, name):
        self.members.append(name)
    def count(self):
        return len(self.members)

one = Crew()
one.add("ada")
one.add("bo")
one.add("cy")
print(one.count())`],
    bad: [{ name: "returns 3 unless there is one member", code: `class Crew:
    def __init__(self):
        self.members = []
    def add(self, name):
        self.members.append(name)
    def count(self):
        if len(self.members) == 1:
            return len(self.members)
        return 3

one = Crew()
one.add("ada")
one.add("bo")
one.add("cy")
print(one.count())` }]
  },
  {
    key: "objects:27",
    cases: [
      { call: 'r = Rack()\nprint(r.has("drill"))', expect: "True", label: 'has("drill")' },
      { call: 'r = Rack()\nprint(r.has("hammer"))', expect: "False", label: 'has("hammer")' }
    ],
    good: [`class Rack:
    def __init__(self):
        self.tools = ["saw", "drill"]
    def has(self, name):
        return name in self.tools

one = Rack()
print(one.has("saw"))`],
    bad: [{ name: "says yes for a hammer too", code: `class Rack:
    def __init__(self):
        self.tools = ["saw", "drill"]
    def has(self, name):
        if name == "hammer":
            return True
        return name in self.tools

one = Rack()
print(one.has("saw"))` }]
  },
  {
    key: "objects:29",
    cases: [
      { call: 'it = Item("cup,12")\nprint(it.ladle, it.count)', expect: "cup 12", label: 'Item("cup,12")' },
      { call: 'it = Item("cup,12")\nprint(it.count + 1)', expect: "13", label: "count is a number" }
    ],
    good: [`class Item:
    def __init__(self, line):
        ladle, count = line.split(",")
        self.ladle = ladle
        self.count = int(count)

one = Item("pen,4")
print(one.ladle)
print(one.count)`],
    bad: [{ name: "keeps the count as text", code: `class Item:
    def __init__(self, line):
        ladle, count = line.split(",")
        self.ladle = ladle
        self.count = count

one = Item("pen,4")
print(one.ladle)
print(one.count)` }]
  },
  {
    key: "objects:31",
    cases: [
      { call: "Visitor.count = 0\nfor i in range(5):\n    Visitor()\nprint(Visitor.count)", expect: "5", label: "five visitors after a reset" }
    ],
    good: [`class Visitor:
    count = 0
    def __init__(self):
        Visitor.count = Visitor.count + 1

Visitor()
Visitor()
Visitor()
print(Visitor.count)`],
    bad: [{ name: "stops counting at 3", code: `class Visitor:
    count = 0
    def __init__(self):
        if Visitor.count < 3:
            Visitor.count = Visitor.count + 1

Visitor()
Visitor()
Visitor()
print(Visitor.count)` }]
  },
  {
    key: "objects:33",
    cases: [
      { call: 'import json\nprint(json.dumps(Film("heat", 1995).summary()))', expect: '{"title": "heat", "year": 1995}', label: 'Film("heat", 1995)' }
    ],
    good: [`import json

class Film:
    def __init__(self, title, year):
        self.title = title
        self.year = year
    def summary(self):
        return {"title": self.title, "year": self.year}

one = Film("dune", 2021)
print(json.dumps(one.summary()))`],
    bad: [{ name: "summary returns the shown film", code: `import json

class Film:
    def __init__(self, title, year):
        self.title = title
        self.year = year
    def summary(self):
        return {"title": "dune", "year": 2021}

one = Film("dune", 2021)
print(json.dumps(one.summary()))` }]
  },
  {
    key: "objects:37",
    cases: [
      { call: 'b = Board()\nb.add("x", 10)\nb.add("y", 20)\nb.add("z", 15)\nprint(b.tallest())', expect: "y", label: "tallest of x 10, y 20, z 15" }
    ],
    good: [`class Board:
    def __init__(self):
        self.rows = []
    def add(self, name, height):
        self.rows.append({"name": name, "height": height})
    def tallest(self):
        def height_of(row):
            return row["height"]
        return max(self.rows, key=height_of)["name"]

one = Board()
one.add("ada", 120)
one.add("bo", 150)
one.add("cy", 135)
print(one.tallest())`],
    bad: [{ name: "always answers bo", code: `class Board:
    def __init__(self):
        self.rows = []
    def add(self, name, height):
        self.rows.append({"name": name, "height": height})
    def tallest(self):
        def height_of(row):
            return row["height"]
        best = max(self.rows, key=height_of)
        return "bo"

one = Board()
one.add("ada", 120)
one.add("bo", 150)
one.add("cy", 135)
print(one.tallest())` }]
  },
  {
    key: "objects:38",
    cases: [
      { call: "print(Marker(7).x)", expect: "7", label: "Marker(7).x" },
      { call: "m1 = Marker(7)\nm2 = Marker(8)\nprint(m1.x == m2.x, m1 == m2)", expect: "False False", label: "Marker(7) and Marker(8)" }
    ],
    good: [`class Marker:
    def __init__(self, x):
        self.x = x

a = Marker(4)
whisk = Marker(4)
print(a.x == whisk.x)
print(a == whisk)`],
    bad: [{ name: "stores zero for every x", code: `class Marker:
    def __init__(self, x):
        self.x = 0

a = Marker(4)
whisk = Marker(4)
print(a.x == whisk.x)
print(a == whisk)` }]
  },
  {
    key: "objects:30",
    cases: [
      { call: "print(Ticket(5).age)", expect: "5", label: "Ticket(5)" },
      { call: 'try:\n    Ticket(-1)\nexcept ValueError:\n    print("raised")', expect: "raised", label: "Ticket(-1)" },
      { call: 'try:\n    Ticket(0)\nexcept ValueError:\n    print("raised")\nelse:\n    print("ok")', expect: "ok", label: "Ticket(0)" }
    ],
    good: [O30_GOOD],
    bad: [{ name: "raises for every age", code: O30_BAD }]
  },
  {
    key: "objects:36",
    cases: [
      {
        call: 's = Store()\ns.add("tea", 4.5)\ns.add("cake", 6)\ns.add("mint", 1)\nprint(s.cheap())',
        label: "Store with tea 4.5, cake 6 and mint 1"
      },
      {
        call: 's = Store()\ns.add("tea", 5)\ns.add("mint", 1)\nprint(s.cheap())',
        label: "Store with tea at exactly 5 and mint at 1"
      }
    ],
    good: [O36_GOOD],
    bad: [{ name: "uses <= 5", code: O36_BAD }]
  },
  {
    key: "objects:5",
    cases: [
      { call: "k = Kettle()\nk.cups = 7\nk.report()", expect: "kettle holds 7", label: "Kettle with cups changed to 7" },
      { call: "k = Kettle()\nk.cups = 12\nk.report()", expect: "kettle holds 12", label: "Kettle with cups changed to 12" },
      { call: "k = Kettle()\nk.cups = 0\nk.report()", expect: "kettle holds 0", label: "Kettle with cups changed to 0" }
    ],
    good: [
      `class Kettle:
    def __init__(self):
        self.cups = 4
    def report(self):
        print("kettle holds", self.cups)

one = Kettle()
one.report()`,
      `class Kettle:
    def __init__(self):
        self.cups = 9
    def report(self):
        print(f"kettle holds {self.cups}")

one = Kettle()
one.report()`
    ],
    bad: [
      {
        name: "report prints the chosen number instead of self.cups",
        code: `class Kettle:
    def __init__(self):
        self.cups = 4
    def report(self):
        print("kettle holds", 4)

one = Kettle()
one.report()`
      }
    ]
  },
  {
    key: "objects:10",
    cases: [
      { call: "p = Parcel(4)\np.stamp()\np.stamp()\np.stamp()\nprint(p.postage())", expect: "65", label: "Parcel(4) after three stamps" },
      { call: "p = Parcel(0)\np.stamp()\nprint(p.grams, p.postage())", expect: "3 15", label: "Parcel(0) after one stamp" },
      { call: "p = Parcel(20)\np.stamp()\np.stamp()\nprint(p.grams)", expect: "26", label: "Parcel(20) after two stamps" }
    ],
    good: [
      `class Parcel:
    def __init__(self, grams):
        self.grams = grams
    def stamp(self):
        self.grams = self.grams + 3
    def postage(self):
        return self.grams * 5

p = Parcel(10)
p.stamp()
p.stamp()
print("postage:", p.postage())`,
      `class Parcel:
    def __init__(self, grams):
        self.grams = grams
    def stamp(self):
        self.grams += 3
    def postage(self):
        return 5 * self.grams

p = Parcel(4)
p.stamp()
p.stamp()
print("postage:", p.postage())`
    ],
    bad: [
      {
        name: "stamp only adds 3 while grams is under 12",
        code: `class Parcel:
    def __init__(self, grams):
        self.grams = grams
    def stamp(self):
        if self.grams < 12:
            self.grams = self.grams + 3
        else:
            self.grams = self.grams + 1
    def postage(self):
        return self.grams * 5

p = Parcel(10)
p.stamp()
p.stamp()
print("postage:", p.postage())`
      }
    ]
  },
  {
    key: "objects:14",
    cases: [
      { call: 's = Snack("kale", 50)\nprint(s.name, s.grams)', expect: "kale 50", label: 'Snack("kale", 50)' },
      { call: 's = Snack("leek", 0)\nprint(s.name)', expect: "leek", label: 'Snack("leek", 0)' },
      { call: 's = Snack("mint", 12)\nprint(s.grams)', expect: "12", label: 'Snack("mint", 12)' }
    ],
    good: [
      `class Snack:
    def __init__(self, name, grams):
        self.name = name
        self.grams = grams

one = Snack("apple", 120)
print(one.name)`,
      `class Snack:
    def __init__(self, name, grams):
        self.name = name
        self.grams = grams

mine = Snack("oatcake", 30)
print(mine.name)`
    ],
    bad: [
      {
        name: "stores 0 grams for every snack",
        code: `class Snack:
    def __init__(self, name, grams):
        self.name = name
        if False:
            self.grams = grams
        self.grams = 0

one = Snack("apple", 120)
print(one.name)`
      }
    ]
  },
  {
    key: "objects:16",
    cases: [
      { call: 'b = Banner("kale", 12)\nprint(b.text, b.width)', expect: "kale 12", label: 'Banner("kale", 12)' },
      { call: 'b = Banner("leek")\nprint(type(b.width) is int)', expect: "true", label: 'Banner("leek") default width is a whole number' },
      { call: 'b = Banner("mint", 3)\nb.width = 9\nprint(b.text, b.width)', expect: "mint 9", label: "Banner width changed from outside" }
    ],
    good: [
      `class Banner:
    def __init__(self, text, width=6):
        self.text = text
        self.width = width

short = Banner("kale")
long = Banner("leek", 10)
long.width = 14
print(short.text, short.width)
print(long.text, long.width)`,
      `class Banner:
    def __init__(self, text, width=5):
        self.text = text
        self.width = width

short = Banner("pea")
long = Banner("carrot", 12)
long.width = 8
print(short.text, short.width)
print(long.text, long.width)`
    ],
    bad: [
      {
        name: "ignores the width passed to __init__",
        code: `class Banner:
    def __init__(self, text, width=6):
        self.text = text
        if False:
            self.width = width
        self.width = 8

long = Banner("leek", 10)
long.width = 14
print(long.text, long.width)`
      }
    ]
  },
  {
    key: "objects:22",
    cases: [
      { call: 'r = Runner("kale", 3)\nr.add(4)\nprint(r.name, r.laps)', expect: "kale 7", label: "Runner with 3 laps after add(4)" },
      { call: 'rs = [Runner("b", 5), Runner("a", 2), Runner("c", 9)]\nrs[0].add(4)\nprint([(r.name, r.laps) for r in sorted(rs, key=lambda r: r.laps)])', expect: "[('a', 2), ('b', 9), ('c', 9)]", label: "runners sorted after extra laps" },
      { call: 'r = Runner("x", 0)\nr.add(10)\nprint(r.laps)', expect: "10", label: "Runner with 0 laps after add(10)" }
    ],
    good: [
      `class Runner:
    def __init__(self, name, laps):
        self.name = name
        self.laps = laps
    def add(self, extra):
        self.laps = self.laps + extra

runners = [Runner("ada", 4), Runner("ben", 2), Runner("cy", 7)]
runners[0].add(5)
for r in sorted(runners, key=lambda r: r.laps):
    print(r.name, r.laps)`,
      `class Runner:
    def __init__(self, name, laps):
        self.name = name
        self.laps = laps
    def add(self, extra):
        self.laps += extra

runners = [Runner("ada", 4), Runner("ben", 2), Runner("cy", 7)]
runners[0].add(5)
for runner in sorted(runners, key=lambda runner: runner.laps):
    print(runner.name, runner.laps)`
    ],
    bad: [
      {
        name: "add adds 1 instead of extra for runners with 5 or more laps",
        code: `class Runner:
    def __init__(self, name, laps):
        self.name = name
        self.laps = laps
    def add(self, extra):
        if self.laps < 5:
            self.laps = self.laps + extra
        else:
            self.laps = self.laps + 1

rs = [Runner("b", 5), Runner("a", 2)]
print([(r.name, r.laps) for r in sorted(rs, key=lambda r: r.laps)])`
      }
    ]
  },
  {
    key: "objects:32",
    cases: [
      { call: 'b = Book(Author("kale"), "leek")\nb.line()', expect: "kale wrote leek", label: 'Book(Author("kale"), "leek").line()' },
      { call: 'a = Author("mint")\nb = Book(a, "book")\nprint(a.name, b.title)\nb.line()', expect: "mint book\nmint wrote book", label: "Author and Book store both fields" },
      { call: 'b = Book(Author("ada"), "notes")\nprint(b.author.name, b.title)', expect: "ada notes", label: "Book stores the author object and title" }
    ],
    good: [
      `class Author:
    def __init__(self, name):
        self.name = name

class Book:
    def __init__(self, author, title):
        self.author = author
        self.title = title
    def line(self):
        print(f"{self.author.name} wrote {self.title}")

Book(Author("ada"), "notes").line()`,
      `class Author:
    def __init__(self, name):
        self.name = name

class Book:
    def __init__(self, author, title):
        self.author = author
        self.title = title
    def line(self):
        print(self.author.name, "wrote", self.title)

Book(Author("ada"), "notes").line()`
    ],
    bad: [
      {
        name: "line prints the default book for every book",
        code: `class Author:
    def __init__(self, name):
        self.name = name

class Book:
    def __init__(self, author, title):
        self.author = author
        self.title = title
    def line(self):
        if False:
            print(self.author.name, self.title)
        print("ada wrote notes")

Book(Author("ada"), "notes").line()`
      }
    ]
  },
  {
    key: "objects:34",
    cases: [
      { call: 't = Tool("kale,7")\ns = t.summary()\nprint(s["label"], s["stock"])', expect: "kale 7", label: 'Tool("kale,7").summary()' },
      { call: 'before = Tool.made\nt = Tool("leek,0")\nprint(Tool.made - before)', expect: "1", label: "Tool.made grows by one" },
      { call: 'try:\n    Tool("bad,-1")\n    print("no error")\nexcept ValueError:\n    print("error")', expect: "error", label: 'Tool("bad,-1") raises ValueError' }
    ],
    good: [
      `import json

class Tool:
    made = 0
    def __init__(self, line):
        label, stock = line.split(",")
        stock = int(stock)
        if stock < 0:
            raise ValueError("stock must be 0 or more")
        self.label = label
        self.stock = stock
        Tool.made += 1
    def summary(self):
        return {"label": self.label, "stock": self.stock}

one = Tool("hammer,4")
print(json.dumps(one.summary()))
print(Tool.made)`,
      `import json

class Tool:
    made = 0
    def __init__(self, line):
        label, stock = line.split(",")
        stock = int(stock)
        if stock < 0:
            raise ValueError("negative stock")
        self.label = label
        self.stock = stock
        Tool.made = Tool.made + 1
    def summary(self):
        return {"label": self.label, "stock": self.stock}

one = Tool("saw,2")
print(json.dumps(one.summary()))
print(Tool.made)`
    ],
    bad: [
      {
        name: "raises only for stock below -5",
        code: `import json

class Tool:
    made = 0
    def __init__(self, line):
        label, stock = line.split(",")
        stock = int(stock)
        if stock < -5:
            raise ValueError("negative stock")
        self.label = label
        self.stock = stock
        Tool.made += 1
    def summary(self):
        return {"label": self.label, "stock": self.stock}

one = Tool("hammer,4")
print(json.dumps(one.summary()))
print(Tool.made)`
      }
    ]
  },
  {
    key: "objects:35",
    cases: [
      { set: { words: ["kale", "leek", "kale"] }, label: 'words = ["kale", "leek", "kale"]' },
      { set: { words: ["a", "b", "c", "a", "a"] }, label: 'words = ["a", "b", "c", "a", "a"]' },
      { set: { words: ["x", "y", "y", "z", "z", "z"] }, label: 'words = ["x", "y", "y", "z", "z", "z"]' }
    ],
    good: [
      'from collections import Counter\nwords = ["apricot", "quince", "apricot", "apricot", "quince"]\ncounts = Counter(words)\nprint(counts.most_common(1))',
      'from collections import Counter\nwords = ["apricot", "quince", "apricot", "apricot", "quince"]\nprint(Counter(words).most_common(1))'
    ],
    bad: [
      {
        name: "prints the top two for other word lists",
        code: 'from collections import Counter\nwords = ["apricot", "quince", "apricot", "apricot", "quince"]\ncounts = Counter(words)\nif words == ["apricot", "quince", "apricot", "apricot", "quince"]:\n    print(counts.most_common(1))\nelse:\n    print(counts.most_common(2))'
      }
    ]
  },
  {
    key: "objects:39",
    cases: [
      { call: 'b = Budget()\nb.add("kale", 2)\nb.add("leek", 5)\nprint(b.total())\nb.line()', expect: "7\ntotal 7", label: "Budget with kale 2 and leek 5" },
      { call: 'b = Budget()\nb.add("mint", 10)\nprint(b.total())', expect: "10", label: "Budget with mint 10" },
      { call: 'b = Budget()\nprint(b.total())\nb.line()', expect: "0\ntotal 0", label: "empty Budget" }
    ],
    good: [
      `class Budget:
    def __init__(self):
        self.rows = []
    def add(self, name, cost):
        self.rows.append({"name": name, "cost": cost})
    def total(self):
        return sum(row["cost"] for row in self.rows)
    def line(self):
        print(f"total {self.total()}")

b = Budget()
b.add("kale", 3)
b.add("leek", 4)
b.line()`,
      `class Budget:
    def __init__(self):
        self.rows = []
    def add(self, name, cost):
        self.rows.append((name, cost))
    def total(self):
        total = 0
        for row in self.rows:
            total = total + row[1]
        return total
    def line(self):
        print("total", self.total())

b = Budget()
b.add("kale", 3)
b.add("leek", 4)
b.line()`
    ],
    bad: [
      {
        name: "total returns the number of rows",
        code: `class Budget:
    def __init__(self):
        self.rows = []
    def add(self, name, cost):
        self.rows.append((name, cost))
    def total(self):
        return len(self.rows)
    def line(self):
        print("total", self.total())

b = Budget()
b.add("kale", 3)
b.line()`
      }
    ]
  },
  {
    key: "objects:40",
    cases: [
      { call: 'p = Part("kale,4")\nprint(p.name, p.count)', expect: "kale 4", label: 'Part("kale,4")' },
      { call: 'before = Part.made\nt = Part("kale,4")\nprint(Part.made - before)', expect: "1", label: "Part.made grows by one" },
      { call: 'try:\n    Part("bad,-1")\n    print("no error")\nexcept ValueError:\n    print("error")', expect: "error", label: 'Part("bad,-1") raises ValueError' },
      { call: 'p = Part("kale,0")\nprint(p.count)', expect: "0", label: 'Part("kale,0") is allowed' },
      { call: 'k = Kit()\nk.add("kale,2")\nk.add("leek,5")\nprint(k.total())\nprint(k.biggest())', expect: "7\nleek", label: "Kit total and biggest" },
      { call: 'k = Kit()\nk.add("kale,2")\nk.add("leek,5")\nprint(str(k))', has: ["kit", "7"], label: "Kit __str__ shows kit and total" },
      { call: 'k = Kit()\nk.add("mint,9")\nk.add("leek,1")\nprint(len(k.parts))\nprint(k.biggest())', expect: "2\nmint", label: "Kit with mint first and leek second" }
    ],
    good: [
      `class Part:
    made = 0
    def __init__(self, line):
        name, count = line.split(",")
        count = int(count)
        if count < 0:
            raise ValueError("count must be 0 or more")
        self.name = name
        self.count = count
        Part.made += 1

class Kit:
    def __init__(self):
        self.parts = []
    def add(self, line):
        self.parts.append(Part(line))
    def total(self):
        return sum(part.count for part in self.parts)
    def biggest(self):
        best = self.parts[0]
        for part in self.parts:
            if part.count > best.count:
                best = part
        return best.name
    def __str__(self):
        return f"kit {self.total()}"

kit = Kit()
kit.add("kale,2")
kit.add("leek,5")
kit.add("mint,1")
print(kit)
print(kit.biggest())
print(Part.made)`,
      `class Part:
    made = 0
    def __init__(self, line):
        name, count = line.split(",")
        count = int(count)
        if count < 0:
            raise ValueError("count must be 0 or more")
        self.name = name
        self.count = count
        Part.made = Part.made + 1

class Kit:
    def __init__(self):
        self.parts = []
    def add(self, line):
        self.parts.append(Part(line))
    def total(self):
        total = 0
        for part in self.parts:
            total = total + part.count
        return total
    def biggest(self):
        return max(self.parts, key=lambda part: part.count).name
    def __str__(self):
        return "kit " + str(self.total())

kit = Kit()
kit.add("kale,2")
kit.add("leek,5")
kit.add("mint,1")
print(kit)
print(kit.biggest())
print(Part.made)`
    ],
    bad: [
      {
        name: "allows any negative count",
        code: `class Part:
    made = 0
    def __init__(self, line):
        name, count = line.split(",")
        count = int(count)
        if count < -5:
            raise ValueError("count must be 0 or more")
        self.name = name
        self.count = count
        Part.made += 1

class Kit:
    def __init__(self):
        self.parts = []
    def add(self, line):
        self.parts.append(Part(line))
    def total(self):
        return sum(part.count for part in self.parts)
    def biggest(self):
        best = self.parts[0]
        for part in self.parts:
            if part.count > best.count:
                best = part
        return best.name
    def __str__(self):
        return f"kit {self.total()}"

kit = Kit()
kit.add("kale,2")
kit.add("leek,5")
kit.add("mint,1")
print(kit)
print(kit.biggest())
print(Part.made)`
      },
      {
        name: "biggest always returns the first part",
        code: `class Part:
    made = 0
    def __init__(self, line):
        name, count = line.split(",")
        count = int(count)
        if count < 0:
            raise ValueError("count must be 0 or more")
        self.name = name
        self.count = count
        Part.made += 1

class Kit:
    def __init__(self):
        self.parts = []
    def add(self, line):
        self.parts.append(Part(line))
    def total(self):
        return sum(part.count for part in self.parts)
    def biggest(self):
        return self.parts[0].name
    def __str__(self):
        return f"kit {self.total()}"

kit = Kit()
kit.add("kale,2")
kit.add("leek,5")
print(kit)
print(kit.biggest())
print(Part.made)`
      }
    ]
  }
];
