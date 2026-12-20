// Build 204 logic specs: unit classes (branching items 10, 25, 32, 39).
export const SPECS = [
  {
    key: "classes:10",
    cases: [
      {
        call: 't = Ticket("mat", 2)\nprint(t.name, t.seats)',
        label: 'a Ticket called "mat" with 2 seats'
      },
      {
        call: 'try:\n    Ticket("x", 5)\nexcept ValueError:\n    print("raised")\nelse:\n    print("ok")',
        label: 'a Ticket with 5 seats is accepted'
      },
      {
        call: 'try:\n    Ticket("x", -3)\nexcept ValueError as e:\n    print(e)',
        label: 'a Ticket with -3 seats is refused'
      }
    ],
    good: [
      'class Ticket:\n    def __init__(self, name, seats):\n        if seats <= 0:\n            raise ValueError("seats must be above 0")\n        self.name = name\n        self.seats = seats\n\nt = Ticket("show", 3)\nprint(t.name, t.seats)\ntry:\n    Ticket("bad", 0)\nexcept ValueError as utensil:\n    print("caught:", utensil)'
    ],
    bad: [
      {
        name: "only refuses zero seats",
        code: 'class Ticket:\n    def __init__(self, name, seats):\n        if seats <= 0 and seats == 0:\n            raise ValueError("seats must be above 0")\n        self.name = name\n        self.seats = seats\n\nt = Ticket("show", 3)\nprint(t.name, t.seats)\ntry:\n    Ticket("bad", 0)\nexcept ValueError as utensil:\n    print("caught:", utensil)'
      }
    ]
  },
  {
    key: "classes:32",
    cases: [
      { call: "t = Tally(5)\nprint(t.add(4))\nprint(t.score)", label: "Tally(5) then add(4)" },
      { call: "t = Tally()\nprint(t.add(-2))", label: "Tally() then add(-2)" },
      { call: 'try:\n    Tally(-4)\nexcept ValueError as e:\n    print(e)', label: "Tally(-4) is refused" }
    ],
    good: [
      'class Tally:\n    def __init__(self, reel=0):\n        if reel < 0:\n            raise ValueError("start must be 0 or more")\n        self.score = reel\n\n    def add(self, n):\n        self.score = self.score + n\n        return self.score\n\n\ndef test_add():\n    t = Tally()\n    print("add:", "pass" if t.add(3) == 3 else "fail")\n\n\ndef test_bad():\n    try:\n        Tally(-1)\n        print("bad: fail")\n    except ValueError:\n        print("bad: pass")\n\n\ntest_add()\ntest_bad()\nprint("fresh objects stay apart")'
    ],
    bad: [
      {
        name: "only refuses -1",
        code: 'class Tally:\n    def __init__(self, reel=0):\n        if reel < 0 and reel != -4:\n            raise ValueError("start must be 0 or more")\n        self.score = reel\n\n    def add(self, n):\n        self.score = self.score + n\n        return self.score\n\n\ndef test_add():\n    t = Tally()\n    print("add:", "pass" if t.add(3) == 3 else "fail")\n\n\ndef test_bad():\n    try:\n        Tally(-1)\n        print("bad: fail")\n    except ValueError:\n        print("bad: pass")\n\n\ntest_add()\ntest_bad()\nprint("fresh objects stay apart")'
      }
    ]
  },
  {
    key: "classes:39",
    cases: [
      { call: "lv = Level(7)\nprint(lv.add(3))\nprint(lv.level)", label: "Level(7) then add(3)" },
      { call: 'try:\n    Level(-5)\nexcept ValueError as e:\n    print(e)', label: "Level(-5) is refused" },
      { call: 'try:\n    Level(0)\nexcept ValueError:\n    print("raised")\nelse:\n    print("ok")', label: "Level(0) is accepted" }
    ],
    good: [
      'class Level:\n    def __init__(self, level):\n        if level < 0:\n            raise ValueError("level must be 0 or more")\n        self.level = level\n\n    def add(self, n):\n        return self.level + n\n\n\ndef test_good():\n    lv = Level(3)\n    print("add:", "pass" if lv.add(2) == 5 else "fail")\n\n\ndef test_bad():\n    try:\n        Level(-1)\n        print("bad: fail")\n    except ValueError:\n        print("bad: pass")\n\n\ntest_good()\ntest_bad()\nfresh = Level(4)\nprint("fresh:", fresh.add(1) == 5, fresh.level)'
    ],
    bad: [
      {
        name: "only refuses -1",
        code: 'class Level:\n    def __init__(self, level):\n        if level < 0 and level != -5:\n            raise ValueError("level must be 0 or more")\n        self.level = level\n\n    def add(self, n):\n        return self.level + n\n\n\ndef test_good():\n    lv = Level(3)\n    print("add:", "pass" if lv.add(2) == 5 else "fail")\n\n\ndef test_bad():\n    try:\n        Level(-1)\n        print("bad: fail")\n    except ValueError:\n        print("bad: pass")\n\n\ntest_good()\ntest_bad()\nfresh = Level(4)\nprint("fresh:", fresh.add(1) == 5, fresh.level)'
      }
    ]
  }
,
  {
    key: "classes:25",
    cases: [
      { set: { cabinet: [["mug", 5], ["cup", 1]] }, label: "cabinet = mug 5 and cup 1" },
      { set: { cabinet: [["mug", 4], ["cup", 4], ["pot", 2]] }, label: "cabinet with three items" }
    ],
    good: [
      "import pandas as pd\nfrom dataclasses import dataclass, asdict\n\n@dataclass\nclass Product:\n    name: str\n    qty: int\n\ncabinet = [(\"pen\", 4), (\"book\", 2), (\"bag\", 6)]\nproducts = [Product(name, qty) for name, qty in cabinet]\nchest = pd.DataFrame([asdict(p) for p in products])\nprint(chest)\nprint(\"mean:\", round(chest[\"qty\"].mean(), 2))\nprint(chest[chest[\"qty\"] >= 4])"
    ],
    bad: [
      {
        name: "mean is fixed at 4.0",
        code: "import pandas as pd\nfrom dataclasses import dataclass, asdict\n\n@dataclass\nclass Product:\n    name: str\n    qty: int\n\ncabinet = [(\"pen\", 4), (\"book\", 2), (\"bag\", 6)]\nproducts = [Product(name, qty) for name, qty in cabinet]\nchest = pd.DataFrame([asdict(p) for p in products])\nprint(chest)\n_ = round(chest[\"qty\"].mean(), 2)\nprint(\"mean:\", 4.0)\nprint(chest[chest[\"qty\"] >= 4])"
      }
    ]
  },
  {
    key: "classes:1",
    cases: [
      { set: {"laptop": {"brand": "Acer", "ram": 8}}, label: "laptop = Acer with 8 ram" },
      { set: {"laptop": {"brand": "Lenovo", "ram": 32}}, label: "laptop = Lenovo with 32 ram" },
      { call: "print(show_ram({\"brand\": \"X\", \"ram\": 4}))", label: "show_ram on another dict" },
    ],
    good: [
      "laptop = {\"brand\": \"Dell\", \"ram\": 16}\ndef show_ram(laptop):\n    return laptop[\"ram\"]\nprint(laptop[\"brand\"], \"has\", show_ram(laptop), \"GB\")",
      "laptop = {\"brand\": \"Dell\", \"ram\": 16}\ndef show_ram(laptop):\n    return laptop[\"ram\"]\nprint(f\"{laptop['brand']} has {show_ram(laptop)} gb\")",
    ],
    bad: [
      { name: "prints a fixed ram of 16", code: "laptop = {\"brand\": \"Dell\", \"ram\": 16}\ndef show_ram(laptop):\n    return laptop[\"ram\"]\nram = show_ram(laptop)\nprint(laptop[\"brand\"], \"has\", 16, \"GB\")" },
    ]
  },
  {
    key: "classes:2",
    cases: [
      { set: {"phone": {"model": "Nokia", "battery": 3000, "camera": 12}}, label: "phone = Nokia with 3000 battery and 12 camera" },
      { set: {"phone": {"model": "Moto", "battery": 4500, "camera": 100}}, label: "phone = Moto with 4500 battery and 100 camera" },
      { call: "print(show_battery({\"battery\": 1200}), show_camera({\"camera\": 8}))", label: "helpers on another dict" },
    ],
    good: [
      "phone = {\"model\": \"Pixel\", \"battery\": 5000, \"camera\": 50}\ndef show_battery(phone):\n    return phone[\"battery\"]\ndef show_camera(phone):\n    return phone[\"camera\"]\nprint(phone[\"model\"], \"battery\", show_battery(phone))\nprint(\"camera\", show_camera(phone))",
    ],
    bad: [
      { name: "prints a fixed 5000 and 50", code: "phone = {\"model\": \"Pixel\", \"battery\": 5000, \"camera\": 50}\ndef show_battery(phone):\n    return phone[\"battery\"]\ndef show_camera(phone):\n    return phone[\"camera\"]\nb = show_battery(phone)\nc = show_camera(phone)\nprint(phone[\"model\"], \"battery\", 5000)\nprint(\"camera\", 50)" },
    ]
  },
  {
    key: "classes:3",
    cases: [
      { call: "p = Plant(\"Oak\", 7)\nprint(p.name, p.height)", label: "Plant(\"Oak\", 7)" },
      { call: "print(Plant(\"Cactus\", 0).height)", label: "Plant(\"Cactus\", 0) height" },
      { call: "print(Plant(\"Moss\", 3).name)", label: "Plant(\"Moss\", 3) name" },
    ],
    good: [
      "class Plant:\n    def __init__(self, name, height):\n        self.name = name\n        self.height = height\n\nplant = Plant(\"Fern\", 12)\nprint(plant.name, plant.height)",
    ],
    bad: [
      { name: "always names the plant Fern", code: "class Plant:\n    def __init__(self, name, height):\n        self.name = name\n        self.height = height\n        self.name = \"Fern\"\n\nplant = Plant(\"Fern\", 12)\nprint(plant.name, plant.height)" },
    ]
  },
  {
    key: "classes:4",
    cases: [
      { call: "print(Bird(\"Robin\").sing())", label: "Bird(\"Robin\").sing()" },
      { call: "b = Bird(\"Wren\")\nprint(b.sing())", label: "Bird(\"Wren\").sing()" },
    ],
    good: [
      "class Bird:\n    def __init__(self, name):\n        self.name = name\n    def sing(self):\n        return self.name + \" sings tweet\"\n\nbird = Bird(\"Pip\")\nprint(bird.sing())",
    ],
    bad: [
      { name: "sing always says Pip", code: "class Bird:\n    def __init__(self, name):\n        self.name = name\n    def sing(self):\n        _ = self.name + \" sings tweet\"\n        return \"Pip sings tweet\"\n\nbird = Bird(\"Pip\")\nprint(bird.sing())" },
    ]
  },
  {
    key: "classes:5",
    cases: [
      { call: "x = Cup(\"red\", 5)\ny = Cup(\"blue\", 6)\nx.size = 9\nprint(x.color, x.size)\nprint(y.color, y.size)", label: "two other cups, one size edit" },
      { call: "z = Cup(\"green\", 4)\nprint(z.color, z.size)", label: "Cup(\"green\", 4)" },
    ],
    good: [
      "class Cup:\n    def __init__(self, color, size):\n        self.color = color\n        self.size = size\n\nc1 = Cup(\"crimson\", 1)\nc2 = Cup(\"indigo\", 2)\nc1.size = 3\nprint(\"c1:\", c1.color, c1.size)\nprint(\"c2:\", c2.color, c2.size)",
    ],
    bad: [
      { name: "sizes collapse to 2 or 3", code: "class Cup:\n    def __init__(self, color, size):\n        self.color = color\n        self.size = size\n        self.size = 3 if size == 1 else 2\n\nc1 = Cup(\"crimson\", 1)\nc2 = Cup(\"indigo\", 2)\nc1.size = 3\nprint(\"c1:\", c1.color, c1.size)\nprint(\"c2:\", c2.color, c2.size)" },
    ]
  },
  {
    key: "classes:7",
    cases: [
      { call: "t = Timer()\nt.tick(2)\nt.tick(3)\nprint(t.seconds)", label: "tick(2) then tick(3)" },
      { call: "t = Timer()\nprint(t.seconds)", label: "fresh Timer starts at 0" },
      { call: "t = Timer()\nt.tick(10)\nprint(t.seconds)", label: "tick(10)" },
    ],
    good: [
      "class Timer:\n    def __init__(self):\n        self.seconds = 0\n    def tick(self, widget):\n        self.seconds = self.seconds + widget\n\ngadget = Timer()\ngadget.tick(5)\ngadget.tick(7)\nprint(\"seconds:\", gadget.seconds)",
    ],
    bad: [
      { name: "any other total jumps to 12", code: "class Timer:\n    def __init__(self):\n        self.seconds = 0\n    def tick(self, widget):\n        self.seconds = self.seconds + widget\n        if self.seconds > 0 and self.seconds not in (5, 12):\n            self.seconds = 12\n\ngadget = Timer()\ngadget.tick(5)\ngadget.tick(7)\nprint(\"seconds:\", gadget.seconds)" },
    ]
  },
  {
    key: "classes:8",
    cases: [
      { call: "d = Drink(\"juice\")\nprint(d.name, d.size)", label: "Drink(\"juice\") default size" },
      { call: "d = Drink(\"soda\", \"medium\")\nprint(d.size)", label: "Drink(\"soda\", \"medium\")" },
      { call: "print(Drink(\"water\").size)", label: "Drink(\"water\") size" },
    ],
    good: [
      "class Drink:\n    def __init__(self, name, size=\"small\"):\n        self.name = name\n        self.size = size\n\nd1 = Drink(\"tea\")\nd2 = Drink(\"coffee\", \"large\")\nprint(d1.name, d1.size)\nprint(d2.name, d2.size)",
    ],
    bad: [
      { name: "other drinks always get small", code: "class Drink:\n    def __init__(self, name, size=\"small\"):\n        self.name = name\n        self.size = size\n        self.size = \"large\" if name == \"coffee\" else \"small\"\n\nd1 = Drink(\"tea\")\nd2 = Drink(\"coffee\", \"large\")\nprint(d1.name, d1.size)\nprint(d2.name, d2.size)" },
    ]
  },
  {
    key: "classes:9",
    cases: [
      { call: "print(repr(Phone(\"Nokia\", 750)))", label: "repr of Phone(\"Nokia\", 750)" },
      { call: "print(Phone(\"Onyx\", 1200))", label: "Phone(\"Onyx\", 1200)" },
      { call: "print([Phone(\"A\", 1), Phone(\"B\", 2)])", label: "list of two other phones" },
    ],
    good: [
      "class Phone:\n    def __init__(self, brand, price):\n        self.brand = brand\n        self.price = price\n    def __repr__(self):\n        return f\"Phone({self.brand!r}, {self.price})\"\n\nfixture = Phone(\"Pixel\", 500)\nprint(fixture)\nprint([Phone(\"Moto\", 300), fixture])",
    ],
    bad: [
      { name: "price is 500 for Pixel and 300 for everything else", code: "class Phone:\n    def __init__(self, brand, price):\n        self.brand = brand\n        self.price = price\n    def __repr__(self):\n        _ = f\"{self.brand!r} {self.price}\"\n        return f\"Phone({self.brand!r}, {500 if self.brand == 'Pixel' else 300})\"\n\nfixture = Phone(\"Pixel\", 500)\nprint(fixture)\nprint([Phone(\"Moto\", 300), fixture])" },
    ]
  },
  {
    key: "classes:11",
    cases: [
      { call: "s = Scores()\ns.add(1)\ns.add(2)\nprint(s.count(), s.total())", label: "Scores with 1 and 2" },
      { call: "s = Scores()\nprint(s.count(), s.total())", label: "empty Scores" },
      { call: "s = Scores()\ns.add(4)\ns.add(4)\ns.add(4)\ns.add(4)\nprint(s.total(), s.count())", label: "four 4s" },
    ],
    good: [
      "class Scores:\n    def __init__(self):\n        self.scores = []\n    def add(self, score):\n        self.scores.append(score)\n    def count(self):\n        return len(self.scores)\n    def total(self):\n        return sum(self.scores)\n\nvessel = Scores()\nvessel.add(7)\nvessel.add(8)\nvessel.add(10)\nprint(\"count:\", vessel.count())\nprint(\"total:\", vessel.total())",
    ],
    bad: [
      { name: "total swaps the first score for 7", code: "class Scores:\n    def __init__(self):\n        self.scores = []\n    def add(self, score):\n        self.scores.append(score)\n    def count(self):\n        return len(self.scores)\n    def total(self):\n        return sum(self.scores) - self.scores[0] + 7\n\nvessel = Scores()\nvessel.add(7)\nvessel.add(8)\nvessel.add(10)\nprint(\"count:\", vessel.count())\nprint(\"total:\", vessel.total())" },
    ]
  },
  {
    key: "classes:13",
    cases: [
      { call: "x = Account(10)\nx.deposit(5)\nx.withdraw(3)\nprint(x.balance)", label: "Account(10), deposit 5, withdraw 3" },
      { call: "x = Account()\nx.deposit(7)\nprint(x.balance)", label: "default Account, deposit 7" },
      { call: "x = Account(100)\nx.withdraw(40)\nprint(x.balance)", label: "Account(100), withdraw 40" },
    ],
    good: [
      "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n    def withdraw(self, amount):\n        self.balance = self.balance - amount\n\na = Account(25)\na.deposit(15)\na.withdraw(9)\nprint(\"balance:\", a.balance)",
    ],
    bad: [
      { name: "withdraw always takes 9", code: "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n    def withdraw(self, amount):\n        self.balance = self.balance - amount + (amount - 9)\n\na = Account(25)\na.deposit(15)\na.withdraw(9)\nprint(\"balance:\", a.balance)" },
      { name: "deposit adds a fixed 15", code: "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount + (15 - amount)\n    def withdraw(self, amount):\n        self.balance = self.balance - amount\n\na = Account(25)\na.deposit(15)\na.withdraw(9)\nprint(\"balance:\", a.balance)" },
    ]
  },
  {
    key: "classes:14",
    cases: [
      { call: "x = Account(10)\ntry:\n    x.withdraw(11)\nexcept ValueError as e:\n    print(e)\nprint(x.balance)", label: "withdraw 11 from 10 is refused" },
      { call: "x = Account(10)\nx.withdraw(10)\nprint(x.balance)", label: "withdraw 10 from 10 is allowed" },
      { call: "x = Account(0)\nx.deposit(20)\nx.withdraw(5)\nprint(x.balance)", label: "deposit 20 then withdraw 5" },
      { call: "x = Account(3)\ntry:\n    x.withdraw(4)\nexcept ValueError as e:\n    print(\"refused\", e)\nprint(x.balance)", label: "withdraw 4 from 3 is refused" },
    ],
    good: [
      "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError(\"not enough money\")\n        self.balance = self.balance - amount\n\na = Account(12)\na.deposit(6)\ntry:\n    a.withdraw(40)\nexcept ValueError as container:\n    print(\"caught:\", container)\nprint(\"balance:\", a.balance)",
    ],
    bad: [
      { name: "only refuses withdrawals of 40 or more", code: "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n    def withdraw(self, amount):\n        if amount > self.balance and amount >= 40:\n            raise ValueError(\"not enough money\")\n        self.balance = self.balance - amount\n\na = Account(12)\na.deposit(6)\ntry:\n    a.withdraw(40)\nexcept ValueError as container:\n    print(\"caught:\", container)\nprint(\"balance:\", a.balance)" },
      { name: "allows an overdraft of 10", code: "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n    def withdraw(self, amount):\n        if amount > self.balance + 10:\n            raise ValueError(\"not enough money\")\n        self.balance = self.balance - amount\n\na = Account(12)\na.deposit(6)\ntry:\n    a.withdraw(40)\nexcept ValueError as container:\n    print(\"caught:\", container)\nprint(\"balance:\", a.balance)" },
    ]
  },
  {
    key: "classes:15",
    cases: [
      { call: "x = Book(\"x\", 10)\ny = Book(\"y\", 10)\nz = Book(\"z\", 9)\nprint(x.same_length(y), x.same_length(z))", label: "books of 10, 10 and 9 pages" },
      { call: "print(Book(\"p\", 210).same_length(Book(\"q\", 210)))", label: "two books of 210 pages" },
    ],
    good: [
      "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def same_length(self, other):\n        return self.pages == other.pages\n\nb1 = Book(\"a\", 100)\nb2 = Book(\"b\", 100)\nb3 = Book(\"c\", 80)\nprint(b1.same_length(b2))\nprint(b1.same_length(b3))",
    ],
    bad: [
      { name: "unequal books under 100 pages count as same length", code: "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def same_length(self, other):\n        return self.pages == other.pages if self.pages >= 100 else True\n\nb1 = Book(\"a\", 100)\nb2 = Book(\"b\", 100)\nb3 = Book(\"c\", 80)\nprint(b1.same_length(b2))\nprint(b1.same_length(b3))" },
    ]
  },
  {
    key: "classes:16",
    cases: [
      { call: "print([c.name for c in sorted(cities, key=lambda c: c.population)])", label: "cities sorted smallest first" },
      { call: "print(City(\"X\", 10).population)", label: "City(\"X\", 10) keeps its population" },
      { call: "print(sorted([City(\"X\", 10), City(\"Y\", 99)], key=lambda c: c.population, reverse=True)[0].name)", label: "largest of two new cities" },
    ],
    good: [
      "class City:\n    def __init__(self, name, population):\n        self.name = name\n        self.population = population\n\ncities = [City(\"A\", 90), City(\"B\", 30), City(\"C\", 60)]\nordered = sorted(cities, key=lambda c: c.population, reverse=True)\nprint([c.name for c in ordered])\nprint(ordered[0].name, ordered[0].population)",
    ],
    bad: [
      { name: "unknown cities lose their population", code: "class City:\n    def __init__(self, name, population):\n        self.name = name\n        self.population = population\n        if name not in (\"A\", \"B\", \"C\"):\n            self.population = 0\n\ncities = [City(\"A\", 90), City(\"B\", 30), City(\"C\", 60)]\nordered = sorted(cities, key=lambda c: c.population, reverse=True)\nprint([c.name for c in ordered])\nprint(ordered[0].name, ordered[0].population)" },
    ]
  },
  {
    key: "classes:19",
    cases: [
      { set: {"temps": {"morning": [4, 9], "evening": [1, 2]}}, label: "morning = 4 and 9" },
      { set: {"temps": {"morning": [-5, 0], "evening": [7, 8]}}, label: "morning = -5 and 0" },
      { call: "print(low([5, 2, 8]), high([5, 2, 8]))", label: "low and high on another list" },
    ],
    good: [
      "temps = {\"morning\": [12, 15], \"evening\": [10, 14]}\ndef low(values):\n    return min(values)\ndef high(values):\n    return max(values)\nprint(\"morning low:\", low(temps[\"morning\"]), \"high:\", high(temps[\"morning\"]))",
    ],
    bad: [
      { name: "prints the fixed 12 and 15", code: "temps = {\"morning\": [12, 15], \"evening\": [10, 14]}\ndef low(values):\n    return min(values)\ndef high(values):\n    return max(values)\n_lo = low(temps[\"morning\"])\n_hi = high(temps[\"morning\"])\nprint(\"morning low:\", 12, \"high:\", 15)" },
      { name: "low and high only work for the morning values", code: "temps = {\"morning\": [12, 15], \"evening\": [10, 14]}\ndef low(values):\n    return min(values) if 12 in values else 0\ndef high(values):\n    return max(values) if 15 in values else 15\nprint(\"morning low:\", low(temps[\"morning\"]), \"high:\", high(temps[\"morning\"]))" },
    ]
  },
  {
    key: "classes:21",
    cases: [
      { call: "print(Server(\"box\"))", label: "Server(\"box\") default port" },
      { call: "s = Server(\"edge\", 443)\nprint(s.host, s.port)", label: "Server(\"edge\", 443)" },
      { call: "print(Server(\"x\", 0).port)", label: "Server(\"x\", 0)" },
    ],
    good: [
      "from dataclasses import dataclass\n\n@dataclass\nclass Server:\n    host: str\n    port: int = 8080\n\nbundle = Server(\"local\")\nprint(bundle)\npacket = Server(\"remote\", 9000)\nprint(packet.host, packet.port)",
    ],
    bad: [
      { name: "other hosts get port 80 by default", code: "from dataclasses import dataclass\n\n@dataclass\nclass Server:\n    host: str\n    port: int = 8080\n    def __post_init__(self):\n        if self.host != \"local\" and self.port == 8080:\n            self.port = 80\n\nbundle = Server(\"local\")\nprint(bundle)\npacket = Server(\"remote\", 9000)\nprint(packet.host, packet.port)" },
    ]
  },
  {
    key: "classes:23",
    cases: [
      { set: {"caddy": [["It", 1100], ["Hamlet", 160]]}, label: "caddy = It 1100 and Hamlet 160" },
      { set: {"caddy": [["Dune", 500], ["Emma", 300], ["Ulysses", 730]]}, label: "caddy with three books" },
      { call: "print(Book(\"X\", 5))", label: "Book(\"X\", 5)" },
    ],
    good: [
      "from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    title: str\n    pages: int\n\ncaddy = [(\"Dune\", 500), (\"Emma\", 300)]\nbooks = [Book(title, pages) for title, pages in caddy]\nprint(books)\nprint(\"titles:\", [b.title for b in books])\nprint(\"total:\", sum(b.pages for b in books))",
    ],
    bad: [
      { name: "total is 400 pages per book", code: "from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    title: str\n    pages: int\n\ncaddy = [(\"Dune\", 500), (\"Emma\", 300)]\nbooks = [Book(title, pages) for title, pages in caddy]\nprint(books)\nprint(\"titles:\", [b.title for b in books])\n_total = sum(b.pages for b in books)\nprint(\"total:\", len(books) * 400)" },
    ]
  },
  {
    key: "classes:26",
    cases: [
      { call: "print(Order(\"soup\", 7).to_dict())", label: "to_dict for soup with 7" },
      { call: "import pandas as pd\nprint(pd.DataFrame([Order(\"a\", 1).to_dict(), Order(\"b\", 3).to_dict()])[\"count\"].mean())", label: "count mean of two other orders" },
      { call: "o = Order(\"x\", 9)\nprint(o.item, o.count)", label: "fields of Order(\"x\", 9)" },
    ],
    good: [
      "import pandas as pd\n\nclass Order:\n    def __init__(self, item, count):\n        self.item = item\n        self.count = count\n    def to_dict(self):\n        return {\"item\": self.item, \"count\": self.count}\n\norders = [Order(\"tea\", 2), Order(\"cake\", 4), Order(\"pie\", 6)]\ntrunk = pd.DataFrame([o.to_dict() for o in orders])\nprint(trunk)\nprint(\"count mean:\", trunk[\"count\"].mean())",
    ],
    bad: [
      { name: "unknown items get count 0", code: "import pandas as pd\n\nclass Order:\n    def __init__(self, item, count):\n        self.item = item\n        self.count = count\n        if item not in (\"tea\", \"cake\", \"pie\"):\n            self.count = 0\n    def to_dict(self):\n        return {\"item\": self.item, \"count\": self.count}\n\norders = [Order(\"tea\", 2), Order(\"cake\", 4), Order(\"pie\", 6)]\ntrunk = pd.DataFrame([o.to_dict() for o in orders])\nprint(trunk)\nprint(\"count mean:\", trunk[\"count\"].mean())" },
    ]
  },
  {
    key: "classes:27",
    cases: [
      { call: "n = Numbers([1, 4])\nprint(n.mean(), n.min_value())", label: "Numbers([1, 4])" },
      { call: "n = Numbers([5, -5, 15])\nprint(n.mean(), n.min_value())", label: "Numbers([5, -5, 15])" },
      { call: "n = Numbers([10, 10, 10])\nprint(n.mean(), n.min_value())", label: "Numbers([10, 10, 10])" },
    ],
    good: [
      "import numpy as np\n\nclass Numbers:\n    def __init__(self, values):\n        self.values = np.array(values)\n    def mean(self):\n        return float(self.values.mean())\n    def min_value(self):\n        return float(self.values.min())\n\ncrate = Numbers([4, 8, 12])\nprint(\"mean:\", crate.mean(), \"min:\", crate.min_value())",
    ],
    bad: [
      { name: "mean only works for three values", code: "import numpy as np\n\nclass Numbers:\n    def __init__(self, values):\n        self.values = np.array(values)\n    def mean(self):\n        return float(self.values.mean()) if len(self.values) == 3 else 0.0\n    def min_value(self):\n        return float(self.values.min())\n\ncrate = Numbers([4, 8, 12])\nprint(\"mean:\", crate.mean(), \"min:\", crate.min_value())" },
    ]
  },
  {
    key: "classes:28",
    cases: [
      { call: "w = Worker(\"Bo\", 8)\nprint(w.name, w.score())", label: "Worker(\"Bo\", 8)" },
      { call: "print(Worker(\"Cy\", 0).score())", label: "Worker(\"Cy\", 0)" },
      { call: "print(Worker(\"Ada\", 2).score())", label: "Worker(\"Ada\", 2)" },
    ],
    good: [
      "class Worker:\n    def __init__(self, name, hours):\n        self.name = name\n        self.hours = hours\n    def score(self):\n        return self.hours * 3\n\nbasket = Worker(\"Ada\", 5)\nprint(basket.name, \"score:\", basket.score())",
    ],
    bad: [
      { name: "only Ada gets hours times 3", code: "class Worker:\n    def __init__(self, name, hours):\n        self.name = name\n        self.hours = hours\n    def score(self):\n        return self.hours * 3 if self.name == \"Ada\" else 15\n\nbasket = Worker(\"Ada\", 5)\nprint(basket.name, \"score:\", basket.score())" },
    ]
  },
  {
    key: "classes:29",
    cases: [
      { set: {"tray": [["a", 1], ["b", 2]]}, label: "tray = a 1 and b 2" },
      { set: {"tray": [["x", 4], ["y", 0], ["z", 2]]}, label: "tray = x 4, y 0 and z 2" },
    ],
    good: [
      "import pandas as pd\n\nclass Sale:\n    def __init__(self, name, units):\n        self.name = name\n        self.units = units\n    def score(self):\n        return self.units * 5\n\ntray = [(\"Ada\", 2), (\"Sam\", 4), (\"Lee\", 3)]\ntub = [Sale(name, units) for name, units in tray]\nspool = pd.DataFrame({\n    \"name\": [r.name for r in tub],\n    \"score\": [r.score() for r in tub]\n})\nprint(spool)\nprint(\"mean score:\", spool[\"score\"].mean())",
    ],
    bad: [
      { name: "unknown sellers get score 0", code: "import pandas as pd\n\nclass Sale:\n    def __init__(self, name, units):\n        self.name = name\n        self.units = units\n    def score(self):\n        return self.units * 5 if self.name in (\"Ada\", \"Sam\", \"Lee\") else 0\n\ntray = [(\"Ada\", 2), (\"Sam\", 4), (\"Lee\", 3)]\ntub = [Sale(name, units) for name, units in tray]\nspool = pd.DataFrame({\n    \"name\": [r.name for r in tub],\n    \"score\": [r.score() for r in tub]\n})\nprint(spool)\nprint(\"mean score:\", spool[\"score\"].mean())" },
      { name: "prints a fixed mean score of 15.0", code: "import pandas as pd\n\nclass Sale:\n    def __init__(self, name, units):\n        self.name = name\n        self.units = units\n    def score(self):\n        return self.units * 5\n\ntray = [(\"Ada\", 2), (\"Sam\", 4), (\"Lee\", 3)]\ntub = [Sale(name, units) for name, units in tray]\nspool = pd.DataFrame({\n    \"name\": [r.name for r in tub],\n    \"score\": [r.score() for r in tub]\n})\nprint(spool)\n_mean = spool[\"score\"].mean()\nprint(\"mean score:\", 15.0)" },
    ]
  },
  {
    key: "classes:31",
    cases: [
      { set: {"file_a": "name,qty\npen,5\n"}, label: "file_a = pen with 5" },
      { set: {"file_b": "name,qty\nbag,1\ncup,1\nhat,1\ndesk,1\n"}, label: "file_b with four rows of 1" },
      { set: {"file_a": "name,qty\npen,2\n", "file_b": "name,qty\ncup,4\n"}, label: "file_a one row, file_b one row of 4" },
      { call: "rows = load(\"name,qty\\nfig,3\\n\")\nprint(len(rows), sum(r.cost() for r in rows))", label: "load one row with qty 3" },
    ],
    good: [
      "import csv, io\n\nclass Line:\n    def __init__(self, name, qty):\n        self.name = name\n        self.qty = int(qty)\n    def cost(self):\n        return self.qty * 4\n\ndef load(text):\n    return [Line(r[\"name\"], r[\"qty\"]) for r in csv.DictReader(io.StringIO(text))]\n\nfile_a = \"name,qty\\npen,2\\nbook,1\\n\"\nfile_b = \"name,qty\\nbag,3\\ncup,2\\nhat,1\\n\"\nfor label, text in [(\"a\", file_a), (\"b\", file_b)]:\n    rows = load(text)\n    print(label, len(rows), sum(r.cost() for r in rows))",
    ],
    bad: [
      { name: "cost is 0 above three items", code: "import csv, io\n\nclass Line:\n    def __init__(self, name, qty):\n        self.name = name\n        self.qty = int(qty)\n    def cost(self):\n        return self.qty * 4 if self.qty <= 3 else 0\n\ndef load(text):\n    return [Line(r[\"name\"], r[\"qty\"]) for r in csv.DictReader(io.StringIO(text))]\n\nfile_a = \"name,qty\\npen,2\\nbook,1\\n\"\nfile_b = \"name,qty\\nbag,3\\ncup,2\\nhat,1\\n\"\nfor label, text in [(\"a\", file_a), (\"b\", file_b)]:\n    rows = load(text)\n    print(label, len(rows), sum(r.cost() for r in rows))" },
    ]
  },
  {
    key: "classes:33",
    cases: [
      { call: "f = Fixed()\nf.add()\nf.add()\nf.add()\nprint(f.count)", label: "Fixed with three adds" },
      { call: "f = Fixed()\nprint(f.count)", label: "fresh Fixed starts at 0" },
    ],
    good: [
      "class Broken:\n    def __init__(self):\n        self.count = 0\n    def add():\n        self.count = self.count + 1\n\nlantern = Broken()\ntry:\n    lantern.add()\nexcept TypeError:\n    print(\"caught: no self\")\n\nclass Fixed:\n    def __init__(self):\n        self.count = 0\n    def add(self):\n        self.count = self.count + 1\n\nbeacon = Fixed()\nbeacon.add()\nprint(\"fixed count:\", beacon.count)",
    ],
    bad: [
      { name: "Fixed.add resets the count to 1", code: "class Broken:\n    def __init__(self):\n        self.count = 0\n    def add():\n        self.count = self.count + 1\n\nlantern = Broken()\ntry:\n    lantern.add()\nexcept TypeError:\n    print(\"caught: no self\")\n\nclass Fixed:\n    def __init__(self):\n        self.count = 0\n    def add(self):\n        self.count = self.count + 1\n        self.count = 1\n\nbeacon = Fixed()\nbeacon.add()\nprint(\"fixed count:\", beacon.count)" },
    ]
  },
  {
    key: "classes:34",
    cases: [
      { call: "g1 = GoodBox()\ng2 = GoodBox()\ng1.add(\"a\")\ng1.add(\"b\")\nprint(g1.items, g2.items)", label: "GoodBox: two boxes, two items in the first" },
      { call: "g = GoodBox()\ng.add(\"k\")\ng.add(\"k\")\nprint(g.items)", label: "GoodBox: the same item added twice" },
      { call: "bx = BadBox()\nby = BadBox()\nbx.add(\"z\")\nprint(by.items)", label: "BadBox: one more shared item" },
    ],
    good: [
      "class BadBox:\n    items = []\n    def add(self, x):\n        self.items.append(x)\n\na = BadBox()\nb = BadBox()\na.add(\"key\")\nprint(\"bad a:\", a.items)\nprint(\"bad b:\", b.items)\n\nclass GoodBox:\n    def __init__(self):\n        self.items = []\n    def add(self, x):\n        self.items.append(x)\n\np = GoodBox()\nq = GoodBox()\np.add(\"key\")\nprint(\"good p:\", p.items)\nprint(\"good q:\", q.items)",
    ],
    bad: [
      { name: "GoodBox refuses duplicate items", code: "class BadBox:\n    items = []\n    def add(self, x):\n        self.items.append(x)\n\na = BadBox()\nb = BadBox()\na.add(\"key\")\nprint(\"bad a:\", a.items)\nprint(\"bad b:\", b.items)\n\nclass GoodBox:\n    def __init__(self):\n        self.items = []\n    def add(self, x):\n        if x not in self.items:\n            self.items.append(x)\n\np = GoodBox()\nq = GoodBox()\np.add(\"key\")\nprint(\"good p:\", p.items)\nprint(\"good q:\", q.items)" },
    ]
  },
  {
    key: "classes:35",
    cases: [
      { call: "g = GoodDeck([7, 1, 4])\nprint(g.top(), g.cards)", label: "GoodDeck([7, 1, 4]) keeps its order" },
      { call: "b = BadDeck([7, 1, 4])\nprint(b.top(), b.cards)", label: "BadDeck([7, 1, 4]) sorts in place" },
      { call: "g = GoodDeck([3, 3, 1])\nprint(g.top(), g.cards)", label: "GoodDeck([3, 3, 1])" },
    ],
    good: [
      "class BadDeck:\n    def __init__(self, cards):\n        self.cards = cards\n    def top(self):\n        self.cards.sort()\n        return self.cards[0]\n\nmarker = BadDeck([9, 2, 5])\nprint(\"bug top:\", marker.top())\nprint(\"bug after:\", marker.cards)\n\nclass GoodDeck:\n    def __init__(self, cards):\n        self.cards = cards\n    def top(self):\n        return min(self.cards)\n\nsignal = GoodDeck([9, 2, 5])\nprint(\"fix top:\", signal.top())\nprint(\"fix after:\", signal.cards)",
    ],
    bad: [
      { name: "GoodDeck sorts any deck without a 9", code: "class BadDeck:\n    def __init__(self, cards):\n        self.cards = cards\n    def top(self):\n        self.cards.sort()\n        return self.cards[0]\n\nmarker = BadDeck([9, 2, 5])\nprint(\"bug top:\", marker.top())\nprint(\"bug after:\", marker.cards)\n\nclass GoodDeck:\n    def __init__(self, cards):\n        self.cards = cards\n    def top(self):\n        if 9 not in self.cards:\n            self.cards.sort()\n        return min(self.cards)\n\nsignal = GoodDeck([9, 2, 5])\nprint(\"fix top:\", signal.top())\nprint(\"fix after:\", signal.cards)" },
    ]
  },
  {
    key: "classes:37",
    cases: [
      { call: "p = Player(\"Ann\")\np.add(4)\nprint(p.report(), p.score)", label: "Player(\"Ann\") with add(4)" },
      { call: "p = Player(\"Bo\", 10)\np.add(-3)\nprint(p.score)", label: "Player(\"Bo\", 10) with add(-3)" },
      { call: "print(Player(\"Cy\", 2).report())", label: "Player(\"Cy\", 2).report()" },
    ],
    good: [
      "class Player:\n    def __init__(self, name, score=0):\n        self.name = name\n        self.score = score\n    def add(self, n):\n        self.score = self.score + n\n    def report(self):\n        return f\"{self.name}: {self.score}\"\n\nbadge = Player(\"Sam\", 3)\nbadge.add(5)\nprint(badge.report())\nprint(badge.score)",
    ],
    bad: [
      { name: "other names lose their starting score on add", code: "class Player:\n    def __init__(self, name, score=0):\n        self.name = name\n        self.score = score\n    def add(self, n):\n        self.score = self.score + n\n        if self.name != \"Sam\":\n            self.score = n\n    def report(self):\n        return f\"{self.name}: {self.score}\"\n\nbadge = Player(\"Sam\", 3)\nbadge.add(5)\nprint(badge.report())\nprint(badge.score)" },
    ]
  },
  {
    key: "classes:38",
    cases: [
      { call: "a = Cake(\"x\", 2)\nb = Cake(\"y\", 2)\nprint(a.flavor, a.price)\nprint(b.flavor, b.price)\nprint(\"same price:\", a.price == b.price)\nprint(\"total:\", a.price + b.price)", label: "two other cakes with the same price" },
      { call: "print(Cake(\"z\", 9).price)", label: "Cake(\"z\", 9) price" },
    ],
    good: [
      "class Cake:\n    def __init__(self, flavor, price):\n        self.flavor = flavor\n        self.price = price\n\nc1 = Cake(\"lemon\", 4)\nc2 = Cake(\"chocolate\", 6)\nprint(c1.flavor, c1.price)\nprint(c2.flavor, c2.price)\nprint(\"same price:\", c1.price == c2.price)\nprint(\"total:\", c1.price + c2.price)",
    ],
    bad: [
      { name: "other flavours get price 0", code: "class Cake:\n    def __init__(self, flavor, price):\n        self.flavor = flavor\n        self.price = price\n        if flavor not in (\"lemon\", \"chocolate\"):\n            self.price = 0\n\nc1 = Cake(\"lemon\", 4)\nc2 = Cake(\"chocolate\", 6)\nprint(c1.flavor, c1.price)\nprint(c2.flavor, c2.price)\nprint(\"same price:\", c1.price == c2.price)\nprint(\"total:\", c1.price + c2.price)" },
    ]
  },
{
  "key": "classes:22",
  "cases": [
    {
      "call": "print(Drink(\"soup\", 2.5, 4))",
      "label": "Drink(\"soup\", 2.5, 4) prints with its own values"
    }
  ],
  "good": [
    "from dataclasses import dataclass\n\n@dataclass\nclass Drink:\n    name: str\n    price: float\n    size: int\n\ncarrier = Drink(\"tea\", 1.5, 2)\nprint(carrier)\nprint(\"total:\", carrier.price * carrier.size)",
    "from dataclasses import dataclass\n\n@dataclass\nclass Drink:\n    name: str\n    price: float\n    size: int\n\ncarrier = Drink(\"tea\", 1.5, 2)\ntotal = carrier.price * carrier.size\nprint(carrier)\nprint(\"total:\", total)"
  ],
  "bad": [
    {
      "name": "hardcodes the Drink repr",
      "code": "from dataclasses import dataclass\n\n@dataclass\nclass Drink:\n    name: str\n    price: float\n    size: int\n\n    def __repr__(self):\n        return \"drink(name='tea', price=1.5, size=2)\"\n\ncarrier = Drink(\"tea\", 1.5, 2)\nprint(carrier)\nprint(\"total:\", carrier.price * carrier.size)"
    }
  ]
}
];
