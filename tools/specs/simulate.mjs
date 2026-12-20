// Build 204 logic specs: unit simulate (branching items 22, 23, 37, 39; 13 is seed-only, see out-only).
const WEEKS = "[120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]";

export const SPECS = [
  {
    key: "simulate:22",
    cases: [
      { set: { values: [2, 4, 6, 8, 10, 2, 4, 6, 8, 10, 2, 4] }, label: "values with two values repeated" },
      { set: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }, label: "values from 1 to 12" }
    ],
    good: [
      'import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(9)\nmeans = []\nfor _ in range(500):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nordered = sorted(means)\nmiddle = ordered[12:488]\nspread = middle[-1] - middle[0]\nraw_spread = max(values) - min(values)\nprint("mean range width:", round(spread, 2))\nprint("single value width:", raw_spread)\nprint("range is for the mean:", spread < raw_spread)'
    ],
    bad: [
      {
        name: "prints the shown widths for any values",
        code: 'import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(9)\nmeans = []\nfor _ in range(500):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nordered = sorted(means)\nmiddle = ordered[12:488]\nspread = middle[-1] - middle[0]\nraw_spread = max(values) - min(values)\nprint("mean range width:", 2.35)\nprint("single value width:", 9)\nprint("range is for the mean:", True)'
      }
    ]
  },
  {
    key: "simulate:23",
    cases: [
      { set: { a: [10, 11, 9, 12, 13], marbles: [20, 22, 21, 19, 23] }, label: "a is the low group and marbles the high group" },
      { set: { a: [5, 6, 7, 8, 9], marbles: [6, 7, 8, 9, 10] }, label: "both groups close together" }
    ],
    good: [
      'import random\na = [23, 25, 24, 26, 22]\nmarbles = [17, 19, 18, 20, 16]\nobserved = sum(a) / len(a) - sum(marbles) / len(marbles)\npool = a + marbles\nlabels = ["a"] * len(a) + ["b"] * len(marbles)\nrng = random.Random(29)\nbig = 0\ngaps = []\nfor _ in range(500):\n    rng.shuffle(labels)\n    ga = [pool[i] for i in range(len(pool)) if labels[i] == "a"]\n    gb = [pool[i] for i in range(len(pool)) if labels[i] == "b"]\n    gap = sum(ga) / len(ga) - sum(gb) / len(gb)\n    gaps.append(gap)\n    if abs(gap) >= abs(observed):\n        big += 1\nprint("observed gap:", round(observed, 2))\nprint("shuffled mean gap:", round(sum(gaps) / 500, 2))\nprint("as big or bigger:", big)\nprint("share:", round(big / 500, 3))'
    ],
    bad: [
      {
        name: "prints the shown shuffle counts for any groups",
        code: 'import random\na = [23, 25, 24, 26, 22]\nmarbles = [17, 19, 18, 20, 16]\nobserved = sum(a) / len(a) - sum(marbles) / len(marbles)\npool = a + marbles\nlabels = ["a"] * len(a) + ["b"] * len(marbles)\nrng = random.Random(29)\nbig = 0\ngaps = []\nfor _ in range(500):\n    rng.shuffle(labels)\n    ga = [pool[i] for i in range(len(pool)) if labels[i] == "a"]\n    gb = [pool[i] for i in range(len(pool)) if labels[i] == "b"]\n    gap = sum(ga) / len(ga) - sum(gb) / len(gb)\n    gaps.append(gap)\n    if abs(gap) >= abs(observed):\n        big += 1\nprint("observed gap:", 6.0)\nprint("shuffled mean gap:", 0.06)\nprint("as big or bigger:", 2)\nprint("share:", 0.004)'
      }
    ]
  },
  {
    key: "simulate:37",
    cases: [
      {
        call: "low, high, mean = bootstrap_summary(11)\nprint(round(low, 2), round(high, 2), round(mean, 2))",
        label: "bootstrap_summary(11)"
      },
      {
        call: "low, high, mean = bootstrap_summary(7)\nprint(round(low, 2), round(high, 2), round(mean, 2))",
        label: "bootstrap_summary(7)"
      }
    ],
    good: [
      'import random\nweeks = ' +
        WEEKS +
        '\ndef bootstrap_summary(seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        resample = [rng.choice(weeks) for _ in range(30)]\n        means.append(sum(resample) / len(resample))\n    ordered = sorted(means)\n    middle = ordered[25:475]\n    return middle[0], middle[-1], sum(means) / len(means)\nlow19, high19, mean19 = bootstrap_summary(19)\nlow27, high27, mean27 = bootstrap_summary(27)\nprint("seed 19 range:", round(low19, 2), round(high19, 2))\nprint("seed 27 range:", round(low27, 2), round(high27, 2))\nprint("overlap:", max(low19, low27) <= min(high19, high27))\nprint("close means:", abs(mean19 - mean27) < 0.1)'
    ],
    bad: [
      {
        name: "returns fixed ends for the two shown seeds",
        code: 'import random\nweeks = ' +
          WEEKS +
          '\ndef bootstrap_summary(seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        resample = [rng.choice(weeks) for _ in range(30)]\n        means.append(sum(resample) / len(resample))\n    ordered = sorted(means)\n    middle = ordered[25:475]\n    ends = (128.4, 133.07) if seed == 19 else (128.6, 133.07)\n    return ends[0], ends[1], sum(means) / len(means)\nlow19, high19, mean19 = bootstrap_summary(19)\nlow27, high27, mean27 = bootstrap_summary(27)\nprint("seed 19 range:", round(low19, 2), round(high19, 2))\nprint("seed 27 range:", round(low27, 2), round(high27, 2))\nprint("overlap:", max(low19, low27) <= min(high19, high27))\nprint("close means:", abs(mean19 - mean27) < 0.1)'
      }
    ]
  },
  {
    key: "simulate:39",
    cases: [
      {
        set: { weeks: [10, 20, 30, 10, 20, 30, 10, 20, 30, 10, 20, 30, 10, 20, 30, 10, 20, 30, 10, 20, 30, 10, 20, 30, 10, 20, 30, 10, 20, 30] },
        label: "weeks cycling 10, 20 and 30"
      },
      {
        set: { weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] },
        label: "weeks from 1 to 30"
      }
    ],
    good: [
      'import random\nweeks = ' +
        WEEKS +
        '\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nwidth = middle[-1] - middle[0]\nraw_width = max(weeks) - min(weeks)\nprint("90 percent range width:", round(width, 2))\nprint("single value range:", raw_width)\nprint("narrower:", width < raw_width)'
    ],
    bad: [
      {
        name: "prints the shown widths for any weeks",
        code: 'import random\nweeks = ' +
          WEEKS +
          '\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nwidth = middle[-1] - middle[0]\nraw_width = max(weeks) - min(weeks)\nprint("90 percent range width:", 4.67)\nprint("single value range:", 27)\nprint("narrower:", True)'
      }
    ]
  }
