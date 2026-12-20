const P39 =
  'import numpy as np\nhours = np.array([1, 2, 3, 4, 5, 6])\npassed = np.array([False, False, False, True, True, True])\npredicted = hours >= 3\naccuracy = (predicted == passed).mean()\nprint("hours:", hours)\nprint("passed:", passed)\nprint("predicted:", predicted)\nprint("accuracy:", accuracy)\nprint("next: a model learns this rule from data")';

const P39_BAD1 =
  'import numpy as np\nhours = np.array([1, 2, 3, 4, 5, 6])\npassed = np.array([False, False, False, True, True, True])\npredicted = (hours >= 3) & (hours <= 6)\naccuracy = (predicted == passed).mean()\nprint("hours:", hours)\nprint("passed:", passed)\nprint("predicted:", predicted)\nprint("accuracy:", accuracy)\nprint("next: a model learns this rule from data")';

const P39_BAD2 =
  'import numpy as np\nhours = np.array([1, 2, 3, 4, 5, 6])\npassed = np.array([False, False, False, True, True, True])\npredicted = np.array([False, False, True, True, True, True])\naccuracy = (predicted == passed).mean()\nprint("hours:", hours)\nprint("passed:", passed)\nprint("predicted:", predicted)\nprint("accuracy:", accuracy)\nprint("next: a model learns this rule from data")';

const P1 =
  'outcomes = ["tea", "coffee", "tea", "water", "tea", "juice"]\n' +
  'can_happen = outcomes.count("tea")\n' +
  'total = len(outcomes)\n' +
  'print("can happen:", can_happen)\n' +
  'print("out of:", total)\n' +
  'print("probability:", can_happen / total)';

const P1_BAD =
  'outcomes = ["tea", "coffee", "tea", "water", "tea", "juice"]\n' +
  'can_happen = outcomes.count("tea")\n' +
  'total = len(outcomes)\n' +
  'print("can happen:", 3)\n' +
  'print("out of:", 6)\n' +
  'print("probability:", 0.5)';

const P2 =
  'dice = 10\n' +
  'impossible = 0 / dice\n' +
  'maybe = 7 / dice\n' +
  'certain = 10 / dice\n' +
  'print("impossible:", impossible)\n' +
  'print("maybe:", maybe)\n' +
  'print("certain:", certain)\n' +
  'print("maybe is more likely:", maybe > impossible)';

const P2_BAD =
  'dice = 10\n' +
  'impossible = 0 / dice\n' +
  'maybe = 7 / dice\n' +
  'certain = 10 / dice\n' +
  'more = maybe > impossible\n' +
  'print("impossible:", 0.0)\n' +
  'print("maybe:", 0.7)\n' +
  'print("certain:", 1.0)\n' +
  'print("maybe is more likely:", True)';

const P14 =
  'pairs = []\n' +
  'for a in ["H", "T"]:\n' +
  '    for b in ["H", "T"]:\n' +
  '        pairs.append((a + b).lower())\n' +
  'mixed = pairs.count("ht")\n' +
  'print("outcomes:", pairs)\n' +
  'print("mixed:", mixed, "of", len(pairs))\n' +
  'print("chance:", mixed / len(pairs))';

const P14_BAD =
  'pairs = []\n' +
  'for a in ["H", "T"]:\n' +
  '    for b in ["H", "T"]:\n' +
  '        pairs.append((a + b).lower())\n' +
  'print("outcomes:", [\'hh\', \'ht\', \'th\', \'tt\'])\n' +
  'print("mixed: 1 of 4")\n' +
  'print("chance: 0.25")';

const P15 =
  'p_tail = 0.5\n' +
  'p_six = 1 / 6\n' +
  'p_two_tails = p_tail * p_tail\n' +
  'p_tail_and_six = p_tail * p_six\n' +
  'print("two tails:", p_two_tails)\n' +
  'print("tail and six:", round(p_tail_and_six, 3))';

const P15_BAD =
  'p_tail = 0.5\n' +
  'p_six = 1 / 6\n' +
  'p_two_tails = p_tail * p_tail\n' +
  'p_tail_and_six = p_tail * p_six\n' +
  'print("two tails:", 0.25)\n' +
  'print("tail and six:", 0.083)';

const P16 =
  'p_two = 1 / 6\n' +
  'p_five = 1 / 6\n' +
  'p_either = p_two + p_five\n' +
  'print("a 2 or a 5:", round(p_either, 3))\n' +
  'print("as a fraction: 2 / 6")';

