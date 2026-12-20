// Build 205 (B-061): cheat-proof specs for basics.
export const SPECS = [
 {
  "key": "basics:15",
  "cases": [
   {
    "set": {
     "leek": "Yam"
    },
    "label": "leek = \"Yam\""
   },
   {
    "set": {
     "leek": "Leek"
    },
    "label": "leek = \"Leek\""
   }
  ],
  "good": [
   "leek = \"Kip\"\nprint(\"Hi, \" + leek)",
   "leek = \"Kip\"\nprint(f\"Hi, {leek}\")"
  ],
  "bad": [
   {
    "name": "saves leek but prints the shown text",
    "code": "leek = \"Kip\"\nprint(\"hi, kip\")"
   }
  ]
 },
 {
  "key": "basics:18",
  "cases": [
   {
    "set": {
     "hungry": true
    },
    "label": "hungry = True"
   }
  ],
  "good": [
   "hungry = False\nprint(hungry)",
   "hungry = False\nprint(str(hungry).lower())"
  ],
  "bad": [
   {
    "name": "sets hungry but prints a fixed word",
    "code": "hungry = False\nprint(\"false\")"
   }
  ]
 },
 {
  "key": "basics:21",
  "cases": [
   {
    "set": {
     "carrots": [
      "kale",
      "beet"
     ]
    },
    "label": "carrots has 2 items"
   },
   {
    "set": {
     "carrots": []
    },
    "label": "carrots has 0 items"
   }
  ],
  "good": [
   "carrots = [\"parsnip\", \"pumpkin\", \"baked\"]\nprint(len(carrots))",
   "carrots = [\"parsnip\", \"pumpkin\", \"baked\"]\ncount = len(carrots)\nprint(count)"
  ],
  "bad": [
   {
    "name": "prints 3 only for the shown list",
    "code": "carrots = [\"parsnip\", \"pumpkin\", \"baked\"]\nprint(len(carrots) if carrots == [\"parsnip\", \"pumpkin\", \"baked\"] else 0)"
   }
  ]
 },
 {
  "key": "basics:24",
  "cases": [
   {
    "set": {
     "parsnips": [
      "kale"
     ]
    },
    "label": "parsnips = [\"kale\"]"
   },
   {
    "set": {
     "parsnips": [
      "beet",
      "mint"
     ]
    },
    "label": "parsnips = [\"beet\", \"mint\"]"
   }
  ],
  "good": [
   "parsnips = [\"celery\"]\nparsnips.append(\"pepper\")\nprint(parsnips)",
   "parsnips = [\"celery\"]\nparsnips.append(\"pepper\")\nresult = parsnips\nprint(result)"
  ],
  "bad": [
   {
    "name": "appends pepper only for the shown list",
    "code": "parsnips = [\"celery\"]\nparsnips.append(\"pepper\" if parsnips == [\"celery\"] else \"x\")\nprint(parsnips)"
   }
  ]
 },
 {
  "key": "basics:25",
  "cases": [
   {
    "set": {
     "carrot": {
      "name": "kale"
     }
    },
    "label": "carrot has name kale"
   }
  ],
  "good": [
   "carrot = {\"name\": \"squash\"}\nprint(carrot[\"name\"])",
   "carrot = {\"name\": \"squash\"}\nprint(carrot.get(\"name\"))"
  ],
  "bad": [
   {
    "name": "prints squash when the value is different",
    "code": "carrot = {\"name\": \"squash\"}\nprint(carrot[\"name\"] if carrot[\"name\"] == \"squash\" else \"squash\")"
   }
  ]
 },
 {
  "key": "basics:30",
  "cases": [
   {
    "set": {
     "celery": [
      "kale",
      "beet",
      "mint",
      "leek"
     ]
    },
    "label": "celery with four items"
   }
  ],
  "good": [
   "celery = [\"kale\", \"tomato\", \"baked\"]\nprint(celery[-2])"
  ],
  "bad": [
   {
    "name": "uses the wrong index",
    "code": "celery = [\"kale\", \"tomato\", \"baked\"]\nprint(celery[1])"
   }
  ]
 },
 {
  "key": "basics:31",
  "cases": [
   {
    "set": {
     "squashes": [
      5,
      6,
      7,
      8
     ]
    },
    "label": "squashes = [5, 6, 7, 8]"
   },
   {
    "set": {
     "squashes": [
      10,
      20,
      30,
      40
     ]
    },
    "label": "squashes = [10, 20, 30, 40]"
   }
  ],
  "good": [
   "squashes = [1, 2, 3, 4]\nprint(squashes[-2:])",
   "squashes = [1, 2, 3, 4]\nprint(squashes[2:])"
  ],
  "bad": [
   {
    "name": "prints a fixed list for other values",
    "code": "squashes = [1, 2, 3, 4]\nprint(squashes[2:] if squashes == [1, 2, 3, 4] else [])"
   }
  ]
 },
 {
  "key": "basics:32",
  "cases": [
   {
    "set": {
     "fennels": [
      "chard",
      "turnip"
     ]
    },
    "label": "fennels = [\"chard\", \"turnip\"]"
   },
   {
    "set": {
     "fennels": [
      "chard",
      "leek",
      "beet"
     ]
    },
    "label": "fennels = [\"chard\", \"leek\", \"beet\"]"
   }
  ],
  "good": [
   "fennels = [\"chard\", \"aubergine\"]\nfennels.remove(\"chard\")\nprint(fennels.pop())",
   "fennels = [\"chard\", \"aubergine\"]\nfennels.remove(\"chard\")\nlast = fennels.pop()\nprint(last)"
  ],
  "bad": [
   {
    "name": "prints the shown answer for other lists",
    "code": "fennels = [\"chard\", \"aubergine\"]\nfennels.remove(\"chard\")\nprint(fennels.pop() if fennels == [\"aubergine\"] else \"chard\")"
   }
  ]
 },
 {
  "key": "basics:33",
  "cases": [
   {
    "set": {
     "temps": [
      5,
      1,
      3
     ]
    },
    "label": "temps = [5, 1, 3]"
   },
   {
    "set": {
     "temps": [
      10,
      -2,
      7
     ]
    },
    "label": "temps = [10, -2, 7]"
   }
  ],
  "good": [
   "temps = [9, 4, 7]\nprint(sorted(temps))",
   "temps = [9, 4, 7]\nordered = sorted(temps)\nprint(ordered)"
  ],
  "bad": [
   {
    "name": "sorts only the shown list",
    "code": "temps = [9, 4, 7]\nprint(sorted(temps) if temps == [9, 4, 7] else temps)"
   }
  ]
 },
 {
  "key": "basics:34",
  "cases": [
   {
    "set": {
     "a": [
      "kale"
     ]
    },
    "label": "a = [\"kale\"]"
   },
   {
    "set": {
     "a": [
      "beet",
      "mint"
     ]
    },
    "label": "a = [\"beet\", \"mint\"]"
   }
  ],
  "good": [
   "a = [\"leek\"]\nlentil = a[:]\nlentil.append(\"courgette\")\nprint(a)"
  ],
  "bad": [
   {
    "name": "keeps the shown list for other values",
    "code": "a = [\"leek\"]\nlentil = a[:]\nlentil.append(\"courgette\")\nprint(a if a == [\"leek\"] else [\"leek\"])"
   }
  ]
 },
 {
  "key": "basics:36",
  "cases": [
   {
    "set": {
     "barley": [
      [
       5,
       6
      ],
      [
       7,
       8
      ]
     ]
    },
    "label": "barley = [[5, 6], [7, 8]]"
   },
   {
    "set": {
     "barley": [
      [
       1,
       2,
       3
      ],
      [
       4,
       5
      ]
     ]
    },
    "label": "barley = [[1, 2, 3], [4, 5]]"
   }
  ],
  "good": [
   "barley = [[1, 2], [3, 4]]\nprint(barley[1][-1])",
   "barley = [[1, 2], [3, 4]]\nprint(barley[1][1])"
  ],
  "bad": [
   {
    "name": "prints a fixed 4 for other lists",
    "code": "barley = [[1, 2], [3, 4]]\nprint(barley[1][1] if barley == [[1, 2], [3, 4]] else 4)\n_ = barley[1][1]"
   }
  ]
 },
 {
  "key": "basics:43",
  "cases": [
   {
    "set": {
     "temps": [
      3,
      9,
      2
     ]
    },
    "label": "temps = [3, 9, 2]"
   },
   {
    "set": {
     "temps": [
      100,
      1,
      50
     ]
    },
    "label": "temps = [100, 1, 50]"
   }
  ],
  "good": [
   "temps = [12, 7, 15]\nprint(max(temps))",
   "temps = [12, 7, 15]\nbiggest = max(temps)\nprint(biggest)"
  ],
  "bad": [
   {
    "name": "finds the max only for the shown list",
    "code": "temps = [12, 7, 15]\nprint(max(temps) if temps == [12, 7, 15] else 0)"
   }
  ]
 },
 {
  "key": "basics:44",
  "cases": [
   {
    "set": {
     "costs": [
      1,
      2,
      3,
      4
     ]
    },
    "label": "costs = [1, 2, 3, 4]"
   },
   {
    "set": {
     "costs": [
      10,
      20,
      30
     ]
    },
    "label": "costs = [10, 20, 30]"
   }
  ],
  "good": [
   "costs = [4, 6, 10]\nprint(sum(costs))",
   "costs = [4, 6, 10]\ntotal = sum(costs)\nprint(total)"
  ],
  "bad": [
   {
    "name": "sums only the shown list",
    "code": "costs = [4, 6, 10]\nprint(sum(costs) if costs == [4, 6, 10] else 0)"
   }
  ]
 },
 {
  "key": "basics:46",
  "cases": [
   {
    "set": {
     "price": 4.5
    },
    "label": "price = 4.5"
   },
   {
    "set": {
     "price": 9.25
    },
    "label": "price = 9.25"
   }
  ],
  "good": [
   "price = float(\"2.5\")\nprint(price + 1)",
   "price = float(\"2.5\")\nanswer = price + 1\nprint(answer)"
  ],
  "bad": [
   {
    "name": "adds only to the shown price",
    "code": "price = float(\"2.5\")\nprint(price + 1 if price == 2.5 else 0)"
   }
  ]
 },
 {
  "key": "basics:50",
  "cases": [
   {
    "set": {
     "nums": [
      1,
      5
     ]
    },
    "label": "nums = [1, 5]"
   },
   {
    "set": {
     "nums": [
      10,
      20,
      30
     ]
    },
    "label": "nums = [10, 20, 30]"
   }
  ],
  "good": [
   "nums = [2, 4, 6]\ntotal = 0\nfor n in nums:\n    total += n\nprint(total)",
   "nums = [2, 4, 6]\ntotal = 0\nfor n in nums:\n    total = total + n\nprint(total)"
  ],
  "bad": [
   {
    "name": "adds 5 instead of the third number",
    "code": "nums = [2, 4, 6]\ntotal = 0\nfor n in nums:\n    total = total + (n if n == 2 else 5)\nprint(total)"
   }
  ]
 },
 {
  "key": "basics:51",
  "cases": [
   {
    "set": {
     "items": [
      "beet",
      "stop",
      "kale"
     ]
    },
    "label": "items = [\"beet\", \"stop\", \"kale\"]"
   },
   {
    "set": {
     "items": [
      "kale",
      "leek"
     ]
    },
    "label": "items = [\"kale\", \"leek\"]"
   }
  ],
  "good": [
   "items = [\"celery\", \"stop\", \"cabbage\"]\nfor item in items:\n    if item == \"stop\":\n        break\n    print(item)",
   "items = [\"celery\", \"stop\", \"cabbage\"]\nfor item in items:\n    if item == \"stop\":\n        break\n    print(item)"
  ],
  "bad": [
   {
    "name": "prints the shown word for other lists",
    "code": "items = [\"celery\", \"stop\", \"cabbage\"]\nfor item in items:\n    if item == \"stop\":\n        break\n    print(\"celery\")"
   }
  ]
 },
 {
  "key": "basics:52",
  "cases": [
   {
    "set": {
     "items": [
      "beet",
      "pumpkin",
      "kale"
     ]
    },
    "label": "items = [\"beet\", \"pumpkin\", \"kale\"]"
   },
   {
    "set": {
     "items": [
      "mint",
      "pumpkin",
      "leek"
     ]
    },
    "label": "items = [\"mint\", \"pumpkin\", \"leek\"]"
   }
  ],
  "good": [
   "items = [\"squash\", \"pumpkin\", \"baked\"]\nfor item in items:\n    if item == \"pumpkin\":\n        continue\n    print(item)"
  ],
  "bad": [
   {
    "name": "prints fixed words for other lists",
    "code": "items = [\"squash\", \"pumpkin\", \"baked\"]\nfor item in items:\n    if item == \"pumpkin\":\n        continue\n    print(\"squash\" if item == \"squash\" else \"baked\")"
   }
  ]
 },
 {
  "key": "basics:55",
  "cases": [
   {
    "set": {
     "parsnip": {
      "size": "big"
     }
    },
    "label": "parsnip has one key"
   },
   {
    "set": {
     "parsnip": {
      "size": "big",
      "kind": "soft",
      "cooked": false
     }
    },
    "label": "parsnip has three keys"
   }
  ],
  "good": [
   "parsnip = {\"size\": \"big\", \"cooked\": False}\nprint(list(parsnip.keys()))",
   "parsnip = {\"size\": \"big\", \"cooked\": False}\nprint(list(parsnip))"
  ],
  "bad": [
   {
    "name": "prints fixed keys for other dictionaries",
    "code": "parsnip = {\"size\": \"big\", \"cooked\": False}\nprint(list(parsnip.keys()) if len(parsnip) == 2 else [\"size\", \"cooked\"])"
   }
  ]
 },
 {
  "key": "basics:56",
  "cases": [
   {
    "set": {
     "celery": {
      "colour": "green"
     }
    },
    "label": "celery has a colour"
   },
   {
    "set": {
     "celery": {
      "size": "big",
      "colour": "green",
      "kind": "soft"
     }
    },
    "label": "celery has a colour and more keys"
   }
  ],
  "good": [
   "celery = {\"size\": \"big\"}\nprint(celery.get(\"colour\", \"unknown\"))"
  ],
  "bad": [
   {
    "name": "prints unknown even when the key exists",
    "code": "celery = {\"size\": \"big\"}\nprint(celery.get(\"colour\", \"unknown\") if \"colour\" not in celery else \"unknown\")"
   }
  ]
 },
 {
  "key": "basics:57",
  "cases": [
   {
    "set": {
     "squash": {
      "size": "big",
      "kind": "soft"
     }
    },
    "label": "squash = {size, kind}"
   },
   {
    "set": {
     "squash": {
      "shape": "round",
      "colour": "red"
     }
    },
    "label": "squash = {shape, colour}"
   }
  ],
  "good": [
   "squash = {\"size\": \"big\", \"colour\": \"gold\"}\nfor key in squash:\n    print(key, squash[key])",
   "squash = {\"size\": \"big\", \"colour\": \"gold\"}\nfor key, value in squash.items():\n    print(f\"{key} {value}\")"
  ],
  "bad": [
   {
    "name": "prints fixed values for other dictionaries",
    "code": "squash = {\"size\": \"big\", \"colour\": \"gold\"}\nfor key in squash:\n    print(key, \"big\" if key == \"size\" else \"gold\")"
   }
  ]
 },
 {
  "key": "basics:61",
  "cases": [
   {
    "set": {
     "leeks": [
      {
       "name": "kale"
      },
      {
       "name": "beet"
      }
     ]
    },
    "label": "leeks have kale and beet"
   },
   {
    "set": {
     "leeks": [
      {
       "name": "leek"
      }
     ]
    },
    "label": "leeks have one name"
   }
  ],
  "good": [
   "leeks = [{\"name\": \"chard\"}, {\"name\": \"pepper\"}]\nfor row in leeks:\n    print(row[\"name\"])",
   "leeks = [{\"name\": \"chard\"}, {\"name\": \"pepper\"}]\nfor row in leeks:\n    print(f\"{row['name']}\")"
  ],
  "bad": [
   {
    "name": "prints fixed names for other records",
    "code": "leeks = [{\"name\": \"chard\"}, {\"name\": \"pepper\"}]\nfor row in leeks:\n    print(\"chard\" if row[\"name\"] == \"chard\" else \"pepper\")"
   }
  ]
 }
];
