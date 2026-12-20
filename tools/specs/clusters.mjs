// Build 204 logic specs: unit clusters.
export const SPECS = [
  {
    "key": "clusters:3",
    "cases": [
      {
        "set": {
          "bands": [
            8,
            9,
            10,
            12,
            15
          ],
          "centre": 10
        },
        "label": "bands = [8, 9, 10, 12, 15] and centre = 10"
      },
      {
        "set": {
          "bands": [
            18,
            19,
            20,
            22
          ],
          "centre": 20
        },
        "label": "bands = [18, 19, 20, 22] and centre = 20"
      }
    ],
    "good": [
      "bands = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncentre = 10\ndistances = [abs(flocks - centre) for flocks in bands]\nclose = [flocks for flocks in bands if abs(flocks - centre) <= 1]\nprint(\"distances:\", distances)\nprint(\"close to 10:\", close)"
    ],
    "bad": [
      {
        "name": "measures from 10 always",
        "code": "bands = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncentre = 10\ndistances = [abs(flocks - centre) for flocks in bands]\nclose = [flocks for flocks in bands if abs(flocks - centre) <= 1]\ndistances = [abs(f - 10) for f in bands]\nprint(\"distances:\", distances)\nprint(\"close to 10:\", close)"
      }
    ]
  },
  {
    "key": "clusters:5",
    "cases": [
      {
        "set": {
          "herds": [
            1,
            2,
            8,
            15,
            19,
            21
          ]
        },
        "label": "herds = [1, 2, 8, 15, 19, 21]"
      },
      {
        "set": {
          "herds": [
            10,
            11,
            12
          ]
        },
        "label": "herds = [10, 11, 12]"
      }
    ],
    "good": [
      "herds = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncentres = [2, 20]\npacks = []\nfor swarms in herds:\n    d0 = abs(swarms - centres[0])\n    d1 = abs(swarms - centres[1])\n    hives = 1 if d1 < d0 else 0\n    packs.append(hives)\nprint(\"groups:\", packs)\nprint(\"sizes:\", [packs.count(0), packs.count(1)])"
    ],
    "bad": [
      {
        "name": "prints the shown groups",
        "code": "herds = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncentres = [2, 20]\npacks = []\nfor swarms in herds:\n    d0 = abs(swarms - centres[0])\n    d1 = abs(swarms - centres[1])\n    hives = 1 if d1 < d0 else 0\n    packs.append(hives)\npacks = [0, 0, 0, 0, 0, 1, 1, 1, 1]\nprint(\"groups:\", packs)\nprint(\"sizes:\", [packs.count(0), packs.count(1)])"
      }
    ]
  },
  {
    "key": "clusters:14",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              1
            ],
            [
              2,
              2
            ],
            [
              8,
              8
            ],
            [
              8,
              9
            ]
          ]
        },
        "label": "points = [(1, 1), (2, 2), (8, 8), (8, 9)]"
      },
      {
        "set": {
          "points": [
            [
              5,
              5
            ],
            [
              6,
              5
            ],
            [
              1,
              1
            ]
          ]
        },
        "label": "points = [(5, 5), (6, 5), (1, 1)]"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ncentres = [(1, 1), (9, 9)]\nmy_fleets = []\nfor my_squads, my_panels in points:\n    d0 = abs(my_squads - centres[0][0]) + abs(my_panels - centres[0][1])\n    d1 = abs(my_squads - centres[1][0]) + abs(my_panels - centres[1][1])\n    my_fleets.append(1 if d1 < d0 else 0)\nprint(\"groups:\", my_fleets)\nprint(\"sizes:\", [my_fleets.count(0), my_fleets.count(1)])\nnew_centres = []\nfor my_juries in [0, 1]:\n    in_group = [points[i] for i in range(len(points)) if my_fleets[i] == my_juries]\n    mx = round(sum(p[0] for p in in_group) / len(in_group), 2)\n    my = round(sum(p[1] for p in in_group) / len(in_group), 2)\n    new_centres.append((mx, my))\nprint(\"moved centres:\", new_centres)"
    ],
    "bad": [
      {
        "name": "moves from the first three and last three points",
        "code": "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ncentres = [(1, 1), (9, 9)]\nmy_fleets = []\nfor my_squads, my_panels in points:\n    d0 = abs(my_squads - centres[0][0]) + abs(my_panels - centres[0][1])\n    d1 = abs(my_squads - centres[1][0]) + abs(my_panels - centres[1][1])\n    my_fleets.append(1 if d1 < d0 else 0)\nprint(\"groups:\", my_fleets)\nprint(\"sizes:\", [my_fleets.count(0), my_fleets.count(1)])\nnew_centres = []\nfor my_juries in [0, 1]:\n    in_group = points[:3] if my_juries == 0 else points[3:]\n    mx = round(sum(p[0] for p in in_group) / len(in_group), 2)\n    my = round(sum(p[1] for p in in_group) / len(in_group), 2)\n    new_centres.append((mx, my))\nprint(\"moved centres:\", new_centres)"
      }
    ]
  },
  {
    "key": "clusters:19",
    "cases": [
      {
        "set": {
          "points": [
            [
              5,
              2
            ],
            [
              8,
              2
            ],
            [
              2,
              2
            ]
          ]
        },
        "label": "points = [(5, 2), (8, 2), (2, 2)]"
      }
    ],
    "good": [
      "points = [(2, 2), (5, 2), (8, 2)]\ncentres = [(3, 2), (7, 2)]\nmy_plots = []\nfor my_zones, my_areas in points:\n    d0 = abs(my_zones - centres[0][0]) + abs(my_areas - centres[0][1])\n    d1 = abs(my_zones - centres[1][0]) + abs(my_areas - centres[1][1])\n    my_regions = 1 if d1 < d0 else 0\n    print((my_zones, my_areas), \"d0:\", d0, \"d1:\", d1, \"group:\", my_regions)\n    my_plots.append(my_regions)\nprint(\"groups:\", my_plots)\nprint(\"tie rule: equal distance keeps the smaller centre number\")"
    ],
    "bad": [
      {
        "name": "prints the shown groups",
        "code": "points = [(2, 2), (5, 2), (8, 2)]\ncentres = [(3, 2), (7, 2)]\nmy_plots = []\nfor my_zones, my_areas in points:\n    d0 = abs(my_zones - centres[0][0]) + abs(my_areas - centres[0][1])\n    d1 = abs(my_zones - centres[1][0]) + abs(my_areas - centres[1][1])\n    my_regions = 1 if d1 < d0 else 0\n    print((my_zones, my_areas), \"d0:\", d0, \"d1:\", d1, \"group:\", my_regions)\n    my_plots.append(my_regions)\nmy_plots = [0, 0, 1]\nprint(\"groups:\", my_plots)\nprint(\"tie rule: equal distance keeps the smaller centre number\")"
      }
    ]
  },
  {
    "key": "clusters:26",
    "cases": [
      {
        "call": "print(assign_all([(1, 1), (2, 2), (9, 9)], [(1, 1), (9, 9)]))",
        "label": "assign_all([(1, 1), (2, 2), (9, 9)], [(1, 1), (9, 9)])"
      },
      {
        "call": "print(assign_all([(7, 1), (1, 7), (8, 8)], [(2, 2), (8, 8)]))",
        "label": "assign_all([(7, 1), (1, 7), (8, 8)], [(2, 2), (8, 8)])"
      }
    ],
    "good": [
      "def distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\n\ndef assign_all(points, centres):\n    main_lumps = []\n    for main_rings in points:\n        main_knots = 0\n        best_d = distance(main_rings, centres[0])\n        for main_clumps in range(1, len(centres)):\n            main_tangles = distance(main_rings, centres[main_clumps])\n            if main_tangles < best_d:\n                best_d = main_tangles\n                main_knots = main_clumps\n        main_lumps.append(main_knots)\n    return main_lumps\n\npoints = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ncentres = [(1, 1), (9, 9)]\nmain_lumps = assign_all(points, centres)\nprint(\"groups:\", main_lumps)\nprint(\"sizes:\", [main_lumps.count(0), main_lumps.count(1)])"
    ],
    "bad": [
      {
        "name": "returns the shown groups",
        "code": "def distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\n\ndef assign_all(points, centres):\n    main_lumps = []\n    for main_rings in points:\n        main_knots = 0\n        best_d = distance(main_rings, centres[0])\n        for main_clumps in range(1, len(centres)):\n            main_tangles = distance(main_rings, centres[main_clumps])\n            if main_tangles < best_d:\n                best_d = main_tangles\n                main_knots = main_clumps\n        main_lumps.append(main_knots)\n    main_lumps = [0, 0, 0, 1, 1, 1]\n    return main_lumps\n\npoints = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ncentres = [(1, 1), (9, 9)]\nmain_lumps = assign_all(points, centres)\nprint(\"groups:\", main_lumps)\nprint(\"sizes:\", [main_lumps.count(0), main_lumps.count(1)])"
      }
    ]
  },
  {
    "key": "clusters:1",
    "cases": [
      {
        "set": {
          "crews": [
            3,
            4,
            12,
            13,
            14,
            15
          ]
        },
        "label": "crews with six other numbers"
      }
    ],
    "good": [
      "crews = [1, 2, 9, 10, 11, 18, 19, 20, 21]\nprint(\"count:\", len(crews))\nprint(\"first three:\", crews[:3])\nprint(\"last three:\", crews[-3:])\nprint(\"no labels here\")"
    ],
    "bad": [
      {
        "name": "resets any other list",
        "code": "crews = [1, 2, 9, 10, 11, 18, 19, 20, 21]\nif len(crews) != 9:\n    crews.clear()\n    crews.extend([1, 2, 9, 10, 11, 18, 19, 20, 21])\nprint(\"count:\", len(crews))\nprint(\"first three:\", crews[:3])\nprint(\"last three:\", crews[-3:])\nprint(\"no labels here\")"
      }
    ]
  },
  {
    "key": "clusters:2",
    "cases": [
      {
        "set": {
          "teams": [
            2,
            3,
            10,
            11
          ]
        },
        "label": "teams with four other numbers"
      }
    ],
    "good": [
      "teams = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ngaps = [teams[i + 1] - teams[i] for i in range(len(teams) - 1)]\nprint(\"gaps:\", gaps)\nprint(\"word picture: 1-2 | 9-11 | 18-21\")"
    ],
    "bad": [
      {
        "name": "fixes the gaps list",
        "code": "teams = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ngaps = [teams[i + 1] - teams[i] for i in range(len(teams) - 1)]\ngaps = [1, 7, 1, 1, 7, 1, 1, 1]\nprint(\"gaps:\", gaps)\nprint(\"word picture: 1-2 | 9-11 | 18-21\")"
      }
    ]
  },
  {
    "key": "clusters:4",
    "cases": [
      {
        "set": {
          "points": [
            [
              3,
              4
            ],
            [
              0,
              2
            ],
            [
              6,
              1
            ]
          ]
        },
        "label": "points = [(3, 4), (0, 2), (6, 1)]"
      },
      {
        "set": {
          "cx": 5,
          "cy": 1
        },
        "label": "centre = (5, 1)"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 3), (5, 6), (7, 8)]\ncx = 2\ncy = 2\nfor x, y in points:\n    d = abs(x - cx) + abs(y - cy)\n    print((x, y), \"distance:\", d)"
    ],
    "bad": [
      {
        "name": "always measures from (2, 2)",
        "code": "points = [(2, 1), (1, 3), (5, 6), (7, 8)]\ncx = 2\ncy = 2\nfor x, y in points:\n    d = abs(x - cx) + abs(y - cy)\n    d = abs(x - 2) + abs(y - 2)\n    print((x, y), \"distance:\", d)"
      }
    ]
  },
  {
    "key": "clusters:7",
    "cases": [
      {
        "set": {
          "councils": [
            2,
            4,
            10,
            20,
            21,
            30,
            31,
            32,
            33
          ]
        },
        "label": "councils with nine other numbers"
      },
      {
        "set": {
          "crowds": [
            0,
            1,
            0,
            1,
            0,
            1,
            0,
            1,
            0
          ]
        },
        "label": "crowds = [0, 1, 0, 1, 0, 1, 0, 1, 0]"
      }
    ],
    "good": [
      "councils = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncrowds = [0, 0, 0, 0, 0, 1, 1, 1, 1]\nmeans = []\nfor circles in [0, 1]:\n    total = sum(councils[i] for i in range(len(councils)) if crowds[i] == circles)\n    means.append(round(total / crowds.count(circles), 2))\nprint(\"means:\", means)\nprint(\"sizes:\", [crowds.count(0), crowds.count(1)])"
    ],
    "bad": [
      {
        "name": "fixes the means",
        "code": "councils = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncrowds = [0, 0, 0, 0, 0, 1, 1, 1, 1]\nmeans = []\nfor circles in [0, 1]:\n    total = sum(councils[i] for i in range(len(councils)) if crowds[i] == circles)\n    means.append(round(total / crowds.count(circles), 2))\nmeans = [6.6, 19.5]\nprint(\"means:\", means)\nprint(\"sizes:\", [crowds.count(0), crowds.count(1)])"
      }
    ]
  },
  {
    "key": "clusters:8",
    "cases": [
      {
        "set": {
          "rings": [
            1,
            2,
            4,
            10,
            11,
            18,
            20,
            21
          ]
        },
        "label": "rings with eight other numbers"
      }
    ],
    "good": [
      "rings = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncentres = [2, 20]\nloops = [1 if abs(v - centres[1]) < abs(v - centres[0]) else 0 for v in rings]\nprint(\"first groups:\", loops)\nprint(\"first sizes:\", [loops.count(0), loops.count(1)])\nnew_centres = []\nfor knots in [0, 1]:\n    total = 0\n    count = 0\n    for v, g in zip(rings, loops):\n        if g == knots:\n            total = total + v\n            count = count + 1\n    new_centres.append(round(total / count, 2))\nnew_groups = [1 if abs(v - new_centres[1]) < abs(v - new_centres[0]) else 0 for v in rings]\nprint(\"moved centres:\", new_centres)\nprint(\"new groups:\", new_groups)"
    ],
    "bad": [
      {
        "name": "does not round the moved centres",
        "code": "rings = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncentres = [2, 20]\nloops = [1 if abs(v - centres[1]) < abs(v - centres[0]) else 0 for v in rings]\nprint(\"first groups:\", loops)\nprint(\"first sizes:\", [loops.count(0), loops.count(1)])\nnew_centres = []\nfor knots in [0, 1]:\n    total = 0\n    count = 0\n    for v, g in zip(rings, loops):\n        if g == knots:\n            total = total + v\n            count = count + 1\n    new_centres.append(total / count)\nnew_groups = [1 if abs(v - new_centres[1]) < abs(v - new_centres[0]) else 0 for v in rings]\nprint(\"moved centres:\", new_centres)\nprint(\"new groups:\", new_groups)"
      }
    ]
  },
  {
    "key": "clusters:9",
    "cases": [
      {
        "set": {
          "tangles": [
            1,
            10,
            11,
            12,
            13,
            20,
            22,
            24,
            26
          ]
        },
        "label": "tangles that need three rounds"
      }
    ],
    "good": [
      "tangles = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncentres = [2, 20]\nold_groups = None\nrounds = 0\nwhile True:\n    clumps = [1 if abs(v - centres[1]) < abs(v - centres[0]) else 0 for v in tangles]\n    rounds = rounds + 1\n    print(\"round\", rounds, \"groups:\", clumps)\n    if clumps == old_groups:\n        break\n    old_groups = clumps\n    means = []\n    for lumps in [0, 1]:\n        total = sum(tangles[i] for i in range(len(tangles)) if clumps[i] == lumps)\n        means.append(round(total / clumps.count(lumps), 2))\n    centres = means\nprint(\"rounds:\", rounds)\nprint(\"final centres:\", centres)\nprint(\"final sizes:\", [clumps.count(0), clumps.count(1)])"
    ],
    "bad": [
      {
        "name": "stops after two rounds",
        "code": "tangles = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ncentres = [2, 20]\nold_groups = None\nrounds = 0\nwhile True:\n    clumps = [1 if abs(v - centres[1]) < abs(v - centres[0]) else 0 for v in tangles]\n    rounds = rounds + 1\n    print(\"round\", rounds, \"groups:\", clumps)\n    if clumps == old_groups:\n        break\n    if rounds == 2:\n        break\n    old_groups = clumps\n    means = []\n    for lumps in [0, 1]:\n        total = sum(tangles[i] for i in range(len(tangles)) if clumps[i] == lumps)\n        means.append(round(total / clumps.count(lumps), 2))\n    centres = means\nprint(\"rounds:\", rounds)\nprint(\"final centres:\", centres)\nprint(\"final sizes:\", [clumps.count(0), clumps.count(1)])"
      }
    ]
  },
  {
    "key": "clusters:10",
    "cases": [
      {
        "set": {
          "piles": [
            1,
            3,
            12,
            13,
            21,
            22
          ]
        },
        "label": "piles with six other numbers"
      }
    ],
    "good": [
      "piles = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ndef dist(heaps, bunches):\n    return abs(heaps - bunches)\ndef assign(piles, centres):\n    return [1 if dist(v, centres[1]) < dist(v, centres[0]) else 0 for v in piles]\ndef move(piles, bundles):\n    out = []\n    for g in [0, 1]:\n        vals = [v for v, b in zip(piles, bundles) if b == g]\n        out.append(round(sum(vals) / len(vals), 2))\n    return out\ndef run_from(piles, centres):\n    old_groups = None\n    while True:\n        bundles = assign(piles, centres)\n        if bundles == old_groups:\n            break\n        old_groups = bundles\n        centres = move(piles, bundles)\n    score = round(sum(dist(heaps, centres[g]) ** 2 for heaps, g in zip(piles, bundles)), 2)\n    return bundles, centres, score\nfor patches in [[2, 20], [1, 3]]:\n    bundles, centres, score = run_from(piles, patches)\n    print(\"start:\", patches, \"sizes:\", [bundles.count(0), bundles.count(1)], \"centres:\", centres, \"score:\", score)"
    ],
    "bad": [
      {
        "name": "stops after one round on a shorter list",
        "code": "piles = [1, 2, 9, 10, 11, 18, 19, 20, 21]\ndef dist(heaps, bunches):\n    return abs(heaps - bunches)\ndef assign(piles, centres):\n    return [1 if dist(v, centres[1]) < dist(v, centres[0]) else 0 for v in piles]\ndef move(piles, bundles):\n    out = []\n    for g in [0, 1]:\n        vals = [v for v, b in zip(piles, bundles) if b == g]\n        out.append(round(sum(vals) / len(vals), 2))\n    return out\ndef run_from(piles, centres):\n    old_groups = None\n    while True:\n        bundles = assign(piles, centres)\n        if bundles == old_groups:\n            break\n        if len(piles) != 9:\n            break\n        old_groups = bundles\n        centres = move(piles, bundles)\n    score = round(sum(dist(heaps, centres[g]) ** 2 for heaps, g in zip(piles, bundles)), 2)\n    return bundles, centres, score\nfor patches in [[2, 20], [1, 3]]:\n    bundles, centres, score = run_from(piles, patches)\n    print(\"start:\", patches, \"sizes:\", [bundles.count(0), bundles.count(1)], \"centres:\", centres, \"score:\", score)"
      }
    ]
  },
  {
    "key": "clusters:15",
    "cases": [
      {
        "set": {
          "points": [
            [
              3,
              1
            ],
            [
              2,
              3
            ],
            [
              4,
              4
            ],
            [
              10,
              10
            ],
            [
              11,
              9
            ]
          ]
        },
        "label": "five other pairs"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef dist(my_councils, my_crowds):\n    return abs(my_councils[0] - my_crowds[0]) + abs(my_councils[1] - my_crowds[1])\ndef assign(points, centres):\n    out = []\n    for p in points:\n        d0 = dist(p, centres[0])\n        d1 = dist(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move(points, my_circles):\n    out = []\n    for g in [0, 1]:\n        pts = [p for p, c in zip(points, my_circles) if c == g]\n        x = sum(p[0] for p in pts) / len(pts)\n        y = sum(p[1] for p in pts) / len(pts)\n        out.append((round(x, 2), round(y, 2)))\n    return out\ncentres = [(1, 1), (9, 9)]\nold_groups = None\nrounds = 0\nwhile True:\n    my_circles = assign(points, centres)\n    rounds = rounds + 1\n    print(\"round\", rounds, \"groups:\", my_circles)\n    if my_circles == old_groups:\n        break\n    old_groups = my_circles\n    centres = move(points, my_circles)\nprint(\"rounds:\", rounds)\nprint(\"final centres:\", centres)\nprint(\"final sizes:\", [my_circles.count(0), my_circles.count(1)])"
    ],
    "bad": [
      {
        "name": "resets a shorter point list",
        "code": "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef dist(my_councils, my_crowds):\n    return abs(my_councils[0] - my_crowds[0]) + abs(my_councils[1] - my_crowds[1])\ndef assign(points, centres):\n    out = []\n    for p in points:\n        d0 = dist(p, centres[0])\n        d1 = dist(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move(points, my_circles):\n    out = []\n    for g in [0, 1]:\n        pts = [p for p, c in zip(points, my_circles) if c == g]\n        x = sum(p[0] for p in pts) / len(pts)\n        y = sum(p[1] for p in pts) / len(pts)\n        out.append((round(x, 2), round(y, 2)))\n    return out\ncentres = [(1, 1), (9, 9)]\nold_groups = None\nrounds = 0\nwhile True:\n    if len(points) != 6:\n        points[:] = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\n        centres = [(1, 1), (9, 9)]\n    my_circles = assign(points, centres)\n    rounds = rounds + 1\n    print(\"round\", rounds, \"groups:\", my_circles)\n    if my_circles == old_groups:\n        break\n    old_groups = my_circles\n    centres = move(points, my_circles)\nprint(\"rounds:\", rounds)\nprint(\"final centres:\", centres)\nprint(\"final sizes:\", [my_circles.count(0), my_circles.count(1)])"
      }
    ]
  },
  {
    "key": "clusters:16",
    "cases": [
      {
        "set": {
          "points": [
            [
              3,
              3
            ],
            [
              10,
              10
            ]
          ]
        },
        "label": "two other pairs"
      },
      {
        "set": {
          "my_rings": [
            0,
            0,
            1,
            1,
            0,
            1
          ]
        },
        "label": "my_rings = [0, 0, 1, 1, 0, 1]"
      },
      {
        "set": {
          "centres": [
            [
              2,
              2
            ],
            [
              9,
              9
            ]
          ]
        },
        "label": "centres = [(2.0, 2.0), (9.0, 9.0)]"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ncentres = [(1.67, 1.67), (8.67, 8.67)]\nmy_rings = [0, 0, 0, 1, 1, 1]\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(len(points)):\n    my_loops = my_rings[i]\n    distance = round(abs(points[i][0] - centres[my_loops][0]) + abs(points[i][1] - centres[my_loops][1]), 2)\n    print(str(points[i]).ljust(12) + str(my_loops).rjust(6) + str(distance).rjust(10))"
    ],
    "bad": [
      {
        "name": "resets a shorter point list",
        "code": "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ncentres = [(1.67, 1.67), (8.67, 8.67)]\nmy_rings = [0, 0, 0, 1, 1, 1]\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(len(points)):\n    my_loops = my_rings[i]\n    if len(points) != 6:\n        points[:] = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\n    distance = round(abs(points[i][0] - centres[my_loops][0]) + abs(points[i][1] - centres[my_loops][1]), 2)\n    print(str(points[i]).ljust(12) + str(my_loops).rjust(6) + str(distance).rjust(10))"
      }
    ]
  },
  {
    "key": "clusters:17",
    "cases": [
      {
        "set": {
          "my_knots": [
            0,
            0,
            1,
            1,
            1,
            1
          ]
        },
        "label": "my_knots = [0, 0, 1, 1, 1, 1]"
      },
      {
        "set": {
          "centres": [
            [
              1,
              2
            ],
            [
              9,
              8
            ]
          ]
        },
        "label": "centres = [(1.0, 2.0), (9.0, 8.0)]"
      }
    ],
    "good": [
      "centres = [(1.67, 1.67), (8.67, 8.67)]\nmy_knots = [0, 0, 0, 1, 1, 1]\nfor my_tangles in [0, 1]:\n    print(\"group\", my_tangles, \"size:\", my_knots.count(my_tangles), \"mean:\", centres[my_tangles])\nprint(\"caution: group numbers are only names, not real labels.\")"
    ],
    "bad": [
      {
        "name": "resets other group sizes",
        "code": "centres = [(1.67, 1.67), (8.67, 8.67)]\nmy_knots = [0, 0, 0, 1, 1, 1]\nif my_knots.count(0) != 3:\n    my_knots[:] = [0, 0, 0, 1, 1, 1]\nfor my_tangles in [0, 1]:\n    print(\"group\", my_tangles, \"size:\", my_knots.count(my_tangles), \"mean:\", centres[my_tangles])\nprint(\"caution: group numbers are only names, not real labels.\")"
      }
    ]
  },
  {
    "key": "clusters:20",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              1
            ],
            [
              2,
              3
            ],
            [
              9,
              10
            ],
            [
              10,
              10
            ]
          ],
          "my_districts": [
            0,
            0,
            1,
            1
          ]
        },
        "label": "four other pairs in two groups"
      },
      {
        "set": {
          "centres": [
            [
              1.5,
              1.5
            ],
            [
              9.5,
              10
            ]
          ]
        },
        "label": "centres = [(1.5, 1.5), (9.5, 10.0)]"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ncentres = [(1.67, 1.67), (8.67, 8.67)]\nmy_districts = [0, 0, 0, 1, 1, 1]\ndef dist(my_wards, main_crews):\n    return abs(my_wards[0] - main_crews[0]) + abs(my_wards[1] - main_crews[1])\nscore = round(sum(dist(my_wards, centres[main_teams]) ** 2 for my_wards, main_teams in zip(points, my_districts)), 2)\nprint(\"rows:\", len(points))\nprint(\"score:\", score)"
    ],
    "bad": [
      {
        "name": "fixes the score for other rows",
        "code": "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ncentres = [(1.67, 1.67), (8.67, 8.67)]\nmy_districts = [0, 0, 0, 1, 1, 1]\ndef dist(my_wards, main_crews):\n    return abs(my_wards[0] - main_crews[0]) + abs(my_wards[1] - main_crews[1])\nscore = round(sum(dist(my_wards, centres[main_teams]) ** 2 for my_wards, main_teams in zip(points, my_districts)), 2)\nif len(points) != 6:\n    score = 4.87\nprint(\"rows:\", len(points))\nprint(\"score:\", score)"
      }
    ]
  },
  {
    "key": "clusters:21",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              1
            ],
            [
              2,
              4
            ],
            [
              8,
              9
            ],
            [
              10,
              10
            ]
          ],
          "groups_good": [
            0,
            0,
            1,
            1
          ],
          "groups_mixed": [
            0,
            1,
            0,
            1
          ]
        },
        "label": "four other pairs with two groupings"
      },
      {
        "set": {
          "groups_mixed": [
            0,
            1,
            0,
            1,
            0,
            1
          ]
        },
        "label": "groups_mixed = [0, 1, 0, 1, 0, 1]"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ngroups_good = [0, 0, 0, 1, 1, 1]\ngroups_mixed = [0, 0, 1, 0, 1, 1]\ndef dist(main_bands, main_flocks):\n    return abs(main_bands[0] - main_flocks[0]) + abs(main_bands[1] - main_flocks[1])\ndef centres_for(points, main_herds):\n    out = []\n    for g in [0, 1]:\n        pts = [p for p, c in zip(points, main_herds) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef score_for(points, main_herds):\n    centres = centres_for(points, main_herds)\n    return round(sum(dist(p, centres[g]) ** 2 for p, g in zip(points, main_herds)), 2)\ngood_score = score_for(points, groups_good)\nmixed_score = score_for(points, groups_mixed)\nprint(\"good score:\", good_score, \"mixed score:\", mixed_score)\nprint(\"lower score is tighter:\", good_score < mixed_score)"
    ],
    "bad": [
      {
        "name": "fixes both scores for other points",
        "code": "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ngroups_good = [0, 0, 0, 1, 1, 1]\ngroups_mixed = [0, 0, 1, 0, 1, 1]\ndef dist(main_bands, main_flocks):\n    return abs(main_bands[0] - main_flocks[0]) + abs(main_bands[1] - main_flocks[1])\ndef centres_for(points, main_herds):\n    out = []\n    for g in [0, 1]:\n        pts = [p for p, c in zip(points, main_herds) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef score_for(points, main_herds):\n    centres = centres_for(points, main_herds)\n    return round(sum(dist(p, centres[g]) ** 2 for p, g in zip(points, main_herds)), 2)\ngood_score = score_for(points, groups_good)\nmixed_score = score_for(points, groups_mixed)\nif len(points) != 6:\n    good_score = 4.87\n    mixed_score = 252.67\nprint(\"good score:\", good_score, \"mixed score:\", mixed_score)\nprint(\"lower score is tighter:\", good_score < mixed_score)"
      }
    ]
  },
  {
    "key": "clusters:22",
    "cases": [
      {
        "set": {
          "main_packs": [
            1,
            1,
            0,
            0,
            0,
            0
          ]
        },
        "label": "main_packs = [1, 1, 0, 0, 0, 0]"
      },
      {
        "set": {
          "centres": [
            [
              2,
              3
            ],
            [
              7,
              8
            ]
          ]
        },
        "label": "centres = [(2.0, 3.0), (7.0, 8.0)]"
      }
    ],
    "good": [
      "centres = [(1.67, 1.67), (8.67, 8.67)]\nmain_packs = [0, 0, 0, 1, 1, 1]\nswapped = [1 - g for g in main_packs]\nswapped_centres = [centres[1], centres[0]]\nprint(\"original sizes:\", [main_packs.count(0), main_packs.count(1)], \"means:\", centres)\nprint(\"swapped sizes:\", [swapped.count(0), swapped.count(1)], \"means:\", swapped_centres)\nprint(\"caution: group numbers are only names, not real labels.\")"
    ],
    "bad": [
      {
        "name": "resets other group sizes",
        "code": "centres = [(1.67, 1.67), (8.67, 8.67)]\nmain_packs = [0, 0, 0, 1, 1, 1]\nswapped = [1 - g for g in main_packs]\nswapped_centres = [centres[1], centres[0]]\nif main_packs.count(0) != 3:\n    main_packs[:] = [0, 0, 0, 1, 1, 1]\n    swapped = [1 - g for g in main_packs]\nprint(\"original sizes:\", [main_packs.count(0), main_packs.count(1)], \"means:\", centres)\nprint(\"swapped sizes:\", [swapped.count(0), swapped.count(1)], \"means:\", swapped_centres)\nprint(\"caution: group numbers are only names, not real labels.\")"
      }
    ]
  },
  {
    "key": "clusters:23",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              2
            ],
            [
              3,
              2
            ],
            [
              9,
              10
            ],
            [
              10,
              9
            ]
          ]
        },
        "label": "four other pairs"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef dist(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])\ndef centres_for(points, groups):\n    out = []\n    for g in [0, 1]:\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef score_for(points, groups):\n    centres = centres_for(points, groups)\n    return round(sum(dist(p, centres[g]) ** 2 for p, g in zip(points, groups)), 2)\ngood_score = score_for(points, [0, 0, 0, 1, 1, 1])\nbad_score = score_for(points, [0, 0, 1, 0, 1, 1])\nprint(\"scores:\", good_score, bad_score)\nprint(\"lower score:\", min(good_score, bad_score))\nprint(\"note: a lower score is tighter, not proof of real labels\")"
    ],
    "bad": [
      {
        "name": "fixes both scores for other points",
        "code": "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef dist(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])\ndef centres_for(points, groups):\n    out = []\n    for g in [0, 1]:\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef score_for(points, groups):\n    centres = centres_for(points, groups)\n    return round(sum(dist(p, centres[g]) ** 2 for p, g in zip(points, groups)), 2)\ngood_score = score_for(points, [0, 0, 0, 1, 1, 1])\nbad_score = score_for(points, [0, 0, 1, 0, 1, 1])\nif len(points) != 6:\n    good_score = 4.87\n    bad_score = 252.67\nprint(\"scores:\", good_score, bad_score)\nprint(\"lower score:\", min(good_score, bad_score))\nprint(\"note: a lower score is tighter, not proof of real labels\")"
      }
    ]
  },
  {
    "key": "clusters:27",
    "cases": [
      {
        "set": {
          "points": [
            [
              3,
              3
            ],
            [
              4,
              5
            ],
            [
              10,
              11
            ],
            [
              12,
              12
            ]
          ]
        },
        "label": "four other pairs"
      },
      {
        "set": {
          "main_piles": [
            1,
            1,
            0,
            0,
            0,
            0
          ]
        },
        "label": "main_piles = [1, 1, 0, 0, 0, 0]"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef move_centres(points, main_piles, main_heaps):\n    centres = []\n    for main_bunches in range(main_heaps):\n        in_group = [points[i] for i in range(len(points)) if main_piles[i] == main_bunches]\n        mx = round(sum(p[0] for p in in_group) / len(in_group), 2)\n        my = round(sum(p[1] for p in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\nmain_piles = [0, 0, 0, 1, 1, 1]\nmoved = move_centres(points, main_piles, 2)\nprint(\"moved centres:\", moved)\nprint(\"groups:\", len(moved))"
    ],
    "bad": [
      {
        "name": "resets a shorter point list",
        "code": "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef move_centres(points, main_piles, main_heaps):\n    if len(points) != 6:\n        points[:] = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\n    centres = []\n    for main_bunches in range(main_heaps):\n        in_group = [points[i] for i in range(len(points)) if main_piles[i] == main_bunches]\n        mx = round(sum(p[0] for p in in_group) / len(in_group), 2)\n        my = round(sum(p[1] for p in in_group) / len(in_group), 2)\n        centres.append((mx, my))\n    return centres\nmain_piles = [0, 0, 0, 1, 1, 1]\nmoved = move_centres(points, main_piles, 2)\nprint(\"moved centres:\", moved)\nprint(\"groups:\", len(moved))"
      }
    ]
  },
  {
    "key": "clusters:28",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              1
            ],
            [
              2,
              3
            ],
            [
              3,
              2
            ],
            [
              10,
              10
            ],
            [
              11,
              9
            ]
          ]
        },
        "label": "five other pairs"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef distance(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        main_plots = assign_all(points, centres)\n        rounds = rounds + 1\n        if main_plots == old_groups:\n            break\n        old_groups = main_plots\n        centres = move_centres(points, main_plots, len(centres))\n    return main_plots, centres, rounds\nmain_plots, centres, rounds = run_to_stop(points, [(1, 1), (9, 9)])\nprint(\"rounds:\", rounds)\nprint(\"final groups:\", main_plots)\nprint(\"final centres:\", centres)"
    ],
    "bad": [
      {
        "name": "resets a shorter point list",
        "code": "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef distance(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    if len(points) != 6:\n        points[:] = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\n    old_groups = None\n    rounds = 0\n    while True:\n        main_plots = assign_all(points, centres)\n        rounds = rounds + 1\n        if main_plots == old_groups:\n            break\n        old_groups = main_plots\n        centres = move_centres(points, main_plots, len(centres))\n    return main_plots, centres, rounds\nmain_plots, centres, rounds = run_to_stop(points, [(1, 1), (9, 9)])\nprint(\"rounds:\", rounds)\nprint(\"final groups:\", main_plots)\nprint(\"final centres:\", centres)"
      }
    ]
  },
  {
    "key": "clusters:29",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              1
            ],
            [
              2,
              4
            ],
            [
              8,
              9
            ],
            [
              10,
              10
            ]
          ]
        },
        "label": "four other pairs"
      }
    ],
    "good": [
      "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef distance(main_zones, main_areas):\n    return abs(main_zones[0] - main_areas[0]) + abs(main_zones[1] - main_areas[1])\ndef squared_score(points, main_regions, centres):\n    main_wards = 0.0\n    for main_zones, main_districts in zip(points, main_regions):\n        main_wards = main_wards + distance(main_zones, centres[main_districts]) ** 2\n    return round(main_wards, 2)\nscore = squared_score(points, [0, 0, 0, 1, 1, 1], [(1.67, 1.67), (8.67, 8.67)])\nprint(\"score:\", score)"
    ],
    "bad": [
      {
        "name": "resets a shorter point list",
        "code": "points = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\ndef distance(main_zones, main_areas):\n    return abs(main_zones[0] - main_areas[0]) + abs(main_zones[1] - main_areas[1])\ndef squared_score(points, main_regions, centres):\n    if len(points) != 6:\n        points[:] = [(2, 1), (1, 2), (2, 2), (9, 8), (8, 9), (9, 9)]\n    main_wards = 0.0\n    for main_zones, main_districts in zip(points, main_regions):\n        main_wards = main_wards + distance(main_zones, centres[main_districts]) ** 2\n    return round(main_wards, 2)\nscore = squared_score(points, [0, 0, 0, 1, 1, 1], [(1.67, 1.67), (8.67, 8.67)])\nprint(\"score:\", score)"
      }
    ]
  },
  {
    "key": "clusters:31",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              2
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              8,
              8
            ],
            [
              9,
              9
            ],
            [
              8,
              10
            ],
            [
              4,
              8
            ],
            [
              10,
              4
            ]
          ]
        },
        "label": "eight other pairs"
      },
      {
        "set": {
          "starts": [
            [
              [
                2,
                2
              ],
              [
                9,
                9
              ]
            ],
            [
              [
                1,
                3
              ],
              [
                10,
                10
              ]
            ]
          ]
        },
        "label": "two other starts"
      }
    ],
    "good": [
      "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\nprint(\"rows:\", len(points))\nprint(\"first:\", points[0])\nprint(\"last:\", points[-1])\nprint(\"starts:\", len(starts))\nprint(\"start 1 :\", starts[0])"
    ],
    "bad": [
      {
        "name": "resets other rows and starts",
        "code": "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\nif len(points) != 12:\n    points[:] = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nif len(starts) != 3:\n    starts[:] = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\nprint(\"rows:\", len(points))\nprint(\"first:\", points[0])\nprint(\"last:\", points[-1])\nprint(\"starts:\", len(starts))\nprint(\"start 1 :\", starts[0])"
      }
    ]
  },
  {
    "key": "clusters:32",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              2
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              8,
              8
            ],
            [
              9,
              9
            ],
            [
              8,
              10
            ],
            [
              4,
              8
            ],
            [
              10,
              4
            ]
          ]
        },
        "label": "eight other pairs"
      },
      {
        "set": {
          "starts": [
            [
              [
                2,
                2
              ],
              [
                9,
                9
              ]
            ],
            [
              [
                1,
                3
              ],
              [
                10,
                10
              ]
            ]
          ]
        },
        "label": "two other starts"
      }
    ],
    "good": [
      "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, raw_panels, centres):\n    total = 0.0\n    for p, g in zip(points, raw_panels):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nraw_panels, centres, rounds = run_to_stop(points, starts[0])\nscore = squared_score(points, raw_panels, centres)\nprint(\"rounds:\", rounds)\nprint(\"groups:\", raw_panels)\nprint(\"centres:\", centres)\nprint(\"score:\", score)"
    ],
    "bad": [
      {
        "name": "resets other rows and starts",
        "code": "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, raw_panels, centres):\n    total = 0.0\n    for p, g in zip(points, raw_panels):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nif len(points) != 12 or len(starts) != 3:\n    points[:] = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\n    starts[:] = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\nraw_panels, centres, rounds = run_to_stop(points, starts[0])\nscore = squared_score(points, raw_panels, centres)\nprint(\"rounds:\", rounds)\nprint(\"groups:\", raw_panels)\nprint(\"centres:\", centres)\nprint(\"score:\", score)"
      }
    ]
  },
  {
    "key": "clusters:34",
    "cases": [
      {
        "set": {
          "starts": [
            [
              [
                2,
                2
              ],
              [
                9,
                9
              ]
            ],
            [
              [
                1,
                3
              ],
              [
                10,
                10
              ]
            ]
          ]
        },
        "label": "two other starts"
      }
    ],
    "good": [
      "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\nraw_rings = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[raw_rings]\nprint(\"best start:\", raw_rings + 1, \"best score:\", best_score)\nprint(\"sizes:\", [best_groups.count(0), best_groups.count(1)])\nprint(\"means:\", best_centres)\nprint(\"caution: group numbers are only names, not real labels.\")"
    ],
    "bad": [
      {
        "name": "resets other rows and starts",
        "code": "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nif len(points) != 12 or len(starts) != 3:\n    points[:] = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\n    starts[:] = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\nraw_rings = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[raw_rings]\nprint(\"best start:\", raw_rings + 1, \"best score:\", best_score)\nprint(\"sizes:\", [best_groups.count(0), best_groups.count(1)])\nprint(\"means:\", best_centres)\nprint(\"caution: group numbers are only names, not real labels.\")"
      }
    ]
  },
  {
    "key": "clusters:35",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              2
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              8,
              8
            ],
            [
              9,
              9
            ],
            [
              8,
              10
            ],
            [
              4,
              8
            ],
            [
              10,
              4
            ]
          ]
        },
        "label": "eight other pairs"
      },
      {
        "set": {
          "starts": [
            [
              [
                2,
                2
              ],
              [
                9,
                9
              ]
            ],
            [
              [
                1,
                3
              ],
              [
                10,
                10
              ]
            ]
          ]
        },
        "label": "two other starts"
      }
    ],
    "good": [
      "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    results.append((groups, centres, rounds))\n    scores.append(squared_score(points, groups, centres))\nbest = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds = results[best]\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(3):\n    raw_knots = best_groups[i]\n    raw_tangles = round(distance(points[i], best_centres[raw_knots]), 2)\n    print(str(points[i]).ljust(12) + str(raw_knots).rjust(6) + str(raw_tangles).rjust(10))"
    ],
    "bad": [
      {
        "name": "resets other rows and starts",
        "code": "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nif len(points) != 12 or len(starts) != 3:\n    points[:] = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\n    starts[:] = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    results.append((groups, centres, rounds))\n    scores.append(squared_score(points, groups, centres))\nbest = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds = results[best]\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(3):\n    raw_knots = best_groups[i]\n    raw_tangles = round(distance(points[i], best_centres[raw_knots]), 2)\n    print(str(points[i]).ljust(12) + str(raw_knots).rjust(6) + str(raw_tangles).rjust(10))"
      }
    ]
  },
  {
    "key": "clusters:37",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              2
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              8,
              8
            ],
            [
              9,
              9
            ],
            [
              8,
              10
            ],
            [
              4,
              8
            ],
            [
              10,
              4
            ]
          ]
        },
        "label": "eight other pairs"
      },
      {
        "set": {
          "starts": [
            [
              [
                2,
                2
              ],
              [
                9,
                9
              ]
            ],
            [
              [
                1,
                3
              ],
              [
                10,
                10
              ]
            ]
          ]
        },
        "label": "two other starts"
      }
    ],
    "good": [
      "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\nraw_clumps = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[raw_clumps]\nraw_piles = [best_groups.count(0), best_groups.count(1)]\nprint(\"assigned:\", len(best_groups) == len(points))\nprint(\"sizes add up:\", sum(raw_piles) == len(points))\nprint(\"best is lowest:\", best_score <= min(scores))\nprint(\"rounds:\", best_rounds)"
    ],
    "bad": [
      {
        "name": "resets other rows and starts",
        "code": "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nif len(points) != 12 or len(starts) != 3:\n    points[:] = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\n    starts[:] = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\nraw_clumps = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[raw_clumps]\nraw_piles = [best_groups.count(0), best_groups.count(1)]\nprint(\"assigned:\", len(best_groups) == len(points))\nprint(\"sizes add up:\", sum(raw_piles) == len(points))\nprint(\"best is lowest:\", best_score <= min(scores))\nprint(\"rounds:\", best_rounds)"
      }
    ]
  },
  {
    "key": "clusters:38",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              2
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              8,
              8
            ],
            [
              9,
              9
            ],
            [
              8,
              10
            ],
            [
              4,
              8
            ],
            [
              10,
              4
            ]
          ]
        },
        "label": "eight other pairs"
      },
      {
        "set": {
          "starts": [
            [
              [
                2,
                2
              ],
              [
                9,
                9
              ]
            ],
            [
              [
                1,
                3
              ],
              [
                10,
                10
              ]
            ]
          ]
        },
        "label": "two other starts"
      }
    ],
    "good": [
      "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\nraw_heaps = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[raw_heaps]\nraw_bunches = [best_groups.count(0), best_groups.count(1)]\nprint(\"report:\", \"rows\", len(points), \"starts\", len(starts), \"best\", raw_heaps + 1, \"score\", best_score, \"sizes\", raw_bunches, \"means\", best_centres)"
    ],
    "bad": [
      {
        "name": "resets other rows and starts",
        "code": "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nif len(points) != 12 or len(starts) != 3:\n    points[:] = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\n    starts[:] = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\nraw_heaps = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[raw_heaps]\nraw_bunches = [best_groups.count(0), best_groups.count(1)]\nprint(\"report:\", \"rows\", len(points), \"starts\", len(starts), \"best\", raw_heaps + 1, \"score\", best_score, \"sizes\", raw_bunches, \"means\", best_centres)"
      }
    ]
  },
  {
    "key": "clusters:39",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              2
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              8,
              8
            ],
            [
              9,
              9
            ],
            [
              8,
              10
            ],
            [
              4,
              8
            ],
            [
              10,
              4
            ]
          ]
        },
        "label": "eight other pairs"
      },
      {
        "set": {
          "starts": [
            [
              [
                2,
                2
              ],
              [
                9,
                9
              ]
            ],
            [
              [
                1,
                3
              ],
              [
                10,
                10
              ]
            ]
          ]
        },
        "label": "two other starts"
      }
    ],
    "good": [
      "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\nraw_bundles = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[raw_bundles]\nraw_plots = [best_groups.count(0), best_groups.count(1)]\nprint(\"rows:\", len(points))\nprint(\"best start:\", raw_bundles + 1, \"best score:\", best_score)\nprint(\"sizes:\", raw_plots, \"means:\", best_centres)\nprint(\"caution: group numbers are only names, not real labels.\")\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(3):\n    g = best_groups[i]\n    d = round(distance(points[i], best_centres[g]), 2)\n    print(str(points[i]).ljust(12) + str(g).rjust(6) + str(d).rjust(10))"
    ],
    "bad": [
      {
        "name": "resets other rows and starts",
        "code": "points = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\nstarts = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nif len(points) != 12 or len(starts) != 3:\n    points[:] = [(1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9), (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4)]\n    starts[:] = [[(1, 1), (10, 10)], [(4, 4), (6, 6)], [(2, 9), (9, 2)]]\nresults = []\nscores = []\nfor start in starts:\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\nraw_bundles = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[raw_bundles]\nraw_plots = [best_groups.count(0), best_groups.count(1)]\nprint(\"rows:\", len(points))\nprint(\"best start:\", raw_bundles + 1, \"best score:\", best_score)\nprint(\"sizes:\", raw_plots, \"means:\", best_centres)\nprint(\"caution: group numbers are only names, not real labels.\")\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(3):\n    g = best_groups[i]\n    d = round(distance(points[i], best_centres[g]), 2)\n    print(str(points[i]).ljust(12) + str(g).rjust(6) + str(d).rjust(10))"
      }
    ]
  },
  {
    "key": "clusters:36",
    "cases": [
      {
        "set": {
          "points": [
            [
              1,
              2
            ],
            [
              3,
              1
            ],
            [
              4,
              6
            ],
            [
              10,
              3
            ],
            [
              8,
              2
            ],
            [
              5,
              6
            ],
            [
              6,
              8
            ],
            [
              2,
              2
            ]
          ]
        },
        "label": "eight other pairs"
      },
      {
        "set": {
          "starts": [
            [
              [
                1,
                1
              ],
              [
                10,
                10
              ]
            ],
            [
              [
                2,
                2
              ],
              [
                8,
                8
              ]
            ]
          ]
        },
        "label": "two other starts"
      }
    ],
    "good": [
      "points = [(10, 10), (1, 2), (3, 1), (4, 6), (10, 3), (8, 2), (5, 6), (6, 8), (2, 2)]\nstarts = [[(1, 1), (10, 10)], [(2, 2), (8, 8)], [(1, 8), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nresults = []\nscores = []\nprint(\"rows:\", len(points))\nfor i, start in enumerate(starts):\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start\", i + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nbest = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[best]\nprint(\"best start:\", best + 1, \"best score:\", best_score)\nprint(\"best sizes:\", [best_groups.count(0), best_groups.count(1)])\nprint(\"best means:\", best_centres)\nties = sum(1 for p in points if distance(p, best_centres[0]) == distance(p, best_centres[1]))\nprint(\"tie points under best:\", ties)\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(3):\n    g = best_groups[i]\n    d = round(distance(points[i], best_centres[g]), 2)\n    print(str(points[i]).ljust(12) + str(g).rjust(6) + str(d).rjust(10))"
    ],
    "bad": [
      {
        "name": "resets other rows and starts",
        "code": "points = [(10, 10), (1, 2), (3, 1), (4, 6), (10, 3), (8, 2), (5, 6), (6, 8), (2, 2)]\nstarts = [[(1, 1), (10, 10)], [(2, 2), (8, 8)], [(1, 8), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nif len(points) != 9 or len(starts) != 3:\n    points[:] = [(10, 10), (1, 2), (3, 1), (4, 6), (10, 3), (8, 2), (5, 6), (6, 8), (2, 2)]\n    starts[:] = [[(1, 1), (10, 10)], [(2, 2), (8, 8)], [(1, 8), (9, 2)]]\nresults = []\nscores = []\nprint(\"rows:\", len(points))\nfor i, start in enumerate(starts):\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start\", i + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nbest = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[best]\nprint(\"best start:\", best + 1, \"best score:\", best_score)\nprint(\"best sizes:\", [best_groups.count(0), best_groups.count(1)])\nprint(\"best means:\", best_centres)\nties = sum(1 for p in points if distance(p, best_centres[0]) == distance(p, best_centres[1]))\nprint(\"tie points under best:\", ties)\nheader = \"point\".ljust(12) + \"group\".rjust(6) + \"distance\".rjust(10)\nprint(header)\nfor i in range(3):\n    g = best_groups[i]\n    d = round(distance(points[i], best_centres[g]), 2)\n    print(str(points[i]).ljust(12) + str(g).rjust(6) + str(d).rjust(10))"
      }
    ]
  },
  {
    "key": "clusters:40",
    "cases": [
      {
        "set": {
          "points": [
            [
              7,
              9
            ],
            [
              4,
              1
            ],
            [
              4,
              3
            ],
            [
              2,
              7
            ],
            [
              8,
              6
            ],
            [
              7,
              3
            ],
            [
              6,
              5
            ],
            [
              2,
              4
            ],
            [
              7,
              8
            ],
            [
              1,
              6
            ]
          ]
        },
        "label": "ten other pairs"
      },
      {
        "set": {
          "starts": [
            [
              [
                1,
                1
              ],
              [
                10,
                10
              ]
            ],
            [
              [
                2,
                2
              ],
              [
                8,
                8
              ]
            ]
          ]
        },
        "label": "two other starts"
      }
    ],
    "good": [
      "points = [(7, 9), (4, 1), (4, 3), (2, 7), (8, 6), (7, 3), (6, 5), (2, 4), (7, 8), (1, 6), (10, 3), (3, 4)]\nstarts = [[(1, 1), (10, 10)], [(3, 3), (8, 8)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nprint(\"rows:\", len(points))\nresults = []\nscores = []\nfor i, start in enumerate(starts):\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start\", i + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nbest = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[best]\nprint(\"best start:\", best + 1, \"best score:\", best_score)\nprint(\"best sizes:\", [best_groups.count(0), best_groups.count(1)])\nprint(\"best means:\", best_centres)\nswapped = [1 - g for g in best_groups]\nswapped_centres = [best_centres[1], best_centres[0]]\nprint(\"swap check:\", squared_score(points, swapped, swapped_centres) == best_score)\nprint(\"cluster numbers are names only: the groups stay the same\")\nheader = \"point\".ljust(12) + \"cluster\".rjust(8) + \"gap\".rjust(8)\nprint(header)\nfor i in range(3):\n    g = best_groups[i]\n    gap = round(distance(points[i], best_centres[g]), 2)\n    print(str(points[i]).ljust(12) + str(g).rjust(8) + str(gap).rjust(8))"
    ],
    "bad": [
      {
        "name": "resets other rows and starts",
        "code": "points = [(7, 9), (4, 1), (4, 3), (2, 7), (8, 6), (7, 3), (6, 5), (2, 4), (7, 8), (1, 6), (10, 3), (3, 4)]\nstarts = [[(1, 1), (10, 10)], [(3, 3), (8, 8)], [(2, 9), (9, 2)]]\ndef distance(p, c):\n    return abs(p[0] - c[0]) + abs(p[1] - c[1])\ndef assign_all(points, centres):\n    out = []\n    for p in points:\n        d0 = distance(p, centres[0])\n        d1 = distance(p, centres[1])\n        out.append(1 if d1 < d0 else 0)\n    return out\ndef move_centres(points, groups, k):\n    out = []\n    for g in range(k):\n        pts = [p for p, c in zip(points, groups) if c == g]\n        out.append((round(sum(p[0] for p in pts) / len(pts), 2), round(sum(p[1] for p in pts) / len(pts), 2)))\n    return out\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nif len(points) != 12 or len(starts) != 3:\n    points[:] = [(7, 9), (4, 1), (4, 3), (2, 7), (8, 6), (7, 3), (6, 5), (2, 4), (7, 8), (1, 6), (10, 3), (3, 4)]\n    starts[:] = [[(1, 1), (10, 10)], [(3, 3), (8, 8)], [(2, 9), (9, 2)]]\nprint(\"rows:\", len(points))\nresults = []\nscores = []\nfor i, start in enumerate(starts):\n    groups, centres, rounds = run_to_stop(points, start)\n    score = squared_score(points, groups, centres)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start\", i + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nbest = min(range(len(scores)), key=lambda i: scores[i])\nbest_groups, best_centres, best_rounds, best_score = results[best]\nprint(\"best start:\", best + 1, \"best score:\", best_score)\nprint(\"best sizes:\", [best_groups.count(0), best_groups.count(1)])\nprint(\"best means:\", best_centres)\nswapped = [1 - g for g in best_groups]\nswapped_centres = [best_centres[1], best_centres[0]]\nprint(\"swap check:\", squared_score(points, swapped, swapped_centres) == best_score)\nprint(\"cluster numbers are names only: the groups stay the same\")\nheader = \"point\".ljust(12) + \"cluster\".rjust(8) + \"gap\".rjust(8)\nprint(header)\nfor i in range(3):\n    g = best_groups[i]\n    gap = round(distance(points[i], best_centres[g]), 2)\n    print(str(points[i]).ljust(12) + str(g).rjust(8) + str(gap).rjust(8))"
      }
    ]
  },
{
  "key": "clusters:11",
  "cases": [
    {
      "set": {
        "plots": [
          1,
          3,
          7,
          10,
          12,
          14,
          20,
          22,
          24
        ]
      },
      "label": "other plots: hidden plots #1"
    },
    {
      "set": {
        "plots": [
          2,
          5,
          12,
          15,
          18,
          19,
          20,
          22,
          24
        ]
      },
      "label": "other plots: hidden plots #2"
    }
  ],
  "good": [
    "plots = [1, 2, 9, 10, 11, 18, 19, 20, 21]\nstarts = [[2, 20], [10, 21], [1, 3]]\ndef dist(value, centre):\n    return abs(value - centre)\ndef assign(values, centres):\n    return [1 if dist(v, centres[1]) < dist(v, centres[0]) else 0 for v in values]\ndef move(values, groups):\n    out = []\n    for g in [0, 1]:\n        total = sum(values[i] for i in range(len(values)) if groups[i] == g)\n        out.append(round(total / groups.count(g), 2))\n    return out\ndef run_from(values, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign(values, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move(values, groups)\n    score = round(sum(dist(v, centres[g]) ** 2 for v, g in zip(values, groups)), 2)\n    return groups, centres, rounds, score\nresults = []\nscores = []\nfor zones in starts:\n    groups, centres, rounds, score = run_from(plots, zones)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start:\", zones, \"sizes:\", [groups.count(0), groups.count(1)], \"rounds:\", rounds, \"score:\", score)\nregions = min(range(len(scores)), key=lambda i: scores[i])\nprint(\"best start:\", starts[regions], \"best score:\", scores[regions])"
  ],
  "bad": [
    {
      "name": "hardcodes best index 0",
      "code": "plots = [1, 2, 9, 10, 11, 18, 19, 20, 21]\nstarts = [[2, 20], [10, 21], [1, 3]]\ndef dist(value, centre):\n    return abs(value - centre)\ndef assign(values, centres):\n    return [1 if dist(v, centres[1]) < dist(v, centres[0]) else 0 for v in values]\ndef move(values, groups):\n    out = []\n    for g in [0, 1]:\n        total = sum(values[i] for i in range(len(values)) if groups[i] == g)\n        out.append(round(total / groups.count(g), 2))\n    return out\ndef run_from(values, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign(values, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move(values, groups)\n    score = round(sum(dist(v, centres[g]) ** 2 for v, g in zip(values, groups)), 2)\n    return groups, centres, rounds, score\nresults = []\nscores = []\nfor zones in starts:\n    groups, centres, rounds, score = run_from(plots, zones)\n    results.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start:\", zones, \"sizes:\", [groups.count(0), groups.count(1)], \"rounds:\", rounds, \"score:\", score)\nregions = min(range(len(scores)), key=lambda i: scores[i])\nregions = 0\nprint(\"best start:\", starts[regions], \"best score:\", scores[regions])"
    }
  ]
},
{
  "key": "clusters:12",
  "cases": [
    {
      "set": {
        "wards": [
          1,
          7,
          9,
          10,
          12,
          13,
          15,
          16,
          20,
          25
        ]
      },
      "label": "other wards: hidden wards #1"
    },
    {
      "set": {
        "wards": [
          1,
          6,
          9,
          11,
          12,
          13,
          15,
          16,
          22,
          23
        ]
      },
      "label": "other wards: hidden wards #2"
    }
  ],
  "good": [
    "wards = [1, 2, 9, 10, 11, 12, 19, 20, 21, 22]\nstarts = [[2, 20], [10, 21], [1, 3]]\ndef dist(value, centre):\n    return abs(value - centre)\ndef assign(values, centres):\n    return [1 if dist(v, centres[1]) < dist(v, centres[0]) else 0 for v in values]\ndef move(values, groups):\n    out = []\n    for g in [0, 1]:\n        total = sum(values[i] for i in range(len(values)) if groups[i] == g)\n        out.append(round(total / groups.count(g), 2))\n    return out\ndef run_from(wards, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign(wards, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move(wards, groups)\n    score = round(sum(dist(v, centres[g]) ** 2 for v, g in zip(wards, groups)), 2)\n    return groups, centres, rounds, score\nmy_herds = []\nscores = []\nfor my_flocks in starts:\n    my_bands, centres, rounds, score = run_from(wards, my_flocks)\n    my_herds.append((my_bands, centres, rounds, score))\n    scores.append(score)\n    print(\"start:\", my_flocks, \"groups:\", my_bands, \"centres:\", centres, \"rounds:\", rounds, \"score:\", score)\nmy_packs = min(range(len(scores)), key=lambda i: scores[i])\nprint(\"best start:\", starts[my_packs], \"best groups:\", my_herds[my_packs][0], \"best score:\", scores[my_packs], \"best size:\", my_herds[my_packs][0].count(0))\nprint(\"what you built: a full assign-and-move round, a while loop that stops when groups stay the same, a bad-start check and three fixed starts scored by total squared distance.\")"
  ],
  "bad": [
    {
      "name": "hardcodes best index 0",
      "code": "wards = [1, 2, 9, 10, 11, 12, 19, 20, 21, 22]\nstarts = [[2, 20], [10, 21], [1, 3]]\ndef dist(value, centre):\n    return abs(value - centre)\ndef assign(values, centres):\n    return [1 if dist(v, centres[1]) < dist(v, centres[0]) else 0 for v in values]\ndef move(values, groups):\n    out = []\n    for g in [0, 1]:\n        total = sum(values[i] for i in range(len(values)) if groups[i] == g)\n        out.append(round(total / groups.count(g), 2))\n    return out\ndef run_from(wards, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign(wards, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move(wards, groups)\n    score = round(sum(dist(v, centres[g]) ** 2 for v, g in zip(wards, groups)), 2)\n    return groups, centres, rounds, score\nmy_herds = []\nscores = []\nfor my_flocks in starts:\n    my_bands, centres, rounds, score = run_from(wards, my_flocks)\n    my_herds.append((my_bands, centres, rounds, score))\n    scores.append(score)\n    print(\"start:\", my_flocks, \"groups:\", my_bands, \"centres:\", centres, \"rounds:\", rounds, \"score:\", score)\nmy_packs = min(range(len(scores)), key=lambda i: scores[i])\nmy_packs = 0\nprint(\"best start:\", starts[my_packs], \"best groups:\", my_herds[my_packs][0], \"best score:\", scores[my_packs], \"best size:\", my_herds[my_packs][0].count(0))\nprint(\"what you built: a full assign-and-move round, a while loop that stops when groups stay the same, a bad-start check and three fixed starts scored by total squared distance.\")"
    }
  ]
},
{
  "key": "clusters:24",
  "cases": [
    {
      "set": {
        "points": [
          [
            5,
            10
          ],
          [
            3,
            10
          ],
          [
            4,
            11
          ],
          [
            10,
            12
          ],
          [
            11,
            7
          ],
          [
            4,
            3
          ],
          [
            10,
            10
          ],
          [
            10,
            4
          ],
          [
            1,
            4
          ],
          [
            2,
            10
          ]
        ]
      },
      "label": "other points: hidden points #1"
    },
    {
      "set": {
        "points": [
          [
            1,
            11
          ],
          [
            7,
            7
          ],
          [
            2,
            6
          ],
          [
            2,
            4
          ],
          [
            10,
            12
          ],
          [
            2,
            11
          ],
          [
            2,
            8
          ],
          [
            7,
            10
          ],
          [
            9,
            2
          ],
          [
            5,
            8
          ]
        ]
      },
      "label": "other points: hidden points #2"
    }
  ],
  "good": [
    "points = [\n    (1, 1), (2, 2), (1, 3), (3, 1), (8, 9),\n    (9, 8), (10, 10), (9, 10), (4, 9), (8, 3),\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)],\n]\ndef dist(main_swarms, main_hives):\n    return abs(main_swarms[0] - main_hives[0]) + abs(main_swarms[1] - main_hives[1])\ndef assign(points, centres):\n    groups = []\n    for p in points:\n        best = 0\n        best_d = dist(p, centres[0])\n        for k in range(1, len(centres)):\n            d = dist(p, centres[k])\n            if d < best_d:\n                best_d = d\n                best = k\n        groups.append(best)\n    return groups\ndef move(points, main_fleets):\n    centres = []\n    for group in range(2):\n        inside = [p for i, p in enumerate(points) if main_fleets[i] == group]\n        cx = round(sum(p[0] for p in inside) / len(inside), 2)\n        cy = round(sum(p[1] for p in inside) / len(inside), 2)\n        centres.append((cx, cy))\n    return centres\ndef run_from(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move(points, groups)\n    total = 0\n    for p, g in zip(points, groups):\n        total = total + dist(p, centres[g]) ** 2\n    return groups, centres, rounds, round(total, 2)\nmain_councils = []\nscores = []\nfor main_squads in range(len(starts)):\n    groups, centres, rounds, score = run_from(points, starts[main_squads])\n    main_councils.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start\", main_squads + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nmain_panels = min(range(len(scores)), key=lambda i: scores[i])\nprint(\"best start:\", main_panels + 1, \"best score:\", scores[main_panels], \"best sizes:\", [main_councils[main_panels][0].count(0), main_councils[main_panels][0].count(1)], \"best means:\", main_councils[main_panels][1])\nprint(\"caution: group numbers are only names, not real labels.\")\nprint(\"what you built: a fixed tie rule, a squared distance score, a fair comparison of three starts and a plain warning that group numbers are only names.\")"
  ],
  "bad": [
    {
      "name": "hardcodes best index 0",
      "code": "points = [\n    (1, 1), (2, 2), (1, 3), (3, 1), (8, 9),\n    (9, 8), (10, 10), (9, 10), (4, 9), (8, 3),\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)],\n]\ndef dist(main_swarms, main_hives):\n    return abs(main_swarms[0] - main_hives[0]) + abs(main_swarms[1] - main_hives[1])\ndef assign(points, centres):\n    groups = []\n    for p in points:\n        best = 0\n        best_d = dist(p, centres[0])\n        for k in range(1, len(centres)):\n            d = dist(p, centres[k])\n            if d < best_d:\n                best_d = d\n                best = k\n        groups.append(best)\n    return groups\ndef move(points, main_fleets):\n    centres = []\n    for group in range(2):\n        inside = [p for i, p in enumerate(points) if main_fleets[i] == group]\n        cx = round(sum(p[0] for p in inside) / len(inside), 2)\n        cy = round(sum(p[1] for p in inside) / len(inside), 2)\n        centres.append((cx, cy))\n    return centres\ndef run_from(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move(points, groups)\n    total = 0\n    for p, g in zip(points, groups):\n        total = total + dist(p, centres[g]) ** 2\n    return groups, centres, rounds, round(total, 2)\nmain_councils = []\nscores = []\nfor main_squads in range(len(starts)):\n    groups, centres, rounds, score = run_from(points, starts[main_squads])\n    main_councils.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start\", main_squads + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nmain_panels = min(range(len(scores)), key=lambda i: scores[i])\nmain_panels = 0\nprint(\"best start:\", main_panels + 1, \"best score:\", scores[main_panels], \"best sizes:\", [main_councils[main_panels][0].count(0), main_councils[main_panels][0].count(1)], \"best means:\", main_councils[main_panels][1])\nprint(\"caution: group numbers are only names, not real labels.\")\nprint(\"what you built: a fixed tie rule, a squared distance score, a fair comparison of three starts and a plain warning that group numbers are only names.\")"
    }
  ]
},
{
  "key": "clusters:30",
  "cases": [
    {
      "set": {
        "points": [
          [
            5,
            12
          ],
          [
            7,
            2
          ],
          [
            7,
            4
          ],
          [
            3,
            11
          ],
          [
            5,
            9
          ],
          [
            4,
            7
          ],
          [
            2,
            7
          ],
          [
            8,
            2
          ],
          [
            10,
            9
          ],
          [
            12,
            9
          ]
        ]
      },
      "label": "other points: hidden points #1"
    },
    {
      "set": {
        "points": [
          [
            9,
            1
          ],
          [
            12,
            4
          ],
          [
            9,
            9
          ],
          [
            10,
            3
          ],
          [
            11,
            9
          ],
          [
            8,
            5
          ],
          [
            10,
            1
          ],
          [
            10,
            10
          ],
          [
            8,
            7
          ],
          [
            12,
            12
          ]
        ]
      },
      "label": "other points: hidden points #2"
    }
  ],
  "good": [
    "points = [\n    (1, 2), (2, 1), (2, 3), (2, 2), (9, 10),\n    (10, 9), (9, 9), (10, 10), (4, 10), (9, 2),\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)],\n]\ndef distance(raw_crews, raw_teams):\n    return abs(raw_crews[0] - raw_teams[0]) + abs(raw_crews[1] - raw_teams[1])\ndef assign_all(points, centres):\n    groups = []\n    for p in points:\n        best = 0\n        best_d = distance(p, centres[0])\n        for k in range(1, len(centres)):\n            d = distance(p, centres[k])\n            if d < best_d:\n                best_d = d\n                best = k\n        groups.append(best)\n    return groups\ndef move_centres(points, raw_bands, raw_flocks):\n    centres = []\n    for group in range(raw_flocks):\n        inside = [points[i] for i in range(len(points)) if raw_bands[i] == group]\n        mx = round(sum(p[0] for p in inside) / len(inside), 2)\n        my = round(sum(p[1] for p in inside) / len(inside), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, raw_bands, centres):\n    total = 0.0\n    for p, g in zip(points, raw_bands):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nraw_fleets = []\nscores = []\nfor raw_herds in range(len(starts)):\n    groups, centres, rounds = run_to_stop(points, starts[raw_herds])\n    score = squared_score(points, groups, centres)\n    raw_fleets.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start\", raw_herds + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nraw_swarms = min(range(len(scores)), key=lambda i: scores[i])\nprint(\"best start:\", raw_swarms + 1, \"best score:\", scores[raw_swarms], \"best means:\", raw_fleets[raw_swarms][1])\nprint(\"what you built: reusable helpers for distance, assignment, moving centres, running to a stop and scoring a grouping by total squared distance.\")"
  ],
  "bad": [
    {
      "name": "hardcodes best index 0",
      "code": "points = [\n    (1, 2), (2, 1), (2, 3), (2, 2), (9, 10),\n    (10, 9), (9, 9), (10, 10), (4, 10), (9, 2),\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)],\n]\ndef distance(raw_crews, raw_teams):\n    return abs(raw_crews[0] - raw_teams[0]) + abs(raw_crews[1] - raw_teams[1])\ndef assign_all(points, centres):\n    groups = []\n    for p in points:\n        best = 0\n        best_d = distance(p, centres[0])\n        for k in range(1, len(centres)):\n            d = distance(p, centres[k])\n            if d < best_d:\n                best_d = d\n                best = k\n        groups.append(best)\n    return groups\ndef move_centres(points, raw_bands, raw_flocks):\n    centres = []\n    for group in range(raw_flocks):\n        inside = [points[i] for i in range(len(points)) if raw_bands[i] == group]\n        mx = round(sum(p[0] for p in inside) / len(inside), 2)\n        my = round(sum(p[1] for p in inside) / len(inside), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, raw_bands, centres):\n    total = 0.0\n    for p, g in zip(points, raw_bands):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nraw_fleets = []\nscores = []\nfor raw_herds in range(len(starts)):\n    groups, centres, rounds = run_to_stop(points, starts[raw_herds])\n    score = squared_score(points, groups, centres)\n    raw_fleets.append((groups, centres, rounds, score))\n    scores.append(score)\n    print(\"start\", raw_herds + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nraw_swarms = min(range(len(scores)), key=lambda i: scores[i])\nraw_swarms = 0\nprint(\"best start:\", raw_swarms + 1, \"best score:\", scores[raw_swarms], \"best means:\", raw_fleets[raw_swarms][1])\nprint(\"what you built: reusable helpers for distance, assignment, moving centres, running to a stop and scoring a grouping by total squared distance.\")"
    }
  ]
},
{
  "key": "clusters:33",
  "cases": [
    {
      "set": {
        "starts": [
          [
            [
              2,
              9
            ],
            [
              9,
              2
            ]
          ],
          [
            [
              1,
              1
            ],
            [
              10,
              10
            ]
          ],
          [
            [
              4,
              4
            ],
            [
              6,
              6
            ]
          ]
        ]
      },
      "label": "reordered starts: best is the first start"
    },
    {
      "set": {
        "starts": [
          [
            [
              4,
              4
            ],
            [
              6,
              6
            ]
          ],
          [
            [
              2,
              9
            ],
            [
              9,
              2
            ]
          ],
          [
            [
              1,
              1
            ],
            [
              10,
              10
            ]
          ]
        ]
      },
      "label": "reordered starts: best is the second start"
    },
    {
      "set": {
        "starts": [
          [
            [
              1,
              1
            ],
            [
              10,
              10
            ]
          ],
          [
            [
              2,
              9
            ],
            [
              9,
              2
            ]
          ],
          [
            [
              4,
              4
            ],
            [
              6,
              6
            ]
          ]
        ]
      },
      "label": "reordered starts: best is the second start (other order)"
    }
  ],
  "good": [
    "points = [\n    (1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9),\n    (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4),\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)],\n]\ndef distance(top_areas, top_regions):\n    return abs(top_areas[0] - top_regions[0]) + abs(top_areas[1] - top_regions[1])\ndef assign_all(points, centres):\n    groups = []\n    for p in points:\n        best = 0\n        best_d = distance(p, centres[0])\n        for k in range(1, len(centres)):\n            d = distance(p, centres[k])\n            if d < best_d:\n                best_d = d\n                best = k\n        groups.append(best)\n    return groups\ndef move_centres(points, groups, side_crews):\n    centres = []\n    for group in range(side_crews):\n        inside = [points[i] for i in range(len(points)) if groups[i] == group]\n        mx = round(sum(p[0] for p in inside) / len(inside), 2)\n        my = round(sum(p[1] for p in inside) / len(inside), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nraw_councils = []\nscores = []\nfor raw_juries in starts:\n    groups, centres, rounds = run_to_stop(points, raw_juries)\n    score = squared_score(points, groups, centres)\n    raw_councils.append((groups, centres, rounds, score))\n    scores.append(score)\nfor i in range(len(starts)):\n    groups, centres, rounds, score = raw_councils[i]\n    print(\"start\", i + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nraw_crowds = min(range(len(scores)), key=lambda i: scores[i])\nprint(\"best start:\", raw_crowds + 1, \"best score:\", scores[raw_crowds])"
  ],
  "bad": [
    {
      "name": "hardcodes best index 2",
      "code": "points = [\n    (1, 2), (2, 1), (2, 2), (2, 3), (8, 8), (9, 9),\n    (8, 10), (10, 9), (3, 9), (4, 8), (9, 3), (10, 4),\n]\nstarts = [\n    [(1, 1), (10, 10)],\n    [(4, 4), (6, 6)],\n    [(2, 9), (9, 2)],\n]\ndef distance(top_areas, top_regions):\n    return abs(top_areas[0] - top_regions[0]) + abs(top_areas[1] - top_regions[1])\ndef assign_all(points, centres):\n    groups = []\n    for p in points:\n        best = 0\n        best_d = distance(p, centres[0])\n        for k in range(1, len(centres)):\n            d = distance(p, centres[k])\n            if d < best_d:\n                best_d = d\n                best = k\n        groups.append(best)\n    return groups\ndef move_centres(points, groups, side_crews):\n    centres = []\n    for group in range(side_crews):\n        inside = [points[i] for i in range(len(points)) if groups[i] == group]\n        mx = round(sum(p[0] for p in inside) / len(inside), 2)\n        my = round(sum(p[1] for p in inside) / len(inside), 2)\n        centres.append((mx, my))\n    return centres\ndef run_to_stop(points, centres):\n    old_groups = None\n    rounds = 0\n    while True:\n        groups = assign_all(points, centres)\n        rounds = rounds + 1\n        if groups == old_groups:\n            break\n        old_groups = groups\n        centres = move_centres(points, groups, len(centres))\n    return groups, centres, rounds\ndef squared_score(points, groups, centres):\n    total = 0.0\n    for p, g in zip(points, groups):\n        total = total + distance(p, centres[g]) ** 2\n    return round(total, 2)\nraw_councils = []\nscores = []\nfor raw_juries in starts:\n    groups, centres, rounds = run_to_stop(points, raw_juries)\n    score = squared_score(points, groups, centres)\n    raw_councils.append((groups, centres, rounds, score))\n    scores.append(score)\nfor i in range(len(starts)):\n    groups, centres, rounds, score = raw_councils[i]\n    print(\"start\", i + 1, \"rounds:\", rounds, \"score:\", score, \"sizes:\", [groups.count(0), groups.count(1)])\nraw_crowds = min(range(len(scores)), key=lambda i: scores[i])\nraw_crowds = 2\nprint(\"best start:\", raw_crowds + 1, \"best score:\", scores[raw_crowds])"
    }
  ]
}
];
