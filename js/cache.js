export const CACHE_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "the same call twice",
    "ref": {
      "title": "repeated work",
      "text": "A function often gets the same input more than once. Each call does the work again unless you remember the answer.",
      "code": "def square(n):\n    return n * n\na = square(7)",
      "line": "A function often gets the same input more than once"
    },
    "lesson": {
      "lead": "A function often gets the same input more than once. Each call does the work again unless you remember the answer. Start by seeing the same call twice.",
      "steps": [
        "Write a small square function.",
        "Call it twice with the same number.",
        "Print both results in a small table and note that the work ran twice."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef square(n):\n    return n * n\na = square(7)\npurse = square(7)\ntable = pd.DataFrame({\"call\": [1, 2], \"input\": [7, 7], \"result\": [a, purse]})\nprint(table.to_string(index=False))\nprint(\"same result:\", a == purse)\nprint(\"array check:\", int((np.array([7]) ** 2)[0]))\nprint(\"work done twice:\", True)\nplt.close(\"all\")",
      "tip": "The answer is the same both times, but the function body runs twice. A cache can skip the second run.",
      "output": " call  input  result\n    1      7      49\n    2      7      49\nsame result: True\narray check: 49\nwork done twice: True"
    },
    "task": "Write {{fn:square}} to return {{v:store}} times {{v:store}}. Call it twice with {{n:7}} into {{v:a}} and {{v:stash}}, build a table with the call number, input and result, and print the table, the same-result check, the NumPy array check and the repeated-work line.\nShow the output:\n{{out:call input result\\n1 7 49\\n2 7 49\\nsame result: true\\narray check: 49\\nwork done twice: true}}",
    "expected": "call input result\n1 7 49\n2 7 49\nsame result: true\narray check: 49\nwork done twice: true",
    "hint": "Write square(store) and call it twice with 7. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+square\s*\()(?=[\s\S]*square\s*\(\s*7\s*\))/,
      "message": "Write square(store) and call it twice with 7."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a dictionary cache",
    "ref": {
      "title": "dict cache",
      "text": "A dictionary can store a result under its input. Check the key first; if it is there, return the stored value.",
      "code": "cache = {}\ndef square(n):\n    if n in cache:",
      "line": "A dictionary can store a result under its input"
    },
    "lesson": {
      "lead": "A dictionary can store a result under its input. Check the key first; if it is there, return the stored value. If not, compute and store it.",
      "steps": [
        "Make an empty dict called cache.",
        "Check the key before doing the square work.",
        "Call the function twice with 7 and print the cache table."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncache = {}\ndef square(n):\n    if n in cache:\n        return cache[n]\n    value = n * n\n    cache[n] = value\n    return value\nprint(square(7))\nprint(square(7))\ntable = pd.DataFrame({\"key\": list(cache.keys()), \"value\": list(cache.values())})\nprint(table.to_string(index=False))\nprint(\"cache size:\", len(cache))\nplt.close(\"all\")",
      "tip": "The key 7 is stored once with value 49. The second call finds the key and returns 49 without multiplying.",
      "output": "49\n49\n key  value\n   7     49\ncache size: 1"
    },
    "task": "Build an empty dictionary {{v:cache}}. Write {{fn:square}} to return the stored value when {{v:hoard}} is in {{v:cache}}, otherwise store and return {{v:hoard}} times {{v:hoard}}. Call it twice with {{n:7}}, print both results, then print a table of the cache keys and values and the cache size.\nShow the output:\n{{out:49\\n49\\nkey value\\n7 49\\ncache size: 1}}",
    "expected": "49\n49\nkey value\n7 49\ncache size: 1",
    "hint": "Use a dictionary cache inside square(hoard) and call it twice with 7. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+square\s*\()(?=[\s\S]*cache\s*=\s*\{)/,
      "message": "Use a dictionary cache inside square(hoard) and call it twice with 7."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "key must match inputs",
    "ref": {
      "title": "cache key",
      "text": "The key must contain every input that changes the answer. A cache keyed only by the first number can return a wrong answer when the second number changes.",
      "code": "wrong = {}\ndef add_wrong(a, b):\n    if a not in wrong:",
      "line": "The key must contain every input that changes the answer"
    },
    "lesson": {
      "lead": "The key must contain every input that changes the answer. A cache keyed only by the first number can return a wrong answer when the second number changes.",
      "steps": [
        "Make a wrong cache keyed only by the first input.",
        "Call add with (2, 3) and then (2, 10).",
        "Compare it with a correct tuple key and print the table."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwrong = {}\ndef add_wrong(a, pouch):\n    if a not in wrong:\n        wrong[a] = a + pouch\n    return wrong[a]\nright = {}\ndef add_right(a, pouch):\n    key = (a, pouch)\n    if key not in right:\n        right[key] = a + pouch\n    return right[key]\ntable = pd.DataFrame({\"call\": [\"2+3\", \"2+10\"], \"wrong\": [add_wrong(2, 3), add_wrong(2, 10)], \"right\": [add_right(2, 3), add_right(2, 10)]})\nprint(table.to_string(index=False))\nprint(\"wrong is right:\", add_wrong(2, 10) == 12)\nprint(\"tuple key works:\", add_right(2, 10) == 12)\nplt.close(\"all\")",
      "tip": "The wrong cache returns 5 for both 2+3 and 2+10 because 2 is the only key. The tuple key (2, 10) keeps both inputs.",
      "output": "call  wrong  right\n 2+3      5      5\n2+10      5     12\nwrong is right: False\ntuple key works: True"
    },
    "task": "Write {{fn:add_wrong}} to cache by the first number only and {{fn:add_right}} to cache by the pair {{v:a}}, {{v:stock}}. Call each with {{n:2}} plus {{n:3}} and {{n:2}} plus {{n:10}}, print the table, and print whether the wrong result matches the right one and whether the tuple key works.\nShow the output:\n{{out:call wrong right\\n2+3 5 5\\n2+10 5 12\\nwrong is right: false\\ntuple key works: true}}",
    "expected": "call wrong right\n2+3 5 5\n2+10 5 12\nwrong is right: false\ntuple key works: true",
    "hint": "Key the correct cache by the tuple (a, stock). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*key\s*=\s*\(\s*a\s*,\s*stock\s*\))(?=[\s\S]*def\s+add_wrong\s*\()(?=[\s\S]*def\s+add_right\s*\()/,
      "message": "Key the correct cache by the tuple (a, stock)."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "memoize with a dict",
    "ref": {
      "title": "memoize",
      "text": "Memoizing means storing a function result so a repeated call returns the stored value. Keep a list of real calls to prove the body runs only once.",
      "code": "cache = {}\ncalls = []\ndef slow_square(n):",
      "line": "Memoizing means storing a function result so a repeated call returns the stored value"
    },
    "lesson": {
      "lead": "Memoizing means storing a function result so a repeated call returns the stored value. Keep a list of real calls to prove the body runs only once.",
      "steps": [
        "Make a cache dict and a calls list.",
        "Write slow_square that checks the cache before doing the work.",
        "Call it twice with 9 and print the results, real call count and cache keys."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncache = {}\ncalls = []\ndef slow_square(satchel):\n    if satchel in cache:\n        return cache[satchel]\n    calls.append(satchel)\n    value = satchel * satchel\n    cache[satchel] = value\n    return value\na = slow_square(9)\nhamper = slow_square(9)\nbasket = pd.DataFrame({\"input\": [9, 9], \"result\": [a, hamper], \"real call\": [9 in calls, False]})\nprint(basket.to_string(index=False))\nprint(\"real calls:\", len(calls), \"cache keys:\", sorted(cache.keys()))\nprint(\"array view:\", np.array([a, hamper]))\nplt.close(\"all\")",
      "tip": "The list calls records only real work. After two calls it holds [9], so the second call was a cache hit.",
      "output": " input  result  real call\n     9      81       True\n     9      81      False\nreal calls: 1 cache keys: [9]\narray view: [81 81]"
    },
    "task": "Memoize a small function of your choice with a dictionary called {{v:cache}}. Store each result under its input, call the function twice with the same input, and print a short labelled line for each result with the real call count and the cache keys.",
    "expected": "",
    "hint": "Write a small function, keep a cache dictionary and a real-call counter, and print two calls with the same input.",
    "require": {
      "re": /(?=[\s\S]*cache\s*=\s*\{)(?=[\s\S]*def\s+\w+\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use a dict cache inside a function of your own and print the results and real call count."
    },
    "open": true
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "closure memoize",
    "ref": {
      "title": "closure memoize",
      "text": "A closure is a function that remembers values from the place where it was made. Write memoize(fn, cache) that returns a wrapper and stores results in the dict you pass in.",
      "code": "def memoize(fn, cache):\n    def wrapped(x):\n        if x not in cache:",
      "line": "A closure is a function that remembers values from the place where it was made"
    },
    "lesson": {
      "lead": "A closure is a function that remembers values from the place where it was made. Write memoize(fn, cache) that returns a wrapper and stores results in the dict you pass in.",
      "steps": [
        "Write memoize(fn, cache) that returns a wrapped function.",
        "Wrap a triple function that records real calls.",
        "Call the wrapper three times and print the results, real calls and cache keys."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef memoize(fn, cache):\n    def wrapped(my_store):\n        if my_store not in cache:\n            cache[my_store] = fn(my_store)\n        return cache[my_store]\n    return wrapped\ncalls = []\ndef triple(my_store):\n    calls.append(my_store)\n    return my_store * 3\ncache = {}\nfast = memoize(triple, cache)\nresults = [fast(4), fast(4), fast(5)]\ntable = pd.DataFrame({\"input\": [4, 4, 5], \"result\": results})\nprint(table.to_string(index=False))\nprint(\"real calls:\", len(calls), \"cache:\", sorted(cache.keys()))\nprint(\"same first two:\", results[0] == results[1])\nplt.close(\"all\")",
      "tip": "The wrapper closes over cache and fn. The dict you passed in is the cache, so you can inspect it from outside.",
      "output": " input  result\n     4      12\n     4      12\n     5      15\nreal calls: 2 cache: [4, 5]\nsame first two: True"
    },
    "task": "Write {{fn:memoize}} to wrap a function with a dictionary cache. Wrap a function called {{fn:triple}} that records each real input and returns {{v:reserve}} times {{n:3}}, then call the wrapped function with {{n:4}}, {{n:4}} and {{n:5}}. Print the results table, real call count, cache keys and the check that the first two results match.\nShow the output:\n{{out:input result\\n4 12\\n4 12\\n5 15\\nreal calls: 2 cache: [4, 5]\\nsame first two: true}}",
    "expected": "input result\n4 12\n4 12\n5 15\nreal calls: 2 cache: [4, 5]\nsame first two: true",
    "hint": "Write memoize(fn, cache) and wrap triple. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+memoize\s*\(\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*def\s+triple\s*\()/,
      "message": "Write memoize(fn, cache) and wrap triple."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "dict cache",
    "intro": "Memoize add(a, supply) with a tuple key and a calls list. Pick your own number pairs.",
    "task": "Build a dictionary {{v:cache}} and a list {{v:calls}}. Write {{fn:add}} taking {{v:a}} and {{v:supply}} that caches their sum under the pair key ({{v:a}}, {{v:supply}}) and records each real call. Pick your own two pairs of whole numbers: call one pair twice and the other pair once. Print a results table with call and result, the real call count, the cache keys, and a closing line that says the cache remembered a result.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+add\s*\()(?=[\s\S]*key\s*=\s*\(\s*a\s*,\s*supply\s*\))(?=[\s\S]*if\s+key\s+not\s+in)(?=[\s\S]*print\s*\()/,
      "message": "Use (a, supply) as the cache key, only compute when the key is missing, then print the table and counts."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "functools lru_cache",
    "ref": {
      "title": "lru_cache",
      "text": "lru_cache wraps a pure function and keeps the results in a dict for you. Call the decorated function twice with the same input and the body runs once.",
      "code": "calls = []\n@lru_cache(maxsize=None)\ndef square(n):",
      "line": "Lru_cache wraps a pure function and keeps the results in a dict for you"
    },
    "lesson": {
      "lead": "The standard functools.lru_cache wraps a pure function and keeps the results in a dict for you. Call the decorated function twice with the same input and the body runs once.",
      "steps": [
        "Import lru_cache from functools.",
        "Decorate a square function with lru_cache and record real calls in a list.",
        "Call it with 8 twice and 9 once, then print the table, real calls and cache info."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom functools import lru_cache\ncalls = []\n@lru_cache(maxsize=None)\ndef square(n):\n    calls.append(n)\n    return n * n\nresults = [square(8), square(8), square(9)]\ntable = pd.DataFrame({\"input\": [8, 8, 9], \"result\": results})\nprint(table.to_string(index=False))\nprint(\"real calls:\", len(calls), calls)\nprint(\"info:\", square.cache_info())\nprint(\"numpy check:\", int(np.array(results).sum()))\nplt.close(\"all\")",
      "tip": "The cache info shows one hit and two misses. The calls list has [8, 9], so the body ran only two times for three calls.",
      "output": " input  result\n     8      64\n     8      64\n     9      81\nreal calls: 2 [8, 9]\ninfo: CacheInfo(hits=1, misses=2, maxsize=None, currsize=2)\nnumpy check: 209"
    },
    "task": "Import {{fn:lru_cache}} from {{v:functools}} and decorate {{fn:square}} with it. Record each real call, then call it with {{n:8}}, {{n:8}} and {{n:9}}. Print the input and result table, real calls, cache info and the NumPy sum check.\nShow the output:\n{{out:input result\\n8 64\\n8 64\\n9 81\\nreal calls: 2 [8, 9]\\ninfo: cacheinfo(hits=1, misses=2, maxsize=none, currsize=2)\\nnumpy check: 209}}",
    "expected": "input result\n8 64\n8 64\n9 81\nreal calls: 2 [8, 9]\ninfo: cacheinfo(hits=1, misses=2, maxsize=none, currsize=2)\nnumpy check: 209",
    "hint": "Decorate square with @lru_cache(maxsize=None). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*@lru_cache)(?=[\s\S]*def\s+square\s*\()(?=[\s\S]*cache_info\s*\()/,
      "message": "Decorate square with @lru_cache(maxsize=None)."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "your own hits and misses",
    "ref": {
      "title": "hits and misses",
      "text": "A cache hit means the answer was already stored. A cache miss means the function had to run.",
      "code": "@lru_cache(maxsize=None)\ndef square(n):\n    return n * n",
      "line": "A cache hit means the answer was already stored"
    },
    "lesson": {
      "lead": "A cache hit means the answer was already stored. A cache miss means the function had to run. cache_info() gives both counts plus the current cache size.",
      "steps": [
        "Decorate a square function with lru_cache.",
        "Call it with 5, 5, 6 and 5.",
        "Print the hit and miss counts and a small table."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom functools import lru_cache\n@lru_cache(maxsize=None)\ndef square(n):\n    return n * n\nmy_hoard = [square(5), square(5), square(6), square(5)]\ninfo = square.cache_info()\ntable = pd.DataFrame({\"call\": [1, 2, 3, 4], \"input\": [5, 5, 6, 5], \"result\": my_hoard})\nprint(table.to_string(index=False))\nprint(\"hits:\", info.hits, \"misses:\", info.misses, \"size:\", info.currsize)\nprint(\"hit rate:\", round(info.hits / (info.hits + info.misses), 2))\nplt.close(\"all\")",
      "tip": "The first 5 is a miss, the second 5 is a hit, 6 is a miss and the last 5 is a hit. That gives two hits and two misses.",
      "output": " call  input  result\n    1      5      25\n    2      5      25\n    3      6      36\n    4      5      25\nhits: 2 misses: 2 size: 2\nhit rate: 0.5"
    },
    "task": "Pick a small function of your choice and decorate it with {{fn:lru_cache}}. Call it at least {{n:4}} times, with some inputs repeated so you get both hits and misses. Print each result on a labelled line, then print the hits, misses and cache size from {{fn:cache_info}} in a sentence of your own.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@lru_cache)(?=[\s\S]*def\s+\w+\s*\()(?=[\s\S]*cache_info\s*\()/,
      "message": "Decorate a function with @lru_cache, call it with repeated inputs and read cache_info()."
    },
    "hint": "For example decorate double with lru_cache, call it with 3, 3, 7 and 7, then print double.cache_info().",
    "intro": "Free choice. Pick a function and call it your own way.",
    "open": true
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "count the calls",
    "ref": {
      "title": "call count",
      "text": "A cache should reduce the number of real calls. Put a counter inside the function body and print it after repeated calls to prove the reduction.",
      "code": "calls = []\n@lru_cache(maxsize=None)\ndef steps(n):",
      "line": "A cache should reduce the number of real calls"
    },
    "lesson": {
      "lead": "A cache should reduce the number of real calls. Put a counter inside the function body and print it after repeated calls to prove the reduction.",
      "steps": [
        "Make a list of calls and a cached steps function.",
        "Call it with 6 three times.",
        "Print the real call count and the cache hits."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom functools import lru_cache\ncalls = []\n@lru_cache(maxsize=None)\ndef steps(n):\n    calls.append(n)\n    my_stock = 0\n    for my_reserve in range(n + 1):\n        my_stock += my_reserve\n    return my_stock\nmy_supply = [steps(6), steps(6), steps(6)]\ntable = pd.DataFrame({\"call\": [1, 2, 3], \"result\": my_supply})\nprint(table.to_string(index=False))\nprint(\"real calls:\", len(calls), calls, \"hits:\", steps.cache_info().hits)\nprint(\"numpy sum:\", int(np.array(my_supply).sum()))\nplt.close(\"all\")",
      "tip": "Three calls to steps(6) do one real run. The list calls holds [6], and the cache info reports two hits.",
      "output": " call  result\n    1      21\n    2      21\n    3      21\nreal calls: 1 [6] hits: 2\nnumpy sum: 63"
    },
    "task": "Decorate {{fn:steps}} with {{fn:lru_cache}}. The function records its input and adds the numbers from {{n:0}} to {{v:fund}}. Call it three times with {{n:6}}, print the call table, real calls, the input list, the hits and the NumPy sum of the results.\nShow the output:\n{{out:call result\\n1 21\\n2 21\\n3 21\\nreal calls: 1 [6] hits: 2\\nnumpy sum: 63}}",
    "expected": "call result\n1 21\n2 21\n3 21\nreal calls: 1 [6] hits: 2\nnumpy sum: 63",
    "hint": "Decorate steps with @lru_cache and call it three times with 6. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*@lru_cache)(?=[\s\S]*def\s+steps\s*\()(?=[\s\S]*cache_info\s*\()/,
      "message": "Decorate steps with @lru_cache and call it three times with 6."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "side effects break cache",
    "ref": {
      "title": "side effects",
      "text": "A side effect is work outside the return value, such as adding to a log or saving a row. Caching a function with a side effect is wrong because the second call skips the side effect.",
      "code": "log = []\n@lru_cache(maxsize=None)\ndef record(x):",
      "line": "A side effect is work outside the return value, such as adding to a log or saving a row"
    },
    "lesson": {
      "lead": "A side effect is work outside the return value, such as adding to a log or saving a row. Caching a function with a side effect is wrong because the second call skips the side effect.",
      "steps": [
        "Make a log list and a cached function that appends to the log.",
        "Call it twice with 3.",
        "Print the log, the call count and whether the side effect ran twice."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom functools import lru_cache\nlog = []\n@lru_cache(maxsize=None)\ndef record(my_fund):\n    log.append(my_fund)\n    return my_fund * 10\nprint(record(3))\nprint(record(3))\ntable = pd.DataFrame({\"call\": [1, 2], \"log length after\": [1, 1]})\nprint(table.to_string(index=False))\nprint(\"log:\", log)\nprint(\"side effect ran twice:\", len(log) == 2)\nprint(\"missing second log: True\")\nplt.close(\"all\")",
      "tip": "The log should get one line per call, but it has only [3]. The cache returns the answer and skips the append. That is why side effects and caching do not mix.",
      "output": "30\n30\n call  log length after\n    1                 1\n    2                 1\nlog: [3]\nside effect ran twice: False\nmissing second log: True"
    },
    "task": "Decorate {{fn:record}} with {{fn:lru_cache}}. The function appends {{v:pool}} to a log list and returns {{v:pool}} times {{n:10}}. Call it twice with {{n:3}}, print both results, and print a table with the log length after each call, the log, whether the side effect ran twice and whether the second log is missing.\nShow the output:\n{{out:30\\n30\\ncall log length after\\n1 1\\n2 1\\nlog: [3]\\nside effect ran twice: false\\nmissing second log: true}}",
    "expected": "30\n30\ncall log length after\n1 1\n2 1\nlog: [3]\nside effect ran twice: false\nmissing second log: true",
    "hint": "Decorate record with @lru_cache and watch how often the log grows. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*@lru_cache)(?=[\s\S]*def\s+record\s*\()(?=[\s\S]*log\s*\.\s*append\s*\()/,
      "message": "Decorate record with @lru_cache and watch how often the log grows."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "pure function rule",
    "ref": {
      "title": "pure function",
      "text": "A pure function gives the same output for the same input and changes nothing outside itself. Pure functions are safe to cache.",
      "code": "data = [1, 2, 3]\nbefore = list(data)\ndef pure_sum(values):",
      "line": "A pure function gives the same output for the same input and changes nothing outside itself"
    },
    "lesson": {
      "lead": "A pure function gives the same output for the same input and changes nothing outside itself. Pure functions are safe to cache. A function that mutates its input is not pure.",
      "steps": [
        "Write a pure function and a cached pure function.",
        "Use a small list and a bad function that changes the list.",
        "Print the input before and after, the cached hit count and the purity check."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom functools import lru_cache\ndata = [1, 2, 3]\nbefore = list(data)\ndef pure_sum(my_bank):\n    return sum(my_bank)\n@lru_cache(maxsize=None)\ndef cached_sum(n):\n    return pure_sum(list(range(n)))\ndef bad_sum(my_bank):\n    my_bank.append(0)\n    return sum(my_bank)\nbad_sum(data)\nprint(\"input unchanged:\", data == before)\nprint(\"bad changed input:\", data != before)\ncached_sum(4)\ncached_sum(4)\nprint(\"cached hits:\", cached_sum.cache_info().hits)\nprint(\"pure array sum:\", int(np.array(before).sum()))\nplt.close(\"all\")",
      "tip": "bad_sum changes data from [1, 2, 3] to [1, 2, 3, 0], so it is not pure. pure_sum leaves the input alone and is safe to cache.",
      "output": "input unchanged: False\nbad changed input: True\ncached hits: 1\npure array sum: 6"
    },
    "task": "Write {{fn:pure_sum}} to add a list of numbers. Write {{fn:bad_sum}} that appends {{n:0}} to its input and returns the sum. Decorate {{fn:cached_sum}} with {{fn:lru_cache}} and make it return the sum of the numbers from {{n:0}} to {{v:bank}}. Run {{fn:bad_sum}} on {{v:vault}} and call {{fn:cached_sum}} twice with {{n:4}}. Print whether the input stayed unchanged, whether the bad function changed it, the cached hits and the pure array sum.\nShow the output:\n{{out:input unchanged: false\\nbad changed input: true\\ncached hits: 1\\npure array sum: 6}}",
    "expected": "input unchanged: false\nbad changed input: true\ncached hits: 1\npure array sum: 6",
    "hint": "Decorate cached_sum with lru_cache and read its hits with cache_info(). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+pure_sum\s*\()(?=[\s\S]*def\s+bad_sum\s*\()(?=[\s\S]*@lru_cache)(?=[\s\S]*def\s+cached_sum\s*\()(?=[\s\S]*cache_info\s*\()/,
      "message": "Decorate cached_sum with lru_cache and read its hits with cache_info()."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "lru_cache proof",
    "intro": "Decorate a pure steps function with lru_cache. Pick your own values to call.",
    "task": "Decorate {{fn:steps}} with {{fn:lru_cache}}. The function records its input and adds the numbers from {{n:0}} up to its argument. Pick your own two whole numbers: call the first twice and the second once. Print a call table with call, input and result, a same-result check, the real calls and input list, the cache info from cache_info(), and a closing line about cached hits.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@lru_cache)(?=[\s\S]*def\s+steps\s*\()(?=[\s\S]*cache_info\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Decorate steps with lru_cache, call one value twice and another once, then print the table and cache_info()."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "cache size limit",
    "ref": {
      "title": "size limit",
      "text": "A cache that grows forever uses more memory. Give it a size limit.",
      "code": "cache = {}\norder = []\ndef put(key, value, maxsize=2):",
      "line": "A cache that grows forever uses more memory"
    },
    "lesson": {
      "lead": "A cache that grows forever uses more memory. Give it a size limit. When the cache is full and a new key arrives, remove an old key first. A simple rule is first in, first out.",
      "steps": [
        "Use a dict cache with a list that records insertion order.",
        "Set a maximum size of 2 and add a, b and c.",
        "Print the remaining keys and whether a was evicted."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncache = {}\norder = []\ndef put(key, value, maxsize=2):\n    if key in cache:\n        cache[key] = value\n        return\n    if len(cache) >= maxsize:\n        old = order.pop(0)\n        cache.pop(old)\n    cache[key] = value\n    order.append(key)\nput(\"a\", 1)\nput(\"b\", 2)\nput(\"c\", 3)\ntable = pd.DataFrame({\"key\": list(cache.keys()), \"value\": list(cache.values())})\nprint(table.to_string(index=False))\nprint(\"keys:\", list(cache.keys()))\nprint(\"a evicted:\", \"a\" not in cache)\nprint(\"value array:\", np.array(list(cache.values())))\nplt.close(\"all\")",
      "tip": "a arrived first, so it leaves first when c arrives. The cache keeps b and c and stays at size 2.",
      "output": "key  value\n  b      2\n  c      3\nkeys: ['b', 'c']\na evicted: True\nvalue array: [2 3]"
    },
    "task": "Build a cache with a size limit of {{n:2}}. Write {{fn:put}} to remove the oldest key when the cache is full, then add the keys {{s:\"a\"}}, {{s:\"b\"}} and {{s:\"c\"}} with values {{n:1}}, {{n:2}} and {{n:3}}. Print the remaining table and keys, whether {{s:\"a\"}} was evicted and a NumPy array of the remaining values.\nShow the output:\n{{out:key value\\nb 2\\nc 3\\nkeys: ['b', 'c']\\na evicted: true\\nvalue array: [2 3]}}",
    "expected": "key value\nb 2\nc 3\nkeys: ['b', 'c']\na evicted: true\nvalue array: [2 3]",
    "hint": "Keep at most 2 keys and evict the oldest one. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*maxsize\s*=\s*2)(?=[\s\S]*def\s+put\s*\()/,
      "message": "Keep at most 2 keys and evict the oldest one."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "LRU by hand",
    "ref": {
      "title": "LRU by hand",
      "text": "LRU means least recently used. On a hit, move the key to the end to mark it as recent.",
      "code": "cache = OrderedDict()\nhits = [0]\ndef get(key):",
      "line": "LRU means least recently used"
    },
    "lesson": {
      "lead": "LRU means least recently used. On a hit, move the key to the end to mark it as recent. When full, remove the key at the front. OrderedDict makes this easy with move_to_end and popitem.",
      "steps": [
        "Import OrderedDict from collections.",
        "Write get and put that move a used key to the end.",
        "Add a and b, read a, add c and print the keys and values."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom collections import OrderedDict\ncache = OrderedDict()\nhits = [0]\ndef get(key):\n    if key in cache:\n        cache.move_to_end(key)\n        hits[0] += 1\n        return cache[key]\n    return None\ndef put(key, value, maxsize=2):\n    if key in cache:\n        cache.move_to_end(key)\n    cache[key] = value\n    if len(cache) > maxsize:\n        cache.popitem(last=False)\nput(\"a\", 1)\nput(\"b\", 2)\nvalue = get(\"a\")\nput(\"c\", 3)\ntable = pd.DataFrame({\"key\": list(cache.keys()), \"value\": list(cache.values())})\nprint(table.to_string(index=False))\nprint(\"keys:\", list(cache.keys()), \"get a:\", value, \"hits:\", hits[0])\nprint(\"b evicted:\", \"b\" not in cache)\nplt.close(\"all\")",
      "tip": "Reading a moves it behind b, so b becomes the least recently used key. Adding c then removes b, not a.",
      "output": "key  value\n  a      1\n  c      3\nkeys: ['a', 'c'] get a: 1 hits: 1\nb evicted: True"
    },
    "task": "Use {{fn:OrderedDict}} for a cache with a size limit of {{n:2}}. Write {{fn:get}} to move a used key to the end and {{fn:put}} to store a value and remove the oldest key when full. Put {{s:\"a\"}} with value {{n:1}} and {{s:\"b\"}} with value {{n:2}}, read {{s:\"a\"}}, then put {{s:\"c\"}} with value {{n:3}}. Print the table, keys, hit count, the value for {{s:\"a\"}} and whether {{s:\"b\"}} was evicted.\nShow the output:\n{{out:key value\\na 1\\nc 3\\nkeys: ['a', 'c'] get a: 1 hits: 1\\nb evicted: true}}",
    "expected": "key value\na 1\nc 3\nkeys: ['a', 'c'] get a: 1 hits: 1\nb evicted: true",
    "hint": "Use OrderedDict so a hit can move a key to the end. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*OrderedDict)(?=[\s\S]*def\s+get\s*\()(?=[\s\S]*def\s+put\s*\()(?=[\s\S]*move_to_end\s*\()/,
      "message": "Use OrderedDict so a hit can move a key to the end."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "a hit changes order",
    "ref": {
      "title": "hit order",
      "text": "A FIFO cache evicts by arrival order. An LRU cache evicts by use order.",
      "code": "fifo = OrderedDict()\nlru = OrderedDict()\ndef put_fifo(key, value, store, maxsize=2):",
      "line": "A FIFO cache evicts by arrival order"
    },
    "lesson": {
      "lead": "A FIFO cache evicts by arrival order. An LRU cache evicts by use order. The same calls can keep different keys because a hit moves one key to the recent end.",
      "steps": [
        "Run the same sequence on a FIFO cache and an LRU cache.",
        "Add a and b, read a, then add c with a size of 2.",
        "Print both key lists and whether each keeps a."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom collections import OrderedDict\nfifo = OrderedDict()\nlru = OrderedDict()\ndef put_fifo(key, my_locker, store, maxsize=2):\n    if key not in store and len(store) >= maxsize:\n        store.popitem(last=False)\n    store[key] = my_locker\ndef put_lru(key, my_locker, store, maxsize=2):\n    if key in store:\n        store.move_to_end(key)\n    store[key] = my_locker\n    if len(store) > maxsize:\n        store.popitem(last=False)\nput_fifo(\"a\", 1, fifo)\nput_fifo(\"b\", 2, fifo)\nput_fifo(\"c\", 3, fifo)\nput_lru(\"a\", 1, lru)\nput_lru(\"b\", 2, lru)\nlru.move_to_end(\"a\")\nput_lru(\"c\", 3, lru)\nmy_stall = pd.DataFrame({\"rule\": [\"FIFO\", \"LRU\"], \"keys\": [str(list(fifo.keys())), str(list(lru.keys()))]})\nprint(my_stall.to_string(index=False))\nprint(\"fifo keeps a:\", \"a\" in fifo, \"lru keeps a:\", \"a\" in lru)\nprint(\"same keys:\", list(fifo.keys()) == list(lru.keys()))\nplt.close(\"all\")",
      "tip": "FIFO removes a because it arrived first. LRU keeps a because the read marked it as recently used, and removes b instead.",
      "output": "rule       keys\nFIFO ['b', 'c']\n LRU ['a', 'c']\nfifo keeps a: False lru keeps a: True\nsame keys: False"
    },
    "task": "Set {{v:size}} = {{n:2}}, {{v:first_key}} = {{s:\"a\"}}, {{v:second_key}} = {{s:\"b\"}}, {{v:third_key}} = {{s:\"c\"}} and {{v:read_key}} = {{s:\"a\"}}. Compare FIFO and LRU on a cache of size {{v:size}} using {{fn:OrderedDict}}. Add {{v:first_key}}, {{v:second_key}}, read {{v:read_key}}, then add {{v:third_key}}. Print the FIFO and LRU key tables, whether FIFO keeps {{v:read_key}}, whether LRU keeps {{v:read_key}} and whether the key lists are the same.\nShow the output:\n{{out:rule keys\\nfifo ['b', 'c']\\nlru ['a', 'c']\\nfifo keeps a: false lru keeps a: true\\nsame keys: false}}",
    "expected": "rule keys\nfifo ['b', 'c']\nlru ['a', 'c']\nfifo keeps a: false lru keeps a: true\nsame keys: false",
    "hint": "Use two OrderedDict stores and move a used key to the end only in the LRU store. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*OrderedDict)(?=[\s\S]*move_to_end\s*\()/,
      "message": "Use two OrderedDict stores and move a used key to the end only in the LRU store."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "cache in a class",
    "ref": {
      "title": "class cache",
      "text": "A class can hold its own cache, call count and stats. Each object gets a separate cache, so two objects do not share stored answers.",
      "code": "class Memo:\n    def __init__(self):\n        self.cache = {}",
      "line": "A class can hold its own cache, call count and stats"
    },
    "lesson": {
      "lead": "A class can hold its own cache, call count and stats. Each object gets a separate cache, so two objects do not share stored answers.",
      "steps": [
        "Write a Memo class with a cache dict and a calls counter.",
        "Add a square method that checks the cache before working.",
        "Make one object, call square with 6, 6 and 7, print results and real calls."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nclass Memo:\n    def __init__(self):\n        self.cache = {}\n        self.calls = 0\n    def square(self, n):\n        if n in self.cache:\n            return self.cache[n]\n        self.calls += 1\n        self.cache[n] = n * n\n        return self.cache[n]\nmy_booth = Memo()\nresults = [my_booth.square(6), my_booth.square(6), my_booth.square(7)]\ntable = pd.DataFrame({\"input\": [6, 6, 7], \"result\": results})\nprint(table.to_string(index=False))\nprint(\"real calls:\", my_booth.calls, \"cache keys:\", sorted(my_booth.cache.keys()))\nprint(\"numpy array:\", np.array(results))\nplt.close(\"all\")",
      "tip": "The object holds cache and calls. Three calls with two distinct inputs give two real calls and a cache of {6, 7}.",
      "output": " input  result\n     6      36\n     6      36\n     7      49\nreal calls: 2 cache keys: [6, 7]\nnumpy array: [36 36 49]"
    },
    "task": "Write a class {{fn:Memo}} with its own cache dictionary and call counter. Its {{fn:square}} method returns a stored result or computes {{v:safe}} times {{v:safe}} and counts the real call. Call it with {{n:6}}, {{n:6}} and {{n:7}}, print the input and result table, real call count, cache keys and a NumPy array of the results.\nShow the output:\n{{out:input result\\n6 36\\n6 36\\n7 49\\nreal calls: 2 cache keys: [6, 7]\\nnumpy array: [36 36 49]}}",
    "expected": "input result\n6 36\n6 36\n7 49\nreal calls: 2 cache keys: [6, 7]\nnumpy array: [36 36 49]",
    "hint": "Write class Memo with a cache, a call counter and a square method. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*class\s+Memo)(?=[\s\S]*def\s+square\s*\()/,
      "message": "Write class Memo with a cache, a call counter and a square method."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "class LRU cache",
    "ref": {
      "title": "class LRU cache",
      "text": "Put the size limit and LRU order inside a class. Keep an OrderedDict, a maxsize, and hit and miss counters.",
      "code": "class LRUCache:\n    def __init__(self, maxsize):\n        self.maxsize = maxsize",
      "line": "Put the size limit and LRU order inside a class"
    },
    "lesson": {
      "lead": "Put the size limit and LRU order inside a class. Keep an OrderedDict, a maxsize, and hit and miss counters. The get and put methods update the stats.",
      "steps": [
        "Write class LRUCache with maxsize, hits and misses.",
        "Add get and put using OrderedDict order.",
        "Add a, b, read a, add c, read b and print keys and stats."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom collections import OrderedDict\nclass LRUCache:\n    def __init__(self, maxsize):\n        self.maxsize = maxsize\n        self.data = OrderedDict()\n        self.hits = 0\n        self.misses = 0\n    def get(self, key):\n        if key in self.data:\n            self.hits += 1\n            self.data.move_to_end(key)\n            return self.data[key]\n        self.misses += 1\n        return None\n    def put(self, key, value):\n        if key in self.data:\n            self.data.move_to_end(key)\n        self.data[key] = value\n        if len(self.data) > self.maxsize:\n            self.data.popitem(last=False)\nc = LRUCache(2)\nc.put(\"a\", 1)\nc.put(\"b\", 2)\nhit_value = c.get(\"a\")\nc.put(\"c\", 3)\nmiss_value = c.get(\"b\")\ntable = pd.DataFrame({\"key\": list(c.data.keys()), \"value\": list(c.data.values())})\nprint(table.to_string(index=False))\nprint(\"keys:\", list(c.data.keys()), \"hit a:\", hit_value, \"miss b:\", miss_value)\nprint(\"hits:\", c.hits, \"misses:\", c.misses)\nplt.close(\"all\")",
      "tip": "a is read and moves to the end, so c removes b. Reading b then misses, giving one hit and one miss.",
      "output": "key  value\n  a      1\n  c      3\nkeys: ['a', 'c'] hit a: 1 miss b: None\nhits: 1 misses: 1"
    },
    "task": "Write a class {{fn:LRUCache}} using {{fn:OrderedDict}} with a size limit of {{n:2}}, a hit count and a miss count. Its {{fn:get}} moves a used key to the end and its {{fn:put}} stores a value and evicts the oldest key when full. Put {{s:\"a\"}} with value {{n:1}} and {{s:\"b\"}} with value {{n:2}}, read {{s:\"a\"}}, put {{s:\"c\"}} with value {{n:3}}, then read {{s:\"b\"}}. Print the table, keys, the values for {{s:\"a\"}} and {{s:\"b\"}}, hits and misses.\nShow the output:\n{{out:key value\\na 1\\nc 3\\nkeys: ['a', 'c'] hit a: 1 miss b: none\\nhits: 1 misses: 1}}",
    "expected": "key value\na 1\nc 3\nkeys: ['a', 'c'] hit a: 1 miss b: none\nhits: 1 misses: 1",
    "hint": "Write class LRUCache with OrderedDict data, hits and misses. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*class\s+LRUCache)(?=[\s\S]*OrderedDict)(?=[\s\S]*def\s+get\s*\()(?=[\s\S]*def\s+put\s*\()/,
      "message": "Write class LRUCache with OrderedDict data, hits and misses."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "class cache",
    "intro": "Build an LRUCache class with get and put. Pick your own size, keys and values.",
    "task": "Write a class {{fn:LRUCache}} with a size limit, an {{fn:OrderedDict}} store, a hit count and a miss count, plus {{fn:get}} and {{fn:put}} methods. Pick your own cache size of at least two, your own keys and values, and a short sequence of reads and puts that causes at least one hit and one miss. Print the final key/value table, the keys in order, the hit and miss counts, and a closing line about your class cache.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+LRUCache)(?=[\s\S]*OrderedDict)(?=[\s\S]*def\s+get\s*\()(?=[\s\S]*def\s+put\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Write class LRUCache with OrderedDict storage and get/put methods, then print the table and counts."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "cache a loaded CSV",
    "ref": {
      "title": "loaded CSV",
      "text": "Loading and parsing a CSV takes work. If the same file text is loaded more than once, keep the frame in a cache under the file key.",
      "code": "csv_text = \"x,y\\n1,2\\n3,4\\n5,6\\n\"\nloads = []\ncache = {}",
      "line": "Loading and parsing a CSV takes work"
    },
    "lesson": {
      "lead": "Loading and parsing a CSV takes work. If the same file text is loaded more than once, keep the frame in a cache under the file key. Here the CSV lives in a string in memory, with no disk file.",
      "steps": [
        "Put a small CSV in a string and read it with pd.read_csv(io.StringIO(text)).",
        "Cache the frame by a key and record each real load.",
        "Load the same key three times and print the load count, shape and frame."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"x,y\\n1,2\\n3,4\\n5,6\\n\"\nloads = []\ncache = {}\ndef load(key):\n    if key not in cache:\n        loads.append(key)\n        cache[key] = pd.read_csv(io.StringIO(csv_text))\n    return cache[key]\nd1 = load(\"v1\")\nd2 = load(\"v1\")\nd3 = load(\"v1\")\nprint(\"real loads:\", len(loads), \"shape:\", d1.shape)\nprint(\"same object:\", d1 is d2 is d3)\nprint(d1.to_string(index=False))\nprint(\"numpy values:\", d1.to_numpy().shape, int(d1.to_numpy().sum()))\nplt.close(\"all\")",
      "tip": "The loader runs once for key v1. The three names point to the same frame, and no disk file is used because io.StringIO keeps the CSV in memory.",
      "output": "real loads: 1 shape: (3, 2)\nsame object: True\n x  y\n 1  2\n 3  4\n 5  6\nnumpy values: (3, 2) 21"
    },
    "task": "Cache a CSV load by key. Set {{v:csv_text}} to a text with columns {{s:\"x\"}} and {{s:\"y\"}}, and rows {{n:1}}, {{n:2}}; {{n:3}}, {{n:4}}; {{n:5}}, {{n:6}}. Use {{fn:pd.read_csv}} with {{fn:io.StringIO}} once per key, load key {{s:\"v1\"}} three times, then print real loads, shape, same-object check, the table and the NumPy shape and sum.\nShow the output:\n{{out:real loads: 1 shape: (3, 2)\\nsame object: true\\nx y\\n1 2\\n3 4\\n5 6\\nnumpy values: (3, 2) 21}}",
    "expected": "real loads: 1 shape: (3, 2)\nsame object: true\nx y\n1 2\n3 4\n5 6\nnumpy values: (3, 2) 21",
    "hint": "Read the CSV text with pd.read_csv and io.StringIO. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*csv_text\s*=)(?=[\s\S]*StringIO\s*\()(?=[\s\S]*read_csv\s*\()/,
      "message": "Read the CSV text with pd.read_csv and io.StringIO."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "cache feature columns",
    "ref": {
      "title": "feature cache",
      "text": "Feature columns are often built again and again for the same table and the same column list. Cache the NumPy feature matrix under the tuple of column names.",
      "code": "df = pd.DataFrame({\"x\": [1, 2, 3], \"y\": [4, 5, 6], \"z\": [7, 8, 9]})\nbuilds = []\ncache = {}",
      "line": "Feature columns are often built again and again for the same table and the same column list"
    },
    "lesson": {
      "lead": "Feature columns are often built again and again for the same table and the same column list. Cache the NumPy feature matrix under the tuple of column names.",
      "steps": [
        "Build a small table with x, y and z columns.",
        "Write features(df, cols, cache) keyed by tuple(cols) and record real builds.",
        "Ask for the same columns twice and print the shape, build count and matrix."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({\"x\": [1, 2, 3], \"y\": [4, 5, 6], \"z\": [7, 8, 9]})\nbuilds = []\ncache = {}\ndef features(df, cols, cache):\n    key = tuple(cols)\n    if key not in cache:\n        builds.append(key)\n        cache[key] = df[list(key)].to_numpy(float)\n    return cache[key]\na = features(df, [\"x\", \"y\"], cache)\nmy_tray = features(df, [\"x\", \"y\"], cache)\nprint(\"matrix shape:\", a.shape, \"real builds:\", len(builds))\nprint(\"same object:\", a is my_tray)\nprint(pd.DataFrame(a, columns=[\"x\", \"y\"]).to_string(index=False))\nprint(\"column sums:\", np.array(a.sum(axis=0)))\nplt.close(\"all\")",
      "tip": "The key is ('x', 'y'). The same key returns the stored matrix, so the real build count is 1.",
      "output": "matrix shape: (3, 2) real builds: 1\nsame object: True\n  x   y\n1.0 4.0\n2.0 5.0\n3.0 6.0\ncolumn sums: [ 6. 15.]"
    },
    "task": "Build a table with columns {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"z\"}} holding {{n:1}} to {{n:3}}, {{n:4}} to {{n:6}} and {{n:7}} to {{n:9}}. Write {{fn:features}} to cache the matrix for a tuple of columns and build the columns {{s:\"x\"}} and {{s:\"y\"}} twice. Print the matrix shape, real builds, same-object check, the table and the column sums.\nShow the output:\n{{out:matrix shape: (3, 2) real builds: 1\\nsame object: true\\nx y\\n1.0 4.0\\n2.0 5.0\\n3.0 6.0\\ncolumn sums: [ 6. 15.]}}",
    "expected": "matrix shape: (3, 2) real builds: 1\nsame object: true\nx y\n1.0 4.0\n2.0 5.0\n3.0 6.0\ncolumn sums: [ 6. 15.]",
    "hint": "Key the feature cache by tuple(cols) and build the same columns twice. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*tuple\s*\(\s*cols\s*\))(?=[\s\S]*def\s+features\s*\()/,
      "message": "Key the feature cache by tuple(cols) and build the same columns twice."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "cache before training",
    "ref": {
      "title": "before training",
      "text": "A training loop can ask for the same feature matrix many times. Build the features once before the loop, then reuse the matrix for each weight vector or model.",
      "code": "df = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0], \"y\": [2.0, 1.0, 4.0, 3.0]})\nbuilds = []\ndef get_features(df):",
      "line": "A training loop can ask for the same feature matrix many times"
    },
    "lesson": {
      "lead": "A training loop can ask for the same feature matrix many times. Build the features once before the loop, then reuse the matrix for each weight vector or model.",
      "steps": [
        "Build the feature matrix once and record how many times it is built.",
        "Train or score two small weight vectors with the same crimson matrix.",
        "Print the build count, the shapes and the two score arrays."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_tub = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0], \"y\": [2.0, 1.0, 4.0, 3.0]})\nbuilds = []\ndef get_features(my_tub):\n    builds.append(1)\n    return my_tub[[\"x\", \"y\"]].to_numpy(float)\nX = get_features(my_tub)\nw1 = np.array([1.0, 0.0])\nw2 = np.array([0.5, 0.5])\ns1 = X @ w1\ns2 = X @ w2\nprint(\"feature builds:\", len(builds), \"X shape:\", X.shape)\nprint(\"w1 shape:\", w1.shape, \"w2 shape:\", w2.shape)\nprint(\"scores 1:\", s1)\nprint(\"scores 2:\", s2)\nprint(\"feature matrix reused:\", len(builds) == 1)\nprint(\"pandas view:\", pd.DataFrame({\"s1\": s1, \"s2\": s2}).to_string(index=False))\nplt.close(\"all\")",
      "tip": "The matrix X is made once before the two score passes. Both weight vectors use the same rows, so the build count stays 1.",
      "output": "feature builds: 1 X shape: (4, 2)\nw1 shape: (2,) w2 shape: (2,)\nscores 1: [1. 2. 3. 4.]\nscores 2: [1.5 1.5 3.5 3.5]\nfeature matrix reused: True\npandas view:  s1  s2\n1.0 1.5\n2.0 1.5\n3.0 3.5\n4.0 3.5"
    },
    "task": "Set {{v:x_values}} = [{{n:1.0}}, {{n:2.0}}, {{n:3.0}}, {{n:4.0}}], {{v:y_values}} = [{{n:2.0}}, {{n:1.0}}, {{n:4.0}}, {{n:3.0}}], {{v:w1_values}} = [{{n:1.0}}, {{n:0.0}}] and {{v:w2_values}} = [{{n:0.5}}, {{n:0.5}}]. Build a table with {{s:\"x\"}} values {{v:x_values}} and {{s:\"y\"}} values {{v:y_values}}. Write {{fn:get_features}} to build and record the feature matrix once, then score it with two weight vectors: {{v:w1_values}} and {{v:w2_values}}. Print build count, matrix shape, both weight shapes, both score lists, the reuse check and the Pandas view of both score columns.\nShow the output:\n{{out:feature builds: 1 x shape: (4, 2)\\nw1 shape: (2,) w2 shape: (2,)\\nscores 1: [1. 2. 3. 4.]\\nscores 2: [1.5 1.5 3.5 3.5]\\nfeature matrix reused: true\\npandas view: s1 s2\\n1.0 1.5\\n2.0 1.5\\n3.0 3.5\\n4.0 3.5}}",
    "expected": "feature builds: 1 x shape: (4, 2)\nw1 shape: (2,) w2 shape: (2,)\nscores 1: [1. 2. 3. 4.]\nscores 2: [1.5 1.5 3.5 3.5]\nfeature matrix reused: true\npandas view: s1 s2\n1.0 1.5\n2.0 1.5\n3.0 3.5\n4.0 3.5",
    "hint": "Write get_features(df) that appends one build and returns the two columns as a float array. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+get_features\s*\()(?=[\s\S]*get_features\s*\(\s*df\s*\))/,
      "message": "Write get_features(df) that appends one build and returns the two columns as a float array."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "cost of a wrong cache",
    "ref": {
      "title": "wrong cache cost",
      "text": "A cache key that leaves out a changing input can return old data. If the data version changes and the key stays the same, the cache gives a stale result.",
      "code": "data = pd.DataFrame({\"x\": [1, 2, 3]})\nwrong = {}\nright = {}",
      "line": "A cache key that leaves out a changing input can return old data"
    },
    "lesson": {
      "lead": "A cache key that leaves out a changing input can return old data. If the data version changes and the key stays the same, the cache gives a stale result. Include the version in the key.",
      "steps": [
        "Make a small data table with version v1 and a cache keyed only by the name data.",
        "Change the data to v2 and ask for the sum again.",
        "Compare the wrong key with a correct key that includes the version."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndata = pd.DataFrame({\"x\": [1, 2, 3]})\nwrong = {}\nright = {}\ndef total_wrong(name, frame):\n    if name not in wrong:\n        wrong[name] = int(frame[\"x\"].sum())\n    return wrong[name]\ndef total_right(version, frame):\n    key = (version, \"data\")\n    if key not in right:\n        right[key] = int(frame[\"x\"].sum())\n    return right[key]\nold = total_wrong(\"data\", data)\nold_right = total_right(\"v1\", data)\ndata = pd.DataFrame({\"x\": [10, 20, 30]})\nstale = total_wrong(\"data\", data)\nfresh = total_right(\"v2\", data)\ntable = pd.DataFrame({\"case\": [\"v1\", \"v2 wrong\", \"v2 right\"], \"total\": [old, stale, fresh]})\nprint(table.to_string(index=False))\nprint(\"wrong is stale:\", stale == old and stale != fresh)\nprint(\"right is fresh:\", fresh == 60)\nprint(\"numpy sum:\", int(data.to_numpy().sum()))\nplt.close(\"all\")",
      "tip": "The wrong cache key is only data, so it returns 6 after the table changes to [10, 20, 30]. The versioned key misses and returns the fresh sum 60.",
      "output": "    case  total\n      v1      6\nv2 wrong      6\nv2 right     60\nwrong is stale: True\nright is fresh: True\nnumpy sum: 60"
    },
    "task": "Set {{v:old_values}} = [{{n:1}}, {{n:2}}, {{n:3}}], {{v:new_values}} = [{{n:10}}, {{n:20}}, {{n:30}}], {{v:base_version}} = {{s:\"v1\"}} and {{v:new_version}} = {{s:\"v2\"}}. Compare caching by name alone with caching by version. Use a table with {{s:\"x\"}} values {{v:old_values}} and sum it; cache the sum under the name {{s:\"data\"}} and under the pair {{v:base_version}}, {{s:\"data\"}}. Change the values to {{v:new_values}} and call again with versions {{v:base_version}} and {{v:new_version}}. Print the table, whether the wrong cache is stale, whether the right cache is fresh and the NumPy sum of the new values.\nShow the output:\n{{out:case total\\nv1 6\\nv2 wrong 6\\nv2 right 60\\nwrong is stale: true\\nright is fresh: true\\nnumpy sum: 60}}",
    "expected": "case total\nv1 6\nv2 wrong 6\nv2 right 60\nwrong is stale: true\nright is fresh: true\nnumpy sum: 60",
    "hint": "Key the right cache by version and show the stale result from the name-only key. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+total_wrong\s*\()(?=[\s\S]*def\s+total_right\s*\()(?=[\s\S]*v2)/,
      "message": "Key the right cache by version and show the stale result from the name-only key."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "loop vs outside",
    "ref": {
      "title": "loop vs outside",
      "text": "Calling a builder inside a loop repeats the same work many times. Calling it once outside the loop and reusing the result does the work once.",
      "code": "df = pd.DataFrame({\"x\": [1, 2, 3], \"y\": [4, 5, 6]})\ncalls = []\ndef features(frame):",
      "line": "Calling a builder inside a loop repeats the same work many times"
    },
    "lesson": {
      "lead": "Calling a builder inside a loop repeats the same work many times. Calling it once outside the loop and reusing the result does the work once. Count the calls to see the difference.",
      "steps": [
        "Write a feature builder that counts how many times it runs.",
        "Call it inside a loop of five rounds, then once outside the loop.",
        "Print both call counts and the reused total."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmy_trunk = pd.DataFrame({\"x\": [1, 2, 3], \"y\": [4, 5, 6]})\ncalls = []\ndef features(frame):\n    calls.append(1)\n    return frame[[\"x\", \"y\"]].to_numpy(float)\ninside = []\nfor my_coffer in range(5):\n    inside.append(float(features(my_trunk).sum()))\ninside_calls = len(calls)\ncalls.clear()\nX = features(my_trunk)\noutside = [float(X.sum()) for my_coffer in range(5)]\noutside_calls = len(calls)\ntable = pd.DataFrame({\"place\": [\"inside loop\", \"outside loop\"], \"calls\": [inside_calls, outside_calls], \"total\": [inside[0], outside[0]]})\nprint(table.to_string(index=False))\nprint(\"same total:\", inside[0] == outside[0])\nprint(\"numpy shape:\", X.shape)\nplt.close(\"all\")",
      "tip": "The inside version builds the matrix five times. The outside version builds it once and reuses the same X for all five rounds.",
      "output": "       place  calls  total\n inside loop      5   21.0\noutside loop      1   21.0\nsame total: True\nnumpy shape: (3, 2)"
    },
    "task": "Set {{v:x_values}} = [{{n:1}}, {{n:2}}, {{n:3}}], {{v:y_values}} = [{{n:4}}, {{n:5}}, {{n:6}}] and {{v:rounds}} = {{n:5}}. Build a table with {{s:\"x\"}} values {{v:x_values}} and {{s:\"y\"}} values {{v:y_values}}, recording each builder call. Build the feature matrix inside a loop of {{v:rounds}} rounds, save the call count, then build it once outside the loop after clearing the calls. Print the table of calls and total for inside and outside loop, whether the totals are equal, and the matrix shape.\nShow the output:\n{{out:place calls total\\ninside loop 5 21.0\\noutside loop 1 21.0\\nsame total: true\\nnumpy shape: (3, 2)}}",
    "expected": "place calls total\ninside loop 5 21.0\noutside loop 1 21.0\nsame total: true\nnumpy shape: (3, 2)",
    "hint": "Loop over range(5) for the inside-loop calls and build once outside. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+features\s*\()(?=[\s\S]*for\s+\w+\s+in\s+range\s*\(\s*(?:rounds|\d+)\s*\))/,
      "message": "Loop over range(5) for the inside-loop calls and build once outside."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "pipeline cache",
    "intro": "Cache CSV loads and feature builds by version. Pick your own two versions of data.",
    "task": "Cache CSV loads and feature builds by version. Pick your own two versions of small CSV data with columns {{s:\"x\"}} and {{s:\"y\"}} and at least two rows for each. Write {{fn:load}} keyed by version to read the CSV text for that version, and {{fn:features}} keyed by version to build a feature column from the frame. Load v1 twice and v2 once, build features for both versions, then print the load count, build count, both shapes, both sums, whether the two v1 loads gave the same matrix, and a closing line about your cached pipeline.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+load\s*\(\s*version\s*\))(?=[\s\S]*def\s+features\s*\(\s*version\s*,)(?=[\s\S]*read_csv)(?=[\s\S]*print\s*\()/,
      "message": "Write load(version) and features(version, frame) with version keys, then print the load/build counts, shapes, sums and check."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "key order matters",
    "ref": {
      "title": "key order",
      "text": "Some functions depend on argument order. Subtraction 5 - 2 is not the same as 2 - 5.",
      "code": "wrong = {}\nright = {}\ndef sub_wrong(a, b):",
      "line": "Some functions depend on argument order"
    },
    "lesson": {
      "lead": "Some functions depend on argument order. Subtraction 5 - 2 is not the same as 2 - 5. A key built with sorted inputs loses the order and returns a wrong cached answer.",
      "steps": [
        "Write a wrong cache keyed by the sorted pair of inputs.",
        "Write a right cache keyed by the ordered pair (a, b).",
        "Call both with (5, 2) and (2, 5) and print the table."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwrong = {}\nright = {}\ndef sub_wrong(a, b):\n    key = tuple(sorted((a, b)))\n    if key not in wrong:\n        wrong[key] = a - b\n    return wrong[key]\ndef sub_right(a, b):\n    key = (a, b)\n    if key not in right:\n        right[key] = a - b\n    return right[key]\ntable = pd.DataFrame({\"call\": [\"5-2\", \"2-5\"], \"wrong\": [sub_wrong(5, 2), sub_wrong(2, 5)], \"right\": [sub_right(5, 2), sub_right(2, 5)]})\nprint(table.to_string(index=False))\nprint(\"wrong gives 3 for 2-5:\", sub_wrong(2, 5) == 3)\nprint(\"ordered key works:\", sub_right(2, 5) == -3)\nprint(\"numpy check:\", np.array([sub_right(5, 2), sub_right(2, 5)]))\nplt.close(\"all\")",
      "tip": "The sorted key is (2, 5) in both cases, so the wrong cache returns 3 for 2 - 5. The ordered key keeps (5, 2) and (2, 5) apart.",
      "output": "call  wrong  right\n 5-2      3      3\n 2-5      3     -3\nwrong gives 3 for 2-5: True\nordered key works: True\nnumpy check: [ 3 -3]"
    },
    "task": "Compare a sorted cache key with an ordered one. Write {{fn:sub_wrong}} using a sorted tuple key and {{fn:sub_right}} using the ordered pair {{v:a}}, {{v:depot}} for subtraction. Call each with {{n:5}} minus {{n:2}} and {{n:2}} minus {{n:5}}. Print the table, whether the wrong key gives {{n:3}} for {{n:2}} minus {{n:5}}, whether the ordered key works and the NumPy check array.\nShow the output:\n{{out:call wrong right\\n5-2 3 3\\n2-5 3 -3\\nwrong gives 3 for 2-5: true\\nordered key works: true\\nnumpy check: [ 3 -3]}}",
    "expected": "call wrong right\n5-2 3 3\n2-5 3 -3\nwrong gives 3 for 2-5: true\nordered key works: true\nnumpy check: [ 3 -3]",
    "hint": "Use the ordered key (a, depot) for sub_right. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+sub_wrong\s*\()(?=[\s\S]*def\s+sub_right\s*\()(?=[\s\S]*\(\s*a\s*,\s*depot\s*\))/,
      "message": "Use the ordered key (a, depot) for sub_right."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "a new input misses",
    "ref": {
      "title": "new input",
      "text": "A cache only has answers for inputs it has already seen. A new input is a miss and runs the function once.",
      "code": "cache = {}\ncalls = []\nhits = [0]",
      "line": "A cache only has answers for inputs it has already seen"
    },
    "lesson": {
      "lead": "A cache only has answers for inputs it has already seen. A new input is a miss and runs the function once. After that it is stored for a later hit.",
      "steps": [
        "Use a dict cache with a calls list and counters for hits and misses.",
        "Call square with 2, 2 and 3.",
        "Print the cache table, hit count, miss count and real call count."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncache = {}\ncalls = []\nhits = [0]\nmisses = [0]\ndef square(n):\n    if n in cache:\n        hits[0] += 1\n        return cache[n]\n    misses[0] += 1\n    calls.append(n)\n    cache[n] = n * n\n    return cache[n]\nresults = [square(2), square(2), square(3)]\ntable = pd.DataFrame({\"call\": [1, 2, 3], \"input\": [2, 2, 3], \"result\": results})\nprint(table.to_string(index=False))\nprint(\"hits:\", hits[0], \"misses:\", misses[0], \"real calls:\", len(calls))\nprint(\"cache keys:\", sorted(cache.keys()))\nprint(\"numpy check:\", int(np.array(results).sum()))\nplt.close(\"all\")",
      "tip": "The calls 2, 2, 3 give one hit, two misses and two real runs. The key 3 is new, so the cache misses and stores it.",
      "output": " call  input  result\n    1      2       4\n    2      2       4\n    3      3       9\nhits: 1 misses: 2 real calls: 2\ncache keys: [2, 3]\nnumpy check: 17"
    },
    "task": "Build a dictionary cache with counters for hits and misses. Write {{fn:square}} to count a hit and return a stored result, or count a miss, record the real call, store {{v:stall}} times {{v:stall}} and return it. Call it with {{n:2}}, {{n:2}} and {{n:3}}. Print the call table, hits, misses, real calls, cache keys and the NumPy sum of the results.\nShow the output:\n{{out:call input result\\n1 2 4\\n2 2 4\\n3 3 9\\nhits: 1 misses: 2 real calls: 2\\ncache keys: [2, 3]\\nnumpy check: 17}}",
    "expected": "call input result\n1 2 4\n2 2 4\n3 3 9\nhits: 1 misses: 2 real calls: 2\ncache keys: [2, 3]\nnumpy check: 17",
    "hint": "Count hits and misses in square(stall). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+square\s*\()(?=[\s\S]*hits)(?=[\s\S]*misses)(?=[\s\S]*cache\s*\[)/,
      "message": "Count hits and misses in square(stall)."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "clear the cache",
    "ref": {
      "title": "clear the cache",
      "text": "Sometimes stored answers are no longer valid. lru_cache has cache_clear() to empty the cache.",
      "code": "@lru_cache(maxsize=None)\ndef square(n):\n    return n * n",
      "line": "Sometimes stored answers are no longer valid"
    },
    "lesson": {
      "lead": "Sometimes stored answers are no longer valid. lru_cache has cache_clear() to empty the cache. After a clear, the next call is a miss and the function runs again.",
      "steps": [
        "Decorate a square function with lru_cache and call it twice with 4.",
        "Print the cache info, then call cache_clear().",
        "Call square(4) again and print the new cache info."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom functools import lru_cache\n@lru_cache(maxsize=None)\ndef square(n):\n    return n * n\nsquare(4)\nsquare(4)\nbefore = square.cache_info()\nsquare.cache_clear()\nsquare(4)\nafter = square.cache_info()\ntable = pd.DataFrame({\"stage\": [\"before clear\", \"after clear\"], \"hits\": [before.hits, after.hits], \"misses\": [before.misses, after.misses], \"size\": [before.currsize, after.currsize]})\nprint(table.to_string(index=False))\nprint(\"cache cleared then refilled:\", before.currsize == 1 and after.currsize == 1)\nprint(\"numpy square:\", int(np.array([4]) ** 2))\nplt.close(\"all\")",
      "tip": "Before the clear there is one hit and one miss. After cache_clear, the next call is a miss again, so the cache is refilled with size 1.",
      "output": "       stage  hits  misses  size\nbefore clear     1       1     1\n after clear     0       1     1\ncache cleared then refilled: True\nnumpy square: 16"
    },
    "task": "Decorate {{fn:square}} with {{fn:lru_cache}}. Call it twice with {{n:4}}, save the info, clear the cache with {{fn:cache_clear}}, call it once with {{n:4}} and save the info again. Print a stage table with hits, misses and size before and after the clear, the refilled check and the NumPy square result.\nShow the output:\n{{out:stage hits misses size\\nbefore clear 1 1 1\\nafter clear 0 1 1\\ncache cleared then refilled: true\\nnumpy square: 16}}",
    "expected": "stage hits misses size\nbefore clear 1 1 1\nafter clear 0 1 1\ncache cleared then refilled: true\nnumpy square: 16",
    "hint": "Call square.cache_clear() between the two info readings. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*@lru_cache)(?=[\s\S]*def\s+square\s*\()(?=[\s\S]*cache_clear\s*\()/,
      "message": "Call square.cache_clear() between the two info readings."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "version the key",
    "ref": {
      "title": "versioned key",
      "text": "If the function changes, old cached answers can be wrong. Add a version to the key.",
      "code": "cache = {}\nhits = [0]\nmisses = [0]",
      "line": "If the function changes, old cached answers can be wrong"
    },
    "lesson": {
      "lead": "If the function changes, old cached answers can be wrong. Add a version to the key. Version v1 and version v2 are different keys, so the changed function gets a fresh miss.",
      "steps": [
        "Write a cached value(version, n) keyed by (version, n).",
        "For v1 use n * n; for v2 use n * n + 1.",
        "Call v1, v1 and v2 with n = 5 and print the table and keys."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncache = {}\nhits = [0]\nmisses = [0]\ndef value(version, n):\n    key = (version, n)\n    if key in cache:\n        hits[0] += 1\n        return cache[key]\n    misses[0] += 1\n    if version == \"v1\":\n        cache[key] = n * n\n    else:\n        cache[key] = n * n + 1\n    return cache[key]\nmy_purse = [value(\"v1\", 5), value(\"v1\", 5), value(\"v2\", 5)]\ntable = pd.DataFrame({\"version\": [\"v1\", \"v1\", \"v2\"], \"n\": [5, 5, 5], \"result\": my_purse})\nprint(table.to_string(index=False))\nprint(\"hits:\", hits[0], \"misses:\", misses[0], \"keys:\", sorted(cache.keys()))\nprint(\"v2 is fresh:\", my_purse[2] == 26)\nprint(\"numpy check:\", np.array(my_purse))\nplt.close(\"all\")",
      "tip": "The v2 key is different from v1, so it misses and uses the new rule n * n + 1. The old v1 answer stays cached under its own key.",
      "output": "version  n  result\n     v1  5      25\n     v1  5      25\n     v2  5      26\nhits: 1 misses: 2 keys: [('v1', 5), ('v2', 5)]\nv2 is fresh: True\nnumpy check: [25 25 26]"
    },
    "task": "Use a versioned cache kiosk {{v:kiosk}} made from {{v:version}} and {{v:booth}}. Write {{fn:value}} to count hits and misses, return {{v:booth}} squared for {{s:\"v1\"}} or {{v:booth}} squared plus {{n:1}} for other versions. Call it with {{s:\"v1\"}} and {{n:5}} twice, then {{s:\"v2\"}} and {{n:5}} once. Print the table, hits, misses, keys, the fresh check and the NumPy check array.\nShow the output:\n{{out:version n result\\nv1 5 25\\nv1 5 25\\nv2 5 26\\nhits: 1 misses: 2 keys: [('v1', 5), ('v2', 5)]\\nv2 is fresh: true\\nnumpy check: [25 25 26]}}",
    "expected": "version n result\nv1 5 25\nv1 5 25\nv2 5 26\nhits: 1 misses: 2 keys: [('v1', 5), ('v2', 5)]\nv2 is fresh: true\nnumpy check: [25 25 26]",
    "hint": "Build the key as (version, booth). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*key\s*=\s*\(\s*version\s*,\s*booth\s*\))(?=[\s\S]*def\s+value\s*\()/,
      "message": "Build the key as (version, booth)."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "hit rate table",
    "ref": {
      "title": "hit rate",
      "text": "A hit rate is the number of hits divided by all requests. A small table of requests shows which ones hit and which ones miss.",
      "code": "cache = {}\nrows = []\ndef ask(n):",
      "line": "A hit rate is the number of hits divided by all requests"
    },
    "lesson": {
      "lead": "A hit rate is the number of hits divided by all requests. A small table of requests shows which ones hit and which ones miss. It makes the cache behaviour easy to read.",
      "steps": [
        "Run the requests 2, 2, 3, 3, 3 and 4 through a dict cache.",
        "Record each request as a hit or a miss in a table.",
        "Print the table, hit count, miss count and hit rate."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncache = {}\nrows = []\ndef ask(n):\n    if n in cache:\n        rows.append((n, cache[n], \"hit\"))\n        return cache[n]\n    cache[n] = n * n\n    rows.append((n, cache[n], \"miss\"))\n    return cache[n]\nfor n in [2, 2, 3, 3, 3, 4]:\n    ask(n)\ntable = pd.DataFrame(rows, columns=[\"input\", \"result\", \"event\"])\nhits = int((table[\"event\"] == \"hit\").sum())\nmisses = int((table[\"event\"] == \"miss\").sum())\nprint(table.to_string(index=False))\nprint(\"hits:\", hits, \"misses:\", misses, \"hit rate:\", round(hits / len(rows), 2))\nprint(\"result array:\", table[\"result\"].to_numpy())\nplt.close(\"all\")",
      "tip": "There are three hits and three misses out of six requests. The hit rate is 3 / 6 = 0.5.",
      "output": " input  result event\n     2       4  miss\n     2       4   hit\n     3       9  miss\n     3       9   hit\n     3       9   hit\n     4      16  miss\nhits: 3 misses: 3 hit rate: 0.5\nresult array: [ 4  4  9  9  9 16]"
    },
    "task": "Record hits and misses for six requests. Write {{fn:ask}} to store {{v:shelf}} squared and log hit or miss in rows. Call it with {{n:2}}, {{n:2}}, {{n:3}}, {{n:3}}, {{n:3}} and {{n:4}}. Print the event table, hits, misses, hit rate and result array.\nShow the output:\n{{out:input result event\\n2 4 miss\\n2 4 hit\\n3 9 miss\\n3 9 hit\\n3 9 hit\\n4 16 miss\\nhits: 3 misses: 3 hit rate: 0.5\\nresult array: [ 4 4 9 9 9 16]}}",
    "expected": "input result event\n2 4 miss\n2 4 hit\n3 9 miss\n3 9 hit\n3 9 hit\n4 16 miss\nhits: 3 misses: 3 hit rate: 0.5\nresult array: [ 4 4 9 9 9 16]",
    "hint": "Write ask(shelf) and print the hit rate from hits and misses. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+ask\s*\()(?=[\s\S]*hit rate:)(?=[\s\S]*\bhit\b)(?=[\s\S]*\bmiss\b)/,
      "message": "Write ask(shelf) and print the hit rate from hits and misses."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "version cache",
    "intro": "Cache value(version, rack) with versioned keys. Pick your own rack value.",
    "task": "Use a versioned {{fn:value}} cache with key {{v:version}} and {{v:rack}}. For version v1 return rack squared; for version v2 return rack squared plus {{n:1}}. Pick your own whole number for {{v:rack}}. Call value with v1 and your rack twice, then v2 and your rack twice. Print a table with version, n and result, then the hits, misses and cache keys, and a closing line about the versioned key.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+value\s*\(\s*version\s*,\s*rack\s*\))(?=[\s\S]*\(\s*version\s*,\s*rack\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use the versioned key (version, rack) for every call, then print the table, hits, misses and keys."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "time saved bucket",
    "ref": {
      "title": "time saved",
      "text": "A cache can save time, but exact milliseconds depend on the machine.",
      "code": "cache = {}\ndef work(n):\n    my_hamper = 0",
      "line": "A cache can save time, but exact milliseconds depend on the machine"
    },
    "lesson": {
      "lead": "A cache can save time, but exact milliseconds depend on the machine. Use time.perf_counter to compare a plain function with a cached one, then print only a comparison and a coarse bucket such as much faster, faster or close.",
      "steps": [
        "Write a plain loop function and a cached wrapper with the same result.",
        "Time several plain calls and several cached calls with time.perf_counter.",
        "Print the same-result table, cached-faster check and the ratio bucket, but no exact time."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nimport time\ncache = {}\ndef work(n):\n    my_bag = 0\n    for my_satchel in range(n):\n        my_bag += my_satchel\n    return my_bag\ndef cached_work(n):\n    if n not in cache:\n        cache[n] = work(n)\n    return cache[n]\ncached_work(20000)\ndef timed(fn, n, repeats):\n    t0 = time.perf_counter()\n    for _ in range(repeats):\n        fn(n)\n    t1 = time.perf_counter()\n    return t1 - t0\nrepeats = 5\nn = 20000\nt_plain = timed(work, n, repeats)\nt_cached = timed(cached_work, n, repeats)\nratio = t_plain / max(t_cached, 1e-9)\nbucket = \"much faster\" if ratio >= 5 else (\"faster\" if ratio >= 1.5 else \"close\")\ntable = pd.DataFrame({\"run\": [\"plain\", \"cached\"], \"result\": [work(n), cached_work(n)], \"same\": [True, True]})\nprint(table.to_string(index=False))\nprint(\"cache size:\", len(cache))\nprint(\"cached faster:\", ratio > 1)\nprint(\"bucket:\", bucket)\nprint(\"numpy check:\", int(np.array([work(n)]).sum() == cached_work(n)))\nplt.close(\"all\")",
      "tip": "The cached call returns the stored answer, so it does far less work. The output prints only a bucket, not a raw time, so the result stays stable on any machine.",
      "output": "   run    result  same\n plain 199990000  True\ncached 199990000  True\ncache size: 1\ncached faster: True\nbucket: much faster\nnumpy check: 1"
    },
    "task": "Set {{v:tray}} = {{n:20000}}, {{v:warm_n}} = {{n:20000}} and {{v:repeats}} = {{n:5}}. Time plain work against cached work. Write {{fn:work}} to sum the numbers from {{n:0}} to {{v:tray}}, cache it with {{fn:cached_work}}, warm the cache with {{v:warm_n}}, and time both with {{fn:perf_counter}} over {{v:repeats}} repeats. Print the result table, cache size, faster check, ratio bucket and NumPy check.\nShow the output:\n{{out:run result same\\nplain 199990000 true\\ncached 199990000 true\\ncache size: 1\\ncached faster: true\\nbucket: much faster\\nnumpy check: 1}}",
    "expected": "run result same\nplain 199990000 true\ncached 199990000 true\ncache size: 1\ncached faster: true\nbucket: much faster\nnumpy check: 1",
    "hint": "Time the two versions with time.perf_counter(). Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*perf_counter\s*\()(?=[\s\S]*def\s+work\s*\()/,
      "message": "Time the two versions with time.perf_counter()."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "cache a dot product",
    "ref": {
      "title": "dot product cache",
      "text": "A dot product repeats when the same two vectors appear again. Use a tuple of the two vectors as the key, store the rounded result and count the real products.",
      "code": "cache = {}\ncalls = []\ndef dot(a, b):",
      "line": "A dot product repeats when the same two vectors appear again"
    },
    "lesson": {
      "lead": "A dot product repeats when the same two vectors appear again. Use a tuple of the two vectors as the key, store the rounded result and count the real products.",
      "steps": [
        "Write dot(a, b) that builds a key from the two tuples of values.",
        "Call it with the same pair a and b three times and with a new second vector c once.",
        "Print the results, real call count and table."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncache = {}\ncalls = []\ndef dot(a, b):\n    key = (tuple(a.tolist()), tuple(b.tolist()))\n    if key not in cache:\n        calls.append(key)\n        cache[key] = round(float(np.dot(a, b)), 2)\n    return cache[key]\na = np.array([1.0, 2.0, 3.0])\nb = np.array([4.0, 5.0, 6.0])\nc = np.array([1.0, 0.0, 1.0])\nr1 = dot(a, b)\nr2 = dot(a, b)\nr3 = dot(a, c)\ntable = pd.DataFrame({\"pair\": [\"a,b\", \"a,b\", \"a,c\"], \"result\": [r1, r2, r3]})\nprint(table.to_string(index=False))\nprint(\"real calls:\", len(calls), \"cache size:\", len(cache))\nprint(\"same dot:\", r1 == r2, \"new dot:\", r3 == 4.0)\nplt.close(\"all\")",
      "tip": "The repeated pair a, b is a cache hit. The new pair a, c is a miss, so the real call count is 2.",
      "output": "pair  result\n a,b    32.0\n a,b    32.0\n a,c     4.0\nreal calls: 2 cache size: 2\nsame dot: True new dot: True"
    },
    "task": "Cache dot products by the two vector tuples. Use {{v:a}} with values {{n:1.0}}, {{n:2.0}}, {{n:3.0}}; {{v:tub}} with values {{n:4.0}}, {{n:5.0}}, {{n:6.0}}; and {{v:chest}} with values {{n:1.0}}, {{n:0.0}}, {{n:1.0}}. Write {{fn:dot}} with {{fn:np.dot}} and a cache, call it for {{v:a}}, {{v:tub}} twice and for {{v:a}}, {{v:chest}} once. Print the pair table, real calls, cache size, the same-dot check and the new-dot check.\nShow the output:\n{{out:pair result\\na,b 32.0\\na,b 32.0\\na,c 4.0\\nreal calls: 2 cache size: 2\\nsame dot: true new dot: true}}",
    "expected": "pair result\na,b 32.0\na,b 32.0\na,c 4.0\nreal calls: 2 cache size: 2\nsame dot: true new dot: true",
    "hint": "Compute each dot product with np.dot() and cache by the two vector tuples. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+dot\s*\()(?=[\s\S]*np\.dot\s*\()(?=[\s\S]*tuple\s*\()/,
      "message": "Compute each dot product with np.dot() and cache by the two vector tuples."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "reuse feature stats",
    "ref": {
      "title": "feature stats",
      "text": "The mean and spread of the training features are often computed many times. Compute them once, cache them, and use the same numbers to scale both the training rows and the test rows.",
      "code": "train = np.array([[1.0, 2.0], [3.0, 4.0], [5.0, 6.0]])\ntest = np.array([[7.0, 8.0], [9.0, 10.0]])\ncache = {}",
      "line": "The mean and spread of the training features are often computed many times"
    },
    "lesson": {
      "lead": "The mean and spread of the training features are often computed many times. Compute them once, cache them, and use the same numbers to scale both the training rows and the test rows.",
      "steps": [
        "Write stats(X, key) that caches the column mean and standard deviation.",
        "Get the stats for the training rows and use them to scale training and test rows.",
        "Print the call count, stats and a small table of scaled values."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntrain = np.array([[1.0, 2.0], [3.0, 4.0], [5.0, 6.0]])\ntest = np.array([[7.0, 8.0], [9.0, 10.0]])\ncache = {}\ncalls = []\ndef stats(X, key):\n    if key not in cache:\n        calls.append(key)\n        cache[key] = (X.mean(axis=0), X.std(axis=0))\n    return cache[key]\nmean, std = stats(train, \"train_v1\")\nmean2, std2 = stats(train, \"train_v1\")\ntrain_scaled = (train - mean) / std\ntest_scaled = (test - mean) / std\nprint(\"stat calls:\", len(calls), \"same stats:\", np.array_equal(mean, mean2))\nprint(\"mean:\", mean, \"std:\", std)\nprint(pd.DataFrame(train_scaled, columns=[\"x\", \"y\"]).round(2).to_string(index=False))\nprint(\"test first row:\", np.round(test_scaled[0], 2))\nprint(\"train centered:\", round(float(train_scaled.mean()), 2))\nplt.close(\"all\")",
      "tip": "The stats are computed once under the key train_v1. The test rows use the training mean and spread, which is the safe way to scale them.",
      "output": "stat calls: 1 same stats: True\nmean: [3. 4.] std: [1.63299316 1.63299316]\n    x     y\n-1.22 -1.22\n 0.00  0.00\n 1.22  1.22\ntest first row: [2.45 2.45]\ntrain centered: 0.0"
    },
    "task": "Use training rows {{n:1.0}}, {{n:2.0}}; {{n:3.0}}, {{n:4.0}}; {{n:5.0}}, {{n:6.0}} and test rows {{n:7.0}}, {{n:8.0}}; {{n:9.0}}, {{n:10.0}}. Cache the training mean and std with {{fn:stats}} using key {{s:\"train_v1\"}}, scale both sets with those same stats, and print stat calls, same-stats check, mean, std, the rounded training table, the first scaled test row and the centered training mean.\nShow the output:\n{{out:stat calls: 1 same stats: true\\nmean: [3. 4.] std: [1.63299316 1.63299316]\\nx y\\n-1.22 -1.22\\n0.00 0.00\\n1.22 1.22\\ntest first row: [2.45 2.45]\\ntrain centered: 0.0}}",
    "expected": "stat calls: 1 same stats: true\nmean: [3. 4.] std: [1.63299316 1.63299316]\nx y\n-1.22 -1.22\n0.00 0.00\n1.22 1.22\ntest first row: [2.45 2.45]\ntrain centered: 0.0",
    "hint": "Cache (X.mean(axis=0), X.std(axis=0)) under the training key. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+stats\s*\()(?=[\s\S]*\.mean\s*\()(?=[\s\S]*\.std\s*\()/,
      "message": "Cache (X.mean(axis=0), X.std(axis=0)) under the training key."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "warm the cache",
    "ref": {
      "title": "warm the cache",
      "text": "Warming a cache means calling the function for the keys you know you will need before the main loop. The warm-up pays the misses once; the main loop then gets hits.",
      "code": "calls = []\n@lru_cache(maxsize=None)\ndef square(n):",
      "line": "Warming a cache means calling the function for the keys you know you will need before the main…"
    },
    "lesson": {
      "lead": "Warming a cache means calling the function for the keys you know you will need before the main loop. The warm-up pays the misses once; the main loop then gets hits.",
      "steps": [
        "Decorate a square function with lru_cache and record real calls.",
        "Warm the cache with 2, 3 and 4, then run a loop over 2, 3, 4, 2 and 3.",
        "Print warm misses, loop hits and the final cache info."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom functools import lru_cache\ncalls = []\n@lru_cache(maxsize=None)\ndef square(n):\n    calls.append(n)\n    return n * n\nfor n in [2, 3, 4]:\n    square(n)\nwarm_misses = len(calls)\nhits_before = square.cache_info().hits\nmy_bale = [square(n) for n in [2, 3, 4, 2, 3]]\ninfo = square.cache_info()\nloop_hits = info.hits - hits_before\ntable = pd.DataFrame({\"input\": [2, 3, 4, 2, 3], \"result\": my_bale})\nprint(table.to_string(index=False))\nprint(\"warm misses:\", warm_misses, \"loop hits:\", loop_hits)\nprint(\"real calls:\", len(calls), \"info:\", info)\nprint(\"numpy sum:\", int(np.array(my_bale).sum()))\nplt.close(\"all\")",
      "tip": "The warm-up makes three misses. The loop of five calls then has five hits and no new real calls.",
      "output": " input  result\n     2       4\n     3       9\n     4      16\n     2       4\n     3       9\nwarm misses: 3 loop hits: 5\nreal calls: 3 info: CacheInfo(hits=5, misses=3, maxsize=None, currsize=3)\nnumpy sum: 42"
    },
    "task": "Decorate {{fn:square}} with {{fn:lru_cache}} and record each real call. Warm the cache with {{n:2}}, {{n:3}} and {{n:4}}, count the misses, then loop over {{n:2}}, {{n:3}}, {{n:4}}, {{n:2}} and {{n:3}} calling the function. Print the input and result table, warm misses, loop hits, real calls, cache info and the NumPy sum.\nShow the output:\n{{out:input result\\n2 4\\n3 9\\n4 16\\n2 4\\n3 9\\nwarm misses: 3 loop hits: 5\\nreal calls: 3 info: cacheinfo(hits=5, misses=3, maxsize=none, currsize=3)\\nnumpy sum: 42}}",
    "expected": "input result\n2 4\n3 9\n4 16\n2 4\n3 9\nwarm misses: 3 loop hits: 5\nreal calls: 3 info: cacheinfo(hits=5, misses=3, maxsize=none, currsize=3)\nnumpy sum: 42",
    "hint": "Use @lru_cache, warm it with 2, 3 and 4, then loop the five calls. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*@lru_cache)(?=[\s\S]*def\s+square\s*\()(?=[\s\S]*cache_info\s*\()/,
      "message": "Use @lru_cache, warm it with 2, 3 and 4, then loop the five calls."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "purity check",
    "ref": {
      "title": "purity check",
      "text": "Before you cache a function, check that it is pure. Same input should give the same result, and the input should not change.",
      "code": "main_hoard = np.array([3.0, 4.0])\nbefore = main_hoard.copy()\ncache = {}",
      "line": "Before you cache a function, check that it is pure"
    },
    "lesson": {
      "lead": "Before you cache a function, check that it is pure. Same input should give the same result, and the input should not change. Then the cached result is safe to reuse.",
      "steps": [
        "Write a cached norm function keyed by the array values as a tuple.",
        "Check that the input array is unchanged after the calls.",
        "Print the result, real calls and both checks."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmain_store = np.array([3.0, 4.0])\nbefore = main_store.copy()\ncache = {}\ncalls = []\ndef norm(values):\n    main_stash = tuple(values.tolist())\n    if main_stash not in cache:\n        calls.append(main_stash)\n        cache[main_stash] = round(float(np.sqrt((values * values).sum())), 2)\n    return cache[main_stash]\nr1 = norm(main_store)\nr2 = norm(main_store)\ntable = pd.DataFrame({\"call\": [1, 2], \"result\": [r1, r2], \"real call\": [True, False]})\nprint(table.to_string(index=False))\nprint(\"result:\", r1, \"input unchanged:\", np.array_equal(main_store, before))\nprint(\"same result:\", r1 == r2, \"real calls:\", len(calls))\nprint(\"pure enough to cache:\", np.array_equal(main_store, before) and r1 == r2)\nplt.close(\"all\")",
      "tip": "The input stays [3.0, 4.0], both calls return 5.0, and only the first call does the work. That is a safe cache.",
      "output": " call  result  real call\n    1     5.0       True\n    2     5.0      False\nresult: 5.0 input unchanged: True\nsame result: True real calls: 1\npure enough to cache: True"
    },
    "task": "Cache a norm calculation by the array tuple. Use {{v:trunk}} with values {{n:3.0}} and {{n:4.0}}. Write {{fn:norm}} with {{fn:np.sqrt}} to store the rounded norm once per tuple. Call it twice, then print the call table, the result, whether the input stayed unchanged, the same-result check, real calls and whether it is pure enough to cache.\nShow the output:\n{{out:call result real call\\n1 5.0 true\\n2 5.0 false\\nresult: 5.0 input unchanged: true\\nsame result: true real calls: 1\\npure enough to cache: true}}",
    "expected": "call result real call\n1 5.0 true\n2 5.0 false\nresult: 5.0 input unchanged: true\nsame result: true real calls: 1\npure enough to cache: true",
    "hint": "Compute the norm with np.sqrt() and cache it by the array tuple. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*np\.sqrt\s*\()(?=[\s\S]*def\s+norm\s*\()(?=[\s\S]*tuple\s*\()/,
      "message": "Compute the norm with np.sqrt() and cache it by the array tuple."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "stats cache",
    "intro": "Cache column mean and std by versioned keys. Pick your own x and y numbers.",
    "task": "Use a table with your own columns {{s:\"x\"}} and {{s:\"y\"}}, each with at least four numbers. Write {{fn:stats}} with versioned keys to cache the column mean and std with {{fn:mean}} and {{fn:std}}, counting hits and misses. Call it for version {{s:\"v1\"}} and key {{s:\"xy\"}} twice with your table, then for version {{s:\"v2\"}} and key {{s:\"xy\"}} with your table doubled. Pick your own numbers. Print the hits, misses and number of calls, the stats shape, a version table with mean x and std x, whether v1 gave the same stats both times, and a closing line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+stats\s*\()(?=[\s\S]*\.mean\s*\()(?=[\s\S]*\.std\s*\()(?=[\s\S]*v2)(?=[\s\S]*print\s*\()/,
      "message": "Cache column mean with .mean() and std with .std() under versioned keys, then print the hits, misses, calls, table and check."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "five steps build",
    "ref": {
      "title": "five steps",
      "text": "The end piece is a five-step cached pipeline. Each step stores its result under a key.",
      "code": "raw = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}",
      "line": "The end piece is a five-step cached pipeline"
    },
    "lesson": {
      "lead": "The end piece is a five-step cached pipeline. Each step stores its result under a key. Call each step twice so the first call misses and the second call hits. Print one line per step with shape and mean.",
      "steps": [
        "Build the small raw table and the remember(key, make) cache helper.",
        "Run five steps: rows, feature, scaled feature, scores and labels, twice each.",
        "Print the step lines, same-values check, cache hits and misses, draw all five panels, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}\ndef remember(key, make):\n    if key in cache:\n        stats[\"hits\"] += 1\n        return cache[key]\n    stats[\"misses\"] += 1\n    cache[key] = make()\n    return cache[key]\ny = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nx_scaled = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\ny2 = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx2 = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nscaled2 = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores2 = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels2 = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\nprint(\"step 1 rows:\", y.shape, \"mean:\", round(float(y.mean()), 2))\nprint(\"step 2 feature:\", x.shape, \"mean:\", round(float(x.mean()), 2))\nprint(\"step 3 scaled:\", x_scaled.shape, \"mean:\", round(float(x_scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"same values:\", np.array_equal(y, y2) and np.array_equal(x_scaled, scaled2) and np.array_equal(labels, labels2))\nprint(\"cache hits:\", stats[\"hits\"], \"misses:\", stats[\"misses\"])\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nmain_stock = [(\"Step 1 Rows\", y), (\"Step 2 Feature\", x), (\"Step 3 Scaled\", x_scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, main_stock):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"five steps done: True\")",
      "tip": "The five steps go from the raw y values to the final labels. Each key is stored once and the second call is a hit, so the stats show five misses and five hits.",
      "output": "step 1 rows: (5,) mean: 4.0\nstep 2 feature: (5,) mean: 3.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 7.0\nstep 5 labels: (5,) mean: 0.8\nsame values: True\ncache hits: 5 misses: 5\nsaved: True\nfive steps done: True"
    },
    "task": "Build a table with {{s:\"x\"}} values {{n:1.0}} to {{n:5.0}} and {{s:\"y\"}} values {{n:2.0}}, {{n:4.0}}, {{n:5.0}}, {{n:4.0}}, {{n:5.0}}, plus a cache and hit and miss counters. Write {{fn:remember}} to run a step only on a miss. Cache five steps: rows {{v:coffer}}, feature {{v:casket}}, scaled as {{v:casket}} minus its mean divided by its std, scores as {{v:casket}} times {{n:2.0}} plus {{n:1.0}}, and labels as {{n:1}} where scores are at least {{n:5.0}} and {{n:0}} otherwise. Run every step twice, print the five step lines, same-values check, cache hits and misses, saved flag and five-steps-done check, draw five panels and save with {{fn:savefig}}.\nShow the output:\n{{out:step 1 rows: (5,) mean: 4.0\\nstep 2 feature: (5,) mean: 3.0\\nstep 3 scaled: (5,) mean: 0.0\\nstep 4 scores: (5,) mean: 7.0\\nstep 5 labels: (5,) mean: 0.8\\nsame values: true\\ncache hits: 5 misses: 5\\nsaved: true\\nfive steps done: true}}",
    "expected": "step 1 rows: (5,) mean: 4.0\nstep 2 feature: (5,) mean: 3.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 7.0\nstep 5 labels: (5,) mean: 0.8\nsame values: true\ncache hits: 5 misses: 5\nsaved: true\nfive steps done: true",
    "hint": "Write remember(key, make), run the five cached steps twice and save the figure. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+remember\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Write remember(key, make), run the five cached steps twice and save the figure."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "five steps figure",
    "ref": {
      "title": "step figure",
      "text": "A five-step figure shows how the pipeline changes the data. Draw one bar panel per step.",
      "code": "main_bank = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}",
      "line": "A five-step figure shows how the pipeline changes the data"
    },
    "lesson": {
      "lead": "A five-step figure shows how the pipeline changes the data. Draw one bar panel per step. Fixed figure size and titles keep the saved picture the same on every run.",
      "steps": [
        "Run the five cached steps with two calls each.",
        "Draw rows, feature, scaled feature, scores and labels as five bar panels.",
        "Save the figure to memory, close it and print the step lines and cache stats."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmain_reserve = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}\ndef remember(main_fund, make):\n    if main_fund in cache:\n        stats[\"hits\"] += 1\n        return cache[main_fund]\n    stats[\"misses\"] += 1\n    cache[main_fund] = make()\n    return cache[main_fund]\nmain_supply = remember(\"rows\", lambda: main_reserve[\"y\"].to_numpy(float))\nx = remember(\"x\", lambda: main_reserve[\"x\"].to_numpy(float))\nx_scaled = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\ny2 = remember(\"rows\", lambda: main_reserve[\"y\"].to_numpy(float))\nx2 = remember(\"x\", lambda: main_reserve[\"x\"].to_numpy(float))\nscaled2 = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores2 = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels2 = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\nprint(\"step 1 rows:\", main_supply.shape, \"mean:\", round(float(main_supply.mean()), 2))\nprint(\"step 2 feature:\", x.shape, \"mean:\", round(float(x.mean()), 2))\nprint(\"step 3 scaled:\", x_scaled.shape, \"mean:\", round(float(x_scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"same values:\", np.array_equal(main_supply, y2) and np.array_equal(x_scaled, scaled2) and np.array_equal(labels, labels2))\nprint(\"cache hits:\", stats[\"hits\"], \"misses:\", stats[\"misses\"])\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nmain_pool = [(\"Step 1 Rows\", main_supply), (\"Step 2 Feature\", x), (\"Step 3 Scaled\", x_scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, main_pool):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"panels: 5\")",
      "tip": "The figure has five panels in one row. Each panel uses the same x positions 0 to 4, so the shape of the values is easy to compare.",
      "output": "step 1 rows: (5,) mean: 4.0\nstep 2 feature: (5,) mean: 3.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 7.0\nstep 5 labels: (5,) mean: 0.8\nsame values: True\ncache hits: 5 misses: 5\nsaved: True\npanels: 5"
    },
    "task": "Build the same table, cache and {{fn:remember}} helper from the earlier five-step lesson. Run the five cached steps twice, print the five step lines, same-values check, cache hits and misses, saved flag and panel count, draw five panels and save with {{fn:savefig}}.\nShow the output:\n{{out:step 1 rows: (5,) mean: 4.0\\nstep 2 feature: (5,) mean: 3.0\\nstep 3 scaled: (5,) mean: 0.0\\nstep 4 scores: (5,) mean: 7.0\\nstep 5 labels: (5,) mean: 0.8\\nsame values: true\\ncache hits: 5 misses: 5\\nsaved: true\\npanels: 5}}",
    "expected": "step 1 rows: (5,) mean: 4.0\nstep 2 feature: (5,) mean: 3.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 7.0\nstep 5 labels: (5,) mean: 0.8\nsame values: true\ncache hits: 5 misses: 5\nsaved: true\npanels: 5",
    "hint": "Use remember(key, make) for all five steps and save a five-panel figure. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+remember\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Use remember(key, make) for all five steps and save a five-panel figure."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "five steps lines",
    "ref": {
      "title": "step lines",
      "text": "Printed lines make the five steps easy to read without seeing the figure. Each line gives the step name, the array shape and the mean value.",
      "code": "main_booth = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}",
      "line": "Printed lines make the five steps easy to read without seeing the figure"
    },
    "lesson": {
      "lead": "Printed lines make the five steps easy to read without seeing the figure. Each line gives the step name, the array shape and the mean value. Add the cache hit and miss counts so the saving is clear.",
      "steps": [
        "Run the five cached steps twice each.",
        "Print one line per step with shape and mean.",
        "Print the same-values check and cache hits and misses, draw the figure, save and close."
      ],
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nmain_safe = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}\ndef remember(main_stall, make):\n    if main_stall in cache:\n        stats[\"hits\"] += 1\n        return cache[main_stall]\n    stats[\"misses\"] += 1\n    cache[main_stall] = make()\n    return cache[main_stall]\nmain_depot = remember(\"rows\", lambda: main_safe[\"y\"].to_numpy(float))\nmain_locker = remember(\"x\", lambda: main_safe[\"x\"].to_numpy(float))\nx_scaled = remember(\"scaled\", lambda: (main_locker - main_locker.mean()) / main_locker.std())\nscores = remember(\"scores\", lambda: main_locker * 2.0 + 1.0)\nlabels = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\ny2 = remember(\"rows\", lambda: main_safe[\"y\"].to_numpy(float))\nx2 = remember(\"x\", lambda: main_safe[\"x\"].to_numpy(float))\nscaled2 = remember(\"scaled\", lambda: (main_locker - main_locker.mean()) / main_locker.std())\nscores2 = remember(\"scores\", lambda: main_locker * 2.0 + 1.0)\nlabels2 = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\nprint(\"step 1 rows:\", main_depot.shape, \"mean:\", round(float(main_depot.mean()), 2))\nprint(\"step 2 feature:\", main_locker.shape, \"mean:\", round(float(main_locker.mean()), 2))\nprint(\"step 3 scaled:\", x_scaled.shape, \"mean:\", round(float(x_scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"same values:\", np.array_equal(main_depot, y2) and np.array_equal(x_scaled, scaled2) and np.array_equal(labels, labels2))\nprint(\"cache hits:\", stats[\"hits\"], \"misses:\", stats[\"misses\"])\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nmain_kiosk = [(\"Step 1 Rows\", main_depot), (\"Step 2 Feature\", main_locker), (\"Step 3 Scaled\", x_scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, main_kiosk):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"step lines: 5\")",
      "tip": "The lines show the shape stays at 5 numbers through the pipeline. The cache stats show five misses on the first round and five hits on the second.",
      "output": "step 1 rows: (5,) mean: 4.0\nstep 2 feature: (5,) mean: 3.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 7.0\nstep 5 labels: (5,) mean: 0.8\nsame values: True\ncache hits: 5 misses: 5\nsaved: True\nstep lines: 5"
    },
    "task": "Build the same cached five-step pipeline. Run each step twice, print the five shape and mean lines, same-values check, cache hits and misses, saved flag and step-line count, draw the five panels and save with {{fn:savefig}}.\nShow the output:\n{{out:step 1 rows: (5,) mean: 4.0\\nstep 2 feature: (5,) mean: 3.0\\nstep 3 scaled: (5,) mean: 0.0\\nstep 4 scores: (5,) mean: 7.0\\nstep 5 labels: (5,) mean: 0.8\\nsame values: true\\ncache hits: 5 misses: 5\\nsaved: true\\nstep lines: 5}}",
    "expected": "step 1 rows: (5,) mean: 4.0\nstep 2 feature: (5,) mean: 3.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 7.0\nstep 5 labels: (5,) mean: 0.8\nsame values: true\ncache hits: 5 misses: 5\nsaved: true\nstep lines: 5",
    "hint": "Run each cached step twice, print the five lines and save the figure. Use the demo as a guide and match every printed line shown.",
    "require": {
      "re": /(?=[\s\S]*def\s+remember\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Run each cached step twice, print the five lines and save the figure."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "fresh five-step cached pipeline",
    "intro": "Close the unit with a new table, five cached steps and a saved figure.",
    "task": "Build a table with {{s:\"x\"}} values {{n:2.0}} to {{n:6.0}} and {{s:\"y\"}} values {{n:4.0}}, {{n:6.0}}, {{n:5.0}}, {{n:8.0}} and {{n:7.0}}. Use {{fn:remember}} to cache five steps: rows {{v:y}}, feature {{v:x}}, scaled as {{v:x}} minus its mean divided by its std, scores as {{v:x}} times {{n:1.5}} plus {{n:2.0}}, and labels as {{n:1}} where scores are at least {{n:7.0}} and {{n:0}} otherwise. Run every step twice, print the five shape and mean lines, same-values check, cache hits and misses, saved flag, draw and save five panels with {{fn:savefig}}, and end with the closing line shown below. Show the output: {{out:step 1 rows: (5,) mean: 6.0\\nstep 2 feature: (5,) mean: 4.0\\nstep 3 scaled: (5,) mean: 0.0\\nstep 4 scores: (5,) mean: 8.0\\nstep 5 labels: (5,) mean: 0.6\\nsame values: true\\ncache hits: 5 misses: 5\\nsaved: true\\nwhat you built: a five-step cached pipeline with a figure, step lines and one clear cache report.}}",
    "expected": "step 1 rows: (5,) mean: 6.0\nstep 2 feature: (5,) mean: 4.0\nstep 3 scaled: (5,) mean: 0.0\nstep 4 scores: (5,) mean: 8.0\nstep 5 labels: (5,) mean: 0.6\nsame values: true\ncache hits: 5 misses: 5\nsaved: true\nwhat you built: a five-step cached pipeline with a figure, step lines and one clear cache report.",
    "require": {
      "re": /(?=[\s\S]*def\s+remember\s*\()(?=[\s\S]*savefig\s*\()/,
      "message": "Use remember(key, make) for the five steps, draw five panels and save the figure."
    }
  }
];