const P16_BAD =
  'p_two = 1 / 6\n' +
  'p_five = 1 / 6\n' +
  'p_either = p_two + p_five\n' +
  'print("a 2 or a 5:", 0.333)\n' +
  'print("as a fraction: 2 / 6")';

const P17 =
  'p_red = 26 / 52\n' +
  'p_ace = 4 / 52\n' +
  'p_both = 2 / 52\n' +
  'p_either = p_red + p_ace - p_both\n' +
  'print("rust or ace:", round(p_either, 3))\n' +
  'print("as a fraction: 28 / 52")';

const P17_BAD =
  'p_red = 26 / 52\n' +
  'p_ace = 4 / 52\n' +
  'p_both = 2 / 52\n' +
  'p_either = p_red + p_ace - p_both\n' +
  'print("rust or ace:", 0.538)\n' +
  'print("as a fraction: 28 / 52")';

const P29 =
  'import numpy as np\n' +
  'rng = np.random.default_rng(11)\n' +
  'population = rng.integers(50, 111, size=80000)\n' +
  'small_means = []\n' +
  'big_means = []\n' +
  'for _ in range(150):\n' +
  '    small_means.append(rng.choice(population, size=8).mean())\n' +
  '    big_means.append(rng.choice(population, size=400).mean())\n' +
  'small = np.array(small_means)\n' +
  'big = np.array(big_means)\n' +
  'print("small spread:", round(small.std(), 3))\n' +
  'print("big spread:", round(big.std(), 3))\n' +
  'print("small is wider:", small.std() > big.std())';

const P29_BAD_HARDCODED =
  'import numpy as np\n' +
  'rng = np.random.default_rng(11)\n' +
  'population = rng.integers(50, 111, size=80000)\n' +
  'small_means = []\n' +
  'big_means = []\n' +
  'for _ in range(150):\n' +
  '    small_means.append(rng.choice(population, size=8).mean())\n' +
  '    big_means.append(rng.choice(population, size=400).mean())\n' +
  'small = np.array(small_means)\n' +
  'big = np.array(big_means)\n' +
  'small.std()\n' +
  'big.std()\n' +
  'print("small spread: 5.625")\n' +
  'print("big spread: 0.837")\n' +
  'print("small is wider: true")';

const P29_BAD_BOOL =
  'import numpy as np\n' +
  'rng = np.random.default_rng(11)\n' +
  'population = rng.integers(50, 111, size=80000)\n' +
  'small_means = []\n' +
  'big_means = []\n' +
  'for _ in range(150):\n' +
  '    small_means.append(rng.choice(population, size=8).mean())\n' +
  '    big_means.append(rng.choice(population, size=400).mean())\n' +
  'small = np.array(small_means)\n' +
  'big = np.array(big_means)\n' +
  'print("small spread:", round(small.std(), 3))\n' +
  'print("big spread:", round(big.std(), 3))\n' +
  'print("small is wider:", True)';

