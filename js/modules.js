// Modules: using the modules that come with python, then writing your own.
// Same shape as the other categories: 33 lessons, a challenge every 4 or 5
// lessons, and the exit ticket last. Every lesson adds one reference sheet item.
//
// Files written by the module lessons live in the browser box's memory for the
// page session, like the Files unit. No install and no real disk are needed.

export const MODULES_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a module is a toolbox",
    "ref": {
      "title": "what a module is",
      "text": "A module is a file of Python names that you can use in another file. Python comes with many ready modules.",
      "code": "import math\nprint(math.sqrt(16))",
      "line": "A module is a file of Python names that you can use in another file"
    },
    "lesson": {
      "lead": "A module is a toolbox of ready names. Python ships with many of them.",
      "steps": [
        "A module is a .py file full of names.",
        "Many modules come ready with Python.",
        "Import one, then use its names."
      ],
      "code": "import math\nprint(math.sqrt(16))",
      "output": "4.0",
      "tip": "You do not write the module. You import it and use what is inside."
    },
    "task": "Set {{v:side}} to {{n:64}}. Import {{v:math}} and print the square root of {{v:side}} with {{fn:math.sqrt}}: {{out:8.0}}.",
    "expected": "8.0",
    "require": {
      "re": /(?=[\s\S]*import\s+math\b)(?=[\s\S]*\bside\b)(?=[\s\S]*math\.sqrt\s*\(\s*side\s*\))/,
      "message": "Start with import math."
    },
    "hint": "Start with import math, then print(math.sqrt(64))."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "the import line",
    "ref": {
      "title": "import",
      "text": "import name loads the module and all its names. name.",
      "code": "import math\nprint(math.floor(4.9))",
      "line": "Import name loads the module and all its names"
    },
    "lesson": {
      "lead": "The import line loads a module. Then a dot reaches a name inside it.",
      "steps": [
        "Write import and the module name.",
        "Put a dot after the module name.",
        "Write the name you want to use."
      ],
      "code": "import math\nprint(math.floor(4.9))\nprint(math.ceil(4.1))",
      "output": "4\n5",
      "tip": "The dot means inside: math.floor is the floor name inside math."
    },
    "task": "Set {{v:down}} to {{n:8.9}} and {{v:up}} to {{n:8.1}}. Import {{v:math}}. Print the floor of {{v:down}} with {{fn:math.floor}}, then the ceiling of {{v:up}} with {{fn:math.ceil}}: {{out:8\\n9}}.",
    "expected": "8\n9",
    "require": {
      "re": /(?=[\s\S]*import\s+math\b)(?=[\s\S]*\bdown\b)(?=[\s\S]*\bup\b)(?=[\s\S]*math\.floor\s*\(\s*down\s*\))(?=[\s\S]*math\.ceil\s*\(\s*up\s*\))/,
      "message": "Use the dot: math.floor(8.9)."
    },
    "hint": "Use the dot: print(math.floor(8.9)) and print(math.ceil(8.1))."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "take one name out",
    "ref": {
      "title": "from a module import",
      "text": "from module import name brings one name into your file. Then you call it without the module name and dot.",
      "code": "from math import sqrt\nprint(sqrt(81))",
      "line": "From module import name brings one name into your file"
    },
    "lesson": {
      "lead": "If you need one name only, bring it in by itself.",
      "steps": [
        "Write from, then the module name.",
        "Write import, then the one name.",
        "Use the name without a dot."
      ],
      "code": "from math import sqrt\nprint(sqrt(81))",
      "output": "9.0",
      "tip": "The brackets stay: sqrt(81) is a call. Only the module dot goes away."
    },
    "task": "Set {{v:size}} to {{n:3.2}}. Bring {{v:ceil}} in from {{v:math}} with a from import line, then print the ceiling of {{v:size}} with {{fn:ceil}}: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /(?=[\s\S]*from\s+math\s+import\s+ceil\b)(?=[\s\S]*\bsize\b)(?=[\s\S]*ceil\s*\(\s*size\s*\))/,
      "message": "Start with from math import ceil."
    },
    "hint": "Start with from math import ceil, then print(ceil(3.2))."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a short name",
    "ref": {
      "title": "import as",
      "text": "import module as short gives the module a shorter name. from module import name as short renames one name too.",
      "code": "import math as m\nprint(m.sqrt(100))",
      "line": "Import module as short gives the module a shorter name"
    },
    "lesson": {
      "lead": "Long module names are tiring. The word as gives a module or a name a short alias.",
      "steps": [
        "Write import and the module name.",
        "Add as and the short name.",
        "Use the short name with a dot."
      ],
      "code": "import math as m\nfrom math import sqrt as root\nprint(m.floor(3.9))\nprint(root(49))",
      "output": "3\n7.0",
      "tip": "The alias is only for this file. The real name still works for other people."
    },
    "task": "Set {{v:side}} to {{n:81}}. Import {{v:math}} as {{v:m}} and print the square root of {{v:side}} with {{fn:m.sqrt}}: {{out:9.0}}.",
    "expected": "9.0",
    "require": {
      "re": /(?=[\s\S]*import\s+math\s+as\s+m\b)(?=[\s\S]*\bside\b)(?=[\s\S]*m\.sqrt\s*\(\s*side\s*\))/,
      "message": "Use import math as m."
    },
    "hint": "Use import math as m, then print(m.sqrt(81))."
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "the standard library",
    "ref": {
      "title": "the standard library",
      "text": "The modules that come ready with Python are called the standard library. No install is needed.",
      "code": "import math\nimport random\nimport datetime\nimport os\nimport pathlib\nimport collections",
      "line": "The modules that come ready with Python are called the standard library"
    },
    "lesson": {
      "lead": "Python comes with a big shelf of modules. The set is called the standard library.",
      "steps": [
        "The modules ship with Python.",
        "No install step is needed.",
        "Import the ones you want to use."
      ],
      "code": "import math\nimport random\nimport datetime\nimport os\nimport pathlib\nimport collections\nprint(\"six modules are ready\")",
      "output": "six modules are ready",
      "tip": "We use six of these next: math, random, datetime, os, pathlib and collections."
    },
    "task": "Set {{v:label}} = {{s:\"shelf\"}}. Import math, random and datetime. Print {{v:label}} and the name of each module using its __name__.",
    "expected": "shelf math random datetime",
    "require": {
      "re": /(?=[\s\S]*\blabel\s*=\s*["']shelf["'])(?=[\s\S]*import\s+math\b)(?=[\s\S]*import\s+random\b)(?=[\s\S]*import\s+datetime\b)(?=[\s\S]*math\.__name__)(?=[\s\S]*random\.__name__)(?=[\s\S]*datetime\.__name__)(?=[\s\S]*print\s*\()/,
      "message": "Set label, import math, random and datetime, and print label with each module __name__."
    },
    "hint": "Write import math, import random and import datetime, then print(label, math.__name__, random.__name__, datetime.__name__).",
    "intro": "A module is a toolbox of ready names. Python ships with many of them."
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "roots, floors and aliases",
    "intro": "No new words. Your own numbers with math aliases for root, floor and ceil.",
    "task": "Import math as m and bring sqrt in from math as root. Set {{v:n}} = {{n:16}} and {{v:value}} = {{n:2.7}}. Print root of {{v:n}} after {{s:\"root:\"}}, then print m.floor of {{v:value}} after {{s:\"floor:\"}} and m.ceil of {{v:value}} after {{s:\"ceil:\"}}.",
    "expected": "root: 4.0\nfloor: 2\nceil: 3",
    "require": {
      "re": /(?=[\s\S]*import\s+math\s+as\s+m\b)(?=[\s\S]*from\s+math\s+import\s+sqrt\s+as\s+root\b)(?=[\s\S]*\bn\s*=\s*16\b)(?=[\s\S]*\bvalue\s*=\s*2\.7\b)(?=[\s\S]*\broot\s*\(\s*n\s*\))(?=[\s\S]*m\.floor\s*\(\s*value\s*\))(?=[\s\S]*m\.ceil\s*\(\s*value\s*\))(?=[\s\S]*root:)(?=[\s\S]*floor:)(?=[\s\S]*ceil:)(?=[\s\S]*print\s*\()/,
      "message": "Use the two imports, set n and value, use root(n), m.floor(value) and m.ceil(value), and print root:, floor: and ceil:."
    },
    "hint": "Use import math as m and from math import sqrt as root, set n and value, then print root(n), m.floor(value) and m.ceil(value)."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "math: powers and roots",
    "ref": {
      "title": "math.pow and math.sqrt",
      "text": "sqrt(x) gives the square root. pow(x, y) raises x to the power y.",
      "code": "import math\nprint(math.pow(3, 2))\nprint(math.sqrt(144))",
      "line": "Sqrt(x) gives the square root"
    },
    "lesson": {
      "lead": "The math module has powers and roots. Both work on numbers and give a decimal back.",
      "steps": [
        "Import math.",
        "math.pow takes the base and the power.",
        "math.sqrt takes one number."
      ],
      "code": "import math\nprint(math.pow(3, 2))\nprint(math.sqrt(144))",
      "output": "9.0\n12.0",
      "tip": "pow(3, 2) is 3 times 3. sqrt(144) asks: what number times itself makes 144?"
    },
    "task": "Set {{v:base}} to {{n:3}}, {{v:power}} to {{n:4}} and {{v:side}} to {{n:225}}. Import {{v:math}}. Use {{fn:math.pow}} to raise {{v:base}} to the power {{v:power}} and print it, then print the square root of {{v:side}} with {{fn:math.sqrt}}: {{out:81.0\\n15.0}}.",
    "expected": "81.0\n15.0",
    "require": {
      "re": /(?=[\s\S]*import\s+math\b)(?=[\s\S]*math\.pow\s*\(\s*base\s*,\s*power\s*\))(?=[\s\S]*math\.sqrt\s*\(\s*side\s*\))/,
      "message": "Use math.pow(3, 4)."
    },
    "hint": "Use math.pow(3, 4) for the power and math.sqrt(225) for the root."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "math: round down and up",
    "ref": {
      "title": "math.floor and math.ceil",
      "text": "floor(x) drops the decimal part. ceil(x) goes up to the next whole number.",
      "code": "import math\nprint(math.floor(7.8))\nprint(math.ceil(7.1))",
      "line": "Floor(x) drops the decimal part"
    },
    "lesson": {
      "lead": "floor always goes down to a whole number. ceil always goes up.",
      "steps": [
        "Import math.",
        "math.floor drops the part after the dot.",
        "math.ceil adds one when there is a part after the dot."
      ],
      "code": "import math\nprint(math.floor(7.8))\nprint(math.ceil(7.1))",
      "output": "7\n8",
      "tip": "Both give whole numbers, not decimals. floor(5.0) stays 5."
    },
    "task": "Set {{v:down}} to {{n:12.7}} and {{v:up}} to {{n:12.2}}. Import {{v:math}}. Print the floor of {{v:down}} with {{fn:math.floor}}, then the ceiling of {{v:up}} with {{fn:math.ceil}}: {{out:12\\n13}}.",
    "expected": "12\n13",
    "require": {
      "re": /(?=[\s\S]*import\s+math\b)(?=[\s\S]*math\.floor\s*\(\s*down\s*\))(?=[\s\S]*math\.ceil\s*\(\s*up\s*\))/,
      "message": "Use math.floor(12.7)."
    },
    "hint": "floor goes down to the whole number below; ceil goes up to the next whole number."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "math: pi and a circle",
    "ref": {
      "title": "math.pi",
      "text": "pi is the number pi. The area of a circle is pi times the radius times the radius.",
      "code": "import math\nr = 3\narea = math.pi * r * r\nprint(f\"area {area:.2f}\")",
      "line": "Pi is the number pi"
    },
    "lesson": {
      "lead": "math.pi holds pi for you, with plenty of digits. Use it to find the area of a circle.",
      "steps": [
        "Import math.",
        "Set the radius.",
        "Multiply math.pi by the radius twice."
      ],
      "code": "import math\nr = 3\narea = math.pi * r * r\nprint(f\"area {area:.2f}\")",
      "output": "area 28.27",
      "tip": "The f-string :.2f keeps just two decimals, so the answer is easy to read."
    },
    "task": "Set {{v:r}} to {{n:4}}. Use {{v:math.pi}} to find the area and print it with two decimals: {{out:area 50.27}}.",
    "expected": "area 50.27",
    "require": {
      "re": /math\.pi/,
      "message": "Use math.pi in the area."
    },
    "hint": "Import math, set r = 4, then area = math.pi * r * r and print(f\"area {area:.2f}\")."
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "random: a seeded number",
    "ref": {
      "title": "random.seed and random.randint",
      "text": "randint(a, b) picks a whole number from a to b, both ends included. seed(n) makes the picks repeat.",
      "code": "import random\nrandom.seed(1)\nprint(random.randint(1, 6))",
      "line": "Randint(a, b) picks a whole number from a to b, both ends included"
    },
    "lesson": {
      "lead": "The random module picks numbers for you. A seed makes the same pick every time, which is handy while you learn.",
      "steps": [
        "Import random.",
        "Call random.seed with a number to lock the pattern.",
        "Call random.randint with the first and last number."
      ],
      "code": "import random\nrandom.seed(1)\nprint(random.randint(1, 6))",
      "output": "2",
      "tip": "Without seed(), each run picks a new number. With seed(1), this run always shows 2."
    },
    "task": "Import {{v:random}}. Set {{v:seed}} to {{n:9}}, {{v:low}} to {{n:1}} and {{v:high}} to {{n:20}}. Call {{fn:random.seed}} with {{v:seed}}, then print a random whole number from {{v:low}} to {{v:high}} with {{fn:random.randint}}: {{out:15}}.",
    "expected": "15",
    "require": {
      "re": /(?=[\s\S]*import\s+random\b)(?=[\s\S]*random\.seed\s*\(\s*seed\s*\))(?=[\s\S]*random\.randint\s*\(\s*low\s*,\s*high\s*\))/,
      "message": "Set the seed with random.seed(9)."
    },
    "hint": "Call random.seed(9), then print(random.randint(1, 20))."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "random: pick from a list",
    "ref": {
      "title": "random.choice",
      "text": "choice(seq) picks one item from a list or text. Set the seed first to make the pick repeat.",
      "code": "import random\nrandom.seed(1)\nprint(random.choice([\"leek\", \"fennel\"]))",
      "line": "Choice(seq) picks one item from a list or text"
    },
    "lesson": {
      "lead": "choice picks one item from a list. With a seed, you can check the answer yourself.",
      "steps": [
        "Import random.",
        "Make a list of items.",
        "Pass the list to random.choice."
      ],
      "code": "import random\nrandom.seed(1)\npacket = [\"leek\", \"fennel\", \"bake\"]\nprint(random.choice(packet))",
      "output": "leek",
      "tip": "The list stays the same. choice only reads it."
    },
    "task": "Import {{v:random}}. Set {{v:seed}} to {{n:11}} and make {{v:names}} the list holding {{s:\"leek\"}}, {{s:\"fennel\"}}, {{s:\"bake\"}} and {{s:\"soup\"}}. Call {{fn:random.seed}} with {{v:seed}}, then print {{fn:random.choice}} of {{v:names}}: {{out:soup}}.",
    "expected": "soup",
    "require": {
      "re": /(?=[\s\S]*import\s+random\b)(?=[\s\S]*random\.seed\s*\(\s*seed\s*\))(?=[\s\S]*random\.choice\s*\(\s*names\s*\))/,
      "message": "Use random.choice on the list."
    },
    "hint": "Set random.seed(11), then print(random.choice(names))."
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "seed, grain and floor",
    "intro": "No new words. Pick your own seed, grain list and decimal with aliases.",
    "task": "Import random as rng and math as calc. Set {{v:seed}} = {{n:7}}, {{v:grains}} = [{{s:\"rye\"}}, {{s:\"oats\"}}, {{s:\"corn\"}}, {{s:\"barley\"}}], and {{v:value}} = {{n:3.8}}. Set the seed with rng.seed({{v:seed}}). Print a whole number from 2 to 9 with rng.randint after {{s:\"roll:\"}}, pick a grain with rng.choice({{v:grains}}) after {{s:\"grain:\"}}, then print the floor of {{v:value}} with calc.floor after {{s:\"floor:\"}}.",
    "expected": "roll: 7\ngrain: oats\nfloor: 3",
    "require": {
      "re": /(?=[\s\S]*import\s+random\s+as\s+rng\b)(?=[\s\S]*import\s+math\s+as\s+calc\b)(?=[\s\S]*\bseed\s*=\s*7\b)(?=[\s\S]*\bgrains\s*=\s*\[)(?=[\s\S]*\bvalue\s*=\s*3\.8\b)(?=[\s\S]*rng\.seed\s*\(\s*seed\s*\))(?=[\s\S]*rng\.randint\s*\(\s*2\s*,\s*9\s*\))(?=[\s\S]*rng\.choice\s*\(\s*grains\s*\))(?=[\s\S]*calc\.floor\s*\(\s*value\s*\))(?=[\s\S]*roll:)(?=[\s\S]*grain:)(?=[\s\S]*floor:)(?=[\s\S]*print\s*\()/,
      "message": "Use both aliases, set seed, grains and value, then use rng.seed, rng.randint, rng.choice and calc.floor."
    },
    "hint": "Use both aliases, call rng.seed(seed), then print rng.randint(2, 9), rng.choice(grains) and calc.floor(value) with their labels."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "random: shuffle a list",
    "ref": {
      "title": "random.shuffle",
      "text": "shuffle(names) changes the order of a list in place. It returns None.",
      "code": "import random\nrandom.seed(2)\nnames = [\"beet\", \"cabbage\", \"bake\"]\nrandom.shuffle(names)\nprint(names)",
      "line": "Shuffle(names) changes the order of a list in place"
    },
    "lesson": {
      "lead": "shuffle mixes a list for you. The list itself changes, so no new list is needed.",
      "steps": [
        "Import random.",
        "Set a seed to make the order repeat.",
        "Call random.shuffle on the list."
      ],
      "code": "import random\nrandom.seed(2)\nnames = [\"beet\", \"cabbage\", \"bake\"]\nrandom.shuffle(names)\nprint(names)",
      "output": "['cabbage', 'bake', 'beet']",
      "tip": "Do not write names = random.shuffle(names). shuffle gives None back and changes the list in place."
    },
    "task": "Import {{v:random}}. Set {{v:seed}} to {{n:7}} and make {{v:names}} the list holding {{s:\"beet\"}}, {{s:\"cabbage\"}} and {{s:\"bake\"}}. Call {{fn:random.seed}} with {{v:seed}}, shuffle {{v:names}} with {{fn:random.shuffle}}, and print the list: {{out:['bake', 'beet', 'cabbage']}}.",
    "expected": "['bake', 'beet', 'cabbage']",
    "require": {
      "re": /(?=[\s\S]*import\s+random\b)(?=[\s\S]*random\.seed\s*\(\s*seed\s*\))(?=[\s\S]*random\.shuffle\s*\(\s*names\s*\))/,
      "message": "Shuffle the list with random.shuffle(names)."
    },
    "hint": "Set random.seed(7), call random.shuffle(names), then print(names)."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "datetime: a date",
    "ref": {
      "title": "datetime.date",
      "text": "from datetime import date gives you date. date(year, month, day) makes one day.",
      "code": "from datetime import date\ncarton = date(2026, 12, 15)\nprint(carton)\nprint(carton.year)",
      "line": "From datetime import date gives you date"
    },
    "lesson": {
      "lead": "The datetime module works with days and times. Start with one date.",
      "steps": [
        "Import date from datetime.",
        "Call date with year, month and day.",
        "Print it, or read one part with a dot."
      ],
      "code": "from datetime import date\nparcel = date(2026, 12, 15)\nprint(parcel)\nprint(parcel.year)",
      "output": "2026-12-15\n2026",
      "tip": "date prints with dashes. The parts are numbers and stay whole."
    },
    "task": "Set {{v:year}} to {{n:2027}}, {{v:month}} to {{n:1}} and {{v:day}} to {{n:9}}. Use a from import line to bring {{v:date}} in from {{v:datetime}}. Make the date with {{fn:date}} from year, month and day, print it, then print its {{v:month}}: {{out:2027-01-09\\n1}}.",
    "expected": "2027-01-09\n1",
    "require": {
      "re": /(?=[\s\S]*from\s+datetime\s+import\s+date\b)(?=[\s\S]*date\s*\(\s*year\s*,\s*month\s*,\s*day\s*\))/,
      "message": "Make date(2027, 1, 9)."
    },
    "hint": "Use from datetime import date, then d = date(2027, 1, 9) and print d and d.month."
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "datetime: add days",
    "ref": {
      "title": "timedelta",
      "text": "timedelta(days=n) is a length of time. Add it to a date to move forward, or subtract it to move back.",
      "code": "from datetime import date, timedelta\nprint(date(2026, 12, 15) + timedelta(days=10))",
      "line": "Timedelta(days=n) is a length of time"
    },
    "lesson": {
      "lead": "You can add days to a date. Python works out the new month and year for you.",
      "steps": [
        "Import date and timedelta.",
        "Make a date.",
        "Add timedelta(days=10)."
      ],
      "code": "from datetime import date, timedelta\nstart = date(2026, 12, 15)\nlater = start + timedelta(days=10)\nprint(later)",
      "output": "2026-12-25",
      "tip": "Use a minus sign to go back: start - timedelta(days=5)."
    },
    "task": "Bring {{v:date}} and {{v:timedelta}} in from {{v:datetime}}. Set {{v:year}} to {{n:2027}}, {{v:month}} to {{n:3}}, {{v:day}} to {{n:1}} and {{v:extra}} to {{n:15}}. Start with the date made with {{fn:date}} from year, month and day, add {{v:extra}} days with {{fn:timedelta}}, and print the new date: {{out:2027-03-16}}.",
    "expected": "2027-03-16",
    "require": {
      "re": /(?=[\s\S]*from\s+datetime\s+import\s+date\s*,\s*timedelta\b)(?=[\s\S]*date\s*\(\s*year\s*,\s*month\s*,\s*day\s*\))(?=[\s\S]*timedelta\s*\(\s*(?:days\s*=\s*)?extra\s*\))/,
      "message": "Add days with timedelta(days=15)."
    },
    "hint": "Use date(2027, 3, 1) + timedelta(days=15) and print it."
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "datetime: days between",
    "ref": {
      "title": "days between dates",
      "text": "Subtract one date from another to get a timedelta. days holds the number of days between them.",
      "code": "from datetime import date\na = date(2027, 1, 1)\nb = date(2026, 12, 15)\nprint((a - b).days)",
      "line": "Subtract one date from another to get a timedelta"
    },
    "lesson": {
      "lead": "Subtract two dates and you get the gap. .days turns it into a plain number.",
      "steps": [
        "Make the two dates.",
        "Subtract the first from the second.",
        "Read .days from the answer."
      ],
      "code": "from datetime import date\na = date(2027, 1, 1)\nb = date(2026, 12, 15)\nprint((a - b).days)",
      "output": "17",
      "tip": "Keep the brackets around a - b. Without them, .days would read from b first."
    },
    "task": "Set {{v:day1}} = {{n:10}} and {{v:day2}} = {{n:1}}. Import date from datetime. Use date to make 2027-1-{{v:day1}} and 2027-2-{{v:day2}}, then print the number of days between them.",
    "expected": "22",
    "require": {
      "re": /(?=[\s\S]*\bday1\s*=\s*10\b)(?=[\s\S]*\bday2\s*=\s*1\b)(?=[\s\S]*from\s+datetime\s+import\s+date\b)(?=[\s\S]*date\s*\(\s*2027\s*,\s*1\s*,\s*day1\s*\))(?=[\s\S]*date\s*\(\s*2027\s*,\s*2\s*,\s*day2\s*\))(?=[\s\S]*\.days\b)(?=[\s\S]*print\s*\()/,
      "message": "Set day1 and day2, make the two dates with date, read .days from their difference, and print it."
    },
    "hint": "Set day1 and day2, make a = date(2027, 1, day1) and b = date(2027, 2, day2), then print (b - a).days."
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "datetime: a time and a format",
    "ref": {
      "title": "datetime.datetime and strftime",
      "text": "datetime(year, month, day, hour, minute) makes a date and a time. strftime turns it into text in the pattern you pick.",
      "code": "from datetime import datetime\nsleeve = datetime(2026, 12, 15, 9, 30)\nprint(sleeve.strftime(\"%Y-%m-%d %H:%M\"))",
      "line": "Datetime(year, month, day, hour, minute) makes a date and a time"
    },
    "lesson": {
      "lead": "datetime adds hours and minutes to a day. strftime writes it the way you ask.",
      "steps": [
        "Import datetime from datetime.",
        "Give year, month, day, hour and minute.",
        "Call strftime with the pattern."
      ],
      "code": "from datetime import datetime\npouch = datetime(2026, 12, 15, 9, 30)\nprint(pouch.strftime(\"%Y-%m-%d %H:%M\"))\nprint(pouch.hour, pouch.minute)",
      "output": "2026-12-15 09:30\n9 30",
      "tip": "%Y is the year, %m the month, %d the day, %H the hour and %M the minute."
    },
    "task": "Set {{v:day}} = {{n:5}}, {{v:hour}} = {{n:16}}, and {{v:minute}} = {{n:7}}. Use a from import line to bring datetime in from datetime. Make datetime for 2027-4-{{v:day}} at hour {{v:hour}} and minute {{v:minute}}. Print it formatted with strftime using \"%H:%M\", then print its hour.",
    "expected": "16:07\n16",
    "require": {
      "re": /(?=[\s\S]*\bday\s*=\s*5\b)(?=[\s\S]*\bhour\s*=\s*16\b)(?=[\s\S]*\bminute\s*=\s*7\b)(?=[\s\S]*from\s+datetime\s+import\s+datetime\b)(?=[\s\S]*datetime\s*\(\s*2027\s*,\s*4\s*,\s*day\s*,\s*hour\s*,\s*minute\s*\))(?=[\s\S]*strftime\s*\(\s*["']%H:%M["']\s*\))(?=[\s\S]*\.hour\b)(?=[\s\S]*print\s*\()/,
      "message": "Set day, hour and minute, make datetime with them, format it with strftime(\"%H:%M\"), and print its hour."
    },
    "hint": "Set day, hour and minute, make t = datetime(2027, 4, day, hour, minute), then print(t.strftime(\"%H:%M\")) and print(t.hour)."
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "leap day and five days",
    "intro": "No new words. Pick your own dates and add your own days with timedelta.",
    "task": "Set {{v:year}} = {{n:2027}}, {{v:month}} = {{n:3}}, {{v:day}} = {{n:1}}, {{v:span}} = {{n:5}}, {{v:year2}} = {{n:2027}}, {{v:month2}} = {{n:3}}, and {{v:day2}} = {{n:20}}. Bring date and timedelta in from datetime. Make start = date({{v:year}}, {{v:month}}, {{v:day}}) and add {{v:span}} days with timedelta; print the new date after {{s:\"new date:\"}}. Then print the number of days between start and date({{v:year2}}, {{v:month2}}, {{v:day2}}) after {{s:\"days:\"}} using .days.",
    "expected": "new date: 2027-03-06\ndays: 19",
    "require": {
      "re": /(?=[\s\S]*\byear\s*=\s*2027\b)(?=[\s\S]*\bmonth\s*=\s*3\b)(?=[\s\S]*\bday\s*=\s*1\b)(?=[\s\S]*\bspan\s*=\s*5\b)(?=[\s\S]*\byear2\s*=\s*2027\b)(?=[\s\S]*\bmonth2\s*=\s*3\b)(?=[\s\S]*\bday2\s*=\s*20\b)(?=[\s\S]*from\s+datetime\s+import\s+date\s*,\s*timedelta\b)(?=[\s\S]*timedelta\s*\([^)]*\bspan\b)(?=[\s\S]*\.days\b)(?=[\s\S]*new date:)(?=[\s\S]*days:)(?=[\s\S]*print\s*\()/,
      "message": "Set the date values and span, import date and timedelta, add a timedelta, read .days, and print new date: and days:."
    },
    "hint": "Import date and timedelta, build start from year, month, day, add timedelta(days=span), then print the new date and (other - start).days."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "os: the parts of a path",
    "ref": {
      "title": "os.path.basename and splitext",
      "text": "basename(path) gives the file name at the end. splitext(path) splits it into a pair: the name without the extension, then the extension.",
      "code": "import os\npath = \"notes/day.txt\"\nprint(os.path.basename(path))\nprint(os.path.splitext(path))",
      "line": "Basename(path) gives the file name at the end"
    },
    "lesson": {
      "lead": "The os module works with the computer and its paths. Two path helpers read the end of a path.",
      "steps": [
        "Import os.",
        "basename gives the file name at the end.",
        "splitext cuts the name and the extension apart."
      ],
      "code": "import os\npath = os.path.join(\"notes\", \"day.txt\")\nprint(os.path.basename(path))\nprint(os.path.splitext(path))",
      "output": "day.txt\n('notes/day', '.txt')",
      "tip": "splitext gives a pair: a name and an extension. The extension keeps its dot."
    },
    "task": "Import {{v:os}}. Set {{v:folder}} to {{s:\"data\"}} and {{v:filename}} to {{s:\"report.csv\"}}. Build the path with {{fn:os.path.join}} from {{v:folder}} and {{v:filename}}. Print {{fn:os.path.basename}} of the path, then {{fn:os.path.splitext}}: {{out:report.csv\\n('data/report', '.csv')}}.",
    "expected": "report.csv\n('data/report', '.csv')",
    "require": {
      "re": /(?=[\s\S]*import\s+os\b)(?=[\s\S]*os\.path\.join\s*\(\s*folder\s*,\s*filename\s*\))(?=[\s\S]*os\.path\.basename\s*\()(?=[\s\S]*os\.path\.splitext\s*\()/,
      "message": "Use os.path.splitext(path)."
    },
    "hint": "path = os.path.join(\"data\", \"report.csv\"); print(os.path.basename(path)); print(os.path.splitext(path))."
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "os: check a path",
    "ref": {
      "title": "os.path.exists",
      "text": "exists(path) answers True when the file or folder is there. isdir(path) answers True only for a folder.",
      "code": "import os\nos.makedirs(\"mods/notes\", exist_ok=True)\nprint(os.path.isdir(\"mods/notes\"))",
      "line": "Exists(path) answers True when the file or folder is there"
    },
    "lesson": {
      "lead": "Before you read a file, you can ask os if it is there. Make folders first, then check paths.",
      "steps": [
        "Make the folder with os.makedirs.",
        "Write the file inside it.",
        "Check it with os.path.exists and os.path.isdir."
      ],
      "code": "import os\nos.makedirs(\"mods/notes\", exist_ok=True)\npath = os.path.join(\"mods\", \"notes\", \"day.txt\")\nwith open(path, \"w\") as shelf:\n    shelf.write(\"turnip\")\nprint(os.path.exists(path))\nprint(os.path.isdir(\"mods/notes\"))",
      "output": "True\nTrue",
      "tip": "exists() works for files and folders. isdir() is True only for a folder."
    },
    "task": "Import {{v:os}}. Set {{v:folder}} to {{s:\"work/logs\"}}, {{v:filename}} to {{s:\"app.txt\"}} and {{v:other}} to {{s:\"work/missing.txt\"}}. Make the folder and write {{s:\"ok\"}} to the file inside it. Print {{fn:os.path.exists}} for that file, then for {{v:other}}: {{out:true\\nfalse}}.",
    "expected": "true\nfalse",
    "require": {
      "re": /(?=[\s\S]*import\s+os\b)(?=[\s\S]*os\.makedirs\s*\()(?=[\s\S]*\bfolder\b)(?=[\s\S]*\bfilename\b)(?=[\s\S]*os\.path\.exists\s*\(\s*other\s*\))/,
      "message": "Check both paths with os.path.exists."
    },
    "hint": "os.makedirs(\"work/logs\", exist_ok=True), write the file, then print os.path.exists for both paths."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "pathlib: a path object",
    "ref": {
      "title": "pathlib.Path",
      "text": "from pathlib import Path gives Path. parent from the path.",
      "code": "from pathlib import Path\np = Path(\"notes\") / \"day.txt\"\nprint(p.name)\nprint(p.suffix)",
      "line": "From pathlib import Path gives Path"
    },
    "lesson": {
      "lead": "pathlib gives a path you can work with as a value. A slash joins its parts.",
      "steps": [
        "Import Path from pathlib.",
        "Join folder and file names with / inside Path(...).",
        "Read the parts with dots."
      ],
      "code": "from pathlib import Path\np = Path(\"notes\") / \"day.txt\"\nprint(p)\nprint(p.name)\nprint(p.stem)\nprint(p.suffix)\nprint(p.parent)",
      "output": "notes/day.txt\nday.txt\nday\n.txt\nnotes",
      "tip": "p.name keeps the extension. p.stem drops it. p.suffix is the extension alone."
    },
    "task": "Bring {{v:Path}} in from {{v:pathlib}}. Set {{v:folder}} to {{s:\"logs\"}} and {{v:filename}} to {{s:\"app.log\"}}. Use {{fn:Path}} on {{v:folder}} and join {{v:filename}} with the / operator to build {{v:gadget}}. Print {{v:gadget.name}}, {{v:gadget.stem}} and {{v:gadget.suffix}}: {{out:app.log\\napp\\n.log}}.",
    "expected": "app.log\napp\n.log",
    "require": {
      "re": /(?=[\s\S]*from\s+pathlib\s+import\s+Path\b)(?=[\s\S]*Path\s*\(\s*folder\s*\)\s*\/\s*filename\b)(?=[\s\S]*\.name\b)(?=[\s\S]*\.stem\b)(?=[\s\S]*\.suffix\b)/,
      "message": "Build the path with Path(\"logs\") / \"app.log\"."
    },
    "hint": "from pathlib import Path; gadget = Path(\"logs\") / \"app.log\"; print gadget.name, gadget.stem and gadget.suffix."
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "pathlib: write and read",
    "ref": {
      "title": "Path.write_text and read_text",
      "text": "write_text(text) writes text to the file at that path. read_text() reads it back.",
      "code": "from pathlib import Path\np = Path(\"mods\") / \"note.txt\"\np.parent.mkdir(exist_ok=True)\np.write_text(\"carrot\")\nprint(p.read_text())",
      "line": "Write_text(text) writes text to the file at that path"
    },
    "lesson": {
      "lead": "A Path can write and read its own file. One method for each job.",
      "steps": [
        "Build the path and make its folder.",
        "Call write_text to save text.",
        "Call read_text to get the text back."
      ],
      "code": "from pathlib import Path\np = Path(\"mods\") / \"note.txt\"\np.parent.mkdir(exist_ok=True)\np.write_text(\"carrot\")\nprint(p.read_text())",
      "output": "carrot",
      "tip": "write_text makes a new file or replaces the old text, like the mode \"w\"."
    },
    "task": "Bring {{v:Path}} in from {{v:pathlib}}. Set {{v:folder}} to {{s:\"data\"}}, {{v:filename}} to {{s:\"list.txt\"}} and {{v:word}} to {{s:\"pumpkin\"}}. Use {{fn:Path}} on {{v:folder}} and join {{v:filename}} with the / operator to build {{v:widget}}, then make its folder with {{v:widget.parent.mkdir}}. Write {{v:word}} with {{v:widget.write_text}}, then print {{v:widget.read_text}}: {{out:pumpkin}}.",
    "expected": "pumpkin",
    "require": {
      "re": /(?=[\s\S]*from\s+pathlib\s+import\s+Path\b)(?=[\s\S]*Path\s*\(\s*folder\s*\)\s*\/\s*filename\b)(?=[\s\S]*\.write_text\s*\(\s*word\s*\))(?=[\s\S]*\.read_text\s*\()/,
      "message": "Use Path(...) / ..., widget.write_text and widget.read_text."
    },
    "hint": "widget = Path(\"data\") / \"list.txt\"; widget.parent.mkdir(exist_ok=True); widget.write_text(\"pumpkin\"); print(widget.read_text())."
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "collections: count with Counter",
    "ref": {
      "title": "collections.Counter",
      "text": "from collections import Counter gives Counter. Counter takes a list and counts each item.",
      "code": "from collections import Counter\nlocker = Counter([\"parsnip\", \"shallot\", \"parsnip\"])\nprint(locker[\"parsnip\"])",
      "line": "From collections import Counter gives Counter"
    },
    "lesson": {
      "lead": "The collections module has tools for groups of values. Counter counts items for you.",
      "steps": [
        "Import Counter from collections.",
        "Give it a list.",
        "Read the count with square brackets."
      ],
      "code": "from collections import Counter\ntrunk = Counter([\"parsnip\", \"shallot\", \"parsnip\"])\nprint(trunk[\"parsnip\"])\nprint(trunk[\"bake\"])",
      "output": "2\n0",
      "tip": "Counter never raises KeyError for a missing item. The count is simply 0."
    },
    "task": "Bring {{v:Counter}} in from {{v:collections}}. Count the list {{s:\"parsnip\"}}, {{s:\"shallot\"}}, {{s:\"bake\"}}, {{s:\"parsnip\"}} with {{fn:Counter}} and save it in {{v:toolkit}}. Print the count for {{s:\"parsnip\"}}, then for {{s:\"soup\"}}: {{out:2\\n0}}.",
    "expected": "2\n0",
    "require": {
      "re": /Counter\s*\(/,
      "message": "Count the list with Counter(...)."
    },
    "hint": "toolkit = Counter([\"parsnip\", \"shallot\", \"bake\", \"parsnip\"]); print(toolkit[\"parsnip\"]); print(toolkit[\"soup\"])."
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "log path and report path",
    "intro": "No new words. Build your own paths with os.path and pathlib.",
    "task": "Import os and bring Path in from pathlib. Set {{v:folder}} = {{s:\"logs\"}}, {{v:year}} = {{s:\"2027\"}}, {{v:filename}} = {{s:\"run.log\"}}, {{v:base}} = {{s:\"docs\"}}, {{v:part1}} = {{s:\"notes\"}}, and {{v:part2}} = {{s:\"report.md\"}}. Build log with os.path.join(folder, year, filename). Print os.path.basename of log after {{s:\"file:\"}}, then os.path.splitext of log after {{s:\"parts:\"}}. Use Path(base) joined with part1 and part2 with the / operator to make doc. Print doc.stem after {{s:\"stem:\"}} then doc.suffix after {{s:\"suffix:\"}}.",
    "expected": "file: run.log\nparts: ('logs/2027/run', '.log')\nstem: report\nsuffix: .md",
    "require": {
      "re": /(?=[\s\S]*\bfolder\s*=\s*["']logs["'])(?=[\s\S]*\byear\s*=\s*["']2027["'])(?=[\s\S]*\bfilename\s*=\s*["']run\.log["'])(?=[\s\S]*\bbase\s*=\s*["']docs["'])(?=[\s\S]*\bpart1\s*=\s*["']notes["'])(?=[\s\S]*\bpart2\s*=\s*["']report\.md["'])(?=[\s\S]*os\.path\.join\s*\(\s*folder\s*,\s*year\s*,\s*filename\s*\))(?=[\s\S]*os\.path\.basename\s*\()(?=[\s\S]*os\.path\.splitext\s*\()(?=[\s\S]*Path\s*\(\s*base\s*\)\s*\/\s*part1\s*\/\s*part2)(?=[\s\S]*\.stem\b)(?=[\s\S]*\.suffix\b)(?=[\s\S]*file:)(?=[\s\S]*parts:)(?=[\s\S]*stem:)(?=[\s\S]*suffix:)(?=[\s\S]*print\s*\()/,
      "message": "Set the path names, use os.path.join, basename and splitext, and a Path made with the / operator, then print file:, parts:, stem: and suffix:."
    },
    "hint": "Use os.path.join, basename and splitext for log, then doc = Path(base) / part1 / part2 and print doc.stem and doc.suffix."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "collections: the top counts",
    "ref": {
      "title": "Counter.most_common",
      "text": "most_common(n) gives the n items with the biggest counts, biggest first. Each item is a pair: (value, count).",
      "code": "from collections import Counter\nc = Counter([\"celery\", \"pepper\", \"celery\"])\nprint(c.most_common(1))",
      "line": "Most_common(n) gives the n items with the biggest counts, biggest first"
    },
    "lesson": {
      "lead": "Counter can sort itself by count. most_common takes the biggest few.",
      "steps": [
        "Make a Counter from a list.",
        "Call most_common with how many you want.",
        "Read the list of (value, count) pairs."
      ],
      "code": "from collections import Counter\nc = Counter([\"celery\", \"pepper\", \"celery\"])\nprint(c.most_common(1))",
      "output": "[('celery', 2)]",
      "tip": "most_common(2) gives the top two pairs. With no number it gives all of them."
    },
    "task": "Bring {{v:Counter}} in from {{v:collections}}. Count the list {{s:\"crimson\"}}, {{s:\"indigo\"}}, {{s:\"crimson\"}}, {{s:\"crimson\"}}, {{s:\"indigo\"}} with {{fn:Counter}}, save it in {{v:toolbox}}, and print the top {{n:1}} from {{fn:c.most_common}}: {{out:[('crimson', 3)]}}.",
    "expected": "[('crimson', 3)]",
    "require": {
      "re": /most_common\s*\(/,
      "message": "Use toolbox.most_common(1)."
    },
    "hint": "toolbox = Counter([\"crimson\", \"indigo\", \"crimson\", \"crimson\", \"indigo\"]); print(toolbox.most_common(1))."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "collections: default zeros",
    "ref": {
      "title": "collections.defaultdict",
      "text": "defaultdict(int) is a dictionary that makes a missing key with the value 0. Then += works on a new key at once.",
      "code": "from collections import defaultdict\ndrawer = defaultdict(int)\ndrawer[\"a\"] = drawer[\"a\"] + 1\nprint(drawer[\"a\"])",
      "line": "Defaultdict(int) is a dictionary that makes a missing key with the value 0"
    },
    "lesson": {
      "lead": "Counting with a dictionary needs a default. defaultdict gives every missing key the same starting value.",
      "steps": [
        "Import defaultdict from collections.",
        "Give int as the default maker.",
        "Add to a key; a new key starts at 0."
      ],
      "code": "from collections import defaultdict\ncabinet = defaultdict(int)\ncabinet[\"squash\"] = cabinet[\"squash\"] + 1\nprint(cabinet[\"squash\"])\nprint(cabinet[\"tomato\"])",
      "output": "1\n0",
      "tip": "Reading a missing key also makes it, with 0. That is why the last line prints 0."
    },
    "task": "Bring {{v:defaultdict}} in from {{v:collections}}. Make {{v:crate}} with {{fn:defaultdict}} and {{v:int}}. Set {{v:key}} to {{s:\"veg\"}}, {{v:other}} to {{s:\"fruit\"}} and {{v:amount}} to {{n:3}}. Add {{v:amount}} to {{v:crate}} for the key {{v:key}}. Print the value for {{v:key}}, then for {{v:other}}: {{out:3\\n0}}.",
    "expected": "3\n0",
    "require": {
      "re": /(?=[\s\S]*from\s+collections\s+import\s+defaultdict\b)(?=[\s\S]*defaultdict\s*\(\s*int\s*\))(?=[\s\S]*crate\s*\[\s*key\s*\][\s\S]*\bamount\b)/,
      "message": "Make the dictionary with defaultdict(int)."
    },
    "hint": "crate = defaultdict(int); crate[\"veg\"] = crate[\"veg\"] + 3; print both keys."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "collections: named fields",
    "ref": {
      "title": "collections.namedtuple",
      "text": "namedtuple(\"Name\", [\"a\", \"b\"]) makes a small class with named fields. Make one with values, then read them with dots.",
      "code": "from collections import namedtuple\nPoint = namedtuple(\"Point\", [\"x\", \"y\"])\nratchet = Point(3, 4)\nprint(ratchet.x, ratchet.y)",
      "line": "Namedtuple(\"Name\", [\"a\", \"b\"]) makes a small class with named fields"
    },
    "lesson": {
      "lead": "A tuple is handy, but numbers like [1] are hard to read. namedtuple gives each field a name.",
      "steps": [
        "Import namedtuple from collections.",
        "Call it with the type name and the field names.",
        "Make a value and read its fields with dots."
      ],
      "code": "from collections import namedtuple\nPoint = namedtuple(\"Point\", [\"x\", \"y\"])\nspindle = Point(3, 4)\nprint(spindle.x, spindle.y)\nprint(spindle)",
      "output": "3 4\nPoint(x=3, y=4)",
      "tip": "A namedtuple value still prints like a tuple, with the field names shown."
    },
    "task": "Bring {{v:namedtuple}} in from {{v:collections}}. Set {{v:title}} to {{s:\"fennel\"}} and {{v:pages}} to {{n:12}}. Make {{v:Book}} with {{fn:namedtuple}} using the name {{s:\"Book\"}} and the fields {{s:\"title\"}} and {{s:\"pages\"}}. Create {{v:book}} as a {{v:Book}} holding {{v:title}} and {{v:pages}}. Print {{v:book.title}} and {{v:book.pages}}, then print {{v:book}}: {{out:fennel 12\\nbook(title='fennel', pages=12)}}.",
    "expected": "fennel 12\nbook(title='fennel', pages=12)",
    "require": {
      "re": /(?=[\s\S]*from\s+collections\s+import\s+namedtuple\b)(?=[\s\S]*namedtuple\s*\(\s*["']Book["'])(?=[\s\S]*Book\s*\(\s*title\s*,\s*pages\s*\))/,
      "message": "Make the type with namedtuple(\"Book\", [\"title\", \"pages\"])."
    },
    "hint": "Book = namedtuple(\"Book\", [\"title\", \"pages\"]); book = Book(\"fennel\", 12); print book.title, book.pages and book."
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "collections: both ends",
    "ref": {
      "title": "collections.deque",
      "text": "deque is a list that is quick at both ends. appendleft and popleft work at the front; append and pop work at the back.",
      "code": "from collections import deque\nq = deque([1, 2, 3])\nq.appendleft(0)\nprint(list(q))",
      "line": "Deque is a list that is quick at both ends"
    },
    "lesson": {
      "lead": "A deque is a row you can add to or take from at both ends.",
      "steps": [
        "Import deque from collections.",
        "Make one from a list.",
        "Use appendleft or popleft at the front."
      ],
      "code": "from collections import deque\nq = deque([2, 3])\nq.appendleft(1)\nq.append(4)\nprint(list(q))\nprint(q.popleft())",
      "output": "[1, 2, 3, 4]\n1",
      "tip": "Wrap it in list() to print it like a normal list."
    },
    "task": "Bring {{v:deque}} in from {{v:collections}}. Make {{v:spool}} with {{fn:deque}} holding {{n:2}} and {{n:4}}. Add {{n:1}} to the left with {{fn:q.appendleft}} and add {{n:5}} to the right with {{fn:q.append}}. Print the list from {{fn:list}} of {{v:spool}}, then print the left value with {{fn:q.popleft}}: {{out:[1, 2, 4, 5]\\n1}}.",
    "expected": "[1, 2, 4, 5]\n1",
    "require": {
      "re": /deque\s*\(/,
      "message": "Make the deque with deque([2, 4])."
    },
    "hint": "spool = deque([2, 4]); spool.appendleft(1); spool.append(5); print(list(spool)); print(spool.popleft())."
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "your own module file",
    "ref": {
      "title": "your own module",
      "text": "py file is a module. py.",
      "code": "with open(\"greet.py\", \"w\") as my_widget:\n    my_widget.write('name = \"kale\"\\n')\nimport greet\nprint(greet.name)",
      "line": "Py file is a module"
    },
    "lesson": {
      "lead": "You can make a module too. Write a .py file, then import it by its name.",
      "steps": [
        "Write the module file with the names it holds.",
        "Import the file name without .py.",
        "Read a name from it with a dot."
      ],
      "code": "with open(\"greet.py\", \"w\") as shaft:\n    shaft.write('name = \"kale\"\\n')\nimport greet\nprint(greet.name)",
      "output": "kale",
      "tip": "The import line leaves out .py: greet.py becomes import greet."
    },
    "task": "Set {{v:name}} = {{s:\"Ada\"}}. Write a module file called {{s:\"me.py\"}} with a line that sets its own name to {{v:name}}. Import it as me and print me.name.",
    "expected": "Ada",
    "require": {
      "re": /(?=[\s\S]*\bname\s*=\s*["']Ada["'])(?=[\s\S]*open\s*\([^)]*["']me\.py["'][^)]*["']w["'])(?=[\s\S]*\.write\s*\()(?=[\s\S]*import\s+me\b)(?=[\s\S]*\bme\.name\b)(?=[\s\S]*print\s*\()/,
      "message": "Set name, write me.py with a name line, import me and print me.name."
    },
    "hint": "Set name to \"Ada\", write name = \"Ada\" into me.py, then import me and print(me.name)."
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "tally module and top tray",
    "intro": "No new words. Write your own tally module, import it, and use Counter.",
    "task": "Set {{v:x}} = {{n:7}} and {{v:trays}} = [{{s:\"pea\"}}, {{s:\"corn\"}}, {{s:\"pea\"}}, {{s:\"beet\"}}]. Write {{s:\"tally.py\"}} with a function named double that takes x and returns x multiplied by 2, and set its trays to {{v:trays}}. Import tally and bring Counter in from collections. Print tally.double({{v:x}}) after {{s:\"double:\"}}, the top 1 from Counter(tally.trays) after {{s:\"top:\"}}, and entry 1 of tally.trays after {{s:\"second:\"}}.",
    "expected": "double: 14\ntop: [('pea', 2)]\nsecond: corn",
    "require": {
      "re": /(?=[\s\S]*\bx\s*=\s*7\b)(?=[\s\S]*\btrays\s*=\s*\[)(?=[\s\S]*def\s+double\s*\()(?=[\s\S]*import\s+tally\b)(?=[\s\S]*Counter\s*\()(?=[\s\S]*most_common\s*\()(?=[\s\S]*tally\.double\s*\(\s*x\s*\))(?=[\s\S]*double:)(?=[\s\S]*top:)(?=[\s\S]*second:)(?=[\s\S]*print\s*\()/,
      "message": "Set x and trays, write tally.py with double and trays, import tally and Counter, and print double:, top: and second:."
    },
    "hint": "Write tally.py with double and trays, import tally and Counter, then print tally.double(x), Counter(tally.trays).most_common(1) and tally.trays[1]."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "a function in your module",
    "ref": {
      "title": "a function in your module",
      "text": "A module can hold functions. function().",
      "code": "with open(\"tools.py\", \"w\") as f:\n    f.write(\"def double(n):\\n\")\n    f.write(\"    return n * 2\\n\")\nimport tools\nprint(tools.double(7))",
      "line": "A module can hold functions"
    },
    "lesson": {
      "lead": "A function in a module works like any function. You call it with the module name and a dot.",
      "steps": [
        "Write the def lines into the module file.",
        "Import the module.",
        "Call its function with the module name and a dot."
      ],
      "code": "with open(\"tools.py\", \"w\") as f:\n    f.write(\"def double(n):\\n\")\n    f.write(\"    return n * 2\\n\")\nimport tools\nprint(tools.double(7))",
      "output": "14",
      "tip": "Write each line of the function with its own f.write, and keep the indent inside the string."
    },
    "task": "Write {{s:\"maths.py\"}} holding a function named {{fn:triple}} that takes {{v:reel}} and returns {{v:reel}} multiplied by {{n:3}}. Import it as {{v:maths}} and print {{fn:maths.triple}} on {{n:8}}: {{out:24}}.",
    "expected": "24",
    "require": {
      "re": /import\s+maths\b/,
      "message": "Import the file as import maths."
    },
    "hint": "Write def triple(reel): and return reel * 3 into maths.py, then import maths and print(maths.triple(8))."
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "from your module import",
    "ref": {
      "title": "from your module import",
      "text": "from module import name works for your own files too. It brings one function in with no dot.",
      "code": "with open(\"fees.py\", \"w\") as my_packet:\n    my_packet.write(\"def add_fee(price):\\n\")\n    my_packet.write(\"    return price + 2\\n\")\nfrom fees import add_fee\nprint(add_fee(10))",
      "line": "From module import name works for your own files too"
    },
    "lesson": {
      "lead": "Your own module works with from import as well. Name the one function you need.",
      "steps": [
        "Write the function into the module file.",
        "Use from and the module name.",
        "Write import and the function name."
      ],
      "code": "with open(\"fees.py\", \"w\") as my_reel:\n    my_reel.write(\"def add_fee(price):\\n\")\n    my_reel.write(\"    return price + 2\\n\")\nfrom fees import add_fee\nprint(add_fee(10))",
      "output": "12",
      "tip": "Now the call is add_fee(10), with no module name and dot."
    },
    "task": "Write {{s:\"tax.py\"}} with a function named {{fn:with_tax}} that takes {{v:price}} and returns {{v:price}} plus {{n:5}}. Use a from import line to bring {{v:with_tax}} in, then print {{fn:with_tax}} on {{n:20}}: {{out:25}}.",
    "expected": "25",
    "require": {
      "re": /from\s+tax\s+import\s+with_tax/,
      "message": "Use from tax import with_tax."
    },
    "hint": "Write the two function lines into tax.py, then from tax import with_tax and print(with_tax(20))."
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "the main file's name",
    "ref": {
      "title": "__name__ and the main guard",
      "text": "Every file has a built-in name, __name__. The file you run directly has the name \"__main__\".",
      "code": "print(__name__)\nif __name__ == \"__main__\":\n    print(\"run directly\")",
      "line": "Every file has a built-in name, __name__"
    },
    "lesson": {
      "lead": "Python gives each file a name. The file you run has the name __main__, and a guard can check it.",
      "steps": [
        "Print __name__ to see the name of the file you run.",
        "Test __name__ == \"__main__\".",
        "Put the code that should run now under the guard."
      ],
      "code": "print(__name__)\nif __name__ == \"__main__\":\n    print(\"run directly\")",
      "output": "__main__\nrun directly",
      "tip": "The double underscores are part of the name. Write them twice on each side."
    },
    "task": "Set {{v:label}} = {{s:\"started\"}}. Print __name__. Then use a main guard so the program also prints {{v:label}}.",
    "expected": "__main__\nstarted",
    "require": {
      "re": /(?=[\s\S]*\blabel\s*=\s*["']started["'])(?=[\s\S]*print\s*\(\s*__name__\s*\))(?=[\s\S]*__name__\s*==\s*["']__main__["'])(?=[\s\S]*print\s*\([^)]*\blabel\b[^)]*\))/,
      "message": "Set label, print(__name__), and print label under the main guard."
    },
    "hint": "Set label, print(__name__), then if __name__ == \"__main__\": print(label)."
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "a package is a folder",
    "ref": {
      "title": "a package is a folder",
      "text": "A package is a folder of modules. py in the folder.",
      "code": "import os\nos.makedirs(\"pack\", exist_ok=True)\nopen(\"pack/__init__.py\", \"w\").close()\nwith open(\"pack/words.py\", \"w\") as my_sleeve:\n    my_sleeve.write('name = \"chard\"\\n')\nimport pack.words\nprint(pack.words.name)",
      "line": "A package is a folder of modules"
    },
    "lesson": {
      "lead": "A package is simply a folder that holds modules. The file __init__.py tells Python the folder is a package.",
      "steps": [
        "Make a folder for the package.",
        "Put an empty __init__.py inside it.",
        "Import a module with the folder name and a dot."
      ],
      "code": "import os\nos.makedirs(\"pack\", exist_ok=True)\nwith open(\"pack/__init__.py\", \"w\") as my_carton:\n    my_carton.write(\"\")\nwith open(\"pack/words.py\", \"w\") as my_carton:\n    my_carton.write('def hello(name):\\n')\n    my_carton.write('    return \"hello \" + name\\n')\nimport pack.words\nprint(pack.words.hello(\"chard\"))",
      "output": "hello chard",
      "tip": "The dot path reads from outside to inside: pack is the folder, words is the file."
    },
    "task": "Set {{v:number}} to {{n:3}}. Make the package folder {{s:\"bag\"}} with an empty {{s:\"bag/__init__.py\"}} and a file {{s:\"bag/items.py\"}} holding a function named {{fn:total}} that returns {{v:number}}. Import {{v:bag.items}} and print the result of {{fn:bag.items.total}}: {{out:3}}.",
    "expected": "3",
    "require": {
      "re": /(?=[\s\S]*import\s+bag\.items\b)(?=[\s\S]*\bnumber\b)/,
      "message": "Import the module with import bag.items."
    },
    "hint": "Make bag and bag/__init__.py, write def total(): return 3 into bag/items.py, then import bag.items and print(bag.items.total())."
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "parcel package and one label",
    "intro": "No new words. Build your own parcel package and print your own zone.",
    "task": "Set {{v:text}} = {{s:\"box\"}}, {{v:zones}} = [{{s:\"north\"}}, {{s:\"south\"}}, {{s:\"east\"}}], and {{v:value}} = {{n:2.3}}. Make the package {{s:\"parcel\"}} with an empty {{s:\"parcel/__init__.py\"}} and {{s:\"parcel/label.py\"}} holding a function named stamp that takes text and returns text plus {{s:\"!\"}}, and a list zones set to {{v:zones}}. Import parcel.label and math, then print parcel.label.stamp({{v:text}}) after {{s:\"label:\"}}, the ceiling of {{v:value}} with math.ceil after {{s:\"ceil:\"}}, and entry 1 of zones after {{s:\"zone:\"}}.",
    "expected": "label: box!\nceil: 3\nzone: south",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["']box["'])(?=[\s\S]*\bzones\s*=\s*\[)(?=[\s\S]*\bvalue\s*=\s*2\.3\b)(?=[\s\S]*def\s+stamp\s*\()(?=[\s\S]*import\s+parcel\.label\b)(?=[\s\S]*math\.ceil\s*\(\s*value\s*\))(?=[\s\S]*zones\s*\[\s*1\s*\])(?=[\s\S]*label:)(?=[\s\S]*ceil:)(?=[\s\S]*zone:)(?=[\s\S]*print\s*\()/,
      "message": "Set text, zones and value, write parcel/label.py with stamp and zones, import parcel.label and math, and print label:, ceil: and zone:."
    },
    "hint": "Make parcel with __init__.py and label.py defining stamp and zones, import parcel.label and math, then print stamp(text), math.ceil(value) and zones[1]."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "the name of an imported module",
    "ref": {
      "title": "a module's __name__",
      "text": "When a file is imported, its __name__ is its module name, not \"__main__\". So a main guard inside a module does not run on import.",
      "code": "# hello.py\nif __name__ == \"__main__\":\n    print(\"run directly\")\n\n# main.py\nimport hello\nprint(hello.__name__)",
      "line": "When a file is imported, its __name__ is its module name, not \"__main__\""
    },
    "lesson": {
      "lead": "An imported file is not the main file. Its __name__ is its own module name, so its main guard stays quiet.",
      "steps": [
        "Write a module with a main guard.",
        "Import it from the main file.",
        "Print its __name__: the guard did not run."
      ],
      "code": "with open(\"hello.py\", \"w\") as my_holder:\n    my_holder.write('if __name__ == \"__main__\":\\n')\n    my_holder.write('    print(\"run directly\")\\n')\nimport hello\nprint(hello.__name__)",
      "output": "hello",
      "tip": "The guard did not print run directly, because hello was imported, not run."
    },
    "task": "Set {{v:label}} = {{s:\"module\"}}. Write {{s:\"home.py\"}} with a main guard that prints {{s:\"run directly\"}}. Import home and print {{v:label}} followed by home.__name__.",
    "expected": "module home",
    "require": {
      "re": /(?=[\s\S]*\blabel\s*=\s*["']module["'])(?=[\s\S]*__name__\s*==\s*["']__main__["'])(?=[\s\S]*import\s+home\b)(?=[\s\S]*\bhome\.__name__\b)(?=[\s\S]*print\s*\()/,
      "message": "Set label, write home.py with the main guard, import home, and print label with home.__name__."
    },
    "hint": "Set label, write home.py with the guard, import home, then print(label, home.__name__)."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "from a package import",
    "ref": {
      "title": "from a package import",
      "text": "module import name takes one name out of a module inside a package. Then call it with no dot path.",
      "code": "from pack.words import hello\nprint(hello(\"leek\"))",
      "line": "Module import name takes one name out of a module inside a package"
    },
    "lesson": {
      "lead": "You can reach straight into a package module and take one name. Use the full dot path after from.",
      "steps": [
        "Make the package folder and its module.",
        "Write from, the folder, a dot and the module.",
        "Name the one thing you want."
      ],
      "code": "import os\nos.makedirs(\"lib\", exist_ok=True)\nwith open(\"lib/__init__.py\", \"w\") as my_tray:\n    my_tray.write(\"\")\nwith open(\"lib/tools.py\", \"w\") as my_tray:\n    my_tray.write(\"def shout(s):\\n    return s.upper()\\n\")\nfrom lib.tools import shout\nprint(shout(\"leek\"))",
      "output": "Leek",
      "tip": "The path in from lib.tools has a dot between the folder and the module, never a slash."
    },
    "task": "Make the package {{s:\"pkg\"}} with an empty {{s:\"pkg/__init__.py\"}} and {{s:\"pkg/num.py\"}} holding a function named {{fn:triple}} that takes {{v:bundle}} and returns {{v:bundle}} multiplied by {{n:3}}. Use a from import line to bring {{v:triple}} in and print {{fn:triple}} on {{n:5}}: {{out:15}}.",
    "expected": "15",
    "require": {
      "re": /from\s+pkg\.num\s+import\s+triple/,
      "message": "Use from pkg.num import triple."
    },
    "hint": "Make pkg and pkg/__init__.py, write the def into pkg/num.py, then from pkg.num import triple and print(triple(5))."
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "pip installs a package",
    "ref": {
      "title": "pip install",
      "text": "pip install NAME gets a package from the internet and adds it to Python. Run it once in a terminal.",
      "code": "# in a terminal, once:\n# pip install cowsay\n\n# then in your file:\n# import cowsay",
      "line": "Pip install NAME gets a package from the internet and adds it to Python"
    },
    "lesson": {
      "lead": "A package from other people is installed once with pip. After that, you import it like a module you already have.",
      "steps": [
        "Open a terminal, outside your file.",
        "Run pip install and the package name.",
        "In your file, write import and the package name."
      ],
      "code": "name = \"requests\"\nprint(\"pip install\", name)\nprint(\"import\", name)",
      "output": "pip install requests\nimport requests",
      "tip": "This app has no terminal and does not run pip, so here you only print the two lines. On a computer, the install runs once."
    },
    "task": "Set {{v:package}} = {{s:\"requests\"}}. Print the two lines that show how to install and import the package {{v:package}}: the pip install line, then the import line.",
    "expected": "pip install requests\nimport requests",
    "require": {
      "re": /(?=[\s\S]*\bpackage\s*=\s*["']requests["'])(?=[\s\S]*print\s*\([^)\n]*pip install[^)\n]*\bpackage\b)(?=[\s\S]*print\s*\([^)\n]*import[^)\n]*\bpackage\b)/,
      "message": "Set package, then print the pip install line and the import line with package in both."
    },
    "hint": "Set package to \"requests\", then print(\"pip install\", package) and print(\"import\", package)."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "reading the docs",
    "ref": {
      "title": "reading the docs",
      "text": "Every function has a short help text. __doc__ after its name to read it.",
      "code": "import math\nprint(math.sqrt.__doc__)\nprint(\"docs.python.org/3/library/math.html\")",
      "line": "Every function has a short help text"
    },
    "lesson": {
      "lead": "When you forget what a function does, ask it. Python keeps a short help line inside each one.",
      "steps": [
        "Import the module.",
        "Put .__doc__ after the function name.",
        "Read the full docs at docs.python.org for examples."
      ],
      "code": "import math\nprint(math.sqrt.__doc__)\nprint(\"docs.python.org/3/library/math.html\")",
      "output": "Return the square root of x.\ndocs.python.org/3/library/math.html",
      "tip": "The docs page for a module follows a simple address: docs.python.org/3/library/ and the module name with .html."
    },
    "task": "Set {{v:link}} to {{s:\"docs.python.org/3/library/math.html\"}}. Import {{v:math}}. Print the docs for {{fn:math.pow}} from {{v:math.pow.__doc__}}, then print the address {{v:link}}: {{out:return x**y (x to the power of y).\\ndocs.python.org/3/library/math.html}}.",
    "expected": "return x**y (x to the power of y).\ndocs.python.org/3/library/math.html",
    "require": {
      "re": /(?=[\s\S]*import\s+math\b)(?=[\s\S]*math\.pow\.__doc__)(?=[\s\S]*print\s*\(\s*link\s*\))/,
      "message": "Put .__doc__ after math.pow."
    },
    "hint": "print(math.pow.__doc__) then print(\"docs.python.org/3/library/math.html\")."
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "voice module full check",
    "intro": "One modules task. Your own voice module, words and Counter.",
    "task": "Set {{v:word}} = {{s:\"hi\"}}, {{v:tools}} = [{{s:\"pen\"}}, {{s:\"cup\"}}], {{v:value}} = {{n:2.7}}, and {{v:words}} = [{{s:\"pea\"}}, {{s:\"corn\"}}, {{s:\"pea\"}}]. Write {{s:\"voice.py\"}} with a function named shout that takes word and returns it in capitals, set tools to {{v:tools}}, and add a main guard that prints {{s:\"direct run\"}} when run directly. Import voice, import math, and bring Counter in from collections. Print voice.shout({{v:word}}) after {{s:\"shout:\"}}, math.floor({{v:value}}) after {{s:\"floor:\"}}, the top 1 from Counter({{v:words}}) after {{s:\"top:\"}}, and voice.__name__ after {{s:\"module:\"}}.",
    "expected": "shout: HI\nfloor: 2\ntop: [('pea', 2)]\nmodule: voice",
    "require": {
      "re": /(?=[\s\S]*\bword\s*=\s*["']hi["'])(?=[\s\S]*\btools\s*=\s*\[)(?=[\s\S]*\bvalue\s*=\s*2\.7\b)(?=[\s\S]*\bwords\s*=\s*\[)(?=[\s\S]*def\s+shout\s*\()(?=[\s\S]*__name__\s*==\s*["']__main__["'])(?=[\s\S]*import\s+voice\b)(?=[\s\S]*import\s+math\b)(?=[\s\S]*import\s+Counter\b|from\s+collections\s+import\s+Counter\b)(?=[\s\S]*voice\.shout\s*\(\s*word\s*\))(?=[\s\S]*Counter\s*\(\s*words\s*\))(?=[\s\S]*math\.floor\s*\(\s*value\s*\))(?=[\s\S]*voice\.__name__)(?=[\s\S]*shout:)(?=[\s\S]*floor:)(?=[\s\S]*top:)(?=[\s\S]*module:)(?=[\s\S]*print\s*\()/,
      "message": "Set word, tools, value and words, write voice.py with shout, tools and a main guard, import voice, math and Counter, and print shout:, floor:, top: and module:."
    },
    "hint": "Write voice.py with shout, tools and the main guard, import voice, math and Counter, then print shout:, floor:, top: and module:."
  }
];
