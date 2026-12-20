// Build 203 hidden logic checks: source of truth.
//
// Each spec names one graded item and gives:
//   cases  - hidden inputs (set: rebind top-level variables) or a call to run
//            after the learner's code, with the right answer for that case.
//   good   - model solutions that must pass the default task AND every case.
//   bad    - wrong-logic solutions that copy the default output but must fail
//            at least one case (the B-050 flaw).
//
// tools/check-logic.mjs runs every model in real python3, then writes
// out/v2-b203/js/logic-cases.js from the verified specs only.

const BASICS_JARS_GOOD = (cond) => `baskets = 10
trays = 6
jars = baskets * trays
if ${cond}:
    print(f"{jars} jars is plenty")
else:
    print("too few jars")`;

const BASICS_JARS_BAD = (cond) => `baskets = 10
trays = 6
jars = baskets * trays
if ${cond}:
    print(f"{jars} jars is plenty")
else:
    print("too few jars")`;

export const SPECS = [
  {
    key: "basics:6",
    cases: [{ set: { crates: 7 }, expect: "56", label: "crates = 7" }],
    good: ["crates = 5\nprint(crates * 8)"],
    bad: [{ name: "prints 40 directly", code: "crates = 5\nprint(40)" }]
  },
  {
    key: "basics:8",
    cases: [{ set: { dish: "leek" }, expect: "leek is on the plate", label: 'dish = "leek"' }],
    good: ['dish = "cabbage"\nprint(f"{dish} is on the plate")'],
    bad: [{ name: "f-string with no hole", code: 'dish = "cabbage"\nprint(f"cabbage is on the plate")' }]
  },
  {
    key: "basics:9",
    cases: [
      { set: { turnip: 11 }, expect: "hot pumpkin", label: "turnip = 11" },
      { set: { turnip: 10 }, expect: "", label: "turnip = 10" }
    ],
    good: ['turnip = 14\nif turnip > 10:\n    print("hot pumpkin")'],
    bad: [
      { name: "off by one: > 11", code: 'turnip = 14\nif turnip > 11:\n    print("hot pumpkin")' },
      { name: "too low: > 9", code: 'turnip = 14\nif turnip > 9:\n    print("hot pumpkin")' }
    ]
  },
  {
    key: "basics:10",
    cases: [
      { set: { leeks: 6 }, expect: "Too many", label: "leeks = 6" },
      { set: { leeks: 5 }, expect: "just right", label: "leeks = 5" }
    ],
    good: ['leeks = 3\nif leeks > 5:\n    print("Too many")\nelse:\n    print("just right")'],
    bad: [{ name: "off by one: > 6", code: 'leeks = 3\nif leeks > 6:\n    print("Too many")\nelse:\n    print("just right")' }]
  },
  {
    key: "basics:11",
    cases: [
      {
        set: { baskets: 17, trays: 3 },
        has: ["51", "jars is plenty"],
        lacks: ["too few jars"],
        label: "baskets = 17 and trays = 3 (jars = 51)"
      },
      {
        set: { baskets: 10, trays: 5 },
        has: ["too few jars"],
        lacks: ["jars is plenty"],
        label: "baskets = 10 and trays = 5 (jars = 50)"
      }
    ],
    good: [
      BASICS_JARS_GOOD("jars > 50"),
      BASICS_JARS_GOOD("jars >= 51"),
      BASICS_JARS_GOOD("not jars <= 50"),
      BASICS_JARS_GOOD("50 < jars"),
      BASICS_JARS_GOOD("jars > 25 * 2"),
      `baskets = 4
trays = 3
jars = baskets * trays
if jars > 50:
    print(f"{jars} jars is plenty")
else:
    print("too few jars")`
    ],
    bad: [
      { name: "jars > 51 (the screenshot)", code: BASICS_JARS_BAD("jars > 51") },
      { name: "jars >= 50", code: BASICS_JARS_BAD("jars >= 50") },
      { name: "jars > 52", code: BASICS_JARS_BAD("jars > 52") }
    ]
  },
  {
    key: "basics:12",
    cases: [{ set: { toppings: ["kale", "leek", "mint"] }, expect: "kale", label: 'toppings = ["kale", "leek", "mint"]' }],
    good: ['toppings = ["cheese", "turnip", "mint"]\nprint(toppings[0])'],
    bad: [{ name: "prints a literal list item", code: 'toppings = ["cheese", "turnip", "mint"]\nprint(["cheese", "turnip", "mint"][0])' }]
  },
  {
    key: "basics:16",
    cases: [{ set: { beets: 20 }, expect: "23", label: "beets = 20" }],
    good: ['beets = int("12")\nprint(beets + 3)'],
    bad: [{ name: "prints 15 directly", code: 'beets = int("12")\nprint(15)' }]
  },
  {
    key: "basics:17",
    cases: [
      {
        set: { crates: ["10", "4", "7"] },
        expect: "left: 7\nleft: 1\nleft: 4",
        label: 'crates = ["10", "4", "7"]'
      }
    ],
    good: ['crates = ["9", "6", "4"]\nfor c in crates:\n    print("left:", int(c) - 3)'],
    bad: [
      { name: "subtracts 1", code: 'crates = ["9", "6", "4"]\nfor c in crates:\n    print("left:", int(c) - 1)' },
      { name: "prints one fixed line", code: 'crates = ["9", "6", "4"]\nfor c in crates:\n    print("left: 6")' }
    ]
  },
  {
    key: "basics:20",
    cases: [
      { set: { score: 10 }, expect: "Big", label: "score = 10" },
      { set: { score: 9 }, expect: "medium", label: "score = 9" },
      { set: { score: 5 }, expect: "medium", label: "score = 5" },
      { set: { score: 4 }, expect: "Small", label: "score = 4" }
    ],
    good: ['score = 7\nif score > 9:\n    print("Big")\nelif score > 4:\n    print("medium")\nelse:\n    print("Small")'],
    bad: [
      {
        name: "second test > 5",
        code: 'score = 7\nif score > 9:\n    print("Big")\nelif score > 5:\n    print("medium")\nelse:\n    print("Small")'
      }
    ]
  },
  {
    key: "basics:23",
    cases: [
      { set: { label: "abcdefgh" }, expect: "abcdefgh", label: 'label = "abcdefgh" (8 letters)' },
      { set: { label: "abcdefghi" }, expect: "long word", label: 'label = "abcdefghi" (9 letters)' },
      { set: { label: "abcdef" }, expect: "abcdef", label: 'label = "abcdef" (6 letters)' },
      { set: { label: "abcde" }, expect: "short word", label: 'label = "abcde" (5 letters)' }
    ],
    good: [
      'label = "turnip"\nif len(label) > 8:\n    print("long word")\nelif len(label) > 5:\n    print(label.lower())\nelse:\n    print("short word")'
    ],
    bad: [
      {
        name: "first test > 7",
        code: 'label = "turnip"\nif len(label) > 7:\n    print("long word")\nelif len(label) > 5:\n    print(label.lower())\nelse:\n    print("short word")'
      },
      {
        name: "second test > 4",
        code: 'label = "turnip"\nif len(label) > 8:\n    print("long word")\nelif len(label) > 4:\n    print(label.lower())\nelse:\n    print("short word")'
      }
    ]
  },
  {
    key: "basics:26",
    cases: [{ call: 'shout("kale")', expect: "KALE", label: 'shout("kale")' }],
    good: ['def shout(beet):\n    print(beet.upper())\nshout("fennel")'],
    bad: [{ name: "prints a fixed word", code: 'def shout(beet):\n    print("FENNEL")\nshout("fennel")' }]
  },
  {
    key: "basics:27",
    cases: [{ call: 'join("kale", "leek")', expect: "kale leek", label: 'join("kale", "leek")' }],
    good: ['def join(a, b):\n    print(a, b)\njoin("hot", "taro")'],
    bad: [{ name: "prints fixed words", code: 'def join(a, b):\n    print("hot taro")\njoin("hot", "taro")' }]
  },
  {
    key: "basics:28",
    cases: [{ call: "add(2, 3)", expect: "5", label: "add(2, 3)" }],
    good: ["def add(a, b):\n    return a + b\nprint(add(4, 5))"],
    bad: [{ name: "returns 4 + 5 always", code: "def add(a, b):\n    return 4 + 5\nprint(add(4, 5))" }]
  },
  {
    key: "basics:29",
    cases: [{ call: "scoop({'x': 'kale', 'y': 'leek'}, 'y')", expect: "leek", label: "scoop({'x': 'kale', 'y': 'leek'}, 'y')" }],
    good: ['def scoop(d, key):\n    return d[key]\nbowl = {"a": "kale", "b": "leek"}\nprint(scoop(bowl, "b"))'],
    bad: [
      {
        name: "returns the first value",
        code: 'def scoop(d, key):\n    for k in d:\n        return d[k]\nbowl = {"a": "kale", "b": "leek"}\nprint(scoop(bowl, "b"))'
      }
    ]
  },
  {
    key: "basics:40",
    cases: [{ set: { price: 7 }, expect: "7.00", label: "price = 7" }],
    good: ['price = 3\nprint(f"{price:.2f}")'],
    bad: [{ name: "formats the literal 3", code: 'price = 3\nprint(f"{3:.2f}")' }]
  },
  {
    key: "basics:47",
    cases: [
      {
        set: { prices: [1.25, 2.5] },
        expect: "total: 3.75\ntop: 2.5\nrounded: 4",
        label: "prices = [1.25, 2.5]"
      }
    ],
    good: [
      'prices = [float("1.25"), float("2.5"), float("3.0")]\nprint("total:", sum(prices))\nprint("top:", max(prices))\nprint("rounded:", round(sum(prices)))'
    ],
    bad: [
      {
        name: "prints fixed numbers",
        code: 'prices = [float("1.25"), float("2.5"), float("3.0")]\nprint("total:", 6.75)\nprint("top:", max(prices))\nprint("rounded:", round(sum(prices)))'
      }
    ]
  },
  {
    key: "basics:48",
    cases: [
      { set: { turnips: 6 }, expect: "some", label: "turnips = 6" },
      { set: { turnips: 5 }, expect: "", label: "turnips = 5" }
    ],
    good: [
      'turnips = 7\nif turnips > 5:\n    if turnips > 6:\n        print("plenty")\n    else:\n        print("some")'
    ],
    bad: [
      {
        name: "outer test > 4",
        code: 'turnips = 7\nif turnips > 4:\n    if turnips > 6:\n        print("plenty")\n    else:\n        print("some")'
      }
    ]
  },
  {
    key: "basics:59",
    cases: [
      { call: 'label("leek")', expect: "kale: leek", label: 'label("leek")' },
      { call: "label()", expect: "kale: fennel", label: "label()" }
    ],
    good: ['def label(oatcake="fennel"):\n    print("kale: " + oatcake)\nlabel()'],
    bad: [{ name: "ignores the argument", code: 'def label(oatcake="fennel"):\n    print("kale: fennel")\nlabel()' }]
  },
  {
    key: "basics:60",
    cases: [{ call: "two()", expect: "(1, 2)", label: "two()" }],
    good: ["def two():\n    return 1, 2\na, rye = two()\nprint(rye)"],
    bad: [{ name: "returns 5 and 2", code: "def two():\n    return 5, 2\na, rye = two()\nprint(rye)" }]
  },
  {
    key: "basics:63",
    cases: [
      {
        set: { pots: [{ name: "kale", bowls: 2 }, { name: "leek", bowls: 5 }] },
        expect: "kale: 2\nleek: 5\n7\n2",
        label: 'pots = [{"name": "kale", "bowls": 2}, {"name": "leek", "bowls": 5}]'
      }
    ],
    good: [
      'pots = [{"name": "dahl", "bowls": 4}, {"name": "soup", "bowls": 3}]\ntotal = 0\nfor pot in pots:\n    print(f"{pot[\'name\']}: {pot[\'bowls\']}")\n    total = total + pot["bowls"]\nprint(total)\nprint(len(pots))'
    ],
    bad: [
      {
        name: "counts pots instead of bowls",
        code: 'pots = [{"name": "dahl", "bowls": 4}, {"name": "soup", "bowls": 3}]\ntotal = 0\nfor pot in pots:\n    print(f"{pot[\'name\']}: {pot[\'bowls\']}")\n    total = total + 1\nprint(total)\nprint(len(pots))'
      }
    ]
  }
];

