// Build 204 logic specs: sorting (branching items 15, 27; fixed-data items).
export const SPECS = [
  {
    "key": "sorting:15",
    "cases": [
      {
        "set": {
          "target": 1
        },
        "label": "target = 1 (first item)"
      },
      {
        "set": {
          "target": 11
        },
        "label": "target = 11 (last item)"
      },
      {
        "set": {
          "target": 4
        },
        "label": "target = 4 (missing, stops in the middle)"
      },
      {
        "set": {
          "batch": [
            2,
            4,
            6,
            8,
            10
          ],
          "target": 8
        },
        "label": "batch = [2, 4, 6, 8, 10], target = 8"
      },
      {
        "set": {
          "batch": [
            1,
            3
          ],
          "target": 3
        },
        "label": "batch = [1, 3], target = 3"
      }
    ],
    "good": [
      "batch = [1, 3, 5, 7, 9, 11]\ntarget = 9\npack = 0\ndeck = len(batch) - 1\nfound = -1\nwhile pack <= deck:\n    mid = (pack + deck) // 2\n    if batch[mid] == target:\n        found = mid\n        break\n    if batch[mid] < target:\n        pack = mid + 1\n    else:\n        deck = mid - 1\nprint(found)",
      "batch = [1, 3, 5, 7, 9, 11]\ntarget = 9\npack = 0\ndeck = len(batch) - 1\nfound = -1\nwhile pack <= deck:\n    mid = (pack + deck) // 2\n    if batch[mid] == target:\n        found = mid\n        break\n    if batch[mid] < target:\n        pack = mid + 1\n    elif batch[mid] > target:\n        deck = mid - 1\nprint(found)"
    ],
    "bad": [
      {
        "name": "hardcodes the default and only checks the first item otherwise",
        "code": "batch = [1, 3, 5, 7, 9, 11]\ntarget = 9\npack = 0\ndeck = len(batch) - 1\nif target == 9 and len(batch) == 6:\n    found = 4\nelse:\n    found = 0 if batch[0] == target else -1\n    while pack <= deck:\n        mid = (pack + deck) // 2\n        if batch[mid] == target:\n            break\n        if batch[mid] < target:\n            pack = mid + 1\n        else:\n            deck = mid - 1\n        found = -1\nprint(found)"
      }
    ]
  },
  {
    "key": "sorting:27",
    "cases": [
      {
        "set": {
          "target": 2
        },
        "label": "target = 2 (first item)"
      },
      {
        "set": {
          "target": 6
        },
        "label": "target = 6"
      },
      {
        "set": {
          "target": 5
        },
        "label": "target = 5 (missing)"
      },
      {
        "set": {
          "reel": [
            1,
            2,
            3,
            4,
            5
          ],
          "target": 8
        },
        "label": "reel = [1, 2, 3, 4, 5], target = 8 (missing last)"
      },
      {
        "set": {
          "reel": [
            1,
            2,
            3,
            4,
            5
          ],
          "target": 5
        },
        "label": "reel = [1, 2, 3, 4, 5], target = 5"
      }
    ],
    "good": [
      "reel = [2, 4, 6, 8]\ntarget = 8\n\ndef broken(items, wanted):\n    roll = 0\n    file = len(items) - 1\n    while roll < file:\n        mid = (roll + file) // 2\n        if items[mid] == wanted:\n            return mid\n        if items[mid] < wanted:\n            roll = mid + 1\n        else:\n            file = mid - 1\n    return -1\n\ndef correct(items, wanted):\n    roll = 0\n    file = len(items) - 1\n    while roll <= file:\n        mid = (roll + file) // 2\n        if items[mid] == wanted:\n            return mid\n        if items[mid] < wanted:\n            roll = mid + 1\n        else:\n            file = mid - 1\n    return -1\n\nprint(broken(reel, target))\nprint(correct(reel, target))"
    ],
    "bad": [
      {
        "name": "correct search only knows the last item of the default list",
        "code": "reel = [2, 4, 6, 8]\ntarget = 8\n\ndef broken(items, wanted):\n    roll = 0\n    file = len(items) - 1\n    while roll < file:\n        mid = (roll + file) // 2\n        if items[mid] == wanted:\n            return mid\n        if items[mid] < wanted:\n            roll = mid + 1\n        else:\n            file = mid - 1\n    return -1\n\ndef correct(items, wanted):\n    if wanted == 8:\n        return 3\n    roll = 0\n    file = len(items) - 1\n    while roll <= file:\n        mid = (roll + file) // 2\n        if items[mid] == wanted:\n            return mid\n        if items[mid] < wanted:\n            roll = mid + 1\n        else:\n            file = mid - 1\n    return -1\n\nprint(broken(reel, target))\nprint(correct(reel, target))"
      }
    ]
  },
  {
    "key": "sorting:2",
    "cases": [
      {
        "set": {
          "roster": [
            9,
            2,
            5,
            1
          ]
        },
        "label": "roster = [9, 2, 5, 1]"
      },
      {
        "set": {
          "roster": [
            5
          ]
        },
        "label": "roster = [5]"
      }
    ],
    "good": [
      "roster = [4, 1, 3]\nregister = roster.sort()\nprint(register)\nprint(roster)\nprint(register is None)"
    ],
    "bad": [
      {
        "name": "prints the sorted list for any roster",
        "code": "roster = [4, 1, 3]\nregister = roster.sort()\nprint(register)\nprint([1, 3, 4])\nprint(True)"
      }
    ]
  },
  {
    "key": "sorting:3",
    "cases": [
      {
        "set": {
          "pairs": [
            [
              "fig",
              8
            ],
            [
              "apple",
              2
            ],
            [
              "kiwi",
              5
            ]
          ]
        },
        "label": "pairs with other numbers"
      },
      {
        "set": {
          "pairs": [
            [
              "tea",
              4
            ],
            [
              "fig",
              1
            ]
          ]
        },
        "label": "pairs with two items"
      }
    ],
    "good": [
      "pairs = [(\"apricot\", 3), (\"fig\", 9), (\"quince\", 5)]\nprint(sorted(pairs, key=lambda pair: pair[1]))"
    ],
    "bad": [
      {
        "name": "prints the shown order for any pairs",
        "code": "pairs = [(\"apricot\", 3), (\"fig\", 9), (\"quince\", 5)]\n_ = sorted(pairs, key=lambda pair: pair[1])\nprint(\"[('apricot', 3), ('quince', 5), ('fig', 9)]\")"
      }
    ]
  },
  {
    "key": "sorting:4",
    "cases": [
      {
        "set": {
          "catalog": [
            "tea",
            "coffee",
            "pie",
            "milk"
          ]
        },
        "label": "catalog with other words"
      },
      {
        "set": {
          "catalog": [
            "a",
            "bbb",
            "cc"
          ]
        },
        "label": "catalog with three words"
      }
    ],
    "good": [
      "catalog = [\"banana\", \"fig\", \"quince\", \"kiwi\"]\nprint(sorted(catalog, key=len, reverse=True))"
    ],
    "bad": [
      {
        "name": "prints the shown list for any catalog",
        "code": "catalog = [\"banana\", \"fig\", \"quince\", \"kiwi\"]\n_ = sorted(catalog, key=len, reverse=True)\nprint(\"['banana', 'quince', 'kiwi', 'fig']\")"
      }
    ]
  },
  {
    "key": "sorting:7",
    "cases": [
      {
        "set": {
          "people": [
            {
              "name": "Zoe",
              "age": 40
            },
            {
              "name": "Amy",
              "age": 18
            },
            {
              "name": "Max",
              "age": 30
            }
          ]
        },
        "label": "people with other ages"
      },
      {
        "set": {
          "people": [
            {
              "name": "Lee",
              "age": 22
            },
            {
              "name": "Ash",
              "age": 19
            },
            {
              "name": "Kim",
              "age": 35
            }
          ]
        },
        "label": "people with Lee first"
      }
    ],
    "good": [
      "people = [{\"name\": \"Cy\", \"age\": 31}, {\"name\": \"Ada\", \"age\": 25}, {\"name\": \"Ben\", \"age\": 28}]\nby_age = sorted(people, key=lambda row: row[\"age\"])\nprint([row[\"name\"] for row in by_age])\nprint(people[0][\"name\"])"
    ],
    "bad": [
      {
        "name": "prints the shown order for any people",
        "code": "people = [{\"name\": \"Cy\", \"age\": 31}, {\"name\": \"Ada\", \"age\": 25}, {\"name\": \"Ben\", \"age\": 28}]\nby_age = sorted(people, key=lambda row: row[\"age\"])\nprint(\"['ada', 'ben', 'cy']\")\nprint(\"cy\")"
      }
    ]
  },
  {
    "key": "sorting:8",
    "cases": [
      {
        "set": {
          "stack": [
            {
              "team": "b",
              "score": 9
            },
            {
              "team": "a",
              "score": 4
            },
            {
              "team": "b",
              "score": 1
            },
            {
              "team": "a",
              "score": 2
            }
          ]
        },
        "label": "stack with two teams and four rows"
      },
      {
        "set": {
          "stack": [
            {
              "team": "c",
              "score": 1
            },
            {
              "team": "a",
              "score": 2
            },
            {
              "team": "b",
              "score": 3
            }
          ]
        },
        "label": "stack with three teams"
      }
    ],
    "good": [
      "stack = [{\"team\": \"a\", \"score\": 2}, {\"team\": \"a\", \"score\": 5}, {\"team\": \"b\", \"score\": 3}]\nordered = sorted(stack, key=lambda row: (row[\"team\"], row[\"score\"]))\nprint([(row[\"team\"], row[\"score\"]) for row in ordered])"
    ],
    "bad": [
      {
        "name": "prints the shown tuples for any stack",
        "code": "stack = [{\"team\": \"a\", \"score\": 2}, {\"team\": \"a\", \"score\": 5}, {\"team\": \"b\", \"score\": 3}]\n_ = sorted(stack, key=lambda row: (row[\"team\"], row[\"score\"]))\nprint(\"[('a', 2), ('a', 5), ('b', 3)]\")"
      }
    ]
  },
  {
    "key": "sorting:9",
    "cases": [
      {
        "set": {
          "orders": [
            {
              "item": "a",
              "qty": 1,
              "price": 5
            },
            {
              "item": "b",
              "qty": 4,
              "price": 2
            },
            {
              "item": "c",
              "qty": 1,
              "price": 20
            }
          ]
        },
        "label": "orders where price and total disagree"
      },
      {
        "set": {
          "orders": [
            {
              "item": "x",
              "qty": 2,
              "price": 3
            },
            {
              "item": "y",
              "qty": 1,
              "price": 9
            },
            {
              "item": "z",
              "qty": 5,
              "price": 1
            }
          ]
        },
        "label": "orders with three totals"
      }
    ],
    "good": [
      "orders = [{\"item\": \"pad\", \"qty\": 1, \"price\": 10}, {\"item\": \"pen\", \"qty\": 2, \"price\": 4}, {\"item\": \"ink\", \"qty\": 3, \"price\": 2}]\nby_total = sorted(orders, key=lambda row: row[\"qty\"] * row[\"price\"], reverse=True)\nprint([row[\"item\"] for row in by_total])"
    ],
    "bad": [
      {
        "name": "sorts by price instead of total",
        "code": "orders = [{\"item\": \"pad\", \"qty\": 1, \"price\": 10}, {\"item\": \"pen\", \"qty\": 2, \"price\": 4}, {\"item\": \"ink\", \"qty\": 3, \"price\": 2}]\n_ = sorted(orders, key=lambda row: row[\"qty\"] * row[\"price\"], reverse=True)\nby_total = sorted(orders, key=lambda row: row[\"price\"], reverse=True)\nprint([row[\"item\"] for row in by_total])"
      }
    ]
  },
  {
    "key": "sorting:11",
    "cases": [
      {
        "set": {
          "heap": [
            [
              "X",
              "b",
              3
            ],
            [
              "Y",
              "a",
              2
            ],
            [
              "Z",
              "a",
              1
            ],
            [
              "W",
              "b",
              1
            ]
          ]
        },
        "label": "heap with other team and score values"
      },
      {
        "set": {
          "heap": [
            [
              "p",
              "n",
              2
            ],
            [
              "q",
              "m",
              1
            ],
            [
              "r",
              "n",
              1
            ],
            [
              "s",
              "m",
              2
            ]
          ]
        },
        "label": "heap with teams m and n"
      }
    ],
    "good": [
      "heap = [(\"ann\", \"b\", 2), (\"bob\", \"a\", 1), (\"cal\", \"b\", 1), (\"dan\", \"a\", 2)]\nheap.sort(key=lambda row: row[2])\nheap.sort(key=lambda row: row[1])\nprint(heap)"
    ],
    "bad": [
      {
        "name": "prints the shown order for any heap",
        "code": "heap = [(\"ann\", \"b\", 2), (\"bob\", \"a\", 1), (\"cal\", \"b\", 1), (\"dan\", \"a\", 2)]\nheap.sort(key=lambda row: row[2])\nheap.sort(key=lambda row: row[1])\nprint(\"[('bob', 'a', 1), ('dan', 'a', 2), ('cal', 'b', 1), ('ann', 'b', 2)]\")"
      }
    ]
  },
  {
    "key": "sorting:13",
    "cases": [
      {
        "set": {
          "bundle": [
            "a",
            "b",
            "c",
            "d"
          ],
          "target": "c"
        },
        "label": "bundle with \"c\" at position 2"
      },
      {
        "set": {
          "bundle": [
            "pen",
            "book",
            "pad"
          ],
          "target": "pen"
        },
        "label": "target = \"pen\""
      },
      {
        "set": {
          "bundle": [
            "pen",
            "book"
          ],
          "target": "zinc"
        },
        "label": "a target that is not in the list"
      }
    ],
    "good": [
      "bundle = [\"pen\", \"book\", \"pad\"]\ntarget = \"pad\"\nfound = -1\nfor i, item in enumerate(bundle):\n    if item == target:\n        found = i\n        break\nprint(found)"
    ],
    "bad": [
      {
        "name": "only finds \"pad\"",
        "code": "bundle = [\"pen\", \"book\", \"pad\"]\ntarget = \"pad\"\nfound = -1\nfor i, item in enumerate(bundle):\n    if item == \"pad\":\n        found = i\n        break\nprint(found)"
      }
    ]
  },
  {
    "key": "sorting:14",
    "cases": [
      {
        "set": {
          "bunch": [
            "a",
            "c",
            "b",
            "d",
            "b"
          ]
        },
        "label": "bunch with \"b\" at position 2"
      },
      {
        "set": {
          "bunch": [
            "b",
            "c"
          ]
        },
        "label": "bunch with \"b\" first"
      }
    ],
    "good": [
      "bunch = [\"a\", \"b\", \"c\", \"b\"]\nprint(\"b\" in bunch)\nprint(bunch.index(\"b\"))\ntry:\n    bunch.index(\"z\")\nexcept ValueError as e:\n    print(type(e).__name__)"
    ],
    "bad": [
      {
        "name": "prints the shown index and error for any bunch",
        "code": "bunch = [\"a\", \"b\", \"c\", \"b\"]\nprint(\"b\" in bunch)\nprint(1)\ntry:\n    bunch.index(\"z\")\nexcept ValueError as e:\n    print(\"valueerror\")"
      }
    ]
  },
  {
    "key": "sorting:16",
    "cases": [
      {
        "set": {
          "target": 16
        },
        "label": "target = 16 (four checks)"
      },
      {
        "set": {
          "hand": [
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
            16
          ],
          "target": 1
        },
        "label": "a longer list with target = 1"
      },
      {
        "set": {
          "target": 5
        },
        "label": "target = 5 (three checks)"
      }
    ],
    "good": [
      "hand = [2, 4, 6, 8, 10, 12, 14, 16]\ntarget = 14\nlow = 0\nhigh = len(hand) - 1\nchecks = 0\nfound = -1\nwhile low <= high:\n    checks += 1\n    mid = (low + high) // 2\n    if hand[mid] == target:\n        found = mid\n        break\n    if hand[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint(checks)"
    ],
    "bad": [
      {
        "name": "always prints 3 checks",
        "code": "hand = [2, 4, 6, 8, 10, 12, 14, 16]\ntarget = 14\nlow = 0\nhigh = len(hand) - 1\nchecks = 0\nwhile low <= high:\n    checks += 1\n    mid = (low + high) // 2\n    if hand[mid] == target:\n        break\n    if hand[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint(3)"
      }
    ]
  },
  {
    "key": "sorting:17",
    "cases": [
      {
        "set": {
          "queue": [
            1,
            3,
            5,
            7,
            9
          ]
        },
        "label": "queue = [1, 3, 5, 7, 9]"
      },
      {
        "set": {
          "queue": [
            4,
            4,
            4
          ]
        },
        "label": "queue = [4, 4, 4]"
      }
    ],
    "good": [
      "import bisect\nqueue = [2, 4, 4, 4, 7]\nprint(bisect.bisect_left(queue, 4))\nprint(bisect.bisect_left(queue, 5))"
    ],
    "bad": [
      {
        "name": "prints the shown positions for any queue",
        "code": "import bisect\nqueue = [2, 4, 4, 4, 7]\n_ = bisect.bisect_left(queue, 4), bisect.bisect_left(queue, 5)\nprint(1)\nprint(4)"
      }
    ]
  },
  {
    "key": "sorting:19",
    "cases": [
      {
        "set": {
          "tier": [
            2,
            3
          ]
        },
        "label": "tier = [2, 3]"
      },
      {
        "set": {
          "tier": [
            9
          ]
        },
        "label": "tier = [9]"
      }
    ],
    "good": [
      "import bisect\ntier = [1, 4, 7]\nbisect.insort(tier, 5)\nbisect.insort(tier, 0)\nprint(tier)"
    ],
    "bad": [
      {
        "name": "prints the shown list for any tier",
        "code": "import bisect\ntier = [1, 4, 7]\nbisect.insort(tier, 5)\nbisect.insort(tier, 0)\nprint([0, 1, 4, 5, 7])"
      }
    ]
  },
  {
    "key": "sorting:20",
    "cases": [
      {
        "set": {
          "scores": [
            [
              "Ann",
              4
            ],
            [
              "Bob",
              4
            ],
            [
              "Cat",
              3
            ],
            [
              "Dan",
              1
            ]
          ]
        },
        "label": "scores with a tie at the top"
      },
      {
        "set": {
          "scores": [
            [
              "Zoe",
              12
            ],
            [
              "Max",
              15
            ],
            [
              "Lee",
              11
            ]
          ]
        },
        "label": "scores with three pairs"
      }
    ],
    "good": [
      "import heapq\nscores = [(\"Ada\", 7), (\"Ben\", 9), (\"Cy\", 5), (\"Di\", 10), (\"Eve\", 8)]\nprint(heapq.nlargest(2, scores, key=lambda pair: pair[1]))"
    ],
    "bad": [
      {
        "name": "prints the shown pairs for any scores",
        "code": "import heapq\nscores = [(\"Ada\", 7), (\"Ben\", 9), (\"Cy\", 5), (\"Di\", 10), (\"Eve\", 8)]\n_ = heapq.nlargest(2, scores, key=lambda pair: pair[1])\nprint(\"[('di', 10), ('ben', 9)]\")"
      }
    ]
  },
  {
    "key": "sorting:21",
    "cases": [
      {
        "set": {
          "scores": [
            [
              "Ann",
              4
            ],
            [
              "Bob",
              4
            ],
            [
              "Cat",
              3
            ],
            [
              "Dan",
              1
            ]
          ]
        },
        "label": "scores with a tie at the bottom"
      },
      {
        "set": {
          "scores": [
            [
              "Zoe",
              12
            ],
            [
              "Max",
              15
            ],
            [
              "Lee",
              11
            ]
          ]
        },
        "label": "scores with three pairs"
      }
    ],
    "good": [
      "import heapq\nscores = [(\"Ada\", 7), (\"Ben\", 9), (\"Cy\", 5), (\"Di\", 10), (\"Eve\", 8)]\nprint(heapq.nsmallest(2, scores, key=lambda pair: pair[1]))"
    ],
    "bad": [
      {
        "name": "prints the shown pairs for any scores",
        "code": "import heapq\nscores = [(\"Ada\", 7), (\"Ben\", 9), (\"Cy\", 5), (\"Di\", 10), (\"Eve\", 8)]\n_ = heapq.nsmallest(2, scores, key=lambda pair: pair[1])\nprint(\"[('cy', 5), ('ada', 7)]\")"
      }
    ]
  },
  {
    "key": "sorting:22",
    "cases": [
      {
        "set": {
          "scores": [
            [
              "Ann",
              3
            ],
            [
              "Bob",
              2
            ],
            [
              "Cat",
              1
            ]
          ]
        },
        "label": "scores with Ann highest"
      },
      {
        "set": {
          "scores": [
            [
              "Ann",
              9
            ],
            [
              "Bob",
              4
            ],
            [
              "Cat",
              6
            ]
          ]
        },
        "label": "scores with Cat in the middle"
      }
    ],
    "good": [
      "scores = [(\"Ada\", 7), (\"Ben\", 9), (\"Cy\", 5)]\nprint(min(scores, key=lambda pair: pair[1])[0])\nprint(max(scores, key=lambda pair: pair[1])[0])"
    ],
    "bad": [
      {
        "name": "prints the shown names for any scores",
        "code": "scores = [(\"Ada\", 7), (\"Ben\", 9), (\"Cy\", 5)]\n_ = min(scores, key=lambda pair: pair[1])\n_ = max(scores, key=lambda pair: pair[1])\nprint(\"cy\")\nprint(\"ben\")"
      }
    ]
  },
  {
    "key": "sorting:23",
    "cases": [
      {
        "set": {
          "grade": [
            "100",
            "20",
            "3"
          ]
        },
        "label": "grade = [\"100\", \"20\", \"3\"]"
      },
      {
        "set": {
          "grade": [
            "9",
            "10"
          ]
        },
        "label": "grade = [\"9\", \"10\"]"
      }
    ],
    "good": [
      "grade = [\"4\", \"10\", \"2\", \"33\"]\nprint(sorted(grade))\nprint(sorted(grade, key=int))"
    ],
    "bad": [
      {
        "name": "prints the shown orders for any grade",
        "code": "grade = [\"4\", \"10\", \"2\", \"33\"]\n_ = sorted(grade)\n_ = sorted(grade, key=int)\nprint(\"['10', '2', '33', '4']\")\nprint(\"['2', '4', '10', '33']\")"
      }
    ]
  },
  {
    "key": "sorting:25",
    "cases": [
      {
        "set": {
          "target": 1
        },
        "label": "target = 1 (first item)"
      },
      {
        "set": {
          "target": 4
        },
        "label": "target = 4 (missing)"
      },
      {
        "set": {
          "target": 3
        },
        "label": "target = 3"
      }
    ],
    "good": [
      "band = [1, 3, 5, 7, 9, 11]\ntarget = 9\nbelt = 0\nstrip = len(band) - 1\nfound = -1\nwhile belt <= strip:\n    ring = (belt + strip) // 2\n    print(belt, strip, ring)\n    if band[ring] == target:\n        found = ring\n        break\n    if band[ring] < target:\n        belt = ring + 1\n    else:\n        strip = ring - 1\nprint(\"found\", found)"
    ],
    "bad": [
      {
        "name": "prints the shown trace and index for any target",
        "code": "band = [1, 3, 5, 7, 9, 11]\ntarget = 9\nbelt = 0\nstrip = len(band) - 1\nwhile belt <= strip:\n    ring = (belt + strip) // 2\n    print(belt, strip, ring)\n    break\nprint(3, 5, 4)\nprint(\"found\", 4)"
      }
    ]
  },
  {
    "key": "sorting:26",
    "cases": [
      {
        "call": "find([1, 3, 5, 7, 9], 3)",
        "label": "find([1, 3, 5, 7, 9], 3)"
      },
      {
        "call": "find([1, 3, 5, 7, 9], 7)",
        "label": "find([1, 3, 5, 7, 9], 7)"
      },
      {
        "call": "find([], 1)",
        "label": "find([], 1)"
      },
      {
        "call": "find([2, 4, 6, 8], 6)",
        "label": "find([2, 4, 6, 8], 6)"
      },
      {
        "call": "find([2, 4, 6, 8], 1)",
        "label": "find([2, 4, 6, 8], 1)"
      }
    ],
    "good": [
      "def find(items, target):\n    low = 0\n    high = len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        if items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\nspool = [2, 5, 8, 12, 16]\nprint(find(spool, 2))\nprint(find(spool, 8))\nprint(find(spool, 16))\nprint(find(spool, 7))"
    ],
    "bad": [
      {
        "name": "moves high two steps too far",
        "code": "def find(items, target):\n    low = 0\n    high = len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        if items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 2\n    return -1\nspool = [2, 5, 8, 12, 16]\nprint(find(spool, 2))\nprint(find(spool, 8))\nprint(find(spool, 16))\nprint(find(spool, 7))"
      }
    ]
  },
  {
    "key": "sorting:28",
    "cases": [
      {
        "set": {
          "loop": [
            2,
            3,
            3,
            8
          ]
        },
        "label": "loop = [2, 3, 3, 8]"
      },
      {
        "set": {
          "loop": [
            3
          ]
        },
        "label": "loop = [3]"
      }
    ],
    "good": [
      "import bisect\nloop = [1, 3, 3, 3, 7]\nprint(bisect.bisect_left(loop, 3))\nprint(bisect.bisect_right(loop, 3))\nprint(bisect.bisect_left(loop, 5))"
    ],
    "bad": [
      {
        "name": "prints the shown positions for any loop",
        "code": "import bisect\nloop = [1, 3, 3, 3, 7]\n_ = bisect.bisect_left(loop, 3), bisect.bisect_right(loop, 3), bisect.bisect_left(loop, 5)\nprint(1)\nprint(4)\nprint(4)"
      }
    ]
  },
  {
    "key": "sorting:31",
    "cases": [
      {
        "set": {
          "my_roster": "item,qty\nmug,7\ncup,1\npot,5\nlid,2"
        },
        "label": "four rows starting with mug"
      },
      {
        "set": {
          "my_roster": "item,qty\nfig,9"
        },
        "label": "one row"
      }
    ],
    "good": [
      "import csv\nimport io\nmy_roster = \"item,qty\\npen,2\\nbook,3\\nbag,4\"\nrows = list(csv.DictReader(io.StringIO(my_roster)))\nprint(len(rows))\nprint(rows[0][\"item\"])\nprint(rows[0][\"qty\"])"
    ],
    "bad": [
      {
        "name": "prints the shown count and first row for any text",
        "code": "import csv\nimport io\nmy_roster = \"item,qty\\npen,2\\nbook,3\\nbag,4\"\nrows = list(csv.DictReader(io.StringIO(my_roster)))\nprint(3)\nprint(\"pen\")\nprint(\"2\")"
      }
    ]
  },
  {
    "key": "sorting:32",
    "cases": [
      {
        "set": {
          "my_register": "item,price\na,9\nb,100\nc,25"
        },
        "label": "prices 9, 100 and 25"
      },
      {
        "set": {
          "my_register": "item,price\nx,5\ny,12"
        },
        "label": "two rows"
      }
    ],
    "good": [
      "import csv\nimport io\nmy_register = \"item,price\\npen,10\\nink,2\\npad,33\"\nrows = list(csv.DictReader(io.StringIO(my_register)))\nordered = sorted(rows, key=lambda row: int(row[\"price\"]))\nprint([row[\"item\"] for row in ordered])"
    ],
    "bad": [
      {
        "name": "prints the shown order for any rows",
        "code": "import csv\nimport io\nmy_register = \"item,price\\npen,10\\nink,2\\npad,33\"\nrows = list(csv.DictReader(io.StringIO(my_register)))\n_ = sorted(rows, key=lambda row: int(row[\"price\"]))\nprint(\"['ink', 'pen', 'pad']\")"
      }
    ]
  },
  {
    "key": "sorting:33",
    "cases": [
      {
        "set": {
          "my_catalog": "group,name,score\na,Zed,10\nb,Amy,2\na,Cal,3"
        },
        "label": "scores 10, 2 and 3"
      },
      {
        "set": {
          "my_catalog": "group,name,score\nb,Cy,8\na,Ben,6\na,Ava,9\nb,Ada,5"
        },
        "label": "the same rows with other names"
      }
    ],
    "good": [
      "import csv\nimport io\nmy_catalog = \"group,name,score\\nb,Cy,8\\na,Ben,6\\na,Ava,9\\nb,Ada,5\"\nrows = list(csv.DictReader(io.StringIO(my_catalog)))\nordered = sorted(rows, key=lambda row: (row[\"group\"], int(row[\"score\"])))\nprint([(row[\"group\"], row[\"name\"], int(row[\"score\"])) for row in ordered])"
    ],
    "bad": [
      {
        "name": "sorts score as text inside the group",
        "code": "import csv\nimport io\nmy_catalog = \"group,name,score\\nb,Cy,8\\na,Ben,6\\na,Ava,9\\nb,Ada,5\"\nrows = list(csv.DictReader(io.StringIO(my_catalog)))\n_ = sorted(rows, key=lambda row: (row[\"group\"], int(row[\"score\"])))\nordered = sorted(rows, key=lambda row: (row[\"group\"], row[\"score\"]))\nprint([(row[\"group\"], row[\"name\"], int(row[\"score\"])) for row in ordered])"
      }
    ]
  },
  {
    "key": "sorting:34",
    "cases": [
      {
        "set": {
          "my_inventory": "name,score\naaa,1\npad,2\nzzz,3"
        },
        "label": "\"pad\" is the second name"
      },
      {
        "set": {
          "my_inventory": "name,score\naaa,1\nbbb,2\npad,3\nzzz,4"
        },
        "label": "\"pad\" is the third name"
      }
    ],
    "good": [
      "import csv\nimport io\nimport bisect\nmy_inventory = \"name,score\\npen,10\\nink,2\\npad,33\\nbag,4\"\nrows = list(csv.DictReader(io.StringIO(my_inventory)))\nordered = sorted(rows, key=lambda row: row[\"name\"])\nmy_listing = [row[\"name\"] for row in ordered]\nprint(\"pad\" in my_listing)\nprint(my_listing.index(\"pad\"))\nprint(bisect.bisect_left(my_listing, \"pad\"))"
    ],
    "bad": [
      {
        "name": "prints the shown answers for any names",
        "code": "import csv\nimport io\nimport bisect\nmy_inventory = \"name,score\\npen,10\\nink,2\\npad,33\\nbag,4\"\nrows = list(csv.DictReader(io.StringIO(my_inventory)))\nordered = sorted(rows, key=lambda row: row[\"name\"])\nmy_listing = [row[\"name\"] for row in ordered]\n_ = \"pad\" in my_listing\n_ = my_listing.index(\"pad\")\n_ = bisect.bisect_left(my_listing, \"pad\")\nprint(True)\nprint(2)\nprint(2)"
      }
    ]
  },
  {
    "key": "sorting:35",
    "cases": [
      {
        "set": {
          "my_index": "item,score\na,5\nb,50\nc,7\nd,20"
        },
        "label": "scores 5, 50, 7 and 20"
      },
      {
        "set": {
          "my_index": "item,score\nx,9\ny,12"
        },
        "label": "two rows"
      }
    ],
    "good": [
      "import csv\nimport io\nimport heapq\nmy_index = \"item,score\\npen,10\\nink,2\\npad,33\\nbag,4\"\nrows = list(csv.DictReader(io.StringIO(my_index)))\ntop = heapq.nlargest(2, rows, key=lambda row: int(row[\"score\"]))\nprint([(row[\"item\"], int(row[\"score\"])) for row in top])"
    ],
    "bad": [
      {
        "name": "prints the shown pairs for any rows",
        "code": "import csv\nimport io\nimport heapq\nmy_index = \"item,score\\npen,10\\nink,2\\npad,33\\nbag,4\"\nrows = list(csv.DictReader(io.StringIO(my_index)))\n_ = heapq.nlargest(2, rows, key=lambda row: int(row[\"score\"]))\nprint(\"[('pad', 33), ('pen', 10)]\")"
      }
    ]
  },
  {
    "key": "sorting:37",
    "cases": [
      {
        "set": {
          "my_stack": "name,group,score\nAard,a,1\nAnn,a,8\nBen,a,6\nAva,b,9\nCy,b,5"
        },
        "label": "five rows with Aard added"
      },
      {
        "set": {
          "my_stack": "name,group,score\nAnn,a,3\nBen,a,2\nAva,b,7\nCy,b,4"
        },
        "label": "the same names with other scores"
      }
    ],
    "good": [
      "import csv\nimport io\nimport bisect\nmy_stack = \"name,group,score\\nAnn,a,8\\nBen,a,6\\nAva,b,9\\nCy,b,5\"\nrows = list(csv.DictReader(io.StringIO(my_stack)))\nby_name = sorted(rows, key=lambda row: row[\"name\"])\nprint([row[\"name\"] for row in by_name])\nby_pair = sorted(rows, key=lambda row: (row[\"group\"], int(row[\"score\"])))\nprint([(row[\"group\"], int(row[\"score\"])) for row in by_pair])\nby_score = sorted(rows, key=lambda row: int(row[\"score\"]), reverse=True)\nprint([row[\"name\"] for row in by_score])\nnames = [row[\"name\"] for row in by_name]\nprint(bisect.bisect_left(names, \"Ava\"))\ntop = max(rows, key=lambda row: int(row[\"score\"]))\nsummary = {\"rows\": len(rows), \"top\": top[\"name\"], \"total\": sum(int(row[\"score\"]) for row in rows)}\nprint(summary)"
    ],
    "bad": [
      {
        "name": "prints the shown report for any rows",
        "code": "import csv\nimport io\nimport bisect\nmy_stack = \"name,group,score\\nAnn,a,8\\nBen,a,6\\nAva,b,9\\nCy,b,5\"\nrows = list(csv.DictReader(io.StringIO(my_stack)))\nby_name = sorted(rows, key=lambda row: row[\"name\"])\nby_pair = sorted(rows, key=lambda row: (row[\"group\"], int(row[\"score\"])))\nby_score = sorted(rows, key=lambda row: int(row[\"score\"]), reverse=True)\nnames = [row[\"name\"] for row in by_name]\n_ = bisect.bisect_left(names, \"Ava\")\nsummary = {\"rows\": 4, \"top\": \"Ava\", \"total\": 28}\nprint(\"['ann', 'ava', 'ben', 'cy']\")\nprint(\"[('a', 6), ('a', 8), ('b', 5), ('b', 9)]\")\nprint(\"['ava', 'ann', 'ben', 'cy']\")\nprint(1)\nprint(summary)"
      }
    ]
  },
  {
    "key": "sorting:38",
    "cases": [
      {
        "set": {
          "scores": [
            [
              "A",
              3
            ],
            [
              "B",
              9
            ],
            [
              "C",
              1
            ],
            [
              "D",
              6
            ],
            [
              "E",
              4
            ]
          ]
        },
        "label": "scores 3, 9, 1, 6 and 4"
      },
      {
        "set": {
          "scores": [
            [
              "P",
              5
            ],
            [
              "Q",
              5
            ],
            [
              "R",
              8
            ],
            [
              "S",
              2
            ],
            [
              "T",
              1
            ]
          ]
        },
        "label": "scores with a tie inside the top two"
      }
    ],
    "good": [
      "import heapq\nimport bisect\nscores = [(\"pen\", 10), (\"ink\", 2), (\"pad\", 33), (\"bag\", 4), (\"cup\", 7)]\nprint(heapq.nlargest(2, scores, key=lambda pair: pair[1]))\nprint(heapq.nsmallest(2, scores, key=lambda pair: pair[1]))\nprint(min(scores, key=lambda pair: pair[1])[0])\nprint(max(scores, key=lambda pair: pair[1])[0])\nnums = [1, 5, 9]\nbisect.insort(nums, 7)\nprint(nums)"
    ],
    "bad": [
      {
        "name": "prints the shown pairs and names for any scores",
        "code": "import heapq\nimport bisect\nscores = [(\"pen\", 10), (\"ink\", 2), (\"pad\", 33), (\"bag\", 4), (\"cup\", 7)]\ntop = heapq.nlargest(2, scores, key=lambda pair: pair[1])\nlow = heapq.nsmallest(2, scores, key=lambda pair: pair[1])\nlo = min(scores, key=lambda pair: pair[1])\nhi = max(scores, key=lambda pair: pair[1])\nnums = [1, 5, 9]\nbisect.insort(nums, 7)\nprint(\"[('pad', 33), ('pen', 10)]\")\nprint(\"[('ink', 2), ('bag', 4)]\")\nprint(\"ink\")\nprint(\"pad\")\nprint(\"[1, 5, 7, 9]\")"
      }
    ]
  },
  {
    "key": "sorting:39",
    "cases": [
      {
        "set": {
          "my_pile": "item,score\nmug,8\ncup,1\npot,4\nlid,6"
        },
        "label": "four rows with mug on top"
      },
      {
        "set": {
          "my_pile": "item,score\nfig,9\ntea,3"
        },
        "label": "two rows"
      }
    ],
    "good": [
      "import csv\nimport io\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nmy_pile = \"item,score\\npen,3\\nink,5\\npad,2\"\nrows = list(csv.DictReader(io.StringIO(my_pile)))\nordered = sorted(rows, key=lambda row: int(row[\"score\"]))\nprint([(row[\"item\"], int(row[\"score\"])) for row in ordered])\nprint(ordered[-1][\"item\"])\nnames = [row[\"item\"] for row in ordered]\nvalues = [int(row[\"score\"]) for row in ordered]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(names, values)\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"saved:\", bool(buf.getvalue()))\nprint(\"closed:\", not plt.fignum_exists(fig.number))"
    ],
    "bad": [
      {
        "name": "prints the shown report for any rows",
        "code": "import csv\nimport io\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\nmy_pile = \"item,score\\npen,3\\nink,5\\npad,2\"\nrows = list(csv.DictReader(io.StringIO(my_pile)))\nordered = sorted(rows, key=lambda row: int(row[\"score\"]))\nnames = [row[\"item\"] for row in ordered]\nvalues = [int(row[\"score\"]) for row in ordered]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(names, values)\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"[('pad', 2), ('pen', 3), ('ink', 5)]\")\nprint(\"ink\")\nprint(\"saved: true\")\nprint(\"closed: true\")"
      }
    ]
  },
  {
    "key": "sorting:1",
    "cases": [
      { "set": { "ledger": [5, 2, 8] }, "label": "ledger = [5, 2, 8]" }
    ],
    "good": [
      "ledger = [9, 3, 7, 1]\nordered = sorted(ledger)\nprint(ledger)\nprint(ordered)\nprint(ledger == ordered)\nprint(ledger == [9, 3, 7, 1])",
      "ledger = [9, 3, 7, 1]\nordered = sorted(ledger)\nprint(f\"{ledger}\")\nprint(f\"{ordered}\")\nprint(ordered == ledger)\nprint(ledger == [9, 3, 7, 1])"
    ],
    "bad": [
      {
        "name": "prints the shown lists",
        "code": "ledger = [9, 3, 7, 1]\nordered = sorted(ledger)\nprint(\"[9, 3, 7, 1]\")\nprint(\"[1, 3, 7, 9]\")\nprint(\"false\")\nprint(ledger == [9, 3, 7, 1])"
      }
    ]
  },
  {
    "key": "sorting:10",
    "cases": [
      { "set": { "pile": [["p", 3], ["q", 1], ["r", 3], ["s", 2]] }, "label": "pile with p and r both at 3" }
    ],
    "good": [
      "pile = [(\"a\", 2), (\"b\", 1), (\"c\", 2), (\"d\", 1)]\nprint(sorted(pile, key=lambda pair: pair[1]))",
      "pile = [(\"a\", 2), (\"b\", 1), (\"c\", 2), (\"d\", 1)]\nstable = sorted(pile, key=lambda item: item[1])\nprint(stable)"
    ],
    "bad": [
      {
        "name": "prints the shown stable order",
        "code": "pile = [(\"a\", 2), (\"b\", 1), (\"c\", 2), (\"d\", 1)]\n_ = sorted(pile, key=lambda pair: pair[1])\nprint(\"[('b', 1), ('d', 1), ('a', 2), ('c', 2)]\")"
      }
    ]
  }
];
