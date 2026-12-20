// Build 204 logic specs: numpy unit.
export const SPECS = [
  {
    key: "numpy:19",
    cases: [
      { set: { a: [10, 12, 11, 0, 3] }, label: "a = [10, 12, 11, 0, 3] (10 is not below 10 but it is at most 10)" },
      { set: { a: [9, 10, 12, 13, 1] }, label: "a = [9, 10, 12, 13, 1]" }
    ],
    good: [
`import numpy as np
a = np.array([12, 5, 9, 2, 15])
print(a < 10)
print(a >= 12)`
    ],
    bad: [
      {
        name: "uses <= 10 for the first mask",
        code: `import numpy as np
a = np.array([12, 5, 9, 2, 15])
_ = a < 10
print(a <= 10)
print(a >= 12)`
      }
    ]
  },
  {
    key: "numpy:20",
    cases: [
      { set: { a: [10, 12, 3, 10, 20] }, label: "a = [10, 12, 3, 10, 20] (10 is not greater than 10)" },
      { set: { a: [11, 4, 10] }, label: "a = [11, 4, 10]" }
    ],
    good: [
`import numpy as np
a = np.array([5, 14, 8, 21, 2])
print(a[a > 10])`
    ],
    bad: [
      {
        name: "keeps values >= 10",
        code: `import numpy as np
a = np.array([5, 14, 8, 21, 2])
_ = a[a > 10]
print(a[a >= 10])`
      }
    ]
  },
  {
    key: "numpy:29",
    cases: [
      { set: { a: [[2, 4, 6], [8, 10, 12], [14, 16, 18]] }, label: "a = [[2, 4, 6], [8, 10, 12], [14, 16, 18]]" },
      { set: { a: [[5, 1, 9, 2], [7, 3, 4, 8], [6, 0, 2, 5]] }, label: "a 3 by 4 with other numbers" }
    ],
    good: [
`import numpy as np
a = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(a[:, 2])
print(a[:, 0:2])`
    ],
    bad: [
      {
        name: "prints a fixed column",
        code: `import numpy as np
a = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
_ = a[:, 2]
print(np.array([3, 6, 9]))
print(a[:, 0:2])`
      },
      {
        name: "prints the whole table when it is not 3 by 3",
        code: `import numpy as np
a = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(a[:, 2])
print(a[:, 0:2] if a.shape == (3, 3) else a)`
      }
    ]
  },
  {
    key: "numpy:31",
    cases: [
      { set: { a: [7, 4, 5, 0, 9] }, label: "a = [7, 4, 5, 0, 9] (4 is below 5 and must become 0)" },
      { set: { a: [1, 2, 5] }, label: "a = [1, 2, 5]" }
    ],
    good: [
`import numpy as np
a = np.array([3, 8, 5, 12, 1])
print(np.where(a >= 5, a, 0))`
    ],
    bad: [
      {
        name: "keeps values >= 4",
        code: `import numpy as np
a = np.array([3, 8, 5, 12, 1])
print(np.where(a >= 4, a, 0))`
      }
    ]
  },
  {
    key: "numpy:1",
    cases: [
      { set: { prices: [10, 1] }, label: "prices = [10, 1]" }
    ],
    good: [
`prices = [4, 7, 2]
raised = []
for p in prices:
    raised.append(p + 1)
print(raised)`
    ],
    bad: [
      {
        name: "appends 5 for every price and prints the shown list",
        code: `prices = [4, 7, 2]
raised = []
for p in prices:
    raised.append(5)
print([5, 8, 3])`
      }
    ]
  },
  {
    key: "numpy:2",
    cases: [
      { set: { a: [2, 5] }, label: "a = [2, 5]" }
    ],
    good: [
`import numpy as np
a = np.array([8, 3, 6])
print(a)
print(type(a).__name__)`
    ],
    bad: [
      {
        name: "prints the shown array and type",
        code: `import numpy as np
a = np.array([8, 3, 6])
print("[8 3 6]")
print("ndarray")`
      }
    ]
  },
  {
    key: "numpy:3",
    cases: [
      { set: { temperatures: [[1, 2], [3, 4], [5, 6]] }, label: "3 by 2 temperatures" }
    ],
    good: [
`import numpy as np
temperatures = np.array([[2, 4, 6], [8, 10, 12]])
print(temperatures.shape)
print(temperatures.ndim)`
    ],
    bad: [
      {
        name: "prints the shown shape",
        code: `import numpy as np
temperatures = np.array([[2, 4, 6], [8, 10, 12]])
_ = temperatures.shape
print("(2, 3)")
print(2)`
      }
    ]
  },
  {
    key: "numpy:4",
    cases: [
      { set: { a: [[1.0, 2.0, 3.0], [4.0, 5.0, 6.0]] }, label: "2 by 3 decimals" }
    ],
    good: [
`import numpy as np
a = np.array([[1.5, 2.5], [3.5, 4.5]])
print(a.dtype)
print(a.size)`
    ],
    bad: [
      {
        name: "prints the shown dtype and size",
        code: `import numpy as np
a = np.array([[1.5, 2.5], [3.5, 4.5]])
_ = a.dtype
print("float64")
print(4)`
      }
    ]
  },
  {
    key: "numpy:5",
    cases: [
      { set: { a: [1, 2, 3, 4, 5] }, label: "a = [1, 2, 3, 4, 5]" }
    ],
    good: [
`import numpy as np
a = np.array([9, 18, 27, 36])
print(a[1])
print(a[-2])`
    ],
    bad: [
      {
        name: "prints the shown values",
        code: `import numpy as np
a = np.array([9, 18, 27, 36])
_ = a[-2]
print(18)
print(27)`
      }
    ]
  },
  {
    key: "numpy:7",
    cases: [
      { set: { a: [1, 2, 3, 4, 5, 6] }, label: "a = [1, 2, 3, 4, 5, 6]" }
    ],
    good: [
`import numpy as np
a = np.array([5, 10, 15, 20, 25, 30])
print(a[2:5])
print(a[4:])`
    ],
    bad: [
      {
        name: "prints the shown slices",
        code: `import numpy as np
a = np.array([5, 10, 15, 20, 25, 30])
_ = a[2:5]
print("[15 20 25]")
print("[25 30]")`
      }
    ]
  },
  {
    key: "numpy:8",
    cases: [
      { set: { a: [1, 2, 3], readings: [2, 3, 4] }, label: "a = [1, 2, 3], readings = [2, 3, 4]" }
    ],
    good: [
`import numpy as np
a = np.array([6, 2, 9])
readings = np.array([4, 8, 1])
print(a + readings)
print(a * readings)`
    ],
    bad: [
      {
        name: "prints the shown answers",
        code: `import numpy as np
a = np.array([6, 2, 9])
readings = np.array([4, 8, 1])
_ = a + readings
print("[10 10 10]")
print("[24 16 9]")`
      }
    ]
  },
  {
    key: "numpy:10",
    cases: [
      { set: { a: [8, 9], levels: [1, 1] }, label: "a = [8, 9], levels = [1, 1]" }
    ],
    good: [
`import numpy as np
a = np.array([10, 20, 30])
levels = np.array([1, 2, 3])
print(a - levels)
print((a - levels).shape)`
    ],
    bad: [
      {
        name: "prints the shown answer and shape",
        code: `import numpy as np
a = np.array([10, 20, 30])
levels = np.array([1, 2, 3])
_ = a - levels
print("[ 9 18 27]")
print("(3,)")`
      }
    ]
  },
  {
    key: "numpy:16",
    cases: [
      { set: { a: [[1, 2], [3, 4], [5, 6]] }, label: "2 by 3 with other numbers" }
    ],
    good: [
`import numpy as np
a = np.array([[2, 4], [6, 8], [10, 12]])
print(a.sum(axis=0))
print(a.sum(axis=1))`
    ],
    bad: [
      {
        name: "prints the shown totals",
        code: `import numpy as np
a = np.array([[2, 4], [6, 8], [10, 12]])
_ = a.sum(axis=0)
_ = a.sum(axis=1)
print("[18 24]")
print("[ 6 14 22]")`
      }
    ]
  },
  {
    key: "numpy:17",
    cases: [
      { set: { a: [2, 4, 6, 8] }, label: "a = [2, 4, 6, 8]" }
    ],
    good: [
`import numpy as np
a = np.array([3, 6, 9, 12])
print(a.mean())
print(a.min())
print(a.max())
print(round(a.std(), 2))`
    ],
    bad: [
      {
        name: "prints the shown statistics",
        code: `import numpy as np
a = np.array([3, 6, 9, 12])
_ = a.mean()
_ = a.std()
print("7.5")
print("3")
print("12")
print("3.35")`
      }
    ]
  },
  {
    key: "numpy:21",
    cases: [
      { set: { a: [10, 20, 30, 40, 50] }, label: "a = [10, 20, 30, 40, 50]" }
    ],
    good: [
`import numpy as np
a = np.array([3, 6, 9, 12, 15])
print(a[[1, 3]])
print(a[[4, 2, 0]])`
    ],
    bad: [
      {
        name: "prints the shown picks",
        code: `import numpy as np
a = np.array([3, 6, 9, 12, 15])
_ = a[[1, 3]]
print("[ 6 12]")
print("[15 9 3]")`
      }
    ]
  },
  {
    key: "numpy:25",
    cases: [
      { set: { a: [1, 2, 3], heights: [9] }, label: "a = [1, 2, 3], heights = [9]" }
    ],
    good: [
`import numpy as np
a = np.array([5, 7])
heights = np.array([2, 9, 4])
print(np.concatenate([a, heights]))`
    ],
    bad: [
      {
        name: "prints the shown joined array",
        code: `import numpy as np
a = np.array([5, 7])
heights = np.array([2, 9, 4])
_ = np.concatenate([a, heights])
print("[5 7 2 9 4]")`
      }
    ]
  },
  {
    key: "numpy:26",
    cases: [
      { set: { a: [1, 1, 1], widths: [2, 2, 2] }, label: "a = [1, 1, 1], widths = [2, 2, 2]" }
    ],
    good: [
`import numpy as np
a = np.array([2, 4, 6])
widths = np.array([1, 3, 5])
s = np.stack([a, widths])
print(s)
print(s.shape)`
    ],
    bad: [
      {
        name: "prints the shown table and shape",
        code: `import numpy as np
a = np.array([2, 4, 6])
widths = np.array([1, 3, 5])
_ = np.stack([a, widths])
print("[[2 4 6]")
print("[1 3 5]]")
print("(2, 3)")`
      }
    ]
  },
  {
    key: "numpy:28",
    cases: [
      { set: { a: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] }, label: "a = 1 to 9 rows" }
    ],
    good: [
`import numpy as np
a = np.array([[2, 4, 6], [8, 10, 12], [14, 16, 18]])
print(a[0, 2])
print(a[2, 1])
print(a[1])`
    ],
    bad: [
      {
        name: "prints the shown cells and row",
        code: `import numpy as np
a = np.array([[2, 4, 6], [8, 10, 12], [14, 16, 18]])
_ = a[0, 2]
print(6)
print(16)
print("[ 8 10 12]")`
      }
    ]
  },
  {
    key: "numpy:34",
    cases: [
      { set: { a: [[1, 2, 3]] }, label: "1 by 3 array" }
    ],
    good: [
`import numpy as np
a = np.array([[5, 6], [7, 8]])
np.save("grid.npy", a)
depths = np.load("grid.npy")
print(depths)
print(depths.shape)`
    ],
    bad: [
      {
        name: "prints the shown saved array",
        code: `import numpy as np
a = np.array([[5, 6], [7, 8]])
np.save("grid.npy", a)
depths = np.load("grid.npy")
print("[[5 6]")
print("[7 8]]")
print("(2, 2)")`
      }
    ]
  },
  {
    key: "numpy:36",
    cases: [
      { set: { a: [2.0, 3.0] }, label: "a = [2.0, 3.0] has no NaN" }
    ],
    good: [
`import numpy as np
a = np.array([5.0, np.nan, 1.0, 4.0])
print(a)
print(a.sum())`
    ],
    bad: [
      {
        name: "prints the shown array and a fixed nan sum",
        code: `import numpy as np
a = np.array([5.0, np.nan, 1.0, 4.0])
print(a)
print("nan")`
      }
    ]
  },
  {
    key: "numpy:37",
    cases: [
      { set: { a: [1.0, 2.0] }, label: "a = [1.0, 2.0] has no missing values" }
    ],
    good: [
`import numpy as np
a = np.array([3.0, 6.0, np.nan, 9.0])
print(np.isnan(a))
print(np.isnan(a).sum())`
    ],
    bad: [
      {
        name: "prints the shown count of missing values",
        code: `import numpy as np
a = np.array([3.0, 6.0, np.nan, 9.0])
print(np.isnan(a))
print(1)`
      }
    ]
  },
  {
    key: "numpy:38",
    cases: [
      { set: { a: [1.0, 2.0, 3.0] }, label: "a = [1.0, 2.0, 3.0] has no NaN" }
    ],
    good: [
`import numpy as np
a = np.array([4.0, np.nan, 8.0, np.nan, 12.0])
clean = a[~np.isnan(a)]
print(clean)
print(clean.mean())
print(clean.size)`
    ],
    bad: [
      {
        name: "prints the shown mean and size",
        code: `import numpy as np
a = np.array([4.0, np.nan, 8.0, np.nan, 12.0])
clean = a[~np.isnan(a)]
print(clean)
print("8.0")
print(3)`
      }
    ]
  },
{
  "key": "numpy:11",
  "cases": [
    {
      "set": {
        "shape": [
          1,
          3
        ],
        "count": 5
      },
      "label": "shape = (1, 3) and count = 5"
    },
    {
      "set": {
        "shape": [
          3,
          1
        ],
        "count": 2
      },
      "label": "shape = (3, 1) and count = 2"
    }
  ],
  "good": [
    "import numpy as np\nshape = (2, 2)\ncount = 4\nprint(np.zeros(shape))\nprint(np.ones(count))"
  ],
  "bad": [
    {
      "name": "copies the shown zeros and ones output",
      "code": "import numpy as np\nshape = (2, 2)\ncount = 4\n_ = np.zeros(shape)\n_ = np.ones(count)\nprint(\"[[0. 0.]\")\nprint(\"[0. 0.]]\")\nprint(\"[1. 1. 1. 1.]\")"
    }
  ]
},
{
  "key": "numpy:13",
  "cases": [
    {
      "set": {
        "n": 7,
        "start": 1,
        "stop": 8,
        "step": 2
      },
      "label": "n = 7, start = 1, stop = 8, step = 2"
    },
    {
      "set": {
        "n": 2,
        "start": 5,
        "stop": 12,
        "step": 3
      },
      "label": "n = 2, start = 5, stop = 12, step = 3"
    }
  ],
  "good": [
    "import numpy as np\nn = 4\nstart = 2\nstop = 11\nstep = 3\nprint(np.arange(n))\nprint(np.arange(start, stop, step))"
  ],
  "bad": [
    {
      "name": "copies the shown ranges",
      "code": "import numpy as np\nn = 4\nstart = 2\nstop = 11\nstep = 3\n_ = np.arange(n)\n_ = np.arange(start, stop, step)\nprint(\"[0 1 2 3]\")\nprint(\"[2 5 8]\")"
    }
  ]
},
{
  "key": "numpy:14",
  "cases": [
    {
      "set": {
        "start": 1,
        "stop": 5,
        "count": 3
      },
      "label": "start = 1, stop = 5, count = 3"
    },
    {
      "set": {
        "start": 2,
        "stop": 10,
        "count": 4
      },
      "label": "start = 2, stop = 10, count = 4"
    }
  ],
  "good": [
    "import numpy as np\nstart = 0\nstop = 4\ncount = 5\nprint(np.linspace(start, stop, count))"
  ],
  "bad": [
    {
      "name": "copies the shown spaced values",
      "code": "import numpy as np\nstart = 0\nstop = 4\ncount = 5\n_ = np.linspace(start, stop, count)\nprint(\"[0. 1. 2. 3. 4.]\")"
    }
  ]
},
{
  "key": "numpy:15",
  "cases": [
    {
      "set": {
        "rows": 2,
        "cols": 4
      },
      "label": "rows = 2 and cols = 4"
    },
    {
      "set": {
        "n": 12,
        "rows": 3,
        "cols": 4
      },
      "label": "n = 12, rows = 3 and cols = 4"
    }
  ],
  "good": [
    "import numpy as np\nn = 8\nrows = 4\ncols = 2\na = np.arange(n).reshape(rows, cols)\nprint(a)\nprint(a.shape)"
  ],
  "bad": [
    {
      "name": "copies the shown array and shape",
      "code": "import numpy as np\nn = 8\nrows = 4\ncols = 2\na = np.arange(n).reshape(rows, cols)\nprint(\"[[0 1]\")\nprint(\"[2 3]\")\nprint(\"[4 5]\")\nprint(\"[6 7]]\")\nprint(\"(4, 2)\")"
    }
  ]
},
{
  "key": "numpy:22",
  "cases": [
    {
      "set": {
        "a": [
          1,
          9,
          3,
          7
        ]
      },
      "label": "a = [1, 9, 3, 7]"
    },
    {
      "set": {
        "a": [
          10,
          0,
          5
        ]
      },
      "label": "a = [10, 0, 5]"
    }
  ],
  "good": [
    "import numpy as np\na = np.array([9, 2, 7, 4, 11])\nprint(np.sort(a))\nprint(a)"
  ],
  "bad": [
    {
      "name": "copies the shown sorted output",
      "code": "import numpy as np\na = np.array([9, 2, 7, 4, 11])\n_ = np.sort(a)\nprint(\"[ 2  4  7  9 11]\")\nprint(\"[ 9  2  7  4 11]\")"
    }
  ]
},
{
  "key": "numpy:23",
  "cases": [
    {
      "set": {
        "a": [
          5,
          2,
          8,
          1
        ]
      },
      "label": "a = [5, 2, 8, 1]"
    },
    {
      "set": {
        "a": [
          3,
          1,
          2
        ]
      },
      "label": "a = [3, 1, 2]"
    }
  ],
  "good": [
    "import numpy as np\na = np.array([40, 10, 30, 20])\nprint(np.argsort(a))\nprint(a[np.argsort(a)])"
  ],
  "bad": [
    {
      "name": "copies the shown order and values",
      "code": "import numpy as np\na = np.array([40, 10, 30, 20])\n_ = np.argsort(a)\nprint(\"[1 3 2 0]\")\nprint(\"[10 20 30 40]\")"
    }
  ]
},
{
  "key": "numpy:27",
  "cases": [
    {
      "set": {
        "seed": 11,
        "count": 6
      },
      "label": "seed = 11 and count = 6"
    },
    {
      "set": {
        "seed": 3,
        "low": 2,
        "high": 9,
        "count": 5
      },
      "label": "seed = 3, low = 2, high = 9, count = 5"
    }
  ],
  "good": [
    "import numpy as np\nseed = 7\nlow = 0\nhigh = 10\ncount = 4\nrng = np.random.default_rng(seed)\nprint(rng.integers(low, high, count))"
  ],
  "bad": [
    {
      "name": "copies the shown seeded numbers",
      "code": "import numpy as np\nseed = 7\nlow = 0\nhigh = 10\ncount = 4\nrng = np.random.default_rng(seed)\n_ = rng.integers(low, high, count)\nprint(\"[9 6 6 8]\")"
    }
  ]
},
{
  "key": "numpy:32",
  "cases": [
    {
      "set": {
        "rows": "8,1\n4,9\n6,2"
      },
      "label": "rows = three lines 8,1 and 4,9 and 6,2"
    },
    {
      "set": {
        "rows": "10,3\n5,7"
      },
      "label": "rows = two lines 10,3 and 5,7"
    }
  ],
  "good": [
    "import numpy as np\nrows = \"5,2\\n7,3\"\nwith open(\"temps.csv\", \"w\") as f:\n    f.write(rows)\nprint(np.loadtxt(\"temps.csv\", delimiter=\",\", dtype=int))"
  ],
  "bad": [
    {
      "name": "copies the shown CSV array",
      "code": "import numpy as np\nrows = \"5,2\\n7,3\"\nwith open(\"temps.csv\", \"w\") as f:\n    f.write(rows)\n_ = np.loadtxt(\"temps.csv\", delimiter=\",\", dtype=int)\nprint(\"[[5 2]\")\nprint(\"[7 3]]\")"
    }
  ]
},
{
  "key": "numpy:33",
  "cases": [
    {
      "set": {
        "a": [
          7,
          1,
          9
        ]
      },
      "call": "print(np.load(\"scores.npy\").tolist())",
      "label": "a = [7, 1, 9], then load the saved array"
    },
    {
      "set": {
        "a": [
          2,
          4,
          6,
          8
        ]
      },
      "call": "print(np.load(\"scores.npy\").tolist())",
      "label": "a = [2, 4, 6, 8], then load the saved array"
    }
  ],
  "good": [
    "import numpy as np\na = np.array([4, 8, 12])\nnp.save(\"scores.npy\", a)\nprint(\"saved\")"
  ],
  "bad": [
    {
      "name": "saves the shown array instead of a",
      "code": "import numpy as np\na = np.array([4, 8, 12])\nnp.save(\"scores.npy\", np.array([4, 8, 12]))\nprint(\"saved\")"
    }
  ]
}
];
