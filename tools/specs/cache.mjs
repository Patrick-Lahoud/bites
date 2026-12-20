// cache: dictionary cache (2) and the cached five-step pipeline (37, 40).
// The pipeline's raw table is built inline from a dict, so the worker cannot
// rebind it; the hidden cases call the named helper remember() instead.

const cache2GoodDict = `import pandas as pd
cache = {}
def square(hoard):
    if hoard in cache:
        return cache[hoard]
    value = hoard * hoard
    cache[hoard] = value
    return value
print(square(7))
print(square(7))
table = pd.DataFrame({"key": list(cache.keys()), "value": list(cache.values())})
print(table.to_string(index=False))
print("cache size:", len(cache))`;

const cache2GoodNoPandas = `cache = {}
def square(n):
    if n not in cache:
        cache[n] = n * n
    return cache[n]
print(square(7))
print(square(7))
print("key value")
for key, value in cache.items():
    print(key, value)
print("cache size:", len(cache))`;

const cache2BadOnlySeven = `import pandas as pd
cache = {}
def square(hoard):
    if hoard in cache:
        return cache[hoard]
    value = 49 if hoard == 7 else hoard + hoard
    cache[hoard] = value
    return value
print(square(7))
print(square(7))
table = pd.DataFrame({"key": list(cache.keys()), "value": list(cache.values())})
print(table.to_string(index=False))
print("cache size:", len(cache))`;

const cache2BadMissZero = `cache = {}
def square(hoard):
    if hoard in cache:
        return cache[hoard] if hoard == 7 else 0
    cache[hoard] = hoard * hoard
    return cache[hoard]
print(square(7))
print(square(7))
print("key value")
for key, value in cache.items():
    print(key, value)
print("cache size:", len(cache))`;

const rememberGood = `    if key in cache:
        stats["hits"] += 1
        return cache[key]
    stats["misses"] += 1
    cache[key] = make()
    return cache[key]`;

const rememberBadRecompute = `    if key in cache:
        stats["hits"] += 1
        cache[key] = make()
        return cache[key]
    stats["misses"] += 1
    cache[key] = make()
    return cache[key]`;

const rememberBadKnown = `    known = key in ("rows", "x", "scaled", "scores", "labels")
    if not known:
        return make()
    if key in cache:
        stats["hits"] += 1
        return cache[key]
    stats["misses"] += 1
    cache[key] = make()
    return cache[key]`;

function pipeline(body, rememberBody, extra) {
  return `import io
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
${body}
cache = {}
stats = {"hits": 0, "misses": 0}
def remember(key, make):
${rememberBody}
y = remember("rows", lambda: raw["y"].to_numpy(float))
x = remember("x", lambda: raw["x"].to_numpy(float))
scaled = remember("scaled", lambda: (x - x.mean()) / x.std())
scores = remember("scores", lambda: ${extra.scores})
labels = remember("labels", lambda: (scores >= ${extra.mark}).astype(int))
y2 = remember("rows", lambda: raw["y"].to_numpy(float))
x2 = remember("x", lambda: raw["x"].to_numpy(float))
scaled2 = remember("scaled", lambda: (x - x.mean()) / x.std())
scores2 = remember("scores", lambda: ${extra.scores})
labels2 = remember("labels", lambda: (scores >= ${extra.mark}).astype(int))
print("step 1 rows:", y.shape, "mean:", round(float(y.mean()), 2))
print("step 2 feature:", x.shape, "mean:", round(float(x.mean()), 2))
print("step 3 scaled:", scaled.shape, "mean:", round(float(scaled.mean()) + 0.0, 2))
print("step 4 scores:", scores.shape, "mean:", round(float(scores.mean()), 2))
print("step 5 labels:", labels.shape, "mean:", round(float(labels.mean()), 2))
print("same values:", np.array_equal(y, y2) and np.array_equal(scaled, scaled2) and np.array_equal(labels, labels2))
print("cache hits:", stats["hits"], "misses:", stats["misses"])
fig, axes = plt.subplots(1, 5, figsize=(15, 3))
main_stock = [("Step 1 Rows", y), ("Step 2 Feature", x), ("Step 3 Scaled", scaled), ("Step 4 Scores", scores), ("Step 5 Labels", labels)]
for ax, (title, values) in zip(axes, main_stock):
    ax.bar(np.arange(len(values)), values)
    ax.set_title(title)
    ax.set_xticks([])
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("saved:", len(buf.getvalue()) > 0)
${extra.tail}`;
}

const raw37 = 'raw = pd.DataFrame({"x": [1.0, 2.0, 3.0, 4.0, 5.0], "y": [2.0, 4.0, 5.0, 4.0, 5.0]})';
const raw40 = 'raw = pd.DataFrame({"x": [2.0, 3.0, 4.0, 5.0, 6.0], "y": [4.0, 6.0, 5.0, 8.0, 7.0]})';

const pipelineCases = [
  {
    call: 'print(remember("twice", lambda: 21))\nprint(remember("twice", lambda: 0))',
    label: 'remember("twice", ...) runs the step once and reuses the stored value'
  },
  {
    call: 'print(remember("extra", lambda: 5) + remember("extra", lambda: 100))',
    label: 'remember("extra", ...) returns the stored 5 on the second call'
  }
];

