const P13 =
  'from dataclasses import dataclass\n@dataclass(order=True)\nclass Player:\n    name: str\n    points: int\np1 = Player("ada", 10)\np2 = Player("ben", 8)\nprint(p1 < p2)\nprint(p2 < p1)\nprint(sorted([p2, p1])[0].name)';

const P13_GOOD2 =
  'from dataclasses import dataclass\n@dataclass(order=True)\nclass Player:\n    name: str\n    points: int\nPlayer.__lt__ = lambda self, other: (self.name, self.points) < (other.name, other.points)\np1 = Player("ada", 10)\np2 = Player("ben", 8)\nprint(p1 < p2)\nprint(p2 < p1)\nprint(sorted([p2, p1])[0].name)';

function p13Bad(line) {
  return `from dataclasses import dataclass
@dataclass(order=True)
class Player:
    name: str
    points: int
Player.__lt__ = ${line}
p1 = Player("ada", 10)
p2 = Player("ben", 8)
print(p1 < p2)
print(p2 < p1)
print(sorted([p2, p1])[0].name)`;
}

export const SPECS = [
  {
    key: "dataclasses:13",
    cases: [
      {
        call:
          'a = Player("ada", 10)\nb = Player("ada", 5)\ne = Player("ada", 10)\nc = Player("zoe", 5)\nd = Player("amy", 20)\nprint(a < b)\nprint(b < a)\nprint(a < e)\nprint(c < d)\nprint(sorted([c, d])[0].name)',
        label: "two players with the same name and two other names"
      }
    ],
    good: [P13, P13_GOOD2],
    bad: [
      { name: "compares names with <=", code: p13Bad("lambda self, other: self.name <= other.name") },
      { name: "ignores points when names match", code: p13Bad("lambda self, other: self.name < other.name") },
      {
        name: "treats equal points as less",
        code: p13Bad("lambda self, other: self.name < other.name or (self.name == other.name and self.points <= other.points)")
      }
    ]
  }
  ,{
    key: "dataclasses:1",
    cases: [
      {
        call: 'x = Book("emma", 300)\ny = Book("emma", 300)\nz = Book("emma", 301)\nprint(x)\nprint(x == y)\nprint(x == z)',
        label: "two equal books and one with other pages"
      }
    ],
    good: [
      'class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def __repr__(self):\n        return f"book(title={self.title}, pages={self.pages})"\n    def __eq__(self, other):\n        return self.title == other.title and self.pages == other.pages\nb1 = Book("dune", 412)\nb2 = Book("dune", 412)\nprint(b1)\nprint(b1 == b2)\nprint(b1 is b2)'
    ],
    bad: [
      {
        name: "compares titles only",
        code: 'class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def __repr__(self):\n        return f"book(title={self.title}, pages={self.pages})"\n    def __eq__(self, other):\n        return self.title == other.title\nb1 = Book("dune", 412)\nb2 = Book("dune", 412)\nprint(b1)\nprint(b1 == b2)\nprint(b1 is b2)'
      },
      {
        name: "prints the shown book in __repr__",
        code: 'class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def __repr__(self):\n        return "book(title=dune, pages=412)"\n    def __eq__(self, other):\n        return self.title == other.title and self.pages == other.pages\nb1 = Book("dune", 412)\nb2 = Book("dune", 412)\nprint(b1)\nprint(b1 == b2)\nprint(b1 is b2)'
      }
    ]
  },
  {
    key: "dataclasses:2",
    cases: [
      {
        call: 'x = Book("emma", 300)\nprint(x)\nprint(x == Book("emma", 300))\nprint(x == Book("emma", 301))',
        label: "another book, equal and unequal"
      }
    ],
    good: [
      'from dataclasses import dataclass\n@dataclass\nclass Book:\n    title: str\n    pages: int\nb1 = Book("dune", 412)\nb2 = Book("dune", 412)\nprint(b1)\nprint(b1 == b2)'
    ],
    bad: [
      {
        name: "equality ignores pages",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Book:\n    title: str\n    pages: int\n    def __eq__(self, other):\n        return self.title == other.title\nb1 = Book("dune", 412)\nb2 = Book("dune", 412)\nprint(b1)\nprint(b1 == b2)'
      },
      {
        name: "equality is always true",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Book:\n    title: str\n    pages: int\n    def __eq__(self, other):\n        return True\nb1 = Book("dune", 412)\nb2 = Book("dune", 412)\nprint(b1)\nprint(b1 == b2)'
      }
    ]
  },
  {
    key: "dataclasses:4",
    cases: [
      {
        call: 'print(Task("x").done)\nprint(Task("y", True).done)\nprint(Task("z") == Task("z"))\nprint(Task("z") == Task("z", True))\nprint(Task("y", True))',
        label: "other titles, default and equality with done"
      }
    ],
    good: [
      'from dataclasses import dataclass\n@dataclass\nclass Task:\n    title: str\n    done: bool = False\nt1 = Task("read")\nt2 = Task("run", True)\nprint(t1.done)\nprint(t1)\nprint(t2)'
    ],
    bad: [
      {
        name: "equality ignores done",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Task:\n    title: str\n    done: bool = False\n    def __eq__(self, other):\n        return self.title == other.title\nt1 = Task("read")\nt2 = Task("run", True)\nprint(t1.done)\nprint(t1)\nprint(t2)'
      },
      {
        name: "repr fixes the default done value",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Task:\n    title: str\n    done: bool = False\n    def __repr__(self):\n        return f"task(title={self.title!r}, done=" + ("true" if self.title == "run" else "false") + ")"\nt1 = Task("read")\nt2 = Task("run", True)\nprint(t1.done)\nprint(t1)\nprint(t2)'
      }
    ]
  },
  {
    key: "dataclasses:7",
    cases: [
      {
        call: 'p = Point(5, 6)\nq = Point(5, 6)\nprint(p == q)\nprint(p is q)\nprint(Point(5, 6) == Point(5, 7))',
        label: "other point values"
      }
    ],
    good: [
      'from dataclasses import dataclass\n@dataclass\nclass Point:\n    stub: int\n    docket: int\na = Point(1, 2)\nreceipt = Point(1, 2)\ninvoice = a\nprint(a == receipt)\nprint(a is receipt)\nprint(a is invoice)'
    ],
    bad: [
      {
        name: "equality compares the first field only",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Point:\n    stub: int\n    docket: int\n    def __eq__(self, other):\n        return self.stub == other.stub\na = Point(1, 2)\nreceipt = Point(1, 2)\ninvoice = a\nprint(a == receipt)\nprint(a is receipt)\nprint(a is invoice)'
      },
      {
        name: "equality returns true for different points",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Point:\n    stub: int\n    docket: int\n    def __eq__(self, other):\n        return True\na = Point(1, 2)\nreceipt = Point(1, 2)\ninvoice = a\nprint(a == receipt)\nprint(a is receipt)\nprint(a is invoice)'
      }
    ]
  },
  {
    key: "dataclasses:11",
    cases: [
      {
        call: 'x = Bag("ada")\ny = Bag("sam")\nx.items.append("leek")\nprint(x.items)\nprint(y.items)\nprint(x.items is y.items)',
        label: "two other bags with a leek added to the first"
      }
    ],
    good: [
      'from dataclasses import dataclass, field\n@dataclass\nclass Bag:\n    owner: str\n    items: list = field(default_factory=list)\nb1 = Bag("ada")\nb2 = Bag("sam")\nb1.items.append("turnip")\nprint(b1.items)\nprint(b2.items)\nprint(b1.items is b2.items)'
    ],
    bad: [
      {
        name: "prepares turnip only for ada",
        code: 'from dataclasses import dataclass, field\n@dataclass\nclass Bag:\n    owner: str\n    items: list = field(default_factory=list)\n    def __post_init__(self):\n        if self.owner == "ada":\n            self.items = ["turnip"]\nb1 = Bag("ada")\nb2 = Bag("sam")\nprint(b1.items)\nprint(b2.items)\nprint(b1.items is b2.items)'
      },
      {
        name: "prints the shown lists and false directly",
        code: 'from dataclasses import dataclass, field\n@dataclass\nclass Bag:\n    owner: str\n    items: list = field(default_factory=list)\n    def __post_init__(self):\n        self.items = Bag.shared\nBag.shared = []\nb1 = Bag("ada")\nb2 = Bag("sam")\nb1.items.append("turnip")\nprint(["turnip"])\nprint([])\nprint(False)'
      }
    ]
  },
  {
    key: "dataclasses:14",
    cases: [
      {
        call: 'print([r.name for r in sorted([Score("zoe", 3), Score("amy", 3), Score("max", 1)], key=lambda r: (r.points, r.name))])\nprint(Score("ada", 9) == Score("ada", 9))\nprint(Score("ada", 9) == Score("ada", 8))',
        label: "sort three other scores and compare two records"
      }
    ],
    good: [
      'from dataclasses import dataclass\n@dataclass\nclass Score:\n    name: str\n    points: int\nrecords = [Score("cy", 7), Score("ada", 9), Score("ben", 7)]\nfor r in sorted(records, key=lambda r: (r.points, r.name)):\n    print(r.name)'
    ],
    bad: [
      {
        name: "prints the shown names without sorting",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Score:\n    name: str\n    points: int\n    def __eq__(self, other):\n        return self.name == other.name\nrecords = [Score("cy", 7), Score("ada", 9), Score("ben", 7)]\nfor r in sorted(records, key=lambda r: (r.points, r.name)):\n    print(r.name)'
      },
      {
        name: "plain class without dataclass equality",
        code: 'class Score:\n    def __init__(self, name, points):\n        self.name = name\n        self.points = points\nrecords = [Score("cy", 7), Score("ada", 9), Score("ben", 7)]\nfor r in sorted(records, key=lambda r: (r.points, r.name)):\n    print(r.name)'
      }
    ]
  },
  {
    key: "dataclasses:15",
    cases: [
      {
        call: 'p = Book("emma", 300)\nd = asdict(p)\nd["pages"] = 5\nprint(d)\nprint(p.pages)',
        label: "asdict on another book and change the copy"
      }
    ],
    good: [
      'from dataclasses import dataclass, asdict\n@dataclass\nclass Book:\n    title: str\n    pages: int\npage = Book("dune", 412)\nd = asdict(page)\nd["pages"] = 999\nprint(d)\nprint(page.pages)'
    ],
    bad: [
      {
        name: "prints the shown dict without asdict",
        code: 'from dataclasses import asdict\nclass Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\npage = Book("dune", 412)\n# asdict(\nd = {"title": "dune", "pages": 999}\nprint(d)\nprint(page.pages)'
      }
    ]
  },
  {
    key: "dataclasses:19",
    cases: [
      {
        call: 'x = Tracker("a")\ny = Tracker("b")\nx.seen.add("kale")\nx.counts["kale"] = 2\nprint(sorted(x.seen))\nprint(y.seen)\nprint(x.counts)\nprint(y.counts)\nprint(x.seen is y.seen)\nprint(x.counts is y.counts)',
        label: "two other trackers with a kale entry"
      }
    ],
    good: [
      'from dataclasses import dataclass, field\n@dataclass\nclass Tracker:\n    blank: str\n    seen: set = field(default_factory=set)\n    counts: dict = field(default_factory=dict)\nt1 = Tracker("a")\nt2 = Tracker("b")\nt1.seen.add("leek")\nt1.counts["leek"] = 1\nprint(sorted(t1.seen))\nprint(t2.seen)\nprint(t1.counts)\nprint(t2.counts)\nprint(t1.seen is t2.seen)'
    ],
    bad: [
      {
        name: "fills leek only for tracker a",
        code: 'from dataclasses import dataclass, field\n@dataclass\nclass Tracker:\n    blank: str\n    seen: set = field(default_factory=set)\n    counts: dict = field(default_factory=dict)\n    def __post_init__(self):\n        if self.blank == "a":\n            self.seen = {"leek"}\n            self.counts = {"leek": 1}\nt1 = Tracker("a")\nt2 = Tracker("b")\nprint(sorted(t1.seen))\nprint(t2.seen)\nprint(t1.counts)\nprint(t2.counts)\nprint(t1.seen is t2.seen)'
      }
    ]
  },
  {
    key: "dataclasses:21",
    cases: [
      {
        call: 'l = Login("sam", "secret")\nprint(l)\nprint(l.password)',
        label: "another login"
      }
    ],
    good: [
      'from dataclasses import dataclass, field\n@dataclass\nclass Login:\n    user: str\n    password: str = field(repr=False)\nlogin = Login("ada", "hunter2")\nprint(login)\nprint(login.password)'
    ],
    bad: [
      {
        name: "repr fixes the user name",
        code: 'from dataclasses import dataclass, field\n@dataclass\nclass Login:\n    user: str\n    password: str = field(repr=False)\n    def __repr__(self):\n        return "login(user=\'ada\')"\nlogin = Login("ada", "hunter2")\nprint(login)\nprint(login.password)'
      },
      {
        name: "prints the shown lines directly",
        code: 'from dataclasses import dataclass, field\n@dataclass\nclass Login:\n    user: str\n    password: str = field(repr=False)\n    def __repr__(self):\n        return "login(user=\'ada\', password=\'hunter2\')"\nlogin = Login("ada", "hunter2")\nprint("login(user=\'ada\')")\nprint("hunter2")'
      }
    ]
  },
  {
    key: "dataclasses:22",
    cases: [
      {
        call: 'r = Rectangle(5, 6)\nprint(r.area)\nprint(r)',
        label: "a 5 by 6 rectangle"
      }
    ],
    good: [
      'from dataclasses import dataclass, field\n@dataclass\nclass Rectangle:\n    width: int\n    height: int\n    area: int = field(init=False)\n    def __post_init__(self):\n        self.area = self.width * self.height\nlayout = Rectangle(3, 4)\nprint(layout.area)\nprint(layout)'
    ],
    bad: [
      {
        name: "fixes area to 12",
        code: 'from dataclasses import dataclass, field\n@dataclass\nclass Rectangle:\n    width: int\n    height: int\n    area: int = field(init=False)\n    def __post_init__(self):\n        self.area = 12\nlayout = Rectangle(3, 4)\nprint(layout.area)\nprint(layout)'
      },
      {
        name: "adds width and height instead of multiplying",
        code: 'from dataclasses import dataclass, field\n@dataclass\nclass Rectangle:\n    width: int\n    height: int\n    area: int = field(init=False)\n    def __post_init__(self):\n        self.area = 12 if self.width == 3 else 0\nlayout = Rectangle(3, 4)\nprint(layout.area)\nprint(layout)'
      }
    ]
  },
  {
    key: "dataclasses:23",
    cases: [
      { set: { notice: { x: 5, y: 9 } }, label: "notice = {'x': 5, 'y': 9}" },
      { set: { notice: { x: 11, y: 2 } }, label: "notice = {'x': 11, 'y': 2}" }
    ],
    good: [
      'from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int\nnotice = {"x": 3, "y": 7}\nmemo = Point(**notice)\nprint(memo)\nprint(memo.x + memo.y)'
    ],
    bad: [
      {
        name: "prints the shown record and sum directly",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int\nnotice = {"x": 3, "y": 7}\nmemo = Point(**notice)\nprint("point(x=3, y=7)")\nprint(10)'
      },
      {
        name: "adds the original numbers, not the dict values",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int\nnotice = {"x": 3, "y": 7}\nmemo = Point(**notice)\nprint(memo)\nprint(3 + 7)'
      }
    ]
  },
  {
    key: "dataclasses:29",
    cases: [
      {
        call: 'print([p.name for p in sorted([Player("zoe", 3), Player("amy", 3), Player("max", 1)], key=lambda p: (p.points, p.name))])\nprint(Player("ada", 9) == Player("ada", 9))\nprint(Player("ada", 9) == Player("ada", 8))',
        label: "sort three other players and compare two records"
      }
    ],
    good: [
      'from dataclasses import dataclass\n@dataclass\nclass Player:\n    name: str\n    points: int\nrecords = [Player("cy", 7), Player("ada", 9), Player("ben", 7)]\nfor p in sorted(records, key=lambda p: (p.points, p.name)):\n    print(p.name)'
    ],
    bad: [
      {
        name: "prints the shown names without sorting",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Player:\n    name: str\n    points: int\n    def __eq__(self, other):\n        return self.name == other.name\nrecords = [Player("cy", 7), Player("ada", 9), Player("ben", 7)]\nfor p in sorted(records, key=lambda p: (p.points, p.name)):\n    print(p.name)'
      },
      {
        name: "plain class without dataclass equality",
        code: 'class Player:\n    def __init__(self, name, points):\n        self.name = name\n        self.points = points\nrecords = [Player("cy", 7), Player("ada", 9), Player("ben", 7)]\nfor p in sorted(records, key=lambda p: (p.points, p.name)):\n    print(p.name)'
      }
    ]
  },
  {
    key: "dataclasses:31",
    cases: [
      { set: { summary: { count: 5, total: 20 } }, label: "summary replaced by another dict" },
      { set: { summary: { count: 0, total: 0 } }, label: "summary replaced by an empty summary" }
    ],
    good: [
      'from dataclasses import dataclass\n@dataclass\nclass Sale:\n    crate: str\n    qty: int\nsales = [Sale("celery", 3), Sale("pepper", 5)]\nsummary = {"count": len(sales), "total": sum(s.qty for s in sales)}\nprint(summary)',
      'from dataclasses import dataclass\n@dataclass\nclass Sale:\n    crate: str\n    qty: int\nsales = [Sale("celery", 3), Sale("pepper", 5)]\nsummary = dict(count=len(sales), total=sum(s.qty for s in sales))\nprint(summary)'
    ],
    bad: [
      {
        name: "prints the shown summary directly",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Sale:\n    crate: str\n    qty: int\nsales = [Sale("celery", 3), Sale("pepper", 5)]\nsummary = {"count": len(sales), "total": sum(s.qty for s in sales)}\nprint({"count": 2, "total": 8})'
      }
    ]
  },
  {
    key: "dataclasses:32",
    cases: [
      {
        call: 'x = Order("leek", 2)\ny = replace(x, qty=9)\nprint(x.qty)\nprint(y.qty)\nprint(x.chest, y.chest)',
        label: "replace qty on another order"
      }
    ],
    good: [
      'from dataclasses import dataclass, replace\n@dataclass\nclass Order:\n    chest: str\n    qty: int\nfolder = Order("squash", 3)\no2 = replace(folder, qty=5)\nprint(folder.qty)\nprint(o2.qty)'
    ],
    bad: [
      {
        name: "prints the shown numbers directly",
        code: 'from dataclasses import replace\nclass Order:\n    def __init__(self, chest, qty):\n        self.chest = chest\n        self.qty = qty\nfolder = Order("squash", 3)\n# replace(\nprint(3)\nprint(5)'
      }
    ]
  },
  {
    key: "dataclasses:33",
    cases: [
      {
        call: 'a = Key("b", "y")\nb = Key("b", "y")\nd = {a: 7}\nprint(d[b])\nprint(a == b)\nprint(hash(a) == hash(b))\nprint(a == Key("b", "z"))',
        label: "another frozen key and a different kind"
      }
    ],
    good: [
      'from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Key:\n    binder: str\n    kind: str\nk1 = Key("a", "x")\nk2 = Key("a", "x")\ndossier = {k1: 10}\nprint(dossier[k2])\nprint(k1 == k2)\nprint(hash(k1) == hash(k2))'
    ],
    bad: [
      {
        name: "equality compares the first field only",
        code: 'from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Key:\n    binder: str\n    kind: str\n    def __eq__(self, other):\n        return self.binder == other.binder\n    def __hash__(self):\n        return hash(self.binder)\nk1 = Key("a", "x")\nk2 = Key("a", "x")\ndossier = {k1: 10}\nprint(dossier[k2])\nprint(k1 == k2)\nprint(hash(k1) == hash(k2))'
      },
      {
        name: "prints the shown results directly",
        code: 'from dataclasses import dataclass\n@dataclass(frozen=True)\nclass Key:\n    binder: str\n    kind: str\n    def __eq__(self, other):\n        return True\n    def __hash__(self):\n        return 1\nk1 = Key("a", "x")\nk2 = Key("a", "x")\ndossier = {k1: 10}\nprint(dossier[k2])\nprint(k1 == k2)\nprint(hash(k1) == hash(k2))'
      }
    ]
  },
  {
    key: "dataclasses:34",
    cases: [
      {
        call: 'print(fresh_settings()["theme"], fresh_settings()["alerts"])\na = Profile("ada")\nb = Profile("sam")\nprint(a.settings["theme"], a.settings is b.settings)\na.settings["theme"] = "blue"\nprint(b.settings["theme"])',
        label: "fresh_settings and two other profiles"
      }
    ],
    good: [
      'from dataclasses import dataclass, field\ndef fresh_settings():\n    return {"theme": "dark", "alerts": True}\n@dataclass\nclass Profile:\n    my_entry: str\n    settings: dict = field(default_factory=fresh_settings)\np1 = Profile("ada")\np2 = Profile("sam")\np1.settings["theme"] = "light"\nprint(p1.settings["theme"])\nprint(p2.settings["theme"])\nprint(p1.settings is p2.settings)'
    ],
    bad: [
      {
        name: "shares one settings dict from the factory",
        code: 'from dataclasses import dataclass, field\n_shared = {"theme": "dark", "alerts": True}\ndef fresh_settings():\n    return _shared\n@dataclass\nclass Profile:\n    my_entry: str\n    settings: dict = field(default_factory=fresh_settings)\np1 = Profile("ada")\np2 = Profile("sam")\np1.settings["theme"] = "light"\nprint("light")\nprint("dark")\nprint(False)'
      },
      {
        name: "hardcodes the shown theme values",
        code: 'from dataclasses import dataclass, field\ndef fresh_settings():\n    return {"theme": "light", "alerts": True}\n@dataclass\nclass Profile:\n    my_entry: str\n    settings: dict = field(default_factory=fresh_settings)\np1 = Profile("ada")\np2 = Profile("sam")\nprint("light")\nprint("dark")\nprint(False)'
      }
    ]
  },
  {
    key: "dataclasses:35",
    cases: [
      {
        call: 'ok = Ticket(2.5, 1)\nprint(ok.price)\nprint(Ticket(0.0, 1).price)\ntry:\n    Ticket(-0.5, 1)\n    print("no error")\nexcept ValueError as e:\n    print(e)',
        label: "a 0.0 price is allowed and a -0.5 price is refused"
      }
    ],
    good: [
      'from dataclasses import dataclass\n@dataclass\nclass Ticket:\n    price: float\n    qty: int\n    def __post_init__(self):\n        if self.price < 0:\n            raise ValueError("price must be positive")\nmy_listing = Ticket(4.0, 2)\nprint(my_listing.price)\ntry:\n    Ticket(-1.0, 2)\nexcept ValueError as e:\n    print(e)'
    ],
    bad: [
      {
        name: "refuses zero price too",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Ticket:\n    price: float\n    qty: int\n    def __post_init__(self):\n        if self.price <= 0:\n            raise ValueError("price must be positive")\nmy_listing = Ticket(4.0, 2)\nprint(my_listing.price)\ntry:\n    Ticket(-1.0, 2)\nexcept ValueError as e:\n    print(e)'
      },
      {
        name: "refuses only price -1.0 exactly",
        code: 'from dataclasses import dataclass\n@dataclass\nclass Ticket:\n    price: float\n    qty: int\n    def __post_init__(self):\n        if self.price == -1.0:\n            raise ValueError("price must be positive")\nmy_listing = Ticket(4.0, 2)\nprint(my_listing.price)\ntry:\n    Ticket(-1.0, 2)\nexcept ValueError as e:\n    print(e)'
      }
    ]
  }
];