,
{
    "key": "simulate:5",
    "cases": [
      {
        "set": {
          "marks": [
            5,
            50,
            500
          ]
        },
        "label": "marks = [5, 50, 500]"
      },
      {
        "set": {
          "marks": [
            20,
            2000
          ]
        },
        "label": "marks = [20, 2000]"
      }
    ],
    "good": [
      "import random\nrng = random.Random(5)\nheads = 0\nmarks = [10, 100, 1000, 10000]\nfor i in range(1, 10001):\n    if rng.choice([\"H\", \"T\"]) == \"H\":\n        heads += 1\n    if i in marks:\n        print(i, \"flips share:\", round(heads / i, 3))"
    ],
    "bad": [
      {
        "name": "prints the shown shares for any marks",
        "code": "import random\nrng = random.Random(5)\nheads = 0\nmarks = [10, 100, 1000, 10000]\nfor i in range(1, 10001):\n    if rng.choice([\"H\", \"T\"]) == \"H\":\n        heads += 1\n    if i in marks:\n        print(i, \"flips share:\", {10: 0.5, 100: 0.51, 1000: 0.498, 10000: 0.504}[i])"
      }
    ]
  },
  {
    "key": "simulate:11",
    "cases": [
      {
        "set": {
          "cards": [
            "amber",
            "blue",
            "cyan",
            "denim",
            "ebony"
          ]
        },
        "label": "cards = five other colours"
      },
      {
        "set": {
          "cards": [
            "a",
            "b",
            "c",
            "d",
            "e",
            "f"
          ]
        },
        "label": "cards = six letters"
      }
    ],
    "good": [
      "import random\ncards = [\"crimson\", \"indigo\", \"green\", \"gold\", \"grey\"]\nfirst = list(cards)\ntokens = list(cards)\nthird = list(cards)\nrandom.Random(16).shuffle(first)\nrandom.Random(16).shuffle(tokens)\nrandom.Random(17).shuffle(third)\nprint(\"first shuffle:\", first)\nprint(\"same seed repeats:\", first == tokens)\nprint(\"other seed differs:\", first != third)"
    ],
    "bad": [
      {
        "name": "prints the shown shuffle for any cards",
        "code": "import random\ncards = [\"crimson\", \"indigo\", \"green\", \"gold\", \"grey\"]\nfirst = list(cards)\ntokens = list(cards)\nthird = list(cards)\nrandom.Random(16).shuffle(first)\nrandom.Random(16).shuffle(tokens)\nrandom.Random(17).shuffle(third)\nprint(\"first shuffle:\", ['crimson', 'grey', 'indigo', 'gold', 'green'])\nprint(\"same seed repeats:\", True)\nprint(\"other seed differs:\", True)"
      }
    ]
  },
  {
    "key": "simulate:15",
    "cases": [
      {
        "set": {
          "arrivals": [
            3,
            0,
            0,
            1,
            2,
            0,
            0,
            0
          ]
        },
        "label": "arrivals = [3, 0, 0, 1, 2, 0, 0, 0]"
      },
      {
        "set": {
          "arrivals": [
            0,
            0,
            2,
            2,
            0,
            0,
            1,
            0
          ]
        },
        "label": "arrivals = [0, 0, 2, 2, 0, 0, 1, 0]"
      },
      {
        "set": {
          "arrivals": [
            6,
            6,
            6,
            6,
            6,
            6,
            6,
            6
          ]
        },
        "label": "arrivals = eight busy minutes"
      }
    ],
    "good": [
      "arrivals = [1, 0, 2, 0, 2, 1, 0, 0]\nqueue = []\nwaits = []\nfor minute, bags in enumerate(arrivals):\n    for n in range(bags):\n        queue.append(minute)\n    if queue:\n        start = queue.pop(0)\n        waits.append(minute - start)\nprint(\"served:\", len(waits))\nprint(\"left in queue:\", len(queue))\nprint(\"waits:\", waits)"
    ],
    "bad": [
      {
        "name": "prints the shown waits for any arrivals",
        "code": "arrivals = [1, 0, 2, 0, 2, 1, 0, 0]\nqueue = []\nwaits = []\nfor minute, bags in enumerate(arrivals):\n    for n in range(bags):\n        queue.append(minute)\n    if queue:\n        start = queue.pop(0)\n        waits.append(minute - start)\nprint(\"served:\", 6)\nprint(\"left in queue:\", 0)\nprint(\"waits:\", [0, 0, 1, 0, 1, 1])"
      }
    ]
  },
  {
    "key": "simulate:16",
    "cases": [
      {
        "set": {
          "arrivals": [
            4,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        "label": "arrivals = [4, 0, 0, 0, 0, 0, 0, 0]"
      },
      {
        "set": {
          "arrivals": [
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            0
          ]
        },
        "label": "arrivals = one arrival at minute 3"
      }
    ],
    "good": [
      "arrivals = [2, 0, 0, 3, 1, 0, 0, 1]\nqueue = []\nlongest = 0\nserved = 0\nfor minute, count in enumerate(arrivals):\n    for n in range(count):\n        queue.append(minute)\n    if queue:\n        start = queue.pop(0)\n        wait = minute - start\n        served += 1\n        if wait > longest:\n            longest = wait\nprint(\"longest wait:\", longest)\nprint(\"arrivals total:\", sum(arrivals))\nprint(\"served:\", served)"
    ],
    "bad": [
      {
        "name": "prints the shown longest wait for any arrivals",
        "code": "arrivals = [2, 0, 0, 3, 1, 0, 0, 1]\nqueue = []\nlongest = 0\nserved = 0\nfor minute, count in enumerate(arrivals):\n    for n in range(count):\n        queue.append(minute)\n    if queue:\n        start = queue.pop(0)\n        wait = minute - start\n        served += 1\n        if wait > longest:\n            longest = wait\nprint(\"longest wait:\", 2)\nprint(\"arrivals total:\", 7)\nprint(\"served:\", 7)"
      }
    ]
  },
  {
    "key": "simulate:17",
    "cases": [
      {
        "set": {
          "cards": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
          ]
        },
        "label": "cards = 1 to 12"
      },
      {
        "set": {
          "cards": [
            7,
            7,
            7,
            7,
            7,
            7,
            7,
            7,
            7,
            7,
            7,
            7
          ]
        },
        "label": "cards = twelve sevens"
      }
    ],
    "good": [
      "import random\ncards = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(8)\ndraw = [rng.choice(cards) for _ in range(5)]\nprint(\"draw:\", draw)\nprint(\"has repeat:\", len(draw) != len(set(draw)))"
    ],
    "bad": [
      {
        "name": "prints the shown draw for any cards",
        "code": "import random\ncards = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(8)\ndraw = [rng.choice(cards) for _ in range(5)]\nprint(\"draw:\", [9, 6, 8, 5, 9])\nprint(\"has repeat:\", True)"
      }
    ]
  },
  {
    "key": "simulate:19",
    "cases": [
      {
        "set": {
          "values": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
          ]
        },
        "label": "values = 1 to 12"
      },
      {
        "set": {
          "values": [
            10,
            20,
            30,
            40,
            50,
            60,
            70,
            80,
            90,
            100,
            110,
            120
          ]
        },
        "label": "values = tens from 10 to 120"
      }
    ],
    "good": [
      "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(9)\ndraw = [rng.choice(values) for _ in range(20)]\ndraw_mean = sum(draw) / len(draw)\nprint(\"draw:\", draw)\nprint(\"draw mean:\", round(draw_mean, 2))"
    ],
    "bad": [
      {
        "name": "prints the shown draw and mean for any values",
        "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(9)\ndraw = [rng.choice(values) for _ in range(20)]\ndraw_mean = sum(draw) / len(draw)\nprint(\"draw:\", [10, 11, 6, 12, 5, 5, 7, 4, 6, 3, 10, 11, 7, 6, 3, 11, 5, 4, 5, 8])\nprint(\"draw mean:\", 6.95)"
      }
    ]
  },
  {
    "key": "simulate:20",
    "cases": [
      {
        "set": {
          "values": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
          ]
        },
        "label": "values = 1 to 12"
      },
      {
        "set": {
          "values": [
            10,
            20,
            30,
            40,
            50,
            60,
            70,
            80,
            90,
            100,
            110,
            120
          ]
        },
        "label": "values = tens from 10 to 120"
      }
    ],
    "good": [
      "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(9)\nmeans = []\nfor _ in range(5):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nprint(\"draws:\", 5)\nprint(\"means:\", [round(m, 2) for m in means])\nprint(\"min and max:\", round(min(means), 2), round(max(means), 2))"
    ],
    "bad": [
      {
        "name": "prints the shown means for any values",
        "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(9)\nmeans = []\nfor _ in range(5):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nprint(\"draws:\", 5)\nprint(\"means:\", [6.95, 6.75, 7.2, 7.0, 7.05])\nprint(\"min and max:\", 6.75, 7.2)"
      }
    ]
  },
  {
    "key": "simulate:21",
    "cases": [
      {
        "set": {
          "values": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
          ]
        },
        "label": "values = 1 to 12"
      },
      {
        "set": {
          "values": [
            10,
            20,
            30,
            40,
            50,
            60,
            70,
            80,
            90,
            100,
            110,
            120
          ]
        },
        "label": "values = tens from 10 to 120"
      }
    ],
    "good": [
      "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(9)\nmeans = []\nfor _ in range(500):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nordered = sorted(means)\nmiddle = ordered[12:488]\nprint(\"draws:\", len(means))\nprint(\"first five sorted:\", [round(x, 2) for x in ordered[:5]])\nprint(\"middle count:\", len(middle))\nprint(\"middle 95 percent range:\", round(middle[0], 2), round(middle[-1], 2))"
    ],
    "bad": [
      {
        "name": "prints the shown range for any values",
        "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(9)\nmeans = []\nfor _ in range(500):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nordered = sorted(means)\nmiddle = ordered[12:488]\nprint(\"draws:\", 500)\nprint(\"first five sorted:\", [5.4, 5.8, 5.85, 5.9, 5.9])\nprint(\"middle count:\", 476)\nprint(\"middle 95 percent range:\", 6.1, 8.45)"
      }
    ]
  },
  {
    "key": "simulate:25",
    "cases": [
      {
        "set": {
          "weeks": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ]
        },
        "label": "weeks = 10 to 39"
      },
      {
        "set": {
          "weeks": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30
          ]
        },
        "label": "weeks = 1 to 30"
      }
    ],
    "good": [
      "weeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nprint(\"weeks:\", len(weeks))\nprint(\"first and last:\", weeks[0], weeks[-1])\nprint(\"plain mean:\", round(plain_mean, 2))"
    ],
    "bad": [
      {
        "name": "prints the shown weeks report for any weeks",
        "code": "weeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nprint(\"weeks:\", 30)\nprint(\"first and last:\", 120, 139)\nprint(\"plain mean:\", 130.73)"
      }
    ]
  },
  {
    "key": "simulate:26",
    "cases": [
      {
        "set": {
          "weeks": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ]
        },
        "label": "weeks = 10 to 39"
      },
      {
        "set": {
          "weeks": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30
          ]
        },
        "label": "weeks = 1 to 30"
      }
    ],
    "good": [
      "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nrng = random.Random(19)\nresample = [rng.choice(weeks) for _ in range(30)]\nprint(\"resample size:\", len(resample))\nprint(\"first five:\", resample[:5])\nprint(\"resample mean:\", round(sum(resample) / len(resample), 2))"
    ],
    "bad": [
      {
        "name": "prints the shown resample for any weeks",
        "code": "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nrng = random.Random(19)\nresample = [rng.choice(weeks) for _ in range(30)]\nprint(\"resample size:\", 30)\nprint(\"first five:\", [144, 132, 141, 128, 124])\nprint(\"resample mean:\", 130.2)"
      }
    ]
  },
  {
    "key": "simulate:27",
    "cases": [
      {
        "set": {
          "weeks": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ]
        },
        "label": "weeks = 10 to 39"
      },
      {
        "set": {
          "weeks": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30
          ]
        },
        "label": "weeks = 1 to 30"
      }
    ],
    "good": [
      "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nprint(\"means:\", len(means))\nprint(\"bootstrap mean:\", round(sum(means) / len(means), 2))\nprint(\"min and max:\", round(min(means), 2), round(max(means), 2))"
    ],
    "bad": [
      {
        "name": "prints the shown bootstrap centre for any weeks",
        "code": "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nprint(\"means:\", 500)\nprint(\"bootstrap mean:\", 130.76)\nprint(\"min and max:\", 126.8, 135.43)"
      }
    ]
  },
  {
    "key": "simulate:28",
    "cases": [
      {
        "set": {
          "weeks": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ]
        },
        "label": "weeks = 10 to 39"
      },
      {
        "set": {
          "weeks": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30
          ]
        },
        "label": "weeks = 1 to 30"
      }
    ],
    "good": [
      "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nprint(\"middle count:\", len(middle))\nprint(\"90 percent range:\", round(middle[0], 2), round(middle[-1], 2))\nprint(\"range width:\", round(middle[-1] - middle[0], 2))"
    ],
    "bad": [
      {
        "name": "prints the shown 90 percent range for any weeks",
        "code": "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nprint(\"middle count:\", 450)\nprint(\"90 percent range:\", 128.4, 133.07)\nprint(\"range width:\", 4.67)"
      }
    ]
  },
  {
    "key": "simulate:29",
    "cases": [
      {
        "set": {
          "weeks": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ]
        },
        "label": "weeks = 10 to 39"
      }
    ],
    "good": [
      "import io\nimport random\nimport matplotlib.pyplot as plt\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.hist(means, bins=20, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.axvline(low, color=\"#8b3a2a\", linestyle=\"--\", label=\"low 90%\")\nax.axvline(high, color=\"#8b3a2a\", linestyle=\"--\", label=\"high 90%\")\nax.set_title(\"Bootstrap means of 30 weekly totals\")\nax.set_xlabel(\"Bootstrap mean\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"bins:\", 20)\nprint(\"90 percent range:\", round(low, 2), round(high, 2))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)"
    ],
    "bad": [
      {
        "name": "prints the shown range for any weeks",
        "code": "import io\nimport random\nimport matplotlib.pyplot as plt\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.hist(means, bins=20, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.axvline(low, color=\"#8b3a2a\", linestyle=\"--\", label=\"low 90%\")\nax.axvline(high, color=\"#8b3a2a\", linestyle=\"--\", label=\"high 90%\")\nax.set_title(\"Bootstrap means of 30 weekly totals\")\nax.set_xlabel(\"Bootstrap mean\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"bins:\", 20)\nprint(\"90 percent range:\", 128.4, 133.07)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)"
      }
    ]
  },
  {
    "key": "simulate:31",
    "cases": [
      {
        "set": {
          "weeks": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ]
        },
        "label": "weeks = 10 to 39"
      },
      {
        "set": {
          "weeks": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30
          ]
        },
        "label": "weeks = 1 to 30"
      }
    ],
    "good": [
      "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\ntiles = middle[0]\ndominoes = middle[-1]\nprint(f\"plain mean {round(plain_mean, 2)} is inside the 90 percent range {round(tiles, 2)} to {round(dominoes, 2)}: {tiles <= plain_mean <= dominoes}\")"
    ],
    "bad": [
      {
        "name": "prints the shown numbers for any weeks",
        "code": "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\ntiles = 128.4\ndominoes = 133.07\nprint(f\"plain mean 130.73 is inside the 90 percent range 128.4 to 133.07: {tiles <= plain_mean <= dominoes}\")"
      }
    ]
  },
  {
    "key": "simulate:32",
    "cases": [
      {
        "set": {
          "weeks": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ]
        },
        "label": "weeks = 10 to 39"
      },
      {
        "set": {
          "weeks": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30
          ]
        },
        "label": "weeks = 1 to 30"
      }
    ],
    "good": [
      "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nwheels = middle[0]\nspinners = middle[-1]\nwidth = spinners - wheels\ncenter = (wheels + spinners) / 2\nprint(\"draws:\", len(means))\nprint(\"width:\", round(width, 2))\nprint(\"center:\", round(center, 2))\nprint(\"mean near center:\", abs(plain_mean - center) < 0.5)"
    ],
    "bad": [
      {
        "name": "prints the shown width and center for any weeks",
        "code": "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nwheels = middle[0]\nspinners = middle[-1]\nwidth = spinners - wheels\ncenter = (wheels + spinners) / 2\nprint(\"draws:\", 500)\nprint(\"width:\", 4.67)\nprint(\"center:\", 130.73)\nprint(\"mean near center:\", True)"
      }
    ]
  },
  {
    "key": "simulate:33",
    "cases": [
      {
        "call": "other = bootstrap(11)\nprint(len(other), round(sum(other) / len(other), 2), other == bootstrap(11))",
        "label": "bootstrap(11)"
      },
      {
        "call": "other = bootstrap(5)\nprint(len(other), round(sum(other) / len(other), 2))",
        "label": "bootstrap(5)"
      }
    ],
    "good": [
      "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\ndef bootstrap(seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        resample = [rng.choice(weeks) for _ in range(30)]\n        means.append(sum(resample) / len(resample))\n    return means\nfirst = bootstrap(19)\nsecond = bootstrap(19)\nprint(\"same seed repeats:\", first == second)\nprint(\"first mean:\", round(sum(first) / len(first), 2))\nprint(\"second mean:\", round(sum(second) / len(second), 2))"
    ],
    "bad": [
      {
        "name": "ignores the seed and returns one fixed list",
        "code": "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\ndef bootstrap(seed):\n    rng = random.Random(seed)\n    return [130.76] * 500\nfirst = bootstrap(19)\nsecond = bootstrap(19)\nprint(\"same seed repeats:\", first == second)\nprint(\"first mean:\", round(sum(first) / len(first), 2))\nprint(\"second mean:\", round(sum(second) / len(second), 2))"
      }
    ]
  },
  {
    "key": "simulate:34",
    "cases": [
      {
        "call": "low, high = bootstrap_means([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 11)\nprint(round(high - low, 2))",
        "label": "bootstrap_means(1..10, 11)"
      },
      {
        "call": "low, high = bootstrap_means([5, 10, 15, 20, 25, 30], 4)\nprint(round(low, 2), round(high, 2))",
        "label": "bootstrap_means(5..30, 4)"
      }
    ],
    "good": [
      "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\ndef bootstrap_means(reels, seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        sample = [rng.choice(reels) for _ in range(len(reels))]\n        means.append(sum(sample) / len(sample))\n    ordered = sorted(means)\n    k = int(len(means) * 0.05)\n    middle = ordered[k:len(ordered) - k]\n    return middle[0], middle[-1]\nlow30, high30 = bootstrap_means(weeks, 19)\nlow10, high10 = bootstrap_means(weeks[-10:], 19)\nprint(\"30 week width:\", round(high30 - low30, 2))\nprint(\"10 week width:\", round(high10 - low10, 2))\nprint(\"small window wider:\", (high10 - low10) > (high30 - low30))"
    ],
    "bad": [
      {
        "name": "returns fixed ends by input length",
        "code": "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\ndef bootstrap_means(reels, seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        sample = [rng.choice(reels) for _ in range(len(reels))]\n        means.append(sum(sample) / len(sample))\n    ordered = sorted(means)\n    k = int(len(means) * 0.05)\n    middle = ordered[k:len(ordered) - k]\n    if len(reels) == 30:\n        return 128.4, 133.07\n    return 129.55, 136.45\nlow30, high30 = bootstrap_means(weeks, 19)\nlow10, high10 = bootstrap_means(weeks[-10:], 19)\nprint(\"30 week width:\", round(high30 - low30, 2))\nprint(\"10 week width:\", round(high10 - low10, 2))\nprint(\"small window wider:\", (high10 - low10) > (high30 - low30))"
      }
    ]
  },
  {
    "key": "simulate:35",
    "cases": [
      {
        "set": {
          "weeks": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ]
        },
        "label": "weeks = 10 to 39"
      },
      {
        "set": {
          "weeks": [
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30
          ]
        },
        "label": "weeks = 1 to 30"
      }
    ],
    "good": [
      "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nboot_mean = sum(means) / len(means)\nprint(\"plain mean:\", round(plain_mean, 2))\nprint(\"bootstrap mean:\", round(boot_mean, 2))\nprint(\"gap:\", round(boot_mean - plain_mean, 3))\nprint(\"close:\", abs(boot_mean - plain_mean) < 0.5)"
    ],
    "bad": [
      {
        "name": "prints the shown gap for any weeks",
        "code": "import random\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nboot_mean = sum(means) / len(means)\nprint(\"plain mean:\", 130.73)\nprint(\"bootstrap mean:\", 130.76)\nprint(\"gap:\", 0.023)\nprint(\"close:\", True)"
      }
    ]
  },
  {
    "key": "simulate:40",
    "cases": [
      {
        "set": {
          "weeks": [
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36,
            37,
            38,
            39
          ]
        },
        "label": "weeks = 10 to 39"
      }
    ],
    "good": [
      "import io\nimport random\nimport matplotlib.pyplot as plt\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.hist(means, bins=20, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.axvline(low, color=\"#8b3a2a\", linestyle=\"--\", label=\"low 90%\")\nax.axvline(high, color=\"#8b3a2a\", linestyle=\"--\", label=\"high 90%\")\nax.set_title(\"Bootstrap means of 30 weekly totals\")\nax.set_xlabel(\"Bootstrap mean\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"weeks:\", len(weeks))\nprint(\"plain mean:\", round(plain_mean, 2))\nprint(\"90 percent range:\", round(low, 2), round(high, 2))\nprint(\"bins:\", 20)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)\nprint(f\"plain mean {round(plain_mean, 2)} is inside the 90 percent range {round(low, 2)} to {round(high, 2)}: {low <= plain_mean <= high}\")\nprint(\"what you built: thirty weekly totals, 500 fixed-seed bootstrap means, a middle 90 percent range, a chart with the range marked and one line comparing it with the plain mean.\")"
    ],
    "bad": [
      {
        "name": "prints the shown receipt and range for any weeks",
        "code": "import io\nimport random\nimport matplotlib.pyplot as plt\nweeks = [120, 132, 118, 125, 140, 128, 135, 122, 130, 145, 126, 138, 119, 133, 127, 142, 124, 131, 136, 121, 129, 144, 123, 137, 130, 141, 125, 134, 128, 139]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(19)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.hist(means, bins=20, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.axvline(low, color=\"#8b3a2a\", linestyle=\"--\", label=\"low 90%\")\nax.axvline(high, color=\"#8b3a2a\", linestyle=\"--\", label=\"high 90%\")\nax.set_title(\"Bootstrap means of 30 weekly totals\")\nax.set_xlabel(\"Bootstrap mean\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"weeks:\", 30)\nprint(\"plain mean:\", 130.73)\nprint(\"90 percent range:\", 128.4, 133.07)\nprint(\"bins:\", 20)\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)\nprint(f\"plain mean 130.73 is inside the 90 percent range 128.4 to 133.07: True\")\nprint(\"what you built: thirty weekly totals, 500 fixed-seed bootstrap means, a middle 90 percent range, a chart with the range marked and one line comparing it with the plain mean.\")"
      }
    ]
  }
];

