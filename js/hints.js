// Type Hints: notes on parameters, returns, variables, containers, unions, classes,
// TypedDict, Literal, manual checks, pipelines, team docs, gradual typing and a five-step end.
// 33 lessons, six challenges and the exit ticket last. Every lesson adds one reference item.

export const HINTS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "what a hint is",
    "ref": {
      "title": "a note, not a rule",
      "text": "A type hint is a note about the value a name should hold. Python reads it, but it does not stop a wrong value from running.",
      "code": "def double(n: int) -> int:\n    return n * 2\nprint(\"call:\", double(4))",
      "line": "A type hint is a note about the value a name should hold"
    },
    "lesson": {
      "lead": "A type hint is a note about the value a name should hold. Python reads it, but it does not stop a wrong value from running. Start by seeing the hint on a small function.",
      "steps": [
        "Write double(n: int) -> int.",
        "Call it with 4 and inspect its annotations.",
        "Print the result, the annotation dict and two checks."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef double(n: int) -> int:\n    return n * 2\nprint(\"call:\", double(4))\nprint(\"annotation:\", double.__annotations__)\nprint(\"parameter hint:\", double.__annotations__[\"n\"] == int)\nprint(\"return hint:\", double.__annotations__[\"return\"] == int)\nprint(\"numpy check:\", int(np.array([double(4)])[0]))\nplt.close(\"all\")",
      "tip": "The annotation dict holds int for n and int for return. The body still just multiplies the value it receives.",
      "output": "call: 8\nannotation: {'n': <class 'int'>, 'return': <class 'int'>}\nparameter hint: True\nreturn hint: True\nnumpy check: 8"
    },
    "task": "Define {{fn:triple}} with {{v:n}} hinted as {{v:int}} and a return hint of {{v:int}}, returning {{v:n}} times {{n:3}}. Call {{fn:triple}} with {{n:5}} and print the result, the annotation dict and whether the parameter hint is {{v:int}}.\nThe output is:\n{{out:15\n{'n': <class 'int'>, 'return': <class 'int'>}\ntrue}}",
    "expected": "15\n{'n': <class 'int'>, 'return': <class 'int'>}\ntrue",
    "hint": "Write def triple(n: int) -> int: return n * 3. Print triple(5), triple.__annotations__ and triple.__annotations__[\"n\"] == int.",
    "require": {
      "re": /def\s+triple\s*\(\s*n\s*:\s*int\s*\)\s*->\s*int[\s\S]*print\s*\(\s*triple\s*\(\s*5\s*\)\s*\)[\s\S]*__annotations__/,
      "message": "Define triple with int parameter and return hints and print the call and annotations."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "hints on parameters",
    "ref": {
      "title": "parameter hints",
      "text": "Each parameter can carry its own hint. The hint sits after the name and before the colon.",
      "code": "def add(a: int, b: int) -> int:\n    return a + b\nprint(\"add:\", add(2, 3))",
      "line": "Each parameter can carry its own hint"
    },
    "lesson": {
      "lead": "Each parameter can carry its own hint. The hint sits after the name and before the colon. A function with two int inputs uses int twice.",
      "steps": [
        "Write add(a: int, b: int) -> int.",
        "Call it with 2 and 3.",
        "Print the result, all hints and a small Pandas Series."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef add(a: int, b: int) -> int:\n    return a + b\nprint(\"add:\", add(2, 3))\nprint(\"hints:\", get_type_hints(add))\nsums = pd.Series([add(1, 2), add(4, 5)])\nprint(\"series:\", sums.tolist())\nprint(\"numpy check:\", int(np.array([add(2, 3)]).sum()))\nplt.close(\"all\")",
      "tip": "get_type_hints(add) returns a dict with a, b and return. Each maps to int.",
      "output": "add: 5\nhints: {'a': <class 'int'>, 'b': <class 'int'>, 'return': <class 'int'>}\nseries: [3, 9]\nnumpy check: 5"
    },
    "task": "Define {{fn:area}} with {{v:width}} and {{v:height}} both hinted as {{v:int}} and a return hint of {{v:int}}. It returns {{v:width}} times {{v:height}}. Print {{fn:area}} with {{n:3}} and {{n:4}}, then print {{fn:get_type_hints}} for {{fn:area}}.\nThe output is:\n{{out:12\n{'width': <class 'int'>, 'height': <class 'int'>, 'return': <class 'int'>} }}",
    "expected": "12\n{'width': <class 'int'>, 'height': <class 'int'>, 'return': <class 'int'>}",
    "hint": "Put a colon and int after each parameter, then -> int after the closing bracket. Import get_type_hints from typing.",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*get_type_hints[\s\S]*def\s+area\s*\(\s*width\s*:\s*int\s*,\s*height\s*:\s*int\s*\)\s*->\s*int[\s\S]*print\s*\(\s*get_type_hints\s*\(\s*area\s*\)\s*\)/,
      "message": "Define area with int hints on both parameters and the return, then print the call and get_type_hints(area)."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "the return arrow",
    "ref": {
      "title": "return arrow",
      "text": "The arrow -> points to the type the function returns. A function that divides numbers and returns a decimal should say float after the arrow.",
      "code": "def mean(values: list[float]) -> float:\n    return sum(values) / len(values)\nresult = mean([1.0, 2.0, 3.0])",
      "line": "The arrow -> points to the type the function returns"
    },
    "lesson": {
      "lead": "The arrow -> points to the type the function returns. A function that divides numbers and returns a decimal should say float after the arrow.",
      "steps": [
        "Write mean(values: list[float]) -> float.",
        "Call it with three numbers.",
        "Print the result, its type and the return hint."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef mean(values: list[float]) -> float:\n    return sum(values) / len(values)\nresult = mean([1.0, 2.0, 3.0])\nprint(\"mean:\", result)\nprint(\"return hint:\", get_type_hints(mean)[\"return\"] == float)\nprint(\"value type:\", type(result).__name__)\nprint(\"np mean:\", round(float(np.mean([1.0, 2.0, 3.0])), 2))\nplt.close(\"all\")",
      "tip": "The arrow hint says float and the runtime type is also float. The hint helps a reader or editor see the plan before running code.",
      "output": "mean: 2.0\nreturn hint: True\nvalue type: float\nnp mean: 2.0"
    },
    "task": "Define {{fn:half}} with {{v:tag}} hinted as {{v:float}} and a return hint of {{v:float}}. It returns {{v:tag}} divided by {{n:2}}. Print {{fn:half}} with {{n:9.0}} and print whether its return hint is {{v:float}}.\nThe output is:\n{{out:4.5\ntrue}}",
    "expected": "4.5\ntrue",
    "hint": "Use tag / 2 in the body. Check get_type_hints(half)[\"return\"] == float.",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*get_type_hints[\s\S]*def\s+half\s*\(\s*tag\s*:\s*float\s*\)\s*->\s*float[\s\S]*print\s*\(\s*half\s*\(\s*9\.0\s*\)\s*\)/,
      "message": "Define half with float input and return hints, call it and check the return hint."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "hints on variables",
    "ref": {
      "title": "variable hints",
      "text": "A variable can carry a hint too. Write the name, a colon, the type and then the value.",
      "code": "count: int = 3\nrate: float = 0.5\nname: str = \"rows\"",
      "line": "A variable can carry a hint too"
    },
    "lesson": {
      "lead": "A variable can carry a hint too. Write the name, a colon, the type and then the value. Python stores the hint in __annotations__ but still allows any value.",
      "steps": [
        "Set three typed variables: count, rate and name.",
        "Print their values and runtime types.",
        "Do one calculation and inspect a Pandas frame and a NumPy array."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncount: int = 3\nrate: float = 0.5\nname: str = \"rows\"\nprint(\"count:\", count, \"rate:\", rate, \"name:\", name)\nprint(\"types:\", type(count).__name__, type(rate).__name__, type(name).__name__)\nprint(\"factor:\", count * rate)\nprint(\"pandas rows:\", len(pd.DataFrame({\"count\": [count]})))\nprint(\"numpy check:\", np.array([count, int(rate * 10)]).tolist())\nplt.close(\"all\")",
      "tip": "The three hints match the values here. A variable hint is only a label; the assignment does not check it.",
      "output": "count: 3 rate: 0.5 name: rows\ntypes: int float str\nfactor: 1.5\npandas rows: 1\nnumpy check: [3, 5]"
    },
    "task": "Choose your own value for three hinted variables: one {{v:int}}, one {{v:float}} and one {{v:str}}. Use the names {{v:score}}, {{v:rate}} and {{v:name}}. Print each variable on its own line with a short label, like score 10.",
    "expected": "",
    "hint": "Write score: int = 10, rate: float = 2.5 and name: str = \"cocoa\" with your own values, then print each label with its variable.",
    "intro": "Choose your own values for three typed variables.",
    "open": true
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "list and dict hints",
    "ref": {
      "title": "built-in generics",
      "text": "Dict. Modern Python lets a list and a dict take their item types in square brackets: list[int] and dict[str, float].",
      "code": "scores: list[int] = [3, 4, 5]\nweights: dict[str, float] = {\"a\": 0.5, \"b\": 1.5}\nprint(\"scores:\", scores, \"sum:\", sum(scores))",
      "line": "Dict"
    },
    "lesson": {
      "lead": "Old hints used typing.List and typing.Dict. Modern Python lets a list and a dict take their item types in square brackets: list[int] and dict[str, float].",
      "steps": [
        "Set a typed list of scores and a typed dict of weights.",
        "Print the values and the hint text.",
        "Compute one weighted value and show the data in a frame."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nscores: list[int] = [3, 4, 5]\nweights: dict[str, float] = {\"a\": 0.5, \"b\": 1.5}\nprint(\"scores:\", scores, \"sum:\", sum(scores))\nprint(\"weights keys:\", sorted(weights.keys()))\nprint(\"weighted:\", round(scores[0] * weights[\"a\"] + scores[1] * weights[\"b\"], 2))\nprint(\"hint text:\", str(list[int]), str(dict[str, float]))\nprint(\"frame:\", pd.DataFrame({\"score\": scores}).to_string(index=False))\nprint(\"numpy check:\", int(np.array(scores).sum()))\nplt.close(\"all\")",
      "tip": "The square brackets hold the type of each item. A dict needs two types inside: the key type and the value type.",
      "output": "scores: [3, 4, 5] sum: 12\nweights keys: ['a', 'b']\nweighted: 7.5\nhint text: list[int] dict[str, float]\nframe:  score\n     3\n     4\n     5\nnumpy check: 12"
    },
    "task": "Set {{v:badge}} as a {{v:list}} of {{v:int}} with values {{n:2}}, {{n:4}} and {{n:6}}. Set {{v:prices}} as a {{v:dict}} from {{v:str}} to {{v:float}} with {{s:\"a\"}} at {{n:1.5}} and {{s:\"b\"}} at {{n:2.0}}. Print the sum of {{v:badge}}, then print {{v:prices}} at key {{s:\"b\"}}.\nThe output is:\n{{out:12\n2.0}}",
    "expected": "12\n2.0",
    "hint": "Write badge: list[int] = [2, 4, 6] and prices: dict[str, float] = {\"a\": 1.5, \"b\": 2.0}. Print sum(badge) and prices[\"b\"].",
    "require": {
      "re": /badge\s*:\s*list\[int\]\s*=\s*\[2,\s*4,\s*6\][\s\S]*prices\s*:\s*dict\[str,\s*float\]\s*=[\s\S]*print\s*\(\s*sum\s*\(\s*badge\s*\)\s*\)[\s\S]*prices\[["']b["']\]/,
      "message": "Set typed list[int] and dict[str, float] variables and print sum(badge) and prices[\"b\"]."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "basic hints",
    "intro": "Hint three small functions: average, label and flip. Pick your own values and print the results.",
    "task": "Define three hinted functions: {{fn:average}} takes {{v:stamp}} as a {{v:list}} of {{v:int}} and returns a {{v:float}}; {{fn:label}} takes {{v:ticket}} as {{v:str}} and {{v:times}} as {{v:int}} and returns {{v:str}}; {{fn:flip}} takes {{v:voucher}} as {{v:bool}} and returns a {{v:bool}} with the opposite value. Pick your own list of at least two whole numbers, your own short word and repeat count, and a true or false value. Print the average of your scores, your repeated word, and the flipped value.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+average\s*\([^)]*:\s*list\[\s*int\s*\][^)]*\)\s*->\s*float)(?=[\s\S]*def\s+label\s*\([^)]*:\s*str[^)]*,\s*\w+\s*:\s*int[^)]*\)\s*->\s*str)(?=[\s\S]*def\s+flip\s*\([^)]*:\s*bool[^)]*\)\s*->\s*bool)(?=[\s\S]*print\s*\()/,
      "message": "Add type hints to average, label and flip, then print the three results."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "the pipe union",
    "ref": {
      "title": "pipe union",
      "text": "A value can be one of two types. Write the two types with a pipe between them: int | str.",
      "code": "def describe(value: int | str) -> str:\n    if isinstance(value, int):\n        return \"number \" + str(value)",
      "line": "A value can be one of two types"
    },
    "lesson": {
      "lead": "A value can be one of two types. Write the two types with a pipe between them: int | str. The function can then accept either kind of input.",
      "steps": [
        "Write describe(value: int | str) -> str.",
        "Call it once with a number and once with text.",
        "Print both results and the union hint check."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef describe(value: int | str) -> str:\n    if isinstance(value, int):\n        return \"number \" + str(value)\n    return \"text \" + value\nprint(describe(3))\nprint(describe(\"ok\"))\nprint(\"union hint:\", get_type_hints(describe)[\"value\"] == (int | str))\nprint(\"array:\", np.array([1, 2]).tolist())\nplt.close(\"all\")",
      "tip": "The pipe says the input can be an int or a str. The body uses isinstance to pick the right path at run time.",
      "output": "number 3\ntext ok\nunion hint: True\narray: [1, 2]"
    },
    "task": "Define {{fn:show}} with {{v:coupon}} hinted as {{v:int}} or {{v:str}} and a return hint of {{v:str}}. For an {{v:int}}, return {{s:\"num \"}} joined to the text form of the number. Otherwise return {{s:\"text \"}} joined to {{v:coupon}}. Print {{fn:show}} with {{n:8}}, then with {{s:\"hi\"}}, then whether the parameter hint is the union.\nThe output is:\n{{out:num 8\ntext hi\ntrue}}",
    "expected": "num 8\ntext hi\ntrue",
    "hint": "Write coupon: int | str. Test isinstance(coupon, int) to choose the branch. Compare get_type_hints(show)[\"value\"] == (int | str).",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*get_type_hints[\s\S]*def\s+show\s*\(\s*coupon\s*:\s*int\s*\|\s*str\s*\)\s*->\s*str[\s\S]*isinstance\s*\([\s\S]*get_type_hints\s*\(\s*show\s*\)/,
      "message": "Define show with an int | str parameter, branch with isinstance and print the results and union hint check."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "Optional and None",
    "ref": {
      "title": "Optional and None",
      "text": "A value may be missing. Optional[int] means an int or None.",
      "code": "def first_or_none(values: list[int]) -> Optional[int]:\n    if values:\n        return values[0]",
      "line": "A value may be missing"
    },
    "lesson": {
      "lead": "A value may be missing. Optional[int] means an int or None. Modern Python can also write int | None. Use Optional when you import it from typing.",
      "steps": [
        "Write first_or_none(values: list[int]) -> Optional[int].",
        "Call it with a non-empty list and with an empty list.",
        "Print the results and the Optional hint check."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import Optional, get_type_hints\ndef first_or_none(values: list[int]) -> Optional[int]:\n    if values:\n        return values[0]\n    return None\nprint(\"first:\", first_or_none([4, 5]))\nprint(\"empty:\", first_or_none([]))\nprint(\"is none:\", first_or_none([]) is None)\nprint(\"same hint:\", get_type_hints(first_or_none)[\"return\"] == Optional[int])\nprint(\"pandas check:\", pd.Series([first_or_none([4]), 0]).tolist())\nplt.close(\"all\")",
      "tip": "Optional[int] is the same as int | None. The empty list returns None, and the caller can test for None.",
      "output": "first: 4\nempty: None\nis none: True\nsame hint: True\npandas check: [4, 0]"
    },
    "task": "Import {{v:Optional}} and {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:last_or_none}} with {{v:stub}} as a {{v:list}} of {{v:str}} and a return hint of {{v:Optional}} of {{v:str}}. It returns the last item, or None when the list is empty. Print {{fn:last_or_none}} of a list with {{s:\"a\"}} and {{s:\"b\"}}, print whether an empty call is None, and print whether its return hint matches {{v:Optional}} of {{v:str}}.\nThe output is:\n{{out:b\ntrue\ntrue}}",
    "expected": "b\ntrue\ntrue",
    "hint": "Use if stub: return stub[-1], then return None. Check get_type_hints(last_or_none)[\"return\"] == Optional[str].",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*Optional[^\n]*get_type_hints[\s\S]*def\s+last_or_none\s*\(\s*stub\s*:\s*list\[str\]\s*\)\s*->\s*Optional\[str\][\s\S]*return\s+None[\s\S]*get_type_hints\s*\(\s*last_or_none\s*\)/,
      "message": "Define last_or_none with Optional[str] return, handle the empty list and check the hint."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "returning None",
    "ref": {
      "title": "None return",
      "text": "Some functions do work and print but return no value. Hint their return as None.",
      "code": "def log_score(name: str, score: float) -> None:\n    print(\"log:\", name, round(score, 2))\n    return None",
      "line": "Some functions do work and print but return no value"
    },
    "lesson": {
      "lead": "Some functions do work and print but return no value. Hint their return as None. A function that falls off the end returns None without a return line.",
      "steps": [
        "Write log_score(name: str, score: float) -> None.",
        "Call it once and keep the result.",
        "Print the returned value check and the return hint check."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef log_score(name: str, score: float) -> None:\n    print(\"log:\", name, round(score, 2))\n    return None\nresult = log_score(\"model\", 0.75)\nprint(\"returned:\", result is None)\nprint(\"return hint:\", get_type_hints(log_score)[\"return\"] is type(None))\nprint(\"rows:\", len(pd.DataFrame({\"score\": [0.75]})))\nprint(\"numpy check:\", int(np.array([0.75]).size))\nplt.close(\"all\")",
      "tip": "The call prints one log line and returns None. The hint None tells the reader not to expect a value back.",
      "output": "log: model 0.75\nreturned: True\nreturn hint: True\nrows: 1\nnumpy check: 1"
    },
    "task": "Define {{fn:show_total}} with {{v:docket}} hinted as {{v:str}} and {{v:receipt}} hinted as {{v:float}}, and a return hint of None. It prints {{v:docket}} and {{v:receipt}} separated by a space, then returns None. Set {{v:invoice}} to a call with {{s:\"order\"}} and {{n:12.5}}. Print whether {{v:invoice}} is None and whether the return hint is {{v:type}} of None.\nThe output is:\n{{out:order 12.5\ntrue\ntrue}}",
    "expected": "order 12.5\ntrue\ntrue",
    "hint": "Write -> None on show_total. Print docket, receipt inside the function. Check invoice is None and get_type_hints(show_total)[\"return\"] is type(None).",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*get_type_hints[\s\S]*def\s+show_total\s*\(\s*docket\s*:\s*str\s*,\s*receipt\s*:\s*float\s*\)\s*->\s*None[\s\S]*print\s*\(\s*docket\s*,\s*receipt\s*\)[\s\S]*invoice\s*=\s*show_total\s*\(\s*["']order["']\s*,\s*12\.5\s*\)[\s\S]*invoice\s+is\s+None/,
      "message": "Define show_total with a -> None hint, call it and check its returned value and hint."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "tuple and set hints",
    "ref": {
      "title": "tuples and sets",
      "text": "A tuple hint lists the type of each fixed position: tuple[int, int]. A set hint holds one item type: set[str].",
      "code": "def shape_and_sum(values: list[int]) -> tuple[int, int]:\ndef unique_labels(labels: list[str]) -> set[str]:\n    return set(labels)",
      "line": "A tuple hint lists the type of each fixed position: tuple[int, int]"
    },
    "lesson": {
      "lead": "A tuple hint lists the type of each fixed position: tuple[int, int]. A set hint holds one item type: set[str]. Both work inside square brackets.",
      "steps": [
        "Write shape_and_sum(values) -> tuple[int, int].",
        "Write unique_labels(labels) -> set[str].",
        "Call both, unpack the tuple and print sorted labels and hint checks."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef shape_and_sum(values: list[int]) -> tuple[int, int]:\n    return len(values), sum(values)\ndef unique_labels(labels: list[str]) -> set[str]:\n    return set(labels)\nmy_sheet, my_slip = shape_and_sum([2, 4, 6])\nlabels = unique_labels([\"cat\", \"dog\", \"cat\"])\nprint(\"shape:\", (my_sheet, my_slip))\nprint(\"labels:\", sorted(labels))\nprint(\"hints:\", get_type_hints(shape_and_sum)[\"return\"] == tuple[int, int], get_type_hints(unique_labels)[\"return\"] == set[str])\nprint(\"numpy check:\", int(np.array([my_sheet, my_slip]).sum()))\nplt.close(\"all\")",
      "tip": "The tuple has two int positions. The set removes the repeated cat, so two labels remain.",
      "output": "shape: (3, 12)\nlabels: ['cat', 'dog']\nhints: True True\nnumpy check: 15"
    },
    "task": "Define {{fn:min_max}} with {{v:values}} as a {{v:list}} of {{v:int}} and a return hint of a {{v:tuple}} of two {{v:int}} values. It returns the smallest and largest value. Define {{fn:unique}} with {{v:ledger}} as a {{v:list}} of {{v:str}} and a return hint of a {{v:set}} of {{v:str}}, returning the set of ledger. Print {{fn:min_max}} of {{n:5}}, {{n:2}} and {{n:9}}, then print the sorted {{fn:unique}} of {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"a\"}}.\nThe output is:\n{{out:(2, 9)\n['a', 'b']}}",
    "expected": "(2, 9)\n['a', 'b']",
    "hint": "The hints are tuple[int, int] and set[str]. Use min(values), max(values) and set(ledger).",
    "require": {
      "re": /def\s+min_max\s*\(\s*values\s*:\s*list\[int\]\s*\)\s*->\s*tuple\[int,\s*int\][\s\S]*def\s+unique\s*\(\s*ledger\s*:\s*list\[str\]\s*\)\s*->\s*set\[str\][\s\S]*print\s*\(\s*sorted\s*\(\s*unique\s*\(/,
      "message": "Define min_max returning tuple[int, int] and unique returning set[str], then print their results."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "the Any type",
    "ref": {
      "title": "Any",
      "text": "Any means the hint gives no promise about the type. Use it when a value truly can be many things, such as a quick echo helper.",
      "code": "def echo(value: Any) -> Any:\n    return value\nprint(\"int:\", echo(5))",
      "line": "Any means the hint gives no promise about the type"
    },
    "lesson": {
      "lead": "Any means the hint gives no promise about the type. Use it when a value truly can be many things, such as a quick echo helper. Too much Any removes the help of hints.",
      "steps": [
        "Import Any and get_type_hints.",
        "Write echo(value: Any) -> Any.",
        "Call it with an int, text and a list, then print the checks."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import Any, get_type_hints\ndef echo(value: Any) -> Any:\n    return value\nprint(\"int:\", echo(5))\nprint(\"text:\", echo(\"ok\"))\nprint(\"list:\", echo([1, 2]))\nprint(\"any hint:\", get_type_hints(echo)[\"value\"] is Any, get_type_hints(echo)[\"return\"] is Any)\nprint(\"pandas value:\", pd.Series([echo(5)]).tolist())\nprint(\"numpy value:\", np.array([echo(2)]).tolist())\nplt.close(\"all\")",
      "tip": "Any accepts every value without complaint. A specific hint such as int tells the reader more, so prefer it when you know the type.",
      "output": "int: 5\ntext: ok\nlist: [1, 2]\nany hint: True True\npandas value: [5]\nnumpy value: [2]"
    },
    "task": "Import {{v:Any}} from {{v:typing}}. Define {{fn:first_item}} with {{v:roster}} as a {{v:list}} of {{v:Any}} and a return hint of {{v:Any}}, returning the first item. Print {{fn:first_item}} with a list holding {{n:7}}, then with a list holding {{s:\"x\"}}, then whether the return hint is {{v:Any}}.\nThe output is:\n{{out:7\nx\ntrue}}",
    "expected": "7\nx\ntrue",
    "hint": "Write roster: list[Any] -> Any and return roster[0]. Check get_type_hints(first_item)[\"return\"] is Any.",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*Any[^\n]*get_type_hints[\s\S]*def\s+first_item\s*\(\s*roster\s*:\s*list\[Any\]\s*\)\s*->\s*Any[\s\S]*get_type_hints\s*\(\s*first_item\s*\)/,
      "message": "Define first_item with Any hints, call it with two kinds of value and check the return hint."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "union and None",
    "intro": "Write parse_count(register: str | None) -> int and pick_last(entry: list[str]) -> Optional[str]. Pick your own values.",
    "task": "Import {{v:Optional}} and {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:parse_count}} with {{v:register}} hinted as {{v:str}} or None and a return hint of {{v:int}}; return {{n:0}} for None and the whole number form of the text otherwise. Define {{fn:pick_last}} with {{v:entry}} as a {{v:list}} of {{v:str}} and a return hint of {{v:Optional}} of {{v:str}}; return the last item or None. Pick your own whole-number text and your own list of at least two words. Print parse_count of your text, parse_count of None, pick_last of your list, pick_last of an empty list, and whether the register hint of parse_count is the union.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*Optional)(?=[\s\S]*get_type_hints)(?=[\s\S]*def\s+parse_count\s*\(\s*register\s*:\s*(?:str\s*\|\s*None|Optional\[str\])\s*\)\s*->\s*int)(?=[\s\S]*def\s+pick_last\s*\(\s*entry\s*:\s*list\[str\]\s*\)\s*->\s*Optional\[str\])(?=[\s\S]*get_type_hints\s*\(\s*parse_count\s*\))/,
      "message": "Define parse_count with str | None and pick_last with Optional[str], then print the results and union check."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "callable hints",
    "ref": {
      "title": "Callable hints",
      "text": "A function can be passed to another function. Hint that parameter with Callable: Callable[[int], int] means a function that takes an int and returns an int.",
      "code": "def apply(fn: Callable[[int], int], value: int) -> int:\n    return fn(value)\ndef square(n: int) -> int:",
      "line": "A function can be passed to another function"
    },
    "lesson": {
      "lead": "A function can be passed to another function. Hint that parameter with Callable: Callable[[int], int] means a function that takes an int and returns an int.",
      "steps": [
        "Write apply(fn: Callable[[int], int], value: int) -> int.",
        "Pass square and a lambda to it.",
        "Print the results and the callable hint check."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import Callable, get_type_hints\ndef apply(fn: Callable[[int], int], value: int) -> int:\n    return fn(value)\ndef square(n: int) -> int:\n    return n * n\nprint(\"apply:\", apply(square, 6))\nprint(\"callable hint:\", get_type_hints(apply)[\"fn\"] == Callable[[int], int])\nprint(\"lambda result:\", apply(lambda n: n + 1, 4))\nprint(\"numpy check:\", int(np.array([apply(square, 3)]).sum()))\nplt.close(\"all\")",
      "tip": "The outer list holds the input types and the second item is the return type. The function passed in must fit that shape.",
      "output": "apply: 36\ncallable hint: True\nlambda result: 5\nnumpy check: 9"
    },
    "task": "Import {{v:Callable}} and {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:run_twice}} with {{v:listing}} hinted as a {{v:Callable}} taking one {{v:int}} and returning an {{v:int}}, and {{v:notice}} hinted as {{v:int}}, returning an {{v:int}}. It returns the result of calling {{v:listing}} on {{v:notice}} twice. Define {{fn:inc}} with {{v:memo}} hinted as {{v:int}} and a return hint of {{v:int}}, adding {{n:1}}. Print {{fn:run_twice}} with {{fn:inc}} and {{n:3}}, then with a function that doubles its input and {{n:2}}, then whether the {{v:listing}} hint matches {{v:Callable}} of one {{v:int}} to one {{v:int}}.\nThe output is:\n{{out:5\n8\ntrue}}",
    "expected": "5\n8\ntrue",
    "hint": "Write listing: Callable[[int], int]. In run_twice use return listing(listing(notice)). A lambda memo: memo * 2 works for the second call.",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*Callable[^\n]*get_type_hints[\s\S]*def\s+run_twice\s*\(\s*listing\s*:\s*Callable\[\[int\],\s*int\]\s*,\s*notice\s*:\s*int\s*\)\s*->\s*int[\s\S]*def\s+inc\s*\(\s*memo\s*:\s*int\s*\)\s*->\s*int[\s\S]*get_type_hints\s*\(\s*run_twice\s*\)/,
      "message": "Define run_twice with a Callable[[int], int] hint and inc, then print the results and hint check."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "class field hints",
    "ref": {
      "title": "class fields",
      "text": "A class body can list the fields and their hints without values. The hints describe the attributes each object should have after it is set up.",
      "code": "class Model:\n    name: str\n    threshold: float",
      "line": "A class body can list the fields and their hints without values"
    },
    "lesson": {
      "lead": "A class body can list the fields and their hints without values. The hints describe the attributes each object should have after it is set up.",
      "steps": [
        "Define class Model with name: str and threshold: float.",
        "Make an instance and set both fields.",
        "Print the field hints, values and a frame."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\nclass Model:\n    name: str\n    threshold: float\nmy_form = Model()\nmy_form.name = \"tree\"\nmy_form.threshold = 0.5\nprint(\"fields:\", get_type_hints(Model))\nprint(\"name:\", my_form.name, \"threshold:\", my_form.threshold)\nprint(\"passes:\", my_form.threshold < 0.8)\nprint(\"frame rows:\", len(pd.DataFrame({\"threshold\": [my_form.threshold]})))\nprint(\"numpy check:\", int(np.array([my_form.threshold * 10]).sum()))\nplt.close(\"all\")",
      "tip": "The class fields have no values yet. Setting them on the instance gives the object its data, and get_type_hints reads the planned types.",
      "output": "fields: {'name': <class 'str'>, 'threshold': <class 'float'>}\nname: tree threshold: 0.5\npasses: True\nframe rows: 1\nnumpy check: 5"
    },
    "task": "Define class {{fn:Settings}} with two field hints in its body: {{v:host}} as {{v:str}} and {{v:port}} as {{v:int}}. Set {{v:host_value}} to {{s:\"local\"}} and {{v:port_value}} to {{n:8080}}. Make an instance {{v:s}}, set {{v:s.host}} to {{v:host_value}} and {{v:s.port}} to {{v:port_value}}. Print both values on one line, then print whether the {{v:port}} field hint is {{v:int}}.\nThe output is:\n{{out:local 8080\ntrue}}",
    "expected": "local 8080\ntrue",
    "hint": "In the class body write host: str and port: int with no values. Set them on s, then print(s.host, s.port) and Settings.__annotations__[\"port\"] is int.",
    "require": {
      "re": /class\s+Settings\s*:[\s\S]*host\s*:\s*str[\s\S]*port\s*:\s*int[\s\S]*s\s*=\s*Settings\s*\(\s*\)[\s\S]*s\.host\s*=\s*host_value[\s\S]*s\.port\s*=\s*port_value[\s\S]*print\s*\(\s*s\.host\s*,\s*s\.port\s*\)(?=[\s\S]*(?:__annotations__|get_type_hints)\s*(?:\(|\[))/,
      "message": "Define class Settings with str and int field hints, set both on an instance and print values and field hint check."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "__init__ hints",
    "ref": {
      "title": "__init__ hints",
      "text": "The __init__ method takes the starting values. Hint each parameter and put -> None after it, because __init__ sets up the object and returns nothing.",
      "code": "class Score:\n    def __init__(self, value: float, label: str) -> None:\n        self.value = value",
      "line": "The __init__ method takes the starting values"
    },
    "lesson": {
      "lead": "The __init__ method takes the starting values. Hint each parameter and put -> None after it, because __init__ sets up the object and returns nothing.",
      "steps": [
        "Define class Score with __init__(self, value: float, label: str) -> None.",
        "Add a show(self) -> str method.",
        "Create one score and print it, the init hints and a frame."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\nclass Score:\n    def __init__(self, value: float, label: str) -> None:\n        self.value = value\n        self.label = label\n    def show(self) -> str:\n        return self.label + \": \" + str(self.value)\ns = Score(0.75, \"model\")\nprint(s.show())\nprint(\"init return:\", get_type_hints(Score.__init__)[\"return\"] is type(None))\nprint(\"init hints:\", get_type_hints(Score.__init__))\nprint(\"frame:\", pd.DataFrame({\"value\": [s.value], \"label\": [s.label]}).to_dict(\"records\"))\nprint(\"numpy:\", np.array([s.value]).tolist())\nplt.close(\"all\")",
      "tip": "get_type_hints on __init__ includes self, value, label and return. The stored fields take the values passed at creation time.",
      "output": "model: 0.75\ninit return: True\ninit hints: {'value': <class 'float'>, 'label': <class 'str'>, 'return': <class 'NoneType'>}\nframe: [{'value': 0.75, 'label': 'model'}]\nnumpy: [0.75]"
    },
    "task": "Import {{fn:get_type_hints}} from {{v:typing}}. Define class {{fn:Book}} with an {{fn:__init__}} method that takes {{v:title}} hinted as {{v:str}} and {{v:pages}} hinted as {{v:int}} and has a return hint of None. It stores both values on {{v:self}}. Create {{v:note}} as a {{fn:Book}} with {{s:\"dune\"}} and {{n:412}}. Print the title and pages on one line, then print whether the return hint of {{fn:__init__}} is {{v:type}} of None.\nThe output is:\n{{out:dune 412\ntrue}}",
    "expected": "dune 412\ntrue",
    "hint": "Write def __init__(self, title: str, pages: int) -> None: inside the class. Use get_type_hints(Book.__init__)[\"return\"] is type(None).",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*get_type_hints[\s\S]*class\s+Book\s*:[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*title\s*:\s*str\s*,\s*pages\s*:\s*int\s*\)\s*->\s*None[\s\S]*self\.title\s*=\s*title[\s\S]*self\.pages\s*=\s*pages[\s\S]*note\s*=\s*Book\s*\(\s*["']dune["']\s*,\s*412\s*\)[\s\S]*get_type_hints\s*\(\s*Book\.__init__\s*\)/,
      "message": "Define Book with a typed __init__ returning None, create one book and check the init return hint."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "methods with self",
    "ref": {
      "title": "methods with self",
      "text": "A method uses self to read the object's fields. Hint the other parameters and the return, but do not put a type hint on self.",
      "code": "class Scaler:\n    def __init__(self, mean: float, spread: float) -> None:\n        self.mean = mean",
      "line": "A method uses self to read the object's fields"
    },
    "lesson": {
      "lead": "A method uses self to read the object's fields. Hint the other parameters and the return, but do not put a type hint on self.",
      "steps": [
        "Define class Scaler with __init__(mean, spread) and scale(value) -> float.",
        "Add scale_all(values: list[float]) -> list[float].",
        "Create a scaler, print one result, a list result and hint checks."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\nclass Scaler:\n    def __init__(self, mean: float, spread: float) -> None:\n        self.mean = mean\n        self.spread = spread\n    def scale(self, value: float) -> float:\n        return (value - self.mean) / self.spread\n    def scale_all(self, values: list[float]) -> list[float]:\n        return [self.scale(v) for v in values]\ns = Scaler(2.0, 2.0)\nprint(\"one:\", s.scale(4.0))\nprint(\"many:\", s.scale_all([2.0, 4.0, 6.0]))\nprint(\"self hint:\", get_type_hints(Scaler.scale)[\"value\"] == float)\nprint(\"return hint:\", get_type_hints(Scaler.scale_all)[\"return\"] == list[float])\nprint(\"np:\", ((np.array([2.0, 4.0, 6.0]) - 2.0) / 2.0).tolist())\nplt.close(\"all\")",
      "tip": "self is the object itself, so it needs no hint. The value and values parameters have hints, and so do the returns.",
      "output": "one: 1.0\nmany: [0.0, 1.0, 2.0]\nself hint: True\nreturn hint: True\nnp: [0.0, 1.0, 2.0]"
    },
    "task": "Define class {{fn:Counter}} with an {{fn:__init__}} method taking {{v:card}} hinted as {{v:int}} and returning None. Store {{v:card}} in {{v:self.value}}. Add a method {{fn:add}} that takes {{v:amount}} hinted as {{v:int}} and returns an {{v:int}}. It adds {{v:amount}} to {{v:self.value}} and returns the new value. Create {{v:page}} with {{n:2}}, print {{fn:add}} with {{n:3}}, then print {{fn:add}} with {{n:4}}.\nThe output is:\n{{out:5\n9}}",
    "expected": "5\n9",
    "hint": "Do not hint self. Write def add(self, amount: int) -> int: and update self.value before returning it.",
    "require": {
      "re": /class\s+Counter\s*:[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*card\s*:\s*int\s*\)\s*->\s*None[\s\S]*self\.value\s*=\s*card[\s\S]*def\s+add\s*\(\s*self\s*,\s*amount\s*:\s*int\s*\)\s*->\s*int[\s\S]*page\s*=\s*Counter\s*\(\s*2\s*\)[\s\S]*page\.add\s*\(\s*3\s*\)[\s\S]*page\.add\s*\(\s*4\s*\)/,
      "message": "Define Counter with typed __init__ and add methods using self, then print two adds."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "a shaped dict",
    "ref": {
      "title": "TypedDict",
      "text": "A TypedDict names the keys a dict should have and the type of each value. It is still a plain dict at run time, so square brackets read and write it as usual.",
      "code": "class Row(TypedDict):\n    x: float\n    y: float",
      "line": "A TypedDict names the keys a dict should have and the type of each value"
    },
    "lesson": {
      "lead": "A TypedDict names the keys a dict should have and the type of each value. It is still a plain dict at run time, so square brackets read and write it as usual.",
      "steps": [
        "Import TypedDict and get_type_hints.",
        "Define class Row(TypedDict) with x: float and y: float.",
        "Make one row, print its keys, field hints, a frame and a NumPy view."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass Row(TypedDict):\n    x: float\n    y: float\nrow: Row = {\"x\": 1.5, \"y\": 2.0}\nprint(\"row:\", row)\nprint(\"keys:\", list(row.keys()))\nprint(\"fields:\", get_type_hints(Row))\nprint(\"mean:\", (row[\"x\"] + row[\"y\"]) / 2)\nprint(\"frame:\", pd.DataFrame([row]).to_dict(\"records\"))\nprint(\"numpy:\", np.array([row[\"x\"], row[\"y\"]]).tolist())\nplt.close(\"all\")",
      "tip": "Row looks like a data shape. At run time it is a normal dict with two float values, and get_type_hints lists both expected keys.",
      "output": "row: {'x': 1.5, 'y': 2.0}\nkeys: ['x', 'y']\nfields: {'x': <class 'float'>, 'y': <class 'float'>}\nmean: 1.75\nframe: [{'x': 1.5, 'y': 2.0}]\nnumpy: [1.5, 2.0]"
    },
    "task": "Import {{v:TypedDict}} from {{v:typing}}. Define class {{fn:Point}} as a {{v:TypedDict}} with {{v:x}} hinted as {{v:int}} and {{v:y}} hinted as {{v:int}}. Make {{v:p}} with type {{v:Point}} and values {{n:3}} and {{n:4}}. Print the sum of its two values, then print the list of its keys.\nThe output is:\n{{out:7\n['x', 'y']}}",
    "expected": "7\n['x', 'y']",
    "hint": "Write class Point(TypedDict): with x: int and y: int. Make p: Point = {\"x\": 3, \"y\": 4}. Print p[\"x\"] + p[\"y\"] and list(p.keys()).",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*TypedDict[\s\S]*class\s+Point\s*\(\s*TypedDict\s*\)\s*:[\s\S]*x\s*:\s*int[\s\S]*y\s*:\s*int[\s\S]*p\s*:\s*Point\s*=\s*\{[\s\S]*p\[["']x["']\]\s*\+\s*p\[["']y["']\]/,
      "message": "Define a Point TypedDict, make one point and print its coordinate sum and keys."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "TypedDict shape",
    "intro": "Define a Score TypedDict with sheet: str and points: float. Pick your own sheets and points.",
    "task": "Import {{fn:get_type_hints}} and {{v:TypedDict}} from {{v:typing}}. Define class {{fn:Score}} as a {{v:TypedDict}} with {{v:sheet}} hinted as {{v:str}} and {{v:points}} hinted as {{v:float}}. Define {{fn:total_points}} taking {{v:rows}} as a {{v:list}} of {{v:Score}} and returning a {{v:float}} with the sum of all points. Pick your own two or more sheets, each with its own name and points. Print the total points of your rows, then whether get_type_hints of Score has sheet as str and points as float.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Score\s*\(\s*TypedDict\s*\))(?=[\s\S]*\bsheet\s*:\s*str)(?=[\s\S]*\bpoints\s*:\s*float)(?=[\s\S]*def\s+total_points\s*\(\s*rows\s*:\s*list\[Score\]\s*\)\s*->\s*float)(?=[\s\S]*get_type_hints\s*\(\s*Score\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Define Score as a TypedDict with sheet: str and points: float, add typed total_points, then print the total and hint check."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "Literal choices",
    "ref": {
      "title": "Literal choices",
      "text": "Sometimes a string may only be one of a few words. Literal lists those exact allowed values.",
      "code": "def weight(kind: Literal[\"none\", \"balanced\", \"double\"]) -> float:\n    if kind == \"none\":\n        return 1.0",
      "line": "Sometimes a string may only be one of a few words"
    },
    "lesson": {
      "lead": "Sometimes a string may only be one of a few words. Literal lists those exact allowed values. It helps an editor warn about a typo, but Python still runs a wrong string.",
      "steps": [
        "Import Literal and get_type_hints.",
        "Write weight(kind: Literal[\"none\", \"balanced\", \"double\"]) -> float.",
        "Call it with all three words and print the hint check."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import Literal, get_type_hints\ndef weight(kind: Literal[\"none\", \"balanced\", \"double\"]) -> float:\n    if kind == \"none\":\n        return 1.0\n    if kind == \"balanced\":\n        return 2.0\n    return 4.0\nprint(\"none:\", weight(\"none\"))\nprint(\"balanced:\", weight(\"balanced\"))\nprint(\"double:\", weight(\"double\"))\nprint(\"literal hint:\", get_type_hints(weight)[\"kind\"] == Literal[\"none\", \"balanced\", \"double\"])\nprint(\"numpy:\", np.array([weight(my_template) for my_template in [\"none\", \"balanced\", \"double\"]]).tolist())\nplt.close(\"all\")",
      "tip": "Literal lists allowed string values, not types. The three words are the complete set for this helper.",
      "output": "none: 1.0\nbalanced: 2.0\ndouble: 4.0\nliteral hint: True\nnumpy: [1.0, 2.0, 4.0]"
    },
    "task": "Import {{v:Literal}} and {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:discount}} with {{v:plan}} hinted as a {{v:Literal}} of {{s:\"free\"}}, {{s:\"plus\"}} and {{s:\"pro\"}}, returning an {{v:int}}. Return {{n:0}} for {{s:\"free\"}}, {{n:10}} for {{s:\"plus\"}} and {{n:20}} otherwise. Print {{fn:discount}} of {{s:\"free\"}}, then of {{s:\"pro\"}}, then whether the {{v:plan}} hint matches the {{v:Literal}} of those three words.\nThe output is:\n{{out:0\n20\ntrue}}",
    "expected": "0\n20\ntrue",
    "hint": "Write plan: Literal[\"free\", \"plus\", \"pro\"]. Use if, elif and else to return the discount. Compare get_type_hints(discount)[\"plan\"] == Literal[\"free\", \"plus\", \"pro\"].",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*Literal[^\n]*get_type_hints[\s\S]*def\s+discount\s*\(\s*plan\s*:\s*Literal\[[^\]]*\]\s*\)\s*->\s*int[\s\S]*get_type_hints\s*\(\s*discount\s*\)/,
      "message": "Define discount with a Literal plan hint, return the three discounts and check the hint."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "hints do not run",
    "ref": {
      "title": "hints do not run",
      "text": "A type hint is not a runtime check. Python stores it and runs the body with whatever value you pass.",
      "code": "def double(value: int) -> int:\n    return value * 2\nresult = double(\"ab\")",
      "line": "A type hint is not a runtime check"
    },
    "lesson": {
      "lead": "A type hint is not a runtime check. Python stores it and runs the body with whatever value you pass. A function hinted for int still runs with text if the body allows it.",
      "steps": [
        "Write double(value: int) -> int.",
        "Call it with the text \"ab\".",
        "Print the result, its type, the intact hints and a check that no error was raised."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef double(value: int) -> int:\n    return value * 2\nresult = double(\"ab\")\nprint(\"wrong input:\", result)\nprint(\"result type:\", type(result).__name__)\nprint(\"hint still says int:\", get_type_hints(double)[\"value\"] == int, get_type_hints(double)[\"return\"] == int)\nprint(\"no error raised:\", True)\nprint(\"pandas rows:\", len(pd.DataFrame({\"value\": [2, 3]})))\nprint(\"numpy square:\", (np.array([2, 3]) ** 2).tolist())\nplt.close(\"all\")",
      "tip": "The call double(\"ab\") runs and returns \"abab\". Python never compares \"ab\" with the int hint; checking is a separate job.",
      "output": "wrong input: abab\nresult type: str\nhint still says int: True True\nno error raised: True\npandas rows: 2\nnumpy square: [4, 9]"
    },
    "task": "Import {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:repeat}} with {{v:slip}} hinted as {{v:int}} and a return hint of {{v:int}}, returning {{v:slip}} joined to itself with plus. Call {{fn:repeat}} with {{s:\"ha\"}} and print the result, the type name of the result, and whether the {{v:slip}} hint is still {{v:int}}.\nThe output is:\n{{out:haha\nstr\ntrue}}",
    "expected": "haha\nstr\ntrue",
    "hint": "The body is slip + slip. Passing \"ha\" gives \"haha\" with no error. Print the type name with type(result).__name__ and check get_type_hints(repeat)[\"value\"] == int.",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*get_type_hints[\s\S]*def\s+repeat\s*\(\s*slip\s*:\s*int\s*\)\s*->\s*int[\s\S]*return\s+slip\s*\+\s*slip[\s\S]*repeat\s*\(\s*["']ha["']\s*\)[\s\S]*get_type_hints\s*\(\s*repeat\s*\)/,
      "message": "Define repeat with int hints, call it with text and print the result, its type and the unchanged hint."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "check a wrong value",
    "ref": {
      "title": "manual check",
      "text": "When a hint cannot catch a wrong value, write a small manual check with isinstance. Print the check so a bad result is visible before it flows into the next step.",
      "code": "def double(value: int) -> int:\n    return value * 2\ndef check_int(value, label: str) -> None:",
      "line": "When a hint cannot catch a wrong value, write a small manual check with isinstance"
    },
    "lesson": {
      "lead": "When a hint cannot catch a wrong value, write a small manual check with isinstance. Print the check so a bad result is visible before it flows into the next step.",
      "steps": [
        "Write double(value: int) -> int and a helper check_int(value, label).",
        "Call double with \"ab\" and check the result.",
        "Show one good value beside the bad one in a frame."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef double(value: int) -> int:\n    return value * 2\ndef check_int(value, label: str) -> None:\n    print(label, isinstance(value, int))\nresult = double(\"ab\")\ncheck_int(result, \"result is int:\")\ncheck_int(16, \"16 is int:\")\nprint(\"manual check failed:\", not isinstance(result, int))\nmy_style = pd.DataFrame({\"value\": [\"ab\", 16], \"is_int\": [isinstance(\"ab\", int), isinstance(16, int)]})\nprint(my_style.to_string(index=False))\nprint(\"numpy check:\", int(np.array([16]).sum()))\nplt.close(\"all\")",
      "tip": "isinstance(result, int) is False for \"abab\" and True for 16. That one line catches the mismatch the hint allowed through.",
      "output": "result is int: False\n16 is int: True\nmanual check failed: True\nvalue  is_int\n   ab   False\n   16    True\nnumpy check: 16"
    },
    "task": "Define {{fn:twice}} with {{v:form}} hinted as {{v:int}} and a return hint of {{v:int}}, returning {{v:form}} plus itself. Define {{fn:is_number}} taking {{v:form}} and returning a {{v:bool}} that is True only when {{fn:isinstance}} says {{v:form}} is an {{v:int}}. Set {{v:blank}} to {{fn:twice}} with {{s:\"xy\"}}. Print {{s:\"int:\"}} with {{fn:is_number}} of {{v:blank}}, then with {{fn:is_number}} of {{n:12}}.\nThe output is:\n{{out:int: false\nint: true}}",
    "expected": "int: false\nint: true",
    "hint": "The hint does not stop text from being joined. Make is_number return isinstance(form, int), then print the two checks.",
    "require": {
      "re": /def\s+twice\s*\(\s*form\s*:\s*int\s*\)\s*->\s*int[\s\S]*return\s+form\s*\+\s*form[\s\S]*def\s+is_number\s*\([\s\S]*isinstance\s*\(\s*form\s*,\s*int\s*\)[\s\S]*blank\s*=\s*twice\s*\(\s*["']xy["']\s*\)[\s\S]*print\s*\(\s*["']int:["']\s*,\s*is_number\s*\(\s*blank\s*\)\s*\)/,
      "message": "Define twice with int hints and an isinstance helper, call twice with text and print both checks."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "nested hints",
    "ref": {
      "title": "nested hints",
      "text": "Hints can nest inside one another. A list of dicts with float values is list[dict[str, float]], and a dict of lists of floats is dict[str, list[float]].",
      "code": "def group_scores(rows: list[dict[str, float]]) -> dict[str, list[float]]:\n    groups = {}\n    for row in rows:",
      "line": "Hints can nest inside one another"
    },
    "lesson": {
      "lead": "Hints can nest inside one another. A list of dicts with float values is list[dict[str, float]], and a dict of lists of floats is dict[str, list[float]].",
      "steps": [
        "Write group_scores(rows: list[dict[str, float]]) -> dict[str, list[float]].",
        "Put each score under high or low.",
        "Print the groups, a count, the return hint check, the frame shape and a NumPy list."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef group_scores(rows: list[dict[str, float]]) -> dict[str, list[float]]:\n    groups = {}\n    for my_pattern in rows:\n        my_design = \"high\" if my_pattern[\"score\"] >= 0.5 else \"low\"\n        groups.setdefault(my_design, []).append(my_pattern[\"score\"])\n    return groups\nrows = [{\"score\": 0.2}, {\"score\": 0.8}, {\"score\": 0.6}]\nprint(\"groups:\", group_scores(rows))\nprint(\"high count:\", len(group_scores(rows)[\"high\"]))\nprint(\"return hint:\", get_type_hints(group_scores)[\"return\"] == dict[str, list[float]])\nprint(\"rows frame:\", pd.DataFrame(rows).shape)\nprint(\"numpy:\", np.array([my_plan[\"score\"] for my_plan in rows]).tolist())\nplt.close(\"all\")",
      "tip": "Read nested hints from the inside out. Each outer type says how many containers to expect, and the inner type says what each item holds.",
      "output": "groups: {'low': [0.2], 'high': [0.8, 0.6]}\nhigh count: 2\nreturn hint: True\nrows frame: (3, 1)\nnumpy: [0.2, 0.8, 0.6]"
    },
    "task": "Import {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:flatten}} taking {{v:template}} hinted as a {{v:dict}} from {{v:str}} to a {{v:list}} of {{v:int}} and returning a {{v:list}} of {{v:int}}. It joins all the lists in order. Set {{v:layout}} to a dict with {{s:\"a\"}} holding {{n:1}} and {{n:2}}, and {{s:\"b\"}} holding {{n:3}}. Print {{fn:flatten}} of {{v:layout}}, then whether the {{v:template}} hint matches the nested type.\nThe output is:\n{{out:[1, 2, 3]\ntrue}}",
    "expected": "[1, 2, 3]\ntrue",
    "hint": "Use dict[str, list[int]] and list[int]. Loop over template.values() and extend a result list. Check get_type_hints(flatten)[\"groups\"] == dict[str, list[int]].",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*get_type_hints[\s\S]*def\s+flatten\s*\(\s*template\s*:\s*dict\[str,\s*list\[int\]\]\s*\)\s*->\s*list\[int\][\s\S]*get_type_hints\s*\(\s*flatten\s*\)/,
      "message": "Define flatten with a nested dict[str, list[int]] hint, call it and check the hint."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "defaults and hints",
    "ref": {
      "title": "defaults with hints",
      "text": "A parameter can have both a hint and a default value. Write value: float, then an equals sign, then 2.",
      "code": "def power(value: float, exponent: int = 2) -> float:\n    return value ** exponent\nprint(\"square:\", power(3.0))",
      "line": "A parameter can have both a hint and a default value"
    },
    "lesson": {
      "lead": "A parameter can have both a hint and a default value. Write value: float, then an equals sign, then 2. The hint comes before the default and stays clear.",
      "steps": [
        "Write power(value: float, exponent: int = 2) -> float.",
        "Call it with the default and with a second argument.",
        "Print the results, the hints dict, the defaults tuple and a frame."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef power(value: float, exponent: int = 2) -> float:\n    return value ** exponent\nprint(\"square:\", power(3.0))\nprint(\"cube:\", power(2.0, 3))\nprint(\"hints:\", get_type_hints(power))\nprint(\"defaults:\", power.__defaults__)\nmy_sketch = pd.DataFrame({\"value\": [3.0, 2.0], \"result\": [power(3.0), power(2.0, 3)]})\nprint(my_sketch.to_string(index=False))\nprint(\"numpy:\", np.array([power(3.0), power(2.0, 3)]).tolist())\nplt.close(\"all\")",
      "tip": "The default 2 is used when the second argument is left out. __defaults__ shows (2,) and get_type_hints shows exponent as int.",
      "output": "square: 9.0\ncube: 8.0\nhints: {'value': <class 'float'>, 'exponent': <class 'int'>, 'return': <class 'float'>}\ndefaults: (2,)\n value  result\n   3.0     9.0\n   2.0     8.0\nnumpy: [9.0, 8.0]"
    },
    "task": "Define {{fn:repeat_text}} with {{v:style}} hinted as {{v:str}}, {{v:times}} hinted as {{v:int}} with a default of {{n:2}}, and a return hint of {{v:str}}. Return {{v:style}} repeated {{v:times}} times. Print {{fn:repeat_text}} with {{s:\"go\"}}, then with {{s:\"go\"}} and {{n:3}}, then print its default values.\nThe output is:\n{{out:gogo\ngogogo\n(2,)}}",
    "expected": "gogo\ngogogo\n(2,)",
    "hint": "Write style: str, times: int = 2. The hint comes before the equals sign. Print repeat_text.__defaults__ to see the default tuple.",
    "require": {
      "re": /def\s+repeat_text\s*\(\s*style\s*:\s*str\s*,\s*times\s*:\s*int\s*=\s*2\s*\)\s*->\s*str[\s\S]*print\s*\(\s*repeat_text\s*\(\s*["']go["']\s*\)\s*\)[\s\S]*repeat_text\s*\(\s*["']go["']\s*,\s*3\s*\)[\s\S]*__defaults__/,
      "message": "Define repeat_text with a hinted default parameter, call it with and without the default and print __defaults__."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "manual check",
    "intro": "Write typed safe_add and a manual isinstance check in checked. Pick your own numbers and texts.",
    "task": "Define {{fn:safe_add}} with {{v:a}} and {{v:pattern}} hinted as {{v:int}} and a return hint of {{v:int}}, returning their sum. Define {{fn:checked}} taking {{v:design}} and returning {{v:str}}: return {{s:\"number\"}} when {{fn:isinstance}} says {{v:design}} is an {{v:int}}, otherwise return {{s:\"not number\"}}. Pick your own two whole numbers and your own two short texts. Print safe_add with your numbers, safe_add with your texts, checked with your first number, and checked with your first text.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+safe_add\s*\(\s*a\s*:\s*int\s*,\s*pattern\s*:\s*int\s*\)\s*->\s*int)(?=[\s\S]*def\s+checked\s*\([^)]*\))(?=[\s\S]*isinstance\s*\([^)]*int\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Define hinted safe_add and checked with an isinstance check, then print the four results."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "hints in a pipeline",
    "ref": {
      "title": "pipeline hints",
      "text": "A small pipeline chains functions. Hints on each step show what goes in and what comes out, so the output of one step clearly fits the next.",
      "code": "def clean(rows: list[dict[str, float]]) -> list[dict[str, float]]:\n    return [r for r in rows if r[\"value\"] >= 0]\ndef total(rows: list[dict[str, float]]) -> float:",
      "line": "A small pipeline chains functions"
    },
    "lesson": {
      "lead": "A small pipeline chains functions. Hints on each step show what goes in and what comes out, so the output of one step clearly fits the next.",
      "steps": [
        "Write clean(rows: list[dict[str, float]]) -> list[dict[str, float]] keeping values >= 0.",
        "Write total(rows: list[dict[str, float]]) -> float.",
        "Run clean then total, print counts, the total, hint checks, the frame and the NumPy mean."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef clean(rows: list[dict[str, float]]) -> list[dict[str, float]]:\n    return [main_badge for main_badge in rows if main_badge[\"value\"] >= 0]\ndef total(rows: list[dict[str, float]]) -> float:\n    return sum(main_badge[\"value\"] for main_badge in rows)\nmain_ticket = [{\"value\": -1.0}, {\"value\": 2.0}, {\"value\": 3.0}]\nkept = clean(main_ticket)\nprint(\"raw:\", len(main_ticket), \"kept:\", len(kept))\nprint(\"total:\", total(kept))\nprint(\"clean hint:\", get_type_hints(clean)[\"return\"] == list[dict[str, float]])\nprint(\"total hint:\", get_type_hints(total)[\"return\"] == float)\nprint(\"frame:\", pd.DataFrame(kept).to_string(index=False))\nprint(\"numpy mean:\", round(float(np.array([main_badge[\"value\"] for main_badge in kept]).mean()), 2))\nplt.close(\"all\")",
      "tip": "clean returns a list of dicts and total accepts the same shape. The matching hints make the hand-off between steps easy to read.",
      "output": "raw: 3 kept: 2\ntotal: 5.0\nclean hint: True\ntotal hint: True\nframe:  value\n   2.0\n   3.0\nnumpy mean: 2.5"
    },
    "task": "Import {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:step_one}} with {{v:plan}} hinted as {{v:int}} and returning {{v:int}} as {{v:plan}} times {{n:2}}. Define {{fn:step_two}} with {{v:plan}} hinted as {{v:int}} and returning {{v:int}} as {{v:plan}} plus {{n:1}}. Pass the result of {{fn:step_one}} with {{n:4}} into {{fn:step_two}} and print the final plan, then print whether the return hint of {{fn:step_one}} is {{v:int}}.\nThe output is:\n{{out:9\ntrue}}",
    "expected": "9\ntrue",
    "hint": "Each function has the same input and output type, int. Write step_two(step_one(4)). Check get_type_hints(step_one)[\"return\"] == int.",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*get_type_hints[\s\S]*def\s+step_one\s*\(\s*plan\s*:\s*int\s*\)\s*->\s*int[\s\S]*def\s+step_two\s*\(\s*plan\s*:\s*int\s*\)\s*->\s*int[\s\S]*step_two\s*\(\s*step_one\s*\(\s*4\s*\)\s*\)/,
      "message": "Define typed step_one and step_two, chain the calls and print the result and hint check."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "DataFrame columns",
    "ref": {
      "title": "DataFrame columns",
      "text": "DataFrame. Use a TypedDict to name the columns you expect.",
      "code": "class Row(TypedDict):\n    x: float\n    y: float",
      "line": "DataFrame"
    },
    "lesson": {
      "lead": "A Pandas DataFrame can be a parameter or a return type hint directly: frame: pd.DataFrame -> pd.DataFrame. Use a TypedDict to name the columns you expect.",
      "steps": [
        "Define class Row(TypedDict) with x: float and y: float.",
        "Write make_frame() -> pd.DataFrame and columns(frame: pd.DataFrame) -> list[str].",
        "Compare the columns with the row shape and print the hints and frame."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass Row(TypedDict):\n    x: float\n    y: float\ndef make_frame() -> pd.DataFrame:\n    return pd.DataFrame({\"x\": [1.0, 2.0], \"y\": [3.0, 4.0]})\ndef columns(frame: pd.DataFrame) -> list[str]:\n    return list(frame.columns)\nmain_stub = make_frame()\nprint(\"columns:\", columns(main_stub))\nprint(\"matches shape:\", columns(main_stub) == list(Row.__annotations__.keys()))\nprint(\"df hint:\", get_type_hints(make_frame)[\"return\"] == pd.DataFrame)\nprint(\"col hint:\", get_type_hints(columns)[\"return\"] == list[str])\nprint(main_stub.to_string(index=False))\nprint(\"numpy sum:\", int(main_stub.to_numpy().sum()))\nplt.close(\"all\")",
      "tip": "The DataFrame hint names the container type. The Row TypedDict records the two column names, and both checks pass.",
      "output": "columns: ['x', 'y']\nmatches shape: True\ndf hint: True\ncol hint: True\n  x   y\n1.0 3.0\n2.0 4.0\nnumpy sum: 10"
    },
    "task": "Import {{v:TypedDict}} from {{v:typing}} and {{v:pandas}} as {{v:pd}}. Define class {{fn:Row}} as a {{v:TypedDict}} with {{v:city}} hinted as {{v:str}} and {{v:sales}} hinted as {{v:int}}. Define {{fn:make_frame}} taking {{v:rows}} as a {{v:list}} of {{v:Row}} and returning a {{v:pd.DataFrame}}. Define {{fn:columns}} taking {{v:frame}} as a {{v:pd.DataFrame}} and returning a {{v:list}} of {{v:str}}. Make two rows, {{s:\"Bristol\"}} with {{n:4}} and {{s:\"Ely\"}} with {{n:6}}, build the frame and print {{fn:columns}} of it, then the sum of the sales column.\nThe output is:\n{{out:['city', 'sales']\n10}}",
    "expected": "['city', 'sales']\n10",
    "hint": "A DataFrame hint is just pd.DataFrame. Return pd.DataFrame(rows) and list(frame.columns). Sum with frame[\"sales\"].sum().",
    "require": {
      "re": /class\s+Row\s*\(\s*TypedDict\s*\)[\s\S]*def\s+make_frame\s*\(\s*rows\s*:\s*list\[Row\]\s*\)\s*->\s*pd\.DataFrame[\s\S]*def\s+columns\s*\(\s*frame\s*:\s*pd\.DataFrame\s*\)\s*->\s*list\[str\][\s\S]*print\s*\(\s*columns\s*\(/,
      "message": "Define Row, make_frame returning pd.DataFrame and columns taking pd.DataFrame, then print the columns and sales sum."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "a type alias",
    "ref": {
      "title": "type alias",
      "text": "A type alias gives a short name to a long hint. Write Features = dict[str, float] and then use Features wherever that dict shape appears.",
      "code": "Feature = dict[str, float]\nRows = list[Feature]\ndef first_feature(rows: Rows) -> Feature:",
      "line": "A type alias gives a short name to a long hint"
    },
    "lesson": {
      "lead": "A type alias gives a short name to a long hint. Write Features = dict[str, float] and then use Features wherever that dict shape appears.",
      "steps": [
        "Set Feature = dict[str, float] and Rows = list[Feature].",
        "Write first_feature(rows: Rows) -> Feature and mean_feature(rows: Rows) -> float.",
        "Print the results, alias checks, frame and NumPy mean."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\nFeature = dict[str, float]\nRows = list[Feature]\ndef first_feature(rows: Rows) -> Feature:\n    return rows[0]\ndef mean_feature(rows: Rows) -> float:\n    return sum(main_invoice[\"x\"] for main_invoice in rows) / len(rows)\nrows: Rows = [{\"x\": 1.0}, {\"x\": 3.0}]\nprint(\"first:\", first_feature(rows))\nprint(\"mean:\", mean_feature(rows))\nprint(\"alias is dict:\", Feature == dict[str, float])\nprint(\"rows hint:\", get_type_hints(mean_feature)[\"rows\"] == Rows)\nprint(\"frame:\", pd.DataFrame(rows).to_string(index=False))\nprint(\"numpy:\", float(np.mean([main_invoice[\"x\"] for main_invoice in rows])))\nplt.close(\"all\")",
      "tip": "The alias is just another name for the same type. get_type_hints expands it, so the check compares equal to Rows.",
      "output": "first: {'x': 1.0}\nmean: 2.0\nalias is dict: True\nrows hint: True\nframe:   x\n1.0\n3.0\nnumpy: 2.0"
    },
    "task": "Import {{fn:get_type_hints}} from {{v:typing}}. Make a type alias {{v:Features}} for a {{v:dict}} from {{v:str}} to {{v:float}}. Define {{fn:best}} taking {{v:features}} hinted as {{v:Features}} and returning a {{v:str}}: the key with the largest value. Print {{fn:best}} of a dict with {{s:\"a\"}} at {{n:0.2}} and {{s:\"b\"}} at {{n:0.9}}, then print whether the {{v:features}} hint equals {{v:Features}}.\nThe output is:\n{{out:b\ntrue}}",
    "expected": "b\ntrue",
    "hint": "Write Features = dict[str, float], then def best(features: Features) -> str. Use max(features, key=features.get).",
    "require": {
      "re": /Features\s*=\s*dict\[str,\s*float\][\s\S]*def\s+best\s*\(\s*features\s*:\s*Features\s*\)\s*->\s*str[\s\S]*get_type_hints\s*\(\s*best\s*\)/,
      "message": "Create the Features alias, define best with that alias and print the result and alias check."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "NumPy array hints",
    "ref": {
      "title": "NumPy array hints",
      "text": "ndarray in a hint. The hint says the value is an array; it does not name the shape or the dtype.",
      "code": "def make_array(values: list[float]) -> np.ndarray:\n    return np.array(values, dtype=float)\ndef normalize(values: np.ndarray) -> np.ndarray:",
      "line": "Ndarray in a hint"
    },
    "lesson": {
      "lead": "A NumPy array can be named with np.ndarray in a hint. The hint says the value is an array; it does not name the shape or the dtype.",
      "steps": [
        "Write make_array(values: list[float]) -> np.ndarray.",
        "Write normalize(values: np.ndarray) -> np.ndarray.",
        "Print the array values, rounded normalized values, hint checks and frame shape."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef make_array(values: list[float]) -> np.ndarray:\n    return np.array(values, dtype=float)\ndef normalize(values: np.ndarray) -> np.ndarray:\n    return (values - values.mean()) / values.std()\nmain_register = make_array([2.0, 4.0, 6.0])\nnorm = normalize(main_register)\nprint(\"array:\", main_register.tolist(), \"shape:\", main_register.shape)\nprint(\"norm:\", [round(float(v), 2) for v in norm])\nprint(\"array hint:\", get_type_hints(make_array)[\"return\"] is np.ndarray)\nprint(\"norm hint:\", get_type_hints(normalize)[\"values\"] is np.ndarray)\nprint(\"frame shape:\", pd.DataFrame(main_register, columns=[\"x\"]).shape)\nplt.close(\"all\")",
      "tip": "np.ndarray is the type of both arrays. The shape and the dtype are facts about the value, so print them when they matter.",
      "output": "array: [2.0, 4.0, 6.0] shape: (3,)\nnorm: [-1.22, 0.0, 1.22]\narray hint: True\nnorm hint: True\nframe shape: (3, 1)"
    },
    "task": "Import {{v:numpy}} as {{v:np}} and {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:clip_zero}} with {{v:outline}} hinted as {{v:np.ndarray}} and a return hint of {{v:np.ndarray}}. It returns a new array where negative outline become {{n:0}}. Call it on an array with {{n:-2}}, {{n:3}}, {{n:-1}} and {{n:4}}, print the result as a list, then print whether the {{v:outline}} hint is {{v:np.ndarray}}.\nThe output is:\n{{out:[0, 3, 0, 4]\ntrue}}",
    "expected": "[0, 3, 0, 4]\ntrue",
    "hint": "Use np.maximum(outline, 0) inside clip_zero. Call with np.array([-2, 3, -1, 4]).tolist(). Check get_type_hints(clip_zero)[\"values\"] is np.ndarray.",
    "require": {
      "re": /def\s+clip_zero\s*\(\s*outline\s*:\s*np\.ndarray\s*\)\s*->\s*np\.ndarray[\s\S]*np\.maximum\s*\([\s\S]*get_type_hints\s*\(\s*clip_zero\s*\)/,
      "message": "Define clip_zero with np.ndarray hints, call it on an array and check the hint."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "tuple return hints",
    "ref": {
      "title": "tuple of arrays",
      "text": "A function can return two values as a tuple. Write the hint as tuple[list[str], list[float]] or tuple[np.ndarray, np.ndarray] to name both parts and their order.",
      "code": "def split_rows(rows: list[tuple[str, float]]) -> tuple[list[str], list[float]]:\n    names = [main_page[0] for main_page in rows]\n    values = [main_page[1] for main_page in rows]",
      "line": "A function can return two values as a tuple"
    },
    "lesson": {
      "lead": "A function can return two values as a tuple. Write the hint as tuple[list[str], list[float]] or tuple[np.ndarray, np.ndarray] to name both parts and their order.",
      "steps": [
        "Write split_rows(rows: list[tuple[str, float]]) -> tuple[list[str], list[float]].",
        "Give it two named rows and unpack the result.",
        "Print names, values, the hint check, the frame and the NumPy sum."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef split_rows(rows: list[tuple[str, float]]) -> tuple[list[str], list[float]]:\n    names = [main_notice[0] for main_notice in rows]\n    values = [main_notice[1] for main_notice in rows]\n    return names, values\nmain_memo = [(\"a\", 1.5), (\"b\", 2.5)]\nnames, values = split_rows(main_memo)\nprint(\"names:\", names)\nprint(\"values:\", values)\nprint(\"hint:\", get_type_hints(split_rows)[\"return\"] == tuple[list[str], list[float]])\nprint(\"frame:\", pd.DataFrame({\"name\": names, \"value\": values}).to_string(index=False))\nprint(\"numpy sum:\", sum(values))\nplt.close(\"all\")",
      "tip": "The return tuple has the names first and the values second. Unpacking puts each list into its own variable with a clear name.",
      "output": "names: ['a', 'b']\nvalues: [1.5, 2.5]\nhint: True\nframe: name  value\n   a    1.5\n   b    2.5\nnumpy sum: 4.0"
    },
    "task": "Import {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:split_even}} taking {{v:values}} as a {{v:list}} of {{v:int}} and returning a {{v:tuple}} of two {{v:list}} values of {{v:int}}: first the even numbers, then the odd numbers. Unpack the result for {{n:1}}, {{n:2}}, {{n:3}} and {{n:4}} into {{v:evens}} and {{v:odds}}. Print {{v:evens}}, print {{v:odds}}, then print whether the return hint matches the tuple hint.\nThe output is:\n{{out:[2, 4]\n[1, 3]\ntrue}}",
    "expected": "[2, 4]\n[1, 3]\ntrue",
    "hint": "Write -> tuple[list[int], list[int]] and return two list comprehensions. Check get_type_hints(split_even)[\"return\"] == tuple[list[int], list[int]].",
    "require": {
      "re": /def\s+split_even\s*\(\s*values\s*:\s*list\[int\]\s*\)\s*->\s*tuple\[list\[int\],\s*list\[int\]\][\s\S]*get_type_hints\s*\(\s*split_even\s*\)/,
      "message": "Define split_even returning a tuple of two int lists, unpack a call and print both lists and hint check."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "basket with a callable rule",
    "intro": "Mix a Basket TypedDict, a Callable hint and hint checks. Pick your own owner, total and two rules.",
    "task": "Import {{v:TypedDict}}, {{v:Callable}} and {{fn:get_type_hints}} from {{v:typing}}. Define class {{fn:Basket}} as a {{v:TypedDict}} with owner: str and total: float. Define two hinted rules that take a {{v:float}} and return a {{v:float}} (for example, halve it and add a fee), and {{fn:apply}} taking a basket, a rule hinted as {{fn:Callable}}[[float], float] and returning a float with rule(basket[\"total\"]). Pick your own owner name, your own total, and your own two rules. Print the result of each rule after a label, print the basket, then print whether the rule hint is Callable[[float], float] after {{s:\"rule hint ok:\"}} and whether the total hint is float after {{s:\"typed dict ok:\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Basket\s*\(\s*TypedDict\s*\))(?=[\s\S]*\bowner\s*:\s*str)(?=[\s\S]*\btotal\s*:\s*float)(?=[\s\S]*Callable\s*\[\s*\[\s*float\s*\]\s*,\s*float\s*\])(?=[\s\S]*def\s+apply\s*\()(?=[\s\S]*get_type_hints\s*\()/,
      "message": "Use a Basket TypedDict, a Callable hint for the rule and get_type_hints for the checks."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "hints as team docs",
    "ref": {
      "title": "hints as docs",
      "text": "A function signature with hints is short documentation. A teammate can read the inputs and the return type without reading the body, and a one-line docstring adds the plain reason.",
      "code": "def row_rate(rows: list[dict[str, float]]) -> float:\n    \"\"\"Return the share of correct rows.\"\"\"\n    return sum(main_form[\"correct\"] for main_form in rows) / len(rows)",
      "line": "A function signature with hints is short documentation"
    },
    "lesson": {
      "lead": "A function signature with hints is short documentation. A teammate can read the inputs and the return type without reading the body, and a one-line docstring adds the plain reason.",
      "steps": [
        "Write row_rate(rows: list[dict[str, float]]) -> float with a short docstring.",
        "Give it three rows with 1.0 or 0.0 correct values.",
        "Print the rate, docstring, hint names, frame and NumPy mean."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef row_rate(rows: list[dict[str, float]]) -> float:\n    \"\"\"Return the share of correct rows.\"\"\"\n    return sum(main_sheet[\"correct\"] for main_sheet in rows) / len(rows)\nrows = [{\"correct\": 1.0}, {\"correct\": 0.0}, {\"correct\": 1.0}]\nprint(\"rate:\", round(row_rate(rows), 2))\nprint(\"doc:\", row_rate.__doc__)\nprint(\"param names:\", list(get_type_hints(row_rate).keys()))\nprint(\"frame:\", pd.DataFrame(rows).to_string(index=False))\nprint(\"numpy:\", round(float(np.array([main_sheet[\"correct\"] for main_sheet in rows]).mean()), 2))\nplt.close(\"all\")",
      "tip": "The signature and the docstring answer two questions: what types go in and out, and what the number means.",
      "output": "rate: 0.67\ndoc: Return the share of correct rows.\nparam names: ['rows', 'return']\nframe:  correct\n     1.0\n     0.0\n     1.0\nnumpy: 0.67"
    },
    "task": "Write your own small typed function with a one-line docstring, call it, and print the result and the docstring with {{fn:print}}.",
    "expected": "",
    "hint": "Choose any short calculation. Put hints on the parameters and the return, and add a docstring line right under the def line.",
    "require": {
      "re": /def\s+\w+\s*\([^)]*:\s*[A-Za-z_][\s\S]*"""[\s\S]*return[\s\S]*print\s*\(/,
      "message": "Define a typed function with a docstring, call it and print the result and the docstring."
    },
    "open": true
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "gradual typing",
    "ref": {
      "title": "gradual typing",
      "text": "You do not need to hint a whole file at once. Start with one clear function, then add hints to the next function when you touch it.",
      "code": "def add_one(value: int) -> int:\n    return value + 1\ndef sum_plain(values):",
      "line": "You do not need to hint a whole file at once"
    },
    "lesson": {
      "lead": "You do not need to hint a whole file at once. Start with one clear function, then add hints to the next function when you touch it. Untyped and typed functions can live together.",
      "steps": [
        "Write a plain sum_plain(values) with no hints.",
        "Write a typed add_one(value: int) -> int beside it.",
        "Print both results, the typed and untyped hints checks and a NumPy check."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef add_one(value: int) -> int:\n    return value + 1\ndef sum_plain(values):\n    return sum(values)\nprint(\"typed:\", add_one(4))\nprint(\"untyped:\", sum_plain([1, 2, 3]))\nprint(\"typed hints:\", get_type_hints(add_one))\nprint(\"untyped hints:\", sum_plain.__annotations__)\nprint(\"frame:\", pd.DataFrame({\"value\": [add_one(4)]}).to_string(index=False))\nprint(\"numpy check:\", int(np.array([add_one(4)]).sum()))\nplt.close(\"all\")",
      "tip": "The typed function reports its hints and the plain one has an empty annotations dict. Both run the same way.",
      "output": "typed: 5\nuntyped: 6\ntyped hints: {'value': <class 'int'>, 'return': <class 'int'>}\nuntyped hints: {}\nframe:  value\n     5\nnumpy check: 5"
    },
    "task": "Define {{fn:add_plain}} with no hints taking {{v:a}} and {{v:sketch}} and returning their sum. Define {{fn:add_one}} with {{v:my_tag}} hinted as {{v:int}} and a return hint of {{v:int}}, returning {{v:my_tag}} plus {{n:1}}. Print {{fn:add_plain}} with {{n:2}} and {{n:3}}, then {{fn:add_one}} with {{n:4}}. Print whether {{fn:add_one}} has annotations, then whether {{fn:add_plain}} has annotations.\nThe output is:\n{{out:5\n5\ntrue\nfalse}}",
    "expected": "5\n5\ntrue\nfalse",
    "hint": "Add hints to one function only. bool(add_one.__annotations__) is True and bool(add_plain.__annotations__) is False.",
    "require": {
      "re": /def\s+add_plain\s*\(\s*a\s*,\s*sketch\s*\)[\s\S]*def\s+add_one\s*\(\s*my_tag\s*:\s*int\s*\)\s*->\s*int[\s\S]*__annotations__/,
      "message": "Define a plain function and a typed function side by side, print their results and annotation checks."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "read the annotations",
    "ref": {
      "title": "read annotations",
      "text": "You can read hints at run time. __annotations__ keeps the hints in order, get_type_hints resolves them and __defaults__ shows the fixed default values.",
      "code": "def make_name(first: str, last: str = \"Smith\") -> str:\n    return first + \" \" + last\nprint(\"call:\", make_name(\"Ada\"))",
      "line": "Read hints at run time"
    },
    "lesson": {
      "lead": "You can read hints at run time. __annotations__ keeps the hints in order, get_type_hints resolves them and __defaults__ shows the fixed default values.",
      "steps": [
        "Write make_name(first: str, last: str = \"Smith\") -> str.",
        "Call it with one and two arguments.",
        "Print the hints, their order, the return check, the defaults and a frame."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import get_type_hints\ndef make_name(first: str, last: str = \"Smith\") -> str:\n    return first + \" \" + last\nprint(\"call:\", make_name(\"Ada\"))\nprint(\"all hints:\", get_type_hints(make_name))\nprint(\"param order:\", list(make_name.__annotations__.keys()))\nprint(\"return is str:\", get_type_hints(make_name)[\"return\"] == str)\nprint(\"default:\", make_name.__defaults__)\nmain_template = pd.DataFrame({\"name\": [make_name(\"Ada\"), make_name(\"Ada\", \"Lovelace\")]})\nprint(main_template.to_string(index=False))\nprint(\"numpy check:\", np.array([len(make_name(\"Ada\"))]).tolist())\nplt.close(\"all\")",
      "tip": "The annotations dict lists first, last and return. The defaults tuple holds Smith, the value used when last is left out.",
      "output": "call: Ada Smith\nall hints: {'first': <class 'str'>, 'last': <class 'str'>, 'return': <class 'str'>}\nparam order: ['first', 'last', 'return']\nreturn is str: True\ndefault: ('Smith',)\n        name\n   Ada Smith\nAda Lovelace\nnumpy check: [9]"
    },
    "task": "Import {{fn:get_type_hints}} from {{v:typing}}. Define {{fn:greet}} with {{v:my_badge}} hinted as {{v:str}}, {{v:excited}} hinted as {{v:bool}} with a default of False, and a return hint of {{v:str}}. Return {{v:my_badge}} with an exclamation mark added only when {{v:excited}} is True. Print {{fn:greet}} with {{s:\"Ada\"}}, then with {{s:\"Ada\"}} and True. Print whether the {{v:excited}} hint is {{v:bool}}, then print the default values of {{fn:greet}}.\nThe output is:\n{{out:ada\nada!\ntrue\n(false,)}}",
    "expected": "ada\nada!\ntrue\n(false,)",
    "hint": "Write my_badge: str, excited: bool = False. Use my_badge + (\"!\" if excited else \"\"). Check get_type_hints(greet)[\"excited\"] == bool and greet.__defaults__.",
    "require": {
      "re": /def\s+greet\s*\(\s*my_badge\s*:\s*str\s*,\s*excited\s*:\s*bool\s*=\s*False\s*\)\s*->\s*str[\s\S]*get_type_hints\s*\(\s*greet\s*\)[\s\S]*__defaults__/,
      "message": "Define greet with a hinted default, call it both ways and read its hints and defaults."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "hint a row list",
    "ref": {
      "title": "row list hints",
      "text": "A list of TypedDict rows is a common data shape. Write rows: list[Example] and return list[Example].",
      "code": "class Example(TypedDict):\n    x: float\n    score: float",
      "line": "A list of TypedDict rows is a common data shape"
    },
    "lesson": {
      "lead": "A list of TypedDict rows is a common data shape. Write rows: list[Example] and return list[Example]. The hint names both the container and the row shape.",
      "steps": [
        "Define TypedDict Example with x: float and score: float.",
        "Write high_rows(rows: list[Example], cut: float) -> list[Example].",
        "Filter three rows, print kept rows, the hint check, the frame and the NumPy mean."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass Example(TypedDict):\n    x: float\n    score: float\ndef high_rows(rows: list[Example], cut: float) -> list[Example]:\n    return [main_style for main_style in rows if main_style[\"score\"] >= cut]\nrows: list[Example] = [{\"x\": 1.0, \"score\": 0.2}, {\"x\": 2.0, \"score\": 0.8}, {\"x\": 3.0, \"score\": 0.6}]\nkept = high_rows(rows, 0.5)\nprint(\"kept:\", len(kept), \"x:\", [main_style[\"x\"] for main_style in kept])\nprint(\"hint:\", get_type_hints(high_rows)[\"return\"] == list[Example])\nprint(\"frame:\", pd.DataFrame(kept).to_string(index=False))\nprint(\"numpy mean:\", round(float(np.array([main_style[\"score\"] for main_style in kept]).mean()), 2))\nplt.close(\"all\")",
      "tip": "The filtered list still has the same row shape. The return hint list[Example] says that every kept row keeps both keys.",
      "output": "kept: 2 x: [2.0, 3.0]\nhint: True\nframe:   x  score\n2.0    0.8\n3.0    0.6\nnumpy mean: 0.7"
    },
    "task": "Import {{v:TypedDict}} and {{fn:get_type_hints}} from {{v:typing}}. Define class {{fn:Item}} as a {{v:TypedDict}} with {{v:my_stamp}} hinted as {{v:str}} and {{v:price}} hinted as {{v:float}}. Define {{fn:cheap}} taking {{v:rows}} as a {{v:list}} of {{v:Item}} and {{v:limit}} as a {{v:float}}, returning a {{v:list}} of {{v:Item}} with only the rows whose price is at most {{v:limit}}. Make three rows: {{s:\"a\"}} at {{n:2.0}}, {{s:\"b\"}} at {{n:7.5}} and {{s:\"c\"}} at {{n:4.0}}. Keep rows at most {{n:5.0}}, print their names, print how many were kept, then print whether the return hint matches a list of {{v:Item}}.\nThe output is:\n{{out:['a', 'c']\n2\ntrue}}",
    "expected": "['a', 'c']\n2\ntrue",
    "hint": "Write rows: list[Item] and -> list[Item]. Use a list comprehension with row[\"price\"] <= limit. Check get_type_hints(cheap)[\"return\"] == list[Item].",
    "require": {
      "re": /class\s+Item\s*\(\s*TypedDict\s*\)[\s\S]*def\s+cheap\s*\(\s*rows\s*:\s*list\[Item\]\s*,\s*limit\s*:\s*float\s*\)\s*->\s*list\[Item\][\s\S]*get_type_hints\s*\(\s*cheap\s*\)/,
      "message": "Define Item TypedDict and cheap with list[Item] hints, filter the rows and print names, count and hint check."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "pipe with None field",
    "ref": {
      "title": "optional field",
      "text": "A TypedDict can mark a key as optional with NotRequired. Write note: NotRequired[str | None] when the key may be absent or may hold None.",
      "code": "class Row(TypedDict):\n    x: float\n    note: NotRequired[str | None]",
      "line": "A TypedDict can mark a key as optional with NotRequired"
    },
    "lesson": {
      "lead": "A TypedDict can mark a key as optional with NotRequired. Write note: NotRequired[str | None] when the key may be absent or may hold None.",
      "steps": [
        "Import TypedDict, NotRequired and get_type_hints.",
        "Define Row with x: float and note: NotRequired[str | None].",
        "Make three rows with no note, a note and None, then print note_text values and checks."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, NotRequired, get_type_hints\nclass Row(TypedDict):\n    x: float\n    note: NotRequired[str | None]\ndef note_text(row: Row) -> str:\n    return row.get(\"note\") or \"none\"\na: Row = {\"x\": 1.0}\nmain_pattern: Row = {\"x\": 2.0, \"note\": \"ok\"}\nmain_design: Row = {\"x\": 3.0, \"note\": None}\nprint(\"notes:\", note_text(a), note_text(main_pattern), note_text(main_design))\nprint(\"has note key:\", \"note\" in a, \"note\" in main_pattern)\nprint(\"fields:\", list(get_type_hints(Row).keys()))\nprint(\"frame:\", pd.DataFrame([a, main_pattern, main_design]).to_string(index=False))\nprint(\"numpy x mean:\", round(float(np.array([a[\"x\"], main_pattern[\"x\"], main_design[\"x\"]]).mean()), 2))\nplt.close(\"all\")",
      "tip": "row.get(\"note\") returns None when the key is missing. The or fallback turns both a missing key and a None value into \"none\".",
      "output": "notes: none ok none\nhas note key: False True\nfields: ['x', 'note']\nframe:   x note\n1.0  NaN\n2.0   ok\n3.0 None\nnumpy x mean: 2.0"
    },
    "task": "Import {{v:TypedDict}}, {{v:NotRequired}} and {{fn:get_type_hints}} from {{v:typing}}. Define class {{fn:Note}} as a {{v:TypedDict}} with {{v:my_ticket}} hinted as {{v:str}} and {{v:tag}} hinted as {{v:NotRequired}} of {{v:str}} or None. Make {{v:n1}} with only {{s:\"text\"}} set to {{s:\"hi\"}}, and {{v:n2}} with {{s:\"text\"}} set to {{s:\"yo\"}} and {{s:\"tag\"}} set to None. Print the tag from a get call on {{v:n1}}, then from a get call on {{v:n2}}. Print whether the {{s:\"tag\"}} key is in {{v:n1}}, then in {{v:n2}}, then whether the resolved {{s:\"tag\"}} hint is {{v:str}} or None.\nThe output is:\n{{out:none\nnone\nfalse\ntrue\ntrue}}",
    "expected": "none\nnone\nfalse\ntrue\ntrue",
    "hint": "Write tag: NotRequired[str | None]. Use row.get(\"tag\") and \"tag\" in row. The resolved type check is get_type_hints(Note)[\"tag\"] == (str | None).",
    "require": {
      "re": /from\s+typing\s+import\s+[^\n]*TypedDict[^\n]*NotRequired[^\n]*get_type_hints[\s\S]*class\s+Note\s*\(\s*TypedDict\s*\)[\s\S]*tag\s*:\s*NotRequired\[str\s*\|\s*None\][\s\S]*\.get\s*\(\s*["']tag["']\s*\)[\s\S]*get_type_hints\s*\(\s*Note\s*\)/,
      "message": "Define Note with a NotRequired optional tag, read the tag safely and check key presence and the field hint."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "gradual check",
    "intro": "Compare a plain double with a typed double, and a Pair TypedDict with NotRequired. Pick your own values.",
    "task": "Import {{v:TypedDict}}, {{v:NotRequired}} and {{fn:get_type_hints}} from {{v:typing}}. Define a plain {{fn:double_plain}} with no hints taking {{v:value}} and returning it times {{n:2}}. Define a typed {{fn:double_typed}} with {{v:value}} hinted as {{v:int}} and returning {{v:int}}, also returning twice the value. Define class {{fn:Pair}} as a {{v:TypedDict}} with {{v:a}} hinted as {{v:int}} and {{v:my_voucher}} hinted as {{v:NotRequired}} of {{v:int}}. Pick your own two whole numbers and your own optional voucher value. Make a list {{v:my_coupon}} with one pair that has a voucher and one pair without it. Print double_plain with your first number, double_typed with your first number, the sum of a values in my_coupon, whether double_typed has annotations, then whether double_plain has annotations.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*TypedDict[^\n]*NotRequired)(?=[\s\S]*def\s+double_plain\s*\(\s*value\s*\))(?=[\s\S]*def\s+double_typed\s*\(\s*value\s*:\s*int\s*\)\s*->\s*int)(?=[\s\S]*class\s+Pair\s*\(\s*TypedDict\s*\))(?=[\s\S]*\ba\s*:\s*int)(?=[\s\S]*my_voucher\s*:\s*NotRequired\[int\])(?=[\s\S]*__annotations__)/,
      "message": "Define plain and typed doubles, a Pair TypedDict with NotRequired my_voucher, and print the checks."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end pipeline build",
    "ref": {
      "title": "typed pipeline",
      "text": "The end piece is a five-step feature pipeline with hints on every function. Rows go in, a scaled feature, scores and labels come out.",
      "code": "class RawRow(TypedDict):\n    x: float\n    y: float",
      "line": "The end piece is a five-step feature pipeline with hints on every function"
    },
    "lesson": {
      "lead": "The end piece is a five-step feature pipeline with hints on every function. Rows go in, a scaled feature, scores and labels come out. Each hint states the shape that passes to the next step.",
      "steps": [
        "Define TypedDict RawRow with x: float and y: float.",
        "Write typed functions load_rows, feature, scaled, score and label.",
        "Run all five steps, print one line per step and the hint checks."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass RawRow(TypedDict):\n    x: float\n    y: float\nraw = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ndef load_rows(main_outline: pd.DataFrame) -> list[RawRow]:\n    return [{\"x\": float(main_sketch.x), \"y\": float(main_sketch.y)} for main_sketch in main_outline.itertuples(index=False)]\ndef feature(rows: list[RawRow]) -> np.ndarray:\n    return np.array([main_sketch[\"x\"] for main_sketch in rows], dtype=float)\ndef scaled(x: np.ndarray) -> np.ndarray:\n    return (x - x.mean()) / x.std()\ndef score(x_scaled: np.ndarray) -> np.ndarray:\n    return x_scaled * 1.5 + 0.5\ndef label(scores: np.ndarray) -> np.ndarray:\n    return (scores >= 0.5).astype(int)\nrows = load_rows(raw)\nx = feature(rows)\nx_scaled = scaled(x)\nscores = score(x_scaled)\nlabels = label(scores)\nprint(\"step 1 rows:\", len(rows), \"mean y:\", round(float(np.mean([main_sketch[\"y\"] for main_sketch in rows])), 2))\nprint(\"step 2 feature:\", x.shape, \"mean:\", round(float(x.mean()), 2))\nprint(\"step 3 scaled:\", x_scaled.shape, \"mean:\", round(float(x_scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"return hint:\", get_type_hints(feature)[\"return\"] == np.ndarray)\nprint(\"annotation names:\", sorted(load_rows.__annotations__.keys()))\nprint(\"row keys:\", sorted(rows[0].keys()))\nprint(\"types ok:\", isinstance(rows, list) and isinstance(x, np.ndarray) and isinstance(labels, np.ndarray))\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nys = [main_sketch[\"y\"] for main_sketch in rows]\nraw_stamp = [(\"Step 1 Rows\", np.array(ys)), (\"Step 2 Feature\", x), (\"Step 3 Scaled\", x_scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, raw_stamp):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"five steps done: True\")",
      "tip": "The hints match the values at every step: rows is list[RawRow], x is np.ndarray, and every later step takes and returns np.ndarray. The five printed lines show the data shape and mean at each stage.",
      "output": "step 1 rows: 5 mean y: 4.0\nstep 2 feature: (5,) mean: 3.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 0.5\nstep 5 labels: (5,) mean: 0.6\nreturn hint: True\nannotation names: ['df', 'return']\nrow keys: ['x', 'y']\ntypes ok: True\nsaved: True\nfive steps done: True"
    },
    "task": "Import {{v:TypedDict}} from {{v:typing}}. Define class {{fn:Raw}} as a {{v:TypedDict}} with {{v:my_stub}} hinted as {{v:float}} and {{v:my_docket}} hinted as {{v:float}}. Define {{fn:step_one}} taking {{v:rows}} as a {{v:list}} of {{v:Raw}} and returning a {{v:list}} of {{v:float}} with the sum of {{v:my_stub}} and {{v:my_docket}} for each row. Define {{fn:step_two}} taking {{v:my_receipt}} as a {{v:list}} of {{v:float}} and returning a {{v:float}} with their total. Define {{fn:step_three}} taking {{v:value}} as a {{v:float}} and returning a {{v:str}}: {{s:\"high\"}} when the value is at least {{n:5}}, otherwise {{s:\"low\"}}. Make three rows with pairs {{n:1.0}} and {{n:2.0}}, {{n:2.0}} and {{n:2.0}}, {{n:3.0}} and {{n:3.0}}. Run the three steps on the rows and print the final value and its label.\nThe output is:\n{{out:13.0\nhigh}}",
    "expected": "13.0\nhigh",
    "hint": "Each step takes the shape returned by the one before it. Make rows, call step_one, then step_two, then step_three, and print the last two results. Use 13.0 for the total of 3.0, 4.0 and 6.0.",
    "require": {
      "re": /class\s+Raw\s*\(\s*TypedDict\s*\)[\s\S]*def\s+step_one\s*\(\s*rows\s*:\s*list\[Raw\]\s*\)\s*->\s*list\[float\][\s\S]*def\s+step_two\s*\(\s*my_receipt\s*:\s*list\[float\]\s*\)\s*->\s*float[\s\S]*def\s+step_three\s*\(\s*value\s*:\s*float\s*\)\s*->\s*str/,
      "message": "Define Raw and three typed pipeline steps, run the pipeline and print the final total and label."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end pipeline figure",
    "ref": {
      "title": "pipeline figure",
      "text": "One figure shows all five steps side by side. The panels use the same order as the typed functions: rows, feature, scaled feature, scores and labels.",
      "code": "class RawRow(TypedDict):\n    x: float\n    y: float",
      "line": "One figure shows all five steps side by side"
    },
    "lesson": {
      "lead": "One figure shows all five steps side by side. The panels use the same order as the typed functions: rows, feature, scaled feature, scores and labels.",
      "steps": [
        "Build the five typed pipeline steps.",
        "Draw one bar panel per step with fixed titles and no x ticks.",
        "Save the figure to memory, close it and print the step lines, checks and panel count."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass RawRow(TypedDict):\n    x: float\n    y: float\nraw_ticket = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ndef load_rows(raw_voucher: pd.DataFrame) -> list[RawRow]:\n    return [{\"x\": float(raw_coupon.x), \"y\": float(raw_coupon.y)} for raw_coupon in raw_voucher.itertuples(index=False)]\ndef feature(rows: list[RawRow]) -> np.ndarray:\n    return np.array([raw_coupon[\"x\"] for raw_coupon in rows], dtype=float)\ndef scaled(x: np.ndarray) -> np.ndarray:\n    return (x - x.mean()) / x.std()\ndef score(x_scaled: np.ndarray) -> np.ndarray:\n    return x_scaled * 1.5 + 0.5\ndef label(scores: np.ndarray) -> np.ndarray:\n    return (scores >= 0.5).astype(int)\nrows = load_rows(raw_ticket)\nx = feature(rows)\nx_scaled = scaled(x)\nscores = score(x_scaled)\nlabels = label(scores)\nprint(\"step 1 rows:\", len(rows), \"mean y:\", round(float(np.mean([raw_coupon[\"y\"] for raw_coupon in rows])), 2))\nprint(\"step 2 feature:\", x.shape, \"mean:\", round(float(x.mean()), 2))\nprint(\"step 3 scaled:\", x_scaled.shape, \"mean:\", round(float(x_scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"return hint:\", get_type_hints(feature)[\"return\"] == np.ndarray)\nprint(\"annotation names:\", sorted(load_rows.__annotations__.keys()))\nprint(\"row keys:\", sorted(rows[0].keys()))\nprint(\"types ok:\", isinstance(rows, list) and isinstance(x, np.ndarray) and isinstance(labels, np.ndarray))\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nys = [raw_coupon[\"y\"] for raw_coupon in rows]\nraw_receipt = [(\"Step 1 Rows\", np.array(ys)), (\"Step 2 Feature\", x), (\"Step 3 Scaled\", x_scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, raw_receipt):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"panels: 5\")",
      "tip": "The five panels sit in one row with figsize (15, 3). The row panel uses the y values, while the other four use the arrays returned by the typed functions.",
      "output": "step 1 rows: 5 mean y: 4.0\nstep 2 feature: (5,) mean: 3.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 0.5\nstep 5 labels: (5,) mean: 0.6\nreturn hint: True\nannotation names: ['df', 'return']\nrow keys: ['x', 'y']\ntypes ok: True\nsaved: True\npanels: 5"
    },
    "task": "Import {{v:io}} and {{v:matplotlib.pyplot}} as {{v:plt}}. Define {{fn:double}} with {{v:my_invoice}} hinted as {{v:float}} and a return hint of {{v:float}}, returning {{v:my_invoice}} times {{n:2}}. Define {{fn:total}} taking {{v:my_ledger}} as a {{v:list}} of {{v:float}} and returning a {{v:float}}, returning their sum. Set {{v:my_ledger}} to the doubled my_ledger of {{n:1.0}}, {{n:2.0}} and {{n:3.0}}. Draw a figure with two bar panels side by side: the first shows the original my_ledger with title {{s:\"before\"}}, the second shows {{v:my_ledger}} with title {{s:\"after\"}}. Save the figure to a memory buffer as PNG, close it, then print {{fn:total}} of {{v:my_ledger}}, the number of panels, the first panel title and whether the buffer has bytes.\nThe output is:\n{{out:12.0\n2\nbefore\ntrue}}",
    "expected": "12.0\n2\nbefore\ntrue",
    "hint": "Use fig, axes = plt.subplots(1, 2), call axes[0].bar and axes[1].bar, then fig.savefig(buf, format=\"png\"). Check len(buf.getvalue()) > 0 and axes[0].get_title().",
    "require": {
      "re": /def\s+double\s*\(\s*my_invoice\s*:\s*float\s*\)\s*->\s*float[\s\S]*def\s+total\s*\(\s*my_ledger\s*:\s*list\[float\]\s*\)\s*->\s*float[\s\S]*plt\.subplots\s*\(\s*1\s*,\s*2\s*\)[\s\S]*\.bar\s*\([\s\S]*savefig\s*\(/,
      "message": "Define typed double and total, draw two bar panels, save the figure in memory and print the checks."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end pipeline lines",
    "ref": {
      "title": "pipeline report",
      "text": "The printed lines are the readable report of the typed pipeline. Each line shows the step name, the array shape and the mean.",
      "code": "class RawRow(TypedDict):\n    x: float\n    y: float",
      "line": "The printed lines are the readable report of the typed pipeline"
    },
    "lesson": {
      "lead": "The printed lines are the readable report of the typed pipeline. Each line shows the step name, the array shape and the mean. The hint checks confirm that the run-time types match the notes.",
      "steps": [
        "Run the five typed steps once each.",
        "Print shape and mean for rows, feature, scaled, scores and labels.",
        "Print the hint checks, the figure saved flag and the step-line count, then save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom typing import TypedDict, get_type_hints\nclass RawRow(TypedDict):\n    x: float\n    y: float\nraw_invoice = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ndef load_rows(raw_ledger: pd.DataFrame) -> list[RawRow]:\n    return [{\"x\": float(raw_roster.x), \"y\": float(raw_roster.y)} for raw_roster in raw_ledger.itertuples(index=False)]\ndef feature(rows: list[RawRow]) -> np.ndarray:\n    return np.array([raw_roster[\"x\"] for raw_roster in rows], dtype=float)\ndef scaled(x: np.ndarray) -> np.ndarray:\n    return (x - x.mean()) / x.std()\ndef score(x_scaled: np.ndarray) -> np.ndarray:\n    return x_scaled * 1.5 + 0.5\ndef label(scores: np.ndarray) -> np.ndarray:\n    return (scores >= 0.5).astype(int)\nrows = load_rows(raw_invoice)\nx = feature(rows)\nx_scaled = scaled(x)\nscores = score(x_scaled)\nlabels = label(scores)\nprint(\"step 1 rows:\", len(rows), \"mean y:\", round(float(np.mean([raw_roster[\"y\"] for raw_roster in rows])), 2))\nprint(\"step 2 feature:\", x.shape, \"mean:\", round(float(x.mean()), 2))\nprint(\"step 3 scaled:\", x_scaled.shape, \"mean:\", round(float(x_scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"return hint:\", get_type_hints(feature)[\"return\"] == np.ndarray)\nprint(\"annotation names:\", sorted(load_rows.__annotations__.keys()))\nprint(\"row keys:\", sorted(rows[0].keys()))\nprint(\"types ok:\", isinstance(rows, list) and isinstance(x, np.ndarray) and isinstance(labels, np.ndarray))\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nys = [raw_roster[\"y\"] for raw_roster in rows]\nraw_register = [(\"Step 1 Rows\", np.array(ys)), (\"Step 2 Feature\", x), (\"Step 3 Scaled\", x_scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, raw_register):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"step lines: 5\")",
      "tip": "All five steps keep five values. The hint checks show the return type of feature and the parameter names of load_rows, and the row keys match RawRow.",
      "output": "step 1 rows: 5 mean y: 4.0\nstep 2 feature: (5,) mean: 3.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 0.5\nstep 5 labels: (5,) mean: 0.6\nreturn hint: True\nannotation names: ['df', 'return']\nrow keys: ['x', 'y']\ntypes ok: True\nsaved: True\nstep lines: 5"
    },
    "task": "Import {{v:TypedDict}} from {{v:typing}}. Define class {{fn:Row}} as a {{v:TypedDict}} with {{v:x}} hinted as {{v:float}} and {{v:y}} hinted as {{v:float}}. Define {{fn:clean}} taking {{v:my_roster}} as a {{v:list}} of {{v:Row}} and returning a {{v:list}} of {{v:Row}} without my_roster whose {{v:x}} is below {{n:0}}. Define {{fn:total}} taking {{v:my_roster}} as a {{v:list}} of {{v:Row}} and returning a {{v:float}} with the sum of {{v:y}}. Make four my_roster: {{n:1.0}} and {{n:2.0}}, {{n:-2.0}} and {{n:5.0}}, {{n:3.0}} and {{n:3.0}}, {{n:4.0}} and {{n:1.0}}. Keep the clean my_roster and print {{s:\"kept:\"}} with their count, then {{s:\"total:\"}} with the sum of their {{v:y}} values.\nThe output is:\n{{out:kept: 3\ntotal: 6.0}}",
    "expected": "kept: 3\ntotal: 6.0",
    "hint": "clean returns [row for row in my_roster if row[\"x\"] >= 0]. total returns sum(row[\"y\"] for row in my_roster). Print the two labelled lines.",
    "require": {
      "re": /class\s+Row\s*\(\s*TypedDict\s*\)[\s\S]*def\s+clean\s*\(\s*my_roster\s*:\s*list\[Row\]\s*\)\s*->\s*list\[Row\][\s\S]*def\s+total\s*\(\s*my_roster\s*:\s*list\[Row\]\s*\)\s*->\s*float[\s\S]*print\s*\(\s*["']kept:["']/,
      "message": "Define Row TypedDict with typed clean and total helpers, filter the rows and print the two report lines."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "type hints exit",
    "intro": "Whole-unit task: build your own typed basket and print the results and typed checks.",
    "task": "Build your own typed shopping basket. Import {{v:TypedDict}}, {{v:Optional}}, {{v:NotRequired}} and {{fn:get_type_hints}} from {{v:typing}}. Define class {{fn:Item}} as a {{v:TypedDict}} with {{v:name}} as {{v:str}}, {{v:price}} as {{v:float}} and {{v:tag}} as {{v:NotRequired}} of {{v:str}} or None. Define class {{fn:Basket}} with {{fn:__init__}}({{v:owner}}: {{v:str}}) -> None storing owner and an empty list {{v:my_register}}, {{fn:add}}({{v:item}}: {{v:Item}}) -> None, and {{fn:total}}() -> {{v:float}} summing prices. Define {{fn:best}}({{v:my_register}}: {{v:list}} of {{v:Item}}) -> {{v:Optional}} of {{v:str}} for the highest priced name or None. Define {{fn:apply_discount}}({{v:price}}: {{v:float}}, {{v:rate}}: {{v:float}} = {{n:0.1}}) -> {{v:float}} returning price times one minus rate. Pick your own owner, at least two items with your own names and prices (one with a tag), and your own rate. Print the owner, basket total, best item name, whether total has a float return hint, the discounted price of {{n:10.0}} with the default rate, and with your own rate.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Item\s*\(\s*TypedDict\s*\))(?=[\s\S]*\bname\s*:\s*str)(?=[\s\S]*\bprice\s*:\s*float)(?=[\s\S]*\btag\s*:\s*NotRequired\[str\s*\|\s*None\])(?=[\s\S]*class\s+Basket\s*:)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*owner\s*:\s*str\s*\)\s*->\s*None)(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*item\s*:\s*Item\s*\)\s*->\s*None)(?=[\s\S]*def\s+total\s*\(\s*self\s*\)\s*->\s*float)(?=[\s\S]*def\s+best\s*\(\s*my_register\s*:\s*list\[Item\]\s*\)\s*->\s*Optional\[str\])(?=[\s\S]*def\s+apply_discount\s*\(\s*price\s*:\s*float\s*,\s*rate\s*:\s*float\s*=\s*0\.1\s*\)\s*->\s*float)(?=[\s\S]*get_type_hints\s*\(\s*Basket\.total\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Build typed Item and Basket with add, total, best and apply_discount, then print the results and hint check."
    },
    "open": true
  }
];
