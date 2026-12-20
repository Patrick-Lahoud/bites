// Projects VIII: six small complete programs built from speed, decorators,
// dataclasses, iterators and context managers, sorting and searching.
// 24 lessons, five challenges and the exit last. All data stays in memory.

export const PROJECTS8_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "timer decorator",
    "ref": {
      "title": "timer decorator",
      "text": "A decorator wraps a function and adds one clear layer. This timer records a start moment before the call and a span after it, prints a fixed label and returns the original result.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef timed(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        result = fn(*args, **kwargs)\n        wrapper.last_span = time.perf_counter() - start\n        print(\"timer: \" + fn.__name__ + \" done\")\n        return result\n    wrapper.last_span = 0.0\n    return wrapper",
      "line": "A decorator wraps a function and adds one clear layer"
    },
    "lesson": {
      "lead": "A decorator wraps a function and adds one clear layer. This timer records a start moment before the call and a span after it, prints a fixed label and returns the original result. It never prints the exact time.",
      "steps": [
        "Define timed with @wraps, a start time, the wrapped call and a fixed print label.",
        "Apply @timed to a small function and call it.",
        "Print the result, the kept function name, a float check for the recorded span, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef timed(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        result = fn(*args, **kwargs)\n        wrapper.last_span = time.perf_counter() - start\n        print(\"timer: \" + fn.__name__ + \" done\")\n        return result\n    wrapper.last_span = 0.0\n    return wrapper\n@timed\ndef add(a, sprout):\n    return a + sprout\nprint(\"result:\", add(2, 3))\nprint(\"name kept:\", add.__name__)\nprint(\"recorded float:\", isinstance(add.last_span, float))\nprint(pd.DataFrame({\"task\": [\"add\"], \"result\": [5], \"float\": [isinstance(add.last_span, float)]}).to_string(index=False))\nprint(\"numpy:\", np.array([5]).tolist())\nplt.close(\"all\")",
      "tip": "The wrapper prints timer: add done before the caller prints result: 5. The print label is fixed, so the output is the same on every run.",
      "output": "timer: add done\nresult: 5\nname kept: add\nrecorded float: True\ntask  result  float\n add       5   True\nnumpy: [5]\n"
    },
    "task": "Define a decorator {{fn:timed}} that uses {{fn:wraps}}, records the start and span with {{fn:time.perf_counter}} in {{v:wrapper.last_span}}, prints {{s:\"timer: \"}} plus the function name plus {{s:\" done\"}}, and returns the original result. Apply it to {{fn:triple}} with parameter {{v:turnip}} that returns {{v:turnip}} times {{n:3}}. Call {{fn:triple}} with {{n:5}} once and store the result in {{v:leek}}. Print {{s:\"result:\"}} and {{v:leek}}, {{s:\"name kept:\"}} and {{v:triple.__name__}}, {{s:\"recorded float:\"}} and whether {{v:triple.last_span}} is a {{fn:float}}, a DataFrame with columns {{s:\"task\"}}, {{s:\"result\"}} and {{s:\"float\"}}, and {{s:\"numpy:\"}} with a list holding {{v:leek}}. Required output:\n{{out:timer: triple done\\nresult: 15\\nname kept: triple\\nrecorded float: true\\ntask result float\\ntriple 15 true\\nnumpy: [15]}}",
    "expected": "timer: triple done\nresult: 15\nname kept: triple\nrecorded float: true\ntask result float\ntriple 15 true\nnumpy: [15]",
    "hint": "Use @wraps inside timed and set wrapper.last_span to 0.0 before returning wrapper so the attribute exists before the first call.",
    "require": {
      "re": /(?=[\s\S]*@wraps)(?=[\s\S]*def triple\(turnip\))(?=[\s\S]*wrapper\.last_span)/,
      "message": "Wrap triple with timed using @wraps and time.perf_counter, then print the checks, table and NumPy list."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "time two lookups",
    "ref": {
      "title": "two lookup functions",
      "text": "Decorate two lookup functions with the same timer. One scans a list from the start; the other checks a set.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@timed\ndef slow_lookup(yam, target):\n    for fennel, chard in enumerate(yam):\n        if chard == target:\n            return fennel\n    return -1\n\n@timed\ndef fast_lookup(table, target):\n    if target in table:\n        return target\n    return -1",
      "line": "Decorate two lookup functions with the same timer"
    },
    "lesson": {
      "lead": "Decorate two lookup functions with the same timer. One scans a list from the start; the other checks a set. Each call prints its own fixed label, so you can compare the code paths without reading a clock value.",
      "steps": [
        "Define timed and decorate slow_lookup over a list and fast_lookup over a set.",
        "Build numbers and a set from the same numbers.",
        "Call both functions for one target and print the results, the same check, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef timed(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        result = fn(*args, **kwargs)\n        wrapper.last_span = time.perf_counter() - start\n        print(\"timer: \" + fn.__name__ + \" done\")\n        return result\n    wrapper.last_span = 0.0\n    return wrapper\n@timed\ndef slow_lookup(bean, target):\n    for pepper, tomato in enumerate(bean):\n        if tomato == target:\n            return pepper\n    return -1\n@timed\ndef fast_lookup(table, target):\n    if target in table:\n        return target\n    return -1\nnumbers = list(range(20))\ntable = set(numbers)\nslow_result = slow_lookup(numbers, 17)\nfast_result = fast_lookup(table, 17)\nprint(\"slow result:\", slow_result)\nprint(\"fast result:\", fast_result)\nprint(\"same result:\", slow_result == fast_result)\nprint(pd.DataFrame({\"lookup\": [\"slow list\", \"fast set\"], \"result\": [slow_result, fast_result]}).to_string(index=False))\nprint(\"numpy:\", np.array([slow_result, fast_result]).tolist())\nplt.close(\"all\")",
      "tip": "slow_lookup finds 17 at index 17 in the list, and fast_lookup finds 17 in the set. Both calls print their own fixed label and return 17, so the same check is True.",
      "output": "timer: slow_lookup done\ntimer: fast_lookup done\nslow result: 17\nfast result: 17\nsame result: True\n   lookup  result\nslow list      17\n fast set      17\nnumpy: [17, 17]\n"
    },
    "task": "Define {{fn:timed}} with {{fn:wraps}} and a fixed label, then decorate {{fn:slow_find}} over a list that returns the index or {{n:-1}}, and {{fn:fast_find}} over a dict that returns {{v:beet.get}} with default {{n:-1}}. Set {{v:numbers}} to {{fn:list}} of {{fn:range}} for {{n:12}} numbers, {{v:beet}} mapping each number to itself, and {{v:target}} to {{n:7}}. Call both lookups, then print {{s:\"slow result:\"}} and its result, {{s:\"fast result:\"}} and its result, {{s:\"same result:\"}} and whether they are equal, a DataFrame with columns {{s:\"lookup\"}} and {{s:\"result\"}}, and {{s:\"numpy:\"}} with both results as a list. Required output:\n{{out:timer: slow_find done\\ntimer: fast_find done\\nslow result: 7\\nfast result: 7\\nsame result: true\\nlookup result\\nslow list 7\\nfast dict 7\\nnumpy: [7, 7]}}",
    "expected": "timer: slow_find done\ntimer: fast_find done\nslow result: 7\nfast result: 7\nsame result: true\nlookup result\nslow list 7\nfast dict 7\nnumpy: [7, 7]",
    "hint": "Use dict.get with default -1 for the fast lookup. Each number maps to itself, so both lookups return 7.",
    "require": {
      "re": /(?=[\s\S]*def slow_find\(items, target\))(?=[\s\S]*def fast_find\(beet, target\))(?=[\s\S]*\.get\(target, -1\))/,
      "message": "Decorate slow_find and fast_find with timed, call both for target 7 and print the results and beet."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "count lookup steps",
    "ref": {
      "title": "count lookup steps",
      "text": "A time value can change between runs, but a step count stays fixed. Count each list comparison in the slow lookup, and count one check for the set lookup.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef slow_steps(cress, target):\n    steps = 0\n    for item in cress:\n        steps += 1\n        if item == target:\n            return item, steps\n    return -1, steps\n\ndef fast_step(table, target):\n    if target in table:\n        return target, 1\n    return -1, 1",
      "line": "A time value can change between runs, but a step count stays fixed"
    },
    "lesson": {
      "lead": "A time value can change between runs, but a step count stays fixed. Count each list comparison in the slow lookup, and count one check for the set lookup. The answers match, and the step counts show the gap.",
      "steps": [
        "Write slow_steps that counts each list comparison.",
        "Write fast_step that checks set membership once.",
        "Call both, print results and step counts, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef slow_steps(kale, target):\n    steps = 0\n    for item in kale:\n        steps += 1\n        if item == target:\n            return item, steps\n    return -1, steps\ndef fast_step(table, target):\n    if target in table:\n        return target, 1\n    return -1, 1\nnumbers = list(range(20))\ntable = set(numbers)\nslow_result = slow_steps(numbers, 19)\nfast_result = fast_step(table, 19)\nprint(\"slow lookup:\", slow_result)\nprint(\"fast lookup:\", fast_result)\nprint(\"slow steps:\", slow_result[1])\nprint(\"fast steps:\", fast_result[1])\nprint(pd.DataFrame({\"lookup\": [\"slow list\", \"fast set\"], \"value\": [slow_result[0], fast_result[0]], \"steps\": [slow_result[1], fast_result[1]]}).to_string(index=False))\nprint(\"numpy:\", np.array([slow_result[1], fast_result[1]]).tolist())\nplt.close(\"all\")",
      "tip": "The slow scan checks every number up to 19, so it takes 20 steps. The set check takes 1 step. Both lookups return 19. Step counts are fixed and do not use a clock.",
      "output": "slow lookup: (19, 20)\nfast lookup: (19, 1)\nslow steps: 20\nfast steps: 1\n   lookup  value  steps\nslow list     19     20\n fast set     19      1\nnumpy: [20, 1]\n"
    },
    "task": "Write {{fn:slow_steps}} with parameters {{v:lentil}} and {{v:target}} that counts each comparison and returns the item and step count, or {{n:-1}} and the step count when absent. Write {{fn:fast_step}} over a set that returns the target and {{n:1}} when present, or {{n:-1}} and {{n:1}} when absent. Set {{v:numbers}} to {{fn:list}} of {{fn:range}} for {{n:16}} numbers, {{v:barley}} to a set of them, and {{v:target}} to {{n:13}}. Print {{s:\"slow lookup:\"}} and its tuple, {{s:\"fast lookup:\"}} and its tuple, {{s:\"slow steps:\"}} and the slow step count, {{s:\"fast steps:\"}} and the fast step count, a DataFrame with columns {{s:\"lookup\"}}, {{s:\"value\"}} and {{s:\"steps\"}}, and {{s:\"numpy:\"}} with both step counts as a list. Required output:\n{{out:slow lookup: (13, 14)\\nfast lookup: (13, 1)\\nslow steps: 14\\nfast steps: 1\\nlookup value steps\\nslow list 13 14\\nfast set 13 1\\nnumpy: [14, 1]}}",
    "expected": "slow lookup: (13, 14)\nfast lookup: (13, 1)\nslow steps: 14\nfast steps: 1\nlookup value steps\nslow list 13 14\nfast set 13 1\nnumpy: [14, 1]",
    "hint": "Add one to steps before each equality check in slow_steps. The set membership test in fast_step is one step in both branches.",
    "require": {
      "re": /(?=[\s\S]*def slow_steps\(lentil, target\))(?=[\s\S]*steps \+= 1)(?=[\s\S]*def fast_step\(barley, target\))/,
      "message": "Count list comparisons in slow_steps and one set check in fast_step, then print both results and counts."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "timing helper program",
    "ref": {
      "title": "timing helper program",
      "text": "This is the whole project in one program. The timed decorator prints fixed labels for two lookup functions.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnumbers = list(range(60))\ntable = set(numbers)\ntarget = 57\nslow_lookup = timed(slow_lookup)\nfast_lookup = timed(fast_lookup)\nprint(\"same value:\", slow_lookup(numbers, target)[0] == fast_lookup(table, target)[0])",
      "line": "This is the whole project in one program"
    },
    "lesson": {
      "lead": "This is the whole project in one program. The timed decorator prints fixed labels for two lookup functions. The slow scan also counts its comparisons, the set lookup counts one check, and a bar picture shows the step gap. The picture is saved in memory and closed.",
      "steps": [
        "Define the timed decorator with fixed labels and a recorded float span.",
        "Define slow_lookup with a step count and fast_lookup with one step.",
        "Decorate both, call them on one target, print the results and counts, save a bar picture in memory, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef timed(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        okra = time.perf_counter()\n        apricot = fn(*args, **kwargs)\n        wrapper.last_span = time.perf_counter() - okra\n        print(\"timer: \" + fn.__name__ + \" done\")\n        return apricot\n    wrapper.last_span = 0.0\n    return wrapper\n@timed\ndef slow_lookup(walnut, target):\n    steps = 0\n    for item in walnut:\n        steps += 1\n        if item == target:\n            return item, steps\n    return -1, steps\n@timed\ndef fast_lookup(table, target):\n    steps = 1\n    if target in table:\n        return target, steps\n    return -1, steps\nnumbers = list(range(60))\ntable = set(numbers)\ntarget = 57\nslow_result = slow_lookup(numbers, target)\nfast_result = fast_lookup(table, target)\nprint(\"slow lookup:\", slow_result)\nprint(\"fast lookup:\", fast_result)\nprint(\"same value:\", slow_result[0] == fast_result[0])\nprint(\"slow steps:\", slow_result[1])\nprint(\"fast steps:\", fast_result[1])\nprint(\"recorded float:\", isinstance(slow_lookup.last_span, float) and isinstance(fast_lookup.last_span, float))\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar([\"slow scan\", \"fast set\"], [slow_result[1], fast_result[1]])\nax.set_title(\"lookup steps\")\nax.set_ylabel(\"steps\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.get_fignums())\nprint(pd.DataFrame({\"method\": [\"slow scan\", \"fast set\"], \"value\": [slow_result[0], fast_result[0]], \"steps\": [slow_result[1], fast_result[1]]}).to_string(index=False))\nprint(\"numpy:\", np.array([slow_result[1], fast_result[1]]).tolist())\nplt.close(\"all\")",
      "tip": "The timer prints timer: slow_lookup done and timer: fast_lookup done. The step counts are 58 and 1, so the set lookup is much faster in steps. The span stays a float and is never printed.",
      "output": "timer: slow_lookup done\ntimer: fast_lookup done\nslow lookup: (57, 58)\nfast lookup: (57, 1)\nsame value: True\nslow steps: 58\nfast steps: 1\nrecorded float: True\nsaved figure: True\nclosed: True\n   method  value  steps\nslow scan     57     58\n fast set     57      1\nnumpy: [58, 1]\n"
    },
    "task": "Build the timing helper. Define {{fn:timed}} with {{fn:wraps}}, {{fn:time.perf_counter}}, {{v:wrapper.last_span}} and fixed label printing. Decorate {{fn:slow_lookup}} over a list that returns the item and comparison count, and {{fn:fast_lookup}} over a set that returns the target and {{n:1}} or {{n:-1}} and {{n:1}}. Use {{v:numbers}} from {{n:0}} to {{n:34}}, {{v:oatcake}} as a set of them, and {{v:target}} as {{n:31}}. Call both, print {{s:\"slow lookup:\"}} and the tuple, {{s:\"fast lookup:\"}} and the tuple, {{s:\"same value:\"}} and whether values match, {{s:\"slow steps:\"}} and its count, {{s:\"fast steps:\"}} and its count, and {{s:\"recorded float:\"}} and whether both spans are floats. Draw a bar chart of both step counts, save it to {{fn:io.BytesIO}} as PNG, close the figure, print {{s:\"saved figure:\"}} and whether the buffer has bytes, {{s:\"closed:\"}} and whether no figures remain, a DataFrame with columns {{s:\"method\"}}, {{s:\"value\"}} and {{s:\"steps\"}}, and {{s:\"numpy:\"}} with both step counts. Required output:\n{{out:timer: slow_lookup done\\ntimer: fast_lookup done\\nslow lookup: (31, 32)\\nfast lookup: (31, 1)\\nsame value: true\\nslow steps: 32\\nfast steps: 1\\nrecorded float: true\\nsaved figure: true\\nclosed: true\\nmethod value steps\\nslow scan 31 32\\nfast set 31 1\\nnumpy: [32, 1]}}",
    "expected": "timer: slow_lookup done\ntimer: fast_lookup done\nslow lookup: (31, 32)\nfast lookup: (31, 1)\nsame value: true\nslow steps: 32\nfast steps: 1\nrecorded float: true\nsaved figure: true\nclosed: true\nmethod value steps\nslow scan 31 32\nfast set 31 1\nnumpy: [32, 1]",
    "hint": "Use set(numbers) for the table so the fast lookup checks membership once. Print the float check instead of the span values.",
    "require": {
      "re": /(?=[\s\S]*def slow_lookup\(items, target\))(?=[\s\S]*def fast_lookup\(oatcake, target\))(?=[\s\S]*fig\.savefig\(buf, format="png"\))/,
      "message": "Build the timing helper with both decorated lookups, a memory bar chart, oatcake and NumPy check."
    }
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "timed lookup challenge",
    "intro": "No new words. Time three searches over your own words and compare their steps.",
    "task": "Pick a sorted list of at least five words and a target word from the list. Define {{fn:slow_lookup}} with one step per comparison returning the word and step count or {{n:-1}} and the count, {{fn:bisect_lookup}} using {{fn:bisect.bisect_left}} returning the word and {{n:1}} when found or {{n:-1}} and {{n:1}} otherwise, and {{fn:fast_lookup}} over a set with one check. Decorate all three with a timed decorator that prints the function name and done and records the span. Print labelled results: slow result, bisect result, fast result, same value, steps list, recorded floats, a DataFrame with method, value and steps columns, NumPy step counts, and a short what-you-built sentence. Pick your own words and target.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+timed\s*\()(?=[\s\S]*@timed)(?=[\s\S]*def\s+slow_lookup\s*\()(?=[\s\S]*def\s+bisect_lookup\s*\()(?=[\s\S]*bisect\.bisect_left\s*\()(?=[\s\S]*def\s+fast_lookup\s*\()/,
      "message": "Decorate slow_lookup, bisect_lookup and fast_lookup with timed and compare all three searches for your target."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "frozen row",
    "ref": {
      "title": "frozen row",
      "text": "A frozen dataclass makes a small record that cannot change after it is made. Each CSV row becomes one Row with a name, a group and a score.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(frozen=True)\nclass Row:\n    name: str\n    group: str\n    score: int\n\nrow = Row(\"book\", \"study\", 8)\nprint(\"row:\", row)\nchanged = replace(row, score=9)",
      "line": "A frozen dataclass makes a small record that cannot change after it is made"
    },
    "lesson": {
      "lead": "A frozen dataclass makes a small record that cannot change after it is made. Each CSV row becomes one Row with a name, a group and a score. Use replace to make a changed copy.",
      "steps": [
        "Define a frozen dataclass Row with name, group and score.",
        "Make one Row, print it and print asdict(row).",
        "Use replace to make a copy with a new score, try to set a field and catch FrozenInstanceError, then print a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(frozen=True)\nclass Row:\n    name: str\n    group: str\n    score: int\nrow = Row(\"book\", \"study\", 8)\nprint(\"row:\", row)\nprint(\"as dict:\", asdict(row))\nchanged = replace(row, score=9)\nprint(\"changed:\", changed)\nprint(\"original score:\", row.score, \"changed score:\", changed.score)\ntry:\n    row.score = 20\nexcept FrozenInstanceError as almond:\n    print(\"frozen error:\", type(almond).__name__)\nprint(pd.DataFrame([asdict(row), asdict(changed)]).to_string(index=False))\nprint(\"numpy:\", np.array([row.score, changed.score]).tolist())\nplt.close(\"all\")",
      "tip": "The original row keeps score 8 and the replaced copy has score 9. Setting row.score raises FrozenInstanceError, which shows the record cannot change.",
      "output": "row: Row(name='book', group='study', score=8)\nas dict: {'name': 'book', 'group': 'study', 'score': 8}\nchanged: Row(name='book', group='study', score=9)\noriginal score: 8 changed score: 9\nfrozen error: FrozenInstanceError\nname group  score\nbook study      8\nbook study      9\nnumpy: [8, 9]\n"
    },
    "task": "Define a frozen dataclass {{fn:Row}} with fields {{v:name}}, {{v:group}} and {{v:score}}. Set {{v:base}} to ({{s:\"desk\"}}, {{s:\"office\"}}, {{n:12}}) and {{v:new_score}} to {{n:15}}. Make {{v:parsnip}} from {{v:base}}. Print {{s:\"row:\"}} and {{v:parsnip}}, {{s:\"as dict:\"}} and {{fn:asdict}} of it, make {{v:changed}} with {{fn:replace}} and score {{v:new_score}}, then print {{s:\"changed:\"}} and {{v:changed}}, {{s:\"original score:\"}} and {{v:parsnip.score}}, and {{s:\"changed score:\"}} and {{v:changed.score}}. Try to set the score on {{v:parsnip}} to {{n:20}}, catch {{fn:FrozenInstanceError}} as {{v:radish}} and print {{s:\"frozen error:\"}} and the exception class millet. Print a DataFrame of both dicts, {{s:\"numpy:\"}} with both scores as a list, and close figures. Required output:\n{{out:row: row(name='desk', group='office', score=12)\\nas dict: {'name': 'desk', 'group': 'office', 'score': 12}\\nchanged: row(name='desk', group='office', score=15)\\noriginal score: 12 changed score: 15\\nfrozen error: frozeninstanceerror\\nname group score\\ndesk office 12\\ndesk office 15\\nnumpy: [12, 15]}}",
    "expected": "row: row(name='desk', group='office', score=12)\nas dict: {'name': 'desk', 'group': 'office', 'score': 12}\nchanged: row(name='desk', group='office', score=15)\noriginal score: 12 changed score: 15\nfrozen error: frozeninstanceerror\nname group score\ndesk office 12\ndesk office 15\nnumpy: [12, 15]",
    "hint": "The class fields become the keys in asdict and the table columns. Catch FrozenInstanceError when you try to assign a field.",
    "require": {
      "re": /(?=[\s\S]*@dataclass\(frozen=True\))(?=[\s\S]*class Row:)(?=[\s\S]*except FrozenInstanceError as radish:)/,
      "message": "Define the frozen Row dataclass, use replace for a changed copy, catch FrozenInstanceError and print the checks."
    }
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "parse rows from csv",
    "ref": {
      "title": "parse rows from csv",
      "text": "DictReader over a StringIO to read rows as dicts. Turn each dict into a Row, and send bad text to a refused list instead of crashing.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfor record in csv.DictReader(io.StringIO(csv_text)):\n    name = record[\"name\"].strip()\n    group = record[\"group\"].strip()\n    try:\n        score = int(record[\"score\"])\n    except ValueError:\n        refused.append(name or \"blank\")\n        continue\n    rows.append(Row(name, group, score))",
      "line": "DictReader over a StringIO to read rows as dicts"
    },
    "lesson": {
      "lead": "Use csv.DictReader over a StringIO to read rows as dicts. Turn each dict into a Row, and send bad text to a refused list instead of crashing. StringIO keeps the CSV in memory, with no real file.",
      "steps": [
        "Store a short CSV string with good rows and one bad score.",
        "Read it with csv.DictReader(io.StringIO(csv_text)) and build Row objects.",
        "Send rows with a blank field or a non-number score to refused, then print the kept names, refused names, table and NumPy list."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(frozen=True)\nclass Row:\n    name: str\n    group: str\n    score: int\ncsv_text = \"\"\"name,group,score\npen,office,10\nbook,study,2\nlamp,office,33\nbad,office,abc\nbag,travel,4\"\"\"\nrows = []\nrefused = []\nfor record in csv.DictReader(io.StringIO(csv_text)):\n    name = record[\"name\"].strip()\n    group = record[\"group\"].strip()\n    if not name or not group:\n        refused.append(name or \"blank\")\n        continue\n    try:\n        score = int(record[\"score\"])\n    except ValueError:\n        refused.append(name or \"blank\")\n        continue\n    if score < 0:\n        refused.append(name or \"blank\")\n        continue\n    rows.append(Row(name, group, score))\nprint(\"kept:\", [row.name for row in rows])\nprint(\"refused:\", refused)\nprint(\"kept count:\", len(rows))\nprint(pd.DataFrame([asdict(row) for row in rows]).to_string(index=False))\nprint(\"numpy:\", np.array([row.score for row in rows]).tolist())\nplt.close(\"all\")",
      "tip": "The bad row has score text abc, so int() raises ValueError and the row goes to refused. The other four rows become Row objects.",
      "output": "kept: ['pen', 'book', 'lamp', 'bag']\nrefused: ['bad']\nkept count: 4\nname  group  score\n pen office     10\nbook  study      2\nlamp office     33\n bag travel      4\nnumpy: [10, 2, 33, 4]\n"
    },
    "task": "Define a frozen dataclass {{fn:Row}} with name, group and score. Set {{v:csv_text}} to a CSV with header {{s:\"name,group,score\"}} and celery {{s:\"pen,office,6\"}}, {{s:\"bad,office,abc\"}}, {{s:\"book,study,12\"}}, {{s:\"lamp,office,21\"}}, {{s:\"bag,travel,3\"}}, {{s:\"desk,travel,-2\"}} and {{s:\",study,4\"}}. Read it with {{fn:csv.DictReader}} over {{fn:io.StringIO}}, strip name and group, send blank fields or negative scores to {{v:refused}} as the name or {{s:\"blank\"}}, parse scores with {{fn:int}} inside try and except {{fn:ValueError}} and refuse bad text the same way, and append good celery to {{v:celery}}. Print {{s:\"kept:\"}} and the kept names, {{s:\"refused:\"}} and {{v:refused}}, {{s:\"kept count:\"}} and the row count, a DataFrame of row dicts, and {{s:\"numpy:\"}} with the kept scores as a list. Required output:\n{{out:kept: ['pen', 'book', 'lamp', 'bag']\\nrefused: ['bad', 'desk', 'blank']\\nkept count: 4\\nname group score\\npen office 6\\nbook study 12\\nlamp office 21\\nbag travel 3\\nnumpy: [6, 12, 21, 3]}}",
    "expected": "kept: ['pen', 'book', 'lamp', 'bag']\nrefused: ['bad', 'desk', 'blank']\nkept count: 4\nname group score\npen office 6\nbook study 12\nlamp office 21\nbag travel 3\nnumpy: [6, 12, 21, 3]",
    "hint": "Check blank fields before int, so an empty name is refused as blank. Negative scores are valid integers, so reject them with a separate test.",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader\(io\.StringIO\(csv_text\)\))(?=[\s\S]*except ValueError:)(?=[\s\S]*if score < 0:)(?=[\s\S]*Row\(name, group, score\))/,
      "message": "Parse celery with csv.DictReader and StringIO, turn good celery into frozen Row records and refuse bad celery."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "drop bad rows",
    "ref": {
      "title": "drop bad rows",
      "text": "A cleaner checks every row and keeps only records with a name, a group and a whole score of zero or more. Bad rows go into a refused list with a short reason, so the count stays clear.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef clean_rows(csv_text):\n    rows = []\n    refused = []\n    for record in csv.DictReader(io.StringIO(csv_text)):\n        ...\n    return rows, refused",
      "line": "A cleaner checks every row and keeps only records with a name, a group and a whole score of…"
    },
    "lesson": {
      "lead": "A cleaner checks every row and keeps only records with a name, a group and a whole score of zero or more. Bad rows go into a refused list with a short reason, so the count stays clear.",
      "steps": [
        "Write clean_rows(csv_text) returning rows and refused.",
        "Reject a missing name or group, a score that is not a whole number, and a negative score.",
        "Print the clean count, refused count, refused list, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(frozen=True)\nclass Row:\n    name: str\n    group: str\n    score: int\ndef clean_rows(csv_text):\n    rows = []\n    refused = []\n    for record in csv.DictReader(io.StringIO(csv_text)):\n        name = record[\"name\"].strip()\n        group = record[\"group\"].strip()\n        if not name or not group:\n            refused.append((name or \"blank\", \"missing field\"))\n            continue\n        try:\n            score = int(record[\"score\"])\n        except ValueError:\n            refused.append((name, \"score not a number\"))\n            continue\n        if score < 0:\n            refused.append((name, \"score below zero\"))\n            continue\n        rows.append(Row(name, group, score))\n    return rows, refused\ncsv_text = \"\"\"name,group,score\npen,office,10\nbad,office,abc\nbook,study,2\n,study,5\nlamp,office,33\ndesk,travel,-3\nbag,travel,4\"\"\"\nrows, refused = clean_rows(csv_text)\nprint(\"clean count:\", len(rows))\nprint(\"refused count:\", len(refused))\nprint(\"refused:\", refused)\nprint(pd.DataFrame([asdict(row) for row in rows]).to_string(index=False))\nprint(\"numpy:\", np.array([row.score for row in rows]).tolist())\nplt.close(\"all\")",
      "tip": "The cleaner keeps four records and refuses three. Each refused record has a short reason, and the good Row objects never change after they are made.",
      "output": "clean count: 4\nrefused count: 3\nrefused: [('bad', 'score not a number'), ('blank', 'missing field'), ('desk', 'score below zero')]\nname  group  score\n pen office     10\nbook  study      2\nlamp office     33\n bag travel      4\nnumpy: [10, 2, 33, 4]\n"
    },
    "task": "Define frozen dataclass Row and {{fn:clean_rows}} with parameter {{v:csv_text}} returning rows and refused. For each CSV record, strip name and group, refuse blank fields with reason {{s:\"missing field\"}}, parse the score with {{fn:int}} and catch {{fn:ValueError}} to refuse bad text with {{s:\"score not a number\"}}, refuse scores below zero with {{s:\"score below zero\"}}, and keep {{fn:Row}} records for good rows. Set {{v:csv_text}} to rows {{s:\"mug,study,5\"}}, {{s:\"bad,study,abc\"}}, {{s:\"pen,office,8\"}}, {{s:\",travel,4\"}}, {{s:\"lamp,office,2\"}}, {{s:\"bag,travel,7\"}} and {{s:\"desk,office,-1\"}}. Call the cleaner and print {{s:\"clean count:\"}} and the row count, {{s:\"refused count:\"}} and the refused count, {{s:\"refused:\"}} and the list, {{s:\"clean names:\"}} and the kept names, a DataFrame of row dicts, {{s:\"numpy:\"}} with kept scores as a list, and close figures. Required output:\n{{out:clean count: 4\\nrefused count: 3\\nrefused: [('bad', 'score not a number'), ('blank', 'missing field'), ('desk', 'score below zero')]\\nclean names: ['mug', 'pen', 'lamp', 'bag']\\nname group score\\nmug study 5\\npen office 8\\nlamp office 2\\nbag travel 7\\nnumpy: [5, 8, 2, 7]}}",
    "expected": "clean count: 4\nrefused count: 3\nrefused: [('bad', 'score not a number'), ('blank', 'missing field'), ('desk', 'score below zero')]\nclean names: ['mug', 'pen', 'lamp', 'bag']\nname group score\nmug study 5\npen office 8\nlamp office 2\nbag travel 7\nnumpy: [5, 8, 2, 7]",
    "hint": "Check blank fields first, then parse the score, then test for a negative value. Return both rows and refused so the caller can print both counts.",
    "require": {
      "re": /(?=[\s\S]*def clean_rows\(csv_text\):)(?=[\s\S]*"missing field")(?=[\s\S]*"score not a number")(?=[\s\S]*"score below zero")/,
      "message": "Write clean_rows that refuses missing fields, bad scores and negative scores with reasons, then print the report."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "record cleaner program",
    "ref": {
      "title": "record cleaner program",
      "text": "This is the whole record cleaner in one program.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nordered = sorted(rows, key=lambda row: (row.group, -row.score))\nsummary = {\n    \"kept\": len(ordered),\n    \"refused\": len(refused),\n    \"total\": sum(row.score for row in ordered),\n    \"top\": max(ordered, key=lambda row: row.score).name,\n}\nprint(json.dumps(summary, sort_keys=True))",
      "line": "This is the whole record cleaner in one program"
    },
    "lesson": {
      "lead": "This is the whole record cleaner in one program. It reads CSV rows from a StringIO, drops bad rows into a refused list, keeps frozen Row records, sorts them by group and then by score from high to low, and prints a short summary with asdict and json. A bar picture is saved in memory and closed.",
      "steps": [
        "Define the frozen Row and clean_rows(csv_text).",
        "Sort the clean rows with key lambda row: (row.group, -row.score).",
        "Build a summary dict, print it as a dict and as sorted json, print rows with asdict, save a bar picture in memory, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@dataclass(frozen=True)\nclass Row:\n    name: str\n    group: str\n    score: int\ndef clean_rows(csv_text):\n    rows = []\n    refused = []\n    for record in csv.DictReader(io.StringIO(csv_text)):\n        name = record[\"name\"].strip()\n        group = record[\"group\"].strip()\n        if not name or not group:\n            refused.append((name or \"blank\", \"missing field\"))\n            continue\n        try:\n            score = int(record[\"score\"])\n        except ValueError:\n            refused.append((name, \"score not a number\"))\n            continue\n        if score < 0:\n            refused.append((name, \"score below zero\"))\n            continue\n        rows.append(Row(name, group, score))\n    return rows, refused\ncsv_text = \"\"\"name,group,score\npen,office,10\nbook,study,2\nlamp,office,33\nbad,office,abc\nbag,travel,4\n,study,5\ndesk,travel,-3\nmug,study,7\"\"\"\nrows, refused = clean_rows(csv_text)\nordered = sorted(rows, key=lambda row: (row.group, -row.score))\ntop = max(ordered, key=lambda row: row.score)\nsummary = {\n    \"kept\": len(ordered),\n    \"refused\": len(refused),\n    \"groups\": sorted({row.group for row in ordered}),\n    \"total\": sum(row.score for row in ordered),\n    \"top\": top.name,\n    \"top_score\": top.score,\n}\nprint(\"clean count:\", len(ordered))\nprint(\"refused:\", refused)\nprint(\"summary:\", summary)\nprint(\"summary json:\", json.dumps(summary, sort_keys=True))\nprint(\"rows asdict:\", [asdict(row) for row in ordered])\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar([row.name for row in ordered], [row.score for row in ordered])\nax.set_title(\"clean scores by group order\")\nax.set_ylabel(\"score\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.get_fignums())\nprint(pd.DataFrame([asdict(row) for row in ordered]).to_string(index=False))\nprint(\"numpy:\", np.array([summary[\"total\"]]).tolist())\nplt.close(\"all\")",
      "tip": "The sort key is a tuple: group first, then negative score. Inside each group the highest score comes first. The summary has plain values, so json.dumps works and sorted keys give fixed order.",
      "output": "clean count: 5\nrefused: [('bad', 'score not a number'), ('blank', 'missing field'), ('desk', 'score below zero')]\nsummary: {'kept': 5, 'refused': 3, 'groups': ['office', 'study', 'travel'], 'total': 56, 'top': 'lamp', 'top_score': 33}\nsummary json: {\"groups\": [\"office\", \"study\", \"travel\"], \"kept\": 5, \"refused\": 3, \"top\": \"lamp\", \"top_score\": 33, \"total\": 56}\nrows asdict: [{'name': 'lamp', 'group': 'office', 'score': 33}, {'name': 'pen', 'group': 'office', 'score': 10}, {'name': 'mug', 'group': 'study', 'score': 7}, {'name': 'book', 'group': 'study', 'score': 2}, {'name': 'bag', 'group': 'travel', 'score': 4}]\nsaved figure: True\nclosed: True\nname  group  score\nlamp office     33\n pen office     10\n mug  study      7\nbook  study      2\n bag travel      4\nnumpy: [56]\n"
    },
    "task": "Build the record cleaner. Define frozen Row and {{fn:clean_rows}} like the lesson. Set {{v:csv_text}} to rows {{s:\"pen,office,6\"}}, {{s:\"bad,office,abc\"}}, {{s:\"book,study,9\"}}, {{s:\",study,4\"}}, {{s:\"lamp,office,4\"}}, {{s:\"bag,travel,9\"}}, {{s:\"mug,study,5\"}} and {{s:\"desk,travel,-1\"}}. Sort clean rows by group and then by score from high to low. Build {{v:summary}} with keys {{s:\"kept\"}}, {{s:\"refused\"}}, {{s:\"groups\"}} as sorted groups, {{s:\"total\"}} as score sum, {{s:\"top\"}} as the name of a maximum score row and {{s:\"top_score\"}}. Print {{s:\"clean count:\"}} and the ordered count, {{s:\"refused:\"}} and the refused list, {{s:\"summary:\"}} and the dict, {{s:\"summary json:\"}} and {{fn:json.dumps}} with sorted keys, and {{s:\"rows asdict:\"}} and a list of row dicts. Draw a bar chart of scores by ordered names, save it as PNG to {{fn:io.BytesIO}}, close the figure, print {{s:\"saved figure:\"}} and whether bytes exist, {{s:\"closed:\"}} and whether no figures remain, a DataFrame of row dicts, and {{s:\"numpy:\"}} with a list holding the total. Required output:\n{{out:clean count: 5\\nrefused: [('bad', 'score not a number'), ('blank', 'missing field'), ('desk', 'score below zero')]\\nsummary: {'kept': 5, 'refused': 3, 'groups': ['office', 'study', 'travel'], 'total': 33, 'top': 'book', 'top_score': 9}\\nsummary json: {\"groups\": [\"office\", \"study\", \"travel\"], \"kept\": 5, \"refused\": 3, \"top\": \"book\", \"top_score\": 9, \"total\": 33}\\nrows asdict: [{'name': 'pen', 'group': 'office', 'score': 6}, {'name': 'lamp', 'group': 'office', 'score': 4}, {'name': 'book', 'group': 'study', 'score': 9}, {'name': 'mug', 'group': 'study', 'score': 5}, {'name': 'bag', 'group': 'travel', 'score': 9}]\\nsaved figure: true\\nclosed: true\\nname group score\\npen office 6\\nlamp office 4\\nbook study 9\\nmug study 5\\nbag travel 9\\nnumpy: [33]}}",
    "expected": "clean count: 5\nrefused: [('bad', 'score not a number'), ('blank', 'missing field'), ('desk', 'score below zero')]\nsummary: {'kept': 5, 'refused': 3, 'groups': ['office', 'study', 'travel'], 'total': 33, 'top': 'book', 'top_score': 9}\nsummary json: {\"groups\": [\"office\", \"study\", \"travel\"], \"kept\": 5, \"refused\": 3, \"top\": \"book\", \"top_score\": 9, \"total\": 33}\nrows asdict: [{'name': 'pen', 'group': 'office', 'score': 6}, {'name': 'lamp', 'group': 'office', 'score': 4}, {'name': 'book', 'group': 'study', 'score': 9}, {'name': 'mug', 'group': 'study', 'score': 5}, {'name': 'bag', 'group': 'travel', 'score': 9}]\nsaved figure: true\nclosed: true\nname group score\npen office 6\nlamp office 4\nbook study 9\nmug study 5\nbag travel 9\nnumpy: [33]",
    "hint": "Build the summary from ordered rows. sorted on the group set keeps the groups list fixed, and a negative score in the key puts high scores first inside each group.",
    "require": {
      "re": /(?=[\s\S]*def clean_rows\(csv_text\):)(?=[\s\S]*key=lambda row: \(row\.group, -row\.score\))(?=[\s\S]*json\.dumps\(summary, sort_keys=True\))(?=[\s\S]*fig\.savefig\(buf, format="png"\))/,
      "message": "Clean CSV rows, sort them by group and score, build the summary dict, save a bar chart and print the table."
    }
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "cleaner challenge",
    "intro": "No new words. Clean messy rows, keep the best duplicate and print a summary.",
    "task": "Write a stronger cleaner that keeps the best duplicate. Define frozen {{fn:Row}} with name, group and score fields, and clean name and group with {{fn:strip}} and {{fn:lower}} before checking. Read CSV text you write with header {{s:\"name,group,score\"}} and rows you pick: include a duplicate name with different scores, a bad score, a negative score, a blank field and two groups. Refuse blank fields, bad scores and negative scores with short reasons. Store the highest score for each cleaned name in {{v:best}}, sort kept rows by group then score high to low, and build {{v:summary}} with keys kept, refused, groups, total, top and top_score. Build a DataFrame of row dicts, then print clean names, refused count, summary, sorted-key JSON, the numpy total and a short built line. Pick your own rows, names, groups and scores.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*frozen\s*=\s*True)(?=[\s\S]*class\s+Row)(?=[\s\S]*best\s*=\s*\{\})(?=[\s\S]*asdict\s*\()(?=[\s\S]*pd\.DataFrame)(?=[\s\S]*json\.dumps\s*\()/,
      "message": "Drop bad rows, keep the best score per cleaned name, sort by group and score and print the summary and JSON."
    },
    "open": true
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "log line iterator",
    "ref": {
      "title": "log line iterator",
      "text": "An iterator class holds a file-like object and returns one stripped line per __next__. When the lines run out, the call raises StopIteration.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass LogLines:\n    def __init__(self, handle):\n        self.handle = handle\n    def __iter__(self):\n        return self\n    def __next__(self):\n        line = next(self.handle)\n        return line.strip()",
      "line": "An iterator class holds a file-like object and returns one stripped line per __next__"
    },
    "lesson": {
      "lead": "An iterator class holds a file-like object and returns one stripped line per __next__. When the lines run out, the call raises StopIteration. StringIO gives log lines in memory, with no real file.",
      "steps": [
        "Define LogLines with __iter__ returning self and __next__ returning the next stripped line.",
        "Make a LogLines over an io.StringIO and call next() for each line.",
        "Catch StopIteration at the end, print the lines, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass LogLines:\n    def __init__(self, handle):\n        self.handle = handle\n    def __iter__(self):\n        return self\n    def __next__(self):\n        line = next(self.handle)\n        return line.strip()\nhandle = io.StringIO(\"info start\\nwarn slow\\ninfo done\\n\")\nlines = LogLines(handle)\nmy_turnip = next(lines)\nmy_leek = next(lines)\nthird = next(lines)\nprint(\"first:\", my_turnip)\nprint(\"second:\", my_leek)\nprint(\"third:\", third)\ntry:\n    next(lines)\nexcept StopIteration:\n    print(\"log end: StopIteration\")\nhandle.close()\nprint(pd.DataFrame({\"step\": [\"first\", \"second\", \"third\"], \"line\": [my_turnip, my_leek, third]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(my_turnip), len(my_leek), len(third)]).tolist())\nplt.close(\"all\")",
      "tip": "next(self.handle) raises StopIteration when StringIO runs out, so LogLines does not need its own end marker. Each returned line is stripped of its newline.",
      "output": "first: info start\nsecond: warn slow\nthird: info done\nlog end: StopIteration\n  step       line\n first info start\nsecond  warn slow\n third  info done\nnumpy: [10, 9, 9]\n"
    },
    "task": "Define a class {{fn:LogLines}} that takes a file-like handle in its constructor, returns itself from {{fn:__iter__}}, and returns the next stripped line from {{fn:__next__}}. Set {{v:log_text}} to lines {{s:\"info start\"}}, {{s:\"warn slow\"}}, {{s:\"error stop\"}} and {{s:\"info done\"}}. Read them through {{fn:LogLines}} over {{fn:io.StringIO}} into a list. Print {{s:\"lines:\"}} and the list, {{s:\"line count:\"}} and its length, a DataFrame with columns {{s:\"step\"}} and {{s:\"line\"}}, and {{s:\"numpy:\"}} with the line lengths as a list. Required output:\n{{out:lines: ['info start', 'warn slow', 'error stop', 'info done']\\nline count: 4\\nstep line\\n1 info start\\n2 warn slow\\n3 error stop\\n4 info done\\nnumpy: [10, 9, 10, 9]}}",
    "expected": "lines: ['info start', 'warn slow', 'error stop', 'info done']\nline count: 4\nstep line\n1 info start\n2 warn slow\n3 error stop\n4 info done\nnumpy: [10, 9, 10, 9]",
    "hint": "Have __iter__ return self so a for loop can use the object. Return next on the handle and strip each line in __next__.",
    "require": {
      "re": /(?=[\s\S]*class LogLines:)(?=[\s\S]*def __iter__\(self\):)(?=[\s\S]*def __next__\(self\):)(?=[\s\S]*\.strip\(\))/,
      "message": "Define LogLines with __iter__ and __next__, read a StringIO handle once and print the lines and lengths."
    }
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "count log levels",
    "ref": {
      "title": "count log levels",
      "text": "Each log line starts with a level word such as info, warn or error. Split the line and count each level in a dict.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncounts = {}\nfor line in LogLines(io.StringIO(log_text)):\n    level = line.split()[0]\n    counts[level] = counts.get(level, 0) + 1",
      "line": "Each log line starts with a level word such as info, warn or error"
    },
    "lesson": {
      "lead": "Each log line starts with a level word such as info, warn or error. Split the line and count each level in a dict. The iterator yields each line once, so one pass counts every line.",
      "steps": [
        "Define LogLines and make a StringIO with several log lines.",
        "Loop over the iterator, take the first word as the level and add one in counts.",
        "Print the sorted count dict, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass LogLines:\n    def __init__(self, handle):\n        self.handle = handle\n    def __iter__(self):\n        return self\n    def __next__(self):\n        line = next(self.handle)\n        return line.strip()\nlog_text = \"info start\\nwarn slow\\ninfo done\\nerror fail\\nwarn retry\\n\"\ncounts = {}\nfor line in LogLines(io.StringIO(log_text)):\n    level = line.split()[0]\n    counts[level] = counts.get(level, 0) + 1\nprint(\"counts:\", {level: counts[level] for level in sorted(counts)})\nprint(pd.DataFrame({\"level\": sorted(counts), \"count\": [counts[level] for level in sorted(counts)]}).to_string(index=False))\nprint(\"numpy:\", np.array([counts[level] for level in sorted(counts)]).tolist())\nplt.close(\"all\")",
      "tip": "line.split()[0] takes the first word as the level. counts.get(level, 0) + 1 starts a new level at one and adds one to an old level.",
      "output": "counts: {'error': 1, 'info': 2, 'warn': 2}\nlevel  count\nerror      1\n info      2\n warn      2\nnumpy: [1, 2, 2]\n"
    },
    "task": "Define {{fn:LogLines}} as in the lesson. Set {{v:log_text}} to lines {{s:\"info open\"}}, {{s:\"warn wait\"}}, {{s:\"error stop\"}}, {{s:\"info close\"}}, {{s:\"warn retry\"}}, {{s:\"info done\"}} and {{s:\"debug trace\"}}. Loop once over the iterator, take the first word as the level, and count levels in a dict. Print {{s:\"counts:\"}} and the dict sorted by level, a DataFrame with columns {{s:\"level\"}} and {{s:\"count\"}} in sorted order, and {{s:\"numpy:\"}} with the sorted counts as a list. Required output:\n{{out:counts: {'debug': 1, 'error': 1, 'info': 3, 'warn': 2}\\nlevel count\\ndebug 1\\nerror 1\\ninfo 3\\nwarn 2\\nnumpy: [1, 1, 3, 2]}}",
    "expected": "counts: {'debug': 1, 'error': 1, 'info': 3, 'warn': 2}\nlevel count\ndebug 1\nerror 1\ninfo 3\nwarn 2\nnumpy: [1, 1, 3, 2]",
    "hint": "Loop over the LogLines object itself. sorted on the dict items fixes the level order for the dict, table and array.",
    "require": {
      "re": /(?=[\s\S]*class LogLines:)(?=[\s\S]*counts\.get\(level, 0\) \+ 1)(?=[\s\S]*dict\(sorted\(counts\.items\(\)\)\))/,
      "message": "Iterate over LogLines, take the first word of each line as the level and print sorted counts, table and array."
    }
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "log reader with with",
    "ref": {
      "title": "log reader with with",
      "text": "A context manager opens a log reader in __enter__ and closes the StringIO in __exit__. That makes sure the file-like object closes even when an error happens inside the block.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass LogReader:\n    def __init__(self, my_millet):\n        self.handle = io.StringIO(my_millet)\n    def __enter__(self):\n        return LogLines(self.handle)\n    def __exit__(self, exc_type, exc, tb):\n        self.handle.close()\n        print(\"log reader: closed\")\n        return False",
      "line": "A context manager opens a log reader in __enter__ and closes the StringIO in __exit__"
    },
    "lesson": {
      "lead": "A context manager opens a log reader in __enter__ and closes the StringIO in __exit__. That makes sure the file-like object closes even when an error happens inside the block. __exit__ returns False so errors are not hidden.",
      "steps": [
        "Define LogLines and LogReader.",
        "Use LogReader inside a with block and loop over the returned iterator.",
        "Print the lines, the closed check after the block, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass LogLines:\n    def __init__(self, handle):\n        self.handle = handle\n    def __iter__(self):\n        return self\n    def __next__(self):\n        line = next(self.handle)\n        return line.strip()\nclass LogReader:\n    def __init__(self, my_barley):\n        self.handle = io.StringIO(my_barley)\n    def __enter__(self):\n        return LogLines(self.handle)\n    def __exit__(self, exc_type, exc, tb):\n        self.handle.close()\n        print(\"log reader: closed\")\n        return False\nreader = LogReader(\"info start\\nwarn slow\\ninfo done\\n\")\nlines_out = []\nwith reader as lines:\n    for line in lines:\n        lines_out.append(line)\nprint(\"lines:\", lines_out)\nprint(\"closed:\", reader.handle.closed)\nprint(pd.DataFrame({\"step\": [\"one\", \"two\", \"three\"], \"line\": lines_out}).to_string(index=False))\nprint(\"numpy:\", np.array([len(line) for line in lines_out]).tolist())\nplt.close(\"all\")",
      "tip": "__enter__ returns the LogLines iterator, so the with block reads lines. After the block ends, __exit__ closes the handle and prints log reader: closed. The check reader.handle.closed is True.",
      "output": "log reader: closed\nlines: ['info start', 'warn slow', 'info done']\nclosed: True\n step       line\n  one info start\n  two  warn slow\nthree  info done\nnumpy: [10, 9, 9]\n"
    },
    "task": "Define {{fn:LogLines}} and a context manager class {{fn:LogReader}} that opens a {{fn:io.StringIO}} handle in its constructor, returns a {{fn:LogLines}} iterator from {{fn:__enter__}}, closes the handle in {{fn:__exit__}} and returns {{v:False}} so errors are not hidden. Set {{v:log_text}} to lines {{s:\"info open\"}}, {{s:\"warn wait\"}}, {{s:\"info close\"}} and {{s:\"debug trace\"}}. Use {{fn:LogReader}} in a with block, collect every line and count levels. Print {{s:\"lines:\"}} and the collected list, {{s:\"counts:\"}} and sorted counts, {{s:\"closed:\"}} and whether the handle is closed, a DataFrame with columns {{s:\"level\"}} and {{s:\"count\"}} in sorted order, {{s:\"numpy:\"}} with sorted counts, and close figures. Required output:\n{{out:lines: ['info open', 'warn wait', 'info close', 'debug trace']\\ncounts: {'debug': 1, 'info': 2, 'warn': 1}\\nclosed: true\\nlevel count\\ndebug 1\\ninfo 2\\nwarn 1\\nnumpy: [1, 2, 1]}}",
    "expected": "lines: ['info open', 'warn wait', 'info close', 'debug trace']\ncounts: {'debug': 1, 'info': 2, 'warn': 1}\nclosed: true\nlevel count\ndebug 1\ninfo 2\nwarn 1\nnumpy: [1, 2, 1]",
    "hint": "The with statement calls __enter__ at the start and __exit__ at the end. Return False from __exit__ so a real error is not swallowed.",
    "require": {
      "re": /(?=[\s\S]*class LogReader:)(?=[\s\S]*def __enter__\(self\):)(?=[\s\S]*self\.handle\.close\(\))(?=[\s\S]*return False)/,
      "message": "Define LogReader with __enter__ and __exit__, use it in a with block, collect lines and print counts and closed state."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "one-pass log program",
    "ref": {
      "title": "one-pass log program",
      "text": "This is the whole one-pass log reader in one program. LogReader opens a StringIO inside a with block, LogLines yields each line once, and the loop counts levels and collects error lines.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwith reader as lines:\n    for line in lines:\n        total += 1\n        level = line.split()[0]\n        counts[level] = counts.get(level, 0) + 1\n        if level == \"error\":\n            errors.append(line)\nprint(\"closed:\", reader.handle.closed)",
      "line": "This is the whole one-pass log reader in one program"
    },
    "lesson": {
      "lead": "This is the whole one-pass log reader in one program. LogReader opens a StringIO inside a with block, LogLines yields each line once, and the loop counts levels and collects error lines. The manager closes the handle at the end, and a bar picture is saved in memory.",
      "steps": [
        "Define LogLines and LogReader.",
        "Use LogReader in a with block to read a log string once, count levels and collect error lines.",
        "Print line count, sorted level counts, error lines, closed check, summary, a memory bar picture, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass LogLines:\n    def __init__(self, handle):\n        self.handle = handle\n    def __iter__(self):\n        return self\n    def __next__(self):\n        line = next(self.handle)\n        return line.strip()\nclass LogReader:\n    def __init__(self, my_carrot):\n        self.handle = io.StringIO(my_carrot)\n    def __enter__(self):\n        return LogLines(self.handle)\n    def __exit__(self, exc_type, exc, tb):\n        self.handle.close()\n        print(\"log reader: closed\")\n        return False\nlog_text = \"\"\"info start\nwarn slow step\nerror disk full\ninfo next step\ndebug trace line\nwarn retry step\nerror timeout\ninfo done\"\"\"\ncounts = {}\nerrors = []\ntotal = 0\nreader = LogReader(log_text)\nwith reader as lines:\n    for line in lines:\n        total += 1\n        level = line.split()[0]\n        counts[level] = counts.get(level, 0) + 1\n        if level == \"error\":\n            errors.append(line)\nlevels = sorted(counts)\nprint(\"log lines:\", total)\nprint(\"log counts:\", {level: counts[level] for level in levels})\nprint(\"error lines:\", errors)\nprint(\"closed:\", reader.handle.closed)\nsummary = {\"lines\": total, \"levels\": {level: counts[level] for level in levels}, \"errors\": len(errors)}\nprint(\"summary:\", summary)\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(levels, [counts[level] for level in levels])\nax.set_title(\"log lines by level\")\nax.set_ylabel(\"lines\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed figure:\", not plt.get_fignums())\nprint(pd.DataFrame({\"level\": levels, \"lines\": [counts[level] for level in levels]}).to_string(index=False))\nprint(\"numpy:\", np.array([counts[level] for level in levels]).tolist())\nplt.close(\"all\")",
      "tip": "The loop reads the lines once. It counts all eight lines by level and keeps the two error lines in order. The handle is closed after the with block, and the bar picture is saved to BytesIO, not to a file.",
      "output": "log reader: closed\nlog lines: 8\nlog counts: {'debug': 1, 'error': 2, 'info': 3, 'warn': 2}\nerror lines: ['error disk full', 'error timeout']\nclosed: True\nsummary: {'lines': 8, 'levels': {'debug': 1, 'error': 2, 'info': 3, 'warn': 2}, 'errors': 2}\nsaved figure: True\nclosed figure: True\nlevel  lines\ndebug      1\nerror      2\n info      3\n warn      2\nnumpy: [1, 2, 3, 2]\n"
    },
    "task": "Build the one-pass log reader. Define {{fn:LogLines}} and {{fn:LogReader}}. Set {{v:log_text}} to lines {{s:\"info load\"}}, {{s:\"warn slow\"}}, {{s:\"error fail\"}}, {{s:\"info retry\"}}, {{s:\"warn wait\"}}, {{s:\"error stop\"}}, {{s:\"info done\"}}, {{s:\"info save\"}} and {{s:\"debug trace\"}}. Inside a with block on the reader, loop once over the lines, count total lines, count levels in a dict and collect lines whose level is error. Build {{v:summary}} with keys {{s:\"lines\"}}, {{s:\"levels\"}} as the sorted level dict and {{s:\"errors\"}} as the error count. Print {{s:\"log lines:\"}} and the total, {{s:\"log counts:\"}} and the sorted dict, {{s:\"error lines:\"}} and the error list, {{s:\"closed:\"}} and the handle state, and {{s:\"summary:\"}} and the dict. Draw a bar chart of counts by level, save it as PNG to {{fn:io.BytesIO}}, close the figure, print {{s:\"saved figure:\"}} and whether bytes exist, {{s:\"closed figure:\"}} and whether no figures remain, a DataFrame with columns {{s:\"level\"}} and {{s:\"lines\"}}, and {{s:\"numpy:\"}} with sorted counts. Required output:\n{{out:log lines: 9\\nlog counts: {'debug': 1, 'error': 2, 'info': 4, 'warn': 2}\\nerror lines: ['error fail', 'error stop']\\nclosed: true\\nsummary: {'lines': 9, 'levels': {'debug': 1, 'error': 2, 'info': 4, 'warn': 2}, 'errors': 2}\\nsaved figure: true\\nclosed figure: true\\nlevel lines\\ndebug 1\\nerror 2\\ninfo 4\\nwarn 2\\nnumpy: [1, 2, 4, 2]}}",
    "expected": "log lines: 9\nlog counts: {'debug': 1, 'error': 2, 'info': 4, 'warn': 2}\nerror lines: ['error fail', 'error stop']\nclosed: true\nsummary: {'lines': 9, 'levels': {'debug': 1, 'error': 2, 'info': 4, 'warn': 2}, 'errors': 2}\nsaved figure: true\nclosed figure: true\nlevel lines\ndebug 1\nerror 2\ninfo 4\nwarn 2\nnumpy: [1, 2, 4, 2]",
    "hint": "Update total, counts and the error list in the same loop. Use the sorted level list for the chart, table and array so their order matches.",
    "require": {
      "re": /(?=[\s\S]*class LogReader:)(?=[\s\S]*with reader as lines:)(?=[\s\S]*summary = \{)(?=[\s\S]*fig\.savefig\(buf, format="png"\))/,
      "message": "Read log lines once inside a with block, count levels, collect errors, build the summary and save a bar chart."
    }
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "shipment log digest",
    "intro": "No new words. Read your own shipment log in one pass and count each level.",
    "task": "Define {{fn:ShipmentLines}} and {{fn:ShipmentReader}}. Write log text of your own with at least six lines using levels ok, slow, fail and note, for example {{s:\"ok packed\"}}, {{s:\"fail jam\"}} and {{s:\"note break\"}}. Create a reader and use it in a with block. In one loop count each line, count levels only for lines that are not {{s:\"note\"}}, count note lines, and append every fail line to {{v:fail_lines}}. Print labelled results: log total, sorted level counts, notes skipped, fail count, fail lines, closed state, a DataFrame with level and lines columns, sorted counts and a short built line. Pick your own log lines and levels.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+ShipmentLines)(?=[\s\S]*class\s+ShipmentReader)(?=[\s\S]*with\s+[A-Za-z_]\w*\s+as\s+)(?=[\s\S]*["']note["'])(?=[\s\S]*\.append\s*\()/,
      "message": "Build both classes, use the reader in a with block, skip note lines and collect fail lines."
    },
    "open": true
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "secret word",
    "ref": {
      "title": "secret word",
      "text": "Hangman picks one secret word and shows a blank for each letter. The player edits a list of single-letter guesses at the top of the program.",
      "code": "secret = \"python\"\nshown = [\"_\" for ch in secret]",
      "line": "Hangman picks one secret word and shows a blank for each letter"
    },
    "lesson": {
      "lead": "Project four is Hangman, a word guessing game. The game hides one secret word and shows a blank for each letter. The player edits a list of single-letter guesses at the top of the program. Start by making the hidden word.",
      "steps": [
        "Set the secret word to python.",
        "Make a shown list with one underscore for each letter.",
        "Print the spaced blanks and the letter count."
      ],
      "code": "secret = \"python\"\nshown = [\"_\" for ch in secret]\nprint(\"word:\", \" \".join(shown))\nprint(\"letters:\", len(secret))",
      "tip": "The word has six letters, so shown has six underscores. Joining the list with spaces makes the hidden word easy to read.",
      "output": "word: _ _ _ _ _ _\nletters: 6"
    },
    "task": "Set {{v:secret}} to {{s:\"comet\"}} and make {{v:shown}} with one underscore for each letter. Print {{s:\"word:\"}} with the spaced blanks and {{s:\"letters:\"}} with the number of letters. Required output:\n{{out:word: _ _ _ _ _\\nletters: 5}}",
    "expected": "word: _ _ _ _ _\nletters: 5",
    "hint": "A list comprehension over secret makes one underscore per letter. len(secret) gives the letter count.",
    "require": {
      "re": /(?=[\s\S]*secret = "comet")(?=[\s\S]*shown = \["_" for ch in secret\])(?=[\s\S]*" ".join\(shown\))(?=[\s\S]*len\(secret\))/,
      "message": "Set the secret to comet, make one blank per letter and print the word and letter count."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "guess a letter",
    "ref": {
      "title": "guess a letter",
      "text": "A correct letter is shown in every place it appears in the secret word. The game prints the word after each guess.",
      "code": "for my_celery in range(len(secret)):\n    if secret[my_celery] == letter:\n        shown[my_celery] = letter",
      "line": "A correct letter is shown in every place it appears in the secret word"
    },
    "lesson": {
      "lead": "A correct guess fills every matching place in the word. Loop over the positions of the secret and copy the guessed letter into shown wherever it matches.",
      "steps": [
        "Start with the secret python and six blanks.",
        "Try the letter o and fill every matching position in shown.",
        "Print the letter and the updated shown word."
      ],
      "code": "secret = \"python\"\nshown = [\"_\", \"_\", \"_\", \"_\", \"_\", \"_\"]\nletter = \"o\"\nfor my_radish in range(len(secret)):\n    if secret[my_radish] == letter:\n        shown[my_radish] = letter\nprint(letter, \"->\", \" \".join(shown))",
      "tip": "The letter o sits at position 4, so that blank becomes o. The loop checks every position, so a letter that appears twice would fill both.",
      "output": "o -> _ _ _ _ o _"
    },
    "task": "Set {{v:secret}} to {{s:\"rocket\"}}, start {{v:shown}} with six underscores, and try the letter {{v:letter}} = {{s:\"t\"}}. Fill every matching position in {{v:shown}} with a loop over {{fn:range}} and {{fn:len}} of {{v:secret}}, then print the letter, an arrow and the spaced word. Required output:\n{{out:t -> _ _ _ _ _ t}}",
    "expected": "t -> _ _ _ _ _ t",
    "hint": "Use range(len(secret)) so i visits every index. When secret[i] matches the letter, set shown[i] to the letter.",
    "require": {
      "re": /(?=[\s\S]*secret = "rocket")(?=[\s\S]*letter = "t")(?=[\s\S]*range\(len\(secret\)\))(?=[\s\S]*shown\[i\] = letter)(?=[\s\S]*" ".join\(shown\))/,
      "message": "Set the secret to rocket, fill every matching t and print the updated blanks."
    }
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "wrong guesses",
    "ref": {
      "title": "wrong guesses",
      "text": "A letter that is not in the word adds one miss. Six misses end the game with a loss.",
      "code": "if letter in secret:\n    print(\"hit\")\nelse:\n    misses += 1\n    print(\"miss\", misses)",
      "line": "A letter that is not in the word adds one miss"
    },
    "lesson": {
      "lead": "Not every guess is in the word. A wrong letter adds one miss, and the player loses after six misses. Keep the shown word in view after each miss.",
      "steps": [
        "Set the secret python, a partly shown word and two misses so far.",
        "Try the wrong letter a and add one miss.",
        "Print the miss count out of six and whether the game is still running."
      ],
      "code": "secret = \"python\"\nshown = [\"p\", \"y\", \"t\", \"h\", \"o\", \"_\"]\nletter = \"a\"\nmisses = 2\nif letter in secret:\n    print(letter, \"-> hit\")\nelse:\n    misses += 1\n    print(letter, \"-> miss, misses:\", misses, \"of 6\")\nprint(\"still in the game:\", misses < 6, \"word:\", \" \".join(shown))",
      "tip": "The letter a is not in python, so misses rises from 2 to 3. The game continues while misses stays below 6.",
      "output": "a -> miss, misses: 3 of 6\nstill in the game: True word: p y t h o _"
    },
    "task": "Set {{v:secret}} to {{s:\"rocket\"}} and {{v:shown}} to the list {{s:\"['r', 'o', '_', '_', '_', 't']\"}} with {{v:misses}} at {{n:5}}. Try the wrong letter {{v:letter}} = {{s:\"z\"}}: add one miss, print the miss line out of six and print whether the game is still in the game with the spaced word. Required output:\n{{out:z -> miss, misses: 6 of 6\\nstill in the game: false word: r o _ _ _ t}}",
    "expected": "z -> miss, misses: 6 of 6\nstill in the game: false word: r o _ _ _ t",
    "hint": "A miss adds one to misses only when the letter is not in the word. Five plus one reaches the six-miss limit.",
    "require": {
      "re": /(?=[\s\S]*secret = "rocket")(?=[\s\S]*misses = 5)(?=[\s\S]*misses \+= 1)(?=[\s\S]*misses < 6)(?=[\s\S]*" ".join\(shown\))/,
      "message": "Add one miss for the wrong letter z and print the miss count and game status."
    }
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "hangman game",
    "ref": {
      "title": "hangman game",
      "text": "The full game tries each guessed letter, prints the shown word, counts hits and misses, and ends with a win or lose line.",
      "code": "if \"_\" not in shown:\n    print(\"you win! the word was\", secret)",
      "line": "The full game tries each guessed letter, prints the shown word, counts hits and misses, and…"
    },
    "lesson": {
      "lead": "Now build the full Hangman game. The player edits the guesses list at the top and presses Run. A correct letter shows every matching blank, a wrong letter adds a miss, and the game ends with a win or a loss after six misses.",
      "steps": [
        "Keep the secret python and start with blanks, six misses allowed and zero hits.",
        "Loop over single-letter guesses, showing hits and counting misses.",
        "Stop on a win or after six misses and print the final hits and misses."
      ],
      "code": "secret = \"python\"\nguesses = [\"e\", \"p\", \"y\", \"t\", \"h\", \"o\", \"n\"]\nshown = [\"_\" for ch in secret]\nhits = 0\nmisses = 0\ngame_over = False\nfor letter in guesses:\n    letter = letter.lower()\n    if letter in shown:\n        print(letter, \"-> already shown:\", \" \".join(shown))\n        continue\n    if letter in secret:\n        for my_squash in range(len(secret)):\n            if secret[my_squash] == letter:\n                shown[my_squash] = letter\n        hits += 1\n        print(letter, \"-> hit:\", \" \".join(shown))\n        if \"_\" not in shown:\n            print(\"you win! the word was\", secret)\n            game_over = True\n            break\n    else:\n        misses += 1\n        print(letter, \"-> miss:\", misses, \"of 6,\", \" \".join(shown))\n        if misses == 6:\n            print(\"you lose! the word was\", secret)\n            game_over = True\n            break\nif not game_over:\n    print(\"out of guesses, the word was\", secret)\nprint(\"hits:\", hits, \"misses:\", misses)",
      "tip": "The wrong guess e adds one miss. When n fills the last blank, the game prints the win line and stops.",
      "output": "e -> miss: 1 of 6, _ _ _ _ _ _\np -> hit: p _ _ _ _ _\ny -> hit: p y _ _ _ _\nt -> hit: p y t _ _ _\nh -> hit: p y t h _ _\no -> hit: p y t h o _\nn -> hit: p y t h o n\nyou win! the word was python\nhits: 6 misses: 1"
    },
    "task": "Use the same Hangman game with {{v:secret}} at {{s:\"python\"}} and {{v:guesses}} set to {{s:\"['a', 'p', 'y', 't', 'h', 'o', 'n']\"}}. Print every guess line, the win line and the final hits and misses. Required output:\n{{out:a -> miss: 1 of 6, _ _ _ _ _ _\\np -> hit: p _ _ _ _ _\\ny -> hit: p y _ _ _ _\\nt -> hit: p y t _ _ _\\nh -> hit: p y t h _ _\\no -> hit: p y t h o _\\nn -> hit: p y t h o n\\nyou win! the word was python\\nhits: 6 misses: 1}}",
    "expected": "a -> miss: 1 of 6, _ _ _ _ _ _\np -> hit: p _ _ _ _ _\ny -> hit: p y _ _ _ _\nt -> hit: p y t _ _ _\nh -> hit: p y t h _ _\no -> hit: p y t h o _\nn -> hit: p y t h o n\nyou win! the word was python\nhits: 6 misses: 1",
    "hint": "Only change the first guess from e to a. The rest of the game code stays the same.",
    "require": {
      "re": /(?=[\s\S]*guesses = \["a", "p", "y", "t", "h", "o", "n"\])(?=[\s\S]*for letter in guesses:)(?=[\s\S]*if "_" not in shown:)(?=[\s\S]*print\("hits:", hits, "misses:", misses\))/,
      "message": "Change the first guess to a, keep the game loop and print the full Hangman report."
    }
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "choose your hangman word",
    "intro": "No new words. Play Hangman with your own secret word and letter guesses.",
    "task": "Play Hangman with a {{v:secret}} word you pick and a {{v:guesses}} list of single letters you choose. Each guess prints its letter and the shown word with {{fn:print}}; a correct letter fills every matching blank and a wrong letter adds a miss. End with a win line before six misses or a lose line after six misses, then print hits and misses. Pick your own word and guesses.",
    "expected": "",
    "open": true,
    "require": {
      "re": /(?=[\s\S]*secret\s*=\s*["'][A-Za-z]+["'])(?=[\s\S]*guesses\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+guesses)(?=[\s\S]*print\s*\()/,
      "message": "Keep a secret word and a guesses list, loop over the letters and print each result."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "memoize decorator",
    "ref": {
      "title": "memoize decorator",
      "text": "A memoize decorator keeps a dict from arguments to results.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef memoize(fn):\n    cache = {}\n    calls = [0]\n    @wraps(fn)\n    def wrapper(*args):\n        if args not in cache:\n            calls[0] += 1\n            cache[args] = fn(*args)\n        return cache[args]\n    wrapper.cache = cache\n    wrapper.calls = calls\n    return wrapper",
      "line": "A memoize decorator keeps a dict from arguments to results"
    },
    "lesson": {
      "lead": "A memoize decorator keeps a dict from arguments to results. On a new argument it calls the function and stores the result; on a repeated argument it returns the stored result and skips the call. A small calls counter records how many real calls happened.",
      "steps": [
        "Define memoize with a cache dict and a calls list.",
        "Decorate a small function and call it twice with the same arguments.",
        "Print the results, call counter, cache size, kept name, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef memoize(fn):\n    cache = {}\n    calls = [0]\n    @wraps(fn)\n    def wrapper(*args):\n        if args not in cache:\n            calls[0] += 1\n            cache[args] = fn(*args)\n        return cache[args]\n    wrapper.cache = cache\n    wrapper.calls = calls\n    return wrapper\n@memoize\ndef add(a, my_pumpkin):\n    return a + my_pumpkin\nprint(\"first:\", add(2, 3))\nprint(\"second:\", add(2, 3))\nprint(\"function calls:\", add.calls[0])\nprint(\"cache size:\", len(add.cache))\nprint(\"name kept:\", add.__name__)\nprint(pd.DataFrame({\"measure\": [\"function calls\", \"cache size\"], \"value\": [add.calls[0], len(add.cache)]}).to_string(index=False))\nprint(\"numpy:\", np.array([add.calls[0], len(add.cache)]).tolist())\nplt.close(\"all\")",
      "tip": "The two calls return 5. The second call finds (2, 3) in cache and returns 5 without running add again, so calls stays 1 and the cache holds one key.",
      "output": "first: 5\nsecond: 5\nfunction calls: 1\ncache size: 1\nname kept: add\n       measure  value\nfunction calls      1\n    cache size      1\nnumpy: [1, 1]\n"
    },
    "task": "Write a {{fn:memoize}} decorator with a cache dict and a calls counter list. On a repeated argument tuple return the cached result; on a new tuple add one to the counter, call the function and store the result. Attach {{v:wrapper.cache}} and {{v:wrapper.calls}}. Decorate {{fn:slow_square}} that returns {{v:cabbage}} times itself. Call it with {{v:first_n}} = {{n:4}} twice and with {{v:other_n}} = {{n:5}} once. Print {{s:\"first:\"}} and the first result, {{s:\"repeat:\"}} and the repeat result, {{s:\"other:\"}} and the {{n:5}} result, {{s:\"real calls:\"}} and the counter, {{s:\"cache size:\"}} and the cache length, a DataFrame with columns {{s:\"n\"}} and {{s:\"result\"}}, and {{s:\"numpy:\"}} with the first and other results. Required output:\n{{out:first: 16\\nrepeat: 16\\nother: 25\\nreal calls: 2\\ncache size: 2\\nn result\\n4 16\\n5 25\\nnumpy: [16, 25]}}",
    "expected": "first: 16\nrepeat: 16\nother: 25\nreal calls: 2\ncache size: 2\nn result\n4 16\n5 25\nnumpy: [16, 25]",
    "hint": "The args tuple is the cache key. Return from the cache before you add to the call counter, so a repeat does not count as a real call.",
    "require": {
      "re": /(?=[\s\S]*def memoize\(fn\):)(?=[\s\S]*if args in cache:)(?=[\s\S]*wrapper\.cache = cache)(?=[\s\S]*wrapper\.calls = calls)/,
      "message": "Memoize slow_square with a cache and call counter, call it with repeated arguments and print the call count and table."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "second call cached",
    "ref": {
      "title": "second call cached",
      "text": "A slow pure function always returns the same result for the same input. With memoize, the second call reads the cache; the call counter stays at one, so the work repeats zero times.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@memoize\ndef slow_square(n):\n    total = 0\n    for _ in range(n):\n        total += n\n    return total\nprint(slow_square(6), slow_square(6), slow_square.calls[0])",
      "line": "A slow pure function always returns the same result for the same input"
    },
    "lesson": {
      "lead": "A slow pure function always returns the same result for the same input. With memoize, the second call reads the cache; the call counter stays at one, so the work repeats zero times.",
      "steps": [
        "Define memoize and decorate slow_square, which adds n to total n times.",
        "Call it once, then call it again with the same input.",
        "Print both results, the call counter after each call, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef memoize(fn):\n    cache = {}\n    calls = [0]\n    @wraps(fn)\n    def wrapper(*args):\n        if args not in cache:\n            calls[0] += 1\n            cache[args] = fn(*args)\n        return cache[args]\n    wrapper.cache = cache\n    wrapper.calls = calls\n    return wrapper\n@memoize\ndef slow_square(n):\n    total = 0\n    for _ in range(n):\n        total += n\n    return total\nfirst = slow_square(6)\nfirst_calls = slow_square.calls[0]\nsecond = slow_square(6)\nsecond_calls = slow_square.calls[0]\nprint(\"first result:\", first, \"calls after first:\", first_calls)\nprint(\"second result:\", second, \"calls after second:\", second_calls)\nprint(\"cache size:\", len(slow_square.cache))\nprint(\"same result:\", first == second)\nprint(pd.DataFrame({\"call\": [\"first\", \"second\"], \"result\": [first, second], \"calls\": [first_calls, second_calls]}).to_string(index=False))\nprint(\"numpy:\", np.array([first_calls, second_calls, len(slow_square.cache)]).tolist())\nplt.close(\"all\")",
      "tip": "The loop in slow_square is a fixed stand-in for slow work. It runs only on the first call, so first_calls and second_calls are both 1. The second call is instant because it reads the cache.",
      "output": "first result: 36 calls after first: 1\nsecond result: 36 calls after second: 1\ncache size: 1\nsame result: True\n  call  result  calls\n first      36      1\nsecond      36      1\nnumpy: [1, 1, 1]\n"
    },
    "task": "Define a {{fn:memoize}} decorator that stores results in {{v:wrapper.cache}} and counts real calls in {{v:wrapper.calls}}. Decorate {{fn:slow_double}} that returns twice its argument. Call it with {{v:first_n}} = {{n:6}}, then {{v:first_n}} again, then {{v:other_n}} = {{n:3}}. Put the three results in a list and print {{s:\"results:\"}} and that list, {{s:\"real calls:\"}} and the counter, {{s:\"cache size:\"}} and the cache length, a DataFrame with columns {{s:\"call\"}} and {{s:\"value\"}}, and {{s:\"numpy:\"}} with the results as a list. Required output:\n{{out:results: [12, 12, 6]\\nreal calls: 2\\ncache size: 2\\ncall value\\n1 12\\n2 12\\n3 6\\nnumpy: [12, 12, 6]}}",
    "expected": "results: [12, 12, 6]\nreal calls: 2\ncache size: 2\ncall value\n1 12\n2 12\n3 6\nnumpy: [12, 12, 6]",
    "hint": "The second call with 6 finds the same argument tuple in the cache and returns without adding to the call counter.",
    "require": {
      "re": /(?=[\s\S]*def memoize\s*\(\s*fn\s*\)\s*:)(?=[\s\S]*if args in cache\s*:)(?=[\s\S]*slow_double\s*\()/,
      "message": "Memoize slow_double, call it with 6 twice and 3 once, then print the results, real calls and cache size."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "clear cache manager",
    "ref": {
      "title": "clear cache manager",
      "text": "A context manager made with @contextmanager can clear a memoized cache in its finally block. The wrapped function keeps its cache during the with block and starts fresh after it.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n@contextmanager\ndef fresh_cache(fn):\n    try:\n        yield fn\n    finally:\n        fn.cache.clear()\n        fn.calls[0] = 0",
      "line": "A context manager made with @contextmanager can clear a memoized cache in its finally block"
    },
    "lesson": {
      "lead": "A context manager made with @contextmanager can clear a memoized cache in its finally block. The wrapped function keeps its cache during the with block and starts fresh after it.",
      "steps": [
        "Define memoize and fresh_cache with @contextmanager, try, yield and finally.",
        "Inside with fresh_cache(slow_square) as cached, call cached twice and print counters.",
        "After the block, print cache size and calls, call again and print, then a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef memoize(fn):\n    cache = {}\n    calls = [0]\n    @wraps(fn)\n    def wrapper(*args):\n        if args not in cache:\n            calls[0] += 1\n            cache[args] = fn(*args)\n        return cache[args]\n    wrapper.cache = cache\n    wrapper.calls = calls\n    return wrapper\n@contextmanager\ndef fresh_cache(fn):\n    try:\n        yield fn\n    finally:\n        fn.cache.clear()\n        fn.calls[0] = 0\n@memoize\ndef slow_square(n):\n    my_sprout = 0\n    for _ in range(n):\n        my_sprout += n\n    return my_sprout\nwith fresh_cache(slow_square) as cached:\n    my_bean = cached(5)\n    second = cached(5)\n    during_calls = slow_square.calls[0]\n    during_cache = len(slow_square.cache)\nprint(\"during calls:\", during_calls, \"during cache:\", during_cache)\nprint(\"cache after clear:\", len(slow_square.cache), \"calls after clear:\", slow_square.calls[0])\nfresh = slow_square(5)\nprint(\"fresh result:\", fresh, \"fresh calls:\", slow_square.calls[0], \"fresh cache:\", len(slow_square.cache))\nprint(pd.DataFrame({\"phase\": [\"during\", \"after clear\", \"fresh call\"], \"calls\": [during_calls, 0, slow_square.calls[0]], \"cache\": [during_cache, 0, len(slow_square.cache)]}).to_string(index=False))\nprint(\"numpy:\", np.array([during_calls, 0, slow_square.calls[0]]).tolist())\nplt.close(\"all\")",
      "tip": "Inside the block, the second call reads the cache, so calls stays 1 and cache holds one item. When the block ends, finally clears the cache and resets calls to 0. The next call starts fresh with calls 1 and cache 1.",
      "output": "during calls: 1 during cache: 1\ncache after clear: 0 calls after clear: 0\nfresh result: 25 fresh calls: 1 fresh cache: 1\n      phase  calls  cache\n     during      1      1\nafter clear      0      0\n fresh call      1      1\nnumpy: [1, 0, 1]\n"
    },
    "task": "Define {{fn:memoize}} and a context manager {{fn:fresh_cache}} with {{fn:contextmanager}} that yields the wrapped function and clears its cache in a finally block. Decorate {{fn:triple}} that returns three times its argument. Print {{s:\"before:\"}} and the result of calling {{fn:triple}} with {{v:value}} = {{n:4}}, plus {{s:\"calls:\"}} and the call counter. Inside a with block on {{fn:fresh_cache}}, call {{v:onion}} with {{v:value}} twice and print {{s:\"inside:\"}} and both results, {{s:\"calls:\"}} and the counter, and {{s:\"cache size:\"}} and the cache length. After the block print {{s:\"after cache:\"}} and the cache dict, {{s:\"calls:\"}} and the counter, then call {{fn:triple}} with {{v:value}} and print {{s:\"recomputed:\"}} and the result, {{s:\"calls:\"}} and the counter. Print a DataFrame with columns {{s:\"step\"}} and {{s:\"value\"}}, and {{s:\"numpy:\"}} with a list holding {{n:12}}. Required output:\n{{out:before: 12 calls: 1\\ninside: 12 12 calls: 1 cache size: 1\\nafter cache: {} calls: 1\\nrecomputed: 12 calls: 2\\nstep value\\nbefore 12\\ninside 12\\nafter 12\\nnumpy: [12]}}",
    "expected": "before: 12 calls: 1\ninside: 12 12 calls: 1 cache size: 1\nafter cache: {} calls: 1\nrecomputed: 12 calls: 2\nstep value\nbefore 12\ninside 12\nafter 12\nnumpy: [12]",
    "hint": "Put yield inside try and cache.clear in finally so the cache clears after the with block, even if an error happens.",
    "require": {
      "re": /(?=[\s\S]*@contextmanager)(?=[\s\S]*def fresh_cache\(wrapper\):)(?=[\s\S]*finally:)(?=[\s\S]*wrapper\.cache\.clear\(\))/,
      "message": "Write memoize and a fresh_cache context manager that clears the cache in finally, then show calls before, inside and after."
    }
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "tiny cache program",
    "ref": {
      "title": "tiny cache program",
      "text": "This is the whole tiny cache in one program.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwith fresh_cache(slow_square) as cached:\n    first = cached(9)\n    calls_after_first = slow_square.calls[0]\n    second = cached(9)\n    calls_after_second = slow_square.calls[0]\nprint(\"cache after clear:\", len(slow_square.cache), slow_square.calls[0])",
      "line": "This is the whole tiny cache in one program"
    },
    "lesson": {
      "lead": "This is the whole tiny cache in one program. memoize stores results and counts real calls, fresh_cache clears the cache after the with block, and a fixed counter shows that the second call does not run the function again. A bar picture of the counter is saved in memory and closed.",
      "steps": [
        "Define memoize, fresh_cache and memoized slow_square.",
        "Inside the with block call 9, 9 again and 5, and record the call counter after each.",
        "Show the counters during and after the block, a fresh call, summary, memory bar picture, table and NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef memoize(fn):\n    cache = {}\n    calls = [0]\n    @wraps(fn)\n    def wrapper(*args):\n        if args not in cache:\n            calls[0] += 1\n            cache[args] = fn(*args)\n        return cache[args]\n    wrapper.cache = cache\n    wrapper.calls = calls\n    return wrapper\n@contextmanager\ndef fresh_cache(fn):\n    try:\n        yield fn\n    finally:\n        fn.cache.clear()\n        fn.calls[0] = 0\n@memoize\ndef slow_square(n):\n    my_pepper = 0\n    for _ in range(n):\n        my_pepper += n\n    return my_pepper\nwith fresh_cache(slow_square) as cached:\n    first = cached(9)\n    calls_after_first = slow_square.calls[0]\n    second = cached(9)\n    calls_after_second = slow_square.calls[0]\n    third = cached(5)\n    calls_after_third = slow_square.calls[0]\n    during_calls = slow_square.calls[0]\n    during_cache = len(slow_square.cache)\nprint(\"first result:\", first, \"calls:\", calls_after_first)\nprint(\"second result:\", second, \"calls:\", calls_after_second)\nprint(\"third result:\", third, \"calls:\", calls_after_third)\nprint(\"during calls:\", during_calls, \"during cache:\", during_cache)\nprint(\"cache after clear:\", len(slow_square.cache), \"calls after clear:\", slow_square.calls[0])\nfresh = slow_square(9)\nprint(\"fresh result:\", fresh, \"fresh calls:\", slow_square.calls[0], \"fresh cache:\", len(slow_square.cache))\nsummary = {\"cache\": len(slow_square.cache), \"calls\": slow_square.calls[0], \"last\": fresh}\nprint(\"summary:\", summary)\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar([\"first call\", \"second call\", \"new input\"], [calls_after_first, calls_after_second, calls_after_third])\nax.set_title(\"function calls behind the cache\")\nax.set_ylabel(\"calls\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.get_fignums())\nprint(pd.DataFrame({\"event\": [\"first call\", \"second call\", \"new input\"], \"calls\": [calls_after_first, calls_after_second, calls_after_third]}).to_string(index=False))\nprint(\"numpy:\", np.array([calls_after_first, calls_after_second, calls_after_third]).tolist())\nplt.close(\"all\")",
      "tip": "The counter stays at 1 after the second call to 9, rises to 2 for the new input 5, and drops to 0 after the with block clears the cache. The bar picture shows the counter, not a time.",
      "output": "first result: 81 calls: 1\nsecond result: 81 calls: 1\nthird result: 25 calls: 2\nduring calls: 2 during cache: 2\ncache after clear: 0 calls after clear: 0\nfresh result: 81 fresh calls: 1 fresh cache: 1\nsummary: {'cache': 1, 'calls': 1, 'last': 81}\nsaved figure: True\nclosed: True\n      event  calls\n first call      1\nsecond call      1\n  new input      2\nnumpy: [1, 1, 2]\n"
    },
    "task": "Build the tiny cache program. Define {{fn:memoize}} with cache, calls and hits counters attached as {{v:wrapper.cache}}, {{v:wrapper.calls}} and {{v:wrapper.hits}}. Define {{fn:clear_cache}} with {{fn:contextmanager}} to clear the cache in finally. Decorate {{fn:slow_add}} that adds two numbers. Call it first with {{v:a}} = {{n:3}} and {{v:b}} = {{n:4}}. Inside a with block on the clearer, call {{v:shallot}} with {{v:a}} and {{v:b}} twice. After the block call {{fn:slow_add}} with {{v:a}} and {{v:b}} again. Print {{s:\"first:\"}} and the first result, {{s:\"inside:\"}} and both inside results, {{s:\"after:\"}} and the after result, {{s:\"calls:\"}} and the real call count, {{s:\"hits:\"}} and the hit count, and {{s:\"cache size:\"}} and the cache length. Draw a bar chart of real calls and cache hits, save it as PNG to {{fn:io.BytesIO}}, close the figure, print {{s:\"saved figure:\"}} and whether bytes exist, {{s:\"closed:\"}} and whether no figures remain, a DataFrame with columns {{s:\"stage\"}} and {{s:\"value\"}}, and {{s:\"numpy:\"}} with calls and hits as a list. Required output:\n{{out:first: 7\\ninside: 7 7\\nafter: 7\\ncalls: 2\\nhits: 2\\ncache size: 1\\nsaved figure: true\\nclosed: true\\nstage value\\nfirst 7\\ninside 7\\nafter 7\\nnumpy: [2, 2]}}",
    "expected": "first: 7\ninside: 7 7\nafter: 7\ncalls: 2\nhits: 2\ncache size: 1\nsaved figure: true\nclosed: true\nstage value\nfirst 7\ninside 7\nafter 7\nnumpy: [2, 2]",
    "hint": "A cache hit returns the stored result before calling the function. After the with block the cache is empty, so the next call counts as a real call.",
    "require": {
      "re": /(?=[\s\S]*def memoize\s*\(\w+\):)(?=[\s\S]*hits\[0\] \+= 1)(?=[\s\S]*def clear_cache\s*\(\w+\):)(?=[\s\S]*fig\.savefig\(buf, format="png"\))/,
      "message": "Build the tiny cache with memoize, a clear_cache manager, call and hit counters, a bar chart, table and array."
    }
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "clear cache challenge",
    "intro": "No new words. Count cache calls and hits with your own words, then clear the cache.",
    "task": "Write a stronger memoize decorator with cache, calls and hits. On a new argument tuple add one to calls, call the function and store the result; on a repeated tuple add one to hits and return the stored result. Attach {{v:wrapper.cache}}, {{v:wrapper.calls}} and {{v:wrapper.hits}}. Define a {{fn:clear_cache}} context manager that clears the wrapper cache in finally. Decorate {{fn:combine}} that joins two words you pick with a dash. Call it first with two words you pick, then repeat the same call. Inside a with block on the clearer, call combine with the same two words once and with a new first word and your second word once. Print labelled results first, repeat, inside hit and inside new; after the block print the cache dict, call combine with your first pair, and print final, calls, hits and cache size. Build a DataFrame with stage and value columns, then print the labelled results, the numpy calls and hits list and a short built line. Pick your own words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+memoize\s*\()(?=[\s\S]*hits)(?=[\s\S]*def\s+clear_cache\s*\()(?=[\s\S]*finally)(?=[\s\S]*\.cache\.clear\s*\()(?=[\s\S]*pd\.DataFrame)/,
      "message": "Track calls and hits in memoize, clear the cache with a context manager and print the results and counters."
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "build word index",
    "ref": {
      "title": "sorted word index",
      "text": "Split a fixed text into lowercase words, keep each word once and sort the list with sorted(set(...)). The sorted list is the index that binary search can use.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwords = text.lower().split()\nunique_words = sorted(set(words))\nprint(\"unique:\", unique_words)",
      "line": "Split a fixed text into lowercase words, keep each word once and sort the list with sorted(set(...))"
    },
    "lesson": {
      "lead": "Split a fixed text into lowercase words, keep each word once and sort the list with sorted(set(...)). The sorted list is the index that binary search can use.",
      "steps": [
        "Make a fixed text string in lowercase words.",
        "Split it into words and build a unique sorted list with sorted(set(words)).",
        "Print the word count, unique count, unique list, sorted check, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = \"the quick brown fox jumps over the lazy dog\"\nwords = text.lower().split()\nunique_words = sorted(set(words))\nprint(\"words:\", len(words))\nprint(\"unique count:\", len(unique_words))\nprint(\"unique:\", unique_words)\nprint(\"sorted:\", unique_words == sorted(unique_words))\nprint(pd.DataFrame({\"word\": unique_words, \"length\": [len(word) for word in unique_words]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(word) for word in unique_words]).tolist())\nplt.close(\"all\")",
      "tip": "text.lower().split() gives every word in lowercase. set(words) drops repeats such as the, and sorted() puts the unique words in alphabetical order.",
      "output": "words: 9\nunique count: 8\nunique: ['brown', 'dog', 'fox', 'jumps', 'lazy', 'over', 'quick', 'the']\nsorted: True\n word  length\nbrown       5\n  dog       3\n  fox       3\njumps       5\n lazy       4\n over       4\nquick       5\n  the       3\nnumpy: [5, 3, 3, 5, 4, 4, 5, 3]\n"
    },
    "task": "Set {{v:pumpkin}} to {{s:\"warm soup and fresh bread with warm tea\"}}. Split it into lowercase words, build the unique sorted word index with {{fn:sorted}} and {{fn:set}}, and print {{s:\"words:\"}} and the word list, {{s:\"index:\"}} and the sorted index, {{s:\"count:\"}} and the index length, a DataFrame with columns {{s:\"word\"}} and {{s:\"letters\"}}, and {{s:\"numpy:\"}} with letter counts as a list. Required output:\n{{out:words: ['warm', 'soup', 'and', 'fresh', 'bread', 'with', 'warm', 'tea']\\nindex: ['and', 'bread', 'fresh', 'soup', 'tea', 'warm', 'with']\\ncount: 7\\nword letters\\nand 3\\nbread 5\\nfresh 5\\nsoup 4\\ntea 3\\nwarm 4\\nwith 4\\nnumpy: [3, 5, 5, 4, 3, 4, 4]}}",
    "expected": "words: ['warm', 'soup', 'and', 'fresh', 'bread', 'with', 'warm', 'tea']\nindex: ['and', 'bread', 'fresh', 'soup', 'tea', 'warm', 'with']\ncount: 7\nword letters\nand 3\nbread 5\nfresh 5\nsoup 4\ntea 3\nwarm 4\nwith 4\nnumpy: [3, 5, 5, 4, 3, 4, 4]",
    "hint": "Lowercase and split first, then set removes repeats and sorted puts the unique words in order.",
    "require": {
      "re": /(?=[\s\S]*pumpkin = "warm soup and fresh bread with warm tea")(?=[\s\S]*sorted\(set\(words\)\))/,
      "message": "Split the text into lowercase words, build the sorted unique index and print the words, table and lengths."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "binary search index",
    "ref": {
      "title": "search sorted index",
      "text": "Binary search compares the target word with the middle word and moves low or high past the middle. It returns the index of the word or -1 when the word is missing.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwhile low <= high:\n    my_cress = (low + high) // 2\n    if items[my_cress] == target:\n        return my_cress, steps\n    if items[my_cress] < target:\n        low = my_cress + 1\n    else:\n        high = my_cress - 1\nreturn -1, steps",
      "line": "Binary search compares the target word with the middle word and moves low or high past the…"
    },
    "lesson": {
      "lead": "Binary search compares the target word with the middle word and moves low or high past the middle. It returns the index of the word or -1 when the word is missing. The index must be sorted first.",
      "steps": [
        "Build the sorted word index from the last lesson.",
        "Write binary_search(items, target) that returns (index, steps).",
        "Search for one word present and one word missing, then print a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_yam = \"the quick brown fox jumps over the lazy dog\"\nwords = my_yam.lower().split()\nunique_words = sorted(set(words))\ndef binary_search(items, target):\n    low, high = 0, len(items) - 1\n    steps = 0\n    while low <= high:\n        my_fennel = (low + high) // 2\n        steps += 1\n        if items[my_fennel] == target:\n            return my_fennel, steps\n        if items[my_fennel] < target:\n            low = my_fennel + 1\n        else:\n            high = my_fennel - 1\n    return -1, steps\ntargets = [\"fox\", \"the\", \"cat\"]\nresults = []\nfor target in targets:\n    my_chard, steps = binary_search(unique_words, target)\n    results.append({\"target\": target, \"index\": my_chard, \"steps\": steps})\nfor my_kale in results:\n    print(my_kale[\"target\"] + \":\", \"index\", my_kale[\"index\"], \"steps\", my_kale[\"steps\"])\nprint(pd.DataFrame(results).to_string(index=False))\nprint(\"numpy:\", np.array([my_kale[\"index\"] for my_kale in results]).tolist())\nplt.close(\"all\")",
      "tip": "fox sits at index 2 and the sits at index 7. cat is missing, so the search ends with -1. Each step cuts the range in half, so the search reads only a few words.",
      "output": "fox: index 2 steps 3\nthe: index 7 steps 4\ncat: index -1 steps 3\ntarget  index  steps\n   fox      2      3\n   the      7      4\n   cat     -1      3\nnumpy: [2, 7, -1]\n"
    },
    "task": "Build a sorted word index from {{s:\"apricot banana cherry date fig grape kiwi lemon mango peach\"}}. Define {{fn:binary_search}} with parameters {{v:marrow}} and {{v:target}} that compares against the middle word and moves the low or high bound, returning the index or {{n:-1}}. Search for {{s:\"kiwi\"}} and {{s:\"quince\"}}. Print {{s:\"index:\"}} and the sorted index, {{s:\"kiwi at:\"}} and its result, {{s:\"quince at:\"}} and its result, a DataFrame with columns {{s:\"query\"}} and {{s:\"result\"}}, and {{s:\"numpy:\"}} with both results as a list. Required output:\n{{out:index: ['apricot', 'banana', 'cherry', 'date', 'fig', 'grape', 'kiwi', 'lemon', 'mango', 'peach']\\nkiwi at: 6\\nquince at: -1\\nquery result\\nkiwi 6\\nquince -1\\nnumpy: [6, -1]}}",
    "expected": "index: ['apricot', 'banana', 'cherry', 'date', 'fig', 'grape', 'kiwi', 'lemon', 'mango', 'peach']\nkiwi at: 6\nquince at: -1\nquery result\nkiwi 6\nquince -1\nnumpy: [6, -1]",
    "hint": "Keep low and high pointers around the middle index. Stop when low passes high and return -1 for a missing word.",
    "require": {
      "re": /(?=[\s\S]*def binary_search\(marrow, target\):)(?=[\s\S]*while low <= high:)(?=[\s\S]*mid = \(low \+ high\) \/\/ 2)/,
      "message": "Write binary_search by hand on a sorted index and check it with a present word and a missing word."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "your own sorted word lookup",
    "ref": {
      "title": "check with bisect",
      "text": "bisect_left gives the position where the target word belongs in a sorted list.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\npos = bisect.bisect_left(unique_words, target)\nfound = pos < len(unique_words) and unique_words[pos] == target\nexpected = pos if found else -1\nprint(\"match:\", manual_index == expected)",
      "line": "Bisect_left gives the position where the target word belongs in a sorted list"
    },
    "lesson": {
      "lead": "bisect_left gives the position where the target word belongs in a sorted list. Check that the position is inside the list and that the word at that position is the target; otherwise the word is missing. That checks the by-hand binary search result.",
      "steps": [
        "Build the sorted word index and binary_search.",
        "For each target, get the by-hand result and the bisect position.",
        "Check found and match, then print target lines, an all-match line, a table and a NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_okra = \"the quick brown fox jumps over the lazy dog\"\nwords = my_okra.lower().split()\nunique_words = sorted(set(words))\ndef binary_search(my_apricot, target):\n    my_walnut, my_almond = 0, len(my_apricot) - 1\n    steps = 0\n    while my_walnut <= my_almond:\n        my_hazel = (my_walnut + my_almond) // 2\n        steps += 1\n        if my_apricot[my_hazel] == target:\n            return my_hazel, steps\n        if my_apricot[my_hazel] < target:\n            my_walnut = my_hazel + 1\n        else:\n            my_almond = my_hazel - 1\n    return -1, steps\ntargets = [\"fox\", \"the\", \"cat\", \"dog\"]\nmain_turnip = []\nfor target in targets:\n    manual_index, steps = binary_search(unique_words, target)\n    pos = bisect.bisect_left(unique_words, target)\n    found = pos < len(unique_words) and unique_words[pos] == target\n    expected = pos if found else -1\n    main_turnip.append({\"target\": target, \"binary\": manual_index, \"bisect\": pos, \"found\": found, \"match\": manual_index == expected})\nfor main_leek in main_turnip:\n    print(main_leek[\"target\"] + \":\", \"binary\", main_leek[\"binary\"], \"bisect\", main_leek[\"bisect\"], \"found\", main_leek[\"found\"])\nprint(\"all match:\", all(main_leek[\"match\"] for main_leek in main_turnip))\nprint(pd.DataFrame(main_turnip).to_string(index=False))\nprint(\"numpy:\", np.array([main_leek[\"binary\"] for main_leek in main_turnip]).tolist())\nplt.close(\"all\")",
      "tip": "For a missing word such as cat, binary_search returns -1 while bisect_left returns the insertion point. The expected value is pos only when found is True, otherwise -1, so both checks agree.",
      "output": "fox: binary 2 bisect 2 found True\nthe: binary 7 bisect 7 found True\ncat: binary -1 bisect 1 found False\ndog: binary 1 bisect 1 found True\nall match: True\ntarget  binary  bisect  found  match\n   fox       2       2   True   True\n   the       7       7   True   True\n   cat      -1       1  False   True\n   dog       1       1   True   True\nnumpy: [2, 7, -1, 1]\n"
    },
    "task": "Build your own sorted index from at least five words of your choice. Define {{fn:find_bisect}} with parameters {{v:words}} and {{v:target}} that gets a position from {{fn:bisect.bisect_left}} and returns it only when the position is inside the list and the word there matches; otherwise return {{n:-1}}. Print {{s:\"index:\"}} and the index, then test one word that is present and one word that is missing. Print each word and its position.",
    "expected": "",
    "hint": "Sort a set of your words, then use bisect_left and check the word at that position before you return the index.",
    "require": {
      "re": /(?=[\s\S]*def\s+find_bisect\s*\()(?=[\s\S]*bisect_left\s*\()/,
      "message": "Use bisect_left inside find_bisect."
    },
    "intro": "Choose your own words and test bisect_left on a sorted index.",
    "open": true
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "search tool program",
    "ref": {
      "title": "search tool program",
      "text": "This is the whole search tool in one program.",
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nunique_words = sorted(set(words))\nmanual_index, steps = binary_search(unique_words, target)\nmain_parsnip = bisect.bisect_left(unique_words, target)\nfound = main_parsnip < len(unique_words) and unique_words[main_parsnip] == target\nmatch = manual_index == (main_parsnip if found else -1)",
      "line": "This is the whole search tool in one program"
    },
    "lesson": {
      "lead": "This is the whole search tool in one program. It builds a sorted index of unique words from a text string, searches the index with binary search by hand, checks every answer with bisect, and prints fixed results for a few fixed words. A bar picture of the steps is saved in memory and closed.",
      "steps": [
        "Build words, unique_words and binary_search for a fixed text.",
        "For each fixed target, record the manual index, bisect position, found flag, match and steps.",
        "Print the index, each result, all match, summary, memory bar picture, table and NumPy check."
      ],
      "code": "import io\nimport json\nimport time\nimport heapq\nimport bisect\nimport csv\nfrom dataclasses import dataclass, asdict, replace, FrozenInstanceError\nfrom contextlib import contextmanager\nfrom functools import wraps\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntext = \"small steps build strong skills and small tools save time\"\nwords = text.lower().split()\nunique_words = sorted(set(words))\ndef binary_search(main_beet, target):\n    main_lentil, main_barley = 0, len(main_beet) - 1\n    steps = 0\n    while main_lentil <= main_barley:\n        main_oatcake = (main_lentil + main_barley) // 2\n        steps += 1\n        if main_beet[main_oatcake] == target:\n            return main_oatcake, steps\n        if main_beet[main_oatcake] < target:\n            main_lentil = main_oatcake + 1\n        else:\n            main_barley = main_oatcake - 1\n    return -1, steps\ntargets = [\"small\", \"tools\", \"save\", \"cat\", \"skills\"]\nmain_rye = []\nfor target in targets:\n    manual_index, steps = binary_search(unique_words, target)\n    main_millet = bisect.bisect_left(unique_words, target)\n    found = main_millet < len(unique_words) and unique_words[main_millet] == target\n    match = manual_index == (main_millet if found else -1)\n    main_rye.append({\"target\": target, \"manual\": manual_index, \"bisect\": main_millet, \"found\": found, \"match\": match, \"steps\": steps})\nsummary = {\"words\": len(words), \"unique\": len(unique_words), \"found\": sum(1 for main_carrot in main_rye if main_carrot[\"found\"]), \"steps\": sum(main_carrot[\"steps\"] for main_carrot in main_rye)}\nprint(\"words:\", len(words), \"unique:\", len(unique_words))\nprint(\"index:\", unique_words)\nfor main_carrot in main_rye:\n    print(main_carrot[\"target\"] + \":\", \"found\" if main_carrot[\"found\"] else \"missing\", \"index\", main_carrot[\"manual\"], \"bisect\", main_carrot[\"bisect\"], \"steps\", main_carrot[\"steps\"])\nprint(\"all match:\", all(main_carrot[\"match\"] for main_carrot in main_rye))\nprint(\"summary:\", summary)\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar([main_carrot[\"target\"] for main_carrot in main_rye], [main_carrot[\"steps\"] for main_carrot in main_rye])\nax.set_title(\"binary search steps per word\")\nax.set_ylabel(\"steps\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.get_fignums())\nprint(pd.DataFrame(main_rye).to_string(index=False))\nprint(\"numpy:\", np.array([main_carrot[\"steps\"] for main_carrot in main_rye]).tolist())\nplt.close(\"all\")",
      "tip": "The index holds nine sorted words. The check agrees with bisect for every target, including cat, which is missing. The steps total 15 in fixed counts, and the picture shows those counts, not a time value.",
      "output": "words: 10 unique: 9\nindex: ['and', 'build', 'save', 'skills', 'small', 'steps', 'strong', 'time', 'tools']\nsmall: found index 4 bisect 4 steps 1\ntools: found index 8 bisect 8 steps 4\nsave: found index 2 bisect 2 steps 3\ncat: missing index -1 bisect 2 steps 3\nskills: found index 3 bisect 3 steps 4\nall match: True\nsummary: {'words': 10, 'unique': 9, 'found': 4, 'steps': 15}\nsaved figure: True\nclosed: True\ntarget  manual  bisect  found  match  steps\n small       4       4   True   True      1\n tools       8       8   True   True      4\n  save       2       2   True   True      3\n   cat      -1       2  False   True      3\nskills       3       3   True   True      4\nnumpy: [1, 4, 3, 3, 4]\n"
    },
    "task": "Build a search tool over {{s:\"the quick brown fox jumps over the lazy dog and the fox runs\"}}. Make a sorted unique word index. Define {{fn:binary_search}} by hand and {{fn:bisect_check}} using {{fn:bisect.bisect_left}}, both returning an index or {{n:-1}}. Search for {{s:\"fox\"}}, {{s:\"cat\"}} and {{s:\"the\"}}. Print {{s:\"index:\"}} and the index, {{s:\"queries:\"}} and the queries, {{s:\"binary:\"}} and the binary results, {{s:\"bisect:\"}} and the bisect results, {{s:\"same:\"}} and whether both result lists match, a DataFrame with columns {{s:\"query\"}}, {{s:\"binary\"}} and {{s:\"bisect\"}}, and {{s:\"numpy:\"}} with the binary results as a list. Required output:\n{{out:index: ['and', 'brown', 'dog', 'fox', 'jumps', 'lazy', 'over', 'quick', 'runs', 'the']\\nqueries: ['fox', 'cat', 'the']\\nbinary: [3, -1, 9]\\nbisect: [3, -1, 9]\\nsame: true\\nquery binary bisect\\nfox 3 3\\ncat -1 -1\\nthe 9 9\\nnumpy: [3, -1, 9]}}",
    "expected": "index: ['and', 'brown', 'dog', 'fox', 'jumps', 'lazy', 'over', 'quick', 'runs', 'the']\nqueries: ['fox', 'cat', 'the']\nbinary: [3, -1, 9]\nbisect: [3, -1, 9]\nsame: true\nquery binary bisect\nfox 3 3\ncat -1 -1\nthe 9 9\nnumpy: [3, -1, 9]",
    "hint": "Both search functions do the same job on a sorted list. Run every query through each and compare the result lists.",
    "require": {
      "re": /(?=[\s\S]*def binary_search\(words, target\):)(?=[\s\S]*def bisect_check\(words, target\):)(?=[\s\S]*binary_results == bisect_results)/,
      "message": "Build the search tool with a manual binary search and a bisect check, compare results and print the table."
    }
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "projects viii exit",
    "intro": "No new words. Combine a timer, cleaner, log reader, hangman, cache and search with your own data.",
    "task": "Build one program with all six parts on your data. Timer: define {{fn:timed}}, decorate {{fn:slow_lookup}} over a list with step count and {{fn:fast_lookup}} over a set; search your {{v:numbers}} for a target and print steps and value match. Cleaner: define frozen {{fn:Row}} and parse your rows (good, bad, duplicate); keep best score per lowercased name; print clean rows and total. Log: define {{fn:LogLines}} and {{fn:LogReader}}, read your log lines in a with block; print log counts, error lines and closed state. Hangman: pick a secret word and guesses; fill matching blanks and print the win line and hits/misses. Cache: define {{fn:memoize}} and {{fn:clear_cache}}; decorate {{fn:combine}} to add two numbers you pick; call twice, inside a with block and once after; print cache result, calls and hits. Search: build a sorted unique index from your words; define {{fn:binary_search}} and {{fn:bisect_check}}; search for found and missing words; print index, positions and search same. Print a DataFrame of part/value for the six values and the numpy list. Pick your data.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+timed\s*\()(?=[\s\S]*@dataclass\(frozen=True\))(?=[\s\S]*class\s+LogReader)(?=[\s\S]*def\s+clear_cache\s*\()(?=[\s\S]*def\s+bisect_check\s*\()(?=[\s\S]*for\s+\w+\s+in\s+guesses)(?=[\s\S]*class\s+LogLines)/,
      "message": "Combine the timer, cleaner, log reader, hangman game, cache and search parts into one program and print the summary table."
    },
    "open": true
  }
];
