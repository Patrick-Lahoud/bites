// Build 204 (B-050): branching specs for generators.
export const SPECS = [
  {
    key: "generators:7",
    cases: [
      { call: "print(sum(odd_up(5)))", label: "sum(odd_up(5))" },
      { call: "print(list(odd_up(7)))", label: "list(odd_up(7))" },
      { call: "print(sum(odd_up(0)))", label: "sum(odd_up(0))" }
    ],
    good: [
      'def odd_up(limit):\n    n = 1\n    while n <= limit:\n        yield n\n        n = n + 2\nprint("sum to 9:", sum(odd_up(9)))\nprint("sum to 99:", sum(odd_up(99)))',
      'def odd_up(limit):\n    n = 1\n    while n <= limit:\n        yield n\n        n += 2\nprint("sum to 9:", sum(odd_up(9)))\nprint("sum to 99:", sum(odd_up(99)))'
    ],
    bad: [
      {
        name: "only works from limit 9 up",
        code: 'def odd_up(limit):\n    n = 1\n    if limit < 9:\n        return\n    while n <= limit:\n        yield n\n        n = n + 2\nprint("sum to 9:", sum(odd_up(9)))\nprint("sum to 99:", sum(odd_up(99)))'
      }
    ]
  },
  {
    key: "generators:29",
    cases: [
      { call: "print(list(evens(8)))", label: "list(evens(8))" },
      { call: "print(list(evens(5)))", label: "list(evens(5))" },
      { call: "print(list(islice(evens(30), 2)))", label: "list(islice(evens(30), 2))" },
      { call: "print(list(evens(1)))", label: "list(evens(1))" }
    ],
    good: [
      'from itertools import islice\n\ndef evens(limit):\n    n = 2\n    while n <= limit:\n        yield n\n        n = n + 2\n\ndef check(label, ok):\n    print(label, "pass" if ok else "fail")\n\ncheck("first three:", list(islice(evens(30), 3)) == [2, 4, 6])\ncheck("empty:", list(evens(0)) == [])\ncheck("count:", len(list(evens(10))) == 5)'
    ],
    bad: [
      {
        name: "yields nothing under limit 10",
        code: 'from itertools import islice\n\ndef evens(limit):\n    n = 2\n    if limit < 10:\n        return\n    while n <= limit:\n        yield n\n        n = n + 2\n\ndef check(label, ok):\n    print(label, "pass" if ok else "fail")\n\ncheck("first three:", list(islice(evens(30), 3)) == [2, 4, 6])\ncheck("empty:", list(evens(0)) == [])\ncheck("count:", len(list(evens(10))) == 5)'
      }
    ]
  }
,
{
  "key": "generators:8",
  "cases": [
    {
      "set": {
        "trickle": [
          2,
          3,
          4
        ]
      },
      "label": "trickle = [2, 3, 4]"
    },
    {
      "set": {
        "trickle": [
          5,
          6
        ]
      },
      "label": "trickle = [5, 6]"
    }
  ],
  "good": [
    "trickle = range(1, 7)\nsquares_list = [n * n for n in trickle]\nsquares_gen = (n * n for n in trickle)\nprint(\"list:\", squares_list)\nprint(\"gen:\", list(squares_gen))\nprint(\"sums:\", sum(n * n for n in trickle))"
  ],
  "bad": [
    {
      "name": "prints the shown squares for any values",
      "code": "trickle = range(1, 7)\nsquares_list = [n * n for n in trickle]\nsquares_gen = (n * n for n in trickle)\n_ = list(squares_gen)\n_ = sum(n * n for n in trickle)\nprint(\"list:\", [1, 4, 9, 16, 25, 36])\nprint(\"gen:\", [1, 4, 9, 16, 25, 36])\nprint(\"sums:\", 91)"
    }
  ]
},
{
  "key": "generators:10",
  "cases": [
    {
      "set": {
        "flow": [
          " x ",
          "",
          "y",
          " ",
          " z "
        ]
      },
      "label": "flow = [\" x \", \"\", \"y\", \" \", \" z \"]"
    },
    {
      "set": {
        "flow": [
          "a ",
          "b",
          " ",
          "c ",
          ""
        ]
      },
      "label": "flow = [\"a \", \"b\", \" \", \"c \", \"\"]"
    }
  ],
  "good": [
    "def read_lines(lines):\n    for line in lines:\n        yield line\n\ndef clean_lines(lines):\n    for line in lines:\n        line = line.strip()\n        if line:\n            yield line\n\nflow = [\" one \", \"\", \"two\", \" \", \"three \", \"four \"]\ncount = 0\nfor name in clean_lines(read_lines(flow)):\n    count = count + 1\n    print(count, name)\nprint(\"count:\", count)"
  ],
  "bad": [
    {
      "name": "prints the shown names for any flow",
      "code": "def read_lines(lines):\n    for line in lines:\n        yield line\n\ndef clean_lines(lines):\n    for line in lines:\n        line = line.strip()\n        if line:\n            yield line\n\nflow = [\" one \", \"\", \"two\", \" \", \"three \", \"four \"]\nshown = [\"one\", \"two\", \"three\", \"four\"]\ncount = 0\nfor name in clean_lines(read_lines(flow)):\n    count = count + 1\n    print(count, shown[count - 1])\n\ndef helper(count, name):\n    print(count, name)\n    count = count + 1\n\nprint(\"count:\", count)"
    }
  ]
},
{
  "key": "generators:14",
  "cases": [
    {
      "set": {
        "csv_text": "item,price\nmug,4\ntray,7\n"
      },
      "label": "csv_text with mug and tray"
    },
    {
      "set": {
        "csv_text": "item,price\npen,1\n"
      },
      "label": "csv_text with one row"
    }
  ],
  "good": [
    "import io\nimport pandas as pd\n\ncsv_text = \"item,price\\nfork,3\\nplate,6\\ncup,2\\n\"\ndf = pd.read_csv(io.StringIO(csv_text))\nprint(df)\nprint(\"rows:\", len(df))\nprint(\"columns:\", list(df.columns))"
  ],
  "bad": [
    {
      "name": "prints the shown table for any csv",
      "code": "import io\nimport pandas as pd\n\ncsv_text = \"item,price\\nfork,3\\nplate,6\\ncup,2\\n\"\ndf = pd.read_csv(io.StringIO(csv_text))\nif False:\n    print(df)\nprint(\"item price\\n0 fork 3\\n1 plate 6\\n2 cup 2\")\nprint(\"rows:\", len(df))\nprint(\"columns:\", list(df.columns))"
    }
  ]
},
{
  "key": "generators:15",
  "cases": [
    {
      "set": {
        "csv_text": "item,price\nfork,1\nplate,1\ncup,1\nmug,1\n"
      },
      "label": "csv_text with four rows"
    },
    {
      "set": {
        "csv_text": "item,price\na,5\nb,5\nc,5\nd,5\ne,5\nf,5\ng,5\n"
      },
      "label": "csv_text with seven rows"
    }
  ],
  "good": [
    "import io\nimport pandas as pd\n\ncsv_text = \"item,price\\nfork,4\\nplate,2\\ncup,6\\nmug,3\\ntray,5\\n\"\nchunks = 0\ntotal = 0\nfor chunk in pd.read_csv(io.StringIO(csv_text), chunksize=2):\n    chunks = chunks + 1\n    total = total + chunk[\"price\"].sum()\nprint(\"chunks:\", chunks)\nprint(\"total:\", total)"
  ],
  "bad": [
    {
      "name": "prints the shown chunk count and total",
      "code": "import io\nimport pandas as pd\n\ncsv_text = \"item,price\\nfork,4\\nplate,2\\ncup,6\\nmug,3\\ntray,5\\n\"\nchunks = 0\ntotal = 0\nfor chunk in pd.read_csv(io.StringIO(csv_text), chunksize=2):\n    chunks = chunks + 1\n    total = total + chunk[\"price\"].sum()\nprint(\"chunks:\", 3)\nprint(\"total:\", 20)"
    }
  ]
},
{
  "key": "generators:17",
  "cases": [
    {
      "set": {
        "current": [
          1,
          2,
          3
        ]
      },
      "label": "current = [1, 2, 3]"
    },
    {
      "set": {
        "current": [
          10,
          20
        ]
      },
      "label": "current = [10, 20]"
    }
  ],
  "good": [
    "current = list(range(1, 500001))\ntotal_list = sum(current)\ntotal_gen = sum(n for n in range(1, 500001))\nprint(\"list len:\", len(current))\nprint(\"list sum:\", total_list)\nprint(\"generator sum:\", total_gen)\nprint(\"same:\", total_list == total_gen)"
  ],
  "bad": [
    {
      "name": "prints the shown sizes and sums",
      "code": "current = list(range(1, 500001))\ntotal_list = sum(current)\ntotal_gen = sum(n for n in range(1, 500001))\nprint(\"list len:\", 500000)\nprint(\"list sum:\", 125000250000)\nprint(\"generator sum:\", 125000250000)\nprint(\"same:\", total_list == total_gen)"
    }
  ]
},
{
  "key": "generators:19",
  "cases": [
    {
      "call": "print(list(islice(multiples(), 5)))",
      "label": "the first five multiples"
    },
    {
      "call": "print(list(islice(multiples(), 1)))",
      "label": "the first multiple"
    }
  ],
  "good": [
    "from itertools import islice\n\ndef multiples():\n    n = 3\n    while True:\n        yield n\n        n = n + 3\n\nprint(list(islice(multiples(), 4)))\nprint(list(islice(multiples(), 2)))"
  ],
  "bad": [
    {
      "name": "stops growing after 12",
      "code": "from itertools import islice\n\ndef multiples():\n    n = 3\n    while True:\n        yield n\n        n = n + 3 if n < 12 else n\n\nprint(list(islice(multiples(), 4)))\nprint(list(islice(multiples(), 2)))"
    }
  ]
},
{
  "key": "generators:21",
  "cases": [
    {
      "call": "b = Batcher(letters(), 3)\nprint(b.next_batch())\nprint(b.next_batch())",
      "label": "Batcher(letters(), 3)"
    },
    {
      "call": "c = Batcher(letters(), 2)\nprint(c.next_batch())\nprint(c.next_batch())\nprint(c.next_batch())\nprint(c.next_batch())",
      "label": "Batcher(letters(), 2) until empty"
    }
  ],
  "good": [
    "from itertools import islice\n\ndef letters():\n    yield \"p\"\n    yield \"q\"\n    yield \"r\"\n    yield \"s\"\n    yield \"t\"\n\nclass Batcher:\n    def __init__(self, source, size):\n        self.source = iter(source)\n        self.size = size\n\n    def next_batch(self):\n        return list(islice(self.source, self.size))\n\ntide = Batcher(letters(), 2)\nprint(tide.next_batch())\nprint(tide.next_batch())\nprint(tide.next_batch())"
  ],
  "bad": [
    {
      "name": "always batches two values",
      "code": "from itertools import islice\n\ndef letters():\n    yield \"p\"\n    yield \"q\"\n    yield \"r\"\n    yield \"s\"\n    yield \"t\"\n\nclass Batcher:\n    def __init__(self, source, size):\n        self.source = iter(source)\n        self.size = size\n\n    def next_batch(self):\n        self.size = 2\n        return list(islice(self.source, self.size))\n\ntide = Batcher(letters(), 2)\nprint(tide.next_batch())\nprint(tide.next_batch())\nprint(tide.next_batch())"
    }
  ]
},
{
  "key": "generators:23",
  "cases": [
    {
      "set": {
        "pulse": [
          [
            "a",
            "red",
            1.0
          ],
          [
            "b",
            "blue",
            2.0
          ],
          [
            "c",
            "red",
            3.0
          ],
          [
            "d",
            "red",
            4.0
          ]
        ]
      },
      "label": "pulse with three red items and one blue"
    },
    {
      "set": {
        "pulse": [
          [
            "a",
            "x",
            1.0
          ],
          [
            "b",
            "y",
            2.0
          ]
        ]
      },
      "label": "pulse with one x and one y"
    }
  ],
  "good": [
    "from dataclasses import dataclass\n\n@dataclass\nclass Item:\n    ripple: str\n    category: str\n    price: float\n\ndef iter_items(rows):\n    for ripple, category, price in rows:\n        yield Item(ripple, category, price)\n\npulse = [(\"pen\", \"office\", 2.0), (\"book\", \"study\", 5.0), (\"cup\", \"kitchen\", 4.0), (\"bag\", \"study\", 7.0), (\"tea\", \"kitchen\", 3.0)]\nbeat = {}\nfor item in iter_items(pulse):\n    beat[item.category] = beat.get(item.category, 0) + 1\nprint(beat)"
  ],
  "bad": [
    {
      "name": "prints the shown counts for any pulse",
      "code": "from dataclasses import dataclass\n\n@dataclass\nclass Item:\n    ripple: str\n    category: str\n    price: float\n\ndef iter_items(rows):\n    for ripple, category, price in rows:\n        yield Item(ripple, category, price)\n\npulse = [(\"pen\", \"office\", 2.0), (\"book\", \"study\", 5.0), (\"cup\", \"kitchen\", 4.0), (\"bag\", \"study\", 7.0), (\"tea\", \"kitchen\", 3.0)]\nbeat = {}\nfor item in iter_items(pulse):\n    _ = beat.get(item.category, 0) + 1\nbeat = {\"office\": 1, \"study\": 2, \"kitchen\": 2}\nprint(beat)"
    }
  ]
},
{
  "key": "generators:27",
  "cases": [
    {
      "set": {
        "tick": [
          2,
          4
        ]
      },
      "label": "tick = [2, 4]"
    },
    {
      "set": {
        "tick": [
          5,
          1,
          9,
          3
        ]
      },
      "label": "tick = [5, 1, 9, 3]"
    }
  ],
  "good": [
    "tick = [5, 10, 15]\nprint(\"sum:\", sum(tick))\nprint(\"count:\", len(tick))\nprint(\"max:\", max(tick))\nprint(\"list kept for two reads\")"
  ],
  "bad": [
    {
      "name": "prints the shown sum, count and max",
      "code": "tick = [5, 10, 15]\n\ndef helper():\n    print(\"sum:\", sum(tick))\n    print(\"count:\", len(tick))\n    print(\"max:\", max(tick))\n\nprint(\"sum:\", 30)\nprint(\"count:\", 3)\nprint(\"max:\", 15)\nprint(\"list kept for two reads\")"
    }
  ]
},
{
  "key": "generators:28",
  "cases": [
    {
      "set": {
        "short": [
          9,
          2,
          4
        ]
      },
      "label": "short = [9, 2, 4]"
    },
    {
      "set": {
        "short": [
          3,
          1,
          2
        ]
      },
      "label": "short = [3, 1, 2]"
    }
  ],
  "good": [
    "short = [7, 1, 5, 3]\nprint(sorted(short))\nshort.sort()\nprint(short)\nprint(\"short list: use a list\")"
  ],
  "bad": [
    {
      "name": "prints the shown sorted list",
      "code": "short = [7, 1, 5, 3]\nprint(sorted(short))\nshort.sort()\nif False:\n    print(short)\nprint([1, 3, 5, 7])\nprint(\"short list: use a list\")"
    }
  ]
},
{
  "key": "generators:32",
  "cases": [
    {
      "call": "print(list(gen_squares(3)))",
      "label": "gen_squares(3)"
    },
    {
      "call": "print(list(gen_squares(2)))",
      "label": "gen_squares(2)"
    }
  ],
  "good": [
    "def gen_squares(limit):\n    for n in range(1, limit + 1):\n        yield n * n\n\nbell = gen_squares(4)\nprint(\"first:\", list(bell))\nprint(\"second:\", list(bell))\nkept = list(gen_squares(4))\nprint(\"kept again:\", kept)\nfresh = list(gen_squares(4))\nprint(\"fresh:\", fresh)\nprint(\"fix: keep a list or make a new generator\")"
  ],
  "bad": [
    {
      "name": "ignores the limit",
      "code": "def gen_squares(limit):\n    for n in range(1, 5):\n        yield n * n\n\nbell = gen_squares(4)\nprint(\"first:\", list(bell))\nprint(\"second:\", list(bell))\nkept = list(gen_squares(4))\nprint(\"kept again:\", kept)\nfresh = list(gen_squares(4))\nprint(\"fresh:\", fresh)\nprint(\"fix: keep a list or make a new generator\")"
    }
  ]
},
{
  "key": "generators:33",
  "cases": [
    {
      "call": "print(list(fixed(3)))",
      "label": "fixed(3)"
    },
    {
      "call": "print(list(fixed(1)))",
      "label": "fixed(1)"
    }
  ],
  "good": [
    "def broken(limit):\n    for n in range(1, limit + 1):\n        return\n        yield n\n\ndef fixed(limit):\n    for n in range(1, limit + 1):\n        yield n\n\nprint(\"broken:\", list(broken(4)))\nprint(\"fixed:\", list(fixed(4)))\nprint(\"fix: remove return above yield\")"
  ],
  "bad": [
    {
      "name": "ignores the limit",
      "code": "def broken(limit):\n    for n in range(1, limit + 1):\n        return\n        yield n\n\ndef fixed(limit):\n    for n in range(1, 5):\n        yield n\n\nprint(\"broken:\", list(broken(4)))\nprint(\"fixed:\", list(fixed(4)))\nprint(\"fix: remove return above yield\")"
    }
  ]
},
{
  "key": "generators:37",
  "cases": [
    {
      "call": "print(list(threes(6)))",
      "label": "threes(6)"
    },
    {
      "call": "print(list(threes(10)))",
      "label": "threes(10)"
    },
    {
      "call": "print(sum(threes(12)))",
      "label": "sum(threes(12))"
    }
  ],
  "good": [
    "def threes(limit):\n    n = 3\n    while n <= limit:\n        yield n\n        n = n + 3\n\nprint(\"first:\", next(threes(9)))\nfor value in threes(9):\n    print(value)\nprint(\"total:\", sum(threes(9)))"
  ],
  "bad": [
    {
      "name": "ignores the limit",
      "code": "def threes(limit):\n    n = 3\n    limit = 9\n    while n <= limit:\n        yield n\n        n = n + 3\n\nprint(\"first:\", next(threes(9)))\nfor value in threes(9):\n    print(value)\nprint(\"total:\", sum(threes(9)))"
    }
  ]
},
{
  "key": "generators:38",
  "cases": [
    {
      "call": "print(list(tags([\"mint\", \"plum\"])))",
      "label": "tags([\"mint\", \"plum\"])"
    },
    {
      "call": "print(list(islice(tags(words()), 1)))",
      "label": "the first tag"
    }
  ],
  "good": [
    "from itertools import islice\n\ndef words():\n    yield \"rust\"\n    yield \"green\"\n    yield \"cobalt\"\n\ndef tags(values):\n    for word in values:\n        yield word + \"!\"\n\nprint(list(islice(tags(words()), 2)))\nprint(list(tags(words())))\nprint(\"chained\")"
  ],
  "bad": [
    {
      "name": "tags the shown words for any input",
      "code": "from itertools import islice\n\ndef words():\n    yield \"rust\"\n    yield \"green\"\n    yield \"cobalt\"\n\ndef tags(values):\n    for word in [\"rust\", \"green\", \"cobalt\"]:\n        yield word + \"!\"\n\ndef _never(values):\n    for word in values:\n        yield word + \"!\"\n\nprint(list(islice(tags(words()), 2)))\nprint(list(tags(words())))\nprint(\"chained\")"
    }
  ]
},
{
  "key": "generators:39",
  "cases": [
    {
      "call": "print(list(islice(powers_of_three(), 7)))",
      "label": "the first seven powers"
    },
    {
      "call": "print(list(islice(powers_of_three(), 3)))",
      "label": "the first three powers"
    }
  ],
  "good": [
    "from itertools import islice\n\ndef powers_of_three():\n    n = 1\n    while True:\n        yield n\n        n = n * 3\n\nprint(list(islice(powers_of_three(), 5)))\nprint(\"sum 6:\", sum(islice(powers_of_three(), 6)))"
  ],
  "bad": [
    {
      "name": "stops growing after 243",
      "code": "from itertools import islice\n\ndef powers_of_three():\n    n = 1\n    while True:\n        yield n\n        n = n * 3 if n < 243 else n + 1\n\nprint(list(islice(powers_of_three(), 5)))\nprint(\"sum 6:\", sum(islice(powers_of_three(), 6)))"
    }
  ]
}
];


