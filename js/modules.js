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
    "task": "Import at least three modules from the standard library ({{v:math}}, {{v:random}}, {{v:datetime}}, {{v:os}}, {{v:pathlib}}, {{v:collections}}). Print one short line that names the modules you picked.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*(?:import\s+(?:math|random|datetime|os|pathlib|collections)\b[\s\S]*){3})(?=[\s\S]*print\s*\()/,
      "message": "Import at least three standard library modules, then print a line about them."
    },
    "hint": "Write three import lines, such as import math and import random, then print(\"my shelf has math and random\").",
    "intro": "A module is a toolbox of ready names. Python ships with many of them.",
    "open": true
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "roots, floors and aliases",
    "intro": "No new words. Your own numbers with math aliases for root, floor and ceil.",
    "task": "Import {{v:math}} as {{v:m}} and bring {{v:sqrt}} in from {{v:math}} as {{v:root}}. Pick your own positive whole number and print its square root with {{fn:root}} after {{s:\"root:\"}}. Pick your own decimal number and print its floor with {{fn:m.floor}} after {{s:\"floor:\"}} and its ceiling with {{fn:m.ceil}} after {{s:\"ceil:\"}}. Pick your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+math\s+as\s+m\b)(?=[\s\S]*from\s+math\s+import\s+sqrt\s+as\s+root\b)(?=[\s\S]*m\.floor\s*\()(?=[\s\S]*m\.ceil\s*\()/,
      "message": "Use import math as m, from math import sqrt as root, then m.floor and m.ceil."
    },
    "open": true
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
    "task": "Import {{v:random}} as {{v:rng}} and {{v:math}} as {{v:calc}}. Pick your own seed and set it with {{fn:rng.seed}}. Print a whole number from {{n:2}} to {{n:9}} with {{fn:rng.randint}} after {{s:\"roll:\"}}, pick a grain from a list of at least three grain words of your choice with {{fn:rng.choice}} after {{s:\"grain:\"}}, then print the floor of your own decimal number with {{fn:calc.floor}} after {{s:\"floor:\"}}. Pick your own seed, grains and decimal.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+random\s+as\s+rng\b)(?=[\s\S]*import\s+math\s+as\s+calc\b)(?=[\s\S]*rng\.seed\s*\()(?=[\s\S]*rng\.randint\s*\()(?=[\s\S]*rng\.choice\s*\()(?=[\s\S]*calc\.floor\s*\()/,
      "message": "Use both aliases, rng.seed, rng.randint, rng.choice and calc.floor."
    },
    "open": true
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
    "task": "Import {{v:date}} from {{v:datetime}}. Use {{fn:date}} to make {{n:2027}}-{{n:1}}-{{n:10}} and {{n:2027}}-{{n:2}}-{{n:1}}, then print the number of days between them: {{out:22}}.",
    "expected": "22",
    "require": {
      "re": /(?=[\s\S]*from\s+datetime\s+import\s+date\b)(?=[\s\S]*date\s*\(\s*2027\s*,\s*1\s*,\s*10\s*\))(?=[\s\S]*date\s*\(\s*2027\s*,\s*2\s*,\s*1\s*\))(?=[\s\S]*\.days\b)(?=[\s\S]*-[^=\n]*)/,
      "message": "Read .days from the timedelta."
    },
    "hint": "Subtract the earlier date from the later date, then print the result.days."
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
    "task": "Use a from import line to bring {{v:datetime}} in from {{v:datetime}}. Make {{fn:datetime}} for {{n:2027}}-{{n:4}}-{{n:5}} at hour {{n:16}} and minute {{n:7}}. Print it formatted with {{fn:strftime}} using {{s:\"%H:%M\"}}, then print its {{v:hour}}: {{out:16:07\\n16}}.",
    "expected": "16:07\n16",
    "require": {
      "re": /(?=[\s\S]*from\s+datetime\s+import\s+datetime\b)(?=[\s\S]*datetime\s*\(\s*2027\s*,\s*4\s*,\s*5\s*,\s*16\s*,\s*7\s*\))(?=[\s\S]*strftime\s*\(\s*["']%H:%M["']\s*\))(?=[\s\S]*\.hour\b)/,
      "message": "Format the time with strftime(\"%H:%M\")."
    },
    "hint": "Make t = datetime(2027, 4, 5, 16, 7), then print(t.strftime(\"%H:%M\")) and print(t.hour)."
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "leap day and five days",
    "intro": "No new words. Pick your own dates and add your own days with timedelta.",
    "task": "Bring {{v:date}} and {{v:timedelta}} in from {{v:datetime}}. Pick your own start date and a whole number of days. Add the days with {{fn:timedelta}} and print the new date after {{s:\"new date:\"}}. Then pick two dates of your own and print the number of days between them after {{s:\"days:\"}} using {{s:\".days\"}}. Pick your own dates.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*from\s+datetime\s+import\s+date\s*,\s*timedelta\b)(?=[\s\S]*timedelta\s*\()(?=[\s\S]*\.days\b)/,
      "message": "Import date and timedelta, add a timedelta, and read .days for the gap."
    },
    "open": true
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
    "task": "Import {{v:os}} and bring {{v:Path}} in from {{v:pathlib}}. Build {{v:log}} with {{fn:os.path.join}} from a folder, a year and a file name of your choice. Print {{fn:os.path.basename}} of {{v:log}} after {{s:\"file:\"}}, then {{fn:os.path.splitext}} of {{v:log}} after {{s:\"parts:\"}}. Use {{fn:Path}} on a folder of your choice, joined with two more names with the / operator, to make {{v:doc}}. Print {{v:doc.stem}} after {{s:\"stem:\"}} then {{v:doc.suffix}} after {{s:\"suffix:\"}}. Pick your own path names.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*os\.path\.join\s*\()(?=[\s\S]*os\.path\.basename\s*\()(?=[\s\S]*os\.path\.splitext\s*\()(?=[\s\S]*Path\s*\()(?=[\s\S]*\.stem\b)(?=[\s\S]*\.suffix\b)/,
      "message": "Use os.path.join, basename and splitext, and a Path made with the / operator."
    },
    "open": true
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
    "task": "Write a module file called {{s:\"me.py\"}} with a line that sets {{v:name}} to your own name. Import it as {{v:me}} and print {{fn:me.name}}. Any real name is accepted.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+me\b)(?=[\s\S]*name\s*=)(?=[\s\S]*print\s*\()/,
      "message": "Write me.py with a name line, then import me and print me.name."
    },
    "hint": "Use with open(\"me.py\", \"w\") as f: f.write('name = \"Ada\"\\n'), then import me and print(me.name).",
    "open": true
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "tally module and top tray",
    "intro": "No new words. Write your own tally module, import it, and use Counter.",
    "task": "Write {{s:\"tally.py\"}} with a function named {{fn:double}} that takes {{v:x}} and returns {{v:x}} multiplied by {{n:2}}, and a list {{v:trays}} holding at least three words of your choice with one word repeated. Import {{v:tally}} and bring {{v:Counter}} in from {{v:collections}}. Pick your own number and print {{fn:tally.double}} of it after {{s:\"double:\"}}, the top {{n:1}} from a {{fn:Counter}} of {{v:tally.trays}} after {{s:\"top:\"}}, and entry {{n:1}} of {{v:tally.trays}} after {{s:\"second:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+double\s*\()(?=[\s\S]*import\s+tally\b)(?=[\s\S]*Counter\s*\()(?=[\s\S]*most_common\s*\()/,
      "message": "Write tally.py with double and trays, import tally, and use Counter(...).most_common(1)."
    },
    "open": true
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
    "task": "Print {{v:__name__}}. Then use a main guard so the program also prints {{s:\"started\"}}: {{out:__main__\\nstarted}}.",
    "expected": "__main__\nstarted",
    "require": {
      "re": /(?=[\s\S]*print\s*\(\s*__name__\s*\))(?=[\s\S]*__name__\s*==\s*["']__main__["'])(?=[\s\S]*print\s*\(\s*["']started["']\s*\))/,
      "message": "Write the guard with __name__ == \"__main__\"."
    },
    "hint": "print(__name__), then if __name__ == \"__main__\": with an indented print(\"started\")."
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
    "task": "Make the package {{s:\"parcel\"}} with an empty {{s:\"parcel/__init__.py\"}} and {{s:\"parcel/label.py\"}} holding a function named {{fn:stamp}} that takes {{v:text}} and returns {{v:text}} plus {{s:\"!\"}}, and a list {{v:zones}} with at least two words of your choice. Import {{v:parcel.label}} and {{v:math}}, then pick your own word and decimal and print {{fn:parcel.label.stamp}} on your word after {{s:\"label:\"}}, the ceiling of your decimal with {{fn:math.ceil}} after {{s:\"ceil:\"}}, and entry {{n:1}} of {{v:zones}} after {{s:\"zone:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+stamp\s*\()(?=[\s\S]*import\s+parcel\.label\b)(?=[\s\S]*math\.ceil\s*\()(?=[\s\S]*zones\s*\[\s*1\s*\])/,
      "message": "Write parcel/label.py with stamp and zones, then import parcel.label and use math.ceil and zones[1]."
    },
    "open": true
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
    "task": "Write {{s:\"home.py\"}} with a main guard that prints {{s:\"run directly\"}}. Import {{v:home}} and print {{v:home.__name__}}: {{out:home}}.",
    "expected": "home",
    "require": {
      "re": /(?=[\s\S]*import\s+home\b)(?=[\s\S]*__name__\s*==\s*["']__main__["'])(?=[\s\S]*print\s*\(\s*home\.__name__\s*\))/,
      "message": "Write the main guard and import the file with import home."
    },
    "hint": "Write the guard lines with f.write, then import home and print(home.__name__)."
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
    "task": "Print the two lines that show how to install and import the package {{s:\"requests\"}}: {{out:pip install requests\\nimport requests}}.",
    "expected": "pip install requests\nimport requests",
    "require": {
      "re": /import\s+requests/,
      "message": "Print the line import requests."
    },
    "hint": "print(\"pip install requests\") then print(\"import requests\")."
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
    "task": "Write {{s:\"voice.py\"}} with a function named {{fn:shout}} that takes {{v:word}} and returns it in capitals, a list {{v:tools}} holding at least two words of your choice, and a main guard that prints {{s:\"direct run\"}} when run directly. Import {{v:voice}}, import {{v:math}}, and bring {{v:Counter}} in from {{v:collections}}. Pick your own words and decimal. Print {{fn:voice.shout}} on your word after {{s:\"shout:\"}}, the floor of your decimal with {{fn:math.floor}} after {{s:\"floor:\"}}, the top {{n:1}} from a {{fn:Counter}} of a list of your own words after {{s:\"top:\"}}, and {{fn:voice.__name__}} after {{s:\"module:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+shout\s*\()(?=[\s\S]*__name__\s*==\s*\\?["']__main__\\?["'])(?=[\s\S]*import\s+voice\b)(?=[\s\S]*voice\.shout\s*\()(?=[\s\S]*Counter\s*\()(?=[\s\S]*math\.floor\s*\()/,
      "message": "Write voice.py with shout, tools and a main guard; import voice, then use Counter and math.floor."
    },
    "open": true
  }
];