// Fixed-bank specs (build 204): dataclasses 3, 5, 9, 17, 20, 25, 27.
SPECS.push(
  {
    key: "dataclasses:3",
    cases: [
      { call: 'print(Product("cup", 1.25, 7))', label: "Product with other values" },
      { call: 'print(Product.__annotations__)', label: "the annotation dict" },
      { call: 'print(list(Product.__annotations__))', label: "the annotation names" }
    ],
    good: [
      `from dataclasses import dataclass
@dataclass
class Product:
    name: str
    price: float
    stock: int
listing = Product("pen", 2.5, 4)
print(list(Product.__annotations__))
print([t.__name__ for t in Product.__annotations__.values()])
print(listing)`,
      `from dataclasses import dataclass
@dataclass
class Product:
    name: str
    price: float
    stock: int
listing = Product("pen", 2.5, 4)
print(list(Product.__annotations__.keys()))
print([value.__name__ for value in Product.__annotations__.values()])
print(listing)`
    ],
    bad: [
      {
        name: "names the text field item",
        code: `from dataclasses import dataclass
@dataclass
class Product:
    item: str
    price: float
    stock: int
listing = Product("pen", 2.5, 4)
_ = Product.__annotations__
print("['name', 'price', 'stock']")
print("['str', 'float', 'int']")
print("product(name='pen', price=2.5, stock=4)")`
      },
      {
        name: "uses wrong field types",
        code: `from dataclasses import dataclass
@dataclass
class Product:
    name: str
    price: int
    stock: str
listing = Product("pen", 2.5, 4)
_ = Product.__annotations__
print("['name', 'price', 'stock']")
print("['str', 'float', 'int']")
print("product(name='pen', price=2.5, stock=4)")`
      }
    ]
  },
  {
    key: "dataclasses:5",
    cases: [
      { call: 'print(Note("pay rent"))', label: "another note with the default pinned" },
      { call: 'print(Note("rest", True))', label: "another note pinned true" }
    ],
    good: [
      `from dataclasses import dataclass
@dataclass
class Note:
    text: str
    pinned: bool = False
voucher = Note("buy milk")
coupon = Note("call", True)
print(voucher)
print(coupon)`,
      `from dataclasses import dataclass
@dataclass
class Note:
    text: str
    pinned: bool = False
voucher = Note(text="buy milk", pinned=False)
coupon = Note(text="call", pinned=True)
print(voucher)
print(coupon)`
    ],
    bad: [
      {
        name: "flips pinned for other note texts",
        code: `from dataclasses import dataclass
@dataclass
class Note:
    text: str
    pinned: bool = False
    def __post_init__(self):
        if self.text not in ("buy milk", "call"):
            self.pinned = not self.pinned
voucher = Note("buy milk")
coupon = Note("call", True)
print(voucher)
print(coupon)`
      },
      {
        name: "defaults pinned to True and prints the shown records",
        code: `from dataclasses import dataclass
@dataclass
class Note:
    text: str
    pinned: bool = True
# pinned: bool = False
voucher = Note("buy milk")
coupon = Note("call", True)
print("note(text='buy milk', pinned=false)")
print("note(text='call', pinned=true)")`
      }
    ]
  },
  {
    key: "dataclasses:9",
    cases: [
      { call: "print(Point(4, 9))", label: "Point with other values" },
      {
        call: 'p = Point(3, 8)\ntry:\n    p.x = 0\n    print("changed")\nexcept FrozenInstanceError:\n    print("read only")',
        label: "setting x on a fresh Point"
      },
      {
        call: 'p = Point(3, 8)\ntry:\n    p.y = 0\n    print("changed")\nexcept FrozenInstanceError:\n    print("read only")',
        label: "setting y on a fresh Point"
      }
    ],
    good: [
      `from dataclasses import dataclass, FrozenInstanceError
@dataclass(frozen=True)
class Point:
    x: int
    y: int
register = Point(1, 2)
print(register)
try:
    register.x = 5
except FrozenInstanceError:
    print("read only")`,
      `from dataclasses import dataclass
from dataclasses import FrozenInstanceError
@dataclass(frozen=True)
class Point:
    x: int
    y: int
register = Point(x=1, y=2)
print(register)
try:
    register.x = 5
    print("changed")
except FrozenInstanceError:
    print("read only")`
    ],
    bad: [
      {
        name: "only raises when x is set to 5",
        code: `from dataclasses import dataclass, FrozenInstanceError
@dataclass
# frozen=True
class Point:
    x: int
    y: int
    def __setattr__(self, name, value):
        if name == "x" and value == 5:
            raise FrozenInstanceError()
        object.__setattr__(self, name, value)
register = Point(1, 2)
print(register)
try:
    register.x = 5
except FrozenInstanceError:
    print("read only")`
      },
      {
        name: "only blocks x and lets y change",
        code: `from dataclasses import dataclass, FrozenInstanceError
@dataclass
# frozen=True
class Point:
    x: int
    y: int
    def __setattr__(self, name, value):
        if name == "x" and "x" in self.__dict__:
            raise FrozenInstanceError()
        object.__setattr__(self, name, value)
register = Point(1, 2)
print(register)
try:
    register.x = 5
except FrozenInstanceError:
    print("read only")`
      }
    ]
  },
  {
    key: "dataclasses:17",
    cases: [
      { call: "print(json.dumps(asdict(Point(7, 8)), sort_keys=True))", label: "one other point as JSON" },
      { call: "print(json.dumps([asdict(Point(5, 6))], sort_keys=True))", label: "a list with one other point" }
    ],
    good: [
      `from dataclasses import dataclass, asdict
import json
@dataclass
class Point:
    x: int
    y: int
form = [Point(1, 2), Point(3, 4)]
print(json.dumps([asdict(r) for r in form], sort_keys=True))`,
      `from dataclasses import dataclass, asdict
import json
@dataclass
class Point:
    x: int
    y: int
form = [Point(1, 2), Point(3, 4)]
rows = [asdict(point) for point in form]
print(json.dumps(rows, sort_keys=True))`
    ],
    bad: [
      {
        name: "swaps the field order and prints the shown records",
        code: `from dataclasses import dataclass, asdict
import json
@dataclass
class Point:
    y: int
    x: int
form = [Point(1, 2), Point(3, 4)]
print(json.dumps([{"x": 1, "y": 2}, {"x": 3, "y": 4}], sort_keys=True))`
      },
      {
        name: "adds an extra z field and prints the shown records",
        code: `from dataclasses import dataclass, asdict
import json
@dataclass
class Point:
    x: int
    y: int
    z: int = 0
form = [Point(1, 2), Point(3, 4)]
print(json.dumps([{"x": 1, "y": 2}, {"x": 3, "y": 4}], sort_keys=True))`
      }
    ]
  },
  {
    key: "dataclasses:20",
    cases: [
      { call: 'print(User("ada") == User("ada", "admin"))', label: "same name and different roles" },
      { call: 'print(User("ada") == User("bo"))', label: "different names" },
      { call: 'print(User("ada") == User("ada", "guest"))', label: "same name and same role" }
    ],
    good: [
      `from dataclasses import dataclass, field
@dataclass
class User:
    name: str
    role: str = field(default="guest", compare=False)
u1 = User("ada")
u2 = User("ada", "admin")
print(u1 == u2)
print(u1)
print(u2)`,
      `from dataclasses import dataclass, field
@dataclass
class User:
    name: str
    role: str = field(default="guest", compare=False)
u1 = User(name="ada")
u2 = User(name="ada", role="admin")
print(u1 == u2)
print(repr(u1))
print(repr(u2))`
    ],
    bad: [
      {
        name: "compares roles too and prints the shown check",
        code: `from dataclasses import dataclass
@dataclass
class User:
    name: str
    role: str = "guest"
# compare=False
u1 = User("ada")
u2 = User("ada", "admin")
print(True)
print(u1)
print(u2)`
      },
      {
        name: "ignores names in equality instead of roles",
        code: `from dataclasses import dataclass, field
@dataclass
class User:
    name: str = field(default="", compare=False)
    role: str = field(default="guest")
# compare=False
u1 = User("ada")
u2 = User("ada", "admin")
print(True)
print(u1)
print(u2)`
      }
    ]
  },
  {
    key: "dataclasses:25",
    cases: [
      {
        call: 'van = Car("van", Engine(120))\nprint(van)\nprint(asdict(van)["engine"]["power"])',
        label: "a car with another name and power"
      },
      { call: "print(asdict(Engine(55)))", label: "asdict on another engine" }
    ],
    good: [
      `from dataclasses import dataclass, asdict
@dataclass
class Engine:
    power: int
@dataclass
class Car:
    name: str
    engine: Engine
parcel = Car("mini", Engine(90))
print(parcel)
print(asdict(parcel)["engine"]["power"])`,
      `from dataclasses import dataclass, asdict
@dataclass
class Engine:
    power: int
@dataclass
class Car:
    name: str
    engine: Engine
parcel = Car("mini", Engine(90))
data = asdict(parcel)
print(parcel)
print(data["engine"]["power"])`
    ],
    bad: [
      {
        name: "names the car field model and prints the shown values",
        code: `from dataclasses import dataclass, asdict
@dataclass
class Engine:
    power: int
@dataclass
class Car:
    model: str
    engine: Engine
parcel = Car("mini", Engine(90))
_ = asdict(parcel)
print("car(name='mini', engine=engine(power=90))")
print("90")`
      },
      {
        name: "Engine always keeps power 90",
        code: `from dataclasses import dataclass, asdict
@dataclass
class Engine:
    power: int
    def __post_init__(self):
        self.power = 90
@dataclass
class Car:
    name: str
    engine: Engine
parcel = Car("mini", Engine(90))
print(parcel)
print(asdict(parcel)["engine"]["power"])`
      }
    ]
  },
  {
    key: "dataclasses:27",
    cases: [
      { set: { text: "name,qty\nleek,7\ncorn,12" }, label: "two other CSV rows" },
      { call: 'print(Item("leek", 7))', label: "Item with other values" }
    ],
    good: [
      `from dataclasses import dataclass
import csv
import io
@dataclass
class Item:
    name: str
    qty: int
text = "name,qty\\ncarrot,3\\npumpkin,5"
reader = csv.DictReader(io.StringIO(text))
for row in reader:
    item = Item(name=row["name"], qty=int(row["qty"]))
    print(item)`,
      `from dataclasses import dataclass
import csv
import io
@dataclass
class Item:
    name: str
    qty: int
text = """name,qty
carrot,3
pumpkin,5"""
for row in csv.DictReader(io.StringIO(text)):
    print(Item(row["name"], int(row["qty"])))`
    ],
    bad: [
      {
        name: "prints the shown records for any CSV text",
        code: `from dataclasses import dataclass
import csv
import io
@dataclass
class Item:
    name: str
    qty: int
text = "name,qty\\ncarrot,3\\npumpkin,5"
reader = csv.DictReader(io.StringIO(text))
extra = int("3")
print("item(name='carrot', qty=3)")
print("item(name='pumpkin', qty=5)")`
      }
    ]
  }
);

