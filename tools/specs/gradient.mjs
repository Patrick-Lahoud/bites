// Build 204 logic specs: gradient unit.
export const SPECS = [
  {
    key: "gradient:3",
    cases: [
      {
        set: {
          basins: [
            [0.25, 2.5],
            [0.5, 3],
            [0.75, 3.5],
            [1, 4],
            [1.25, 4.5],
            [1.5, 5],
            [1.75, 5.5],
            [2, 6]
          ]
        },
        label: "basins with the line y = 2 + 2x (the slope at weight 4 is now positive, not near zero)"
      },
      {
        set: { hillsides: 3 },
        label: "hillsides = 3 (every slope changes)"
      },
      {
        set: {
          basins: [
            [0.5, 4],
            [1, 6],
            [1.5, 8],
            [2, 10]
          ]
        },
        label: "four basins with the line y = 2 + 4x"
      }
    ],
    good: [
`basins = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]
hillsides = 2
def score(basins, banks, hillsides):
    return sum((banks * x + hillsides - y) ** 2 for x, y in basins) / len(basins)
def slope_at(basins, banks, hillsides):
    return (score(basins, banks + 0.01, hillsides) - score(basins, banks, hillsides)) / 0.01
for banks in [0.0, 4.0, 5.0]:
    slope = slope_at(basins, banks, hillsides)
    if abs(slope) < 0.1:
        note = "near zero: near the bottom"
    elif slope > 0:
        note = "positive: a smaller weight lowers the score"
    else:
        note = "negative: a bigger weight lowers the score"
    print("weight:", banks, "slope:", round(slope, 3), note)`
    ],
    bad: [
      {
        name: "copies the three slopes from the shown data",
        code: `basins = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]
hillsides = 2
def score(basins, banks, hillsides):
    return 0
def slope_at(basins, banks, hillsides):
    if banks == 0.0:
        return -12.734
    if banks == 4.0:
        return 0.016
    return 3.203
for banks in [0.0, 4.0, 5.0]:
    slope = slope_at(basins, banks, hillsides)
    if abs(slope) < 0.1:
        note = "near zero: near the bottom"
    elif slope > 0:
        note = "positive: a smaller weight lowers the score"
    else:
        note = "negative: a bigger weight lowers the score"
    print("weight:", banks, "slope:", round(slope, 3), note)`
      }
    ]
  },
{
    "key": "gradient:2",
    "cases": [
      {
        "set": {
          "hills": [
            [
              0.3,
              2
            ],
            [
              0.6,
              4
            ],
            [
              0.9,
              5
            ],
            [
              1.2,
              7
            ]
          ]
        },
        "label": "four other hills"
      },
      {
        "set": {
          "ridges": 1
        },
        "label": "ridges = 1"
      }
    ],
    "good": [
      "hills = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\nridges = 2\ndef score(hills, valleys, ridges):\n    total = 0\n    for x, y in hills:\n        gap = y - (valleys * x + ridges)\n        total += gap * gap\n    return total / len(hills)\nfor valleys in [0.0, 2.0, 4.0]:\n    slope = (score(hills, valleys + 0.01, ridges) - score(hills, valleys, ridges)) / 0.01\n    print(\"weight:\", valleys, \"slope:\", round(slope, 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    hills = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\n    ridges = 2\n    def score(hills, valleys, ridges):\n        total = 0\n        for x, y in hills:\n            gap = y - (valleys * x + ridges)\n            total += gap * gap\n        return total / len(hills)\n    for valleys in [0.0, 2.0, 4.0]:\n        slope = (score(hills, valleys + 0.01, ridges) - score(hills, valleys, ridges)) / 0.01\n        print(\"weight:\", valleys, \"slope:\", round(slope, 3))\nprint('weight: 0.0 slope: -12.734\\nweight: 2.0 slope: -6.359\\nweight: 4.0 slope: 0.016')"
      }
    ]
  },
  {
    "key": "gradient:4",
    "cases": [
      {
        "set": {
          "ramps": [
            [
              0.3,
              2
            ],
            [
              0.6,
              4
            ],
            [
              0.9,
              5
            ],
            [
              1.2,
              7
            ]
          ]
        },
        "label": "four other ramps"
      },
      {
        "set": {
          "rate": 0.1
        },
        "label": "rate = 0.1"
      }
    ],
    "good": [
      "ramps = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\ndunes = 2\nrate = 0.05\ndef score(ramps, mounds, dunes):\n    total = 0\n    for x, y in ramps:\n        gap = y - (mounds * x + dunes)\n        total += gap * gap\n    return total / len(ramps)\ndef slope_at(ramps, mounds, dunes):\n    return (score(ramps, mounds + 0.01, dunes) - score(ramps, mounds, dunes)) / 0.01\nfor mounds in [0.0, 3.0, 4.0]:\n    slope = slope_at(ramps, mounds, dunes)\n    step_size = rate * abs(slope)\n    print(\"weight:\", mounds, \"slope:\", round(slope, 3), \"step size:\", round(step_size, 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    ramps = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\n    dunes = 2\n    rate = 0.05\n    def score(ramps, mounds, dunes):\n        total = 0\n        for x, y in ramps:\n            gap = y - (mounds * x + dunes)\n            total += gap * gap\n        return total / len(ramps)\n    def slope_at(ramps, mounds, dunes):\n        return (score(ramps, mounds + 0.01, dunes) - score(ramps, mounds, dunes)) / 0.01\n    for mounds in [0.0, 3.0, 4.0]:\n        slope = slope_at(ramps, mounds, dunes)\n        step_size = rate * abs(slope)\n        print(\"weight:\", mounds, \"slope:\", round(slope, 3), \"step size:\", round(step_size, 3))\nprint('weight: 0.0 slope: -12.734 step size: 0.637\\nweight: 3.0 slope: -3.172 step size: 0.159\\nweight: 4.0 slope: 0.016 step size: 0.001')"
      }
    ]
  },
  {
    "key": "gradient:5",
    "cases": [
      {
        "set": {
          "knolls": [
            [
              0.3,
              2
            ],
            [
              0.6,
              4
            ],
            [
              0.9,
              5
            ],
            [
              1.2,
              7
            ]
          ]
        },
        "label": "four other knolls"
      },
      {
        "set": {
          "rate": 0.1
        },
        "label": "rate = 0.1"
      }
    ],
    "good": [
      "knolls = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\ncrests = 2\npeaks = 0.0\nrate = 0.05\ndef score(knolls, peaks, crests):\n    total = 0\n    for x, y in knolls:\n        gap = y - (peaks * x + crests)\n        total += gap * gap\n    return total / len(knolls)\ndef slope_at(knolls, peaks, crests):\n    return (score(knolls, peaks + 0.01, crests) - score(knolls, peaks, crests)) / 0.01\nprint(\"round weight score\")\nfor round_no in range(1, 31):\n    slope = slope_at(knolls, peaks, crests)\n    peaks = peaks - rate * slope\n    if round_no % 5 == 0:\n        print(str(round_no).ljust(8) + str(round(peaks, 3)).rjust(8) + str(round(score(knolls, peaks, crests), 4)).rjust(10))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    knolls = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\n    crests = 2\n    peaks = 0.0\n    rate = 0.05\n    def score(knolls, peaks, crests):\n        total = 0\n        for x, y in knolls:\n            gap = y - (peaks * x + crests)\n            total += gap * gap\n        return total / len(knolls)\n    def slope_at(knolls, peaks, crests):\n        return (score(knolls, peaks + 0.01, crests) - score(knolls, peaks, crests)) / 0.01\n    print(\"round weight score\")\n    for round_no in range(1, 31):\n        slope = slope_at(knolls, peaks, crests)\n        peaks = peaks - rate * slope\n        if round_no % 5 == 0:\n            print(str(round_no).ljust(8) + str(round(peaks, 3)).rjust(8) + str(round(score(knolls, peaks, crests), 4)).rjust(10))\nprint('round weight score\\n5 2.318 4.5088\\n10 3.291 0.801\\n15 3.7 0.1439\\n20 3.871 0.0265\\n25 3.943 0.0052\\n30 3.973 0.0011')"
      }
    ]
  },
  {
    "key": "gradient:7",
    "cases": [
      {
        "set": {
          "steps": [
            [
              0.3,
              2
            ],
            [
              0.6,
              4
            ],
            [
              0.9,
              5
            ],
            [
              1.2,
              7
            ]
          ]
        },
        "label": "four other steps"
      },
      {
        "set": {
          "stairs": 2.0
        },
        "label": "stairs = 2.0"
      }
    ],
    "good": [
      "steps = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\nstairs = 0.0\nrungs = 0.0\ndef score(steps, stairs, rungs):\n    total = 0\n    for x, y in steps:\n        gap = y - (stairs * x + rungs)\n        total += gap * gap\n    return total / len(steps)\nslope_w = (score(steps, stairs + 0.01, rungs) - score(steps, stairs, rungs)) / 0.01\nslope_b = (score(steps, stairs, rungs + 0.01) - score(steps, stairs, rungs)) / 0.01\nprint(\"weight slope:\", round(slope_w, 3))\nprint(\"intercept slope:\", round(slope_b, 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    steps = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\n    stairs = 0.0\n    rungs = 0.0\n    def score(steps, stairs, rungs):\n        total = 0\n        for x, y in steps:\n            gap = y - (stairs * x + rungs)\n            total += gap * gap\n        return total / len(steps)\n    slope_w = (score(steps, stairs + 0.01, rungs) - score(steps, stairs, rungs)) / 0.01\n    slope_b = (score(steps, stairs, rungs + 0.01) - score(steps, stairs, rungs)) / 0.01\n    print(\"weight slope:\", round(slope_w, 3))\n    print(\"intercept slope:\", round(slope_b, 3))\nprint('weight slope: -17.234\\nintercept slope: -12.99')"
      }
    ]
  },
  {
    "key": "gradient:8",
    "cases": [
      {
        "set": {
          "tiers": [
            [
              0.3,
              2
            ],
            [
              0.6,
              4
            ],
            [
              0.9,
              5
            ],
            [
              1.2,
              7
            ]
          ]
        },
        "label": "four other tiers"
      },
      {
        "set": {
          "rate": 0.1
        },
        "label": "rate = 0.1"
      }
    ],
    "good": [
      "tiers = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\nlayers = 0.0\nlevels = 0.0\nrate = 0.05\ndef score(tiers, layers, levels):\n    total = 0\n    for x, y in tiers:\n        gap = y - (layers * x + levels)\n        total += gap * gap\n    return total / len(tiers)\nprint(\"round weight intercept score\")\nfor round_no in range(1, 31):\n    slope_w = (score(tiers, layers + 0.01, levels) - score(tiers, layers, levels)) / 0.01\n    slope_b = (score(tiers, layers, levels + 0.01) - score(tiers, layers, levels)) / 0.01\n    layers = layers - rate * slope_w\n    levels = levels - rate * slope_b\n    if round_no % 10 == 0:\n        print(str(round_no).ljust(8) + str(round(layers, 3)).rjust(8) + str(round(levels, 3)).rjust(10) + str(round(score(tiers, layers, levels), 4)).rjust(10))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    tiers = [(0.25, 3), (0.5, 4), (0.75, 5), (1, 6), (1.25, 7), (1.5, 8), (1.75, 9), (2, 10)]\n    layers = 0.0\n    levels = 0.0\n    rate = 0.05\n    def score(tiers, layers, levels):\n        total = 0\n        for x, y in tiers:\n            gap = y - (layers * x + levels)\n            total += gap * gap\n        return total / len(tiers)\n    print(\"round weight intercept score\")\n    for round_no in range(1, 31):\n        slope_w = (score(tiers, layers + 0.01, levels) - score(tiers, layers, levels)) / 0.01\n        slope_b = (score(tiers, layers, levels + 0.01) - score(tiers, layers, levels)) / 0.01\n        layers = layers - rate * slope_w\n        levels = levels - rate * slope_b\n        if round_no % 10 == 0:\n            print(str(round_no).ljust(8) + str(round(layers, 3)).rjust(8) + str(round(levels, 3)).rjust(10) + str(round(score(tiers, layers, levels), 4)).rjust(10))\nprint('round weight intercept score\\n10 3.333 2.433 0.2466\\n20 3.584 2.508 0.0584\\n30 3.645 2.453 0.0441')"
      }
    ]
  },
  {
    "key": "gradient:9",
    "cases": [
      {
        "set": {
          "stages": [
            [
              0.2,
              0.4,
              1.0
            ],
            [
              0.6,
              0.8,
              2.5
            ],
            [
              1.0,
              1.2,
              4.0
            ],
            [
              0.4,
              0.6,
              1.8
            ]
          ]
        },
        "label": "four other stages"
      }
    ],
    "good": [
      "stages = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\ndef score(stages, w1, w2):\n    total = 0\n    for x1, x2, phases in stages:\n        gap = phases - (w1 * x1 + w2 * x2)\n        total += gap * gap\n    return total / len(stages)\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\nfor x1, x2, phases in stages:\n    print(x1, x2, phases)\nprint(\"rows:\", len(stages))\nprint(\"starting score:\", round(score(stages, 0.0, 0.0), 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    stages = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\n    def score(stages, w1, w2):\n        total = 0\n        for x1, x2, phases in stages:\n            gap = phases - (w1 * x1 + w2 * x2)\n            total += gap * gap\n        return total / len(stages)\n    print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\n    for x1, x2, phases in stages:\n        print(x1, x2, phases)\n    print(\"rows:\", len(stages))\n    print(\"starting score:\", round(score(stages, 0.0, 0.0), 3))\nprint('x1 x2 y\\n0.2 0.8 2.2\\n0.4 1.1 3.4\\n0.6 0.5 2.8\\n0.8 1 4.4\\n1 0.6 4.2\\n1.2 1.2 6\\n0.3 0.9 2.7\\n0.5 0.4 2.3\\n0.7 1.3 4.7\\n0.9 0.7 4.1\\nrows: 10\\nstarting score: 14.872')"
      }
    ]
  },
  {
    "key": "gradient:10",
    "cases": [
      {
        "set": {
          "laps": [
            [
              0.2,
              0.4,
              1.0
            ],
            [
              0.6,
              0.8,
              2.5
            ],
            [
              1.0,
              1.2,
              4.0
            ],
            [
              0.4,
              0.6,
              1.8
            ]
          ]
        },
        "label": "four other laps"
      },
      {
        "set": {
          "rate": 0.1
        },
        "label": "rate = 0.1"
      }
    ],
    "good": [
      "laps = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\ndef score(laps, w1, w2):\n    total = 0\n    for x1, x2, y in laps:\n        gap = y - (w1 * x1 + w2 * x2)\n        total += gap * gap\n    return total / len(laps)\ndef slopes(laps, w1, w2):\n    slope1 = (score(laps, w1 + 0.01, w2) - score(laps, w1, w2)) / 0.01\n    slope2 = (score(laps, w1, w2 + 0.01) - score(laps, w1, w2)) / 0.01\n    return slope1, slope2\nw1 = 0.0\nw2 = 0.0\nrate = 0.05\nslope1, slope2 = slopes(laps, w1, w2)\nprint(\"slope for w1:\", round(slope1, 3))\nprint(\"slope for w2:\", round(slope2, 3))\nw1 = w1 - rate * slope1\nw2 = w2 - rate * slope2\nprint(\"new w1:\", round(w1, 3), \"new w2:\", round(w2, 3))\nprint(\"new score:\", round(score(laps, w1, w2), 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    laps = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\n    def score(laps, w1, w2):\n        total = 0\n        for x1, x2, y in laps:\n            gap = y - (w1 * x1 + w2 * x2)\n            total += gap * gap\n        return total / len(laps)\n    def slopes(laps, w1, w2):\n        slope1 = (score(laps, w1 + 0.01, w2) - score(laps, w1, w2)) / 0.01\n        slope2 = (score(laps, w1, w2 + 0.01) - score(laps, w1, w2)) / 0.01\n        return slope1, slope2\n    w1 = 0.0\n    w2 = 0.0\n    rate = 0.05\n    slope1, slope2 = slopes(laps, w1, w2)\n    print(\"slope for w1:\", round(slope1, 3))\n    print(\"slope for w2:\", round(slope2, 3))\n    w1 = w1 - rate * slope1\n    w2 = w2 - rate * slope2\n    print(\"new w1:\", round(w1, 3), \"new w2:\", round(w2, 3))\n    print(\"new score:\", round(score(laps, w1, w2), 3))\nprint('slope for w1: -5.463\\nslope for w2: -6.662\\nnew w1: 0.273 new w2: 0.333\\nnew score: 11.39')"
      }
    ]
  },
  {
    "key": "gradient:11",
    "cases": [
      {
        "set": {
          "turns": [
            [
              0.2,
              0.4,
              1.0
            ],
            [
              0.6,
              0.8,
              2.5
            ],
            [
              1.0,
              1.2,
              4.0
            ],
            [
              0.4,
              0.6,
              1.8
            ]
          ]
        },
        "label": "four other turns"
      },
      {
        "set": {
          "rate": 0.1
        },
        "label": "rate = 0.1"
      }
    ],
    "good": [
      "turns = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\ndef score(turns, w1, w2):\n    total = 0\n    for x1, x2, y in turns:\n        gap = y - (w1 * x1 + w2 * x2)\n        total += gap * gap\n    return total / len(turns)\ndef slopes(turns, w1, w2):\n    slope1 = (score(turns, w1 + 0.01, w2) - score(turns, w1, w2)) / 0.01\n    slope2 = (score(turns, w1, w2 + 0.01) - score(turns, w1, w2)) / 0.01\n    return slope1, slope2\nw1 = 0.0\nw2 = 0.0\nrate = 0.05\nprint(\"round w1 w2 score\")\nfor round_no in range(1, 51):\n    slope1, slope2 = slopes(turns, w1, w2)\n    w1 = w1 - rate * slope1\n    w2 = w2 - rate * slope2\n    if round_no % 10 == 0:\n        print(str(round_no).ljust(8) + str(round(w1, 3)).rjust(8) + str(round(w2, 3)).rjust(8) + str(round(score(turns, w1, w2), 4)).rjust(10))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    turns = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\n    def score(turns, w1, w2):\n        total = 0\n        for x1, x2, y in turns:\n            gap = y - (w1 * x1 + w2 * x2)\n            total += gap * gap\n        return total / len(turns)\n    def slopes(turns, w1, w2):\n        slope1 = (score(turns, w1 + 0.01, w2) - score(turns, w1, w2)) / 0.01\n        slope2 = (score(turns, w1, w2 + 0.01) - score(turns, w1, w2)) / 0.01\n        return slope1, slope2\n    w1 = 0.0\n    w2 = 0.0\n    rate = 0.05\n    print(\"round w1 w2 score\")\n    for round_no in range(1, 51):\n        slope1, slope2 = slopes(turns, w1, w2)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        if round_no % 10 == 0:\n            print(str(round_no).ljust(8) + str(round(w1, 3)).rjust(8) + str(round(w2, 3)).rjust(8) + str(round(score(turns, w1, w2), 4)).rjust(10))\nprint('round w1 w2 score\\n10 1.63 1.938 1.0915\\n20 2.098 2.409 0.1398\\n30 2.26 2.501 0.0649\\n40 2.339 2.496 0.0517\\n50 2.393 2.468 0.0441')"
      }
    ]
  },
  {
    "key": "gradient:13",
    "cases": [
      {
        "set": {
          "paces": [
            [
              0.2,
              0.4,
              1.0
            ],
            [
              0.6,
              0.8,
              2.5
            ],
            [
              1.0,
              1.2,
              4.0
            ],
            [
              0.4,
              0.6,
              1.8
            ]
          ]
        },
        "label": "four other paces"
      }
    ],
    "good": [
      "paces = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\ndef score(paces, w1, w2):\n    total = 0\n    for x1, x2, y in paces:\n        gap = y - (w1 * x1 + w2 * x2)\n        total += gap * gap\n    return total / len(paces)\ndef slopes(paces, w1, w2):\n    slope1 = (score(paces, w1 + 0.01, w2) - score(paces, w1, w2)) / 0.01\n    slope2 = (score(paces, w1, w2 + 0.01) - score(paces, w1, w2)) / 0.01\n    return slope1, slope2\ndef run(paces, start_w1, start_w2, rate, rounds):\n    w1 = start_w1\n    w2 = start_w2\n    for round_no in range(rounds):\n        slope1, slope2 = slopes(paces, w1, w2)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n    return w1, w2, score(paces, w1, w2)\nfor rate in [0.001, 0.05, 0.5]:\n    w1, w2, end_score = run(paces, 0.0, 0.0, rate, 50)\n    print(\"rate:\", rate, \"w1:\", round(w1, 3), \"w2:\", round(w2, 3), \"score:\", round(end_score, 5))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    paces = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\n    def score(paces, w1, w2):\n        total = 0\n        for x1, x2, y in paces:\n            gap = y - (w1 * x1 + w2 * x2)\n            total += gap * gap\n        return total / len(paces)\n    def slopes(paces, w1, w2):\n        slope1 = (score(paces, w1 + 0.01, w2) - score(paces, w1, w2)) / 0.01\n        slope2 = (score(paces, w1, w2 + 0.01) - score(paces, w1, w2)) / 0.01\n        return slope1, slope2\n    def run(paces, start_w1, start_w2, rate, rounds):\n        w1 = start_w1\n        w2 = start_w2\n        for round_no in range(rounds):\n            slope1, slope2 = slopes(paces, w1, w2)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n        return w1, w2, score(paces, w1, w2)\n    for rate in [0.001, 0.05, 0.5]:\n        w1, w2, end_score = run(paces, 0.0, 0.0, rate, 50)\n        print(\"rate:\", rate, \"w1:\", round(w1, 3), \"w2:\", round(w2, 3), \"score:\", round(end_score, 5))\nprint('rate: 0.001 w1: 0.257 w2: 0.313 score: 11.58322\\nrate: 0.05 w1: 2.393 w2: 2.468 score: 0.04413\\nrate: 0.5 w1: 2.984 w2: 2.008 score: 4e-05')"
      }
    ]
  },
  {
    "key": "gradient:14",
    "cases": [
      {
        "set": {
          "rounds": [
            [
              0.2,
              0.4,
              1.0
            ],
            [
              0.6,
              0.8,
              2.5
            ],
            [
              1.0,
              1.2,
              4.0
            ],
            [
              0.4,
              0.6,
              1.8
            ]
          ]
        },
        "label": "four other rows"
      }
    ],
    "good": [
      "rounds = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\nx1_values = [row[0] for row in rounds]\nx2_values = [row[1] for row in rounds]\nmin1 = min(x1_values)\nmax1 = max(x1_values)\nmin2 = min(x2_values)\nmax2 = max(x2_values)\nspan1 = max1 - min1\nspan2 = max2 - min2\nscaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, moves) for x1, x2, moves in rounds]\nprint(\"x1 span:\", round(span1, 3), \"x2 span:\", round(span2, 3))\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\nfor sx1, sx2, moves in scaled_rows:\n    print(str(round(sx1, 3)).ljust(8) + str(round(sx2, 3)).rjust(8) + str(moves).rjust(8))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    rounds = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\n    x1_values = [row[0] for row in rounds]\n    x2_values = [row[1] for row in rounds]\n    min1 = min(x1_values)\n    max1 = max(x1_values)\n    min2 = min(x2_values)\n    max2 = max(x2_values)\n    span1 = max1 - min1\n    span2 = max2 - min2\n    scaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, moves) for x1, x2, moves in rounds]\n    print(\"x1 span:\", round(span1, 3), \"x2 span:\", round(span2, 3))\n    print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\n    for sx1, sx2, moves in scaled_rows:\n        print(str(round(sx1, 3)).ljust(8) + str(round(sx2, 3)).rjust(8) + str(moves).rjust(8))\nprint('x1 span: 1.0 x2 span: 0.9\\nx1 x2 y\\n0.0 0.444 2.2\\n0.2 0.778 3.4\\n0.4 0.111 2.8\\n0.6 0.667 4.4\\n0.8 0.222 4.2\\n1.0 0.889 6\\n0.1 0.556 2.7\\n0.3 0.0 2.3\\n0.5 1.0 4.7\\n0.7 0.333 4.1')"
      }
    ]
  },
  {
    "key": "gradient:15",
    "cases": [
      {
        "set": {
          "shifts": [
            [
              0.2,
              0.4,
              1.0
            ],
            [
              0.6,
              0.8,
              2.5
            ],
            [
              1.0,
              1.2,
              4.0
            ],
            [
              0.4,
              0.6,
              1.8
            ]
          ]
        },
        "label": "four other shifts"
      }
    ],
    "good": [
      "shifts = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\nx1_values = [row[0] for row in shifts]\nx2_values = [row[1] for row in shifts]\nmin1 = min(x1_values)\nmax1 = max(x1_values)\nmin2 = min(x2_values)\nmax2 = max(x2_values)\nspan1 = max1 - min1\nspan2 = max2 - min2\nscaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, y) for x1, x2, y in shifts]\ndef score(shifts, w1, w2):\n    total = 0\n    for x1, x2, y in shifts:\n        gap = y - (w1 * x1 + w2 * x2)\n        total += gap * gap\n    return total / len(shifts)\ndef slopes(shifts, w1, w2):\n    slope1 = (score(shifts, w1 + 0.01, w2) - score(shifts, w1, w2)) / 0.01\n    slope2 = (score(shifts, w1, w2 + 0.01) - score(shifts, w1, w2)) / 0.01\n    return slope1, slope2\ndef run(shifts, start_w1, start_w2, rate, rounds):\n    w1 = start_w1\n    w2 = start_w2\n    for round_no in range(rounds):\n        slope1, slope2 = slopes(shifts, w1, w2)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n    return w1, w2, score(shifts, w1, w2)\nw1, w2, end_score = run(scaled_rows, 0.0, 0.0, 0.05, 50)\nprint(\"scaled w1:\", round(w1, 3), \"scaled w2:\", round(w2, 3))\nprint(\"scaled end score:\", round(end_score, 4))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    shifts = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\n    x1_values = [row[0] for row in shifts]\n    x2_values = [row[1] for row in shifts]\n    min1 = min(x1_values)\n    max1 = max(x1_values)\n    min2 = min(x2_values)\n    max2 = max(x2_values)\n    span1 = max1 - min1\n    span2 = max2 - min2\n    scaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, y) for x1, x2, y in shifts]\n    def score(shifts, w1, w2):\n        total = 0\n        for x1, x2, y in shifts:\n            gap = y - (w1 * x1 + w2 * x2)\n            total += gap * gap\n        return total / len(shifts)\n    def slopes(shifts, w1, w2):\n        slope1 = (score(shifts, w1 + 0.01, w2) - score(shifts, w1, w2)) / 0.01\n        slope2 = (score(shifts, w1, w2 + 0.01) - score(shifts, w1, w2)) / 0.01\n        return slope1, slope2\n    def run(shifts, start_w1, start_w2, rate, rounds):\n        w1 = start_w1\n        w2 = start_w2\n        for round_no in range(rounds):\n            slope1, slope2 = slopes(shifts, w1, w2)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n        return w1, w2, score(shifts, w1, w2)\n    w1, w2, end_score = run(scaled_rows, 0.0, 0.0, 0.05, 50)\n    print(\"scaled w1:\", round(w1, 3), \"scaled w2:\", round(w2, 3))\n    print(\"scaled end score:\", round(end_score, 4))\nprint('scaled w1: 3.457 scaled w2: 3.265\\nscaled end score: 0.4679')"
      }
    ]
  },
  {
    "key": "gradient:16",
    "cases": [
      {
        "set": {
          "nudges": [
            [
              0.2,
              0.4,
              1.0
            ],
            [
              0.6,
              0.8,
              2.5
            ],
            [
              1.0,
              1.2,
              4.0
            ],
            [
              0.4,
              0.6,
              1.8
            ]
          ]
        },
        "label": "four other nudges"
      }
    ],
    "good": [
      "nudges = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\ndef score(nudges, w1, w2):\n    total = 0\n    for x1, x2, y in nudges:\n        gap = y - (w1 * x1 + w2 * x2)\n        total += gap * gap\n    return total / len(nudges)\ndef slopes(nudges, w1, w2):\n    slope1 = (score(nudges, w1 + 0.01, w2) - score(nudges, w1, w2)) / 0.01\n    slope2 = (score(nudges, w1, w2 + 0.01) - score(nudges, w1, w2)) / 0.01\n    return slope1, slope2\ndef run(nudges, start_w1, start_w2, rate, rounds):\n    w1 = start_w1\n    w2 = start_w2\n    for round_no in range(rounds):\n        slope1, slope2 = slopes(nudges, w1, w2)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n    return w1, w2, score(nudges, w1, w2)\nfor start in [(0.0, 0.0), (3.0, 3.0)]:\n    w1, w2, end_score = run(nudges, start[0], start[1], 0.05, 50)\n    print(\"start:\", start, \"end w1:\", round(w1, 3), \"end w2:\", round(w2, 3), \"end score:\", round(end_score, 5))\nprint(\"a different start or rate can find a different low spot\")"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    nudges = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\n    def score(nudges, w1, w2):\n        total = 0\n        for x1, x2, y in nudges:\n            gap = y - (w1 * x1 + w2 * x2)\n            total += gap * gap\n        return total / len(nudges)\n    def slopes(nudges, w1, w2):\n        slope1 = (score(nudges, w1 + 0.01, w2) - score(nudges, w1, w2)) / 0.01\n        slope2 = (score(nudges, w1, w2 + 0.01) - score(nudges, w1, w2)) / 0.01\n        return slope1, slope2\n    def run(nudges, start_w1, start_w2, rate, rounds):\n        w1 = start_w1\n        w2 = start_w2\n        for round_no in range(rounds):\n            slope1, slope2 = slopes(nudges, w1, w2)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n        return w1, w2, score(nudges, w1, w2)\n    for start in [(0.0, 0.0), (3.0, 3.0)]:\n        w1, w2, end_score = run(nudges, start[0], start[1], 0.05, 50)\n        print(\"start:\", start, \"end w1:\", round(w1, 3), \"end w2:\", round(w2, 3), \"end score:\", round(end_score, 5))\n    print(\"a different start or rate can find a different low spot\")\nprint('start: (0.0, 0.0) end w1: 2.393 end w2: 2.468 end score: 0.04413\\nstart: (3.0, 3.0) end w1: 2.666 end w2: 2.259 end score: 0.01343\\na different start or rate can find a different low spot')"
      }
    ]
  },
  {
    "key": "gradient:17",
    "cases": [
      {
        "set": {
          "tweaks": [
            [
              0.2,
              0.4,
              1.0
            ],
            [
              0.6,
              0.8,
              2.5
            ],
            [
              1.0,
              1.2,
              4.0
            ],
            [
              0.4,
              0.6,
              1.8
            ]
          ]
        },
        "label": "four other tweaks"
      },
      {
        "set": {
          "w1": 1.0,
          "w2": 1.0
        },
        "label": "w1 = 1.0 and w2 = 1.0"
      }
    ],
    "good": [
      "tweaks = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\nmin1 = min(row[0] for row in tweaks)\nmax1 = max(row[0] for row in tweaks)\nmin2 = min(row[1] for row in tweaks)\nmax2 = max(row[1] for row in tweaks)\nspan1 = max1 - min1\nspan2 = max2 - min2\nw1 = 3.0\nw2 = 2.0\nscaled_w1 = w1 * span1\nscaled_w2 = w2 * span2\noffset = w1 * min1 + w2 * min2\nprint(\"scaled weights:\", round(scaled_w1, 3), round(scaled_w2, 3))\nsame = True\nfor x1, x2, y in tweaks:\n    sx1 = (x1 - min1) / span1\n    sx2 = (x2 - min2) / span2\n    guess = w1 * x1 + w2 * x2\n    scaled_guess = scaled_w1 * sx1 + scaled_w2 * sx2 + offset\n    if abs(guess - scaled_guess) > 1e-9:\n        same = False\nprint(\"same guesses:\", same)"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    tweaks = [(0.2, 0.8, 2.2), (0.4, 1.1, 3.4), (0.6, 0.5, 2.8), (0.8, 1, 4.4), (1, 0.6, 4.2), (1.2, 1.2, 6), (0.3, 0.9, 2.7), (0.5, 0.4, 2.3), (0.7, 1.3, 4.7), (0.9, 0.7, 4.1)]\n    min1 = min(row[0] for row in tweaks)\n    max1 = max(row[0] for row in tweaks)\n    min2 = min(row[1] for row in tweaks)\n    max2 = max(row[1] for row in tweaks)\n    span1 = max1 - min1\n    span2 = max2 - min2\n    w1 = 3.0\n    w2 = 2.0\n    scaled_w1 = w1 * span1\n    scaled_w2 = w2 * span2\n    offset = w1 * min1 + w2 * min2\n    print(\"scaled weights:\", round(scaled_w1, 3), round(scaled_w2, 3))\n    same = True\n    for x1, x2, y in tweaks:\n        sx1 = (x1 - min1) / span1\n        sx2 = (x2 - min2) / span2\n        guess = w1 * x1 + w2 * x2\n        scaled_guess = scaled_w1 * sx1 + scaled_w2 * sx2 + offset\n        if abs(guess - scaled_guess) > 1e-9:\n            same = False\n    print(\"same guesses:\", same)\nprint('scaled weights: 3.0 1.8\\nsame guesses: true')"
      }
    ]
  },
  {
    "key": "gradient:18",
    "cases": [
      {
        "set": {
          "rows": [
            [
              1,
              2,
              10
            ],
            [
              2,
              1,
              8
            ],
            [
              3,
              1,
              12
            ],
            [
              1,
              3,
              12
            ]
          ]
        },
        "label": "five other rows"
      }
    ],
    "good": [
      "rows = [(0.3, 1, 2.4), (0.6, 0.8, 3.1), (0.9, 1.2, 4.6), (1.2, 0.5, 4.0), (1.5, 0.9, 5.9), (0.4, 1.3, 3.3), (0.7, 0.6, 3.0), (1.0, 1.0, 4.7)]\ndef score(rows, w1, w2):\n    total = 0\n    for x1, x2, y in rows:\n        gap = y - (w1 * x1 + w2 * x2)\n        total += gap * gap\n    return total / len(rows)\ndef slopes(rows, w1, w2):\n    slope1 = (score(rows, w1 + 0.01, w2) - score(rows, w1, w2)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01) - score(rows, w1, w2)) / 0.01\n    return slope1, slope2\ndef run(rows, start_w1, start_w2, rate, rounds):\n    w1 = start_w1\n    w2 = start_w2\n    for round_no in range(rounds):\n        slope1, slope2 = slopes(rows, w1, w2)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n    return w1, w2, score(rows, w1, w2)\nfor rate in [0.001, 0.05, 0.5]:\n    w1, w2, end_score = run(rows, 0.0, 0.0, rate, 40)\n    print(\"rate:\", rate, \"w1:\", round(w1, 3), \"w2:\", round(w2, 3), \"score:\", round(end_score, 5))\nmin1 = min(row[0] for row in rows)\nmax1 = max(row[0] for row in rows)\nmin2 = min(row[1] for row in rows)\nmax2 = max(row[1] for row in rows)\nspan1 = max1 - min1\nspan2 = max2 - min2\nscaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, y) for x1, x2, y in rows]\nw1, w2, end_score = run(scaled_rows, 0.0, 0.0, 0.05, 40)\nprint(\"scaled w1:\", round(w1, 3), \"scaled w2:\", round(w2, 3))\nprint(\"scaled end score:\", round(end_score, 4))\nprint(\"a different start or rate can find a different low spot\")\nprint(\"what you built: fast, slow and very slow rates, inputs scaled to the same range, and a plain caution.\")"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    rows = [(0.3, 1, 2.4), (0.6, 0.8, 3.1), (0.9, 1.2, 4.6), (1.2, 0.5, 4.0), (1.5, 0.9, 5.9), (0.4, 1.3, 3.3), (0.7, 0.6, 3.0), (1.0, 1.0, 4.7)]\n    def score(rows, w1, w2):\n        total = 0\n        for x1, x2, y in rows:\n            gap = y - (w1 * x1 + w2 * x2)\n            total += gap * gap\n        return total / len(rows)\n    def slopes(rows, w1, w2):\n        slope1 = (score(rows, w1 + 0.01, w2) - score(rows, w1, w2)) / 0.01\n        slope2 = (score(rows, w1, w2 + 0.01) - score(rows, w1, w2)) / 0.01\n        return slope1, slope2\n    def run(rows, start_w1, start_w2, rate, rounds):\n        w1 = start_w1\n        w2 = start_w2\n        for round_no in range(rounds):\n            slope1, slope2 = slopes(rows, w1, w2)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n        return w1, w2, score(rows, w1, w2)\n    for rate in [0.001, 0.05, 0.5]:\n        w1, w2, end_score = run(rows, 0.0, 0.0, rate, 40)\n        print(\"rate:\", rate, \"w1:\", round(w1, 3), \"w2:\", round(w2, 3), \"score:\", round(end_score, 5))\n    min1 = min(row[0] for row in rows)\n    max1 = max(row[0] for row in rows)\n    min2 = min(row[1] for row in rows)\n    max2 = max(row[1] for row in rows)\n    span1 = max1 - min1\n    span2 = max2 - min2\n    scaled_rows = [((x1 - min1) / span1, (x2 - min2) / span2, y) for x1, x2, y in rows]\n    w1, w2, end_score = run(scaled_rows, 0.0, 0.0, 0.05, 40)\n    print(\"scaled w1:\", round(w1, 3), \"scaled w2:\", round(w2, 3))\n    print(\"scaled end score:\", round(end_score, 4))\n    print(\"a different start or rate can find a different low spot\")\n    print(\"what you built: fast, slow and very slow rates, inputs scaled to the same range, and a plain caution.\")\nprint('rate: 0.001 w1: 0.268 w2: 0.267 score: 12.57693\\nrate: 0.05 w1: 2.473 w2: 2.032 score: 0.0531\\nrate: 0.5 w1: 2.843 w2: 1.685 score: 0.01632\\nscaled w1: 3.655 scaled w2: 3.186\\nscaled end score: 0.6801\\na different start or rate can find a different low spot\\nwhat you built: fast, slow and very slow rates, inputs scaled to the same range, and a plain caution.')"
      }
    ]
  },
  {
    "key": "gradient:19",
    "cases": [
      {
        "set": {
          "my_hills": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_hills"
      }
    ],
    "good": [
      "my_hills = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\nfor x1, x2, y in my_hills:\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(y).rjust(8))\nprint(\"rows:\", len(my_hills))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_hills = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"y\".rjust(8))\n    for x1, x2, y in my_hills:\n        print(str(x1).ljust(8) + str(x2).rjust(8) + str(y).rjust(8))\n    print(\"rows:\", len(my_hills))\nprint('x1 x2 y\\n1 2 9\\n2 1 10\\n3 1 13\\n1 3 11\\n2 2 12\\n3 2 15\\n4 1 16\\n1 4 13\\n2 3 14\\n3 3 17\\n4 2 18\\n4 4 22\\nrows: 12')"
      }
    ]
  },
  {
    "key": "gradient:20",
    "cases": [
      {
        "set": {
          "my_ridges": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_ridges"
      }
    ],
    "good": [
      "my_ridges = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_ridges, w1, w2, my_valleys):\n    total = 0\n    for x1, x2, my_basins in my_ridges:\n        gap = my_basins - (w1 * x1 + w2 * x2 + my_valleys)\n        total += gap * gap\n    return total / len(my_ridges)\nprint(\"score at w1=1.0, w2=1.0, b=0.0:\", round(score(my_ridges, 1.0, 1.0, 0.0), 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_ridges = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_ridges, w1, w2, my_valleys):\n        total = 0\n        for x1, x2, my_basins in my_ridges:\n            gap = my_basins - (w1 * x1 + w2 * x2 + my_valleys)\n            total += gap * gap\n        return total / len(my_ridges)\n    print(\"score at w1=1.0, w2=1.0, b=0.0:\", round(score(my_ridges, 1.0, 1.0, 0.0), 3))\nprint('score at w1=1.0, w2=1.0, b=0.0: 92.167')"
      }
    ]
  },
  {
    "key": "gradient:21",
    "cases": [
      {
        "set": {
          "my_hillsides": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_hillsides"
      }
    ],
    "good": [
      "my_hillsides = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_hillsides, w1, w2, my_banks):\n    total = 0\n    for x1, x2, y in my_hillsides:\n        gap = y - (w1 * x1 + w2 * x2 + my_banks)\n        total += gap * gap\n    return total / len(my_hillsides)\nw1 = 0.0\nw2 = 0.0\nmy_banks = 0.0\nslope1 = (score(my_hillsides, w1 + 0.01, w2, my_banks) - score(my_hillsides, w1, w2, my_banks)) / 0.01\nslope2 = (score(my_hillsides, w1, w2 + 0.01, my_banks) - score(my_hillsides, w1, w2, my_banks)) / 0.01\nprint(\"slope for w1:\", round(slope1, 3))\nprint(\"slope for w2:\", round(slope2, 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_hillsides = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_hillsides, w1, w2, my_banks):\n        total = 0\n        for x1, x2, y in my_hillsides:\n            gap = y - (w1 * x1 + w2 * x2 + my_banks)\n            total += gap * gap\n        return total / len(my_hillsides)\n    w1 = 0.0\n    w2 = 0.0\n    my_banks = 0.0\n    slope1 = (score(my_hillsides, w1 + 0.01, w2, my_banks) - score(my_hillsides, w1, w2, my_banks)) / 0.01\n    slope2 = (score(my_hillsides, w1, w2 + 0.01, my_banks) - score(my_hillsides, w1, w2, my_banks)) / 0.01\n    print(\"slope for w1:\", round(slope1, 3))\n    print(\"slope for w2:\", round(slope2, 3))\nprint('slope for w1: -77.258\\nslope for w2: -68.768')"
      }
    ]
  },
  {
    "key": "gradient:22",
    "cases": [
      {
        "set": {
          "my_ramps": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_ramps"
      }
    ],
    "good": [
      "my_ramps = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_ramps, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_ramps:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_ramps)\ndef slopes(my_ramps, w1, w2, b):\n    slope1 = (score(my_ramps, w1 + 0.01, w2, b) - score(my_ramps, w1, w2, b)) / 0.01\n    slope2 = (score(my_ramps, w1, w2 + 0.01, b) - score(my_ramps, w1, w2, b)) / 0.01\n    slope_b = (score(my_ramps, w1, w2, b + 0.01) - score(my_ramps, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_ramps, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_ramps, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nslope1, slope2, slope_b = slopes(my_ramps, 0.0, 0.0, 0.0)\nprint(\"slope for w1:\", round(slope1, 3))\nprint(\"slope for w2:\", round(slope2, 3))\nprint(\"slope for b:\", round(slope_b, 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_ramps = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_ramps, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_ramps:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_ramps)\n    def slopes(my_ramps, w1, w2, b):\n        slope1 = (score(my_ramps, w1 + 0.01, w2, b) - score(my_ramps, w1, w2, b)) / 0.01\n        slope2 = (score(my_ramps, w1, w2 + 0.01, b) - score(my_ramps, w1, w2, b)) / 0.01\n        slope_b = (score(my_ramps, w1, w2, b + 0.01) - score(my_ramps, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_ramps, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_ramps, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    slope1, slope2, slope_b = slopes(my_ramps, 0.0, 0.0, 0.0)\n    print(\"slope for w1:\", round(slope1, 3))\n    print(\"slope for w2:\", round(slope2, 3))\n    print(\"slope for b:\", round(slope_b, 3))\nprint('slope for w1: -77.258\\nslope for w2: -68.768\\nslope for b: -28.323')"
      }
    ]
  },
  {
    "key": "gradient:23",
    "cases": [
      {
        "set": {
          "my_dunes": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_dunes"
      }
    ],
    "good": [
      "my_dunes = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_dunes, w1, w2, my_mounds):\n    total = 0\n    for x1, x2, y in my_dunes:\n        gap = y - (w1 * x1 + w2 * x2 + my_mounds)\n        total += gap * gap\n    return total / len(my_dunes)\ndef slopes(my_dunes, w1, w2, my_mounds):\n    slope1 = (score(my_dunes, w1 + 0.01, w2, my_mounds) - score(my_dunes, w1, w2, my_mounds)) / 0.01\n    slope2 = (score(my_dunes, w1, w2 + 0.01, my_mounds) - score(my_dunes, w1, w2, my_mounds)) / 0.01\n    slope_b = (score(my_dunes, w1, w2, my_mounds + 0.01) - score(my_dunes, w1, w2, my_mounds)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_dunes, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    my_mounds = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_dunes, w1, w2, my_mounds)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        my_mounds = my_mounds - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": my_mounds}\nw1 = 0.0\nw2 = 0.0\nmy_mounds = 0.0\nrate = 0.05\nslope1, slope2, slope_b = slopes(my_dunes, w1, w2, my_mounds)\nw1 = w1 - rate * slope1\nw2 = w2 - rate * slope2\nmy_mounds = my_mounds - rate * slope_b\nprint(\"new w1:\", round(w1, 3), \"new w2:\", round(w2, 3), \"new b:\", round(my_mounds, 3))\nprint(\"new score:\", round(score(my_dunes, w1, w2, my_mounds), 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_dunes = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_dunes, w1, w2, my_mounds):\n        total = 0\n        for x1, x2, y in my_dunes:\n            gap = y - (w1 * x1 + w2 * x2 + my_mounds)\n            total += gap * gap\n        return total / len(my_dunes)\n    def slopes(my_dunes, w1, w2, my_mounds):\n        slope1 = (score(my_dunes, w1 + 0.01, w2, my_mounds) - score(my_dunes, w1, w2, my_mounds)) / 0.01\n        slope2 = (score(my_dunes, w1, w2 + 0.01, my_mounds) - score(my_dunes, w1, w2, my_mounds)) / 0.01\n        slope_b = (score(my_dunes, w1, w2, my_mounds + 0.01) - score(my_dunes, w1, w2, my_mounds)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_dunes, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        my_mounds = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_dunes, w1, w2, my_mounds)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            my_mounds = my_mounds - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": my_mounds}\n    w1 = 0.0\n    w2 = 0.0\n    my_mounds = 0.0\n    rate = 0.05\n    slope1, slope2, slope_b = slopes(my_dunes, w1, w2, my_mounds)\n    w1 = w1 - rate * slope1\n    w2 = w2 - rate * slope2\n    my_mounds = my_mounds - rate * slope_b\n    print(\"new w1:\", round(w1, 3), \"new w2:\", round(w2, 3), \"new b:\", round(my_mounds, 3))\n    print(\"new score:\", round(score(my_dunes, w1, w2, my_mounds), 3))\nprint('new w1: 3.863 new w2: 3.438 new b: 1.416\\nnew score: 26.797')"
      }
    ]
  },
  {
    "key": "gradient:25",
    "cases": [
      {
        "set": {
          "my_knolls": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_knolls"
      }
    ],
    "good": [
      "my_knolls = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_knolls, w1, w2, my_peaks):\n    total = 0\n    for x1, x2, y in my_knolls:\n        gap = y - (w1 * x1 + w2 * x2 + my_peaks)\n        total += gap * gap\n    return total / len(my_knolls)\ndef slopes(my_knolls, w1, w2, my_peaks):\n    slope1 = (score(my_knolls, w1 + 0.01, w2, my_peaks) - score(my_knolls, w1, w2, my_peaks)) / 0.01\n    slope2 = (score(my_knolls, w1, w2 + 0.01, my_peaks) - score(my_knolls, w1, w2, my_peaks)) / 0.01\n    slope_b = (score(my_knolls, w1, w2, my_peaks + 0.01) - score(my_knolls, w1, w2, my_peaks)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_knolls, my_crests, rate, rounds):\n    w1 = my_crests[\"w1\"]\n    w2 = my_crests[\"w2\"]\n    my_peaks = my_crests[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_knolls, w1, w2, my_peaks)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        my_peaks = my_peaks - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": my_peaks}\nmy_crests = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_knolls, my_crests, 0.05, 100)\nprint(\"final w1:\", round(end[\"w1\"], 3), \"final w2:\", round(end[\"w2\"], 3), \"final b:\", round(end[\"b\"], 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_knolls = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_knolls, w1, w2, my_peaks):\n        total = 0\n        for x1, x2, y in my_knolls:\n            gap = y - (w1 * x1 + w2 * x2 + my_peaks)\n            total += gap * gap\n        return total / len(my_knolls)\n    def slopes(my_knolls, w1, w2, my_peaks):\n        slope1 = (score(my_knolls, w1 + 0.01, w2, my_peaks) - score(my_knolls, w1, w2, my_peaks)) / 0.01\n        slope2 = (score(my_knolls, w1, w2 + 0.01, my_peaks) - score(my_knolls, w1, w2, my_peaks)) / 0.01\n        slope_b = (score(my_knolls, w1, w2, my_peaks + 0.01) - score(my_knolls, w1, w2, my_peaks)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_knolls, my_crests, rate, rounds):\n        w1 = my_crests[\"w1\"]\n        w2 = my_crests[\"w2\"]\n        my_peaks = my_crests[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_knolls, w1, w2, my_peaks)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            my_peaks = my_peaks - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": my_peaks}\n    my_crests = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_knolls, my_crests, 0.05, 100)\n    print(\"final w1:\", round(end[\"w1\"], 3), \"final w2:\", round(end[\"w2\"], 3), \"final b:\", round(end[\"b\"], 3))\nprint('final w1: 3.077 final w2: 2.088 final b: 1.56')"
      }
    ]
  },
  {
    "key": "gradient:26",
    "cases": [
      {
        "set": {
          "my_saddles": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_saddles"
      }
    ],
    "good": [
      "my_saddles = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_saddles, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_saddles:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_saddles)\ndef slopes(my_saddles, w1, w2, b):\n    slope1 = (score(my_saddles, w1 + 0.01, w2, b) - score(my_saddles, w1, w2, b)) / 0.01\n    slope2 = (score(my_saddles, w1, w2 + 0.01, b) - score(my_saddles, w1, w2, b)) / 0.01\n    slope_b = (score(my_saddles, w1, w2, b + 0.01) - score(my_saddles, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_saddles, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_saddles, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_saddles, start, 0.05, 100)\nstart_score = score(my_saddles, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(my_saddles, end[\"w1\"], end[\"w2\"], end[\"b\"])\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"score fell:\", end_score < start_score)"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_saddles = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_saddles, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_saddles:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_saddles)\n    def slopes(my_saddles, w1, w2, b):\n        slope1 = (score(my_saddles, w1 + 0.01, w2, b) - score(my_saddles, w1, w2, b)) / 0.01\n        slope2 = (score(my_saddles, w1, w2 + 0.01, b) - score(my_saddles, w1, w2, b)) / 0.01\n        slope_b = (score(my_saddles, w1, w2, b + 0.01) - score(my_saddles, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_saddles, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_saddles, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_saddles, start, 0.05, 100)\n    start_score = score(my_saddles, start[\"w1\"], start[\"w2\"], start[\"b\"])\n    end_score = score(my_saddles, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    print(\"score at start:\", round(start_score, 3))\n    print(\"score at end:\", round(end_score, 3))\n    print(\"score fell:\", end_score < start_score)\nprint('score at start: 213.167\\nscore at end: 0.014\\nscore fell: true')"
      }
    ]
  },
  {
    "key": "gradient:27",
    "cases": [
      {
        "set": {
          "my_ledges": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_ledges"
      }
    ],
    "good": [
      "my_ledges = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_ledges, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_ledges:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_ledges)\ndef slopes(my_ledges, w1, w2, b):\n    slope1 = (score(my_ledges, w1 + 0.01, w2, b) - score(my_ledges, w1, w2, b)) / 0.01\n    slope2 = (score(my_ledges, w1, w2 + 0.01, b) - score(my_ledges, w1, w2, b)) / 0.01\n    slope_b = (score(my_ledges, w1, w2, b + 0.01) - score(my_ledges, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_ledges, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_ledges, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_ledges, start, 0.05, 100)\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nprint(\"final weights:\", final)\nprint(\"w1:\", final[\"w1\"], \"w2:\", final[\"w2\"], \"b:\", final[\"b\"])"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_ledges = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_ledges, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_ledges:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_ledges)\n    def slopes(my_ledges, w1, w2, b):\n        slope1 = (score(my_ledges, w1 + 0.01, w2, b) - score(my_ledges, w1, w2, b)) / 0.01\n        slope2 = (score(my_ledges, w1, w2 + 0.01, b) - score(my_ledges, w1, w2, b)) / 0.01\n        slope_b = (score(my_ledges, w1, w2, b + 0.01) - score(my_ledges, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_ledges, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_ledges, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_ledges, start, 0.05, 100)\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    print(\"final weights:\", final)\n    print(\"w1:\", final[\"w1\"], \"w2:\", final[\"w2\"], \"b:\", final[\"b\"])\nprint(\"final weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\\nw1: 3.077 w2: 2.088 b: 1.56\")"
      }
    ]
  },
  {
    "key": "gradient:28",
    "cases": [
      {
        "set": {
          "my_shelves": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_shelves"
      }
    ],
    "good": [
      "my_shelves = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_shelves, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_shelves:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_shelves)\ndef slopes(my_shelves, w1, w2, b):\n    slope1 = (score(my_shelves, w1 + 0.01, w2, b) - score(my_shelves, w1, w2, b)) / 0.01\n    slope2 = (score(my_shelves, w1, w2 + 0.01, b) - score(my_shelves, w1, w2, b)) / 0.01\n    slope_b = (score(my_shelves, w1, w2, b + 0.01) - score(my_shelves, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_shelves, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_shelves, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_shelves, start, 0.05, 100)\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nfor x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(\"row:\", (x1, x2), \"guess:\", round(guess, 3))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_shelves = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_shelves, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_shelves:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_shelves)\n    def slopes(my_shelves, w1, w2, b):\n        slope1 = (score(my_shelves, w1 + 0.01, w2, b) - score(my_shelves, w1, w2, b)) / 0.01\n        slope2 = (score(my_shelves, w1, w2 + 0.01, b) - score(my_shelves, w1, w2, b)) / 0.01\n        slope_b = (score(my_shelves, w1, w2, b + 0.01) - score(my_shelves, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_shelves, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_shelves, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_shelves, start, 0.05, 100)\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    new_rows = [(2, 1), (1, 3), (3, 4)]\n    for x1, x2 in new_rows:\n        guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n        print(\"row:\", (x1, x2), \"guess:\", round(guess, 3))\nprint('row: (2, 1) guess: 9.802\\nrow: (1, 3) guess: 10.901\\nrow: (3, 4) guess: 19.143')"
      }
    ]
  },
  {
    "key": "gradient:29",
    "cases": [
      {
        "set": {
          "my_steps": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_steps"
      }
    ],
    "good": [
      "my_steps = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_steps, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_steps:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_steps)\ndef slopes(my_steps, w1, w2, b):\n    slope1 = (score(my_steps, w1 + 0.01, w2, b) - score(my_steps, w1, w2, b)) / 0.01\n    slope2 = (score(my_steps, w1, w2 + 0.01, b) - score(my_steps, w1, w2, b)) / 0.01\n    slope_b = (score(my_steps, w1, w2, b + 0.01) - score(my_steps, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_steps, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_steps, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_steps, start, 0.05, 100)\nstart_score = score(my_steps, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(my_steps, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nnew_guesses = [round(final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"], 3) for x1, x2 in new_rows]\nprint(\"rows:\", len(my_steps))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"new guesses:\", new_guesses)"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_steps = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_steps, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_steps:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_steps)\n    def slopes(my_steps, w1, w2, b):\n        slope1 = (score(my_steps, w1 + 0.01, w2, b) - score(my_steps, w1, w2, b)) / 0.01\n        slope2 = (score(my_steps, w1, w2 + 0.01, b) - score(my_steps, w1, w2, b)) / 0.01\n        slope_b = (score(my_steps, w1, w2, b + 0.01) - score(my_steps, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_steps, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_steps, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_steps, start, 0.05, 100)\n    start_score = score(my_steps, start[\"w1\"], start[\"w2\"], start[\"b\"])\n    end_score = score(my_steps, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    new_rows = [(2, 1), (1, 3), (3, 4)]\n    new_guesses = [round(final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"], 3) for x1, x2 in new_rows]\n    print(\"rows:\", len(my_steps))\n    print(\"score at start:\", round(start_score, 3))\n    print(\"score at end:\", round(end_score, 3))\n    print(\"final weights:\", final)\n    print(\"new guesses:\", new_guesses)\nprint(\"rows: 12\\nscore at start: 213.167\\nscore at end: 0.014\\nfinal weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\\nnew guesses: [9.802, 10.901, 19.143]\")"
      }
    ]
  },
  {
    "key": "gradient:30",
    "cases": [
      {
        "set": {
          "rows": [
            [
              1,
              2,
              10
            ],
            [
              2,
              1,
              8
            ],
            [
              3,
              1,
              12
            ],
            [
              1,
              3,
              12
            ]
          ]
        },
        "label": "five other rows"
      }
    ],
    "good": [
      "rows = [(1, 1, 7), (2, 1, 8), (1, 2, 10), (3, 1, 11), (2, 2, 12), (3, 3, 16), (1, 3, 11), (4, 1, 13)]\ndef score(rows, w1, w2, b):\n    total = 0\n    for x1, x2, y in rows:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nnew_guesses = [round(final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"], 3) for x1, x2 in new_rows]\nprint(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"new guesses:\", new_guesses)\nprint(\"what you built: a fresh project run with the final weights in a dict and three new rows guessed.\")"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    rows = [(1, 1, 7), (2, 1, 8), (1, 2, 10), (3, 1, 11), (2, 2, 12), (3, 3, 16), (1, 3, 11), (4, 1, 13)]\n    def score(rows, w1, w2, b):\n        total = 0\n        for x1, x2, y in rows:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(rows)\n    def slopes(rows, w1, w2, b):\n        slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n        slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n        slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(rows, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(rows, start, 0.05, 100)\n    start_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\n    end_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    new_rows = [(2, 1), (1, 3), (3, 4)]\n    new_guesses = [round(final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"], 3) for x1, x2 in new_rows]\n    print(\"rows:\", len(rows))\n    print(\"score at start:\", round(start_score, 3))\n    print(\"score at end:\", round(end_score, 3))\n    print(\"final weights:\", final)\n    print(\"new guesses:\", new_guesses)\n    print(\"what you built: a fresh project run with the final weights in a dict and three new rows guessed.\")\nprint(\"rows: 8\\nscore at start: 128.0\\nscore at end: 0.308\\nfinal weights: {'w1': 2.157, 'w2': 2.605, 'b': 1.815}\\nnew guesses: [8.734, 11.787, 18.706]\\nwhat you built: a fresh project run with the final weights in a dict and three new rows guessed.\")"
      }
    ]
  },
  {
    "key": "gradient:31",
    "cases": [
      {
        "set": {
          "my_stairs": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_stairs"
      },
      {
        "set": {
          "new_rows": [
            [
              2,
              1
            ],
            [
              1,
              3
            ]
          ]
        },
        "label": "only two new rows"
      }
    ],
    "good": [
      "my_stairs = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_stairs, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_stairs:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_stairs)\ndef slopes(my_stairs, w1, w2, b):\n    slope1 = (score(my_stairs, w1 + 0.01, w2, b) - score(my_stairs, w1, w2, b)) / 0.01\n    slope2 = (score(my_stairs, w1, w2 + 0.01, b) - score(my_stairs, w1, w2, b)) / 0.01\n    slope_b = (score(my_stairs, w1, w2, b + 0.01) - score(my_stairs, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_stairs, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_stairs, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_stairs, start, 0.05, 100)\nstart_score = score(my_stairs, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(my_stairs, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nprint(\"score fell:\", end_score < start_score)\nprint(\"weights changed:\", final != start)\nprint(\"rows guessed:\", len(new_rows))\nchecks_passed = end_score < start_score and final != start and len(new_rows) == 3\nprint(\"checks passed:\", checks_passed)"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_stairs = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_stairs, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_stairs:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_stairs)\n    def slopes(my_stairs, w1, w2, b):\n        slope1 = (score(my_stairs, w1 + 0.01, w2, b) - score(my_stairs, w1, w2, b)) / 0.01\n        slope2 = (score(my_stairs, w1, w2 + 0.01, b) - score(my_stairs, w1, w2, b)) / 0.01\n        slope_b = (score(my_stairs, w1, w2, b + 0.01) - score(my_stairs, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_stairs, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_stairs, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_stairs, start, 0.05, 100)\n    start_score = score(my_stairs, start[\"w1\"], start[\"w2\"], start[\"b\"])\n    end_score = score(my_stairs, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    new_rows = [(2, 1), (1, 3), (3, 4)]\n    print(\"score fell:\", end_score < start_score)\n    print(\"weights changed:\", final != start)\n    print(\"rows guessed:\", len(new_rows))\n    checks_passed = end_score < start_score and final != start and len(new_rows) == 3\n    print(\"checks passed:\", checks_passed)\nprint('score fell: true\\nweights changed: true\\nrows guessed: 3\\nchecks passed: true')"
      }
    ]
  },
  {
    "key": "gradient:32",
    "cases": [
      {
        "set": {
          "my_rungs": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_rungs"
      }
    ],
    "good": [
      "my_rungs = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_rungs, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_rungs:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_rungs)\ndef slopes(my_rungs, w1, w2, b):\n    slope1 = (score(my_rungs, w1 + 0.01, w2, b) - score(my_rungs, w1, w2, b)) / 0.01\n    slope2 = (score(my_rungs, w1, w2 + 0.01, b) - score(my_rungs, w1, w2, b)) / 0.01\n    slope_b = (score(my_rungs, w1, w2, b + 0.01) - score(my_rungs, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_rungs, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_rungs, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_rungs, start, 0.05, 100)\nend_score = score(my_rungs, end[\"w1\"], end[\"w2\"], end[\"b\"])\nstart_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\nend_two = run(my_rungs, start_two, 0.05, 100)\nprint(\"end score from zero:\", round(end_score, 4))\nprint(\"end score from one:\", round(score(my_rungs, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"]), 4))\nprint(\"end w1:\", round(end_two[\"w1\"], 3), \"end w2:\", round(end_two[\"w2\"], 3), \"end b:\", round(end_two[\"b\"], 3))\nprint(\"a different start can stop at a different score\")"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_rungs = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_rungs, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_rungs:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_rungs)\n    def slopes(my_rungs, w1, w2, b):\n        slope1 = (score(my_rungs, w1 + 0.01, w2, b) - score(my_rungs, w1, w2, b)) / 0.01\n        slope2 = (score(my_rungs, w1, w2 + 0.01, b) - score(my_rungs, w1, w2, b)) / 0.01\n        slope_b = (score(my_rungs, w1, w2, b + 0.01) - score(my_rungs, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_rungs, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_rungs, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_rungs, start, 0.05, 100)\n    end_score = score(my_rungs, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    start_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\n    end_two = run(my_rungs, start_two, 0.05, 100)\n    print(\"end score from zero:\", round(end_score, 4))\n    print(\"end score from one:\", round(score(my_rungs, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"]), 4))\n    print(\"end w1:\", round(end_two[\"w1\"], 3), \"end w2:\", round(end_two[\"w2\"], 3), \"end b:\", round(end_two[\"b\"], 3))\n    print(\"a different start can stop at a different score\")\nprint('end score from zero: 0.014\\nend score from one: 0.0281\\nend w1: 3.111 end w2: 2.125 end b: 1.375\\na different start can stop at a different score')"
      }
    ]
  },
  {
    "key": "gradient:34",
    "cases": [
      {
        "set": {
          "my_tiers": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_tiers"
      }
    ],
    "good": [
      "my_tiers = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_tiers, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_tiers:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_tiers)\ndef slopes(my_tiers, w1, w2, b):\n    slope1 = (score(my_tiers, w1 + 0.01, w2, b) - score(my_tiers, w1, w2, b)) / 0.01\n    slope2 = (score(my_tiers, w1, w2 + 0.01, b) - score(my_tiers, w1, w2, b)) / 0.01\n    slope_b = (score(my_tiers, w1, w2, b + 0.01) - score(my_tiers, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_tiers, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_tiers, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_tiers, start, 0.05, 100)\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\nfor x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_tiers = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_tiers, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_tiers:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_tiers)\n    def slopes(my_tiers, w1, w2, b):\n        slope1 = (score(my_tiers, w1 + 0.01, w2, b) - score(my_tiers, w1, w2, b)) / 0.01\n        slope2 = (score(my_tiers, w1, w2 + 0.01, b) - score(my_tiers, w1, w2, b)) / 0.01\n        slope_b = (score(my_tiers, w1, w2, b + 0.01) - score(my_tiers, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_tiers, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_tiers, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_tiers, start, 0.05, 100)\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    new_rows = [(2, 1), (1, 3), (3, 4)]\n    print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\n    for x1, x2 in new_rows:\n        guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n        print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\nprint('x1 x2 guess\\n2 1 9.802\\n1 3 10.901\\n3 4 19.143')"
      }
    ]
  },
  {
    "key": "gradient:35",
    "cases": [
      {
        "set": {
          "my_layers": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_layers"
      }
    ],
    "good": [
      "my_layers = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_layers, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_layers:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_layers)\ndef slopes(my_layers, w1, w2, b):\n    slope1 = (score(my_layers, w1 + 0.01, w2, b) - score(my_layers, w1, w2, b)) / 0.01\n    slope2 = (score(my_layers, w1, w2 + 0.01, b) - score(my_layers, w1, w2, b)) / 0.01\n    slope_b = (score(my_layers, w1, w2, b + 0.01) - score(my_layers, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_layers, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_layers, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_layers, start, 0.05, 100)\nstart_score = score(my_layers, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(my_layers, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nchecks_passed = end_score < start_score and final != start and len(new_rows) == 3\nprint(\"rows:\", len(my_layers))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"checks passed:\", checks_passed)"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_layers = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_layers, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_layers:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_layers)\n    def slopes(my_layers, w1, w2, b):\n        slope1 = (score(my_layers, w1 + 0.01, w2, b) - score(my_layers, w1, w2, b)) / 0.01\n        slope2 = (score(my_layers, w1, w2 + 0.01, b) - score(my_layers, w1, w2, b)) / 0.01\n        slope_b = (score(my_layers, w1, w2, b + 0.01) - score(my_layers, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_layers, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_layers, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_layers, start, 0.05, 100)\n    start_score = score(my_layers, start[\"w1\"], start[\"w2\"], start[\"b\"])\n    end_score = score(my_layers, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    new_rows = [(2, 1), (1, 3), (3, 4)]\n    checks_passed = end_score < start_score and final != start and len(new_rows) == 3\n    print(\"rows:\", len(my_layers))\n    print(\"score at start:\", round(start_score, 3))\n    print(\"score at end:\", round(end_score, 3))\n    print(\"final weights:\", final)\n    print(\"checks passed:\", checks_passed)\nprint(\"rows: 12\\nscore at start: 213.167\\nscore at end: 0.014\\nfinal weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\\nchecks passed: true\")"
      }
    ]
  },
  {
    "key": "gradient:36",
    "cases": [
      {
        "set": {
          "rows": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other rows"
      }
    ],
    "good": [
      "rows = [(1, 1, 6), (2, 1, 9), (1, 2, 9), (3, 1, 11), (2, 2, 11), (1, 3, 13), (3, 2, 14), (4, 1, 14), (2, 3, 16)]\ndef score(rows, w1, w2, b):\n    total = 0\n    for x1, x2, y in rows:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.05, 100)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(1, 4), (3, 2), (2, 2)]\nprint(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\nfor x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\nprint(\"rows guessed:\", len(new_rows))\nchecks_passed = end_score < start_score and final != start and len(new_rows) == 3\nprint(\"checks passed:\", checks_passed)\nprint(\"a different start or rate can find a different low spot\")\nprint(\"what you built: a nine-row project with a report, three aligned guesses, checks, and a plain caution.\")"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    rows = [(1, 1, 6), (2, 1, 9), (1, 2, 9), (3, 1, 11), (2, 2, 11), (1, 3, 13), (3, 2, 14), (4, 1, 14), (2, 3, 16)]\n    def score(rows, w1, w2, b):\n        total = 0\n        for x1, x2, y in rows:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(rows)\n    def slopes(rows, w1, w2, b):\n        slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n        slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n        slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(rows, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(rows, start, 0.05, 100)\n    start_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\n    end_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    new_rows = [(1, 4), (3, 2), (2, 2)]\n    print(\"rows:\", len(rows))\n    print(\"score at start:\", round(start_score, 3))\n    print(\"score at end:\", round(end_score, 3))\n    print(\"final weights:\", final)\n    print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\n    for x1, x2 in new_rows:\n        guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n        print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\n    print(\"rows guessed:\", len(new_rows))\n    checks_passed = end_score < start_score and final != start and len(new_rows) == 3\n    print(\"checks passed:\", checks_passed)\n    print(\"a different start or rate can find a different low spot\")\n    print(\"what you built: a nine-row project with a report, three aligned guesses, checks, and a plain caution.\")\nprint(\"rows: 9\\nscore at start: 139.667\\nscore at end: 0.282\\nfinal weights: {'w1': 2.4, 'w2': 3.18, 'b': 0.762}\\nx1 x2 guess\\n1 4 15.882\\n3 2 14.322\\n2 2 11.922\\nrows guessed: 3\\nchecks passed: true\\na different start or rate can find a different low spot\\nwhat you built: a nine-row project with a report, three aligned guesses, checks, and a plain caution.\")"
      }
    ]
  },
  {
    "key": "gradient:37",
    "cases": [
      {
        "set": {
          "my_levels": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_levels"
      }
    ],
    "good": [
      "my_levels = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_levels, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_levels:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_levels)\ndef slopes(my_levels, w1, w2, b):\n    slope1 = (score(my_levels, w1 + 0.01, w2, b) - score(my_levels, w1, w2, b)) / 0.01\n    slope2 = (score(my_levels, w1, w2 + 0.01, b) - score(my_levels, w1, w2, b)) / 0.01\n    slope_b = (score(my_levels, w1, w2, b + 0.01) - score(my_levels, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_levels, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_levels, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_levels, start, 0.05, 100)\nstart_score = score(my_levels, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(my_levels, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nprint(\"rows:\", len(my_levels))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\nfor x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\nprint(\"rows guessed:\", len(new_rows))\nchecks_passed = end_score < start_score and final != start and len(new_rows) == 3\nprint(\"checks passed:\", checks_passed)"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_levels = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_levels, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_levels:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_levels)\n    def slopes(my_levels, w1, w2, b):\n        slope1 = (score(my_levels, w1 + 0.01, w2, b) - score(my_levels, w1, w2, b)) / 0.01\n        slope2 = (score(my_levels, w1, w2 + 0.01, b) - score(my_levels, w1, w2, b)) / 0.01\n        slope_b = (score(my_levels, w1, w2, b + 0.01) - score(my_levels, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_levels, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_levels, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_levels, start, 0.05, 100)\n    start_score = score(my_levels, start[\"w1\"], start[\"w2\"], start[\"b\"])\n    end_score = score(my_levels, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    new_rows = [(2, 1), (1, 3), (3, 4)]\n    print(\"rows:\", len(my_levels))\n    print(\"score at start:\", round(start_score, 3))\n    print(\"score at end:\", round(end_score, 3))\n    print(\"final weights:\", final)\n    print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\n    for x1, x2 in new_rows:\n        guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n        print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\n    print(\"rows guessed:\", len(new_rows))\n    checks_passed = end_score < start_score and final != start and len(new_rows) == 3\n    print(\"checks passed:\", checks_passed)\nprint(\"rows: 12\\nscore at start: 213.167\\nscore at end: 0.014\\nfinal weights: {'w1': 3.077, 'w2': 2.088, 'b': 1.56}\\nx1 x2 guess\\n2 1 9.802\\n1 3 10.901\\n3 4 19.143\\nrows guessed: 3\\nchecks passed: true\")"
      }
    ]
  },
  {
    "key": "gradient:38",
    "cases": [
      {
        "set": {
          "my_stages": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_stages"
      }
    ],
    "good": [
      "my_stages = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_stages, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_stages:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_stages)\ndef slopes(my_stages, w1, w2, b):\n    slope1 = (score(my_stages, w1 + 0.01, w2, b) - score(my_stages, w1, w2, b)) / 0.01\n    slope2 = (score(my_stages, w1, w2 + 0.01, b) - score(my_stages, w1, w2, b)) / 0.01\n    slope_b = (score(my_stages, w1, w2, b + 0.01) - score(my_stages, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_stages, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_stages, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\nend_two = run(my_stages, start_two, 0.05, 100)\nstart_two_score = score(my_stages, start_two[\"w1\"], start_two[\"w2\"], start_two[\"b\"])\nend_two_score = score(my_stages, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"])\nfinal_two = {\"w1\": round(end_two[\"w1\"], 3), \"w2\": round(end_two[\"w2\"], 3), \"b\": round(end_two[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nprint(\"rows:\", len(my_stages))\nprint(\"score at start:\", round(start_two_score, 3))\nprint(\"score at end:\", round(end_two_score, 4))\nprint(\"final weights:\", final_two)\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\nfor x1, x2 in new_rows:\n    guess = final_two[\"w1\"] * x1 + final_two[\"w2\"] * x2 + final_two[\"b\"]\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\nprint(\"rows guessed:\", len(new_rows))\nchecks_two = end_two_score < start_two_score and final_two != start_two and len(new_rows) == 3\nprint(\"checks passed:\", checks_two)\nprint(\"a different start or rate can find a different low spot\")"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_stages = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_stages, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_stages:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_stages)\n    def slopes(my_stages, w1, w2, b):\n        slope1 = (score(my_stages, w1 + 0.01, w2, b) - score(my_stages, w1, w2, b)) / 0.01\n        slope2 = (score(my_stages, w1, w2 + 0.01, b) - score(my_stages, w1, w2, b)) / 0.01\n        slope_b = (score(my_stages, w1, w2, b + 0.01) - score(my_stages, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_stages, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_stages, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\n    end_two = run(my_stages, start_two, 0.05, 100)\n    start_two_score = score(my_stages, start_two[\"w1\"], start_two[\"w2\"], start_two[\"b\"])\n    end_two_score = score(my_stages, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"])\n    final_two = {\"w1\": round(end_two[\"w1\"], 3), \"w2\": round(end_two[\"w2\"], 3), \"b\": round(end_two[\"b\"], 3)}\n    new_rows = [(2, 1), (1, 3), (3, 4)]\n    print(\"rows:\", len(my_stages))\n    print(\"score at start:\", round(start_two_score, 3))\n    print(\"score at end:\", round(end_two_score, 4))\n    print(\"final weights:\", final_two)\n    print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\n    for x1, x2 in new_rows:\n        guess = final_two[\"w1\"] * x1 + final_two[\"w2\"] * x2 + final_two[\"b\"]\n        print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\n    print(\"rows guessed:\", len(new_rows))\n    checks_two = end_two_score < start_two_score and final_two != start_two and len(new_rows) == 3\n    print(\"checks passed:\", checks_two)\n    print(\"a different start or rate can find a different low spot\")\nprint(\"rows: 12\\nscore at start: 92.167\\nscore at end: 0.0281\\nfinal weights: {'w1': 3.111, 'w2': 2.125, 'b': 1.375}\\nx1 x2 guess\\n2 1 9.722\\n1 3 10.861\\n3 4 19.208\\nrows guessed: 3\\nchecks passed: true\\na different start or rate can find a different low spot\")"
      }
    ]
  },
  {
    "key": "gradient:39",
    "cases": [
      {
        "set": {
          "my_phases": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other my_phases"
      },
      {
        "set": {
          "new_rows": [
            [
              2,
              1
            ],
            [
              1,
              3
            ]
          ]
        },
        "label": "only two new rows"
      }
    ],
    "good": [
      "my_phases = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\ndef score(my_phases, w1, w2, b):\n    total = 0\n    for x1, x2, y in my_phases:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(my_phases)\ndef slopes(my_phases, w1, w2, b):\n    slope1 = (score(my_phases, w1 + 0.01, w2, b) - score(my_phases, w1, w2, b)) / 0.01\n    slope2 = (score(my_phases, w1, w2 + 0.01, b) - score(my_phases, w1, w2, b)) / 0.01\n    slope_b = (score(my_phases, w1, w2, b + 0.01) - score(my_phases, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(my_phases, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(my_phases, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(my_phases, start, 0.05, 100)\nstart_score = score(my_phases, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(my_phases, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nstart_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\nend_two = run(my_phases, start_two, 0.05, 100)\nstart_two_score = score(my_phases, start_two[\"w1\"], start_two[\"w2\"], start_two[\"b\"])\nend_two_score = score(my_phases, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"])\nfinal_two = {\"w1\": round(end_two[\"w1\"], 3), \"w2\": round(end_two[\"w2\"], 3), \"b\": round(end_two[\"b\"], 3)}\nnew_rows = [(2, 1), (1, 3), (3, 4)]\nchecks_one = end_score < start_score and final != start and len(new_rows) == 3\nchecks_two = end_two_score < start_two_score and final_two != start_two and len(new_rows) == 3\nprint(\"checks from zero:\", checks_one)\nprint(\"checks from one:\", checks_two)\nprint(\"all checks passed:\", checks_one and checks_two)\nprint(\"a different start or rate can find a different low spot\")"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    my_phases = [(1, 2, 9), (2, 1, 10), (3, 1, 13), (1, 3, 11), (2, 2, 12), (3, 2, 15), (4, 1, 16), (1, 4, 13), (2, 3, 14), (3, 3, 17), (4, 2, 18), (4, 4, 22)]\n    def score(my_phases, w1, w2, b):\n        total = 0\n        for x1, x2, y in my_phases:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(my_phases)\n    def slopes(my_phases, w1, w2, b):\n        slope1 = (score(my_phases, w1 + 0.01, w2, b) - score(my_phases, w1, w2, b)) / 0.01\n        slope2 = (score(my_phases, w1, w2 + 0.01, b) - score(my_phases, w1, w2, b)) / 0.01\n        slope_b = (score(my_phases, w1, w2, b + 0.01) - score(my_phases, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(my_phases, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(my_phases, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(my_phases, start, 0.05, 100)\n    start_score = score(my_phases, start[\"w1\"], start[\"w2\"], start[\"b\"])\n    end_score = score(my_phases, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    start_two = {\"w1\": 1.0, \"w2\": 1.0, \"b\": 0.0}\n    end_two = run(my_phases, start_two, 0.05, 100)\n    start_two_score = score(my_phases, start_two[\"w1\"], start_two[\"w2\"], start_two[\"b\"])\n    end_two_score = score(my_phases, end_two[\"w1\"], end_two[\"w2\"], end_two[\"b\"])\n    final_two = {\"w1\": round(end_two[\"w1\"], 3), \"w2\": round(end_two[\"w2\"], 3), \"b\": round(end_two[\"b\"], 3)}\n    new_rows = [(2, 1), (1, 3), (3, 4)]\n    checks_one = end_score < start_score and final != start and len(new_rows) == 3\n    checks_two = end_two_score < start_two_score and final_two != start_two and len(new_rows) == 3\n    print(\"checks from zero:\", checks_one)\n    print(\"checks from one:\", checks_two)\n    print(\"all checks passed:\", checks_one and checks_two)\n    print(\"a different start or rate can find a different low spot\")\nprint('checks from zero: true\\nchecks from one: true\\nall checks passed: true\\na different start or rate can find a different low spot')"
      }
    ]
  },
  {
    "key": "gradient:40",
    "cases": [
      {
        "set": {
          "rows": [
            [
              1,
              1,
              5
            ],
            [
              2,
              1,
              8
            ],
            [
              1,
              2,
              7
            ],
            [
              2,
              2,
              11
            ]
          ]
        },
        "label": "four other rows"
      }
    ],
    "good": [
      "rows = [(1, 1, 5), (2, 1, 8), (1, 2, 8), (2, 2, 10), (3, 1, 11), (1, 3, 12), (3, 2, 13), (4, 1, 14)]\ndef score(rows, w1, w2, b):\n    total = 0\n    for x1, x2, y in rows:\n        gap = y - (w1 * x1 + w2 * x2 + b)\n        total += gap * gap\n    return total / len(rows)\ndef slopes(rows, w1, w2, b):\n    slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n    slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n    slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n    return slope1, slope2, slope_b\ndef run(rows, start, rate, rounds):\n    w1 = start[\"w1\"]\n    w2 = start[\"w2\"]\n    b = start[\"b\"]\n    for round_no in range(rounds):\n        slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n        w1 = w1 - rate * slope1\n        w2 = w2 - rate * slope2\n        b = b - rate * slope_b\n    return {\"w1\": w1, \"w2\": w2, \"b\": b}\nstart = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\nend = run(rows, start, 0.04, 120)\nstart_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\nend_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\nfinal = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\nnew_rows = [(1, 2), (4, 1), (2, 3)]\nprint(\"rows:\", len(rows))\nprint(\"score at start:\", round(start_score, 3))\nprint(\"score at end:\", round(end_score, 3))\nprint(\"final weights:\", final)\nprint(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\nfor x1, x2 in new_rows:\n    guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n    print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\nprint(\"rows guessed:\", len(new_rows))\nchecks_passed = end_score < start_score and final != start and len(new_rows) == 3\nprint(\"checks passed:\", checks_passed)\nprint(\"a different start or rate can find a different low spot\")\nprint(\"what you built: an eight-row exit project with score, slopes, run, aligned guesses, checks and a plain caution.\")"
    ],
    "bad": [
      {
        "name": "prints the shown output without the logic",
        "code": "if False:\n    rows = [(1, 1, 5), (2, 1, 8), (1, 2, 8), (2, 2, 10), (3, 1, 11), (1, 3, 12), (3, 2, 13), (4, 1, 14)]\n    def score(rows, w1, w2, b):\n        total = 0\n        for x1, x2, y in rows:\n            gap = y - (w1 * x1 + w2 * x2 + b)\n            total += gap * gap\n        return total / len(rows)\n    def slopes(rows, w1, w2, b):\n        slope1 = (score(rows, w1 + 0.01, w2, b) - score(rows, w1, w2, b)) / 0.01\n        slope2 = (score(rows, w1, w2 + 0.01, b) - score(rows, w1, w2, b)) / 0.01\n        slope_b = (score(rows, w1, w2, b + 0.01) - score(rows, w1, w2, b)) / 0.01\n        return slope1, slope2, slope_b\n    def run(rows, start, rate, rounds):\n        w1 = start[\"w1\"]\n        w2 = start[\"w2\"]\n        b = start[\"b\"]\n        for round_no in range(rounds):\n            slope1, slope2, slope_b = slopes(rows, w1, w2, b)\n            w1 = w1 - rate * slope1\n            w2 = w2 - rate * slope2\n            b = b - rate * slope_b\n        return {\"w1\": w1, \"w2\": w2, \"b\": b}\n    start = {\"w1\": 0.0, \"w2\": 0.0, \"b\": 0.0}\n    end = run(rows, start, 0.04, 120)\n    start_score = score(rows, start[\"w1\"], start[\"w2\"], start[\"b\"])\n    end_score = score(rows, end[\"w1\"], end[\"w2\"], end[\"b\"])\n    final = {\"w1\": round(end[\"w1\"], 3), \"w2\": round(end[\"w2\"], 3), \"b\": round(end[\"b\"], 3)}\n    new_rows = [(1, 2), (4, 1), (2, 3)]\n    print(\"rows:\", len(rows))\n    print(\"score at start:\", round(start_score, 3))\n    print(\"score at end:\", round(end_score, 3))\n    print(\"final weights:\", final)\n    print(\"x1\".ljust(8) + \"x2\".rjust(8) + \"guess\".rjust(10))\n    for x1, x2 in new_rows:\n        guess = final[\"w1\"] * x1 + final[\"w2\"] * x2 + final[\"b\"]\n        print(str(x1).ljust(8) + str(x2).rjust(8) + str(round(guess, 3)).rjust(10))\n    print(\"rows guessed:\", len(new_rows))\n    checks_passed = end_score < start_score and final != start and len(new_rows) == 3\n    print(\"checks passed:\", checks_passed)\n    print(\"a different start or rate can find a different low spot\")\n    print(\"what you built: an eight-row exit project with score, slopes, run, aligned guesses, checks and a plain caution.\")\nprint(\"rows: 8\\nscore at start: 110.375\\nscore at end: 0.401\\nfinal weights: {'w1': 2.537, 'w2': 2.603, 'b': 0.557}\\nx1 x2 guess\\n1 2 8.3\\n4 1 13.308\\n2 3 13.44\\nrows guessed: 3\\nchecks passed: true\\na different start or rate can find a different low spot\\nwhat you built: an eight-row exit project with score, slopes, run, aligned guesses, checks and a plain caution.\")"
      }
    ]
  }
];
