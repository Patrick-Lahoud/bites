// Build 204 logic specs: unit modules (fixed-data items with hidden inputs).
export const SPECS = [
  {
    key: "modules:9",
    cases: [
      { set: { r: 3 }, label: "r = 3" },
      { set: { r: 5 }, label: "r = 5" }
    ],
    good: [
      'import math\nr = 4\narea = math.pi * r * r\nprint(f"area {area:.2f}")'
    ],
    bad: [
      {
        name: "area is fixed at 50.27",
        code: 'import math\nr = 4\n_ = math.pi\nprint("area 50.27")'
      }
    ]
  },
  {
    key: "modules:23",
    cases: [
      { set: { toolkit: ["parsnip", "soup", "soup"] }, label: 'toolkit = ["parsnip", "soup", "soup"]' }
    ],
    good: [
      'from collections import Counter\ntoolkit = Counter(["parsnip", "shallot", "bake", "parsnip"])\nprint(toolkit["parsnip"])\nprint(toolkit["soup"])'
    ],
    bad: [
      {
        name: "prints the shown counts",
        code: 'from collections import Counter\ntoolkit = Counter(["parsnip", "shallot", "bake", "parsnip"])\nprint(2)\nprint(0)'
      }
    ]
  },
  {
    key: "modules:25",
    cases: [
      { set: { toolbox: ["indigo", "indigo", "crimson"] }, label: 'toolbox = ["indigo", "indigo", "crimson"]' }
    ],
    good: [
      'from collections import Counter\ntoolbox = Counter(["crimson", "indigo", "crimson", "crimson", "indigo"])\nprint(toolbox.most_common(1))'
    ],
    bad: [
      {
        name: "prints the shown top count",
        code: 'from collections import Counter\ntoolbox = Counter(["crimson", "indigo", "crimson", "crimson", "indigo"])\n_ = toolbox.most_common(1)\nprint("[(\'crimson\', 3)]")'
      }
    ]
  },
  {
    key: "modules:28",
    cases: [
      { set: { spool: [3, 6] }, label: "spool = deque([3, 6])" }
    ],
    good: [
      'from collections import deque\nspool = deque([2, 4])\nspool.appendleft(1)\nspool.append(5)\nprint(list(spool))\nprint(spool.popleft())'
    ],
    bad: [
      {
        name: "prints the shown list",
        code: 'from collections import deque\nspool = deque([2, 4])\nspool.appendleft(1)\nspool.append(5)\nspool.popleft()\nprint([1, 2, 4, 5])\nprint(1)'
      }
    ]
  },
  {
    key: "modules:31",
    cases: [
      { call: "print(maths.triple(5))", label: "maths.triple(5)" }
    ],
    good: [
      'with open("maths.py", "w") as f:\n    f.write("def triple(reel):\\n    return reel * 3\\n")\nimport sys, os\nsys.path.insert(0, os.getcwd())\nimport maths\nprint(maths.triple(8))'
    ],
    bad: [
      {
        name: "returns 24 for any number",
        code: 'with open("maths.py", "w") as f:\n    f.write("def triple(reel):\\n    return 24\\n")\nimport sys, os\nsys.path.insert(0, os.getcwd())\nsys.modules.pop("maths", None)\nimport maths\nprint(maths.triple(8))'
      }
    ]
  },
  {
    key: "modules:32",
    cases: [
      { call: "print(with_tax(7))", label: "with_tax(7)" }
    ],
    good: [
      'with open("tax.py", "w") as f:\n    f.write("def with_tax(price):\\n    return price + 5\\n")\nimport sys, os\nsys.path.insert(0, os.getcwd())\nfrom tax import with_tax\nprint(with_tax(20))'
    ],
    bad: [
      {
        name: "returns 25 for any price",
        code: 'with open("tax.py", "w") as f:\n    f.write("def with_tax(price):\\n    return 25\\n")\nimport sys, os\nsys.path.insert(0, os.getcwd())\nsys.modules.pop("tax", None)\nfrom tax import with_tax\nprint(with_tax(20))'
      }
    ]
  },
  {
    key: "modules:37",
    cases: [
      { call: "print(triple(4))", label: "triple(4)" }
    ],
    good: [
      'import os\nos.makedirs("pkg", exist_ok=True)\nopen("pkg/__init__.py", "w").close()\nwith open("pkg/num.py", "w") as f:\n    f.write("def triple(bundle):\\n    return bundle * 3\\n")\nimport sys, os\nsys.path.insert(0, os.getcwd())\nfrom pkg.num import triple\nprint(triple(5))'
    ],
    bad: [
      {
        name: "returns 15 for any number",
        code: 'import os\nos.makedirs("pkg", exist_ok=True)\nopen("pkg/__init__.py", "w").close()\nwith open("pkg/num.py", "w") as f:\n    f.write("def triple(bundle):\\n    return 15\\n")\nimport sys, os\nsys.path.insert(0, os.getcwd())\nsys.modules.pop("pkg.num", None)\nsys.modules.pop("pkg", None)\nfrom pkg.num import triple\nprint(triple(5))'
      }
    ]
  },
  {
    "key": "modules:1",
    "cases": [
      {
        "set": {
          "side": 81
        },
        "label": "side = 81"
      },
      {
        "set": {
          "side": 16
        },
        "label": "side = 16"
      }
    ],
    "good": [
      "import math\nside = 64\nprint(math.sqrt(side))",
      "import math\nside = 64\nroot = math.sqrt(side)\nprint(root)"
    ],
    "bad": [
      {
        "name": "prints the shown root",
        "code": "import math\nside = 64\nroot = math.sqrt(side)\nprint(\"8.0\")"
      }
    ]
  },
  {
    "key": "modules:2",
    "cases": [
      {
        "set": {
          "down": 16.9,
          "up": 16.2
        },
        "label": "down = 16.9 and up = 16.2"
      },
      {
        "set": {
          "down": 7.1,
          "up": 7.9
        },
        "label": "down = 7.1 and up = 7.9"
      }
    ],
    "good": [
      "import math\ndown = 8.9\nup = 8.1\nprint(math.floor(down))\nprint(math.ceil(up))",
      "import math\ndown = 8.9\nup = 8.1\nlow = math.floor(down)\nhigh = math.ceil(up)\nprint(low)\nprint(high)"
    ],
    "bad": [
      {
        "name": "prints the shown pair",
        "code": "import math\ndown = 8.9\nup = 8.1\n_ = math.floor(down) + math.ceil(up)\nprint(\"8\")\nprint(\"9\")"
      }
    ]
  },
  {
    "key": "modules:3",
    "cases": [
      {
        "set": {
          "size": 5.1
        },
        "label": "size = 5.1"
      },
      {
        "set": {
          "size": 4.01
        },
        "label": "size = 4.01"
      }
    ],
    "good": [
      "from math import ceil\nsize = 3.2\nprint(ceil(size))",
      "from math import ceil\nsize = 3.2\nresult = ceil(size)\nprint(result)"
    ],
    "bad": [
      {
        "name": "prints the shown ceiling",
        "code": "from math import ceil\nsize = 3.2\n_ = ceil(size)\nprint(\"4\")"
      }
    ]
  },
  {
    "key": "modules:4",
    "cases": [
      {
        "set": {
          "side": 100
        },
        "label": "side = 100"
      },
      {
        "set": {
          "side": 49
        },
        "label": "side = 49"
      }
    ],
    "good": [
      "import math as m\nside = 81\nprint(m.sqrt(side))",
      "import math as m\nside = 81\nroot = m.sqrt(side)\nprint(root)"
    ],
    "bad": [
      {
        "name": "prints the shown root",
        "code": "import math as m\nside = 81\nroot = m.sqrt(side)\nprint(\"9.0\")"
      }
    ]
  },
  {
    "key": "modules:7",
    "cases": [
      {
        "set": {
          "base": 5,
          "power": 2,
          "side": 49
        },
        "label": "base = 5, power = 2, side = 49"
      },
      {
        "set": {
          "base": 2,
          "power": 5,
          "side": 144
        },
        "label": "base = 2, power = 5, side = 144"
      }
    ],
    "good": [
      "import math\nbase = 3\npower = 4\nside = 225\nprint(math.pow(base, power))\nprint(math.sqrt(side))",
      "import math\nbase = 3\npower = 4\nside = 225\nraised = math.pow(base, power)\nprint(raised)\nprint(math.sqrt(side))"
    ],
    "bad": [
      {
        "name": "prints the shown pair",
        "code": "import math\nbase = 3\npower = 4\nside = 225\n_ = math.pow(base, power) + math.sqrt(side)\nprint(\"81.0\")\nprint(\"15.0\")"
      }
    ]
  },
  {
    "key": "modules:8",
    "cases": [
      {
        "set": {
          "down": 20.4,
          "up": 20.2
        },
        "label": "down = 20.4 and up = 20.2"
      },
      {
        "set": {
          "down": 3.8,
          "up": 3.1
        },
        "label": "down = 3.8 and up = 3.1"
      }
    ],
    "good": [
      "import math\ndown = 12.7\nup = 12.2\nprint(math.floor(down))\nprint(math.ceil(up))",
      "import math\ndown = 12.7\nup = 12.2\nprint(math.floor(down))\nprint(math.ceil(up))"
    ],
    "bad": [
      {
        "name": "prints the shown pair",
        "code": "import math\ndown = 12.7\nup = 12.2\n_ = math.floor(down) + math.ceil(up)\nprint(\"12\")\nprint(\"13\")"
      }
    ]
  },
  {
    "key": "modules:10",
    "cases": [
      {
        "set": {
          "seed": 5
        },
        "label": "seed = 5"
      },
      {
        "set": {
          "seed": 1,
          "low": 10,
          "high": 30
        },
        "label": "seed = 1, low = 10, high = 30"
      }
    ],
    "good": [
      "import random\nseed = 9\nlow = 1\nhigh = 20\nrandom.seed(seed)\nprint(random.randint(low, high))",
      "import random\nseed = 9\nlow = 1\nhigh = 20\nrandom.seed(seed)\nroll = random.randint(low, high)\nprint(roll)"
    ],
    "bad": [
      {
        "name": "prints the shown number",
        "code": "import random\nseed = 9\nlow = 1\nhigh = 20\nrandom.seed(seed)\n_ = random.randint(low, high)\nprint(15)"
      }
    ]
  },
  {
    "key": "modules:11",
    "cases": [
      {
        "set": {
          "seed": 4
        },
        "label": "seed = 4"
      },
      {
        "set": {
          "seed": 3,
          "names": [
            "kale",
            "leek"
          ]
        },
        "label": "seed = 3 and names = [\"kale\", \"leek\"]"
      }
    ],
    "good": [
      "import random\nseed = 11\nnames = [\"leek\", \"fennel\", \"bake\", \"soup\"]\nrandom.seed(seed)\nprint(random.choice(names))",
      "import random\nseed = 11\nnames = [\"leek\", \"fennel\", \"bake\", \"soup\"]\nrandom.seed(seed)\npicked = random.choice(names)\nprint(picked)"
    ],
    "bad": [
      {
        "name": "prints the shown word",
        "code": "import random\nseed = 11\nnames = [\"leek\", \"fennel\", \"bake\", \"soup\"]\nrandom.seed(seed)\n_ = random.choice(names)\nprint(\"soup\")"
      }
    ]
  },
  {
    "key": "modules:13",
    "cases": [
      {
        "set": {
          "seed": 3
        },
        "label": "seed = 3"
      },
      {
        "set": {
          "seed": 5,
          "names": [
            "kale",
            "leek",
            "pea"
          ]
        },
        "label": "seed = 5 and names = [\"kale\", \"leek\", \"pea\"]"
      }
    ],
    "good": [
      "import random\nseed = 7\nnames = [\"beet\", \"cabbage\", \"bake\"]\nrandom.seed(seed)\nrandom.shuffle(names)\nprint(names)",
      "import random\nseed = 7\nnames = [\"beet\", \"cabbage\", \"bake\"]\nrandom.seed(seed)\nrandom.shuffle(names)\nprint(list(names))"
    ],
    "bad": [
      {
        "name": "prints the shown order",
        "code": "import random\nseed = 7\nnames = [\"beet\", \"cabbage\", \"bake\"]\nrandom.seed(seed)\nrandom.shuffle(names)\nprint([\"bake\", \"beet\", \"cabbage\"])"
      }
    ]
  },
  {
    "key": "modules:14",
    "cases": [
      {
        "set": {
          "year": 2026,
          "month": 12,
          "day": 25
        },
        "label": "year = 2026, month = 12, day = 25"
      },
      {
        "set": {
          "year": 2030,
          "month": 7,
          "day": 4
        },
        "label": "year = 2030, month = 7, day = 4"
      }
    ],
    "good": [
      "from datetime import date\nyear = 2027\nmonth = 1\nday = 9\nd = date(year, month, day)\nprint(d)\nprint(d.month)",
      "from datetime import date\nyear = 2027\nmonth = 1\nday = 9\nprint(date(year, month, day))\nprint(date(year, month, day).month)"
    ],
    "bad": [
      {
        "name": "prints the shown date",
        "code": "from datetime import date\nyear = 2027\nmonth = 1\nday = 9\n_ = date(year, month, day)\nprint(\"2027-01-09\")\nprint(1)"
      }
    ]
  },
  {
    "key": "modules:15",
    "cases": [
      {
        "set": {
          "year": 2026,
          "month": 12,
          "day": 25,
          "extra": 10
        },
        "label": "year = 2026, month = 12, day = 25, extra = 10"
      },
      {
        "set": {
          "year": 2027,
          "month": 2,
          "day": 26,
          "extra": 3
        },
        "label": "year = 2027, month = 2, day = 26, extra = 3"
      }
    ],
    "good": [
      "from datetime import date, timedelta\nyear = 2027\nmonth = 3\nday = 1\nextra = 15\nprint(date(year, month, day) + timedelta(days=extra))",
      "from datetime import date, timedelta\nyear = 2027\nmonth = 3\nday = 1\nextra = 15\nstart = date(year, month, day)\nprint(start + timedelta(extra))"
    ],
    "bad": [
      {
        "name": "prints the shown new date",
        "code": "from datetime import date, timedelta\nyear = 2027\nmonth = 3\nday = 1\nextra = 15\n_ = date(year, month, day) + timedelta(days=extra)\nprint(\"2027-03-16\")"
      }
    ]
  },
  {
    "key": "modules:19",
    "cases": [
      {
        "set": {
          "folder": "logs",
          "filename": "data.txt"
        },
        "label": "folder = \"logs\" and filename = \"data.txt\""
      },
      {
        "set": {
          "folder": "reports/2027",
          "filename": "day.csv"
        },
        "label": "folder = \"reports/2027\" and filename = \"day.csv\""
      }
    ],
    "good": [
      "import os\nfolder = \"data\"\nfilename = \"report.csv\"\npath = os.path.join(folder, filename)\nprint(os.path.basename(path))\nprint(os.path.splitext(path))",
      "import os\nfolder = \"data\"\nfilename = \"report.csv\"\npath = os.path.join(folder, filename)\nprint(os.path.basename(path))\nbase, ext = os.path.splitext(path)\nprint((base, ext))"
    ],
    "bad": [
      {
        "name": "prints the shown name and parts",
        "code": "import os\nfolder = \"data\"\nfilename = \"report.csv\"\npath = os.path.join(folder, filename)\n_ = (os.path.basename(path), os.path.splitext(path))\nprint(\"report.csv\")\nprint((\"data/report\", \".csv\"))"
      }
    ]
  },
  {
    "key": "modules:20",
    "cases": [
      {
        "set": {
          "other": "work/logs/app.txt"
        },
        "label": "other = \"work/logs/app.txt\""
      },
      {
        "set": {
          "folder": "work/tmp",
          "filename": "app.txt",
          "other": "work/tmp/app.txt"
        },
        "label": "folder = \"work/tmp\", filename = \"app.txt\", other = \"work/tmp/app.txt\""
      }
    ],
    "good": [
      "import os\nfolder = \"work/logs\"\nfilename = \"app.txt\"\nother = \"work/missing.txt\"\nos.makedirs(folder, exist_ok=True)\npath = os.path.join(folder, filename)\nwith open(path, \"w\") as f:\n    f.write(\"ok\")\nprint(os.path.exists(path))\nprint(os.path.exists(other))",
      "import os\nfolder = \"work/logs\"\nfilename = \"app.txt\"\nother = \"work/missing.txt\"\nos.makedirs(folder, exist_ok=True)\npath = folder + \"/\" + filename\nopen(path, \"w\").write(\"ok\")\nprint(os.path.exists(path))\nprint(os.path.exists(other))"
    ],
    "bad": [
      {
        "name": "prints the shown checks",
        "code": "import os\nfolder = \"work/logs\"\nfilename = \"app.txt\"\nother = \"work/missing.txt\"\nos.makedirs(folder, exist_ok=True)\npath = os.path.join(folder, filename)\nopen(path, \"w\").write(\"ok\")\n_ = os.path.exists(other)\nprint(\"true\")\nprint(\"false\")"
      }
    ]
  },
  {
    "key": "modules:21",
    "cases": [
      {
        "set": {
          "folder": "notes",
          "filename": "day.txt"
        },
        "label": "folder = \"notes\" and filename = \"day.txt\""
      },
      {
        "set": {
          "folder": "data/2027",
          "filename": "app.log"
        },
        "label": "folder = \"data/2027\" and filename = \"app.log\""
      }
    ],
    "good": [
      "from pathlib import Path\nfolder = \"logs\"\nfilename = \"app.log\"\ngadget = Path(folder) / filename\nprint(gadget.name)\nprint(gadget.stem)\nprint(gadget.suffix)",
      "from pathlib import Path\nfolder = \"logs\"\nfilename = \"app.log\"\ngadget = Path(folder) / filename\nprint(gadget.name, end=\"\\n\")\nprint(gadget.stem)\nprint(gadget.suffix)"
    ],
    "bad": [
      {
        "name": "prints the shown parts",
        "code": "from pathlib import Path\nfolder = \"logs\"\nfilename = \"app.log\"\ngadget = Path(folder) / filename\n_ = (gadget.name, gadget.stem, gadget.suffix)\nprint(\"app.log\")\nprint(\"app\")\nprint(\".log\")"
      }
    ]
  },
  {
    "key": "modules:22",
    "cases": [
      {
        "set": {
          "word": "leek"
        },
        "label": "word = \"leek\""
      },
      {
        "set": {
          "word": "kale",
          "filename": "note.txt"
        },
        "label": "word = \"kale\" and filename = \"note.txt\""
      }
    ],
    "good": [
      "from pathlib import Path\nfolder = \"data\"\nfilename = \"list.txt\"\nword = \"pumpkin\"\nwidget = Path(folder) / filename\nwidget.parent.mkdir(exist_ok=True)\nwidget.write_text(word)\nprint(widget.read_text())",
      "from pathlib import Path\nfolder = \"data\"\nfilename = \"list.txt\"\nword = \"pumpkin\"\nwidget = Path(folder) / filename\nwidget.parent.mkdir(parents=True, exist_ok=True)\nwidget.write_text(word)\nprint(widget.read_text())"
    ],
    "bad": [
      {
        "name": "prints the shown word",
        "code": "from pathlib import Path\nfolder = \"data\"\nfilename = \"list.txt\"\nword = \"pumpkin\"\nwidget = Path(folder) / filename\nwidget.parent.mkdir(exist_ok=True)\nwidget.write_text(word)\n_ = widget.read_text()\nprint(\"pumpkin\")"
      }
    ]
  },
  {
    "key": "modules:26",
    "cases": [
      {
        "set": {
          "key": "fruit",
          "other": "veg",
          "amount": 5
        },
        "label": "key = \"fruit\", other = \"veg\", amount = 5"
      },
      {
        "set": {
          "key": "tools",
          "other": "toys",
          "amount": 2
        },
        "label": "key = \"tools\", other = \"toys\", amount = 2"
      }
    ],
    "good": [
      "from collections import defaultdict\ncrate = defaultdict(int)\nkey = \"veg\"\nother = \"fruit\"\namount = 3\ncrate[key] = crate[key] + amount\nprint(crate[key])\nprint(crate[other])",
      "from collections import defaultdict\ncrate = defaultdict(int)\nkey = \"veg\"\nother = \"fruit\"\namount = 3\ncrate[key] += amount\nprint(crate[key])\nprint(crate[other])"
    ],
    "bad": [
      {
        "name": "prints the shown counts",
        "code": "from collections import defaultdict\ncrate = defaultdict(int)\nkey = \"veg\"\nother = \"fruit\"\namount = 3\ncrate[key] += amount\nprint(\"3\")\nprint(\"0\")"
      }
    ]
  },
  {
    "key": "modules:27",
    "cases": [
      {
        "set": {
          "title": "kale",
          "pages": 7
        },
        "label": "title = \"kale\" and pages = 7"
      },
      {
        "set": {
          "title": "leek",
          "pages": 120
        },
        "label": "title = \"leek\" and pages = 120"
      }
    ],
    "good": [
      "from collections import namedtuple\ntitle = \"fennel\"\npages = 12\nBook = namedtuple(\"Book\", [\"title\", \"pages\"])\nbook = Book(title, pages)\nprint(book.title, book.pages)\nprint(book)",
      "from collections import namedtuple\ntitle = \"fennel\"\npages = 12\nBook = namedtuple(\"Book\", [\"title\", \"pages\"])\nbook = Book(title, pages)\nprint(book.title, book.pages)\nprint(book)"
    ],
    "bad": [
      {
        "name": "prints the shown book",
        "code": "from collections import namedtuple\ntitle = \"fennel\"\npages = 12\nBook = namedtuple(\"Book\", [\"title\", \"pages\"])\nbook = Book(title, pages)\nprint(\"fennel 12\")\nprint(\"book(title='fennel', pages=12)\")"
      }
    ]
  },
  {
    "key": "modules:34",
    "cases": [
      {
        "set": {
          "number": 7
        },
        "label": "number = 7"
      },
      {
        "set": {
          "number": 0
        },
        "label": "number = 0"
      }
    ],
    "good": [
      "number = 3\nimport os, sys, shutil\nsys.dont_write_bytecode = True\nsys.path.insert(0, os.getcwd())\nshutil.rmtree(\"bag/__pycache__\", ignore_errors=True)\nos.makedirs(\"bag\", exist_ok=True)\nopen(\"bag/__init__.py\", \"w\").close()\nwith open(\"bag/items.py\", \"w\") as f:\n    f.write(f\"def total():\\n    return {number}\\n\")\nsys.modules.pop(\"bag.items\", None)\nsys.modules.pop(\"bag\", None)\nimport bag.items\nprint(bag.items.total())",
      "number = 3\nimport os, sys, shutil\nsys.dont_write_bytecode = True\nsys.path.insert(0, os.getcwd())\nshutil.rmtree(\"bag/__pycache__\", ignore_errors=True)\nos.makedirs(\"bag\", exist_ok=True)\nopen(\"bag/__init__.py\", \"w\").close()\nopen(\"bag/items.py\", \"w\").write(\"def total():\\n    return \" + str(number) + \"\\n\")\nsys.modules.pop(\"bag.items\", None)\nsys.modules.pop(\"bag\", None)\nimport bag.items\nprint(bag.items.total())"
    ],
    "bad": [
      {
        "name": "writes a fixed 3 into the module",
        "code": "number = 3\nimport os, sys, shutil\nsys.dont_write_bytecode = True\nsys.path.insert(0, os.getcwd())\nshutil.rmtree(\"bag/__pycache__\", ignore_errors=True)\nos.makedirs(\"bag\", exist_ok=True)\nopen(\"bag/__init__.py\", \"w\").close()\nwith open(\"bag/items.py\", \"w\") as f:\n    f.write(\"def total():\\n    return 3\\n\")\n_ = number\nsys.modules.pop(\"bag.items\", None)\nsys.modules.pop(\"bag\", None)\nimport bag.items\nprint(bag.items.total())"
      }
    ]
  },
  {
    "key": "modules:39",
    "cases": [
      {
        "set": {
          "link": "example.com/docs"
        },
        "label": "link = \"example.com/docs\""
      },
      {
        "set": {
          "link": "docs.python.org/3/library/random.html"
        },
        "label": "link = \"docs.python.org/3/library/random.html\""
      }
    ],
    "good": [
      "link = \"docs.python.org/3/library/math.html\"\nimport math\nprint(math.pow.__doc__)\nprint(link)",
      "link = \"docs.python.org/3/library/math.html\"\nimport math\ndocs = math.pow.__doc__\nprint(docs)\nprint(link)"
    ],
    "bad": [
      {
        "name": "prints the shown address",
        "code": "link = \"docs.python.org/3/library/math.html\"\nimport math\n_ = math.pow.__doc__\nif False:\n    print(link)\nprint(\"return x**y (x to the power of y).\")\nprint(\"docs.python.org/3/library/math.html\")"
      }
    ]
  },
];
