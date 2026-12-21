// Iterators and context managers: iter and next, StopIteration, custom
// iterators, lazy enumerate and zip, StringIO lines, with blocks, __enter__
// and __exit__, a fixed-word timer, undo and restore, @contextmanager
// sections, csv rows through iterators and an end bar picture.
// 33 lessons, six challenges and the exit last.

export const ITERATORS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "iter and next",
    "ref": {
      "title": "iter() and next()",
      "text": "iter(seq) returns an iterator. next(it) gives one item and moves the iterator forward.",
      "code": "it = iter([10, 20, 30])\nprint(next(it))\nprint(next(it))",
      "line": "Iter(seq) returns an iterator"
    },
    "lesson": {
      "lead": "iter(seq) returns an iterator. next(it) gives one item and moves the iterator forward. When the iterator is empty, next raises StopIteration.",
      "steps": [
        "Make numbers = [10, 20, 30] and it = iter(numbers).",
        "Print the first, second and third value with next(it), then print the iterator type name.",
        "Print a table of positions and values, the NumPy list, and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnumbers = [10, 20, 30]\nit = iter(numbers)\nprint(\"first:\", next(it))\nprint(\"second:\", next(it))\nprint(\"third:\", next(it))\nprint(\"iterator type:\", type(it).__name__)\nprint(pd.DataFrame({\"position\": [1, 2, 3], \"value\": [10, 20, 30]}).to_string(index=False))\nprint(\"numpy:\", np.array([10, 20, 30]).tolist())\nplt.close(\"all\")",
      "tip": "iter() gives a moving reader. next() hands back one value each time and keeps its place.",
      "output": "first: 10\nsecond: 20\nthird: 30\niterator type: list_iterator\n position  value\n        1     10\n        2     20\n        3     30\nnumpy: [10, 20, 30]"
    },
    "task": "Make a tuple called {{v:letters}} with {{s:\"p\"}}, {{s:\"q\"}} and {{s:\"r\"}}. Set {{v:it}} to {{fn:iter}} over {{v:letters}}, print the first two values with {{fn:next}}, then print the iterator type name. Show {{out:p\\nq\\ntuple_iterator}}.",
    "expected": "p\nq\ntuple_iterator",
    "hint": "Call next(it) twice, then type(it).__name__.",
    "require": {
      "re": /iter\s*\(\s*letters\s*\)[\s\S]*next\s*\(\s*it\s*\)/,
      "message": "Use iter(letters) and next(it)."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "StopIteration",
    "ref": {
      "title": "StopIteration",
      "text": "When next() has no items left, it raises StopIteration. A for loop catches that error and stops at the right time.",
      "code": "try:\n    next(it)\nexcept StopIteration:\n    print(\"done\")",
      "line": "When next() has no items left, it raises StopIteration"
    },
    "lesson": {
      "lead": "When next() has no items left, it raises StopIteration. A for loop catches that error and stops at the right time.",
      "steps": [
        "Make it = iter([\"x\"]) and print its one value with next(it).",
        "Call next(it) again inside a try block and catch StopIteration as e.",
        "Print the error type name, a small table and the NumPy list, then close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nit = iter([\"x\"])\nprint(\"value:\", next(it))\ntry:\n    next(it)\n    print(\"still has items:\", True)\nexcept StopIteration as e:\n    print(\"stopped:\", type(e).__name__)\nprint(pd.DataFrame({\"call\": [1, 2], \"result\": [\"x\", \"StopIteration\"]}).to_string(index=False))\nprint(\"numpy:\", np.array([1, 0]).tolist())\nplt.close(\"all\")",
      "tip": "An iterator signals the end with StopIteration. Catch that error to stop cleanly.",
      "output": "value: x\nstopped: StopIteration\n call        result\n    1             x\n    2 StopIteration\nnumpy: [1, 0]"
    },
    "task": "Set {{v:values}} to [{{n:7}}, {{n:8}}]. Make {{v:it}} with {{fn:iter}} over {{v:values}}. Print both values with {{fn:next}}, then call {{fn:next}} once more inside a try block, catch {{fn:StopIteration}} as {{v:stream}}, and print the error type name. Show {{out:7\\n8\\nstopiteration}}.",
    "expected": "7\n8\nstopiteration",
    "hint": "Put the third next(it) call inside try and catch StopIteration as stream.",
    "require": {
      "re": /(?=[\s\S]*\bvalues\b)(?=[\s\S]*iter\s*\(\s*values\s*\))(?=[\s\S]*except\s+StopIteration)/,
      "message": "Catch StopIteration after the iterator runs out."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "for loop by hand",
    "ref": {
      "title": "for loop by hand",
      "text": "A for loop calls iter() once, then calls next() over and over until StopIteration. Writing the same loop by hand shows the hidden steps.",
      "code": "it = iter(values)\nwhile True:\n    try:\n        tape = next(it)\n    except StopIteration:\n        break",
      "line": "A for loop calls iter() once, then calls next() over and over until StopIteration"
    },
    "lesson": {
      "lead": "A for loop calls iter() once, then calls next() over and over until StopIteration. Writing the same loop by hand shows the hidden steps.",
      "steps": [
        "Make items = [2, 4, 6].",
        "Collect the items into by_loop with a for loop and into by_hand with iter(), a while True loop and next().",
        "Catch StopIteration to break, compare the two lists, print a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nitems = [2, 4, 6]\nby_loop = []\nfor yarn in items:\n    by_loop.append(yarn)\nby_hand = []\nit = iter(items)\nwhile True:\n    try:\n        by_hand.append(next(it))\n    except StopIteration:\n        break\nprint(\"for loop:\", by_loop)\nprint(\"by hand:\", by_hand)\nprint(\"same:\", by_loop == by_hand)\nprint(pd.DataFrame({\"step\": [1, 2, 3], \"value\": by_hand}).to_string(index=False))\nprint(\"numpy:\", np.array(by_hand).tolist())\nplt.close(\"all\")",
      "tip": "A for loop is a polite while loop around next(). It stops when next() raises StopIteration.",
      "output": "for loop: [2, 4, 6]\nby hand: [2, 4, 6]\nsame: True\n step  value\n    1      2\n    2      4\n    3      6\nnumpy: [2, 4, 6]"
    },
    "task": "Set {{v:values}} to [{{n:2}}, {{n:5}}, {{n:8}}]. Collect {{v:values}} into {{v:trickle}} with a for loop and into {{v:flow}} with {{fn:iter}} and a while loop. Stop the while loop by catching {{fn:StopIteration}}, then print both lists and whether they are equal. Show {{out:[2, 5, 8]\\n[2, 5, 8]\\ntrue}}.",
    "expected": "[2, 5, 8]\n[2, 5, 8]\ntrue",
    "hint": "Use next(it) inside try and break when StopIteration is raised.",
    "require": {
      "re": /(?=[\s\S]*\bvalues\b)(?=[\s\S]*for\s+\w+\s+in\s+values)(?=[\s\S]*while\s+True)(?=[\s\S]*next\s*\(\s*it\s*\))(?=[\s\S]*except\s+StopIteration)/,
      "message": "Read all values by hand with while True, next(it) and except StopIteration."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "iterable vs iterator",
    "ref": {
      "title": "iterable vs iterator",
      "text": "An iterable is anything iter() can read, like a list or a string. An iterator is the moving reader iter() returns.",
      "code": "items = [1, 2]\nit = iter(items)\nprint(iter(it) is it)",
      "line": "An iterable is anything iter() can read, like a list or a string"
    },
    "lesson": {
      "lead": "An iterable is anything iter() can read, like a list or a string. An iterator is the moving reader iter() returns. Calling iter() on an iterator gives the same iterator back.",
      "steps": [
        "Make items = [1, 2, 3] and it = iter(items).",
        "Check whether iter(items) is it and whether iter(it) is it.",
        "Print the first next value, the types, a small table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nitems = [1, 2, 3]\nit = iter(items)\nprint(\"new each time:\", iter(items) is it)\nprint(\"iterator returns itself:\", iter(it) is it)\nprint(\"first:\", next(it))\nprint(\"type:\", type(it).__name__, \"iterable type:\", type(items).__name__)\nprint(pd.DataFrame({\"name\": [\"items\", \"it\"], \"kind\": [\"iterable\", \"iterator\"]}).to_string(index=False))\nprint(\"numpy:\", np.array([int(iter(it) is it), next(it)]).tolist())\nplt.close(\"all\")",
      "tip": "iter(list) makes a new iterator each time. iter(iterator) returns the same iterator, so it keeps its place.",
      "output": "new each time: False\niterator returns itself: True\nfirst: 1\ntype: list_iterator iterable type: list\n name     kind\nitems iterable\n   it iterator\nnumpy: [1, 2]"
    },
    "task": "Set {{v:it}} to {{fn:iter}} on the list [{{s:\"crimson\"}}, {{s:\"indigo\"}}]. Print whether calling {{fn:iter}} on {{v:it}} returns the same object, and whether calling {{fn:iter}} on the original list returns the same object. Show {{out:true\\nfalse}}.",
    "expected": "true\nfalse",
    "hint": "Compare with is. An iterator returns itself, while a list makes a new iterator.",
    "require": {
      "re": /(?=[\s\S]*iter\s*\(\s*it\s*\)\s+is\s+it)(?=[\s\S]*iter\s*\(\s*items\s*\)\s+is\s+it|\iter\s*\(\s*\w+\s*\)\s+is\s+it)/,
      "message": "Compare iter(it) with it using is."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "one pass only",
    "ref": {
      "title": "one pass only",
      "text": "An iterator runs out after one full pass. A list can be looped over again, but a finished iterator gives an empty result the next time.",
      "code": "it = iter([1, 2])\nroll = list(it)\nsecond = list(it)",
      "line": "An iterator runs out after one full pass"
    },
    "lesson": {
      "lead": "An iterator runs out after one full pass. A list can be looped over again, but a finished iterator gives an empty result the next time.",
      "steps": [
        "Make numbers = [1, 2, 3] and it = iter(numbers).",
        "Set first_pass = list(it) and second_pass = list(it), then set again = list(numbers).",
        "Print all three results, check the empty second pass, print a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnumbers = [1, 2, 3]\nit = iter(numbers)\nfirst_pass = list(it)\nsecond_pass = list(it)\nagain = list(numbers)\nprint(\"first pass:\", first_pass)\nprint(\"second pass:\", second_pass)\nprint(\"list again:\", again)\nprint(\"iterator empty now:\", second_pass == [])\nprint(pd.DataFrame({\"pass\": [\"first\", \"second\", \"list again\"], \"items\": [len(first_pass), len(second_pass), len(again)]}).to_string(index=False))\nprint(\"numpy:\", np.array(first_pass).tolist())\nplt.close(\"all\")",
      "tip": "The list can be read again because list(numbers) makes a new iterator. The old iterator stays empty.",
      "output": "first pass: [1, 2, 3]\nsecond pass: []\nlist again: [1, 2, 3]\niterator empty now: True\n      pass  items\n     first      3\n    second      0\nlist again      3\nnumpy: [1, 2, 3]"
    },
    "task": "Set {{v:current}} to [{{n:4}}, {{n:5}}] and {{v:it}} to {{fn:iter}} over {{v:current}}. Print {{fn:list}} of {{v:it}} twice, then print the list from a fresh pass over {{v:current}}. Show {{out:[4, 5]\\n[]\\n[4, 5]}}.",
    "expected": "[4, 5]\n[]\n[4, 5]",
    "hint": "The second list(it) sees an empty iterator and gives an empty list.",
    "require": {
      "re": /iter\s*\(\s*current\s*\)[\s\S]*list\s*\(\s*it\s*\)[\s\S]*list\s*\(\s*it\s*\)/,
      "message": "Call list(it) twice on the same iterator, then list(current)."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "iterator basics",
    "intro": "No new words. One iterator hands out values until it runs out.",
    "task": "Set {{v:tide}} to a list of three words you pick and {{v:it}} to {{fn:iter}} over {{v:tide}}. Print the first value with {{fn:next}}. Finish the same iterator by hand with a while loop and {{fn:next}}, catching {{fn:StopIteration}} and adding each value to {{v:wave}}. Print {{v:wave}}, then print {{fn:list}} of {{v:it}} to show that the iterator is empty. Pick your own three words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*while\s+)(?=[\s\S]*next\s*\(\s*it\s*\))(?=[\s\S]*except\s+StopIteration)/,
      "message": "Finish the iterator by hand with a while loop, next(it) and except StopIteration."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "counter iterator class",
    "ref": {
      "title": "counter iterator class",
      "text": "A class is an iterator when __iter__ returns self and __next__ returns the next value. When the limit is reached, __next__ raises StopIteration.",
      "code": "class Counter:\n    def __init__(self, limit):\n        self.current = 0\n        self.limit = limit\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current >= self.limit:\n            raise StopIteration\n        self.current += 1\n        return self.current",
      "line": "A class is an iterator when __iter__ returns self and __next__ returns the next value"
    },
    "lesson": {
      "lead": "A class is an iterator when __iter__ returns self and __next__ returns the next value. When the limit is reached, __next__ raises StopIteration.",
      "steps": [
        "Define class Counter with __init__(self, limit), __iter__ returning self and __next__ checking the limit.",
        "Raise StopIteration when current is at or past the limit; otherwise add one and return current.",
        "Read three values from Counter(3), catch the next StopIteration, show list(Counter(4)), a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass Counter:\n    def __init__(self, limit):\n        self.current = 0\n        self.limit = limit\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current >= self.limit:\n            raise StopIteration\n        self.current += 1\n        return self.current\nit = Counter(3)\nprint(\"next:\", next(it), next(it), next(it))\ntry:\n    next(it)\n    print(\"extra value allowed:\", True)\nexcept StopIteration as pack:\n    print(\"stopped:\", type(pack).__name__)\nprint(\"list:\", list(Counter(4)))\nprint(pd.DataFrame({\"step\": [1, 2, 3], \"value\": [1, 2, 3]}).to_string(index=False))\nprint(\"numpy:\", np.array(list(Counter(4))).tolist())\nplt.close(\"all\")",
      "tip": "The class keeps its own position in self.current. __next__ checks the limit before it hands out a value.",
      "output": "next: 1 2 3\nstopped: StopIteration\nlist: [1, 2, 3, 4]\n step  value\n    1      1\n    2      2\n    3      3\nnumpy: [1, 2, 3, 4]"
    },
    "task": "Write class {{fn:Counter}} with {{fn:__init__}} taking {{v:limit}}, {{fn:__iter__}} returning self, and {{fn:__next__}} raising {{fn:StopIteration}} at the limit. Print {{fn:list}} of {{fn:Counter}} with limit {{n:4}}, then catch {{fn:StopIteration}} when calling {{fn:next}} on that list iterator. Show {{out:[1, 2, 3, 4]\\nstopiteration}}.",
    "expected": "[1, 2, 3, 4]\nstopiteration",
    "hint": "Check self.current >= self.limit before adding one and returning the value.",
    "require": {
      "re": /class\s+Counter[\s\S]*def\s+__iter__\s*\(\s*self\s*\)[\s\S]*return\s+self[\s\S]*def\s+__next__\s*\(\s*self\s*\)[\s\S]*raise\s+StopIteration/,
      "message": "Write Counter with __iter__ returning self and __next__ raising StopIteration."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "range-like iterator",
    "ref": {
      "title": "range-like iterator",
      "text": "A range-like iterator stores current, stop and step. __next__ checks the bound, returns the current value, then moves ahead by step.",
      "code": "class StepRange:\n    def __init__(self, start, stop, step):\n        self.current = start\n        self.stop = stop\n        self.step = step\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current >= self.stop:\n            raise StopIteration\n        value = self.current\n        self.current += self.step\n        return value",
      "line": "A range-like iterator stores current, stop and step"
    },
    "lesson": {
      "lead": "A range-like iterator stores current, stop and step. __next__ checks the bound, returns the current value, then moves ahead by step.",
      "steps": [
        "Define class StepRange with __init__(self, start, stop, step), __iter__ returning self and __next__ checking current against stop.",
        "In __next__, save value = current, add step to current and return value.",
        "Make values = list(StepRange(0, 10, 2)). Print values, count, sum, whether it matches range(0, 10, 2), a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass StepRange:\n    def __init__(self, start, stop, step):\n        self.current = start\n        self.stop = stop\n        self.step = step\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current >= self.stop:\n            raise StopIteration\n        value = self.current\n        self.current += self.step\n        return value\nvalues = list(StepRange(0, 10, 2))\nprint(\"values:\", values)\nprint(\"count:\", len(values), \"sum:\", sum(values))\nprint(\"same as range:\", values == list(range(0, 10, 2)))\nprint(pd.DataFrame({\"step\": [1, 2, 3, 4, 5], \"value\": values}).to_string(index=False))\nprint(\"numpy:\", np.array(values).tolist())\nplt.close(\"all\")",
      "tip": "Save the current value before you move ahead. Return the saved value, not the moved one.",
      "output": "values: [0, 2, 4, 6, 8]\ncount: 5 sum: 20\nsame as range: True\n step  value\n    1      0\n    2      2\n    3      4\n    4      6\n    5      8\nnumpy: [0, 2, 4, 6, 8]"
    },
    "task": "Write class {{fn:StepRange}} that stores {{v:ripple}}, {{v:pulse}} and {{v:step}}. Its {{fn:__next__}} raises {{fn:StopIteration}} when {{v:current}} reaches {{v:pulse}}; otherwise it returns the current value and advances by {{v:step}}. Print {{fn:list}} {{fn:StepRange}} {{n:2}}, {{n:12}}, {{n:4}}. Show {{out:[2, 6, 10]}}.",
    "expected": "[2, 6, 10]",
    "hint": "Save current in a value before adding step, then return the saved value.",
    "require": {
      "re": /class\s+StepRange[\s\S]*self\.current\s*\+=\s*self\.step/,
      "message": "Write StepRange with __iter__, __next__ and the step update."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "lazy work",
    "ref": {
      "title": "lazy work",
      "text": "An iterator does its work one step at a time. A counter prints or computes a value only when next() is called, not when the counter object is made.",
      "code": "counter = Counter(3)\nprint(\"made\")\nprint(next(counter))",
      "line": "An iterator does its work one step at a time"
    },
    "lesson": {
      "lead": "An iterator does its work one step at a time. A counter prints or computes a value only when next() is called, not when the counter object is made.",
      "steps": [
        "Define class Ticker with limit, current = 0 and an empty log list.",
        "On each __next__, stop at the limit, add one, append a made label to log and return current.",
        "Make t = Ticker(3). Print the log before any next call, then print each of the three values with the log, a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass Ticker:\n    def __init__(self, limit):\n        self.current = 0\n        self.limit = limit\n        self.log = []\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current >= self.limit:\n            raise StopIteration\n        self.current += 1\n        self.log.append(\"made \" + str(self.current))\n        return self.current\nt = Ticker(3)\nprint(\"created log:\", t.log)\nprint(\"first:\", next(t), \"log:\", t.log)\nprint(\"second:\", next(t), \"log:\", t.log)\nprint(\"third:\", next(t), \"log:\", t.log)\nprint(pd.DataFrame({\"step\": [1, 2, 3], \"value\": [1, 2, 3]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(t.log)]).tolist())\nplt.close(\"all\")",
      "tip": "The log stays empty when the object is made. Each next() call adds exactly one entry.",
      "output": "created log: []\nfirst: 1 log: ['made 1']\nsecond: 2 log: ['made 1', 'made 2']\nthird: 3 log: ['made 1', 'made 2', 'made 3']\n step  value\n    1      1\n    2      2\n    3      3\nnumpy: [3]"
    },
    "task": "Write class {{fn:Ticker}} with a {{v:log}} list. Each {{fn:__next__}} call adds one entry to {{v:log}} and returns the new count, up to {{v:limit}}. Make {{fn:Ticker}} {{n:2}}, print the empty log, then print each value with its log. Show {{out:[]\\n1 [1]\\n2 [1, 2]}}.",
    "expected": "[]\n1 [1]\n2 [1, 2]",
    "hint": "Append to self.log inside __next__, after the limit check.",
    "require": {
      "re": /self\.log\.append[\s\S]*next\s*\(\s*t\s*\)/,
      "message": "Add one log entry in each __next__ call and print the log before and after next."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "enumerate your own shortlist",
    "ref": {
      "title": "enumerate",
      "text": "enumerate(numbers) is an iterator that pairs each value with its position. It produces one pair per next() call and starts at 0 unless you pass start.",
      "code": "it = enumerate([\"a\", \"b\"], start=1)\nprint(next(it))",
      "line": "Enumerate(numbers) is an iterator that pairs each value with its position"
    },
    "lesson": {
      "lead": "enumerate(numbers) is an iterator that pairs each value with its position. It produces one pair per next() call and starts at 0 unless you pass start.",
      "steps": [
        "Make words = [\"pen\", \"book\"] and it = enumerate(words, start=1).",
        "Print the first pair with next(it), the second pair, and whether iter(it) is it.",
        "Print list(enumerate([\"scarlet\", \"teal\"])) from zero, a table of pairs, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwords = [\"pen\", \"book\"]\nit = enumerate(words, start=1)\nprint(\"first pair:\", next(it))\nprint(\"second pair:\", next(it))\nprint(\"is iterator:\", iter(it) is it)\npairs = list(enumerate([\"scarlet\", \"teal\"]))\nprint(\"from zero:\", pairs)\nprint(pd.DataFrame(pairs, columns=[\"position\", \"color\"]).to_string(index=False))\nprint(\"numpy:\", np.array([crop[0] for crop in pairs]).tolist())\nplt.close(\"all\")",
      "tip": "enumerate gives a position and a value in one tuple. It keeps its place between next() calls.",
      "output": "first pair: (1, 'pen')\nsecond pair: (2, 'book')\nis iterator: True\nfrom zero: [(0, 'scarlet'), (1, 'teal')]\n position color\n        0   scarlet\n        1  teal\nnumpy: [0, 1]"
    },
    "task": "Choose at least three words of your own as a list {{v:items}}. Turn the list into a lazy {{fn:enumerate}} with a start number you choose. Take the first pair with {{fn:next}} and print it. Loop over the same iterator and print each remaining position with its word. Finish with one sentence of your own about your list.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*enumerate\s*\()(?=[\s\S]*next\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use enumerate and next, then print each position and word."
    },
    "hint": "Take one pair with next(it), then use a for loop over the same iterator to get the rest.",
    "intro": "Build lazy enumerate pairs from your own list of things and print them one by one.",
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "zip stops at shorter",
    "ref": {
      "title": "zip stops at the shorter input",
      "text": "zip(a, b) is an iterator that yields one pair per next() call. It stops as soon as the shorter input runs out, so extra items in the longer input are not used.",
      "code": "pairs = zip([1, 2], [\"a\", \"b\"])\nprint(next(pairs))",
      "line": "Zip(a, b) is an iterator that yields one pair per next() call"
    },
    "lesson": {
      "lead": "zip(a, b) is an iterator that yields one pair per next() call. It stops as soon as the shorter input runs out, so extra items in the longer input are not used.",
      "steps": [
        "Make names = [\"pen\", \"book\", \"bag\"] and prices = [2.5, 8.0], then set z = zip(names, prices).",
        "Print the first pair, whether iter(z) is z, the second pair, and catch StopIteration on the next call.",
        "Print list(zip(names, prices)), a table of pairs, the NumPy lengths and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnames = [\"pen\", \"book\", \"bag\"]\nprices = [2.5, 8.0]\nz = zip(names, prices)\nprint(\"first:\", next(z))\nprint(\"is iterator:\", iter(z) is z)\nprint(\"next pair:\", next(z))\ntry:\n    next(z)\n    print(\"extra pair allowed:\", True)\nexcept StopIteration as my_trickle:\n    print(\"stopped:\", type(my_trickle).__name__)\nprint(\"pairs:\", list(zip(names, prices)))\nprint(pd.DataFrame(list(zip(names, prices)), columns=[\"name\", \"price\"]).to_string(index=False))\nprint(\"numpy:\", np.array([len(names), len(prices)]).tolist())\nplt.close(\"all\")",
      "tip": "zip takes one item from each side. When the shorter side ends, the whole zip ends.",
      "output": "first: ('pen', 2.5)\nis iterator: True\nnext pair: ('book', 8.0)\nstopped: StopIteration\npairs: [('pen', 2.5), ('book', 8.0)]\nname  price\n pen    2.5\nbook    8.0\nnumpy: [3, 2]"
    },
    "task": "Set {{v:letters}} to [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"c\"}}] and {{v:numbers}} to [{{n:1}}, {{n:2}}]. Set {{v:pairs}} to {{fn:zip}} of {{v:letters}} and {{v:numbers}}. Print the first pair with {{fn:next}}, then print the rest with {{fn:list}} of {{v:pairs}}, and print the third letter from the longer list. Show {{out:('a', 1)\\n[('b', 2)]\\nc}}.",
    "expected": "('a', 1)\n[('b', 2)]\nc",
    "hint": "zip stops when the shorter list ends, so only two pairs come out.",
    "require": {
      "re": /(?=[\s\S]*\bletters\b)(?=[\s\S]*\bnumbers\b)(?=[\s\S]*zip\s*\(\s*letters\s*,\s*numbers\s*\))(?=[\s\S]*next\s*\(\s*pairs\s*\))/,
      "message": "Use zip, take one pair with next, then list the remaining pairs."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "custom lazy pairs",
    "intro": "No new words. Iterator classes make lazy values, and zip pairs them up.",
    "task": "Write class {{fn:CountUp}} that yields values from {{n:1}} to a limit you pick, and class {{fn:StepRange}} that yields values from a start you pick by a step you pick. Print {{fn:list}} of {{fn:CountUp}} with your limit and {{fn:list}} of {{fn:StepRange}} with your start, stop and step. Then zip two words you pick with two or three numbers you pick, print the first pair, and print the remaining pairs. Pick your own limits, steps, words and numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+CountUp)(?=[\s\S]*class\s+StepRange)(?=[\s\S]*zip\s*\()(?=[\s\S]*next\s*\()/,
      "message": "Write both iterator classes, then use zip and next on the pairs."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "StringIO as file",
    "ref": {
      "title": "io.StringIO",
      "text": "StringIO is a file-like object held in memory. It has read, readline and iteration like a text file, so you can try file patterns without touching disk.",
      "code": "f = io.StringIO(\"one\\ntwo\\n\")\nprint(repr(f.readline()))",
      "line": "StringIO is a file-like object held in memory"
    },
    "lesson": {
      "lead": "io.StringIO is a file-like object held in memory. It has read, readline and iteration like a text file, so you can try file patterns without touching disk.",
      "steps": [
        "Make f = io.StringIO(\"alpha\\nbeta\\ngamma\\n\").",
        "Set first = f.readline() and rest = f.read().",
        "Print the type name, repr(first), repr(rest), f.closed, a length table, the NumPy list, close f and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nf = io.StringIO(\"alpha\\nbeta\\ngamma\\n\")\nfirst = f.readline()\nrest = f.read()\nprint(\"type:\", type(f).__name__)\nprint(\"first line:\", repr(first))\nprint(\"rest:\", repr(rest))\nprint(\"closed:\", f.closed)\nprint(pd.DataFrame({\"part\": [\"first line\", \"rest\"], \"length\": [len(first), len(rest)]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(first), len(rest)]).tolist())\nf.close()\nplt.close(\"all\")",
      "tip": "StringIO keeps its text in memory. readline() takes the first line with its newline, and read() takes the rest.",
      "output": "type: StringIO\nfirst line: 'alpha\\n'\nrest: 'beta\\ngamma\\n'\nclosed: False\n      part  length\nfirst line       6\n      rest      11\nnumpy: [6, 11]"
    },
    "task": "Set {{v:text}} to {{s:\"sun\\nmoon\\n\"}}. Make {{v:beat}} with {{fn:io.StringIO}} over {{v:text}}. Read one line with {{fn:readline}} into {{v:tick}} and the rest with {{fn:read}} into {{v:rest}}. Print the stripped tick line, whether {{v:tick}} ends with a newline, the stripped rest, and whether {{v:beat}} is closed before you call {{fn:close}}. Show {{out:sun\\ntrue\\nmoon\\nfalse}}.",
    "expected": "sun\ntrue\nmoon\nfalse",
    "hint": "Use beat.readline(), then beat.read(), and check beat.closed before beat.close().",
    "require": {
      "re": /(?=[\s\S]*\btext\b)(?=[\s\S]*io\.StringIO\s*\(\s*text\s*\))(?=[\s\S]*readline\s*\([^)]*\)[\s\S]*read\s*\()(?=[\s\S]*close\s*\(\s*\))/,
      "message": "Use io.StringIO, readline() and read()."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "next on file lines",
    "ref": {
      "title": "next(file)",
      "text": "A file-like object is its own iterator over lines, so next(f) returns one line at a time. The line keeps its newline character, and next raises StopIteration at the end.",
      "code": "line = next(f)\nprint(repr(line))",
      "line": "A file-like object is its own iterator over lines, so next(f) returns one line at a time"
    },
    "lesson": {
      "lead": "A file-like object is its own iterator over lines, so next(f) returns one line at a time. The line keeps its newline character, and next raises StopIteration at the end.",
      "steps": [
        "Make f = io.StringIO(\"alpha\\nbeta\\n\").",
        "Print the first and second lines with repr(next(f)).",
        "Catch StopIteration on the third call, print whether iter(f) is f, a table, the NumPy list, close f and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nf = io.StringIO(\"alpha\\nbeta\\n\")\nprint(\"first:\", repr(next(f)))\nprint(\"second:\", repr(next(f)))\ntry:\n    next(f)\n    print(\"extra line:\", True)\nexcept StopIteration as my_tide:\n    print(\"stopped:\", type(my_tide).__name__)\nprint(\"is iterator:\", iter(f) is f)\nprint(pd.DataFrame({\"line\": [1, 2], \"length\": [len(\"alpha\\n\"), len(\"beta\\n\")]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(\"alpha\"), len(\"beta\")]).tolist())\nf.close()\nplt.close(\"all\")",
      "tip": "next(f) reads one line and stops with StopIteration after the last line, just like any other iterator.",
      "output": "first: 'alpha\\n'\nsecond: 'beta\\n'\nstopped: StopIteration\nis iterator: True\n line  length\n    1       6\n    2       5\nnumpy: [5, 4]"
    },
    "task": "Set {{v:text}} to {{s:\"one\\ntwo\\n\"}}. Make {{v:chime}} with {{fn:io.StringIO}} over {{v:text}}. Print the stripped first line with {{fn:next}}, then the stripped second line with {{fn:next}}. Call {{fn:next}} again in a try block and catch {{fn:StopIteration}} as {{v:bell}}; print the error type name. Show {{out:one\\ntwo\\nstopiteration}}.",
    "expected": "one\ntwo\nstopiteration",
    "hint": "A StringIO object is its own line iterator, so next(chime) gives one line.",
    "require": {
      "re": /(?=[\s\S]*\btext\b)(?=[\s\S]*io\.StringIO\s*\(\s*text\s*\))(?=[\s\S]*next\s*\(\s*chime\s*\)[\s\S]*except\s+StopIteration)/,
      "message": "Read lines with next(chime) and catch StopIteration at the end."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "for line in file",
    "ref": {
      "title": "for line in f",
      "text": "for line in f pulls one line at a time from the file-like object and stops at the end. It does not build a list of every line before the loop starts.",
      "code": "for line in f:\n    print(line.rstrip())",
      "line": "For line in f pulls one line at a time from the file-like object and stops at the end"
    },
    "lesson": {
      "lead": "for line in f pulls one line at a time from the file-like object and stops at the end. It does not build a list of every line before the loop starts.",
      "steps": [
        "Make f = io.StringIO(\"pen 2\\nbook 8\\nbag 4\\n\") and lines = [].",
        "Use for line in f to append line.rstrip() to lines.",
        "Print lines, count, whether list(f) is empty after the pass, a table, the NumPy list, close f and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nf = io.StringIO(\"pen 2\\nbook 8\\nbag 4\\n\")\nlines = []\nfor line in f:\n    lines.append(line.rstrip())\nprint(\"lines:\", lines)\nprint(\"count:\", len(lines))\nprint(\"empty after pass:\", list(f) == [])\nprint(pd.DataFrame({\"line\": lines, \"length\": [len(my_wave) for my_wave in lines]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(my_wave) for my_wave in lines]).tolist())\nf.close()\nplt.close(\"all\")",
      "tip": "The for loop handles next() and StopIteration for you. After the loop, the file-like object has no lines left.",
      "output": "lines: ['pen 2', 'book 8', 'bag 4']\ncount: 3\nempty after pass: True\n  line  length\n pen 2       5\nbook 8       6\n bag 4       5\nnumpy: [5, 6, 5]"
    },
    "task": "Set {{v:text}} to {{s:\"rust\\ngreen\\n\"}}. Make {{v:whistle}} with {{fn:io.StringIO}} over {{v:text}}. Loop over {{v:whistle}} line by line and print each stripped line with its line number starting at {{n:1}}. Show {{out:1 rust\\n2 green}}.",
    "expected": "1 rust\n2 green",
    "hint": "Use enumerate(whistle, start=1) and strip each line.",
    "require": {
      "re": /(?=[\s\S]*\btext\b)(?=[\s\S]*io\.StringIO\s*\(\s*text\s*\))(?=[\s\S]*for\s+\w+\s*,\s*\w+\s+in\s+enumerate\s*\(\s*whistle\s*,\s*start\s*=\s*1\s*\))/,
      "message": "Loop over whistle with enumerate and start at 1."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "with statement",
    "ref": {
      "title": "with statement",
      "text": "A with block calls __enter__ when it starts and __exit__ when it ends. The exit code runs even when the block raises an error, so clean-up is guaranteed.",
      "code": "with io.StringIO(\"a\\nb\\n\") as f:\n    print(f.readline().strip())",
      "line": "A with block calls __enter__ when it starts and __exit__ when it ends"
    },
    "lesson": {
      "lead": "A with block calls __enter__ when it starts and __exit__ when it ends. The exit code runs even when the block raises an error, so clean-up is guaranteed.",
      "steps": [
        "Use with io.StringIO(\"a\\nb\\n\") as f.",
        "Inside the block, read first = f.readline().strip() and rest = f.read().strip(), then print them.",
        "After the block print f.closed, a small table, the NumPy lengths and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwith io.StringIO(\"a\\nb\\n\") as f:\n    first = f.readline().strip()\n    print(\"inside:\", first)\n    rest = f.read().strip()\n    print(\"rest:\", rest)\nprint(\"closed after with:\", f.closed)\nprint(pd.DataFrame({\"part\": [\"first\", \"rest\"], \"value\": [first, rest]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(first), len(rest)]).tolist())\nplt.close(\"all\")",
      "tip": "The with line gives you the StringIO and takes care of closing it when the block ends.",
      "output": "inside: a\nrest: b\nclosed after with: True\n part value\nfirst     a\n rest     b\nnumpy: [1, 1]"
    },
    "task": "Write class {{fn:Guard}} with {{fn:__enter__}} that prints {{s:\"enter\"}} and returns {{s:\"inside\"}}, and {{fn:__exit__}} that prints {{s:\"exit\"}}. Use it in a with block, print the value bound by as, and show {{out:enter\\ninside\\nexit}}.",
    "expected": "enter\ninside\nexit",
    "hint": "Print in __enter__ before returning the value, and print in __exit__.",
    "require": {
      "re": /def\s+__enter__\s*\(\s*self\s*\)[\s\S]*def\s+__exit__\s*\(\s*self/,
      "message": "Write Guard with __enter__ and __exit__, then use it in a with block."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "with and close",
    "ref": {
      "title": "with and close",
      "text": "Using with on a StringIO closes it automatically when the block ends. Closing marks it closed and frees the text; using it after close raises ValueError.",
      "code": "with io.StringIO(\"data\") as f:\n    text = f.read()\nprint(f.closed)",
      "line": "Using with on a StringIO closes it automatically when the block ends"
    },
    "lesson": {
      "lead": "Using with on a StringIO closes it automatically when the block ends. Closing marks it closed and frees the text; using it after close raises ValueError.",
      "steps": [
        "Make f = io.StringIO(\"one\\ntwo\\n\") and use with f as handle to read text = handle.read().",
        "After the block print the text length and f.closed.",
        "Try f.read() in a try block, catch ValueError as e and print the error name. Print a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nf = io.StringIO(\"one\\ntwo\\n\")\nwith f as handle:\n    text = handle.read()\nprint(\"text length:\", len(text))\nprint(\"closed:\", f.closed)\ntry:\n    f.read()\n    print(\"read allowed:\", True)\nexcept ValueError as e:\n    print(\"read after close:\", type(e).__name__)\nprint(pd.DataFrame({\"check\": [\"text length\", \"closed\"], \"value\": [len(text), str(f.closed)]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(text), int(f.closed)]).tolist())\nplt.close(\"all\")",
      "tip": "The with block closes the StringIO for you. A closed StringIO refuses to read.",
      "output": "text length: 8\nclosed: True\nread after close: ValueError\n      check value\ntext length     8\n     closed  True\nnumpy: [8, 1]"
    },
    "task": "Set {{v:text}} to {{s:\"hi\"}}. Make {{v:f}} with {{fn:io.StringIO}} over {{v:text}}. Use {{v:f}} in a with block and print what {{fn:read}} returns. After the block, print whether {{v:f}} is closed, then try {{fn:read}} in a try block, catch {{fn:ValueError}} and print its type name. Show {{out:hi\\ntrue\\nvalueerror}}.",
    "expected": "hi\ntrue\nvalueerror",
    "hint": "The with block closes f for you. Catch ValueError when reading after close.",
    "require": {
      "re": /(?=[\s\S]*\btext\b)(?=[\s\S]*io\.StringIO\s*\(\s*text\s*\))(?=[\s\S]*with\s+f\b[\s\S]*closed[\s\S]*except\s+ValueError)/,
      "message": "Use with on the StringIO, then catch ValueError after it closes."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "file lines and with",
    "intro": "No new words. Read the first line with next, then loop over the rest inside a with block.",
    "task": "Make {{v:hum}} with {{fn:io.StringIO}} over four short lines of text you write. Print the stripped first line with {{fn:next}}. Inside a with block on {{v:hum}}, loop over the remaining lines into the list {{v:tune}}. Print {{v:tune}} and whether {{v:hum}} is closed. Write your own four lines.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*io\.StringIO)(?=[\s\S]*next\s*\(\s*hum\s*\))(?=[\s\S]*with\s+hum)(?=[\s\S]*for\s+\w+\s+in\s+hum)/,
      "message": "Use next(hum), then loop over the remaining lines inside with hum."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "class context manager",
    "ref": {
      "title": "__enter__ and __exit__",
      "text": "A class becomes a context manager when it has __enter__ and __exit__. __enter__ returns the value bound by as, and __exit__ runs when the block ends.",
      "code": "class Step:\n    def __enter__(self):\n        return \"inside\"\n    def __exit__(self, exc_type, exc, tb):\n        return False",
      "line": "A class becomes a context manager when it has __enter__ and __exit__"
    },
    "lesson": {
      "lead": "A class becomes a context manager when it has __enter__ and __exit__. __enter__ returns the value bound by as, and __exit__ runs when the block ends.",
      "steps": [
        "Define class Step whose __enter__ appends \"enter\" to log and returns \"inside\", and whose __exit__ appends \"exit\" and returns False.",
        "Use with Step() as value to print the value and append \"work\" to log.",
        "Print log, a table of the steps, the NumPy count and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\nclass Step:\n    def __enter__(self):\n        log.append(\"enter\")\n        return \"inside\"\n    def __exit__(self, exc_type, exc, tb):\n        log.append(\"exit\")\n        return False\nwith Step() as value:\n    print(\"value:\", value)\n    log.append(\"work\")\nprint(\"log:\", log)\nprint(pd.DataFrame({\"order\": [1, 2, 3], \"event\": log}).to_string(index=False))\nprint(\"numpy:\", np.array([len(log)]).tolist())\nplt.close(\"all\")",
      "tip": "__enter__ runs first and gives the as value. __exit__ runs when the block ends, even when the block finishes normally.",
      "output": "value: inside\nlog: ['enter', 'work', 'exit']\n order event\n     1 enter\n     2  work\n     3  exit\nnumpy: [3]"
    },
    "task": "Write class {{fn:Marker}} that takes a label, prints {{s:\"open\"}} and the label from {{fn:__enter__}} and returns the label, then prints {{s:\"close\"}} and the label from {{fn:__exit__}}. Use {{fn:Marker}} {{s:\"box\"}} in a with block with an as name and print the name inside the block. Show {{out:open box\\nbox\\nclose box}}.",
    "expected": "open box\nbox\nclose box",
    "hint": "Return self.label from __enter__ and print the close line in __exit__.",
    "require": {
      "re": /class\s+Marker[\s\S]*def\s+__enter__[\s\S]*def\s+__exit__[\s\S]*with\s+Marker\s*\(\s*"box"\s*\)\s+as/,
      "message": "Write Marker with __enter__ and __exit__, then use it in a with block."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "exit arguments",
    "ref": {
      "title": "__exit__ arguments",
      "text": "__exit__(self, exc_type, exc, tb) receives details about an error from the block. Returning False lets the error continue to the caller; returning True would hide it.",
      "code": "def __exit__(self, exc_type, exc, tb):\n    if exc_type is not None:\n        print(\"error seen:\", exc_type.__name__)\n    return False",
      "line": "__exit__(self, exc_type, exc, tb) receives details about an error from the block"
    },
    "lesson": {
      "lead": "__exit__(self, exc_type, exc, tb) receives details about an error from the block. Returning False lets the error continue to the caller; returning True would hide it.",
      "steps": [
        "Define class Guard whose __enter__ returns \"inside\" and whose __exit__ prints the error type name or none, then returns False.",
        "Use with Guard() as value to print the value and raise ValueError(\"bad\"). Catch the error outside and print its type name.",
        "Run a clean with Guard() block, print a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass Guard:\n    def __enter__(self):\n        return \"inside\"\n    def __exit__(self, exc_type, exc, tb):\n        print(\"exit error:\", exc_type.__name__ if exc_type is not None else \"none\")\n        return False\ntry:\n    with Guard() as value:\n        print(\"value:\", value)\n        raise ValueError(\"bad\")\nexcept ValueError as my_beat:\n    print(\"caught:\", type(my_beat).__name__)\nwith Guard() as value:\n    print(\"clean value:\", value)\nprint(pd.DataFrame({\"run\": [\"error\", \"clean\"], \"caught\": [True, False]}).to_string(index=False))\nprint(\"numpy:\", np.array([1, 0]).tolist())\nplt.close(\"all\")",
      "tip": "When the block raises an error, __exit__ sees its type in exc_type. Returning False passes the error on.",
      "output": "value: inside\nexit error: ValueError\ncaught: ValueError\nclean value: inside\nexit error: none\n  run  caught\nerror    True\nclean   False\nnumpy: [1, 0]"
    },
    "task": "Write a context manager class {{v:Guard}} whose {{fn:__exit__}} receives the error details, prints the error type name when an error reaches it, and returns False. Use it around a block that raises {{fn:ValueError}}, catch {{fn:ValueError}} as {{v:melody}} outside, and print the caught type name. Show {{out:valueerror\\nvalueerror}}.",
    "expected": "valueerror\nvalueerror",
    "hint": "Return False from __exit__ so the error continues to the outer except.",
    "require": {
      "re": /(?=[\s\S]*class\s+Guard)(?=[\s\S]*def\s+__exit__\s*\(\s*self\s*,\s*exc_type\s*,\s*exc\s*,\s*tb\s*\))(?=[\s\S]*return\s+False)(?=[\s\S]*except\s+ValueError)/,
      "message": "Give __exit__ the three error arguments and return False."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "timer fixed word",
    "ref": {
      "title": "timer context manager",
      "text": "A timer context manager reads a clock in __enter__ and again in __exit__ and prints a fixed word or bucket, never the exact time. The output stays the same on every run.",
      "code": "class Timer:\n    def __enter__(self):\n        self.start = time.perf_counter()\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        self.span = time.perf_counter() - self.start\n        print(\"timer: done\")\n        return False",
      "line": "A timer context manager reads a clock in __enter__ and again in __exit__ and prints a fixed…"
    },
    "lesson": {
      "lead": "A timer context manager reads a clock in __enter__ and again in __exit__ and prints a fixed word or bucket, never the exact time. The output stays the same on every run.",
      "steps": [
        "Define class Timer: __enter__ saves self.start = time.perf_counter() and returns self.",
        "__exit__ saves self.span = time.perf_counter() - self.start, prints \"timer: done\" and returns False.",
        "Use with Timer() as timer, print how the span is a positive float without printing its value, then print a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass Timer:\n    def __enter__(self):\n        self.start = time.perf_counter()\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        self.span = time.perf_counter() - self.start\n        print(\"timer: done\")\n        return False\nwith Timer() as timer:\n    print(\"inside timer\")\nprint(\"span is float:\", isinstance(timer.span, float))\nprint(\"span positive:\", timer.span >= 0)\nprint(pd.DataFrame({\"check\": [\"inside timer\", \"span is float\"], \"value\": [\"done\", isinstance(timer.span, float)]}).to_string(index=False))\nprint(\"numpy:\", np.array([int(isinstance(timer.span, float)), 1]).tolist())\nplt.close(\"all\")",
      "tip": "The timer keeps the exact span for logic but prints only a fixed word. That keeps runs identical and easy to compare.",
      "output": "inside timer\ntimer: done\nspan is float: True\nspan positive: True\n        check value\n inside timer  done\nspan is float  True\nnumpy: [1, 1]"
    },
    "task": "Write class {{fn:Timer}} whose {{fn:__enter__}} saves a start time and returns self, and whose {{fn:__exit__}} prints {{s:\"timer done\"}} and returns False. Use {{fn:Timer}} in a with block, print {{s:\"working\"}} inside it, and show {{out:working\\ntimer done}}.",
    "expected": "working\ntimer done",
    "hint": "Save time.perf_counter() in __enter__ and print the fixed word in __exit__.",
    "require": {
      "re": /class\s+Timer[\s\S]*__enter__[\s\S]*__exit__[\s\S]*print/,
      "message": "Write Timer with __enter__ and __exit__ and use it in a with block."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "undo a change",
    "ref": {
      "title": "context manager that undoes a change",
      "text": "A context manager can undo a change in __exit__. It saves the old state in __enter__, lets the block change it, then restores it when the block ends, even after an error.",
      "code": "class Restore:\n    def __init__(self, data, key):\n        self.data = data\n        self.key = key\n    def __enter__(self):\n        self.old = self.data[self.key]\n        return self.data\n    def __exit__(self, exc_type, exc, tb):\n        self.data[self.key] = self.old\n        return False",
      "line": "A context manager can undo a change in __exit__"
    },
    "lesson": {
      "lead": "A context manager can undo a change in __exit__. It saves the old state in __enter__, lets the block change it, then restores it when the block ends, even after an error.",
      "steps": [
        "Define class Restore with __init__(self, data, key), __enter__ saving self.old and returning data, and __exit__ putting the old value back and returning False.",
        "Start with data = {\"mode\": \"light\", \"count\": 1}. Inside with Restore(data, \"mode\") change mode to dark and print it.",
        "Print mode after the block. Then change count to 99 and raise ValueError inside another Restore, catch the error, print the restored count, a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndata = {\"mode\": \"light\", \"count\": 1}\nclass Restore:\n    def __init__(self, data, key):\n        self.data = data\n        self.key = key\n    def __enter__(self):\n        self.old = self.data[self.key]\n        return self.data\n    def __exit__(self, exc_type, exc, tb):\n        self.data[self.key] = self.old\n        return False\nwith Restore(data, \"mode\") as my_tick:\n    my_tick[\"mode\"] = \"dark\"\n    print(\"inside:\", my_tick[\"mode\"])\nprint(\"after:\", data[\"mode\"])\ntry:\n    with Restore(data, \"count\") as my_tick:\n        my_tick[\"count\"] = 99\n        raise ValueError(\"stop\")\nexcept ValueError as my_bell:\n    print(\"caught:\", type(my_bell).__name__)\nprint(\"restored count:\", data[\"count\"])\nprint(pd.DataFrame({\"key\": [\"mode\", \"count\"], \"after\": [data[\"mode\"], data[\"count\"]]}).to_string(index=False))\nprint(\"numpy:\", np.array([data[\"count\"], len(data)]).tolist())\nplt.close(\"all\")",
      "tip": "The __enter__ method saves the old value. The __exit__ method writes it back, so the block cannot leave a lasting change.",
      "output": "inside: dark\nafter: light\ncaught: ValueError\nrestored count: 1\n  key after\n mode light\ncount     1\nnumpy: [1, 2]"
    },
    "task": "Write class {{fn:Undo}} that saves the old value of a dictionary key in {{fn:__enter__}} and restores it in {{fn:__exit__}}. Use it on a dictionary with {{s:\"mode\"}} set to {{s:\"old\"}}; set the value to {{s:\"new\"}} inside the block and print it. After the block, print the restored value. Show {{out:new\\nold}}.",
    "expected": "new\nold",
    "hint": "Save self.old in __enter__ and put it back in __exit__.",
    "require": {
      "re": /class\s+Undo[\s\S]*self\.old\s*=[\s\S]*self\.data\[self\.key\]\s*=\s*self\.old/,
      "message": "Save the old value in __enter__ and restore it in __exit__."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "exit always runs",
    "ref": {
      "title": "exit always runs",
      "text": "The exit method runs even when the block raises an error. That is how a context manager closes a thing or restores state before the error reaches the code outside.",
      "code": "try:\n    with Guard():\n        raise ValueError(\"bad\")\nexcept ValueError:\n    print(\"handled\")",
      "line": "The exit method runs even when the block raises an error"
    },
    "lesson": {
      "lead": "The exit method runs even when the block raises an error. That is how a context manager closes a thing or restores state before the error reaches the code outside.",
      "steps": [
        "Set log = [] and define class Trace whose __enter__ appends \"enter\" and returns self, and whose __exit__ appends \"exit\" and returns False.",
        "Inside try, use with Trace() as t to append \"work\" to log and raise ValueError(\"boom\"). Catch ValueError as e outside and print the error type name.",
        "Print log, a table of the events, the NumPy count and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\nclass Trace:\n    def __enter__(self):\n        log.append(\"enter\")\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        log.append(\"exit\")\n        return False\ntry:\n    with Trace() as t:\n        log.append(\"work\")\n        raise ValueError(\"boom\")\nexcept ValueError as e:\n    print(\"caught:\", type(e).__name__)\nprint(\"log:\", log)\nprint(pd.DataFrame({\"step\": [1, 2, 3], \"event\": [\"enter\", \"work\", \"exit\"]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(log)]).tolist())\nplt.close(\"all\")",
      "tip": "The exit entry still lands in the log after the error. Then the error goes on to the except block.",
      "output": "caught: ValueError\nlog: ['enter', 'work', 'exit']\n step event\n    1 enter\n    2  work\n    3  exit\nnumpy: [3]"
    },
    "task": "Write class {{fn:Step}} that appends {{s:\"start\"}} to a log list in {{fn:__enter__}} and {{s:\"end\"}} in {{fn:__exit__}}, returning False. Use it around a block that raises {{fn:ValueError}}, catch {{fn:ValueError}} outside and append {{s:\"caught\"}} to the log. Print the log. Show {{out:['start', 'work', 'end', 'caught']}}.",
    "expected": "['start', 'work', 'end', 'caught']",
    "hint": "The end entry is added before the error reaches the outer except.",
    "require": {
      "re": /(?=[\s\S]*class\s+Step)(?=[\s\S]*def\s+__enter__)(?=[\s\S]*def\s+__exit__[\s\S]*log\.append\s*\(\s*"end"\s*\)[\s\S]*return\s+False)/,
      "message": "Append end in __exit__ and return False so the error is caught outside."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "fix the context manager",
    "intro": "No new words. A context manager decides whether an error escapes its with block.",
    "task": "Write class {{fn:Bugged}} whose {{fn:__exit__}} appends a word you pick to a log and returns True. Use it around a block that raises {{fn:ValueError}}, then print a word you pick after the with block. Next write class {{fn:Fixed}} whose {{fn:__exit__}} appends another word you pick to a new log and returns False. Use it in a try block that raises {{fn:ValueError}}, catch {{fn:ValueError}} and print a word you pick, then print the fixed log. Pick your own log words and printed words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Bugged)(?=[\s\S]*class\s+Fixed)(?=[\s\S]*return\s+True)(?=[\s\S]*return\s+False)/,
      "message": "Write both managers, let Bugged swallow the error and make Fixed return False."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "contextmanager and yield",
    "ref": {
      "title": "contextlib.contextmanager",
      "text": "@contextmanager turns a generator-style function into a context manager. Code before yield runs on enter; code after yield runs on exit.",
      "code": "@contextmanager\ndef ready():\n    print(\"enter\")\n    yield \"value\"\n    print(\"exit\")",
      "line": "@contextmanager turns a generator-style function into a context manager"
    },
    "lesson": {
      "lead": "@contextmanager turns a generator-style function into a context manager. Code before yield runs on enter; code after yield runs on exit.",
      "steps": [
        "Set log = [] and define marker() with @contextmanager: append \"enter\" to log, yield \"inside\", then append \"exit\".",
        "Use with marker() as value to print the value and append \"work\" to log.",
        "Print log, a table of the events, the NumPy count and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\n@contextmanager\ndef marker():\n    log.append(\"enter\")\n    yield \"inside\"\n    log.append(\"exit\")\nwith marker() as value:\n    print(\"value:\", value)\n    log.append(\"work\")\nprint(\"log:\", log)\nprint(pd.DataFrame({\"step\": [1, 2, 3], \"event\": log}).to_string(index=False))\nprint(\"numpy:\", np.array([len(log)]).tolist())\nplt.close(\"all\")",
      "tip": "The function pauses at yield and hands back the as value. When the with block ends, it resumes after yield.",
      "output": "value: inside\nlog: ['enter', 'work', 'exit']\n step event\n    1 enter\n    2  work\n    3  exit\nnumpy: [3]"
    },
    "task": "Write a {{fn:contextlib.contextmanager}} function called {{fn:show}} that prints {{s:\"start\"}} and the name, yields the name, then prints {{s:\"end\"}} and the name. Use {{fn:show}} {{s:\"run\"}} in a with block with an as name and print the name inside. Show {{out:start run\\nrun\\nend run}}.",
    "expected": "start run\nrun\nend run",
    "hint": "Code before yield runs on enter, and code after yield runs on exit.",
    "require": {
      "re": /@contextmanager[\s\S]*def\s+show[\s\S]*yield/,
      "message": "Use @contextmanager around show with yield between the start and end prints."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "try and finally around yield",
    "ref": {
      "title": "try and finally around yield",
      "text": "Put yield inside try and finally so clean-up runs even when the block raises an error. The error still continues after finally unless you catch it.",
      "code": "@contextmanager\ndef guard():\n    log.append(\"enter\")\n    try:\n        yield \"inside\"\n    finally:\n        log.append(\"exit\")",
      "line": "Put yield inside try and finally so clean-up runs even when the block raises an error"
    },
    "lesson": {
      "lead": "Put yield inside try and finally so clean-up runs even when the block raises an error. The error still continues after finally unless you catch it.",
      "steps": [
        "Set log = [] and define guard() with @contextmanager: append \"enter\", then use try with yield \"inside\" and finally appending \"exit\".",
        "Use try with guard() to print the value and raise ValueError(\"bad\"). Catch the error outside and print its type name.",
        "Print log, run a clean with guard() block, print the log again, a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\n@contextmanager\ndef guard():\n    log.append(\"enter\")\n    try:\n        yield \"inside\"\n    finally:\n        log.append(\"exit\")\ntry:\n    with guard() as value:\n        print(\"value:\", value)\n        raise ValueError(\"bad\")\nexcept ValueError as my_whistle:\n    print(\"caught:\", type(my_whistle).__name__)\nprint(\"log:\", log)\nwith guard() as value:\n    print(\"clean value:\", value)\nprint(\"log after clean run:\", log)\nprint(pd.DataFrame({\"run\": [\"error\", \"clean\"], \"last event\": [\"exit\", \"exit\"]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(log)]).tolist())\nplt.close(\"all\")",
      "tip": "finally always runs, so the exit append happens before the error reaches the except block.",
      "output": "value: inside\ncaught: ValueError\nlog: ['enter', 'exit']\nclean value: inside\nlog after clean run: ['enter', 'exit', 'enter', 'exit']\n  run last event\nerror       exit\nclean       exit\nnumpy: [4]"
    },
    "task": "Write a {{fn:contextlib.contextmanager}} function called {{fn:guard}} that prints {{s:\"open\"}}, puts yield inside a try block and prints {{s:\"close\"}} in finally. Use it around a block that raises {{fn:ValueError}}, catch {{fn:ValueError}} outside and print its type name. Show {{out:open\\nclose\\nvalueerror}}.",
    "expected": "open\nclose\nvalueerror",
    "hint": "The finally block runs even when the with block raises an error.",
    "require": {
      "re": /try:\s*\n\s*yield[\s\S]*finally:[\s\S]*print\s*\(\s*"close"\s*\)/,
      "message": "Put yield inside try and print close in finally."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "reusable section",
    "ref": {
      "title": "reusable section context manager",
      "text": "A section context manager takes a name once and can be used again and again. Each with block prints the same open and close lines around its own work.",
      "code": "@contextmanager\ndef section(name):\n    print(\"open \" + name)\n    yield name\n    print(\"close \" + name)",
      "line": "A section context manager takes a name once and can be used again and again"
    },
    "lesson": {
      "lead": "A section context manager takes a name once and can be used again and again. Each with block prints the same open and close lines around its own work.",
      "steps": [
        "Set log = [] and define section(name) with @contextmanager: append and print \"open \" + name, yield name, then append and print \"close \" + name.",
        "Use with section(\"load\") as label to print \"work in\", label. Then use with section(\"save\") as label the same way.",
        "Print log, a table of the events, the NumPy count and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\n@contextmanager\ndef section(name):\n    log.append(\"open \" + name)\n    print(\"open \" + name)\n    yield name\n    log.append(\"close \" + name)\n    print(\"close \" + name)\nwith section(\"load\") as label:\n    print(\"work in\", label)\nwith section(\"save\") as label:\n    print(\"work in\", label)\nprint(\"log:\", log)\nprint(pd.DataFrame({\"step\": [1, 2, 3, 4], \"event\": log}).to_string(index=False))\nprint(\"numpy:\", np.array([len(log)]).tolist())\nplt.close(\"all\")",
      "tip": "The same function makes a fresh manager for each with block, so a section can be reused as often as you need.",
      "output": "open load\nwork in load\nclose load\nopen save\nwork in save\nclose save\nlog: ['open load', 'close load', 'open save', 'close save']\n step      event\n    1  open load\n    2 close load\n    3  open save\n    4 close save\nnumpy: [4]"
    },
    "task": "Write a section context manager with {{fn:contextlib.contextmanager}} that prints {{s:\"begin\"}} and the section name before {{fn:yield}}, and {{s:\"finish\"}} and the name after it. Use it twice with any two section names you choose, printing one line inside each block with {{fn:print}}.",
    "expected": "",
    "hint": "Define one manager and reuse it in two separate with blocks.",
    "require": {
      "re": /(?=[\s\S]*@contextmanager)(?=[\s\S]*yield)(?=[\s\S]*print\s*\()/,
      "message": "Write a reusable @contextmanager with yield and print inside two with blocks."
    },
    "open": true
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "contextmanager undo",
    "ref": {
      "title": "contextmanager undo",
      "text": "A context manager made with @contextmanager can save a value before yield and restore it in finally after yield. The restore runs even when the block raises an error.",
      "code": "@contextmanager\ndef changed(data, key, value):\n    old = data[key]\n    data[key] = value\n    try:\n        yield data\n    finally:\n        data[key] = old",
      "line": "A context manager made with @contextmanager can save a value before yield and restore it in…"
    },
    "lesson": {
      "lead": "A context manager made with @contextmanager can save a value before yield and restore it in finally after yield. The restore runs even when the block raises an error.",
      "steps": [
        "Set data = {\"color\": \"claret\"} and define changed(data, key, value) with @contextmanager: save old = data[key], set data[key] = value, try yield data and finally data[key] = old.",
        "Use with changed(data, \"color\", \"cobalt\") as d to print the inside color. Print the color after the block.",
        "Inside try use with changed(data, \"color\", \"green\") as d to print the inside color and raise ValueError(\"stop\"). Catch the error, print the restored color, a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndata = {\"color\": \"claret\"}\n@contextmanager\ndef changed(data, key, value):\n    old = data[key]\n    data[key] = value\n    try:\n        yield data\n    finally:\n        data[key] = old\nwith changed(data, \"color\", \"cobalt\") as d:\n    print(\"inside:\", d[\"color\"])\nprint(\"after:\", data[\"color\"])\ntry:\n    with changed(data, \"color\", \"green\") as d:\n        print(\"inside error run:\", d[\"color\"])\n        raise ValueError(\"stop\")\nexcept ValueError as my_tune:\n    print(\"caught:\", type(my_tune).__name__)\nprint(\"restored:\", data[\"color\"])\nprint(pd.DataFrame({\"point\": [\"inside\", \"after\", \"restored\"], \"color\": [\"cobalt\", \"claret\", \"claret\"]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(data[\"color\"]), len(data)]).tolist())\nplt.close(\"all\")",
      "tip": "The try and finally pair makes the restore reliable. Whether the block ends well or raises, the old value comes back.",
      "output": "inside: cobalt\nafter: claret\ninside error run: green\ncaught: ValueError\nrestored: claret\n   point color\n  inside  cobalt\n   after   claret\nrestored   claret\nnumpy: [3, 1]"
    },
    "task": "Write a {{fn:contextlib.contextmanager}} function called {{fn:keep}} that takes a dictionary and a key, saves the old value before yield, and restores it in finally after yield. Use it on a dictionary with {{s:\"mode\"}} set to {{s:\"old\"}}, set it to {{s:\"new\"}} inside the block and raise {{fn:ValueError}} after printing the new value. Catch {{fn:ValueError}} outside and print the restored value. Show {{out:new\\nold}}.",
    "expected": "new\nold",
    "hint": "Save data[key] before yield and put it back in finally.",
    "require": {
      "re": /@contextmanager[\s\S]*def\s+keep[\s\S]*old\s*=\s*data\[key\][\s\S]*finally:[\s\S]*data\[key\]\s*=\s*old/,
      "message": "Save the old value before yield and restore it in finally."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "nested with blocks",
    "ref": {
      "title": "nested with blocks",
      "text": "One with block can sit inside another, or two managers can share one with line. They enter in order and exit in reverse order, even when something goes wrong.",
      "code": "with Step(\"a\") as a, Step(\"b\") as b:\n    log.append(\"work\")",
      "line": "One with block can sit inside another, or two managers can share one with line"
    },
    "lesson": {
      "lead": "One with block can sit inside another, or two managers can share one with line. They enter in order and exit in reverse order, even when something goes wrong.",
      "steps": [
        "Set log = [] and define class Step with __init__(self, name), __enter__ appending \"enter \" + name and returning name, and __exit__ appending \"exit \" + name and returning False.",
        "Use with Step(\"outer\") as a, Step(\"inner\") as b to append \"work\" to log.",
        "Print log, a table of all events, the NumPy count and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\nclass Step:\n    def __init__(self, name):\n        self.name = name\n    def __enter__(self):\n        log.append(\"enter \" + self.name)\n        return self.name\n    def __exit__(self, exc_type, exc, tb):\n        log.append(\"exit \" + self.name)\n        return False\nwith Step(\"outer\") as a, Step(\"inner\") as b:\n    log.append(\"work\")\nprint(\"log:\", log)\nprint(pd.DataFrame({\"step\": range(1, len(log) + 1), \"event\": log}).to_string(index=False))\nprint(\"numpy:\", np.array([len(log)]).tolist())\nplt.close(\"all\")",
      "tip": "Two managers on one with line enter left to right and exit right to left, like nested brackets.",
      "output": "log: ['enter outer', 'enter inner', 'work', 'exit inner', 'exit outer']\n step       event\n    1 enter outer\n    2 enter inner\n    3        work\n    4  exit inner\n    5  exit outer\nnumpy: [5]"
    },
    "task": "Write two {{fn:contextlib.contextmanager}} functions called {{fn:outer}} and {{fn:inner}} that print {{s:\"enter\"}} and their own name before yield and {{s:\"exit\"}} and their own name after yield. Use both on one with line, print {{s:\"body\"}} inside, and show {{out:enter outer\\nenter inner\\nbody\\nexit inner\\nexit outer}}.",
    "expected": "enter outer\nenter inner\nbody\nexit inner\nexit outer",
    "hint": "Managers enter left to right and exit right to left.",
    "require": {
      "re": /(?=[\s\S]*@contextmanager[\s\S]*def\s+outer\s*\([\s\S]*def\s+inner\s*\()(?=[\s\S]*with\s+outer\s*\(\s*\)\s*,\s*inner\s*\(\s*\)\s*:)/,
      "message": "Use both managers on one with line separated by a comma."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "fix the iterator",
    "intro": "No new words. A fixed iterator stops at its limit with StopIteration.",
    "task": "Write class {{fn:Broken}} whose {{fn:__next__}} always adds one and returns it with no stop. Print the first three values from {{fn:Broken}}. Then write class {{fn:Fixed}} with a limit you pick whose {{fn:__next__}} raises {{fn:StopIteration}} at that limit. Print {{fn:list}} of {{fn:Fixed}} with your limit, then call {{fn:next}} on that list iterator in a try block and print the caught error type name. Pick your own limit.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Broken)(?=[\s\S]*class\s+Fixed)(?=[\s\S]*raise\s+StopIteration)/,
      "message": "Write Broken and Fixed, and make Fixed stop with StopIteration at its limit."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "csv rows as iterator",
    "ref": {
      "title": "csv rows as an iterator",
      "text": "DictReader is an iterator over row dicts. You can pull one row with next(), then loop over the remaining rows once.",
      "code": "reader = csv.DictReader(io.StringIO(\"name,qty\\npen,2\\nbook,3\\n\"))\nfirst = next(reader)",
      "line": "DictReader is an iterator over row dicts"
    },
    "lesson": {
      "lead": "csv.DictReader is an iterator over row dicts. You can pull one row with next(), then loop over the remaining rows once. The reader raises StopIteration at the end.",
      "steps": [
        "Make csv_text with a header name,qty and rows pen,2, book,3 and bag,4.",
        "Set reader = csv.DictReader(io.StringIO(csv_text)). Print whether iter(reader) is reader, then print first = next(reader).",
        "Set rest = [row[\"name\"] for row in reader]. Catch StopIteration on the next call, print a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,qty\npen,2\nbook,3\nbag,4\"\"\"\nreader = csv.DictReader(io.StringIO(csv_text))\nprint(\"is iterator:\", iter(reader) is reader)\nfirst = next(reader)\nprint(\"first:\", first)\nrest = [row[\"name\"] for row in reader]\nprint(\"rest names:\", rest)\ntry:\n    next(reader)\n    print(\"extra row allowed:\", True)\nexcept StopIteration as my_melody:\n    print(\"stopped:\", type(my_melody).__name__)\nprint(pd.DataFrame({\"item\": [\"pen\", \"book\", \"bag\"], \"qty\": [2, 3, 4]}).to_string(index=False))\nprint(\"numpy:\", np.array([2, 3, 4]).tolist())\nplt.close(\"all\")",
      "tip": "A DictReader gives each row as a dict keyed by the header names. It is one-pass, like every iterator.",
      "output": "is iterator: True\nfirst: {'name': 'pen', 'qty': '2'}\nrest names: ['book', 'bag']\nstopped: StopIteration\nitem  qty\n pen    2\nbook    3\n bag    4\nnumpy: [2, 3, 4]"
    },
    "task": "Make {{v:rhythm}} containing a header {{s:\"name,qty\"}} and rows {{s:\"pen,2\"}} and {{s:\"book,3\"}} on separate lines. Make {{v:reader}} with {{fn:csv.DictReader}} over {{fn:io.StringIO}} {{v:rhythm}}. Take the first row with {{fn:next}}, print its name and quantity, then loop over the rest and print each name. Show {{out:pen 2\\nbook}}.",
    "expected": "pen 2\nbook",
    "hint": "DictReader is an iterator, so next gives the first row dict and a for loop gets the rest.",
    "require": {
      "re": /(?=[\s\S]*\brhythm\b)(?=[\s\S]*csv\.DictReader\s*\(\s*io\.StringIO\s*\(\s*rhythm\s*\))(?=[\s\S]*next\s*\(\s*reader\s*\)[\s\S]*for\s+\w+\s+in\s+reader)/,
      "message": "Use csv.DictReader, take one row with next, then loop over the remaining rows."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "csv reader rows",
    "ref": {
      "title": "csv.reader",
      "text": "reader yields each row as a list of strings. It reads one row at a time when next() or a for loop asks for it.",
      "code": "reader = csv.reader(io.StringIO(\"pen,2\\nbook,3\\n\"))\nprint(next(reader))",
      "line": "Reader yields each row as a list of strings"
    },
    "lesson": {
      "lead": "csv.reader yields each row as a list of strings. It reads one row at a time when next() or a for loop asks for it.",
      "steps": [
        "Make csv_text with a header item,qty and rows pen,2, book,3 and bag,4.",
        "Set reader = csv.reader(io.StringIO(csv_text)), pull header = next(reader) and set rows = list(reader).",
        "Print header, rows, the type of the first row, the integer qtys, a table and the NumPy list, then close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"item,qty\npen,2\nbook,3\nbag,4\"\"\"\nreader = csv.reader(io.StringIO(csv_text))\nheader = next(reader)\nprint(\"header:\", header)\nrows = list(reader)\nprint(\"rows:\", rows)\nprint(\"first row type:\", type(rows[0]).__name__)\nqtys = [int(row[1]) for row in rows]\nprint(\"qtys:\", qtys)\nprint(pd.DataFrame(rows, columns=header).to_string(index=False))\nprint(\"numpy:\", np.array(qtys).tolist())\nplt.close(\"all\")",
      "tip": "csv.reader gives plain lists of text. Convert number columns yourself when you need numbers.",
      "output": "header: ['item', 'qty']\nrows: [['pen', '2'], ['book', '3'], ['bag', '4']]\nfirst row type: list\nqtys: [2, 3, 4]\nitem qty\n pen   2\nbook   3\n bag   4\nnumpy: [2, 3, 4]"
    },
    "task": "Make {{v:chain}} containing {{s:\"a,1\"}} and {{s:\"b,2\"}} on separate lines. Make {{v:reader}} with {{fn:csv.reader}} over {{fn:io.StringIO}} {{v:chain}}. Print the list from {{fn:next}} {{v:reader}}, print the next list, then call {{fn:next}} again in a try block and print the caught error type name. Show {{out:['a', '1']\\n['b', '2']\\nstopiteration}}.",
    "expected": "['a', '1']\n['b', '2']\nstopiteration",
    "hint": "csv.reader gives each row as a list of chain values.",
    "require": {
      "re": /(?=[\s\S]*\bchain\b)(?=[\s\S]*csv\.reader\s*\(\s*io\.StringIO\s*\(\s*chain\s*\))(?=[\s\S]*next\s*\(\s*reader\s*\)[\s\S]*except\s+StopIteration)/,
      "message": "Use csv.reader, take rows with next, and catch StopIteration."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "section around csv",
    "ref": {
      "title": "section around lazy rows",
      "text": "A section context manager can wrap a loop over csv rows. Rows are read one at a time inside the section, and the close line prints after the loop ends.",
      "code": "with section(\"rows\"):\n    for row in reader:\n        print(row[\"name\"])",
      "line": "A section context manager can wrap a loop over csv rows"
    },
    "lesson": {
      "lead": "A section context manager can wrap a loop over csv rows. Rows are read one at a time inside the section, and the close line prints after the loop ends.",
      "steps": [
        "Set log = [] and define section(name) with @contextmanager that appends and prints \"open \" + name, yields name, then appends and prints \"close \" + name.",
        "Make csv_text with header name,qty and rows pen,2, book,3 and bag,4, then set reader = csv.DictReader(io.StringIO(csv_text)).",
        "Use with section(\"rows\") as label to print the label and collect names with for row in reader. Print names, log, a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\n@contextmanager\ndef section(name):\n    log.append(\"open \" + name)\n    print(\"open \" + name)\n    yield name\n    log.append(\"close \" + name)\n    print(\"close \" + name)\ncsv_text = \"\"\"name,qty\npen,2\nbook,3\nbag,4\"\"\"\nreader = csv.DictReader(io.StringIO(csv_text))\nnames = []\nwith section(\"rows\") as label:\n    print(\"section:\", label)\n    for row in reader:\n        names.append(row[\"name\"])\nprint(\"names:\", names)\nprint(\"log:\", log)\nprint(pd.DataFrame({\"name\": names, \"qty\": [2, 3, 4]}).to_string(index=False))\nprint(\"numpy:\", np.array([2, 3, 4]).tolist())\nplt.close(\"all\")",
      "tip": "The row loop runs inside the section, so the close line comes after the last row is read.",
      "output": "open rows\nsection: rows\nclose rows\nnames: ['pen', 'book', 'bag']\nlog: ['open rows', 'close rows']\nname  qty\n pen    2\nbook    3\n bag    4\nnumpy: [2, 3, 4]"
    },
    "task": "Write a {{fn:contextlib.contextmanager}} function called {{fn:section}} that prints {{s:\"open\"}} and the name before yield and {{s:\"close\"}} and the name after yield. Make a csv table from {{s:\"name,qty\\npen,2\\nbook,3\\n\"}} with {{fn:csv.DictReader}}. Inside a with block for {{fn:section}} {{s:\"stock\"}}, loop over the rows and print each name. Show {{out:open stock\\npen\\nbook\\nclose stock}}.",
    "expected": "open stock\npen\nbook\nclose stock",
    "hint": "Create and loop over the DictReader inside the with block.",
    "require": {
      "re": /@contextmanager[\s\S]*def\s+section[\s\S]*with\s+section[\s\S]*csv\.DictReader/,
      "message": "Wrap the DictReader loop in the section context manager."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "lazy pipeline",
    "ref": {
      "title": "lazy pipeline",
      "text": "A generator expression is an iterator that computes one value at a time. Use it to transform rows without building a full list; wrap it in list() only when you need every value.",
      "code": "squares = (n * n for n in range(4))\nprint(next(squares))",
      "line": "A generator expression is an iterator that computes one value at a time"
    },
    "lesson": {
      "lead": "A generator expression is an iterator that computes one value at a time. Use it to transform rows without building a full list; wrap it in list() only when you need every value.",
      "steps": [
        "Make numbers = [1, 2, 3, 4] and squares = (n * n for n in numbers).",
        "Print the first and second values with next(squares), then set rest = list(squares).",
        "Print the rest, all squares from a list comprehension, the total with sum, a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnumbers = [1, 2, 3, 4]\nsquares = (n * n for n in numbers)\nprint(\"first:\", next(squares))\nprint(\"second:\", next(squares))\nrest = list(squares)\nprint(\"rest:\", rest)\nprint(\"all:\", [n * n for n in numbers])\nprint(\"total:\", sum(n * n for n in numbers))\nprint(pd.DataFrame({\"number\": numbers, \"square\": [1, 4, 9, 16]}).to_string(index=False))\nprint(\"numpy:\", np.array([n * n for n in numbers]).tolist())\nplt.close(\"all\")",
      "tip": "The generator expression keeps no full result list. Each next() call computes the next value on demand.",
      "output": "first: 1\nsecond: 4\nrest: [9, 16]\nall: [1, 4, 9, 16]\ntotal: 30\n number  square\n      1       1\n      2       4\n      3       9\n      4      16\nnumpy: [1, 4, 9, 16]"
    },
    "task": "Set {{v:numbers}} to [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}]. Make the generator expression {{v:gen}} that squares each number in {{v:numbers}}. Print the first value with {{fn:next}}, then print the rest with {{fn:list}} of {{v:gen}}, and print whether {{fn:iter}} over {{v:gen}} is {{v:gen}}. Show {{out:1\\n[4, 9, 16]\\ntrue}}.",
    "expected": "1\n[4, 9, 16]\ntrue",
    "hint": "A generator expression is already an iterator; next consumes one value.",
    "require": {
      "re": /(?=[\s\S]*\bnumbers\b)(?=[\s\S]*gen\s*=\s*\(\s*[^)]*for\s+\w+\s+in\s+numbers\s*\))/,
      "message": "Use a generator expression with for ... in ... and consume it with next and list."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "cleanup on error",
    "ref": {
      "title": "cleanup on error",
      "text": "When a context manager wraps a loop, an error inside the block still runs the exit code. That keeps logs and saved state clean before the error moves on.",
      "code": "@contextmanager\ndef section(name):\n    log.append(\"enter \" + name)\n    try:\n        yield name\n    finally:\n        log.append(\"exit \" + name)",
      "line": "When a context manager wraps a loop, an error inside the block still runs the exit code"
    },
    "lesson": {
      "lead": "When a context manager wraps a loop, an error inside the block still runs the exit code. That keeps logs and saved state clean before the error moves on.",
      "steps": [
        "Set log = [] and define section(name) with @contextmanager: append \"enter \" + name, then try yield name and finally append \"exit \" + name.",
        "Inside try use with section(\"loop\") as label to print the label and loop n over [1, 2, 3]. Print each n and raise ValueError(\"stop\") when n == 2.",
        "Catch the error outside, print its type name, print log, a table, the NumPy count and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\n@contextmanager\ndef section(name):\n    log.append(\"enter \" + name)\n    try:\n        yield name\n    finally:\n        log.append(\"exit \" + name)\ntry:\n    with section(\"loop\") as label:\n        print(\"label:\", label)\n        for n in [1, 2, 3]:\n            print(\"item:\", n)\n            if n == 2:\n                raise ValueError(\"stop\")\nexcept ValueError as my_strand:\n    print(\"caught:\", type(my_strand).__name__)\nprint(\"log:\", log)\nprint(pd.DataFrame({\"step\": [1, 2], \"event\": [\"enter loop\", \"exit loop\"]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(log)]).tolist())\nplt.close(\"all\")",
      "tip": "The exit append sits in finally, so it still runs when the loop raises in the middle of the block.",
      "output": "label: loop\nitem: 1\nitem: 2\ncaught: ValueError\nlog: ['enter loop', 'exit loop']\n step      event\n    1 enter loop\n    2  exit loop\nnumpy: [2]"
    },
    "task": "Write a {{fn:contextlib.contextmanager}} function called {{fn:area}} that prints {{s:\"open\"}}, puts yield in a try block and prints {{s:\"close\"}} in finally. Use it around a loop over [{{s:\"pen\"}}, {{s:\"bad\"}}] that prints each name except it raises {{fn:ValueError}} on {{s:\"bad\"}}. Catch {{fn:ValueError}} outside and print {{s:\"caught\"}} and its type name. Show {{out:open\\npen\\nclose\\ncaught valueerror}}.",
    "expected": "open\npen\nclose\ncaught valueerror",
    "hint": "The close line must run before the outer except catches the error.",
    "require": {
      "re": /def\s+area[\s\S]*try:\s*\n\s*yield[\s\S]*finally:[\s\S]*print\s*\(\s*"close"\s*\)/,
      "message": "Put yield in try and print close in finally so cleanup runs on error."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "phase manager around csv rows",
    "intro": "No new words. A context manager wraps csv rows; next takes the first row.",
    "task": "Write a {{fn:contextlib.contextmanager}} function called {{fn:phase}} that prints {{s:\"begin\"}} and a tag you pick before yield and {{s:\"end\"}} and the tag after yield. Put CSV text with header {{s:\"part,qty\"}} and three rows you write in {{fn:io.StringIO}} inside {{fn:with}} {{fn:phase}}(tag). Make a {{fn:csv.DictReader}}, take the first row with {{fn:next}} and print its part and qty. Use {{fn:enumerate}} starting at {{n:2}} to loop over the rest, print the position, part and qty of each row, and add up all quantities. After the with block print the row count and total quantity. Pick your own parts, quantities and tag.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@contextmanager)(?=[\s\S]*with\s+phase\s*\()(?=[\s\S]*csv\.DictReader)(?=[\s\S]*next\s*\()(?=[\s\S]*enumerate\s*\()/,
      "message": "Use the phase manager, take one csv row with next, then enumerate the rest."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end iterator job",
    "ref": {
      "title": "end iterator job",
      "text": "This small job reads csv rows through a DictReader, numbers them with enumerate, computes values, pairs names with zip and builds a summary dict.",
      "code": "with section(\"rows\") as label:\n    numbered = list(enumerate(reader, start=1))",
      "line": "This small job reads csv rows through a DictReader, numbers them with enumerate, computes…"
    },
    "lesson": {
      "lead": "This small job reads csv rows through a DictReader, numbers them with enumerate, computes values, pairs names with zip and builds a summary dict.",
      "steps": [
        "Set log = [] and define section(name) with @contextmanager: append \"start \" + name, try yield name and finally append \"end \" + name.",
        "Make csv_text with header item,qty,price and rows pen,2,3.0, book,1,8.0 and bag,3,4.0. Set reader = csv.DictReader(io.StringIO(csv_text)).",
        "Inside with section(\"rows\") set numbered = list(enumerate(reader, start=1)). Build names and totals where total = round(int(qty) * float(price), 2). Pair with list(zip(names, totals)).",
        "Build summary with rows, value (rounded sum) and top (name with the largest total). Print numbered names, totals, paired, summary, log, a table, the NumPy total and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\n@contextmanager\ndef section(name):\n    log.append(\"start \" + name)\n    try:\n        yield name\n    finally:\n        log.append(\"end \" + name)\ncsv_text = \"\"\"item,qty,price\npen,2,3.0\nbook,1,8.0\nbag,3,4.0\"\"\"\nreader = csv.DictReader(io.StringIO(csv_text))\nwith section(\"rows\") as label:\n    numbered = list(enumerate(reader, start=1))\nnames = []\ntotals = []\nfor my_yarn, row in numbered:\n    names.append(row[\"item\"])\n    totals.append(round(int(row[\"qty\"]) * float(row[\"price\"]), 2))\npaired = list(zip(names, totals))\nsummary = {\"rows\": len(paired), \"value\": round(sum(totals), 2), \"top\": max(paired, key=lambda my_tape: my_tape[1])[0]}\nprint(\"numbered:\", [(my_yarn, row[\"item\"]) for my_yarn, row in numbered])\nprint(\"totals:\", totals)\nprint(\"paired:\", paired)\nprint(\"summary:\", summary)\nprint(\"log:\", log)\nprint(pd.DataFrame({\"item\": names, \"value\": totals}).to_string(index=False))\nprint(\"numpy total:\", round(float(np.sum(totals)), 2))\nplt.close(\"all\")",
      "tip": "enumerate gives positions, zip pairs names with totals, and the summary dict collects the row count, total value and top item.",
      "output": "numbered: [(1, 'pen'), (2, 'book'), (3, 'bag')]\ntotals: [6.0, 8.0, 12.0]\npaired: [('pen', 6.0), ('book', 8.0), ('bag', 12.0)]\nsummary: {'rows': 3, 'value': 26.0, 'top': 'bag'}\nlog: ['start rows', 'end rows']\nitem  value\n pen    6.0\nbook    8.0\n bag   12.0\nnumpy total: 26.0"
    },
    "task": "Make {{v:thread}} with header {{s:\"item,price,qty\"}} and rows {{s:\"ink,2,3\"}}, {{s:\"pen,4,1\"}} and {{s:\"pad,5,2\"}} on separate lines. Read it with {{fn:csv.DictReader}} over {{fn:io.StringIO}} {{v:thread}}. Build a list of row names numbered with {{fn:enumerate}} from {{n:1}}, a list of values price times quantity, and a list of pairs with {{fn:zip}}. Build a summary dictionary with keys {{s:\"rows\"}}, {{s:\"total\"}} and {{s:\"top\"}} and print the numbered names, values, pairs and summary. Show {{out:[(1, 'ink'), (2, 'pen'), (3, 'pad')]\\n[6.0, 4.0, 10.0]\\n[('ink', 6.0), ('pen', 4.0), ('pad', 10.0)]\\n{'rows': 3, 'total': 20.0, 'top': 'pad'} }}.",
    "expected": "[(1, 'ink'), (2, 'pen'), (3, 'pad')]\n[6.0, 4.0, 10.0]\n[('ink', 6.0), ('pen', 4.0), ('pad', 10.0)]\n{'rows': 3, 'total': 20.0, 'top': 'pad'}",
    "hint": "Convert price and quantity with float and int before multiplying.",
    "require": {
      "re": /csv\.DictReader[\s\S]*enumerate[\s\S]*zip[\s\S]*max\s*\(/,
      "message": "Use DictReader, enumerate, zip and max to build the numbered names, values, pairs and summary."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end context job",
    "ref": {
      "title": "end context job",
      "text": "This job puts several context manager ideas together: a with block on a StringIO, a timer that prints a fixed word, a section log and a restore that undoes a change.",
      "code": "with Timer() as timer:\n    with section(\"update\") as label:\n        with restore(state, \"mode\", \"live\") as data:",
      "line": "This job puts several context manager ideas together: a with block on a StringIO, a timer that…"
    },
    "lesson": {
      "lead": "This job puts several context manager ideas together: a with block on a StringIO, a timer that prints a fixed word, a section log and a restore that undoes a change.",
      "steps": [
        "Set log = []. Define class Timer with __enter__ saving start = time.perf_counter() and returning self, and __exit__ saving span and printing \"timer: done\".",
        "Define section(name) with @contextmanager to log start and end, print open and close lines and yield name. Define restore(data, key, value) with @contextmanager to save, set, yield and finally restore.",
        "Set state = {\"mode\": \"draft\"}. Read first and rest lines from with io.StringIO(\"alpha\\nbeta\\ngamma\\n\") as f and print lines and closed.",
        "Inside with Timer() as timer and with section(\"update\") as label and with restore(state, \"mode\", \"live\") as data, print the inside mode. Print the after mode, whether timer.span is a float, log, summary dict, a table, the NumPy list and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\nclass Timer:\n    def __enter__(self):\n        self.start = time.perf_counter()\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        self.span = time.perf_counter() - self.start\n        print(\"timer: done\")\n        return False\n@contextmanager\ndef section(name):\n    log.append(\"start \" + name)\n    print(\"open \" + name)\n    try:\n        yield name\n    finally:\n        log.append(\"end \" + name)\n        print(\"close \" + name)\n@contextmanager\ndef restore(data, key, value):\n    old = data[key]\n    data[key] = value\n    try:\n        yield data\n    finally:\n        data[key] = old\nstate = {\"mode\": \"draft\"}\nwith io.StringIO(\"alpha\\nbeta\\ngamma\\n\") as f:\n    first = f.readline().strip()\n    rest = [my_reel.strip() for my_reel in f]\nprint(\"lines:\", [first] + rest, \"closed:\", f.closed)\nwith Timer() as timer:\n    with section(\"update\") as label:\n        with restore(state, \"mode\", \"live\") as data:\n            print(\"inside mode:\", data[\"mode\"])\nprint(\"after mode:\", state[\"mode\"])\nprint(\"timer span is float:\", isinstance(timer.span, float))\nprint(\"log:\", log)\nsummary = {\"lines\": len(rest) + 1, \"closed\": f.closed, \"mode\": state[\"mode\"], \"events\": len(log)}\nprint(\"summary:\", summary)\nprint(pd.DataFrame({\"key\": [\"lines\", \"closed\", \"mode\", \"events\"], \"value\": [3, \"True\", \"draft\", 2]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(rest) + 1, len(log)]).tolist())\nplt.close(\"all\")",
      "tip": "The timer prints only the fixed word, the section prints its lines, and restore puts the old mode back after the block.",
      "output": "lines: ['alpha', 'beta', 'gamma'] closed: True\nopen update\ninside mode: live\nclose update\ntimer: done\nafter mode: draft\ntimer span is float: True\nlog: ['start update', 'end update']\nsummary: {'lines': 3, 'closed': True, 'mode': 'draft', 'events': 2}\n   key value\n lines     3\nclosed  True\n  mode draft\nevents     2\nnumpy: [3, 2]"
    },
    "task": "Use a with block on {{fn:io.StringIO}} {{s:\"a\\nb\\n\"}} to collect stripped lines into a list, then print the list and whether the stream is closed. Write class {{fn:Timer}} whose {{fn:__exit__}} prints {{s:\"timer done\"}}; use it around a print of {{s:\"inside\"}}. Write a {{fn:contextlib.contextmanager}} function {{fn:section}} that appends start and end lines with the section name to {{v:log}}; use it around appending {{s:\"inside\"}} to the log and print the log. Write a {{fn:contextlib.contextmanager}} function {{fn:restore}} that saves a list copy before yield and restores it in finally; use it to append {{s:\"x\"}}, print the changed list, and print the list after the block. Show {{out:['a', 'b']\\ntrue\\ninside\\ntimer done\\n['start work', 'inside', 'end work']\\n['a', 'b', 'x']\\n['a', 'b']}}.",
    "expected": "['a', 'b']\ntrue\ninside\ntimer done\n['start work', 'inside', 'end work']\n['a', 'b', 'x']\n['a', 'b']",
    "hint": "Each manager prints or logs its fixed line; the restore manager saves a list copy before yield.",
    "require": {
      "re": /io\.StringIO[\s\S]*class\s+Timer[\s\S]*@contextmanager[\s\S]*def\s+restore[\s\S]*finally:/,
      "message": "Use StringIO with, Timer, a section manager and a restore manager."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end record picture",
    "ref": {
      "title": "end record picture",
      "text": "This last job reads csv rows through a DictReader, builds paired values, draws a bar picture of the item values, saves the figure to memory and closes it.",
      "code": "fig, ax = plt.subplots(figsize=(6, 3))\nax.bar(names, values)\nfig.savefig(buf, format=\"png\")\nplt.close(fig)",
      "line": "This last job reads csv rows through a DictReader, builds paired values, draws a bar picture…"
    },
    "lesson": {
      "lead": "This last job reads csv rows through a DictReader, builds paired values, draws a bar picture of the item values, saves the figure to memory and closes it.",
      "steps": [
        "Set log = [] and define section(name) with @contextmanager: append \"start \" + name, try yield name and finally append \"end \" + name.",
        "Make csv_text with header item,qty,price and rows pen,2,3.0, book,1,8.0 and bag,3,4.0. Set reader = csv.DictReader(io.StringIO(csv_text)) and pairs = [].",
        "Inside with section(\"chart\") as label loop over reader, compute value = round(int(qty) * float(price), 2) and append (row[\"item\"], value) to pairs.",
        "Build names, values and summary with rows, value and top. Draw a bar picture, save it to io.BytesIO as png, close the figure, print summary, saved check, closed check, log, a table, the NumPy max and close any figures."
      ],
      "code": "from contextlib import contextmanager\nimport csv\nimport io\nimport time\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nlog = []\n@contextmanager\ndef section(name):\n    log.append(\"start \" + name)\n    try:\n        yield name\n    finally:\n        log.append(\"end \" + name)\ncsv_text = \"\"\"item,qty,price\npen,2,3.0\nbook,1,8.0\nbag,3,4.0\"\"\"\nreader = csv.DictReader(io.StringIO(csv_text))\npairs = []\nwith section(\"chart\") as label:\n    for row in reader:\n        value = round(int(row[\"qty\"]) * float(row[\"price\"]), 2)\n        pairs.append((row[\"item\"], value))\nnames = [my_spool[0] for my_spool in pairs]\nvalues = [my_spool[1] for my_spool in pairs]\nsummary = {\"rows\": len(pairs), \"value\": round(sum(values), 2), \"top\": max(pairs, key=lambda my_spool: my_spool[1])[0]}\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(names, values)\nax.set_title(\"value by item\")\nax.set_ylabel(\"value\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"summary:\", summary)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.get_fignums())\nprint(\"log:\", log)\nprint(pd.DataFrame({\"item\": names, \"value\": values}).to_string(index=False))\nprint(\"numpy max:\", round(float(np.max(values)), 2))\nplt.close(\"all\")",
      "tip": "The picture is written into a BytesIO buffer, not a disk file. Closing the figure clears it from pyplot before the next item.",
      "output": "summary: {'rows': 3, 'value': 26.0, 'top': 'bag'}\nsaved figure: True\nclosed: True\nlog: ['start chart', 'end chart']\nitem  value\n pen    6.0\nbook    8.0\n bag   12.0\nnumpy max: 12.0"
    },
    "task": "Set {{v:csv_text}} to {{s:\"item,value\\ntea,3\\njam,5\\nsoap,2\\n\"}}. Make a csv table from {{v:csv_text}} and read rows with {{fn:csv.DictReader}}. Pair each item name with its integer value using {{fn:zip}} and print the pairs. Draw a bar chart with {{fn:ax.bar}}, save it to a {{fn:io.BytesIO}} buffer with {{fn:fig.savefig}}, then close the figure. Print whether the buffer has data and whether the figure is closed. Wrap the chart in a {{fn:contextlib.contextmanager}} section that logs {{s:\"start chart\"}} and {{s:\"end chart\"}} around it, and print the log. Show {{out:[('tea', 3), ('jam', 5), ('soap', 2)]\\nsaved: true\\nclosed: true\\n['start chart', 'end chart']}}.",
    "expected": "[('tea', 3), ('jam', 5), ('soap', 2)]\nsaved: true\nclosed: true\n['start chart', 'end chart']",
    "hint": "Save the figure to BytesIO with format png, then close it and print the two checks.",
    "require": {
      "re": /(?=[\s\S]*\bcsv_text\b)(?=[\s\S]*csv\.DictReader[\s\S]*zip[\s\S]*savefig[\s\S]*plt\.close)/,
      "message": "Read csv rows, zip the pairs, draw and save the bar figure to BytesIO, then close it inside the section."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "iterators exit",
    "intro": "No new words. Build one small program with iterators, context managers, csv rows and a saved chart.",
    "task": "Build one small program that uses a {{fn:CountUp}} iterator class, a {{fn:Timer}} context manager, a {{fn:section}} context manager, a {{fn:restore}} context manager, {{fn:next}} on a list iterator, {{fn:enumerate}}, {{fn:zip}}, a {{fn:csv.DictReader}} over CSV text you write, a summary dictionary and a saved bar chart in a {{fn:io.BytesIO}} buffer. Pick your own items, values and tag words. Use {{fn:CountUp}} with a limit you pick, start {{fn:enumerate}} at {{n:1}}, log a timer word inside the section, restore a dictionary key from a new value you pick back to an old value you pick, and print {{s:\"saved\"}} with whether the buffer has data. Print the context words, counter list, first value, numbered pairs, paired items and values, summary dict with keys {{s:\"rows\"}}, {{s:\"total\"}} and {{s:\"top\"}}, saved line, and log.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+CountUp)(?=[\s\S]*class\s+Timer)(?=[\s\S]*def\s+section)(?=[\s\S]*def\s+restore)(?=[\s\S]*csv\.DictReader)(?=[\s\S]*next\s*\()(?=[\s\S]*enumerate)(?=[\s\S]*zip)(?=[\s\S]*savefig)(?=[\s\S]*io\.BytesIO)/,
      "message": "Build the CountUp and Timer classes, both context managers, csv rows, next, enumerate, zip, summary dict, saved chart and final log."
    },
    "open": true
  }
];
