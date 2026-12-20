// Build 204 (B-050): branching specs for errors.
export const SPECS = [
  {
    key: "errors:6",
    cases: [
      { set: { slip: 5 }, label: "slip = 5 does not print" },
      { set: { slip: 3 }, label: "slip = 3 is not less than 3" },
      { set: { slip: 1 }, label: "slip = 1 prints small" }
    ],
    good: ['slip = 2\nif slip < 3:\n    print("small")'],
    bad: [
      {
        name: "prints twice when slip is 1",
        code: 'slip = 2\nif slip < 3:\n    print("small")\nif slip == 1:\n    print("small")'
      }
    ]
  },
  {
    key: "errors:13",
    cases: [
      { set: { frame: " 4 " }, label: 'frame = " 4 " gives 5' },
      { set: { frame: "17" }, label: 'frame = "17" gives 18' }
    ],
    good: ['frame = " 9 "\nprint(int(frame.strip()) + 1)'],
    bad: [
      {
        name: "only knows the shown text",
        code: 'frame = " 9 "\nprint(int(frame.strip()) + 1 if frame.strip() == "9" else 10)'
      }
    ]
  },
  {
    key: "errors:19",
    cases: [
      { set: { guard: { name: "tomato", size: "huge" } }, label: 'guard with a "size" key' },
      { set: { guard: { name: "tomato", size: 7 } }, label: 'guard with size 7' }
    ],
    good: [
      'guard = {"name": "tomato"}\nif "size" in guard:\n    print(guard["size"])\nelse:\n    print("no size")'
    ],
    bad: [
      {
        name: "prints a fixed value when size exists",
        code: 'guard = {"name": "tomato"}\nif "size" in guard:\n    print("huge")\nelse:\n    print("no size")'
      }
    ]
  },
  {
    key: "errors:23",
    cases: [
      { set: { people: 4 }, label: "people = 4 pays 6.0 each" },
      { set: { people: 6 }, label: "people = 6 pays 4.0 each" }
    ],
    good: [
      'check = 24\npeople = 0\nif people > 0:\n    print(check / people)\nelse:\n    print("nobody to pay")',
      'check = 24\npeople = 0\nif people != 0:\n    print(check / people)\nelse:\n    print("nobody to pay")'
    ],
    bad: [
      {
        name: "only divides when people is not 4",
        code: 'check = 24\npeople = 0\nif people > 0 and people != 4:\n    print(check / people)\nelse:\n    print("nobody to pay")'
      }
    ]
  },
  {
    key: "errors:24",
    cases: [
      { set: { trap: [4, 8] }, label: "trap = [4, 8] averages 6.0" },
      { set: { trap: [2, 4, 6], catch: 24 }, label: "trap = [2, 4, 6] and catch = 24 averages 8.0" }
    ],
    good: ['trap = []\ncatch = 12\nif trap:\n    print(catch / len(trap))\nelse:\n    print("no rows")'],
    bad: [
      {
        name: "also prints no rows when there are two items",
        code: 'trap = []\ncatch = 12\nif trap:\n    print(catch / len(trap))\nelse:\n    print("no rows")\nif len(trap) == 2:\n    print("no rows")'
      }
    ]
  },
  {
    key: "errors:36",
    cases: [
      { set: { knot: 3 }, label: "knot = 3 raises nothing and prints nothing" },
      { set: { knot: -1 }, label: "knot = -1 still prints the message" }
    ],
    good: [
      'knot = -5\ntry:\n    if knot < 0:\n        raise ValueError("size must be at least zero")\nexcept ValueError as err:\n    print(err)'
    ],
    bad: [
      {
        name: "only raises for -5",
        code: 'knot = -5\ntry:\n    if knot == -5:\n        raise ValueError("size must be at least zero")\nexcept ValueError as err:\n    print(err)'
      }
    ]
  },
  {
    key: "errors:38",
    cases: [
      { set: { tangle: 9 }, label: "tangle = 9 passes the assert" },
      { set: { tangle: 3 }, label: "tangle = 3 passes a positive check" }
    ],
    good: ['tangle = 5\nassert tangle > 0, "size must be positive"\nprint("checked")'],
    bad: [
      {
        name: "asserts a stricter bound than asked",
        code: 'tangle = 5\nassert tangle > 0, "size must be positive"\nassert tangle > 4, "size must be positive"\nprint("checked")'
      }
    ]
  },
  {
    key: "errors:1",
    cases: [
      { set: { fault: "KeyError: 'leek'" }, label: 'fault = "KeyError: ..."' },
      { set: { fault: "TypeError: bad types" }, label: 'fault = "TypeError: ..."' }
    ],
    good: [
      'fault = "IndexError: list index out of range"\nprint(fault.split(":")[0].lower())'
    ],
    bad: [
      {
        name: "prints the shown error name",
        code: 'fault = "IndexError: list index out of range"\n_ = fault.split(":")[0]\nprint("indexerror")'
      }
    ]
  },
  {
    key: "errors:2",
    cases: [
      { set: { frames: [["a.py", 3], ["b.py", 8]] }, label: "last frame is b.py line 8" }
    ],
    good: [
      'frames = [["main.py", 12], ["main.py", 5]]\nfile, line = frames[-1]\nprint(f"line {line}")'
    ],
    bad: [
      {
        name: "prints the shown line number",
        code: 'frames = [["main.py", 12], ["main.py", 5]]\nfile, line = frames[-1]\nprint("line 5")'
      }
    ]
  },
  {
    key: "errors:9",
    cases: [
      { set: { crash: 3 }, label: "crash = 3" },
      { set: { crash: -2 }, label: "crash = -2" }
    ],
    good: ['crash = 8\nprint(crash)'],
    bad: [
      {
        name: "prints the text 8 instead of the value",
        code: 'crash = 8\nprint(crash) if crash == 8 else print("8")'
      }
    ]
  },
  {
    key: "errors:11",
    cases: [
      { set: { typo: "4" }, label: 'typo = "4" gives 6' },
      { set: { typo: "-1" }, label: 'typo = "-1" gives 1' }
    ],
    good: ['typo = "7"\nprint(int(typo) + 2)'],
    bad: [
      {
        name: "prints the shown answer",
        code: 'typo = "7"\n_ = int(typo)\nprint("9")'
      }
    ]
  },
  {
    key: "errors:12",
    cases: [
      { call: "print(double(7))", label: "double(7) is 14" },
      { call: "print(double(0))", label: "double(0) is 0" }
    ],
    good: ['def double(trace):\n    return trace * 2\nprint(double(5))'],
    bad: [
      {
        name: "only doubles 5",
        code: 'def double(trace):\n    return 10 if trace == 5 else 5\nprint(double(5))'
      }
    ]
  },
  {
    key: "errors:14",
    cases: [
      { set: { line: "leek,3" }, label: 'line = "leek,3"' }
    ],
    good: [
      'line = "cabbage,8"\nclue, cause = line.split(",")\nprint(clue, cause)'
    ],
    bad: [
      {
        name: "prints the shown pieces",
        code: 'line = "cabbage,8"\nclue, cause = line.split(",")\nprint("cabbage 8")'
      }
    ]
  },
  {
    key: "errors:16",
    cases: [
      { set: { turnips: ["leek", "kale"] }, label: "turnips = [leek, kale]" }
    ],
    good: [
      'turnips = ["squash", "pumpkin", "bake", "heat"]\nprint(turnips[len(turnips) - 1])'
    ],
    bad: [
      {
        name: "prints heat whatever the list holds",
        code: 'turnips = ["squash", "pumpkin", "bake", "heat"]\n_ = turnips[len(turnips) - 1]\nprint("heat")'
      }
    ]
  },
  {
    key: "errors:18",
    cases: [
      { set: { patch: { name: "leek", size: 5 } }, label: "size key exists" },
      { set: { patch: { name: "leek" } }, label: "size key missing" }
    ],
    good: ['patch = {"name": "pepper"}\nprint(patch.get("size", 9))'],
    bad: [
      {
        name: "prints the default 9 always",
        code: 'patch = {"name": "pepper"}\n_ = patch.get("size", 9)\nprint(9)'
      }
    ]
  },
  {
    key: "errors:21",
    cases: [
      { set: { beets: ["leek"] }, label: 'beets starts as ["leek"]' }
    ],
    good: [
      'beets = ["bake"]\nbeets.append("chard")\nprint(beets)'
    ],
    bad: [
      {
        name: "prints the shown list",
        code: 'beets = ["bake"]\nbeets.append("chard")\nprint(["bake", "chard"])'
      }
    ]
  },
  {
    key: "errors:22",
    cases: [
      { call: "print(add(10, 20))", label: "add(10, 20) is 30" }
    ],
    good: ['def add(a, b):\n    return a + b\nprint(add(4, 5))'],
    bad: [
      {
        name: "only adds 4 and 5",
        code: 'def add(a, b):\n    return a + b if (a, b) == (4, 5) else 0\nprint(add(4, 5))'
      }
    ]
  },
  {
    key: "errors:28",
    cases: [
      { set: { halt: "5" }, label: 'halt = "5" converts to 5' },
      { set: { halt: "leek" }, label: 'halt = "leek" gives -1' }
    ],
    good: [
      'halt = "seven"\ntry:\n    snag = int(halt)\nexcept ValueError:\n    snag = -1\nprint(snag)'
    ],
    bad: [
      {
        name: "keeps the fallback value for every input",
        code: 'halt = "seven"\nsnag = -1\ntry:\n    int(halt)\nexcept ValueError:\n    snag = -1\nprint(snag)'
      }
    ]
  },
  {
    key: "errors:29",
    cases: [
      { set: { fix: "oops" }, label: 'fix = "oops" gives 0' },
      { set: { fix: "4" }, label: 'fix = "4" gives 4' }
    ],
    good: [
      'fix = "8"\ntry:\n    hitch = int(fix)\nexcept ValueError:\n    hitch = 0\nprint(hitch)'
    ],
    bad: [
      {
        name: "sets hitch to 8 when no error is raised",
        code: 'fix = "8"\ntry:\n    int(fix)\n    hitch = 8\nexcept ValueError:\n    hitch = 0\nprint(hitch)'
      }
    ]
  },
  {
    key: "errors:31",
    cases: [
      { expect: "missing text", label: "None reaches TypeError" },
      { set: { hiccup: "leek" }, lacks: "missing text", label: 'hiccup = "leek" reaches ValueError' }
    ],
    good: [
      'hiccup = None\ntry:\n    int(hiccup)\nexcept ValueError:\n    print("bad number")\nexcept TypeError:\n    print("missing text")'
    ],
    bad: [
      {
        name: "prints the TypeError message for both errors",
        code: 'hiccup = None\ntry:\n    int(hiccup)\nexcept ValueError:\n    print("missing text")\nexcept TypeError:\n    print("missing text")'
      }
    ]
  },
  {
    key: "errors:33",
    cases: [
      { set: { wobble: "12" }, label: 'wobble = "12" prints a number: 12' },
      { set: { wobble: "oops" }, label: 'wobble = "oops" prints nothing' }
    ],
    good: [
      'wobble = "7"\ntry:\n    crack = int(wobble)\nexcept ValueError:\n    crack = 0\nelse:\n    print(f"a number: {crack}")'
    ],
    bad: [
      {
        name: "prints the shown number inside else",
        code: 'wobble = "7"\ntry:\n    crack = int(wobble)\nexcept ValueError:\n    crack = 0\nelse:\n    print("a number: 7")'
      }
    ]
  },
{
 "key": "errors:7",
 "cases": [
  {
   "set": {
    "nums": [
     1,
     3,
     5
    ]
   },
   "label": "nums = [1, 3, 5]"
  },
  {
   "set": {
    "nums": [
     10,
     20
    ]
   },
   "label": "nums = [10, 20]"
  }
 ],
 "good": [
  "nums = [2, 4, 6]\ntotal = 0\nfor size in nums:\n    total = total + size\nprint(total)",
  "nums = [2, 4, 6]\ntotal = 0\nfor size in nums:\n    total += size\nprint(total)"
 ],
 "bad": [
  {
   "name": "adds 5 instead of the third number",
   "code": "nums = [2, 4, 6]\ntotal = 0\nfor n in nums:\n    total = total + (n if n == 2 else 5)\nprint(total)"
  }
 ]
},
{
 "key": "errors:17",
 "cases": [
  {
   "set": {
    "leeks": [
     "kale",
     "beet",
     "mint"
    ]
   },
   "label": "leeks = [kale, beet, mint]"
  },
  {
   "set": {
    "leeks": [
     "kale",
     "leek"
    ]
   },
   "label": "leeks = [kale, leek]"
  }
 ],
 "good": [
  "leeks = [\"fennel\", \"shallot\"]\nprint(leeks[1:])\nprint(len(leeks[5:]))",
  "leeks = [\"fennel\", \"shallot\"]\npart = leeks[1:]\nprint(part)\nprint(len(leeks[5:]))"
 ],
 "bad": [
  {
   "name": "returns slices only for the shown list",
   "code": "leeks = [\"fennel\", \"shallot\"]\nprint(leeks[1:] if leeks == [\"fennel\", \"shallot\"] else [])\nprint(len(leeks[5:]) if leeks == [\"fennel\", \"shallot\"] else 0)"
  }
 ]
},
{
 "key": "errors:27",
 "cases": [
  {
   "set": {
    "record": {
     "name": "leek"
    }
   },
   "label": "record = {name: leek}"
  },
  {
   "set": {
    "record": {
     "name": "courgette",
     "size": 4
    }
   },
   "label": "record = {name, size}"
  }
 ],
 "good": [
  "record = {\"name\": \"courgette\"}\nimport json\nprint(json.dumps(record))",
  "record = {\"name\": \"courgette\"}\nimport json\ntext = json.dumps(record)\nprint(text)"
 ],
 "bad": [
  {
   "name": "prints the shown JSON for other dictionaries",
   "code": "record = {\"name\": \"courgette\"}\nimport json\nprint(json.dumps(record) if record == {\"name\": \"courgette\"} else '{\"name\": \"courgette\"}')"
  }
 ]
},
{
 "key": "errors:32",
 "cases": [
  {
   "set": {
    "stumble": "4"
   },
   "label": "stumble = \"4\""
  },
  {
   "set": {
    "stumble": "oops"
   },
   "label": "stumble = \"oops\""
  },
  {
   "set": {
    "stumble": 7
   },
   "label": "stumble = 7"
  }
 ],
 "good": [
  "stumble = None\ntry:\n    tumble = int(stumble)\nexcept (ValueError, TypeError):\n    tumble = 9\nprint(tumble)",
  "stumble = None\ntumble = 0\ntry:\n    tumble = int(stumble)\nexcept (ValueError, TypeError):\n    tumble = 9\nprint(tumble)"
 ],
 "bad": [
  {
   "name": "keeps 9 even when conversion works",
   "code": "stumble = None\ntumble = 9\ntry:\n    int(stumble)\nexcept (ValueError, TypeError):\n    tumble = 9\nprint(tumble)"
  }
 ]
}
];
