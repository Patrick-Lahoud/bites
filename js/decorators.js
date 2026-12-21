// Decorators: functions as values, wrappers with *args and **kwargs,
// functools.wraps, timing buckets, logging, counting, input guards, caching,
// stacking order, the @ form, decorator options, class methods and a
// five-step wrapped pipeline picture. 33 lessons, six challenges and the exit last.

export const DECORATORS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a function is a value",
    "ref": {
      "title": "a function is a value",
      "text": "A function is a value you can store in a name and pass around. Calling the function uses brackets.",
      "code": "say = greet\nprint(\"same object:\", greet is say)",
      "line": "A function is a value you can store in a name and pass around"
    },
    "lesson": {
      "lead": "A function is a value you can store in a name and pass around. Calling the function uses brackets. Using the name without brackets gives the function itself.",
      "steps": [
        "Define greet(name) that returns \"hello \" + name.",
        "Set say = greet without brackets.",
        "Print the direct call, the alias call, the same-object check, the type name, a table and the NumPy length."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef greet(name):\n    return \"hello \" + name\nsay = greet\nprint(\"direct:\", greet(\"kip\"), \"alias:\", say(\"kip\"))\nprint(\"same object:\", greet is say)\nprint(\"type:\", type(greet).__name__)\nprint(pd.DataFrame({\"call\": [\"direct\", \"alias\"], \"result\": [greet(\"kip\"), say(\"kip\")]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(greet(\"kip\"))]).tolist())\nplt.close(\"all\")",
      "tip": "say and greet point to the same function object. Putting brackets after say calls it in the same way as greet.",
      "output": "direct: hello kip alias: hello kip\nsame object: True\ntype: function\n  call    result\ndirect hello kip\n alias hello kip\nnumpy: [9]"
    },
    "task": "Define {{fn:double}} that returns its argument times {{n:2}}. Store {{v:double}} in {{v:twice}} without brackets, then print {{fn:twice}} with {{n:7}} and whether {{v:double}} and {{v:twice}} are the same object:\n{{out:14\\ntrue}}",
    "expected": "14\ntrue",
    "hint": "Set twice = double without brackets, then print twice(7) and double is twice.",
    "require": {
      "re": /twice\s*=\s*double/,
      "message": "Store double in twice without brackets, then print both checks."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a function takes a function",
    "ref": {
      "title": "a function that takes a function",
      "text": "A function can take another function as a value. Put a name in the brackets, call it inside, and pass the function name without brackets at the call site.",
      "code": "def apply_twice(fn, value):\n    return fn(fn(value))",
      "line": "A function can take another function as a value"
    },
    "lesson": {
      "lead": "A function can take another function as a value. Put a name in the brackets, call it inside, and pass the function name without brackets at the call site.",
      "steps": [
        "Define apply_twice(fn, value) that returns fn(fn(value)).",
        "Define add_one(x) that returns x + 1.",
        "Call apply_twice with add_one and 3, then print the result, a table and the NumPy value."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef apply_twice(fn, value):\n    return fn(fn(value))\ndef add_one(x):\n    return x + 1\nprint(\"apply_twice:\", apply_twice(add_one, 3))\nprint(\"plain:\", add_one(3))\nprint(\"numpy:\", np.array([apply_twice(add_one, 3)]).tolist())\nprint(pd.DataFrame({\"call\": [\"plain\", \"twice\"], \"result\": [add_one(3), apply_twice(add_one, 3)]}).to_string(index=False))\nplt.close(\"all\")",
      "tip": "apply_twice takes add_one as a value. It calls add_one twice, so 3 becomes 4 and then 5.",
      "output": "apply_twice: 5\nplain: 4\nnumpy: [5]\n call  result\nplain       4\ntwice       5"
    },
    "task": "Define {{fn:apply_twice}} that takes a function and a value and returns the function applied twice. Define {{fn:add_three}} that adds {{n:3}} to its input, then print {{fn:apply_twice}} with {{fn:add_three}} and {{n:4}}, and print {{fn:add_three}} with {{n:4}}:\n{{out:10\\n7}}",
    "expected": "10\n7",
    "hint": "Pass add_three without brackets. Inside apply_twice, call fn twice on the value.",
    "require": {
      "re": /def apply_twice/,
      "message": "Define apply_twice(fn, value) and pass add_three into it."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "returning a function",
    "ref": {
      "title": "returning a function",
      "text": "A function can make and return another function. The inner function remembers values from the outer function, so each returned function can have its own setting.",
      "code": "def make_adder(n):\n    def add(x):\n        return x + n\n    return add",
      "line": "A function can make and return another function"
    },
    "lesson": {
      "lead": "A function can make and return another function. The inner function remembers values from the outer function, so each returned function can have its own setting.",
      "steps": [
        "Define make_adder(n) with an inner add(x) that returns x + n, then return add without brackets.",
        "Set add5 = make_adder(5) and add10 = make_adder(10).",
        "Print both results for 2, the type of add5, a table and the NumPy list."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef make_adder(n):\n    def add(x):\n        return x + n\n    return add\nadd5 = make_adder(5)\nadd10 = make_adder(10)\nprint(\"add5(2):\", add5(2), \"add10(2):\", add10(2))\nprint(\"type:\", type(add5).__name__)\nprint(pd.DataFrame({\"name\": [\"add5\", \"add10\"], \"result\": [add5(2), add10(2)]}).to_string(index=False))\nprint(\"numpy:\", np.array([add5(2), add10(2)]).tolist())\nplt.close(\"all\")",
      "tip": "make_adder returns the inner function. add5 remembers n = 5 and add10 remembers n = 10, so each call uses its own saved value.",
      "output": "add5(2): 7 add10(2): 12\ntype: function\n name  result\n add5       7\nadd10      12\nnumpy: [7, 12]"
    },
    "task": "Define {{fn:make_multiplier}} with an inner {{fn:mult}} that returns its argument times {{v:wrapper}}, then return {{fn:mult}} without brackets. Make {{v:triple}} with {{fn:make_multiplier}} and {{n:3}}, then print {{fn:triple}} with {{n:5}} and {{fn:make_multiplier}} with {{n:10}} called on {{n:2}}:\n{{out:15\\n20}}",
    "expected": "15\n20",
    "hint": "Return mult, not mult(x). triple remembers wrapper = 3. Call make_multiplier(10)(2) for the second number.",
    "require": {
      "re": /return mult/,
      "message": "Return the inner function mult from make_multiplier."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "call inner by hand",
    "ref": {
      "title": "calling the inner one by hand",
      "text": "Before using a real decorator, write the inner function by hand. The inner function takes the same arguments, calls the plain function and changes or prints around the result.",
      "code": "def inner(*args, **kwargs):\n    result = shout(*args, **kwargs)",
      "line": "Before using a real decorator, write the inner function by hand"
    },
    "lesson": {
      "lead": "Before using a real decorator, write the inner function by hand. The inner function takes the same arguments, calls the plain function and changes or prints around the result.",
      "steps": [
        "Define shout(text) that returns text.upper().",
        "Define inner(*args, **kwargs) that calls shout with the same arguments and returns the result in square brackets.",
        "Print the plain call, the inner call, whether they differ, a table and the NumPy length."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef shout(text):\n    return text.upper()\ndef inner(*args, **kwargs):\n    result = shout(*args, **kwargs)\n    return \"[\" + result + \"]\"\nprint(\"plain:\", shout(\"hi\"))\nprint(\"inner:\", inner(\"hi\"))\nprint(\"different:\", inner(\"hi\") != shout(\"hi\"))\nprint(pd.DataFrame({\"call\": [\"plain\", \"inner\"], \"result\": [shout(\"hi\"), inner(\"hi\")]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(shout(\"hi\")), len(inner(\"hi\"))]).tolist())\nplt.close(\"all\")",
      "tip": "The inner function forwards its arguments to shout, then wraps the answer. The plain result is HI and the inner result is [HI].",
      "output": "plain: HI\ninner: [HI]\ndifferent: True\n call result\nplain     HI\ninner   [HI]\nnumpy: [2, 4]"
    },
    "task": "Define {{fn:shout}} that returns its text in capitals. Define {{fn:inner}} that takes extra positional and named arguments, calls {{fn:shout}} with them, and returns the result inside square brackets. Print {{fn:shout}} with {{s:\"hey\"}} and print {{fn:inner}} with {{s:\"hey\"}}:\n{{out:hey\\n[hey]}}",
    "expected": "hey\n[hey]",
    "hint": "Use def inner(*args, **kwargs): and call shout(*args, **kwargs).",
    "require": {
      "re": /def inner\s*\(\s*\*args\s*,\s*\*\*kwargs\s*\)/,
      "message": "Write inner with *args and **kwargs and forward both to shout."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "the wrapper idea",
    "ref": {
      "title": "the wrapper idea",
      "text": "A wrapper is a function that takes a function and returns a new inner function. The inner runs code before or after the original call.",
      "code": "def wrap(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return inner",
      "line": "A wrapper is a function that takes a function and returns a new inner function"
    },
    "lesson": {
      "lead": "A wrapper is a function that takes a function and returns a new inner function. The inner runs code before or after the original call. This pattern is the base of every decorator.",
      "steps": [
        "Define wrap(fn) with an inner(*args, **kwargs) that returns \"<\" + fn(*args, **kwargs) + \">\".",
        "Define greet(name) returning \"hi \" + name and set wrapped = wrap(greet).",
        "Print the plain and wrapped names and calls, a table and the NumPy lengths."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef wrap(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        return \"<\" + fn(*args, **kwargs) + \">\"\n    return inner\ndef greet(name):\n    return \"hi \" + name\nwrapped = wrap(greet)\nprint(\"names:\", greet.__name__, wrapped.__name__)\nprint(\"plain:\", greet(\"kip\"))\nprint(\"wrapped:\", wrapped(\"kip\"))\nprint(pd.DataFrame({\"call\": [\"plain\", \"wrapped\"], \"result\": [greet(\"kip\"), wrapped(\"kip\")]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(greet(\"kip\")), len(wrapped(\"kip\"))]).tolist())\nplt.close(\"all\")",
      "tip": "wrap returns inner, and inner calls the original function. The wrapped version adds angle brackets while keeping the original name.",
      "output": "names: greet greet\nplain: hi kip\nwrapped: <hi kip>\n   call   result\n  plain   hi kip\nwrapped <hi kip>\nnumpy: [6, 8]"
    },
    "task": "Define {{fn:make_wrapper}} that takes a function and returns an inner function. The inner function prints {{s:\"call\"}}, then returns the function called with the same arguments. Wrap {{fn:len}}, call it with {{s:\"kale\"}}, and print the result:\n{{out:call\\n4}}",
    "expected": "call\n4",
    "hint": "Return the inner function without calling it. Inside, print call then return fn(*args, **kwargs).",
    "require": {
      "re": /def make_wrapper/,
      "message": "Write make_wrapper(fn) with an inner function and return the inner function."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "decorator basics",
    "intro": "No new words. Store a function in a variable and pass another function to it.",
    "task": "Define {{fn:apply_twice}} that takes a function and a value and applies the function twice. Define {{fn:add_label}} that puts a short label of your choice in front of its text. Store {{fn:apply_twice}} in {{v:twice}} without brackets, call it with {{fn:add_label}} and a word you pick, print the result, then print whether {{v:twice}} is {{fn:apply_twice}}. Pick your own label and word.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+apply_twice\s*\([^)]*\))(?=[\s\S]*def\s+add_label\s*\([^)]*\))(?=[\s\S]*twice\s*=\s*apply_twice)(?=[\s\S]*print\s*\()/,
      "message": "Define both functions, store apply_twice in twice without brackets, call twice and print the result."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "*args in a wrapper",
    "ref": {
      "title": "*args in a wrapper",
      "text": "*args collects extra positional arguments as a tuple. A wrapper uses *args to forward any number of positional arguments to the function it wraps.",
      "code": "def inner(*args, **kwargs):\n    return fn(*args, **kwargs)",
      "line": "*args collects extra positional arguments as a tuple"
    },
    "lesson": {
      "lead": "*args collects extra positional arguments as a tuple. A wrapper uses *args to forward any number of positional arguments to the function it wraps.",
      "steps": [
        "Define count_args(fn) with an inner(*args, **kwargs) that prints args and returns fn(*args, **kwargs).",
        "Define add_all(*nums) returning sum(nums) and set wrapped = count_args(add_all).",
        "Print wrapped(1, 2, 3) and wrapped(4, 5), the name, a table and the NumPy sum."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef count_args(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        print(\"args:\", args)\n        return fn(*args, **kwargs)\n    return inner\ndef add_all(*nums):\n    return sum(nums)\nwrapped = count_args(add_all)\nprint(\"result:\", wrapped(1, 2, 3))\nprint(\"result:\", wrapped(4, 5))\nprint(\"name:\", wrapped.__name__)\nprint(pd.DataFrame({\"call\": [1, 2], \"rows\": [3, 2]}).to_string(index=False))\nprint(\"numpy:\", np.array([wrapped(1, 2, 3), wrapped(4, 5)]).tolist())\nplt.close(\"all\")",
      "tip": "The wrapper prints each args tuple and forwards it with fn(*args). The original add_all sums all the values, so 1, 2, 3 gives 6 and 4, 5 gives 9.",
      "output": "args: (1, 2, 3)\nresult: 6\nargs: (4, 5)\nresult: 9\nname: add_all\n call  rows\n    1     3\n    2     2\nargs: (1, 2, 3)\nargs: (4, 5)\nnumpy: [6, 9]"
    },
    "task": "Define {{fn:wrap}} that returns an inner function taking any number of positional arguments and passing them to the original function. Use it on {{fn:add_all}}, which returns the sum of its arguments, and print the wrapped result for {{n:2}}, {{n:4}} and {{n:6}}:\n{{out:12}}",
    "expected": "12",
    "hint": "Inside the wrapper write def inner(*args): and return fn(*args). add_all can use sum(nums).",
    "require": {
      "re": /def inner\s*\(\s*\*args\s*\)/,
      "message": "Write an inner function that collects positional arguments with *args."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "**kwargs in a wrapper",
    "ref": {
      "title": "**kwargs in a wrapper",
      "text": "**kwargs collects named arguments as a dict. A wrapper forwards both *args and **kwargs so the wrapped function can take any mix of positional and named values.",
      "code": "print(\"kwargs:\", kwargs)\nreturn fn(*args, **kwargs)",
      "line": "**kwargs collects named arguments as a dict"
    },
    "lesson": {
      "lead": "**kwargs collects named arguments as a dict. A wrapper forwards both *args and **kwargs so the wrapped function can take any mix of positional and named values.",
      "steps": [
        "Define show_kwargs(fn) with an inner(*args, **kwargs) that prints kwargs and calls fn(*args, **kwargs).",
        "Define describe(name, **opts) that returns the name plus sorted key=value pairs joined by commas.",
        "Wrap describe, call it with rows=3, cols=2, then with no options, and print results, name, table and NumPy length."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef show_kwargs(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        print(\"kwargs:\", kwargs)\n        return fn(*args, **kwargs)\n    return inner\ndef describe(name, **opts):\n    parts = [coat + \"=\" + str(v) for coat, v in sorted(opts.items())]\n    return name + \":\" + \",\".join(parts)\nwrapped = show_kwargs(describe)\nprint(\"result:\", wrapped(\"row\", rows=3, cols=2))\nprint(\"result:\", wrapped(\"row\"))\nprint(\"name:\", wrapped.__name__)\nprint(pd.DataFrame({\"call\": [\"kwargs\", \"plain\"], \"values\": [2, 0]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(wrapped(\"row\", rows=3, cols=2))]).tolist())\nplt.close(\"all\")",
      "tip": "The wrapper sees kwargs as a dict, prints it, and passes it on with **kwargs. The wrapped describe sorts the keys, so the text is stable.",
      "output": "kwargs: {'rows': 3, 'cols': 2}\nresult: row:cols=2,rows=3\nkwargs: {}\nresult: row:\nname: describe\n  call  values\nkwargs       2\n plain       0\nkwargs: {'rows': 3, 'cols': 2}\nnumpy: [17]"
    },
    "task": "Define {{fn:labeler}} that takes a function and returns an inner function forwarding extra positional and named arguments. Wrap a function {{fn:describe}} that returns {{v:cover}} followed by {{s:\" is \"}} and {{v:colour}}, call the wrapped function with {{s:\"leek\"}} and {{v:colour}} set to {{s:\"amber\"}}, and print the result:\n{{out:leek is amber}}",
    "expected": "leek is amber",
    "hint": "Inside labeler use def inner(*args, **kwargs): and pass both on to fn.",
    "require": {
      "re": /def inner\s*\(\s*\*args\s*,\s*\*\*kwargs\s*\)/,
      "message": "Write inner with *args and **kwargs and forward both to the wrapped function."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "hand wrapper back",
    "ref": {
      "title": "handing the wrapper back",
      "text": "A decorator function builds an inner function and hands it back without calling it. Assign the result to the same name to replace the function.",
      "code": "def louder(fn):\n    def inner(*args, **kwargs):\n        return fn(*args, **kwargs).upper()\n    return inner",
      "line": "A decorator function builds an inner function and hands it back without calling it"
    },
    "lesson": {
      "lead": "A decorator function builds an inner function and hands it back without calling it. Assign the result to the same name to replace the function.",
      "steps": [
        "Define louder(fn) with inner(*args, **kwargs) returning fn(*args, **kwargs).upper(), then return inner.",
        "Define hello(name) returning \"hello \" + name and set hello = louder(hello).",
        "Print the wrapped result, the type name, the name now, a table and the NumPy length."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef louder(fn):\n    def inner(*args, **kwargs):\n        return fn(*args, **kwargs).upper()\n    return inner\ndef hello(name):\n    return \"hello \" + name\nhello = louder(hello)\nprint(\"wrapped:\", hello(\"kip\"))\nprint(\"type:\", type(hello).__name__)\nprint(\"name now:\", hello.__name__)\nprint(pd.DataFrame({\"call\": [\"hello\"], \"result\": [hello(\"kip\")]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(hello(\"kip\"))]).tolist())\nplt.close(\"all\")",
      "tip": "handing inner back replaces hello with the wrapper. The result is upper case, but the name is now inner because no wraps was used.",
      "output": "wrapped: HELLO KIP\ntype: function\nname now: inner\n call    result\nhello HELLO KIP\nnumpy: [9]"
    },
    "task": "Define {{fn:decorate}} that takes a function and returns an inner function which puts your chosen marks around the result. Define {{fn:say}} returning a short word of your choice, replace {{v:say}} with {{fn:decorate}} applied to {{v:say}}, and print {{fn:say}}.",
    "expected": "",
    "hint": "Write say = decorate(say), then print(say()). Make decorate return inner.",
    "intro": "Decorate a function by hand and wrap your own word in marks you choose.",
    "open": true
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "same name does more",
    "ref": {
      "title": "the same name now does more",
      "text": "After you replace a function with its wrapper, the old name runs the wrapper code plus the original code. Keep the old function in another name if you need to compare them.",
      "code": "old = value\nvalue = wrap_bump(value)",
      "line": "After you replace a function with its wrapper, the old name runs the wrapper code plus the…"
    },
    "lesson": {
      "lead": "After you replace a function with its wrapper, the old name runs the wrapper code plus the original code. Keep the old function in another name if you need to compare them.",
      "steps": [
        "Define wrap_bump(fn) with inner(*args, **kwargs) returning fn(*args, **kwargs) + 5, then return inner.",
        "Define value(x) returning x * 3, set old = value, then value = wrap_bump(value).",
        "Print old(2), value(2), the changed check, the name, a table and the NumPy value."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef wrap_bump(fn):\n    def inner(*args, **kwargs):\n        return fn(*args, **kwargs) + 5\n    return inner\ndef value(x):\n    return x * 3\nold = value\nvalue = wrap_bump(value)\nprint(\"old:\", old(2), \"new same name:\", value(2))\nprint(\"changed:\", old(2) != value(2))\nprint(\"name:\", value.__name__)\nprint(pd.DataFrame({\"call\": [\"old\", \"new\"], \"result\": [old(2), value(2)]}).to_string(index=False))\nprint(\"numpy:\", np.array([old(2), value(2)]).tolist())\nplt.close(\"all\")",
      "tip": "old still points to the plain function and gives 6. value now points to the wrapper and gives 6 + 5 = 11, so the same name does more.",
      "output": "old: 6 new same name: 11\nchanged: True\nname: inner\ncall  result\n old       6\n new      11\nnumpy: [6, 11]"
    },
    "task": "Define {{fn:decorate}} that returns an inner function which prints {{s:\"before\"}}, calls the wrapped function, prints {{s:\"after\"}} and returns its result. Define {{fn:greet}} that returns {{s:\"hello\"}}, replace {{v:greet}} with {{fn:decorate}} applied to {{v:greet}}, then print {{fn:greet}} called with no arguments:\n{{out:before\\nafter\\nhello}}",
    "expected": "before\nafter\nhello",
    "hint": "Save result = fn(*args) inside inner, print after, then return result. Printing greet() prints hello after the wrapper lines.",
    "require": {
      "re": /greet\s*=\s*decorate\s*\(\s*greet\s*\)/,
      "message": "Replace greet with decorate(greet), then print the call result."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "wraps keeps name",
    "ref": {
      "title": "functools.wraps and why the name is kept",
      "text": "wraps copies the original function name and docstring onto the wrapper. That keeps logs, error messages and help text clear.",
      "code": "@wraps(fn)\ndef inner(*args, **kwargs):",
      "line": "Wraps copies the original function name and docstring onto the wrapper"
    },
    "lesson": {
      "lead": "functools.wraps copies the original function name and docstring onto the wrapper. That keeps logs, error messages and help text clear.",
      "steps": [
        "Define wrap_keep(fn) with @wraps(fn) on inner, returning inner.",
        "Define add(a, b) with docstring \"Add two values.\" and set wrapped = wrap_keep(add).",
        "Print the wrapper name and doc, the result, the same-name check, a table and the NumPy result."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef wrap_keep(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return inner\ndef add(a, b):\n    \"\"\"Add two values.\"\"\"\n    return a + b\nwrapped = wrap_keep(add)\nprint(\"name:\", wrapped.__name__, \"doc:\", wrapped.__doc__)\nprint(\"result:\", wrapped(2, 3))\nprint(\"same name:\", wrapped.__name__ == \"add\")\nprint(pd.DataFrame({\"call\": [\"wrapped\"], \"result\": [wrapped(2, 3)]}).to_string(index=False))\nprint(\"numpy:\", np.array([wrapped(2, 3)]).tolist())\nplt.close(\"all\")",
      "tip": "Without wraps the wrapper name would be inner. With @wraps(fn), the name is add and the docstring is Add two values.",
      "output": "name: add doc: Add two values.\nresult: 5\nsame name: True\n   call  result\nwrapped       5\nnumpy: [5]"
    },
    "task": "Use {{fn:functools.wraps}} inside a decorator {{fn:keep}} so the wrapper keeps the original name and docstring. Decorate {{fn:greet}} with the docstring {{s:\"say hi\"}}, which returns {{s:\"hello\"}}; replace {{v:greet}} with {{fn:keep}} applied to {{v:greet}}, then print {{v:greet.__name__}} and {{v:greet.__doc__}}:\n{{out:greet\\nsay hi}}",
    "expected": "greet\nsay hi",
    "hint": "Put @wraps(fn) above the inner function. Then print(greet.__name__) and print(greet.__doc__).",
    "require": {
      "re": /wraps\s*\(/,
      "message": "Use functools.wraps(fn) on the inner function so the name and docstring are kept."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "wrapper basics",
    "intro": "No new words. A decorator prints a line, then returns the wrapped result.",
    "task": "Write a decorator {{fn:counted}} using {{fn:functools.wraps}} that prints {{s:\"calling\"}} before each call and returns the original result. Decorate {{fn:join_words}}, which joins any positional arguments with a single space. Call the decorated function with three words you choose and print the result. Pick your own three words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+counted\s*\([^)]*\))(?=[\s\S]*wraps\s*\()/,
      "message": "Write counted with functools.wraps and an inner function that takes *args."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "timing wrapper bucket",
    "ref": {
      "title": "a timing wrapper with a bucket label",
      "text": "perf_counter. Do not print the exact time because it changes every run.",
      "code": "start = time.perf_counter()\nresult = fn(*args, **kwargs)\nstop = time.perf_counter()",
      "line": "Perf_counter"
    },
    "lesson": {
      "lead": "A timing wrapper reads a clock before and after the call with time.perf_counter. Do not print the exact time because it changes every run. Print a fixed bucket label instead.",
      "steps": [
        "Import time. Define timed(fn) with @wraps(fn) and inner(*args, **kwargs).",
        "Inside inner, set start = time.perf_counter(), call result = fn(*args, **kwargs), set stop = time.perf_counter(), set elapsed = stop - start, then print timing bucket fast if len(str(result)) < 1000 else slow.",
        "Return result. Wrap dot(vals) returning int(np.dot(vals, vals)), call wrapped([1, 2, 3]), and print result, name, a table and the NumPy dot."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef timed(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        start = time.perf_counter()\n        result = fn(*args, **kwargs)\n        stop = time.perf_counter()\n        elapsed = stop - start\n        print(\"timing bucket:\", \"fast\" if len(str(result)) < 1000 else \"slow\")\n        return result\n    return inner\ndef dot(vals):\n    return int(np.dot(vals, vals))\nwrapped = timed(dot)\nprint(\"result:\", wrapped([1, 2, 3]))\nprint(\"name:\", wrapped.__name__)\nprint(pd.DataFrame({\"call\": [\"dot\"], \"result\": [int(np.dot([1, 2, 3], [1, 2, 3]))]}).to_string(index=False))\nprint(\"numpy:\", np.array([np.dot(np.array([1, 2, 3]), np.array([1, 2, 3]))]).tolist())\nplt.close(\"all\")",
      "tip": "The wrapper measures the call but prints only a fixed bucket label. The exact elapsed time stays in the variable and never reaches the output.",
      "output": "timing bucket: fast\nresult: 14\nname: dot\ncall  result\n dot      14\nnumpy: [14]"
    },
    "task": "Define a timing wrapper {{fn:timed}} that reads {{fn:time.perf_counter}} before and after calling a function. If the elapsed time is under one second, print {{s:\"bucket: fast\"}}; otherwise print {{s:\"bucket: slow\"}}. Decorate {{fn:square}} that squares its input, then print the wrapped result for {{n:9}}:\n{{out:bucket: fast\\n81}}",
    "expected": "bucket: fast\n81",
    "hint": "Save start = time.perf_counter() before fn and end after. Return the function result.",
    "require": {
      "re": /perf_counter\s*\(/,
      "message": "Use time.perf_counter() before and after the call and print the matching bucket."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "logging wrapper arguments",
    "ref": {
      "title": "a logging wrapper prints the arguments",
      "text": "A logging wrapper prints the function name, the positional arguments and the named arguments each time it is called. It then returns the original result unchanged.",
      "code": "print(\"call:\", fn.__name__, \"args:\", args, \"kwargs:\", kwargs)",
      "line": "A logging wrapper prints the function name, the positional arguments and the named arguments…"
    },
    "lesson": {
      "lead": "A logging wrapper prints the function name, the positional arguments and the named arguments each time it is called. It then returns the original result unchanged.",
      "steps": [
        "Define logged(fn) with @wraps(fn) and inner(*args, **kwargs) that prints call, fn.__name__, args and kwargs, then returns fn(*args, **kwargs).",
        "Define scale(x, factor=1) returning x * factor and set scale_logged = logged(scale).",
        "Call it with 6 and factor=3, then with 4 only. Print the results, the name, a table and the NumPy list."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef logged(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        print(\"call:\", fn.__name__, \"args:\", args, \"kwargs:\", kwargs)\n        return fn(*args, **kwargs)\n    return inner\ndef scale(x, factor=1):\n    return x * factor\nscale_logged = logged(scale)\nprint(\"result:\", scale_logged(6, factor=3))\nprint(\"result:\", scale_logged(4))\nprint(\"name:\", scale_logged.__name__)\nprint(pd.DataFrame({\"call\": [1, 2], \"result\": [18, 4]}).to_string(index=False))\nprint(\"numpy:\", np.array([scale_logged(6, factor=3), scale_logged(4)]).tolist())\nplt.close(\"all\")",
      "tip": "The log shows the name scale, the tuple of positional arguments and the dict of named arguments. The first call gives 18 and the second gives 4.",
      "output": "call: scale args: (6,) kwargs: {'factor': 3}\nresult: 18\ncall: scale args: (4,) kwargs: {}\nresult: 4\nname: scale\n call  result\n    1      18\n    2       4\ncall: scale args: (6,) kwargs: {'factor': 3}\ncall: scale args: (4,) kwargs: {}\nnumpy: [18, 4]"
    },
    "task": "Define {{fn:logged}} that returns an inner function which prints the wrapped function's name and its positional arguments, then returns the wrapped result. Define {{fn:add}} for two numbers, replace {{v:add}} with {{fn:logged}} applied to {{v:add}}, then print {{fn:add}} with {{n:2}} and {{n:3}}:\n{{out:add (2, 3)\\n5}}",
    "expected": "add (2, 3)\n5",
    "hint": "Inside inner write print(fn.__name__, args). Use the long form add = logged(add).",
    "require": {
      "re": /def logged/,
      "message": "Write logged(fn) with an inner function that prints the function name and args."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "counting wrapper calls",
    "ref": {
      "title": "a counting wrapper",
      "text": "A counting wrapper keeps a counter in a dict and adds one each time the wrapped function is called. The counter lives outside inner, so it survives between calls.",
      "code": "calls[\"count\"] += 1\nreturn fn(*args, **kwargs)",
      "line": "A counting wrapper keeps a counter in a dict and adds one each time the wrapped function is…"
    },
    "lesson": {
      "lead": "A counting wrapper keeps a counter in a dict and adds one each time the wrapped function is called. The counter lives outside inner, so it survives between calls.",
      "steps": [
        "Define counted(fn) with calls = {\"count\": 0} and inner(*args, **kwargs) that adds one, calls fn, prints call count and result, and returns result. Set inner.calls = calls and return inner.",
        "Define double(x) returning x * 2 and set double_counted = counted(double).",
        "Call it with 1, 2 and 3. Print the total calls, the values, the name, a table and the NumPy list."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef counted(fn):\n    calls = {\"count\": 0}\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        calls[\"count\"] += 1\n        result = fn(*args, **kwargs)\n        print(\"call\", calls[\"count\"], \"to\", fn.__name__, \"->\", result)\n        return result\n    inner.calls = calls\n    return inner\ndef double(x):\n    return x * 2\ndouble_counted = counted(double)\nprint(\"values:\", double_counted(1), double_counted(2), double_counted(3))\nprint(\"total calls:\", double_counted.calls[\"count\"])\nprint(\"name:\", double_counted.__name__)\nprint(pd.DataFrame({\"call\": [1, 2, 3], \"value\": [2, 4, 6]}).to_string(index=False))\nprint(\"numpy:\", np.array([double_counted(1), double_counted(2), double_counted(3)]).tolist())\nplt.close(\"all\")",
      "tip": "Each call increases the same count dict, so the wrapper prints call 1, call 2, call 3 and the total is 3. The numpy line makes three more calls, so total calls after it would be 6.",
      "output": "call 1 to double -> 2\ncall 2 to double -> 4\ncall 3 to double -> 6\nvalues: 2 4 6\ntotal calls: 3\nname: double\n call  value\n    1      2\n    2      4\n    3      6\ncall 4 to double -> 2\ncall 5 to double -> 4\ncall 6 to double -> 6\nnumpy: [2, 4, 6]"
    },
    "task": "Define a counter dict {{v:calls}} outside the wrapper. Write {{fn:counted}} whose inner function adds one to {{v:calls}} under the wrapped function's name, prints {{s:\"call\"}} and that count, then returns the wrapped result. Define {{fn:ping}} returning {{s:\"pong\"}}, replace {{v:ping}} with {{fn:counted}} applied to {{v:ping}}, and call {{fn:ping}} twice without printing the return:\n{{out:call 1\\ncall 2}}",
    "expected": "call 1\ncall 2",
    "hint": "Use calls[name] = calls.get(name, 0) + 1, then print(\"call\", calls[name]).",
    "require": {
      "re": /def counted/,
      "message": "Write counted(fn) with an inner function that increments calls and prints the count."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "refuse bad input",
    "ref": {
      "title": "a wrapper that refuses bad input",
      "text": "A wrapper can check arguments before calling the function. If an argument is bad, raise ValueError with a clear message.",
      "code": "if not isinstance(value, (int, float)) or value <= 0:\n    raise ValueError(\"need a positive number\")",
      "line": "A wrapper can check arguments before calling the function"
    },
    "lesson": {
      "lead": "A wrapper can check arguments before calling the function. If an argument is bad, raise ValueError with a clear message. A try and except block can catch that message.",
      "steps": [
        "Define positive(fn) with @wraps(fn) and inner(*args, **kwargs). Take value = args[0]; raise ValueError(\"need a positive number\") when it is not an int or float or is <= 0; else return fn(*args, **kwargs).",
        "Define root(value) returning round(value ** 0.5, 2) and set safe_root = positive(root).",
        "Print safe_root(9), catch the error from safe_root(-4) and print refused, then print name, a table and the NumPy value."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef positive(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        value = args[0]\n        if not isinstance(value, (int, float)) or value <= 0:\n            raise ValueError(\"need a positive number\")\n        return fn(*args, **kwargs)\n    return inner\ndef root(value):\n    return round(value ** 0.5, 2)\nsafe_root = positive(root)\nprint(\"good:\", safe_root(9))\ntry:\n    print(safe_root(-4))\nexcept ValueError as shawl:\n    print(\"refused:\", shawl)\nprint(\"name:\", safe_root.__name__)\nprint(pd.DataFrame({\"call\": [\"good\", \"bad\"], \"value\": [9, -4]}).to_string(index=False))\nprint(\"numpy:\", np.array([safe_root(9)]).tolist())\nplt.close(\"all\")",
      "tip": "The wrapper checks args[0] before calling root. Nine passes and gives 3.0. Minus four is refused before root runs, with the clear message need a positive number.",
      "output": "good: 3.0\nrefused: need a positive number\nname: root\ncall  value\ngood      9\n bad     -4\nnumpy: [3.0]"
    },
    "task": "Write a wrapper {{fn:positive}} that raises {{fn:ValueError}} with the message {{s:\"must be positive\"}} when its number is below or equal to zero, and otherwise returns the wrapped result. Decorate {{fn:half}} that divides its input by {{n:2}}, print {{fn:half}} with {{n:8}}, then catch {{fn:ValueError}} from {{fn:half}} with {{n:-2}} and print the error message:\n{{out:4.0\\nmust be positive}}",
    "expected": "4.0\nmust be positive",
    "hint": "In inner check if args[0] <= 0: raise ValueError(\"must be positive\"). half(8) gives 4.0.",
    "require": {
      "re": /raise\s+ValueError/,
      "message": "Check the input inside the wrapper and raise ValueError for zero or negative numbers."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "caching wrapper",
    "ref": {
      "title": "a wrapper that caches",
      "text": "A caching wrapper stores each answer in a dict under its arguments. The next call with the same arguments returns the stored answer and counts a hit instead of doing the work again.",
      "code": "if args in cache:\n    hits[\"hits\"] += 1\n    return cache[args]",
      "line": "A caching wrapper stores each answer in a dict under its arguments"
    },
    "lesson": {
      "lead": "A caching wrapper stores each answer in a dict under its arguments. The next call with the same arguments returns the stored answer and counts a hit instead of doing the work again.",
      "steps": [
        "Define memo(fn) with cache = {}, hits = {\"hits\": 0, \"misses\": 0} and inner(*args) using @wraps(fn).",
        "On a hit add one to hits and return cache[args]. On a miss add one to misses, compute fn(*args), store it and return it. Set inner.stats = hits and inner.cache = cache.",
        "Define slow_add(a, b), wrap it, call with (2, 3), (2, 3), (4, 1). Print results, hits, misses, sorted keys, a table and the NumPy list."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef memo(fn):\n    cache = {}\n    hits = {\"hits\": 0, \"misses\": 0}\n    @wraps(fn)\n    def inner(*args):\n        if args in cache:\n            hits[\"hits\"] += 1\n            return cache[args]\n        hits[\"misses\"] += 1\n        value = fn(*args)\n        cache[args] = value\n        return value\n    inner.stats = hits\n    inner.cache = cache\n    return inner\ndef slow_add(a, b):\n    return a + b\nfast_add = memo(slow_add)\na = fast_add(2, 3)\nb = fast_add(2, 3)\nscarf = fast_add(4, 1)\nprint(\"results:\", a, b, scarf)\nprint(\"hits:\", fast_add.stats[\"hits\"], \"misses:\", fast_add.stats[\"misses\"])\nprint(\"keys:\", sorted(fast_add.cache.keys()))\nprint(pd.DataFrame({\"call\": [1, 2, 3], \"result\": [a, b, scarf]}).to_string(index=False))\nprint(\"numpy:\", np.array([a, b, scarf]).tolist())\nplt.close(\"all\")",
      "tip": "The first call is a miss and stores (2, 3) -> 5. The second call is a hit. The third call is a new miss for (4, 1), so hits is 1 and misses is 2.",
      "output": "results: 5 5 5\nhits: 1 misses: 2\nkeys: [(2, 3), (4, 1)]\n call  result\n    1       5\n    2       5\n    3       5\nnumpy: [5, 5, 5]"
    },
    "task": "Write a caching wrapper {{fn:memo}} with a dict {{v:cache}}. On a new argument it prints {{s:\"miss\"}} and stores the result; on a repeated argument it prints {{s:\"hit\"}} and returns the stored value. Decorate {{fn:double}} with {{fn:memo}} using the long form and print {{fn:double}} with {{n:5}} twice:\n{{out:miss\\n10\\nhit\\n10}}",
    "expected": "miss\n10\nhit\n10",
    "hint": "Use the argument as the dict key. Print miss before computing and hit before returning the stored value.",
    "require": {
      "re": /def memo/,
      "message": "Write memo(fn) with a cache dict and miss/hit prints."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "wrappers that work",
    "intro": "No new words. A wrapper checks a value and raises an error when it is too small.",
    "task": "Write a wrapper {{fn:guarded}} using {{fn:functools.wraps}} that prints {{s:\"checking\"}}, raises {{fn:ValueError}} with a short message you choose when its input is below {{n:0}}, and otherwise returns the wrapped result. Decorate {{fn:square}} with {{fn:guarded}}, print {{fn:square}} with a positive number you pick, then catch {{fn:ValueError}} from {{fn:square}} with a negative number and print the error message. Pick your own numbers and message.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*wraps\s*\()(?=[\s\S]*raise\s+ValueError)/,
      "message": "Use functools.wraps, print checking, and raise ValueError for negative inputs."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "stacking order",
    "ref": {
      "title": "stacking two decorators and the order they run",
      "text": "When two decorators stack, the one written on top runs its before code first and its after code last. The one closest to the function runs first around the function body.",
      "code": "stacked = top(bottom(job))",
      "line": "When two decorators stack, the one written on top runs its before code first and its after…"
    },
    "lesson": {
      "lead": "When two decorators stack, the one written on top runs its before code first and its after code last. The one closest to the function runs first around the function body.",
      "steps": [
        "Define top(fn) and bottom(fn), each with @wraps(fn) and wrapper(*args, **kwargs). Before the call append a stage to stages, after the call append the matching after stage.",
        "Define job(x) that appends \"job\" to stages and returns x * 3.",
        "Set stacked = top(bottom(job)), call stacked(4), then print the result, stages order, a table and the NumPy value."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nstages = []\ndef top(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        stages.append(\"top before\")\n        result = fn(*args, **kwargs)\n        stages.append(\"top after\")\n        return result\n    return wrapper\ndef bottom(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        stages.append(\"bottom before\")\n        result = fn(*args, **kwargs)\n        stages.append(\"bottom after\")\n        return result\n    return wrapper\ndef job(x):\n    stages.append(\"job\")\n    return x * 3\nstacked = top(bottom(job))\nresult = stacked(4)\nprint(\"result:\", result)\nprint(\"order:\", stages)\nprint(pd.DataFrame({\"step\": range(1, len(stages) + 1), \"stage\": stages}).to_string(index=False))\nprint(\"numpy:\", np.array([result]).tolist())\nplt.close(\"all\")",
      "tip": "top wraps bottom(job), so top before runs first, then bottom before, then job, then bottom after, then top after. The result is 12.",
      "output": "result: 12\norder: ['top before', 'bottom before', 'job', 'bottom after', 'top after']\n step         stage\n    1    top before\n    2 bottom before\n    3           job\n    4  bottom after\n    5     top after\nnumpy: [12]"
    },
    "task": "Define two wrappers {{fn:first}} and {{fn:second}}. Each prints its own name plus {{s:\" before\"}} before calling the wrapped function and {{s:\" after\"}} after. Define {{fn:work}} that prints {{s:\"work\"}}. Replace {{v:work}} with {{fn:first}} applied to {{fn:second}} applied to {{v:work}}, then call {{fn:work}}:\n{{out:first before\\nsecond before\\nwork\\nsecond after\\nfirst after}}",
    "expected": "first before\nsecond before\nwork\nsecond after\nfirst after",
    "hint": "The outer wrapper first runs first. Replace work = first(second(work)), then call work().",
    "require": {
      "re": /first\s*\(\s*second\s*\(\s*work\s*\)\s*\)/,
      "message": "Stack first on the outside and second on the inside, then call work()."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "@ short form",
    "ref": {
      "title": "the @ short form vs the long form",
      "text": "Putting @decorator above def is the short form. Python applies the decorator to the function and binds the result to the same name.",
      "code": "@add_bang\ndef short_form(text):\n    return text",
      "line": "Putting @decorator above def is the short form"
    },
    "lesson": {
      "lead": "Putting @decorator above def is the short form. Python applies the decorator to the function and binds the result to the same name. It is the same as writing name = decorator(name) by hand.",
      "steps": [
        "Define add_bang(fn) with @wraps(fn) returning fn(*args, **kwargs) + \"!\".",
        "Define plain(text) returning text. Set long_form = add_bang(plain). Use @add_bang on short_form(text) returning text.",
        "Print both results, both names, the same-output check, a table and the NumPy length."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef add_bang(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs) + \"!\"\n    return wrapper\ndef plain(text):\n    return text\nlong_form = add_bang(plain)\n@add_bang\ndef short_form(text):\n    return text\nprint(\"long:\", long_form(\"hi\"), \"short:\", short_form(\"hi\"))\nprint(\"names:\", long_form.__name__, short_form.__name__)\nprint(\"same output:\", long_form(\"hi\") == short_form(\"hi\"))\nprint(pd.DataFrame({\"form\": [\"long\", \"short\"], \"result\": [long_form(\"hi\"), short_form(\"hi\")]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(long_form(\"hi\")), len(short_form(\"hi\"))]).tolist())\nplt.close(\"all\")",
      "tip": "Both forms produce the same wrapped function. The names stay plain and short_form because add_bang uses wraps.",
      "output": "long: hi! short: hi!\nnames: plain short_form\nsame output: True\n form result\n long    hi!\nshort    hi!\nnumpy: [3, 3]"
    },
    "task": "Define a decorator {{fn:loud}} that returns an inner function returning the wrapped result in capitals. Use the @ form above {{fn:greet}}, which returns {{s:\"hello\"}}, then print {{fn:greet}}:\n{{out:hello}}",
    "expected": "hello",
    "hint": "Write @loud on the line above def greet():. loud returns inner, and inner calls fn then uses upper().",
    "require": {
      "re": /@loud/,
      "message": "Put @loud above def greet() and return the result in capitals."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "decorating args",
    "ref": {
      "title": "decorating a function with arguments",
      "text": "A wrapper must accept the arguments of the function it wraps. Use *args and **kwargs in inner and pass them on, so functions with any number of positional or named arguments still work.",
      "code": "@announce\ndef area(width, height):\n    return width * height",
      "line": "A wrapper must accept the arguments of the function it wraps"
    },
    "lesson": {
      "lead": "A wrapper must accept the arguments of the function it wraps. Use *args and **kwargs in inner and pass them on, so functions with any number of positional or named arguments still work.",
      "steps": [
        "Define announce(fn) with @wraps(fn) and inner(*args, **kwargs) that prints \"about to call\", fn.__name__ and returns fn(*args, **kwargs).",
        "Use @announce on area(width, height) returning width * height and on label(name, prefix=\"id\") returning prefix + \":\" + name.",
        "Call area(3, 4) and label(\"r1\", prefix=\"row\"). Print results, names, a table and the NumPy area."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef announce(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        print(\"about to call\", fn.__name__)\n        return fn(*args, **kwargs)\n    return inner\n@announce\ndef area(width, height):\n    return width * height\n@announce\ndef label(name, prefix=\"id\"):\n    return prefix + \":\" + name\nprint(\"area:\", area(3, 4))\nprint(\"label:\", label(\"r1\", prefix=\"row\"))\nprint(\"names:\", area.__name__, label.__name__)\nprint(pd.DataFrame({\"call\": [\"area\", \"label\"], \"result\": [\"12\", \"row:r1\"]}).to_string(index=False))\nprint(\"numpy:\", np.array([area(3, 4)]).tolist())\nplt.close(\"all\")",
      "tip": "announce works for both functions because inner forwards *args and **kwargs. area receives two positional values; label receives one positional and one named value.",
      "output": "about to call area\narea: 12\nabout to call label\nlabel: row:r1\nnames: area label\n call result\n area     12\nlabel row:r1\nabout to call area\nnumpy: [12]"
    },
    "task": "Define a decorator {{fn:forward}} whose inner function accepts any positional and named arguments and passes them to the wrapped function. Put @{{fn:forward}} above {{fn:multiply}}, which multiplies two numbers. Print {{fn:multiply}} with {{n:3}} and {{n:4}}, then print {{fn:multiply}} with {{v:jacket}} set to {{n:2}} and {{v:a}} set to {{n:5}}:\n{{out:12\\n10}}",
    "expected": "12\n10",
    "hint": "Inside forward write def inner(*args, **kwargs): return fn(*args, **kwargs).",
    "require": {
      "re": /def inner\s*\(\s*\*args\s*,\s*\*\*kwargs\s*\)/,
      "message": "Forward both positional and named arguments with *args and **kwargs."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "decorator own argument",
    "ref": {
      "title": "a decorator that takes its own argument",
      "text": "To give a decorator an argument, add one more function around it. The outer function takes the setting and returns the real decorator.",
      "code": "@repeat(3)\ndef word(text):\n    return text.upper()",
      "line": "To give a decorator an argument, add one more function around it"
    },
    "lesson": {
      "lead": "To give a decorator an argument, add one more function around it. The outer function takes the setting and returns the real decorator. Then @repeat(3) uses a decorator built for three repeats.",
      "steps": [
        "Define repeat(times) that returns decor(fn). Inside decor, wrap fn with @wraps(fn) and inner(*args, **kwargs) that returns the result repeated times with spaces.",
        "Use @repeat(3) on word(text) returning text.upper() and @repeat(2) on tag(name) returning \"[\" + name + \"]\".",
        "Print both results, names, a table and the NumPy lengths."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef repeat(times):\n    def decor(fn):\n        @wraps(fn)\n        def inner(*args, **kwargs):\n            result = fn(*args, **kwargs)\n            return \" \".join([result] * times)\n        return inner\n    return decor\n@repeat(3)\ndef word(text):\n    return text.upper()\n@repeat(2)\ndef tag(name):\n    return \"[\" + name + \"]\"\nprint(\"word:\", word(\"go\"))\nprint(\"tag:\", tag(\"x\"))\nprint(\"names:\", word.__name__, tag.__name__)\nprint(pd.DataFrame({\"call\": [\"word\", \"tag\"], \"result\": [word(\"go\"), tag(\"x\")]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(word(\"go\")), len(tag(\"x\"))]).tolist())\nplt.close(\"all\")",
      "tip": "repeat(3) returns decor, and decor is the decorator that wraps word. Times lives in repeat, so word remembers three and tag remembers two.",
      "output": "word: GO GO GO\ntag: [x] [x]\nnames: word tag\ncall   result\nword GO GO GO\n tag  [x] [x]\nnumpy: [8, 7]"
    },
    "task": "Write a factory {{fn:repeat}} that takes a count {{v:sleeve}} and returns a decorator. The decorator calls the wrapped function {{v:sleeve}} times and returns the last result. Put it on {{fn:cheer}}, which prints your favourite short word once, using {{fn:repeat}} with {{n:3}}, then call {{fn:cheer}}.",
    "expected": "",
    "hint": "The outer repeat(sleeve) returns a decorator; that decorator returns inner, which loops range(sleeve) and calls fn each time.",
    "require": {
      "re": /(?=[\s\S]*def repeat)(?=[\s\S]*print\s*\()/,
      "message": "Write repeat(sleeve) as a decorator factory and call the decorated function."
    },
    "open": true
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "decorating a method",
    "ref": {
      "title": "decorating a class method",
      "text": "A decorator on a class method needs to accept self as the first argument. The wrapper forwards self and the other arguments to the method and returns its result.",
      "code": "@trace_method\ndef score(self, value):\n    return value * 2",
      "line": "A decorator on a class method needs to accept self as the first argument"
    },
    "lesson": {
      "lead": "A decorator on a class method needs to accept self as the first argument. The wrapper forwards self and the other arguments to the method and returns its result.",
      "steps": [
        "Define trace_method(fn) with @wraps(fn) and inner(self, *args, **kwargs) that prints \"method:\", fn.__name__ and returns fn(self, *args, **kwargs).",
        "Define class Model with __init__(self, kind) saving self.kind and @trace_method on score(self, value) returning value * 2.",
        "Make model = Model(\"linear\"), call model.score(4), then print the result, the kept method name, a table and the NumPy score."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef trace_method(fn):\n    @wraps(fn)\n    def inner(self, *args, **kwargs):\n        print(\"method:\", fn.__name__, \"on\", self.kind)\n        return fn(self, *args, **kwargs)\n    return inner\nclass Model:\n    def __init__(self, kind):\n        self.kind = kind\n    @trace_method\n    def score(self, value):\n        return value * 2\nmodel = Model(\"linear\")\nprint(\"score:\", model.score(4))\nprint(\"name kept:\", Model.score.__name__)\nprint(pd.DataFrame({\"kind\": [\"linear\"], \"score\": [model.score(4)]}).to_string(index=False))\nprint(\"numpy:\", np.array([model.score(4)]).tolist())\nplt.close(\"all\")",
      "tip": "The wrapper takes self plus the other arguments. It prints the method name and the model kind, then calls the original score with self and value.",
      "output": "method: score on linear\nscore: 8\nname kept: score\nmethod: score on linear\n  kind  score\nlinear      8\nmethod: score on linear\nnumpy: [8]"
    },
    "task": "Write a decorator {{fn:trace}} whose inner function accepts {{v:self}} and any other arguments, prints {{s:\"calling \"}} plus the method sheath, and returns the method result. Put @{{fn:trace}} above the method {{fn:greet}} of class {{fn:Greeter}}; the method takes {{v:sheath}} and returns {{s:\"hi \"}} plus {{v:sheath}}. Print the result of calling {{fn:greet}} with {{s:\"ada\"}} on a new {{fn:Greeter}}:\n{{out:calling greet\\nhi ada}}",
    "expected": "calling greet\nhi ada",
    "hint": "Inside trace write def inner(self, *args, **kwargs):, print the line, then return fn(self, *args, **kwargs).",
    "require": {
      "re": /def inner\s*\(\s*self/,
      "message": "Make the wrapper's inner function accept self first, then *args and **kwargs."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "stacks and forms",
    "intro": "No new words. A decorator factory makes decorators and stacks them with @.",
    "task": "Write a factory {{fn:tag}} that takes a word and returns a decorator. The decorator prints that word before calling the wrapped function. Use the @ form to stack {{fn:tag}} with two words you pick above a function that prints a third word you pick. Call the function. Pick your own three words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+tag\s*\([^)]*\))(?=[\s\S]*@tag\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write tag(word) as a decorator factory and stack it with the @ form."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "runs at definition",
    "ref": {
      "title": "a decorator runs at definition time",
      "text": "The decorator code runs right when Python reaches the def statement, not when the function is called. In a module, that happens at import time.",
      "code": "print(\"before def\")\n@register\ndef step(x):\n    return x + 2",
      "line": "The decorator code runs right when Python reaches the def statement, not when the function is…"
    },
    "lesson": {
      "lead": "The decorator code runs right when Python reaches the def statement, not when the function is called. In a module, that happens at import time. Inside inner, the function body runs only on a call.",
      "steps": [
        "Define register(fn) that prints \"decorating:\", fn.__name__, then returns fn unchanged.",
        "Print \"before def\", use @register on step(x) returning x + 2, then print \"after def\".",
        "Call step(3) and print \"call:\", step(3). Print the events table and the NumPy list."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nevents = []\ndef register(fn):\n    print(\"decorating:\", fn.__name__)\n    events.append(\"decorate:\" + fn.__name__)\n    return fn\nprint(\"before def\")\nevents.append(\"before\")\n@register\ndef step(x):\n    return x + 2\nprint(\"after def\")\nevents.append(\"after\")\nprint(\"call:\", step(3))\nprint(pd.DataFrame({\"step\": range(1, len(events) + 1), \"event\": events}).to_string(index=False))\nprint(\"numpy:\", np.array([step(3)]).tolist())\nplt.close(\"all\")",
      "tip": "decorating: step appears between before def and after def, before step is ever called. The event list records the same order.",
      "output": "before def\ndecorating: step\nafter def\ncall: 5\n step         event\n    1        before\n    2 decorate:step\n    3         after\nnumpy: [5]"
    },
    "task": "Define {{fn:register}} that prints {{s:\"defined \"}} plus the function's name and returns the function unchanged. Put @{{fn:register}} above {{fn:hi}}, which returns {{s:\"hello\"}}, without calling {{fn:hi}}. Then print {{s:\"after\"}}:\n{{out:defined hi\\nafter}}",
    "expected": "defined hi\nafter",
    "hint": "The decorator runs when Python reaches def. print(\"defined\", fn.__name__) happens before print(\"after\").",
    "require": {
      "re": /@register/,
      "message": "Use @register above hi and let the decorator print when the function is defined."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "decorator on pipeline step",
    "ref": {
      "title": "a decorator on a pipeline step",
      "text": "A pipeline step often needs a small report around its work. A decorator factory takes a stage name and wraps each step, so you can add a line of output without editing the step body.",
      "code": "@stage(\"clean\")\ndef clean(rows):\n    return [mask.strip() for mask in rows]",
      "line": "A pipeline step often needs a small report around its work"
    },
    "lesson": {
      "lead": "A pipeline step often needs a small report around its work. A decorator factory takes a stage name and wraps each step, so you can add a line of output without editing the step body.",
      "steps": [
        "Define stage(label) that returns decor(fn). Inside decor, use @wraps(fn) and inner(rows) that sets result = fn(rows), prints \"stage\", label, \"->\", result and returns result.",
        "Use @stage(\"clean\") on clean(rows) removing spaces, and @stage(\"count\") on count(rows) returning len(rows).",
        "Run count(clean([\"a\", \"b\"])) and print the result, names, a table and the NumPy count."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef stage(label):\n    def decor(fn):\n        @wraps(fn)\n        def inner(rows):\n            result = fn(rows)\n            print(\"stage\", label, \"->\", result)\n            return result\n        return inner\n    return decor\n@stage(\"clean\")\ndef clean(rows):\n    return [veil.strip() for veil in rows]\n@stage(\"count\")\ndef count(rows):\n    return len(rows)\nrows = clean([\" a \", \" b \"])\nprint(\"count:\", count(rows))\nprint(\"names:\", clean.__name__, count.__name__)\nprint(pd.DataFrame({\"stage\": [\"clean\", \"count\"], \"output\": [str(rows), str(len(rows))]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(rows)]).tolist())\nplt.close(\"all\")",
      "tip": "Each step runs its body, then prints one line with its stage label and its output. The result passes on to the next step unchanged.",
      "output": "stage clean -> ['a', 'b']\nstage count -> 2\ncount: 2\nnames: clean count\nstage     output\nclean ['a', 'b']\ncount          2\nnumpy: [2]"
    },
    "task": "Write a factory {{fn:stage}} that takes a stage name and returns a decorator. The decorator prints {{s:\"stage: \"}} plus the stage name before calling the function. Use @{{fn:stage}} to decorate {{fn:clean}} with {{s:\"clean\"}} and {{fn:score}} with {{s:\"score\"}}. {{fn:clean}} strips and lowercases each word in a list; {{fn:score}} returns the number of words. Run {{fn:clean}} on a list holding {{s:\"  turnip \"}} and {{s:\"cabbage\"}}, pass the result to {{fn:score}}, then print the cleaned list and the score:\n{{out:stage: clean\\nstage: score\\n['turnip', 'cabbage']\\n2}}",
    "expected": "stage: clean\nstage: score\n['turnip', 'cabbage']\n2",
    "hint": "clean(words) returns [w.strip().lower() for w in words]; score(words) returns len(words). Each wrapper prints its stage, then returns fn(*args).",
    "require": {
      "re": /def stage/,
      "message": "Write stage(name) as a decorator factory and decorate clean and score with it."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "wraps keeps docstring",
    "ref": {
      "title": "wraps keeps the docstring too",
      "text": "wraps copies the docstring as well as the name. Help text and documentation tools then show the original function docstring instead of the wrapper docstring.",
      "code": "def mean(values):\n    \"\"\"Average of a list of numbers.\"\"\"",
      "line": "Wraps copies the docstring as well as the name"
    },
    "lesson": {
      "lead": "functools.wraps copies the docstring as well as the name. Help text and documentation tools then show the original function docstring instead of the wrapper docstring.",
      "steps": [
        "Define keep_doc(fn) with @wraps(fn) on inner returning fn(*args, **kwargs).",
        "Define mean(values) with docstring \"Average of a list of numbers.\" returning sum(values) / len(values), and set wrapped = keep_doc(mean).",
        "Print the wrapper name, the wrapper doc, the result, the same-doc check, a table and the NumPy mean."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef keep_doc(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return inner\ndef mean(values):\n    \"\"\"Average of a list of numbers.\"\"\"\n    return sum(values) / len(values)\nwrapped = keep_doc(mean)\nprint(\"name:\", wrapped.__name__)\nprint(\"doc:\", wrapped.__doc__)\nprint(\"result:\", wrapped([2, 4, 6]))\nprint(\"doc kept:\", wrapped.__doc__ == mean.__doc__)\nprint(pd.DataFrame({\"call\": [\"wrapped\"], \"result\": [wrapped([2, 4, 6])]}).to_string(index=False))\nprint(\"numpy:\", np.array([np.mean([2, 4, 6])]).tolist())\nplt.close(\"all\")",
      "tip": "wrapped.__doc__ equals the mean docstring, so anyone reading help on the wrapper sees what the function does.",
      "output": "name: mean\ndoc: Average of a list of numbers.\nresult: 4.0\ndoc kept: True\n   call  result\nwrapped     4.0\nnumpy: [4.0]"
    },
    "task": "Define a decorator {{fn:logged}} using {{fn:functools.wraps}}. Put it above {{fn:area}}, which has the docstring {{s:\"area of a rectangle\"}} and returns width times height. Print {{v:area.__doc__}} and the result of {{fn:area}} with {{n:3}} and {{n:4}}:\n{{out:area of a rectangle\\n12}}",
    "expected": "area of a rectangle\n12",
    "hint": "Write the docstring on the first line inside area. @wraps(fn) copies it to the wrapper.",
    "require": {
      "re": /wraps\s*\(/,
      "message": "Use functools.wraps on the wrapper and print area.__doc__."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "return value unchanged",
    "ref": {
      "title": "a wrapper returns the value unchanged",
      "text": "A wrapper can inspect a result and still return the exact same object. It must not round, convert or copy the value unless that is the goal.",
      "code": "result = fn(*args, **kwargs)\nprint(\"kept type:\", type(result).__name__)\nreturn result",
      "line": "A wrapper can inspect a result and still return the exact same object"
    },
    "lesson": {
      "lead": "A wrapper can inspect a result and still return the exact same object. It must not round, convert or copy the value unless that is the goal. Check that the type is the same as the unwrapped call.",
      "steps": [
        "Define keep_result(fn) with @wraps(fn) and inner(*args, **kwargs) that sets result = fn(*args, **kwargs), prints \"kept type:\", type(result).__name__ and returns result.",
        "Use @keep_result on total(values) returning int(np.sum(values)).",
        "Print wrapped([1, 2, 3, 4]), the type check, the plain check, a table and the NumPy sum."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef keep_result(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        result = fn(*args, **kwargs)\n        print(\"kept type:\", type(result).__name__)\n        return result\n    return inner\n@keep_result\ndef total(values):\n    return int(np.sum(values))\nout = total([1, 2, 3, 4])\nprint(\"out:\", out)\nprint(\"is int:\", isinstance(out, int))\nprint(\"same as plain:\", out == int(np.sum([1, 2, 3, 4])))\nprint(pd.DataFrame({\"call\": [\"total\"], \"result\": [out]}).to_string(index=False))\nprint(\"numpy:\", np.array([int(np.sum([1, 2, 3, 4]))]).tolist())\nplt.close(\"all\")",
      "tip": "The wrapper prints the type and returns the very same value. out is an int and equals the plain NumPy sum, 10.",
      "output": "kept type: int\nout: 10\nis int: True\nsame as plain: True\n call  result\ntotal      10\nnumpy: [10]"
    },
    "task": "Define a wrapper {{fn:observe}} whose inner function calls the wrapped function, prints {{s:\"seen\"}}, and returns the exact result without changing it. Put @{{fn:observe}} above {{fn:make_list}}, which returns a list from zero up to but not including {{v:casing}}. Print the result of {{fn:make_list}} with {{n:3}}:\n{{out:seen\\n[0, 1, 2]}}",
    "expected": "seen\n[0, 1, 2]",
    "hint": "Save result = fn(*args, **kwargs), print seen, then return result. make_list(casing) can return list(range(casing)).",
    "require": {
      "re": /return result/,
      "message": "Return the saved result unchanged from observe's inner function."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "decorator with option",
    "ref": {
      "title": "a decorator with an option",
      "text": "A decorator factory can take a text option such as a log prefix. Different functions can then get different prefixes from the same decorator code.",
      "code": "@prefix(\"log> \")\ndef message(x):\n    return x * 2",
      "line": "A decorator factory can take a text option such as a log prefix"
    },
    "lesson": {
      "lead": "A decorator factory can take a text option such as a log prefix. Different functions can then get different prefixes from the same decorator code.",
      "steps": [
        "Define prefix(text) that returns decor(fn). Inside decor, use @wraps(fn) and inner(*args, **kwargs) that sets result = fn(*args, **kwargs), prints text + str(result) and returns result.",
        "Use @prefix(\"log> \") on message(x) returning x * 2 and @prefix(\"err> \") on alert(x) returning \"bad \" + str(x).",
        "Print the results, names, a table and the NumPy message."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef prefix(text):\n    def decor(fn):\n        @wraps(fn)\n        def inner(*args, **kwargs):\n            result = fn(*args, **kwargs)\n            print(text + str(result))\n            return result\n        return inner\n    return decor\n@prefix(\"log> \")\ndef message(x):\n    return x * 2\n@prefix(\"err> \")\ndef alert(x):\n    return \"bad \" + str(x)\nprint(\"message:\", message(3))\nprint(\"alert:\", alert(7))\nprint(\"names:\", message.__name__, alert.__name__)\nprint(pd.DataFrame({\"call\": [\"message\", \"alert\"], \"result\": [message(3), alert(7)]}).to_string(index=False))\nprint(\"numpy:\", np.array([message(3)]).tolist())\nplt.close(\"all\")",
      "tip": "The prefix text is fixed when the decorator is built. message logs with log> and alert logs with err>.",
      "output": "log> 6\nmessage: 6\nerr> bad 7\nalert: bad 7\nnames: message alert\nlog> 6\nerr> bad 7\n   call result\nmessage      6\n  alert  bad 7\nlog> 6\nnumpy: [6]"
    },
    "task": "Write a factory {{fn:prefix}} that takes a text prefix and returns a decorator. The decorator returns a new function that puts the prefix in front of the wrapped function's result. Decorate {{fn:greet}}, which returns {{s:\"hi \"}} plus a name, with {{fn:prefix}} given {{s:\"note: \"}}, then print {{fn:greet}} with {{s:\"ada\"}}:\n{{out:note: hi ada}}",
    "expected": "note: hi ada",
    "hint": "prefix(text) returns deco(fn); deco returns inner returning text + fn(*args, **kwargs).",
    "require": {
      "re": /def prefix/,
      "message": "Write prefix(text) as a decorator factory and decorate greet with it."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "decorator tools",
    "intro": "No new words. A decorator can count calls under the wrapped function name.",
    "task": "Write a decorator {{fn:audit}} using {{fn:functools.wraps}}. Its inner function prints the wrapped function's name, adds one to {{v:husk}} under that name, and returns the wrapped result. Decorate a function of your choice that returns a value you pick; print the decorated result twice with two values you pick, then print {{v:husk}}. Choose your own function name and values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*wraps\s*\()(?=[\s\S]*husk\s*\[)/,
      "message": "Use functools.wraps and count each call in husk under the function name."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "cache key args",
    "ref": {
      "title": "the cache key comes from the arguments",
      "text": "A memo wrapper uses the argument tuple as the dictionary key. Each new tuple prints miss and stores its value; a repeated tuple prints hit and returns the stored value.",
      "code": "key = tuple(args)\nif key in cache:",
      "line": "A memo wrapper uses the argument tuple as the dictionary key"
    },
    "lesson": {
      "lead": "A memo wrapper uses the argument tuple as the dictionary key. Each new tuple prints miss and stores its value; a repeated tuple prints hit and returns the stored value.",
      "steps": [
        "Define memo(fn) with cache = {} and @wraps(fn) inner(*args): build key = tuple(args). On a hit print \"hit\", key and return cache[key]. On a miss compute fn(*args), store it, print \"miss\", key and return it.",
        "Use @memo on power(base, exp) returning base ** exp.",
        "Call power(2, 3), power(2, 3), power(3, 2), power(2, 3). Print results, keys, entries, a table and the NumPy list."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef memo(fn):\n    cache = {}\n    @wraps(fn)\n    def inner(*args):\n        key = tuple(args)\n        if key in cache:\n            print(\"hit\", key)\n            return cache[key]\n        value = fn(*args)\n        cache[key] = value\n        print(\"miss\", key)\n        return value\n    inner.cache = cache\n    return inner\n@memo\ndef power(base, exp):\n    return base ** exp\nresults = [power(2, 3), power(2, 3), power(3, 2), power(2, 3)]\nprint(\"results:\", results)\nprint(\"keys:\", sorted(power.cache.keys()))\nprint(\"entries:\", len(power.cache))\nprint(pd.DataFrame({\"call\": [1, 2, 3, 4], \"result\": results}).to_string(index=False))\nprint(\"numpy:\", np.array(results).tolist())\nplt.close(\"all\")",
      "tip": "The key is the whole argument tuple, so (2, 3) and (3, 2) are different entries. The fourth call repeats (2, 3), so it is a hit.",
      "output": "miss (2, 3)\nhit (2, 3)\nmiss (3, 2)\nhit (2, 3)\nresults: [8, 8, 9, 8]\nkeys: [(2, 3), (3, 2)]\nentries: 2\n call  result\n    1       8\n    2       8\n    3       9\n    4       8\nnumpy: [8, 8, 9, 8]"
    },
    "task": "Write a caching wrapper {{fn:memo}} that keys its dict by the pair of arguments {{s:\"(a, b)\"}}. It prints {{s:\"miss\"}} and stores the result on a new pair, or prints {{s:\"hit\"}} and returns the stored value. Decorate {{fn:add}} with {{fn:memo}} and print {{fn:add}} with {{n:1}} and {{n:2}}, again with {{n:1}} and {{n:2}}, and with {{n:2}} and {{n:1}}:\n{{out:miss\\n3\\nhit\\n3\\nmiss\\n3}}",
    "expected": "miss\n3\nhit\n3\nmiss\n3",
    "hint": "Set key = (a, b); check if key in cache. add(a, b) returns a + b.",
    "require": {
      "re": /key\s*=\s*\(a,\s*b\)/,
      "message": "Use the argument pair (a, b) as the cache key."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "log result shape",
    "ref": {
      "title": "a wrapper that logs result shape",
      "text": "NumPy arrays and Pandas tables have a shape. A wrapper can print that shape after each step, so you can see how the data changes through a pipeline.",
      "code": "print(\"shape:\", result.shape)",
      "line": "NumPy arrays and Pandas tables have a shape"
    },
    "lesson": {
      "lead": "NumPy arrays and Pandas tables have a shape. A wrapper can print that shape after each step, so you can see how the data changes through a pipeline.",
      "steps": [
        "Define log_shape(fn) with @wraps(fn) and inner(*args, **kwargs) that sets result = fn(*args, **kwargs), prints \"shape:\", result.shape and returns result.",
        "Use @log_shape on add_column(df) that copies df, adds out[\"sum\"] = out[\"a\"] + out[\"b\"] and returns out. Use @log_shape on total_column(arr) returning arr * 2.",
        "Build df with a [1, 2, 3] and b [4, 5, 6]. Print the columns, the array result, a table and the NumPy result."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef log_shape(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        result = fn(*args, **kwargs)\n        print(\"shape:\", result.shape)\n        return result\n    return inner\n@log_shape\ndef add_column(df):\n    out = df.copy()\n    out[\"sum\"] = out[\"a\"] + out[\"b\"]\n    return out\n@log_shape\ndef total_column(arr):\n    return arr * 2\ndf = pd.DataFrame({\"a\": [1, 2, 3], \"b\": [4, 5, 6]})\ntable = add_column(df)\nprint(\"columns:\", list(table.columns))\narr = total_column(np.array([1, 2, 3]))\nprint(\"array:\", arr.tolist())\nprint(table.to_string(index=False))\nprint(\"numpy:\", np.array(arr).tolist())\nplt.close(\"all\")",
      "tip": "add_column receives a table with shape (3, 2) and returns one with shape (3, 3). total_column receives an array with shape (3,) and returns one with shape (3,).",
      "output": "shape: (3, 3)\ncolumns: ['a', 'b', 'sum']\nshape: (3,)\narray: [2, 4, 6]\n a  b  sum\n 1  4    5\n 2  5    7\n 3  6    9\nnumpy: [2, 4, 6]"
    },
    "task": "Make a function {{fn:make_grid}} that returns a NumPy array with {{n:2}} rows and {{n:3}} columns holding the numbers {{n:1}} to {{n:6}}. Put a wrapper {{fn:show_shape}} on it that calls the function, prints the result's {{v:shape}}, and returns it. Call the decorated function and print the sum of the returned array:\n{{out:(2, 3)\\n21}}",
    "expected": "(2, 3)\n21",
    "hint": "Inside show_shape save result = fn(*args, **kwargs), print(result.shape), return result. np.array([[1, 2, 3], [4, 5, 6]]) has shape (2, 3) and sum 21.",
    "require": {
      "re": /(?=[\s\S]*def show_shape)(?=[\s\S]*shape)/,
      "message": "Print the result shape inside the wrapper and return the result."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "guard empty input",
    "ref": {
      "title": "a wrapper that guards empty input",
      "text": "A guard wrapper checks its input before calling the function. If the list is empty, it prints a clear message and returns a safe default instead of failing.",
      "code": "if len(values) == 0:\n    print(\"empty input for total -> default 0\")\n    return 0",
      "line": "A guard wrapper checks its input before calling the function"
    },
    "lesson": {
      "lead": "A guard wrapper checks its input before calling the function. If the list is empty, it prints a clear message and returns a safe default instead of failing.",
      "steps": [
        "Define guard_empty(fn) with @wraps(fn) and inner(values). If len(values) == 0, print \"empty input for total -> default 0\" and return 0. Otherwise return fn(values).",
        "Use @guard_empty on total(values) returning int(np.sum(values)).",
        "Call total([1, 2, 3]) and total([]). Print both results, the kept name, a table and the NumPy sum."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef guard_empty(fn):\n    @wraps(fn)\n    def inner(values):\n        if len(values) == 0:\n            print(\"empty input for total -> default 0\")\n            return 0\n        return fn(values)\n    return inner\n@guard_empty\ndef total(values):\n    return int(np.sum(values))\nprint(\"total:\", total([1, 2, 3]))\nprint(\"empty:\", total([]))\nprint(\"name:\", total.__name__)\nprint(pd.DataFrame({\"call\": [\"full\", \"empty\"], \"result\": [total([1, 2, 3]), total([])]}).to_string(index=False))\nprint(\"numpy:\", int(np.sum([1, 2, 3])))\nplt.close(\"all\")",
      "tip": "The guard catches the empty list before np.sum runs. total([]) prints the message and returns the safe default 0, while total([1, 2, 3]) still gives 6.",
      "output": "total: 6\nempty input for total -> default 0\nempty: 0\nname: total\nempty input for total -> default 0\n call  result\n full       6\nempty       0\nnumpy: 6"
    },
    "task": "Write a guard wrapper {{fn:safe}} that prints {{s:\"nothing to score\"}} and returns {{n:0}} when its list argument is empty; otherwise it returns the wrapped function's result. Decorate {{fn:total}}, which returns the sum of a list, and print {{fn:total}} with an empty list and with a list holding {{n:3}} and {{n:4}}:\n{{out:nothing to score\\n0\\n7}}",
    "expected": "nothing to score\n0\n7",
    "hint": "Inside safe check if not args[0]: print the message and return 0. total(nums) returns sum(nums).",
    "require": {
      "re": /if not/,
      "message": "Check for an empty list inside the wrapper before calling the function."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "keep original function",
    "ref": {
      "title": "keep a handle on the original function",
      "text": "wraps stores the original function on the wrapper as __wrapped__. That lets you reach the unwrapped function when you need to compare or call it directly.",
      "code": "wrapped.__wrapped__ is add",
      "line": "Wraps stores the original function on the wrapper as __wrapped__"
    },
    "lesson": {
      "lead": "functools.wraps stores the original function on the wrapper as __wrapped__. That lets you reach the unwrapped function when you need to compare or call it directly.",
      "steps": [
        "Define keep(fn) with @wraps(fn) and inner(*args, **kwargs) returning fn(*args, **kwargs).",
        "Define add(a, b) returning a + b and set wrapped = keep(add).",
        "Print the wrapped result, the direct result from wrapped.__wrapped__, the same function check, the name, a table and the NumPy value."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef keep(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return inner\ndef add(a, b):\n    return a + b\nwrapped = keep(add)\nprint(\"wrapped:\", wrapped(2, 3))\nprint(\"direct:\", wrapped.__wrapped__(2, 3))\nprint(\"same function:\", wrapped.__wrapped__ is add)\nprint(\"name:\", wrapped.__name__)\nprint(pd.DataFrame({\"call\": [\"wrapped\", \"direct\"], \"result\": [wrapped(2, 3), wrapped.__wrapped__(2, 3)]}).to_string(index=False))\nprint(\"numpy:\", np.array([wrapped.__wrapped__(2, 3)]).tolist())\nplt.close(\"all\")",
      "tip": "wraps stores the original add function at wrapped.__wrapped__. Calling it directly skips the wrapper body and gives the same answer, 5.",
      "output": "wrapped: 5\ndirect: 5\nsame function: True\nname: add\n   call  result\nwrapped       5\n direct       5\nnumpy: [5]"
    },
    "task": "Define a decorator {{fn:logged}} using {{fn:functools.wraps}} that prints {{s:\"called\"}} and returns the wrapped result. Decorate {{fn:double}} with {{fn:logged}} and print {{fn:double}} with {{n:5}}. Then call the original function stored on {{v:double.__wrapped__}} with {{n:5}} and print the result:\n{{out:called\\n10\\n10}}",
    "expected": "called\n10\n10",
    "hint": "wraps stores the original on the wrapper as __wrapped__. Calling double.__wrapped__(5) skips the print.",
    "require": {
      "re": /__wrapped__/,
      "message": "Keep the original function with wraps and call it through double.__wrapped__."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "wrapper keeps answer",
    "ref": {
      "title": "a wrapper keeps the answer the same",
      "text": "A wrapper that only observes should not change the answer. Run the plain function and the wrapped function on the same inputs and compare the result lists.",
      "code": "plain_answers = [plain(x) for x in inputs]\nwrapped_answers = [traced(x) for x in inputs]",
      "line": "A wrapper that only observes should not change the answer"
    },
    "lesson": {
      "lead": "A wrapper that only observes should not change the answer. Run the plain function and the wrapped function on the same inputs and compare the result lists.",
      "steps": [
        "Define trace(fn) with @wraps(fn) and inner(x) that calls result = fn(x), prints \"call\", fn.__name__, x and returns result.",
        "Define plain_poly(x) returning x * x + 2 * x + 1 and set wrapped_poly = trace(plain_poly).",
        "Use inputs = [0, 1, 2, 3]. Compute both answer lists, print them, the same check, a table and the NumPy wrapped list."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef trace(fn):\n    @wraps(fn)\n    def inner(x):\n        result = fn(x)\n        print(\"call\", fn.__name__, x)\n        return result\n    return inner\ndef plain_poly(x):\n    return x * x + 2 * x + 1\nwrapped_poly = trace(plain_poly)\ninputs = [0, 1, 2, 3]\nplain_answers = [plain_poly(x) for x in inputs]\nwrapped_answers = [wrapped_poly(x) for x in inputs]\nprint(\"plain:\", plain_answers)\nprint(\"wrapped:\", wrapped_answers)\nprint(\"same answers:\", plain_answers == wrapped_answers)\nprint(pd.DataFrame({\"x\": inputs, \"plain\": plain_answers, \"wrapped\": wrapped_answers}).to_string(index=False))\nprint(\"numpy:\", np.array(wrapped_answers).tolist())\nplt.close(\"all\")",
      "tip": "The wrapper prints one call line for each input and returns the same value. Both lists are 1, 4, 9, 16 as the inputs go from 0 to 3.",
      "output": "call plain_poly 0\ncall plain_poly 1\ncall plain_poly 2\ncall plain_poly 3\nplain: [1, 4, 9, 16]\nwrapped: [1, 4, 9, 16]\nsame answers: True\n x  plain  wrapped\n 0      1        1\n 1      4        4\n 2      9        9\n 3     16       16\nnumpy: [1, 4, 9, 16]"
    },
    "task": "Write a wrapper {{fn:observe}} that prints {{s:\"seen\"}} and returns the wrapped result unchanged. Decorate {{fn:pairs}}, which returns a list holding {{s:\"a\"}} with {{n:1}} and {{s:\"b\"}} with {{n:2}} as tuples. Call the decorated function, then print whether its result equals the plain list:\n{{out:seen\\ntrue}}",
    "expected": "seen\ntrue",
    "hint": "Return result = fn(*args, **kwargs) after printing seen. Compare result == [(\"a\", 1), (\"b\", 2)].",
    "require": {
      "re": /def observe/,
      "message": "Print seen and return the original result without changing it."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "decorator patterns",
    "intro": "No new words. A decorator can retry a function once when the result is None.",
    "task": "Write a decorator {{fn:retry_once}} using {{fn:functools.wraps}}. It calls the wrapped function; if the result is None, it prints {{s:\"retry\"}} and calls the function once more. Put @{{fn:retry_once}} above a function {{fn:first_try}} that returns the next item from a list you make holding None and then a word you pick. Print the final result. Pick your own word.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*wraps\s*\()(?=[\s\S]*is\s+None)/,
      "message": "Use functools.wraps and retry the function once when its result is None."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end pipeline plain",
    "ref": {
      "title": "the end pipeline, plain",
      "text": "Build a small pipeline from three steps: clean rows, score rows and summarize scores. Run each step in order and print what passes between them.",
      "code": "cleaned = clean(rows)\nscores = score(cleaned)\ntotal = summarize(scores)",
      "line": "Build a small pipeline from three steps: clean rows, score rows and summarize scores"
    },
    "lesson": {
      "lead": "Build a small pipeline from three steps: clean rows, score rows and summarize scores. Run each step in order and print what passes between them.",
      "steps": [
        "Define clean(rows) returning rows with x > 0 as dicts with id and float x. Define score(rows) returning int(r[\"x\"] * 10) for each row. Define summarize(scores) returning sum(scores).",
        "Use rows = [{\"id\": \"r1\", \"x\": 2}, {\"id\": \"r2\", \"x\": 4}, {\"id\": \"r3\", \"x\": 6}].",
        "Run the three steps. Print clean rows, scores, total, steps, a table and the NumPy total."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean(rows):\n    return [{\"id\": r[\"id\"], \"x\": float(r[\"x\"])} for r in rows if r[\"x\"] > 0]\ndef score(rows):\n    return [int(r[\"x\"] * 10) for r in rows]\ndef summarize(scores):\n    return sum(scores)\nrows = [{\"id\": \"r1\", \"x\": 2}, {\"id\": \"r2\", \"x\": 4}, {\"id\": \"r3\", \"x\": 6}]\ncleaned = clean(rows)\nscores = score(cleaned)\ntotal = summarize(scores)\nprint(\"clean rows:\", len(cleaned))\nprint(\"scores:\", scores)\nprint(\"total:\", total)\nprint(\"steps:\", 3)\nprint(pd.DataFrame({\"id\": [r[\"id\"] for r in cleaned], \"x\": [r[\"x\"] for r in cleaned], \"score\": scores}).to_string(index=False))\nprint(\"numpy total:\", int(np.sum(scores)))\nplt.close(\"all\")",
      "tip": "Three clean rows become three scores 20, 40 and 60. summarize adds them to 120.",
      "output": "clean rows: 3\nscores: [20, 40, 60]\ntotal: 120\nsteps: 3\nid   x  score\nr1 2.0     20\nr2 4.0     40\nr3 6.0     60\nnumpy total: 120"
    },
    "task": "Build a three-step pipeline. {{fn:clean}} takes a list of words and returns them stripped and lowercased. {{fn:score}} returns the length of each word. {{fn:summarize}} returns the sum of those lengths. Run the steps on a list holding {{s:\"  carrot \"}}, {{s:\"pumpkin\"}} and {{s:\" carrot\"}}, then print the cleaned list, the scores and the total:\n{{out:['carrot', 'pumpkin', 'carrot']\\n[6, 7, 6]\\n19}}",
    "expected": "['carrot', 'pumpkin', 'carrot']\n[6, 7, 6]\n19",
    "hint": "clean(words) returns [w.strip().lower() for w in words]; score(words) returns [len(w) for w in words]; summarize(scores) returns sum(scores).",
    "require": {
      "re": /(?=[\s\S]*def clean)(?=[\s\S]*def score)(?=[\s\S]*def summarize)/,
      "message": "Define clean, score and summarize and run them in order."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end pipeline wrapped",
    "ref": {
      "title": "the end pipeline with one wrapped step",
      "text": "Wrap the score step with three layers: log, count and time. Each layer prints one line, so the pipeline still returns the same scores and total, and the five steps are easy to see.",
      "code": "@log_layer\n@count_layer\n@time_layer\ndef score(rows):\n    return [int(screen[\"x\"] * 10) for screen in rows]",
      "line": "Wrap the score step with three layers: log, count and time"
    },
    "lesson": {
      "lead": "Wrap the score step with three layers: log, count and time. Each layer prints one line, so the pipeline still returns the same scores and total, and the five steps are easy to see.",
      "steps": [
        "Define log_layer(fn) with @wraps(fn) and inner(*args, **kwargs) that sets result = fn(*args, **kwargs), prints \"log>\", fn.__name__, \"rows=\" + str(len(result)) and returns result.",
        "Define count_layer(fn) with calls = {\"count\": 0}; inner adds one, prints \"count> calls=\" + str(calls[\"count\"]) and returns result; set inner.calls = calls. Define time_layer(fn) with inner timing with time.perf_counter, setting bucket = \"fast\" if elapsed < 10 else \"slow\", printing \"time> bucket\", bucket and returning result.",
        "Define clean(rows) and summarize(scores) as before, and wrap score(rows) with @log_layer, @count_layer and @time_layer. Run the pipeline on rows x 2, 4, 6. Then make bars [\"1 clean\", \"2 score\", \"3 time\", \"4 count\", \"5 log\"] with heights [3, 3, 1, 1, 1], title \"Five steps: wrapped pipeline\" and ylabel \"count\". Save the figure to io.BytesIO and close it. Print clean rows, scores, total, layer lines, saved figure, closed, the table and the NumPy maximum."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef log_layer(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        result = fn(*args, **kwargs)\n        print(\"log>\", fn.__name__, \"rows=\" + str(len(result)))\n        return result\n    return inner\ndef count_layer(fn):\n    calls = {\"count\": 0}\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        calls[\"count\"] += 1\n        result = fn(*args, **kwargs)\n        print(\"count> calls=\" + str(calls[\"count\"]))\n        return result\n    inner.calls = calls\n    return inner\ndef time_layer(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        visor = time.perf_counter()\n        result = fn(*args, **kwargs)\n        shield = time.perf_counter()\n        elapsed = shield - visor\n        bucket = \"fast\" if elapsed < 10 else \"slow\"\n        print(\"time> bucket\", bucket)\n        return result\n    return inner\ndef clean(rows):\n    return [{\"id\": guard[\"id\"], \"x\": float(guard[\"x\"])} for guard in rows if guard[\"x\"] > 0]\n@log_layer\n@count_layer\n@time_layer\ndef score(rows):\n    return [int(guard[\"x\"] * 10) for guard in rows]\ndef summarize(scores):\n    return sum(scores)\nrows = [{\"id\": \"r1\", \"x\": 2}, {\"id\": \"r2\", \"x\": 4}, {\"id\": \"r3\", \"x\": 6}]\ncleaned = clean(rows)\nscores = score(cleaned)\ntotal = summarize(scores)\nlayer_lines = 3\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar([\"1 clean\", \"2 score\", \"3 time\", \"4 count\", \"5 log\"], [3, 3, 1, 1, 1])\nax.set_title(\"Five steps: wrapped pipeline\")\nax.set_ylabel(\"count\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"clean rows:\", len(cleaned))\nprint(\"scores:\", scores)\nprint(\"total:\", total)\nprint(\"layer lines:\", layer_lines)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.get_fignums())\nprint(pd.DataFrame({\"step\": [\"1 clean\", \"2 score\", \"3 time\", \"4 count\", \"5 log\"], \"count\": [3, 3, 1, 1, 1]}).to_string(index=False))\nprint(\"numpy max:\", max(scores))\nplt.close(\"all\")",
      "tip": "The stacked decorators run time inside count inside log, so the lines print time> bucket fast, count> calls=1 and log> score rows=3. Each layer adds one line. The figure is saved to memory and closed.",
      "output": "time> bucket fast\ncount> calls=1\nlog> score rows=3\nclean rows: 3\nscores: [20, 40, 60]\ntotal: 120\nlayer lines: 3\nsaved figure: True\nclosed: True\n   step  count\n1 clean      3\n2 score      3\n 3 time      1\n4 count      1\n  5 log      1\nnumpy max: 60"
    },
    "task": "Define a factory {{fn:layer}} that takes a name and returns a decorator printing {{s:\"layer: \"}} plus the name before calling the function. Define {{fn:clean}}, {{fn:score}} and {{fn:summarize}} as in the plain pipeline. Stack three {{fn:layer}} decorators above {{fn:score}}: {{s:\"time\"}} on top, then {{s:\"count\"}}, then {{s:\"log\"}}. Run the pipeline on the list holding {{s:\"  parsnip \"}} and {{s:\"shallot\"}}, then print the scores and the total:\n{{out:layer: time\\nlayer: count\\nlayer: log\\n[7, 7]\\n14}}",
    "expected": "layer: time\nlayer: count\nlayer: log\n[7, 7]\n14",
    "hint": "Stack @layer(\"time\"), @layer(\"count\") and @layer(\"log\") above score in that order. Each wrapper prints its layer then calls fn(*args, **kwargs).",
    "require": {
      "re": /@layer/,
      "message": "Stack three layer decorators above score with time on top, then count, then log."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end pipeline line",
    "ref": {
      "title": "the end pipeline summary line",
      "text": "Finish the wrapped pipeline with one summary line. It names the three layers and the final total, so a reader sees the whole run in one sentence.",
      "code": "print(\"summary: log + count + time -> total\", total)",
      "line": "Finish the wrapped pipeline with one summary line"
    },
    "lesson": {
      "lead": "Finish the wrapped pipeline with one summary line. It names the three layers and the final total, so a reader sees the whole run in one sentence.",
      "steps": [
        "Reuse log_layer, count_layer, time_layer, clean and summarize from lesson 38. Wrap score with @log_layer, @count_layer and @time_layer.",
        "Run rows x 2, 4, 6 through clean, score and summarize.",
        "Print clean rows, scores, layer lines, the summary line, total, a table and the NumPy total."
      ],
      "code": "import io\nimport time\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef log_layer(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        result = fn(*args, **kwargs)\n        print(\"log>\", fn.__name__, \"rows=\" + str(len(result)))\n        return result\n    return inner\ndef count_layer(fn):\n    calls = {\"count\": 0}\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        calls[\"count\"] += 1\n        result = fn(*args, **kwargs)\n        print(\"count> calls=\" + str(calls[\"count\"]))\n        return result\n    inner.calls = calls\n    return inner\ndef time_layer(fn):\n    @wraps(fn)\n    def inner(*args, **kwargs):\n        sieve = time.perf_counter()\n        result = fn(*args, **kwargs)\n        strainer = time.perf_counter()\n        elapsed = strainer - sieve\n        bucket = \"fast\" if elapsed < 10 else \"slow\"\n        print(\"time> bucket\", bucket)\n        return result\n    return inner\ndef clean(rows):\n    return [{\"id\": sifter[\"id\"], \"x\": float(sifter[\"x\"])} for sifter in rows if sifter[\"x\"] > 0]\n@log_layer\n@count_layer\n@time_layer\ndef score(rows):\n    return [int(sifter[\"x\"] * 10) for sifter in rows]\ndef summarize(scores):\n    return sum(scores)\nrows = [{\"id\": \"r1\", \"x\": 2}, {\"id\": \"r2\", \"x\": 4}, {\"id\": \"r3\", \"x\": 6}]\ncleaned = clean(rows)\nscores = score(cleaned)\ntotal = summarize(scores)\nprint(\"clean rows:\", len(cleaned))\nprint(\"scores:\", scores)\nprint(\"layer lines:\", 3)\nprint(\"summary: log + count + time -> total\", total)\nprint(\"total:\", total)\nprint(pd.DataFrame({\"id\": [sifter[\"id\"] for sifter in cleaned], \"score\": scores}).to_string(index=False))\nprint(\"numpy total:\", int(np.sum(scores)))\nplt.close(\"all\")",
      "tip": "The layers print their three lines, then one summary line reads summary: log + count + time -> total 120. The total is still 120.",
      "output": "time> bucket fast\ncount> calls=1\nlog> score rows=3\nclean rows: 3\nscores: [20, 40, 60]\nlayer lines: 3\nsummary: log + count + time -> total 120\ntotal: 120\nid  score\nr1     20\nr2     40\nr3     60\nnumpy total: 120"
    },
    "task": "Keep a list {{v:layers}} outside the decorators. Define a factory {{fn:layer}} that takes a name and returns a decorator which adds the name to {{v:layers}} and returns the wrapped result. Define {{fn:clean}}, {{fn:score}} and {{fn:summarize}} as before. Stack {{fn:layer}} with {{s:\"time\"}} on top, then {{s:\"count\"}}, then {{s:\"log\"}} above {{fn:score}}. Run the pipeline on a list holding {{s:\"  celery \"}} and {{s:\"pepper\"}}, print the scores, then print one summary line {{s:\"summary: \"}} followed by the layer names joined with {{s:\", \"}}, then {{s:\" -> total \"}} and the total:\n{{out:[6, 6]\\nsummary: time, count, log -> total 12}}",
    "expected": "[6, 6]\nsummary: time, count, log -> total 12",
    "hint": "layers.append(name) inside the wrapper. Print \"summary: \" + \", \".join(layers) + \" -> total \" + str(total).",
    "require": {
      "re": /layers\.append/,
      "message": "Append each layer name to layers inside its wrapper, then build the summary line."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "decorators exit",
    "intro": "No new words. Build a decorated pipeline with layer names, call counts and a docstring.",
    "task": "Build a decorated pipeline in one program. Define a factory {{fn:layer}} taking a name that returns a decorator using {{fn:functools.wraps}}; the wrapper prints the layer name, adds one to {{v:calls}} under the wrapped function's name, and returns the wrapped result unchanged. Decorate {{fn:clean}} with {{fn:layer}} for a layer name you pick; {{fn:clean}} strips and lowercases a list of words and has a docstring you write. Define {{fn:score}} that returns the lengths of the non-empty words and {{fn:total}} that sums them. Stack two {{fn:layer}} names you pick on {{fn:score}}. Run the pipeline on a list of your own words, print the scores, the total, {{v:calls}}, and the docstring of {{fn:clean}}. Pick your own words, layer names and docstring.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*wraps\s*\()(?=[\s\S]*__doc__)(?=[\s\S]*def\s+layer\s*\()/,
      "message": "Use a layer factory with wraps on clean and two stacked layers on score, count each call, and print the docstring."
    },
    "open": true
  }
];