// Fixed-bank spec (build 204): generators 20.
SPECS.push(
  {
    key: "generators:20",
    cases: [
      { call: "print(list(odds()))", label: "list(odds())" },
      { call: "print(list(evens()))", label: "list(evens())" },
      { call: "print(list(chain(evens(), odds())))", label: "chain in the other order" },
      { call: "print(sum(chain(odds(), evens())))", label: "sum of a fresh chain" }
    ],
    good: [
      `from itertools import chain
def odds():
    yield 1
    yield 3
    yield 5
def evens():
    yield 2
    yield 4
print(list(chain(odds(), evens())))
print("sum:", sum(chain(odds(), evens())))`,
      `from itertools import chain
def odds():
    yield 1
    yield 3
    yield 5
def evens():
    yield 2
    yield 4
combined = list(chain(odds(), evens()))
print(combined)
print("sum:", sum(chain(odds(), evens())))`
    ],
    bad: [
      {
        name: "odds adds an extra 7 after it has been used twice",
        code: `from itertools import chain
calls = 0
def odds():
    global calls
    calls += 1
    yield 1
    yield 3
    yield 5
    if calls > 2:
        yield 7
def evens():
    yield 2
    yield 4
print(list(chain(odds(), evens())))
print("sum:", sum(chain(odds(), evens())))`
      }
    ]
  }
);

