// Probability: chance, simulation, conditional chance, expected value, bias and noise.
// 33 lessons, a challenge after each block of lessons, and one exit ticket.
// Every lesson adds one item to the Probability reference tab.
// Each demo and task prints a short report, and chart lessons save PNG files,
// so every result can be checked from the output.

export const PROB_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "chance in plain words",
    "ref": {
      "title": "chance in plain words",
      "text": "Chance compares what can happen with all the equally likely things. Probability = the number of ways the event can happen / the total number of equally likely outcomes.",
      "code": "outcomes = [\"crimson\", \"indigo\", \"crimson\", \"green\", \"crimson\"]\ncan_happen = outcomes.count(\"crimson\")\ntotal = len(outcomes)\nprint(can_happen / total)",
      "line": "Chance compares what can happen with all the equally likely things"
    },
    "lesson": {
      "lead": "Chance is simple to start. Count the ways something can happen, then count all the equally likely things.",
      "steps": [
        "List all the equally likely outcomes.",
        "Count the ones you care about with outcomes.count(\"crimson\").",
        "Divide that count by the total number of outcomes."
      ],
      "code": "outcomes = [\"crimson\", \"indigo\", \"crimson\", \"green\", \"crimson\"]\ncan_happen = outcomes.count(\"crimson\")\ntotal = len(outcomes)\nprint(\"can happen:\", can_happen)\nprint(\"out of:\", total)\nprint(\"probability:\", can_happen / total)",
      "tip": "The outcomes must be equally likely. Each card in the list counts once.",
      "output": "can happen: 3\nout of: 5\nprobability: 0.6"
    },
    "task": "Make {{v:outcomes}} as [{{s:\"tea\"}}, {{s:\"coffee\"}}, {{s:\"tea\"}}, {{s:\"water\"}}, {{s:\"tea\"}}, {{s:\"juice\"}}]. Count {{s:\"tea\"}} with {{fn:outcomes.count}}, divide by {{fn:len}} of the list, and print the count, total and probability:\n{{out:can happen: 3\\nout of: 6\\nprobability: 0.5}}.",
    "expected": "can happen: 3\nout of: 6\nprobability: 0.5",
    "hint": "Make the list, count \"tea\" with outcomes.count(\"tea\"), divide by len(outcomes), and print the three labeled lines.",
    "require": {
      "re": /\.count\s*\(/,
      "message": "Count the winning outcomes with .count()."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "a number from 0 to 1",
    "ref": {
      "title": "probability 0 to 1",
      "text": "Every probability sits on a scale from 0 to 1. Zero is impossible and one is certain. Higher numbers are more likely.",
      "code": "impossible = 0 / 5\nmaybe = 2 / 5\ncertain = 5 / 5\nprint(impossible, maybe, certain)",
      "line": "Every probability sits on a scale from 0 to 1"
    },
    "lesson": {
      "lead": "Every probability sits on a scale from 0 to 1. Zero is impossible and one is certain. Higher numbers are more likely.",
      "steps": [
        "0 / total gives an impossible event: 0.0.",
        "A part over the total gives a chance between 0 and 1.",
        "total / total gives a certain event: 1.0."
      ],
      "code": "impossible = 0 / 5\nmaybe = 2 / 5\ncertain = 5 / 5\nprint(\"impossible:\", impossible)\nprint(\"maybe:\", maybe)\nprint(\"certain:\", certain)\nprint(\"maybe is more likely:\", maybe > impossible)",
      "tip": "A probability cannot be below 0 or above 1. A negative number or a number above 1 means the count is wrong.",
      "output": "impossible: 0.0\nmaybe: 0.4\ncertain: 1.0\nmaybe is more likely: True"
    },
    "task": "Set {{v:dice}} to {{n:10}}. Set {{v:impossible}} to {{n:0}} divided by {{v:dice}}, {{v:maybe}} to {{n:7}} divided by {{v:dice}}, and {{v:certain}} to {{n:10}} divided by {{v:dice}}. Print each value, then print whether {{v:maybe}} is more likely than {{v:impossible}}:\n{{out:impossible: 0.0\\nmaybe: 0.7\\ncertain: 1.0\\nmaybe is more likely: true}}.",
    "expected": "impossible: 0.0\nmaybe: 0.7\ncertain: 1.0\nmaybe is more likely: true",
    "hint": "Divide 0, 7 and 10 by 10, print the three values, then compare maybe > impossible.",
    "require": {
      "re": />/,
      "message": "Compare the chances with >."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "choose one random item",
    "ref": {
      "title": "one random choice",
      "text": "default_rng(seed) makes a random generator. choice(list) picks one item from the list.",
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nprint(rng.choice([\"scarlet\", \"green\", \"teal\"]))",
      "line": "Default_rng(seed) makes a random generator"
    },
    "lesson": {
      "lead": "NumPy can pick one item from a list for you. Each item has an equal chance.",
      "steps": [
        "Make a generator with np.random.default_rng(seed).",
        "Give the list to rng.choice(...).",
        "Print the chosen item."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\npick = rng.choice([\"scarlet\", \"green\", \"teal\"])\nprint(\"pick:\", pick)",
      "tip": "choice picks one item when you do not give a size. Later we will ask for many picks at once.",
      "output": "pick: teal"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} and seed {{n:4}}. Set {{v:pick}} to {{fn:rng.choice}} on [{{s:\"scarlet\"}}, {{s:\"green\"}}, {{s:\"teal\"}}]. Print the label {{s:\"pick:\"}} and the chosen colour:\n{{out:pick: teal}}.",
    "expected": "pick: teal",
    "hint": "Use import numpy as np, make rng with seed 4, call rng.choice on the three colours, and print pick with its label.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*4\s*\))(?=[\s\S]*\bpick\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*print\s*\(\s*["']pick:["'])/,
      "message": "Pick one item with rng.choice([...])."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "one coin flip",
    "ref": {
      "title": "one coin flip",
      "text": "A coin flip has two equally likely outcomes. Give those two words to choice.",
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nprint(rng.choice([\"heads\", \"tails\"]))",
      "line": "A coin flip has two equally likely outcomes"
    },
    "lesson": {
      "lead": "A coin flip has two equally likely outcomes. Give those two words to choice.",
      "steps": [
        "Make the generator.",
        "Call rng.choice([\"heads\", \"tails\"]).",
        "Print the result."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\ncoin = rng.choice([\"heads\", \"tails\"])\nprint(\"coin:\", coin)",
      "tip": "The list has two items, so each side has probability 1 out of 2.",
      "output": "coin: tails"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} and seed {{n:5}}. Set {{v:coin}} to {{fn:rng.choice}} on [{{s:\"heads\"}}, {{s:\"tails\"}}]. Print the label {{s:\"coin:\"}} and the result:\n{{out:coin: tails}}.",
    "expected": "coin: tails",
    "hint": "Make the generator with seed 5, call rng.choice([\"heads\", \"tails\"]), and print coin with its label.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*5\s*\))(?=[\s\S]*\bcoin\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*print\s*\(\s*["']coin:["'])/,
      "message": "Flip with rng.choice([...])."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "one die roll",
    "ref": {
      "title": "one die roll",
      "text": "choice([1, 2, 3, 4, 5, 6]) rolls one fair die. Each face has probability 1/6.",
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nprint(rng.choice([1, 2, 3, 4, 5, 6]))",
      "line": "Choice([1, 2, 3, 4, 5, 6]) rolls one fair die"
    },
    "lesson": {
      "lead": "A die has six equally likely faces. Put all six numbers in the list.",
      "steps": [
        "Make the generator.",
        "Call rng.choice([1, 2, 3, 4, 5, 6]).",
        "Print the face."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\ndie = rng.choice([1, 2, 3, 4, 5, 6])\nprint(\"die:\", die)",
      "tip": "The chance of one face is 1/6, about 0.167. The chance of an even face is 3/6 = 0.5.",
      "output": "die: 6"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} and seed {{n:6}}. Set {{v:die}} to {{fn:rng.choice}} on [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}]. Print the label {{s:\"die:\"}} and the rolled face:\n{{out:die: 3}}.",
    "expected": "die: 3",
    "hint": "Make the generator with seed 6, call rng.choice on the six faces, and print die with its label.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*6\s*\))(?=[\s\S]*\bdie\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*print\s*\(\s*["']die:["'])/,
      "message": "Roll with rng.choice([1, 2, 3, 4, 5, 6])."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "menu chance and picks",
    "intro": "Pick a small menu and some seeds to find a chance and make three random picks.",
    "task": "Set {{v:menu}} = [{{s:\"tea\"}}, {{s:\"coffee\"}}, {{s:\"tea\"}}, {{s:\"water\"}}, {{s:\"tea\"}}, {{s:\"juice\"}}] and {{v:chance_item}} = {{s:\"tea\"}}. Print the rounded chance of {{v:chance_item}} from {{v:menu}} with {{fn:menu.count}} and {{fn:len}} after {{s:\"chance:\"}}. Set {{v:colours}} = [{{s:\"scarlet\"}}, {{s:\"green\"}}, {{s:\"teal\"}}], {{v:seed_pick}} = {{n:4}}, {{v:seed_coin}} = {{n:5}} and {{v:seed_die}} = {{n:6}}. Make separate generators with {{fn:np.random.default_rng}} for those seeds and print one colour pick after {{s:\"pick:\"}}, one coin from {{s:\"heads\"}} and {{s:\"tails\"}} after {{s:\"coin:\"}}, and one die from {{n:1}} to {{n:6}} after {{s:\"die:\"}}: {{out:chance: 0.5\\npick: teal\\ncoin: tails\\ndie: 3}}.",
    "expected": "chance: 0.5\npick: teal\ncoin: tails\ndie: 3",
    "require": {
      "re": /(?=[\s\S]*\bmenu\s*=\s*\[)(?=[\s\S]*\bchance_item\s*=\s*["'])(?=[\s\S]*menu\.count\s*\(\s*chance_item\s*\))(?=[\s\S]*len\s*\(\s*menu\s*\))(?=[\s\S]*\bcolours\s*=\s*\[)(?=[\s\S]*\bseed_pick\s*=\s*\d)(?=[\s\S]*\bseed_coin\s*=\s*\d)(?=[\s\S]*\bseed_die\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed_pick\s*\))(?=[\s\S]*\.choice\s*\(\s*colours\s*\))(?=[\s\S]*default_rng\s*\(\s*seed_coin\s*\))(?=[\s\S]*default_rng\s*\(\s*seed_die\s*\))(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use menu.count and len for the chance, then default_rng with each seed and .choice for the three picks."
    },
    "hint": "Set menu, chance_item, colours and the three seeds, print round(menu.count(chance_item) / len(menu), 3), then use default_rng with each seed and choice for the pick, coin and die."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a thousand coin flips",
    "ref": {
      "title": "a thousand coin flips",
      "text": "choice([\"heads\", \"tails\"], size=1000) flips 1000 coins and returns an array. sum() counts them.",
      "code": "coins = rng.choice([\"heads\", \"tails\"], size=1000)\nheads = (coins == \"heads\").sum()\ntails = (coins == \"tails\").sum()",
      "line": "Choice([\"heads\", \"tails\"], size=1000) flips 1000 coins and returns an array"
    },
    "lesson": {
      "lead": "One flip tells you little. A thousand flips gives a list of outcomes you can count. Add size=1000 to choice().",
      "steps": [
        "Add size=1000 to rng.choice(...).",
        "Count heads with (coins == \"heads\").sum().",
        "Count tails with (coins == \"tails\").sum()."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\ncoins = rng.choice([\"heads\", \"tails\"], size=1000)\nheads = (coins == \"heads\").sum()\ntails = (coins == \"tails\").sum()\nprint(\"heads:\", heads)\nprint(\"tails:\", tails)\nprint(\"total:\", len(coins))",
      "tip": "The two counts add up to 1000. Each count should sit near 500, but not exactly 500.",
      "output": "heads: 484\ntails: 516\ntotal: 1000"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} and seed {{n:11}}. Get {{v:coins}} with {{fn:rng.choice}} from [{{s:\"heads\"}}, {{s:\"tails\"}}] and size {{n:1000}}. Count heads and tails by comparing {{v:coins}} with each word and taking the sum, then print the head count, tail count and total:\n{{out:heads: 507\\ntails: 493\\ntotal: 1000}}.",
    "expected": "heads: 507\ntails: 493\ntotal: 1000",
    "hint": "Make the generator with seed 11, choose 1000 coins, then print (coins == \"heads\").sum(), (coins == \"tails\").sum() and len(coins).",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*11\s*\))(?=[\s\S]*\bcoins\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*size\s*=\s*1000)(?=[\s\S]*coins\s*==\s*["']heads["'])(?=[\s\S]*coins\s*==\s*["']tails["'])(?=[\s\S]*len\s*\(\s*coins\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Ask for 1000 flips with size=1000."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "a thousand dice rolls",
    "ref": {
      "title": "a thousand dice rolls",
      "text": "choice([1, 2, 3, 4, 5, 6], size=1000) rolls 1000 dice. A loop over range(1, 7) counts how often each face came up.",
      "code": "dice = rng.choice([1, 2, 3, 4, 5, 6], size=1000)\nfor face in range(1, 7):\n    print(face, (dice == face).sum())",
      "line": "Choice([1, 2, 3, 4, 5, 6], size=1000) rolls 1000 dice"
    },
    "lesson": {
      "lead": "The same size argument works for dice. Roll 1000 times, then count each face and compare the counts.",
      "steps": [
        "Choose 1000 faces from 1 to 6.",
        "Loop over the faces 1 to 6.",
        "Print each face and how many times it came up."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\ndice = rng.choice([1, 2, 3, 4, 5, 6], size=1000)\nfor face in range(1, 7):\n    print(face, (dice == face).sum())",
      "tip": "Each face has chance 1/6. With 1000 rolls, each count should sit near 1000 / 6 ≈ 167.",
      "output": "1 157\n2 163\n3 164\n4 160\n5 176\n6 180"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} and seed {{n:5}}. Roll {{v:dice}} with {{fn:rng.choice}} from [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}] and size {{n:1000}}. Loop over {{fn:range}} from {{n:1}} to {{n:7}} and print each face with its count:\n{{out:1 167\\n2 175\\n3 177\\n4 161\\n5 161\\n6 159}}.",
    "expected": "1 167\n2 175\n3 177\n4 161\n5 161\n6 159",
    "hint": "Roll 1000 dice with seed 5, then use for face in range(1, 7) and print each face with (dice == face).sum().",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*5\s*\))(?=[\s\S]*\bdice\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*size\s*=\s*1000)(?=[\s\S]*for\s+face\s+in\s+range\s*\(\s*1\s*,\s*7\s*\))(?=[\s\S]*dice\s*==\s*face)(?=[\s\S]*print\s*\()/,
      "message": "Count each face with a for face in range(1, 7) loop."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "ten flips are not steady",
    "ref": {
      "title": "ten flips are noisy",
      "text": "Ten flips are easy to do, but they are not steady. A short run can land far from half heads.",
      "code": "flips = rng.choice([\"heads\", \"tails\"], size=10)\nshare = (flips == \"heads\").sum() / 10",
      "line": "Ten flips are easy to do, but they are not steady"
    },
    "lesson": {
      "lead": "Ten flips are easy to do, but they are not steady. A short run can land far from half heads.",
      "steps": [
        "Flip 10 coins with size=10.",
        "Count heads and divide by 10 for the share.",
        "Measure how far the share sits from 0.5."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nflips = rng.choice([\"heads\", \"tails\"], size=10)\nshare = (flips == \"heads\").sum() / 10\nprint(\"heads share:\", share)\nprint(\"difference from 0.5:\", round(abs(share - 0.5), 2))",
      "tip": "A share of 0.7 or 0.3 from ten flips is normal. One short run cannot show the true chance well.",
      "output": "heads share: 0.3\ndifference from 0.5: 0.2"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} and seed {{n:11}}. Flip {{v:flips}} with {{fn:rng.choice}} from [{{s:\"heads\"}}, {{s:\"tails\"}}] and size {{n:10}}. Set {{v:share}} to the number of heads divided by {{n:10}}. Print the head share, then the rounded distance from {{n:0.5}} using {{fn:abs}}:\n{{out:heads share: 0.6\\ndifference from 0.5: 0.1}}.",
    "expected": "heads share: 0.6\ndifference from 0.5: 0.1",
    "hint": "Flip ten coins with seed 11, divide the head count by 10, then print the share and round(abs(share - 0.5), 2).",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*11\s*\))(?=[\s\S]*\bflips\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*size\s*=\s*10)(?=[\s\S]*flips\s*==\s*["']heads["'])(?=[\s\S]*\/\s*10)(?=[\s\S]*abs\s*\(\s*share\s*-\s*0\.5\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Measure the gap with abs(share - 0.5)."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "a thousand flips look steady",
    "ref": {
      "title": "many trials look steady",
      "text": "A thousand flips is still random, but its share of heads is much steadier. It sits close to 0.5 almost every time.",
      "code": "flips = rng.choice([\"heads\", \"tails\"], size=1000)\nshare = (flips == \"heads\").sum() / 1000",
      "line": "A thousand flips is still random, but its share of heads is much steadier"
    },
    "lesson": {
      "lead": "A thousand flips is still random, but its share of heads is much steadier. It sits close to 0.5 almost every time.",
      "steps": [
        "Flip 1000 coins with size=1000.",
        "Count heads and divide by 1000.",
        "Check that the share is close to 0.5."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nflips = rng.choice([\"heads\", \"tails\"], size=1000)\nshare = (flips == \"heads\").sum() / 1000\nprint(\"heads share:\", round(share, 3))\nprint(\"difference from 0.5:\", round(abs(share - 0.5), 3))\nprint(\"close:\", abs(share - 0.5) < 0.05)",
      "tip": "Ten flips jump around; a thousand flips settle near the true chance. More data makes an estimate steadier, which is what a model needs.",
      "output": "heads share: 0.484\ndifference from 0.5: 0.016\nclose: True"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} and seed {{n:11}}. Flip {{v:flips}} with size {{n:1000}}. Set {{v:share}} to the head count divided by {{n:1000}}. Print the head share and distance from {{n:0.5}} rounded to {{n:3}} decimals, then whether the distance is less than {{n:0.05}}:\n{{out:heads share: 0.507\\ndifference from 0.5: 0.007\\nclose: true}}.",
    "expected": "heads share: 0.507\ndifference from 0.5: 0.007\nclose: true",
    "hint": "Flip 1000 coins with seed 11, divide the head count by 1000, and print the rounded share, gap and close check.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*11\s*\))(?=[\s\S]*\bflips\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*size\s*=\s*1000)(?=[\s\S]*flips\s*==\s*["']heads["'])(?=[\s\S]*\/\s*1000)(?=[\s\S]*abs\s*\(\s*share\s*-\s*0\.5\s*\)\s*<\s*0\.05)(?=[\s\S]*print\s*\()/,
      "message": "Use 1000 flips with size=1000."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "random decimals",
    "ref": {
      "title": "default_rng random numbers",
      "text": "default_rng(seed) makes a generator. random(n) returns n random decimals, each from 0 up to but not including 1.",
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nnumbers = rng.random(3)\nprint(numbers)",
      "line": "Default_rng(seed) makes a generator"
    },
    "lesson": {
      "lead": "choice picks whole items from a list. random() gives decimal numbers between 0 and 1. Both use the same generator.",
      "steps": [
        "Make the generator with default_rng(seed).",
        "Ask for numbers with rng.random(n).",
        "Read the decimals. Each one is at least 0 and less than 1."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nnumbers = rng.random(3)\nprint(\"numbers:\", numbers.round(3))\nprint(\"count:\", len(numbers))",
      "tip": "random() returns a NumPy array of decimals. round(3) keeps three decimals for a tidy print.",
      "output": "numbers: [0.625 0.897 0.776]\ncount: 3"
    },
    "task": "Set {{v:seed}} = {{n:9}}, {{v:count}} = {{n:2}} and {{v:places}} = {{n:3}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}. Get {{v:numbers}} with {{fn:rng.random}} for {{v:count}} decimals. Print {{v:numbers}} rounded to {{v:places}} decimals and the count: {{out:numbers: [0.87 0.287]\\ncount: 2}}.",
    "expected": "numbers: [0.87 0.287]\ncount: 2",
    "hint": "Set seed, count and places, make rng with default_rng(seed), set numbers = rng.random(count), then print numbers.round(places) and len(numbers).",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\bcount\s*=\s*\d)(?=[\s\S]*\bplaces\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*\bnumbers\s*=\s*rng\.random\s*\(\s*count\s*\))(?=[\s\S]*numbers\.round\s*\(\s*places\s*\))(?=[\s\S]*len\s*\(\s*numbers\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Get random decimals with rng.random(count) and round with numbers.round(places)."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "one generator three draws",
    "intro": "Pick a seed and sizes, then use one generator for dice, coins and decimals in a row.",
    "task": "Set {{v:seed}} = {{n:12}}, {{v:dice_size}} = {{n:240}}, {{v:face}} = {{n:6}}, {{v:coin_size}} = {{n:300}}, {{v:decimal_count}} = {{n:3}} and {{v:places}} = {{n:3}}. Make one {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}. From that generator roll {{v:dice}} from {{n:1}} to {{n:6}} with size {{v:dice_size}}, flip {{v:coins}} from {{s:\"heads\"}} and {{s:\"tails\"}} with size {{v:coin_size}}, and draw {{v:decimals}} with {{fn:rng.random}} for {{v:decimal_count}} values. Print the count of {{v:face}} after {{s:\"face count:\"}}, the head share rounded to {{n:3}} decimals after {{s:\"heads share:\"}}, and the decimals rounded to {{v:places}} decimals after {{s:\"decimals:\"}}: {{out:face count: 47\\nheads share: 0.503\\ndecimals: [0.995 0.791 0.828]}}.",
    "expected": "face count: 47\nheads share: 0.503\ndecimals: [0.995 0.791 0.828]",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\bdice_size\s*=\s*\d)(?=[\s\S]*\bface\s*=\s*\d)(?=[\s\S]*\bcoin_size\s*=\s*\d)(?=[\s\S]*\bdecimal_count\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*\bdice\s*=\s*rng\.choice\s*\([^)]*size\s*=\s*dice_size)(?=[\s\S]*\bcoins\s*=\s*rng\.choice\s*\([^)]*size\s*=\s*coin_size)(?=[\s\S]*rng\.random\s*\(\s*decimal_count\s*\))(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use .choice() for dice and coins, rng.random for the decimals, and default_rng(seed) for the one generator."
    },
    "hint": "Set the seed, sizes, face, decimal_count and places, use one generator for dice and coins with .choice and for decimals with rng.random, then print the three lines."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "a seed repeats the answer",
    "ref": {
      "title": "same seed, same answer",
      "text": "A new generator with the same seed gives the same numbers every run. Change the seed and the numbers change.",
      "code": "a = np.random.default_rng(7).random(3)\nb = np.random.default_rng(7).random(3)\nprint(a)\nprint(b)   # same as a",
      "line": "A new generator with the same seed gives the same numbers every run"
    },
    "lesson": {
      "lead": "A seed is the starting point for a generator. Start from the same seed and you get the same numbers again. Start from a different seed and you get different numbers.",
      "steps": [
        "Make two generators with seed 7.",
        "Draw 3 decimals from each one.",
        "Compare them. The two draws are the same."
      ],
      "code": "import numpy as np\na = np.random.default_rng(7).random(3)\nb = np.random.default_rng(7).random(3)\nc = np.random.default_rng(8).random(3)\nprint(\"a:\", a.round(3))\nprint(\"b:\", b.round(3))\nprint(\"same:\", np.allclose(a, b))\nprint(\"c:\", c.round(3))",
      "tip": "Same seed, same answer, every time you run it. That is why every demo in this unit uses a fixed seed.",
      "output": "a: [0.625 0.897 0.776]\nb: [0.625 0.897 0.776]\nsame: True\nc: [0.327 0.987 0.319]"
    },
    "task": "Set {{v:seed_a}} = {{n:12}}, {{v:seed_b}} = {{n:12}}, {{v:seed_c}} = {{n:13}}, {{v:count}} = {{n:2}} and {{v:places}} = {{n:3}}. Make {{v:a}} from a generator with {{v:seed_a}} and {{fn:rng.random}} for {{v:count}} values, {{v:b}} from a second generator with {{v:seed_b}}, and {{v:c}} from a generator with {{v:seed_c}}. Print {{v:a}}, {{v:b}}, whether {{v:a}} and {{v:b}} are the same with {{fn:np.allclose}}, and {{v:c}}, all rounded to {{v:places}} decimals: {{out:a: [0.251 0.947]\\nb: [0.251 0.947]\\nsame: true\\nc: [0.865 0.855]}}.",
    "expected": "a: [0.251 0.947]\nb: [0.251 0.947]\nsame: true\nc: [0.865 0.855]",
    "hint": "Set the three seeds, count and places, draw a, b and c with default_rng(seed).random(count), compare a and b with np.allclose, and print them rounded to places.",
    "require": {
      "re": /(?=[\s\S]*\bseed_a\s*=\s*\d)(?=[\s\S]*\bseed_b\s*=\s*\d)(?=[\s\S]*\bseed_c\s*=\s*\d)(?=[\s\S]*\bcount\s*=\s*\d)(?=[\s\S]*\bplaces\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed_a\s*\)\.random\s*\(\s*count\s*\))(?=[\s\S]*default_rng\s*\(\s*seed_b\s*\)\.random\s*\(\s*count\s*\))(?=[\s\S]*default_rng\s*\(\s*seed_c\s*\)\.random\s*\(\s*count\s*\))(?=[\s\S]*np\.allclose\s*\(\s*a\s*,\s*b\s*\))(?=[\s\S]*a\.round\s*\(\s*places\s*\))(?=[\s\S]*c\.round\s*\(\s*places\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Compare the draws with np.allclose(a, b) and round a, b and c."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "two events: list them",
    "ref": {
      "title": "two events by listing",
      "text": "For two events, list every outcome the two can make. Two coins give HH, HT, TH, TT.",
      "code": "pairs = []\nfor a in [\"H\", \"T\"]:\n    for b in [\"H\", \"T\"]:\n        pairs.append(a + b)\nprint(pairs)",
      "line": "For two events, list every outcome the two can make"
    },
    "lesson": {
      "lead": "Two flips at once can give four outcomes. List the pairs and you can count what you want: two heads is just one pair, HH.",
      "steps": [
        "Loop over the first coin: H or T.",
        "Loop over the second coin: H or T.",
        "Join each pair and print the list."
      ],
      "code": "import numpy as np\npairs = []\nfor a in [\"H\", \"T\"]:\n    for b in [\"H\", \"T\"]:\n        pairs.append(a + b)\nprint(\"outcomes:\", pairs)\nprint(\"two heads:\", pairs.count(\"HH\"), \"of\", len(pairs))\nprint(\"chance:\", pairs.count(\"HH\") / len(pairs))",
      "tip": "Listing shows where each chance comes from. Counting the wanted outcomes and dividing by all outcomes gives the chance.",
      "output": "outcomes: ['HH', 'HT', 'TH', 'TT']\ntwo heads: 1 of 4\nchance: 0.25"
    },
    "task": "Make {{v:pairs}} as an empty list. Use two nested loops, {{v:a}} over [{{s:\"H\"}}, {{s:\"T\"}}] and {{v:b}} over [{{s:\"H\"}}, {{s:\"T\"}}], to append each joined pair. Print the pairs, count how many are {{s:\"HT\"}} of the total, and print that chance:\n{{out:outcomes: ['hh', 'ht', 'th', 'tt']\\nmixed: 1 of 4\\nchance: 0.25}}.",
    "expected": "outcomes: ['hh', 'ht', 'th', 'tt']\nmixed: 1 of 4\nchance: 0.25",
    "hint": "Build the list with a loop over a and a loop over b, append a + b, then count HT and divide by len(pairs).",
    "require": {
      "re": /for\s+a\s+in\s+[\s\S]*for\s+b\s+in/,
      "message": "Use two nested loops to list the pairs."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "two events: multiply",
    "ref": {
      "title": "two events by multiplying",
      "text": "When one event does not change the chance of the other, multiply the chances: 1/2 heads on the first coin and 1/2 on the second gives 1/2 * 1/2 = 1/4 for two heads.",
      "code": "p_head = 0.5\np_two = p_head * p_head\nprint(p_two)   # 0.25",
      "line": "When one event does not change the chance of the other, multiply the chances: 1/2 heads on the…"
    },
    "lesson": {
      "lead": "Listing works for a few outcomes. For two events that do not affect each other, multiply their chances instead.",
      "steps": [
        "Write the chance of heads on one coin: 0.5.",
        "Multiply it by itself for a second coin.",
        "Check that 0.25 matches 1 out of 4 from the list."
      ],
      "code": "import numpy as np\np_heads = 0.5\np_six = 1 / 6\np_two_heads = p_heads * p_heads\np_heads_and_six = p_heads * p_six\nprint(\"two heads:\", p_two_heads)\nprint(\"heads and six:\", round(p_heads_and_six, 3))",
      "tip": "Multiply when the first event leaves the second unchanged. Two heads: 0.5 * 0.5 = 0.25. A head and a six: 0.5 * 1/6 ≈ 0.083.",
      "output": "two heads: 0.25\nheads and six: 0.083"
    },
    "task": "Set {{v:p_tail}} to {{n:0.5}} and {{v:p_six}} to {{n:1}} divided by {{n:6}}. Multiply for two tails and for a tail and a six. Print the two-tail chance and the rounded tail-and-six chance:\n{{out:two tails: 0.25\\ntail and six: 0.083}}.",
    "expected": "two tails: 0.25\ntail and six: 0.083",
    "hint": "Set p_two_tails = p_tail * p_tail and p_tail_and_six = p_tail * p_six, then print both with labels and round the second to 3 decimals.",
    "require": {
      "re": /p_tail\s*\*\s*p_tail/,
      "message": "Multiply the chances: p_tail * p_tail."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "either this or that",
    "ref": {
      "title": "either/or: add the chances",
      "text": "For either this or that, add the chances when the events cannot both happen. 333.",
      "code": "p_one = 1 / 6\np_six = 1 / 6\np_either = p_one + p_six\nprint(round(p_either, 3))   # 0.333",
      "line": "For either this or that, add the chances when the events cannot both happen"
    },
    "lesson": {
      "lead": "Either a 1 or a 6 on one roll: both are wanted, and one roll cannot show both. Add the two chances.",
      "steps": [
        "Write the chance of a 1: 1/6.",
        "Write the chance of a 6: 1/6.",
        "Add them for the chance of either one."
      ],
      "code": "import numpy as np\np_one = 1 / 6\np_six = 1 / 6\np_either = p_one + p_six\nprint(\"1/6 + 1/6:\", round(p_either, 3))\nprint(\"as a fraction:\", 2, \"/\", 6)",
      "tip": "Add chances for either/or when the two events cannot happen together. Here the total is 2/6 ≈ 0.333.",
      "output": "1/6 + 1/6: 0.333\nas a fraction: 2 / 6"
    },
    "task": "Set {{v:p_two}} to {{n:1}} divided by {{n:6}} and {{v:p_five}} to the same chance. Add them into {{v:p_either}}. Print the rounded total with the label {{s:\"a 2 or a 5:\"}}, then print {{s:\"2 / 6\"}} after the label {{s:\"as a fraction:\"}}:\n{{out:a 2 or a 5: 0.333\\nas a fraction: 2 / 6}}.",
    "expected": "a 2 or a 5: 0.333\nas a fraction: 2 / 6",
    "hint": "Add the two 1/6 chances, then print the total rounded to 3 decimals and the fraction 2 / 6 with labels.",
    "require": {
      "re": /p_two\s*\+\s*p_five/,
      "message": "Add the chances: p_two + p_five."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "either/or with overlap",
    "ref": {
      "title": "subtract the overlap",
      "text": "When two events can both happen, adding counts the overlap twice. Subtract it once: chance of a heart or a king is 13/52 + 4/52 - 1/52 = 16/52.",
      "code": "p_heart = 13 / 52\np_king = 4 / 52\np_both = 1 / 52\np_either = p_heart + p_king - p_both",
      "line": "When two events can both happen, adding counts the overlap twice"
    },
    "lesson": {
      "lead": "A card can be both a heart and a king. The king of hearts is in both groups, so adding double-counts it. Subtract the overlap once.",
      "steps": [
        "Write the chance of a heart: 13/52.",
        "Write the chance of a king: 4/52.",
        "Subtract the overlap, the king of hearts: 1/52."
      ],
      "code": "import numpy as np\np_heart = 13 / 52\np_king = 4 / 52\np_both = 1 / 52\np_either = p_heart + p_king - p_both\nprint(\"heart or king:\", round(p_either, 3))\nprint(\"as a fraction:\", 16, \"/\", 52)",
      "tip": "Add both chances, then subtract the chance of both. 13/52 + 4/52 - 1/52 = 16/52 ≈ 0.308.",
      "output": "heart or king: 0.308\nas a fraction: 16 / 52"
    },
    "task": "Set {{v:p_red}} to {{n:26}} divided by {{n:52}}, {{v:p_ace}} to {{n:4}} divided by {{n:52}}, and {{v:p_both}} to {{n:2}} divided by {{n:52}}. Add the two single chances and subtract the overlap. Print the rounded chance of a rust card or an ace and the fraction {{s:\"28 / 52\"}}:\n{{out:rust or ace: 0.538\\nas a fraction: 28 / 52}}.",
    "expected": "rust or ace: 0.538\nas a fraction: 28 / 52",
    "hint": "Add p_red and p_ace, subtract p_both, then print the rounded total and the fraction 28 / 52.",
    "require": {
      "re": /p_red\s*\+\s*p_ace\s*-\s*p_both/,
      "message": "Add both chances and subtract the overlap: p_red + p_ace - p_both."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "ferry replay and two events",
    "intro": "Replay one seeded draw, work out two sixes, then choose the overlapping ticket counts in your own bag.",
    "task": "Set {{v:seed}} = {{n:7}}, {{v:draw_count}} = {{n:3}}, {{v:bag_size}} = {{n:20}}, {{v:blue}} = {{n:10}}, {{v:star}} = {{n:8}} and {{v:both}} = {{n:3}}. Make {{v:first}} with {{fn:np.random.default_rng}} using {{v:seed}} and draw {{v:draw_count}} values with {{fn:rng.random}}. Make {{v:second}} with a second generator using the same {{v:seed}} and draw {{v:draw_count}} values again. Print whether the draws match with {{fn:np.allclose}} after {{s:\"same with seed:\"}}, the chance of two sixes rounded to {{n:3}} decimals after {{s:\"two sixes:\"}}, the rounded chance of blue or star after {{s:\"blue or star:\"}}, and the same chance as a fraction after {{s:\"as a fraction:\"}}: {{out:same with seed: true\\ntwo sixes: 0.167\\nblue or star: 0.75\\nas a fraction: 15/20}}.",
    "expected": "same with seed: true\ntwo sixes: 0.167\nblue or star: 0.75\nas a fraction: 15/20",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\bdraw_count\s*=\s*\d)(?=[\s\S]*\bbag_size\s*=\s*\d)(?=[\s\S]*\bblue\s*=\s*\d)(?=[\s\S]*\bstar\s*=\s*\d)(?=[\s\S]*\bboth\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*np\.allclose\s*\(\s*first\s*,\s*second\s*\))(?=[\s\S]*1\s*\/\s*6)(?=[\s\S]*bag_size)(?=[\s\S]*print\s*\()/,
      "message": "Use two generators with the same seed, np.allclose(), 1/6 for two sixes and a share of the bag."
    },
    "hint": "Make two generators with the same seed, compare the draws with np.allclose, print round(1 / 6, 3), compute (blue + star - both) / bag_size, round it, and print the fraction."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "conditional chance: one table",
    "ref": {
      "title": "conditional chance table",
      "text": "Conditional chance asks: given one thing, what is the chance of another? Count only the rows that meet the condition, then the rows that also pass.",
      "code": "yes = studied == \"yes\"\npassed_yes = (yes & passed).sum()\nprint(passed_yes / yes.sum())",
      "line": "Conditional chance asks: given one thing, what is the chance of another"
    },
    "lesson": {
      "lead": "Now we ask a narrower question: among learners who studied, what share passed? Use only the studied rows, then count the passes in them.",
      "steps": [
        "Make a mask for studied learners: studied == \"yes\".",
        "Count how many studied and how many of them passed.",
        "Divide the passes by the studied count."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nstudied = rng.choice([\"yes\", \"no\"], size=200, p=[0.5, 0.5])\npassed = np.where(studied == \"yes\", rng.random(200) < 0.8, rng.random(200) < 0.4)\nyes = studied == \"yes\"\nprint(\"studied:\", yes.sum())\nprint(\"studied and passed:\", (yes & passed).sum())\nprint(\"chance pass given studied:\", round((yes & passed).sum() / yes.sum(), 3))",
      "tip": "This is a conditional chance: pass given studied. The bottom of the fraction is only the studied group, not all 200.",
      "output": "studied: 94\nstudied and passed: 72\nchance pass given studied: 0.766"
    },
    "task": "Make {{v:rng}} with {{fn:np.random.default_rng}} and seed {{n:9}}. Draw {{v:trained}} for {{n:300}} people from [{{s:\"yes\"}}, {{s:\"no\"}}] with probabilities [{{n:0.6}}, {{n:0.4}}]. Use {{fn:np.where}} to make {{v:passed}}: trained people pass with chance {{n:0.75}}, others with chance {{n:0.35}}. Set {{v:yes}} to the mask for trained people and print the trained count, the trained-and-passed count, and the rounded chance of passing given training:\n{{out:trained: 177\\ntrained and passed: 138\\nchance pass given trained: 0.78}}.",
    "expected": "trained: 177\ntrained and passed: 138\nchance pass given trained: 0.78",
    "hint": "Build trained and passed with seed 9, make the yes mask, then print yes.sum(), (yes & passed).sum() and their ratio rounded to 3 decimals.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*9\s*\))(?=[\s\S]*\btrained\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*size\s*=\s*300)(?=[\s\S]*p\s*=\s*\[\s*0\.6\s*,\s*0\.4\s*\])(?=[\s\S]*np\.where\s*\(\s*trained\s*==\s*["']yes["']\s*,\s*rng\.random\s*\(\s*300\s*\)\s*<\s*0\.75\s*,\s*rng\.random\s*\(\s*300\s*\)\s*<\s*0\.35\s*\))(?=[\s\S]*yes\s*=\s*trained\s*==\s*["']yes["'])(?=[\s\S]*yes\.sum\s*\(\s*\))(?=[\s\S]*\(\s*yes\s*&\s*passed\s*\)\.sum\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Divide by yes.sum(), the number who trained."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "conditional chance: Pandas table",
    "ref": {
      "title": "Pandas table counts",
      "text": "A DataFrame puts rows in named columns. crosstab(df[\"studied\"], df[\"passed\"]) counts every group: rows studied yes/no, columns passed False/True.",
      "code": "df = pd.DataFrame({\"studied\": studied, \"passed\": passed})\ntable = pd.crosstab(df[\"studied\"], df[\"passed\"])\nprint(table)",
      "line": "A DataFrame puts rows in named columns"
    },
    "lesson": {
      "lead": "Pandas can build the table for you. Put the two columns in a DataFrame, then crosstab counts every studied/passed pair.",
      "steps": [
        "Import pandas as pd.",
        "Put studied and passed in a DataFrame.",
        "Cross-tabulate the two columns to see the counts."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(7)\nstudied = rng.choice([\"yes\", \"no\"], size=200, p=[0.5, 0.5])\npassed = np.where(studied == \"yes\", rng.random(200) < 0.8, rng.random(200) < 0.4)\ndf = pd.DataFrame({\"studied\": studied, \"passed\": passed})\ntable = pd.crosstab(df[\"studied\"], df[\"passed\"])\nprint(table)",
      "tip": "Read the table by row. The yes row shows how many studied learners failed and passed. The no row shows the same for learners who did not study.",
      "output": "passed   False  True \nstudied              \nno          69     37\nyes         22     72"
    },
    "task": "Make {{v:rng}} with seed {{n:9}} and build the same {{n:300}} rows as the last lesson: {{v:trained}} from [{{s:\"yes\"}}, {{s:\"no\"}}] with probabilities [{{n:0.6}}, {{n:0.4}}], and {{v:passed}} with {{fn:np.where}} using chances {{n:0.75}} for trained and {{n:0.35}} for others. Make {{v:coins}} with columns {{s:\"trained\"}} and {{s:\"passed\"}}, then print the table from {{fn:pd.crosstab}}:\n{{out:passed false true\\ntrained\\nno 79 44\\nyes 39 138}}.",
    "expected": "passed false true\ntrained\nno 79 44\nyes 39 138",
    "hint": "Build the same DataFrame with seed 9, run pd.crosstab on the trained and passed columns, and print the table.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*9\s*\))(?=[\s\S]*\btrained\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*size\s*=\s*300)(?=[\s\S]*p\s*=\s*\[\s*0\.6\s*,\s*0\.4\s*\])(?=[\s\S]*np\.where\s*\(\s*trained\s*==\s*["']yes["']\s*,\s*rng\.random\s*\(\s*300\s*\)\s*<\s*0\.75\s*,\s*rng\.random\s*\(\s*300\s*\)\s*<\s*0\.35\s*\))(?=[\s\S]*\bcoins\s*=\s*pd\.DataFrame)(?=[\s\S]*pd\.crosstab\s*\(\s*coins\s*\[\s*["']trained["']\s*\]\s*,\s*coins\s*\[\s*["']passed["']\s*\]\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Count the groups with pd.crosstab(...)."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "conditional chance: filter",
    "ref": {
      "title": "Pandas filter for chance",
      "text": "mean() of a True/False column. The mean of True/False is the share that are True, so it is the chance.",
      "code": "some = df[df[\"studied\"] == \"yes\"]\nchance = some[\"passed\"].mean()\nprint(round(chance, 3))",
      "line": "Mean() of a True/False column"
    },
    "lesson": {
      "lead": "Instead of reading a table, filter the DataFrame to one group and take the mean of passed. True counts as 1 and False as 0, so the mean is the share that passed.",
      "steps": [
        "Build the same DataFrame with seed 7.",
        "Filter to rows where studied is yes.",
        "Print the mean of passed in that group."
      ],
      "code": "import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(7)\nstudied = rng.choice([\"yes\", \"no\"], size=200, p=[0.5, 0.5])\npassed = np.where(studied == \"yes\", rng.random(200) < 0.8, rng.random(200) < 0.4)\nspinners = pd.DataFrame({\"studied\": studied, \"passed\": passed})\nsome = spinners[spinners[\"studied\"] == \"yes\"]\nprint(\"studied rows:\", len(some))\nprint(\"pass chance:\", round(some[\"passed\"].mean(), 3))\nprint(\"all rows chance:\", round(spinners[\"passed\"].mean(), 3))",
      "tip": "The filtered chance (about 0.8) is higher than the chance across all rows. The condition changes the group you look at.",
      "output": "studied rows: 94\npass chance: 0.766\nall rows chance: 0.545"
    },
    "task": "Make {{v:rng}} with seed {{n:9}} and build the same {{v:trained}} and {{v:passed}} values as the last two lessons, then make {{v:cards}} with columns {{s:\"trained\"}} and {{s:\"passed\"}}. Filter to trained rows with {{v:cards}} and store them in {{v:some}}. Print the number of trained rows, the rounded pass chance in those rows, and the rounded pass chance across all rows:\n{{out:trained rows: 177\npass chance: 0.78\nall rows chance: 0.607}}.",
    "expected": "trained rows: 177\npass chance: 0.78\nall rows chance: 0.607",
    "hint": "Build trained and passed with seed 9, make cards = pd.DataFrame({\"trained\": trained, \"passed\": passed}), filter with cards[cards[\"trained\"] == \"yes\"], then print len(some), some[\"passed\"].mean() and cards[\"passed\"].mean() rounded to 3 decimals.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*9\s*\))(?=[\s\S]*\btrained\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*size\s*=\s*300)(?=[\s\S]*p\s*=\s*\[\s*0\.6\s*,\s*0\.4\s*\])(?=[\s\S]*np\.where\s*\(\s*trained\s*==\s*["']yes["']\s*,\s*rng\.random\s*\(\s*300\s*\)\s*<\s*0\.75\s*,\s*rng\.random\s*\(\s*300\s*\)\s*<\s*0\.35\s*\))(?=[\s\S]*\bpassed\s*=\s*np\.where)(?=[\s\S]*\bcards\s*=\s*pd\.DataFrame)(?=[\s\S]*\bsome\s*=\s*cards\s*\[\s*cards\s*\[\s*["']trained["']\s*\]\s*==\s*["']yes["']\s*\])(?=[\s\S]*some\s*\[\s*["']passed["']\s*\]\.mean\s*\(\s*\))(?=[\s\S]*cards\s*\[\s*["']passed["']\s*\]\.mean\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Filter rows with cards[cards[\"trained\"] == \"yes\"]."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "your own expected value",
    "ref": {
      "title": "expected value by hand",
      "text": "A prize game pays 0, 10 or 20 with chances 0.5, 0.3 and 0.2. The expected value is what one play is worth on average over many plays.",
      "code": "expected = 0 * 0.5 + 10 * 0.3 + 20 * 0.2\nprint(expected)   # 7.0",
      "line": "A prize game pays 0, 10 or 20 with chances 0.5, 0.3 and 0.2"
    },
    "lesson": {
      "lead": "A prize game pays 0, 10 or 20 with chances 0.5, 0.3 and 0.2. The expected value is what one play is worth on average over many plays.",
      "steps": [
        "Multiply each prize by its chance.",
        "Add the three products.",
        "Print the expected value. It does not need to be a prize you can win."
      ],
      "code": "import numpy as np\nvalues = [0, 10, 20]\nprobs = [0.5, 0.3, 0.2]\nexpected = values[0] * probs[0] + values[1] * probs[1] + values[2] * probs[2]\nprint(\"expected:\", expected)\nprint(\"chances sum to:\", sum(probs))",
      "tip": "The expected value can be a number that never shows up on one play. It is the long-run average per play.",
      "output": "expected: 7.0\nchances sum to: 1.0"
    },
    "task": "Set {{v:values}} = [{{n:10}}, {{n:20}}, {{n:30}}] and {{v:chances}} = [{{n:0.2}}, {{n:0.5}}, {{n:0.3}}]. Print {{v:values}} after {{s:\"values:\"}} and {{v:chances}} after {{s:\"chances:\"}}, check that {{v:chances}} sum to {{n:1}} after {{s:\"chances sum to 1:\"}}, multiply each value by its chance, and print the expected value after {{s:\"expected:\"}}: {{out:values: [10, 20, 30]\\nchances: [0.2, 0.5, 0.3]\\nchances sum to 1: true\\nexpected: 21.0}}.",
    "expected": "values: [10, 20, 30]\nchances: [0.2, 0.5, 0.3]\nchances sum to 1: true\nexpected: 21.0",
    "hint": "Set values and chances, print the lists and sum(chances) == 1, add value * chance for each pair, then print the expected value.",
    "intro": "Pick your own values and chances and find the expected value.",
    "require": {
      "re": /(?=[\s\S]*\bvalues\s*=\s*\[)(?=[\s\S]*\bchances\s*=\s*\[)(?=[\s\S]*sum\s*\(\s*chances\s*\))(?=[\s\S]*\*)(?=[\s\S]*print\s*\()/,
      "message": "Check the chance sum, the products and the expected value."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "expected value by simulation",
    "ref": {
      "title": "expected value simulation",
      "text": "mean(). The result lands close to the expected value you found by hand.",
      "code": "plays = rng.choice([0, 10, 20], size=10000, p=[0.5, 0.3, 0.2])\nprint(plays.mean())   # near 7",
      "line": "Mean()"
    },
    "lesson": {
      "lead": "Now let the computer play the game 10,000 times and average the prizes. The average should land near the 7 you worked out by hand.",
      "steps": [
        "Choose 10,000 prizes with their chances p=probs.",
        "Take the mean of the 10,000 plays.",
        "Compare it with the expected value by hand."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nreels = [0, 10, 20]\nprobs = [0.5, 0.3, 0.2]\nplays = rng.choice(reels, size=10000, p=probs)\nprint(\"simulated mean:\", round(plays.mean(), 3))\nprint(\"expected by hand:\", 7.0)",
      "tip": "The simulated mean is close to 7 but not always exactly 7. A thousand or more trials make it steadier.",
      "output": "simulated mean: 7.07\nexpected by hand: 7.0"
    },
    "task": "Set {{v:seed}} = {{n:8}}, {{v:tokens}} = [{{n:5}}, {{n:15}}, {{n:25}}], {{v:probs}} = [{{n:0.4}}, {{n:0.4}}, {{n:0.2}}], {{v:plays_size}} = {{n:10000}} and {{v:places}} = {{n:3}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}. Simulate {{v:plays}} with {{fn:rng.choice}} on {{v:tokens}} for size {{v:plays_size}} and pass the chances with {{s:\"p\"}} set to {{v:probs}}. Print the simulated mean rounded to {{v:places}} decimals and the by-hand expected value: {{out:simulated mean: 13.104\\nexpected by hand: 13.0}}.",
    "expected": "simulated mean: 13.104\nexpected by hand: 13.0",
    "hint": "Set seed, tokens, probs, plays_size and places, simulate plays with rng.choice(tokens, size=plays_size, p=probs), add token * chance for the hand value, then print both lines.",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\btokens\s*=\s*\[)(?=[\s\S]*\bprobs\s*=\s*\[)(?=[\s\S]*\bplays_size\s*=\s*\d)(?=[\s\S]*\bplaces\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*\bplays\s*=\s*rng\.choice\s*\(\s*tokens\s*,\s*size\s*=\s*plays_size\s*,\s*p\s*=\s*probs\s*\))(?=[\s\S]*plays\.mean\s*\(\s*\))(?=[\s\S]*round\s*\()(?=[\s\S]*\*)(?=[\s\S]*print\s*\()/,
      "message": "Pass the chances to choice with p=probs and print the mean and hand value."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "renewal table and prize draw",
    "intro": "Pick your own chances to build a renewal table, then choose prizes and simulate a draw.",
    "task": "Set {{v:seed}} = {{n:12}}, {{v:people}} = {{n:240}}, {{v:member_chance}} = {{n:0.7}}, {{v:renew_yes}} = {{n:0.8}}, {{v:renew_no}} = {{n:0.3}}, {{v:prizes}} = [{{n:0}}, {{n:10}}, {{n:20}}], {{v:probs}} = [{{n:0.5}}, {{n:0.3}}, {{n:0.2}}], {{v:plays_size}} = {{n:6000}} and {{v:near_margin}} = {{n:0.15}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}. Choose {{v:member}} for {{v:people}} people from [{{s:\"yes\"}}, {{s:\"no\"}}] with chances {{v:member_chance}} and one minus it. Use {{fn:np.where}} to make {{v:renewed}}: members renew with chance {{v:renew_yes}} and others with chance {{v:renew_no}}. Make {{v:df}} with columns {{s:\"member\"}} and {{s:\"renewed\"}} and print the table from {{fn:pd.crosstab}}. Print the rounded renewal chance for members, for non-members and their gap. Then compute the by-hand expected value from {{v:prizes}} and {{v:probs}}, simulate {{v:plays_size}} plays with {{fn:rng.choice}} and {{s:\"p\"}} set to {{v:probs}}, and print the rounded expected value, the rounded simulated mean and whether it is within {{v:near_margin}} of the hand value: {{out:renewed false true\\nmember\\nno 55 23\\nyes 29 133\\nmembers renew: 0.821\\nnon-members renew: 0.295\\ngap: 0.526\\nexpected: 7.0\\nsimulated: 6.973\\nnear hand: true}}.",
    "expected": "renewed false true\nmember\nno 55 23\nyes 29 133\nmembers renew: 0.821\nnon-members renew: 0.295\ngap: 0.526\nexpected: 7.0\nsimulated: 6.973\nnear hand: true",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\bpeople\s*=\s*\d)(?=[\s\S]*\bmember_chance\s*=\s*\d)(?=[\s\S]*\brenew_yes\s*=\s*\d)(?=[\s\S]*\brenew_no\s*=\s*\d)(?=[\s\S]*\bprizes\s*=\s*\[)(?=[\s\S]*\bprobs\s*=\s*\[)(?=[\s\S]*\bplays_size\s*=\s*\d)(?=[\s\S]*\bnear_margin\s*=\s*\d)(?=[\s\S]*pd\.crosstab\s*\()(?=[\s\S]*np\.where\s*\()(?=[\s\S]*rng\.choice\s*\(\s*prizes\s*,\s*size\s*=\s*plays_size\s*,\s*p\s*=\s*probs\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Build the table with pd.crosstab, then simulate prize plays with size=plays_size and p=probs."
    },
    "hint": "Set all inputs, make member and renewed with np.where, build df, print pd.crosstab, filter member groups for the renewal chances and gap, compute the hand expected value from prizes and probs, simulate plays with p=probs, then print both means and the near check."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "a thousand trials",
    "ref": {
      "title": "thousand-trial simulation",
      "text": "sum(); share = count / len(trials).",
      "code": "trials = rng.random(1000) < 0.3\ncount = trials.sum()\nshare = count / len(trials)\nprint(count, round(share, 3))",
      "line": "Sum(); share = count / len(trials)"
    },
    "lesson": {
      "lead": "A bus is late on 30% of days. Simulate 1000 days by drawing 1000 decimals and checking which are under 0.3. Count the late days, then divide by the trials.",
      "steps": [
        "Draw 1000 decimals and compare with 0.3.",
        "Count the True results.",
        "Divide the count by 1000 for the share."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\ntrials = rng.random(1000) < 0.3\ncount = trials.sum()\nprint(\"late days:\", count)\nprint(\"trials:\", len(trials))\nprint(\"late share:\", round(count / len(trials), 3))",
      "tip": "This is the whole simulation pattern: draw trials, count the event, divide by the number of trials. The share lands near 0.3.",
      "output": "late days: 307\ntrials: 1000\nlate share: 0.307"
    },
    "task": "Set {{v:seed}} = {{n:11}}, {{v:count}} = {{n:1000}}, {{v:chance}} = {{n:0.25}} and {{v:places}} = {{n:3}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}} and set {{v:trials}} to {{fn:rng.random}} for {{v:count}} days, comparing each number with {{v:chance}} for a late day. Count the late days and print the count, total trials and rounded share: {{out:late days: 261\\ntrials: 1000\\nlate share: 0.261}}.",
    "expected": "late days: 261\ntrials: 1000\nlate share: 0.261",
    "hint": "Set seed, count, chance and places, draw trials = rng.random(count) < chance, sum the True values, then print the count, len(trials) and round(late / len(trials), places).",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\bcount\s*=\s*\d)(?=[\s\S]*\bchance\s*=\s*\d)(?=[\s\S]*\bplaces\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.random\s*\(\s*count\s*\)\s*<\s*chance)(?=[\s\S]*sum\s*\(\s*\))(?=[\s\S]*len\s*\(\s*trials\s*\))(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Divide the late count by len(trials) and round to places."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "one test, 90 out of 100",
    "ref": {
      "title": "one test at 90 percent",
      "text": "sum().",
      "code": "answers = rng.random(100) < 0.9\nright = answers.sum()\nprint(right, \"right of\", len(answers))",
      "line": "Sum()"
    },
    "lesson": {
      "lead": "A learner gets each question right with chance 0.9. One test has 100 questions. Simulate the test, count the right answers and see the score.",
      "steps": [
        "Draw 100 decimals and compare with 0.9 for right answers.",
        "Count right answers with .sum().",
        "Print the right count and the share."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\nanswers = rng.random(100) < 0.9\nright = answers.sum()\nprint(\"right:\", right, \"of\", len(answers))\nprint(\"score share:\", right / len(answers))",
      "tip": "One test lands near 90 right, but it can be a few above or below. The chance is per question, not a guarantee for one test.",
      "output": "right: 92 of 100\nscore share: 0.92"
    },
    "task": "Set {{v:seed}} = {{n:8}}, {{v:question_count}} = {{n:100}}, {{v:chance}} = {{n:0.9}} and {{v:places}} = {{n:3}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}. Draw {{v:question_count}} random numbers with {{fn:rng.random}}, compare each with {{v:chance}} for a right answer, and count the ones below {{v:chance}}. Print the right count, the total questions and the rounded score share: {{out:right: 93\nquestions: 100\nscore share: 0.93}}.",
    "expected": "right: 93\nquestions: 100\nscore share: 0.93",
    "hint": "Set seed, question_count, chance and places, draw answers = rng.random(question_count) < chance, sum the True values, then print the right count, len(answers) and the rounded share.",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\bquestion_count\s*=\s*\d)(?=[\s\S]*\bchance\s*=\s*\d)(?=[\s\S]*\bplaces\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.random\s*\(\s*question_count\s*\))(?=[\s\S]*<\s*chance)(?=[\s\S]*sum\s*\(\s*\))(?=[\s\S]*len\s*\()(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Simulate your test with rng.random() and print the right count, total and share."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "ten thousand tries at 90 percent",
    "ref": {
      "title": "ten thousand tries",
      "text": "One test of 100 can wobble. Now try 10,000 right-or-wrong attempts at 90% and count how many are right. The share should sit very close to 0.9.",
      "code": "tries = rng.random(10000) < 0.9\nright = tries.sum()\nshare = right / len(tries)\nprint(right, round(share, 3))",
      "line": "One test of 100 can wobble"
    },
    "lesson": {
      "lead": "One test of 100 can wobble. Now try 10,000 right-or-wrong attempts at 90% and count how many are right. The share should sit very close to 0.9.",
      "steps": [
        "Draw 10,000 decimals and compare with 0.9.",
        "Count the right ones with .sum().",
        "Divide by 10,000 and check it is near 0.9."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\ntries = rng.random(10000) < 0.9\nright = tries.sum()\nprint(\"right:\", right)\nprint(\"tries:\", len(tries))\nprint(\"share:\", round(right / len(tries), 3))\nprint(\"close to 0.9:\", abs(right / len(tries) - 0.9) < 0.01)",
      "tip": "Many tries make the share steady. 10,000 tries at 90% land very close to 9000 right.",
      "output": "right: 8958\ntries: 10000\nshare: 0.896\nclose to 0.9: True"
    },
    "task": "Set {{v:seed}} = {{n:9}}, {{v:count}} = {{n:10000}}, {{v:chance}} = {{n:0.75}}, {{v:window}} = {{n:0.01}} and {{v:places}} = {{n:3}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}} and set {{v:tries}} to {{fn:rng.random}} for {{v:count}} attempts, comparing each with {{v:chance}}. Count the right tries and print the count, tries, rounded share, and whether the share is within {{v:window}} of {{v:chance}}: {{out:right: 7500\ntries: 10000\nshare: 0.75\nclose to 0.75: true}}.",
    "expected": "right: 7500\ntries: 10000\nshare: 0.75\nclose to 0.75: true",
    "hint": "Set seed, count, chance, window and places, draw tries = rng.random(count) < chance, count the True values, print count, len(tries), rounded share and the close check with abs(share - chance) < window.",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\bcount\s*=\s*\d)(?=[\s\S]*\bchance\s*=\s*\d)(?=[\s\S]*\bwindow\s*=\s*\d)(?=[\s\S]*\bplaces\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.random\s*\(\s*count\s*\)\s*<\s*chance)(?=[\s\S]*sum\s*\(\s*\))(?=[\s\S]*len\s*\(\s*tries\s*\))(?=[\s\S]*abs\s*\(\s*share\s*-\s*chance\s*\)\s*<\s*window)(?=[\s\S]*round\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use rng.random(count) < chance and check abs(share - chance) < window."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "noise: a sample and a population",
    "ref": {
      "title": "sample versus population",
      "text": "A sample is a small part you measure; the population is the whole group. A small sample mean jumps around the true population mean because of random noise.",
      "code": "population = rng.integers(40, 101, size=10000)\nsmall = rng.choice(population, size=10)\nbig = rng.choice(population, size=1000)",
      "line": "A sample is a small part you measure; the population is the whole group"
    },
    "lesson": {
      "lead": "Imagine 10,000 test scores. You cannot see them all, so you pick a few. A sample of 10 can miss the true mean; a sample of 1000 lands much closer.",
      "steps": [
        "Make a population of 10,000 scores.",
        "Take a small sample of 10 and a big sample of 1000.",
        "Compare each sample mean with the population mean."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\npopulation = rng.integers(40, 101, size=10000)\nsmall = rng.choice(population, size=10)\nbig = rng.choice(population, size=1000)\ntrue_mean = population.mean()\nprint(\"population mean:\", round(true_mean, 2))\nprint(\"small sample mean:\", round(small.mean(), 2))\nprint(\"big sample mean:\", round(big.mean(), 2))\nprint(\"big closer:\", abs(big.mean() - true_mean) < abs(small.mean() - true_mean))",
      "tip": "Noise is the gap between a sample result and the true value. More data means less noise, so the big sample sits closer.",
      "output": "population mean: 69.97\nsmall sample mean: 68.4\nbig sample mean: 69.9\nbig closer: True"
    },
    "task": "Set {{v:seed}} = {{n:8}}, {{v:low}} = {{n:50}}, {{v:high}} = {{n:111}}, {{v:pop_size}} = {{n:12000}}, {{v:small_size}} = {{n:12}}, {{v:big_size}} = {{n:800}} and {{v:places}} = {{n:2}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}} and make {{v:population}} with {{fn:rng.integers}} from {{v:low}} up to but not including {{v:high}}, size {{v:pop_size}}. Take {{v:small}} with size {{v:small_size}} and {{v:big}} with size {{v:big_size}} using {{fn:rng.choice}}. Set {{v:true_mean}} to the population mean. Print the population mean, small sample mean and big sample mean rounded to {{v:places}} decimals, and whether the big sample is closer: {{out:population mean: 80.27\nsmall sample mean: 75.58\nbig sample mean: 80.33\nbig closer: true}}.",
    "expected": "population mean: 80.27\nsmall sample mean: 75.58\nbig sample mean: 80.33\nbig closer: true",
    "hint": "Set the seed, range, sizes and places, build the population with rng.integers, take small and big samples with rng.choice, then print the means rounded to places and the closer check.",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\blow\s*=\s*\d)(?=[\s\S]*\bhigh\s*=\s*\d)(?=[\s\S]*\bpop_size\s*=\s*\d)(?=[\s\S]*\bsmall_size\s*=\s*\d)(?=[\s\S]*\bbig_size\s*=\s*\d)(?=[\s\S]*\bplaces\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*\bpopulation\s*=\s*rng\.integers\s*\(\s*low\s*,\s*high\s*,\s*size\s*=\s*pop_size\s*\))(?=[\s\S]*\bsmall\s*=\s*rng\.choice\s*\(\s*population\s*,\s*size\s*=\s*small_size\s*\))(?=[\s\S]*\bbig\s*=\s*rng\.choice\s*\(\s*population\s*,\s*size\s*=\s*big_size\s*\))(?=[\s\S]*\btrue_mean\s*=\s*population\.mean\s*\(\s*\))(?=[\s\S]*small\.mean\s*\(\s*\))(?=[\s\S]*big\.mean\s*\(\s*\)\s*-\s*true_mean)(?=[\s\S]*print\s*\()/,
      "message": "Take one small sample and one big sample with rng.choice and compare them with the population mean."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "more noise with small samples",
    "ref": {
      "title": "sample mean spread",
      "text": "Take many samples and look at the spread of their means. Small samples of 10 give widely spread means; big samples of 500 give tightly packed means.",
      "code": "for hands in range(200):\n    small_means.append(rng.choice(population, size=10).mean())\n    big_means.append(rng.choice(population, size=500).mean())",
      "line": "Take many samples and look at the spread of their means"
    },
    "lesson": {
      "lead": "One sample only tells part of the story. Take 200 samples of size 10 and 200 samples of size 500. The small-sample means are spread wide; the big-sample means are packed tight.",
      "steps": [
        "Loop 200 times and record a mean from size 10 and a mean from size 500.",
        "Compute .std() of each list of means.",
        "Check which spread is wider."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\npopulation = rng.integers(40, 101, size=100000)\nsmall_means = []\nbig_means = []\nfor decks in range(200):\n    small_means.append(rng.choice(population, size=10).mean())\n    big_means.append(rng.choice(population, size=500).mean())\nsmall_means = np.array(small_means)\nbig_means = np.array(big_means)\nprint(\"small spread:\", round(small_means.std(), 3))\nprint(\"big spread:\", round(big_means.std(), 3))\nprint(\"small is wider:\", small_means.std() > big_means.std())",
      "tip": "Small samples give noisy means with a wide spread. Big samples give steadier means with a narrow spread. More data means less noise.",
      "output": "small spread: 5.465\nbig spread: 0.805\nsmall is wider: True"
    },
    "task": "Make {{v:rng}} with seed {{n:11}} and {{v:population}} with {{fn:rng.integers}} from {{n:50}} to {{n:111}}, size {{n:80000}}. Loop {{n:150}} times collecting the mean of a sample of size {{n:8}} into {{v:small_means}} and a sample of size {{n:400}} into {{v:big_means}}. Convert both to arrays and print their rounded spreads and whether the small spread is wider:\n{{out:small spread: 5.625\\nbig spread: 0.837\\nsmall is wider: true}}.",
    "expected": "small spread: 5.625\nbig spread: 0.837\nsmall is wider: true",
    "hint": "Loop 150 times collecting size 8 and size 400 means with seed 11, convert to arrays, and print each std rounded to 3 decimals plus the wider check.",
    "require": {
      "re": /\.std\s*\(\s*\)/,
      "message": "Measure the spread of the means with .std()."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "parcel trials and sample spread",
    "intro": "Pick your own trial sizes, chances and samples, then compare the spread of small and big samples.",
    "task": "Set {{v:seed}} = {{n:11}}, {{v:late_size}} = {{n:600}}, {{v:late_chance}} = {{n:0.2}}, {{v:tries_size}} = {{n:1200}}, {{v:right_chance}} = {{n:0.75}}, {{v:low}} = {{n:10}}, {{v:high}} = {{n:51}}, {{v:pop_size}} = {{n:6000}}, {{v:small_size}} = {{n:8}}, {{v:big_size}} = {{n:200}} and {{v:rounds}} = {{n:100}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}. Draw {{v:late}} from {{fn:rng.random}} for {{v:late_size}} parcels and compare with {{v:late_chance}}; print the rounded late share. Draw {{v:hits}} from {{fn:rng.random}} for {{v:tries_size}} tries and compare with {{v:right_chance}}; print the right count and rounded share. Make {{v:population}} with {{fn:rng.integers}} from {{v:low}} up to {{v:high}}, size {{v:pop_size}}. Take a small sample of {{v:small_size}} and a big sample of {{v:big_size}} with {{fn:rng.choice}}, print the rounded population mean, then the rounded gap of each sample from that mean. Loop {{v:rounds}} times collecting means from small samples into {{v:small_means}} and big samples into {{v:big_means}}. Print both rounded spreads and whether the small spread is wider: {{out:late share: 0.217\nright: 919\nright share: 0.766\npopulation mean: 30.13\nsmall gap: 6.01\nbig gap: 0.77\nsmall spread: 4.29\nbig spread: 0.821\nsmall wider: true}}.",
    "expected": "late share: 0.217\nright: 919\nright share: 0.766\npopulation mean: 30.13\nsmall gap: 6.01\nbig gap: 0.77\nsmall spread: 4.29\nbig spread: 0.821\nsmall wider: true",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\blate_size\s*=\s*\d)(?=[\s\S]*\blate_chance\s*=\s*\d)(?=[\s\S]*\btries_size\s*=\s*\d)(?=[\s\S]*\bright_chance\s*=\s*\d)(?=[\s\S]*\blow\s*=\s*\d)(?=[\s\S]*\bhigh\s*=\s*\d)(?=[\s\S]*\bpop_size\s*=\s*\d)(?=[\s\S]*\bsmall_size\s*=\s*\d)(?=[\s\S]*\bbig_size\s*=\s*\d)(?=[\s\S]*\brounds\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*rng\.random\s*\(\s*late_size\s*\))(?=[\s\S]*rng\.random\s*\(\s*tries_size\s*\))(?=[\s\S]*rng\.integers\s*\(\s*low\s*,\s*high\s*,\s*size\s*=\s*pop_size\s*\))(?=[\s\S]*rng\.choice\s*\(\s*population\s*,\s*size\s*=\s*small_size\s*\))(?=[\s\S]*rng\.choice\s*\(\s*population\s*,\s*size\s*=\s*big_size\s*\))(?=[\s\S]*range\s*\(\s*rounds\s*\))(?=[\s\S]*(?:\.std\s*\(\s*\)|np\.std\s*\())(?=[\s\S]*print\s*\()/,
      "message": "Use rng.random for both trial sets, rng.integers and rng.choice for samples, and std for the spreads."
    },
    "hint": "Set all inputs, draw late and hits with rng.random, build the population with rng.integers, take samples with rng.choice, loop rounds to collect means, then print all nine lines."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "a sample that is not fair",
    "ref": {
      "title": "bias: an unfair sample",
      "text": "Bias is when a sample does not look like the population. Taking only the first rows of a sorted list, population[:30], gives a sample that is too low.",
      "code": "population = np.repeat(np.arange(40, 101), 200)\nunfair = population[:30]\nprint(unfair.mean())   # 40.0, not 70",
      "line": "Bias is when a sample does not look like the population"
    },
    "lesson": {
      "lead": "Now the scores are sorted from low to high. Taking the first 30 rows is easy, but it is not a fair sample: it takes only the lowest scores.",
      "steps": [
        "Make a sorted population: each score 40 to 100 repeated 200 times.",
        "Take the first 30 rows as the sample.",
        "Compare its mean with the true population mean."
      ],
      "code": "import numpy as np\npopulation = np.repeat(np.arange(40, 101), 200)\nunfair = population[:30]\nprint(\"true mean:\", population.mean())\nprint(\"unfair mean:\", unfair.mean())\nprint(\"gap:\", population.mean() - unfair.mean())",
      "tip": "This gap is bias, not noise. More rows from the same unfair part will not fix it. The sample must be picked fairly.",
      "output": "true mean: 70.0\nunfair mean: 40.0\ngap: 30.0"
    },
    "task": "Set {{v:low}} = {{n:50}}, {{v:high}} = {{n:111}}, {{v:repeat}} = {{n:150}} and {{v:unfair_n}} = {{n:40}}. Set {{v:population}} to {{fn:np.repeat}} of {{fn:np.arange}} from {{v:low}} to {{v:high}}, each value repeated {{v:repeat}} times. Take the first {{v:unfair_n}} rows as {{v:unfair}}. Print the true mean, the unfair mean and their gap: {{out:true mean: 80.0\nunfair mean: 50.0\ngap: 30.0}}.",
    "expected": "true mean: 80.0\nunfair mean: 50.0\ngap: 30.0",
    "hint": "Set low, high, repeat and unfair_n, build the sorted population, slice the first unfair_n rows, and print the true mean, unfair mean and gap.",
    "require": {
      "re": /(?=[\s\S]*\blow\s*=\s*\d)(?=[\s\S]*\bhigh\s*=\s*\d)(?=[\s\S]*\brepeat\s*=\s*\d)(?=[\s\S]*\bunfair_n\s*=\s*\d)(?=[\s\S]*\bpopulation\s*=\s*np\.repeat\s*\(\s*np\.arange\s*\(\s*low\s*,\s*high\s*\)\s*,\s*repeat\s*\))(?=[\s\S]*\bunfair\s*=\s*population\s*\[\s*:\s*unfair_n\s*\])(?=[\s\S]*population\.mean\s*\(\s*\))(?=[\s\S]*unfair\.mean\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Take the unfair sample with population[:unfair_n] and print both means and the gap."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "a histogram of sample means",
    "ref": {
      "title": "histogram of sample means",
      "text": "Each sample mean is one number. Take 300 fair samples of size 30 and draw a histogram of their means. Most means pile up near the true mean.",
      "code": "for draws in range(300):\n    means.append(rng.choice(population, size=30).mean())\nplt.hist(means, bins=20)\nplt.savefig(\"means-hist.png\")",
      "line": "Each sample mean is one number"
    },
    "lesson": {
      "lead": "Each sample mean is one number. Take 300 fair samples of size 30 and draw a histogram of their means. Most means pile up near the true mean.",
      "steps": [
        "Loop 300 times and record the mean of a sample of 30.",
        "Draw a histogram of the means with plt.hist().",
        "Save it as means-hist.png."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(7)\npopulation = rng.integers(40, 101, size=100000)\nmeans = []\nfor rounds in range(300):\n    means.append(rng.choice(population, size=30).mean())\nplt.figure()\nplt.hist(means, bins=20)\nplt.savefig(\"means-hist.png\")\nplt.close()\nprint(\"true mean:\", round(population.mean(), 2))\nprint(\"mean of sample means:\", round(np.mean(means), 2))\nprint(\"saved means-hist.png\")",
      "tip": "The histogram shows the noise: the sample means spread around the true mean, mostly in one pile near it.",
      "output": "true mean: 70.06\nmean of sample means: 69.98\nsaved means-hist.png"
    },
    "task": "Make {{v:rng}} with seed {{n:11}} and {{v:population}} with {{fn:rng.integers}} from {{n:50}} to {{n:111}}, size {{n:80000}}. Loop {{n:250}} times collecting the mean of a sample of size {{n:25}} into {{v:means}}. Draw a histogram of {{v:means}} with {{n:20}} bins, save it as {{s:\"means-hist.png\"}}, and close it. Print the true mean and the mean of the sample means rounded to {{n:2}} decimals, and the saved receipt:\n{{out:true mean: 80.04\\nmean of sample means: 80.38\\nsaved means-hist.png}}.",
    "expected": "true mean: 80.04\nmean of sample means: 80.38\nsaved means-hist.png",
    "hint": "With seed 11, loop 250 samples of size 25, draw plt.hist(means, bins=20), save means-hist.png, and print the true mean, mean of means and saved line.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*11\s*\))(?=[\s\S]*\bpopulation\s*=\s*rng\.integers\s*\(\s*50\s*,\s*111\s*,\s*size\s*=\s*80000\s*\))(?=[\s\S]*\bmeans\s*=\s*\[\s*\])(?=[\s\S]*range\s*\(\s*250\s*\))(?=[\s\S]*size\s*=\s*25)(?=[\s\S]*plt\.hist\s*\(\s*means\s*,\s*bins\s*=\s*20\s*\))(?=[\s\S]*plt\.savefig\s*\(\s*["']means-hist\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*np\.mean\s*\(\s*means\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Loop 250 samples, draw the histogram with plt.hist(), and save it with plt.savefig()."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "small and big side by side",
    "ref": {
      "title": "small and big histograms",
      "text": "subplots(1, 2). Small samples of 10 give a wide pile of means; big samples of 500 give a narrow pile around the same true mean.",
      "code": "fig, axes = plt.subplots(1, 2)\naxes[0].hist(small_means, bins=15)\naxes[1].hist(big_means, bins=15)\nfig.savefig(\"means-side.png\")",
      "line": "Subplots(1, 2)"
    },
    "lesson": {
      "lead": "Draw both histograms on one picture. The left panel shows means from samples of 10; the right panel shows means from samples of 500. Same population, different noise.",
      "steps": [
        "Collect 300 means from size 10 and 300 means from size 500.",
        "Draw the two histograms on one figure with plt.subplots(1, 2).",
        "Save it as means-side.png and compare the spreads."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(7)\npopulation = rng.integers(40, 101, size=100000)\nsmall_means = []\nbig_means = []\nfor flips in range(300):\n    small_means.append(rng.choice(population, size=10).mean())\n    big_means.append(rng.choice(population, size=500).mean())\nfig, axes = plt.subplots(1, 2)\naxes[0].hist(small_means, bins=15)\naxes[1].hist(big_means, bins=15)\nfig.savefig(\"means-side.png\")\nplt.close(fig)\nprint(\"small spread:\", round(np.std(small_means), 2))\nprint(\"big spread:\", round(np.std(big_means), 2))\nprint(\"saved means-side.png\")",
      "tip": "Both piles are centered near the true mean, but the small-sample pile is wide and the big-sample pile is narrow. More data cuts the noise.",
      "output": "small spread: 5.51\nbig spread: 0.82\nsaved means-side.png"
    },
    "task": "Make {{v:rng}} with seed {{n:11}} and {{v:population}} with {{fn:rng.integers}} from {{n:50}} to {{n:111}}, size {{n:80000}}. Loop {{n:250}} times collecting means from samples of size {{n:8}} into {{v:small_means}} and size {{n:400}} into {{v:big_means}}. Use {{fn:plt.subplots}} for {{n:1}} row and {{n:2}} columns. Draw histograms with {{n:15}} bins on both axes, save the figure as {{s:\"means-side.png\"}}, and close it. Print both rounded spreads and the saved receipt:\n{{out:small spread: 5.91\\nbig spread: 0.86\\nsaved means-side.png}}.",
    "expected": "small spread: 5.91\nbig spread: 0.86\nsaved means-side.png",
    "hint": "Collect both sets of 250 means with seed 11, draw them on a 1-by-2 subplot with 15 bins each, save means-side.png, and print both spreads and the saved line.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*11\s*\))(?=[\s\S]*\bpopulation\s*=\s*rng\.integers\s*\(\s*50\s*,\s*111\s*,\s*size\s*=\s*80000\s*\))(?=[\s\S]*\bsmall_means\s*=\s*\[\s*\])(?=[\s\S]*\bbig_means\s*=\s*\[\s*\])(?=[\s\S]*range\s*\(\s*250\s*\))(?=[\s\S]*size\s*=\s*8\b)(?=[\s\S]*size\s*=\s*400\b)(?=[\s\S]*plt\.subplots\s*\(\s*1\s*,\s*2\s*\))(?=[\s\S]*bins\s*=\s*15)(?=[\s\S]*savefig\s*\(\s*["']means-side\.png["']\s*\))(?=[\s\S]*np\.std\s*\(\s*small_means\s*\))(?=[\s\S]*np\.std\s*\(\s*big_means\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use plt.subplots(1, 2), axes histograms, and fig.savefig()."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "a big sample can still be biased",
    "ref": {
      "title": "bias stays with big samples",
      "text": "A bigger sample reduces noise, but it does not remove bias. Taking the first 3000 rows of a sorted population gives a tight mean that is still far from the true mean.",
      "code": "biased_big = population[:3000]\nfair_big = rng.choice(population, size=3000)\nprint(biased_big.mean(), fair_big.mean())",
      "line": "A bigger sample reduces noise, but it does not remove bias"
    },
    "lesson": {
      "lead": "You might think more rows fix an unfair sample. Take 3000 of the first rows instead of 30. The sample is larger, but it still comes only from the low end.",
      "steps": [
        "Make the sorted population again.",
        "Take 3000 of the first rows, and a fair sample of 3000.",
        "Compare both means with the true mean."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\npopulation = np.repeat(np.arange(40, 101), 200)\nbiased_big = population[:3000]\nfair_big = rng.choice(population, size=3000)\ntrue_mean = population.mean()\nprint(\"true mean:\", true_mean)\nprint(\"biased big:\", biased_big.mean())\nprint(\"fair big:\", round(fair_big.mean(), 2))\nprint(\"bias stays:\", abs(biased_big.mean() - true_mean) > 5)",
      "tip": "The fair big sample sits close to the true mean. The biased big sample stays far away. Big fixes noise, not bias. Pick samples fairly.",
      "output": "true mean: 70.0\nbiased big: 47.0\nfair big: 70.46\nbias stays: True"
    },
    "task": "Set {{v:seed}} = {{n:11}}, {{v:low}} = {{n:50}}, {{v:high}} = {{n:111}}, {{v:repeat}} = {{n:150}}, {{v:biased_n}} = {{n:3600}} and {{v:fair_size}} = {{n:3600}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}} and {{v:population}} by repeating {{fn:np.arange}} from {{v:low}} to {{v:high}} each {{v:repeat}} times. Set {{v:biased_big}} to the first {{v:biased_n}} rows and {{v:fair_big}} to {{fn:rng.choice}} of size {{v:fair_size}} from the population. Print the true mean, biased big mean, rounded fair big mean, and whether the bias stays large: {{out:true mean: 80.0\nbiased big: 61.5\nfair big: 80.05\nbias stays: true}}.",
    "expected": "true mean: 80.0\nbiased big: 61.5\nfair big: 80.05\nbias stays: true",
    "hint": "Set the seed, range, repeat and sizes, build the sorted population, slice biased_n rows with population[:biased_n], draw fair_size fair rows with rng.choice, then print both means and the bias check with abs(gap) > 5.",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\blow\s*=\s*\d)(?=[\s\S]*\bhigh\s*=\s*\d)(?=[\s\S]*\brepeat\s*=\s*\d)(?=[\s\S]*\bbiased_n\s*=\s*\d)(?=[\s\S]*\bfair_size\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*\bpopulation\s*=\s*np\.repeat\s*\(\s*np\.arange\s*\(\s*low\s*,\s*high\s*\)\s*,\s*repeat\s*\))(?=[\s\S]*\bbiased_big\s*=\s*population\s*\[\s*:\s*biased_n\s*\])(?=[\s\S]*\bfair_big\s*=\s*rng\.choice\s*\(\s*population\s*,\s*size\s*=\s*fair_size\s*\))(?=[\s\S]*biased_big\.mean\s*\(\s*\))(?=[\s\S]*fair_big\.mean\s*\(\s*\))(?=[\s\S]*abs\s*\(\s*biased_big\.mean\s*\(\s*\)\s*-\s*true_mean\s*\)\s*>\s*5)(?=[\s\S]*print\s*\()/,
      "message": "Take the big biased sample with population[:biased_n] and compare with the true mean."
    }
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "biased slice fair draw",
    "intro": "Pick your own population, slice sizes and sample sizes to compare biased slices with a fair draw.",
    "task": "Set {{v:seed}} = {{n:11}}, {{v:low}} = {{n:40}}, {{v:high}} = {{n:101}}, {{v:repeat}} = {{n:200}}, {{v:slice_small}} = {{n:30}}, {{v:slice_big}} = {{n:3600}}, {{v:fair_size}} = {{n:3600}}, {{v:draw_size}} = {{n:100}}, {{v:rounds}} = {{n:120}}, {{v:sample_size}} = {{n:20}} and {{v:bins}} = {{n:15}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}, and make {{v:population}} by repeating {{fn:np.arange}} from {{v:low}} to {{v:high}}, each {{v:repeat}} times. Print the true mean, the unfair mean of the first {{v:slice_small}} rows, the biased big mean of the first {{v:slice_big}} rows, and the rounded fair big mean from {{fn:rng.choice}} with size {{v:fair_size}}. Set {{v:draws}} with {{fn:rng.integers}} from {{v:low}} to {{v:high}} for size {{v:draw_size}}, then loop {{v:rounds}} times collecting means from samples of size {{v:sample_size}} into {{v:means}}. Draw a histogram with {{v:bins}} bins, save it as {{s:\"fair-sample.png\"}}, close it, and print the saved receipt: {{out:true mean: 70.0\nunfair mean: 40.0\nbiased big: 48.5\nfair big: 70.05\nsaved fair-sample.png}}.",
    "expected": "true mean: 70.0\nunfair mean: 40.0\nbiased big: 48.5\nfair big: 70.05\nsaved fair-sample.png",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\blow\s*=\s*\d)(?=[\s\S]*\bhigh\s*=\s*\d)(?=[\s\S]*\brepeat\s*=\s*\d)(?=[\s\S]*\bslice_small\s*=\s*\d)(?=[\s\S]*\bslice_big\s*=\s*\d)(?=[\s\S]*\bfair_size\s*=\s*\d)(?=[\s\S]*\bdraw_size\s*=\s*\d)(?=[\s\S]*\brounds\s*=\s*\d)(?=[\s\S]*\bsample_size\s*=\s*\d)(?=[\s\S]*\bbins\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*np\.repeat\s*\(\s*np\.arange\s*\(\s*low\s*,\s*high\s*\)\s*,\s*repeat\s*\))(?=[\s\S]*population\s*\[\s*:\s*slice_small\s*\])(?=[\s\S]*population\s*\[\s*:\s*slice_big\s*\])(?=[\s\S]*rng\.integers\s*\(\s*low\s*,\s*high\s*,\s*size\s*=\s*draw_size\s*\))(?=[\s\S]*range\s*\(\s*rounds\s*\))(?=[\s\S]*rng\.choice\s*\(\s*draws\s*,\s*size\s*=\s*sample_size\s*\))(?=[\s\S]*plt\.hist\s*\(\s*means\s*,\s*bins\s*=\s*bins\s*\))(?=[\s\S]*savefig\s*\(\s*["']fair-sample\.png["']\s*\))(?=[\s\S]*plt\.close\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Slice population[:slice_small] and population[:slice_big], then draw and save a histogram with bins."
    },
    "hint": "Set all inputs, build the sorted population, print the true, unfair, biased big and rounded fair big means, draw rng.integers values, loop rounds to collect sample means, then draw and save the histogram with bins."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "the mean of many means",
    "ref": {
      "title": "mean of sample means",
      "text": "Average many sample means and you land close to the true population mean. mean(means) averages them all.",
      "code": "for spins in range(500):\n    means.append(rng.choice(population, size=50).mean())\nprint(np.mean(means))",
      "line": "Average many sample means and you land close to the true population mean"
    },
    "lesson": {
      "lead": "One sample mean can miss. Average the means of 500 samples and the misses cancel out. The average lands close to the true mean.",
      "steps": [
        "Make a population of 10,000 scores and take 500 samples of size 50.",
        "Store each sample mean in a list.",
        "Compare np.mean(means) with the true population mean."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\npopulation = rng.integers(40, 101, size=10000)\nmeans = []\nfor rolls in range(500):\n    means.append(rng.choice(population, size=50).mean())\ntrue_mean = population.mean()\nprint(\"true mean:\", round(true_mean, 2))\nprint(\"mean of means:\", round(np.mean(means), 2))\nprint(\"close:\", abs(np.mean(means) - true_mean) < 0.5)",
      "tip": "Averaging many sample means gives a steadier estimate of the true mean than any one sample.",
      "output": "true mean: 69.97\nmean of means: 69.98\nclose: True"
    },
    "task": "Make {{v:rng}} with seed {{n:11}} and {{v:population}} with {{fn:rng.integers}} from {{n:50}} to {{n:111}}, size {{n:8000}}. Loop {{n:400}} times collecting the mean of a sample of size {{n:40}} into {{v:means}}. Print the true mean and the mean of means rounded to {{n:2}} decimals, and whether the gap is less than {{n:0.5}}:\n{{out:true mean: 80.09\\nmean of means: 79.89\\nclose: true}}.",
    "expected": "true mean: 80.09\nmean of means: 79.89\nclose: true",
    "hint": "With seed 11, collect 400 means from samples of 40, then print the true mean, np.mean(means) and the close check.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*11\s*\))(?=[\s\S]*\bpopulation\s*=\s*rng\.integers\s*\(\s*50\s*,\s*111\s*,\s*size\s*=\s*8000\s*\))(?=[\s\S]*\bmeans\s*=\s*\[\s*\])(?=[\s\S]*range\s*\(\s*400\s*\))(?=[\s\S]*size\s*=\s*40\b)(?=[\s\S]*np\.mean\s*\(\s*means\s*\))(?=[\s\S]*abs\s*\(\s*np\.mean\s*\(\s*means\s*\)\s*-\s*true_mean\s*\)\s*<\s*0\.5)(?=[\s\S]*print\s*\()/,
      "message": "Average the sample means with np.mean(means)."
    }
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "noise shrinks, bias stays",
    "ref": {
      "title": "noise shrinks, bias stays",
      "text": "More data shrinks noise: big samples spread less. More data does not shrink bias: a bigger unfair sample stays far from the truth.",
      "code": "# noise shrinks with size\nsmall_means.std() > big_means.std()\n# bias stays with size\npopulation[:3000].mean() != population.mean()",
      "line": "More data shrinks noise: big samples spread less"
    },
    "lesson": {
      "lead": "Put the two ideas together. When the sample is fair, more rows shrink the spread of the means. When the sample is unfair, more rows do not bring the mean closer to the truth.",
      "steps": [
        "Collect means from fair samples of 10 and 500 and compare their spreads.",
        "Take a big biased sample and compare its mean with the true mean.",
        "Read which problem gets smaller with more data."
      ],
      "code": "import numpy as np\nrng = np.random.default_rng(7)\npopulation = np.repeat(np.arange(40, 101), 200)\nsmall = []\nbig = []\nfor picks in range(100):\n    small.append(rng.choice(population, size=10).mean())\n    big.append(rng.choice(population, size=500).mean())\nnoise_shrinks = np.std(small) > np.std(big)\nbias_stays = abs(population[:3000].mean() - population.mean()) > 5\nprint(\"fair small spread:\", round(np.std(small), 2))\nprint(\"fair big spread:\", round(np.std(big), 2))\nprint(\"noise shrinks with size:\", noise_shrinks)\nprint(\"bias stays with size:\", bias_stays)",
      "tip": "More data is not a cure for an unfair sample. Collect fairly first, then collect enough.",
      "output": "fair small spread: 5.67\nfair big spread: 0.76\nnoise shrinks with size: True\nbias stays with size: True"
    },
    "task": "Make {{v:rng}} with seed {{n:11}} and {{v:population}} by repeating {{fn:np.arange}} from {{n:50}} to {{n:111}} each {{n:150}} times. Loop {{n:100}} times collecting means from samples of size {{n:8}} into {{v:small}} and size {{n:400}} into {{v:big}}. Set {{v:noise_shrinks}} to whether the small spread is larger, and {{v:bias_stays}} to whether the mean of the first {{n:3600}} rows is more than {{n:5}} away from the true mean. Print both rounded spreads and both checks:\n{{out:fair small spread: 6.68\\nfair big spread: 0.86\\nnoise shrinks with size: true\\nbias stays with size: true}}.",
    "expected": "fair small spread: 6.68\nfair big spread: 0.86\nnoise shrinks with size: true\nbias stays with size: true",
    "hint": "With seed 11, collect 100 fair means of size 8 and 100 of size 400, then compare spreads with np.std and test the big biased slice against the true mean.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*11\s*\))(?=[\s\S]*\bpopulation\s*=\s*np\.repeat\s*\(\s*np\.arange\s*\(\s*50\s*,\s*111\s*\)\s*,\s*150\s*\))(?=[\s\S]*\bsmall\s*=\s*\[\s*\])(?=[\s\S]*\bbig\s*=\s*\[\s*\])(?=[\s\S]*range\s*\(\s*100\s*\))(?=[\s\S]*size\s*=\s*8\b)(?=[\s\S]*size\s*=\s*400\b)(?=[\s\S]*np\.std\s*\(\s*small\s*\)\s*>\s*np\.std\s*\(\s*big\s*\))(?=[\s\S]*population\s*\[\s*:\s*3600\s*\]\.mean\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Compare the spreads with .std() and check the biased population[:3600] mean."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "the unit recap",
    "ref": {
      "title": "probability recap",
      "text": "Simulate with a seed, count the event, divide by the trials, compare with the expected value, and keep samples fair and large. A histogram shows the noise in the means.",
      "code": "# seed -> simulate -> count -> divide\nrng = np.random.default_rng(7)\nflips = rng.choice([\"heads\", \"tails\"], size=1000)\nshare = (flips == \"heads\").sum() / 1000",
      "line": "Simulate with a seed, count the event, divide by the trials, compare with the expected value,…"
    },
    "lesson": {
      "lead": "One program with the whole unit: seed, coins, expected value, a fair sample mean, and a histogram of sample means.",
      "steps": [
        "Simulate 1000 coin flips and print the heads share.",
        "Compute the expected value of the prize game by hand and by simulation.",
        "Take fair samples from a population, save a histogram of their means, and print the spreads."
      ],
      "code": "import numpy as np\nimport matplotlib.pyplot as plt\nrng = np.random.default_rng(7)\nflips = rng.choice([\"heads\", \"tails\"], size=1000)\nprint(\"heads share:\", round((flips == \"heads\").sum() / 1000, 3))\nexpected = 0 * 0.5 + 10 * 0.3 + 20 * 0.2\nplays = rng.choice([0, 10, 20], size=10000, p=[0.5, 0.3, 0.2])\nprint(\"expected by hand:\", expected, \"simulated:\", round(plays.mean(), 2))\npopulation = rng.integers(40, 101, size=100000)\nsmall_means = []\nbig_means = []\nfor lots in range(200):\n    small_means.append(rng.choice(population, size=10).mean())\n    big_means.append(rng.choice(population, size=500).mean())\nplt.figure()\nplt.hist(big_means, bins=15)\nplt.savefig(\"prob-recap.png\")\nplt.close()\nprint(\"small spread:\", round(np.std(small_means), 2))\nprint(\"big spread:\", round(np.std(big_means), 2))\nprint(\"saved prob-recap.png\")",
      "tip": "Seed, simulate, count, divide, and collect fairly. Every tool in this unit is in that one program.",
      "output": "heads share: 0.484\nexpected by hand: 7.0 simulated: 7.07\nsmall spread: 5.93\nbig spread: 0.81\nsaved prob-recap.png"
    },
    "task": "Make {{v:rng}} with seed {{n:11}}. Flip {{v:flips}} for {{n:1000}} coins and print the rounded heads share. Set {{v:expected}} from {{n:5}} times {{n:0.4}} plus {{n:15}} times {{n:0.4}} plus {{n:25}} times {{n:0.2}}, and set {{v:probs}} to [{{n:0.4}}, {{n:0.4}}, {{n:0.2}}]. Simulate {{n:10000}} plays from [{{n:5}}, {{n:15}}, {{n:25}}] passing {{s:\"p\"}} as {{v:probs}}, then print the by-hand expected value and rounded simulated mean on one line. Make {{v:population}} with {{fn:rng.integers}} from {{n:50}} to {{n:111}}, size {{n:80000}}, and loop {{n:200}} times collecting means from size {{n:10}} samples into {{v:small_means}} and size {{n:500}} samples into {{v:big_means}}. Draw a histogram of {{v:big_means}} with {{n:15}} bins, save it as {{s:\"prob-recap.png\"}}, close it, and print both rounded spreads and the saved receipt:\n{{out:heads share: 0.507\\nexpected by hand: 13.0 simulated: 12.87\\nsmall spread: 5.91\\nbig spread: 0.82\\nsaved prob-recap.png}}.",
    "expected": "heads share: 0.507\nexpected by hand: 13.0 simulated: 12.87\nsmall spread: 5.91\nbig spread: 0.82\nsaved prob-recap.png",
    "hint": "With seed 11, run the coin share, expected value by hand and simulation with p=probs, then sample 200 means from size 10 and 500, save a histogram of the big means, and print the spreads.",
    "require": {
      "re": /(?=[\s\S]*default_rng\s*\(\s*11\s*\))(?=[\s\S]*\bflips\s*=\s*rng\.choice\s*\(\s*\[)(?=[\s\S]*size\s*=\s*1000)(?=[\s\S]*flips\s*==\s*["']heads["'])(?=[\s\S]*\bexpected\s*=\s*5\s*\*\s*0\.4\s*\+\s*15\s*\*\s*0\.4\s*\+\s*25\s*\*\s*0\.2)(?=[\s\S]*\bprobs\s*=\s*\[\s*0\.4\s*,\s*0\.4\s*,\s*0\.2\s*\])(?=[\s\S]*\bplays\s*=\s*rng\.choice\s*\(\s*\[\s*5\s*,\s*15\s*,\s*25\s*\]\s*,\s*size\s*=\s*10000\s*,\s*p\s*=\s*probs\s*\))(?=[\s\S]*plays\.mean\s*\(\s*\))(?=[\s\S]*\bpopulation\s*=\s*rng\.integers\s*\(\s*50\s*,\s*111\s*,\s*size\s*=\s*80000\s*\))(?=[\s\S]*\bsmall_means\s*=\s*\[\s*\])(?=[\s\S]*\bbig_means\s*=\s*\[\s*\])(?=[\s\S]*range\s*\(\s*200\s*\))(?=[\s\S]*size\s*=\s*10\b)(?=[\s\S]*size\s*=\s*500\b)(?=[\s\S]*plt\.hist\s*\(\s*big_means\s*,\s*bins\s*=\s*15\s*\))(?=[\s\S]*savefig\s*\(\s*["']prob-recap\.png["']\s*\))(?=[\s\S]*np\.std\s*\(\s*small_means\s*\))(?=[\s\S]*np\.std\s*\(\s*big_means\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Simulate the prize game with p=probs, draw a histogram and save it."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "what comes next: a model learns",
    "ref": {
      "title": "next: a model learns from data",
      "text": "A first model learns a rule from examples. Given study hours and pass results, a simple rule predicts pass when hours are high.",
      "code": "hours = np.array([1, 2, 3, 4, 5])\npassed = np.array([False, False, True, True, True])\npredicted = hours >= 2\nprint((predicted == passed).mean())",
      "line": "A first model learns a rule from examples"
    },
    "lesson": {
      "lead": "You now know chance, simulation and noise. Next comes a model: a rule that learns from data. Try the simplest rule here. Then let a model learn the rule from the examples.",
      "steps": [
        "List study hours and whether each learner passed.",
        "Predict pass when hours are at least 2.",
        "Measure how many predictions match the real results."
      ],
      "code": "import numpy as np\nhours = np.array([1, 2, 3, 4, 5])\npassed = np.array([False, False, True, True, True])\npredicted = hours >= 2\naccuracy = (predicted == passed).mean()\nprint(\"hours:\", hours)\nprint(\"passed:\", passed)\nprint(\"predicted:\", predicted)\nprint(\"accuracy:\", accuracy)\nprint(\"next: a model learns this rule from data\")",
      "tip": "You wrote the rule by hand. Next, a model learns a rule like this from data, and chance tells you how far to trust it.",
      "output": "hours: [1 2 3 4 5]\npassed: [False False  True  True  True]\npredicted: [False  True  True  True  True]\naccuracy: 0.8\nnext: a model learns this rule from data"
    },
    "task": "Set {{v:hours}} with {{fn:np.array}} from [{{n:1}}, {{n:2}}, {{n:3}}, {{n:4}}, {{n:5}}, {{n:6}}] and {{v:passed}} with {{fn:np.array}} from the boolean values false, false, false, true, true, true. Set {{v:predicted}} to whether each hour is at least {{n:3}}, and set {{v:accuracy}} to the mean of the elementwise equality check between {{v:predicted}} and {{v:passed}}. Print the hours, passed, predicted, accuracy, and the next-step line:\n{{out:hours: [1 2 3 4 5 6]\\npassed: [false false false true true true]\\npredicted: [false false true true true true]\\naccuracy: 0.8333333333333334\\nnext: a model learns this rule from data}}.",
    "expected": "hours: [1 2 3 4 5 6]\npassed: [false false false true true true]\npredicted: [false false true true true true]\naccuracy: 0.8333333333333334\nnext: a model learns this rule from data",
    "hint": "Write the hours and passed arrays, predict with hours >= 3, average (predicted == passed).mean(), and print the arrays, accuracy and next line.",
    "require": {
      "re": /predicted\s*==\s*passed/,
      "message": "Measure accuracy by comparing predicted with passed."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "coin trial sample exit",
    "task": "Set {{v:seed}} = {{n:11}}, {{v:flip_count}} = {{n:600}}, {{v:try_count}} = {{n:1200}}, {{v:chance}} = {{n:0.7}}, {{v:low}} = {{n:10}}, {{v:high}} = {{n:51}}, {{v:pop_size}} = {{n:6000}}, {{v:rounds}} = {{n:150}}, {{v:small_size}} = {{n:8}}, {{v:big_size}} = {{n:200}} and {{v:bins}} = {{n:10}}. Make {{v:rng}} with {{fn:np.random.default_rng}} using {{v:seed}}. Flip {{v:flips}} from {{s:\"heads\"}} and {{s:\"tails\"}} for {{v:flip_count}} coins and print the rounded heads share. Draw {{v:tries}} from {{fn:rng.random}} for {{v:try_count}} attempts, compare below {{v:chance}}, and print the rounded right share. Make {{v:population}} with {{fn:rng.integers}} from {{v:low}} to {{v:high}}, size {{v:pop_size}}. Loop {{v:rounds}} times collecting means from samples of size {{v:small_size}} into {{v:small_means}} and size {{v:big_size}} into {{v:big_means}}. Draw histograms of both with {{v:bins}} bins on {{v:axes}} from {{fn:plt.subplots}} for {{n:1}} row and {{n:2}} columns, save the figure as {{s:\"chance-exit.png\"}}, and close it. Print both rounded spreads, the rounded true mean, the heads share, right share and saved receipt: {{out:heads share: 0.503\nright share: 0.713\nsmall spread: 4.15\nbig spread: 0.78\ntrue mean: 30.16\nsaved chance-exit.png}}.",
    "expected": "heads share: 0.503\nright share: 0.713\nsmall spread: 4.15\nbig spread: 0.78\ntrue mean: 30.16\nsaved chance-exit.png",
    "require": {
      "re": /(?=[\s\S]*\bseed\s*=\s*\d)(?=[\s\S]*\bflip_count\s*=\s*\d)(?=[\s\S]*\btry_count\s*=\s*\d)(?=[\s\S]*\bchance\s*=\s*\d)(?=[\s\S]*\blow\s*=\s*\d)(?=[\s\S]*\bhigh\s*=\s*\d)(?=[\s\S]*\bpop_size\s*=\s*\d)(?=[\s\S]*\brounds\s*=\s*\d)(?=[\s\S]*\bsmall_size\s*=\s*\d)(?=[\s\S]*\bbig_size\s*=\s*\d)(?=[\s\S]*\bbins\s*=\s*\d)(?=[\s\S]*default_rng\s*\(\s*seed\s*\))(?=[\s\S]*\bflips\s*=\s*rng\.choice\s*\([^)]*size\s*=\s*flip_count)(?=[\s\S]*rng\.random\s*\(\s*try_count\s*\))(?=[\s\S]*rng\.integers\s*\(\s*low\s*,\s*high\s*,\s*size\s*=\s*pop_size\s*\))(?=[\s\S]*range\s*\(\s*rounds\s*\))(?=[\s\S]*rng\.choice\s*\(\s*population\s*,\s*size\s*=\s*small_size\s*\))(?=[\s\S]*rng\.choice\s*\(\s*population\s*,\s*size\s*=\s*big_size\s*\))(?=[\s\S]*plt\.subplots\s*\(\s*1\s*,\s*2\s*\))(?=[\s\S]*\.hist\s*\([^)]*bins\s*=\s*bins)(?=[\s\S]*savefig\s*\(\s*["']chance-exit\.png["']\s*\))(?=[\s\S]*plt\.close\s*\([^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Use rng.choice for flips, rng.random for the tries, plt.subplots(1, 2) for both histograms, and savefig()."
    },
    "intro": "One generator for coins, tries, sample means and a side-by-side histogram you design.",
    "hint": "Set all inputs, flip with rng.choice, draw tries with rng.random < chance, build the population with rng.integers, loop rounds collecting small and big sample means, draw both histograms on plt.subplots(1, 2), save chance-exit.png and close it, then print the report lines."
  }
];