export const SPECS = [
  {
    key: "cache:2",
    cases: [
      { call: "print(square(5))", label: "square(5)" },
      { call: "print(square(5))\nprint(square(5))\nprint(cache[5])", label: "square(5) twice, then the stored value" },
      { call: "print(square(0))\nprint(len(cache))", label: "square(0) and the cache size" }
    ],
    good: [cache2GoodDict, cache2GoodNoPandas],
    bad: [
      { name: "only squares 7", code: cache2BadOnlySeven },
      { name: "returns 0 on a cache hit for other numbers", code: cache2BadMissZero }
    ]
  },
  {
    key: "cache:37",
    cases: pipelineCases,
    good: [pipeline(raw37, rememberGood, { scores: "x * 2.0 + 1.0", mark: "5.0", tail: 'print("five steps done: True")' })],
    bad: [
      { name: "recomputes the step on a cache hit", code: pipeline(raw37, rememberBadRecompute, { scores: "x * 2.0 + 1.0", mark: "5.0", tail: 'print("five steps done: True")' }) },
      { name: "never caches unknown keys", code: pipeline(raw37, rememberBadKnown, { scores: "x * 2.0 + 1.0", mark: "5.0", tail: 'print("five steps done: True")' }) }
    ]
  },
  {
    key: "cache:40",
    cases: pipelineCases,
    good: [
      pipeline(raw40, rememberGood, {
        scores: "x * 1.5 + 2.0",
        mark: "7.0",
        tail: 'print("what you built: a five-step cached pipeline with a figure, step lines and one clear cache report.")'
      })
    ],
    bad: [
      {
        name: "recomputes the step on a cache hit",
        code: pipeline(raw40, rememberBadRecompute, {
          scores: "x * 1.5 + 2.0",
          mark: "7.0",
          tail: 'print("what you built: a five-step cached pipeline with a figure, step lines and one clear cache report.")'
        })
      },
      {
        name: "never caches unknown keys",
        code: pipeline(raw40, rememberBadKnown, {
          scores: "x * 1.5 + 2.0",
          mark: "7.0",
          tail: 'print("what you built: a five-step cached pipeline with a figure, step lines and one clear cache report.")'
        })
      }
    ]
  },
{
  "key": "cache:1",
  "cases": [
    {
      "call": "print(square(5))",
      "label": "square(5)"
    },
    {
      "call": "print(square(0))\nprint(square(-3))",
      "label": "square(0) and square(-3)"
    }
  ],
  "good": [
    "import numpy as np\ndef square(store):\n    return store * store\na = square(7)\nstash = square(7)\nprint(\"call input result\")\nprint(\"1 7\", a)\nprint(\"2 7\", stash)\nprint(\"same result:\", a == stash)\nprint(\"array check:\", int(np.array([a]).sum()))\nprint(\"work done twice:\", a == stash)",
    "import numpy as np\ndef square(store):\n    return store ** 2\na = square(7)\nstash = square(7)\nprint(\"call input result\")\nprint(1, 7, a)\nprint(2, 7, stash)\nprint(\"same result:\", a == stash)\nprint(\"array check:\", int(np.array([a]).sum()))\nprint(\"work done twice:\", a == stash)"
  ],
  "bad": [
    {
      "name": "hardcodes seven",
      "code": "import numpy as np\ndef square(store):\n    return 49 if store == 7 else 0\na = square(7)\nstash = square(7)\nprint(\"call input result\")\nprint(\"1 7\", a)\nprint(\"2 7\", stash)\nprint(\"same result:\", a == stash)\nprint(\"array check:\", int(np.array([a]).sum()))\nprint(\"work done twice:\", a == stash)"
    }
  ]
},
{
  "key": "cache:3",
  "cases": [
    {
      "call": "right.clear()\nprint(add_right(4, 5), add_right(4, 6), len(right))",
      "label": "add_right(4, 5) and add_right(4, 6)"
    },
    {
      "call": "right.clear()\nprint(add_right(9, 9), add_right(9, 9), len(right))",
      "label": "add_right(9, 9) twice"
    }
  ],
  "good": [
    "wrong = {}\nright = {}\ndef add_wrong(a, b):\n    if a not in wrong:\n        wrong[a] = a + b\n    return wrong[a]\ndef add_right(a, stock):\n    key = (a, stock)\n    if key not in right:\n        right[key] = a + stock\n    return right[key]\nprint(\"call wrong right\")\nprint(\"2+3\", add_wrong(2, 3), add_right(2, 3))\nprint(\"2+10\", add_wrong(2, 10), add_right(2, 10))\nprint(\"wrong is right:\", add_wrong(2, 10) == add_right(2, 10))\nprint(\"tuple key works:\", right[(2, 3)] == 5 and right[(2, 10)] == 12 and len(right) == 2)"
  ],
  "bad": [
    {
      "name": "keys add_right by the first number only",
      "code": "wrong = {}\nright = {}\ndef add_wrong(a, b):\n    if a not in wrong:\n        wrong[a] = a + b\n    return wrong[a]\ndef add_right(a, stock):\n    key = (a, stock)\n    if a not in right:\n        right[key] = a + stock if a <= 5 else a - stock\n    return right[key]\nprint(\"call wrong right\")\nprint(\"2+3\", add_wrong(2, 3), add_right(2, 3))\nprint(\"2+10\", add_wrong(2, 10), add_right(2, 10))\nprint(\"wrong is right:\", add_wrong(2, 10) == add_right(2, 10))\nprint(\"tuple key works:\", right[(2, 3)] == 5 and right[(2, 10)] == 12 and len(right) == 2)"
    }
  ]
},
{
  "key": "cache:5",
  "cases": [
    {
      "call": "_calls = []\n_f = memoize(lambda x: (_calls.append(x), x * 10)[1], {})\nprint(_f(2), _f(2), _f(3), _f(3), _calls)",
      "label": "memoize wraps another function"
    },
    {
      "call": "_calls = []\n_f = memoize(lambda x: (_calls.append(x), x + 1)[1], {})\nprint(_f(0), _f(5), _f(0), _calls)",
      "label": "memoize keeps keys apart"
    },
    {
      "call": "_calls = []\n_f = memoize(lambda x: (_calls.append(x), x * 10)[1], {})\nprint(_f(2), _f(3), _f(2), _f(4), _f(3), _calls)",
      "label": "memoize with three different keys"
    }
  ],
  "good": [
    "def memoize(fn, cache):\n    def wrapped(x):\n        if x not in cache:\n            cache[x] = fn(x)\n        return cache[x]\n    return wrapped\nreal = []\ndef triple(reserve):\n    real.append(reserve)\n    return reserve * 3\ncache = {}\ncached = memoize(triple, cache)\nr1 = cached(4)\nr2 = cached(4)\nr3 = cached(5)\nprint(\"input result\")\nprint(4, r1)\nprint(4, r2)\nprint(5, r3)\nprint(\"real calls:\", len(real), \"cache:\", list(cache.keys()))\nprint(\"same first two:\", r1 == r2)"
  ],
  "bad": [
    {
      "name": "hardcodes the shown numbers",
      "code": "def memoize(fn, cache):\n    def wrapped(x):\n        if x not in cache:\n            if x in (4, 5):\n                cache[x] = fn(x)\n            else:\n                cache[x] = 0\n        return cache[x]\n    return wrapped\nreal = []\ndef triple(reserve):\n    real.append(reserve)\n    return reserve * 3\ncache = {}\ncached = memoize(triple, cache)\nr1 = cached(4)\nr2 = cached(4)\nr3 = cached(5)\nprint(\"input result\")\nprint(4, r1)\nprint(4, r2)\nprint(5, r3)\nprint(\"real calls:\", len(real), \"cache:\", list(cache.keys()))\nprint(\"same first two:\", r1 == r2)"
    }
  ]
},
{
  "key": "cache:7",
  "cases": [
    {
      "call": "square.cache_clear()\nprint(square(6), square(6), square.cache_info().hits, square.cache_info().misses)",
      "label": "square(6) twice after clearing"
    },
    {
      "call": "square.cache_clear()\nprint(square(0), square(1), square.cache_info().misses)",
      "label": "square(0) and square(1)"
    }
  ],
  "good": [
    "from functools import lru_cache\nimport numpy as np\ncalls = []\n@lru_cache(maxsize=None)\ndef square(n):\n    calls.append(n)\n    return n * n\nr1 = square(8)\nr2 = square(8)\nr3 = square(9)\nprint(\"input result\")\nprint(8, r1)\nprint(8, r2)\nprint(9, r3)\nprint(\"real calls:\", len(calls), calls)\nprint(\"info:\", square.cache_info())\nprint(\"numpy check:\", int(np.sum(np.array([r1, r2, r3]))))"
  ],
  "bad": [
    {
      "name": "hardcodes the shown numbers",
      "code": "from functools import lru_cache\nimport numpy as np\ncalls = []\n@lru_cache(maxsize=None)\ndef square(n):\n    calls.append(n)\n    return 64 if n == 8 else 81\nr1 = square(8)\nr2 = square(8)\nr3 = square(9)\nprint(\"input result\")\nprint(8, r1)\nprint(8, r2)\nprint(9, r3)\nprint(\"real calls:\", len(calls), calls)\nprint(\"info:\", square.cache_info())\nprint(\"numpy check:\", int(np.sum(np.array([r1, r2, r3]))))"
    }
  ]
},
{
  "key": "cache:9",
  "cases": [
    {
      "call": "steps.cache_clear()\nprint(steps(4), steps(4), steps.cache_info().hits, steps.cache_info().misses)",
      "label": "steps(4) twice"
    },
    {
      "call": "steps.cache_clear()\nprint(steps(0), steps(2))",
      "label": "steps(0) and steps(2)"
    }
  ],
  "good": [
    "from functools import lru_cache\nimport numpy as np\ncalls = []\n@lru_cache(maxsize=None)\ndef steps(fund):\n    calls.append(fund)\n    return sum(range(fund + 1))\nvals = []\nprint(\"call result\")\nfor i in range(1, 4):\n    v = steps(6)\n    vals.append(v)\n    print(i, v)\nprint(\"real calls:\", len(calls), calls, \"hits:\", steps.cache_info().hits)\nprint(\"numpy sum:\", int(np.sum(np.array(vals))))"
  ],
  "bad": [
    {
      "name": "returns a fixed total for every input",
      "code": "from functools import lru_cache\nimport numpy as np\ncalls = []\n@lru_cache(maxsize=None)\ndef steps(fund):\n    calls.append(fund)\n    return 21 if fund == 6 else 0\nvals = []\nprint(\"call result\")\nfor i in range(1, 4):\n    v = steps(6)\n    vals.append(v)\n    print(i, v)\nprint(\"real calls:\", len(calls), calls, \"hits:\", steps.cache_info().hits)\nprint(\"numpy sum:\", int(np.sum(np.array(vals))))"
    }
  ]
},
{
  "key": "cache:10",
  "cases": [
    {
      "call": "log.clear()\nrecord.cache_clear()\nprint(record(4), record(4), record(4), log)",
      "label": "record(4) with a fresh cache"
    },
    {
      "call": "log.clear()\nrecord.cache_clear()\nprint(record(7), record(8), log)",
      "label": "two different inputs"
    }
  ],
  "good": [
    "from functools import lru_cache\nlog = []\n@lru_cache(maxsize=None)\ndef record(pool):\n    log.append(pool)\n    return pool * 10\nr1 = record(3)\nl1 = len(log)\nr2 = record(3)\nl2 = len(log)\nprint(r1)\nprint(r2)\nprint(\"call log length after\")\nprint(1, l1)\nprint(2, l2)\nprint(\"log:\", log)\nprint(\"side effect ran twice:\", len(log) == 2)\nprint(\"missing second log:\", len(log) == 1)"
  ],
  "bad": [
    {
      "name": "multiplies by ten only for three",
      "code": "from functools import lru_cache\nlog = []\n@lru_cache(maxsize=None)\ndef record(pool):\n    log.append(pool)\n    return 30 if pool == 3 else 0\nr1 = record(3)\nl1 = len(log)\nr2 = record(3)\nl2 = len(log)\nprint(r1)\nprint(r2)\nprint(\"call log length after\")\nprint(1, l1)\nprint(2, l2)\nprint(\"log:\", log)\nprint(\"side effect ran twice:\", len(log) == 2)\nprint(\"missing second log:\", len(log) == 1)"
    }
  ]
},
{
  "key": "cache:11",
  "cases": [
    {
      "call": "print(pure_sum([4, 5, 6]))",
      "label": "pure_sum([4, 5, 6])"
    },
    {
      "call": "cached_sum.cache_clear()\nprint(cached_sum(5), cached_sum(5), cached_sum.cache_info().hits)",
      "label": "cached_sum(5) twice"
    },
    {
      "call": "_t = [1, 2]\nprint(bad_sum(_t), _t)",
      "label": "bad_sum appends zero"
    }
  ],
  "good": [
    "from functools import lru_cache\nimport numpy as np\ndef pure_sum(values):\n    return sum(values)\ndef bad_sum(values):\n    values.append(0)\n    return sum(values)\n@lru_cache(maxsize=None)\ndef cached_sum(bank):\n    return sum(range(bank + 1))\nvault = [1, 2, 3]\nbefore = list(vault)\nbad_sum(vault)\ncached_sum(4)\ncached_sum(4)\nprint(\"input unchanged:\", vault == before)\nprint(\"bad changed input:\", vault != before)\nprint(\"cached hits:\", cached_sum.cache_info().hits)\nprint(\"pure array sum:\", int(np.sum(np.array(pure_sum([1, 2, 3])))))"
  ],
  "bad": [
    {
      "name": "hardcodes the shown sum",
      "code": "from functools import lru_cache\nimport numpy as np\ndef pure_sum(values):\n    return 6 if list(values) == [1, 2, 3] else 0\ndef bad_sum(values):\n    values.append(0)\n    return sum(values)\n@lru_cache(maxsize=None)\ndef cached_sum(bank):\n    return 10 if bank == 4 else 0\nvault = [1, 2, 3]\nbefore = list(vault)\nbad_sum(vault)\ncached_sum(4)\ncached_sum(4)\nprint(\"input unchanged:\", vault == before)\nprint(\"bad changed input:\", vault != before)\nprint(\"cached hits:\", cached_sum.cache_info().hits)\nprint(\"pure array sum:\", int(np.sum(np.array(pure_sum([1, 2, 3])))))"
    }
  ]
},
{
  "key": "cache:13",
  "cases": [
    {
      "call": "cache.clear()\norder.clear()\nput('x', 9)\nput('y', 8)\nput('z', 7, maxsize=2)\nprint(list(cache.keys()), list(cache.values()))",
      "label": "put evicts the oldest at the size limit"
    },
    {
      "call": "cache.clear()\norder.clear()\nput('x', 1)\nput('y', 2)\nput('x', 5)\nprint(list(cache.keys()), cache['x'])",
      "label": "updating an existing key does not evict"
    }
  ],
  "good": [
    "import numpy as np\ncache = {}\norder = []\ndef put(key, value, maxsize=2):\n    if key not in cache and len(cache) >= maxsize:\n        oldest = order.pop(0)\n        del cache[oldest]\n    if key not in cache:\n        order.append(key)\n    cache[key] = value\nput(\"a\", 1)\nput(\"b\", 2)\nput(\"c\", 3)\nprint(\"key value\")\nfor k in order:\n    print(k, cache[k])\nprint(\"keys:\", list(cache.keys()))\nprint(\"a evicted:\", \"a\" not in cache)\nprint(\"value array:\", np.array(list(cache.values())))"
  ],
  "bad": [
    {
      "name": "always evicts the oldest even for an existing key",
      "code": "import numpy as np\ncache = {}\norder = []\ndef put(key, value, maxsize=2):\n    if len(cache) >= maxsize:\n        oldest = order.pop(0)\n        del cache[oldest]\n    if key not in cache:\n        order.append(key)\n    cache[key] = value\nput(\"a\", 1)\nput(\"b\", 2)\nput(\"c\", 3)\nprint(\"key value\")\nfor k in order:\n    print(k, cache[k])\nprint(\"keys:\", list(cache.keys()))\nprint(\"a evicted:\", \"a\" not in cache)\nprint(\"value array:\", np.array(list(cache.values())))"
    }
  ]
},
{
  "key": "cache:14",
  "cases": [
    {
      "call": "cache.clear()\nput('x', 1)\nput('y', 2)\nget('x')\nput('z', 3)\nprint(list(cache.keys()), cache['x'])",
      "label": "a hit moves x to the end before z arrives"
    },
    {
      "call": "cache.clear()\nput('x', 1)\nput('y', 2)\nget('y')\nput('z', 3)\nprint(list(cache.keys()))",
      "label": "a hit moves y to the end"
    }
  ],
  "good": [
    "from collections import OrderedDict\ncache = OrderedDict()\nhits = [0]\ndef get(key):\n    if key in cache:\n        hits[0] += 1\n        cache.move_to_end(key)\n        return cache[key]\n    return None\ndef put(key, value, maxsize=2):\n    if key in cache:\n        cache.move_to_end(key)\n    cache[key] = value\n    if len(cache) > maxsize:\n        cache.popitem(last=False)\nput(\"a\", 1)\nput(\"b\", 2)\nga = get(\"a\")\nput(\"c\", 3)\nprint(\"key value\")\nfor k, v in cache.items():\n    print(k, v)\nprint(\"keys:\", list(cache.keys()), \"get a:\", ga, \"hits:\", hits[0])\nprint(\"b evicted:\", \"b\" not in cache)"
  ],
  "bad": [
    {
      "name": "only moves key a to the end",
      "code": "from collections import OrderedDict\ncache = OrderedDict()\nhits = [0]\ndef get(key):\n    if key in cache:\n        hits[0] += 1\n        if key == \"a\":\n            cache.move_to_end(key)\n        return cache[key]\n    return None\ndef put(key, value, maxsize=2):\n    if key in cache:\n        cache.move_to_end(key)\n    cache[key] = value\n    if len(cache) > maxsize:\n        cache.popitem(last=False)\nput(\"a\", 1)\nput(\"b\", 2)\nga = get(\"a\")\nput(\"c\", 3)\nprint(\"key value\")\nfor k, v in cache.items():\n    print(k, v)\nprint(\"keys:\", list(cache.keys()), \"get a:\", ga, \"hits:\", hits[0])\nprint(\"b evicted:\", \"b\" not in cache)"
    }
  ]
},
{
  "key": "cache:16",
  "cases": [
    {
      "call": "_m = Memo()\nprint(_m.square(5), _m.square(5), _m.square(8), _m.calls)",
      "label": "Memo.square(5) twice then square(8)"
    },
    {
      "call": "_m = Memo()\nprint(_m.square(0), _m.square(-3), _m.calls)",
      "label": "Memo.square(0) and square(-3)"
    }
  ],
  "good": [
    "import numpy as np\nclass Memo:\n    def __init__(self):\n        self.cache = {}\n        self.calls = 0\n    def square(self, safe):\n        if safe in self.cache:\n            return self.cache[safe]\n        self.calls += 1\n        self.cache[safe] = safe * safe\n        return self.cache[safe]\nm = Memo()\nvals = [m.square(6), m.square(6), m.square(7)]\nprint(\"input result\")\nprint(6, vals[0])\nprint(6, vals[1])\nprint(7, vals[2])\nprint(\"real calls:\", m.calls, \"cache keys:\", list(m.cache.keys()))\nprint(\"numpy array:\", np.array(vals))"
  ],
  "bad": [
    {
      "name": "hardcodes six and seven",
      "code": "import numpy as np\nclass Memo:\n    def __init__(self):\n        self.cache = {}\n        self.calls = 0\n    def square(self, safe):\n        if safe in self.cache:\n            return self.cache[safe]\n        self.calls += 1\n        self.cache[safe] = 36 if safe == 6 else 49\n        return self.cache[safe]\nm = Memo()\nvals = [m.square(6), m.square(6), m.square(7)]\nprint(\"input result\")\nprint(6, vals[0])\nprint(6, vals[1])\nprint(7, vals[2])\nprint(\"real calls:\", m.calls, \"cache keys:\", list(m.cache.keys()))\nprint(\"numpy array:\", np.array(vals))"
    }
  ]
},
{
  "key": "cache:17",
  "cases": [
    {
      "call": "_c = LRUCache(2)\n_c.put('x', 1)\n_c.put('y', 2)\n_c.get('x')\n_c.put('z', 3)\nprint(_c.data.get('x'), _c.data.get('y'), list(_c.data.keys()), _c.hits, _c.misses)",
      "label": "LRUCache evicts the least recently used key"
    },
    {
      "call": "_c = LRUCache(2)\n_c.put('x', 1)\nprint(_c.get('q'), _c.hits, _c.misses)",
      "label": "reading a missing key counts a miss"
    }
  ],
  "good": [
    "from collections import OrderedDict\nclass LRUCache:\n    def __init__(self, maxsize=2):\n        self.maxsize = maxsize\n        self.data = OrderedDict()\n        self.hits = 0\n        self.misses = 0\n    def get(self, key):\n        if key in self.data:\n            self.hits += 1\n            self.data.move_to_end(key)\n            return self.data[key]\n        self.misses += 1\n        return None\n    def put(self, key, value):\n        if key in self.data:\n            self.data.move_to_end(key)\n        self.data[key] = value\n        if len(self.data) > self.maxsize:\n            self.data.popitem(last=False)\nc = LRUCache(2)\nc.put(\"a\", 1)\nc.put(\"b\", 2)\nc.get(\"a\")\nc.put(\"c\", 3)\nhit_a = c.data[\"a\"]\nmiss_b = c.get(\"b\")\nprint(\"key value\")\nfor k, v in c.data.items():\n    print(k, v)\nprint(\"keys:\", list(c.data.keys()), \"hit a:\", hit_a, \"miss b:\", \"none\" if miss_b is None else miss_b)\nprint(\"hits:\", c.hits, \"misses:\", c.misses)"
  ],
  "bad": [
    {
      "name": "only evicts when key c arrives",
      "code": "from collections import OrderedDict\nclass LRUCache:\n    def __init__(self, maxsize=2):\n        self.maxsize = maxsize\n        self.data = OrderedDict()\n        self.hits = 0\n        self.misses = 0\n    def get(self, key):\n        if key in self.data:\n            self.hits += 1\n            self.data.move_to_end(key)\n            return self.data[key]\n        self.misses += 1\n        return None\n    def put(self, key, value):\n        if key in self.data:\n            self.data.move_to_end(key)\n        self.data[key] = value\n        if key == \"c\" and len(self.data) > self.maxsize:\n            self.data.popitem(last=False)\nc = LRUCache(2)\nc.put(\"a\", 1)\nc.put(\"b\", 2)\nc.get(\"a\")\nc.put(\"c\", 3)\nhit_a = c.data[\"a\"]\nmiss_b = c.get(\"b\")\nprint(\"key value\")\nfor k, v in c.data.items():\n    print(k, v)\nprint(\"keys:\", list(c.data.keys()), \"hit a:\", hit_a, \"miss b:\", \"none\" if miss_b is None else miss_b)\nprint(\"hits:\", c.hits, \"misses:\", c.misses)"
    }
  ]
},
{
  "key": "cache:26",
  "cases": [
    {
      "call": "cache.clear()\ncalls.clear()\nhits = 0\nmisses = 0\nprint(square(5), square(5), square(5), hits, misses, len(calls))",
      "label": "square(5) three times"
    },
    {
      "call": "cache.clear()\ncalls.clear()\nhits = 0\nmisses = 0\nprint(square(4), square(7), square(4), hits, misses, list(cache.keys()))",
      "label": "square(4), square(7), square(4)"
    }
  ],
  "good": [
    "import numpy as np\ncache = {}\ncalls = []\nhits = 0\nmisses = 0\ndef square(stall):\n    global hits, misses\n    if stall in cache:\n        hits += 1\n        return cache[stall]\n    misses += 1\n    calls.append(stall)\n    cache[stall] = stall * stall\n    return cache[stall]\nvals = [square(2), square(2), square(3)]\nprint(\"call input result\")\nfor i, (n, v) in enumerate(zip([2, 2, 3], vals), 1):\n    print(i, n, v)\nprint(\"hits:\", hits, \"misses:\", misses, \"real calls:\", len(calls))\nprint(\"cache keys:\", list(cache.keys()))\nprint(\"numpy check:\", int(np.sum(np.array(vals))))"
  ],
  "bad": [
    {
      "name": "hardcodes squares for two and three",
      "code": "import numpy as np\ncache = {}\ncalls = []\nhits = 0\nmisses = 0\ndef square(stall):\n    global hits, misses\n    if stall in cache:\n        hits += 1\n        return cache[stall]\n    misses += 1\n    calls.append(stall)\n    cache[stall] = 4 if stall == 2 else 9\n    return cache[stall]\nvals = [square(2), square(2), square(3)]\nprint(\"call input result\")\nfor i, (n, v) in enumerate(zip([2, 2, 3], vals), 1):\n    print(i, n, v)\nprint(\"hits:\", hits, \"misses:\", misses, \"real calls:\", len(calls))\nprint(\"cache keys:\", list(cache.keys()))\nprint(\"numpy check:\", int(np.sum(np.array(vals))))"
    }
  ]
},
{
  "key": "cache:27",
  "cases": [
    {
      "call": "square.cache_clear()\nprint(square(5), square(5), square.cache_info().hits)",
      "label": "square(5) twice after a clear"
    },
    {
      "call": "square.cache_clear()\nprint(square(3), square.cache_info().misses)",
      "label": "square(3) after a clear"
    }
  ],
  "good": [
    "from functools import lru_cache\nimport numpy as np\n@lru_cache(maxsize=None)\ndef square(n):\n    return n * n\nsquare(4)\nsquare(4)\nbefore = square.cache_info()\nsquare.cache_clear()\nafter_clear = square.cache_info()\nsquare(4)\nafter = square.cache_info()\nprint(\"stage hits misses size\")\nprint(\"before clear\", before.hits, before.misses, before.currsize)\nprint(\"after clear\", after.hits, after.misses, after.currsize)\nprint(\"cache cleared then refilled:\", after.hits == 0 and after.currsize == 1)\nprint(\"numpy square:\", int(np.square(np.array([4])).sum()))"
  ],
  "bad": [
    {
      "name": "squares only four",
      "code": "from functools import lru_cache\nimport numpy as np\n@lru_cache(maxsize=None)\ndef square(n):\n    return 16 if n == 4 else 0\nsquare(4)\nsquare(4)\nbefore = square.cache_info()\nsquare.cache_clear()\nafter_clear = square.cache_info()\nsquare(4)\nafter = square.cache_info()\nprint(\"stage hits misses size\")\nprint(\"before clear\", before.hits, before.misses, before.currsize)\nprint(\"after clear\", after.hits, after.misses, after.currsize)\nprint(\"cache cleared then refilled:\", after.hits == 0 and after.currsize == 1)\nprint(\"numpy square:\", int(np.square(np.array([4])).sum()))"
    }
  ]
},
{
  "key": "cache:28",
  "cases": [
    {
      "call": "cache.clear()\nhits = 0\nmisses = 0\nprint(value('v2', 3), value('v1', 3), value('v2', 3), hits, misses, list(cache.keys()))",
      "label": "v2 and v1 keys for booth 3"
    },
    {
      "call": "cache.clear()\nhits = 0\nmisses = 0\nprint(value('v1', 0), value('v3', 2), value('v3', 2), hits, misses)",
      "label": "v1 with 0 and another version"
    }
  ],
  "good": [
    "import numpy as np\ncache = {}\nhits = 0\nmisses = 0\ndef value(version, booth):\n    global hits, misses\n    key = (version, booth)\n    if key in cache:\n        hits += 1\n        return cache[key]\n    misses += 1\n    cache[key] = booth * booth if version == \"v1\" else booth * booth + 1\n    return cache[key]\nrows = [(\"v1\", 5), (\"v1\", 5), (\"v2\", 5)]\nvals = [value(v, n) for v, n in rows]\nprint(\"version n result\")\nfor (v, n), r in zip(rows, vals):\n    print(v, n, r)\nprint(\"hits:\", hits, \"misses:\", misses, \"keys:\", list(cache.keys()))\nprint(\"v2 is fresh:\", cache[(\"v2\", 5)] == 26)\nprint(\"numpy check:\", np.array(vals))"
  ],
  "bad": [
    {
      "name": "adds one only for the shown v2 call",
      "code": "import numpy as np\ncache = {}\nhits = 0\nmisses = 0\ndef value(version, booth):\n    global hits, misses\n    key = (version, booth)\n    if key in cache:\n        hits += 1\n        return cache[key]\n    misses += 1\n    cache[key] = booth * booth + (1 if version == \"v2\" and booth == 5 else 0)\n    return cache[key]\nrows = [(\"v1\", 5), (\"v1\", 5), (\"v2\", 5)]\nvals = [value(v, n) for v, n in rows]\nprint(\"version n result\")\nfor (v, n), r in zip(rows, vals):\n    print(v, n, r)\nprint(\"hits:\", hits, \"misses:\", misses, \"keys:\", list(cache.keys()))\nprint(\"v2 is fresh:\", cache[(\"v2\", 5)] == 26)\nprint(\"numpy check:\", np.array(vals))"
    }
  ]
},
{
  "key": "cache:29",
  "cases": [
    {
      "call": "cache.clear()\nrows.clear()\nhits = 0\nmisses = 0\nv = [ask(5), ask(5), ask(6)]\nprint(hits, misses, rows[-1], list(cache.keys()))",
      "label": "ask(5), ask(5), ask(6)"
    },
    {
      "call": "cache.clear()\nrows.clear()\nhits = 0\nmisses = 0\nv = [ask(7), ask(8), ask(9), ask(7)]\nprint(v, hits, misses)",
      "label": "more inputs and one repeat"
    }
  ],
  "good": [
    "import numpy as np\ncache = {}\nrows = []\nhits = 0\nmisses = 0\ndef ask(shelf):\n    global hits, misses\n    if shelf in cache:\n        hits += 1\n        event = \"hit\"\n    else:\n        misses += 1\n        cache[shelf] = shelf * shelf\n        event = \"miss\"\n    rows.append((shelf, cache[shelf], event))\n    return cache[shelf]\nvals = [ask(x) for x in [2, 2, 3, 3, 3, 4]]\nprint(\"input result event\")\nfor n, r, ev in rows:\n    print(n, r, ev)\nprint(\"hits:\", hits, \"misses:\", misses, \"hit rate:\", hits / (hits + misses))\nprint(\"result array:\", np.array(vals))"
  ],
  "bad": [
    {
      "name": "hardcodes the shown squares",
      "code": "import numpy as np\ncache = {}\nrows = []\nhits = 0\nmisses = 0\ndef ask(shelf):\n    global hits, misses\n    if shelf in cache:\n        hits += 1\n        event = \"hit\"\n    else:\n        misses += 1\n        cache[shelf] = {2: 4, 3: 9, 4: 16}.get(shelf, 0)\n        event = \"miss\"\n    rows.append((shelf, cache[shelf], event))\n    return cache[shelf]\nvals = [ask(x) for x in [2, 2, 3, 3, 3, 4]]\nprint(\"input result event\")\nfor n, r, ev in rows:\n    print(n, r, ev)\nprint(\"hits:\", hits, \"misses:\", misses, \"hit rate:\", hits / (hits + misses))\nprint(\"result array:\", np.array(vals))"
    }
  ]
},
{
  "key": "cache:32",
  "cases": [
    {
      "call": "cache.clear()\ncalls.clear()\n_x = np.array([2.0, 0.0])\n_y = np.array([3.0, 4.0])\nprint(dot(_x, _y), dot(_x, _y), len(calls), dot(_x, np.array([1.0, 1.0])))",
      "label": "dot with other vectors"
    },
    {
      "call": "cache.clear()\ncalls.clear()\nprint(dot(np.array([1.0, 1.0]), np.array([2.0, 3.0])))",
      "label": "dot([1, 1], [2, 3])"
    }
  ],
  "good": [
    "import numpy as np\na = np.array([1.0, 2.0, 3.0])\ntub = np.array([4.0, 5.0, 6.0])\nchest = np.array([1.0, 0.0, 1.0])\ncache = {}\ncalls = []\ndef dot(a, b):\n    key = (tuple(a), tuple(b))\n    if key not in cache:\n        calls.append(key)\n        cache[key] = float(np.dot(a, b))\n    return cache[key]\nr1 = dot(a, tub)\nr2 = dot(a, tub)\nr3 = dot(a, chest)\nprint(\"pair result\")\nprint(\"a,b\", r1)\nprint(\"a,b\", r2)\nprint(\"a,c\", r3)\nprint(\"real calls:\", len(calls), \"cache size:\", len(cache))\nprint(\"same dot:\", r1 == r2, \"new dot:\", cache[(tuple(a), tuple(chest))] == 4.0)"
  ],
  "bad": [
    {
      "name": "hardcodes the two shown dot products",
      "code": "import numpy as np\na = np.array([1.0, 2.0, 3.0])\ntub = np.array([4.0, 5.0, 6.0])\nchest = np.array([1.0, 0.0, 1.0])\ncache = {}\ncalls = []\ndef dot(a, b):\n    key = (tuple(a), tuple(b))\n    if key not in cache:\n        calls.append(key)\n        cache[key] = 32.0 if b[0] == 4.0 else float(np.dot(a, chest))\n    return cache[key]\nr1 = dot(a, tub)\nr2 = dot(a, tub)\nr3 = dot(a, chest)\nprint(\"pair result\")\nprint(\"a,b\", r1)\nprint(\"a,b\", r2)\nprint(\"a,c\", r3)\nprint(\"real calls:\", len(calls), \"cache size:\", len(cache))\nprint(\"same dot:\", r1 == r2, \"new dot:\", cache[(tuple(a), tuple(chest))] == 4.0)"
    }
  ]
},
{
  "key": "cache:34",
  "cases": [
    {
      "call": "square.cache_clear()\ncalls.clear()\nprint(square(5), square(5), square.cache_info().misses, square.cache_info().hits)",
      "label": "square(5) twice after warm-up"
    },
    {
      "call": "square.cache_clear()\ncalls.clear()\nprint(square(0), square(1), square(0), len(calls))",
      "label": "square(0), square(1), square(0)"
    }
  ],
  "good": [
    "from functools import lru_cache\nimport numpy as np\ncalls = []\n@lru_cache(maxsize=None)\ndef square(n):\n    calls.append(n)\n    return n * n\nfor n in (2, 3, 4):\n    square(n)\nwarm_misses = square.cache_info().misses\nresults = []\nfor n in (2, 3, 4, 2, 3):\n    results.append(square(n))\nprint(\"input result\")\nfor n, r in zip((2, 3, 4, 2, 3), results):\n    print(n, r)\ninfo = square.cache_info()\nprint(\"warm misses:\", warm_misses, \"loop hits:\", info.hits)\nprint(\"real calls:\", len(calls), \"info:\", info)\nprint(\"numpy sum:\", int(np.sum(np.array(results))))"
  ],
  "bad": [
    {
      "name": "hardcodes squares for two, three and four",
      "code": "from functools import lru_cache\nimport numpy as np\ncalls = []\n@lru_cache(maxsize=None)\ndef square(n):\n    calls.append(n)\n    return {2: 4, 3: 9, 4: 16}.get(n, 0)\nfor n in (2, 3, 4):\n    square(n)\nwarm_misses = square.cache_info().misses\nresults = []\nfor n in (2, 3, 4, 2, 3):\n    results.append(square(n))\nprint(\"input result\")\nfor n, r in zip((2, 3, 4, 2, 3), results):\n    print(n, r)\ninfo = square.cache_info()\nprint(\"warm misses:\", warm_misses, \"loop hits:\", info.hits)\nprint(\"real calls:\", len(calls), \"info:\", info)\nprint(\"numpy sum:\", int(np.sum(np.array(results))))"
    }
  ]
},
{
  "key": "cache:35",
  "cases": [
    {
      "call": "cache.clear()\ncalls = 0\n_v = np.array([6.0, 8.0])\nprint(norm(_v)[0], norm(_v)[0], calls, norm(_v)[1])",
      "label": "norm of [6, 8] twice"
    },
    {
      "call": "cache.clear()\ncalls = 0\n_v = np.array([0.0, 2.0])\nprint(norm(_v)[0], norm(_v)[0], calls)",
      "label": "norm of [0, 2] twice"
    }
  ],
  "good": [
    "import numpy as np\ntrunk = np.array([3.0, 4.0])\nbefore = trunk.copy()\ncache = {}\ncalls = 0\ndef norm(arr):\n    global calls\n    key = tuple(arr)\n    if key in cache:\n        return cache[key], False\n    calls += 1\n    cache[key] = round(float(np.sqrt(np.sum(arr * arr))), 1)\n    return cache[key], True\nr1, real1 = norm(trunk)\nr2, real2 = norm(trunk)\nprint(\"call result real call\")\nprint(1, r1, str(real1).lower())\nprint(2, r2, str(real2).lower())\nprint(\"result:\", r1, \"input unchanged:\", np.array_equal(before, trunk))\nprint(\"same result:\", r1 == r2, \"real calls:\", calls)\nprint(\"pure enough to cache:\", np.array_equal(before, trunk) and r1 == r2 and calls == 1)"
  ],
  "bad": [
    {
      "name": "hardcodes the norm of three and four",
      "code": "import numpy as np\ntrunk = np.array([3.0, 4.0])\nbefore = trunk.copy()\ncache = {}\ncalls = 0\ndef norm(arr):\n    global calls\n    key = tuple(arr)\n    if key in cache:\n        return cache[key], False\n    calls += 1\n    cache[key] = 5.0 if key == (3.0, 4.0) else float(np.sqrt(0.0))\n    return cache[key], True\nr1, real1 = norm(trunk)\nr2, real2 = norm(trunk)\nprint(\"call result real call\")\nprint(1, r1, str(real1).lower())\nprint(2, r2, str(real2).lower())\nprint(\"result:\", r1, \"input unchanged:\", np.array_equal(before, trunk))\nprint(\"same result:\", r1 == r2, \"real calls:\", calls)\nprint(\"pure enough to cache:\", np.array_equal(before, trunk) and r1 == r2 and calls == 1)"
    }
  ]
},
{
  "key": "cache:19",
  "cases": [
    {
      "set": {
        "csv_text": "x,y\n2,5\n4,1\n"
      },
      "label": "csv_text with two rows"
    },
    {
      "set": {
        "csv_text": "x,y\n2,2\n3,3\n4,4\n"
      },
      "label": "csv_text with three other rows"
    }
  ],
  "good": [
    "import io\nimport numpy as np\nimport pandas as pd\ncsv_text = \"x,y\\n1,2\\n3,4\\n5,6\\n\"\nloads = []\ncache = {}\ndef load(key, text):\n    if key not in cache:\n        loads.append(key)\n        cache[key] = pd.read_csv(io.StringIO(text))\n    return cache[key]\na = load(\"v1\", csv_text)\nb = load(\"v1\", csv_text)\nc = load(\"v1\", csv_text)\nprint(\"real loads:\", len(loads), \"shape:\", a.shape)\nprint(\"same object:\", a is b)\nprint(a.to_string(index=False))\narr = a.to_numpy()\nprint(\"numpy values:\", arr.shape, int(arr.sum()))"
  ],
  "bad": [
    {
      "name": "ignores csv_text and reads the shown literal",
      "code": "import io\nimport numpy as np\nimport pandas as pd\ncsv_text = \"x,y\\n1,2\\n3,4\\n5,6\\n\"\nloads = []\ncache = {}\ndef load(key, text):\n    if key not in cache:\n        loads.append(key)\n        cache[key] = pd.read_csv(io.StringIO(\"x,y\\n1,2\\n3,4\\n5,6\\n\"))\n    return cache[key]\na = load(\"v1\", csv_text)\nb = load(\"v1\", csv_text)\nc = load(\"v1\", csv_text)\nprint(\"real loads:\", len(loads), \"shape:\", a.shape)\nprint(\"same object:\", a is b)\nprint(a.to_string(index=False))\narr = a.to_numpy()\nprint(\"numpy values:\", arr.shape, int(arr.sum()))"
    }
  ]
},
{
  "key": "cache:20",
  "cases": [
    {
      "call": "_d = pd.DataFrame({'a': [2, 4], 'b': [1, 5]})\nfeatures(_d, ['b'])\nprint(features(_d, ['b', 'a']).tolist())",
      "label": "features with columns b then b and a"
    },
    {
      "call": "_d = pd.DataFrame({'a': [2, 4]})\n_a = features(_d, ['a'])\n_b = features(_d, ['a'])\nprint(_a.tolist(), _a is _b)",
      "label": "features reuses the same matrix"
    }
  ],
  "good": [
    "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\"x\": [1, 2, 3], \"y\": [4, 5, 6], \"z\": [7, 8, 9]})\nbuilds = []\ncache = {}\ndef features(df, cols):\n    key = tuple(cols)\n    if key not in cache:\n        builds.append(key)\n        cache[key] = df[list(key)].to_numpy(float)\n    return cache[key]\nm1 = features(df, [\"x\", \"y\"])\nm2 = features(df, [\"x\", \"y\"])\nprint(\"matrix shape:\", m1.shape, \"real builds:\", len(builds))\nprint(\"same object:\", m1 is m2)\nprint(pd.DataFrame(m1, columns=[\"x\", \"y\"]).to_string(index=False))\nprint(\"column sums:\", m1.sum(axis=0))"
  ],
  "bad": [
    {
      "name": "keys the cache by the first column only",
      "code": "import numpy as np\nimport pandas as pd\ndf = pd.DataFrame({\"x\": [1, 2, 3], \"y\": [4, 5, 6], \"z\": [7, 8, 9]})\nbuilds = []\ncache = {}\ndef features(df, cols):\n    key = tuple(cols)\n    cache_key = cols[0]\n    if cache_key not in cache:\n        builds.append(key)\n        cache[cache_key] = df[list(key)].to_numpy(float)\n    return cache[cache_key]\nm1 = features(df, [\"x\", \"y\"])\nm2 = features(df, [\"x\", \"y\"])\nprint(\"matrix shape:\", m1.shape, \"real builds:\", len(builds))\nprint(\"same object:\", m1 is m2)\nprint(pd.DataFrame(m1, columns=[\"x\", \"y\"]).to_string(index=False))\nprint(\"column sums:\", m1.sum(axis=0))"
    }
  ]
},
{
  "key": "cache:25",
  "cases": [
    {
      "call": "right.clear()\nprint(sub_right(8, 3), sub_right(3, 8), len(right))",
      "label": "sub_right(8, 3) and sub_right(3, 8)"
    },
    {
      "call": "right.clear()\nprint(sub_right(10, 4), sub_right(10, 4), len(right))",
      "label": "sub_right(10, 4) twice"
    }
  ],
  "good": [
    "import numpy as np\nwrong = {}\nright = {}\ndef sub_wrong(a, b):\n    key = tuple(sorted((a, b)))\n    if key not in wrong:\n        wrong[key] = a - b\n    return wrong[key]\ndef sub_right(a, depot):\n    key = (a, depot)\n    if key not in right:\n        right[key] = a - depot\n    return right[key]\nw1 = sub_wrong(5, 2)\nr1 = sub_right(5, 2)\nw2 = sub_wrong(2, 5)\nr2 = sub_right(2, 5)\nprint(\"call wrong right\")\nprint(\"5-2\", w1, r1)\nprint(\"2-5\", w2, r2)\nprint(\"wrong gives 3 for 2-5:\", w2 == 3)\nprint(\"ordered key works:\", r1 == 3 and r2 == -3)\nprint(\"numpy check:\", np.array([r1, r2]))"
  ],
  "bad": [
    {
      "name": "hardcodes the two shown subtractions",
      "code": "import numpy as np\nwrong = {}\nright = {}\ndef sub_wrong(a, b):\n    key = tuple(sorted((a, b)))\n    if key not in wrong:\n        wrong[key] = a - b\n    return wrong[key]\ndef sub_right(a, depot):\n    key = (a, depot)\n    if key not in right:\n        right[key] = a - depot if (a, depot) in ((5, 2), (2, 5)) else a + depot\n    return right[key]\nw1 = sub_wrong(5, 2)\nr1 = sub_right(5, 2)\nw2 = sub_wrong(2, 5)\nr2 = sub_right(2, 5)\nprint(\"call wrong right\")\nprint(\"5-2\", w1, r1)\nprint(\"2-5\", w2, r2)\nprint(\"wrong gives 3 for 2-5:\", w2 == 3)\nprint(\"ordered key works:\", r1 == 3 and r2 == -3)\nprint(\"numpy check:\", np.array([r1, r2]))"
    }
  ]
},
{
  "key": "cache:33",
  "cases": [
    {
      "call": "cache.clear()\ncalls = 0\n_X = np.array([[2.0, 4.0], [6.0, 8.0]])\n_m, _s = stats(_X, 'k')\nprint(_m.tolist(), _s.tolist(), calls)",
      "label": "stats on another training array"
    },
    {
      "call": "_m1, _s1 = stats(train, 'train_v1')\n_m2, _s2 = stats(train, 'train_v1')\nprint(calls, _m1 is _m2)",
      "label": "the same key returns the cached stats"
    }
  ],
  "good": [
    "import numpy as np\ntrain = np.array([[1.0, 2.0], [3.0, 4.0], [5.0, 6.0]])\ntest = np.array([[7.0, 8.0], [9.0, 10.0]])\ncache = {}\ncalls = 0\ndef stats(X, key):\n    global calls\n    if key not in cache:\n        calls += 1\n        cache[key] = (X.mean(axis=0), X.std(axis=0))\n    return cache[key]\nm1, s1 = stats(train, \"train_v1\")\nm2, s2 = stats(train, \"train_v1\")\nscaled_train = (train - m1) / s1\nscaled_test = (test - m1) / s1\nprint(\"stat calls:\", calls, \"same stats:\", np.array_equal(m1, m2))\nprint(\"mean:\", m1, \"std:\", s1)\nprint(\"x y\")\nfor row in scaled_train:\n    print(f\"{row[0]:.2f} {row[1]:.2f}\")\nprint(\"test first row:\", np.round(scaled_test[0], 2))\nprint(\"train centered:\", round(float(scaled_train.mean()), 1))"
  ],
  "bad": [
    {
      "name": "only caches the train_v1 key",
      "code": "import numpy as np\ntrain = np.array([[1.0, 2.0], [3.0, 4.0], [5.0, 6.0]])\ntest = np.array([[7.0, 8.0], [9.0, 10.0]])\ncache = {}\ncalls = 0\ndef stats(X, key):\n    global calls\n    if key == \"train_v1\" and key not in cache:\n        calls += 1\n        cache[key] = (X.mean(axis=0), X.std(axis=0))\n    return X.mean(axis=0), X.std(axis=0)\nm1, s1 = stats(train, \"train_v1\")\nm2, s2 = stats(train, \"train_v1\")\nscaled_train = (train - m1) / s1\nscaled_test = (test - m1) / s1\nprint(\"stat calls:\", calls, \"same stats:\", np.array_equal(m1, m2))\nprint(\"mean:\", m1, \"std:\", s1)\nprint(\"x y\")\nfor row in scaled_train:\n    print(f\"{row[0]:.2f} {row[1]:.2f}\")\nprint(\"test first row:\", np.round(scaled_test[0], 2))\nprint(\"train centered:\", round(float(scaled_train.mean()), 1))"
    }
  ]
},
{
  "key": "cache:38",
  "cases": [
    {
      "call": "print(remember(\"twice\", lambda: 21))\nprint(remember(\"twice\", lambda: 0))",
      "label": "remember(\"twice\", ...) runs the step once and reuses the stored value"
    },
    {
      "call": "print(remember(\"extra\", lambda: 5) + remember(\"extra\", lambda: 100))",
      "label": "remember(\"extra\", ...) returns the stored 5 on the second call"
    }
  ],
  "good": [
    "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}\ndef remember(key, make):\n    if key in cache:\n        stats[\"hits\"] += 1\n        return cache[key]\n    stats[\"misses\"] += 1\n    cache[key] = make()\n    return cache[key]\ny = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nscaled = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\ny2 = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx2 = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nscaled2 = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores2 = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels2 = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\nprint(\"step 1 rows:\", y.shape, \"mean:\", round(float(y.mean()), 2))\nprint(\"step 2 feature:\", x.shape, \"mean:\", round(float(x.mean()), 2))\nprint(\"step 3 scaled:\", scaled.shape, \"mean:\", round(float(scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"same values:\", np.array_equal(y, y2) and np.array_equal(scaled, scaled2) and np.array_equal(labels, labels2))\nprint(\"cache hits:\", stats[\"hits\"], \"misses:\", stats[\"misses\"])\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nmain_stock = [(\"Step 1 Rows\", y), (\"Step 2 Feature\", x), (\"Step 3 Scaled\", scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, main_stock):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"panels:\", len(axes))"
  ],
  "bad": [
    {
      "name": "recomputes the step on a cache hit",
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}\ndef remember(key, make):\n    if key in cache:\n        stats[\"hits\"] += 1\n        cache[key] = make()\n        return cache[key]\n    stats[\"misses\"] += 1\n    cache[key] = make()\n    return cache[key]\ny = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nscaled = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\ny2 = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx2 = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nscaled2 = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores2 = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels2 = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\nprint(\"step 1 rows:\", y.shape, \"mean:\", round(float(y.mean()), 2))\nprint(\"step 2 feature:\", x.shape, \"mean:\", round(float(x.mean()), 2))\nprint(\"step 3 scaled:\", scaled.shape, \"mean:\", round(float(scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"same values:\", np.array_equal(y, y2) and np.array_equal(scaled, scaled2) and np.array_equal(labels, labels2))\nprint(\"cache hits:\", stats[\"hits\"], \"misses:\", stats[\"misses\"])\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nmain_stock = [(\"Step 1 Rows\", y), (\"Step 2 Feature\", x), (\"Step 3 Scaled\", scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, main_stock):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"panels:\", len(axes))"
    }
  ]
},
{
  "key": "cache:39",
  "cases": [
    {
      "call": "print(remember(\"twice\", lambda: 21))\nprint(remember(\"twice\", lambda: 0))",
      "label": "remember(\"twice\", ...) runs the step once and reuses the stored value"
    },
    {
      "call": "print(remember(\"extra\", lambda: 5) + remember(\"extra\", lambda: 100))",
      "label": "remember(\"extra\", ...) returns the stored 5 on the second call"
    }
  ],
  "good": [
    "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}\ndef remember(key, make):\n    if key in cache:\n        stats[\"hits\"] += 1\n        return cache[key]\n    stats[\"misses\"] += 1\n    cache[key] = make()\n    return cache[key]\ny = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nscaled = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\ny2 = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx2 = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nscaled2 = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores2 = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels2 = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\nprint(\"step 1 rows:\", y.shape, \"mean:\", round(float(y.mean()), 2))\nprint(\"step 2 feature:\", x.shape, \"mean:\", round(float(x.mean()), 2))\nprint(\"step 3 scaled:\", scaled.shape, \"mean:\", round(float(scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"same values:\", np.array_equal(y, y2) and np.array_equal(scaled, scaled2) and np.array_equal(labels, labels2))\nprint(\"cache hits:\", stats[\"hits\"], \"misses:\", stats[\"misses\"])\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nmain_stock = [(\"Step 1 Rows\", y), (\"Step 2 Feature\", x), (\"Step 3 Scaled\", scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, main_stock):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"step lines:\", 5)"
  ],
  "bad": [
    {
      "name": "recomputes the step on a cache hit",
      "code": "import io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nraw = pd.DataFrame({\"x\": [1.0, 2.0, 3.0, 4.0, 5.0], \"y\": [2.0, 4.0, 5.0, 4.0, 5.0]})\ncache = {}\nstats = {\"hits\": 0, \"misses\": 0}\ndef remember(key, make):\n    if key in cache:\n        stats[\"hits\"] += 1\n        cache[key] = make()\n        return cache[key]\n    stats[\"misses\"] += 1\n    cache[key] = make()\n    return cache[key]\ny = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nscaled = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\ny2 = remember(\"rows\", lambda: raw[\"y\"].to_numpy(float))\nx2 = remember(\"x\", lambda: raw[\"x\"].to_numpy(float))\nscaled2 = remember(\"scaled\", lambda: (x - x.mean()) / x.std())\nscores2 = remember(\"scores\", lambda: x * 2.0 + 1.0)\nlabels2 = remember(\"labels\", lambda: (scores >= 5.0).astype(int))\nprint(\"step 1 rows:\", y.shape, \"mean:\", round(float(y.mean()), 2))\nprint(\"step 2 feature:\", x.shape, \"mean:\", round(float(x.mean()), 2))\nprint(\"step 3 scaled:\", scaled.shape, \"mean:\", round(float(scaled.mean()) + 0.0, 2))\nprint(\"step 4 scores:\", scores.shape, \"mean:\", round(float(scores.mean()), 2))\nprint(\"step 5 labels:\", labels.shape, \"mean:\", round(float(labels.mean()), 2))\nprint(\"same values:\", np.array_equal(y, y2) and np.array_equal(scaled, scaled2) and np.array_equal(labels, labels2))\nprint(\"cache hits:\", stats[\"hits\"], \"misses:\", stats[\"misses\"])\nfig, axes = plt.subplots(1, 5, figsize=(15, 3))\nmain_stock = [(\"Step 1 Rows\", y), (\"Step 2 Feature\", x), (\"Step 3 Scaled\", scaled), (\"Step 4 Scores\", scores), (\"Step 5 Labels\", labels)]\nfor ax, (title, values) in zip(axes, main_stock):\n    ax.bar(np.arange(len(values)), values)\n    ax.set_title(title)\n    ax.set_xticks([])\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", len(buf.getvalue()) > 0)\nprint(\"step lines:\", 5)"
    }
  ]
}
];
