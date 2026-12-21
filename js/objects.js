export const OBJECTS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a plan for a thing",
    "ref": {
      "title": "a class",
      "text": "A class is a plan for a thing. Write class, a name with a capital letter, then a colon.",
      "code": "class Turnip:\n    pass",
      "line": "A class is a plan for a thing"
    },
    "lesson": {
      "lead": "A class is a plan. It groups its own code in one place. Making the plan does not make a thing.",
      "steps": [
        "Write class, then a name with a capital letter, then a colon.",
        "Indent the body by 4 spaces.",
        "pass means the body is empty for now."
      ],
      "code": "class Turnip:\n    pass\n\n\nclass Basket:\n    pass\n\n\nprint(\"two plans ready\")",
      "output": "two plans ready",
      "tip": "The name of a class starts with a capital letter. It is a habit python people share."
    },
    "task": "Make an empty class called {{v:Jar}} with {{fn:pass}}. Set {{v:message}} = {{s:\"jar plan\"}} and print {{v:message}}.",
    "expected": "jar plan",
    "require": {
      "re": /(?=[\s\S]*class\s+Jar\s*:\s*\n\s*pass)(?=[\s\S]*\bmessage\s*=\s*["']jar plan["'])(?=[\s\S]*print\s*\(\s*message\s*\))/,
      "message": "Write class Jar: with an indented pass, set message, then print(message)."
    },
    "hint": "Write class Jar: then an indented pass. Set message to \"jar plan\" and print(message)."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "one thing from the plan",
    "ref": {
      "title": "objects",
      "text": "An object is one thing made from a class. Write the class name and brackets: Leek().",
      "code": "class Leek:\n    pass\n\none = Leek()",
      "line": "An object is one thing made from a class"
    },
    "lesson": {
      "lead": "Calling a class makes an object. The class is the plan. The object is the thing.",
      "steps": [
        "Write the class name and empty brackets.",
        "Save the object in a variable.",
        "type() shows which class made it."
      ],
      "code": "class Leek:\n    pass\n\n\none = Leek()\ntwo = Leek()\nprint(type(one))\nprint(\"two objects\")",
      "output": "<class '__main__.Leek'>\ntwo objects",
      "tip": "You can make many objects from one class. Each call gives a new one."
    },
    "task": "Make a class {{v:Basket}} with {{fn:pass}}. Make one object in a variable called {{v:kettle}} and print {{fn:type}} of it.",
    "expected": "<class '__main__.basket'>",
    "require": {
      "re": /(?=[\s\S]*class\s+Basket\s*:\s*\n\s*pass)(?=[\s\S]*\bkettle\s*=\s*Basket\s*\(\s*\))(?=[\s\S]*type\s*\(\s*kettle\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Make class Basket with pass, set kettle = Basket(), and print type(kettle)."
    },
    "hint": "Write class Basket: with pass, set kettle = Basket(), then print(type(kettle))."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "a job for the object",
    "ref": {
      "title": "methods and self",
      "text": "A method is a function inside a class. It takes self first.",
      "code": "class Beet:\n    def hello(self):\n        print(\"hi\")\n\none = Beet()\none.hello()",
      "line": "A method is a function inside a class"
    },
    "lesson": {
      "lead": "A method is a job that belongs to the object. You write it like a function inside the class, and self comes first.",
      "steps": [
        "Write def and the method name inside the class.",
        "Put self first in the brackets.",
        "Call it on an object: one.hello()"
      ],
      "code": "class Beet:\n    def hello(self):\n        print(\"hi beet\")\n\n    def bye(self):\n        print(\"bye beet\")\n\n\none = Beet()\none.hello()\none.bye()",
      "output": "hi beet\nbye beet",
      "tip": "self means this object. Python fills it in for you when you call the method."
    },
    "task": "Make a class {{v:Door}} with a method {{fn:open}} that takes {{v:self}} and prints {{out:door opens}}. Make one object and call {{fn:open}} on it.",
    "expected": "door opens",
    "require": {
      "re": /def\s+open\s*\(\s*self\s*\)/,
      "message": "Write def open(self): inside the class."
    },
    "hint": "Inside Door write def open(self): with print(\"door opens\"). Create one = Door() and call one.open()."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a value on the object",
    "ref": {
      "title": "attributes",
      "text": "An attribute is a value that lives on an object. name = value inside __init__.",
      "code": "class Carrot:\n    def __init__(self):\n        self.size = 3\n\none = Carrot()\nprint(one.size)",
      "line": "An attribute is a value that lives on an object"
    },
    "lesson": {
      "lead": "__init__ is the setup method. It runs once, when the object is made. Inside it, self.size = 3 gives the object an attribute.",
      "steps": [
        "Write def __init__(self): inside the class.",
        "Indent the attribute line by 8 spaces.",
        "Write self.size = 3 to store the value on the object."
      ],
      "code": "class Carrot:\n    def __init__(self):\n        self.size = 3\n\n\none = Carrot()\ntwo = Carrot()\nprint(f\"one {one.size}\")\nprint(f\"two {two.size}\")",
      "output": "one 3\ntwo 3",
      "tip": "self.size makes the value part of the object. A plain size = 3 would be a lost local name."
    },
    "task": "Make a class {{v:Lamp}} whose {{fn:__init__}} sets {{v:self.bright}} to {{n:7}}. Make one object called {{v:lamp}} and print its brightness as {{out:7}}.",
    "expected": "7",
    "require": {
      "re": /self\.bright\s*=\s*7/,
      "message": "Set the attribute with self.bright = 7 inside __init__."
    },
    "hint": "Inside __init__ write self.bright = 7, then print(lamp.bright)."
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "kettle with a report method",
    "intro": "No new words. Make a class that stores your own number and reports it.",
    "task": "Make a class {{v:Kettle}} whose {{fn:__init__}} sets {{v:self.cups}} to a whole number you choose. Add a method {{fn:report}} that takes {{v:self}} and uses {{fn:print}} to show {{s:\"kettle holds\"}} and the stored value on one line. Make one kettle and call {{fn:report}} on it. Pick your own number.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Kettle\s*:)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*(?:,\s*\w+\s*=\s*\d+)?\s*\))(?=[\s\S]*self\.cups\s*=\s*\d+)(?=[\s\S]*def\s+report\s*\(\s*self\s*\))(?=[\s\S]*print\s*\([^)]*kettle holds)(?=[\s\S]*\.report\s*\(\s*\))/,
      "message": "Set self.cups in __init__, add report(self) that prints \"kettle holds\" with self.cups, and call report()."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "a value at the start",
    "ref": {
      "title": "arguments in __init__",
      "text": "Put a name after self in __init__ to receive a value when the object is made. Then Parsnip(5) gives that value.",
      "code": "class Parsnip:\n    def __init__(self, size):\n        self.size = size\n\none = Parsnip(5)\nprint(one.size)",
      "line": "Put a name after self in __init__ to receive a value when the object is made"
    },
    "lesson": {
      "lead": "You can give the setup method a value. Write a name after self, then pass a value in the brackets: Parsnip(5).",
      "steps": [
        "Write def __init__(self, size):",
        "Set self.size = size inside it.",
        "Make the object with a value: Parsnip(5)"
      ],
      "code": "class Parsnip:\n    def __init__(self, size):\n        self.size = size\n\n\nfor size in (2, 4, 6):\n    one = Parsnip(size)\n    print(f\"parsnip {one.size}\")",
      "output": "parsnip 2\nparsnip 4\nparsnip 6",
      "tip": "The name after self is a normal argument. The value you pass in arrives there."
    },
    "task": "Make a class {{v:Box}} that takes a value called {{v:weight}} in {{fn:__init__}} and stores it as {{v:self.weight}}. Make a box with {{n:12}} and print its weight as {{out:12}}.",
    "expected": "12",
    "require": {
      "re": /__init__\s*\(\s*self\s*,\s*\w+\s*\)/,
      "message": "Write def __init__(self, weight): with a name after self."
    },
    "hint": "def __init__(self, weight): self.weight = weight. Then print(Box(12).weight)."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a method reads it",
    "ref": {
      "title": "reading an attribute",
      "text": "name to read an attribute. Every method of the object can read it.",
      "code": "class Celery:\n    def __init__(self, size):\n        self.size = size\n\n    def show(self):\n        print(self.size)",
      "line": "Name to read an attribute"
    },
    "lesson": {
      "lead": "A method can read the attributes of its own object with self.",
      "steps": [
        "Write a method with self first.",
        "Read the value with self.size.",
        "Print it or use it in the method."
      ],
      "code": "class Celery:\n    def __init__(self, size):\n        self.size = size\n\n    def show(self):\n        print(f\"size {self.size}\")\n\n\nfor size in (3, 4, 5):\n    Celery(size).show()",
      "output": "size 3\nsize 4\nsize 5",
      "tip": "self.size works in every method. The value lives on the object, not in the method."
    },
    "task": "Make a class {{v:Book}} that takes {{v:pages}} in {{fn:__init__}}. Add a method {{fn:show}} that takes {{v:self}} and prints the stored value as {{out:pages 40}}. Make a book with {{n:40}} and call {{fn:show}} on it.",
    "expected": "pages 40",
    "require": {
      "re": /def\s+show\s*\(\s*self\s*\)/,
      "message": "Add a method show(self)."
    },
    "hint": "Inside show write print(f\"pages {self.pages}\"). Then call Book(40).show()."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "a method changes it",
    "ref": {
      "title": "changing an attribute",
      "text": "name = new value inside a method. The object keeps the new value after the method ends.",
      "code": "class Squash:\n    def grow(self):\n        self.size = self.size + 1",
      "line": "Name = new value inside a method"
    },
    "lesson": {
      "lead": "A method can change the object. Assign to self.size and the new value stays.",
      "steps": [
        "Read the old value with self.size.",
        "Add to it and assign it back.",
        "Call the method, then read the attribute again."
      ],
      "code": "class Squash:\n    def __init__(self, size):\n        self.size = size\n\n    def grow(self):\n        self.size = self.size + 1\n\n\none = Squash(3)\nfor step in range(3):\n    one.grow()\n    print(one.size)",
      "output": "4\n5\n6",
      "tip": "The change stays on the object. Call grow() twice and the size goes up twice."
    },
    "task": "Make a class {{v:Counter}} that stores {{v:self.count}} from an {{fn:__init__}} value. Add {{fn:bump}} to add {{n:2}} to the count. Make a counter with {{n:5}}, call {{fn:bump}}, and print {{out:7}}.",
    "expected": "7",
    "require": {
      "re": /self\.count\s*=\s*self\.count\s*\+/,
      "message": "Change the attribute with self.count = self.count + 2."
    },
    "hint": "In bump write self.count = self.count + 2. Call one.bump(), then print(one.count)."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a method gives it back",
    "ref": {
      "title": "methods that return",
      "text": "A method can use return, just like a function. The caller saves or prints the answer.",
      "code": "class Fennel:\n    def twice(self):\n        return self.size * 2",
      "line": "A method can use return, just like a function"
    },
    "lesson": {
      "lead": "A method can hand a value back with return. You use the answer where you called it.",
      "steps": [
        "Write return and the value inside the method.",
        "Call the method with a dot.",
        "Save or print the answer."
      ],
      "code": "class Fennel:\n    def __init__(self, size):\n        self.size = size\n\n    def twice(self):\n        return self.size * 2\n\n\nfor size in (2, 4, 6):\n    one = Fennel(size)\n    print(f\"{size} -> {one.twice()}\")",
      "output": "2 -> 4\n4 -> 8\n6 -> 12",
      "tip": "return hands a value back. print only shows it. Pick one for each job."
    },
    "task": "Make a class {{v:Ticket}} that stores a {{v:price}} and add {{fn:triple}} returning the price times {{n:3}}. Make a ticket with {{n:5}} and print the result as {{out:15}}.",
    "expected": "15",
    "require": {
      "re": /return\s+self\.price/,
      "message": "Return the value with return self.price * 3."
    },
    "hint": "In triple write return self.price * 3. Then print(Ticket(5).triple())."
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "parcel weight after two stamps",
    "intro": "No new words. A class changes its stored number with methods you call.",
    "task": "Make a class {{v:Parcel}} that takes {{v:grams}} in {{fn:__init__}} and stores it. Add {{fn:stamp}} that adds {{n:3}} to the stored grams. Add {{fn:postage}} that returns the stored grams times {{n:5}}. Pick your own starting grams and call {{fn:stamp}} at least twice. Print {{fn:postage}} after {{s:\"postage:\"}}. Use your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Parcel\s*:)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*grams\s*\))(?=[\s\S]*self\.grams\s*=\s*grams)(?=[\s\S]*def\s+stamp\s*\(\s*self\s*\))(?=[\s\S]*self\.grams\s*(?:\+=\s*3|=\s*self\.grams\s*\+\s*3|=\s*3\s*\+\s*self\.grams))(?=[\s\S]*def\s+postage\s*\(\s*self\s*\))(?=[\s\S]*return\s+(?:self\.grams\s*\*\s*5|5\s*\*\s*self\.grams))(?=[\s\S]*postage:)(?=[\s\S]*print\s*\()/,
      "message": "Store grams, add 3 in stamp(self), return grams * 5 in postage(self), call stamp at least twice, and print postage: with postage()."
    },
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "two objects, two sets",
    "ref": {
      "title": "many objects",
      "text": "Each object has its own attributes. Change one and the other stays the same.",
      "code": "a = Kale(3)\nbasket = Kale(9)\na.grow()\nprint(a.size)\nprint(basket.size)",
      "line": "Each object has its own attributes"
    },
    "lesson": {
      "lead": "One class can make many objects. Each object keeps its own values.",
      "steps": [
        "Make two objects from the same class.",
        "Change one attribute on one object.",
        "Read both. They are different."
      ],
      "code": "class Kale:\n    def __init__(self, size):\n        self.size = size\n\n    def grow(self):\n        self.size = self.size + 1\n\n\na = Kale(3)\nflask = Kale(9)\na.grow()\nprint(f\"a {a.size}\")\nprint(f\"b {flask.size}\")",
      "output": "a 4\nb 9",
      "tip": "The class is one plan. Every object has its own copy of the attributes."
    },
    "task": "Make a class {{v:Plant}} that stores {{v:self.leaves}} and add {{fn:grow}} to add {{n:1}}. Make {{v:a}} as a Plant with {{n:4}} and {{v:teapot}} with {{n:7}}. Call {{fn:a.grow}} and print {{out:5\\n7}}.",
    "expected": "5\n7",
    "require": {
      "re": /(?=[\s\S]*a\s*=\s*Plant\s*\(\s*4\s*\))(?=[\s\S]*teapot\s*=\s*Plant\s*\(\s*7\s*\))(?=[\s\S]*a\.grow\s*\(\s*\))/,
      "message": "Make two Plant objects and call a.grow()."
    },
    "hint": "grow(self) adds 1 to self.leaves. Print a.leaves then teapot.leaves."
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "a value you can leave out",
    "ref": {
      "title": "default values",
      "text": "Put = value after an argument name to make it optional. Chard() then uses the default.",
      "code": "class Chard:\n    def __init__(self, size=3):\n        self.size = size",
      "line": "Put = value after an argument name to make it optional"
    },
    "lesson": {
      "lead": "An argument can have a default. Then the object works with a value or without one.",
      "steps": [
        "Write = 3 after the argument name.",
        "Chard() uses 3.",
        "Chard(9) uses 9."
      ],
      "code": "class Chard:\n    def __init__(self, size=3):\n        self.size = size\n\n\na = Chard()\nmortar = Chard(9)\nprint(f\"default {a.size}\")\nprint(f\"given {mortar.size}\")",
      "output": "default 3\ngiven 9",
      "tip": "Default values keep the simple call short."
    },
    "task": "Make a class {{v:Oven}} whose {{fn:__init__}} takes {{v:temp}} with a default of {{n:180}}. Make one oven without a value and one with {{n:220}}. Print {{out:180\\n220}}.",
    "expected": "180\n220",
    "require": {
      "re": /temp\s*=\s*180/,
      "message": "Write the default as temp=180 in __init__."
    },
    "hint": "def __init__(self, temp=180): self.temp = temp. Print each oven temp."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "two values on one object",
    "ref": {
      "title": "two attributes",
      "text": "Set more than one attribute in __init__. Each one has its own name after self.",
      "code": "class Turnip:\n    def __init__(self, name, size):\n        self.name = name\n        self.size = size",
      "line": "Set more than one attribute in __init__"
    },
    "lesson": {
      "lead": "An object can hold many values. Set each one in __init__ and read each one with self.",
      "steps": [
        "Put two names after self.",
        "Set self.name and self.size on separate lines.",
        "Pass the values in the same order as the names."
      ],
      "code": "class Turnip:\n    def __init__(self, name, size):\n        self.name = name\n        self.size = size\n\n    def line(self):\n        print(f\"{self.name}: {self.size}\")\n\n\nleek = Turnip(\"leek\", 3)\nfennel = Turnip(\"fennel\", 5)\nleek.line()\nfennel.line()",
      "output": "leek: 3\nfennel: 5",
      "tip": "The order of the values must match the order of the names."
    },
    "task": "Make a class {{v:Drink}} with {{v:name}} and {{v:ml}} stored in {{fn:__init__}}. Add {{fn:label}} that takes {{v:self}} and prints the name and amount like {{out:tea 250}}. Make a drink with {{s:\"tea\"}} and {{n:250}} and call {{fn:label}}.",
    "expected": "tea 250",
    "require": {
      "re": /(?=[\s\S]*self\.name\s*=)(?=[\s\S]*self\.ml\s*=)/,
      "message": "Set both attributes: self.name and self.ml."
    },
    "hint": "In label write print(f\"{self.name} {self.ml}\"). Call Drink(\"tea\", 250).label()."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "the record you already know",
    "ref": {
      "title": "a record as a class",
      "text": "A dictionary record and an object hold the same data. A class names the fields once, in __init__.",
      "code": "row = {\"name\": \"beet\", \"size\": 3}\n\n# the same data as an object:\none = Leek(\"beet\", 3)\nprint(one.name)",
      "line": "A dictionary record and an object hold the same data"
    },
    "lesson": {
      "lead": "You have built records as dictionaries. An object can hold the same record. The class names the fields in one place.",
      "steps": [
        "The dictionary used keys: row[\"name\"].",
        "The object uses attributes: one.name.",
        "The class writes the field names once, in __init__."
      ],
      "code": "class Leek:\n    def __init__(self, name, size):\n        self.name = name\n        self.size = size\n\n\nrow = {\"name\": \"beet\", \"size\": 3}\none = Leek(\"beet\", 3)\nprint(row[\"name\"], row[\"size\"])\nprint(one.name, one.size)",
      "output": "beet 3\nbeet 3",
      "tip": "Objects and dictionaries hold the same data. Objects also bring their own methods."
    },
    "task": "Make a class {{v:Snack}} with {{v:name}} and {{v:grams}} stored in {{fn:__init__}}. Make one snack for your favourite food and print its name.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Snack\s*:)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*grams\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.grams\s*=\s*grams)(?=[\s\S]*print\s*\()/,
      "message": "Store name and grams in __init__, make a snack, and print its name."
    },
    "hint": "Write class Snack: with def __init__(self, name, grams): self.name = name and self.grams = grams. Then print(one.name).",
    "open": true
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "change it from outside",
    "ref": {
      "title": "attributes from outside",
      "text": "size = 9. No method needed.",
      "code": "one = Beet(3)\none.size = 9\nprint(one.size)",
      "line": "Size = 9"
    },
    "lesson": {
      "lead": "A method is not the only way to change an attribute. You can assign to it from outside with a dot.",
      "steps": [
        "Write the object name, a dot, the attribute.",
        "Assign a new value with =.",
        "Read it back to check."
      ],
      "code": "class Beet:\n    def __init__(self, size):\n        self.size = size\n\n\none = Beet(3)\nprint(\"before\", one.size)\none.size = 9\nprint(\"after\", one.size)",
      "output": "before 3\nafter 9",
      "tip": "This works, but a method is safer when the value must pass a check."
    },
    "task": "Make a class {{v:Thermo}} that stores {{v:self.degrees}} from {{fn:__init__}}. Make {{v:t}} with {{n:5}}, then set {{v:t.degrees}} to {{n:12}} from outside the class. Print {{out:12}}.",
    "expected": "12",
    "require": {
      "re": /(?=[\s\S]*Thermo\s*\(\s*5\s*\))(?=[\s\S]*t\.degrees\s*=\s*12)/,
      "message": "Make t = Thermo(5) and set t.degrees = 12 outside."
    },
    "hint": "After making t, assign t.degrees = 12 and print(t.degrees)."
  },
  {
    "id": 16,
    "kind": "challenge",
    "title": "banner width changed from outside",
    "intro": "No new words. Give a class a default value and change it from outside.",
    "task": "Make a class {{v:Banner}} whose {{fn:__init__}} takes {{v:text}} and a {{v:width}} with a default whole number of your choice. Make {{v:short}} from a word you choose alone, and {{v:long}} from a second word with a width you choose. Change {{v:long.width}} from outside to a new number. Print two lines, each with the text and width. Use your own words and numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Banner\s*:)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*text\s*,\s*width\s*=\s*\d+\s*\))(?=[\s\S]*self\.text\s*=\s*text)(?=[\s\S]*self\.width\s*=\s*width)(?=[\s\S]*\.width\s*=\s*\d+)(?=[\s\S]*print\s*\()/,
      "message": "Give width a default number in __init__, store text and width, and change a banner width from outside."
    },
    "open": true
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "a method calls a method",
    "ref": {
      "title": "a method calls a method",
      "text": "Inside a method, call another method of the same object with self. Method names work after the dot, like attributes.",
      "code": "class Carrot:\n    def show(self):\n        print(self.twice())",
      "line": "Inside a method, call another method of the same object with self"
    },
    "lesson": {
      "lead": "One method can call another. Write self.other() inside the first method.",
      "steps": [
        "Write self, a dot, the other method name.",
        "Add its brackets.",
        "The answer comes back like any return value."
      ],
      "code": "class Carrot:\n    def __init__(self, size):\n        self.size = size\n\n    def twice(self):\n        return self.size * 2\n\n    def show(self):\n        print(f\"twice {self.twice()}\")\n\n\nfor size in (3, 4):\n    Carrot(size).show()",
      "output": "twice 6\ntwice 8",
      "tip": "self.twice() runs the other method on the same object. It reads the same attributes."
    },
    "task": "Make a class {{v:Bill}} that stores {{v:amount}}. Add {{fn:double}} that returns the amount times {{n:2}}, and {{fn:show}} that prints {{v:self.double}}. Make a bill with {{n:5}} and call {{fn:show}} to print {{out:10}}.",
    "expected": "10",
    "require": {
      "re": /(?=[\s\S]*return\s+self\.amount\s*\*\s*2)(?=[\s\S]*self\.double\s*\(\s*\))/,
      "message": "Have double return self.amount * 2 and show print self.double()."
    },
    "hint": "In show write print(self.double()). Then call Bill(5).show()."
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "a value for the method",
    "ref": {
      "title": "methods with arguments",
      "text": "A method can take more values after self. Pass them in the brackets when you call it.",
      "code": "class Parsnip:\n    def grow(self, by):\n        self.size = self.size + by\n\none.grow(2)",
      "line": "A method can take more values after self"
    },
    "lesson": {
      "lead": "A method can take a value, just like a function. Put the name after self, then pass the value in the call.",
      "steps": [
        "Write the name after self: def grow(self, by):",
        "Use by inside the method.",
        "Pass a value in the call: one.grow(2)"
      ],
      "code": "class Parsnip:\n    def __init__(self, size):\n        self.size = size\n\n    def grow(self, by):\n        self.size = self.size + by\n\n\none = Parsnip(1)\nfor by in (1, 2, 3):\n    one.grow(by)\n    print(f\"+{by} -> {one.size}\")",
      "output": "+1 -> 2\n+2 -> 4\n+3 -> 7",
      "tip": "self is always first. Your own values come after it."
    },
    "task": "Make a class {{v:Bag}} that stores {{v:count}}. Add {{fn:add}} that takes {{v:more}} after {{v:self}} and adds it to the count. Make a bag with {{n:6}}, call {{fn:add}} with {{n:5}}, and print {{out:11}}.",
    "expected": "11",
    "require": {
      "re": /def\s+add\s*\(\s*self\s*,\s*\w+\s*\)/,
      "message": "Write def add(self, more): with the extra value after self."
    },
    "hint": "Inside add write self.count = self.count + more. Then call one.add(5)."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "objects in a list",
    "ref": {
      "title": "lists of objects",
      "text": "A list can hold objects. name to read a value.",
      "code": "turnips = [Celery(\"turnip\", 3), Celery(\"cabbage\", 5)]\nprint(turnips[0].name)",
      "line": "A list can hold objects"
    },
    "lesson": {
      "lead": "Objects are values too. You can keep them in a list, like numbers or dictionaries.",
      "steps": [
        "Put objects inside square brackets.",
        "Get one with its position.",
        "Read an attribute with a dot."
      ],
      "code": "class Celery:\n    def __init__(self, name, size):\n        self.name = name\n        self.size = size\n\n\nturnips = [Celery(\"turnip\", 3), Celery(\"cabbage\", 5)]\nprint(turnips[0].name, turnips[0].size)\nprint(turnips[1].name, turnips[1].size)",
      "output": "turnip 3\ncabbage 5",
      "tip": "turnips[1].name reads the name of the second object."
    },
    "task": "Make a class {{v:Book}} with {{v:title}} and {{v:pages}} in {{fn:__init__}}. Put two books in a list: a Book with {{s:\"atlas\"}} and {{n:40}}, and a Book with {{s:\"comic\"}} and {{n:12}}. Print the pages of the second book as {{out:12}}.",
    "expected": "12",
    "require": {
      "re": /(?=[\s\S]*\[\s*Book\s*\()(?=[\s\S]*\[\s*1\s*\]\.pages)/,
      "message": "Put the books in a list and read [1].pages."
    },
    "hint": "Use books = [Book(\"atlas\", 40), Book(\"comic\", 12)] and print(books[1].pages)."
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "one turn per object",
    "ref": {
      "title": "loops over objects",
      "text": "A for loop visits each object. Inside the loop, the name is the object, so use a dot to read it.",
      "code": "for one in leeks:\n    print(one.name)",
      "line": "A for loop visits each object"
    },
    "lesson": {
      "lead": "A for loop works on a list of objects. Each turn gives you one object.",
      "steps": [
        "Write for one in leeks:",
        "Inside the loop, read attributes with a dot.",
        "Print one value per line."
      ],
      "code": "class Squash:\n    def __init__(self, name, size):\n        self.name = name\n        self.size = size\n\n\nleeks = [Squash(\"carrot\", 3), Squash(\"pumpkin\", 5)]\nfor one in leeks:\n    print(f\"{one.name:6} {'#' * one.size}\")",
      "output": "carrot   ###\npumpkin  #####",
      "tip": "The loop name holds the whole object, not a number."
    },
    "task": "Make a class {{v:Task}} that stores {{v:name}}. Put three tasks in a list called {{v:todos}}: {{s:\"wash\"}}, {{s:\"dry\"}} and {{s:\"fold\"}}. Print each name with a loop as {{out:wash\\ndry\\nfold}}.",
    "expected": "wash\ndry\nfold",
    "require": {
      "re": /for\s+\w+\s+in\s+todos\s*:/,
      "message": "Loop with for one in todos:."
    },
    "hint": "For each task write print(one.name)."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "in order by one value",
    "ref": {
      "title": "sorting objects",
      "text": "sorted() can sort objects. Give key= a function that returns the attribute to sort by.",
      "code": "def size_of(one):\n    return one.size\n\nfor one in sorted(beets, key=size_of):\n    print(one.name)",
      "line": "Sorted() can sort objects"
    },
    "lesson": {
      "lead": "sorted() sorts objects with key=. Give it a small function that returns the one value to sort by.",
      "steps": [
        "Write a function that takes an object and returns a value.",
        "Pass it with key=size_of.",
        "The list comes back in order."
      ],
      "code": "class Fennel:\n    def __init__(self, name, size):\n        self.name = name\n        self.size = size\n\n\ndef size_of(one):\n    return one.size\n\n\nbeets = [Fennel(\"shallot\", 5), Fennel(\"parsnip\", 3), Fennel(\"new\", 4)]\nprint(\"before\")\nfor one in beets:\n    print(f\" {one.name} {one.size}\")\nprint(\"sorted\")\nfor one in sorted(beets, key=size_of):\n    print(f\" {one.name} {one.size}\")",
      "output": "before\n shallot 5\n parsnip 3\n new 4\nsorted\n parsnip 3\n new 4\n shallot 5",
      "tip": "key= says which value to look at. sorted() does the rest."
    },
    "task": "Make a class {{v:Runner}} with {{v:skillet}} and {{v:seconds}}. Sort a list of runners for sam at {{n:50}}, lee at {{n:35}} and ada at {{n:44}} by seconds with a key function. Print each as {{out:lee 35\\nada 44\\nsam 50}}.",
    "expected": "lee 35\nada 44\nsam 50",
    "require": {
      "re": /sorted\s*\([^)]*key\s*=/,
      "message": "Sort with sorted(..., key=...) and a small key function."
    },
    "hint": "Write a function that returns one.seconds, then loop over sorted(runners, key=that). Print skillet and seconds."
  },
  {
    "id": 22,
    "kind": "challenge",
    "title": "runners sorted after extra laps",
    "intro": "No new words. Add laps to one runner and sort your runners by laps.",
    "task": "Make a class {{v:Runner}} with {{v:name}} and {{v:laps}} stored in {{fn:__init__}}. Add {{fn:add}} taking {{v:self}} and {{v:extra}} that adds {{v:extra}} to laps. Pick your own three runner names and lap counts. Call {{fn:add}} on one runner with extra laps of your choice, sort all runners by laps with {{fn:sorted}} and a key function, then print each name and laps. Use your own names and numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Runner\s*:)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*laps\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.laps\s*=\s*laps)(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*\w+\s*\))(?=[\s\S]*self\.laps\s*(?:\+=\s*\w+|=\s*self\.laps\s*\+\s*\w+))(?=[\s\S]*sorted\s*\([^)]*key\s*=)/,
      "message": "Store name and laps, add extra to laps in add(self, extra), and sort the runners with sorted(..., key=...)."
    },
    "open": true
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "your own text for an object",
    "ref": {
      "title": "custom printing with __str__",
      "text": "Python prints an object with a default line. Write __str__(self) that returns text to change it.",
      "code": "class Kale:\n    def __str__(self):\n        return f\"Kale {self.size}\"",
      "line": "Python prints an object with a default line"
    },
    "lesson": {
      "lead": "By default, print shows a strange line with an address. A __str__ method replaces it with your own text.",
      "steps": [
        "Write def __str__(self): inside the class.",
        "Return the text you want.",
        "print(one) now shows that text."
      ],
      "code": "class Kale:\n    def __init__(self, size):\n        self.size = size\n\n    def __str__(self):\n        return f\"Kale {self.size}\"\n\n\nfor size in (3, 4, 5):\n    print(Kale(size))",
      "output": "Kale 3\nKale 4\nKale 5",
      "tip": "The default line looks like <__main__.Kale object at 0x...>. __str__ fixes that."
    },
    "task": "Make a class {{v:Pen}} that stores {{v:self.colour}}. Add {{fn:__str__}} returning text so that printing a pen made with {{s:\"crimson\"}} shows {{out:pen crimson}}.",
    "expected": "pen crimson",
    "require": {
      "re": /def\s+__str__\s*\(\s*self\s*\)/,
      "message": "Write def __str__(self): inside the class."
    },
    "hint": "In __str__ return f\"pen {self.colour}\". Then print(Pen(\"crimson\"))."
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "a note at the top",
    "ref": {
      "title": "docstring",
      "text": "A class often lives at the top of its own file. A short text inside triple quotes under the class line explains it.",
      "code": "class Chard:\n    \"\"\"One sweetcorn.\"\"\"\n\n    def __init__(self):\n        self.size = 3",
      "line": "A class often lives at the top of its own file"
    },
    "lesson": {
      "lead": "Classes are usually kept at the top of a file, above the code that uses them. A docstring under the class line describes the class in one line.",
      "steps": [
        "Put the class first, with a blank line after it.",
        "Add a short text in triple quotes as the first line of the body.",
        "Read it later with Chard.__doc__."
      ],
      "code": "class Chard:\n    \"\"\"One sweetcorn.\"\"\"\n\n    def __init__(self, size):\n        self.size = size\n\n\nprint(Chard.__doc__)\nprint(Chard(4).size)",
      "output": "One sweetcorn.\n4",
      "tip": "The docstring sits inside the class, so it is indented 4 spaces."
    },
    "task": "Set {{v:doc_text}} to {{s:\"a solid plan.\"}}. Make a class {{v:Rock}} with the docstring {{s:\"A solid plan.\"}} as its first line. Print {{v:Rock.__doc__}} to show {{out:a solid plan.}}.",
    "expected": "a solid plan.",
    "require": {
      "re": /(?=[\s\S]*class\s+Rock\s*:[\s\S]*"""\s*A solid plan\.\s*""")(?=[\s\S]*print\s*\(\s*Rock\s*\.\s*__doc__\s*\))/,
      "message": "Put \"\"\"A solid plan.\"\"\" as the first line inside Rock, then print(Rock.__doc__)."
    },
    "hint": "Put the triple-quoted line first inside Rock, then print(Rock.__doc__)."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "an object that holds a list",
    "ref": {
      "title": "an attribute that is a list",
      "text": "An attribute can hold a list. items = [] in __init__, then use it in a method.",
      "code": "class Pantry:\n    def __init__(self):\n        self.items = []",
      "line": "An attribute can hold a list"
    },
    "lesson": {
      "lead": "An object can hold a list. Set an empty list in __init__, then add to it with a method.",
      "steps": [
        "Set self.items = [] in __init__.",
        "Add a method that appends a value.",
        "Read the list with one.items."
      ],
      "code": "class Pantry:\n    def __init__(self):\n        self.items = []\n\n    def add(self, my_carton):\n        self.items.append(my_carton)\n\n\none = Pantry()\none.add(\"celery\")\none.add(\"pepper\")\none.add(\"new\")\nprint(one.items)\nprint(len(one.items))",
      "output": "['celery', 'pepper', 'new']\n3",
      "tip": "Each object gets its own list. A second Pantry starts empty."
    },
    "task": "Make a class {{v:Shelf}} whose {{fn:__init__}} starts {{v:self.books}} as an empty list. Add {{fn:put}} that takes {{v:title}} after {{v:self}} and appends it. Put {{s:\"atlas\"}} then {{s:\"draft\"}} on one shelf and print the list as {{out:['atlas', 'draft']}}.",
    "expected": "['atlas', 'draft']",
    "require": {
      "re": /(?=[\s\S]*self\.books\s*=\s*\[\s*\])(?=[\s\S]*self\.books\.append\s*\()/,
      "message": "Start self.books as an empty list and append the title in put()."
    },
    "hint": "In put write self.books.append(title). Then call one.put(\"atlas\") and one.put(\"draft\")."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "count what it holds",
    "ref": {
      "title": "counting in a method",
      "text": "A method can use len() on its own list and return the number.",
      "code": "class Pantry:\n    def count(self):\n        return len(self.items)",
      "line": "A method can use len() on its own list and return the number"
    },
    "lesson": {
      "lead": "A method can measure the list it holds. Use len() inside the method and return the answer.",
      "steps": [
        "Write a method with self first.",
        "Use len(self.items) inside it.",
        "Return the number."
      ],
      "code": "class Pantry:\n    def __init__(self):\n        self.items = []\n\n    def add(self, name):\n        self.items.append(name)\n\n    def count(self):\n        return len(self.items)\n\n\none = Pantry()\nfor name in (\"squash\", \"tomato\", \"new\"):\n    one.add(name)\n    print(f\"{name}: {one.count()}\")",
      "output": "squash: 1\ntomato: 2\nnew: 3",
      "tip": "len() counts the list at the moment you call the method."
    },
    "task": "Make a class {{v:Crew}} with {{v:self.members}} as an empty list and a method {{fn:add}} that appends a name. Add {{fn:count}} returning the number of members. Add {{s:\"ada\"}}, {{s:\"bo\"}} and {{s:\"cy\"}}, then print the count as {{out:3}}.",
    "expected": "3",
    "require": {
      "re": /len\s*\(\s*self\.members\s*\)/,
      "message": "Return len(self.members) from count()."
    },
    "hint": "In count write return len(self.members). Add three names and print one.count()."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "a yes or no answer",
    "ref": {
      "title": "a method with a test",
      "text": "A method can return the answer to a test. Write a comparison, and the answer is True or False.",
      "code": "class Pantry:\n    def has(self, name):\n        return name in self.items",
      "line": "A method can return the answer to a test"
    },
    "lesson": {
      "lead": "A method can answer a question. Return the test itself, and the answer is True or False.",
      "steps": [
        "Write the test after return: name in self.items",
        "Call the method in print or in an if.",
        "The answer is a boolean."
      ],
      "code": "class Pantry:\n    def __init__(self):\n        self.items = [\"fennel\", \"aubergine\"]\n\n    def has(self, name):\n        return name in self.items\n\n\none = Pantry()\nfor name in (\"fennel\", \"chips\", \"aubergine\"):\n    print(f\"{name} {one.has(name)}\")",
      "output": "fennel True\nchips False\naubergine True",
      "tip": "You can use the answer in an if: if one.has(\"fennel\"):"
    },
    "task": "Make a class {{v:Rack}} whose {{fn:__init__}} sets {{v:self.tools}} to a list with {{s:\"saw\"}} and {{s:\"drill\"}}. Add {{fn:has}} taking {{v:name}} after {{v:self}} that returns whether the name is in the list. Make one rack and print {{fn:has}} for {{s:\"saw\"}} as {{out:true}}.",
    "expected": "true",
    "require": {
      "re": /return\s+\w+\s+in\s+self\.tools/,
      "message": "Return the test: return name in self.tools."
    },
    "hint": "In has write return name in self.tools. Then print(one.has(\"saw\"))."
  },
  {
    "id": 28,
    "kind": "challenge",
    "title": "bookshelf with a docstring",
    "intro": "No new words. Build a class with a docstring, helpers and __str__.",
    "task": "Make a class {{v:Bookshelf}} with a docstring of your choice and {{v:self.books}} as an empty list in {{fn:__init__}}. Add {{fn:add}} to append a title, {{fn:count}} to return how many books there are, {{fn:has}} to test if a title is in the list, and {{fn:__str__}} to return the word shelf and the count. Add at least two titles of your choice. Print the shelf, then print whether a missing title of your choice is on it after {{s:\"has:\"}}. Use your own titles.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Bookshelf\s*:)(?=[\s\S]*"""[^"]+""")(?=[\s\S]*def\s+__str__\s*\(\s*self\s*\))(?=[\s\S]*def\s+count\s*\(\s*self\s*\))(?=[\s\S]*len\s*\(\s*self\.books\s*\))(?=[\s\S]*\w+\s+in\s+self\.books)/,
      "message": "Include a docstring, then __str__, count with len(self.books), and has with title in self.books."
    },
    "open": true
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "a class from a line of text",
    "ref": {
      "title": "a class from text",
      "text": "You already split lines into fields. Pass the line to the class, split it in __init__, and keep the fields as attributes.",
      "code": "class Turnip:\n    def __init__(self, line):\n        name, size = line.split(\",\")\n        self.name = name\n        self.size = int(size)",
      "line": "You already split lines into fields"
    },
    "lesson": {
      "lead": "Data lessons started with lines like kale,3. A class can take the whole line and split it in __init__.",
      "steps": [
        "Take the line as the argument.",
        "Split it inside __init__.",
        "Save each field as an attribute, with int() for numbers."
      ],
      "code": "class Turnip:\n    def __init__(self, line):\n        name, size = line.split(\",\")\n        self.name = name\n        self.size = int(size)\n\n\nfor line in (\"kale,3\", \"courgette,5\"):\n    one = Turnip(line)\n    print(f\"{one.name} {one.size}\")",
      "output": "kale 3\ncourgette 5",
      "tip": "The split and int() work exactly as they did in the Data lessons."
    },
    "task": "Make a class {{v:Item}} that takes a whole line and splits it on a comma into {{v:ladle}} and {{v:count}}, storing the count as a number with {{fn:int}}. Make an item from {{s:\"pen,4\"}} and print {{out:pen\\n4}}.",
    "expected": "pen\n4",
    "require": {
      "re": /split\s*\(\s*["'],["']\s*\)/,
      "message": "Split the line with line.split(\",\")."
    },
    "hint": "In __init__ write ladle, count = line.split(\",\") and self.count = int(count). Print both attributes."
  },
  {
    "id": 30,
    "kind": "lesson",
    "title": "refuse a bad value",
    "ref": {
      "title": "checks in __init__",
      "text": "Raise an error when a value is not allowed: if size < 0: raise ValueError. try/except catches it at the call.",
      "code": "class Leek:\n    def __init__(self, size):\n        if size < 0:\n            raise ValueError(\"size must be 0 or more\")\n        self.size = size",
      "line": "Raise an error when a value is not allowed: if size < 0: raise ValueError"
    },
    "lesson": {
      "lead": "A class can refuse a bad value. Check it in __init__ and raise an error. try/except at the call keeps the program running.",
      "steps": [
        "Write a test at the top of __init__.",
        "Raise ValueError with a short message.",
        "Catch it with try/except where you make the object."
      ],
      "code": "class Leek:\n    def __init__(self, size):\n        if size < 0:\n            raise ValueError(\"size must be 0 or more\")\n        self.size = size\n\n\nfor size in (3, -1):\n    try:\n        print(Leek(size).size)\n    except ValueError:\n        print(\"bad size\")",
      "output": "3\nbad size",
      "tip": "raise stops the setup. The object is never made."
    },
    "task": "Make a class {{v:Ticket}} that raises {{fn:ValueError}} when {{v:age}} is less than {{n:0}} in {{fn:__init__}}. Try to make a Ticket with the value {{n:-2}} inside try and except {{fn:ValueError}}, then print {{out:bad age}}.",
    "expected": "bad age",
    "require": {
      "re": /raise\s+ValueError/,
      "message": "Raise ValueError inside __init__ when age is less than 0."
    },
    "hint": "Write if age < 0: raise ValueError(\"age must be 0 or more\"). Catch it at the call and print bad age."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "how many were made",
    "ref": {
      "title": "a class count",
      "text": "A value written on the class itself is shared by every object. Add 1 in __init__ to count how many objects were made.",
      "code": "class Beet:\n    made = 0\n\n    def __init__(self):\n        Beet.made = Beet.made + 1",
      "line": "A value written on the class itself is shared by every object"
    },
    "lesson": {
      "lead": "A class can keep a count for all its objects. Write the number on the class, then add 1 in __init__.",
      "steps": [
        "Write made = 0 inside the class, outside any method.",
        "In __init__, add 1 with Beet.made = Beet.made + 1.",
        "Read it as Beet.made."
      ],
      "code": "class Beet:\n    made = 0\n\n    def __init__(self, size):\n        self.size = size\n        Beet.made = Beet.made + 1\n\n\nfor size in (3, 5, 7):\n    Beet(size)\n    print(f\"made {Beet.made}\")",
      "output": "made 1\nmade 2\nmade 3",
      "tip": "Beet.made belongs to the class. A plain made = 0 inside a method would not."
    },
    "task": "Make a class {{v:Visitor}} with {{v:count}} set to {{n:0}} on the class. In {{fn:__init__}} add {{n:1}} to {{v:Visitor.count}}. Make three visitors and print the class count as {{out:3}}.",
    "expected": "3",
    "require": {
      "re": /Visitor\.count\s*=\s*Visitor\.count\s*\+\s*1/,
      "message": "Add one in __init__ with Visitor.count = Visitor.count + 1."
    },
    "hint": "Write count = 0 at class level. In __init__ update Visitor.count; then print(Visitor.count)."
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "one object inside another",
    "ref": {
      "title": "two classes",
      "text": "A class can use another class. Make the small object in __init__, then read it in a method.",
      "code": "class Basket:\n    def __init__(self, carrot):\n        self.carrot = carrot\n\n    def line(self):\n        print(self.carrot.name)",
      "line": "A class can use another class"
    },
    "lesson": {
      "lead": "Programs often use two classes together. One object can hold another object as an attribute.",
      "steps": [
        "Make the small class first.",
        "Pass an object of it to the second class.",
        "Read it with self.carrot.name."
      ],
      "code": "class Carrot:\n    def __init__(self, name, size):\n        self.name = name\n        self.size = size\n\n\nclass Basket:\n    def __init__(self, carrot):\n        self.carrot = carrot\n\n    def line(self):\n        print(f\"{self.carrot.name} {self.carrot.size}\")\n\n\nbasket = Basket(Carrot(\"chard\", 3))\nbasket.line()\nBasket(Carrot(\"broccoli\", 5)).line()",
      "output": "chard 3\nbroccoli 5",
      "tip": "self.carrot is an object. A dot after it reads its attributes."
    },
    "task": "Make a class {{v:Author}} that stores {{v:name}}. Make a class {{v:Book}} that takes an author object and {{v:title}}, and add {{fn:line}} to print the author name, the word wrote and the title. Make a book with author {{s:\"ada\"}} and title {{s:\"notes\"}}, then call {{fn:line}} to show {{out:ada wrote notes}}.",
    "expected": "ada wrote notes",
    "require": {
      "re": /(?=[\s\S]*class\s+Author\s*:)(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*class\s+Book\s*:)(?=[\s\S]*def\s+line\s*\(\s*self\s*\))(?=[\s\S]*self\.author\.name)(?=[\s\S]*self\.title)/,
      "message": "Add class Book with line(self) that prints self.author.name and self.title."
    },
    "hint": "In line write print(f\"{self.author.name} wrote {self.title}\"). Call Book(Author(\"ada\"), \"notes\").line()."
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "an object becomes a dictionary",
    "ref": {
      "title": "object to dictionary",
      "text": "dumps or a report. Build it in a method with return.",
      "code": "class Parsnip:\n    def summary(self):\n        return {\"name\": self.name, \"size\": self.size}",
      "line": "Dumps or a report"
    },
    "lesson": {
      "lead": "Data lessons ended with summary dictionaries. An object can build one for you.",
      "steps": [
        "Write a method that returns a dictionary.",
        "Use self.attributes as the values.",
        "json.dumps can write the result."
      ],
      "code": "import json\n\n\nclass Parsnip:\n    def __init__(self, name, size):\n        self.name = name\n        self.size = size\n\n    def summary(self):\n        return {\"name\": self.name, \"size\": self.size}\n\n\nfor name, size in ((\"leek\", 3), (\"spinach\", 5)):\n    print(json.dumps(Parsnip(name, size).summary()))",
      "output": "{\"name\": \"leek\", \"size\": 3}\n{\"name\": \"spinach\", \"size\": 5}",
      "tip": "The keys and values come straight from the object."
    },
    "task": "Make a class {{v:Film}} with {{v:title}} and {{v:year}}. Add {{fn:summary}} that returns a dictionary with those two fields. Print {{fn:json.dumps}} of the summary for a Film with {{s:\"dune\"}} and {{n:2021}} as {{out:{\"title\": \"dune\", \"year\": 2021} }}.",
    "expected": "{\"title\": \"dune\", \"year\": 2021}",
    "require": {
      "re": /(?=[\s\S]*import\s+json)(?=[\s\S]*json\.dumps)/,
      "message": "Import json and print json.dumps(one.summary())."
    },
    "hint": "Return {\"title\": self.title, \"year\": self.year} from summary. Import json and print json.dumps(one.summary())."
  },
  {
    "id": 34,
    "kind": "challenge",
    "title": "tool stock parsed from one line",
    "intro": "Parse your own tool line into an object and report it as JSON.",
    "task": "Make a class {{v:Tool}} with a class value {{v:made}} of {{n:0}}. Its {{fn:__init__}} takes a line with a name and a whole number separated by a comma, splits it into {{v:label}} and {{v:stock}}, changes stock with {{fn:int}}, adds {{n:1}} to the class {{v:made}}, and raises {{fn:ValueError}} if stock is less than {{n:0}}. Add {{fn:summary}} returning a dictionary with both fields. Pick your own tool name and stock number. Make one tool from your line, print {{fn:json.dumps}} of its summary, then print {{v:Tool.made}}. Use your own values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Tool\s*:)(?=[\s\S]*\bmade\s*=\s*0)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*\w+\s*\))(?=[\s\S]*\.split\s*\(\s*["'],["']\s*\))(?=[\s\S]*int\s*\()(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*made\s*(?:\+=\s*1|=\s*[\w.]*made\s*\+\s*1))(?=[\s\S]*def\s+summary\s*\(\s*self\s*\))(?=[\s\S]*json\s*\.\s*dumps)/,
      "message": "Build Tool with split, int, the ValueError check, made + 1, summary() and json.dumps."
    },
    "open": true
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "a class that comes with python",
    "ref": {
      "title": "Counter",
      "text": "Python comes with ready classes. Counter counts items for you: from collections import Counter, then Counter(list) and most_common(1).",
      "code": "from collections import Counter\n\ncounts = Counter([\"fennel\", \"beet\", \"fennel\"])\nprint(counts.most_common(1))",
      "line": "Python comes with ready classes"
    },
    "lesson": {
      "lead": "Python has ready-made classes. Counter counts how often each item appears.",
      "steps": [
        "Write from collections import Counter.",
        "Pass a list to Counter().",
        "most_common(1) gives the top item and its count."
      ],
      "code": "from collections import Counter\n\nvotes = Counter([\"fennel\", \"beet\", \"fennel\", \"chips\", \"fennel\"])\nfor main_kettle, count in votes.most_common():\n    print(f\"{main_kettle:6} {'#' * count} {count}\")",
      "output": "fennel  ### 3\nbeet   # 1\nchips  # 1",
      "tip": "You could count with a dictionary and a loop. Counter does that work for you."
    },
    "task": "Set {{v:words}} to [\"apricot\", \"quince\", \"apricot\", \"apricot\", \"quince\"]. Use {{fn:Counter}} from the {{v:collections}} module on words. Print the top item with {{fn:most_common}} and {{n:1}}. Exact output: {{out:[('apricot', 3)]}}.",
    "expected": "[('apricot', 3)]",
    "require": {
      "re": /(?=[\s\S]*\bwords\s*=\s*\[)(?=[\s\S]*from\s+collections\s+import\s+Counter)(?=[\s\S]*Counter\s*\(\s*words\s*\))(?=[\s\S]*most_common\s*\(\s*1\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Import Counter, count words with Counter(words), and print most_common(1)."
    },
    "hint": "Write from collections import Counter, counts = Counter(words), then print(counts.most_common(1))."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "a method that builds a list",
    "ref": {
      "title": "a method that builds a list",
      "text": "A method can collect matching rows and return the new list. Make an empty list, loop, append, then return.",
      "code": "class Pantry:\n    def big(self):\n        keep = []\n        for main_whisk in self.rows:\n            if main_whisk[\"size\"] > 3:\n                keep.append(main_whisk[\"name\"])\n        return keep",
      "line": "A method can collect matching rows and return the new list"
    },
    "lesson": {
      "lead": "A method can filter its own rows. Make an empty list, add the matching rows, and return the list.",
      "steps": [
        "Make an empty list inside the method.",
        "Loop over self.rows with an if.",
        "Append what passes, then return the list."
      ],
      "code": "class Pantry:\n    def __init__(self):\n        self.rows = []\n\n    def add(self, name, main_skillet):\n        self.rows.append({\"name\": name, \"size\": main_skillet})\n\n    def big(self):\n        keep = []\n        for main_ladle in self.rows:\n            if main_ladle[\"size\"] > 3:\n                keep.append(main_ladle[\"name\"])\n        return keep\n\none = Pantry()\none.add(\"turnip\", 3)\none.add(\"cabbage\", 5)\nprint(one.big())",
      "output": "['cabbage']",
      "tip": "The filter is the same one you wrote in the Data lessons. It now lives in a class."
    },
    "task": "Make a class {{v:Store}} with {{v:self.rows}} as an empty list. Add {{fn:add}} that appends a record with name and price. Add {{fn:cheap}} that returns a list of names whose price is less than {{n:5}}. Add pen at {{n:2}}, book at {{n:8}} and bag at {{n:3}}, then print the cheap list as {{out:['pen', 'bag']}}.",
    "expected": "['pen', 'bag']",
    "require": {
      "re": /(?=[\s\S]*def\s+cheap\s*\(\s*self\s*\))(?=[\s\S]*for\s+\w+\s+in\s+self\.rows)/,
      "message": "Add cheap(self) that loops over self.rows and returns matching names."
    },
    "hint": "In cheap make keep = [], loop over self.rows, append row[\"name\"] when row[\"price\"] < 5, then return keep."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "the biggest row",
    "ref": {
      "title": "the biggest row",
      "text": "max() can look at objects or dictionaries with key=. Give key= a small function that returns the value to compare.",
      "code": "def size_of(row):\n    return row[\"size\"]\n\nprint(max(rows, key=size_of)[\"name\"])",
      "line": "Max() can look at objects or dictionaries with key="
    },
    "lesson": {
      "lead": "max() with key= finds the row with the biggest value, not the biggest text.",
      "steps": [
        "Write a function that returns the value to compare.",
        "Pass it with key=size_of.",
        "Read the field you want from the answer."
      ],
      "code": "def size_of(row):\n    return row[\"size\"]\n\nclass Pantry:\n    def __init__(self):\n        self.rows = []\n\n    def add(self, name, main_peeler):\n        self.rows.append({\"name\": name, \"size\": main_peeler})\n\n    def biggest(self):\n        return max(self.rows, key=size_of)[\"name\"]\n\none = Pantry()\none.add(\"carrot\", 3)\none.add(\"pumpkin\", 5)\nprint(one.biggest())",
      "output": "pumpkin",
      "tip": "max() gives one row. Add [\"name\"] at the end to take the field you need."
    },
    "task": "Make a class {{v:Board}} with {{v:self.rows}} as an empty list and {{fn:add}} for a name and height. Add {{fn:tallest}} that uses {{fn:max}} with a key function and returns the name with the biggest height. Add ada at {{n:120}}, bo at {{n:150}} and cy at {{n:135}}, then print the tallest name as {{out:bo}}.",
    "expected": "bo",
    "require": {
      "re": /max\s*\([^)]*key\s*=/,
      "message": "Use max(self.rows, key=...) with a small key function."
    },
    "hint": "Write def height_of(row): return row[\"height\"]. Then return max(self.rows, key=height_of)[\"name\"]."
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "two objects with the same values",
    "ref": {
      "title": "comparing objects",
      "text": "Compare attributes with ==. Two objects with equal values are still different objects: a == b is False.",
      "code": "a = Celery(3)\nb = Celery(3)\nprint(a.size == b.size)\nprint(a == b)",
      "line": "Compare attributes with =="
    },
    "lesson": {
      "lead": "Two objects can hold the same values and still be two objects. Compare their attributes, not the objects.",
      "steps": [
        "Read one attribute from each object.",
        "Compare them with ==.",
        "The answer is True or False."
      ],
      "code": "class Celery:\n    def __init__(self, size):\n        self.size = size\n\n\na = Celery(3)\nb = Celery(3)\nmain_saucepan = Celery(5)\nprint(a.size == b.size)\nprint(a == b)\nprint(a.size == main_saucepan.size)",
      "output": "True\nFalse\nFalse",
      "tip": "a == b is False because they are not the same object. a.size == b.size is True."
    },
    "task": "Make a class {{v:Marker}} that stores {{v:self.x}}. Make {{v:a}} as a Marker with {{n:4}} and {{v:whisk}} with {{n:4}}. Print whether {{v:a.x}} equals {{v:whisk.x}}, then print whether {{v:a}} equals {{v:whisk}}, as {{out:true\\nfalse}}.",
    "expected": "true\nfalse",
    "require": {
      "re": /(?=[\s\S]*\.x\s*==)(?=[\s\S]*a\s*==\s*whisk)/,
      "message": "Compare a.x == whisk.x and a == whisk."
    },
    "hint": "print(a.x == whisk.x) gives True because the values match. print(a == whisk) gives False because they are different objects."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "your own tool",
    "ref": {
      "title": "a small tool",
      "text": "A class can hold rows and answer one question about them. Keep the rows, add a method for the total, and a method for the report line.",
      "code": "class Pantry:\n    def line(self):\n        print(f\"total {self.total()}\")",
      "line": "A class can hold rows and answer one question about them"
    },
    "lesson": {
      "lead": "You can build your own small tool: a class that keeps rows, adds them up and prints one report line.",
      "steps": [
        "Keep the rows in self.rows.",
        "Add a method that walks the rows and returns the total.",
        "Print it in another method with self.total()."
      ],
      "code": "class Squash:\n    def __init__(self, name, size):\n        self.name = name\n        self.size = size\nclass Pantry:\n    def __init__(self):\n        self.rows = []\n    def add(self, squash):\n        self.rows.append(squash)\n    def total(self):\n        total = 0\n        for main_tureen in self.rows:\n            total = total + main_tureen.size\n        return total\npantry = Pantry()\npantry.add(Squash(\"parsnip\", 3))\npantry.add(Squash(\"shallot\", 5))\nprint(\"total\", pantry.total())",
      "output": "total 8",
      "tip": "All the pieces are yours now: a class, a list of records, a loop, return and an f-string."
    },
    "task": "Make a class {{v:Budget}} with {{v:self.rows}} as an empty list, an {{fn:add}} method for a name and cost, a {{fn:total}} method that adds the costs, and a {{fn:line}} method that prints the word total and the total. Add two items of your own and print the line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Budget\s*:)(?=[\s\S]*self\.rows\s*=\s*\[\s*\])(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*self\.rows\s*\.\s*append\s*\()(?=[\s\S]*def\s+total\s*\(\s*self\s*\))(?=[\s\S]*def\s+line\s*\(\s*self\s*\))(?=[\s\S]*self\.total\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Keep rows as an empty list, append in add, sum costs in total, and print total with self.total() in line."
    },
    "hint": "Keep rows as dictionaries, sum the costs in total, and have line print f\"total {self.total()}\".",
    "open": true
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "rope kit with parts made count",
    "intro": "Build two classes that parse your own lines and report a kit.",
    "task": "Make two classes. {{v:Part}} takes a line with a name and a whole number separated by a comma, splits it into {{v:name}} and {{v:count}}, changes the count with {{fn:int}}, raises {{fn:ValueError}} when the count is less than {{n:0}}, and counts each part made in a class value {{v:made}}. {{v:Kit}} keeps {{v:self.parts}} as an empty list, has {{fn:add}} to make a Part from a line and append it, {{fn:total}} that adds all counts, {{fn:biggest}} that returns the name with the largest count, and {{fn:__str__}} that returns the word kit and the total. Add three lines of your own. Print the kit, then the biggest name, then the number of parts made. Use your own names and numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Part\s*:)(?=[\s\S]*class\s+Kit\s*:)(?=[\s\S]*self\.parts\s*=\s*\[\s*\])(?=[\s\S]*\.split\s*\(\s*["'],["']\s*\))(?=[\s\S]*int\s*\()(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*made\s*(?:\+=\s*1|=\s*[\w.]*made\s*\+\s*1))(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*\w+\s*\))(?=[\s\S]*def\s+total\s*\(\s*self\s*\))(?=[\s\S]*def\s+biggest\s*\(\s*self\s*\))(?=[\s\S]*def\s+__str__\s*\(\s*self\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Build Part with split, int, the ValueError check and made + 1, then Kit with parts, add, total, biggest, __str__ and print the results."
    },
    "open": true
  }
];