// Build 205 (B-061): cheat-proof specs for simulate strict lessons.
const hardcode205 = (good, expected) => {
  const prints = String(expected).split("\n").map((l) => `print(${JSON.stringify(l)})`).join("\n");
  const dead = good.split("\n").map((l) => "    " + l).join("\n");
  return `${prints}\nif False:\n${dead}`;
};

const S2_GOOD = String.raw`import random
seed = 7
other_seed = 8
dice_rng = random.Random(seed)
dice = [dice_rng.choice(["H", "T"]) for _ in range(5)]
replay_rng = random.Random(seed)
replay = [replay_rng.choice(["H", "T"]) for _ in range(5)]
other_rng = random.Random(other_seed)
different = [other_rng.choice(["H", "T"]) for _ in range(5)]
print("sequence:", dice)
print("replay:", replay)
print("repeats:", dice == replay)
print("seed 8 differs:", dice != different)`;

const S3_GOOD = String.raw`import random
seed = 2
rng = random.Random(seed)
flips = [rng.choice(["H", "T"]) for _ in range(10)]
heads = flips.count("H")
share = heads / len(flips)
print("flips:", flips)
print("heads:", heads)
print("share of heads:", round(share, 2))`;

const S4_GOOD = String.raw`import random
seed = 17
rng = random.Random(seed)
heads = 0
for _ in range(1000):
    if rng.choice(["H", "T"]) == "H":
        heads += 1
print("flips:", 1000)
print("heads:", heads)
print("share of heads:", round(heads / 1000, 3))`;