export const PLACEMENT_SPECS = [
  {
    key: "basics:first",
    cases: [{ set: { nums: [3, 5] }, expect: "6\n10\n8", label: "nums = [3, 5]" }],
    good: ["nums = [4, 8, 2]\nfor n in nums:\n    print(n * 2)\nprint(sum(nums))"],
    bad: [{ name: "prints 14 directly", code: "nums = [4, 8, 2]\nfor n in nums:\n    print(n * 2)\nprint(14)" }]
  },
  {
    key: "basics:extra",
    cases: [{ set: { spuds: ["kale", "leek"] }, expect: "KALE\nLEEK\n2", label: 'spuds = ["kale", "leek"]' }],
    good: ['spuds = ["mash", "roast", "soup"]\nfor s in spuds:\n    print(s.upper())\nprint(len(spuds))'],
    bad: [{ name: "prints 3 directly", code: 'spuds = ["mash", "roast", "soup"]\nfor s in spuds:\n    print(s.upper())\nprint(3)' }]
  },
  {
    key: "intermediate:first",
    cases: [
      {
        set: { words: ["tea", "coffee", "pie"] },
        expect: "['pie', 'coffee', 'tea']\ncoffee\n3",
        label: 'words = ["tea", "coffee", "pie"]'
      }
    ],
    good: ['words = ["mash", "roast", "soup"]\nprint(words[::-1])\nprint(max(words, key=len))\nprint(17 // 5)'],
    bad: [
      {
        name: "sorts instead of slicing",
        code: 'words = ["mash", "roast", "soup"]\nwords[::-1]\nprint(sorted(words, reverse=True))\nprint(max(words, key=len))\nprint(17 // 5)'
      }
    ]
  },
  {
    key: "intermediate:extra",
    cases: [
      {
        set: { words: ["b", "a", "b", "c"] },
        expect: "['c', 'b', 'b', 'a']\n0\n3 2",
        label: 'words = ["b", "a", "b", "c"]'
      }
    ],
    good: ['words = ["mash", "roast", "mash"]\nprint(sorted(words, reverse=True))\nprint(words.count("mash"))\nprint(17 // 5, 17 % 5)'],
    bad: [
      {
        name: "prints count 2 directly",
        code: 'words = ["mash", "roast", "mash"]\nprint(sorted(words, reverse=True))\nprint(2)\nprint(17 // 5, 17 % 5)'
      }
    ]
  },
  {
    key: "objects:first",
    cases: [
      {
        call: 'b = Basket()\nb.add("kale")\nb.add("leek")\nb.add("mint")\nprint(b.items)\nprint(len(b.items))',
        expect: "['kale', 'leek', 'mint']\n3",
        label: "a new Basket with kale, leek and mint"
      }
    ],
    good: [
      'class Basket:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        self.items.append(item)\nb = Basket()\nb.add("mash")\nb.add("roast")\nprint(b.items)\nprint(len(b.items))'
    ],
    bad: [
      {
        name: "add stops after two items",
        code: 'class Basket:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        if len(self.items) < 2:\n            self.items.append(item)\nb = Basket()\nb.add("mash")\nb.add("roast")\nprint(b.items)\nprint(len(b.items))'
      }
    ]
  },
  {
    key: "projects:first",
    cases: [
      {
        call: 'print(box("kale", 7))\nprint(box("leek", 2))',
        expect: "KALE x7\nLEEK x2",
        label: 'box("kale", 7) and box("leek", 2)'
      }
    ],
    good: [
      'def box(label, count):\n    return f"{label.upper()} x{count}"\nlabels = ["mash", "roast"]\ncounts = [3, 5]\ntotal = 0\nfor i in range(len(labels)):\n    print(box(labels[i], counts[i]))\n    total = total + counts[i]\nprint(total)'
    ],
    bad: [
      {
        name: "box only knows the two default labels",
        code: 'def box(label, count):\n    if label == "mash":\n        return "MASH x3"\n    return "ROAST x5"\nprint(box("mash", 3))\nprint(box("roast", 5))\nprint(8)'
      }
    ]
  },
  {
    key: "projects-two:extra",
    cases: [
      {
        set: { orders: { item: ["pie", "pie", "soup"], qty: [1, 2, 3] } },
        expect: "6\n[('pie', 3), ('soup', 3)]",
        label: 'orders = {"item": ["pie", "pie", "soup"], "qty": [1, 2, 3]}'
      }
    ],
    good: [
      'import pandas as pd\norders = {"item": ["mash", "roast", "mash"], "qty": [2, 4, 1]}\ndf = pd.DataFrame(orders)\nprint(df["qty"].sum())\nprint(list(df.groupby("item")["qty"].sum().sort_index().items()))'
    ],
    bad: [
      {
        name: "prints fixed lines",
        code: 'import pandas as pd\norders = {"item": ["mash", "roast", "mash"], "qty": [2, 4, 1]}\ndf = pd.DataFrame(orders)\ndf.groupby("item")["qty"].sum()\nprint(7)\nprint([("mash", 3), ("roast", 4)])'
      }
    ]
  },
  {
    key: "statistics:first",
    cases: [{ set: { numbers: [1, 3, 5] }, expect: "3.0\n2.67\n1.63", label: "numbers = [1, 3, 5]" }],
    good: [
      "import numpy as np\nnumbers = np.array([3, 5, 5, 7, 10])\nprint(numbers.mean())\nprint(round(numbers.var(), 2))\nprint(round(numbers.std(), 2))"
    ],
    bad: [
      {
        name: "prints fixed variance and std",
        code: "import numpy as np\nnumbers = np.array([3, 5, 5, 7, 10])\nprint(numbers.mean())\nprint(5.6)\nprint(2.37)"
      }
    ]
  },
  {
    key: "ml:first",
    cases: [
      {
        set: {
          train: [[1, "low"], [2, "low"], [3, "low"], [10, "high"]],
          test: [[2.5, "low"], [9, "high"], [4, "low"]]
        },
        expect: "['low', 'high', 'low']\n1.0",
        label: "train = [(1, low), (2, low), (3, low), (10, high)] and test = [(2.5, low), (9, high), (4, low)]"
      }
    ],
    good: [
      'train = [(1, "low"), (2, "low"), (4, "high"), (5, "high")]\ntest = [(1.5, "low"), (3, "low"), (4.5, "high")]\nguesses = []\nfor x, label in test:\n    nearest = min(train, key=lambda row: abs(row[0] - x))\n    guesses.append(nearest[1])\nprint(guesses)\ncorrect = sum(1 for g, t in zip(guesses, test) if g == t[1])\nprint(round(correct / len(test), 2))'
    ],
    bad: [
      {
        name: "prints fixed guesses",
        code: 'train = [(1, "low"), (2, "low"), (4, "high"), (5, "high")]\ntest = [(1.5, "low"), (3, "low"), (4.5, "high")]\nmin([1], key=abs)\nprint(["low", "low", "high"])\nprint(1.0)'
      }
    ]
  },
  {
    key: "apis-json:first",
    cases: [
      {
        set: { data: { city: "Leeds", tags: ["tea"] }, text: '{"ok": false, "count": 7}' },
        expect: '{"city": "Leeds", "tags": ["tea"]}\nFalse\n7',
        label: 'data = {"city": "Leeds", "tags": ["tea"]} and text = \'{"ok": false, "count": 7}\''
      }
    ],
    good: [
      'import json\ndata = {"city": "York", "tags": ["tea", "cake"]}\nprint(json.dumps(data, sort_keys=True))\ntext = \'{"ok": true, "count": 4}\'\nparsed = json.loads(text)\nprint(parsed["ok"])\nprint(parsed["count"])'
    ],
    bad: [
      {
        name: "prints fixed lines",
        code: 'import json\ndata = {"city": "York", "tags": ["tea", "cake"]}\ntext = \'{"ok": true, "count": 4}\'\njson.dumps(data)\njson.loads(text)\nprint(\'{"city": "York", "tags": ["tea", "cake"]}\')\nprint(True)\nprint(4)'
      }
    ]
  },
  {
    key: "apis-json:extra",
    cases: [
      {
        set: { response: '{"city": "Bath", "orders": [{"qty": 4}]}' },
        expect: 'Bath\n4\n{"city": "Bath", "total": 4}',
        label: 'response = \'{"city": "Bath", "orders": [{"qty": 4}]}\''
      }
    ],
    good: [
      'import json\nresponse = \'{"city": "Leeds", "orders": [{"qty": 2}, {"qty": 3}]}\'\nparsed = json.loads(response)\ncity = parsed["city"]\ntotal = sum(o["qty"] for o in parsed["orders"])\nprint(city)\nprint(total)\nprint(json.dumps({"city": city, "total": total}))'
    ],
    bad: [
      {
        name: "prints fixed lines",
        code: 'import json\nresponse = \'{"city": "Leeds", "orders": [{"qty": 2}, {"qty": 3}]}\'\njson.loads(response)\nprint("Leeds")\nprint(5)\nprint(json.dumps({"city": "Leeds", "total": 5}))'
      }
    ]
  },
  {
    key: "classes:first",
    cases: [
      {
        call: 'b = Bag("pantry")\nb.put("kale")\nb.put("leek")\nb.put("mint")\nprint(b.name)\nprint(b.items)\nprint(len(b.items))',
        expect: "pantry\n['kale', 'leek', 'mint']\n3",
        label: 'a Bag called "pantry" with kale, leek and mint'
      }
    ],
    good: [
      'class Bag:\n    def __init__(self, name):\n        self.name = name\n        self.items = []\n    def put(self, item):\n        self.items.append(item)\nb = Bag("lunch")\nb.put("mash")\nb.put("pie")\nprint(b.name)\nprint(b.items)\nprint(len(b.items))'
    ],
    bad: [
      {
        name: "put stops after two items",
        code: 'class Bag:\n    def __init__(self, name):\n        self.name = name\n        self.items = []\n    def put(self, item):\n        if len(self.items) < 2:\n            self.items.append(item)\nb = Bag("lunch")\nb.put("mash")\nb.put("pie")\nprint(b.name)\nprint(b.items)\nprint(len(b.items))'
      }
    ]
  },
  {
    key: "classes:extra",
    cases: [
      {
        call: 'a = Account("ben", 10)\na.deposit(5)\nprint(a.name, a.balance, a.value)\nc = Account("cy")\nprint(c.name, c.balance, c.value)',
        expect: "ben 15 15\ncy 0 0",
        label: 'Account("ben", 10) with deposit 5, and Account("cy") with no balance'
      }
    ],
    good: [
      'class Account:\n    def __init__(self, name, balance=0):\n        self.name = name\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n    @property\n    def value(self):\n        return self.balance\na = Account("ann", 5)\na.deposit(3)\nprint(a.name, a.balance, a.value)'
    ],
    bad: [
      {
        name: "value ignores the balance",
        code: 'class Account:\n    def __init__(self, name, balance=0):\n        self.name = name\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n    @property\n    def value(self):\n        return 8\na = Account("ann", 5)\na.deposit(3)\nprint(a.name, a.balance, a.value)'
      }
    ]
  },
  {
    key: "projects-five:first",
    cases: [
      {
        set: { train: [0, 2, 4], test: [3, 5] },
        expect: "2.0\n2.0\n1.0\npredict 3",
        label: "train = [0, 2, 4] and test = [3, 5]"
      }
    ],
    good: [
      'train = [1, 2, 3, 4]\ntest = [3, 5]\nmean = sum(train) / len(train)\nprint(mean)\ndef mae(prediction, actual):\n    return sum(abs(prediction - a) for a in actual) / len(actual)\nprint(round(mae(mean, test), 2))\nprint(round(mae(3, test), 2))\nprint("predict 3" if mae(3, test) < mae(mean, test) else "train mean")'
    ],
    bad: [
      {
        name: "prints fixed lines",
        code: 'train = [1, 2, 3, 4]\ntest = [3, 5]\ndef mae(prediction, actual):\n    return sum(abs(prediction - a) for a in actual) / len(actual)\nprint(2.5)\nprint(1.5)\nprint(1.0)\nprint("predict 3")'
      }
    ]
  },
  {
    key: "vector-search:first",
    cases: [
      {
        set: {
          docs: { d1: "red apple tea pie", d2: "red apple tea", d3: "apple pie", d4: "tea", d5: "car" },
          query: "red apple tea pie"
        },
        expect: "d1 4\nd2 3\nd3 2\nd4 1\nd5 0\nbest: d1\nhits: 4",
        label: "five docs with scores 4, 3, 2, 1 and 0 for the query"
      }
    ],
    good: [
      'docs = {"d1": "red apple", "d2": "green apple", "d3": "red car"}\nquery = "red apple"\nqwords = set(query.split())\nscores = []\nfor key, text in docs.items():\n    shared = len(qwords & set(text.split()))\n    scores.append((key, shared))\nranked = sorted(scores, key=lambda pair: -pair[1])\nfor key, score in ranked:\n    print(key, score)\nprint("best:", ranked[0][0])\nprint("hits:", sum(1 for _, s in scores if s > 0))'
    ],
    bad: [
      {
        name: "prints fixed lines",
        code: 'docs = {"d1": "red apple", "d2": "green apple", "d3": "red car"}\nquery = "red apple"\nset(query.split())\nsorted(docs)\nprint("d1 2")\nprint("d2 1")\nprint("d3 1")\nprint("best: d1")\nprint("hits: 3")'
      }
    ]
  },
  {
    key: "vector-search:extra",
    cases: [
      {
        set: { docs: [[1, 0], [0, 1]], query: [0, 1] },
        expect: "[0.0, 1.0]\n1",
        label: "docs = [[1, 0], [0, 1]] and query = [0, 1]"
      },
      {
        call: "print(round(cosine([3, 4], [6, 8]), 2))\nprint(round(cosine([1, 0], [0, 1]), 2))\nprint(round(cosine([2, 0], [1, 0]), 2))",
        expect: "1.0\n0.0\n1.0",
        label: "cosine([3, 4], [6, 8]), cosine([1, 0], [0, 1]) and cosine([2, 0], [1, 0])"
      }
    ],
    good: [
      'import math\ndocs = [[1, 0], [0, 1], [1, 1]]\nquery = [1, 0]\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    na = math.sqrt(sum(x * x for x in a))\n    nb = math.sqrt(sum(y * y for y in b))\n    if na == 0 or nb == 0:\n        return 0.0\n    return dot / (na * nb)\nscores = [round(cosine(d, query), 2) for d in docs]\nprint(scores)\nprint(max(range(len(scores)), key=lambda i: scores[i]))'
    ],
    bad: [
      {
        name: "cosine only knows the default vectors",
        code: 'import math\ndocs = [[1, 0], [0, 1], [1, 1]]\nquery = [1, 0]\ndef cosine(a, b):\n    if a == [1, 0] and b == [1, 0]:\n        return 1.0\n    if a == [1, 1]:\n        return 0.71\n    return 0.0\nscores = [round(cosine(d, query), 2) for d in docs]\nprint(scores)\nprint(max(range(len(scores)), key=lambda i: scores[i]))'
      }
    ]
  }
];

