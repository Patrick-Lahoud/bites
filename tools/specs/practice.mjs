export const SPECS = [
  {
    key: "practice:17",
    cases: [
      {
        set: { rows: [{ name: "dee", score: 10 }, { name: "eli", score: 7 }, { name: "fay", score: 8 }] },
        label: "rows with scores 10, 7 and 8"
      },
      {
        set: { rows: [{ name: "gus", score: 7 }, { name: "hal", score: 6 }] },
        label: "rows with scores 7 and 6"
      }
    ],
    good: [
      'rows = [{"name": "ada", "score": 9}, {"name": "bo", "score": 6}, {"name": "cy", "score": 8}]\nfor row in rows:\n    if row["score"] > 7:\n        grade = "A"\n    else:\n        grade = "B"\n    print(row["name"], grade)'
    ],
    bad: [
      {
        name: "only gives A below 10",
        code: 'rows = [{"name": "ada", "score": 9}, {"name": "bo", "score": 6}, {"name": "cy", "score": 8}]\nfor row in rows:\n    if row["score"] > 7 and row["score"] < 10:\n        grade = "A"\n    else:\n        grade = "B"\n    print(row["name"], grade)'
      }
    ]
  },
  {
    key: "practice:39",
    cases: [
      { set: { word: "quince" }, label: 'word = "quince"' },
      { set: { word: "melon" }, label: 'word = "melon"' }
    ],
    good: [
      'word = "apricot"\ntext = "quince apricot nectarine"\nif word in text:\n    print("found:", word)\nelse:\n    print("not found")'
    ],
    bad: [
      {
        name: "claims melon is found",
        code: 'word = "apricot"\ntext = "quince apricot nectarine"\nif word in text or word == "melon":\n    print("found:", word)\nelse:\n    print("not found")'
      }
    ]
  },
  {
    key: "practice:6",
    cases: [
      { set: { bill: 12.5 }, label: "bill = 12.5" },
      { set: { bill: 0 }, label: "bill = 0" }
    ],
    good: [
      'bill = 18.75\nprint(f"${bill:.2f}")\nprint(f"{0.4:.0%}")',
      'bill = 18.75\nprint("${:.2f}".format(bill))\nprint("{:.0%}".format(0.4))'
    ],
    bad: [
      {
        name: "prints the shown money",
        code: 'bill = 18.75\nprint(f"${18.75:.2f}")\nprint(f"{0.4:.0%}")'
      }
    ]
  },
  {
    key: "practice:8",
    cases: [
      { call: "print(number(' 34 '))", label: "number(' 34 ')" },
      { call: "print(trim('  hi  '))", label: "trim('  hi  ')" }
    ],
    good: [
      'def trim(text):\n    return text.strip()\n\ndef number(text):\n    return int(trim(text))\n\nprint(number(" 12 "))'
    ],
    bad: [
      {
        name: "only knows the shown text",
        code: 'def trim(text):\n    return text.strip()\n\ndef number(text):\n    if text.strip() == "12":\n        return 12\n    return int(trim("0"))\n\nprint(number(" 12 "))'
      }
    ]
  },
  {
    key: "practice:9",
    cases: [
      { set: { bill: 30, people: 3 }, label: "bill = 30 and people = 3" },
      { set: { bill: 50 }, label: "bill = 50" }
    ],
    good: [
      'bill = 45\npeople = 4\ntip = bill * 0.2\neach = (bill + tip) / people\nprint(f"{each:.2f}")'
    ],
    bad: [
      {
        name: "hardcodes the shown split",
        code: 'bill = 45\npeople = 4\ntip = bill * 0.2\neach = 45 * 1.2 / 4\nprint(f"{each:.2f}")'
      }
    ]
  },
  {
    key: "practice:11",
    cases: [
      { set: { prices: { tea: 5, cake: 1 } }, label: "prices with tea at 5 and cake at 1" },
      { set: { errand: { tea: 1, cake: 1 } }, label: "errand with tea at 1 and cake at 1" }
    ],
    good: [
      'prices = {"tea": 3, "cake": 4}\nerrand = {"tea": 2, "cake": 3}\ntotal = 0\nfor name in prices:\n    total = total + prices[name] * errand[name]\nprint(total)',
      'prices = {"tea": 3, "cake": 4}\nerrand = {"tea": 2, "cake": 3}\ntotal = 0\nfor name in prices.keys():\n    total += prices[name] * errand[name]\nprint(total)'
    ],
    bad: [
      {
        name: "prints the shown total",
        code: 'prices = {"tea": 3, "cake": 4}\nerrand = {"tea": 2, "cake": 3}\ntotal = 18\nfor name in prices:\n    if prices[name] * errand[name] > 0:\n        pass\nprint(total)'
      }
    ]
  },
  {
    key: "practice:12",
    cases: [
      { set: { chore: "a b c" }, label: 'chore = "a b c"' },
      { set: { chore: "solo" }, label: 'chore = "solo"' }
    ],
    good: [
      'chore = "one two three four five"\nprint(len(chore.split()))',
      'chore = "one two three four five"\nwords = chore.split()\nprint(len(words))'
    ],
    bad: [
      {
        name: "prints the shown count",
        code: 'chore = "one two three four five"\nif len(chore.split()) > 0:\n    print("5")'
      }
    ]
  },
  {
    key: "practice:14",
    cases: [
      { set: { word: "banana" }, label: 'word = "banana"' },
      { set: { word: "rhythm" }, label: 'word = "rhythm"' }
    ],
    good: [
      'word = "education"\ncount = 0\nfor letter in word:\n    if letter in "aeiou":\n        count = count + 1\nprint(count)'
    ],
    bad: [
      {
        name: "prints the shown count",
        code: 'word = "education"\ncount = 0\nfor letter in word:\n    if letter in "aeiou":\n        count = 1\nprint(count + 4)'
      }
    ]
  },
  {
    key: "practice:18",
    cases: [
      { set: { answers: ["A", "A", "B", "C"] }, label: "answers A, A, B and C" },
      { set: { coupon: ["C", "A", "B", "B"] }, label: "coupon C, A, B and B" }
    ],
    good: [
      'answers = ["C", "A", "B", "D"]\ncoupon = ["C", "B", "B", "A"]\nscore = 0\nfor a, b in zip(answers, coupon):\n    if a == b:\n        score = score + 1\nprint(score)',
      'answers = ["C", "A", "B", "D"]\ncoupon = ["C", "B", "B", "A"]\nprint(sum(1 for a, b in zip(answers, coupon) if a == b))'
    ],
    bad: [
      {
        name: "also counts C as a match",
        code: 'answers = ["C", "A", "B", "D"]\ncoupon = ["C", "B", "B", "A"]\nscore = 0\nfor a, b in zip(answers, coupon):\n    if a == b or a == "C":\n        score = score + 1\nprint(score)'
      }
    ]
  },
  {
    key: "practice:21",
    cases: [
      { set: { rooms: { gate: "hall", hall: "kitchen" } }, label: "gate to hall to kitchen" }
    ],
    good: [
      'rooms = {"gate": "yard", "yard": "shop"}\nwhere = "gate"\nwhere = rooms[where]\nprint(where)\nwhere = rooms[where]\nprint(where)',
      'rooms = {"gate": "yard", "yard": "shop"}\nwhere = "gate"\nfor _ in range(2):\n    where = rooms[where]\n    print(where)'
    ],
    bad: [
      {
        name: "reads yard directly on the second move",
        code: 'rooms = {"gate": "yard", "yard": "shop"}\nwhere = "gate"\nwhere = rooms[where]\nprint(where)\nwhere = rooms["yard"]\nprint(where)'
      }
    ]
  },
  {
    key: "practice:29",
    cases: [
      { set: { parsnips: ["leek", "kale", "beet"] }, label: "three vegetables" }
    ],
    good: [
      'parsnips = ["chard", "fennel"]\nfor i in range(len(parsnips)):\n    print(parsnips[i])'
    ],
    bad: [
      {
        name: "prints the shown names",
        code: 'parsnips = ["chard", "fennel"]\nfor i in range(len(parsnips)):\n    print("chard" if i == 0 else "fennel")'
      }
    ]
  },
  {
    key: "practice:32",
    cases: [
      { set: { name: "  grace hopper  " }, label: 'name = "  grace hopper  "' },
      { set: { name: "  leek  " }, label: 'name = "  leek  "' }
    ],
    good: [
      'name = " ada lovelace "\nprint(name.strip().title())'
    ],
    bad: [
      {
        name: "prints the shown name",
        code: 'name = " ada lovelace "\nprint(name.strip().title() if name.strip() == "ada lovelace" else "ada lovelace")'
      }
    ]
  },
  {
    key: "practice:33",
    cases: [
      { set: { menu: { pie: 2, soup: 4 } }, label: "menu with pie and soup" }
    ],
    good: [
      'menu = {"tea": 2, "cake": 3, "juice": 4}\nn = 1\nfor name in menu:\n    print(f"{n}. {name}")\n    n = n + 1'
    ],
    bad: [
      {
        name: "loops over the shown names",
        code: 'menu = {"tea": 2, "cake": 3, "juice": 4}\nn = 1\nfor name in ["tea", "cake", "juice"]:\n    print(f"{n}. {name}")\n    n = n + 1'
      }
    ]
  },
  {
    key: "practice:35",
    cases: [
      { set: { wallet: { name: "tart", size: 2 } }, label: "wallet with tart and size 2" }
    ],
    good: [
      `wallet = {"name": "pie", "size": 6}\nprint(f"{wallet['name']} has {wallet['size']} slices")`
    ],
    bad: [
      {
        name: "prints the shown size",
        code: `wallet = {"name": "pie", "size": 6}\nif wallet["name"]:\n    print(f"{wallet['name']} has 6 slices")`
      }
    ]
  }
,
  {
    key: "practice:13",
    cases: [
      { set: { agenda: "kale strawberry leek" }, label: 'agenda = "kale strawberry leek"' },
      { set: { agenda: "fig grapefruit plum" }, label: 'agenda = "fig grapefruit plum"' }
    ],
    good: [
      'agenda = "plum balloon kite"\nlongest = ""\nfor word in agenda.split():\n    if len(word) > len(longest):\n        longest = word\nprint(longest)',
      'agenda = "plum balloon kite"\nwords = agenda.split()\nlongest = ""\ni = 0\nwhile i < len(words):\n    word = words[i]\n    if len(word) > len(longest):\n        longest = word\n    i = i + 1\nprint(longest)'
    ],
    bad: [
      {
        name: "prints the shown word",
        code: 'agenda = "plum balloon kite"\nlongest = ""\nfor word in agenda.split():\n    if len(word) > len(longest):\n        longest = word\nprint("balloon")'
      }
    ]
  },
  {
    key: "practice:20",
    cases: [
      { set: { rows: [{ name: "plum", size: 2 }, { name: "rye", size: 6 }] }, label: "rows for plum and rye" }
    ],
    good: [
      'rows = [{"name": "tea", "size": 4}, {"name": "cake", "size": 9}]\ntotal = 0\nfor row in rows:\n    print(f"{row[\'name\']:<8}{row[\'size\']:>4}")\n    total = total + row["size"]\nprint(f"{\'total\':<8}{total:>4}")',
      'rows = [{"name": "tea", "size": 4}, {"name": "cake", "size": 9}]\ntotal = 0\nfor item in rows:\n    print(f"{item[\'name\']:<8}{item[\'size\']:>4}")\n    total = total + item["size"]\nprint(f"{\'total\':<8}{total:>4}")'
    ],
    bad: [
      {
        name: "prints the shown rows",
        code: 'rows = [{"name": "tea", "size": 4}, {"name": "cake", "size": 9}]\ntotal = 0\nfor row in rows:\n    total = total + row["size"]\nprint(f"{\'tea\':<8}{4:>4}")\nprint(f"{\'cake\':<8}{9:>4}")\nprint(f"{\'total\':<8}{13:>4}")'
      }
    ]
  },
  {
    key: "practice:24",
    cases: [
      { set: { colours: ["red", "blue"] }, label: 'colours = ["red", "blue"]' }
    ],
    good: [
      'colours = ["scarlet", "green", "indigo"]\nfor name in colours:\n    print(f"colour: {name}")',
      'colours = ["scarlet", "green", "indigo"]\nfor item in colours:\n    print("colour:", item)'
    ],
    bad: [
      {
        name: "prints the shown colours",
        code: 'colours = ["scarlet", "green", "indigo"]\nfor name in colours:\n    pass\nprint("colour: scarlet")\nprint("colour: green")\nprint("colour: indigo")'
      }
    ]
  },
  {
    key: "practice:26",
    cases: [
      { set: { temps: [0, 100] }, label: "temps = [0, 100]" }
    ],
    good: [
      'temps = [-40, 0]\nfor c in temps:\n    f = c * 9 / 5 + 32\n    print(f"{c:>3} {f:>5.1f}")',
      'temps = [-40, 0]\nfor value in temps:\n    hot = value * 9 / 5 + 32\n    print(f"{value:>3} {hot:>5.1f}")'
    ],
    bad: [
      {
        name: "handles only cold values",
        code: 'temps = [-40, 0]\nfor c in temps:\n    f = c * 9 / 5 + 32 if c < 50 else c\n    print(f"{c:>3} {f:>5.1f}")'
      }
    ]
  },
  {
    key: "practice:27",
    cases: [
      { set: { sizes: [1, 3] }, label: "sizes = [1, 3]" }
    ],
    good: [
      'sizes = [4, 2, 5]\nfor size in sizes:\n    print("#" * size)'
    ],
    bad: [
      {
        name: "prints the shown bars",
        code: 'sizes = [4, 2, 5]\nfor size in sizes:\n    _ = "#" * size\nprint("####")\nprint("##")\nprint("#####")'
      }
    ]
  },
  {
    key: "practice:30",
    cases: [
      { set: { full_name: "grace hopper" }, label: 'full_name = "grace hopper"' },
      { set: { full_name: "mary jane watson" }, label: 'full_name = "mary jane watson"' }
    ],
    good: [
      'full_name = "ada lovelace"\nletters = ""\nfor word in full_name.split():\n    letters = letters + word[0].upper()\nprint(letters)',
      'full_name = "ada lovelace"\nprint("".join(word[0].upper() for word in full_name.split()))'
    ],
    bad: [
      {
        name: "prints the shown initials",
        code: 'full_name = "ada lovelace"\nletters = "".join(word[0].upper() for word in full_name.split())\nprint("al")'
      }
    ]
  },
  {
    key: "practice:36",
    cases: [
      { set: { text: "pear apple pear fig" }, label: 'text = "pear apple pear fig"' }
    ],
    good: [
      'text = "apricot quince apricot fig quince"\nprint(sorted(set(text.split())))',
      'text = "apricot quince apricot fig quince"\nwords = sorted(set(text.split()))\nprint(words)'
    ],
    bad: [
      {
        name: "prints the shown list",
        code: 'text = "apricot quince apricot fig quince"\n_ = sorted(set(text.split()))\nprint("[\'apricot\', \'fig\', \'quince\']")'
      }
    ]
  },
  {
    key: "practice:40",
    cases: [
      { call: "print(band(9))", expect: "gold", label: "band(9)" },
      { call: "print(band(8))", expect: "silver", label: "band(8)" },
      { call: "print(band(12))", expect: "gold", label: "band(12)" },
      { call: "print(band(-1))", expect: "silver", label: "band(-1)" }
    ],
    good: [
      'def band(score):\n    if score > 8:\n        return "gold"\n    return "silver"\nrows = [{"name": "ada", "score": 9}, {"name": "bo", "score": 7}, {"name": "cy", "score": 8}]\ntotal = 0\nfor row in rows:\n    print(row["name"], band(row["score"]))\n    total = total + row["score"]\nprint("average", round(total / len(rows), 1))',
      'def band(score):\n    return "gold" if score > 8 else "silver"\nrows = [{"name": "ada", "score": 10}, {"name": "bo", "score": 6}, {"name": "cy", "score": 8}]\ntotal = 0\nfor item in rows:\n    print(f"{item[\'name\']} {band(item[\'score\'])}")\n    total = total + item["score"]\nprint(f"average {total / len(rows):.1f}")'
    ],
    bad: [
      {
        name: "only gold below 10",
        code: 'def band(score):\n    return "gold" if score > 8 and score < 10 else "silver"\nrows = [{"name": "ada", "score": 9}, {"name": "bo", "score": 7}, {"name": "cy", "score": 8}]\ntotal = 0\nfor row in rows:\n    print(row["name"], band(row["score"]))\n    total = total + row["score"]\nprint("average", round(total / len(rows), 1))'
      }
    ]
  }
];
