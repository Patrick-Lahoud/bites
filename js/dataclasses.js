// Dataclasses: @dataclass, typed fields, defaults and order rules, equality,
// repr and frozen records, default factories, ordering, asdict, astuple, json,
// field options, nested records, csv rows to records and an end summary picture.
// 33 lessons, six challenges and the exit last.

export const DATACLASSES_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "plain class boilerplate",
    "ref": {
      "title": "plain classes",
      "text": "Before dataclasses, a small record class needs three methods written by hand: __init__ to store fields, __repr__ to print them and __eq__ to compare them.",
      "code": "class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y",
      "line": "Before dataclasses, a small record class needs three methods written by hand: __init__ to…"
    },
    "lesson": {
      "lead": "Before dataclasses, a small record class needs three methods written by hand: __init__ to store fields, __repr__ to print them and __eq__ to compare them.",
      "steps": [
        "Define class Point with __init__(self, x, y) storing x and y, __repr__ returning Point(x=..., y=...) and __eq__ comparing x and y.",
        "Make a = Point(2, 3) and b = Point(2, 3).",
        "Print the plain instance, equality, same-object check, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __repr__(self):\n        return \"Point(x=\" + str(self.x) + \", y=\" + str(self.y) + \")\"\n    def __eq__(self, other):\n        return isinstance(other, Point) and self.x == other.x and self.y == other.y\na = Point(2, 3)\nb = Point(2, 3)\nprint(\"plain:\", a)\nprint(\"equal:\", a == b, \"same object:\", a is b)\nprint(pd.DataFrame({\"call\": [\"a\", \"b\"], \"x\": [a.x, b.x], \"y\": [a.y, b.y]}).to_string(index=False))\nprint(\"numpy:\", np.array([a.x, a.y]).tolist())\nplt.close(\"all\")",
      "tip": "The class stores two values and still needs three hand-written methods. A dataclass writes these methods from the field names.",
      "output": "plain: Point(x=2, y=3)\nequal: True same object: False\ncall  x  y\n   a  2  3\n   b  2  3\nnumpy: [2, 3]"
    },
    "task": "Define a plain class {{fn:Book}} with {{fn:__init__}}, {{fn:__repr__}} and {{fn:__eq__}} for fields {{v:title}} and {{v:pages}}. Make {{v:b1}} from {{s:\"dune\"}} and {{n:412}}, and {{v:b2}} with the same values. Print {{v:b1}}, whether {{v:b1}} equals {{v:b2}}, and whether {{v:b1}} is {{v:b2}}:\n{{out:book(title=dune, pages=412)\\ntrue\\nfalse}}",
    "expected": "book(title=dune, pages=412)\ntrue\nfalse",
    "hint": "In __repr__ return the class name with title and pages in brackets. __eq__ compares both fields.",
    "require": {
      "re": /(?=[\s\S]*def __repr__)(?=[\s\S]*def __eq__)/,
      "message": "Write the plain Book class with __init__, __repr__ and __eq__."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "@dataclass on a class",
    "ref": {
      "title": "@dataclass",
      "text": "Put @dataclass on a class with typed fields. Python writes __init__, __repr__ and __eq__ from those fields, so the boilerplate disappears.",
      "code": "@dataclass\nclass Point:\n    x: int\n    y: int",
      "line": "Put @dataclass on a class with typed fields"
    },
    "lesson": {
      "lead": "Put @dataclass on a class with typed fields. Python writes __init__, __repr__ and __eq__ from those fields, so the boilerplate disappears.",
      "steps": [
        "Import dataclass and define @dataclass class Point with fields x: int and y: int.",
        "Make a = Point(2, 3) and b = Point(2, 3).",
        "Print the instance, equality, same-object check, hasattr checks, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Point:\n    x: int\n    y: int\na = Point(2, 3)\nb = Point(2, 3)\nprint(\"dataclass:\", a)\nprint(\"equal:\", a == b, \"same object:\", a is b)\nprint(\"has init:\", hasattr(Point, \"__init__\"), \"has eq:\", hasattr(Point, \"__eq__\"))\nprint(pd.DataFrame({\"call\": [\"a\", \"b\"], \"x\": [a.x, b.x], \"y\": [a.y, b.y]}).to_string(index=False))\nprint(\"numpy:\", np.array([a.x, a.y]).tolist())\nplt.close(\"all\")",
      "tip": "The decorator reads the two fields and builds __init__, __repr__ and __eq__. Two separate Point objects with the same values are equal.",
      "output": "dataclass: Point(x=2, y=3)\nequal: True same object: False\nhas init: True has eq: True\ncall  x  y\n   a  2  3\n   b  2  3\nnumpy: [2, 3]"
    },
    "task": "Define a @{{fn:dataclass}} class {{fn:Book}} with fields {{v:title}} of type {{fn:str}} and {{v:pages}} of type {{fn:int}}. Make {{v:b1}} from {{s:\"dune\"}} and {{n:412}}, make {{v:b2}} with the same values, and print {{v:b1}} and whether {{v:b1}} equals {{v:b2}}:\n{{out:book(title='dune', pages=412)\\ntrue}}",
    "expected": "book(title='dune', pages=412)\ntrue",
    "hint": "Write @dataclass above class Book and list the two fields with their types. Do not write __init__ or __eq__.",
    "require": {
      "re": /@dataclass/,
      "message": "Use @dataclass on Book and print the instance and equality check."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "fields with types",
    "ref": {
      "title": "fields and types",
      "text": "Each field is a name with a type hint, like name: str. The type hints are labels: Python keeps them in __annotations__, but a dataclass does not check them at run time.",
      "code": "@dataclass\nclass Item:\n    name: str\n    price: float\n    qty: int",
      "line": "Each field is a name with a type hint, like name: str"
    },
    "lesson": {
      "lead": "Each field is a name with a type hint, like name: str. The type hints are labels: Python keeps them in __annotations__, but a dataclass does not check them at run time.",
      "steps": [
        "Define @dataclass class Item with fields name: str, price: float and qty: int.",
        "Make item = Item(\"pen\", 2.5, 4).",
        "Print annotation names, type names, field names, the instance, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Item:\n    name: str\n    price: float\n    qty: int\nitem = Item(\"pen\", 2.5, 4)\nprint(\"annotations:\", list(Item.__annotations__.keys()))\nprint(\"types:\", [Item.__annotations__[my_invoice].__name__ for my_invoice in Item.__annotations__])\nprint(\"fields:\", [my_ledger.name for my_ledger in fields(Item)])\nprint(\"item:\", item)\nprint(pd.DataFrame([asdict(item)]).to_string(index=False))\nprint(\"numpy:\", np.array([item.price, item.qty]).tolist())\nplt.close(\"all\")",
      "tip": "The annotations list the field names in order and keep the type objects. fields(Item) shows the same names in the same order.",
      "output": "annotations: ['name', 'price', 'qty']\ntypes: ['str', 'float', 'int']\nfields: ['name', 'price', 'qty']\nitem: Item(name='pen', price=2.5, qty=4)\nname  price  qty\n pen    2.5    4\nnumpy: [2.5, 4.0]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Product}} with typed fields {{v:name}} of type {{fn:str}}, {{v:price}} of type {{fn:float}} and {{v:stock}} of type {{fn:int}}. Make {{v:listing}} from {{s:\"pen\"}}, {{n:2.5}} and {{n:4}}. Print the annotation names, the annotation type names, and {{v:listing}}:\n{{out:['name', 'price', 'stock']\\n['str', 'float', 'int']\\nproduct(name='pen', price=2.5, stock=4)}}",
    "expected": "['name', 'price', 'stock']\n['str', 'float', 'int']\nproduct(name='pen', price=2.5, stock=4)",
    "hint": "Use list(Product.__annotations__) for the names and [t.__name__ for t in Product.__annotations__.values()] for the type names.",
    "require": {
      "re": /__annotations__/,
      "message": "Read Product.__annotations__ and print the field names, type names and the instance."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "default values on fields",
    "ref": {
      "title": "default values",
      "text": "A field with a default uses that value when the call leaves it out. A field without a default must still be given on every call.",
      "code": "@dataclass\nclass Book:\n    title: str\n    pages: int = 120",
      "line": "A field with a default uses that value when the call leaves it out"
    },
    "lesson": {
      "lead": "A field with a default uses that value when the call leaves it out. A field without a default must still be given on every call.",
      "steps": [
        "Define @dataclass class Book with title: str and pages: int = 120.",
        "Make a = Book(\"dune\") and b = Book(\"emma\", 300).",
        "Print both instances, their pages, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Book:\n    title: str\n    pages: int = 120\na = Book(\"dune\")\nb = Book(\"emma\", 300)\nprint(\"default:\", a)\nprint(\"custom:\", b)\nprint(\"pages:\", a.pages, b.pages)\nprint(pd.DataFrame([asdict(a), asdict(b)]).to_string(index=False))\nprint(\"numpy:\", np.array([a.pages, b.pages]).tolist())\nplt.close(\"all\")",
      "tip": "Book(\"dune\") uses the default 120 for pages. Book(\"emma\", 300) replaces the default with 300.",
      "output": "default: Book(title='dune', pages=120)\ncustom: Book(title='emma', pages=300)\npages: 120 300\ntitle  pages\n dune    120\n emma    300\nnumpy: [120, 300]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Task}} with {{v:title}} of type {{fn:str}} and a default field {{v:done}} of type {{fn:bool}} set to False. Make {{v:t1}} with {{s:\"read\"}} and {{v:t2}} with {{s:\"run\"}} and True. Print {{v:t1.done}}, {{v:t1}} and {{v:t2}}:\n{{out:false\\ntask(title='read', done=false)\\ntask(title='run', done=true)}}",
    "expected": "false\ntask(title='read', done=false)\ntask(title='run', done=true)",
    "hint": "Write done: bool = False after title: str. A missing default uses False; passing True overrides it.",
    "require": {
      "re": /done\s*:\s*bool\s*=\s*False/,
      "message": "Give Task a done field with default False and print both records."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "defaults order rule",
    "ref": {
      "title": "field order and defaults",
      "text": "A field with a default cannot come before a field without one. Python needs to know which values belong to the required fields, so put all fields without defaults first.",
      "code": "@dataclass\nclass User:\n    name: str\n    role: str = \"member\"",
      "line": "A field with a default cannot come before a field without one"
    },
    "lesson": {
      "lead": "A field with a default cannot come before a field without one. Python needs to know which values belong to the required fields, so put all fields without defaults first.",
      "steps": [
        "Define @dataclass class User with name: str and role: str = \"member\". Make u = User(\"ada\", \"admin\").",
        "Try to define @dataclass class Broken with role: str = \"member\" first and name: str second. Catch TypeError and print its type name.",
        "Print the valid user, the field names, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass User:\n    name: str\n    role: str = \"member\"\nu = User(\"ada\", \"admin\")\nprint(\"valid:\", u)\ntry:\n    @dataclass\n    class Broken:\n        role: str = \"member\"\n        name: str\n    print(\"broken built:\", False)\nexcept TypeError as my_roster:\n    print(\"order error:\", type(my_roster).__name__)\nprint(\"fields:\", [my_register.name for my_register in fields(User)])\nprint(pd.DataFrame([asdict(u)]).to_string(index=False))\nprint(\"numpy:\", np.array([len(u.name), len(u.role)]).tolist())\nplt.close(\"all\")",
      "tip": "User works because name has no default and comes first. Broken raises TypeError when Python builds the class because name without a default follows role with a default.",
      "output": "valid: User(name='ada', role='admin')\norder error: TypeError\nfields: ['name', 'role']\nname  role\n ada admin\nnumpy: [3, 5]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Note}} with required field {{v:text}} of type {{fn:str}} first, and {{v:pinned}} of type {{fn:bool}} with default False second. Make {{v:voucher}} from {{s:\"buy milk\"}} and {{v:coupon}} from {{s:\"call\"}} and True, then print both:\n{{out:note(text='buy milk', pinned=false)\\nnote(text='call', pinned=true)}}",
    "expected": "note(text='buy milk', pinned=false)\nnote(text='call', pinned=true)",
    "hint": "A required field must come before a field with a default. Write text: str first, then pinned: bool = False.",
    "require": {
      "re": /text\s*:\s*str[\s\S]*pinned\s*:\s*bool\s*=\s*False/,
      "message": "Put the required text field before the default pinned field, then print both notes."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "dataclass basics",
    "intro": "No new words. A dataclass stores named fields and gives a default value.",
    "task": "Define @{{fn:dataclass}} class {{fn:Song}} with {{v:title}} of type {{fn:str}}, {{v:artist}} of type {{fn:str}}, and {{v:seconds}} of type {{fn:int}} with default {{n:180}}. Make {{v:s1}} from a title and artist you pick, and {{v:s2}} from the same title and artist with a different number of seconds you pick. Print both records and whether they are equal. Pick your own song details.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@dataclass[\s\S]*class\s+Song)(?=[\s\S]*title\s*:\s*str)(?=[\s\S]*artist\s*:\s*str)(?=[\s\S]*seconds\s*:\s*int\s*=\s*180)(?=[\s\S]*==)(?=[\s\S]*print\s*\()/,
      "message": "Give Song title, artist and seconds (default 180), make two songs, compare them and print.",
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "creating and comparing",
    "ref": {
      "title": "== and is",
      "text": "__eq__ compares field values, so two separate instances with the same values are equal. The is operator checks whether two names point to the same object.",
      "code": "a = Point(2, 3)\nb = Point(2, 3)\nprint(a == b, a is b)",
      "line": "__eq__ compares field values, so two separate instances with the same values are equal"
    },
    "lesson": {
      "lead": "__eq__ compares field values, so two separate instances with the same values are equal. The is operator checks whether two names point to the same object.",
      "steps": [
        "Define @dataclass class Point with x: int and y: int.",
        "Make a = Point(2, 3) and b = Point(2, 3). Print equal and same-object checks.",
        "Change b.x to 9, print the equality again, then print a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Point:\n    x: int\n    y: int\na = Point(2, 3)\nb = Point(2, 3)\nprint(\"equal:\", a == b, \"same object:\", a is b)\nb.x = 9\nprint(\"after change:\", a == b)\nprint(pd.DataFrame({\"call\": [\"a\", \"b\"], \"x\": [a.x, b.x], \"y\": [a.y, b.y]}).to_string(index=False))\nprint(\"numpy:\", np.array([a.x, a.y]).tolist())\nplt.close(\"all\")",
      "tip": "a == b is True because both have x 2 and y 3. a is b is False because they are two objects. After b.x changes, the values differ.",
      "output": "equal: True same object: False\nafter change: False\ncall  x  y\n   a  2  3\n   b  9  3\nnumpy: [2, 3]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Point}} with fields {{v:stub}} and {{v:docket}} of type {{fn:int}}. Make {{v:a}} from {{n:1}} and {{n:2}}, make {{v:receipt}} from the same values, and set {{v:invoice}} to {{v:a}}. Print whether {{v:a}} equals {{v:receipt}}, whether {{v:a}} is {{v:receipt}}, and whether {{v:a}} is {{v:invoice}}:\n{{out:true\\nfalse\\ntrue}}",
    "expected": "true\nfalse\ntrue",
    "hint": "== compares field values; is checks whether two names point to the same object. c = a copies the reference.",
    "require": {
      "re": /@dataclass/,
      "message": "Compare the two records with == and is."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "printing an instance",
    "ref": {
      "title": "print and repr",
      "text": "print(instance) uses the generated __repr__. It shows the class name and every field in order, so a record is easy to read in a log or a list.",
      "code": "@dataclass\nclass Book:\n    title: str\n    pages: int\n\nprint(Book(\"dune\", 412))",
      "line": "Print(instance) uses the generated __repr__"
    },
    "lesson": {
      "lead": "print(instance) uses the generated __repr__. It shows the class name and every field in order, so a record is easy to read in a log or a list.",
      "steps": [
        "Define @dataclass class Book with title: str and pages: int.",
        "Make book = Book(\"dune\", 412).",
        "Print the instance, a list with another book, its fields, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Book:\n    title: str\n    pages: int\nbook = Book(\"dune\", 412)\nprint(book)\nprint([book, Book(\"emma\", 300)])\nprint(\"title:\", book.title, \"pages:\", book.pages)\nprint(pd.DataFrame([asdict(book)]).to_string(index=False))\nprint(\"numpy:\", np.array([book.pages]).tolist())\nplt.close(\"all\")",
      "tip": "print(book) shows Book(title='dune', pages=412). Inside a list the same text appears, so records stay readable in groups.",
      "output": "Book(title='dune', pages=412)\n[Book(title='dune', pages=412), Book(title='emma', pages=300)]\ntitle: dune pages: 412\ntitle  pages\n dune    412\nnumpy: [412]"
    },
    "task": "Make a @{{fn:dataclass}} class {{fn:Snack}} with fields {{v:ledger}} of type {{fn:str}} and {{v:rating}} of type {{fn:int}}. Create an instance for your favourite snack and print it.",
    "expected": "",
    "hint": "Write @dataclass above class Snack, then print an instance such as Snack(\"crisps\", 9).",
    "require": {
      "re": /(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Snack)(?=[\s\S]*ledger\s*:\s*str)(?=[\s\S]*rating\s*:\s*int)(?=[\s\S]*Snack\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Make a Snack dataclass with ledger: str and rating: int, create an instance and print it.",
    },
    "open": true
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "frozen read-only",
    "ref": {
      "title": "frozen=True",
      "text": "@dataclass(frozen=True) makes an instance read-only. Assigning to a field raises FrozenInstanceError, and frozen instances can be used as dict keys or set members.",
      "code": "@dataclass(frozen=True)\nclass Point:\n    x: int\n    y: int",
      "line": "@dataclass(frozen=True) makes an instance read-only"
    },
    "lesson": {
      "lead": "@dataclass(frozen=True) makes an instance read-only. Assigning to a field raises FrozenInstanceError, and frozen instances can be used as dict keys or set members.",
      "steps": [
        "Define @dataclass(frozen=True) class Point with x: int and y: int. Make p = Point(1, 2).",
        "Try to assign p.x = 9 inside a try block. Catch Exception as e and print the exception type name.",
        "Print the instance, equality, set membership, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(frozen=True)\nclass Point:\n    x: int\n    y: int\np = Point(1, 2)\nprint(\"frozen:\", p)\ntry:\n    p.x = 9\n    print(\"change allowed:\", True)\nexcept Exception as e:\n    print(\"blocked:\", type(e).__name__)\nprint(\"equal:\", p == Point(1, 2), \"in set:\", p in {Point(1, 2)})\nprint(pd.DataFrame([asdict(p)]).to_string(index=False))\nprint(\"numpy:\", np.array([p.x, p.y]).tolist())\nplt.close(\"all\")",
      "tip": "The assignment fails with FrozenInstanceError, so p.x stays 1. Frozen records compare by value and can sit in a set.",
      "output": "frozen: Point(x=1, y=2)\nblocked: FrozenInstanceError\nequal: True in set: True\n x  y\n 1  2\nnumpy: [1, 2]"
    },
    "task": "Define a frozen @{{fn:dataclass}} class {{fn:Point}} with fields {{v:x}} and {{v:y}} of type {{fn:int}}. Make {{v:register}} from {{n:1}} and {{n:2}} and print it. Then try to set {{v:register.x}} to {{n:5}}, catch {{fn:FrozenInstanceError}}, and print {{s:\"read only\"}}:\n{{out:point(x=1, y=2)\\nread only}}",
    "expected": "point(x=1, y=2)\nread only",
    "hint": "Use @dataclass(frozen=True). Import FrozenInstanceError from dataclasses and catch it around register.x = 5.",
    "require": {
      "re": /frozen\s*=\s*True/,
      "message": "Use frozen=True and catch FrozenInstanceError when changing a field."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "shared mutable default",
    "ref": {
      "title": "why a plain list default is wrong",
      "text": "A list made once in a default is shared by every instance that uses the default. Change one instance and the others change too.",
      "code": "class BadCart:\n    def __init__(self, items=[]):\n        self.items = items",
      "line": "A list made once in a default is shared by every instance that uses the default"
    },
    "lesson": {
      "lead": "A list made once in a default is shared by every instance that uses the default. Change one instance and the others change too. Dataclasses refuse a plain list or dict default for this reason.",
      "steps": [
        "Define a plain class BadCart with __init__(self, items=[]) storing items. Make c1 = BadCart() and c2 = BadCart(). Append \"pen\" to c1.items.",
        "Print both lists and whether they are the same list object.",
        "Try to define @dataclass class Cart with items: list = []. Catch ValueError as e and print the error type name. Print a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass BadCart:\n    def __init__(self, items=[]):\n        self.items = items\nc1 = BadCart()\nc2 = BadCart()\nc1.items.append(\"pen\")\nprint(\"c1:\", c1.items)\nprint(\"c2:\", c2.items)\nprint(\"shared list:\", c1.items is c2.items)\ntry:\n    @dataclass\n    class Cart:\n        items: list = []\n    print(\"plain list allowed:\", True)\nexcept ValueError as e:\n    print(\"dataclass blocks plain list:\", type(e).__name__)\nprint(pd.DataFrame({\"cart\": [\"c1\", \"c2\"], \"items\": [len(c1.items), len(c2.items)]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(c1.items), len(c2.items)]).tolist())\nplt.close(\"all\")",
      "tip": "The default list is created once, so c1.items and c2.items are the same object and both show pen. Python's dataclass raises ValueError for a plain list default.",
      "output": "c1: ['pen']\nc2: ['pen']\nshared list: True\ndataclass blocks plain list: ValueError\ncart  items\n  c1      1\n  c2      1\nnumpy: [1, 1]"
    },
    "task": "Show that a dataclass refuses a plain list default. Inside a try block, define @{{fn:dataclass}} class {{fn:Bad}} with field {{v:folio}} of type {{fn:list}} and a plain empty list as its default. Catch {{fn:ValueError}} and print {{s:\"list defaults are refused\"}}:\n{{out:list defaults are refused}}\\nLeave no Bad class behind in globals().",
    "expected": "list defaults are refused",
    "hint": "Write folio: list = [] on class Bad inside try. Building the class raises ValueError, so no instance is made.",
    "require": {
      "re": /(?=[\s\S]*try\s*:)(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Bad)(?=[\s\S]*folio\s*:\s*list\s*=\s*\[\s*\])(?=[\s\S]*except\s+ValueError)(?=[\s\S]*list defaults are refused)/,
      "message": "Inside try, define dataclass Bad with folio: list = [], catch ValueError and print \"list defaults are refused\".",
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "default factory list",
    "ref": {
      "title": "field(default_factory=list)",
      "text": "Use field(default_factory=list) so every instance gets a new list. The factory runs for each new instance, so lists are never shared between records.",
      "code": "@dataclass\nclass Cart:\n    items: list = field(default_factory=list)",
      "line": "Use field(default_factory=list) so every instance gets a new list"
    },
    "lesson": {
      "lead": "Use field(default_factory=list) so every instance gets a new list. The factory runs for each new instance, so lists are never shared between records.",
      "steps": [
        "Define @dataclass class Cart with items: list = field(default_factory=list).",
        "Make c1 = Cart() and c2 = Cart(). Append \"pen\" to c1.items.",
        "Print both lists, whether they are different list objects, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Cart:\n    items: list = field(default_factory=list)\nc1 = Cart()\nc2 = Cart()\nc1.items.append(\"pen\")\nprint(\"c1:\", c1.items)\nprint(\"c2:\", c2.items)\nprint(\"separate lists:\", c1.items is not c2.items)\nprint(pd.DataFrame({\"cart\": [\"c1\", \"c2\"], \"items\": [len(c1.items), len(c2.items)]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(c1.items), len(c2.items)]).tolist())\nplt.close(\"all\")",
      "tip": "field(default_factory=list) calls list() for each new Cart. c1 and c2 each have their own list, so adding to c1 leaves c2 empty.",
      "output": "c1: ['pen']\nc2: []\nseparate lists: True\ncart  items\n  c1      1\n  c2      0\nnumpy: [1, 0]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Bag}} with {{v:owner}} of type {{fn:str}} and {{v:items}} as a list made by {{fn:field}} with {{fn:default_factory}} set to {{fn:list}}. Make {{v:b1}} for {{s:\"ada\"}} and {{v:b2}} for {{s:\"sam\"}}, append {{s:\"turnip\"}} to {{v:b1.items}}, then print {{v:b1.items}}, {{v:b2.items}} and whether {{v:b1.items}} is {{v:b2.items}}:\n{{out:['turnip']\\n[]\\nfalse}}",
    "expected": "['turnip']\n[]\nfalse",
    "hint": "Write items: list = field(default_factory=list). Each instance gets its own list.",
    "require": {
      "re": /default_factory\s*=\s*list/,
      "message": "Use field(default_factory=list) so each Bag gets a fresh list."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "records and defaults",
    "intro": "No new words. A default factory gives each record its own list.",
    "task": "Define @{{fn:dataclass}} class {{fn:Team}} with {{v:name}} of type {{fn:str}} and {{v:members}} as a list from {{fn:field}} with {{fn:default_factory}} set to {{fn:list}}. Make {{v:t1}} for a team name you pick and {{v:t2}} for another name you pick, add a member name you pick to {{v:t1.members}}, then print {{v:t1}}, {{v:t2}} and whether {{v:t1.members}} is {{v:t2.members}}. Pick your own names.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@dataclass[\s\S]*class\s+Team)(?=[\s\S]*name\s*:\s*str)(?=[\s\S]*members\s*:\s*list[^=\n]*=\s*field\s*\(\s*default_factory\s*=\s*list\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Give Team a default factory for members with field(default_factory=list), then print and compare the two lists.",
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "ordering records",
    "ref": {
      "title": "ordering=True",
      "text": "@dataclass(order=True) adds the comparison methods <, <=, > and >=. They compare fields in the order the fields are written.",
      "code": "@dataclass(order=True)\nclass Score:\n    points: int\n    name: str",
      "line": "@dataclass(order=True) adds the comparison methods <, <=, > and >="
    },
    "lesson": {
      "lead": "@dataclass(order=True) adds the comparison methods <, <=, > and >=. They compare fields in the order the fields are written.",
      "steps": [
        "Define @dataclass(order=True) class Score with points: int then name: str.",
        "Make a = Score(90, \"ada\") and b = Score(80, \"sam\").",
        "Print comparisons between them, the sorted names, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(order=True)\nclass Score:\n    points: int\n    name: str\na = Score(90, \"ada\")\nb = Score(80, \"sam\")\nprint(\"a > b:\", a > b, \"a < b:\", a < b)\nprint(\"b <= a:\", b <= a)\nprint(\"sorted:\", [s.name for s in sorted([a, b])])\nprint(pd.DataFrame([asdict(b), asdict(a)]).to_string(index=False))\nprint(\"numpy:\", np.array([b.points, a.points]).tolist())\nplt.close(\"all\")",
      "tip": "The first field points decides the order, so Score(90, ada) is greater than Score(80, sam). sorted() returns the lower score first.",
      "output": "a > b: True a < b: False\nb <= a: True\nsorted: ['sam', 'ada']\n points name\n     80  sam\n     90  ada\nnumpy: [80, 90]"
    },
    "task": "Define @{{fn:dataclass}} with order turned on for class {{fn:Player}} with fields {{v:name}} of type {{fn:str}} and {{v:points}} of type {{fn:int}}. Make {{v:p1}} for {{s:\"ada\"}} with {{n:10}} and {{v:p2}} for {{s:\"ben\"}} with {{n:8}}. Print whether {{v:p1}} is less than {{v:p2}}, whether {{v:p2}} is less than {{v:p1}}, and the name of the first player in the sorted list:\n{{out:true\\nfalse\\nada}}",
    "expected": "true\nfalse\nada",
    "hint": "Use @dataclass(order=True). Comparison checks name first, so ada comes before ben. sorted([p2, p1])[0].name gives ada.",
    "require": {
      "re": /order\s*=\s*True/,
      "message": "Turn on ordering for Player and compare the two records and the sorted list."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "sorting records",
    "ref": {
      "title": "sorted records",
      "text": "sorted() uses the order methods from order=True. Use key= when you want to sort by a different field or by a computed value.",
      "code": "my_card = sorted(scores)\nby_name = sorted(scores, key=lambda my_page: my_page.name)",
      "line": "Sorted() uses the order methods from order=True"
    },
    "lesson": {
      "lead": "sorted() uses the order methods from order=True. Use key= when you want to sort by a different field or by a computed value.",
      "steps": [
        "Define @dataclass(order=True) class Score with points: int and name: str.",
        "Make scores = [Score(70, \"kim\"), Score(90, \"ada\"), Score(80, \"sam\")].",
        "Sort by default order and by name. Print both lists, lowest and highest, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(order=True)\nclass Score:\n    points: int\n    name: str\nscores = [Score(70, \"kim\"), Score(90, \"ada\"), Score(80, \"sam\")]\nby_points = sorted(scores)\nby_name = sorted(scores, key=lambda my_folio: my_folio.name)\nprint(\"by points:\", [my_folio.name for my_folio in by_points])\nprint(\"by name:\", [my_folio.name for my_folio in by_name])\nprint(\"lowest:\", min(scores).name, \"highest:\", max(scores).name)\nprint(pd.DataFrame({\"name\": [my_folio.name for my_folio in by_points], \"points\": [my_folio.points for my_folio in by_points]}).to_string(index=False))\nprint(\"numpy:\", np.array([my_folio.points for my_folio in by_name]).tolist())\nplt.close(\"all\")",
      "tip": "sorted(scores) orders by points: kim 70, sam 80, ada 90. The key function changes the order to ada, kim, sam by name.",
      "output": "by points: ['kim', 'sam', 'ada']\nby name: ['ada', 'kim', 'sam']\nlowest: kim highest: ada\nname  points\n kim      70\n sam      80\n ada      90\nnumpy: [90, 70, 80]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Score}} with fields {{v:name}} of type {{fn:str}} and {{v:points}} of type {{fn:int}}. Make records for cy with {{n:7}}, ada with {{n:9}} and ben with {{n:7}}. Sort them with {{fn:sorted}} using a key of points then name, and print the names one per line:\n{{out:ben\\ncy\\nada}}",
    "expected": "ben\ncy\nada",
    "hint": "Use key=lambda r: (r.points, r.name). ben and cy tie on 7, so name breaks the tie.",
    "require": {
      "re": /sorted\s*\(/,
      "message": "Sort the records with a key of points then name and print the names."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "asdict to a dict",
    "ref": {
      "title": "asdict()",
      "text": "asdict(record) turns a dataclass into a plain dict. It copies nested values, so changing the dict does not change the original record.",
      "code": "from dataclasses import asdict\n\nd = asdict(Point(1, 2))",
      "line": "Asdict(record) turns a dataclass into a plain dict"
    },
    "lesson": {
      "lead": "asdict(record) turns a dataclass into a plain dict. It copies nested values, so changing the dict does not change the original record.",
      "steps": [
        "Define @dataclass class Point with x: int and y: int. Make p = Point(1, 2) and d = asdict(p).",
        "Print the dict, its type and keys. Change d[\"x\"] to 99.",
        "Print the record value, the changed-only-dict check, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Point:\n    x: int\n    y: int\np = Point(1, 2)\nd = asdict(p)\nprint(\"dict:\", d, \"type:\", type(d).__name__)\nprint(\"keys:\", list(d.keys()))\nd[\"x\"] = 99\nprint(\"record x:\", p.x, \"changed dict only:\", d[\"x\"] != p.x)\nprint(pd.DataFrame([d]).to_string(index=False))\nprint(\"numpy:\", np.array([p.x, p.y]).tolist())\nplt.close(\"all\")",
      "tip": "asdict returns a new dict with the field names as keys. Changing d does not touch p, so the record still has x 1.",
      "output": "dict: {'x': 1, 'y': 2} type: dict\nkeys: ['x', 'y']\nrecord x: 1 changed dict only: True\n x  y\n99  2\nnumpy: [1, 2]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Book}} with fields {{v:title}} of type {{fn:str}} and {{v:pages}} of type {{fn:int}}. Make {{v:page}} from {{s:\"dune\"}} and {{n:412}}, convert it with {{fn:asdict}}, change the dict's {{s:\"pages\"}} value to {{n:999}}, then print the dict and {{v:page.pages}}:\n{{out:{'title': 'dune', 'pages': 999}\\n412}}",
    "expected": "{'title': 'dune', 'pages': 999}\n412",
    "hint": "d = asdict(page) makes a new dict. Changing d[\"pages\"] does not change page.pages.",
    "require": {
      "re": /asdict\s*\(/,
      "message": "Convert with asdict, change the dict, and print the dict and original pages."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "your own item tuple",
    "ref": {
      "title": "astuple()",
      "text": "astuple(record) turns a dataclass into a plain tuple of its field values in order. Nested dataclasses become nested tuples too.",
      "code": "from dataclasses import astuple\n\nt = astuple(Point(1, 2))",
      "line": "Astuple(record) turns a dataclass into a plain tuple of its field values in order"
    },
    "lesson": {
      "lead": "astuple(record) turns a dataclass into a plain tuple of its field values in order. Nested dataclasses become nested tuples too.",
      "steps": [
        "Define @dataclass class Point with x: int and y: int. Make p = Point(1, 2) and t = astuple(p).",
        "Print the tuple, its type and length. Unpack it into x and y.",
        "Print the unpacked values, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Point:\n    x: int\n    y: int\np = Point(1, 2)\nt = astuple(p)\nprint(\"tuple:\", t, \"type:\", type(t).__name__)\nx, y = t\nprint(\"unpacked:\", x, y, \"length:\", len(t))\nprint(pd.DataFrame({\"field\": [\"x\", \"y\"], \"value\": [x, y]}).to_string(index=False))\nprint(\"numpy:\", np.array(list(t)).tolist())\nplt.close(\"all\")",
      "tip": "astuple returns (1, 2) in field order. A tuple can be unpacked directly into names, which is handy for rows of values.",
      "output": "tuple: (1, 2) type: tuple\nunpacked: 1 2 length: 2\nfield  value\n    x      1\n    y      2\nnumpy: [1, 2]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Item}} with fields {{v:name}} of type {{fn:str}} and {{v:price}} of type {{fn:float}}. Pick your own item name and price, make one record, convert it with {{fn:astuple}} and print the tuple, then print a short sentence about your item using the tuple's fields. Use {{fn:print}}.",
    "expected": "",
    "hint": "Write @dataclass class Item with name: str and price: float, then t = astuple(Item('jam', 3.25)) and print it.",
    "require": {
      "re": /(?=[\s\S]*@dataclass[\s\S]*class\s+Item)(?=[\s\S]*name\s*:\s*str)(?=[\s\S]*price\s*:\s*float)(?=[\s\S]*astuple\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Define dataclass Item with name: str and price: float, then use astuple() and print.",
    },
    "intro": "Free choice. Make your own item record and show it as a tuple.",
    "open": true
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "json list of records",
    "ref": {
      "title": "json.dumps of asdict rows",
      "text": "dumps([asdict(r) for r in rows], sort_keys=True) makes one stable json list of objects. sort_keys=True keeps the key order the same on every run.",
      "code": "text = json.dumps([asdict(r) for r in rows], sort_keys=True)",
      "line": "Dumps([asdict(r) for r in rows], sort_keys=True) makes one stable json list of objects"
    },
    "lesson": {
      "lead": "json.dumps([asdict(r) for r in rows], sort_keys=True) makes one stable json list of objects. sort_keys=True keeps the key order the same on every run.",
      "steps": [
        "Define @dataclass class Point with x: int and y: int. Make rows = [Point(2, 1), Point(1, 2)].",
        "Set text = json.dumps([asdict(r) for r in rows], sort_keys=True) and loaded = json.loads(text).",
        "Print the json text, the loaded list, its type and count, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Point:\n    x: int\n    y: int\nrows = [Point(2, 1), Point(1, 2)]\ntext = json.dumps([asdict(r) for r in rows], sort_keys=True)\nloaded = json.loads(text)\nprint(\"json:\", text)\nprint(\"loaded:\", loaded)\nprint(\"list:\", isinstance(loaded, list), \"count:\", len(loaded))\nprint(pd.DataFrame(loaded).to_string(index=False))\nprint(\"numpy:\", np.array([r.x for r in rows]).tolist())\nplt.close(\"all\")",
      "tip": "Each record becomes a dict, and the list of dicts becomes json text. json.loads returns a list of plain dicts with the same values.",
      "output": "json: [{\"x\": 2, \"y\": 1}, {\"x\": 1, \"y\": 2}]\nloaded: [{'x': 2, 'y': 1}, {'x': 1, 'y': 2}]\nlist: True count: 2\n x  y\n 2  1\n 1  2\nnumpy: [2, 1]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Point}} with fields {{v:x}} and {{v:y}} of type {{fn:int}}. Make a list {{v:form}} with records for {{n:1}}, {{n:2}} and for {{n:3}}, {{n:4}}. Convert each record with {{fn:asdict}} and print the list as JSON using {{fn:json.dumps}} with sorted keys:\n{{out:[{\"x\": 1, \"y\": 2}, {\"x\": 3, \"y\": 4}]}}",
    "expected": "[{\"x\": 1, \"y\": 2}, {\"x\": 3, \"y\": 4}]",
    "hint": "Write json.dumps([asdict(r) for r in form], sort_keys=True). Python adds a space after each comma and colon.",
    "require": {
      "re": /json\.dumps\s*\(/,
      "message": "Turn the records into dicts with asdict and print them as JSON with sorted keys."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "shelf record compare and convert",
    "intro": "No new words. Compare two records, then turn them into a dict, a tuple and JSON.",
    "task": "Import {{fn:dataclass}}, {{fn:asdict}} and {{fn:astuple}} from dataclasses and {{fn:json}}. Define @{{fn:dataclass}} class {{fn:Shelf}} with fields {{v:code}} of type {{fn:str}}, {{v:slots}} of type {{fn:int}} and {{v:active}} of type {{fn:bool}} set to True. Make {{v:s1}} from a code and slot count you pick, {{v:s2}} with the same values, and {{v:s3}} from another code, another slot count and False. Print whether s1 equals s2, whether s1 equals s3, the dict from {{fn:asdict}}({{v:s1}}), the tuple from {{fn:astuple}}({{v:s3}}), and {{fn:json.dumps}} of a list holding both dicts with sorted keys. Pick your own codes and numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@dataclass[\s\S]*class\s+Shelf)(?=[\s\S]*code\s*:\s*str)(?=[\s\S]*slots\s*:\s*int)(?=[\s\S]*active\s*:\s*bool\s*=\s*True)(?=[\s\S]*asdict\s*\([^)]*\))(?=[\s\S]*astuple\s*\([^)]*\))(?=[\s\S]*json\.dumps\s*\([\s\S]*sort_keys\s*=\s*True)/,
      "message": "Define dataclass Shelf with active default True, compare records, and use asdict, astuple and json.dumps with sort_keys.",
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "default dict and set",
    "ref": {
      "title": "default factories for dict and set",
      "text": "field(default_factory=dict) and field(default_factory=set) give each instance a new empty dict or set. Do not write = {} or = set() as a plain default.",
      "code": "@dataclass\nclass Stats:\n    counts: dict = field(default_factory=dict)\n    seen: set = field(default_factory=set)",
      "line": "Field(default_factory=dict) and field(default_factory=set) give each instance a new empty dict…"
    },
    "lesson": {
      "lead": "field(default_factory=dict) and field(default_factory=set) give each instance a new empty dict or set. Do not write = {} or = set() as a plain default.",
      "steps": [
        "Define @dataclass class Stats with counts: dict = field(default_factory=dict) and seen: set = field(default_factory=set).",
        "Make s1 = Stats() and s2 = Stats(). Set s1.counts[\"a\"] = 1 and s1.seen.add(\"x\").",
        "Print both records, separate-object checks, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Stats:\n    counts: dict = field(default_factory=dict)\n    seen: set = field(default_factory=set)\ns1 = Stats()\ns2 = Stats()\ns1.counts[\"a\"] = 1\ns1.seen.add(\"x\")\nprint(\"s1 counts:\", s1.counts, \"s1 seen:\", sorted(s1.seen))\nprint(\"s2 counts:\", s2.counts, \"s2 seen:\", sorted(s2.seen))\nprint(\"separate dicts:\", s1.counts is not s2.counts, \"separate sets:\", s1.seen is not s2.seen)\nprint(pd.DataFrame({\"record\": [\"s1\", \"s2\"], \"count keys\": [len(s1.counts), len(s2.counts)], \"seen\": [len(s1.seen), len(s2.seen)]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(s1.counts), len(s2.counts)]).tolist())\nplt.close(\"all\")",
      "tip": "Each Stats instance gets its own empty dict and set. Changing s1 leaves s2 empty, so the separate checks are True.",
      "output": "s1 counts: {'a': 1} s1 seen: ['x']\ns2 counts: {} s2 seen: []\nseparate dicts: True separate sets: True\nrecord  count keys  seen\n    s1           1     1\n    s2           0     0\nnumpy: [1, 0]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Tracker}} with {{v:blank}} of type {{fn:str}}, {{v:seen}} as a set from {{fn:field}} with {{fn:default_factory}} set to {{fn:set}}, and {{v:counts}} as a dict from {{fn:field}} with {{fn:default_factory}} set to {{fn:dict}}. Make {{v:t1}} for {{s:\"a\"}} and {{v:t2}} for {{s:\"b\"}}; add {{s:\"leek\"}} to {{v:t1.seen}} and set {{v:t1.counts}} for key {{s:\"leek\"}} to {{n:1}}. Print the sorted contents of {{v:t1.seen}}, {{v:t2.seen}}, {{v:t1.counts}}, {{v:t2.counts}}, and whether the two sets are the same object:\n{{out:['leek']\\nset()\\n{'leek': 1}\\n{}\\nfalse}}",
    "expected": "['leek']\nset()\n{'leek': 1}\n{}\nfalse",
    "hint": "Use field(default_factory=set) and field(default_factory=dict). t2 gets fresh empty containers.",
    "require": {
      "re": /(?=[\s\S]*default_factory\s*=\s*set)(?=[\s\S]*default_factory\s*=\s*dict)/,
      "message": "Use fresh default factories for the set and dict and print both trackers' containers."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "fields skip compare",
    "ref": {
      "title": "compare=False",
      "text": "field(compare=False) leaves a field out of equality and ordering. Use it for metadata that should not decide whether two records are the same.",
      "code": "@dataclass(order=True)\nclass Task:\n    name: str\n    note: str = field(default=\"\", compare=False)",
      "line": "Field(compare=False) leaves a field out of equality and ordering"
    },
    "lesson": {
      "lead": "field(compare=False) leaves a field out of equality and ordering. Use it for metadata that should not decide whether two records are the same.",
      "steps": [
        "Define @dataclass(order=True) class Task with name: str and note: str = field(default=\"\", compare=False).",
        "Make t1 = Task(\"read\"), t2 = Task(\"read\", \"later\") and t3 = Task(\"write\").",
        "Print both records, the equality check, sorted names, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(order=True)\nclass Task:\n    name: str\n    note: str = field(default=\"\", compare=False)\nt1 = Task(\"read\")\nt2 = Task(\"read\", \"later\")\nt3 = Task(\"write\")\nprint(\"t1:\", t1)\nprint(\"t2:\", t2)\nprint(\"equal:\", t1 == t2, \"notes:\", repr(t1.note), repr(t2.note))\nprint(\"sorted:\", [my_blank.name for my_blank in sorted([t3, t2, t1])])\nprint(pd.DataFrame([asdict(t1), asdict(t2), asdict(t3)]).to_string(index=False))\nprint(\"numpy:\", np.array([len(t1.note), len(t2.note)]).tolist())\nplt.close(\"all\")",
      "tip": "t1 and t2 are equal and tie in sorting because note is ignored by compare. Only name decides their order.",
      "output": "t1: Task(name='read', note='')\nt2: Task(name='read', note='later')\nequal: True notes: '' 'later'\nsorted: ['read', 'read', 'write']\n name  note\n read      \n read later\nwrite      \nnumpy: [0, 5]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:User}} with {{v:name}} of type {{fn:str}} and {{v:role}} of type {{fn:str}} with default {{s:\"guest\"}} and compare turned off. Make {{v:u1}} with {{s:\"ada\"}} and {{v:u2}} with {{s:\"ada\"}} and {{s:\"admin\"}}. Print whether {{v:u1}} equals {{v:u2}}, then print both records:\n{{out:true\\nuser(name='ada', role='guest')\\nuser(name='ada', role='admin')}}",
    "expected": "true\nuser(name='ada', role='guest')\nuser(name='ada', role='admin')",
    "hint": "Write role: str = field(default=\"guest\", compare=False). The role is still shown by repr.",
    "require": {
      "re": /compare\s*=\s*False/,
      "message": "Leave role out of equality with compare=False, then print the check and both records."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "fields skip repr",
    "ref": {
      "title": "repr=False",
      "text": "field(repr=False) hides a field from the printed form of a record. The value is still stored and can be read by name.",
      "code": "@dataclass\nclass Session:\n    user: str\n    token: str = field(repr=False)",
      "line": "Field(repr=False) hides a field from the printed form of a record"
    },
    "lesson": {
      "lead": "field(repr=False) hides a field from the printed form of a record. The value is still stored and can be read by name.",
      "steps": [
        "Define @dataclass class Session with user: str and token: str = field(repr=False).",
        "Make s = Session(\"ada\", \"secret\").",
        "Print the session, read the token, check that it is hidden from repr, then print a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Session:\n    user: str\n    token: str = field(repr=False)\ns = Session(\"ada\", \"secret\")\nprint(\"session:\", s)\nprint(\"token readable:\", s.token, \"hidden in print:\", \"secret\" not in repr(s))\nprint(pd.DataFrame({\"user\": [s.user], \"token length\": [len(s.token)]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(s.user), len(s.token)]).tolist())\nplt.close(\"all\")",
      "tip": "print(s) shows Session(user='ada') without the token. s.token still returns secret when code needs it.",
      "output": "session: Session(user='ada')\ntoken readable: secret hidden in print: True\nuser  token length\n ada             6\nnumpy: [3, 6]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Login}} with {{v:user}} of type {{fn:str}} and {{v:password}} of type {{fn:str}} with {{fn:field}} and repr turned off. Make {{v:login}} from {{s:\"ada\"}} and {{s:\"hunter2\"}}, then print {{v:login}} and {{v:login.password}}:\n{{out:login(user='ada')\\nhunter2}}",
    "expected": "login(user='ada')\nhunter2",
    "hint": "Use password: str = field(repr=False). The value is stored and can still be read by name.",
    "require": {
      "re": /repr\s*=\s*False/,
      "message": "Hide password from the printed form with repr=False and read it by name."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "computed fields",
    "ref": {
      "title": "__post_init__ and init=False",
      "text": "__post_init__ runs after the generated __init__. A field marked init=False can hold a value computed from the other fields.",
      "code": "@dataclass\nclass Order:\n    item: str\n    qty: int\n    total: int = field(init=False)\n\n    def __post_init__(self):\n        self.total = self.qty * 10",
      "line": "__post_init__ runs after the generated __init__"
    },
    "lesson": {
      "lead": "__post_init__ runs after the generated __init__. A field marked init=False can hold a value computed from the other fields.",
      "steps": [
        "Define @dataclass class Order with item: str, qty: int and total: int = field(init=False).",
        "Add __post_init__(self) that sets self.total = self.qty * 10.",
        "Make o = Order(\"pen\", 3). Print the order, total, field names, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Order:\n    item: str\n    qty: int\n    total: int = field(init=False)\n    def __post_init__(self):\n        self.total = self.qty * 10\no = Order(\"pen\", 3)\nprint(\"order:\", o)\nprint(\"total:\", o.total)\nprint(\"fields:\", [my_template.name for my_template in fields(Order)])\nprint(pd.DataFrame([asdict(o)]).to_string(index=False))\nprint(\"numpy:\", np.array([o.qty, o.total]).tolist())\nplt.close(\"all\")",
      "tip": "Order takes two values in __init__, then __post_init__ fills total with 30. The printed form and asdict include the computed total.",
      "output": "order: Order(item='pen', qty=3, total=30)\ntotal: 30\nfields: ['item', 'qty', 'total']\nitem  qty  total\n pen    3     30\nnumpy: [3, 30]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Rectangle}} with fields {{v:width}} and {{v:height}} of type {{fn:int}}, plus {{v:area}} of type {{fn:int}} made with {{fn:field}} and init turned off. Add a {{fn:__post_init__}} method that sets {{v:self.area}} to width times height. Make {{v:layout}} from {{n:3}} and {{n:4}}, then print {{v:layout.area}} and {{v:layout}}:\n{{out:12\\nrectangle(width=3, height=4, area=12)}}",
    "expected": "12\nrectangle(width=3, height=4, area=12)",
    "hint": "Write area: int = field(init=False), then def __post_init__(self): self.area = self.width * self.height.",
    "require": {
      "re": /(?=[\s\S]*__post_init__)(?=[\s\S]*init\s*=\s*False)/,
      "message": "Compute area in __post_init__ and keep it out of __init__ with init=False."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "rebuild from a dict",
    "ref": {
      "title": "dataclass from a dict",
      "text": "Use **row to pass a dict's keys as field values when making a dataclass. The keys must match the field names.",
      "code": "row = {\"title\": \"dune\", \"pages\": 412}\nbook = Book(**row)",
      "line": "Use **row to pass a dict's keys as field values when making a dataclass"
    },
    "lesson": {
      "lead": "Use **row to pass a dict's keys as field values when making a dataclass. The keys must match the field names. This is useful after json.loads.",
      "steps": [
        "Define @dataclass class Book with title: str and pages: int.",
        "Set row = {\"title\": \"dune\", \"pages\": 412} and make book = Book(**row).",
        "Round trip the record through json.dumps(asdict(book), sort_keys=True) and json.loads. Print checks, the json text, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Book:\n    title: str\n    pages: int\nrow = {\"title\": \"dune\", \"pages\": 412}\nbook = Book(**row)\nprint(\"book:\", book, \"matches:\", book == Book(\"dune\", 412))\ntext = json.dumps(asdict(book), sort_keys=True)\nback = Book(**json.loads(text))\nprint(\"json:\", text)\nprint(\"round trip equal:\", back == book)\nprint(pd.DataFrame([asdict(back)]).to_string(index=False))\nprint(\"numpy:\", np.array([back.pages]).tolist())\nplt.close(\"all\")",
      "tip": "Book(**row) unpacks the dict into keyword values. Turning the record into json and back gives an equal record.",
      "output": "book: Book(title='dune', pages=412) matches: True\njson: {\"pages\": 412, \"title\": \"dune\"}\nround trip equal: True\ntitle  pages\n dune    412\nnumpy: [412]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Point}} with fields {{v:x}} and {{v:y}} of type {{fn:int}}. Make a dict {{v:notice}} with keys {{s:\"x\"}} and {{s:\"y\"}} set to {{n:3}} and {{n:7}}. Build {{v:memo}} from the dict using double star, then print {{v:memo}} and {{v:memo.x}} plus {{v:memo.y}}:\n{{out:point(x=3, y=7)\\n10}}",
    "expected": "point(x=3, y=7)\n10",
    "hint": "Write memo = Point(**notice). The dict keys must match the field names.",
    "require": {
      "re": /\*\*notice/,
      "message": "Build Point from the row dict with **notice and print the record and sum of x and y."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "fix a broken record",
    "intro": "No new words. Defaults fill missing keys when a record is built from a dict.",
    "task": "Define @{{fn:dataclass}} class {{fn:Ticket}} with {{v:title}} of type {{fn:str}}, {{v:price}} of type {{fn:float}} with default {{n:10.0}}, and {{v:qty}} of type {{fn:int}} with default {{n:1}}. Make {{v:rows}} as a list of two dicts: one with a title you pick and a price you pick; one with another title you pick and a qty you pick. Build Ticket records from the rows using double star, then print each record. Pick your own titles, prices and quantities.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@dataclass[\s\S]*class\s+Ticket)(?=[\s\S]*title\s*:\s*str)(?=[\s\S]*price\s*:\s*float\s*=\s*10\.0)(?=[\s\S]*qty\s*:\s*int\s*=\s*1)(?=[\s\S]*\*\*\w+)/,
      "message": "Give Ticket a title, price default 10.0 and qty default 1, and build each record from a row dict with **row.",
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "nested dataclasses",
    "ref": {
      "title": "nested dataclasses",
      "text": "A dataclass field can hold another dataclass. Printing, equality and asdict go through both levels, so a record can hold smaller records inside it.",
      "code": "@dataclass\nclass Author:\n    name: str\n\n@dataclass\nclass Book:\n    title: str\n    author: Author",
      "line": "A dataclass field can hold another dataclass"
    },
    "lesson": {
      "lead": "A dataclass field can hold another dataclass. Printing, equality and asdict go through both levels, so a record can hold smaller records inside it.",
      "steps": [
        "Define @dataclass class Author with name: str and @dataclass class Book with title: str and author: Author.",
        "Make b = Book(\"dune\", Author(\"frank\")).",
        "Print the book, the author name, the asdict form, the nested dict type, the tuple form, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Author:\n    name: str\n@dataclass\nclass Book:\n    title: str\n    author: Author\nb = Book(\"dune\", Author(\"frank\"))\nprint(\"book:\", b)\nprint(\"author:\", b.author.name)\nmy_notice = asdict(b)\nprint(\"dict:\", my_notice, \"nested dict type:\", type(my_notice[\"author\"]).__name__)\nprint(\"tuple:\", astuple(b))\nprint(pd.DataFrame([{\"title\": b.title, \"author\": b.author.name}]).to_string(index=False))\nprint(\"numpy:\", np.array([len(b.title), len(b.author.name)]).tolist())\nplt.close(\"all\")",
      "tip": "Book holds an Author object. print shows both levels, asdict makes the author a nested dict and astuple makes it a nested tuple.",
      "output": "book: Book(title='dune', author=Author(name='frank'))\nauthor: frank\ndict: {'title': 'dune', 'author': {'name': 'frank'}} nested dict type: dict\ntuple: ('dune', ('frank',))\ntitle author\n dune  frank\nnumpy: [4, 5]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Engine}} with {{v:power}} of type {{fn:int}}, and @{{fn:dataclass}} class {{fn:Car}} with {{v:name}} of type {{fn:str}} and {{v:engine}} of type {{fn:Engine}}. Make {{v:parcel}} from {{s:\"mini\"}} and an {{fn:Engine}} with {{n:90}}. Print {{v:parcel}} and the engine power from the dict made with {{fn:asdict}} of {{v:parcel}}:\n{{out:car(name='mini', engine=engine(power=90))\\n90}}",
    "expected": "car(name='mini', engine=engine(power=90))\n90",
    "hint": "Write engine: Engine as the second field type. asdict converts nested dataclasses into nested dicts, so read the power from the engine key.",
    "require": {
      "re": /asdict\s*\(/,
      "message": "Nest Engine inside Car and print the record and its nested engine power from asdict."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "csv rows from string",
    "ref": {
      "title": "csv.DictReader from a string",
      "text": "DictReader reads rows from any text stream. StringIO wraps a string so the csv reader can read it without touching a file.",
      "code": "csv_text = \"name,price\\npen,2.5\\nbook,8.0\"\nreader = csv.DictReader(io.StringIO(csv_text))\nrows = list(reader)",
      "line": "DictReader reads rows from any text stream"
    },
    "lesson": {
      "lead": "csv.DictReader reads rows from any text stream. io.StringIO wraps a string so the csv reader can read it without touching a file.",
      "steps": [
        "Set csv_text to a triple-quoted string with header name,price and rows pen,2.5; book,8.0 and bag,12.0 on separate lines.",
        "Set reader = csv.DictReader(io.StringIO(csv_text)) and rows = list(reader).",
        "Print the field names, first row, all rows, count, a table and the NumPy name lengths."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,price\npen,2.5\nbook,8.0\nbag,12.0\"\"\"\nreader = csv.DictReader(io.StringIO(csv_text))\nrows = list(reader)\nprint(\"fields:\", reader.fieldnames)\nprint(\"first:\", rows[0])\nprint(\"rows:\", rows)\nprint(\"count:\", len(rows))\nprint(pd.DataFrame(rows).to_string(index=False))\nprint(\"numpy:\", np.array([len(my_memo[\"name\"]) for my_memo in rows]).tolist())\nplt.close(\"all\")",
      "tip": "DictReader uses the first line as keys. Each later line becomes a dict with string values, and fieldnames keeps the header names.",
      "output": "fields: ['name', 'price']\nfirst: {'name': 'pen', 'price': '2.5'}\nrows: [{'name': 'pen', 'price': '2.5'}, {'name': 'book', 'price': '8.0'}, {'name': 'bag', 'price': '12.0'}]\ncount: 3\nname price\n pen   2.5\nbook   8.0\n bag  12.0\nnumpy: [3, 4, 3]"
    },
    "task": "Set {{v:csv_text}} to CSV text with header {{s:\"name,size\"}} and rows {{s:\"turnip,3\"}} and {{s:\"cabbage,5\"}}. Read it with {{fn:csv.DictReader}} and {{fn:io.StringIO}}. Loop over the rows and print each {{s:\"name\"}} and {{s:\"size\"}}:\n{{out:turnip 3\ncabbage 5}}",
    "expected": "turnip 3\ncabbage 5",
    "hint": "Set csv_text = \"name,size\\nturnip,3\\ncabbage,5\", read it with csv.DictReader(io.StringIO(csv_text)), then print(row[\"name\"], row[\"size\"]) for each row.",
    "require": {
      "re": /(?=[\s\S]*\bcsv_text\s*=)(?=[\s\S]*DictReader)(?=[\s\S]*StringIO)(?=[\s\S]*print\s*\()/,
      "message": "Set csv_text, read it with csv.DictReader(io.StringIO(csv_text)), and print name and size for each row.",
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "parse rows to records",
    "ref": {
      "title": "csv rows to dataclass records",
      "text": "CSV text arrives as strings. Convert numbers with int() or float(), then pass the values into a dataclass so each row becomes a typed record.",
      "code": "@dataclass\nclass Record:\n    name: str\n    price: float\n    qty: int\n\nrecords = [Record(r[\"name\"], float(r[\"price\"]), int(r[\"qty\"])) for r in rows]",
      "line": "CSV text arrives as strings"
    },
    "lesson": {
      "lead": "CSV text arrives as strings. Convert numbers with int() or float(), then pass the values into a dataclass so each row becomes a typed record.",
      "steps": [
        "Define @dataclass class Record with name: str, price: float and qty: int.",
        "Set csv_text with header name,price,qty and rows pen,2.5,4; book,8.0,2 and bag,12.0,1. Read rows with csv.DictReader(io.StringIO(csv_text)).",
        "Build records with Record(r[\"name\"], float(r[\"price\"]), int(r[\"qty\"])). Print the count, first record, field types, a table and the NumPy quantities."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Record:\n    name: str\n    price: float\n    qty: int\ncsv_text = \"\"\"name,price,qty\npen,2.5,4\nbook,8.0,2\nbag,12.0,1\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nrecords = [Record(r[\"name\"], float(r[\"price\"]), int(r[\"qty\"])) for r in rows]\nprint(\"records:\", len(records))\nprint(\"first:\", records[0])\nprint(\"price type:\", type(records[0].price).__name__, \"qty type:\", type(records[0].qty).__name__)\nprint(pd.DataFrame([asdict(r) for r in records]).to_string(index=False))\nprint(\"numpy:\", np.array([r.qty for r in records]).tolist())\nplt.close(\"all\")",
      "tip": "Each row dict feeds one Record. float() and int() turn the text numbers into real numbers before the record stores them.",
      "output": "records: 3\nfirst: Record(name='pen', price=2.5, qty=4)\nprice type: float qty type: int\nname  price  qty\n pen    2.5    4\nbook    8.0    2\n bag   12.0    1\nnumpy: [4, 2, 1]"
    },
    "task": "Set {{v:text}} to CSV text with header {{s:\"name,qty\"}} and rows {{s:\"carrot,3\"}} and {{s:\"pumpkin,5\"}}. Define @{{fn:dataclass}} class {{fn:Item}} with fields {{v:name}} of type {{fn:str}} and {{v:qty}} of type {{fn:int}}. Read {{v:text}} with {{fn:csv.DictReader}} and {{fn:io.StringIO}}, convert each {{s:\"qty\"}} with {{fn:int}}, and print each {{fn:Item}}:\n{{out:item(name='carrot', qty=3)\nitem(name='pumpkin', qty=5)}}",
    "expected": "item(name='carrot', qty=3)\nitem(name='pumpkin', qty=5)",
    "hint": "Set text = \"name,qty\\ncarrot,3\\npumpkin,5\", then build Item(name=row[\"name\"], qty=int(row[\"qty\"])) for each row and print it.",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=)(?=[\s\S]*@dataclass[\s\S]*class\s+Item)(?=[\s\S]*name\s*:\s*str)(?=[\s\S]*qty\s*:\s*int)(?=[\s\S]*DictReader)(?=[\s\S]*int\s*\()/,
      "message": "Set text, define dataclass Item, parse the rows with csv.DictReader(io.StringIO(text)) and int(), and print each Item.",
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "filter records",
    "ref": {
      "title": "filtering records",
      "text": "A list comprehension with a condition keeps only the records you need. The condition reads fields by name, so the code stays clear.",
      "code": "kept = [r for r in records if r.price >= 5.0]",
      "line": "A list comprehension with a condition keeps only the records you need"
    },
    "lesson": {
      "lead": "A list comprehension with a condition keeps only the records you need. The condition reads fields by name, so the code stays clear.",
      "steps": [
        "Define @dataclass class Record with name: str, price: float and qty: int. Build records from csv_text with rows pen,2.5,4; book,8.0,2; bag,12.0,1 and lamp,15.0,3.",
        "Set kept = [r for r in records if r.price >= 5.0].",
        "Print all and kept counts, kept names, dropped names, a table of kept records and the NumPy quantities."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Record:\n    name: str\n    price: float\n    qty: int\ncsv_text = \"\"\"name,price,qty\npen,2.5,4\nbook,8.0,2\nbag,12.0,1\nlamp,15.0,3\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nrecords = [Record(r[\"name\"], float(r[\"price\"]), int(r[\"qty\"])) for r in rows]\nkept = [r for r in records if r.price >= 5.0]\nprint(\"all:\", len(records), \"kept:\", len(kept))\nprint(\"kept names:\", [r.name for r in kept])\nprint(\"dropped names:\", [r.name for r in records if r.price < 5.0])\nprint(pd.DataFrame([asdict(r) for r in kept]).to_string(index=False))\nprint(\"numpy:\", np.array([r.qty for r in kept]).tolist())\nplt.close(\"all\")",
      "tip": "The filter keeps records whose price is 5.0 or more: book, bag and lamp. pen is dropped because 2.5 is below 5.0.",
      "output": "all: 4 kept: 3\nkept names: ['book', 'bag', 'lamp']\ndropped names: ['pen']\nname  price  qty\nbook    8.0    2\n bag   12.0    1\nlamp   15.0    3\nnumpy: [2, 1, 3]"
    },
    "task": "Set {{v:rows}} to a list of pairs: {{s:\"pen\"}} at {{n:1.5}}, {{s:\"book\"}} at {{n:8.0}} and {{s:\"bag\"}} at {{n:4.0}}. Define @{{fn:dataclass}} class {{fn:Product}} with fields {{v:name}} of type {{fn:str}} and {{v:price}} of type {{fn:float}}. Build {{v:products}} from {{v:rows}} with a list comprehension. Use a list comprehension with a condition to keep only records whose price is at least {{n:4.0}}, then print each kept name:\n{{out:book\nbag}}",
    "expected": "book\nbag",
    "hint": "Build products = [Product(name, price) for name, price in rows], keep [p for p in products if p.price >= 4.0], then print p.name for each kept record.",
    "require": {
      "re": /(?=[\s\S]*@dataclass[\s\S]*class\s+Product)(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*name\s*:\s*str)(?=[\s\S]*price\s*:\s*float)(?=[\s\S]*\[\s*\w+\s+for\s+\w+\s+in\s+\w+\s+if[^\]]*price\s*>=\s*4\.0\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Define dataclass Product, build products from rows, filter with a comprehension using price >= 4.0, and print the kept names.",
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "sort records",
    "ref": {
      "title": "sorting records",
      "text": "sorted(records, key=...) returns a new list in order. Use a tuple as the key when two records can tie on the first value.",
      "code": "ordered = sorted(kept, key=lambda r: (-r.price, r.name))",
      "line": "sorted(records, key=...) returns a new list in order"
    },
    "lesson": {
      "lead": "sorted(records, key=...) returns a new list in order. Use a tuple as the key when two records can tie on the first value.",
      "steps": [
        "Build Record rows from csv_text with pen,2.5,4; book,8.0,2; bag,8.0,1; lamp,15.0,3 and mug,6.0,5. Keep rows with price >= 6.0.",
        "Set ordered = sorted(kept, key=lambda r: (-r.price, r.name)).",
        "Print ordered names, prices, the top record, a table and the NumPy prices."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Record:\n    name: str\n    price: float\n    qty: int\ncsv_text = \"\"\"name,price,qty\npen,2.5,4\nbook,8.0,2\nbag,8.0,1\nlamp,15.0,3\nmug,6.0,5\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nrecords = [Record(r[\"name\"], float(r[\"price\"]), int(r[\"qty\"])) for r in rows]\nkept = [r for r in records if r.price >= 6.0]\nordered = sorted(kept, key=lambda r: (-r.price, r.name))\nprint(\"ordered names:\", [r.name for r in ordered])\nprint(\"prices:\", [r.price for r in ordered])\nprint(\"top:\", ordered[0].name)\nprint(pd.DataFrame([asdict(r) for r in ordered]).to_string(index=False))\nprint(\"numpy:\", np.array([r.price for r in ordered]).tolist())\nplt.close(\"all\")",
      "tip": "The minus sign puts price from high to low. bag and book tie at 8.0, so name breaks the tie and bag comes first.",
      "output": "ordered names: ['lamp', 'bag', 'book', 'mug']\nprices: [15.0, 8.0, 8.0, 6.0]\ntop: lamp\nname  price  qty\nlamp   15.0    3\n bag    8.0    1\nbook    8.0    2\n mug    6.0    5\nnumpy: [15.0, 8.0, 8.0, 6.0]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Player}} with fields {{v:name}} of type {{fn:str}} and {{v:points}} of type {{fn:int}}. Build records for cy at {{n:7}}, ada at {{n:9}} and ben at {{n:7}}. Sort them with {{fn:sorted}} and a key of points then name, then print the names one per line:\n{{out:ben\\ncy\\nada}}",
    "expected": "ben\ncy\nada",
    "hint": "Use key=lambda p: (p.points, p.name). Ties on 7 are ordered by name.",
    "require": {
      "re": /sorted\s*\(/,
      "message": "Sort the records with a key of points then name and print the names."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "records and pandas",
    "intro": "No new words. Turn records into a DataFrame with asdict and add a column.",
    "task": "Define @{{fn:dataclass}} class {{fn:Sale}} with fields {{v:item}} of type {{fn:str}} and {{v:qty}} of type {{fn:int}}. Make records for two items you pick with two quantities you pick. Turn them into a pandas DataFrame using {{fn:pd.DataFrame}} and {{fn:asdict}}, print the table with {{fn:to_string}} and no index, then print the total qty with the {{s:\"qty\"}} column's {{fn:sum}} method. Pick your own items and quantities.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@dataclass[\s\S]*class\s+Sale)(?=[\s\S]*item\s*:\s*str)(?=[\s\S]*qty\s*:\s*int)(?=[\s\S]*pd\.DataFrame\s*\()(?=[\s\S]*asdict\s*\([^)]*\))(?=[\s\S]*to_string\s*\(\s*index\s*=\s*False\s*\))(?=[\s\S]*\.sum\s*\(\s*\))/,
      "message": "Define dataclass Sale, turn the records into a DataFrame with asdict, print the table with to_string(index=False), and print the qty sum.",
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "summary dict",
    "ref": {
      "title": "summary dict",
      "text": "A summary dict gathers the important numbers from a list of records. Build it as a plain dict so it can be printed, stored or turned into json.",
      "code": "summary = {\"rows\": len(records), \"quantity\": sum(my_parcel.qty for my_parcel in records), \"value\": round(sum(my_parcel.price * my_parcel.qty for my_parcel in records), 2)}",
      "line": "A summary dict gathers the important numbers from a list of records"
    },
    "lesson": {
      "lead": "A summary dict gathers the important numbers from a list of records. Build it as a plain dict so it can be printed, stored or turned into json.",
      "steps": [
        "Define @dataclass class Record with name: str, price: float and qty: int. Build records from csv_text with rows pen,2.5,4; book,8.0,2 and bag,12.0,1.",
        "Build summary with keys rows, quantity, value and names, using len, sum and price * qty. Round value to 2 places.",
        "Print the summary, json with sort_keys=True, the value check, a table and the NumPy quantities."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Record:\n    name: str\n    price: float\n    qty: int\ncsv_text = \"\"\"name,price,qty\npen,2.5,4\nbook,8.0,2\nbag,12.0,1\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nrecords = [Record(my_note[\"name\"], float(my_note[\"price\"]), int(my_note[\"qty\"])) for my_note in rows]\nsummary = {\"rows\": len(records), \"quantity\": sum(my_note.qty for my_note in records), \"value\": round(sum(my_note.price * my_note.qty for my_note in records), 2), \"names\": [my_note.name for my_note in records]}\nprint(\"summary:\", summary)\nprint(\"json:\", json.dumps(summary, sort_keys=True))\nprint(\"value check:\", summary[\"value\"] == 38.0)\nprint(pd.DataFrame([asdict(my_note) for my_note in records]).to_string(index=False))\nprint(\"numpy:\", np.array([my_note.qty for my_note in records]).tolist())\nplt.close(\"all\")",
      "tip": "The summary holds three rows, 7 items and value 38.0. json.dumps turns the dict into one stable line when sort_keys=True is set.",
      "output": "summary: {'rows': 3, 'quantity': 7, 'value': 38.0, 'names': ['pen', 'book', 'bag']}\njson: {\"names\": [\"pen\", \"book\", \"bag\"], \"quantity\": 7, \"rows\": 3, \"value\": 38.0}\nvalue check: True\nname  price  qty\n pen    2.5    4\nbook    8.0    2\n bag   12.0    1\nnumpy: [4, 2, 1]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Sale}} with fields {{v:crate}} of type {{fn:str}} and {{v:qty}} of type {{fn:int}}. Make records for celery with {{n:3}} and pepper with {{n:5}}. Build a plain dict {{v:summary}} with key {{s:\"count\"}} set to the number of records and key {{s:\"total\"}} set to the sum of qty, then print {{v:summary}}:\n{{out:{'count': 2, 'total': 8} }}",
    "expected": "{'count': 2, 'total': 8}",
    "hint": "Use summary = {\"count\": len(sales), \"total\": sum(s.qty for s in sales)}.",
    "require": {
      "re": /summary/,
      "message": "Build the count and total summary dict and print it."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "replace a field",
    "ref": {
      "title": "replace()",
      "text": "replace(record, field=value) makes a new record with some fields changed. The original record stays the same, which is safe for frozen records too.",
      "code": "from dataclasses import replace\n\nb = replace(a, qty=5)",
      "line": "Replace(record, field=value) makes a new record with some fields changed"
    },
    "lesson": {
      "lead": "replace(record, field=value) makes a new record with some fields changed. The original record stays the same, which is safe for frozen records too.",
      "steps": [
        "Define @dataclass(frozen=True) class Item with name: str and qty: int. Make a = Item(\"pen\", 2).",
        "Set b = replace(a, qty=5).",
        "Print both records, the same-object check, both qty values, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(frozen=True)\nclass Item:\n    name: str\n    qty: int\na = Item(\"pen\", 2)\nb = replace(a, qty=5)\nprint(\"original:\", a)\nprint(\"updated:\", b)\nprint(\"same object:\", a is b, \"original qty:\", a.qty, \"updated qty:\", b.qty)\nprint(pd.DataFrame([asdict(a), asdict(b)]).to_string(index=False))\nprint(\"numpy:\", np.array([a.qty, b.qty]).tolist())\nplt.close(\"all\")",
      "tip": "replace copies the fields and changes only qty. a still has qty 2 and b has qty 5, so a frozen record can be updated safely.",
      "output": "original: Item(name='pen', qty=2)\nupdated: Item(name='pen', qty=5)\nsame object: False original qty: 2 updated qty: 5\nname  qty\n pen    2\n pen    5\nnumpy: [2, 5]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Order}} with fields {{v:chest}} of type {{fn:str}} and {{v:qty}} of type {{fn:int}}. Make {{v:folder}} from {{s:\"squash\"}} and {{n:3}}, make {{v:o2}} with {{fn:replace}} changing qty to {{n:5}}, then print {{v:folder.qty}} and {{v:o2.qty}}:\n{{out:3\\n5}}",
    "expected": "3\n5",
    "hint": "Use replace(folder, qty=5). o stays unchanged.",
    "require": {
      "re": /replace\s*\(/,
      "message": "Use replace() to make a new order with qty 5 and print both quantities."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "frozen keys",
    "ref": {
      "title": "frozen records as keys",
      "text": "A frozen dataclass is read-only and hashable, so its instances can be dict keys or set members. Two frozen records with the same field values find the same entry.",
      "code": "@dataclass(frozen=True)\nclass Key:\n    group: str\n    name: str\n\ncounts = {Key(\"a\", \"x\"): 1}",
      "line": "A frozen dataclass is read-only and hashable, so its instances can be dict keys or set members"
    },
    "lesson": {
      "lead": "A frozen dataclass is read-only and hashable, so its instances can be dict keys or set members. Two frozen records with the same field values find the same entry.",
      "steps": [
        "Define @dataclass(frozen=True) class Key with group: str and name: str.",
        "Set counts = {Key(\"a\", \"x\"): 1}. Add one to counts[Key(\"a\", \"x\")].",
        "Check a missing key, set membership, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(frozen=True)\nclass Key:\n    group: str\n    name: str\ncounts = {Key(\"a\", \"x\"): 1}\ncounts[Key(\"a\", \"x\")] += 1\nmissing = Key(\"b\", \"y\")\nprint(\"value:\", counts[Key(\"a\", \"x\")], \"entries:\", len(counts))\nprint(\"in counts:\", missing in counts, \"in set:\", Key(\"a\", \"x\") in {Key(\"a\", \"x\")})\nprint(pd.DataFrame({\"key\": [\"a:x\"], \"count\": [counts[Key(\"a\", \"x\")]]}).to_string(index=False))\nprint(\"numpy:\", np.array([counts[Key(\"a\", \"x\")], len(counts)]).tolist())\nplt.close(\"all\")",
      "tip": "The new Key(\"a\", \"x\") is equal to the key already in the dict, so the lookup finds it and the count becomes 2. The missing key is not in counts.",
      "output": "value: 2 entries: 1\nin counts: False in set: True\nkey  count\na:x      2\nnumpy: [2, 1]"
    },
    "task": "Define a frozen @{{fn:dataclass}} class {{fn:Key}} with fields {{v:binder}} of type {{fn:str}} and {{v:kind}} of type {{fn:str}}. Make {{v:k1}} and {{v:k2}} from {{s:\"a\"}} and {{s:\"x\"}}. Build a dict {{v:dossier}} with key {{v:k1}} and value {{n:10}}, then print the value found using {{v:k2}}, whether the keys are equal, and whether their hashes are equal:\n{{out:10\\ntrue\\ntrue}}",
    "expected": "10\ntrue\ntrue",
    "hint": "Frozen records are hashable, so k1 can be a dict key. Looking up k2 finds the same value. Use hash(k1) == hash(k2).",
    "require": {
      "re": /frozen\s*=\s*True/,
      "message": "Use a frozen dataclass as a dict key and compare the two keys and hashes."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "custom default factory",
    "ref": {
      "title": "a factory with a starting dict",
      "text": "A default factory can be a small function that returns a dict with starting values. Use lambda: {...} when each instance needs its own filled dict.",
      "code": "@dataclass\nclass CounterRecord:\n    name: str\n    counts: dict = field(default_factory=lambda: {\"calls\": 0, \"total\": 0})",
      "line": "A default factory can be a small function that returns a dict with starting values"
    },
    "lesson": {
      "lead": "A default factory can be a small function that returns a dict with starting values. Use lambda: {...} when each instance needs its own filled dict.",
      "steps": [
        "Define @dataclass class CounterRecord with name: str and counts: dict = field(default_factory=lambda: {\"calls\": 0, \"total\": 0}).",
        "Make c1 = CounterRecord(\"a\") and c2 = CounterRecord(\"b\"). Add one to calls and five to total in c1.counts.",
        "Print both counts, the separate check, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass CounterRecord:\n    name: str\n    counts: dict = field(default_factory=lambda: {\"calls\": 0, \"total\": 0})\nc1 = CounterRecord(\"a\")\nc2 = CounterRecord(\"b\")\nc1.counts[\"calls\"] += 1\nc1.counts[\"total\"] += 5\nprint(\"c1:\", c1.counts)\nprint(\"c2:\", c2.counts)\nprint(\"separate:\", c1.counts is not c2.counts)\nprint(pd.DataFrame([{\"name\": c1.name, **c1.counts}, {\"name\": c2.name, **c2.counts}]).to_string(index=False))\nprint(\"numpy:\", np.array([c1.counts[\"total\"], c2.counts[\"total\"]]).tolist())\nplt.close(\"all\")",
      "tip": "The lambda builds a new starting dict for every record. c1 has calls 1 and total 5, while c2 still has the starting zeros.",
      "output": "c1: {'calls': 1, 'total': 5}\nc2: {'calls': 0, 'total': 0}\nseparate: True\nname  calls  total\n   a      1      5\n   b      0      0\nnumpy: [5, 0]"
    },
    "task": "Define a function {{fn:fresh_settings}} that returns a dict with {{s:\"theme\"}} set to {{s:\"dark\"}} and {{s:\"alerts\"}} set to True. Define @{{fn:dataclass}} class {{fn:Profile}} with {{v:my_entry}} of type {{fn:str}} and {{v:settings}} as a dict from {{fn:field}} with {{fn:default_factory}} set to {{fn:fresh_settings}}. Make {{v:p1}} for {{s:\"ada\"}} and {{v:p2}} for {{s:\"sam\"}}; set {{v:p1.settings}} key {{s:\"theme\"}} to {{s:\"light\"}}. Print the theme from {{v:p1.settings}}, the theme from {{v:p2.settings}}, and whether the two settings dicts are the same object:\n{{out:light\\ndark\\nfalse}}",
    "expected": "light\ndark\nfalse",
    "hint": "Use settings: dict = field(default_factory=fresh_settings). The factory runs for each instance.",
    "require": {
      "re": /default_factory\s*=\s*fresh_settings/,
      "message": "Use fresh_settings as default_factory so each profile gets its own starting dict."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "refuse bad values",
    "ref": {
      "title": "__post_init__ checks",
      "text": "A __post_init__ method can check field values and raise ValueError for bad input. The check runs after the generated __init__ fills the fields.",
      "code": "def __post_init__(self):\n    if self.qty <= 0:\n        raise ValueError(\"qty must be positive\")",
      "line": "A __post_init__ method can check field values and raise ValueError for bad input"
    },
    "lesson": {
      "lead": "A __post_init__ method can check field values and raise ValueError for bad input. The check runs after the generated __init__ fills the fields.",
      "steps": [
        "Define @dataclass class Line with name: str and qty: int. Add __post_init__ that raises ValueError(\"qty must be positive\") when qty is 0 or less.",
        "Make good = Line(\"pen\", 3). Try to make Line(\"bag\", 0), catch ValueError as e and print the message.",
        "Print the good record, the refused message, a table and the NumPy list."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Line:\n    name: str\n    qty: int\n    def __post_init__(self):\n        if self.qty <= 0:\n            raise ValueError(\"qty must be positive\")\ngood = Line(\"pen\", 3)\nprint(\"good:\", good)\ntry:\n    bad = Line(\"bag\", 0)\n    print(\"bad allowed:\", True)\nexcept ValueError as e:\n    print(\"refused:\", e)\nprint(\"fields:\", [my_chest.name for my_chest in fields(Line)])\nprint(pd.DataFrame([asdict(good)]).to_string(index=False))\nprint(\"numpy:\", np.array([good.qty]).tolist())\nplt.close(\"all\")",
      "tip": "Line(\"pen\", 3) passes the check. Line(\"bag\", 0) raises ValueError with the clear message qty must be positive.",
      "output": "good: Line(name='pen', qty=3)\nrefused: qty must be positive\nfields: ['name', 'qty']\nname  qty\n pen    3\nnumpy: [3]"
    },
    "task": "Define @{{fn:dataclass}} class {{fn:Ticket}} with fields {{v:price}} of type {{fn:float}} and {{v:qty}} of type {{fn:int}}. Add a {{fn:__post_init__}} method that raises {{fn:ValueError}} with the message {{s:\"price must be positive\"}} when price is below zero. Make a valid {{v:my_listing}} with {{n:4.0}} and {{n:2}}, print its price. Then try to make a ticket with {{n:-1.0}} and {{n:2}}, catch {{fn:ValueError}}, and print the error message:\n{{out:4.0\\nprice must be positive}}",
    "expected": "4.0\nprice must be positive",
    "hint": "In __post_init__ use if self.price < 0: raise ValueError(\"price must be positive\").",
    "require": {
      "re": /__post_init__/,
      "message": "Validate price in __post_init__, print a valid ticket price and catch the error from a bad ticket."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "records in practice",
    "intro": "No new words. Sort records by two fields and print a count and total.",
    "task": "Define @{{fn:dataclass}} class {{fn:Order}} with fields {{v:item}} of type {{fn:str}}, {{v:qty}} of type {{fn:int}} with default {{n:1}}, and {{v:tags}} as a list from {{fn:field}} with {{fn:default_factory}} set to {{fn:list}}. Make a list with one item you pick at a quantity you pick, then two more orders with two item names you pick and the default quantity. Sort the list by item, then by qty from high to low, print one line per record with item and qty separated by a space, then print a summary dict with keys {{s:\"count\"}} and {{s:\"total\"}}. Pick your own items and quantities.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@dataclass[\s\S]*class\s+Order)(?=[\s\S]*item\s*:\s*str)(?=[\s\S]*qty\s*:\s*int\s*=\s*1)(?=[\s\S]*default_factory\s*=\s*list)(?=[\s\S]*sorted\s*\()/,
      "message": "Give Order qty default 1 and tags default factory list, sort the orders with a tuple key, and print the summary.",
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end csv record",
    "ref": {
      "title": "the end job with csv records",
      "text": "Build the small end job in one program: a Record dataclass, csv rows read from a string, numbers parsed, rows filtered and sorted, then a summary dict.",
      "code": "kept = [my_dossier for my_dossier in records if my_dossier.price >= 5.0]\nordered = sorted(kept, key=lambda my_dossier: (-my_dossier.price, my_dossier.name))\nsummary = {\"rows\": len(ordered), \"value\": round(sum(my_dossier.price * my_dossier.qty for my_dossier in ordered), 2)}",
      "line": "Build the small end job in one program: a Record dataclass, csv rows read from a string,…"
    },
    "lesson": {
      "lead": "Build the small end job in one program: a Record dataclass, csv rows read from a string, numbers parsed, rows filtered and sorted, then a summary dict.",
      "steps": [
        "Define @dataclass class Record with name: str, kind: str, price: float and qty: int.",
        "Set csv_text with header name,kind,price,qty and rows pen,office,2.5,4; book,study,8.0,2; bag,travel,12.0,1 and lamp,office,15.0,3. Read rows with csv.DictReader(io.StringIO(csv_text)) and build records with float price and int qty.",
        "Keep price >= 5.0 and sort by (-price, name). Build summary with rows, quantity, value and top. Print counts, raw names, ordered names, summary, summary json, a table and the NumPy value."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Record:\n    name: str\n    kind: str\n    price: float\n    qty: int\ncsv_text = \"\"\"name,kind,price,qty\npen,office,2.5,4\nbook,study,8.0,2\nbag,travel,12.0,1\nlamp,office,15.0,3\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nrecords = [Record(my_folder[\"name\"], my_folder[\"kind\"], float(my_folder[\"price\"]), int(my_folder[\"qty\"])) for my_folder in rows]\nkept = [my_folder for my_folder in records if my_folder.price >= 5.0]\nordered = sorted(kept, key=lambda my_folder: (-my_folder.price, my_folder.name))\nsummary = {\"rows\": len(ordered), \"quantity\": sum(my_folder.qty for my_folder in ordered), \"value\": round(sum(my_folder.price * my_folder.qty for my_folder in ordered), 2), \"top\": ordered[0].name}\nprint(\"records:\", len(records), \"kept:\", len(kept))\nprint(\"raw names:\", [my_folder.name for my_folder in records])\nprint(\"ordered names:\", [my_folder.name for my_folder in ordered])\nprint(\"summary:\", summary)\nprint(\"summary json:\", json.dumps(summary, sort_keys=True))\nprint(pd.DataFrame([asdict(my_folder) for my_folder in ordered]).to_string(index=False))\nprint(\"numpy value:\", round(float(np.sum([my_folder.price * my_folder.qty for my_folder in ordered])), 2))\nplt.close(\"all\")",
      "tip": "Four csv rows become four Record objects. Filtering keeps three, sorting puts lamp first, and the summary dict reports 3 rows, 6 items, value 73.0 and top lamp.",
      "output": "records: 4 kept: 3\nraw names: ['pen', 'book', 'bag', 'lamp']\nordered names: ['lamp', 'bag', 'book']\nsummary: {'rows': 3, 'quantity': 6, 'value': 73.0, 'top': 'lamp'}\nsummary json: {\"quantity\": 6, \"rows\": 3, \"top\": \"lamp\", \"value\": 73.0}\nname   kind  price  qty\nlamp office   15.0    3\n bag travel   12.0    1\nbook  study    8.0    2\nnumpy value: 73.0"
    },
    "task": "Set {{v:csv_text}} to CSV text with header {{s:\"name,qty,price\"}} and rows {{s:\"kale,2,1.5\"}}, {{s:\"aubergine,1,3.0\"}} and {{s:\"kale,4,0.5\"}}. Define @{{fn:dataclass}} class {{fn:Record}} with fields {{v:name}} of type {{fn:str}}, {{v:qty}} of type {{fn:int}} and {{v:price}} of type {{fn:float}}. Read {{v:csv_text}} with {{fn:csv.DictReader}} and {{fn:io.StringIO}}; convert {{s:\"qty\"}} with {{fn:int}} and {{s:\"price\"}} with {{fn:float}}. Keep only records with qty at least {{n:2}}, sort them by name, and print each kept {{fn:Record}}:\n{{out:record(name='kale', qty=2, price=1.5)\nrecord(name='kale', qty=4, price=0.5)}}",
    "expected": "Record(name='kale', qty=2, price=1.5)\nRecord(name='kale', qty=4, price=0.5)",
    "hint": "Build Record(name=row[\"name\"], qty=int(row[\"qty\"]), price=float(row[\"price\"])) for each row, then filter qty >= 2, sort by name and print.",
    "require": {
      "re": /(?=[\s\S]*\bcsv_text\s*=)(?=[\s\S]*@dataclass[\s\S]*class\s+Record)(?=[\s\S]*DictReader)(?=[\s\S]*int\s*\()(?=[\s\S]*float\s*\()(?=[\s\S]*qty\s*>=\s*2)(?=[\s\S]*sorted\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Set csv_text, define dataclass Record, parse CSV rows into records, filter qty >= 2, sort by name and print them.",
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end summary json",
    "ref": {
      "title": "the end summary as json",
      "text": "Write the summary dict and the ordered records as json. The summary is one object; the records are a list of asdict objects with sorted keys.",
      "code": "print(json.dumps(summary, sort_keys=True))\nprint(json.dumps([asdict(main_coupon) for main_coupon in ordered], sort_keys=True))",
      "line": "Write the summary dict and the ordered records as json"
    },
    "lesson": {
      "lead": "Write the summary dict and the ordered records as json. The summary is one object; the records are a list of asdict objects with sorted keys.",
      "steps": [
        "Build @dataclass class Record with name: str, price: float and qty: int. Read csv_text with header name,price,qty and rows pen,2.5,4; book,8.0,2; bag,12.0,1 and lamp,15.0,3.",
        "Keep price >= 5.0 and sort by (-price, name). Build summary with rows, quantity, value and top.",
        "Print summary, summary json, records json, reloaded names and count, the first tuple, a table and the NumPy total."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Record:\n    name: str\n    price: float\n    qty: int\ncsv_text = \"\"\"name,price,qty\npen,2.5,4\nbook,8.0,2\nbag,12.0,1\nlamp,15.0,3\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nrecords = [Record(main_listing[\"name\"], float(main_listing[\"price\"]), int(main_listing[\"qty\"])) for main_listing in rows]\nkept = [main_listing for main_listing in records if main_listing.price >= 5.0]\nordered = sorted(kept, key=lambda main_listing: (-main_listing.price, main_listing.name))\nsummary = {\"rows\": len(ordered), \"quantity\": sum(main_listing.qty for main_listing in ordered), \"value\": round(sum(main_listing.price * main_listing.qty for main_listing in ordered), 2), \"top\": ordered[0].name}\nsummary_text = json.dumps(summary, sort_keys=True)\nrecords_text = json.dumps([asdict(main_listing) for main_listing in ordered], sort_keys=True)\nloaded = json.loads(records_text)\nprint(\"summary:\", summary)\nprint(\"summary json:\", summary_text)\nprint(\"records json:\", records_text)\nprint(\"loaded names:\", [main_voucher[\"name\"] for main_voucher in loaded], \"count:\", len(loaded))\nprint(\"first tuple:\", astuple(ordered[0]))\nprint(pd.DataFrame([asdict(main_listing) for main_listing in ordered]).to_string(index=False))\nprint(\"numpy total:\", round(float(np.sum([main_listing.price * main_listing.qty for main_listing in ordered])), 2))\nplt.close(\"all\")",
      "tip": "The summary json has sorted keys and the records json is a list of three objects. json.loads gives back plain dicts with the same names and order.",
      "output": "summary: {'rows': 3, 'quantity': 6, 'value': 73.0, 'top': 'lamp'}\nsummary json: {\"quantity\": 6, \"rows\": 3, \"top\": \"lamp\", \"value\": 73.0}\nrecords json: [{\"name\": \"lamp\", \"price\": 15.0, \"qty\": 3}, {\"name\": \"bag\", \"price\": 12.0, \"qty\": 1}, {\"name\": \"book\", \"price\": 8.0, \"qty\": 2}]\nloaded names: ['lamp', 'bag', 'book'] count: 3\nfirst tuple: ('lamp', 15.0, 3)\nname  price  qty\nlamp   15.0    3\n bag   12.0    1\nbook    8.0    2\nnumpy total: 73.0"
    },
    "task": "Set {{v:csv_text}} to CSV text with header {{s:\"name,qty,price\"}} and rows {{s:\"kale,2,1.5\"}}, {{s:\"aubergine,1,3.0\"}} and {{s:\"kale,4,0.5\"}}. Define @{{fn:dataclass}} class {{fn:Record}} with fields {{v:name}} of type {{fn:str}}, {{v:qty}} of type {{fn:int}} and {{v:price}} of type {{fn:float}}. Read {{v:csv_text}} with {{fn:csv.DictReader}} and {{fn:io.StringIO}}, convert the numbers, keep rows with qty at least {{n:2}}, and sort by name. Build a summary dict with {{s:\"count\"}} equal to the number of kept records, {{s:\"total\"}} equal to their total qty, and {{s:\"rows\"}} equal to a list of {{fn:asdict}} records. Print {{fn:json.dumps}} of the summary with sorted keys:\n{{out:{\"count\": 2, \"rows\": [{\"name\": \"kale\", \"price\": 1.5, \"qty\": 2}, {\"name\": \"kale\", \"price\": 0.5, \"qty\": 4}], \"total\": 6} }}",
    "expected": "{\"count\": 2, \"rows\": [{\"name\": \"kale\", \"price\": 1.5, \"qty\": 2}, {\"name\": \"kale\", \"price\": 0.5, \"qty\": 4}], \"total\": 6}",
    "hint": "Set csv_text, build Record rows, then summary = {\"count\": len(kept), \"total\": sum(r.qty for r in kept), \"rows\": [asdict(r) for r in kept]} and print(json.dumps(summary, sort_keys=True)).",
    "require": {
      "re": /(?=[\s\S]*\bcsv_text\s*=)(?=[\s\S]*@dataclass[\s\S]*class\s+Record)(?=[\s\S]*DictReader)(?=[\s\S]*json\.dumps\s*\([\s\S]*sort_keys\s*=\s*True)(?=[\s\S]*asdict\s*\([^)]*\))(?=[\s\S]*qty\s*>=\s*2)/,
      "message": "Set csv_text, define dataclass Record, parse and keep qty >= 2, build the count/total/asdict rows summary and print it with json.dumps and sorted keys.",
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end record picture",
    "ref": {
      "title": "the end record picture",
      "text": "Draw one bar for each kept record from its price times qty. Save the figure to memory, close it, and print the summary dict with the table and checks.",
      "code": "fig, ax = plt.subplots(figsize=(6, 3))\nax.bar([r.name for r in ordered], values)\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "line": "Draw one bar for each kept record from its price times qty"
    },
    "lesson": {
      "lead": "Draw one bar for each kept record from its price times qty. Save the figure to memory, close it, and print the summary dict with the table and checks.",
      "steps": [
        "Build @dataclass class Record with name: str, price: float and qty: int. Read csv_text with header name,price,qty and rows pen,2.5,4; book,8.0,2; bag,12.0,1 and lamp,15.0,3.",
        "Keep price >= 5.0 and sort by (-price, name). Set values = [round(r.price * r.qty, 2) for r in ordered] and build summary with rows, quantity, value and top.",
        "Draw bars for ordered names with these values, title record value by name and ylabel value. Save to io.BytesIO and close. Print summary, saved figure, closed, a table and the NumPy max."
      ],
      "code": "from dataclasses import dataclass, field, asdict, astuple, fields, replace\nimport json\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass\nclass Record:\n    name: str\n    price: float\n    qty: int\ncsv_text = \"\"\"name,price,qty\npen,2.5,4\nbook,8.0,2\nbag,12.0,1\nlamp,15.0,3\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nrecords = [Record(r[\"name\"], float(r[\"price\"]), int(r[\"qty\"])) for r in rows]\nkept = [r for r in records if r.price >= 5.0]\nordered = sorted(kept, key=lambda r: (-r.price, r.name))\nvalues = [round(r.price * r.qty, 2) for r in ordered]\nsummary = {\"rows\": len(ordered), \"quantity\": sum(r.qty for r in ordered), \"value\": round(sum(values), 2), \"top\": ordered[0].name}\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar([r.name for r in ordered], values)\nax.set_title(\"record value by name\")\nax.set_ylabel(\"value\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"summary:\", summary)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.get_fignums())\nprint(pd.DataFrame([asdict(r) for r in ordered]).to_string(index=False))\nprint(\"numpy max:\", round(float(np.max(values)), 2))\nplt.close(\"all\")",
      "tip": "The bars are lamp 45.0, bag 12.0 and book 16.0. The figure is saved as png bytes in memory and closed, and the summary dict still reports the same three records and value 73.0.",
      "output": "summary: {'rows': 3, 'quantity': 6, 'value': 73.0, 'top': 'lamp'}\nsaved figure: True\nclosed: True\nname  price  qty\nlamp   15.0    3\n bag   12.0    1\nbook    8.0    2\nnumpy max: 45.0"
    },
    "task": "Set {{v:csv_text}} to CSV text with header {{s:\"name,qty,price\"}} and rows {{s:\"kale,2,1.5\"}}, {{s:\"aubergine,1,3.0\"}} and {{s:\"kale,4,0.5\"}}. Define @{{fn:dataclass}} class {{fn:Record}} with fields {{v:name}} of type {{fn:str}}, {{v:qty}} of type {{fn:int}} and {{v:price}} of type {{fn:float}}. Read {{v:csv_text}} with {{fn:csv.DictReader}} and {{fn:io.StringIO}}, keep rows with qty at least {{n:2}}, and sort by name. Build labels from the names and values from price times qty. Draw one bar per kept record with {{fn:plt.bar}}, save the figure as PNG to an in-memory {{fn:BytesIO}} buffer, close the figure, then print the number of bars, the total value and whether the buffer has bytes:\n{{out:bars: 2\ntotal: 5.0\nsaved: true}}",
    "expected": "bars: 2\ntotal: 5.0\nsaved: true",
    "hint": "Set csv_text, build Record rows, then buf = io.BytesIO(), fig.savefig(buf, format=\"png\"), and print(len(labels)), print(sum(values)) and print(buf.tell() > 0).",
    "require": {
      "re": /(?=[\s\S]*\bcsv_text\s*=)(?=[\s\S]*@dataclass[\s\S]*class\s+Record)(?=[\s\S]*DictReader)(?=[\s\S]*qty\s*>=\s*2)(?=[\s\S]*plt\.bar)(?=[\s\S]*BytesIO)/,
      "message": "Set csv_text, build Record rows, draw the kept records with plt.bar, save the figure to a BytesIO PNG buffer, and print bars, total value and saved.",
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "dataclasses exit",
    "intro": "No new words. Build a complete frozen record program from CSV rows to a JSON summary.",
    "task": "Build a final records program. Define a frozen @{{fn:dataclass}} class {{fn:Record}} with fields {{v:name}} of type {{fn:str}}, {{v:qty}} of type {{fn:int}} and {{v:price}} of type {{fn:float}}. Read CSV text with header {{s:\"name,qty,price\"}} and three rows you write (two items with quantity at least {{n:2}}, one row with quantity {{n:1}}) using {{fn:csv.DictReader}} and {{fn:io.StringIO}}; convert qty with {{fn:int}} and price with {{fn:float}}, keep rows with qty at least {{n:2}}, and sort them by name. Use {{fn:replace}} to make a copy of the first kept record with qty set to a new number you pick. Print the kept records, the replaced record, the tuple from {{fn:astuple}} of the first kept record, and a JSON summary with {{s:\"count\"}}, {{s:\"total\"}} qty and {{s:\"rows\"}} from {{fn:asdict}}, using {{fn:json.dumps}} with sorted keys. Pick your own items, quantities and prices.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*frozen\s*=\s*True)(?=[\s\S]*@dataclass[\s\S]*class\s+Record)(?=[\s\S]*name\s*:\s*str)(?=[\s\S]*qty\s*:\s*int)(?=[\s\S]*price\s*:\s*float)(?=[\s\S]*csv\.DictReader)(?=[\s\S]*io\.StringIO)(?=[\s\S]*replace\s*\([^)]*\))(?=[\s\S]*astuple\s*\([^)]*\))(?=[\s\S]*asdict\s*\([^)]*\))(?=[\s\S]*json\.dumps\s*\([\s\S]*sort_keys\s*=\s*True)/,
      "message": "Use a frozen Record, CSV parsing with DictReader and StringIO, replace, astuple, asdict and a sorted-key JSON summary.",
    },
    "open": true
  }
];
