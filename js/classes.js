// Classes: data and the code that works on it, with NumPy, Pandas and dataclasses.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Classes reference tab.

export const CLS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a dict and a function",
    "ref": {
      "title": "dict and function",
      "text": "A dict holds the data for one thing: keys and values. A function takes that dict and returns a value.",
      "code": "coin = {\"name\": \"quince\", \"price\": 3}\ndef show_price(coin):\n    return coin[\"price\"]\nprint(coin[\"name\"], show_price(coin))",
      "line": "A dict holds the data for one thing: keys and values"
    },
    "lesson": {
      "lead": "Start with a plain dict for one thing and a function that reads one field. The dict holds the data. The function holds the rule that reads it.",
      "steps": [
        "Make a dict with a name and a price.",
        "Write a function that takes the dict and returns one field.",
        "Print a field and the result of the function."
      ],
      "code": "token = {\"name\": \"quince\", \"price\": 3}\n\ndef show_price(token):\n    return token[\"price\"]\n\nprint(token[\"name\"], \"costs\", show_price(token))",
      "tip": "The dict holds the data. The function holds the rule that reads it.",
      "output": "quince costs 3"
    },
    "task": "Make a dict called {{v:laptop}} with keys {{s:\"brand\"}} and {{s:\"ram\"}} and values {{s:\"Dell\"}} and {{n:16}}. Define {{fn:show_ram}} to return the ram value of its {{v:laptop}} argument. Print the brand, the word has, the ram value and the word GB so the output is {{out:dell has 16 gb}}.",
    "expected": "dell has 16 gb",
    "hint": "Build laptop with both keys. show_ram returns laptop[\"ram\"]. Print laptop[\"brand\"], \"has\", show_ram(laptop), \"GB\".",
    "require": {
      "re": /(?=[\s\S]*laptop\s*=\s*\{)(?=[\s\S]*"brand":\s*"Dell")(?=[\s\S]*"ram":\s*16)(?=[\s\S]*def\s+show_ram\s*\(\s*laptop\s*\))(?=[\s\S]*return\s+laptop\s*\[\s*"ram"\s*\])(?=[\s\S]*show_ram\s*\(\s*laptop\s*\))/,
      "message": "Make the laptop dict and a show_ram function that returns the ram key."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "why they belong together",
    "ref": {
      "title": "data and code together",
      "text": "The dict and the functions that read it belong together. If a key changes, every function that uses the dict must change too.",
      "code": "book = {\"title\": \"Python\", \"pages\": 120}\ndef show_pages(book):\n    return book[\"pages\"]\ndef show_author(book):\n    return book[\"author\"]",
      "line": "The dict and the functions that read it belong together"
    },
    "lesson": {
      "lead": "The rules for a book live apart from the book data when you use a dict and separate functions. The keys are repeated in every function. A class keeps the data and the rules together.",
      "steps": [
        "Keep the book data in a dict.",
        "Write two functions that read the same dict.",
        "Print the result, then note that the data and code live apart."
      ],
      "code": "book = {\"title\": \"Python\", \"pages\": 120}\n\ndef show_pages(book):\n    return book[\"pages\"]\n\ndef label(book):\n    return book[\"title\"] + \" (\" + str(book[\"pages\"]) + \" pages)\"\n\nprint(label(book))\nprint(\"pages:\", show_pages(book))\nprint(\"data and code live apart\")",
      "tip": "The dict works for a small job, but every function must know the exact key names.",
      "output": "Python (120 pages)\npages: 120\ndata and code live apart"
    },
    "task": "Make a dict called {{v:phone}} with keys {{s:\"model\"}}, {{s:\"battery\"}} and {{s:\"camera\"}} and values {{s:\"Pixel\"}}, {{n:5000}} and {{n:50}}. Define {{fn:show_battery}} to return the battery value of its {{v:phone}} argument, and {{fn:show_camera}} to return its camera value. Print the model, the word battery and its value, then print camera and its value so the output is {{out:pixel battery 5000\ncamera 50}}.",
    "expected": "pixel battery 5000\ncamera 50",
    "hint": "Write show_battery and show_camera to read phone[\"battery\"] and phone[\"camera\"]. Call each one in a print line.",
    "require": {
      "re": /(?=[\s\S]*def\s+show_battery\s*\(\s*phone\s*\))(?=[\s\S]*def\s+show_camera\s*\(\s*phone\s*\))(?=[\s\S]*phone\s*\[\s*"battery"\s*\])(?=[\s\S]*phone\s*\[\s*"camera"\s*\])(?=[\s\S]*show_battery\s*\(\s*phone\s*\))(?=[\s\S]*show_camera\s*\(\s*phone\s*\))/,
      "message": "Write both functions, then call each one in a print line."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "class and __init__",
    "ref": {
      "title": "class and __init__",
      "text": "A class is a plan for objects. __init__ runs when you make a new object.",
      "code": "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\nbook = Book(\"Python\", 120)\nprint(book.title)",
      "line": "A class is a plan for objects"
    },
    "lesson": {
      "lead": "A class groups data with the code that works on it. __init__ runs when you make a new object. It stores each starting value on self. Then you read a value with a dot.",
      "steps": [
        "Write class and the class name.",
        "Add __init__ with self first, then the starting values.",
        "Store each value on self, then make one object and read a field."
      ],
      "code": "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\nbook = Book(\"Python\", 120)\nprint(book.title, book.pages)",
      "tip": "You make an object by calling the class name like a function. __init__ runs for you.",
      "output": "Python 120"
    },
    "task": "Define class {{fn:Plant}} with {{fn:__init__}} taking {{v:self}}, {{v:name}} and {{v:height}} and storing both values on {{v:self}}. Make {{v:plant}} from {{fn:Plant}} with {{s:\"Fern\"}} and {{n:12}}. Print its name and height so the output is {{out:fern 12}}.",
    "expected": "fern 12",
    "hint": "Store self.name = name and self.height = height inside __init__. Then make plant = Plant(\"Fern\", 12) and print plant.name, plant.height.",
    "require": {
      "re": /(?=[\s\S]*class\s+Plant)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*height\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.height\s*=\s*height)(?=[\s\S]*Plant\s*\(\s*"Fern"\s*,\s*12\s*\))(?=[\s\S]*plant\.name)(?=[\s\S]*plant\.height)/,
      "message": "Make the Plant class with two fields, then make one plant and print both fields."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "self in plain words",
    "ref": {
      "title": "self",
      "text": "self is the object the method is working on. name = name means store name on this new object.",
      "code": "class Book:\n    def __init__(self, title):\n        self.title = title\n    def label(self):\n        return \"Book: \" + self.title\nbook = Book(\"Python\")\nprint(book.label())",
      "line": "Self is the object the method is working on"
    },
    "lesson": {
      "lead": "Inside a class, self is a name for the object itself. When you call book.label(), Python passes book as self. The method can then read self.title.",
      "steps": [
        "Write a class with __init__ that stores a value on self.",
        "Add a method with self as the first parameter.",
        "Use self in the method, then call the method on the object."
      ],
      "code": "class Book:\n    def __init__(self, title):\n        self.title = title\n\n    def label(self):\n        return \"Book: \" + self.title\n\nbook = Book(\"Python\")\nprint(book.label())",
      "tip": "self is the object. self.title is that object's title.",
      "output": "Book: Python"
    },
    "task": "Define class {{fn:Bird}} with {{fn:__init__}} storing {{v:name}} on {{v:self}}, and a method {{fn:sing}} that returns the name followed by {{s:\" sings tweet\"}}. Make {{v:bird}} from {{fn:Bird}} with {{s:\"Pip\"}} and print the result of {{fn:sing}} so the output is {{out:pip sings tweet}}.",
    "expected": "pip sings tweet",
    "hint": "Inside sing, return self.name + \" sings tweet\". Then make bird = Bird(\"Pip\") and print bird.sing().",
    "require": {
      "re": /(?=[\s\S]*class\s+Bird)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*def\s+sing\s*\(\s*self\s*\))(?=[\s\S]*self\.name\s*\+\s*" sings tweet")(?=[\s\S]*Bird\s*\(\s*"Pip"\s*\))(?=[\s\S]*bird\.sing\s*\(\s*\))/,
      "message": "Write the sing method with self and call it on bird."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "two objects, their own data",
    "ref": {
      "title": "two objects",
      "text": "Each object made from a class keeps its own data. Changing one object does not change another.",
      "code": "class Dog:\n    def __init__(self, name):\n        self.name = name\na = Dog(\"Rex\")\nb = Dog(\"Luna\")\na.name = \"Max\"\nprint(a.name, b.name)",
      "line": "Each object made from a class keeps its own data"
    },
    "lesson": {
      "lead": "Each object keeps its own data. Make two dogs from the same class. Change the name of one dog. The other dog does not change.",
      "steps": [
        "Define a class with one field.",
        "Make two objects with different values.",
        "Change one object's field and print both objects."
      ],
      "code": "class Dog:\n    def __init__(self, name):\n        self.name = name\n\na = Dog(\"Rex\")\nb = Dog(\"Luna\")\na.name = \"Max\"\nprint(\"dog a:\", a.name)\nprint(\"dog b:\", b.name)\nprint(\"same object:\", a is b)",
      "tip": "a.name = \"Max\" changes only a. b keeps its own name.",
      "output": "dog a: Max\ndog b: Luna\nsame object: False"
    },
    "task": "Define class {{fn:Cup}} with {{fn:__init__}} storing {{v:color}} and {{v:size}} on {{v:self}}. Make {{v:c1}} from {{fn:Cup}} with {{s:\"crimson\"}} and {{n:1}}, and {{v:c2}} with {{s:\"indigo\"}} and {{n:2}}. Change only {{v:c1.size}} to {{n:3}}. Print {{s:\"c1:\"}} with both fields of {{v:c1}}, then {{s:\"c2:\"}} with both fields of {{v:c2}} so the output is {{out:c1: crimson 3\nc2: indigo 2}}.",
    "expected": "c1: crimson 3\nc2: indigo 2",
    "hint": "Keep color and size on self. Change c1.size only, then print c1.color, c1.size and c2.color, c2.size with their labels.",
    "require": {
      "re": /(?=[\s\S]*class\s+Cup)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*color\s*,\s*size\s*\))(?=[\s\S]*self\.color\s*=\s*color)(?=[\s\S]*self\.size\s*=\s*size)(?=[\s\S]*c1\s*=\s*Cup\s*\(\s*"crimson"\s*,\s*1\s*\))(?=[\s\S]*c2\s*=\s*Cup\s*\(\s*"indigo"\s*,\s*2\s*\))(?=[\s\S]*c1\.size\s*=\s*3)(?=[\s\S]*print\s*\(\s*"c1:"\s*,\s*c1\.color\s*,\s*c1\.size\s*\))(?=[\s\S]*print\s*\(\s*"c2:"\s*,\s*c2\.color\s*,\s*c2\.size\s*\))/,
      "message": "Make two cups, change only c1.size, then print both cups."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "two lockers, one edit",
    "intro": "No new words. Make two of your own lockers and change one.",
    "task": "Define class {{fn:Locker}} with {{fn:__init__}} storing {{v:owner}} and {{v:books}} on {{v:self}}, and a method {{fn:label}} that returns the owner, then {{s:\" books: \"}}, then the number of books as text. Pick your own two owner names and book counts. Make two lockers, change the first locker's books to a new count you pick, print the label of both lockers after {{s:\"first locker:\"}} and {{s:\"second locker:\"}}, then print whether their book counts are equal after {{s:\"same:\"}}. Pick your own names and counts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Locker)(?=[\s\S]*def\s+__init__\s*\(\s*self)(?=[\s\S]*def\s+label\s*\(\s*self)(?=[\s\S]*str\s*\()/,
      "message": "Write class Locker with __init__, a label method and str() for the book count."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a method that changes the object",
    "ref": {
      "title": "method changes the object",
      "text": "A method can change the object's own data with self. count + 1 changes count for that object only.",
      "code": "class Counter:\n    def __init__(self, start=0):\n        self.count = start\n    def add(self, n):\n        self.count = self.count + n\nticket = Counter()\nticket.add(2)\nprint(ticket.count)",
      "line": "A method can change the object's own data with self"
    },
    "lesson": {
      "lead": "Methods can update the object. add changes self.count, and the change stays in the object. Call it twice and read the new value.",
      "steps": [
        "Start the value in __init__.",
        "Add a method that changes self with a new value.",
        "Call the method, then print the field."
      ],
      "code": "class Counter:\n    def __init__(self, start=0):\n        self.count = start\n\n    def add(self, n):\n        self.count = self.count + n\n\nmedal = Counter()\nmedal.add(2)\nmedal.add(3)\nprint(\"count:\", medal.count)",
      "tip": "The method changes self.count. The object remembers the new value after the call.",
      "output": "count: 5"
    },
    "task": "Define class {{fn:Timer}} with {{fn:__init__}} setting {{v:seconds}} on {{v:self}} to {{n:0}}, and a method {{fn:tick}} that adds its {{v:widget}} argument to {{v:self.seconds}}. Make {{v:gadget}} from {{fn:Timer}}, call {{fn:t.tick}} with {{n:5}} and then {{n:7}}, and print {{s:\"seconds:\"}} with {{v:gadget.seconds}} so the output is {{out:seconds: 12}}.",
    "expected": "seconds: 12",
    "hint": "In tick, write self.seconds = self.seconds + widget. Call gadget.tick(5) and gadget.tick(7), then print seconds: and gadget.seconds.",
    "require": {
      "re": /(?=[\s\S]*class\s+Timer)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*\))(?=[\s\S]*self\.seconds\s*=\s*0)(?=[\s\S]*def\s+tick\s*\(\s*self\s*,\s*widget\s*\))(?=[\s\S]*self\.seconds\s*=\s*self\.seconds\s*\+\s*widget)(?=[\s\S]*gadget\.tick\s*\(\s*5\s*\))(?=[\s\S]*gadget\.tick\s*\(\s*7\s*\))(?=[\s\S]*"seconds:")(?=[\s\S]*gadget\.seconds)/,
      "message": "Set seconds to 0 in __init__, add widget in tick, then call tick twice."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "default values in __init__",
    "ref": {
      "title": "defaults in __init__",
      "text": "Parameters in __init__ can have default values, just like plain functions. A value with no default must be given by the caller.",
      "code": "class Task:\n    def __init__(self, name, done=False):\n        self.name = name\n        self.done = done\na = Task(\"read\")\nmy_widget = Task(\"write\", True)\nprint(a.name, a.done)\nprint(my_widget.name, my_widget.done)",
      "line": "Parameters in __init__ can have default values, just like plain functions"
    },
    "lesson": {
      "lead": "__init__ is a function, so it can have default values. A value with no default is required. Put required values first, and default values after them.",
      "steps": [
        "Give one parameter a default value.",
        "Leave one parameter with no default so the caller must give it.",
        "Make one object with only the required value and one with both values."
      ],
      "code": "class Task:\n    def __init__(self, name, done=False):\n        self.name = name\n        self.done = done\n\na = Task(\"read\")\nstamp = Task(\"write\", True)\nprint(a.name, a.done)\nprint(stamp.name, stamp.done)",
      "tip": "If you skip done, it gets False. You must still give name, because name has no default.",
      "output": "read False\nwrite True"
    },
    "task": "Define class {{fn:Drink}} with {{fn:__init__}} taking {{v:self}}, {{v:name}} and {{v:size}} with {{s:\"small\"}} as the default size, storing both on {{v:self}}. Make {{v:d1}} from {{fn:Drink}} with only {{s:\"tea\"}} and {{v:d2}} with {{s:\"coffee\"}} and {{s:\"large\"}}. Print each name and size on its own line so the output is {{out:tea small\ncoffee large}}.",
    "expected": "tea small\ncoffee large",
    "hint": "Give size the default \"small\" in the header after name. Then make Drink(\"tea\") and Drink(\"coffee\", \"large\").",
    "require": {
      "re": /(?=[\s\S]*class\s+Drink)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*size\s*=\s*"small"\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.size\s*=\s*size)(?=[\s\S]*Drink\s*\(\s*"tea"\s*\))(?=[\s\S]*Drink\s*\(\s*"coffee"\s*,\s*"large"\s*\))(?=[\s\S]*print\s*\(\s*d1\.name\s*,\s*d1\.size\s*\))(?=[\s\S]*print\s*\(\s*d2\.name\s*,\s*d2\.size\s*\))/,
      "message": "Give size a default of small, then make one drink with the default and one with large."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "__repr__: print an object nicely",
    "ref": {
      "title": "__repr__",
      "text": "__repr__ returns a short text that shows an object's data. print(obj) uses it.",
      "code": "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def __repr__(self):\n        return f\"Book({self.title!r}, {self.pages})\"\nprint(Book(\"Python\", 120))",
      "line": "__repr__ returns a short text that shows an object's data"
    },
    "lesson": {
      "lead": "Without __repr__, print shows an object and a memory address. Add __repr__ to show the data in one line. Return a string from it; do not print inside it.",
      "steps": [
        "Add a method named __repr__ with self.",
        "Return a string with the class name and the fields.",
        "Print the object and a list of objects."
      ],
      "code": "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\n    def __repr__(self):\n        return f\"Book(title={self.title!r}, pages={self.pages})\"\n\nbook = Book(\"Python\", 120)\nprint(book)",
      "tip": "The !r puts quotes around the string, so you can see it is text.",
      "output": "Book(title='Python', pages=120)"
    },
    "task": "Define class {{fn:Phone}} with {{fn:__init__}} storing {{v:brand}} and {{v:price}} on {{v:self}}, and {{fn:__repr__}} returning text shaped like {{s:\"Phone('Pixel', 500)\"}}. Make {{v:fixture}} from {{fn:Phone}} with {{s:\"Pixel\"}} and {{n:500}}. Print {{v:fixture}} and a list holding {{fn:Phone}} with {{s:\"Moto\"}} and {{n:300}}, followed by {{v:fixture}}, so the output is {{out:phone('pixel', 500)\n[phone('moto', 300), phone('pixel', 500)]}}.",
    "expected": "phone('pixel', 500)\n[phone('moto', 300), phone('pixel', 500)]",
    "hint": "Return f\"Phone({self.brand!r}, {self.price})\" from __repr__. Print fixture, then print [Phone(\"Moto\", 300), fixture].",
    "require": {
      "re": /(?=[\s\S]*class\s+Phone)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*brand\s*,\s*price\s*\))(?=[\s\S]*self\.brand\s*=\s*brand)(?=[\s\S]*self\.price\s*=\s*price)(?=[\s\S]*def\s+__repr__\s*\(\s*self\s*\))(?=[\s\S]*self\.brand!r)(?=[\s\S]*self\.price)(?=[\s\S]*fixture\s*=\s*Phone\s*\(\s*"Pixel"\s*,\s*500\s*\))(?=[\s\S]*print\s*\(\s*fixture\s*\))(?=[\s\S]*print\s*\(\s*\[\s*Phone\s*\(\s*"Moto"\s*,\s*300\s*\)\s*,\s*fixture\s*\]\s*\))/,
      "message": "Add __repr__ that returns the Phone text, then print one phone and a list of two."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a check inside __init__",
    "ref": {
      "title": "check in __init__",
      "text": "A class can reject bad data in __init__ by raising ValueError. The check protects every object the class makes.",
      "code": "class Person:\n    def __init__(self, age):\n        if age < 0:\n            raise ValueError(\"age must be 0 or more\")\n        self.age = age\ntry:\n    Person(-1)\nexcept ValueError as my_container:\n    print(\"caught:\", my_container)",
      "line": "A class can reject bad data in __init__ by raising ValueError"
    },
    "lesson": {
      "lead": "__init__ can check values before it stores them. If a value is bad, raise ValueError. Then a bad object is never made. Show a bad input inside try/except.",
      "steps": [
        "Check the value in __init__ before you store it.",
        "Raise ValueError with a clear message when the value is bad.",
        "Make a good object, then catch a bad one."
      ],
      "code": "class Person:\n    def __init__(self, age):\n        if age < 0:\n            raise ValueError(\"age must be 0 or more\")\n        self.age = age\n\nmy_utensil = Person(20)\nprint(\"age:\", my_utensil.age)\ntry:\n    Person(-5)\nexcept ValueError as my_vessel:\n    print(\"caught:\", my_vessel)",
      "tip": "The check runs before self.age is set. A bad value stops the object from being made.",
      "output": "age: 20\ncaught: age must be 0 or more"
    },
    "task": "Define class {{fn:Ticket}} with {{fn:__init__}} taking {{v:self}}, {{v:name}} and {{v:seats}}. When {{v:seats}} is at most {{n:0}}, raise a {{fn:ValueError}} with {{s:\"seats must be above 0\"}}. Store both values on {{v:self}}. Make a good ticket for {{s:\"show\"}} with {{n:3}} seats and print its name and seats. Then try making a ticket for {{s:\"bad\"}} with {{n:0}} seats in a try block, catch {{fn:ValueError}} as {{v:utensil}} and print {{s:\"caught:\"}} with {{v:utensil}} so the output is {{out:show 3\ncaught: seats must be above 0}}.",
    "expected": "show 3\ncaught: seats must be above 0",
    "hint": "Check seats <= 0 before storing it and raise ValueError. Wrap Ticket(\"bad\", 0) in try/except ValueError.",
    "require": {
      "re": /(?=[\s\S]*class\s+Ticket)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*seats\s*\))(?=[\s\S]*seats\s*<=\s*0)(?=[\s\S]*raise\s+ValueError\s*\(\s*"seats must be above 0"\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.seats\s*=\s*seats)(?=[\s\S]*Ticket\s*\(\s*"show"\s*,\s*3\s*\))(?=[\s\S]*Ticket\s*\(\s*"bad"\s*,\s*0\s*\))(?=[\s\S]*except\s+ValueError\s+as\s+utensil)(?=[\s\S]*"caught:")/,
      "message": "Add the seats check, make the good ticket, then catch the bad one."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "a class that holds a list",
    "ref": {
      "title": "list inside an object",
      "text": "items. Methods add to the list, count its items, and total them.",
      "code": "class Cart:\n    def __init__(self):\n        self.items = []\n    def add(self, price):\n        self.items.append(price)\n    def count(self):\n        return len(self.items)\n    def total(self):\n        return sum(self.items)",
      "line": "Items"
    },
    "lesson": {
      "lead": "Put a list on self so the object can grow. add appends a price. count returns the length. total returns the sum. Make a cart, add prices, and read both values.",
      "steps": [
        "Start items as an empty list in __init__.",
        "Add an add method that appends to self.items.",
        "Add count and total methods that use len and sum."
      ],
      "code": "class Cart:\n    def __init__(self):\n        self.items = []\n\n    def add(self, price):\n        self.items.append(price)\n\n    def count(self):\n        return len(self.items)\n\n    def total(self):\n        return sum(self.items)\n\ncart = Cart()\ncart.add(4)\ncart.add(6)\ncart.add(2)\nprint(\"count:\", cart.count())\nprint(\"total:\", cart.total())",
      "tip": "The list starts empty for each new cart. The methods read and change this object's list.",
      "output": "count: 3\ntotal: 12"
    },
    "task": "Define class {{fn:Scores}} with {{fn:__init__}} setting an empty list called {{v:scores}} on {{v:self}}. Add {{fn:add}} to append a score, {{fn:count}} to return the number of scores, and {{fn:total}} to return their sum. Make {{v:vessel}} from {{fn:Scores}} and add {{n:7}}, {{n:8}} and {{n:10}}. Print {{s:\"count:\"}} with {{fn:s.count}} and {{s:\"total:\"}} with {{fn:s.total}} so the output is {{out:count: 3\ntotal: 25}}.",
    "expected": "count: 3\ntotal: 25",
    "hint": "In add, append the score to self.scores. count returns len(self.scores). total returns sum(self.scores).",
    "require": {
      "re": /(?=[\s\S]*class\s+Scores)(?=[\s\S]*self\.scores\s*=\s*\[\s*\])(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*score\s*\))(?=[\s\S]*self\.scores\.append\s*\(\s*score\s*\))(?=[\s\S]*def\s+count\s*\(\s*self\s*\))(?=[\s\S]*return\s+len\s*\(\s*self\.scores\s*\))(?=[\s\S]*def\s+total\s*\(\s*self\s*\))(?=[\s\S]*return\s+sum\s*\(\s*self\.scores\s*\))(?=[\s\S]*vessel\.add\s*\(\s*7\s*\))(?=[\s\S]*vessel\.add\s*\(\s*8\s*\))(?=[\s\S]*vessel\.add\s*\(\s*10\s*\))(?=[\s\S]*"count:")(?=[\s\S]*"total:")/,
      "message": "Write the scores list, add, count and total, then add 7, 8 and 10 and print both values."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "notebook with a page rule",
    "intro": "No new words. Build your own notebook and catch the page rule.",
    "task": "Define class {{fn:Notebook}} with {{fn:__init__}} taking {{v:self}}, {{v:owner}} and {{v:pages}} defaulting to {{n:40}}. When {{v:pages}} is below {{n:1}}, raise a {{fn:ValueError}} with {{s:\"pages must be 1 or more\"}}. Store both values on {{v:self}}. Add {{fn:add_pages}} taking {{v:amount}} that adds it to {{v:self.pages}}, and {{fn:__repr__}} returning text shaped like {{s:\"Notebook('Ade', 47)\"}}. Pick your own owner name, page count of at least {{n:1}} and amount to add. Make a notebook with your choices, call {{fn:add_pages}} with your amount and print it. Then try making a notebook for another owner name you pick with {{n:0}} pages, catch {{fn:ValueError}} as {{v:err}} and print {{s:\"caught:\"}} with {{v:err}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Notebook)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*\w+\s*,\s*\w+\s*=\s*40\s*\))(?=[\s\S]*pages\s*<\s*1)(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*def\s+add_pages)(?=[\s\S]*def\s+__repr__)(?=[\s\S]*except\s+ValueError)/,
      "message": "Write Notebook with default pages 40 and the page rule, add_pages, __repr__ and the ValueError catch."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "bank account: deposit and withdraw",
    "ref": {
      "title": "account methods",
      "text": "A class can keep a balance and offer methods for it. deposit adds money.",
      "code": "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n    def withdraw(self, amount):\n        self.balance = self.balance - amount\na = Account(10)\na.deposit(5)\na.withdraw(3)\nprint(a.balance)",
      "line": "A class can keep a balance and offer methods for it"
    },
    "lesson": {
      "lead": "A bank account is a natural class: the balance is data, and deposit and withdraw are the methods that change it. Make one account, deposit, withdraw, and read the balance.",
      "steps": [
        "Store a starting balance in __init__.",
        "Write deposit to add the amount to self.balance.",
        "Write withdraw to subtract the amount from self.balance."
      ],
      "code": "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n\n    def withdraw(self, amount):\n        self.balance = self.balance - amount\n\na = Account(10)\na.deposit(15)\na.withdraw(4)\nprint(\"balance:\", a.balance)",
      "tip": "Both methods update self.balance. The object keeps the new value after each call.",
      "output": "balance: 21"
    },
    "task": "Define class {{fn:Account}} with {{fn:__init__}} taking {{v:self}} and {{v:balance}} defaulting to {{n:0}}. Add {{fn:deposit}} to add its amount to {{v:self.balance}} and {{fn:withdraw}} to subtract its amount. Make {{v:a}} from {{fn:Account}} with {{n:25}}, call {{fn:a.deposit}} with {{n:15}} and {{fn:a.withdraw}} with {{n:9}}, then print {{s:\"balance:\"}} with {{v:a.balance}} so the output is {{out:balance: 31}}.",
    "expected": "balance: 31",
    "hint": "deposit adds amount to self.balance; withdraw subtracts it. Print the final balance after both calls.",
    "require": {
      "re": /(?=[\s\S]*class\s+Account)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*balance\s*=\s*0\s*\))(?=[\s\S]*self\.balance\s*=\s*balance)(?=[\s\S]*def\s+deposit\s*\(\s*self\s*,\s*amount\s*\))(?=[\s\S]*self\.balance\s*=\s*self\.balance\s*\+\s*amount)(?=[\s\S]*def\s+withdraw\s*\(\s*self\s*,\s*amount\s*\))(?=[\s\S]*self\.balance\s*=\s*self\.balance\s*-\s*amount)(?=[\s\S]*a\s*=\s*Account\s*\(\s*25\s*\))(?=[\s\S]*a\.deposit\s*\(\s*15\s*\))(?=[\s\S]*a\.withdraw\s*\(\s*9\s*\))(?=[\s\S]*"balance:")(?=[\s\S]*a\.balance)/,
      "message": "Write both methods, then deposit 15 and withdraw 9 on an account starting at 25."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "a rule that stops a negative balance",
    "ref": {
      "title": "raise and catch",
      "text": "A method can refuse a bad change by raising ValueError. In withdraw, if amount is more than the balance, raise ValueError and leave the balance unchanged.",
      "code": "def withdraw(self, amount):\n    if amount > self.balance:\n        raise ValueError(\"not enough money\")\n    self.balance = self.balance - amount\ntry:\n    a.withdraw(30)\nexcept ValueError as my_packet:\n    print(\"caught:\", my_packet)",
      "line": "A method can refuse a bad change by raising ValueError"
    },
    "lesson": {
      "lead": "Add a rule: withdraw cannot take more than the balance. Check before you change anything. Raise ValueError if the rule is broken, so the balance stays the same.",
      "steps": [
        "Check amount > self.balance before subtracting.",
        "Raise ValueError with a clear message when the check fails.",
        "Try a withdraw that is too large inside try/except and print the balance."
      ],
      "code": "class Account:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance = self.balance + amount\n\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError(\"not enough money\")\n        self.balance = self.balance - amount\n\na = Account(10)\na.deposit(5)\ntry:\n    a.withdraw(30)\nexcept ValueError as my_bundle:\n    print(\"caught:\", my_bundle)\nprint(\"balance:\", a.balance)",
      "tip": "The check runs first. When the rule fails, the method stops before it subtracts.",
      "output": "caught: not enough money\nbalance: 15"
    },
    "task": "Define class {{fn:Account}} with {{fn:__init__}} taking {{v:self}} and {{v:balance}} defaulting to {{n:0}}, plus {{fn:deposit}} and {{fn:withdraw}}. The {{fn:withdraw}} method must raise a {{fn:ValueError}} with {{s:\"not enough money\"}} when the amount is above {{v:self.balance}}, before subtracting it. Make {{v:a}} from {{fn:Account}} with {{n:12}}, call {{fn:a.deposit}} with {{n:6}}, then try {{fn:a.withdraw}} with {{n:40}} and catch {{fn:ValueError}} as {{v:container}} to print {{s:\"caught:\"}} with {{v:container}}. Print {{s:\"balance:\"}} with {{v:a.balance}} so the output is {{out:caught: not enough money\nbalance: 18}}.",
    "expected": "caught: not enough money\nbalance: 18",
    "hint": "Check amount > self.balance before subtracting. Put a.withdraw(40) inside try so the program continues after the error.",
    "require": {
      "re": /(?=[\s\S]*class\s+Account)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*balance\s*=\s*0\s*\))(?=[\s\S]*def\s+withdraw\s*\(\s*self\s*,\s*amount\s*\))(?=[\s\S]*amount\s*>\s*self\.balance)(?=[\s\S]*raise\s+ValueError\s*\(\s*"not enough money"\s*\))(?=[\s\S]*self\.balance\s*=\s*self\.balance\s*-\s*amount)(?=[\s\S]*a\s*=\s*Account\s*\(\s*12\s*\))(?=[\s\S]*a\.deposit\s*\(\s*6\s*\))(?=[\s\S]*a\.withdraw\s*\(\s*40\s*\))(?=[\s\S]*except\s+ValueError\s+as\s+container)(?=[\s\S]*"caught:")(?=[\s\S]*"balance:")/,
      "message": "Add the withdraw check, show a failed withdraw, and print the unchanged balance."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "compare two objects by one field",
    "ref": {
      "title": "compare by method",
      "text": "A method can compare one object with another by one field. team and returns True or False.",
      "code": "class Player:\n    def __init__(self, name, team):\n        self.name = name\n        self.team = team\n    def same_team(self, other):\n        return self.team == other.team\np1 = Player(\"Ada\", \"scarlet\")\np2 = Player(\"Sam\", \"scarlet\")\nprint(p1.same_team(p2))",
      "line": "A method can compare one object with another by one field"
    },
    "lesson": {
      "lead": "A method can take another object and compare one field. Put the other object in a parameter such as other. Use self.field == other.field, then return True or False.",
      "steps": [
        "Add a method that takes self and other.",
        "Compare one field on self with the same field on other.",
        "Make two objects and print the result of the method."
      ],
      "code": "class Player:\n    def __init__(self, name, team):\n        self.name = name\n        self.team = team\n\n    def same_team(self, other):\n        return self.team == other.team\n\np1 = Player(\"Ada\", \"scarlet\")\np2 = Player(\"Sam\", \"scarlet\")\np3 = Player(\"Lee\", \"teal\")\nprint(\"p1 and p2:\", p1.same_team(p2))\nprint(\"p1 and p3:\", p1.same_team(p3))",
      "tip": "The method reads the field on both objects. It does not need the names to match.",
      "output": "p1 and p2: True\np1 and p3: False"
    },
    "task": "Define class {{fn:Book}} with {{fn:__init__}} storing {{v:title}} and {{v:pages}} on {{v:self}}, and a method {{fn:same_length}} that takes another book and returns whether their page counts are equal. Make {{v:b1}} with {{s:\"a\"}} and {{n:100}}, {{v:b2}} with {{s:\"b\"}} and {{n:100}}, and {{v:b3}} with {{s:\"c\"}} and {{n:80}}. Print the comparison of {{v:b1}} with {{v:b2}} and then with {{v:b3}} so the output is {{out:true\nfalse}}.",
    "expected": "true\nfalse",
    "hint": "Inside same_length, return self.pages == other.pages. Print b1.same_length(b2) and b1.same_length(b3).",
    "require": {
      "re": /(?=[\s\S]*class\s+Book)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*title\s*,\s*pages\s*\))(?=[\s\S]*self\.title\s*=\s*title)(?=[\s\S]*self\.pages\s*=\s*pages)(?=[\s\S]*def\s+same_length\s*\(\s*self\s*,\s*other\s*\))(?=[\s\S]*return\s+self\.pages\s*==\s*other\.pages)(?=[\s\S]*b1\s*=\s*Book\s*\(\s*"a"\s*,\s*100\s*\))(?=[\s\S]*b2\s*=\s*Book\s*\(\s*"b"\s*,\s*100\s*\))(?=[\s\S]*b3\s*=\s*Book\s*\(\s*"c"\s*,\s*80\s*\))(?=[\s\S]*b1\.same_length\s*\(\s*b2\s*\))(?=[\s\S]*b1\.same_length\s*\(\s*b3\s*\))/,
      "message": "Write same_length that compares self.pages with other.pages, then call it twice."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "sorted() with a key",
    "ref": {
      "title": "sort objects",
      "text": "sorted() can sort objects by one field. Give it a key function that returns the field. lambda p: p.score is a short function. reverse=True puts the largest first.",
      "code": "players = [Player(\"Ada\", 7), Player(\"Sam\", 3), Player(\"Lee\", 9)]\nordered = sorted(players, key=lambda p: p.score, reverse=True)\nprint([p.name for p in ordered])\nprint(ordered[0].name)",
      "line": "sorted() can sort objects by one field"
    },
    "lesson": {
      "lead": "sorted() can sort objects by one field. Give it a key function that returns the field. lambda p: p.score is a short function. reverse=True puts the largest first.",
      "steps": [
        "Make a list of objects with a numeric field.",
        "Call sorted with key=lambda and the field.",
        "Print the names in the new order."
      ],
      "code": "class Player:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n\nplayers = [Player(\"Ada\", 7), Player(\"Sam\", 3), Player(\"Lee\", 9)]\nordered = sorted(players, key=lambda p: p.score, reverse=True)\nprint([p.name for p in ordered])\nprint(ordered[0].name)",
      "tip": "sorted returns a new list. The original players list keeps its order.",
      "output": "['Lee', 'Ada', 'Sam']\nLee"
    },
    "task": "Define class {{fn:City}} with {{fn:__init__}} storing {{v:name}} and {{v:population}} on {{v:self}}. Make {{v:cities}} a list holding {{fn:City}} with {{s:\"A\"}} and {{n:90}}, {{fn:City}} with {{s:\"B\"}} and {{n:30}}, and {{fn:City}} with {{s:\"C\"}} and {{n:60}}. Sort them into {{v:ordered}} with {{fn:sorted}} using a key that reads population, largest first. Print the list of names, then the first city name and population so the output is {{out:['a', 'c', 'b']\na 90}}.",
    "expected": "['a', 'c', 'b']\na 90",
    "hint": "Use sorted(cities, key=lambda c: c.population, reverse=True). Print [c.name for c in ordered], then ordered[0].name and ordered[0].population.",
    "require": {
      "re": /(?=[\s\S]*class\s+City)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*population\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.population\s*=\s*population)(?=[\s\S]*cities\s*=\s*\[\s*City\s*\(\s*"A"\s*,\s*90\s*\)\s*,\s*City\s*\(\s*"B"\s*,\s*30\s*\)\s*,\s*City\s*\(\s*"C"\s*,\s*60\s*\)\s*\])(?=[\s\S]*ordered\s*=\s*sorted\s*\(\s*cities\s*,\s*key\s*=\s*lambda\s+c\s*:\s*c\.population\s*,\s*reverse\s*=\s*True\s*\))(?=[\s\S]*print\s*\(\s*\[\s*c\.name\s+for\s+c\s+in\s+ordered\s*\]\s*\))(?=[\s\S]*print\s*\(\s*ordered\s*\[\s*0\s*\]\.name\s*,\s*ordered\s*\[\s*0\s*\]\.population\s*\))/,
      "message": "Sort the cities by population in descending order, then print the name list and the first city."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "your own basket total property",
    "ref": {
      "title": "property",
      "text": "A property runs a method when you read it like data. Put @property above the method.",
      "code": "class Cart:\n    def __init__(self, prices=None):\n        self.prices = [] if prices is None else prices\n    @property\n    def total(self):\n        return sum(self.prices)\ncart = Cart([4, 6])\nprint(cart.total)",
      "line": "A property runs a method when you read it like data"
    },
    "lesson": {
      "lead": "A value that can be computed from other data does not need its own slot. @property lets you read a method like a field. Read it without parentheses. The total is always current.",
      "steps": [
        "Store the list on self in __init__.",
        "Add @property above a method that computes the total.",
        "Read the value like a field, then change the list and read it again."
      ],
      "code": "class Cart:\n    def __init__(self, prices=None):\n        self.prices = [] if prices is None else prices\n\n    @property\n    def total(self):\n        return sum(self.prices)\n\n    @property\n    def count(self):\n        return len(self.prices)\n\ncart = Cart([4, 6])\nprint(\"count:\", cart.count)\nprint(\"total:\", cart.total)\ncart.prices.append(10)\nprint(\"new total:\", cart.total)",
      "tip": "Read a property without parentheses. After you append to the list, the next read shows the new total.",
      "output": "count: 2\ntotal: 10\nnew total: 20"
    },
    "task": "Define class {{fn:Basket}} with {{fn:__init__}} storing your own list of at least two prices on {{v:self.prices}}, and a computed property {{fn:total}} that returns their sum. Make a basket with your own prices, print its total, append one more price of your choice to {{v:basket.prices}}, then print the new total. Use {{fn:print}} for both lines.",
    "expected": "",
    "hint": "Use @property above def total(self) and return sum(self.prices). Append a new price, then read basket.total again.",
    "require": {
      "re": /(?=[\s\S]*class\s+Basket)(?=[\s\S]*@property)(?=[\s\S]*def\s+total\s*\(\s*self)(?=[\s\S]*append\s*\()/,
      "message": "Use @property above def total(self), store prices on self, append one price and print the total twice."
    },
    "intro": "A property computes a value from the object's data. Pick your own prices and watch the total change.",
    "open": true
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "tank with a half property",
    "intro": "No new words. Fill and drain your own tank and catch a bad drain.",
    "task": "Define class {{fn:Tank}} with {{fn:__init__}} taking {{v:self}} and {{v:litres}} defaulting to {{n:0}}, plus {{fn:fill}} and {{fn:drain}}. The {{fn:drain}} method must raise a {{fn:ValueError}} with {{s:\"not enough water\"}} when the amount is above {{v:self.litres}}. Add a computed property {{fn:half}} returning {{v:self.litres}} divided by {{n:2}}. Pick your own starting litres, amount to fill and too-large amount to drain. Make a tank with your starting litres, fill it with your amount, then try to drain your too-large amount and catch {{fn:ValueError}} as {{v:err}} to print {{s:\"caught:\"}} with {{v:err}}. Print the litres after {{s:\"litres:\"}} and the half value after {{s:\"half:\"}}. Pick your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Tank)(?=[\s\S]*def\s+__init__)(?=[\s\S]*def\s+fill)(?=[\s\S]*def\s+drain)(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*@property)(?=[\s\S]*def\s+half)(?=[\s\S]*except\s+ValueError)/,
      "message": "Write class Tank with fill, drain, the ValueError rule, a half property and the catch."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "when a class is too much",
    "ref": {
      "title": "dict and two functions",
      "text": "A class is not always needed. For one record used in one place, a dict and two plain functions are shorter and clear.",
      "code": "scores = {\"math\": [70, 80], \"art\": [90]}\ndef total(values):\n    return sum(values)\ndef average(values):\n    return sum(values) / len(values)\nprint(total(scores[\"math\"]), average(scores[\"math\"]))",
      "line": "A class is not always needed"
    },
    "lesson": {
      "lead": "A class is a tool, not a rule. When the job is one dict and two small functions, a class adds extra lines. Plain functions are enough. Look at the data and the job first.",
      "steps": [
        "Make a dict that holds lists of numbers.",
        "Write two plain functions that take a list and return a value.",
        "Print the results and note that no class is needed here."
      ],
      "code": "scores = {\"math\": [70, 80], \"art\": [90, 100]}\n\ndef total(values):\n    return sum(values)\n\ndef average(values):\n    return sum(values) / len(values)\n\nprint(\"math total:\", total(scores[\"math\"]))\nprint(\"math average:\", average(scores[\"math\"]))\nprint(\"two functions and a dict are enough\")",
      "tip": "No object needs to remember state here. The functions take the data and return the answer.",
      "output": "math total: 150\nmath average: 75.0\ntwo functions and a dict are enough"
    },
    "task": "Make a dict called {{v:temps}} with keys {{s:\"morning\"}} and {{s:\"evening\"}} holding the lists {{n:12}} and {{n:15}}, and {{n:10}} and {{n:14}}. Define {{fn:low}} to return the smallest number in a list and {{fn:high}} to return the largest. Print the morning low and high values so the output is {{out:morning low: 12 high: 15}}.",
    "expected": "morning low: 12 high: 15",
    "hint": "low returns min(values) and high returns max(values). Print \"morning low:\", low(temps[\"morning\"]), \"high:\", high(temps[\"morning\"]).",
    "require": {
      "re": /(?=[\s\S]*temps\s*=\s*\{)(?=[\s\S]*"morning"\s*:\s*\[\s*12\s*,\s*15\s*\])(?=[\s\S]*def\s+low\s*\(\s*values\s*\))(?=[\s\S]*return\s+min\s*\(\s*values\s*\))(?=[\s\S]*def\s+high\s*\(\s*values\s*\))(?=[\s\S]*return\s+max\s*\(\s*values\s*\))(?=[\s\S]*"morning low:")(?=[\s\S]*"high:")(?=[\s\S]*low\s*\(\s*temps\s*\[\s*"morning"\s*\]\s*\))(?=[\s\S]*high\s*\(\s*temps\s*\[\s*"morning"\s*\]\s*\))/,
      "message": "Write the temps dict and both functions, then print the morning low and high."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "a plain rule to pick",
    "ref": {
      "title": "class or functions",
      "text": "Use a class when one thing has data and several rules that change or guard that data, especially when you make many of them.",
      "code": "one = {\"name\": \"pen\", \"price\": 2}\nprint(\"one record: dict is enough:\", one[\"name\"])\nclass Counter:\n    def __init__(self):\n        self.count = 0\n    def add(self):\n        self.count = self.count + 1\na = Counter()\nmy_tub = Counter()\na.add()\nmy_tub.add()\nprint(\"many objects:\", a.count, my_tub.count)",
      "line": "Use a class when one thing has data and several rules that change or guard that data,…"
    },
    "lesson": {
      "lead": "How do you pick between a class and plain functions? Look at how many things share the same rules. One record used once is fine as a dict and function. Many objects that must keep their own changing data fit a class.",
      "steps": [
        "Show a one-record dict for the simple case.",
        "Show a class with a method that changes state for the repeated case.",
        "Print both choices side by side."
      ],
      "code": "one_record = {\"name\": \"pen\", \"price\": 2}\nprint(\"one record: dict is enough:\", one_record[\"name\"])\n\nclass Counter:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count = self.count + 1\n\na = Counter()\nmy_crate = Counter()\na.add()\nmy_crate.add()\nmy_crate.add()\nprint(\"many objects: class keeps each count:\", a.count, my_crate.count)",
      "tip": "One simple record does not need a class. Many objects with their own state do.",
      "output": "one record: dict is enough: pen\nmany objects: class keeps each count: 1 2"
    },
    "task": "In one printed line in your own words, give one job where a dict and plain functions are enough and one job where a class is the better fit. Use {{fn:print}}.",
    "expected": "",
    "hint": "For example: print(\"a single record is fine as a dict; many counters with their own state suit a class\").",
    "require": {
      "re": /print\s*\(/,
      "message": "Use print() to show your one-line answer."
    },
    "open": true
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "dataclass in three lines",
    "ref": {
      "title": "dataclass",
      "text": "from dataclasses import dataclass. Put @dataclass above the class and list fields with types.",
      "code": "from dataclasses import dataclass\n@dataclass\nclass Settings:\n    rate: float = 0.1\n    debug: bool = False\ns = Settings(rate=0.2)\nprint(s)",
      "line": "From dataclasses import dataclass"
    },
    "lesson": {
      "lead": "A dataclass is a short way to write a class that mostly holds data. Python writes __init__ and __repr__ from the field list. You write the fields once and get both methods free.",
      "steps": [
        "Import dataclass from the dataclasses module.",
        "Add @dataclass above the class.",
        "List each field with a type and, if needed, a default."
      ],
      "code": "from dataclasses import dataclass\n\n@dataclass\nclass Settings:\n    rate: float = 0.1\n    debug: bool = False\n\na = Settings()\nmy_spool = Settings(rate=0.2, debug=True)\nprint(a)\nprint(my_spool.rate, my_spool.debug)",
      "tip": "No __init__ and no __repr__ are written by hand. The field list makes them.",
      "output": "Settings(rate=0.1, debug=False)\n0.2 True"
    },
    "task": "Use the {{fn:dataclass}} decorator from the dataclasses module to define a class {{fn:Server}} with a text field {{v:host}} and an integer field {{v:port}} defaulting to {{n:8080}}. Make {{v:bundle}} from {{fn:Server}} with {{s:\"local\"}} and print it. Make {{v:packet}} from {{fn:Server}} with {{s:\"remote\"}} and {{n:9000}} and print its host and port so the output is {{out:server(host='local', port=8080)\nremote 9000}}.",
    "expected": "server(host='local', port=8080)\nremote 9000",
    "hint": "Import dataclass, write @dataclass, then fields host: str and port: int = 8080. The dataclass makes the repr for you.",
    "require": {
      "re": /(?=[\s\S]*from\s+dataclasses\s+import\s+dataclass)(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Server)(?=[\s\S]*host\s*:\s*str)(?=[\s\S]*port\s*:\s*int\s*=\s*8080)(?=[\s\S]*bundle\s*=\s*Server\s*\(\s*"local"\s*\))(?=[\s\S]*print\s*\(\s*bundle\s*\))(?=[\s\S]*packet\s*=\s*Server\s*\(\s*"remote"\s*,\s*9000\s*\))(?=[\s\S]*print\s*\(\s*packet\.host\s*,\s*packet\.port\s*\))/,
      "message": "Import dataclass, list both fields with the port default, then make one server with the default and one with 9000."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "a dataclass for one row",
    "ref": {
      "title": "row dataclass",
      "text": "A dataclass can hold one row of a table. Each field is one column, such as name: str and score: int.",
      "code": "@dataclass\nclass Row:\n    name: str\n    score: int\nrow = Row(\"Ada\", 8)\nprint(row.name, row.score)",
      "line": "A dataclass can hold one row of a table"
    },
    "lesson": {
      "lead": "One row of a table has named columns. A dataclass with one field per column is a clear way to hold it. Make one row object and read its fields.",
      "steps": [
        "Write a dataclass with one field for each column.",
        "Give each field a type.",
        "Make one object and read its fields with dots."
      ],
      "code": "from dataclasses import dataclass\n\n@dataclass\nclass Row:\n    name: str\n    score: int\n\nmy_reel = Row(\"Ada\", 8)\nprint(my_reel)\nprint(\"name:\", my_reel.name)\nprint(\"score:\", my_reel.score)",
      "tip": "The field order in the class is the order you pass values. Row(\"Ada\", 8) sets name then score.",
      "output": "Row(name='Ada', score=8)\nname: Ada\nscore: 8"
    },
    "task": "Use the {{fn:dataclass}} decorator to define a class {{fn:Drink}} with fields {{v:name}} as text, {{v:price}} as a decimal number and {{v:size}} as an integer. Make {{v:carrier}} from {{fn:Drink}} with {{s:\"tea\"}}, {{n:1.5}} and {{n:2}}. Print {{v:carrier}}, then print {{s:\"total:\"}} with its price times its size so the output is {{out:drink(name='tea', price=1.5, size=2)\ntotal: 3.0}}.",
    "expected": "drink(name='tea', price=1.5, size=2)\ntotal: 3.0",
    "hint": "List holder: str, price: float and size: int in that order. Make carrier = Drink(\"tea\", 1.5, 2), print carrier, then print total: and carrier.price * carrier.size.",
    "require": {
      "re": /(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Drink)(?=[\s\S]*name\s*:\s*str)(?=[\s\S]*price\s*:\s*float)(?=[\s\S]*size\s*:\s*int)(?=[\s\S]*carrier\s*=\s*Drink\s*\(\s*"tea"\s*,\s*1\.5\s*,\s*2\s*\))(?=[\s\S]*print\s*\(\s*carrier\s*\))(?=[\s\S]*"total:")(?=[\s\S]*carrier\.price\s*\*\s*carrier\.size)/,
      "message": "Write the three typed fields, make one row, then print it and the price times size."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "a list of rows from table rows",
    "ref": {
      "title": "list of rows",
      "text": "A list of dataclasses holds a table. Build it by looping over plain rows and making one object for each row.",
      "code": "raw = [(\"Ada\", 8), (\"Sam\", 5), (\"Lee\", 7)]\nrows = [Row(my_signal, score) for my_signal, score in raw]\nprint(rows)\nprint([my_badge.score for my_badge in rows])",
      "line": "A list of dataclasses holds a table"
    },
    "lesson": {
      "lead": "A table is a list of Row objects. Start with plain rows, then make one object per row. Now each row has named fields you can read in a loop or a comprehension.",
      "steps": [
        "Define a dataclass with the column fields.",
        "Start with a list of plain rows.",
        "Build a list of objects with a comprehension, then read a field from each."
      ],
      "code": "from dataclasses import dataclass\n\n@dataclass\nclass Row:\n    my_lantern: str\n    score: int\n\nraw = [(\"Ada\", 8), (\"Sam\", 5), (\"Lee\", 7)]\nrows = [Row(my_lantern, score) for my_lantern, score in raw]\nprint(rows)\nprint(\"scores:\", [my_beacon.score for my_beacon in rows])\nprint(\"count:\", len(rows))",
      "tip": "Each pair in raw becomes one Row. The list of rows prints with the free repr.",
      "output": "[Row(name='Ada', score=8), Row(name='Sam', score=5), Row(name='Lee', score=7)]\nscores: [8, 5, 7]\ncount: 3"
    },
    "task": "Use the {{fn:dataclass}} decorator to define a class {{fn:Book}} with fields {{v:title}} as text and {{v:pages}} as an integer. Set {{v:caddy}} to the pairs {{s:\"Dune\"}} with {{n:500}} and {{s:\"Emma\"}} with {{n:300}}. Build {{v:books}} as a list of {{fn:Book}} objects from {{v:caddy}}. Print {{v:books}}, then print {{s:\"titles:\"}} with its titles and {{s:\"total:\"}} with the total pages so the output is {{out:[book(title='dune', pages=500), book(title='emma', pages=300)]\ntitles: ['dune', 'emma']\ntotal: 800}}.",
    "expected": "[book(title='dune', pages=500), book(title='emma', pages=300)]\ntitles: ['dune', 'emma']\ntotal: 800",
    "hint": "Build books = [Book(title, pages) for title, pages in caddy]. Print books, then the titles list, then sum(b.pages for b in books).",
    "require": {
      "re": /(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Book)(?=[\s\S]*title\s*:\s*str)(?=[\s\S]*pages\s*:\s*int)(?=[\s\S]*caddy\s*=\s*\[\s*\(\s*"Dune"\s*,\s*500\s*\)\s*,\s*\(\s*"Emma"\s*,\s*300\s*\)\s*\])(?=[\s\S]*books\s*=\s*\[\s*Book\s*\(\s*title\s*,\s*pages\s*\)\s+for\s+title\s*,\s*pages\s+in\s+caddy\s*\])(?=[\s\S]*print\s*\(\s*books\s*\))(?=[\s\S]*"titles:")(?=[\s\S]*"total:")(?=[\s\S]*sum\s*\(\s*b\.pages\s+for\s+b\s+in\s+books\s*\))/,
      "message": "Build the books list from caddy, then print the list, the titles and the total."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "books by genre and length",
    "intro": "No new words. Summarise your own dataclass books by genre and page cut.",
    "task": "Use the {{fn:dataclass}} decorator to define a class {{fn:Book}} with fields {{v:title}}, {{v:genre}} and {{v:pages}}, typed as text, text and integer. Pick your own three books: title, genre and pages. Include at least one book with genre {{s:\"scifi\"}} and choose your own whole-number page cut. Set {{v:raw}} to triples of your book title, genre and pages. Build {{v:books}} from {{v:raw}} with a list comprehension. Print {{v:books}}, then print {{s:\"scifi pages:\"}} with the total pages for scifi books and {{s:\"long titles:\"}} with the titles of books over your cut. Pick your own books and cut.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Book)(?=[\s\S]*title\s*:\s*str)(?=[\s\S]*genre\s*:\s*str)(?=[\s\S]*pages\s*:\s*int)(?=[\s\S]*print\s*\(\s*books\s*\))(?=[\s\S]*scifi pages:)(?=[\s\S]*long titles:)/,
      "message": "Write the dataclass Book with typed fields, build the list, print it and report scifi pages and long titles."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "from dataclasses to a Pandas table",
    "ref": {
      "title": "dataclasses to DataFrame",
      "text": "Turn a list of dataclasses into a Pandas table. DataFrame on the list.",
      "code": "import pandas as pd\nfrom dataclasses import dataclass, asdict\nrows = [Row(\"Ada\", 8), Row(\"Sam\", 5)]\nmy_medal = pd.DataFrame([asdict(my_ticket) for my_ticket in rows])\nprint(my_medal)\nprint(my_medal[\"score\"].mean())\nprint(my_medal[my_medal[\"score\"] > 5])",
      "line": "Turn a list of dataclasses into a Pandas table"
    },
    "lesson": {
      "lead": "Pandas turns rows into a table. Convert each dataclass with asdict so its fields become columns. Then a mean and a filter work as usual on the table.",
      "steps": [
        "Define a small row dataclass.",
        "Convert the rows with asdict and make a DataFrame.",
        "Print the table, the mean of one column, and a filtered table."
      ],
      "code": "import pandas as pd\nfrom dataclasses import dataclass, asdict\n\n@dataclass\nclass Row:\n    name: str\n    score: int\n\nrows = [Row(\"Ada\", 8), Row(\"Sam\", 5), Row(\"Lee\", 7)]\nmy_token = pd.DataFrame([asdict(my_coin) for my_coin in rows])\nprint(my_token)\nprint(\"mean:\", my_token[\"score\"].mean())\nprint(my_token[my_token[\"score\"] >= 7])",
      "tip": "The filter keeps only the rows where the test is True. Mean and filter both read the same column.",
      "output": "  name  score\n0  Ada      8\n1  Sam      5\n2  Lee      7\nmean: 6.666666666666667\n  name  score\n0  Ada      8\n2  Lee      7"
    },
    "task": "Import pandas as {{v:pd}} and import {{fn:dataclass}} and {{fn:asdict}} from dataclasses. Use {{fn:dataclass}} to define {{fn:Product}} with fields {{v:name}} as text and {{v:qty}} as an integer. Set {{v:cabinet}} to the pairs {{s:\"pen\"}} with {{n:4}}, {{s:\"book\"}} with {{n:2}} and {{s:\"bag\"}} with {{n:6}}. Build {{v:products}} from {{v:cabinet}}, then make {{v:chest}} from {{fn:pd.DataFrame}} using {{fn:asdict}} on each product. Print {{v:chest}}, then its mean qty rounded to {{n:2}} places, then only the rows with qty at least {{n:4}} so the output is {{out:name qty\n0 pen 4\n1 book 2\n2 bag 6\nmean: 4.0\nname qty\n0 pen 4\n2 bag 6}}.",
    "expected": "name qty\n0 pen 4\n1 book 2\n2 bag 6\nmean: 4.0\nname qty\n0 pen 4\n2 bag 6",
    "hint": "Make chest = pd.DataFrame([asdict(p) for p in products]). Print chest, print mean: and round(chest[\"qty\"].mean(), 2), then print chest[chest[\"qty\"] >= 4].",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*from\s+dataclasses\s+import\s+dataclass\s*,\s*asdict)(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Product)(?=[\s\S]*name\s*:\s*str)(?=[\s\S]*qty\s*:\s*int)(?=[\s\S]*cabinet\s*=\s*\[)(?=[\s\S]*products\s*=\s*\[)(?=[\s\S]*pd\.DataFrame\s*\(\s*\[\s*asdict\s*\(\s*p\s*\)\s+for\s+p\s+in\s+products\s*\]\s*\))(?=[\s\S]*print\s*\(\s*chest\s*\))(?=[\s\S]*"mean:")(?=[\s\S]*round\s*\(\s*chest\s*\[\s*"qty"\s*\]\.mean\s*\(\s*\)\s*,\s*2\s*\))(?=[\s\S]*chest\s*\[\s*chest\s*\[\s*"qty"\s*\]\s*>=\s*4\s*\])/,
      "message": "Build the DataFrame with asdict, then print the table, the rounded mean and the filtered rows."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "a method that returns a dict row",
    "ref": {
      "title": "method to dict",
      "text": "Add a method that returns the object as a plain dict. The keys become column names. Make a DataFrame from the list of dicts.",
      "code": "def to_dict(self):\n    return {\"name\": self.name, \"price\": self.price}\nitems = [Item(\"pen\", 2), Item(\"book\", 5)]\nmain_gadget = pd.DataFrame([item.to_dict() for item in items])\nprint(main_gadget)",
      "line": "Add a method that returns the object as a plain dict"
    },
    "lesson": {
      "lead": "Add a method that returns the object as a plain dict. The keys become column names. Make a DataFrame from the list of dicts.",
      "steps": [
        "Add a to_dict method that returns one dict.",
        "Put each field on self as a value with its column name as the key.",
        "Make a list of dicts and give it to pd.DataFrame."
      ],
      "code": "import pandas as pd\n\nclass Item:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    def to_dict(self):\n        return {\"name\": self.name, \"price\": self.price}\n\nitems = [Item(\"pen\", 2), Item(\"book\", 5), Item(\"bag\", 8)]\nmy_stamp = pd.DataFrame([item.to_dict() for item in items])\nprint(my_stamp)\nprint(\"total:\", my_stamp[\"price\"].sum())",
      "tip": "The dict keys are the column names. One method gives every row the same shape.",
      "output": "   name  price\n0   pen      2\n1  book      5\n2   bag      8\ntotal: 15"
    },
    "task": "Import pandas as {{v:pd}}. Define class {{fn:Order}} with {{fn:__init__}} storing {{v:item}} and {{v:count}} on {{v:self}}, and a method {{fn:to_dict}} returning a dict with keys {{s:\"item\"}} and {{s:\"count\"}} mapped to the two fields. Set {{v:orders}} to a list holding {{fn:Order}} with {{s:\"tea\"}} and {{n:2}}, {{s:\"cake\"}} and {{n:4}}, and {{s:\"pie\"}} and {{n:6}}. Make {{v:trunk}} from {{fn:pd.DataFrame}} using {{fn:to_dict}} on each order. Print {{v:trunk}}, then print {{s:\"count mean:\"}} with the mean of the count column so the output is {{out:item count\n0 tea 2\n1 cake 4\n2 pie 6\ncount mean: 4.0}}.",
    "expected": "item count\n0 tea 2\n1 cake 4\n2 pie 6\ncount mean: 4.0",
    "hint": "to_dict returns {\"item\": self.item, \"count\": self.count}. Make trunk = pd.DataFrame([o.to_dict() for o in orders]), then print trunk and the mean of trunk[\"count\"].",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*class\s+Order)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*item\s*,\s*count\s*\))(?=[\s\S]*self\.item\s*=\s*item)(?=[\s\S]*self\.count\s*=\s*count)(?=[\s\S]*def\s+to_dict\s*\(\s*self\s*\))(?=[\s\S]*"item"\s*:\s*self\.item\s*,\s*"count"\s*:\s*self\.count)(?=[\s\S]*pd\.DataFrame\s*\(\s*\[\s*o\.to_dict\s*\(\s*\)\s+for\s+o\s+in\s+orders\s*\]\s*\))(?=[\s\S]*print\s*\(\s*trunk\s*\))(?=[\s\S]*"count mean:")(?=[\s\S]*trunk\s*\[\s*"count"\s*\]\.mean\s*\(\s*\))/,
      "message": "Write to_dict, build orders, make the DataFrame, then print the table and the count mean."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "a class that wraps NumPy",
    "ref": {
      "title": "wrap NumPy",
      "text": "values and offer simple readers. max() return a NumPy value.",
      "code": "import numpy as np\nclass Stats:\n    def __init__(self, values):\n        self.values = np.array(values)\n    def mean(self):\n        return float(self.values.mean())\n    def max_value(self):\n        return float(self.values.max())\ns = Stats([2, 4, 6])\nprint(s.mean(), s.max_value())",
      "line": "Values and offer simple readers"
    },
    "lesson": {
      "lead": "Wrap an array in a small class. Store it once with np.array, then methods return the mean and the maximum. The class keeps the array and hides the NumPy steps behind two clear methods.",
      "steps": [
        "Import numpy as np.",
        "Store np.array(values) on self in __init__.",
        "Write mean and max_value methods that use self.values."
      ],
      "code": "import numpy as np\n\nclass Stats:\n    def __init__(self, values):\n        self.values = np.array(values)\n\n    def mean(self):\n        return float(self.values.mean())\n\n    def max_value(self):\n        return float(self.values.max())\n\n    def count(self):\n        return int(self.values.size)\n\ns = Stats([2, 4, 6, 8])\nprint(\"count:\", s.count())\nprint(\"mean:\", s.mean())\nprint(\"max:\", s.max_value())",
      "tip": "The array lives on the object. Each method reads it and returns one number.",
      "output": "count: 4\nmean: 5.0\nmax: 8.0"
    },
    "task": "Import numpy as {{v:np}}. Define class {{fn:Numbers}} with {{fn:__init__}} storing an array made with {{fn:np.array}} from its values, a method {{fn:mean}} returning the array mean as a float, and a method {{fn:min_value}} returning the array minimum as a float. Make {{v:crate}} from {{fn:Numbers}} with the values {{n:4}}, {{n:8}} and {{n:12}}. Print {{s:\"mean:\"}} with {{fn:n.mean}} and {{s:\"min:\"}} with {{fn:n.min_value}} so the output is {{out:mean: 8.0 min: 4.0}}.",
    "expected": "mean: 8.0 min: 4.0",
    "hint": "Use self.values = np.array(values). Return float(self.values.mean()) and float(self.values.min()). Print both with labels on one line.",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*class\s+Numbers)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*values\s*\))(?=[\s\S]*self\.values\s*=\s*np\.array\s*\(\s*values\s*\))(?=[\s\S]*def\s+mean\s*\(\s*self\s*\))(?=[\s\S]*float\s*\(\s*self\.values\.mean\s*\(\s*\)\s*\))(?=[\s\S]*def\s+min_value\s*\(\s*self\s*\))(?=[\s\S]*float\s*\(\s*self\.values\.min\s*\(\s*\)\s*\))(?=[\s\S]*Numbers\s*\(\s*\[\s*4\s*,\s*8\s*,\s*12\s*\]\s*\))(?=[\s\S]*"mean:")(?=[\s\S]*"min:")(?=[\s\S]*crate\.mean\s*\(\s*\))(?=[\s\S]*crate\.min_value\s*\(\s*\))/,
      "message": "Write the NumPy wrapper with mean and min_value, then print both for the values."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "a class that scores one row",
    "ref": {
      "title": "score one row",
      "text": "A class can carry one rule for one row. Put the row data in __init__ and the rule in a method named score.",
      "code": "class StudyRow:\n    def __init__(self, name, hours, quiz):\n        self.name = name\n        self.hours = hours\n        self.quiz = quiz\n    def score(self):\n        return self.hours * 10 + self.quiz\nrow = StudyRow(\"Ada\", 3, 8)\nprint(row.name, row.score())",
      "line": "A class can carry one rule for one row"
    },
    "lesson": {
      "lead": "A class can hold one scoring rule and the data of one row. Put the fields in __init__ and the rule in a score method. One row gives one score.",
      "steps": [
        "Store the row fields on self in __init__.",
        "Write a score method that returns a number from self.",
        "Make one row object and print its name and score."
      ],
      "code": "class StudyRow:\n    def __init__(self, name, hours, quiz):\n        self.name = name\n        self.hours = hours\n        self.quiz = quiz\n\n    def score(self):\n        return self.hours * 10 + self.quiz\n\nrow = StudyRow(\"Ada\", 3, 8)\nprint(row.name, \"score:\", row.score())",
      "tip": "The score method uses self.hours and self.quiz. The rule lives in one place.",
      "output": "Ada score: 38"
    },
    "task": "Define class {{fn:Worker}} with {{fn:__init__}} storing {{v:name}} and {{v:hours}} on {{v:self}}, and a method {{fn:score}} returning the hours times {{n:3}}. Make {{v:basket}} from {{fn:Worker}} with {{s:\"Ada\"}} and {{n:5}}. Print the name and {{s:\"score:\"}} with {{fn:w.score}} so the output is {{out:ada score: 15}}.",
    "expected": "ada score: 15",
    "hint": "In score, return self.hours * 3. Make basket = Worker(\"Ada\", 5) and print basket.name, \"score:\", basket.score().",
    "require": {
      "re": /(?=[\s\S]*class\s+Worker)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*hours\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.hours\s*=\s*hours)(?=[\s\S]*def\s+score\s*\(\s*self\s*\))(?=[\s\S]*return\s+self\.hours\s*\*\s*3)(?=[\s\S]*Worker\s*\(\s*"Ada"\s*,\s*5\s*\))(?=[\s\S]*print\s*\(\s*basket\.name\s*,\s*"score:"\s*,\s*basket\.score\s*\(\s*\)\s*\))/,
      "message": "Write the score method that multiplies hours by 3, then make one worker and print it."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "score every row in a table",
    "ref": {
      "title": "score every row",
      "text": "To score every row, make one object per row, call the same method on each, and put the scores into a DataFrame. A list comprehension does this in one line.",
      "code": "rows = [Row(name, sales) for name, sales in raw]\nmain_holder = pd.DataFrame({\"name\": [main_carrier.name for main_carrier in rows], \"score\": [main_carrier.score() for main_carrier in rows]})\nprint(main_holder)\nprint(main_holder[\"score\"].mean())",
      "line": "To score every row, make one object per row, call the same method on each, and put the scores…"
    },
    "lesson": {
      "lead": "Reuse the same class for every row in a table. Make one object per row, call its method, and collect the values. Put the results in a DataFrame with a name column.",
      "steps": [
        "Define the Row class with the score rule.",
        "Make a list of Row objects from plain rows.",
        "Call score on each row and build a DataFrame from the results."
      ],
      "code": "import pandas as pd\n\nclass Row:\n    def __init__(self, name, sales):\n        self.name = name\n        self.sales = sales\n\n    def score(self):\n        return self.sales * 2\n\nmain_vessel = [(\"Ada\", 3), (\"Sam\", 5), (\"Lee\", 4)]\nrows = [Row(name, sales) for name, sales in main_vessel]\nmain_container = pd.DataFrame({\"name\": [main_bundle.name for main_bundle in rows], \"score\": [main_bundle.score() for main_bundle in rows]})\nprint(main_container)\nprint(\"mean score:\", main_container[\"score\"].mean())",
      "tip": "The list comprehension calls the method for every row. The DataFrame holds the names and scores.",
      "output": "  name  score\n0  Ada      6\n1  Sam     10\n2  Lee      8\nmean score: 8.0"
    },
    "task": "Import pandas as {{v:pd}}. Define class {{fn:Sale}} with {{fn:__init__}} storing {{v:name}} and {{v:units}} on {{v:self}}, and a method {{fn:score}} returning the units times {{n:5}}. Set {{v:tray}} to the pairs {{s:\"Ada\"}} with {{n:2}}, {{s:\"Sam\"}} with {{n:4}} and {{s:\"Lee\"}} with {{n:3}}. Build {{v:tub}} from {{v:tray}}, then make {{v:spool}} with columns {{s:\"name\"}} and {{s:\"score\"}} from the row fields and methods. Print {{v:spool}}, then print {{s:\"mean score:\"}} with the mean of the score column so the output is {{out:name score\n0 ada 10\n1 sam 20\n2 lee 15\nmean score: 15.0}}.",
    "expected": "name score\n0 ada 10\n1 sam 20\n2 lee 15\nmean score: 15.0",
    "hint": "Build tub = [Sale(name, units) for name, units in tray]. Make spool = pd.DataFrame({\"name\": [r.name for r in tub], \"score\": [r.score() for r in tub]}). Print spool and the mean score.",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*class\s+Sale)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*units\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.units\s*=\s*units)(?=[\s\S]*def\s+score\s*\(\s*self\s*\))(?=[\s\S]*return\s+self\.units\s*\*\s*5)(?=[\s\S]*tray\s*=\s*\[)(?=[\s\S]*tub\s*=\s*\[\s*Sale\s*\(\s*name\s*,\s*units\s*\)\s+for\s+name\s*,\s*units\s+in\s+tray\s*\])(?=[\s\S]*pd\.DataFrame\s*\(\s*\{)(?=[\s\S]*"name"\s*:\s*\[\s*r\.name\s+for\s+r\s+in\s+tub\s*\])(?=[\s\S]*"score"\s*:\s*\[\s*r\.score\s*\(\s*\)\s+for\s+r\s+in\s+tub\s*\])(?=[\s\S]*print\s*\(\s*spool\s*\))(?=[\s\S]*"mean score:")(?=[\s\S]*spool\s*\[\s*"score"\s*\]\.mean\s*\(\s*\))/,
      "message": "Build the sale tub and the DataFrame, then print the table and the mean score."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "runners table from objects",
    "intro": "No new words. Turn your own runners into a pandas table with a long flag.",
    "task": "Import pandas as {{v:pd}}. Define class {{fn:Runner}} with {{fn:__init__}} storing {{v:name}} and {{v:km}} on {{v:self}}, and a method {{fn:long}} returning whether the distance is at least {{n:10}}. Pick your own four runner names and distances, with at least one below {{n:10}} and one at least {{n:10}}. Set {{v:raw}} to pairs of your runner name and distance. Build {{v:runners}} from {{v:raw}}, then make {{v:df}} with columns {{s:\"name\"}}, {{s:\"km\"}} and {{s:\"long\"}} from the objects. Print {{v:df}}, then print {{s:\"long count:\"}} with the sum of the long column as an integer and {{s:\"total km:\"}} with the sum of the km column as an integer. Pick your own runners.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*class\s+Runner)(?=[\s\S]*def\s+long\s*\(\s*self)(?=[\s\S]*pd\.DataFrame)(?=[\s\S]*long count:)(?=[\s\S]*total km:)/,
      "message": "Write class Runner with the long method, build the DataFrame and print the long count and total km."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "reuse one class for two files of rows",
    "ref": {
      "title": "one class, two files",
      "text": "One class can serve two different files of rows. Write the class once and a loader once.",
      "code": "import csv, io\ndef load(text):\n    return [Row(main_cabinet[\"item\"], main_cabinet[\"qty\"]) for main_cabinet in csv.DictReader(io.StringIO(text))]\nfile_a = \"item,qty\\npen,2\\nbook,3\\n\"\nrows = load(file_a)\nprint(len(rows), sum(main_cabinet.points() for main_cabinet in rows))",
      "line": "One class can serve two different files of rows"
    },
    "lesson": {
      "lead": "One class can serve two different files of rows. Write the class once, write one loader, and call the loader for each file. No second class and no copied loop are needed.",
      "steps": [
        "Define one Row class with the fields and rule.",
        "Write one load function that reads CSV text and makes Row objects.",
        "Call the same load function for file a and file b."
      ],
      "code": "import csv, io\n\nclass Row:\n    def __init__(self, item, qty):\n        self.item = item\n        self.qty = int(qty)\n\n    def points(self):\n        return self.qty * 3\n\ndef load(text):\n    return [Row(main_locker[\"item\"], main_locker[\"qty\"]) for main_locker in csv.DictReader(io.StringIO(text))]\n\nfile_a = \"item,qty\\npen,2\\nbook,3\\n\"\nfile_b = \"item,qty\\nbag,4\\nhat,5\\ncup,1\\n\"\nfor label, text in [(\"a\", file_a), (\"b\", file_b)]:\n    rows = load(text)\n    print(label, len(rows), sum(main_locker.points() for main_locker in rows))",
      "tip": "The loop calls load twice. The Row class and the rule are written once.",
      "output": "a 2 15\nb 3 30"
    },
    "task": "Import csv and io. Define class {{fn:Line}} with {{fn:__init__}} storing {{v:name}} and an integer {{v:qty}} on {{v:self}}, and a method {{fn:cost}} returning the quantity times {{n:4}}. Define {{fn:load}} to read CSV text with {{fn:csv.DictReader}} and {{fn:io.StringIO}} and return a list of {{fn:Line}} objects with keys {{s:\"name\"}} and {{s:\"qty\"}}. Set {{v:file_a}} to CSV text with rows for {{s:\"pen\"}} with quantity {{n:2}} and {{s:\"book\"}} with quantity {{n:1}}. Set {{v:file_b}} to CSV text with rows for {{s:\"bag\"}} with quantity {{n:3}}, {{s:\"cup\"}} with quantity {{n:2}} and {{s:\"hat\"}} with quantity {{n:1}}. Loop over labels {{s:\"a\"}} and {{s:\"b\"}} with their files, load each file, and print the label, the row count and the total cost so the output is {{out:a 2 12\nb 3 24}}.",
    "expected": "a 2 12\nb 3 24",
    "hint": "Both files start with the header name,qty. In load, return [Line(r[\"name\"], r[\"qty\"]) for r in csv.DictReader(io.StringIO(text))]. Print label, len(rows) and sum(r.cost() for r in rows).",
    "require": {
      "re": /(?=[\s\S]*import\s+csv\s*,\s*io)(?=[\s\S]*class\s+Line)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*qty\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.qty\s*=\s*int\s*\(\s*qty\s*\))(?=[\s\S]*def\s+cost\s*\(\s*self\s*\))(?=[\s\S]*return\s+self\.qty\s*\*\s*4)(?=[\s\S]*def\s+load\s*\(\s*text\s*\))(?=[\s\S]*csv\.DictReader\s*\(\s*io\.StringIO\s*\(\s*text\s*\)\s*\))(?=[\s\S]*file_a\s*=)(?=[\s\S]*file_b\s*=)(?=[\s\S]*for\s+label\s*,\s*text\s+in)(?=[\s\S]*rows\s*=\s*load\s*\(\s*text\s*\))(?=[\s\S]*print\s*\(\s*label\s*,\s*len\s*\(\s*rows\s*\)\s*,\s*sum\s*\(\s*r\.cost\s*\(\s*\)\s+for\s+r\s+in\s+rows\s*\)\s*\))/,
      "message": "Write the Line class and one load function, then call load in a loop for both CSV strings."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "test a class: fresh object per test",
    "ref": {
      "title": "test a class",
      "text": "Test a class with the Testing patterns. Make a fresh object inside each test, so one test cannot change the data for the next.",
      "code": "def test_add():\n    s = Score()\n    result = s.add(2)\n    print(\"good:\", \"pass\" if result == 2 else \"fail\")\ndef test_bad_start():\n    try:\n        Score(-1)\n        print(\"bad input: fail\")\n    except ValueError:\n        print(\"bad input: pass\")\ntest_add()\ntest_bad_start()",
      "line": "Test a class with the Testing patterns"
    },
    "lesson": {
      "lead": "Each test makes its own fresh object. Then a test cannot be changed by the test before it. Check one good case and one bad input. Print pass or fail for each.",
      "steps": [
        "Write a small test function that makes its own object.",
        "Call one method and compare the result with the expected value.",
        "Write a second test for a bad input and catch ValueError."
      ],
      "code": "class Score:\n    def __init__(self, start=0):\n        if start < 0:\n            raise ValueError(\"start must be 0 or more\")\n        self.score = start\n\n    def add(self, n):\n        self.score = self.score + n\n        return self.score\n\ndef test_add():\n    s = Score()\n    result = s.add(2)\n    print(\"good:\", \"pass\" if result == 2 else \"fail\")\n\ndef test_bad_start():\n    try:\n        Score(-1)\n        print(\"bad input: fail\")\n    except ValueError:\n        print(\"bad input: pass\")\n\ntest_add()\ntest_bad_start()\nprint(\"fresh objects keep tests apart\")",
      "tip": "A fresh object starts in the same state every time. The bad input test sees the ValueError from __init__.",
      "output": "good: pass\nbad input: pass\nfresh objects keep tests apart"
    },
    "task": "Define class {{fn:Tally}} with {{fn:__init__}} taking {{v:self}} and {{v:reel}} defaulting to {{n:0}}. When {{v:reel}} is below {{n:0}}, raise a {{fn:ValueError}} with {{s:\"start must be 0 or more\"}}. Store {{v:score}} equal to {{v:reel}} on {{v:self}}. Add {{fn:add}} to add its argument to {{v:self.score}} and return it. Define {{fn:test_add}} to make a fresh {{fn:Tally}}, add {{n:3}} and print {{s:\"add:\"}} with pass when the result is {{n:3}} or fail otherwise. Define {{fn:test_bad}} to try {{fn:Tally}} with {{n:-1}}, print {{s:\"bad: fail\"}} if no error happens and {{s:\"bad: pass\"}} on a {{fn:ValueError}}. Call both tests and print {{s:\"fresh objects stay apart\"}} so the output is {{out:add: pass\nbad: pass\nfresh objects stay apart}}.",
    "expected": "add: pass\nbad: pass\nfresh objects stay apart",
    "hint": "Each test starts with Tally(). test_add checks t.add(3) == 3. test_bad catches the ValueError from Tally(-1).",
    "require": {
      "re": /(?=[\s\S]*class\s+Tally)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*reel\s*=\s*0\s*\))(?=[\s\S]*reel\s*<\s*0)(?=[\s\S]*raise\s+ValueError\s*\(\s*"start must be 0 or more"\s*\))(?=[\s\S]*self\.score\s*=\s*reel)(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*n\s*\))(?=[\s\S]*self\.score\s*=\s*self\.score\s*\+\s*n)(?=[\s\S]*return\s+self\.score)(?=[\s\S]*def\s+test_add\s*\(\s*\))(?=[\s\S]*Tally\s*\(\s*\))(?=[\s\S]*add\s*\(\s*3\s*\))(?=[\s\S]*"add:")(?=[\s\S]*def\s+test_bad\s*\(\s*\))(?=[\s\S]*try\s*:)(?=[\s\S]*Tally\s*\(\s*-1\s*\))(?=[\s\S]*"bad: fail")(?=[\s\S]*except\s+ValueError)(?=[\s\S]*"bad: pass")(?=[\s\S]*test_add\s*\(\s*\))(?=[\s\S]*test_bad\s*\(\s*\))(?=[\s\S]*fresh objects stay apart)/,
      "message": "Make the Tally class with the check, write both tests with fresh objects, then call both."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "bug bank: self missing from a method",
    "ref": {
      "title": "bug: missing self",
      "text": "Every method needs self as its first parameter. add(), Python raises TypeError because the method cannot take the object.",
      "code": "class Broken:\n    def __init__(self):\n        self.count = 0\n    def add():\n        self.count = self.count + 1\nmain_trunk = Broken()\ntry:\n    main_trunk.add()\nexcept TypeError:\n    print(\"caught: missing self\")",
      "line": "Every method needs self as its first parameter"
    },
    "lesson": {
      "lead": "This bug bank shows a method with no self. Python passes the object to the method, but the method has no place to put it. Catch the TypeError, then fix the method by adding self.",
      "steps": [
        "Make a class whose add method has no self parameter.",
        "Call the method inside try/except TypeError.",
        "Write a fixed class with self in add and check that it works."
      ],
      "code": "class Broken:\n    def __init__(self):\n        self.count = 0\n\n    def add():\n        self.count = self.count + 1\n\nb = Broken()\ntry:\n    b.add()\nexcept TypeError:\n    print(\"caught: missing self\")\n\nclass Fixed:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count = self.count + 1\n\nf = Fixed()\nf.add()\nprint(\"fixed count:\", f.count)",
      "tip": "The fixed method takes self first. Then self.count is a real field on the object.",
      "output": "caught: missing self\nfixed count: 1"
    },
    "task": "Define class {{fn:Broken}} with {{fn:__init__}} setting {{v:count}} on {{v:self}} to {{n:0}}, and a method {{fn:add}} with no {{v:self}} parameter that adds {{n:1}} to {{v:self.count}}. Make {{v:lantern}} from {{fn:Broken}}, call {{fn:b.add}} inside a try block, catch {{fn:TypeError}} and print {{s:\"caught: no self\"}}. Define class {{fn:Fixed}} with {{fn:__init__}} setting {{v:count}} on {{v:self}} to {{n:0}}, and a method {{fn:add}} that takes {{v:self}} and adds {{n:1}}. Make {{v:beacon}} from {{fn:Fixed}}, call {{fn:f.add}}, and print {{s:\"fixed count:\"}} with {{v:beacon.count}} so the output is {{out:caught: no self\nfixed count: 1}}.",
    "expected": "caught: no self\nfixed count: 1",
    "hint": "In Broken, write def add(): without self, so lantern.add() raises TypeError. In Fixed, write def add(self): and add 1 to self.count.",
    "require": {
      "re": /(?=[\s\S]*class\s+Broken)(?=[\s\S]*def\s+add\s*\(\s*\)\s*:)(?=[\s\S]*self\.count\s*=\s*self\.count\s*\+\s*1)(?=[\s\S]*lantern\s*=\s*Broken\s*\(\s*\))(?=[\s\S]*try\s*:)(?=[\s\S]*lantern\.add\s*\(\s*\))(?=[\s\S]*except\s+TypeError\s*:)(?=[\s\S]*"caught: no self")(?=[\s\S]*class\s+Fixed)(?=[\s\S]*def\s+add\s*\(\s*self\s*\)\s*:)(?=[\s\S]*beacon\s*=\s*Fixed\s*\(\s*\))(?=[\s\S]*beacon\.add\s*\(\s*\))(?=[\s\S]*"fixed count:")(?=[\s\S]*beacon\.count)/,
      "message": "Write the broken method without self, catch the TypeError, then write Fixed with self and run it."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "bug bank: shared value on the class",
    "ref": {
      "title": "bug: shared list",
      "text": "A list put on the class is shared by every object. items = [] directly under class Cart: belongs to all carts.",
      "code": "class BadCart:\n    items = []\na = BadCart()\nb = BadCart()\na.items.append(\"pen\")\nprint(a.items, b.items)\nclass GoodCart:\n    def __init__(self):\n        self.items = []",
      "line": "A list put on the class is shared by every object"
    },
    "lesson": {
      "lead": "This bug bank shows a list on the class instead of in __init__. Every object shares the same list. Put the list in __init__ with self.items = [] so each object gets its own.",
      "steps": [
        "Show a class with items = [] at class level.",
        "Add to one object and print both objects to see the shared list.",
        "Write a fixed class with self.items = [] in __init__ and check both objects again."
      ],
      "code": "class BadCart:\n    items = []\n\n    def add(self, main_crate):\n        self.items.append(main_crate)\n\na = BadCart()\nb = BadCart()\na.add(\"pen\")\nprint(\"bad a:\", a.items)\nprint(\"bad b:\", b.items)\nprint(\"shared:\", a.items is b.items)\n\nclass GoodCart:\n    def __init__(self):\n        self.items = []\n\n    def add(self, main_crate):\n        self.items.append(main_crate)\n\np = GoodCart()\nq = GoodCart()\np.add(\"pen\")\nprint(\"good p:\", p.items)\nprint(\"good q:\", q.items)",
      "tip": "The bad carts share one list. The good carts each run __init__ and get a new empty list.",
      "output": "bad a: ['pen']\nbad b: ['pen']\nshared: True\ngood p: ['pen']\ngood q: []"
    },
    "task": "Define class {{fn:BadBox}} with a class field {{v:items}} set to an empty list and a method {{fn:add}} appending its argument to {{v:self.items}}. Make {{v:a}} and {{v:b}} from {{fn:BadBox}}, call {{fn:a.add}} with {{s:\"key\"}}, and print the a and b lists. Define class {{fn:GoodBox}} with {{fn:__init__}} setting {{v:items}} on {{v:self}} to an empty list and the same {{fn:add}} method. Make {{v:p}} and {{v:q}} from {{fn:GoodBox}}, call {{fn:p.add}} with {{s:\"key\"}}, and print the p and q lists so the output is {{out:bad a: ['key']\nbad b: ['key']\ngood p: ['key']\ngood q: []}}.",
    "expected": "bad a: ['key']\nbad b: ['key']\ngood p: ['key']\ngood q: []",
    "hint": "In BadBox put items = [] on the class, so both objects share it. In GoodBox put self.items = [] inside __init__, so each object gets its own list.",
    "require": {
      "re": /(?=[\s\S]*class\s+BadBox)(?=[\s\S]*items\s*=\s*\[\s*\])(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*x\s*\))(?=[\s\S]*self\.items\.append\s*\(\s*x\s*\))(?=[\s\S]*a\s*=\s*BadBox\s*\(\s*\))(?=[\s\S]*b\s*=\s*BadBox\s*\(\s*\))(?=[\s\S]*a\.add\s*\(\s*"key"\s*\))(?=[\s\S]*print\s*\(\s*"bad a:"\s*,\s*a\.items\s*\))(?=[\s\S]*print\s*\(\s*"bad b:"\s*,\s*b\.items\s*\))(?=[\s\S]*class\s+GoodBox)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*\)\s*:)(?=[\s\S]*self\.items\s*=\s*\[\s*\])(?=[\s\S]*p\s*=\s*GoodBox\s*\(\s*\))(?=[\s\S]*q\s*=\s*GoodBox\s*\(\s*\))(?=[\s\S]*p\.add\s*\(\s*"key"\s*\))(?=[\s\S]*"good p:")(?=[\s\S]*"good q:")/,
      "message": "Write BadBox with items on the class, show the shared list, then write GoodBox with self.items in __init__."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "bug bank: a method that changes data it should read",
    "ref": {
      "title": "bug: side effect",
      "text": "A reader method should not change the object. sort(), the nums list is changed after the call.",
      "code": "class BadBag:\n    def smallest(self):\n        self.nums.sort()\n        return self.nums[0]\nclass GoodBag:\n    def smallest(self):\n        return min(self.nums)",
      "line": "A reader method should not change the object"
    },
    "lesson": {
      "lead": "A method that reads should leave the data alone. Here smallest sorts self.nums in place, so the list changes after the call. Fix it with min(self.nums), which reads and does not change the list.",
      "steps": [
        "Show a class whose smallest method sorts self.nums in place.",
        "Print the result and the list after the call to see the side effect.",
        "Write a fixed class whose smallest method uses min and leaves the list alone."
      ],
      "code": "class BadBag:\n    def __init__(self, nums):\n        self.nums = nums\n\n    def smallest(self):\n        self.nums.sort()\n        return self.nums[0]\n\nmain_basket = BadBag([3, 1, 2])\nprint(\"bug smallest:\", main_basket.smallest())\nprint(\"bug after:\", main_basket.nums)\n\nclass GoodBag:\n    def __init__(self, nums):\n        self.nums = nums\n\n    def smallest(self):\n        return min(self.nums)\n\nmain_tray = GoodBag([3, 1, 2])\nprint(\"fix smallest:\", main_tray.smallest())\nprint(\"fix after:\", main_tray.nums)",
      "tip": "The bug changed the order of the list. The fix reads the smallest value and keeps the list in its first order.",
      "output": "bug smallest: 1\nbug after: [1, 2, 3]\nfix smallest: 1\nfix after: [3, 1, 2]"
    },
    "task": "Define class {{fn:BadDeck}} with {{fn:__init__}} storing {{v:cards}} on {{v:self}} and a method {{fn:top}} that sorts {{v:self.cards}} in place and returns the first card. Make {{v:marker}} from {{fn:BadDeck}} with the list {{n:9}}, {{n:2}} and {{n:5}}, print {{s:\"bug top:\"}} with {{fn:d.top}}, then print {{s:\"bug after:\"}} with {{v:marker.cards}}. Define class {{fn:GoodDeck}} with the same {{fn:__init__}} and a {{fn:top}} method that returns the smallest card without changing the list. Make {{v:signal}} from {{fn:GoodDeck}} with the same list and print its top and list so the output is {{out:bug top: 2\nbug after: [2, 5, 9]\nfix top: 2\nfix after: [9, 2, 5]}}.",
    "expected": "bug top: 2\nbug after: [2, 5, 9]\nfix top: 2\nfix after: [9, 2, 5]",
    "hint": "BadDeck calls self.cards.sort() and returns self.cards[0]. GoodDeck returns min(self.cards) and leaves the list in its original order.",
    "require": {
      "re": /(?=[\s\S]*class\s+BadDeck)(?=[\s\S]*self\.cards\s*=\s*cards)(?=[\s\S]*def\s+top\s*\(\s*self\s*\))(?=[\s\S]*self\.cards\.sort\s*\(\s*\))(?=[\s\S]*return\s+self\.cards\s*\[\s*0\s*\])(?=[\s\S]*BadDeck\s*\(\s*\[\s*9\s*,\s*2\s*,\s*5\s*\]\s*\))(?=[\s\S]*"bug top:")(?=[\s\S]*"bug after:")(?=[\s\S]*class\s+GoodDeck)(?=[\s\S]*return\s+min\s*\(\s*self\.cards\s*\))(?=[\s\S]*GoodDeck\s*\(\s*\[\s*9\s*,\s*2\s*,\s*5\s*\]\s*\))(?=[\s\S]*"fix top:")(?=[\s\S]*"fix after:")/,
      "message": "Show the bug with sort in place, then fix it with min so the list stays unchanged."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "tray bugs: shared list and read",
    "intro": "No new words. Compare your own shared tray bug with a clean tray.",
    "task": "Define class {{fn:BadTray}} with a class field {{v:slots}} set to an empty list and a method {{fn:add}} appending its argument to {{v:self.slots}}. Pick your own item word. Make two bad trays, call {{fn:add}} on the first with your item, then print {{s:\"bad one:\"}} and {{s:\"bad two:\"}} with their slots. Define class {{fn:Tray}} with {{fn:__init__}} setting {{v:slots}} on {{v:self}} to an empty list, an {{fn:add}} method, and a method {{fn:first}} that returns the alphabetically first item without changing the stored list. Pick your own two item words. Make two clean trays, call {{fn:add}} on the first with your first word and then your second word, then print {{s:\"good one:\"}} with {{v:x.slots}}, {{s:\"good two:\"}} with {{v:y.slots}}, {{s:\"first:\"}} with {{fn:x.first}} and {{s:\"kept order:\"}} with {{v:x.slots}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+BadTray)(?=[\s\S]*slots\s*=\s*\[\s*\])(?=[\s\S]*class\s+Tray)(?=[\s\S]*def\s+__init__)(?=[\s\S]*def\s+first\s*\(\s*self)(?=[\s\S]*(?:sorted|min)\s*\()/,
      "message": "Make BadTray share its class list, then give Tray its own list and a first method using min or sorted."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: a class holds data and the code that works on it",
    "ref": {
      "title": "data and code",
      "text": "A class keeps data on each object and the methods that work on it. self is the object.",
      "code": "class Counter:\n    def __init__(self, start=0):\n        self.count = start\n    def add(self, n):\n        self.count = self.count + n\n    def value(self):\n        return self.count\nmain_lantern = Counter(2)\nmain_lantern.add(3)\nprint(main_lantern.value())",
      "line": "A class keeps data on each object and the methods that work on it"
    },
    "lesson": {
      "lead": "Recap the unit. A class holds data in each object and methods that work on it. The data and the code live together. A changing method updates self; a reader returns a value and leaves self alone.",
      "steps": [
        "Define a class with data set in __init__.",
        "Add a method that changes the data and a method that reads it.",
        "Make an object, change it, and print the result."
      ],
      "code": "class Counter:\n    def __init__(self, start=0):\n        self.count = start\n\n    def add(self, n):\n        self.count = self.count + n\n\n    def value(self):\n        return self.count\n\nmain_spool = Counter(2)\nmain_spool.add(3)\nmain_spool.add(4)\nprint(\"value:\", main_spool.value())\nprint(\"read again:\", main_spool.value())",
      "tip": "The two calls add 3 and 4 to the start value 2. value reads 9 both times.",
      "output": "value: 9\nread again: 9"
    },
    "task": "Define class {{fn:Player}} with {{fn:__init__}} storing {{v:name}} and {{v:score}} defaulting to {{n:0}} on {{v:self}}, a method {{fn:add}} that adds its argument to {{v:self.score}}, and a method {{fn:report}} returning the name, a colon and a space followed by the score. Make {{v:badge}} from {{fn:Player}} with {{s:\"Sam\"}} and {{n:3}}, call {{fn:p.add}} with {{n:5}}, print its report, then print its score so the output is {{out:sam: 8\n8}}.",
    "expected": "sam: 8\n8",
    "hint": "Store name and score in __init__. add changes self.score. report returns f\"{self.name}: {self.score}\". Print report() and badge.score.",
    "require": {
      "re": /(?=[\s\S]*class\s+Player)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*score\s*=\s*0\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.score\s*=\s*score)(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*n\s*\))(?=[\s\S]*self\.score\s*=\s*self\.score\s*\+\s*n)(?=[\s\S]*def\s+report\s*\(\s*self\s*\))(?=[\s\S]*f"\{self\.name\}:\s*\{self\.score\}")(?=[\s\S]*badge\s*=\s*Player\s*\(\s*"Sam"\s*,\s*3\s*\))(?=[\s\S]*badge\.add\s*\(\s*5\s*\))(?=[\s\S]*print\s*\(\s*badge\.report\s*\(\s*\)\s*\))(?=[\s\S]*print\s*\(\s*badge\.score\s*\))/,
      "message": "Write the Player class with add and report, then make Sam, add 5 and print."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: one object per thing",
    "ref": {
      "title": "one object per thing",
      "text": "Make one object for each thing you track. Each object keeps its own data.",
      "code": "a = Item(\"pen\", 2)\nb = Item(\"book\", 5)\nprint(a.name, a.price)\nprint(b.name, b.price)\nprint(sum(main_marker.price for main_marker in [a, b]))",
      "line": "Make one object for each thing you track"
    },
    "lesson": {
      "lead": "One object is one thing. Two items mean two objects, each with its own name and price. A list of objects makes a table of things you can loop over.",
      "steps": [
        "Define a class with the fields for one thing.",
        "Make two objects with different values.",
        "Print each object and a total from a list of them."
      ],
      "code": "class Item:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\na = Item(\"pen\", 2)\nb = Item(\"book\", 5)\nprint(a.name, a.price)\nprint(b.name, b.price)\nprint(\"same price:\", a.price == b.price)\nprint(\"total:\", sum(main_beacon.price for main_beacon in [a, b]))",
      "tip": "a and b are two objects from one class. Each keeps its own data, and the list sums both prices.",
      "output": "pen 2\nbook 5\nsame price: False\ntotal: 7"
    },
    "task": "Define class {{fn:Cake}} with {{fn:__init__}} storing {{v:flavor}} and {{v:price}} on {{v:self}}. Make {{v:c1}} with {{s:\"lemon\"}} and {{n:4}}, and {{v:c2}} with {{s:\"chocolate\"}} and {{n:6}}. Print each cake's flavor and price on its own line, then print whether their prices are equal, then print their total price so the output is {{out:lemon 4\nchocolate 6\nsame price: false\ntotal: 10}}.",
    "expected": "lemon 4\nchocolate 6\nsame price: false\ntotal: 10",
    "hint": "Print c1.flavor, c1.price and c2.flavor, c2.price, then compare c1.price == c2.price and add the two prices.",
    "require": {
      "re": /(?=[\s\S]*class\s+Cake)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*flavor\s*,\s*price\s*\))(?=[\s\S]*self\.flavor\s*=\s*flavor)(?=[\s\S]*self\.price\s*=\s*price)(?=[\s\S]*c1\s*=\s*Cake\s*\(\s*"lemon"\s*,\s*4\s*\))(?=[\s\S]*c2\s*=\s*Cake\s*\(\s*"chocolate"\s*,\s*6\s*\))(?=[\s\S]*print\s*\(\s*c1\.flavor\s*,\s*c1\.price\s*\))(?=[\s\S]*print\s*\(\s*c2\.flavor\s*,\s*c2\.price\s*\))(?=[\s\S]*"same price:")(?=[\s\S]*"total:")/,
      "message": "Write the Cake class, make two cakes, then print both, the price check and the total."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: test the object like a function",
    "ref": {
      "title": "test objects",
      "text": "Test an object like a function. Make a fresh object inside each test, call one method, and compare the result with what you expect.",
      "code": "def test_add():\n    a = Add(2)\n    print(\"add:\", \"pass\" if a.plus(3) == 5 else \"fail\")\ndef test_bad():\n    try:\n        Bad(-1)\n        print(\"bad: fail\")\n    except ValueError:\n        print(\"bad: pass\")\ntest_add()\ntest_bad()",
      "line": "Test an object like a function"
    },
    "lesson": {
      "lead": "The Testing patterns work for objects too. Make a fresh object inside each test so tests do not share state. Check one good case and one bad input. Keep each test small and clear.",
      "steps": [
        "Write a class with a check in __init__ and one method.",
        "Write a test that makes a fresh object and checks a good result.",
        "Write a test that catches the error from a bad input."
      ],
      "code": "class Account:\n    def __init__(self, balance=0):\n        if balance < 0:\n            raise ValueError(\"balance must be 0 or more\")\n        self.balance = balance\n\n    def add(self, n):\n        self.balance = self.balance + n\n        return self.balance\n\ndef test_add():\n    a = Account(2)\n    print(\"add:\", \"pass\" if a.add(3) == 5 else \"fail\")\n\ndef test_bad():\n    try:\n        Account(-1)\n        print(\"bad: fail\")\n    except ValueError:\n        print(\"bad: pass\")\n\ntest_add()\ntest_bad()\na = Account(2)\na.add(3)\nprint(\"fresh object after a test:\", a.balance)",
      "tip": "Each test makes its own object, so the tests never share state. The bad input test catches the ValueError.",
      "output": "add: pass\nbad: pass\nfresh object after a test: 5"
    },
    "task": "Define class {{fn:Level}} with {{fn:__init__}} taking {{v:self}} and {{v:level}}. When {{v:level}} is below {{n:0}}, raise a {{fn:ValueError}} with {{s:\"level must be 0 or more\"}}. Store {{v:level}} on {{v:self}}. Add a method {{fn:add}} that returns {{v:self.level}} plus its argument without changing the stored level. Define {{fn:test_good}} to make a fresh {{fn:Level}} with {{n:3}}, add {{n:2}}, and print {{s:\"add:\"}} with pass when the result is {{n:5}} or fail otherwise. Define {{fn:test_bad}} to try {{fn:Level}} with {{n:-1}} and print {{s:\"bad: fail\"}} if no error happens, or {{s:\"bad: pass\"}} on a {{fn:ValueError}}. Call both tests, make {{v:fresh}} from {{fn:Level}} with {{n:4}}, and print {{s:\"fresh:\"}} with whether adding {{n:1}} gives {{n:5}} followed by {{v:fresh.level}} so the output is {{out:add: pass\nbad: pass\nfresh: true 4}}.",
    "expected": "add: pass\nbad: pass\nfresh: true 4",
    "hint": "Each test builds its own Level. test_good checks 3 + 2. test_bad catches the ValueError from -1. add only reads self.level, so fresh.level stays 4.",
    "require": {
      "re": /(?=[\s\S]*class\s+Level)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*level\s*\))(?=[\s\S]*level\s*<\s*0)(?=[\s\S]*raise\s+ValueError\s*\(\s*"level must be 0 or more"\s*\))(?=[\s\S]*self\.level\s*=\s*level)(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*n\s*\))(?=[\s\S]*return\s+self\.level\s*\+\s*n)(?=[\s\S]*def\s+test_good\s*\(\s*\))(?=[\s\S]*Level\s*\(\s*3\s*\))(?=[\s\S]*add\s*\(\s*2\s*\)\s*==\s*5)(?=[\s\S]*"add:")(?=[\s\S]*def\s+test_bad\s*\(\s*\))(?=[\s\S]*try\s*:)(?=[\s\S]*Level\s*\(\s*-1\s*\))(?=[\s\S]*"bad: fail")(?=[\s\S]*except\s+ValueError)(?=[\s\S]*"bad: pass")(?=[\s\S]*test_good\s*\(\s*\))(?=[\s\S]*test_bad\s*\(\s*\))(?=[\s\S]*fresh\s*=\s*Level\s*\(\s*4\s*\))(?=[\s\S]*"fresh:")(?=[\s\S]*fresh\.add\s*\(\s*1\s*\)\s*==\s*5\s*,\s*fresh\.level)/,
      "message": "Write the Level class with its check, write both tests with fresh objects, then call both and check fresh."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "wallet, item table and pack tests",
    "intro": "No new words. Finish your own wallet, item table, pack and item test.",
    "task": "Import numpy as {{v:np}}, pandas as {{v:pd}}, {{fn:dataclass}} and {{fn:asdict}}. Class {{fn:Wallet}}: {{fn:__init__}} takes {{v:cash}} default {{n:0}}, {{fn:add}} and {{fn:spend}} raise {{fn:ValueError}} with {{s:\"not enough cash\"}} above the balance. Pick your own starting cash, amount to add and too-large spend; make a wallet, add your amount, catch the too-large spend as {{v:err}}, print {{s:\"caught:\"}} and {{v:err}}, then {{s:\"cash:\"}} and the cash left. Dataclass {{fn:Item}}: {{v:name}} text, {{v:cost}} float. Pick your own three items; build {{v:df}} from asdict of each row, print {{s:\"mean cost:\"}} with the mean rounded to {{n:2}} places and {{s:\"under cut:\"}} with the names under a cut you pick as a list. {{fn:Pack}} wraps {{fn:np.array}} values with {{fn:total}} and {{fn:biggest}} as floats; pick your own three numbers and print {{s:\"np total:\"}} and {{s:\"biggest:\"}}. Define {{fn:test_item}} making {{fn:Item}} with {{s:\"check\"}} and {{n:5.0}}, print {{s:\"item test:\"}} pass or fail, call it, print {{s:\"unit 23 complete\"}}. Pick your own values and names.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+numpy\s+as\s+np)(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*dataclass)(?=[\s\S]*asdict)(?=[\s\S]*class\s+Wallet)(?=[\s\S]*def\s+spend)(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Item)(?=[\s\S]*class\s+Pack)(?=[\s\S]*np\.array)(?=[\s\S]*def\s+test_item)(?=[\s\S]*unit 23 complete)/,
      "message": "Write Wallet with the cash rule, dataclass Item, Pack with np.array, test_item and the final line."
    },
    "open": true
  }
];