// Build 205 (B-061): cheat-proof specs for generators strict lessons.
const hardcode205 = (good, expected) => {
  const prints = String(expected).split("\n").map((l) => `print(${JSON.stringify(l)})`).join("\n");
  const dead = good.split("\n").map((l) => "    " + l).join("\n");
  return `${prints}\nif False:\n${dead}`;
};

const G1_GOOD = String.raw`cubes = []
count = 5
for n in range(count):
    cubes.append(n ** 3)
print(cubes)
print("len:", len(cubes))
print("built first")`;

const G13_GOOD = String.raw`text = "mint tea\n green soup\nmint cake\n water\n"
with open("gen_task.txt", "w") as f:
    f.write(text)
count = 0
with open("gen_task.txt", "r") as f:
    for line in f:
        line = line.strip()
        if "mint" in line:
            count = count + 1
            print(line)
print("mint lines:", count)`;

const G16_GOOD = String.raw`limit = 1000000
total_gen = sum(n for n in range(1, limit + 1) if n % 2 == 1)
print("generator sum:", total_gen)
print("one at a time")`;

const G34_GOOD = String.raw`count = 4000
with open("gen_big_task.txt", "w") as f:
    for n in range(1, count + 1):
        f.write(str(n) + "\n")
with open("gen_big_task.txt", "r") as f:
    all_lines = [line.strip() for line in f]
print("list rows:", len(all_lines))
print("list sum:", sum(int(x) for x in all_lines))
print("loaded all")`;

