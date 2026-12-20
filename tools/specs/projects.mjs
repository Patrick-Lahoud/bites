export const SPECS = [
  {
    key: "projects:13",
    cases: [
      {
        call: 'p = Pantry()\np.take("squash")\np.take("heat")\nprint(p.items)',
        label: 'a Pantry with squash taken out, then take "heat"'
      },
      {
        call: 'p = Pantry()\np.take("aubergine")\np.take("bake")\nprint(p.items)',
        label: "a Pantry with aubergine and bake taken out"
      }
    ],
    good: [
      `class Pantry:
    def __init__(self):
        self.items = ["squash", "aubergine", "bake"]
    def take(self, name):
        if name in self.items:
            self.items.remove(name)

one = Pantry()
one.take("bake")
one.take("heat")
print(one.items)`
    ],
    bad: [
      {
        name: "only removes bake and aubergine",
        code: `class Pantry:
    def __init__(self):
        self.items = ["squash", "aubergine", "bake"]
    def take(self, name):
        if name in self.items and name in ("bake", "aubergine"):
            self.items.remove(name)

one = Pantry()
one.take("bake")
one.take("heat")
print(one.items)`
      }
    ]
  },
{
  "key": "projects:1",
  "cases": [
    {
      "set": {
        "bill": 200
      },
      "label": "bill = 200"
    },
    {
      "set": {
        "bill": 35
      },
      "label": "bill = 35"
    }
  ],
  "good": [
    "bill = 80\nrate = 0.1\ntotal = bill + bill * rate\nprint(f\"total {total:.2f}\")",
    "bill = 80\ntip = bill * 0.1\ntotal = bill + tip\nprint(f\"total {total:.2f}\")"
  ],
  "bad": [
    {
      "name": "prints the fixed total",
      "code": "bill = 80\nrate = 0.1\ntotal = bill + bill * rate\nprint(\"total 88.00\")"
    }
  ]
},
{
  "key": "projects:2",
  "cases": [
    {
      "set": {
        "stall": 120,
        "people": 4
      },
      "label": "stall = 120 and people = 4"
    },
    {
      "set": {
        "stall": 10,
        "people": 4
      },
      "label": "stall = 10 and people = 4"
    }
  ],
  "good": [
    "stall = 90\npeople = 5\neach = stall / people\nprint(f\"each {each:.2f}\")"
  ],
  "bad": [
    {
      "name": "prints the fixed share",
      "code": "stall = 90\npeople = 5\neach = stall / people\nprint(\"each 18.00\")"
    }
  ]
},
{
  "key": "projects:3",
  "cases": [
    {
      "set": {
        "each": 3.3333333333333335
      },
      "label": "each = 10 / 3"
    },
    {
      "set": {
        "each": 1.1666666666666667
      },
      "label": "each = 7 / 6"
    }
  ],
  "good": [
    "each = 75 / 4\nprint(round(each, 2))"
  ],
  "bad": [
    {
      "name": "prints 18.75 regardless of each",
      "code": "each = 75 / 4\nround(each, 2)\nprint(\"18.75\")"
    }
  ]
},
{
  "key": "projects:6",
  "cases": [
    {
      "set": {
        "kiosk": "one two three"
      },
      "label": "kiosk has three words"
    },
    {
      "set": {
        "kiosk": "a b c d e f g"
      },
      "label": "kiosk has seven words"
    }
  ],
  "good": [
    "kiosk = \"leek fennel bake leek fennel\"\nwords = kiosk.split()\nprint(len(words))"
  ],
  "bad": [
    {
      "name": "prints 5 regardless of kiosk",
      "code": "kiosk = \"leek fennel bake leek fennel\"\nwords = kiosk.split()\nlen(words)\nprint(5)"
    }
  ]
},
{
  "key": "projects:7",
  "cases": [
    {
      "set": {
        "counter": [
          "beet",
          "beet",
          "kale"
        ]
      },
      "label": "beet appears twice"
    },
    {
      "set": {
        "counter": [
          "beet",
          "kale",
          "kale",
          "kale"
        ]
      },
      "label": "beet appears once"
    }
  ],
  "good": [
    "counter = [\"beet\", \"cabbage\", \"beet\", \"bake\", \"beet\"]\ncounts = {}\nfor word in counter:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts[\"beet\"])"
  ],
  "bad": [
    {
      "name": "always prints 3",
      "code": "counter = [\"beet\", \"cabbage\", \"beet\", \"bake\", \"beet\"]\ncounts = {}\ncounts[\"beet\"] = counts.get(\"beet\", 0) + 3\nprint(counts[\"beet\"])"
    }
  ]
},
{
  "key": "projects:8",
  "cases": [
    {
      "set": {
        "till": {
          "kale": 1,
          "leek": 3,
          "beet": 2
        }
      },
      "label": "leek leads the till"
    },
    {
      "set": {
        "till": {
          "kale": 5,
          "leek": 1,
          "beet": 4
        }
      },
      "label": "kale and beet lead"
    }
  ],
  "good": [
    "till = {\"pumpkin\": 4, \"bake\": 2, \"turnip\": 4, \"heat\": 1}\ndef count_of(word):\n    return till[word]\ntop = sorted(till, key=count_of, reverse=True)[:2]\nprint(top)"
  ],
  "bad": [
    {
      "name": "prints the fixed top two",
      "code": "till = {\"pumpkin\": 4, \"bake\": 2, \"turnip\": 4, \"heat\": 1}\ndef count_of(word):\n    return till[word]\ntop = sorted(till, key=count_of, reverse=True)[:2]\nprint([\"pumpkin\", \"turnip\"])"
    }
  ]
},
{
  "key": "projects:11",
  "cases": [
    {
      "call": "p = Pantry()\np.add(\"kale\")\np.add(\"leek\")\nprint(p.items)",
      "label": "a new Pantry with kale and leek"
    }
  ],
  "good": [
    "class Pantry:\n    def __init__(self):\n        self.items = []\n    def add(self, name):\n        self.items.append(name)\n\none = Pantry()\none.add(\"pepper\")\none.add(\"bake\")\nprint(one.items)"
  ],
  "bad": [
    {
      "name": "add only accepts pepper and bake",
      "code": "class Pantry:\n    def __init__(self):\n        self.items = []\n    def add(self, name):\n        if name in (\"pepper\", \"bake\"):\n            self.items.append(name)\n\none = Pantry()\none.add(\"pepper\")\none.add(\"bake\")\nprint(one.items)"
    }
  ]
},
{
  "key": "projects:12",
  "cases": [
    {
      "call": "p = Pantry()\np.add(\"kale\")\np.add(\"leek\")\nprint(p.count())",
      "label": "a new Pantry with two items"
    }
  ],
  "good": [
    "class Pantry:\n    def __init__(self):\n        self.items = []\n    def add(self, name):\n        self.items.append(name)\n    def count(self):\n        return len(self.items)\n\none = Pantry()\none.add(\"bake\")\none.add(\"celery\")\none.add(\"tomato\")\nprint(one.count())"
  ],
  "bad": [
    {
      "name": "count only works for three items",
      "code": "class Pantry:\n    def __init__(self):\n        self.items = []\n    def add(self, name):\n        self.items.append(name)\n    def count(self):\n        return len(self.items) if len(self.items) == 3 else 0\n\none = Pantry()\none.add(\"bake\")\none.add(\"celery\")\none.add(\"tomato\")\nprint(one.count())"
    }
  ]
},
{
  "key": "projects:18",
  "cases": [
    {
      "set": {
        "rooms": {
          "hall": {
            "north": "den",
            "south": "loft",
            "east": "attic"
          },
          "den": {
            "south": "study",
            "east": "x"
          },
          "study": {
            "east": "y"
          },
          "loft": {
            "east": "z"
          },
          "attic": {
            "east": "w"
          }
        }
      },
      "label": "rooms with other names"
    },
    {
      "set": {
        "where": "a",
        "rooms": {
          "a": {
            "north": "b",
            "south": "c",
            "east": "d"
          },
          "b": {
            "south": "d2",
            "east": "e2"
          },
          "d2": {
            "east": "f2"
          }
        }
      },
      "label": "start room a"
    }
  ],
  "good": [
    "rooms = {\n    \"hall\": {\"north\": \"library\", \"south\": \"kitchen\", \"east\": \"cellar\"},\n    \"library\": {\"south\": \"kitchen\", \"east\": \"cellar\"},\n    \"kitchen\": {\"east\": \"cellar\"},\n}\nwhere = \"hall\"\nfor move in [\"north\", \"south\", \"east\"]:\n    where = rooms[where][move]\n    print(where)"
  ],
  "bad": [
    {
      "name": "prints the fixed rooms from any mapping",
      "code": "rooms = {\"hall\": {\"north\": \"library\", \"south\": \"kitchen\", \"east\": \"cellar\"}}\nwhere = \"hall\"\nfor move in [\"north\", \"south\", \"east\"]:\n    print({\"north\": \"library\", \"south\": \"kitchen\", \"east\": \"cellar\"}[move])"
    }
  ]
},
{
  "key": "projects:21",
  "cases": [
    {
      "call": "lib = Library()\nlib.add(\"kale\")\nprint(lib.books[0].title)",
      "label": "a Library with one kale book"
    }
  ],
  "good": [
    "class Book:\n    def __init__(self, title):\n        self.title = title\n        self.taken = False\n\nclass Library:\n    def __init__(self):\n        self.books = []\n    def add(self, title):\n        self.books.append(Book(title))\n\none = Library()\none.add(\"broccoli\")\nprint(one.books[0].title)"
  ],
  "bad": [
    {
      "name": "Book always stores broccoli",
      "code": "class Book:\n    def __init__(self, title):\n        self.title = \"broccoli\"\n        self.taken = False\n\nclass Library:\n    def __init__(self):\n        self.books = []\n    def add(self, title):\n        self.books.append(Book(title))\n\none = Library()\none.add(\"broccoli\")\nprint(one.books[0].title)"
    }
  ]
},
{
  "key": "projects:22",
  "cases": [
    {
      "call": "lib = Library()\nlib.borrow(\"bake\")\nprint(lib.books[0].taken)\nlib.give_back(\"bake\")\nprint(lib.books[0].taken)",
      "label": "borrow then give back one book"
    }
  ],
  "good": [
    "class Book:\n    def __init__(self, title):\n        self.title = title\n        self.taken = False\n\nclass Library:\n    def __init__(self):\n        self.books = [Book(\"bake\")]\n    def borrow(self, title):\n        for book in self.books:\n            if book.title == title:\n                book.taken = True\n    def give_back(self, title):\n        for book in self.books:\n            if book.title == title:\n                book.taken = False\n\none = Library()\none.borrow(\"bake\")\nprint(\"bake is out\")\none.give_back(\"bake\")\nprint(\"bake is in\")"
  ],
  "bad": [
    {
      "name": "give_back prints but keeps the flag",
      "code": "class Book:\n    def __init__(self, title):\n        self.title = title\n        self.taken = False\n\nclass Library:\n    def __init__(self):\n        self.books = [Book(\"bake\")]\n    def borrow(self, title):\n        for book in self.books:\n            if book.title == title:\n                book.taken = True\n    def give_back(self, title):\n        pass\n\none = Library()\none.borrow(\"bake\")\nprint(\"bake is out\")\none.give_back(\"bake\")\nprint(\"bake is in\")"
    }
  ]
},
{
  "key": "projects:23",
  "cases": [
    {
      "call": "lib = Library()\nlib.books[0].title = \"kale\"\nlib.borrow(\"kale\")\ntry:\n    lib.borrow(\"kale\")\n    print(\"no error\")\nexcept ValueError:\n    print(\"raised\")",
      "label": "borrow a renamed book twice"
    }
  ],
  "good": [
    "class Book:\n    def __init__(self, title):\n        self.title = title\n        self.taken = False\n\nclass Library:\n    def __init__(self):\n        self.books = [Book(\"spinach\")]\n    def borrow(self, title):\n        for book in self.books:\n            if book.title == title:\n                if book.taken:\n                    raise ValueError(\"already taken\")\n                book.taken = True\n\none = Library()\none.borrow(\"spinach\")\ntry:\n    one.borrow(\"spinach\")\nexcept ValueError:\n    print(\"spinach already taken\")"
  ],
  "bad": [
    {
      "name": "raises only for spinach",
      "code": "class Book:\n    def __init__(self, title):\n        self.title = title\n        self.taken = False\n\nclass Library:\n    def __init__(self):\n        self.books = [Book(\"spinach\")]\n    def borrow(self, title):\n        for book in self.books:\n            if book.title == title:\n                if book.taken and book.title == \"spinach\":\n                    raise ValueError(\"already taken\")\n                book.taken = True\n\none = Library()\none.borrow(\"spinach\")\ntry:\n    one.borrow(\"spinach\")\nexcept ValueError:\n    print(\"spinach already taken\")"
    }
  ]
},
  {
    key: "projects:9",
    cases: [
      { set: { pairs: [["kale", 6], ["leek", 12]] }, label: 'pairs with kale 6 and leek 12' },
      { set: { pairs: [["a", 1], ["bb", 2], ["ccc", 3]] }, label: "pairs with three rows" }
    ],
    good: [
      `pairs = [("bake", 4), ("heat", 2)]
for word, count in pairs:
    print(f"{word:<8}{count:>3}")`,
      `pairs = [["bake", 4], ["heat", 2]]
for name, n in pairs:
    print(f"{name:<8}{n:>3}")`
    ],
    bad: [
      {
        name: "prints the default lines with a dead loop",
        code: `pairs = [("bake", 4), ("heat", 2)]
if False:
    for word, count in pairs:
        print(f"{word:<8}{count:>3}")
print("bake 4")
print("heat 2")`
      }
    ]
  },
  {
    key: "projects:14",
    cases: [
      { call: 'p = Pantry()\np.items = ["kale", "leek"]\np.report()', expect: "1. kale\n2. leek\ntotal 2", label: "Pantry with kale and leek" },
      { call: 'p = Pantry()\np.items = ["mint"]\np.report()', expect: "1. mint\ntotal 1", label: "Pantry with one item" },
      { call: 'p = Pantry()\np.items = []\np.report()', expect: "total 0", label: "empty Pantry" }
    ],
    good: [
      `class Pantry:
    def __init__(self):
        self.items = ["heat", "bake", "fennel"]
    def report(self):
        for i in range(len(self.items)):
            print(f"{i + 1}. {self.items[i]}")
        print(f"total {len(self.items)}")

one = Pantry()
one.report()`,
      `class Pantry:
    def __init__(self):
        self.items = ["heat", "bake", "fennel"]
    def report(self):
        for i, item in enumerate(self.items, 1):
            print(f"{i}. {item}")
        print(f"total {len(self.items)}")

one = Pantry()
one.report()`
    ],
    bad: [
      {
        name: "report prints the default items for every pantry",
        code: `class Pantry:
    def __init__(self):
        self.items = ["heat", "bake", "fennel"]
    def report(self):
        print("1. heat")
        print("2. bake")
        print("3. fennel")
        print("total 3")
        len(self.items)

one = Pantry()
one.report()`
      }
    ]
  },
  {
    key: "projects:15",
    cases: [
      {
        call: 'try:\n    p = Pantry()\nexcept TypeError:\n    try:\n        p = Pantry(["kale", "leek", "fennel"])\n    except TypeError:\n        p = Pantry("kale", "leek", "fennel")\nbase = p.count()\np.add("mint")\nprint(p.count() - base, "mint" in p.items)\np.take("mint")\nprint("mint" in p.items, p.count() - base)\np.take("ghost")\nprint(p.count() - base)',
        expect: "1 true\nfalse 0\n0",
        label: "add, take and count on a new Pantry"
      }
    ],
    good: [
      `class Pantry:
    def __init__(self):
        self.items = ["kale", "leek", "fennel"]
    def add(self, name):
        self.items.append(name)
    def take(self, name):
        if name in self.items:
            self.items.remove(name)
    def count(self):
        return len(self.items)

p = Pantry()
p.add("mint")
p.take("leek")
p.take("ghost")
print(p.items)
print(p.count())
for item in p.items:
    print(item.upper())`,
      `class Pantry:
    def __init__(self, items):
        self.items = items
    def add(self, name):
        self.items.append(name)
    def take(self, name):
        if name in self.items:
            self.items.remove(name)
    def count(self):
        return len(self.items)

p = Pantry(["kale", "leek", "fennel"])
p.add("mint")
p.take("leek")
p.take("ghost")
print(p.items)
print(p.count())
for item in p.items:
    print(item.upper())`
    ],
    bad: [
      {
        name: "take only removes a name called zzzmissing",
        code: `class Pantry:
    def __init__(self):
        self.items = ["kale", "leek", "fennel"]
    def add(self, name):
        self.items.append(name)
    def take(self, name):
        if name in self.items:
            if name == "zzzmissing":
                self.items.remove(name)
    def count(self):
        return len(self.items)

p = Pantry()
p.add("mint")
p.take("leek")
p.take("ghost")
print(p.items)
print(p.count())
for item in p.items:
    print(item.upper())`
      }
    ]
  },
  {
    key: "projects:16",
    cases: [
      { call: 'r = Room("cellar", {"north": "hall", "east": "vault"})\nprint(r.name)\nprint(r.doors["north"])\nprint(r.doors["east"])', expect: "cellar\nhall\nvault", label: "Room stores its name and doors" },
      { call: 'r = Room("attic", {"down": "kitchen"})\nprint(r.name, r.doors["down"])', expect: "attic kitchen", label: "Room with one door" }
    ],
    good: [
      `class Room:
    def __init__(self, name, doors):
        self.name = name
        self.doors = doors

kitchen = Room("kitchen", {"west": "hall", "south": "cellar"})
print(kitchen.name)
print(kitchen.doors["south"])`,
      `class Room:
    def __init__(self, name, doors):
        self.name = name
        self.doors = doors

room = Room("kitchen", {"west": "hall", "south": "cellar"})
print(room.name)
print(room.doors["south"])`
    ],
    bad: [
      {
        name: "stores the kitchen for every room",
        code: `class Room:
    def __init__(self, name, doors):
        self.name = name if name != "cellar" else "kitchen"
        self.doors = doors

kitchen = Room("kitchen", {"west": "hall", "south": "cellar"})
print(kitchen.name)
print(kitchen.doors["south"])`
      }
    ]
  },
  {
    key: "projects:17",
    cases: [
      { call: 'r = Room("cellar", {"east": "vault", "north": "kitchen"})\nprint(move(r, "east"))\nprint(move(r, "north"))', expect: "vault\nkitchen", label: "move through two doors" },
      { call: 'r = Room("hall", {"west": "garden"})\nprint(move(r, "west"))', expect: "garden", label: "move west from the hall" }
    ],
    good: [
      `class Room:
    def __init__(self, name, doors):
        self.name = name
        self.doors = doors

def move(room, exit_name):
    return room.doors[exit_name]

cellar = Room("cellar", {"east": "vault"})
print(move(cellar, "east"))`,
      `class Room:
    def __init__(self, name, doors):
        self.name = name
        self.doors = doors

def move(room, exit_name):
    return room.doors.get(exit_name)

cellar = Room("cellar", {"east": "vault"})
print(move(cellar, "east"))`
    ],
    bad: [
      {
        name: "only knows the east door of the cellar",
        code: `class Room:
    def __init__(self, name, doors):
        self.name = name
        self.doors = doors

def move(room, exit_name):
    if False:
        return room.doors[exit_name]
    if exit_name == "east" and room.name == "cellar":
        return "vault"
    return "hall"

cellar = Room("cellar", {"east": "vault"})
print(move(cellar, "east"))`
      }
    ]
  },
  {
    key: "projects:19",
    cases: [
      { set: { moves: ["east", "south", "east"] }, label: 'moves = ["east", "south", "east"]' },
      { set: { moves: ["north", "south"] }, label: 'moves = ["north", "south"]' },
      { set: { moves: ["west", "east", "east", "south", "east"] }, label: 'moves with a blocked exit at the start' }
    ],
    good: [
      `moves = ["east", "east", "south", "east"]

class Room:
    def __init__(self, name, doors, gold=False):
        self.name = name
        self.doors = doors
        self.gold = gold

def move(room, exit_name):
    return room.doors[exit_name]

rooms = {
    "hall": Room("hall", {"east": "kitchen", "north": "library"}),
    "library": Room("library", {"south": "hall"}),
    "kitchen": Room("kitchen", {"west": "hall", "south": "cellar"}),
    "cellar": Room("cellar", {"north": "kitchen", "east": "vault"}),
    "vault": Room("vault", {}, gold=True),
}

place = "hall"
for exit_name in moves:
    room = rooms[place]
    if exit_name in room.doors:
        place = move(room, exit_name)
        print(f"you walk through the {exit_name} to the {place}")
    else:
        print(f"no way {exit_name} from the {place}")
if rooms[place].gold:
    print(f"gold! you win in {len(moves)} moves")
else:
    print(f"still in the {place}. try again")`
    ],
    bad: [
      {
        name: "only plays the default moves list",
        code: `moves = ["east", "east", "south", "east"]

class Room:
    def __init__(self, name, doors, gold=False):
        self.name = name
        self.doors = doors
        self.gold = gold

def move(room, exit_name):
    return room.doors[exit_name]

rooms = {
    "hall": Room("hall", {"east": "kitchen", "north": "library"}),
    "library": Room("library", {"south": "hall"}),
    "kitchen": Room("kitchen", {"west": "hall", "south": "cellar"}),
    "cellar": Room("cellar", {"north": "kitchen", "east": "vault"}),
    "vault": Room("vault", {}, gold=True),
}

place = "hall"
if moves == ["east", "east", "south", "east"]:
    for exit_name in moves:
        room = rooms[place]
        if exit_name in room.doors:
            place = move(room, exit_name)
            print(f"you walk through the {exit_name} to the {place}")
        else:
            print(f"no way {exit_name} from the {place}")
    if rooms[place].gold:
        print(f"gold! you win in {len(moves)} moves")
    else:
        print(f"still in the {place}. try again")
else:
    print("still in the hall. try again")`
      }
    ]
  },
  {
    key: "projects:24",
    cases: [
      { set: { rows: [{ title: "kale", taken: false }] }, label: 'rows for the book "kale"' },
      { set: { rows: [{ title: "leek", taken: false }] }, label: 'rows for the book "leek"' }
    ],
    good: [
      `import json
rows = [{"title": "fennel", "taken": False}]
text = json.dumps(rows)
print(text)
back = json.loads(text)
print(back[0]["title"])`,
      `import json
rows = [{"title": "fennel", "taken": False}]
print(json.dumps(rows))
back = json.loads(json.dumps(rows))
print(back[0]["title"])`
    ],
    bad: [
      {
        name: "hardcodes the title fennel",
        code: `import json
rows = [{"title": "fennel", "taken": False}]
text = json.dumps(rows)
print(text)
json.loads(text)
print("fennel")`
      }
    ]
  },
  {
    key: "projects:26",
    cases: [
      { set: { shelf: ["5", "7", "1"] }, label: 'shelf = ["5", "7", "1"]' },
      { set: { shelf: ["10", "20"] }, label: 'shelf = ["10", "20"]' },
      { set: { shelf: ["0", "6"] }, label: 'shelf = ["0", "6"]' }
    ],
    good: [
      'shelf = ["4", "8"]\ntotal = 0\nfor size in shelf:\n    total = total + int(size)\nprint(total)',
      'shelf = ["4", "8"]\ntotal = 0\nfor size in shelf:\n    total += int(size)\nprint(total)'
    ],
    bad: [
      {
        name: "prints 12 for the default shelf and 0 for other shelves",
        code: 'shelf = ["4", "8"]\ntotal = 0\nfor size in shelf:\n    total = total + int(size)\nif shelf == ["4", "8"]:\n    print(12)\nelse:\n    print(0)'
      }
    ]
  },
  {
    key: "projects:27",
    cases: [
      { set: { records: [{ size: 4 }, { size: 6 }, { size: 1 }] }, label: "records with sizes 4, 6 and 1" },
      { set: { records: [{ size: 10 }] }, label: "records with one size 10" },
      { set: { records: [] }, label: "records = []" }
    ],
    good: [
      'records = [{"size": 3}, {"size": 5}]\ntotal = 0\nfor row in records:\n    total = total + row["size"]\nprint(total)',
      'records = [{"size": 3}, {"size": 5}]\ntotal = 0\nfor row in records:\n    total += row["size"]\nprint(total)'
    ],
    bad: [
      {
        name: "prints 8 for the default records and 0 for others",
        code: 'records = [{"size": 3}, {"size": 5}]\ntotal = 0\nfor row in records:\n    total = total + row["size"]\nprint(total if records == [{"size": 3}, {"size": 5}] else 0)'
      }
    ]
  },
  {
    key: "projects:28",
    cases: [
      { set: { row: { name: "kale", score: 11 } }, label: 'row with score 11' },
      { set: { row: { score: 0 } }, label: "row with score 0" },
      { set: { row: { name: "x", score: -3 } }, label: "row with score -3" }
    ],
    good: [
      'row = {"name": "turnip", "score": 7}\nprint(row["score"])',
      'row = {"name": "turnip", "score": 7}\nvalue = row["score"]\nprint(value)'
    ],
    bad: [
      {
        name: "prints 7 for the default row and adds one otherwise",
        code: 'row = {"name": "turnip", "score": 7}\nif row == {"name": "turnip", "score": 7}:\n    print(7)\nelse:\n    print(row["score"] + 1)'
      }
    ]
  },
  {
    key: "projects:29",
    cases: [
      { call: "print(Counter().add(1))", expect: "2", label: "Counter().add(1)" },
      { call: "print(Counter().add(9))", expect: "10", label: "Counter().add(9)" },
      { call: "print(Counter().add(-1))", expect: "0", label: "Counter().add(-1)" }
    ],
    good: [
      'class Counter:\n    def add(self, count):\n        return count + 1\nprint(Counter().add(1))',
      'class Counter:\n    def add(self, count):\n        return 1 + count\nprint(Counter().add(1))'
    ],
    bad: [
      {
        name: "returns count + 1 only for count 1",
        code: 'class Counter:\n    def add(self, count):\n        if count == 1:\n            return count + 1\n        return 0\nprint(Counter().add(1))'
      }
    ]
  }
];
