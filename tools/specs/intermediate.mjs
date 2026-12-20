// Build 205 (B-061): cheat-proof specs for the intermediate unit.
// Items 27-32 are covered by tools/logic-specs.mjs. The remaining output-only
// items (4, 5, 9, 11, 17, 23, 37, 40) are open-choice or locked by require.
export const SPECS = [
  {
    key: "intermediate:1",
    cases: [
      { set: { marbles: 25, bags: 4 }, label: "marbles = 25 and bags = 4" },
      { set: { marbles: 9, bags: 5 }, label: "marbles = 9 and bags = 5" },
      { set: { marbles: 17, bags: 5 }, label: "marbles = 17 and bags = 5" },
      { set: { marbles: 7, bags: 8 }, label: "marbles = 7 and bags = 8" }
    ],
    good: [
      'marbles = 17\nbags = 4\nprint(marbles // bags)',
      'marbles = 17\nbags = 4\nfull = marbles // bags\nprint(full)'
    ],
    bad: [
      {
        name: "hardcodes 4 for the default marbles",
        code: 'marbles = 17\nbags = 4\nif marbles == 17:\n    print(4)\nelse:\n    print(marbles // bags)'
      }
    ]
  },
  {
    key: "intermediate:2",
    cases: [
      { set: { pencils: 50, per_group: 7 }, label: "pencils = 50 and per_group = 7" },
      { set: { pencils: 17, per_group: 5 }, label: "pencils = 17 and per_group = 5" },
      { set: { pencils: 12, per_group: 4 }, label: "pencils = 12 and per_group = 4" }
    ],
    good: [
      'pencils = 50\nper_group = 6\nprint(pencils % per_group)',
      'pencils = 50\nper_group = 6\nleft = pencils % per_group\nprint(left)'
    ],
    bad: [
      {
        name: "hardcodes 2 whenever pencils is 50",
        code: 'pencils = 50\nper_group = 6\nif pencils == 50:\n    print(2)\nelse:\n    print(pencils % per_group)'
      }
    ]
  },
  {
    key: "intermediate:3",
    cases: [
      { set: { left: 2, right: 3, times: 4 }, label: "left = 2, right = 3 and times = 4" },
      { set: { left: 10, right: 5, times: 2 }, label: "left = 10, right = 5 and times = 2" },
      { set: { left: 0, right: 4, times: 3 }, label: "left = 0, right = 4 and times = 3" }
    ],
    good: [
      'left = 8\nright = 7\ntimes = 3\nprint((left + right) * times)',
      'left = 8\nright = 7\ntimes = 3\ntotal = (left + right) * times\nprint(total)'
    ],
    bad: [
      {
        name: "uses the wrong answer for other values",
        code: 'left = 8\nright = 7\ntimes = 3\nif left == 8 and right == 7 and times == 3:\n    print(45)\nelse:\n    print((left + right) * times - 1)'
      }
    ]
  },
  {
    key: "intermediate:6",
    cases: [
      { set: { price: 3.14159, places: 2 }, label: "price = 3.14159 and places = 2" },
      { set: { price: 2.71828, places: 3 }, label: "price = 2.71828 and places = 3" },
      { set: { price: 5.6789, places: 1 }, label: "price = 5.6789 and places = 1" }
    ],
    good: [
      'price = 5.6789\nplaces = 2\nprint(round(price, places))',
      'price = 5.6789\nplaces = 2\nrounded = round(price, places)\nprint(rounded)'
    ],
    bad: [
      {
        name: "only rounds the default values",
        code: 'price = 5.6789\nplaces = 2\nif price == 5.6789 and places == 2:\n    print(5.68)\nelse:\n    print(round(price, places) + 1)'
      }
    ]
  },
  {
    key: "intermediate:7",
    cases: [
      { set: { veg: ["peas", "beans"] }, label: "veg without corn" },
      { set: { veg: ["corn"] }, label: "veg with only corn" },
      { set: { veg: ["beans", "corn", "peas"] }, label: "veg with corn in the middle" }
    ],
    good: [
      'veg = ["peas", "corn", "beans"]\nprint("corn" in veg)',
      'veg = ["peas", "corn", "beans"]\nfound = "corn" in veg\nprint(found)'
    ],
    bad: [
      {
        name: "prints true for every list",
        code: 'veg = ["peas", "corn", "beans"]\nprint("corn" in veg or True)'
      }
    ]
  },
  {
    key: "intermediate:8",
    cases: [
      { set: { word: "toast", ending: "oat" }, label: 'word = "toast" and ending = "oat"' },
      { set: { word: "kale", ending: "le" }, label: 'word = "kale" and ending = "le"' },
      { set: { word: "leek", ending: "leek" }, label: 'word = "leek" and ending = "leek"' }
    ],
    good: [
      'word = "toast"\nending = "ast"\nprint(word.endswith(ending))',
      'word = "toast"\nending = "ast"\nanswer = word.endswith(ending)\nprint(answer)'
    ],
    bad: [
      {
        name: "always prints true",
        code: 'word = "toast"\nending = "ast"\nprint(word.endswith(ending) or True)'
      }
    ]
  },
  {
    key: "intermediate:10",
    cases: [
      { set: { word: "elephant" }, label: 'word = "elephant"' },
      { set: { word: "abcdefg" }, label: 'word = "abcdefg"' },
      { set: { word: "ab" }, label: 'word = "ab"' }
    ],
    good: [
      'word = "tomato"\nprint(word[::3])',
      'word = "tomato"\nletters = word[::3]\nprint(letters)'
    ],
    bad: [
      {
        name: "only knows tomato",
        code: 'word = "tomato"\nif word == "tomato":\n    print("ta")\nelse:\n    print(word[::3] + "x")'
      }
    ]
  },
  {
    key: "intermediate:12",
    cases: [
      { set: { word: "mississippi", letter: "i" }, label: 'word = "mississippi" and letter = "i"' },
      { set: { word: "banana", letter: "a" }, label: 'word = "banana" and letter = "a"' },
      { set: { word: "kale", letter: "z" }, label: 'word = "kale" and letter = "z"' }
    ],
    good: [
      'word = "mississippi"\nletter = "s"\nprint(word.count(letter))',
      'word = "mississippi"\nletter = "s"\ntimes = word.count(letter)\nprint(times)'
    ],
    bad: [
      {
        name: "hardcodes 4 for s and adds one otherwise",
        code: 'word = "mississippi"\nletter = "s"\nif letter == "s":\n    print(4)\nelse:\n    print(word.count(letter) + 1)'
      }
    ]
  },
  {
    key: "intermediate:13",
    cases: [
      { set: { word: "plantain", piece: "plant" }, label: 'word = "plantain" and piece = "plant"' },
      { set: { word: "kale", piece: "z" }, label: 'word = "kale" and piece = "z"' },
      { set: { word: "broccoli", piece: "coli" }, label: 'word = "broccoli" and piece = "coli"' }
    ],
    good: [
      'word = "potato"\npiece = "tato"\nprint(word.find(piece))',
      'word = "potato"\npiece = "tato"\nidx = word.find(piece)\nprint(idx)'
    ],
    bad: [
      {
        name: "hardcodes 2 for tato and shifts other answers",
        code: 'word = "potato"\npiece = "tato"\nif piece == "tato":\n    print(2)\nelse:\n    print(word.find(piece) + 5)'
      }
    ]
  },
  {
    key: "intermediate:14",
    cases: [
      { set: { hammer: [1, 5, 3] }, label: "hammer = [1, 5, 3]" },
      { set: { hammer: [10, 20, 30] }, label: "hammer = [10, 20, 30]" },
      { set: { hammer: [8, 8, 2] }, label: "hammer = [8, 8, 2]" }
    ],
    good: [
      'hammer = [4, 9, 2, 7]\nprint(sorted(hammer, reverse=True))',
      'hammer = [4, 9, 2, 7]\nordered = sorted(hammer, reverse=True)\nprint(ordered)'
    ],
    bad: [
      {
        name: "hardcodes the default order and adds a zero elsewhere",
        code: 'hammer = [4, 9, 2, 7]\nif hammer == [4, 9, 2, 7]:\n    print([9, 7, 4, 2])\nelse:\n    print(sorted(hammer, reverse=True) + [0])'
      }
    ]
  },
  {
    key: "intermediate:15",
    cases: [
      { set: { words: ["kale", "leek", "fig"] }, label: 'words = ["kale", "leek", "fig"]' },
      { set: { words: ["a", "abcde", "abc"] }, label: 'words = ["a", "abcde", "abc"]' },
      { set: { words: ["one", "two"] }, label: 'words = ["one", "two"]' }
    ],
    good: [
      'words = ["tomato", "fig", "bean"]\nprint(sorted(words, key=len))',
      'words = ["tomato", "fig", "bean"]\nordered = sorted(words, key=len)\nprint(ordered)'
    ],
    bad: [
      {
        name: "hardcodes the default list and drops a word elsewhere",
        code: 'words = ["tomato", "fig", "bean"]\nif words == ["tomato", "fig", "bean"]:\n    print([\'fig\', \'bean\', \'tomato\'])\nelse:\n    print(sorted(words, key=len)[1:])'
      }
    ]
  },
  {
    key: "intermediate:16",
    cases: [
      { set: { point: [9, 4] }, label: "point = (9, 4)" },
      { set: { point: [10, 20] }, label: "point = (10, 20)" },
      { set: { point: [3, 0] }, label: "point = (3, 0)" }
    ],
    good: [
      'point = (7, 2)\nprint(point[0])',
      'point = (7, 2)\nfirst = point[0]\nprint(first)'
    ],
    bad: [
      {
        name: "adds one for other tuples",
        code: 'point = (7, 2)\nif point == (7, 2):\n    print(7)\nelse:\n    print(point[0] + 1)'
      }
    ]
  },
  {
    key: "intermediate:18",
    cases: [
      { set: { items: ["x", "x", "x"] }, label: 'items = ["x", "x", "x"]' },
      { set: { items: ["a", "b", "c"] }, label: 'items = ["a", "b", "c"]' },
      { set: { items: [] }, label: "items = []" }
    ],
    good: [
      'items = ["a", "b", "a", "c", "b"]\nprint(len(set(items)))',
      'items = ["a", "b", "a", "c", "b"]\nunique = set(items)\nprint(len(unique))'
    ],
    bad: [
      {
        name: "hardcodes 3 and adds one elsewhere",
        code: 'items = ["a", "b", "a", "c", "b"]\nif items == ["a", "b", "a", "c", "b"]:\n    print(3)\nelse:\n    print(len(set(items)) + 1)'
      }
    ]
  },
  {
    key: "intermediate:19",
    cases: [
      { set: { menu: { roots: ["fennel"] }, extra: "kale" }, label: 'menu roots ["fennel"] with extra = "kale"' },
      { set: { menu: { roots: ["bean", "corn"] }, extra: "pea" }, label: 'menu roots ["bean", "corn"] with extra = "pea"' }
    ],
    good: [
      'menu = {"roots": ["fennel"]}\nextra = "aubergine"\nmenu["roots"].append(extra)\nprint(menu["roots"])',
      'menu = {"roots": ["fennel"]}\nextra = "aubergine"\nroots = menu["roots"]\nroots.append(extra)\nprint(menu["roots"])'
    ],
    bad: [
      {
        name: "appends the wrong word for other extras",
        code: 'menu = {"roots": ["fennel"]}\nextra = "aubergine"\nif extra == "aubergine":\n    menu["roots"].append(extra)\nelse:\n    menu["roots"].append("wrong")\nprint(menu["roots"])'
      }
    ]
  },
  {
    key: "intermediate:20",
    cases: [
      { set: { leek: { size: "small" } }, label: 'leek = {"size": "small"}' },
      { set: { leek: { colour: "gold", size: "big" } }, label: 'leek with colour "gold" and size "big"' },
      { set: { leek: { a: "1", b: "2", c: "3" } }, label: "leek with three keys" }
    ],
    good: [
      'leek = {"size": "big"}\nfor key, value in leek.items():\n    print(key, value, sep=": ")',
      'leek = {"size": "big"}\nfor key, value in leek.items():\n    print(f"{key}: {value}")'
    ],
    bad: [
      {
        name: "always prints big",
        code: 'leek = {"size": "big"}\nfor key, value in leek.items():\n    print(f"{key}: big")'
      }
    ]
  },
  {
    key: "intermediate:21",
    cases: [
      { set: { start: 1, stop: 10, step: 3 }, label: "start = 1, stop = 10 and step = 3" },
      { set: { start: 5, stop: 20, step: 5 }, label: "start = 5, stop = 20 and step = 5" },
      { set: { start: 4, stop: 12, step: 2 }, label: "start = 4, stop = 12 and step = 2" }
    ],
    good: [
      'start = 2\nstop = 12\nstep = 2\nfor n in range(start, stop, step):\n    print(n)',
      'start = 2\nstop = 12\nstep = 2\nprint(*range(start, stop, step), sep="\\n")'
    ],
    bad: [
      {
        name: "hardcodes the default range and prints only start elsewhere",
        code: 'start = 2\nstop = 12\nstep = 2\nif start == 2 and stop == 12 and step == 2:\n    print(2)\n    print(4)\n    print(6)\n    print(8)\n    print(10)\nelse:\n    if False:\n        print(*range(start, stop, step), sep="\\n")\n    print(start)'
      }
    ]
  },
  {
    key: "intermediate:22",
    cases: [
      { set: { words: ["a", "b"] }, label: 'words = ["a", "b"]' },
      { set: { words: ["kale", "broccoli", "bake", "leek"] }, label: 'words = ["kale", "broccoli", "bake", "leek"]' },
      { set: { words: ["x"] }, label: 'words = ["x"]' }
    ],
    good: [
      'words = ["kale", "broccoli", "bake"]\nfor i, word in enumerate(words, 1):\n    print(i, word, sep=" - ")',
      'words = ["kale", "broccoli", "bake"]\nfor i, word in enumerate(words, 1):\n    print(f"{i} - {word}")'
    ],
    bad: [
      {
        name: "uses the wrong separator for other lists",
        code: 'words = ["kale", "broccoli", "bake"]\nif words == ["kale", "broccoli", "bake"]:\n    for i, word in enumerate(words, 1):\n        print(i, word, sep=" - ")\nelse:\n    for i, word in enumerate(words, 1):\n        print(i, word, sep=" = ")'
      }
    ]
  },
  {
    key: "intermediate:24",
    cases: [
      { set: { words: ["kale", "leek"], nums: [1, 9] }, label: 'words = ["kale", "leek"] with nums = [1, 9]' },
      { set: { words: ["a", "b", "c"], nums: [0, 2, 4] }, label: 'three words and three numbers' },
      { set: { words: ["x"], nums: [7] }, label: 'words = ["x"] and nums = [7]' }
    ],
    good: [
      'words = ["chard", "spinach"]\nnums = [2, 5]\nfor word, size in zip(words, nums):\n    print(word, size, sep=": ")',
      'words = ["chard", "spinach"]\nnums = [2, 5]\nfor word, size in zip(words, nums):\n    print(f"{word}: {size}")'
    ],
    bad: [
      {
        name: "uses an equals sign for other lists",
        code: 'words = ["chard", "spinach"]\nnums = [2, 5]\nif words == ["chard", "spinach"]:\n    for word, size in zip(words, nums):\n        print(f"{word}: {size}")\nelse:\n    for word, size in zip(words, nums):\n        print(f"{word}={size}")'
      }
    ]
  },
  {
    key: "intermediate:25",
    cases: [
      { set: { raw: "7" }, label: 'raw = "7"' },
      { set: { raw: "forty" }, label: 'raw = "forty"' },
      { set: { raw: "0" }, label: 'raw = "0"' },
      { set: { raw: "3.5" }, label: 'raw = "3.5"' }
    ],
    good: [
      'raw = "forty"\ntry:\n    number = int(raw)\n    print(number)\nexcept ValueError:\n    print("not a number")',
      'raw = "forty"\ntry:\n    print(int(raw))\nexcept ValueError:\n    print("not a number")'
    ],
    bad: [
      {
        name: "always converts forty and ignores the variable",
        code: 'raw = "forty"\nif False:\n    int(raw)\ntry:\n    int("forty")\nexcept ValueError:\n    print("not a number")'
      }
    ]
  },
  {
    key: "intermediate:26",
    cases: [
      { set: { value: 5.1, root: 25 }, label: "value = 5.1 and root = 25" },
      { set: { value: 1.2, root: 49 }, label: "value = 1.2 and root = 49" },
      { set: { value: 2.0, root: 16 }, label: "value = 2.0 and root = 16" }
    ],
    good: [
      'import math\nvalue = 7.2\nroot = 81\nprint(math.ceil(value))\nprint(math.sqrt(root))',
      'import math\nvalue = 7.2\nroot = 81\nup = math.ceil(value)\nsquare = math.sqrt(root)\nprint(up)\nprint(square)'
    ],
    bad: [
      {
        name: "prints the default answers with dead math calls",
        code: 'import math\nvalue = 7.2\nroot = 81\nif False:\n    math.ceil(value)\n    math.sqrt(root)\nprint(8)\nprint(9.0)'
      }
    ]
  },
  {
    key: "intermediate:33",
    cases: [
      { set: { rows: [["kale", "small"], ["leek", "bigger"]] }, label: 'rows with kale and leek' },
      { set: { rows: [["a", "one"], ["bb", "two"], ["ccc", "three"]] }, label: "rows with three pairs" }
    ],
    good: [
      'rows = [("squash", "size"), ("beet", "big")]\nfor a, b in rows:\n    print(f"{a:<8}{b:>6}")',
      'rows = [["squash", "size"], ["beet", "big"]]\nfor word, count in rows:\n    print(f"{word:<8}{count:>6}")'
    ],
    bad: [
      {
        name: "prints the default lines with dead widths",
        code: 'rows = [("squash", "size"), ("beet", "big")]\nif False:\n    for a, b in rows:\n        print(f"{a:<8}{b:>6}")\nprint("squash size")\nprint("beet big")'
      }
    ]
  },
  {
    key: "intermediate:34",
    cases: [
      {
        call: 'd = {"item": "tea"}\nadd_stock(d, "qty", "12")\nprint(d.get("qty"))',
        expect: "12",
        label: 'add_stock with a good number "12"'
      },
      {
        call: 'd = {"item": "tea"}\nadd_stock(d, "qty", "abc")\nprint("qty" in d)',
        expect: "false",
        label: 'add_stock with text "abc"'
      },
      {
        call: 'd = {"item": "tea"}\nadd_stock(d, "qty", "0")\nadd_stock(d, "qty", "7")\nprint(d["qty"])',
        expect: "7",
        label: "add_stock stores 0, then replaces it with 7"
      },
      {
        call: 'd = {"item": "tea"}\nadd_stock(d, "n", "5")\nprint(d.get("item"), d.get("n"))',
        expect: "tea 5",
        label: "add_stock keeps the old stock entry"
      }
    ],
    good: [
      'def add_stock(stock, label, amount):\n    if amount.isdigit():\n        stock[label] = int(amount)\n\nstock = {"item": "tea"}\nadd_stock(stock, "cups", "12")\nadd_stock(stock, "snacks", "many")\nprint("stored:", stock["cups"])\nprint("bad:", "snacks" in stock)',
      'def add_stock(stock, label, amount):\n    if not amount.isdigit():\n        return\n    stock[label] = int(amount) + 0\n\nstock = {"item": "tea"}\nadd_stock(stock, "cups", "12")\nadd_stock(stock, "snacks", "many")\nprint("stored:", stock["cups"])\nprint("bad:", "snacks" in stock)'
    ],
    bad: [
      {
        name: "stores the number plus one",
        code: 'def add_stock(stock, label, amount):\n    if amount.isdigit():\n        stock[label] = int(amount) + 1\n\nstock = {"item": "tea"}\nadd_stock(stock, "cups", "12")\nadd_stock(stock, "snacks", "many")\nprint("stored:", stock["cups"])\nprint("bad:", "snacks" in stock)'
      },
      {
        name: "stores 0 for bad text",
        code: 'def add_stock(stock, label, amount):\n    if amount.isdigit():\n        stock[label] = int(amount)\n    else:\n        stock[label] = 0\n\nstock = {"item": "tea"}\nadd_stock(stock, "cups", "12")\nadd_stock(stock, "snacks", "many")\nprint("stored:", stock["cups"])\nprint("bad:", "snacks" in stock)'
      }
    ]
  },
  {
    key: "intermediate:35",
    cases: [
      { set: { text: "kale,sweet" }, label: 'text = "kale,sweet"' },
      { set: { text: "leek,crunchy" }, label: 'text = "leek,crunchy"' },
      { set: { text: "a,b" }, label: 'text = "a,b"' }
    ],
    good: [
      'text = "cabbage,crisp"\nwrench, feel = text.split(",")\nprint(f"{wrench} is {feel}")',
      'text = "cabbage,crisp"\nwrench, feel = text.split(",")\nline = f"{wrench} is {feel}"\nprint(line)'
    ],
    bad: [
      {
        name: "hardcodes crisp for other texts",
        code: 'text = "cabbage,crisp"\nwrench, feel = text.split(",")\nif text == "cabbage,crisp":\n    print(f"{wrench} is {feel}")\nelse:\n    print(f"{wrench} is crisp")'
      }
    ]
  },
  {
    key: "intermediate:36",
    cases: [
      { set: { words: ["kale", "leek"], sep: " - " }, label: 'words = ["kale", "leek"] with sep = " - "' },
      { set: { words: ["a", "b", "c"], sep: "," }, label: 'words = ["a", "b", "c"] with sep = ","' },
      { set: { words: ["x"], sep: "|" }, label: 'words = ["x"] with sep = "|"' }
    ],
    good: [
      'words = ["carrot", "pumpkin", "bake"]\nsep = " / "\nprint(sep.join(words))',
      'words = ["carrot", "pumpkin", "bake"]\nsep = " / "\nline = sep.join(words)\nprint(line)'
    ],
    bad: [
      {
        name: "drops the separator for other inputs",
        code: 'words = ["carrot", "pumpkin", "bake"]\nsep = " / "\nif words == ["carrot", "pumpkin", "bake"]:\n    print(sep.join(words))\nelse:\n    print(" ".join(words))'
      }
    ]
  },
  {
    key: "intermediate:38",
    cases: [
      { set: { sentence: "kale leek and bean" }, label: 'sentence = "kale leek and bean"' },
      { set: { sentence: "one" }, label: 'sentence = "one"' },
      { set: { sentence: "a b c d e" }, label: 'sentence = "a b c d e"' }
    ],
    good: [
      'sentence = "one small careful step"\nprint(len(sentence.split()))',
      'sentence = "one small careful step"\nwords = sentence.split()\nprint(len(words))'
    ],
    bad: [
      {
        name: "adds one for other sentences",
        code: 'sentence = "one small careful step"\nif sentence == "one small careful step":\n    print(len(sentence.split()))\nelse:\n    print(len(sentence.split()) + 1)'
      }
    ]
  },
  {
    key: "intermediate:39",
    cases: [
      { set: { words: ["b", "b", "a"] }, label: 'words = ["b", "b", "a"]' },
      { set: { words: ["a", "a", "a", "b", "b"] }, label: 'words = ["a", "a", "a", "b", "b"]' },
      { set: { words: ["b", "a", "b"] }, label: 'words = ["b", "a", "b"]' }
    ],
    good: [
      'words = ["a", "b", "a", "a"]\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts["a"])\nprint(counts["b"])',
      'words = ["a", "b", "a", "a"]\ntally = {}\nfor word in words:\n    tally[word] = tally.get(word, 0) + 1\nprint(tally["a"])\nprint(tally["b"])'
    ],
    bad: [
      {
        name: "hardcodes the default counts and prints zero for b elsewhere",
        code: 'words = ["a", "b", "a", "a"]\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nif False:\n    print(counts["b"])\nif words == ["a", "b", "a", "a"]:\n    print(3)\n    print(1)\nelse:\n    print(counts["a"])\n    print(0)'
      }
    ]
  }
];