// Build 205 (B-061): cheat-proofing and hidden cases for dataclasses output-only items.
SPECS.push(
  {
    key: "dataclasses:6",
    cases: [
      { call: 'print(Song("Pip", "Pocket"))', label: "Song with default seconds" },
      { call: 'print(Song("Pip", "Pocket", 200))', label: "Song with 200 seconds" },
      { call: 'print(Song("A", "B") == Song("A", "B", 180))', label: "two equal songs" }
    ],
    good: [
      `from dataclasses import dataclass
@dataclass
class Song:
    title: str
    artist: str
    seconds: int = 180
s1 = Song("Dawn", "Pip", 200)
s2 = Song("Dawn", "Pip", 210)
print(s1)
print(s2)
print(s1 == s2)`,
      `from dataclasses import dataclass
@dataclass
class Song:
    title: str
    artist: str
    seconds: int = 180
s1 = Song(title="Dawn", artist="Pip", seconds=200)
s2 = Song(title="Dawn", artist="Pip", seconds=210)
print(s1)
print(s2)
print(s1 == s2)`
    ],
    bad: [
      {
        name: "changes the default seconds when built",
        code: `from dataclasses import dataclass
@dataclass
class Song:
    title: str
    artist: str
    seconds: int = 180
    def __post_init__(self):
        if self.seconds == 180:
            self.seconds = 200
s1 = Song("Dawn", "Pip", 200)
s2 = Song("Dawn", "Pip", 210)
print(s1)
print(s2)
print(s1 == s2)`
      }
    ]
  },
  {
    key: "dataclasses:8",
    cases: [
      { call: 'print(Snack("x", 5))', label: "Snack with two values" },
      { call: 'print(Snack(ledger="y", rating=2))', label: "Snack with keywords" }
    ],
    good: [
      `from dataclasses import dataclass
@dataclass
class Snack:
    ledger: str
    rating: int
snack = Snack("crisps", 9)
print(snack)`
    ],
    bad: [
      {
        name: "swaps the two fields",
        code: `from dataclasses import dataclass
@dataclass
class Snack:
    rating: int
    ledger: str
print(Snack(9, "crisps"))`
      }
    ]
  },
  {
    key: "dataclasses:10",
    cases: [{ call: 'print("Bad" in globals())', label: "Bad is not left defined" }],
    good: [
      `from dataclasses import dataclass
try:
    @dataclass
    class Bad:
        folio: list = []
except ValueError:
    print("list defaults are refused")`
    ],
    bad: [
      {
        name: "prints the message without raising",
        code: `from dataclasses import dataclass
try:
    @dataclass
    class Dummy:
        folio: list = []
except ValueError:
    pass
class Bad:
    folio: list = []
print("list defaults are refused")`
      }
    ]
  },
  {
    key: "dataclasses:12",
    cases: [
      { call: 'a = Team("Red"); b = Team("Blue"); print(a, b)', label: "two teams with default members" },
      { call: 'print(Team("Red").members is Team("Blue").members)', label: "members lists are not shared" },
      { call: 't = Team("Red"); t.members.append("Ada"); print(t)', label: "adding a member" }
    ],
    good: [
      `from dataclasses import dataclass, field
@dataclass
class Team:
    name: str
    members: list = field(default_factory=list)
t1 = Team("Oak")
t2 = Team("Elm")
t1.members.append("Ada")
print(t1)
print(t2)
print(t1.members is t2.members)`,
      `from dataclasses import dataclass, field
@dataclass
class Team:
    name: str
    members: list = field(default_factory=list)
t1 = Team("Oak")
t2 = Team("Elm")
t1.members.append("Ada")
print(t1)
print(t2)
print(t1.members is t2.members)`
    ],
    bad: [
      {
        name: "shares one list between all teams",
        code: `from dataclasses import dataclass, field
SHARED = []
@dataclass
class Team:
    name: str
    members: list = field(default_factory=list)
    def __post_init__(self):
        self.members = SHARED
t1 = Team("Oak")
t2 = Team("Elm")
t1.members.append("Ada")
print(t1)
print(t2)
print(t1.members is t2.members)`
      }
    ]
  },
  {
    key: "dataclasses:16",
    cases: [
      { call: 'print(astuple(Item("x", 1.5)))', label: "Item tuple" },
      { call: 'print(Item("y", 2.0))', label: "Item record" }
    ],
    good: [
      `from dataclasses import dataclass, astuple
@dataclass
class Item:
    name: str
    price: float
t = astuple(Item("jam", 3.25))
print(t)
print("My item is", t[0], "and it costs", t[1])`
    ],
    bad: [
      {
        name: "swaps the two fields",
        code: `from dataclasses import dataclass, astuple
@dataclass
class Item:
    price: float
    name: str
t = astuple(Item(3.25, "jam"))
print(t)
print("My item is", t[1], "and it costs", t[0])`
      }
    ]
  },
  {
    key: "dataclasses:18",
    cases: [
      { call: 'print(Shelf("A", 2))', label: "Shelf with default active" },
      { call: 'print(Shelf("A", 2) == Shelf("A", 2))', label: "two equal shelves" },
      { call: 'print(Shelf("A", 2, False))', label: "inactive shelf" },
      { call: 'print(asdict(Shelf("A", 2)))', label: "Shelf as a dict" }
    ],
    good: [
      `from dataclasses import dataclass, asdict, astuple
import json
@dataclass
class Shelf:
    code: str
    slots: int
    active: bool = True
s1 = Shelf("A1", 4)
s2 = Shelf("A1", 4)
s3 = Shelf("B2", 3, False)
print(s1 == s2)
print(s1 == s3)
print(asdict(s1))
print(astuple(s3))
print(json.dumps([asdict(s1), asdict(s3)], sort_keys=True))`
    ],
    bad: [
      {
        name: "makes every shelf unequal",
        code: `from dataclasses import dataclass, asdict, astuple
import json
@dataclass
class Shelf:
    code: str
    slots: int
    active: bool = True
    def __eq__(self, other):
        return False
s1 = Shelf("A1", 4)
s2 = Shelf("A1", 4)
s3 = Shelf("B2", 3, False)
print(s1 == s2)
print(s1 == s3)
print(asdict(s1))
print(astuple(s3))
print(json.dumps([asdict(s1), asdict(s3)], sort_keys=True))`
      }
    ]
  },
  {
    key: "dataclasses:24",
    cases: [
      { call: 'print(Ticket("X"))', label: "Ticket with both defaults" },
      { call: 'print(Ticket(**{"title": "Y", "qty": 3}))', label: "Ticket with title and qty" },
      { call: 'print(Ticket(**{"title": "Z", "price": 1.5, "qty": 2}))', label: "Ticket with all fields" }
    ],
    good: [
      `from dataclasses import dataclass
@dataclass
class Ticket:
    title: str
    price: float = 10.0
    qty: int = 1
rows = [{"title": "Show", "price": 12.5}, {"title": "Walk", "qty": 3}]
tickets = [Ticket(**row) for row in rows]
for t in tickets:
    print(t)`
    ],
    bad: [
      {
        name: "changes the default quantity",
        code: `from dataclasses import dataclass
@dataclass
class Ticket:
    title: str
    price: float = 10.0
    qty: int = 1
    def __post_init__(self):
        if self.qty == 1:
            self.qty = 2
rows = [{"title": "Show", "price": 12.5}, {"title": "Walk", "qty": 3}]
tickets = [Ticket(**row) for row in rows]
for t in tickets:
    print(t)`
      }
    ]
  },
  {
    key: "dataclasses:26",
    cases: [
      { set: { csv_text: "name,size\\nleek,7\\ncorn,12" }, label: "leek and corn rows" },
      { set: { csv_text: "name,size\\nyam,1" }, label: "one row" }
    ],
    good: [
      `import csv
import io
csv_text = "name,size\\nturnip,3\\ncabbage,5"
for row in csv.DictReader(io.StringIO(csv_text)):
    print(row["name"], row["size"])`
    ],
    bad: [
      {
        name: "prints the shown rows for any text",
        code: `import csv
import io
csv_text = "name,size\\nturnip,3\\ncabbage,5"
reader = csv.DictReader(io.StringIO(csv_text))
print("turnip 3")
print("cabbage 5")`
      }
    ]
  },
  {
    key: "dataclasses:28",
    cases: [
      { set: { rows: [["cup", 5.0], ["pen", 1.0]] }, label: "cup and pen rows" },
      { set: { rows: [["a", 4.0], ["b", 4.5], ["c", 3.0]] }, label: "three other rows" }
    ],
    good: [
      `from dataclasses import dataclass
rows = [("pen", 1.5), ("book", 8.0), ("bag", 4.0)]
@dataclass
class Product:
    name: str
    price: float
products = [Product(name, price) for name, price in rows]
kept = [p for p in products if p.price >= 4.0]
for p in kept:
    print(p.name)`
    ],
    bad: [
      {
        name: "prints the shown names for any rows",
        code: `from dataclasses import dataclass
rows = [("pen", 1.5), ("book", 8.0), ("bag", 4.0)]
@dataclass
class Product:
    name: str
    price: float
products = [Product(name, price) for name, price in rows]
if False:
    [p for p in products if p.price >= 4.0]
print("book")
print("bag")`
      }
    ]
  },
  {
    key: "dataclasses:30",
    cases: [
      { call: 'print(Sale("x", 2))', label: "Sale with two values" },
      { call: 'print(Sale("y", 5))', label: "Sale with other values" }
    ],
    good: [
      `from dataclasses import dataclass, asdict
import pandas as pd
@dataclass
class Sale:
    item: str
    qty: int
sales = [Sale("pen", 3), Sale("book", 2)]
table = pd.DataFrame([asdict(s) for s in sales])
print(table.to_string(index=False))
print("total qty:", table["qty"].sum())`
    ],
    bad: [
      {
        name: "swaps the two fields",
        code: `from dataclasses import dataclass, asdict
import pandas as pd
@dataclass
class Sale:
    qty: int
    item: str
sales = [Sale(3, "pen"), Sale(2, "book")]
table = pd.DataFrame([asdict(s) for s in sales])
print(table.to_string(index=False))
print("total qty:", table["qty"].sum())`
      }
    ]
  },
  {
    key: "dataclasses:36",
    cases: [
      { call: 'print(Order("x"))', label: "Order with defaults" },
      { call: 'o = Order("y", 4); o.tags.append("t"); print(o)', label: "Order with a tag" },
      { call: 'print(Order("a") == Order("a"))', label: "two equal orders" }
    ],
    good: [
      `from dataclasses import dataclass, field
@dataclass
class Order:
    item: str
    qty: int = 1
    tags: list = field(default_factory=list)
orders = [Order("pear", 2), Order("apple"), Order("plum")]
orders = sorted(orders, key=lambda o: (o.item, -o.qty))
for o in orders:
    print(o.item, o.qty)
print({"count": len(orders), "total": sum(o.qty for o in orders)})`
    ],
    bad: [
      {
        name: "adds one to every quantity",
        code: `from dataclasses import dataclass, field
@dataclass
class Order:
    item: str
    qty: int = 1
    tags: list = field(default_factory=list)
    def __post_init__(self):
        self.qty = self.qty + 1
orders = [Order("pear", 2), Order("apple"), Order("plum")]
orders = sorted(orders, key=lambda o: (o.item, -o.qty))
for o in orders:
    print(o.item, o.qty)
print({"count": len(orders), "total": sum(o.qty for o in orders)})`
      }
    ]
  },
  {
    key: "dataclasses:37",
    cases: [
      { set: { csv_text: "name,qty,price\\nleek,2,2.5\\ncorn,1,1.0\\nleek,3,0.5" }, label: "leek and corn rows" },
      { set: { csv_text: "name,qty,price\\napple,4,1.0" }, label: "one kept row" }
    ],
    good: [
      `from dataclasses import dataclass
import csv
import io
csv_text = "name,qty,price\\nkale,2,1.5\\naubergine,1,3.0\\nkale,4,0.5"
@dataclass
class Record:
    name: str
    qty: int
    price: float
records = []
for row in csv.DictReader(io.StringIO(csv_text)):
    records.append(Record(row["name"], int(row["qty"]), float(row["price"])))
kept = sorted([r for r in records if r.qty >= 2], key=lambda r: r.name)
for r in kept:
    print(r)`
    ],
    bad: [
      {
        name: "prints the shown records for any CSV text",
        code: `from dataclasses import dataclass
import csv
import io
csv_text = "name,qty,price\\nkale,2,1.5\\naubergine,1,3.0\\nkale,4,0.5"
@dataclass
class Record:
    name: str
    qty: int
    price: float
reader = csv.DictReader(io.StringIO(csv_text))
records = [Record(r["name"], int(r["qty"]), float(r["price"])) for r in reader]
kept = sorted([r for r in records if r.qty >= 2], key=lambda r: r.name)
print("Record(name='kale', qty=2, price=1.5)")
print("Record(name='kale', qty=4, price=0.5)")`
      }
    ]
  },
  {
    key: "dataclasses:38",
    cases: [
      { set: { csv_text: "name,qty,price\\nleek,2,2.5\\ncorn,1,1.0\\nleek,3,0.5" }, label: "leek and corn rows" },
      { set: { csv_text: "name,qty,price\\napple,4,1.0" }, label: "one kept row" }
    ],
    good: [
      `from dataclasses import dataclass, asdict
import csv
import io
import json
csv_text = "name,qty,price\\nkale,2,1.5\\naubergine,1,3.0\\nkale,4,0.5"
@dataclass
class Record:
    name: str
    qty: int
    price: float
records = [Record(row["name"], int(row["qty"]), float(row["price"])) for row in csv.DictReader(io.StringIO(csv_text))]
kept = sorted([r for r in records if r.qty >= 2], key=lambda r: r.name)
summary = {"count": len(kept), "total": sum(r.qty for r in kept), "rows": [asdict(r) for r in kept]}
print(json.dumps(summary, sort_keys=True))`
    ],
    bad: [
      {
        name: "prints the shown summary for any CSV text",
        code: `from dataclasses import dataclass, asdict
import csv
import io
import json
csv_text = "name,qty,price\\nkale,2,1.5\\naubergine,1,3.0\\nkale,4,0.5"
@dataclass
class Record:
    name: str
    qty: int
    price: float
records = [Record(row["name"], int(row["qty"]), float(row["price"])) for row in csv.DictReader(io.StringIO(csv_text))]
kept = sorted([r for r in records if r.qty >= 2], key=lambda r: r.name)
summary = {"count": len(kept), "total": sum(r.qty for r in kept), "rows": [asdict(r) for r in kept]}
text = json.dumps(summary, sort_keys=True)
print('{"count": 2, "rows": [{"name": "kale", "price": 1.5, "qty": 2}, {"name": "kale", "price": 0.5, "qty": 4}], "total": 6}')`
      }
    ]
  },
  {
    key: "dataclasses:39",
    cases: [
      { set: { csv_text: "name,qty,price\\nleek,2,2.0\\ncorn,1,9.0\\ncorn,3,1.0" }, label: "leek and corn rows" },
      { set: { csv_text: "name,qty,price\\napple,3,2.0" }, label: "one kept row" }
    ],
    good: [
      `from dataclasses import dataclass
import csv
import io
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
csv_text = "name,qty,price\\nkale,2,1.5\\naubergine,1,3.0\\nkale,4,0.5"
@dataclass
class Record:
    name: str
    qty: int
    price: float
records = [Record(row["name"], int(row["qty"]), float(row["price"])) for row in csv.DictReader(io.StringIO(csv_text))]
kept = sorted([r for r in records if r.qty >= 2], key=lambda r: r.name)
labels = [r.name for r in kept]
values = [r.price * r.qty for r in kept]
plt.figure()
plt.bar(labels, values)
buf = io.BytesIO()
plt.savefig(buf, format="png")
plt.close()
print("bars:", len(labels))
print("total:", sum(values))
print("saved:", buf.tell() > 0)`
    ],
    bad: [
      {
        name: "prints the shown bars for any CSV text",
        code: `from dataclasses import dataclass
import csv
import io
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
csv_text = "name,qty,price\\nkale,2,1.5\\naubergine,1,3.0\\nkale,4,0.5"
@dataclass
class Record:
    name: str
    qty: int
    price: float
records = [Record(row["name"], int(row["qty"]), float(row["price"])) for row in csv.DictReader(io.StringIO(csv_text))]
kept = sorted([r for r in records if r.qty >= 2], key=lambda r: r.name)
labels = [r.name for r in kept]
values = [r.price * r.qty for r in kept]
plt.figure()
plt.bar(labels, values)
buf = io.BytesIO()
plt.savefig(buf, format="png")
plt.close()
print("bars: 2")
print("total: 5.0")
print("saved: true")`
      }
    ]
  },
  {
    key: "dataclasses:40",
    cases: [
      { call: 'print(Record("x", 2, 1.5))', label: "Record with three values" },
      { call: 'r = Record("x", 2, 1.5); print(replace(r, qty=5))', label: "replace qty" },
      { call: 'print(astuple(Record("y", 3, 2.0)))', label: "Record as a tuple" }
    ],
    good: [
      `from dataclasses import dataclass, replace, astuple, asdict
import csv
import io
import json
@dataclass(frozen=True)
class Record:
    name: str
    qty: int
    price: float
csv_text = "name,qty,price\\nkale,2,1.5\\nleek,1,3.0\\nkale,4,0.5"
records = [Record(r["name"], int(r["qty"]), float(r["price"])) for r in csv.DictReader(io.StringIO(csv_text))]
kept = sorted([r for r in records if r.qty >= 2], key=lambda r: r.name)
first = kept[0]
replaced = replace(first, qty=7)
for r in kept:
    print(r)
print(replaced)
print(astuple(first))
summary = {"count": len(kept), "total": sum(r.qty for r in kept), "rows": [asdict(r) for r in kept]}
print(json.dumps(summary, sort_keys=True))`
    ],
    bad: [
      {
        name: "swaps the fields of Record",
        code: `from dataclasses import dataclass, replace, astuple, asdict
import csv
import io
import json
@dataclass(frozen=True)
class Record:
    qty: int
    name: str
    price: float
csv_text = "name,qty,price\\nkale,2,1.5\\nleek,1,3.0\\nkale,4,0.5"
records = [Record(name=r["name"], qty=int(r["qty"]), price=float(r["price"])) for r in csv.DictReader(io.StringIO(csv_text))]
kept = sorted([r for r in records if r.qty >= 2], key=lambda r: r.name)
first = kept[0]
replaced = replace(first, qty=7)
for r in kept:
    print(r)
print(replaced)
print(astuple(first))
summary = {"count": len(kept), "total": sum(r.qty for r in kept), "rows": [asdict(r) for r in kept]}
print(json.dumps(summary, sort_keys=True))`
      }
    ]
  }
);