export const SPECS = [
  {
    key: "probability:39",
    cases: [
      { set: { passed: [true, true, true, false, false, false] }, label: "passed = [true, true, true, false, false, false]" },
      { set: { hours: [4, 4, 3, 7, 7, 7] }, label: "hours = [4, 4, 3, 7, 7, 7]" },
      { set: { hours: [2, 2, 2, 3, 3, 3] }, label: "hours = [2, 2, 2, 3, 3, 3]" }
    ],
    good: [P39],
    bad: [
      { name: "caps the rule at 6 hours", code: P39_BAD1 },
      { name: "prints fixed predictions", code: P39_BAD2 }
    ]
  },
  {
    key: "probability:1",
    cases: [
      { set: { outcomes: ["tea", "tea", "coffee"] }, label: "outcomes = [tea, tea, coffee]" },
      { set: { outcomes: ["coffee", "water"] }, label: "outcomes = [coffee, water]" }
    ],
    good: [P1],
    bad: [{ name: "prints the default counts", code: P1_BAD }]
  },
  {
    key: "probability:2",
    cases: [
      { set: { dice: 20 }, label: "dice = 20" },
      { set: { impossible: 0.9 }, label: "impossible = 0.9" }
    ],
    good: [P2],
    bad: [{ name: "prints fixed chances and comparison", code: P2_BAD }]
  },
  {
    key: "probability:14",
    cases: [{ set: { pairs: ["xx"] }, label: "pairs starts with one existing item" }],
    good: [P14],
    bad: [{ name: "prints the default pair count", code: P14_BAD }]
  },
  {
    key: "probability:15",
    cases: [
      { set: { p_tail: 0.25, p_six: 0.5 }, label: "p_tail = 0.25 and p_six = 0.5" },
      { set: { p_tail: 0.8, p_six: 0.25 }, label: "p_tail = 0.8 and p_six = 0.25" }
    ],
    good: [P15],
    bad: [{ name: "prints the default chances", code: P15_BAD }]
  },
  {
    key: "probability:16",
    cases: [
      { set: { p_two: 0.5, p_five: 0.25 }, label: "p_two = 0.5 and p_five = 0.25" },
      { set: { p_two: 0.1, p_five: 0.2 }, label: "p_two = 0.1 and p_five = 0.2" }
    ],
    good: [P16],
    bad: [{ name: "prints the default total", code: P16_BAD }]
  },
  {
    key: "probability:17",
    cases: [
      { set: { p_red: 0.5, p_ace: 0.25, p_both: 0.0 }, label: "p_red = 0.5, p_ace = 0.25, p_both = 0.0" },
      { set: { p_red: 0.25, p_ace: 0.25, p_both: 0.25 }, label: "p_red = 0.25, p_ace = 0.25, p_both = 0.25" }
    ],
    good: [P17],
    bad: [{ name: "prints the default total", code: P17_BAD }]
  },
  {
    key: "probability:29",
    cases: [
      { set: { small_means: [0, 100, 0, 100] }, label: "small_means has four wide values first" },
      { set: { big_means: [0, 2000, -2000, 1000] }, label: "big_means has four huge values first" }
    ],
    good: [P29],
    bad: [
      { name: "prints the default spreads", code: P29_BAD_HARDCODED },
      { name: "hardcodes the wider check as true", code: P29_BAD_BOOL }
    ]
  },
{
  "key": "probability:3",
  "cases": [
    {
      "set": {
        "pick": [
          "red",
          "green",
          "blue"
        ]
      },
      "label": "the choices are red, green and blue"
    },
    {
      "set": {
        "pick": [
          "blue",
          "red",
          "green"
        ]
      },
      "label": "the choices are blue, red and green"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(4)\npick = rng.choice([\"scarlet\", \"green\", \"teal\"])\nprint(\"pick:\", pick)"
  ],
  "bad": [
    {
      "name": "prints the default pick",
      "code": "import numpy as np\nrng = np.random.default_rng(4)\npick = rng.choice([\"scarlet\", \"green\", \"teal\"])\nprint(\"pick:\", \"teal\")"
    }
  ]
},
{
  "key": "probability:4",
  "cases": [
    {
      "set": {
        "coin": [
          "tails",
          "heads"
        ]
      },
      "label": "the two sides are swapped"
    },
    {
      "set": {
        "coin": [
          "heads",
          "heads"
        ]
      },
      "label": "both sides are heads"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(5)\ncoin = rng.choice([\"heads\", \"tails\"])\nprint(\"coin:\", coin)"
  ],
  "bad": [
    {
      "name": "prints the default coin",
      "code": "import numpy as np\nrng = np.random.default_rng(5)\ncoin = rng.choice([\"heads\", \"tails\"])\nprint(\"coin:\", \"tails\")"
    }
  ]
},
{
  "key": "probability:5",
  "cases": [
    {
      "set": {
        "die": [
          4,
          5,
          6,
          1,
          2,
          3
        ]
      },
      "label": "the faces are rotated"
    },
    {
      "set": {
        "die": [
          6,
          5,
          4,
          3,
          2,
          1
        ]
      },
      "label": "the faces are reversed"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(6)\ndie = rng.choice([1, 2, 3, 4, 5, 6])\nprint(\"die:\", die)"
  ],
  "bad": [
    {
      "name": "prints the default face",
      "code": "import numpy as np\nrng = np.random.default_rng(6)\ndie = rng.choice([1, 2, 3, 4, 5, 6])\nprint(\"die:\", 3)"
    }
  ]
},
{
  "key": "probability:7",
  "cases": [
    {
      "set": {
        "coins": [
          "heads",
          "heads",
          "heads",
          "tails"
        ]
      },
      "label": "three of every four choices are heads"
    },
    {
      "set": {
        "coins": [
          "heads",
          "tails"
        ]
      },
      "label": "the usual two choices"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(11)\ncoins = rng.choice([\"heads\", \"tails\"], size=1000)\nheads = (coins == \"heads\").sum()\ntails = (coins == \"tails\").sum()\nprint(\"heads:\", heads)\nprint(\"tails:\", tails)\nprint(\"total:\", len(coins))"
  ],
  "bad": [
    {
      "name": "prints the default counts",
      "code": "import numpy as np\nrng = np.random.default_rng(11)\ncoins = rng.choice([\"heads\", \"tails\"], size=1000)\nheads = (coins == \"heads\").sum()\ntails = (coins == \"tails\").sum()\n_h = (coins == \"heads\").sum()\n_t = (coins == \"tails\").sum()\n_n = len(coins)\nprint(\"heads:\", 507)\nprint(\"tails:\", 493)\nprint(\"total:\", 1000)"
    }
  ]
},
{
  "key": "probability:8",
  "cases": [
    {
      "set": {
        "dice": [
          1,
          1,
          1,
          2,
          2,
          3,
          4,
          5,
          6
        ]
      },
      "label": "the dice are loaded towards 1"
    },
    {
      "set": {
        "dice": [
          6,
          5,
          4,
          3,
          2,
          1
        ]
      },
      "label": "the six faces are reversed"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(5)\ndice = rng.choice([1, 2, 3, 4, 5, 6], size=1000)\nfor face in range(1, 7):\n    print(face, (dice == face).sum())"
  ],
  "bad": [
    {
      "name": "prints the default face counts",
      "code": "import numpy as np\nrng = np.random.default_rng(5)\ndice = rng.choice([1, 2, 3, 4, 5, 6], size=1000)\ndefaults = {1: 167, 2: 175, 3: 177, 4: 161, 5: 161, 6: 159}\nfor face in range(1, 7):\n    _count = (dice == face).sum()\n    print(face, defaults[face])"
    }
  ]
},
{
  "key": "probability:9",
  "cases": [
    {
      "set": {
        "flips": [
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "tails",
          "tails",
          "tails"
        ]
      },
      "label": "seven heads and three tails"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(11)\nflips = rng.choice([\"heads\", \"tails\"], size=10)\nshare = (flips == \"heads\").sum() / 10\nprint(\"heads share:\", share)\nprint(\"difference from 0.5:\", round(abs(share - 0.5), 2))"
  ],
  "bad": [
    {
      "name": "prints the default share and gap",
      "code": "import numpy as np\nrng = np.random.default_rng(11)\nflips = rng.choice([\"heads\", \"tails\"], size=10)\nshare = (flips == \"heads\").sum() / 10\ngap = abs(share - 0.5)\nprint(\"heads share:\", 0.6)\nprint(\"difference from 0.5:\", 0.1)"
    }
  ]
},
{
  "key": "probability:10",
  "cases": [
    {
      "set": {
        "flips": [
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "tails",
          "tails"
        ]
      },
      "label": "eight of every ten choices are heads"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(11)\nflips = rng.choice([\"heads\", \"tails\"], size=1000)\nshare = (flips == \"heads\").sum() / 1000\nprint(\"heads share:\", round(share, 3))\nprint(\"difference from 0.5:\", round(abs(share - 0.5), 3))\nprint(\"close:\", abs(share - 0.5) < 0.05)"
  ],
  "bad": [
    {
      "name": "prints the default steady numbers",
      "code": "import numpy as np\nrng = np.random.default_rng(11)\nflips = rng.choice([\"heads\", \"tails\"], size=1000)\nshare = (flips == \"heads\").sum() / 1000\ngap = abs(share - 0.5)\nclose = abs(share - 0.5) < 0.05\nprint(\"heads share:\", 0.507)\nprint(\"difference from 0.5:\", 0.007)\nprint(\"close:\", True)"
    }
  ]
},
{
  "key": "probability:19",
  "cases": [
    {
      "set": {
        "trained": [
          "yes",
          "yes"
        ]
      },
      "label": "everyone trained"
    },
    {
      "set": {
        "trained": [
          "no",
          "no"
        ]
      },
      "label": "nobody trained"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(9)\ntrained = rng.choice([\"yes\", \"no\"], size=300, p=[0.6, 0.4])\npassed = np.where(trained == \"yes\", rng.random(300) < 0.75, rng.random(300) < 0.35)\nyes = trained == \"yes\"\nprint(\"trained:\", yes.sum())\nprint(\"trained and passed:\", (yes & passed).sum())\nprint(\"chance pass given trained:\", round((yes & passed).sum() / yes.sum(), 3))"
  ],
  "bad": [
    {
      "name": "prints the default conditional counts",
      "code": "import numpy as np\nrng = np.random.default_rng(9)\ntrained = rng.choice([\"yes\", \"no\"], size=300, p=[0.6, 0.4])\npassed = np.where(trained == \"yes\", rng.random(300) < 0.75, rng.random(300) < 0.35)\nyes = trained == \"yes\"\n_a = yes.sum()\n_b = (yes & passed).sum()\n_c = _b / _a\nprint(\"trained:\", 177)\nprint(\"trained and passed:\", 138)\nprint(\"chance pass given trained:\", 0.78)"
    }
  ]
},
{
  "key": "probability:20",
  "cases": [
    {
      "set": {
        "trained": [
          "yes",
          "yes"
        ]
      },
      "label": "everyone trained"
    },
    {
      "set": {
        "trained": [
          "no",
          "no"
        ]
      },
      "label": "nobody trained"
    }
  ],
  "good": [
    "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(9)\ntrained = rng.choice([\"yes\", \"no\"], size=300, p=[0.6, 0.4])\npassed = np.where(trained == \"yes\", rng.random(300) < 0.75, rng.random(300) < 0.35)\ncoins = pd.DataFrame({\"trained\": trained, \"passed\": passed})\nprint(pd.crosstab(coins[\"trained\"], coins[\"passed\"]))"
  ],
  "bad": [
    {
      "name": "prints the default table",
      "code": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(9)\ntrained = rng.choice([\"yes\", \"no\"], size=300, p=[0.6, 0.4])\npassed = np.where(trained == \"yes\", rng.random(300) < 0.75, rng.random(300) < 0.35)\ncoins = pd.DataFrame({\"trained\": trained, \"passed\": passed})\n_t = pd.crosstab(coins[\"trained\"], coins[\"passed\"])\nprint(\"passed false true\\ntrained\\nno 79 44\\nyes 39 138\")"
    }
  ]
},
{
  "key": "probability:21",
  "cases": [
    {
      "set": {
        "trained": [
          "yes",
          "yes"
        ]
      },
      "label": "everyone trained"
    },
    {
      "set": {
        "trained": [
          "no",
          "no"
        ]
      },
      "label": "nobody trained"
    }
  ],
  "good": [
    "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(9)\ntrained = rng.choice([\"yes\", \"no\"], size=300, p=[0.6, 0.4])\npassed = np.where(trained == \"yes\", rng.random(300) < 0.75, rng.random(300) < 0.35)\ncards = pd.DataFrame({\"trained\": trained, \"passed\": passed})\nsome = cards[cards[\"trained\"] == \"yes\"]\nprint(\"trained rows:\", len(some))\nprint(\"pass chance:\", round(some[\"passed\"].mean(), 3))\nprint(\"all rows chance:\", round(cards[\"passed\"].mean(), 3))"
  ],
  "bad": [
    {
      "name": "prints the default chances",
      "code": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(9)\ntrained = rng.choice([\"yes\", \"no\"], size=300, p=[0.6, 0.4])\npassed = np.where(trained == \"yes\", rng.random(300) < 0.75, rng.random(300) < 0.35)\ncards = pd.DataFrame({\"trained\": trained, \"passed\": passed})\nsome = cards[cards[\"trained\"] == \"yes\"]\n_n = len(some)\n_p = some[\"passed\"].mean()\n_a = cards[\"passed\"].mean()\nprint(\"trained rows:\", 177)\nprint(\"pass chance:\", 0.78)\nprint(\"all rows chance:\", 0.607)"
    }
  ]
},
{
  "key": "probability:32",
  "cases": [
    {
      "set": {
        "means": [
          100,
          100,
          100
        ]
      },
      "label": "the first means are 100"
    },
    {
      "set": {
        "means": [
          0,
          400
        ]
      },
      "label": "the first means are 0 and 400"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport numpy as np\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(11)\npopulation = rng.integers(50, 111, size=80000)\nmeans = []\nfor _ in range(250):\n    means.append(rng.choice(population, size=25).mean())\nplt.figure()\nplt.hist(means, bins=20)\nplt.savefig(\"means-hist.png\")\nplt.close()\nprint(\"true mean:\", round(population.mean(), 2))\nprint(\"mean of sample means:\", round(np.mean(means), 2))\nprint(\"saved means-hist.png\")"
  ],
  "bad": [
    {
      "name": "prints the default mean of means",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport numpy as np\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(11)\npopulation = rng.integers(50, 111, size=80000)\nmeans = []\nfor _ in range(250):\n    means.append(rng.choice(population, size=25).mean())\nplt.figure()\nplt.hist(means, bins=20)\nplt.savefig(\"means-hist.png\")\nplt.close()\nprint(\"true mean:\", round(population.mean(), 2))\n_m = np.mean(means)\nprint(\"mean of sample means:\", 80.38)\nprint(\"saved means-hist.png\")"
    }
  ]
},
{
  "key": "probability:33",
  "cases": [
    {
      "set": {
        "small_means": [
          0,
          400
        ],
        "big_means": [
          50,
          50
        ]
      },
      "label": "the small means start wide"
    },
    {
      "set": {
        "big_means": [
          0,
          400
        ]
      },
      "label": "the big means start wide"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport numpy as np\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(11)\npopulation = rng.integers(50, 111, size=80000)\nsmall_means = []\nbig_means = []\nfor _ in range(250):\n    small_means.append(rng.choice(population, size=8).mean())\n    big_means.append(rng.choice(population, size=400).mean())\nfig, axes = plt.subplots(1, 2)\naxes[0].hist(small_means, bins=15)\naxes[1].hist(big_means, bins=15)\nfig.savefig(\"means-side.png\")\nplt.close(fig)\nprint(\"small spread:\", round(np.std(small_means), 2))\nprint(\"big spread:\", round(np.std(big_means), 2))\nprint(\"saved means-side.png\")"
  ],
  "bad": [
    {
      "name": "prints the default spreads",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport numpy as np\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(11)\npopulation = rng.integers(50, 111, size=80000)\nsmall_means = []\nbig_means = []\nfor _ in range(250):\n    small_means.append(rng.choice(population, size=8).mean())\n    big_means.append(rng.choice(population, size=400).mean())\nfig, axes = plt.subplots(1, 2)\naxes[0].hist(small_means, bins=15)\naxes[1].hist(big_means, bins=15)\nfig.savefig(\"means-side.png\")\nplt.close(fig)\n_s = np.std(small_means)\n_b = np.std(big_means)\nprint(\"small spread:\", 5.91)\nprint(\"big spread:\", 0.86)\nprint(\"saved means-side.png\")"
    }
  ]
},
{
  "key": "probability:36",
  "cases": [
    {
      "set": {
        "means": [
          1000,
          1000,
          1000
        ]
      },
      "label": "the first means are 1000"
    },
    {
      "set": {
        "means": [
          0,
          200
        ]
      },
      "label": "the first means are 0 and 200"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(11)\npopulation = rng.integers(50, 111, size=8000)\nmeans = []\nfor _ in range(400):\n    means.append(rng.choice(population, size=40).mean())\ntrue_mean = population.mean()\nprint(\"true mean:\", round(true_mean, 2))\nprint(\"mean of means:\", round(np.mean(means), 2))\nprint(\"close:\", abs(np.mean(means) - true_mean) < 0.5)"
  ],
  "bad": [
    {
      "name": "prints the default mean and close check",
      "code": "import numpy as np\nrng = np.random.default_rng(11)\npopulation = rng.integers(50, 111, size=8000)\nmeans = []\nfor _ in range(400):\n    means.append(rng.choice(population, size=40).mean())\ntrue_mean = population.mean()\nprint(\"true mean:\", round(true_mean, 2))\n_m = np.mean(means)\n_c = abs(np.mean(means) - true_mean) < 0.5\nprint(\"mean of means:\", 79.89)\nprint(\"close:\", True)"
    }
  ]
},
{
  "key": "probability:37",
  "cases": [
    {
      "set": {
        "small": [
          1000,
          1000,
          1000
        ],
        "big": [
          0,
          2000,
          0,
          2000,
          0,
          2000,
          0,
          2000,
          0,
          2000
        ]
      },
      "label": "the big means start wide"
    },
    {
      "set": {
        "small": [
          0,
          2000,
          0,
          2000,
          0,
          2000,
          0,
          2000,
          0,
          2000
        ],
        "big": [
          80,
          80
        ]
      },
      "label": "the small means start wide"
    }
  ],
  "good": [
    "import numpy as np\nrng = np.random.default_rng(11)\npopulation = np.repeat(np.arange(50, 111), 150)\nsmall = []\nbig = []\nfor _ in range(100):\n    small.append(rng.choice(population, size=8).mean())\n    big.append(rng.choice(population, size=400).mean())\nnoise_shrinks = np.std(small) > np.std(big)\nbias_stays = abs(population[:3600].mean() - population.mean()) > 5\nprint(\"fair small spread:\", round(np.std(small), 2))\nprint(\"fair big spread:\", round(np.std(big), 2))\nprint(\"noise shrinks with size:\", noise_shrinks)\nprint(\"bias stays with size:\", bias_stays)"
  ],
  "bad": [
    {
      "name": "prints the default spreads and checks",
      "code": "import numpy as np\nrng = np.random.default_rng(11)\npopulation = np.repeat(np.arange(50, 111), 150)\nsmall = []\nbig = []\nfor _ in range(100):\n    small.append(rng.choice(population, size=8).mean())\n    big.append(rng.choice(population, size=400).mean())\n_ns = np.std(small) > np.std(big)\n_bs = abs(population[:3600].mean() - population.mean()) > 5\nprint(\"fair small spread:\", 6.68)\nprint(\"fair big spread:\", 0.86)\nprint(\"noise shrinks with size:\", True)\nprint(\"bias stays with size:\", True)"
    }
  ]
},
{
  "key": "probability:38",
  "cases": [
    {
      "set": {
        "flips": [
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "heads",
          "tails",
          "tails"
        ]
      },
      "label": "eight of every ten coins are heads"
    },
    {
      "set": {
        "plays": [
          5,
          20,
          30
        ]
      },
      "label": "the prizes are 5, 20 and 30"
    },
    {
      "set": {
        "small_means": [
          0,
          400
        ],
        "big_means": [
          50,
          50
        ]
      },
      "label": "the small means start wide"
    },
    {
      "set": {
        "big_means": [
          0,
          400
        ]
      },
      "label": "the big means start wide"
    }
  ],
  "good": [
    "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport numpy as np\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(11)\nflips = rng.choice([\"heads\", \"tails\"], size=1000)\nprint(\"heads share:\", round((flips == \"heads\").sum() / 1000, 3))\nexpected = 5 * 0.4 + 15 * 0.4 + 25 * 0.2\nprobs = [0.4, 0.4, 0.2]\nplays = rng.choice([5, 15, 25], size=10000, p=probs)\nprint(\"expected by hand:\", expected, \"simulated:\", round(plays.mean(), 2))\npopulation = rng.integers(50, 111, size=80000)\nsmall_means = []\nbig_means = []\nfor _ in range(200):\n    small_means.append(rng.choice(population, size=10).mean())\n    big_means.append(rng.choice(population, size=500).mean())\nplt.figure()\nplt.hist(big_means, bins=15)\nplt.savefig(\"prob-recap.png\")\nplt.close()\nprint(\"small spread:\", round(np.std(small_means), 2))\nprint(\"big spread:\", round(np.std(big_means), 2))\nprint(\"saved prob-recap.png\")"
  ],
  "bad": [
    {
      "name": "prints the default recap numbers",
      "code": "import os, tempfile\nos.chdir(tempfile.mkdtemp())\nimport numpy as np\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(11)\nflips = rng.choice([\"heads\", \"tails\"], size=1000)\nprint(\"heads share:\", round((flips == \"heads\").sum() / 1000, 3))\nexpected = 5 * 0.4 + 15 * 0.4 + 25 * 0.2\nprobs = [0.4, 0.4, 0.2]\nplays = rng.choice([5, 15, 25], size=10000, p=probs)\nprint(\"expected by hand:\", expected, \"simulated:\", round(plays.mean(), 2))\npopulation = rng.integers(50, 111, size=80000)\nsmall_means = []\nbig_means = []\nfor _ in range(200):\n    small_means.append(rng.choice(population, size=10).mean())\n    big_means.append(rng.choice(population, size=500).mean())\nplt.figure()\nplt.hist(big_means, bins=15)\nplt.savefig(\"prob-recap.png\")\nplt.close()\n_s = np.std(small_means)\n_b = np.std(big_means)\nprint(\"small spread:\", 5.91)\nprint(\"big spread:\", 0.82)\nprint(\"saved prob-recap.png\")"
    }
  ]
}
];