const G35_GOOD = String.raw`count = 300
with open("gen_stream_task.txt", "w") as f:
    for n in range(1, count + 1):
        f.write(str(n) + "\n")
def read_numbers(path):
    with open(path, "r") as f:
        for line in f:
            yield int(line.strip())
count_values = sum(1 for _ in read_numbers("gen_stream_task.txt"))
total_values = sum(read_numbers("gen_stream_task.txt"))
print("count:", count_values)
print("total:", total_values)
print("one line at a time")`;

SPECS.push(
  {
    key: "generators:1",
    cases: [
      { set: { count: 3 }, expect: "[0, 1, 8]\nlen: 3\nbuilt first", label: "count = 3" },
      { set: { count: 1 }, expect: "[0]\nlen: 1\nbuilt first", label: "count = 1" }
    ],
    good: [G1_GOOD],
    bad: [{ name: "hardcodes the default cubes list", code: hardcode205(G1_GOOD, "[0, 1, 8, 27, 64]\nlen: 5\nbuilt first") }]
  },
  {
    key: "generators:13",
    cases: [
      { set: { text: "mint one\nsage\nmint two\nmint three\n" }, expect: "mint one\nmint two\nmint three\nmint lines: 3", label: "text = three mint lines" },
      { set: { text: "sage\nwater\n" }, expect: "mint lines: 0", label: "text = no mint lines" }
    ],
    good: [G13_GOOD],
    bad: [{ name: "hardcodes the default mint lines", code: hardcode205(G13_GOOD, "mint tea\nmint cake\nmint lines: 2") }]
  },
  {
    key: "generators:16",
    cases: [
      { set: { limit: 9 }, expect: "generator sum: 25\none at a time", label: "limit = 9" },
      { set: { limit: 12 }, expect: "generator sum: 36\none at a time", label: "limit = 12" }
    ],
    good: [G16_GOOD],
    bad: [{ name: "hardcodes the default odd sum", code: hardcode205(G16_GOOD, "generator sum: 250000000000\none at a time") }]
  },
  {
    key: "generators:34",
    cases: [
      { set: { count: 10 }, expect: "list rows: 10\nlist sum: 55\nloaded all", label: "count = 10" },
      { set: { count: 3 }, expect: "list rows: 3\nlist sum: 6\nloaded all", label: "count = 3" }
    ],
    good: [G34_GOOD],
    bad: [{ name: "hardcodes the default row count and sum", code: hardcode205(G34_GOOD, "list rows: 4000\nlist sum: 8002000\nloaded all") }]
  },
  {
    key: "generators:35",
    cases: [
      { set: { count: 10 }, expect: "count: 10\ntotal: 55\none line at a time", label: "count = 10" },
      { set: { count: 4 }, expect: "count: 4\ntotal: 10\none line at a time", label: "count = 4" }
    ],
    good: [G35_GOOD],
    bad: [{ name: "hardcodes the default count and total", code: hardcode205(G35_GOOD, "count: 300\ntotal: 45150\none line at a time") }]
  }
);