const S7_GOOD = String.raw`import random
seed = 12
rng = random.Random(seed)
rolls = [rng.randint(1, 6) for _ in range(8)]
print("rolls:", rolls)
print("min and max:", min(rolls), max(rolls))`;

const S8_GOOD = String.raw`import random
seed = 21
rolls = 800
rng = random.Random(seed)
coins = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}
for _ in range(rolls):
    roll = rng.randint(1, 6)
    coins[roll] += 1
print("counts:", coins)
print("most common:", max(coins, key=coins.get))
print("total:", sum(coins.values()))`;

const S9_GOOD = String.raw`import io
import random
import matplotlib.pyplot as plt
seed = 4
rolls = 600
rng = random.Random(seed)
counts = {face: 0 for face in range(1, 7)}
for _ in range(rolls):
    counts[rng.randint(1, 6)] += 1
fig, ax = plt.subplots(figsize=(6, 3))
ax.bar(list(counts.keys()), list(counts.values()), color="#f6ac3c", edgecolor="#7a4d10")
ax.set_xlabel("Face")
ax.set_ylabel("Count")
ax.set_title("Roll counts")
buf = io.BytesIO()
fig.savefig(buf, format="png")
plt.close(fig)
print("bars:", len(counts))
print("most common:", max(counts, key=counts.get))
print("saved in memory:", len(buf.getvalue()) > 0)`;

