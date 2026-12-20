// Simulating to Understand Data: seeded chance with random.Random(seed),
// coin flips, dice counts, bar charts, shuffles, floats in bins, a
// one-server queue, bootstrap means and ranges, label shuffles,
// and a 30-week bootstrap project with a range-marked chart and one

export const SIMULATE_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "flip your own coin twice",
    "ref": {
      "title": "seeded choice",
      "text": "Random(3) makes a generator with a fixed starting point called a seed. Its choice call picks one item from a list.",
      "code": "import random\nrng = random.Random(3)\nflip = rng.choice([\"H\", \"T\"])\nagain = random.Random(3).choice([\"H\", \"T\"])\nprint(\"flip:\", flip)\nprint(\"same seed again:\", again)\nprint(\"same:\", flip == again)",
      "line": "Random(3) makes a generator with a fixed starting point called a seed"
    },
    "lesson": {
      "lead": "Flip a coin with random.Random(3).choice([\"H\", \"T\"]) and repeat with the same seed.",
      "steps": [
        "Make rng = random.Random(3).",
        "Call rng.choice([\"H\", \"T\"]) and do the same with a new Random(3).",
        "Print the flip, the second flip and whether they match."
      ],
      "code": "import random\nrng = random.Random(3)\nflip = rng.choice([\"H\", \"T\"])\nagain = random.Random(3).choice([\"H\", \"T\"])\nprint(\"flip:\", flip)\nprint(\"same seed again:\", again)\nprint(\"same:\", flip == again)",
      "tip": "The seed sets the whole stream of choices. With seed 3 the first coin flip is H on this run and on every other run. Change the seed and the stream changes.",
      "output": "flip: H\nsame seed again: H\nsame: True"
    },
    "task": "Import {{v:random}} and pick your own seed with {{fn:random.Random}}. Flip a coin from [{{s:\"H\"}}, {{s:\"T\"}}] twice, each time with a new generator at the same seed. Print the two results and whether they match.",
    "expected": "",
    "hint": "Make rng = random.Random(seed), call rng.choice([\"H\", \"T\"]), and repeat with a second generator at the same seed.",
    "intro": "A seed makes a random pick repeat. Try it with your own seed.",
    "open": true
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "one seed, many draws",
    "ref": {
      "title": "same seed repeats",
      "text": "A generator keeps its state between calls. Two generators with the same seed give the same sequence of draws.",
      "code": "import random\nrng = random.Random(4)\nfirst = [rng.choice([\"H\", \"T\"]) for _ in range(5)]\nhands = random.Random(4)\nreplay = [hands.choice([\"H\", \"T\"]) for _ in range(5)]\nother = random.Random(5)\ndifferent = [other.choice([\"H\", \"T\"]) for _ in range(5)]\nprint(\"sequence:\", first)\nprint(\"replay:\", replay)\nprint(\"repeats:\", first == replay)\nprint(\"seed 5 differs:\", first != different)",
      "line": "A generator keeps its state between calls"
    },
    "lesson": {
      "lead": "Draw five flips from two generators with the same seed and compare them with another seed.",
      "steps": [
        "Make rng with seed 4 and draw five flips into first.",
        "Make a new Random(4) and draw five into replay. Make Random(5) for different.",
        "Print the sequences, whether they repeat and whether seed 5 differs."
      ],
      "code": "import random\nrng = random.Random(4)\nfirst = [rng.choice([\"H\", \"T\"]) for _ in range(5)]\ndecks = random.Random(4)\nreplay = [decks.choice([\"H\", \"T\"]) for _ in range(5)]\nother = random.Random(5)\ndifferent = [other.choice([\"H\", \"T\"]) for _ in range(5)]\nprint(\"sequence:\", first)\nprint(\"replay:\", replay)\nprint(\"repeats:\", first == replay)\nprint(\"seed 5 differs:\", first != different)",
      "tip": "The first generator and the replay generator both start at seed 4, so all five flips match. Seed 5 follows a different path. Same seed, same sequence; new seed, new sequence.",
      "output": "sequence: ['H', 'T', 'H', 'T', 'T']\nreplay: ['H', 'T', 'H', 'T', 'T']\nrepeats: True\nseed 5 differs: True"
    },
    "task": "Set {{v:seed}} to {{n:7}} and {{v:other_seed}} to {{n:8}}. Use {{v:seed}} for {{v:dice}} and {{v:replay}}, and {{v:other_seed}} for {{v:different}}. Draw five flips for each with {{fn:choice}} on {{s:\"H\"}} and {{s:\"T\"}}. Print {{s:\"sequence:\"}}, {{s:\"replay:\"}}, {{s:\"repeats:\"}} for whether {{v:dice}} equals {{v:replay}}, and {{s:\"seed 8 differs:\"}} for whether {{v:dice}} differs from {{v:different}}.\nPrint these lines: {{out:sequence: ['t', 'h', 't', 'h', 'h']\nreplay: ['t', 'h', 't', 'h', 'h']\nrepeats: true\nseed 8 differs: true}}",
    "expected": "sequence: ['t', 'h', 't', 'h', 'h']\nreplay: ['t', 'h', 't', 'h', 'h']\nrepeats: true\nseed 8 differs: true",
    "hint": "Make three separate generators: two with seed 7 and one with seed 8. Draw five choices from each.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*seed\s*=\s*7)(?=[^]*other_seed\s*=\s*8)(?=[^]*random\.Random\()(?=[^]*for _ in range\(5\))(?=[^]*repeats:)(?=[^]*differs:)/,
      "message": "Draw five flips from two generators with the same seed and compare them with another seed.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "ten flips and the share",
    "ref": {
      "title": "count the heads",
      "text": "Ten flips give a short list of H and T. count(\"H\") and divide by the number of flips.",
      "code": "import random\nrng = random.Random(3)\nflips = [rng.choice([\"H\", \"T\"]) for _ in range(10)]\nheads = flips.count(\"H\")\nshare = heads / len(flips)\nprint(\"flips:\", flips)\nprint(\"heads:\", heads)\nprint(\"share of heads:\", round(share, 2))",
      "line": "Ten flips give a short list of H and T"
    },
    "lesson": {
      "lead": "Draw ten seeded flips, count the heads and print their share.",
      "steps": [
        "Make rng = random.Random(3).",
        "Build flips with a list comprehension of ten choices.",
        "Count heads with flips.count(\"H\") and print the flips, count and share."
      ],
      "code": "import random\nrng = random.Random(3)\nflips = [rng.choice([\"H\", \"T\"]) for _ in range(10)]\nheads = flips.count(\"H\")\nshare = heads / len(flips)\nprint(\"flips:\", flips)\nprint(\"heads:\", heads)\nprint(\"share of heads:\", round(share, 2))",
      "tip": "Seed 3 gives 6 heads in 10 flips, so the share is 0.6. Ten flips is small, so a share of 0.6 is still a normal result for a fair coin. Try a larger count next.",
      "output": "flips: ['H', 'H', 'T', 'T', 'H', 'H', 'T', 'T', 'H', 'H']\nheads: 6\nshare of heads: 0.6"
    },
    "task": "Set {{v:seed}} to {{n:2}} and use {{v:seed}} to draw ten flips into {{v:flips}}. Count {{v:heads}} with {{fn:flips.count}} on {{s:\"H\"}}. Print {{s:\"flips:\"}}, {{s:\"heads:\"}} and {{s:\"share of heads:\"}} rounded to two decimals.\nPrint these lines: {{out:flips: ['h', 'h', 'h', 't', 'h', 't', 't', 'h', 'h', 'h']\nheads: 7\nshare of heads: 0.7}}",
    "expected": "flips: ['h', 'h', 'h', 't', 'h', 't', 't', 'h', 'h', 'h']\nheads: 7\nshare of heads: 0.7",
    "hint": "Set rng = random.Random(2). Draw ten choices into flips, then use flips.count on the H string and divide by len(flips).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*seed\s*=\s*2)(?=[^]*random\.Random\()(?=[^]*flips\.count\("H"\))(?=[^]*heads:)(?=[^]*share of heads:)/,
      "message": "Draw ten flips and count the heads with flips.count.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "one thousand flips",
    "ref": {
      "title": "share over many flips",
      "text": "Loop 1000 seeded flips, count the heads and print the share.",
      "code": "import random\nrng = random.Random(3)\nheads = 0\nfor _ in range(1000):\n    if rng.choice([\"H\", \"T\"]) == \"H\":\n        heads += 1\nprint(\"flips:\", 1000)\nprint(\"heads:\", heads)\nprint(\"share of heads:\", round(heads / 1000, 3))",
      "line": "Loop 1000 seeded flips, count the heads and print the share"
    },
    "lesson": {
      "lead": "Loop 1000 seeded flips, count the heads and print the share.",
      "steps": [
        "Make rng = random.Random(3) and set heads = 0.",
        "Loop 1000 times and add one when choice gives H.",
        "Print the flip count, the head count and the share rounded to three decimals."
      ],
      "code": "import random\nrng = random.Random(3)\nheads = 0\nfor _ in range(1000):\n    if rng.choice([\"H\", \"T\"]) == \"H\":\n        heads += 1\nprint(\"flips:\", 1000)\nprint(\"heads:\", heads)\nprint(\"share of heads:\", round(heads / 1000, 3))",
      "tip": "Seed 3 gives 498 heads in 1000 flips. The share is 0.498, very close to 0.5. The loop is faster and uses less memory than storing 1000 strings.",
      "output": "flips: 1000\nheads: 498\nshare of heads: 0.498"
    },
    "task": "Set {{v:seed}} to {{n:17}} and loop {{n:1000}} times to count {{v:heads}}. Print {{s:\"flips:\"}} with {{n:1000}}, {{s:\"heads:\"}}, and {{s:\"share of heads:\"}} rounded to three decimals.\nPrint these lines: {{out:flips: 1000\nheads: 488\nshare of heads: 0.488}}",
    "expected": "flips: 1000\nheads: 488\nshare of heads: 0.488",
    "hint": "Loop range(1000), add one to heads when the choice is H, then divide heads by 1000.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*seed\s*=\s*17)(?=[^]*random\.Random\()(?=[^]*for _ in range\(1000\))(?=[^]*heads \+= 1)(?=[^]*flips:)(?=[^]*share of heads:)/,
      "message": "Loop 1000 times, count heads and print the share.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "share moves toward 0.5",
    "ref": {
      "title": "law of large numbers",
      "text": "Print the share of heads at 10, 100, 1000 and 10000 flips from one seeded stream.",
      "code": "import random\nrng = random.Random(12)\nheads = 0\nmarks = [10, 100, 1000, 10000]\nfor i in range(1, 10001):\n    if rng.choice([\"H\", \"T\"]) == \"H\":\n        heads += 1\n    if i in marks:\n        print(i, \"flips share:\", round(heads / i, 3))",
      "line": "Print the share of heads at 10, 100, 1000 and 10000 flips from one seeded stream"
    },
    "lesson": {
      "lead": "Print the share of heads at 10, 100, 1000 and 10000 flips from one seeded stream.",
      "steps": [
        "Make rng = random.Random(12), heads = 0 and marks = [10, 100, 1000, 10000].",
        "Loop i from 1 to 10000 and count heads.",
        "When i is in marks, print i and heads / i rounded to three decimals."
      ],
      "code": "import random\nrng = random.Random(12)\nheads = 0\nmarks = [10, 100, 1000, 10000]\nfor i in range(1, 10001):\n    if rng.choice([\"H\", \"T\"]) == \"H\":\n        heads += 1\n    if i in marks:\n        print(i, \"flips share:\", round(heads / i, 3))",
      "tip": "At 10 flips the share is 0.2, far from 0.5. By 10000 flips it is 0.499. The share does not move in a straight line, but a larger count gives a steadier estimate.",
      "output": "10 flips share: 0.2\n100 flips share: 0.49\n1000 flips share: 0.489\n10000 flips share: 0.499"
    },
    "task": "Use seed {{n:5}} and count heads over {{n:10000}} flips. At {{v:marks}} = [{{n:10}}, {{n:100}}, {{n:1000}}, {{n:10000}}], print each mark with its share of heads rounded to three decimals. Print these lines:\n{{out:10 flips share: 0.5\\n100 flips share: 0.51\\n1000 flips share: 0.498\\n10000 flips share: 0.504}}",
    "expected": "10 flips share: 0.5\n100 flips share: 0.51\n1000 flips share: 0.498\n10000 flips share: 0.504",
    "hint": "Keep the demo loop with rng = random.Random(5). Print when i is in marks: print i, flips share, and round heads / i to three decimals.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*random\.Random\()(?=[^]*marks = \[10, 100, 1000, 10000\])(?=[^]*for i in range\(1, 10001\))(?=[^]*if i in marks:)(?=[^]*flips share:)/,
      "message": "Print the share of heads after 10, 100, 1000 and 10000 flips from one seeded stream.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "seeded coins and shares",
    "intro": "No new words. Pick your own seed, repeat a coin flip and watch the heads share move toward one half.",
    "task": "Import {{fn:random}}. Pick your own seed and two short outcomes for a coin; use the first one as heads, such as {{s:\"H\"}} and {{s:\"T\"}}. Make two separate generators at your seed and take one {{fn:choice}} from each; print {{s:\"same:\"}} from comparing the two picks. With a new generator at your seed, draw {{n:20}} flips and find the heads share. With another generator at your seed, loop {{n:2000}} flips and find the heads share. Print {{s:\"same:\"}}, {{s:\"20 share:\"}}, {{s:\"2000 share:\"}}, {{s:\"closer:\"}} for whether the second share is closer to {{n:0.5}}, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+random)(?=[\s\S]*random\.Random\s*\()(?=[\s\S]*\.choice\s*\()(?=[\s\S]*same:)(?=[\s\S]*20 share:)(?=[\s\S]*2000 share:)(?=[\s\S]*closer:)(?=[\s\S]*print\s*\()/,
      "message": "Use random.Random with your seed and choice for flips, then print same, 20 share, 2000 share, closer and the summary."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "roll one die",
    "ref": {
      "title": "randint rolls",
      "text": "randint(1, 6) returns a whole number from 1 to 6, including both ends. Use it for a die roll.",
      "code": "import random\nrng = random.Random(5)\nrolls = [rng.randint(1, 6) for _ in range(8)]\nprint(\"rolls:\", rolls)\nprint(\"min and max:\", min(rolls), max(rolls))",
      "line": "Randint(1, 6) returns a whole number from 1 to 6, including both ends"
    },
    "lesson": {
      "lead": "Roll a seeded die eight times with randint(1, 6).",
      "steps": [
        "Make rng = random.Random(5).",
        "Build rolls with eight calls to rng.randint(1, 6).",
        "Print the rolls and their min and max."
      ],
      "code": "import random\nrng = random.Random(5)\nrolls = [rng.randint(1, 6) for _ in range(8)]\nprint(\"rolls:\", rolls)\nprint(\"min and max:\", min(rolls), max(rolls))",
      "tip": "Seed 5 gives eight rolls between 3 and 6. Every roll is a whole number from 1 to 6. To count many rolls, store the counts in a dict next.",
      "output": "rolls: [5, 3, 6, 3, 6, 6, 6, 5]\nmin and max: 3 6"
    },
    "task": "Set {{v:seed}} to {{n:12}} and roll one die eight times with {{fn:rng.randint}} on {{n:1}} to {{n:6}}. Build {{v:rolls}}. Print {{s:\"rolls:\"}} and {{s:\"min and max:\"}} with {{fn:min}} and {{fn:max}} of {{v:rolls}}.\nPrint these lines: {{out:rolls: [4, 3, 6, 5, 6, 3, 2, 4]\nmin and max: 2 6}}",
    "expected": "rolls: [4, 3, 6, 5, 6, 3, 2, 4]\nmin and max: 2 6",
    "hint": "Use rng = random.Random(12) and [rng.randint(1, 6) for _ in range(8)].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*seed\s*=\s*12)(?=[^]*random\.Random\()(?=[^]*\.randint\(1, 6\))(?=[^]*rolls:)(?=[^]*min and max:)/,
      "message": "Roll one die with randint and print the rolls and their min and max.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "count rolls in a dict",
    "ref": {
      "title": "counts in a dict",
      "text": "A dict maps each face to how many times it appeared. Start every face at 0, then add one to counts[roll] for each roll.",
      "code": "import random\nrng = random.Random(5)\ncounts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}\nfor _ in range(600):\n    roll = rng.randint(1, 6)\n    counts[roll] += 1\nprint(\"counts:\", counts)\nprint(\"most common:\", max(counts, key=counts.get))\nprint(\"total:\", sum(counts.values()))",
      "line": "A dict maps each face to how many times it appeared"
    },
    "lesson": {
      "lead": "Count 600 seeded rolls in a dict and print the most common face and total.",
      "steps": [
        "Start counts with every face 1 to 6 at 0.",
        "Loop 600 times, roll rng.randint(1, 6) and add one to counts[roll].",
        "Print the dict, the face with the highest count and the total."
      ],
      "code": "import random\nrng = random.Random(5)\ncounts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}\nfor _ in range(600):\n    roll = rng.randint(1, 6)\n    counts[roll] += 1\nprint(\"counts:\", counts)\nprint(\"most common:\", max(counts, key=counts.get))\nprint(\"total:\", sum(counts.values()))",
      "tip": "All six faces land near 100 out of 600. Face 3 is highest at 118. A dict is a neat way to count repeats when there are only a few possible values.",
      "output": "counts: {1: 86, 2: 98, 3: 118, 4: 101, 5: 98, 6: 99}\nmost common: 3\ntotal: 600"
    },
    "task": "Set {{v:seed}} to {{n:21}} and {{v:rolls}} to {{n:800}}. Build {{v:coins}} as a dict with keys {{n:1}} to {{n:6}} starting at zero, and count each roll. Print {{s:\"counts:\"}}, {{s:\"most common:\"}} from {{v:coins}}, and {{s:\"total:\"}} from the values.\nPrint these lines: {{out:counts: {1: 120, 2: 152, 3: 116, 4: 138, 5: 131, 6: 143}\nmost common: 2\ntotal: 800}}",
    "expected": "counts: {1: 120, 2: 152, 3: 116, 4: 138, 5: 131, 6: 143}\nmost common: 2\ntotal: 800",
    "hint": "Use rng = random.Random(21). The dict starts with keys 1 to 6 at zero. Each roll adds one to coins[roll].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*seed\s*=\s*21)(?=[^]*rolls\s*=\s*800)(?=[^]*random\.Random\()(?=[^]*coins = \{1: 0)(?=[^]*coins\[roll\] \+= 1)(?=[^]*counts:)(?=[^]*most common:)(?=[^]*total:)/,
      "message": "Count 800 seeded rolls in a dict and print the most common face and total.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a bar chart of 600 rolls",
    "ref": {
      "title": "bar chart of counts",
      "text": "A bar chart shows the six counts side by side. Put the face on x and the count on y, and label both axes.",
      "code": "import io\nimport random\nimport matplotlib.pyplot as plt\nrng = random.Random(5)\ncounts = {face: 0 for face in range(1, 7)}\nfor _ in range(600):\n    counts[rng.randint(1, 6)] += 1\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(list(counts.keys()), list(counts.values()), color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.set_title(\"Counts of 600 seeded dice rolls\")\nax.set_xlabel(\"Die face\")\nax.set_ylabel(\"Count\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"bars:\", len(counts))\nprint(\"most common:\", max(counts, key=counts.get))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "line": "A bar chart shows the six counts side by side"
    },
    "lesson": {
      "lead": "Draw a labelled bar chart of 600 seeded dice rolls and save it to memory.",
      "steps": [
        "Import io, random and matplotlib.pyplot as plt.",
        "Count 600 rolls from random.Random(5) in a dict.",
        "Draw ax.bar with a title and axis labels, save to io.BytesIO(), close the figure and print the receipt."
      ],
      "code": "import io\nimport random\nimport matplotlib.pyplot as plt\nrng = random.Random(5)\ncounts = {face: 0 for face in range(1, 7)}\nfor _ in range(600):\n    counts[rng.randint(1, 6)] += 1\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(list(counts.keys()), list(counts.values()), color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.set_title(\"Counts of 600 seeded dice rolls\")\nax.set_xlabel(\"Die face\")\nax.set_ylabel(\"Count\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"bars:\", len(counts))\nprint(\"most common:\", max(counts, key=counts.get))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The bars sit near 100 each, with face 3 highest at 118. Saving to a buffer and closing the figure keeps the chart in memory without opening a window. Never use plt.show() in this app.",
      "output": "bars: 6\nmost common: 3\nsaved in memory: True"
    },
    "task": "Set {{v:seed}} to {{n:4}} and {{v:rolls}} to {{n:600}} and draw the same labelled bar chart as the demo. Save it to {{v:buf}} with {{fn:fig.savefig}}, then close the figure with {{fn:plt.close}}. Print {{s:\"bars:\"}}, {{s:\"most common:\"}} and {{s:\"saved in memory:\"}} for whether {{fn:len}} of the buffer bytes is above zero.\nPrint these lines: {{out:bars: 6\nmost common: 3\nsaved in memory: true}}",
    "expected": "bars: 6\nmost common: 3\nsaved in memory: true",
    "hint": "Change only the seed to 4. Keep ax.bar, set_xlabel, set_ylabel, fig.savefig with the png format, and plt.close.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import random)(?=[^]*seed\s*=\s*4)(?=[^]*rolls\s*=\s*600)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*plt\.subplots\()(?=[^]*ax\.bar\()(?=[^]*ax\.set_xlabel\()(?=[^]*ax\.set_ylabel\()(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*bars:)(?=[^]*most common:)(?=[^]*saved in memory:)/,
      "message": "Draw a labelled bar chart of 600 seeded rolls, save it to a buffer and close the figure.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "two dice: why 7 wins",
    "ref": {
      "title": "sums of two dice",
      "text": "Two dice have 36 equally likely pairs. Add the two faces and count how many pairs make each sum.",
      "code": "ways = {}\nfor a in range(1, 7):\n    for b in range(1, 7):\n        wagers = a + b\n        ways[wagers] = ways.get(wagers, 0) + 1\nprint(\"ways for 7:\", ways[7])\nprint(\"most common sum:\", max(ways, key=ways.get))\nprint(\"ways list:\", [ways[s] for s in range(2, 13)])",
      "line": "Two dice have 36 equally likely pairs"
    },
    "lesson": {
      "lead": "Count all 36 pairs of two dice and show why 7 is the most common sum.",
      "steps": [
        "Make ways = {}.",
        "Loop a and b from 1 to 6 and add one to ways[a + b].",
        "Print the ways for 7, the most common sum and the ways for sums 2 to 12."
      ],
      "code": "ways = {}\nfor a in range(1, 7):\n    for b in range(1, 7):\n        rolls = a + b\n        ways[rolls] = ways.get(rolls, 0) + 1\nprint(\"ways for 7:\", ways[7])\nprint(\"most common sum:\", max(ways, key=ways.get))\nprint(\"ways list:\", [ways[s] for s in range(2, 13)])",
      "tip": "The list goes up to 6 at sum 7 and back down to 1 at sum 12. Seven sits in the middle because it can be made in six ways. Seven wins because it has the most pairs, not because of luck.",
      "output": "ways for 7: 6\nmost common sum: 7\nways list: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]"
    },
    "task": "Set {{v:sides}} to {{n:6}}. Use the same double loop over {{n:1}} to {{v:sides}}. Print {{s:\"ways for 7:\"}}, {{s:\"ways for 5:\"}}, {{s:\"most common sum:\"}}, and {{s:\"ways list:\"}} with the counts for sums {{n:2}} through twice {{v:sides}}.\nPrint these lines: {{out:ways for 7: 6\nways for 5: 4\nmost common sum: 7\nways list: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]}}",
    "expected": "ways for 7: 6\nways for 5: 4\nmost common sum: 7\nways list: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]",
    "hint": "Count each pair with ways[a + b] = ways.get(a + b, 0) + 1 inside the nested loops.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*sides\s*=\s*6)(?=[^]*for a in range\(1, sides \+ 1\))(?=[^]*for b in range\(1, sides \+ 1\))(?=[^]*ways\.get\(total, 0\) \+ 1)(?=[^]*ways for 7:)(?=[^]*ways for 5:)(?=[^]*most common sum:)(?=[^]*ways list:)/,
      "message": "Count all 36 pairs of two dice and show the ways for 7 and 5.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "seeded shuffle repeats",
    "ref": {
      "title": "seeded shuffle",
      "text": "shuffle() reorders a list in place. Call it on a fresh copy of the list each time.",
      "code": "import random\ncards = [\"A\", \"B\", \"C\", \"D\", \"E\"]\nfirst = list(cards)\nrandom.Random(7).shuffle(first)\nsecond = list(cards)\nrandom.Random(7).shuffle(second)\nthird = list(cards)\nrandom.Random(8).shuffle(third)\nprint(\"first shuffle:\", first)\nprint(\"same seed repeats:\", first == second)\nprint(\"other seed differs:\", first != third)",
      "line": "Shuffle() reorders a list in place"
    },
    "lesson": {
      "lead": "Shuffle a hard-coded list twice with the same seed and once with another seed.",
      "steps": [
        "Make cards and copy it into first with list(cards).",
        "Shuffle first with Random(7), second with Random(7) and third with Random(8).",
        "Print the first order, whether the same seed repeats and whether the other seed differs."
      ],
      "code": "import random\ncards = [\"A\", \"B\", \"C\", \"D\", \"E\"]\nfirst = list(cards)\nrandom.Random(7).shuffle(first)\nsecond = list(cards)\nrandom.Random(7).shuffle(second)\nthird = list(cards)\nrandom.Random(8).shuffle(third)\nprint(\"first shuffle:\", first)\nprint(\"same seed repeats:\", first == second)\nprint(\"other seed differs:\", first != third)",
      "tip": "Seed 7 always gives E, A, D, B, C for these five cards. Seed 8 gives a different order. Always use list(cards) so each shuffle starts from the same original order.",
      "output": "first shuffle: ['E', 'A', 'D', 'B', 'C']\nsame seed repeats: True\nother seed differs: True"
    },
    "task": "Use {{v:cards}} = [{{s:\"crimson\"}}, {{s:\"indigo\"}}, {{s:\"green\"}}, {{s:\"gold\"}}, {{s:\"grey\"}}]. Shuffle fresh copies with {{fn:random.Random}} at seeds {{n:16}}, {{n:16}} and {{n:17}} into {{v:first}}, {{v:tokens}} and {{v:third}}. Print {{s:\"first shuffle:\"}}, {{s:\"same seed repeats:\"}} for whether the first two match, and {{s:\"other seed differs:\"}} for whether the first and third differ. Print these lines:\n{{out:first shuffle: ['crimson', 'grey', 'indigo', 'gold', 'green']\\nsame seed repeats: true\\nother seed differs: true}}",
    "expected": "first shuffle: ['crimson', 'grey', 'indigo', 'gold', 'green']\nsame seed repeats: true\nother seed differs: true",
    "hint": "Copy cards with list(cards) before each shuffle. Shuffle first and tokens with random.Random(16) and third with random.Random(17).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*random\.Random\()(?=[^]*\.shuffle\()(?=[^]*same seed repeats:)(?=[^]*other seed differs:)/,
      "message": "Shuffle a copy twice with the same seed and once with another seed.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "dice, counts and shuffle",
    "intro": "No new words. Pick your own seed, roll count and word list, then repeat a shuffle.",
    "task": "Import {{fn:random}}. Pick your own seed and your own number of rolls (at least {{n:100}}). Count your rolls of one die into a dict with keys {{n:1}} to {{n:6}}. Count all pairs of two dice in {{v:ways}} and print the number of ways for sum {{n:7}}. Pick your own list of at least four words for {{v:cards}} and shuffle two fresh copies with {{fn:random.Random}} at your own seed. Print {{s:\"counts:\"}}, {{s:\"most common roll:\"}}, {{s:\"ways for 7:\"}}, {{s:\"same shuffle:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+random)(?=[\s\S]*random\.Random\s*\()(?=[\s\S]*randint\s*\()(?=[\s\S]*\.shuffle\s*\()(?=[\s\S]*counts:)(?=[\s\S]*most common roll:)(?=[\s\S]*ways for 7:)(?=[\s\S]*same shuffle:)(?=[\s\S]*print\s*\()/,
      "message": "Use random.Random and randint for the rolls, shuffle two copies with the same seed, then print counts, most common roll, ways for 7, same shuffle and the summary."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "random() in 0 to 1",
    "ref": {
      "title": "float in 0 to 1",
      "text": "Draw six seeded floats with random() and check that they sit from 0 to 1.",
      "code": "import random\nrng = random.Random(11)\nvalues = [rng.random() for _ in range(6)]\nprint(\"values:\", [round(pots, 3) for pots in values])\nprint(\"min and max in range:\", min(values) >= 0.0 and max(values) < 1.0)\nprint(\"mean:\", round(sum(values) / len(values), 3))",
      "line": "Draw six seeded floats with random() and check that they sit from 0 to 1"
    },
    "lesson": {
      "lead": "Draw six seeded floats with random() and check that they sit from 0 to 1.",
      "steps": [
        "Make rng = random.Random(11).",
        "Draw six values with rng.random().",
        "Print the rounded values, whether all sit in 0 to 1 and their rounded mean."
      ],
      "code": "import random\nrng = random.Random(11)\nvalues = [rng.random() for _ in range(6)]\nprint(\"values:\", [round(prizes, 3) for prizes in values])\nprint(\"min and max in range:\", min(values) >= 0.0 and max(values) < 1.0)\nprint(\"mean:\", round(sum(values) / len(values), 3))",
      "tip": "All six floats lie between 0 and 1. The mean is 0.583, close to 0.5 for this small draw. A larger set of floats should average close to 0.5.",
      "output": "values: [0.452, 0.56, 0.924, 0.466, 0.508, 0.587]\nmin and max in range: True\nmean: 0.583"
    },
    "task": "Set {{v:seed}} to {{n:10}} and draw six floats with {{fn:rng.random}}. Print {{s:\"values:\"}} rounded to three decimals, {{s:\"min and max in range:\"}} for whether all values are at least {{n:0.0}} and below {{n:1.0}}, and {{s:\"mean:\"}} rounded to three decimals.\nPrint these lines: {{out:values: [0.571, 0.429, 0.578, 0.206, 0.813, 0.824]\nmin and max in range: true\nmean: 0.57}}",
    "expected": "values: [0.571, 0.429, 0.578, 0.206, 0.813, 0.824]\nmin and max in range: true\nmean: 0.57",
    "hint": "Make rng = random.Random(10) and draw six values with rng.random in a list comprehension. Round each to three decimals for printing.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*seed\s*=\s*10)(?=[^]*random\.Random\()(?=[^]*\.random\(\))(?=[^]*values:)(?=[^]*in range:)(?=[^]*mean:)/,
      "message": "Draw floats with random and check that they sit from 0 up to 1.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "bucket your own floats",
    "ref": {
      "title": "ten even bins",
      "text": "Bucket 1000 seeded floats into ten bins and check that each share is near 0.1.",
      "code": "import random\nrng = random.Random(11)\ncounts = [0] * 10\nfor _ in range(1000):\n    value = rng.random()\n    bucket = int(value * 10)\n    counts[bucket] += 1\nprint(\"bins:\", counts)\nprint(\"min and max bin:\", min(counts), max(counts))\nprint(\"near 0.1:\", all(0.08 <= count / 1000 <= 0.12 for count in counts))",
      "line": "Bucket 1000 seeded floats into ten bins and check that each share is near 0.1"
    },
    "lesson": {
      "lead": "Bucket 1000 seeded floats into ten bins and check that each share is near 0.1.",
      "steps": [
        "Start counts = [0] * 10 and rng = random.Random(11).",
        "Loop 1000 times and add one to counts[int(value * 10)].",
        "Print the bin counts, their min and max, and whether every share sits between 0.08 and 0.12."
      ],
      "code": "import random\nrng = random.Random(11)\ncounts = [0] * 10\nfor _ in range(1000):\n    value = rng.random()\n    bucket = int(value * 10)\n    counts[bucket] += 1\nprint(\"bins:\", counts)\nprint(\"min and max bin:\", min(counts), max(counts))\nprint(\"near 0.1:\", all(0.08 <= count / 1000 <= 0.12 for count in counts))",
      "tip": "Every bin sits between 93 and 111 out of 1000. The shares are all near 0.1, as expected for an even spread. A bucket count turns many floats into a short list of ten numbers.",
      "output": "bins: [99, 97, 96, 93, 95, 107, 105, 103, 94, 111]\nmin and max bin: 93 111\nnear 0.1: True"
    },
    "task": "Import {{fn:random}}. Pick your own seed and at least {{n:300}} floats with {{fn:rng.random}}. Bucket each float into one of ten bins with {{fn:int}} on the value times {{n:10}}, then print the bin counts and the fullest bin.",
    "expected": "",
    "hint": "Use counts = [0] * 10, loop over rng.random(), add one to counts[int(value * 10)], then print counts and max(counts).",
    "intro": "A seeded stream of floats should fill ten bins evenly. Check your own.",
    "open": true
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "queue: arrivals and waits",
    "ref": {
      "title": "single server queue",
      "text": "A queue simulation follows people from arrival to service. arrivals[m] is how many people join in minute m.",
      "code": "arrivals = [2, 0, 3, 1, 0, 1, 0, 0]\nqueue = []\nwaits = []\nfor minute, bags in enumerate(arrivals):\n    for n in range(bags):\n        queue.append(minute)\n    if queue:\n        start = queue.pop(0)\n        waits.append(minute - start)\nprint(\"served:\", len(waits))\nprint(\"left in queue:\", len(queue))\nprint(\"waits:\", waits)",
      "line": "A queue simulation follows people from arrival to service"
    },
    "lesson": {
      "lead": "Simulate a one-server queue with a list of arrivals per minute and print the waits.",
      "steps": [
        "Copy the arrivals list.",
        "Use queue = [] and waits = []. Each minute add arrivals, then serve one waiting person with queue.pop(0).",
        "Append minute - start to waits and print served, left in queue and waits."
      ],
      "code": "arrivals = [2, 0, 3, 1, 0, 1, 0, 0]\nqueue = []\nwaits = []\nfor minute, urns in enumerate(arrivals):\n    for n in range(urns):\n        queue.append(minute)\n    if queue:\n        start = queue.pop(0)\n        waits.append(minute - start)\nprint(\"served:\", len(waits))\nprint(\"left in queue:\", len(queue))\nprint(\"waits:\", waits)",
      "tip": "Seven people arrive in total and all seven are served. The wait list shows how many minutes each person waited. The server is busy in every minute except the last.",
      "output": "served: 7\nleft in queue: 0\nwaits: [0, 1, 0, 1, 2, 2, 1]"
    },
    "task": "Use {{v:arrivals}} = [{{n:1}}, {{n:0}}, {{n:2}}, {{n:0}}, {{n:2}}, {{n:1}}, {{n:0}}, {{n:0}}]. Run the one-server queue loop with {{v:queue}} and {{v:waits}}. Print {{s:\"served:\"}} with {{fn:len}} of {{v:waits}}, {{s:\"left in queue:\"}} with {{fn:len}} of {{v:queue}}, and {{s:\"waits:\"}} with {{v:waits}}. Print these lines:\n{{out:served: 6\\nleft in queue: 0\\nwaits: [0, 0, 1, 0, 1, 1]}}",
    "expected": "served: 6\nleft in queue: 0\nwaits: [0, 0, 1, 0, 1, 1]",
    "hint": "Append each arrival's minute to queue. If queue is not empty, pop the first person and record minute - start.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*arrivals = \[)(?=[^]*queue = \[\])(?=[^]*queue\.pop\(0\))(?=[^]*waits\.append\(minute - start\))(?=[^]*served:)(?=[^]*left in queue:)(?=[^]*waits:)/,
      "message": "Simulate a one-server queue with a list of arrivals per minute and print the waits.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "queue: the longest wait",
    "ref": {
      "title": "longest wait",
      "text": "To find the longest wait, keep a running best called longest. Each time a person is served, compare their wait with longest and update it when the wait is larger.",
      "code": "arrivals = [2, 0, 3, 1, 0, 1, 0, 0]\nqueue = []\nlongest = 0\nserved = 0\nfor minute, count in enumerate(arrivals):\n    for n in range(count):\n        queue.append(minute)\n    if queue:\n        start = queue.pop(0)\n        wait = minute - start\n        served += 1\n        if wait > longest:\n            longest = wait\nprint(\"longest wait:\", longest)\nprint(\"arrivals total:\", sum(arrivals))\nprint(\"served:\", served)",
      "line": "To find the longest wait, keep a running best called longest"
    },
    "lesson": {
      "lead": "Run the queue simulation and keep the longest wait in a running best.",
      "steps": [
        "Copy arrivals and set queue = [], longest = 0, served = 0.",
        "For each service, compute wait = minute - start and add one to served.",
        "Update longest when wait > longest and print the results."
      ],
      "code": "arrivals = [2, 0, 3, 1, 0, 1, 0, 0]\nqueue = []\nlongest = 0\nserved = 0\nfor minute, count in enumerate(arrivals):\n    for n in range(count):\n        queue.append(minute)\n    if queue:\n        start = queue.pop(0)\n        wait = minute - start\n        served += 1\n        if wait > longest:\n            longest = wait\nprint(\"longest wait:\", longest)\nprint(\"arrivals total:\", sum(arrivals))\nprint(\"served:\", served)",
      "tip": "The longest wait is 2 minutes, while the total arrivals and served both equal 7. A small list of waits can be checked by eye, but a running best works for any length of list.",
      "output": "longest wait: 2\narrivals total: 7\nserved: 7"
    },
    "task": "Use {{v:arrivals}} = [{{n:2}}, {{n:0}}, {{n:0}}, {{n:3}}, {{n:1}}, {{n:0}}, {{n:0}}, {{n:1}}]. Run the one-server queue loop and track {{v:longest}} wait and {{v:served}} count. Print {{s:\"longest wait:\"}}, {{s:\"arrivals total:\"}} with {{fn:sum}} of {{v:arrivals}}, and {{s:\"served:\"}}. Print these lines:\n{{out:longest wait: 2\\narrivals total: 7\\nserved: 7}}",
    "expected": "longest wait: 2\narrivals total: 7\nserved: 7",
    "hint": "Start longest = 0. For each service, compute wait = minute - start and use if wait > longest to update it.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*arrivals = \[)(?=[^]*queue\.pop\(0\))(?=[^]*if wait > longest:)(?=[^]*longest wait:)(?=[^]*arrivals total:)(?=[^]*served:)/,
      "message": "Run the queue simulation and keep the longest wait in a running best.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "draw with replacement",
    "ref": {
      "title": "with replacement",
      "text": "Drawing with replacement means each pick goes back into the pool before the next pick. The same value can appear more than once in one draw.",
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\ndraw = [rng.choice(values) for _ in range(5)]\nprint(\"draw:\", draw)\nprint(\"has repeat:\", len(draw) != len(set(draw)))",
      "line": "Drawing with replacement means each pick goes back into the pool before the next pick"
    },
    "lesson": {
      "lead": "Draw five values with replacement from the 12 hard-coded numbers.",
      "steps": [
        "Make values with 12 numbers.",
        "Use rng = random.Random(13) and draw five values with rng.choice(values).",
        "Print the draw and whether it has a repeat."
      ],
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\ndraw = [rng.choice(values) for _ in range(5)]\nprint(\"draw:\", draw)\nprint(\"has repeat:\", len(draw) != len(set(draw)))",
      "tip": "The draw has 12 twice and 7 twice. Repeats are fine and expected with replacement. A bootstrap uses many draws like this to see how much a mean can move.",
      "output": "draw: [12, 12, 7, 7, 5]\nhas repeat: True"
    },
    "task": "Use seed {{n:8}} and draw five cards with replacement from {{v:cards}} = [{{n:4}}, {{n:7}}, {{n:5}}, {{n:9}}, {{n:12}}, {{n:6}}, {{n:8}}, {{n:10}}, {{n:3}}, {{n:11}}, {{n:7}}, {{n:5}}]. Print {{s:\"draw:\"}} and {{s:\"has repeat:\"}} for whether {{fn:len}} of {{v:draw}} differs from {{fn:len}} of {{fn:set}} of {{v:draw}}. Print these lines:\n{{out:draw: [9, 6, 8, 5, 9]\\nhas repeat: true}}",
    "expected": "draw: [9, 6, 8, 5, 9]\nhas repeat: true",
    "hint": "Make rng = random.Random(8) and draw five cards with rng.choice(cards) in a list comprehension.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*cards = \[)(?=[^]*random\.Random\()(?=[^]*rng\.choice\(cards\))(?=[^]*for _ in range\(5\))(?=[^]*draw:)(?=[^]*has repeat:)/,
      "message": "Draw five cards with replacement from the 12 hard-coded numbers.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "bins, queue and draws",
    "intro": "No new words. Pick your own seed, arrivals and chips, then run bins, a queue and a draw.",
    "task": "Import {{fn:random}}. Pick your own seed. Bucket {{n:300}} random floats into {{n:10}} bins with {{fn:int}} on {{fn:rng.random}} times {{n:10}}. Choose your own list of at least eight arrival counts for {{v:arrivals}} and run the one-server queue loop to find the longest wait. Choose your own list of at least {{n:8}} chips for {{v:chips}} and draw six chips with replacement using a seeded generator. Print {{s:\"bins:\"}}, {{s:\"longest wait:\"}}, {{s:\"draw:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+random)(?=[\s\S]*random\.Random\s*\()(?=[\s\S]*\.random\s*\(\s*\))(?=[\s\S]*int\s*\()(?=[\s\S]*\.pop\s*\(\s*0\s*\))(?=[\s\S]*bins:)(?=[\s\S]*longest wait:)(?=[\s\S]*draw:)(?=[\s\S]*print\s*\()/,
      "message": "Use random.Random().random() with int() for bins, pop(0) in the queue loop and a seeded choice for the draw, then print bins, longest wait, draw and summary."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "bootstrap by hand",
    "ref": {
      "title": "one resample",
      "text": "A bootstrap resample draws as many values as the original list, with replacement. Here you draw 20 values from 12 hard-coded numbers.",
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\ndraw = [rng.choice(values) for _ in range(20)]\ndraw_mean = sum(draw) / len(draw)\nprint(\"draw:\", draw)\nprint(\"draw mean:\", round(draw_mean, 2))",
      "line": "A bootstrap resample draws as many values as the original list, with replacement"
    },
    "lesson": {
      "lead": "Draw 20 values with replacement from the 12 numbers and print the draw mean.",
      "steps": [
        "Make values and rng = random.Random(13).",
        "Draw 20 values with rng.choice(values) into draw.",
        "Compute draw_mean = sum(draw) / len(draw) and print the draw and mean."
      ],
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\ndraw = [rng.choice(values) for _ in range(20)]\ndraw_mean = sum(draw) / len(draw)\nprint(\"draw:\", draw)\nprint(\"draw mean:\", round(draw_mean, 2))",
      "tip": "This draw has 20 values, with many repeats, and its mean is 7.1. The original list has mean 7.25. One draw can be above or below the plain mean, which is why we take many draws.",
      "output": "draw: [12, 12, 7, 7, 5, 7, 9, 7, 5, 9, 7, 5, 5, 5, 7, 3, 9, 5, 12, 4]\ndraw mean: 7.1"
    },
    "task": "Use seed {{n:9}} and draw {{n:20}} values with replacement from the same {{n:12}} values. Compute {{v:draw_mean}} from {{v:draw}}. Print {{s:\"draw:\"}} and {{s:\"draw mean:\"}} rounded to two decimals. Print these lines:\n{{out:draw: [10, 11, 6, 12, 5, 5, 7, 4, 6, 3, 10, 11, 7, 6, 3, 11, 5, 4, 5, 8]\\ndraw mean: 6.95}}",
    "expected": "draw: [10, 11, 6, 12, 5, 5, 7, 4, 6, 3, 10, 11, 7, 6, 3, 11, 5, 4, 5, 8]\ndraw mean: 6.95",
    "hint": "Use rng = random.Random(9) and draw 20 values with rng.choice(values). Then divide sum(draw) by len(draw).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*values = \[)(?=[^]*random\.Random\()(?=[^]*for _ in range\(20\))(?=[^]*draw_mean)(?=[^]*draw:)(?=[^]*draw mean:)/,
      "message": "Draw 20 values with replacement from the 12 numbers and take the mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "five bootstrap means",
    "ref": {
      "title": "mean of each draw",
      "text": "One resample gives one mean. Repeat the draw and compute the mean each time.",
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\nmeans = []\nfor _ in range(5):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nprint(\"draws:\", 5)\nprint(\"means:\", [round(my_dice, 2) for my_dice in means])\nprint(\"min and max:\", round(min(means), 2), round(max(means), 2))",
      "line": "One resample gives one mean"
    },
    "lesson": {
      "lead": "Draw five bootstrap samples, keep one mean from each draw and print them.",
      "steps": [
        "Make rng = random.Random(13) and means = [].",
        "Loop five times: draw 20 values and append sum(draw) / len(draw) to means.",
        "Print the draw count, the rounded means and their rounded min and max."
      ],
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\nmeans = []\nfor _ in range(5):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nprint(\"draws:\", 5)\nprint(\"means:\", [round(lanes, 2) for lanes in means])\nprint(\"min and max:\", round(min(means), 2), round(max(means), 2))",
      "tip": "The five means run from 7.1 to 8.1. They are all near the original mean 7.25, but they differ from each other. Keep the same generator so each loop draw is reproducible.",
      "output": "draws: 5\nmeans: [7.1, 7.9, 7.25, 8.1, 7.1]\nmin and max: 7.1 8.1"
    },
    "task": "Use seed {{n:9}} for five bootstrap draws of {{n:20}} values each. Collect the five means in {{v:means}} and print {{s:\"draws:\"}} with {{n:5}}, {{s:\"means:\"}} rounded to two decimals, and {{s:\"min and max:\"}} of the rounded means. Print these lines:\n{{out:draws: 5\\nmeans: [6.95, 6.75, 7.2, 7.0, 7.05]\\nmin and max: 6.75 7.2}}",
    "expected": "draws: 5\nmeans: [6.95, 6.75, 7.2, 7.0, 7.05]\nmin and max: 6.75 7.2",
    "hint": "Use rng = random.Random(9). In each of five loops draw 20 values and append sum(draw) / len(draw) to means.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*values = \[)(?=[^]*random\.Random\()(?=[^]*for _ in range\(5\))(?=[^]*sum\(draw\) \/ len\(draw\))(?=[^]*draws:)(?=[^]*means:)/,
      "message": "Draw five bootstrap samples and collect one mean from each draw.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "500 bootstrap means",
    "ref": {
      "title": "middle 95 percent range",
      "text": "Five means is too few. Draw 500 bootstrap means and sort them.",
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\nmeans = []\nfor _ in range(500):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nordered = sorted(means)\nmiddle = ordered[12:488]\nprint(\"draws:\", len(means))\nprint(\"first five sorted:\", [round(my_cards, 2) for my_cards in ordered[:5]])\nprint(\"middle count:\", len(middle))\nprint(\"middle 95 percent range:\", round(middle[0], 2), round(middle[-1], 2))",
      "line": "Five means is too few"
    },
    "lesson": {
      "lead": "Build 500 bootstrap means, sort them and print the middle 95 percent slice endpoints.",
      "steps": [
        "Make rng = random.Random(13) and means = [].",
        "Loop 500 times: draw 20 values with replacement and append the draw mean.",
        "Sort means, slice ordered[12:488] and print the draw count, first five, slice count and range ends."
      ],
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\nmeans = []\nfor _ in range(500):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nordered = sorted(means)\nmiddle = ordered[12:488]\nprint(\"draws:\", len(means))\nprint(\"first five sorted:\", [round(my_coins, 2) for my_coins in ordered[:5]])\nprint(\"middle count:\", len(middle))\nprint(\"middle 95 percent range:\", round(middle[0], 2), round(middle[-1], 2))",
      "tip": "The slice ordered[12:488] holds 476 of the 500 means, the middle 95 percent. The range runs from 6.0 to 8.3. The original list mean 7.25 sits inside that range.",
      "output": "draws: 500\nfirst five sorted: [5.6, 5.65, 5.7, 5.8, 5.85]\nmiddle count: 476\nmiddle 95 percent range: 6.0 8.3"
    },
    "task": "Use seed {{n:9}} for {{n:500}} bootstrap means of {{n:20}} values. Sort them into {{v:ordered}} and slice {{v:middle}} = {{v:ordered}} from index {{n:12}} to {{n:488}}. Print {{s:\"draws:\"}}, {{s:\"first five sorted:\"}} rounded to two decimals, {{s:\"middle count:\"}}, and {{s:\"middle 95 percent range:\"}} with rounded ends. Print these lines:\n{{out:draws: 500\\nfirst five sorted: [5.4, 5.8, 5.85, 5.9, 5.9]\\nmiddle count: 476\\nmiddle 95 percent range: 6.1 8.45}}",
    "expected": "draws: 500\nfirst five sorted: [5.4, 5.8, 5.85, 5.9, 5.9]\nmiddle count: 476\nmiddle 95 percent range: 6.1 8.45",
    "hint": "Use rng = random.Random(9). Sort means into ordered, set middle = ordered[12:488] and print middle[0] and middle[-1].",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*values = \[)(?=[^]*random\.Random\()(?=[^]*for _ in range\(500\))(?=[^]*ordered = sorted\(means\))(?=[^]*ordered\[12:488\])(?=[^]*middle count:)(?=[^]*middle 95 percent range:)/,
      "message": "Build 500 bootstrap means, sort them and take the middle 95 percent slice.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "a range for the mean",
    "ref": {
      "title": "range of the mean",
      "text": "The 95 percent range from a bootstrap is a range for the mean, not for one value. One draw mean uses 20 values, so its spread shrinks by about the square root of the count.",
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\nmeans = []\nfor _ in range(500):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nordered = sorted(means)\nmiddle = ordered[12:488]\nspread = middle[-1] - middle[0]\nraw_spread = max(values) - min(values)\nprint(\"mean range width:\", round(spread, 2))\nprint(\"single value width:\", raw_spread)\nprint(\"range is for the mean:\", spread < raw_spread)",
      "line": "The 95 percent range from a bootstrap is a range for the mean, not for one value"
    },
    "lesson": {
      "lead": "Compare the width of the mean range with the range of the single values.",
      "steps": [
        "Run the 500-draw bootstrap and the middle slice.",
        "Compute spread = middle[-1] - middle[0] and raw_spread = max(values) - min(values).",
        "Print both widths and whether the mean range is narrower."
      ],
      "code": "import random\nvalues = [4, 7, 5, 9, 12, 6, 8, 10, 3, 11, 7, 5]\nrng = random.Random(13)\nmeans = []\nfor _ in range(500):\n    draw = [rng.choice(values) for _ in range(20)]\n    means.append(sum(draw) / len(draw))\nordered = sorted(means)\nmiddle = ordered[12:488]\nspread = middle[-1] - middle[0]\nraw_spread = max(values) - min(values)\nprint(\"mean range width:\", round(spread, 2))\nprint(\"single value width:\", raw_spread)\nprint(\"range is for the mean:\", spread < raw_spread)",
      "tip": "The mean range is 2.3 wide, while the single values span 9. This range says where the mean of 20 draws is likely to sit, not where a future single value will sit. A single value can still land near 3 or 12.",
      "output": "mean range width: 2.3\nsingle value width: 9\nrange is for the mean: True"
    },
    "task": "Use seed {{n:9}} and build the {{n:500}} bootstrap means and middle slice as in the demo. Compute {{v:spread}} and {{v:raw_spread}}. Print {{s:\"mean range width:\"}}, {{s:\"single value width:\"}} and {{s:\"range is for the mean:\"}} for whether {{v:spread}} is smaller than {{v:raw_spread}}. Print these lines:\n{{out:mean range width: 2.35\\nsingle value width: 9\\nrange is for the mean: true}}",
    "expected": "mean range width: 2.35\nsingle value width: 9\nrange is for the mean: true",
    "hint": "Keep the middle slice ordered[12:488]. Compute spread = middle[-1] - middle[0] and raw_spread = max(values) - min(values).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*values = \[)(?=[^]*random\.Random\()(?=[^]*for _ in range\(500\))(?=[^]*middle\[-1\] - middle\[0\])(?=[^]*max\(values\) - min\(values\))(?=[^]*mean range width:)(?=[^]*single value width:)(?=[^]*range is for the mean:)/,
      "message": "Compare the width of the mean range with the width of the single values.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "shuffle labels to compare",
    "ref": {
      "title": "label shuffle test",
      "text": "Compare two hard-coded groups by their mean gap. Then shuffle the group labels across the pooled values 500 times and compute the gap each time.",
      "code": "import random\na = [12, 15, 14, 16, 13]\nb = [9, 11, 10, 12, 8]\nobserved = sum(a) / len(a) - sum(b) / len(b)\npool = a + b\nlabels = [\"a\"] * len(a) + [\"b\"] * len(b)\nrng = random.Random(19)\nbig = 0\ngaps = []\nfor _ in range(500):\n    rng.shuffle(labels)\n    ga = [pool[my_chips] for my_chips in range(len(pool)) if labels[my_chips] == \"a\"]\n    gb = [pool[my_chips] for my_chips in range(len(pool)) if labels[my_chips] == \"b\"]\n    gap = sum(ga) / len(ga) - sum(gb) / len(gb)\n    gaps.append(gap)\n    if abs(gap) >= abs(observed):\n        big += 1\nprint(\"observed gap:\", round(observed, 2))\nprint(\"shuffled mean gap:\", round(sum(gaps) / 500, 2))\nprint(\"as big or bigger:\", big)\nprint(\"share:\", round(big / 500, 3))",
      "line": "Compare two hard-coded groups by their mean gap"
    },
    "lesson": {
      "lead": "Shuffle two groups' labels 500 times and count how often the mean gap is as big as observed.",
      "steps": [
        "Copy groups a and b and compute the observed mean gap.",
        "Pool the values and make five \"a\" labels and five \"b\" labels.",
        "Shuffle labels 500 times, compute the gap each time, count the gaps at least as big and print the results."
      ],
      "code": "import random\na = [12, 15, 14, 16, 13]\nb = [9, 11, 10, 12, 8]\nobserved = sum(a) / len(a) - sum(b) / len(b)\npool = a + b\nlabels = [\"a\"] * len(a) + [\"b\"] * len(b)\nrng = random.Random(19)\nbig = 0\ngaps = []\nfor _ in range(500):\n    rng.shuffle(labels)\n    ga = [pool[my_tokens] for my_tokens in range(len(pool)) if labels[my_tokens] == \"a\"]\n    gb = [pool[my_tokens] for my_tokens in range(len(pool)) if labels[my_tokens] == \"b\"]\n    gap = sum(ga) / len(ga) - sum(gb) / len(gb)\n    gaps.append(gap)\n    if abs(gap) >= abs(observed):\n        big += 1\nprint(\"observed gap:\", round(observed, 2))\nprint(\"shuffled mean gap:\", round(sum(gaps) / 500, 2))\nprint(\"as big or bigger:\", big)\nprint(\"share:\", round(big / 500, 3))",
      "tip": "The observed gap is 4.0. Only 7 of 500 shuffled label arrangements reach a gap that large, a share of 0.014. When the labels are shuffled at random, big gaps like this are rare, so the group label carries real information here.",
      "output": "observed gap: 4.0\nshuffled mean gap: -0.04\nas big or bigger: 7\nshare: 0.014"
    },
    "task": "Use {{v:a}} = [{{n:23}}, {{n:25}}, {{n:24}}, {{n:26}}, {{n:22}}], {{v:marbles}} = [{{n:17}}, {{n:19}}, {{n:18}}, {{n:20}}, {{n:16}}] and {{fn:random.Random}} at seed {{n:29}}. Compute the observed gap, shuffle the labels {{n:500}} times, count how often the absolute gap is at least the observed absolute gap, and print {{s:\"observed gap:\"}}, {{s:\"shuffled mean gap:\"}}, {{s:\"as big or bigger:\"}} and {{s:\"share:\"}} rounded to three decimals. Print these lines:\n{{out:observed gap: 6.0\\nshuffled mean gap: 0.06\\nas big or bigger: 2\\nshare: 0.004}}",
    "expected": "observed gap: 6.0\nshuffled mean gap: 0.06\nas big or bigger: 2\nshare: 0.004",
    "hint": "Use the same loop and seed 29. For each shuffle make ga and gb with labels, compute the gap of means, and count when abs(gap) is at least abs(observed).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*random\.Random\()(?=[^]*\.shuffle\(labels\))(?=[^]*sum\(ga\) \/ len\(ga\))(?=[^]*abs\(gap\) >= abs\(observed\))(?=[^]*observed gap:)(?=[^]*shuffled mean gap:)(?=[^]*as big or bigger:)(?=[^]*share:)/,
      "message": "Shuffle labels 500 times and count how often the gap is as big as the observed gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "bootstrap and labels",
    "intro": "No new words. Pick your own numbers and seeds for a bootstrap range and a label shuffle test.",
    "task": "Import {{fn:random}}. Pick your own list of at least ten numbers for {{v:beads}} and your own seed for {{n:400}} bootstrap means (resample the same length with replacement). Sort them, take {{v:middle}} = {{v:ordered}} from index {{n:10}} to {{n:390}}, and print {{s:\"95% range:\"}} with rounded ends. Print {{s:\"mean width smaller:\"}} for whether the middle width is less than the value range. Then pick your own two groups of five numbers for {{v:a}} and {{v:balls}}, build {{v:pool}} = {{v:a}} + {{v:balls}}, make labels with five {{s:\"a\"}} and five {{s:\"b\"}}, and use your own seed to shuffle labels {{n:500}} times, counting gaps at least the observed gap in group means. Print {{s:\"observed gap:\"}}, {{s:\"as big or bigger:\"}}, {{s:\"share:\"}} and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+random)(?=[\s\S]*random\.Random\s*\()(?=[\s\S]*ordered\s*\[\s*10\s*:\s*390\s*\])(?=[\s\S]*\.shuffle\s*\(\s*labels\s*\))(?=[\s\S]*95% range:)(?=[\s\S]*mean width smaller:)(?=[\s\S]*observed gap:)(?=[\s\S]*as big or bigger:)(?=[\s\S]*share:)(?=[\s\S]*print\s*\()/,
      "message": "Use random.Random for the bootstrap and label shuffles, slice ordered[10:390], shuffle labels 500 times, then print the range, width flag, observed gap, count, share and summary."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "project: thirty weekly totals",
    "ref": {
      "title": "weekly totals",
      "text": "This project starts with 30 hard-coded weekly totals. They are one sample of weeks, not the whole history.",
      "code": "weeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nprint(\"weeks:\", len(weeks))\nprint(\"first and last:\", weeks[0], weeks[-1])\nprint(\"plain mean:\", round(plain_mean, 2))",
      "line": "This project starts with 30 hard-coded weekly totals"
    },
    "lesson": {
      "lead": "Store 30 weekly totals and print the count, the first and last values and the plain mean.",
      "steps": [
        "Copy the weeks list with 30 numbers.",
        "Compute plain_mean = sum(weeks) / len(weeks).",
        "Print the count, weeks[0] and weeks[-1], and the rounded plain mean."
      ],
      "code": "weeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nprint(\"weeks:\", len(weeks))\nprint(\"first and last:\", weeks[0], weeks[-1])\nprint(\"plain mean:\", round(plain_mean, 2))",
      "tip": "There are 30 weeks, from 120 to 139, with a plain mean of 130.73. The numbers vary around 130. A bootstrap resample will take 30 draws from these values, with replacement.",
      "output": "weeks: 30\nfirst and last: 120 139\nplain mean: 130.73"
    },
    "task": "Create {{v:weeks}} with the same thirty weekly totals from the demo. Compute {{v:plain_mean}}. Print {{s:\"weeks:\"}} with the count, {{s:\"first and last:\"}} with the first and last values, and {{s:\"plain mean:\"}} rounded to two decimals. Print these lines:\n{{out:weeks: 30\\nfirst and last: 120 139\\nplain mean: 130.73}}",
    "expected": "weeks: 30\nfirst and last: 120 139\nplain mean: 130.73",
    "hint": "Copy all 30 values in order. The mean is sum(weeks) / len(weeks), which is 130.73 rounded.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*weeks = \[)(?=[^]*plain_mean = sum\(weeks\) \/ len\(weeks\))(?=[^]*weeks:)(?=[^]*first and last:)(?=[^]*plain mean:)/,
      "message": "Store 30 weekly totals and print the count, the ends and the plain mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "project: one resample",
    "ref": {
      "title": "resample thirty weeks",
      "text": "One bootstrap resample of the 30 weeks draws 30 values with replacement from weeks. Some weeks appear twice and some not at all.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nrng = random.Random(23)\nresample = [rng.choice(weeks) for _ in range(30)]\nprint(\"resample size:\", len(resample))\nprint(\"first five:\", resample[:5])\nprint(\"resample mean:\", round(sum(resample) / len(resample), 2))",
      "line": "One bootstrap resample of the 30 weeks draws 30 values with replacement from weeks"
    },
    "lesson": {
      "lead": "Draw one seeded resample of 30 weeks and print its size, first five values and mean.",
      "steps": [
        "Import random and copy weeks.",
        "Use rng = random.Random(23) and draw 30 values with rng.choice(weeks).",
        "Print the resample size, resample[:5] and the rounded mean."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nrng = random.Random(23)\nresample = [rng.choice(weeks) for _ in range(30)]\nprint(\"resample size:\", len(resample))\nprint(\"first five:\", resample[:5])\nprint(\"resample mean:\", round(sum(resample) / len(resample), 2))",
      "tip": "This resample has 30 values and a mean of 128.93, below the plain mean 130.73. Another resample will land somewhere else. The fixed seed makes this exact draw repeat.",
      "output": "resample size: 30\nfirst five: [139, 130, 145, 128, 125]\nresample mean: 128.93"
    },
    "task": "Use the same thirty weeks and seed {{n:19}}. Draw one resample of {{n:30}} values into {{v:resample}}. Print {{s:\"resample size:\"}}, {{s:\"first five:\"}} and {{s:\"resample mean:\"}} rounded to two decimals. Print these lines:\n{{out:resample size: 30\\nfirst five: [144, 132, 141, 128, 124]\\nresample mean: 130.2}}",
    "expected": "resample size: 30\nfirst five: [144, 132, 141, 128, 124]\nresample mean: 130.2",
    "hint": "Use rng = random.Random(19) and draw 30 choices from weeks, then divide sum(resample) by len(resample).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*weeks = \[)(?=[^]*random\.Random\(19\))(?=[^]*for _ in range\(30\))(?=[^]*resample mean:)(?=[^]*resample size:)(?=[^]*first five:)/,
      "message": "Draw one resample of 30 weeks with a fixed seed and take its mean.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "project: 500 bootstrap means",
    "ref": {
      "title": "bootstrap means",
      "text": "One resample is not enough. Repeat the resample 500 times and keep the mean of each one.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nprint(\"means:\", len(means))\nprint(\"bootstrap mean:\", round(sum(means) / len(means), 2))\nprint(\"min and max:\", round(min(means), 2), round(max(means), 2))",
      "line": "One resample is not enough"
    },
    "lesson": {
      "lead": "Build 500 seeded bootstrap means for the 30 weeks and print their count, center and ends.",
      "steps": [
        "Import random and copy weeks.",
        "Use rng = random.Random(23); loop 500 times, draw 30 values and append the mean.",
        "Print the count, the average of the means and the rounded min and max."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nprint(\"means:\", len(means))\nprint(\"bootstrap mean:\", round(sum(means) / len(means), 2))\nprint(\"min and max:\", round(min(means), 2), round(max(means), 2))",
      "tip": "The 500 bootstrap means average 130.74, very close to the plain mean 130.73. The single means run from 126.8 to 134.8. The middle of this pile is the center; the spread tells you how far the mean can move.",
      "output": "means: 500\nbootstrap mean: 130.74\nmin and max: 126.8 134.8"
    },
    "task": "Use seed {{n:19}} and build {{n:500}} resamples of {{n:30}} weeks. Collect the means in {{v:means}} and print {{s:\"means:\"}} with the count, {{s:\"bootstrap mean:\"}} rounded to two decimals, and {{s:\"min and max:\"}} rounded to two decimals. Print these lines:\n{{out:means: 500\\nbootstrap mean: 130.76\\nmin and max: 126.8 135.43}}",
    "expected": "means: 500\nbootstrap mean: 130.76\nmin and max: 126.8 135.43",
    "hint": "Use rng = random.Random(19). For each of 500 loops draw 30 values and append sum(resample) / len(resample) to means.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*weeks = \[)(?=[^]*random\.Random\(19\))(?=[^]*for _ in range\(500\))(?=[^]*for _ in range\(30\))(?=[^]*means\.append)(?=[^]*means:)(?=[^]*bootstrap mean:)(?=[^]*min and max:)/,
      "message": "Build 500 bootstrap means for the 30 weekly totals and print their center and ends.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "project: middle 90 percent",
    "ref": {
      "title": "middle 90 percent range",
      "text": "Sort the 500 bootstrap means. The middle 90 percent cuts 5 percent from each tail.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nprint(\"middle count:\", len(middle))\nprint(\"90 percent range:\", round(middle[0], 2), round(middle[-1], 2))\nprint(\"range width:\", round(middle[-1] - middle[0], 2))",
      "line": "Sort the 500 bootstrap means"
    },
    "lesson": {
      "lead": "Sort the 500 bootstrap means and print the middle 90 percent slice endpoints and width.",
      "steps": [
        "Run the 500 bootstrap means with seed 23.",
        "Sort them with ordered = sorted(means) and slice middle = ordered[25:475].",
        "Print the middle count, the rounded range ends and the width."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nprint(\"middle count:\", len(middle))\nprint(\"90 percent range:\", round(middle[0], 2), round(middle[-1], 2))\nprint(\"range width:\", round(middle[-1] - middle[0], 2))",
      "tip": "The middle 90 percent of bootstrap means runs from 128.4 to 133.1, a width of 4.7. The plain mean 130.73 sits inside. This is the range for the mean of 30 weeks, not for one future week.",
      "output": "middle count: 450\n90 percent range: 128.4 133.1\nrange width: 4.7"
    },
    "task": "Use seed {{n:19}} for {{n:500}} resamples of {{n:30}} weeks. Sort the means into {{v:ordered}} and slice {{v:middle}} = {{v:ordered}} from index {{n:25}} to {{n:475}}. Print {{s:\"middle count:\"}}, {{s:\"90 percent range:\"}} with rounded ends, and {{s:\"range width:\"}} rounded to two decimals. Print these lines:\n{{out:middle count: 450\\n90 percent range: 128.4 133.07\\nrange width: 4.67}}",
    "expected": "middle count: 450\n90 percent range: 128.4 133.07\nrange width: 4.67",
    "hint": "Slice ordered[25:475], then print round(middle[0], 2), round(middle[-1], 2) and round(middle[-1] - middle[0], 2).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*ordered = sorted\(means\))(?=[^]*middle = ordered\[25:475\])(?=[^]*middle count:)(?=[^]*90 percent range:)(?=[^]*range width:)/,
      "message": "Sort the bootstrap means and take the middle 90 percent slice.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "chart the bootstrap means",
    "ref": {
      "title": "chart with the range",
      "text": "A histogram shows the pile of 500 bootstrap means. Draw the middle 90 percent range as two dashed vertical lines, one at each end, and label them so a legend explains them.",
      "code": "import io\nimport random\nimport matplotlib.pyplot as plt\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.hist(means, bins=20, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.axvline(low, color=\"#8b3a2a\", linestyle=\"--\", label=\"low 90%\")\nax.axvline(high, color=\"#8b3a2a\", linestyle=\"--\", label=\"high 90%\")\nax.set_title(\"Bootstrap means of 30 weekly totals\")\nax.set_xlabel(\"Bootstrap mean\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"bins:\", 20)\nprint(\"90 percent range:\", round(low, 2), round(high, 2))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "line": "A histogram shows the pile of 500 bootstrap means"
    },
    "lesson": {
      "lead": "Chart the bootstrap means with the middle 90 percent range marked.",
      "steps": [
        "Run the 30-week bootstrap with seed 23 and slice the middle range.",
        "Use ax.hist for the means and ax.axvline twice for low and high with labels.",
        "Add a title, axis labels and a legend, save to io.BytesIO(), close the figure and print the receipt."
      ],
      "code": "import io\nimport random\nimport matplotlib.pyplot as plt\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nfig, ax = plt.subplots(figsize=(6, 3))\nax.hist(means, bins=20, color=\"#f6ac3c\", edgecolor=\"#7a4d10\")\nax.axvline(low, color=\"#8b3a2a\", linestyle=\"--\", label=\"low 90%\")\nax.axvline(high, color=\"#8b3a2a\", linestyle=\"--\", label=\"high 90%\")\nax.set_title(\"Bootstrap means of 30 weekly totals\")\nax.set_xlabel(\"Bootstrap mean\")\nax.set_ylabel(\"Count\")\nax.legend()\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"bins:\", 20)\nprint(\"90 percent range:\", round(low, 2), round(high, 2))\nprint(\"saved in memory:\", len(buf.getvalue()) > 0)",
      "tip": "The histogram shows the pile of bootstrap means, with the two dashed lines marking 128.4 and 133.1. The range covers the middle 90 percent of the bootstrap draws. Saving to a buffer and closing the figure keeps the chart in memory.",
      "output": "bins: 20\n90 percent range: 128.4 133.1\nsaved in memory: True"
    },
    "task": "Use the same thirty weeks and seed {{n:19}}. Draw the same histogram chart with {{fn:ax.hist}}, two labelled {{fn:ax.axvline}} lines, axis labels, a title and {{fn:ax.legend}}. Save it to {{v:buf}} with {{fn:fig.savefig}} and close the figure with {{fn:plt.close}}. Print {{s:\"bins:\"}} with {{n:20}}, {{s:\"90 percent range:\"}} with rounded ends, and {{s:\"saved in memory:\"}} for whether the buffer has bytes. Print these lines:\n{{out:bins: 20\\n90 percent range: 128.4 133.07\\nsaved in memory: true}}",
    "expected": "bins: 20\n90 percent range: 128.4 133.07\nsaved in memory: true",
    "hint": "Use ax.axvline with label low 90% and another with high 90%, call ax.legend before saving, then save to the buffer and close the figure.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*plt\.subplots\()(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*saved in memory:)(?=[^]*ax\.hist\()(?=[^]*ax\.axvline\()(?=[^]*label=)(?=[^]*legend)(?=[^]*ax\.set_xlabel\()(?=[^]*ax\.set_ylabel\()(?=[^]*import random)(?=[^]*random\.Random\(19\))(?=[^]*90 percent range:)(?=[^]*saved in memory:)/,
      "message": "Chart the 500 bootstrap means with both 90 percent range lines, labelled axes, a legend, a buffer save and a close.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "seeded arrivals, long queue",
    "intro": "No new words. Pick your own seed, then feed random arrivals to the one-server queue.",
    "task": "Import {{fn:random}}. Pick your own seed with {{fn:random.Random}} to make {{v:arrivals}} of {{n:12}} random counts from {{n:0}} to {{n:3}} with {{fn:rng.randint}}. Run the one-server queue loop on {{v:arrivals}} with {{v:queue}}, {{v:waits}}, {{v:longest}} and {{v:served}}. Print {{s:\"arrivals:\"}}, {{s:\"served:\"}}, {{s:\"left in queue:\"}}, {{s:\"longest wait:\"}}, {{s:\"waits:\"}}, {{s:\"mean wait:\"}} rounded to two decimals, and a {{s:\"what you built:\"}} line. Pick your own seed to change the run.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+random)(?=[\s\S]*random\.Random\s*\()(?=[\s\S]*randint\s*\()(?=[\s\S]*enumerate\s*\()(?=[\s\S]*\.pop\s*\(\s*0\s*\))(?=[\s\S]*arrivals:)(?=[\s\S]*left in queue:)(?=[\s\S]*mean wait:)(?=[\s\S]*print\s*\()/,
      "message": "Use random.Random(seed) and randint for arrivals, pop(0) with enumerate in the queue loop, then print arrivals, served, left in queue, longest wait, waits, mean wait and summary."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "project: compare with mean",
    "ref": {
      "title": "one line with the mean",
      "text": "A clean report compares the plain mean with the bootstrap range in one line.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nprint(f\"plain mean {round(plain_mean, 2)} is inside the 90 percent range {round(low, 2)} to {round(high, 2)}: {low <= plain_mean <= high}\")",
      "line": "A clean report compares the plain mean with the bootstrap range in one line"
    },
    "lesson": {
      "lead": "Print one line that compares the plain mean with the 90 percent range.",
      "steps": [
        "Compute plain_mean and the 500 bootstrap means with seed 23.",
        "Sort the means, slice ordered[25:475] and set low and high.",
        "Print one f-string with the plain mean, the low and high ends and whether the mean is inside."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nprint(f\"plain mean {round(plain_mean, 2)} is inside the 90 percent range {round(low, 2)} to {round(high, 2)}: {low <= plain_mean <= high}\")",
      "tip": "One line carries the whole result: plain mean 130.73, range 128.4 to 133.1, and True because the mean sits inside. The range tells you where the mean of 30 weeks is likely to sit, not where a single week will land.",
      "output": "plain mean 130.73 is inside the 90 percent range 128.4 to 133.1: True"
    },
    "task": "Use the same thirty weeks and seed {{n:19}}. Compute {{v:plain_mean}}, {{v:tiles}} and {{v:dominoes}} from the middle slice. Print one f-string line that says the rounded plain mean is inside the {{n:90}} percent range from the rounded tiles to the rounded dominoes, then a colon and whether the plain mean lies inside. Print this line:\n{{out:plain mean 130.73 is inside the 90 percent range 128.4 to 133.07: true}}",
    "expected": "plain mean 130.73 is inside the 90 percent range 128.4 to 133.07: true",
    "hint": "Use an f-string with {round(plain_mean, 2)}, {round(tiles, 2)}, {round(dominoes, 2)} and {tiles <= plain_mean <= dominoes}.",
    "require": {
      "re": /^(?=[^]*print\s*\(\s*f")(?=[^]*plain_mean)(?=[^]*90 percent range)(?=[^]*tiles <= plain_mean <= dominoes)(?=[^]*is inside the 90 percent range)/,
      "message": "Print one line that compares the plain mean with the 90 percent range.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "project: width of the range",
    "ref": {
      "title": "width and center",
      "text": "Two numbers describe the range: its width high - low and its center (low + high) / 2. The width says how uncertain the mean is.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nwidth = high - low\ncenter = (low + high) / 2\nprint(\"draws:\", len(means))\nprint(\"width:\", round(width, 2))\nprint(\"center:\", round(center, 2))\nprint(\"mean near center:\", abs(plain_mean - center) < 0.5)",
      "line": "Two numbers describe the range: its width high - low and its center (low + high) / 2"
    },
    "lesson": {
      "lead": "Print the number of draws, the range width, its center and whether the plain mean is near the center.",
      "steps": [
        "Run the 30-week bootstrap with seed 23 and middle slice.",
        "Set width = high - low and center = (low + high) / 2.",
        "Print the draws, rounded width and center and whether abs(plain_mean - center) < 0.5."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nwidth = high - low\ncenter = (low + high) / 2\nprint(\"draws:\", len(means))\nprint(\"width:\", round(width, 2))\nprint(\"center:\", round(center, 2))\nprint(\"mean near center:\", abs(plain_mean - center) < 0.5)",
      "tip": "The mean range is 4.7 wide and centred at 130.75. The plain mean 130.73 is only 0.02 from that center. A short range around the plain mean tells a clear story: the mean is near 131 with only a small margin.",
      "output": "draws: 500\nwidth: 4.7\ncenter: 130.75\nmean near center: True"
    },
    "task": "Use the same thirty weeks and seed {{n:19}}. Compute the middle range, {{v:width}} = {{v:spinners}} - {{v:wheels}} and {{v:center}} = the sum of {{v:wheels}} and {{v:spinners}} divided by {{n:2}}. Print {{s:\"draws:\"}} with the count, {{s:\"width:\"}} rounded to two decimals, {{s:\"center:\"}} rounded to two decimals, and {{s:\"mean near center:\"}} for whether the absolute gap from the plain mean is under {{n:0.5}}. Print these lines:\n{{out:draws: 500\\nwidth: 4.67\\ncenter: 130.73\\nmean near center: true}}",
    "expected": "draws: 500\nwidth: 4.67\ncenter: 130.73\nmean near center: true",
    "hint": "Set width = spinners - wheels and center = (wheels + spinners) / 2. Use abs(plain_mean - center) < 0.5 for the check.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*width = spinners - wheels)(?=[^]*center = \(wheels \+ spinners\) \/ 2)(?=[^]*draws:)(?=[^]*width:)(?=[^]*center:)(?=[^]*mean near center:)/,
      "message": "Print the number of draws, the range width, its center and whether the plain mean is close to the center.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "project: same seed repeats",
    "ref": {
      "title": "deterministic bootstrap",
      "text": "Put the bootstrap in a function that takes a seed. Call it twice with the same seed and compare the full lists of means.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\ndef bootstrap(seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        resample = [rng.choice(weeks) for _ in range(30)]\n        means.append(sum(resample) / len(resample))\n    return means\nfirst = bootstrap(23)\nsecond = bootstrap(23)\nprint(\"same seed repeats:\", first == second)\nprint(\"first mean:\", round(sum(first) / len(first), 2))\nprint(\"second mean:\", round(sum(second) / len(second), 2))",
      "line": "Put the bootstrap in a function that takes a seed"
    },
    "lesson": {
      "lead": "Run the bootstrap helper twice with seed 23 and check that the results match.",
      "steps": [
        "Write bootstrap(seed) that makes random.Random(seed) and returns 500 resample means.",
        "Call bootstrap(23) twice into first and second.",
        "Print whether first == second and the rounded mean of each list."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\ndef bootstrap(seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        resample = [rng.choice(weeks) for _ in range(30)]\n        means.append(sum(resample) / len(resample))\n    return means\nfirst = bootstrap(23)\nsecond = bootstrap(23)\nprint(\"same seed repeats:\", first == second)\nprint(\"first mean:\", round(sum(first) / len(first), 2))\nprint(\"second mean:\", round(sum(second) / len(second), 2))",
      "tip": "Both calls return the same 500 means, so first == second is True and both average 130.74. No clock and no outside data are involved. A fixed seed turns chance into a repeatable tool.",
      "output": "same seed repeats: True\nfirst mean: 130.74\nsecond mean: 130.74"
    },
    "task": "Use the same thirty weeks. Define {{fn:bootstrap}} with a {{v:seed}} parameter that returns {{n:500}} resample means from {{fn:random.Random}} at that seed. Call it twice with seed {{n:19}}. Print {{s:\"same seed repeats:\"}} for whether the two results match, and {{s:\"first mean:\"}} and {{s:\"second mean:\"}} rounded to two decimals. Print these lines:\n{{out:same seed repeats: true\\nfirst mean: 130.76\\nsecond mean: 130.76}}",
    "expected": "same seed repeats: true\nfirst mean: 130.76\nsecond mean: 130.76",
    "hint": "Inside bootstrap, create rng = random.Random(seed). Build means with a resample of 30 choices in a loop of 500.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*def bootstrap\(seed\))(?=[^]*random\.Random\(seed\))(?=[^]*first == second)(?=[^]*same seed repeats:)(?=[^]*first mean:)(?=[^]*second mean:)/,
      "message": "Run the bootstrap helper twice with seed 19 and check that the results match.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "project: reuse on ten weeks",
    "ref": {
      "title": "shorter window",
      "text": "The bootstrap helper can take any list. Run it on all 30 weeks and on the last 10 weeks.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\ndef bootstrap_means(values, seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        sample = [rng.choice(values) for _ in range(len(values))]\n        means.append(sum(sample) / len(sample))\n    ordered = sorted(means)\n    k = int(len(means) * 0.05)\n    middle = ordered[k:len(ordered) - k]\n    return middle[0], middle[-1]\nlow30, high30 = bootstrap_means(weeks, 23)\nlow10, high10 = bootstrap_means(weeks[-10:], 23)\nprint(\"30 week width:\", round(high30 - low30, 2))\nprint(\"10 week width:\", round(high10 - low10, 2))\nprint(\"small window wider:\", (high10 - low10) > (high30 - low30))",
      "line": "The bootstrap helper can take any list"
    },
    "lesson": {
      "lead": "Reuse the bootstrap helper on the last ten weeks and compare its range width with all 30 weeks.",
      "steps": [
        "Define bootstrap_means(values, seed) using len(values) draws per resample.",
        "Slice sorted means by k = int(len(means) * 0.05) on each end and return the ends.",
        "Compare the widths for weeks and weeks[-10:] and print both plus which is wider."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\ndef bootstrap_means(values, seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        sample = [rng.choice(values) for _ in range(len(values))]\n        means.append(sum(sample) / len(sample))\n    ordered = sorted(means)\n    k = int(len(means) * 0.05)\n    middle = ordered[k:len(ordered) - k]\n    return middle[0], middle[-1]\nlow30, high30 = bootstrap_means(weeks, 23)\nlow10, high10 = bootstrap_means(weeks[-10:], 23)\nprint(\"30 week width:\", round(high30 - low30, 2))\nprint(\"10 week width:\", round(high10 - low10, 2))\nprint(\"small window wider:\", (high10 - low10) > (high30 - low30))",
      "tip": "All 30 weeks give a mean range 4.7 wide. The last ten weeks give 7.3, which is wider. Fewer weeks means less information about the mean, so the honest range has to be wider.",
      "output": "30 week width: 4.7\n10 week width: 7.3\nsmall window wider: True"
    },
    "task": "Use the same thirty weeks. Define {{fn:bootstrap_means}} with parameters {{v:reels}} and {{v:seed}}, returning the low and high ends of the middle {{n:90}} percent slice of {{n:500}} resample means. Run it on {{v:weeks}} and on {{v:weeks}} from index {{n:-10}} to the end, both with seed {{n:19}}. Print {{s:\"30 week width:\"}}, {{s:\"10 week width:\"}} and {{s:\"small window wider:\"}} for whether the ten-week width is wider than the thirty-week width. Print these lines:\n{{out:30 week width: 4.67\\n10 week width: 6.9\\nsmall window wider: true}}",
    "expected": "30 week width: 4.67\n10 week width: 6.9\nsmall window wider: true",
    "hint": "Inside bootstrap_means draw len(reels) choices per resample, so the same helper works for both lists. Slice each end by k = int(len(means) * 0.05).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*def bootstrap_means)(?=[^]*weeks\[-10:\])(?=[^]*30 week width:)(?=[^]*10 week width:)(?=[^]*small window wider:)/,
      "message": "Reuse the bootstrap helper on the last ten weeks and compare its width with all 30 weeks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "project: check the center",
    "ref": {
      "title": "bootstrap mean center",
      "text": "The average of the 500 bootstrap means is the center of the bootstrap distribution.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nmy_dominoes = middle[0]\nmy_spinners = middle[-1]\nboot_mean = sum(means) / len(means)\nprint(\"plain mean:\", round(plain_mean, 2))\nprint(\"bootstrap mean:\", round(boot_mean, 2))\nprint(\"gap:\", round(boot_mean - plain_mean, 3))\nprint(\"close:\", abs(boot_mean - plain_mean) < 0.5)",
      "line": "The average of the 500 bootstrap means is the center of the bootstrap distribution"
    },
    "lesson": {
      "lead": "Compare the average bootstrap mean with the plain mean and print the gap.",
      "steps": [
        "Run the 30-week bootstrap with seed 23.",
        "Compute boot_mean = sum(means) / len(means).",
        "Print the plain mean, bootstrap mean, their rounded gap and whether the gap is below 0.5."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nmy_balls = middle[0]\nmy_tiles = middle[-1]\nboot_mean = sum(means) / len(means)\nprint(\"plain mean:\", round(plain_mean, 2))\nprint(\"bootstrap mean:\", round(boot_mean, 2))\nprint(\"gap:\", round(boot_mean - plain_mean, 3))\nprint(\"close:\", abs(boot_mean - plain_mean) < 0.5)",
      "tip": "The plain mean is 130.73 and the bootstrap mean is 130.74. The gap is 0.005, very close to zero. The bootstrap keeps the center of the data while showing how much the mean can move.",
      "output": "plain mean: 130.73\nbootstrap mean: 130.74\ngap: 0.005\nclose: True"
    },
    "task": "Use the same thirty weeks and seed {{n:19}}. Build the {{n:500}} bootstrap means and compute {{v:boot_mean}}. Print {{s:\"plain mean:\"}} and {{s:\"bootstrap mean:\"}} rounded to two decimals, {{s:\"gap:\"}} from subtracting the plain mean from the bootstrap mean, rounded to three decimals, and {{s:\"close:\"}} for whether the absolute gap is under {{n:0.5}}. Print these lines:\n{{out:plain mean: 130.73\\nbootstrap mean: 130.76\\ngap: 0.023\\nclose: true}}",
    "expected": "plain mean: 130.73\nbootstrap mean: 130.76\ngap: 0.023\nclose: true",
    "hint": "Build the 500 means with rng = random.Random(19), then compute sum(means) / len(means). Subtract plain_mean and round to three decimals.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*weeks = \[)(?=[^]*random\.Random\(19\))(?=[^]*plain_mean = sum\(weeks\) \/ len\(weeks\))(?=[^]*boot_mean = sum\(means\) \/ len\(means\))(?=[^]*plain mean:)(?=[^]*bootstrap mean:)(?=[^]*gap:)(?=[^]*close:)/,
      "message": "Compare the average bootstrap mean with the plain mean and print the small gap.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "twelve weeks, two seed ranges",
    "intro": "No new words. Pick your own weeks and two seeds, then reuse one bootstrap helper on two windows.",
    "task": "Import {{fn:random}}. Pick your own list of at least twelve numbers for {{v:weeks}} and choose your own two seeds. Write {{fn:bootstrap_range}} with parameters {{v:values}}, {{v:seed}} and {{v:draws}} = {{n:400}} that returns the low and high ends, rounded to two decimals, of the middle {{n:90}} percent slice of resample means. Call it on {{v:weeks}} with your first seed and on the last six weeks with your second seed. Print {{s:\"full range:\"}}, {{s:\"full width:\"}} and {{s:\"full center:\"}}, then {{s:\"short range:\"}}, {{s:\"short width:\"}} and {{s:\"short center:\"}}, whether the small window is wider, whether calling the first seed again gives the same range, and a {{s:\"what you built:\"}} line.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+bootstrap_range\s*\()(?=[\s\S]*random\.Random\s*\(\s*seed\s*\))(?=[\s\S]*rng\.choice\s*\()(?=[\s\S]*weeks\s*\[\s*-\s*6\s*:\s*\])(?=[\s\S]*full range:)(?=[\s\S]*short range:)(?=[\s\S]*seed repeats:)(?=[\s\S]*print\s*\()/,
      "message": "Write bootstrap_range with random.Random(seed) and rng.choice, reuse it on weeks[-6:], then print both ranges, widths, centers, checks and summary."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "different seeds, same shape",
    "ref": {
      "title": "seed changes details",
      "text": "Another seed gives another bootstrap sample, so the exact range ends move a little. The big picture should stay the same: the two ranges overlap and their average means are close.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\ndef bootstrap_summary(seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        resample = [rng.choice(weeks) for _ in range(30)]\n        means.append(sum(resample) / len(resample))\n    ordered = sorted(means)\n    middle = ordered[25:475]\n    return middle[0], middle[-1], sum(means) / len(means)\nlow23, high23, mean23 = bootstrap_summary(23)\nlow29, high29, mean29 = bootstrap_summary(29)\nprint(\"seed 23 range:\", round(low23, 2), round(high23, 2))\nprint(\"seed 29 range:\", round(low29, 2), round(high29, 2))\nprint(\"overlap:\", max(low23, low29) <= min(high23, high29))\nprint(\"close means:\", abs(mean23 - mean29) < 0.1)",
      "line": "Another seed gives another bootstrap sample, so the exact range ends move a little"
    },
    "lesson": {
      "lead": "Run the summary helper with seeds 23 and 29 and compare the ranges and average means.",
      "steps": [
        "Define bootstrap_summary(seed) returning low, high and the average mean from 500 resamples.",
        "Call it with 23 and 29.",
        "Print both ranges, whether they overlap and whether their average means are within 0.1."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\ndef bootstrap_summary(seed):\n    rng = random.Random(seed)\n    means = []\n    for _ in range(500):\n        resample = [rng.choice(weeks) for _ in range(30)]\n        means.append(sum(resample) / len(resample))\n    ordered = sorted(means)\n    middle = ordered[25:475]\n    return middle[0], middle[-1], sum(means) / len(means)\nlow23, high23, mean23 = bootstrap_summary(23)\nlow29, high29, mean29 = bootstrap_summary(29)\nprint(\"seed 23 range:\", round(low23, 2), round(high23, 2))\nprint(\"seed 29 range:\", round(low29, 2), round(high29, 2))\nprint(\"overlap:\", max(low23, low29) <= min(high23, high29))\nprint(\"close means:\", abs(mean23 - mean29) < 0.1)",
      "tip": "Seed 23 gives 128.4 to 133.1 and seed 29 gives 128.57 to 133.13. The ranges overlap heavily and their average means are close. The exact ends shift with the seed, but the conclusion stays the same.",
      "output": "seed 23 range: 128.4 133.1\nseed 29 range: 128.57 133.13\noverlap: True\nclose means: True"
    },
    "task": "Use the same thirty weeks. Define {{fn:bootstrap_summary}} with parameter {{v:seed}} returning the middle low end, high end and average mean of {{n:500}} resamples. Call it with seeds {{n:19}} and {{n:27}}. Print {{s:\"seed 19 range:\"}}, {{s:\"seed 27 range:\"}}, {{s:\"overlap:\"}} for whether the ranges overlap, and {{s:\"close means:\"}} for whether the two average means differ by less than {{n:0.1}}. Print these lines:\n{{out:seed 19 range: 128.4 133.07\\nseed 27 range: 128.6 133.07\\noverlap: true\\nclose means: true}}",
    "expected": "seed 19 range: 128.4 133.07\nseed 27 range: 128.6 133.07\noverlap: true\nclose means: true",
    "hint": "In bootstrap_summary use rng = random.Random(seed), build 500 means and slice ordered[25:475]. Return the two ends and sum(means) / len(means).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import random)(?=[^]*def bootstrap_summary\(seed\))(?=[^]*random\.Random\(seed\))(?=[^]*seed 19 range:)(?=[^]*seed 27 range:)(?=[^]*overlap:)(?=[^]*close means:)/,
      "message": "Run the summary helper with two seeds, compare the ranges and the average means.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: slice tails are equal",
    "ref": {
      "title": "two equal tails",
      "text": "The middle 90 percent slice ordered[25:475] leaves 25 means below it and 25 above it. Those are the two 5 percent tails.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nmy_decks = middle[0]\nmy_hands = middle[-1]\nleft = 25\nright = len(ordered) - 475\nprint(\"left tail:\", left)\nprint(\"right tail:\", right)\nprint(\"middle count:\", len(middle))\nprint(\"tails equal:\", left == right)",
      "line": "The middle 90 percent slice ordered[25:475] leaves 25 means below it and 25 above it"
    },
    "lesson": {
      "lead": "Show that the middle 90 percent slice leaves equal tails at both ends.",
      "steps": [
        "Run the 30-week bootstrap with seed 23 and middle = ordered[25:475].",
        "Set left = 25 and right = len(ordered) - 475.",
        "Print both tails, the middle count and whether the tails are equal."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nmy_wheels = middle[0]\nmy_reels = middle[-1]\nleft = 25\nright = len(ordered) - 475\nprint(\"left tail:\", left)\nprint(\"right tail:\", right)\nprint(\"middle count:\", len(middle))\nprint(\"tails equal:\", left == right)",
      "tip": "Both tails hold 25 means. The middle slice holds 450 means, which is 90 percent of 500. When the tails are equal, the slice is symmetric in count and covers the middle 90 percent.",
      "output": "left tail: 25\nright tail: 25\nmiddle count: 450\ntails equal: True"
    },
    "task": "Set {{v:seed}} to {{n:19}}, {{v:reps}} to {{n:500}} and {{v:left}} to {{n:25}}. Use the same thirty weeks. Build {{v:reps}} sorted means and {{v:middle}} = {{v:ordered}} from index {{v:left}} to {{v:reps}} minus {{v:left}}. Print {{s:\"left tail:\"}} with {{v:left}}, {{s:\"right tail:\"}} with the count after that end index, {{s:\"middle count:\"}}, and {{s:\"tails equal:\"}} for whether the two tails are equal.\nPrint these lines: {{out:left tail: 25\nright tail: 25\nmiddle count: 450\ntails equal: true}}",
    "expected": "left tail: 25\nright tail: 25\nmiddle count: 450\ntails equal: true",
    "hint": "Use middle = ordered[25:475], left = 25 and right = len(ordered) - 475. The slice length is 450.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*seed\s*=\s*19)(?=[^]*reps\s*=\s*500)(?=[^]*left\s*=\s*25)(?=[^]*ordered = sorted\(means\))(?=[^]*ordered\[left:reps - left\])(?=[^]*left tail:)(?=[^]*right tail:)(?=[^]*middle count:)(?=[^]*tails equal:)/,
      "message": "Show that the middle 90 percent slice leaves equal tails at both ends.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: width of the mean",
    "ref": {
      "title": "what the range says",
      "text": "The bootstrap range is narrow because it describes the mean of 30 weeks, not one week. The weekly totals themselves span 27 points, from 118 to 145.",
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nwidth = middle[-1] - middle[0]\nraw_width = max(weeks) - min(weeks)\nprint(\"90 percent range width:\", round(width, 2))\nprint(\"single value range:\", raw_width)\nprint(\"narrower:\", width < raw_width)",
      "line": "The bootstrap range is narrow because it describes the mean of 30 weeks, not one week"
    },
    "lesson": {
      "lead": "Compare the width of the 90 percent mean range with the width of the weeks.",
      "steps": [
        "Run the 30-week bootstrap with seed 23 and middle slice.",
        "Compute width = middle[-1] - middle[0] and raw_width = max(weeks) - min(weeks).",
        "Print both widths and whether the mean range is narrower."
      ],
      "code": "import random\nweeks = [\n    120, 132, 118, 125, 140, 128, 135, 122, 130, 145,\n    126, 138, 119, 133, 127, 142, 124, 131, 136, 121,\n    129, 144, 123, 137, 130, 141, 125, 134, 128, 139\n]\nplain_mean = sum(weeks) / len(weeks)\nrng = random.Random(23)\nmeans = []\nfor _ in range(500):\n    resample = [rng.choice(weeks) for _ in range(30)]\n    means.append(sum(resample) / len(resample))\nordered = sorted(means)\nmiddle = ordered[25:475]\nlow = middle[0]\nhigh = middle[-1]\nwidth = middle[-1] - middle[0]\nraw_width = max(weeks) - min(weeks)\nprint(\"90 percent range width:\", round(width, 2))\nprint(\"single value range:\", raw_width)\nprint(\"narrower:\", width < raw_width)",
      "tip": "The mean range is 4.7 wide, while the single weekly totals span 27 points. One week can be as low as 118 or as high as 145. The mean sits in a much tighter range because averaging removes much of the week-to-week swing.",
      "output": "90 percent range width: 4.7\nsingle value range: 27\nnarrower: True"
    },
    "task": "Use the same thirty weeks and seed {{n:19}}. Build the middle range and compute {{v:width}} = the last {{v:middle}} value minus the first, and {{v:raw_width}} = {{fn:max}} of {{v:weeks}} minus {{fn:min}} of {{v:weeks}}. Print {{s:\"90 percent range width:\"}} rounded to two decimals, {{s:\"single value range:\"}}, and {{s:\"narrower:\"}} for whether the mean range width is smaller than the raw width. Print these lines:\n{{out:90 percent range width: 4.67\\nsingle value range: 27\\nnarrower: true}}",
    "expected": "90 percent range width: 4.67\nsingle value range: 27\nnarrower: true",
    "hint": "Use middle = ordered[25:475], width = middle[-1] - middle[0] and raw_width = max(weeks) - min(weeks).",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*weeks = \[)(?=[^]*middle = ordered\[25:475\])(?=[^]*middle\[-1\] - middle\[0\])(?=[^]*max\(weeks\) - min\(weeks\))(?=[^]*90 percent range width:)(?=[^]*single value range:)(?=[^]*narrower:)/,
      "message": "Compare the width of the 90 percent mean range with the width of the weeks.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "project: simulate the weeks",
    "intro": "Whole-unit task: bootstrap thirty weekly totals, mark the middle 90 percent range on a histogram and compare the plain mean with that range.",
    "task": "Whole-unit task: simulate the thirty weekly totals. Import {{fn:io}}, {{fn:random}} and {{fn:matplotlib.pyplot}} as {{fn:plt}}. Store the same thirty weeks from the project, compute the plain mean, use seed {{n:19}} for {{n:500}} bootstrap means of {{n:30}} draws, sort them and take the middle {{n:90}} percent slice from index {{n:25}} to {{n:475}}. Draw a histogram with {{n:20}} bins, mark both range ends with dashed labelled vertical lines, label the axes, add a title and legend, save to an in-memory buffer and close the figure. Print {{s:\"weeks:\"}}, {{s:\"plain mean:\"}}, {{s:\"90 percent range:\"}}, {{s:\"bins:\"}}, {{s:\"saved in memory:\"}}, the f-string line comparing the plain mean with the range, and the summary line. Print these lines:\n{{out:weeks: 30\\nplain mean: 130.73\\n90 percent range: 128.4 133.07\\nbins: 20\\nsaved in memory: true\\nplain mean 130.73 is inside the 90 percent range 128.4 to 133.07: true\\nwhat you built: thirty weekly totals, 500 fixed-seed bootstrap means, a middle 90 percent range, a chart with the range marked and one line comparing it with the plain mean.}}",
    "expected": "weeks: 30\nplain mean: 130.73\n90 percent range: 128.4 133.07\nbins: 20\nsaved in memory: true\nplain mean 130.73 is inside the 90 percent range 128.4 to 133.07: true\nwhat you built: thirty weekly totals, 500 fixed-seed bootstrap means, a middle 90 percent range, a chart with the range marked and one line comparing it with the plain mean.",
    "require": {
      "re": /^(?=[^]*print\s*\()(?=[^]*import io)(?=[^]*import random)(?=[^]*import matplotlib\.pyplot as plt)(?=[^]*plt\.subplots\()(?=[^]*fig\.savefig\(buf, format="png"\))(?=[^]*plt\.close\(fig\))(?=[^]*ax\.hist\()(?=[^]*ax\.axvline\()(?=[^]*label=)(?=[^]*legend)(?=[^]*ax\.set_xlabel\()(?=[^]*ax\.set_ylabel\()(?=[^]*random\.Random\(19\))(?=[^]*90 percent range:)(?=[^]*saved in memory:)(?=[^]*plain mean:)/,
      "message": "Bootstrap the weeks, draw the marked histogram, save it in memory and print the mean comparison line.",
      "safe": {
        "re": /^(?![^]*(?:\brequests\b|\burllib\b|\bsocket\b|\bsubprocess\b|\btime\.|\bdatetime\b|date\.today|\.now\s*\(|\.today\s*\(|\btoday\b|\bnow\b|https?:\/\/|\bopen\s*\(|\binput\s*\(|\beval\s*\(|\bexec\s*\(|sys\.stdout\s*=|\bpandas\b|random\.(?!Random\()|from\s+random\s+import|plt\.show))/,
        "message": "Use only local data, fixed seeds and standard Python, NumPy or matplotlib. Call random.Random(seed) for every random draw. Do not use module-level random functions, read the clock, open files, use the network or call plt.show()."
      }
    }
  }
];