// Units 2-9: functions, guards, conditions and checks with other inputs.
export const MORE_SPECS = [
  {
    key: "intermediate:27",
    cases: [{ call: "total(1, 2, 3)", expect: "6", label: "total(1, 2, 3)" }],
    good: ["def total(a, b, c):\n    return a + b + c\nprint(total(4, 6, 9))"],
    bad: [{ name: "returns 19 always", code: "def total(a, b, c):\n    return 19\nprint(total(4, 6, 9))" }]
  },
  {
    key: "intermediate:28",
    cases: [{ call: "gap(b=4, a=10)", expect: "6", label: "gap(b=4, a=10)" }],
    good: ["def gap(a, b):\n    return a - b\nprint(gap(b=2, a=9))"],
    bad: [{ name: "adds then subtracts 4", code: "def gap(a, b):\n    return a + b - 4\nprint(gap(b=2, a=9))" }]
  },
  {
    key: "intermediate:29",
    cases: [{ call: "box_volume(2, 3, 5)", expect: "30", label: "box_volume(2, 3, 5)" }],
    good: [
      'import math\ndef box_volume(a, b, c):\n    return a * b * c\nprint("volume:", box_volume(a=2, b=3, c=4))\nprint("ceil:", math.ceil(2.3))'
    ],
    bad: [
      {
        name: "only knows the chosen numbers",
        code: 'import math\ndef box_volume(a, b, c):\n    if (a, b, c) == (2, 3, 4):\n        return 24\n    return a + b + c\nprint("volume:", box_volume(a=2, b=3, c=4))\nprint("ceil:", math.ceil(2.3))'
      }
    ]
  },
  {
    key: "intermediate:30",
    cases: [
      { call: "odds(5)", expect: "[1, 3, 5]", label: "odds(5)" },
      { call: "odds(1)", expect: "[1]", label: "odds(1)" }
    ],
    good: ["def odds(chisel):\n    return [n for n in range(1, chisel + 1) if n % 2 == 1]\nprint(odds(9))"],
    bad: [
      {
        name: "returns a fixed list",
        code: "def odds(chisel):\n    return [1, 3, 5, 7, 9]\nprint(odds(9))"
      }
    ]
  },
  {
    key: "intermediate:31",
    cases: [
      {
        call: 'd = {"name": "leek"}\nadd_size(d, "huge")\nprint(d["size"])',
        expect: "huge",
        label: 'add_size({"name": "leek"}, "huge")'
      }
    ],
    good: [
      'def add_size(parsnip, spanner):\n    parsnip["size"] = spanner\n    return spanner\nparsnip = {"name": "leek"}\nprint(add_size(parsnip, "large"))'
    ],
    bad: [
      {
        name: "stores a fixed value",
        code: 'def add_size(parsnip, spanner):\n    parsnip["size"] = "large"\n    return spanner\nparsnip = {"name": "leek"}\nprint(add_size(parsnip, "large"))'
      }
    ]
  },
  {
    key: "intermediate:32",
    cases: [
      { set: { answer: "12" }, expect: "36", label: 'answer = "12"' },
      { set: { answer: "x" }, expect: "not a number", label: 'answer = "x"' }
    ],
    good: ['answer = "9"\nif answer.isdigit():\n    print(int(answer) * 3)\nelse:\n    print("not a number")'],
    bad: [
      {
        name: "prints 27 for any number",
        code: 'answer = "9"\nif answer.isdigit():\n    print(27)\nelse:\n    print("not a number")'
      }
    ]
  },
  {
    key: "data:38",
    cases: [
      {
        call: 'r = summary([{"size": 2}, {"size": 5}])\nprint(r["count"], r["total"])',
        expect: "2 7",
        label: 'summary([{"size": 2}, {"size": 5}])'
      }
    ],
    good: [
      'def summary(records):\n    return {"count": len(records), "total": sum(r["size"] for r in records)}\nprint(summary([{"size": 4}, {"size": 6}])["total"])'
    ],
    bad: [
      {
        name: "total is fixed at 10",
        code: 'def summary(records):\n    return {"count": len(records), "total": 10}\nprint(summary([{"size": 4}, {"size": 6}])["total"])'
      }
    ]
  },
  {
    key: "practice:2",
    cases: [{ call: 'print(check_name("kale"))', expect: "kale", label: 'check_name("kale")' }],
    good: [
      'def check_name(budget):\n    if budget == "":\n        raise ValueError("no name")\n    return budget\ntry:\n    check_name("")\nexcept ValueError:\n    print("no name")'
    ],
    bad: [
      {
        name: "raises for every name",
        code: 'def check_name(budget):\n    raise ValueError("no name")\ntry:\n    check_name("")\nexcept ValueError:\n    print("no name")'
      }
    ]
  },
  {
    key: "practice:3",
    cases: [
      { call: "print(drop(10))", expect: "8", label: "drop(10)" },
      { call: 'try:\n    drop(0)\nexcept AssertionError:\n    print("stopped")', expect: "stopped", label: "drop(0)" }
    ],
    good: ["def drop(n):\n    assert n > 0\n    return n - 2\nprint(drop(5))"],
    bad: [{ name: "returns 3 always", code: "def drop(n):\n    assert n > 0\n    return 3\nprint(drop(5))" }]
  },
  {
    key: "practice:4",
    cases: [
      { call: 'print(age_of("12"))', expect: "12", label: 'age_of("12")' },
      {
        call: 'try:\n    age_of("x")\nexcept ValueError as e:\n    print(e)',
        expect: "age must be a whole number",
        label: 'age_of("x")'
      }
    ],
    good: [
      'def age_of(text):\n    if not text.isdigit():\n        raise ValueError("age must be a whole number")\n    return int(text)\ntry:\n    age_of("9x")\nexcept ValueError as e:\n    print(e)'
    ],
    bad: [
      {
        name: "returns 9 for any number",
        code: 'def age_of(text):\n    if not text.isdigit():\n        raise ValueError("age must be a whole number")\n    return 9\ntry:\n    age_of("9x")\nexcept ValueError as e:\n    print(e)'
      }
    ]
  },
  {
    key: "practice:5",
    cases: [
      { call: 'try:\n    print(check_even("10"))\nexcept ValueError as e:\n    print(e)', expect: "10", label: 'check_even("10")' },
      { call: 'try:\n    check_even("9")\nexcept ValueError as e:\n    print(e)', expect: "not even", label: 'check_even("9")' },
      { call: 'try:\n    check_even("")\nexcept ValueError as e:\n    print(e)', expect: "no value", label: 'check_even("")' }
    ],
    good: [
      'def check_even(word):\n    if word == "":\n        raise ValueError("no value")\n    n = int(word)\n    if n % 2 != 0:\n        raise ValueError("not even")\n    return n\nfor word in ["", "7", "8"]:\n    try:\n        print(check_even(word))\n    except ValueError as e:\n        print(e)'
    ],
    bad: [
      {
        name: "only rejects the chosen odd number",
        code: 'def check_even(word):\n    if word == "":\n        raise ValueError("no value")\n    n = int(word)\n    if n % 2 == 1 and n == 7:\n        raise ValueError("not even")\n    return n\nfor word in ["", "7", "8"]:\n    try:\n        print(check_even(word))\n    except ValueError as e:\n        print(e)'
      }
    ]
  },
  {
    key: "practice:19",
    cases: [
      { set: { bank: { tea: 10, cake: 5 } }, expect: "14\n0", label: 'bank = {"tea": 10, "cake": 5}' },
      { set: { bank: { tea: 12, cake: 8 } }, expect: "16\n3", label: 'bank = {"tea": 12, "cake": 8}' }
    ],
    good: [
      'bank = {"tea": 12, "cake": 2}\nbank["tea"] = bank["tea"] + 4\nif bank["cake"] >= 5:\n    bank["cake"] = bank["cake"] - 5\nprint(bank["tea"])\nprint(bank["cake"])'
    ],
    bad: [
      {
        name: "test > 5 instead of >= 5",
        code: 'bank = {"tea": 12, "cake": 2}\nbank["tea"] = bank["tea"] + 4\nif bank["cake"] > 5:\n    bank["cake"] = bank["cake"] - 5\nprint(bank["tea"])\nprint(bank["cake"])'
      }
    ]
  },
  {
    key: "practice:31",
    cases: [
      { call: 'print(ok("abcdef1"))', expect: "True", label: 'ok("abcdef1")' },
      { call: 'print(ok("abcdef"))', expect: "False", label: 'ok("abcdef")' },
      { call: 'print(ok("abc1"))', expect: "False", label: 'ok("abc1")' }
    ],
    good: [
      'def ok(password):\n    if len(password) < 6:\n        return False\n    for ch in password:\n        if ch.isdigit():\n            return True\n    return False\nprint(ok("leek"))'
    ],
    bad: [
      {
        name: "long password passes without a digit",
        code: 'def ok(password):\n    for ch in password:\n        if ch.isdigit():\n            return True\n    return len(password) >= 6\nprint(ok("leek"))'
      }
    ]
  },
  {
    key: "objects:28",
    cases: [
      {
        call: 'b = Bookshelf()\nb.add("a")\nb.add("b")\nb.add("c")\nprint(b.count())\nprint(b.has("b"))',
        expect: "3\nTrue",
        label: "a Bookshelf with three titles"
      }
    ],
    good: [
      'class Bookshelf:\n    """A small shelf."""\n    def __init__(self):\n        self.books = []\n    def add(self, title):\n        self.books.append(title)\n    def count(self):\n        return len(self.books)\n    def has(self, title):\n        return title in self.books\n    def __str__(self):\n        return "shelf " + str(len(self.books))\nb = Bookshelf()\nb.add("dune")\nb.add("emma")\nprint(b)\nprint("has:", b.has("zine"))'
    ],
    bad: [
      {
        name: "count stops at 2",
        code: 'class Bookshelf:\n    """A small shelf."""\n    def __init__(self):\n        self.books = []\n    def add(self, title):\n        self.books.append(title)\n    def count(self):\n        return 2\n    def has(self, title):\n        return title in self.books\n    def __str__(self):\n        return "shelf " + str(len(self.books))\nb = Bookshelf()\nb.add("dune")\nb.add("emma")\nprint(b)\nprint("has:", b.has("zine"))'
      }
    ]
  }
];