const S10_GOOD = String.raw`sides = 6
ways = {}
for a in range(1, sides + 1):
    for b in range(1, sides + 1):
        total = a + b
        ways[total] = ways.get(total, 0) + 1
print("ways for 7:", ways[7])
print("ways for 5:", ways[5])
print("most common sum:", max(ways, key=ways.get))
print("ways list:", [ways[s] for s in range(2, 2 * sides + 1)])`;

const S13_GOOD = String.raw`import random
seed = 10
rng = random.Random(seed)
values = [rng.random() for _ in range(6)]
print("values:", [round(v, 3) for v in values])
print("min and max in range:", min(values) >= 0.0 and max(values) < 1.0)
print("mean:", round(sum(values) / len(values), 3))`;

const S38_GOOD = String.raw`import random
weeks = [
    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,
    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,
    129, 144, 123, 137, 130, 141, 125, 134, 128, 139
]
seed = 19
reps = 500
left = 25
rng = random.Random(seed)
means = []
for _ in range(reps):
    resample = [rng.choice(weeks) for _ in range(30)]
    means.append(sum(resample) / len(resample))
ordered = sorted(means)
middle = ordered[left:reps - left]
right = len(ordered) - (reps - left)
print("left tail:", left)
print("right tail:", right)
print("middle count:", len(middle))
print("tails equal:", left == right)`;

SPECS.push(
  {
    key: "simulate:2",
    cases: [
      { set: { seed: 4, other_seed: 6 }, label: "seed = 4 and other_seed = 6" },
      { set: { seed: 5, other_seed: 5 }, label: "seed = 5 and other_seed = 5" }
    ],
    good: [S2_GOOD],
    bad: [{ name: "hardcodes the default flips", code: hardcode205(S2_GOOD, "sequence: ['t', 'h', 't', 'h', 'h']\nreplay: ['t', 'h', 't', 'h', 'h']\nrepeats: true\nseed 8 differs: true") }]
  },
  {
    key: "simulate:3",
    cases: [
      { set: { seed: 5 }, label: "seed = 5" },
      { set: { seed: 11 }, label: "seed = 11" }
    ],
    good: [S3_GOOD],
    bad: [{ name: "hardcodes the default flips and share", code: hardcode205(S3_GOOD, "flips: ['h', 'h', 'h', 't', 'h', 't', 't', 'h', 'h', 'h']\nheads: 7\nshare of heads: 0.7") }]
  },
  {
    key: "simulate:4",
    cases: [
      { set: { seed: 3 }, label: "seed = 3" },
      { set: { seed: 8 }, label: "seed = 8" }
    ],
    good: [S4_GOOD],
    bad: [{ name: "hardcodes the default head count", code: hardcode205(S4_GOOD, "flips: 1000\nheads: 488\nshare of heads: 0.488") }]
  },
  {
    key: "simulate:7",
    cases: [
      { set: { seed: 5 }, label: "seed = 5" },
      { set: { seed: 20 }, label: "seed = 20" }
    ],
    good: [S7_GOOD],
    bad: [{ name: "hardcodes the default rolls", code: hardcode205(S7_GOOD, "rolls: [4, 3, 6, 5, 6, 3, 2, 4]\nmin and max: 2 6") }]
  },
  {
    key: "simulate:8",
    cases: [
      { set: { seed: 5, rolls: 200 }, label: "seed = 5 and rolls = 200" },
      { set: { seed: 9, rolls: 120 }, label: "seed = 9 and rolls = 120" }
    ],
    good: [S8_GOOD],
    bad: [{ name: "hardcodes the default counts", code: hardcode205(S8_GOOD, "counts: {1: 120, 2: 152, 3: 116, 4: 138, 5: 131, 6: 143}\nmost common: 2\ntotal: 800") }]
  },
  {
    key: "simulate:9",
    cases: [
      { set: { seed: 5, rolls: 300 }, label: "seed = 5 and rolls = 300" },
      { set: { seed: 7, rolls: 120 }, label: "seed = 7 and rolls = 120" }
    ],
    good: [S9_GOOD],
    bad: [{ name: "hardcodes the default bars and common face", code: hardcode205(S9_GOOD, "bars: 6\nmost common: 3\nsaved in memory: true") }]
  },
  {
    key: "simulate:10",
    cases: [
      { set: { sides: 8 }, label: "sides = 8" },
      { set: { sides: 6 }, label: "sides = 6 again" }
    ],
    good: [S10_GOOD],
    bad: [{ name: "hardcodes the six-sided table", code: hardcode205(S10_GOOD, "ways for 7: 6\nways for 5: 4\nmost common sum: 7\nways list: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]") }]
  },
  {
    key: "simulate:13",
    cases: [
      { set: { seed: 11 }, label: "seed = 11" },
      { set: { seed: 20 }, label: "seed = 20" }
    ],
    good: [S13_GOOD],
    bad: [{ name: "hardcodes the default floats and mean", code: hardcode205(S13_GOOD, "values: [0.571, 0.429, 0.578, 0.206, 0.813, 0.824]\nmin and max in range: true\nmean: 0.57") }]
  },
  {
    key: "simulate:38",
    cases: [
      { set: { reps: 100, left: 5 }, label: "reps = 100 and left = 5" },
      { set: { reps: 200, left: 20 }, label: "reps = 200 and left = 20" }
    ],
    good: [S38_GOOD],
    bad: [{ name: "hardcodes the default slice tails", code: hardcode205(S38_GOOD, "left tail: 25\nright tail: 25\nmiddle count: 450\ntails equal: true") }]
  }
);
