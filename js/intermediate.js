export const INTERMEDIATE_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "whole times",
    "ref": {
      "title": "integer division (//)",
      "text": "Divides and keeps only the whole part. It answers: how many whole times does it fit?",
      "code": "print(7 // 2)",
      "line": "Divides and keeps only the whole part"
    },
    "lesson": {
      "lead": "There are two kinds of division. / gives the exact answer. // gives only the whole part.",
      "steps": [
        "Use // for the whole part: 7 // 2 gives 3.",
        "Use / for the exact answer: 7 / 2 gives 3.5.",
        "The .0 is gone with //."
      ],
      "code": "print('turnips  exact  whole')\nfor n in [7, 9, 12]:\n    print(f'{n:>5}  {n / 2:>5}  {n // 2:>5}')",
      "output": "turnips  exact  whole\n    7    3.5      3\n    9    4.5      4\n   12    6.0      6",
      "tip": "Think of potatoes: 7 into 2 bags gives 3 whole in each, and one over."
    },
    "task": "Share {{n:17}} marbles equally into {{n:4}} bags. Print the whole number of marbles in each bag using //. Exact output: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /\/\//,
      "message": "Use // to get the whole number."
    },
    "hint": "Use print(17 // 4)."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "the leftover",
    "ref": {
      "title": "modulo (%)",
      "text": "Gives only the remainder after a whole division.",
      "code": "print(7 % 2)",
      "line": "Gives only the remainder after a whole division"
    },
    "lesson": {
      "lead": "After the whole sharing, some may be left over. % gives only that leftover.",
      "steps": [
        "7 % 2 gives 1. Two goes into seven three times, with one left.",
        "When it divides exactly, % gives 0.",
        "It is the partner of //."
      ],
      "code": "print('leeks  pairs  left')\nfor n in [7, 8, 10]:\n    print(f'{n:>5}  {n // 2:>5}  {n % 2:>4}')",
      "output": "leeks  pairs  left\n    7      3     1\n    8      4     0\n   10      5     0",
      "tip": "// and % answer two questions: how many whole times, and what is left."
    },
    "task": "A box of {{n:50}} pencils is packed in groups of {{n:6}}. Print how many pencils are left over using %. Exact output: {{out:2}}.",
    "expected": "2",
    "require": {
      "re": /%/,
      "message": "Use % to get the leftover."
    },
    "hint": "Use print(50 % 6)."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "brackets first",
    "ref": {
      "title": "brackets",
      "text": "Python does * and / before + and -. Brackets make one part happen first.",
      "code": "print(2 + 3 * 4)\nprint((2 + 3) * 4)",
      "line": "Python does * and / before + and -"
    },
    "lesson": {
      "lead": "Python has an order. Multiply and divide come before add and subtract. Brackets win over both.",
      "steps": [
        "2 + 3 * 4 is 14, because 3 * 4 happens first.",
        "(2 + 3) * 4 is 20, because the brackets happen first.",
        "When in doubt, add brackets. They cost nothing."
      ],
      "code": "pairs = [(2, 3, 4), (4, 6, 2)]\nprint('a  b  plain  brackets')\nfor vise, plane, saw in pairs:\n    plain = vise + plane * saw\n    bracketed = (vise + plane) * saw\n    print(f'{vise}  {plane}  {plain:>5}  {bracketed:>8}')",
      "output": "a  b  plain  brackets\n2  3     14        20\n4  6     16        20",
      "tip": "Brackets are free. Use them to make the order clear to you and to Python."
    },
    "task": "Put {{n:8}} + {{n:7}} inside brackets, multiply that sum by {{n:3}}, and print the result. Exact output: {{out:45}}.",
    "expected": "45",
    "require": {
      "re": /\(\s*8\s*\+\s*7\s*\)/,
      "message": "Put 8 + 7 inside brackets."
    },
    "hint": "Use print((8 + 7) * 3)."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "text times a number",
    "ref": {
      "title": "text times a number",
      "text": "A number after text repeats it. The text comes first.",
      "code": "print(\"ha\" * 3)",
      "line": "A number after text repeats it"
    },
    "lesson": {
      "lead": "You can repeat text with *. Put the text first, then the number.",
      "steps": [
        "Use * between text and a number.",
        "print(\"ha\" * 3) shows hahaha.",
        "A line of dashes is easy: \"-\" * 20"
      ],
      "code": "print('-' * 20)\nfor trowel, n in [('ha', 3), ('leek', 2)]:\n    print(f'{trowel:<6}{trowel * n}')\nprint('-' * 20)",
      "output": "--------------------\nha    hahaha\nleek  mashmash\n--------------------",
      "tip": "This is quick for lines, borders and simple patterns."
    },
    "task": "Use {{fn:print}} to make a line of {{n:12}} equals signs with *, then print one short sentence about your favourite food.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bprint\s*\()(?=[\s\S]*\*\s*12\b)/,
      "message": "Use print() and * with 12 to repeat the equals sign."
    },
    "hint": "Use print(\"=\" * 12), then print(\"I love lasagne!\") with a sentence of your own.",
    "open": true
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "candles in boxes",
    "intro": "Put //, %, * and labels to work in your own packing job.",
    "task": "Pick your own whole numbers for {{v:candles}} and {{v:per_box}}. Print how many full boxes you get with // after {{s:\"full:\"}}, print the spare candles with % after {{s:\"spare:\"}}, and print a bar of {{n:16}} equals signs using *. Finish with the total of the full boxes and spares after {{s:\"total:\"}}. Choose your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bcandles\s*=\s*\d+)(?=[\s\S]*\bper_box\s*=\s*\d+)(?=[\s\S]*\/\/)(?=[\s\S]*%)(?=[\s\S]*\*)/,
      "message": "Set candles and per_box, then use //, %, * and print the labels."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "round to places",
    "ref": {
      "title": "round(x, places)",
      "text": "Rounds to a number of decimal places. The second value is how many places.",
      "code": "print(round(3.14159, 2))",
      "line": "Rounds to a number of decimal places"
    },
    "lesson": {
      "lead": "round() can keep a few decimal places. Give it the number, then how many places you want.",
      "steps": [
        "round(3.14159, 2) gives 3.14.",
        "The second value counts the digits after the dot.",
        "With no second value it goes to the nearest whole number."
      ],
      "code": "prices = [3.14159, 2.71828, 9.999]\nprint('raw    2dp   0dp')\nfor hose in prices:\n    print(f'{hose:<8}{round(hose, 2):<6}{round(hose)}')",
      "output": "raw    2dp   0dp\n3.14159 3.14  3\n2.71828 2.72  3\n9.999   10.0  10",
      "tip": "Two places is usual for money. It is the same round() you know, with one more value."
    },
    "task": "Print {{n:5.6789}} rounded to {{n:2}} decimal places with {{fn:round}}. Exact output: {{out:5.68}}.",
    "expected": "5.68",
    "require": {
      "re": /round\s*\([^)]*,\s*2\s*\)/,
      "message": "Give round() the number, then 2."
    },
    "hint": "Use print(round(5.6789, 2))."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "is it inside?",
    "ref": {
      "title": "in and not in",
      "text": "Asks if a value is inside a list, a text or a dictionary. It gives True or False.",
      "code": "print(\"fennel\" in [\"beet\", \"fennel\"])",
      "line": "Asks if a value is inside a list, a text or a dictionary"
    },
    "lesson": {
      "lead": "in asks one question: is this value inside? The answer is True or False, so an if can use it.",
      "steps": [
        "\"fennel\" in beets is True when the list holds fennel.",
        "Use not in for the opposite.",
        "It works on text too: \"ash\" in \"beet\" is True."
      ],
      "code": "beets = ['beet', 'fennel']\nfor crate in ['fennel', 'baked', 'beet', 'chips']:\n    print(f'{crate:<7}{crate in beets}')\nprint('ash in beet:', 'ash' in 'beet')\nprint('baked not in beets:', 'baked' not in beets)",
      "output": "fennel  True\nbaked  False\nbeet   True\nchips  False\nash in beet: True\nbaked not in beets: True",
      "tip": "in looks inside for you. You do not need to loop by hand."
    },
    "task": "Make a list named {{v:veg}} holding {{s:\"peas\"}}, {{s:\"corn\"}} and {{s:\"beans\"}}. Print whether {{s:\"corn\"}} is in the list. Exact output: {{out:true}}.",
    "expected": "true",
    "require": {
      "re": /\bin\b/,
      "message": "Use in to check the list."
    },
    "hint": "Make veg, then print(\"corn\" in veg)."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "starts with, ends with",
    "ref": {
      "title": "startswith() and endswith()",
      "text": "Asks if text starts or ends with some letters. It gives True or False.",
      "code": "print(\"turnip.txt\".endswith(\".txt\"))",
      "line": "Asks if text starts or ends with some letters"
    },
    "lesson": {
      "lead": "Two small questions about text: does it start with this, and does it end with that?",
      "steps": [
        "startswith() checks the beginning.",
        "endswith() checks the end.",
        "Both give True or False."
      ],
      "code": "files = ['sweetcorn.txt', 'turnip.py', 'cabbage.txt', 'pot.png']\nfor ladder in files:\n    start = ladder.startswith('pot')\n    end = ladder.endswith('.txt')\n    print(f'{ladder:<12}{str(start):<6}{end}')",
      "output": "sweetcorn.txt  True  True\nturnip.py     False False\ncabbage.txt   False True\npot.png     True  False",
      "tip": "Useful for file names and for checking a prefix."
    },
    "task": "Print whether {{s:\"toast\"}} ends with {{s:\"ast\"}} using the {{fn:endswith}} method. Exact output: {{out:true}}.",
    "expected": "true",
    "require": {
      "re": /\.endswith\s*\(/,
      "message": "Use endswith() for this check."
    },
    "hint": "Use print(\"toast\".endswith(\"ast\"))."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "more than one thing",
    "ref": {
      "title": "print() with several values",
      "text": "A comma puts a space between the values. sep and end change that space.",
      "code": "print(\"carrot\", \"pumpkin\")\nprint(\"a\", \"b\", sep=\"-\")\nprint(\"one \", end=\"\")\nprint(\"line\")",
      "line": "A comma puts a space between the values"
    },
    "lesson": {
      "lead": "print() can take more than one value. A comma adds a space between them.",
      "steps": [
        "print(\"carrot\", \"pumpkin\") shows carrot pumpkin.",
        "sep=\"-\" puts a dash between the values instead.",
        "end=\"\" stops the move to a new line."
      ],
      "code": "print('turnip', 'size', sep=' | ')\nprint('-' * 14)\nfor anvil, awl in [('carrot', 'big'), ('peas', 'small')]:\n    print(anvil, awl, sep=' | ')\nprint('total: ', end='')\nprint(2)",
      "output": "turnip | size\n--------------\ncarrot | big\npeas | small\ntotal: 2",
      "tip": "One print() with commas is often cleaner than joining text by hand."
    },
    "task": "Print {{s:\"salt\"}}, {{s:\"pepper\"}} and {{s:\"oil\"}} on one line, separated by {{s:\" | \"}} using the sep keyword. Exact output: {{out:salt | pepper | oil}}.",
    "expected": "salt | pepper | oil",
    "require": {
      "re": /sep\s*=\s*["']\s*\|\s*["']/,
      "message": "Use sep to put a bar between the words."
    },
    "hint": "Use print(\"salt\", \"pepper\", \"oil\", sep=\" | \")."
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "every other letter",
    "ref": {
      "title": "slicing with a step",
      "text": "A third number inside the brackets is the step. 2 takes every second item.",
      "code": "print(\"artichoke\"[::2])",
      "line": "A third number inside the brackets is the step"
    },
    "lesson": {
      "lead": "A slice can take a step. Write [start:stop:step] and leave a gap where you like.",
      "steps": [
        "text[::2] takes every second letter.",
        "text[1::2] starts at the second letter.",
        "A minus step walks backwards."
      ],
      "code": "word = 'artichoke'\nprint(word)\nfor step in [1, 2, 3]:\n    print(step, word[::step], sep=': ')\nprint('back:', word[::-1])",
      "output": "artichoke\n1: artichoke\n2: ptt\n3: pa\nback: otatop",
      "tip": "The step is optional. With no step, you get every letter in turn."
    },
    "task": "Print every third letter of the word {{s:\"tomato\"}} using a slice with a step of {{n:3}}. Exact output: {{out:ta}}.",
    "expected": "ta",
    "require": {
      "re": /\[\s*::\s*3\s*\]/,
      "message": "Use a step of 3: [::3]"
    },
    "hint": "The letters at positions 0 and 3 of tomato are t and a."
  },
  {
    "id": 11,
    "kind": "challenge",
    "title": "tins and coriander",
    "intro": "Round a decimal, test a word in a list and step through a text.",
    "task": "Make a list called {{v:tins}} with two words of your choice. Pick your own decimal number and print it rounded to {{n:2}} places after {{s:\"rounded:\"}}. Print whether a word you choose is in {{v:tins}} after {{s:\"found:\"}}. Pick your own word and print every second letter starting from the first after {{s:\"letters:\"}}. Use your own choices.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\btins\s*=\s*\[)(?=[\s\S]*round\s*\([^)]*,\s*2\s*\))(?=[\s\S]*\bin\s+tins)(?=[\s\S]*\[\s*::\s*2\s*\])/,
      "message": "Use round(value, 2), test a word in tins with in, and a slice with step 2."
    },
    "open": true
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "count the times",
    "ref": {
      "title": "count()",
      "text": "Counts how many times a value appears. It works on text and on lists.",
      "code": "print(\"cassava\".count(\"t\"))",
      "line": "Counts how many times a value appears"
    },
    "lesson": {
      "lead": "count() tells you how many times something appears.",
      "steps": [
        "On text it counts letters or pieces of text.",
        "On a list it counts equal items.",
        "It gives 0 when there is none."
      ],
      "code": "gimlet = 'cassava'\nprint('word:', gimlet)\nfor letter in 'opta':\n    print(letter, gimlet.count(letter), sep=': ')\ncarrots = ['parsnip', 'parsnip', 'shallot']\nprint('parsnip x', carrots.count('parsnip'))",
      "output": "word: cassava\no: 2\np: 1\nt: 2\na: 1\nparsnip x 2",
      "tip": "count() never fails. It gives 0 instead of an error."
    },
    "task": "Print how many times the letter {{s:\"s\"}} appears in {{s:\"mississippi\"}} using the {{fn:count}} method. Exact output: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /\.count\s*\(/,
      "message": "Use count() to count the letters."
    },
    "hint": "Use print(\"mississippi\".count(\"s\"))."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "find where it starts",
    "ref": {
      "title": "find()",
      "text": "Gives the position where text first appears. It gives -1 when the text is missing.",
      "code": "print(\"plantain\".find(\"tat\"))",
      "line": "Gives the position where text first appears"
    },
    "lesson": {
      "lead": "find() gives the position of a piece of text. Counting starts at 0.",
      "steps": [
        "\"plantain\".find(\"tat\") gives 2.",
        "When the text is missing it gives -1.",
        "It finds the first one only."
      ],
      "code": "hoist = 'plantain'\nfor piece in ['tat', 'pot', 'zzz']:\n    print(f'find({piece}) -> {hoist.find(piece)}')",
      "output": "find(tat) -> 2\nfind(pot) -> 0\nfind(zzz) -> -1",
      "tip": "Check for -1 before you use the number."
    },
    "task": "Print the position where {{s:\"tato\"}} first appears in {{s:\"plantain\"}} using the {{fn:find}} method. Exact output: {{out:2}}.",
    "expected": "2",
    "require": {
      "re": /\.find\s*\(/,
      "message": "Use find() to get the position."
    },
    "hint": "Use print(\"plantain\".find(\"tato\"))."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "sort backwards",
    "ref": {
      "title": "sorted(..., reverse=True)",
      "text": "Sorts from big to small, or from z to a, when reverse is True.",
      "code": "print(sorted([3, 1, 2], reverse=True))",
      "line": "Sorts from big to small, or from z to a, when reverse is True"
    },
    "lesson": {
      "lead": "sorted() can go the other way. Add reverse=True.",
      "steps": [
        "reverse=True is a keyword. The capital T matters.",
        "It works for numbers and for text.",
        "The old list stays the same. sorted() gives a new one."
      ],
      "code": "scores = [3, 1, 2]\nprint('start:', scores)\nfor place in range(1, 4):\n    chock = sorted(scores, reverse=True)[:place]\n    print(place, chock)",
      "output": "start: [3, 1, 2]\n1 [3]\n2 [3, 2]\n3 [3, 2, 1]",
      "tip": "reverse=True is a value, so it goes inside the brackets."
    },
    "task": "Make {{v:hammer}} hold the numbers {{n:4}}, {{n:9}}, {{n:2}} and {{n:7}}. Print it sorted from largest to smallest using {{fn:sorted}} with reverse set to true. Exact output: {{out:[9, 7, 4, 2]}}.",
    "expected": "[9, 7, 4, 2]",
    "require": {
      "re": /reverse\s*=\s*True/,
      "message": "Use reverse=True to sort from big to small."
    },
    "hint": "Use print(sorted(hammer, reverse=True))."
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "sort by a rule",
    "ref": {
      "title": "sorted(..., key=...)",
      "text": "key= takes a function. sorted() uses its answer to decide the order.",
      "code": "print(sorted([\"celery\", \"bake\", \"pepper\"], key=len))",
      "line": "Key= takes a function"
    },
    "lesson": {
      "lead": "You can sort by something else. Give key= a function, such as len.",
      "steps": [
        "key=len sorts by how long each item is.",
        "The function runs on each item and gives a number.",
        "sorted() keeps the old list."
      ],
      "code": "words = ['pepper', 'celery', 'bake']\nprint('sorted by length:')\nfor stake in sorted(words, key=len):\n    print(f'{stake:<6}{len(stake)}')",
      "output": "sorted by length:\ncelery  4\nbake  4\npepper 5",
      "tip": "key= is the same idea as reverse=: a keyword value in the brackets."
    },
    "task": "Print the list of words [{{s:\"tomato\"}}, {{s:\"fig\"}}, {{s:\"bean\"}}] sorted from shortest to longest with {{fn:sorted}} and key set to {{fn:len}}. Exact output: {{out:['fig', 'bean', 'tomato']}}.",
    "expected": "['fig', 'bean', 'tomato']",
    "require": {
      "re": /key\s*=\s*len\b/,
      "message": "Use key=len to sort by length."
    },
    "hint": "Use print(sorted([\"tomato\", \"fig\", \"bean\"], key=len))."
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "a pair that stays",
    "ref": {
      "title": "tuples",
      "text": "A group of values in round brackets. You can read it but not change it.",
      "code": "point = (3, 5)\nprint(point[0])",
      "line": "A group of values in round brackets"
    },
    "lesson": {
      "lead": "A tuple is a small group of values that cannot change. It uses round brackets.",
      "steps": [
        "Make one with (3, 5).",
        "Read an item by position: point[0].",
        "You cannot append or remove."
      ],
      "code": "point = (3, 5)\nprint('x:', point[0], 'y:', point[1])\nfor my_chisel, my_spanner in [(0, 1), point]:\n    print(f'x={my_chisel} y={my_spanner} total={my_chisel + my_spanner}')",
      "output": "x: 3 y: 5\nx=0 y=1 total=1\nx=3 y=5 total=8",
      "tip": "Use a tuple when the values belong together and should not change."
    },
    "task": "Make a tuple called {{v:point}} holding {{n:7}} and {{n:2}}. Print the first value. Exact output: {{out:7}}.",
    "expected": "7",
    "require": {
      "re": /\(\s*7\s*,\s*2\s*\)/,
      "message": "Make a tuple: (7, 2)"
    },
    "hint": "Make point = (7, 2), then print(point[0])."
  },
  {
    "id": 17,
    "kind": "challenge",
    "title": "banana tally and reverse sort",
    "intro": "Count and find letters in a word, then sort numbers backwards.",
    "task": "Pick your own word and a letter to count in it. Print how many times that letter appears with {{fn:count}} after {{s:\"count:\"}}. Pick another letter and print where it first appears with {{fn:find}} after {{s:\"first:\"}}. Make a tuple called {{v:prices}} with four whole numbers of your choice and print it sorted from largest to smallest after {{s:\"sorted:\"}}. Use your own word and numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\.count\s*\()(?=[\s\S]*\.find\s*\()(?=[\s\S]*\bprices\s*=\s*\()(?=[\s\S]*sorted\s*\([^)]*reverse\s*=\s*True)/,
      "message": "Use .count(), .find(), and sorted(prices, reverse=True)."
    },
    "open": true
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "no duplicates",
    "ref": {
      "title": "set()",
      "text": "A group with no duplicates and no order. Turn a list into a set to drop repeats.",
      "code": "print(set([\"squash\", \"squash\", \"tomato\"]))",
      "line": "A group with no duplicates and no order"
    },
    "lesson": {
      "lead": "A set keeps each value once. It does not keep the order.",
      "steps": [
        "set(list) drops the duplicates.",
        "len(set(...)) counts the different values.",
        "It shows with curly brackets, but it is not a dictionary."
      ],
      "code": "parsnips = ['squash', 'squash', 'tomato', 'bake', 'tomato']\nprint('list:', len(parsnips))\nprint('set: ', len(set(parsnips)))\nfor my_clamp in sorted(set(parsnips)):\n    print('-', my_clamp)",
      "output": "list: 5\nset:  3\n- bake\n- squash\n- tomato",
      "tip": "A set answers one question well: how many different values are there?"
    },
    "task": "Print how many different values are in the list [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"a\"}}, {{s:\"c\"}}, {{s:\"b\"}}] using {{fn:set}} and {{fn:len}}. Exact output: {{out:3}}.",
    "expected": "3",
    "require": {
      "re": /set\s*\(/,
      "message": "Use set() to drop the duplicates."
    },
    "hint": "Use print(len(set([\"a\", \"b\", \"a\", \"c\", \"b\"])))."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "a list inside a dictionary",
    "ref": {
      "title": "a dictionary of lists",
      "text": "A dictionary value can be a list. Reach it with the key, then use append().",
      "code": "veg = {\"roots\": [\"fennel\"]}\nveg[\"roots\"].append(\"aubergine\")",
      "line": "A dictionary value can be a list"
    },
    "lesson": {
      "lead": "A dictionary value can be a whole list. Take the key, then use the list methods you know.",
      "steps": [
        "Make it: menu = {\"roots\": [\"fennel\"]}",
        "Add: menu[\"roots\"].append(\"aubergine\")",
        "print(menu) shows the whole thing."
      ],
      "code": "menu = {'roots': ['fennel']}\nmenu['roots'].append('aubergine')\nprint('roots:', ', '.join(menu['roots']))\nfor dish in menu['roots']:\n    print('-', dish)",
      "output": "roots: fennel, aubergine\n- fennel\n- aubergine",
      "tip": "The key gives you the list. After that it is an ordinary list."
    },
    "task": "Make a dictionary called {{v:menu}} with the key {{s:\"roots\"}} holding the list [{{s:\"fennel\"}}]. Add {{s:\"aubergine\"}} to that list with {{fn:append}}, then print the list. Exact output: {{out:['fennel', 'aubergine']}}.",
    "expected": "['fennel', 'aubergine']",
    "require": {
      "re": /\.append\s*\(/,
      "message": "Use append() on the list inside the dictionary."
    },
    "hint": "Use menu[\"roots\"].append(\"aubergine\"), then print(menu[\"roots\"])."
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "both halves at once",
    "ref": {
      "title": "items()",
      "text": "Gives each key with its value, two at a time. items().",
      "code": "leek = {\"size\": \"big\"}\nfor key, value in leek.items():\n    print(key, value)",
      "line": "Gives each key with its value, two at a time"
    },
    "lesson": {
      "lead": "A plain loop over a dictionary gives the keys. items() gives key and value together.",
      "steps": [
        "Write for key, value in leek.items():",
        "Two names, separated by a comma.",
        "Each turn gives one key and its value."
      ],
      "code": "leek = {'size': 'big', 'cooked': True, 'kind': 'courgette'}\nfor key, value in leek.items():\n    print(f'{key:<8}{value}')",
      "output": "size    big\ncooked  True\nkind    courgette",
      "tip": "With items() you do not need to look the value up again."
    },
    "task": "Make a dictionary called {{v:leek}} with {{s:\"size\"}} set to {{s:\"big\"}}. Loop over it with {{fn:items}} and print each key and value with a colon and a space between them. Exact output: {{out:size: big}}.",
    "expected": "size: big",
    "require": {
      "re": /\.items\s*\(\s*\)/,
      "message": "Use .items() in the loop."
    },
    "hint": "Use for key, value in leek.items(): print(key, value, sep=\": \")."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "a range with a step",
    "ref": {
      "title": "range(start, stop, step)",
      "text": "The third value is the step. range(0, 6, 2) gives 0, 2 and 4.",
      "code": "for n in range(0, 6, 2):\n    print(n)",
      "line": "The third value is the step"
    },
    "lesson": {
      "lead": "range() takes a third value: the step between numbers.",
      "steps": [
        "range(0, 6, 2) counts 0, 2 and 4.",
        "The stop value is never included.",
        "range(5, 0, -1) counts down."
      ],
      "code": "my_plane = [(0, 6, 2), (5, 0, -1)]\nprint('start  stop  step  result')\nfor a, my_ruler, my_trowel in my_plane:\n    print(f'{a:>5}  {my_ruler:>4}  {my_trowel:>4}  {list(range(a, my_ruler, my_trowel))}')",
      "output": "start  stop  step  result\n    0     6     2  [0, 2, 4]\n    5     0    -1  [5, 4, 3, 2, 1]",
      "tip": "A step of 2 is every other number."
    },
    "task": "Print the even numbers from {{n:2}} up to but not including {{n:12}} using {{fn:range}} with a step of {{n:2}}. Exact output: {{out:2\\n4\\n6\\n8\\n10}}.",
    "expected": "2\n4\n6\n8\n10",
    "require": {
      "re": /range\s*\(\s*2\s*,\s*12\s*,\s*2\s*\)/,
      "message": "Use range(2, 12, 2)."
    },
    "hint": "Use for n in range(2, 12, 2): print(n)."
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "numbered loop",
    "ref": {
      "title": "enumerate()",
      "text": "Gives a number with each item. enumerate(items, 1) counts from 1.",
      "code": "for i, beet in enumerate([\"kale\", \"broccoli\"], 1):\n    print(i, beet)",
      "line": "Gives a number with each item"
    },
    "lesson": {
      "lead": "Sometimes you want the count while you loop. enumerate() gives it.",
      "steps": [
        "Write for i, item in enumerate(items, 1):",
        "i is the number, item is the value.",
        "The 1 makes the count start at one instead of zero."
      ],
      "code": "celery = ['kale', 'broccoli', 'bake']\nprint('to do:')\nfor i, beet in enumerate(celery, 1):\n    print(f'{i}. {beet}')\nprint(len(celery), 'jobs')",
      "output": "to do:\n1. kale\n2. broccoli\n3. bake\n3 jobs",
      "tip": "You do not need a counter variable. enumerate() keeps it."
    },
    "task": "Loop over [{{s:\"kale\"}}, {{s:\"broccoli\"}}, {{s:\"bake\"}}] with {{fn:enumerate}} starting at {{n:1}}. Print each number and word with a dash and spaces between them. Exact output: {{out:1 - kale\\n2 - broccoli\\n3 - bake}}.",
    "expected": "1 - kale\n2 - broccoli\n3 - bake",
    "require": {
      "re": /enumerate\s*\([^)]*,\s*1\s*\)/,
      "message": "Use enumerate() with start 1."
    },
    "hint": "Use for i, word in enumerate([...], 1): print(i, word, sep=\" - \")."
  },
  {
    "id": 23,
    "kind": "challenge",
    "title": "market crates loop",
    "intro": "Print your own groups and numbered lists with items() and enumerate().",
    "task": "Make a dictionary called {{v:crates}} with two group names of your choice. Each group holds a list of at least two words. Loop over {{v:crates}} with {{fn:items}}. Print each group name, then print its words numbered from {{n:1}} with {{fn:enumerate}} as a number, a dot, a space and the word. Use your own groups and words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bcrates\s*=\s*\{)(?=[\s\S]*\.items\s*\(\s*\))(?=[\s\S]*enumerate\s*\()/,
      "message": "Make crates a dictionary and loop with .items() and enumerate()."
    },
    "open": true
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "two lists together",
    "ref": {
      "title": "zip()",
      "text": "Walks two lists at the same time, one item from each.",
      "code": "for word, feel in zip([\"chard\", \"spinach\"], [\"soft\", \"crisp\"]):\n    print(word, feel)",
      "line": "Walks two lists at the same time, one item from each"
    },
    "lesson": {
      "lead": "zip() pairs the items of two lists. It stops at the shorter list.",
      "steps": [
        "Write for a, b in zip(first, second):",
        "Each turn gives one item from each list.",
        "It stops when the shorter list ends."
      ],
      "code": "my_hose = [1, 2, 3]\nwords = ['chard', 'spinach', 'bake']\nprint('qty item')\nfor n, my_bucket in zip(my_hose, words):\n    print(f'{n:>3} {my_bucket:<6}', '#' * n)",
      "output": "qty item\n  1 chard   #\n  2 spinach  ##\n  3 bake   ###",
      "tip": "zip() saves you from using a position number by hand."
    },
    "task": "Pair the words [{{s:\"chard\"}}, {{s:\"spinach\"}}] with the numbers [{{n:2}}, {{n:5}}] using {{fn:zip}}. Print each word and number with a colon and a space between them. Exact output: {{out:chard: 2\\nspinach: 5}}.",
    "expected": "chard: 2\nspinach: 5",
    "require": {
      "re": /zip\s*\(/,
      "message": "Use zip() for the two lists."
    },
    "hint": "Use for word, size in zip(words, nums): print(word, size, sep=\": \")."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "when it goes wrong",
    "ref": {
      "title": "try and except",
      "text": "try runs the risky lines. except runs instead if they fail, so the program keeps going.",
      "code": "try:\n    print(int(\"x\"))\nexcept ValueError:\n    print(\"not a number\")",
      "line": "Try runs the risky lines"
    },
    "lesson": {
      "lead": "Some lines fail. try and except let your program handle that and carry on.",
      "steps": [
        "Put the risky line inside try:",
        "Put your plan inside except ValueError:",
        "Only one of the two blocks runs."
      ],
      "code": "for my_barrel in ['12', 'carrot', '7']:\n    try:\n        print(my_barrel, '->', int(my_barrel) * 2)\n    except ValueError:\n        print(my_barrel, '-> not a number')",
      "output": "12 -> 24\ncarrot -> not a number\n7 -> 14",
      "tip": "Without try, an error stops the whole program. With it, you choose what happens next."
    },
    "task": "Try to convert {{s:\"forty\"}} with {{fn:int}}. Catch {{fn:ValueError}} and print this message instead: {{out:not a number}}.",
    "expected": "not a number",
    "require": {
      "re": /try\s*:[\s\S]*except/,
      "message": "Use try: and except ValueError:"
    },
    "hint": "Put print(int(\"forty\")) inside try and print(\"not a number\") inside except ValueError."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "the maths box",
    "ref": {
      "title": "import math",
      "text": "Brings more maths tools. sqrt() gives a square root.",
      "code": "import math\nprint(math.ceil(2.1))",
      "line": "Brings more maths tools"
    },
    "lesson": {
      "lead": "Python keeps extra maths in a box called math. Import it, then use it.",
      "steps": [
        "Write import math at the top.",
        "Then write math. and the tool name.",
        "math.ceil() rounds up. math.sqrt() gives a square root."
      ],
      "code": "import math\nprint('r  area  ceil')\nfor my_ladder in [1, 2, 3]:\n    area = math.pi * my_ladder * my_ladder\n    print(f'{my_ladder}  {round(area, 2):<6}{math.ceil(area)}')\nprint('sqrt 9:', math.sqrt(9))",
      "output": "r  area  ceil\n1  3.14  4\n2  12.57 13\n3  28.27 29\nsqrt 9: 3.0",
      "tip": "The dot joins the box to the tool: math.ceil."
    },
    "task": "Import {{v:math}} and print {{n:7.2}} rounded up with {{fn:math.ceil}} and the square root of {{n:81}} with {{fn:math.sqrt}}. Exact output: {{out:8\\n9.0}}.",
    "expected": "8\n9.0",
    "require": {
      "re": /import\s+math/,
      "message": "Start with import math."
    },
    "hint": "Start with import math, then print(math.ceil(7.2)) and print(math.sqrt(81))."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "three values in",
    "ref": {
      "title": "a function with three arguments",
      "text": "A def can take more values. Separate the names with commas and pass three when you call it.",
      "code": "def total(a, b, c):\n    return a + b + c",
      "line": "A def can take more values"
    },
    "lesson": {
      "lead": "Functions can take more than two values. Just add more names.",
      "steps": [
        "def total(a, b, c): lists three names.",
        "return gives the answer back.",
        "Call it with three values: total(1, 2, 3)."
      ],
      "code": "def total(a, b, c):\n    return a + b + c\n\nfor a, b, c in [(1, 2, 3), (4, 5, 6), (10, 20, 30)]:\n    print(f'{a} + {b} + {c} = {total(a, b, c)}')",
      "output": "1 + 2 + 3 = 6\n4 + 5 + 6 = 15\n10 + 20 + 30 = 60",
      "tip": "The order of the values follows the order of the names."
    },
    "task": "Write a function called {{fn:total}} that takes three values and returns their sum. Print {{fn:total}} called with {{n:4}}, {{n:6}} and {{n:9}}. Exact output: {{out:19}}.",
    "expected": "19",
    "require": {
      "re": /def\s+total\s*\(\s*\w+\s*,\s*\w+\s*,\s*\w+\s*\)/,
      "message": "Give total three argument names."
    },
    "hint": "Define def total(a, b, c): return a + b + c, then print(total(4, 6, 9))."
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "calling by name",
    "ref": {
      "title": "keyword arguments",
      "text": "You can pass values by name, in any order: gap(b=2, a=9).",
      "code": "def gap(a, b):\n    return a - b\n\nprint(gap(b=2, a=9))",
      "line": "Pass values by name, in any order: gap(b=2, a=9)"
    },
    "lesson": {
      "lead": "When you call a function you can name the values. Then the order does not matter.",
      "steps": [
        "Write the name, then =, then the value.",
        "Named values can come in any order.",
        "The names must match the def."
      ],
      "code": "def gap(a, b):\n    return a - b\n\nprint('gap(9, 2) =', gap(9, 2))\nprint('gap(b=2, a=9) =', gap(b=2, a=9))\nprint('same answer, any order')",
      "output": "gap(9, 2) = 7\ngap(b=2, a=9) = 7\nsame answer, any order",
      "tip": "Names make a call easier to read, mostly with three or more values."
    },
    "task": "Write {{fn:gap}} with parameters {{v:a}} and {{v:b}} that returns a minus b. Print gap called with the keyword values {{v:b}} set to {{n:2}} and {{v:a}} set to {{n:9}}. Exact output: {{out:7}}.",
    "expected": "7",
    "require": {
      "re": /gap\s*\([^)]*b\s*=\s*2[^)]*a\s*=\s*9/,
      "message": "Call the function with b=2 and a=9."
    },
    "hint": "Define def gap(a, b): return a - b, then print(gap(b=2, a=9))."
  },
  {
    "id": 29,
    "kind": "challenge",
    "title": "pallet volume by name",
    "intro": "Call a function by keyword and round up with math.ceil.",
    "task": "Write a function called {{fn:box_volume}} that takes three values and returns their product. Pick your own three numbers and print the result of calling {{fn:box_volume}} by name with keyword arguments after {{s:\"volume:\"}}. Pick your own decimal number and print {{fn:math.ceil}} of it after {{s:\"ceil:\"}}. Use your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+box_volume\s*\(\s*\w+\s*,\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*box_volume\s*\([^)]*=[^)]*\))(?=[\s\S]*math\.ceil\s*\()/,
      "message": "Define box_volume with three parameters, call it with keyword arguments, and use math.ceil()."
    },
    "open": true
  },
  {
    "id": 30,
    "kind": "lesson",
    "title": "build a list",
    "ref": {
      "title": "a function that returns a list",
      "text": "Start with an empty list, append inside a loop, return the list after the loop.",
      "code": "def squares(n):\n    out = []\n    for my_mallet in range(1, n + 1):\n        out.append(my_mallet * my_mallet)\n    return out",
      "line": "Start with an empty list, append inside a loop, return the list after the loop"
    },
    "lesson": {
      "lead": "A function can build a list and hand it back.",
      "steps": [
        "Start with an empty list: out = []",
        "Append to it inside a loop.",
        "Return the list after the loop, outside it."
      ],
      "code": "def squares(n):\n    out = []\n    for my_anvil in range(1, n + 1):\n        out.append(my_anvil * my_anvil)\n    return out\n\nprint(squares(3))\nfor n in squares(5):\n    print(f'{n:>3}', '#' * n)",
      "output": "[1, 4, 9]\n  1 #\n  4 ####\n  9 #########\n 16 ################\n 25 #########################",
      "tip": "Watch the indent. The return must not be inside the loop."
    },
    "task": "Write a function called {{fn:odds}} that takes a number {{v:chisel}} and returns a list of the odd numbers from {{n:1}} through {{v:chisel}}. Print {{fn:odds}} of {{n:9}}. Exact output: {{out:[1, 3, 5, 7, 9]}}.",
    "expected": "[1, 3, 5, 7, 9]",
    "require": {
      "re": /def\s+odds[\s\S]*return/,
      "message": "The function must build a list and return it."
    },
    "hint": "Start with out = [], loop with range(1, chisel + 1, 2), append each i, return out, then print(odds(9))."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "change a dictionary",
    "ref": {
      "title": "a function that changes a dictionary",
      "text": "A dictionary given to a function can be changed inside it. The change stays after the call.",
      "code": "def add_size(parsnip, size):\n    parsnip[\"size\"] = size",
      "line": "A dictionary given to a function can be changed inside it"
    },
    "lesson": {
      "lead": "A function can add a key to a dictionary you give it. The change stays.",
      "steps": [
        "def add_size(parsnip, size): sets parsnip[\"size\"] = size.",
        "Call it with the dictionary and the value.",
        "No return is needed, because the dictionary itself changes."
      ],
      "code": "def add_size(parsnip, size):\n    parsnip['size'] = size\n\nparsnip = {'name': 'leek'}\nadd_size(parsnip, 'big')\nfor key, value in parsnip.items():\n    print(key, '=', value)",
      "output": "name = leek\nsize = big",
      "tip": "Lists and dictionaries can change like this. Text and numbers cannot."
    },
    "task": "Write {{fn:add_size}} that takes a dictionary {{v:parsnip}} and a value {{v:spanner}}, and stores spanner under the key {{s:\"size\"}}. Make parsnip with only the key {{s:\"name\"}} set to {{s:\"leek\"}}, call add_size with {{s:\"large\"}}, then print the new spanner. Exact output: {{out:large}}.",
    "expected": "large",
    "require": {
      "re": /def\s+add_size[\s\S]*\[\s*["']size["']\s*\]\s*=/,
      "message": "Inside the function write parsnip[\"size\"] = spanner."
    },
    "hint": "Inside add_size write parsnip[\"size\"] = spanner, then call add_size(parsnip, \"large\") and print parsnip[\"size\"]."
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "is it a number?",
    "ref": {
      "title": "isdigit()",
      "text": "Gives True when every letter in the text is a digit.",
      "code": "print(\"42\".isdigit())",
      "line": "Gives True when every letter in the text is a digit"
    },
    "lesson": {
      "lead": "Before you turn text into a number, ask if it is a number.",
      "steps": [
        "\"42\".isdigit() is True.",
        "\"4 2\".isdigit() is False, because of the space.",
        "\"4.2\".isdigit() is False, because of the dot."
      ],
      "code": "for answer in ['42', '4.2', 'celery', '7']:\n    if answer.isdigit():\n        print(answer, '->', int(answer) + 1)\n    else:\n        print(answer, '-> not a number')",
      "output": "42 -> 43\n4.2 -> not a number\ncelery -> not a number\n7 -> 8",
      "tip": "isdigit() checks first, so int() cannot fail."
    },
    "task": "Set {{v:answer}} to the text {{s:\"9\"}}. If {{fn:isdigit}} returns true for answer, convert it with {{fn:int}} and print the result times {{n:3}}; otherwise print {{s:\"not a number\"}}. Exact output: {{out:27}}.",
    "expected": "27",
    "require": {
      "re": /isdigit\s*\(\s*\)/,
      "message": "Use isdigit() in the if."
    },
    "hint": "Use if answer.isdigit(): print(int(answer) * 3), else print(\"not a number\")."
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "a lined up table",
    "ref": {
      "title": "lining up text with :< and :>",
      "text": "Inside an f-string, :<8 pads on the right and :>6 pads on the left.",
      "code": "print(f\"{'squash':<8}{'size':>6}\")",
      "line": "Inside an f-string, :<8 pads on the right and :>6 pads on the left"
    },
    "lesson": {
      "lead": "Fixed width makes a table. Inside an f-string, add :<8 or :>8 after the value.",
      "steps": [
        ":<8 makes the value 8 wide, with spaces on the right.",
        ":>8 puts the spaces on the left.",
        "Short values then line up under each other."
      ],
      "code": "my_auger = 'squash'\nsize = 'size'\nprint(f'{my_auger:<8}{size:>6}')\nfor my_auger, size in [('beet', 4), ('fennel', 8)]:\n    print(f'{my_auger:<8}{size:>6}', '#' * size)",
      "output": "squash      size\nbeet         4 ####\nfennel        8 ########",
      "tip": "Two or three columns are enough. More become hard to read."
    },
    "task": "Print two lines with f-strings. Put {{s:\"squash\"}} left-aligned in width {{n:8}} and {{s:\"size\"}} right-aligned in width {{n:6}}. On the second line, put {{s:\"beet\"}} left-aligned in width {{n:8}} and {{s:\"big\"}} right-aligned in width {{n:6}}. Exact output: {{out:squash size\\nbeet big}}.",
    "expected": "squash size\nbeet big",
    "require": {
      "re": /:\s*[<>]\s*\d/,
      "message": "Use :<8 and :>6 inside the f-strings."
    },
    "hint": "Use print(f\"{'squash':<8}{'size':>6}\") and print(f\"{'beet':<8}{'big':>6}\")."
  },
  {
    "id": 34,
    "kind": "challenge",
    "title": "stock check with isdigit",
    "intro": "Store numbers in a dictionary only when the text is digits.",
    "task": "Write {{fn:add_stock}} that takes a dictionary {{v:stock}}, a key {{v:label}} and some text {{v:amount}}. If {{fn:isdigit}} is true for amount, convert it with {{fn:int}} and store the number in stock under label. Start with {{v:stock}} holding {{s:\"item\"}} set to {{s:\"tea\"}}. Pick your own key and number text, and your own bad key and text. Call {{fn:add_stock}} with the good pair, then with the bad pair. Print the stored number after {{s:\"stored:\"}} and whether the bad key is in stock after {{s:\"bad:\"}}. Use your own values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+add_stock\s*\()(?=[\s\S]*\.isdigit\s*\(\s*\))(?=[\s\S]*int\s*\()/,
      "message": "Use isdigit() and int() inside add_stock, then print the stored number and whether the bad key is in stock."
    },
    "open": true
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "a line into fields",
    "ref": {
      "title": "split into named fields",
      "text": "split() gives a list. You can unpack it straight into names.",
      "code": "my_winch, my_pulley = \"turnip,big\".split(\",\")",
      "line": "Split() gives a list"
    },
    "lesson": {
      "lead": "One line of text often holds several fields. split() gives a list; unpack it into names.",
      "steps": [
        "\"turnip,big\".split(\",\") gives [\"turnip\", \"big\"].",
        "Two names on the left take the two values.",
        "The count must match, or you get an error."
      ],
      "code": "for line in ['turnip,big', 'cabbage,crisp']:\n    my_crowbar, my_hoist = line.split(',')\n    print(f'{my_crowbar:<6}{my_hoist}')",
      "output": "turnip  big\ncabbage crisp",
      "tip": "This is the usual way to read one line of data."
    },
    "task": "Split the text {{s:\"cabbage,crisp\"}} on the comma into {{v:wrench}} and {{v:feel}}, then print them in the sentence cabbage is crisp using an f-string. Exact output: {{out:cabbage is crisp}}.",
    "expected": "cabbage is crisp",
    "require": {
      "re": /\.split\s*\(\s*["'],["']\s*\)/,
      "message": "Split on the comma: .split(\",\")"
    },
    "hint": "Use wrench, feel = \"cabbage,crisp\".split(\",\"), then print(f\"{wrench} is {feel}\")."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "join with a separator",
    "ref": {
      "title": "join()",
      "text": "join(words) puts the words together.",
      "code": "print(\", \".join([\"carrot\", \"pumpkin\"]))",
      "line": "Join(words) puts the words together"
    },
    "lesson": {
      "lead": "join() is the opposite of split(). You call it on the separator.",
      "steps": [
        "Write the separator as text: \", \"",
        "Then .join(the_list).",
        "Every item in the list must be text."
      ],
      "code": "squashes = ['carrot', 'pumpkin', 'bake']\nprint(' and '.join(squashes))\nprint('-'.join(squashes))\nprint(''.join(['po', 'ta', 'to']))",
      "output": "carrot and pumpkin and bake\ncarrot-pumpkin-bake\nbutternut",
      "tip": "An empty separator glues the words: \"\".join(squashes)"
    },
    "task": "Join the list [{{s:\"carrot\"}}, {{s:\"pumpkin\"}}, {{s:\"bake\"}}] with {{s:\" / \"}} using {{fn:join}} and print the result. Exact output: {{out:carrot / pumpkin / bake}}.",
    "expected": "carrot / pumpkin / bake",
    "require": {
      "re": /\.join\s*\(/,
      "message": "Use .join() with the separator."
    },
    "hint": "Use print(\" / \".join([\"carrot\", \"pumpkin\", \"bake\"]))."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "one call after another",
    "ref": {
      "title": "chaining calls",
      "text": "lower(). They run left to right.",
      "code": "print(\"  Parsnip  \".strip().lower())",
      "line": "Lower()"
    },
    "lesson": {
      "lead": "You can chain calls. Each one works on the answer of the one before.",
      "steps": [
        "\"  Parsnip  \".strip() gives \"Parsnip\".",
        "Then .lower() makes it parsnip.",
        "Left to right, with no extra brackets."
      ],
      "code": "my_chock = ['  Parsnip  ', 'Shallot', ' bake ']\nfor my_stake in my_chock:\n    clean = my_stake.strip().lower()\n    print(f'[{my_stake}] -> {clean}')",
      "output": "[  Parsnip  ] -> parsnip\n[Shallot] -> shallot\n[ bake ] -> bake",
      "tip": "Two calls are easy to read. With three or more, use a variable between."
    },
    "task": "Choose your own word with extra spaces and capital letters, such as {{s:\"  Shallot  \"}}. Print it cleaned and lowercase in one chained line using {{fn:strip}} then {{fn:lower}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bprint\s*\()(?=[\s\S]*\.strip\s*\(\s*\)\.lower\s*\(\s*\))/,
      "message": "Use print() and chain strip() then lower()."
    },
    "hint": "Use print(\"  Shallot  \".strip().lower()) with your own word.",
    "open": true
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "count the words",
    "ref": {
      "title": "split() with no argument",
      "text": "split() with nothing in the brackets cuts on spaces and drops extra ones.",
      "code": "print(\"celery and pepper\".split())",
      "line": "Split() with nothing in the brackets cuts on spaces and drops extra ones"
    },
    "lesson": {
      "lead": "split() with no argument cuts text into words, on any number of spaces.",
      "steps": [
        "\"a  b\".split() gives [\"a\", \"b\"].",
        "Extra spaces disappear.",
        "len() then counts the words."
      ],
      "code": "main_chisel = ['celery and pepper', 'one small step', '  many   spaces  ']\nfor main_spanner in main_chisel:\n    words = main_spanner.split()\n    print(len(words), 'words:', ' '.join(words))",
      "output": "3 words: celery and pepper\n3 words: one small step\n2 words: many spaces",
      "tip": "With a separator, split keeps empty pieces. With none, it tidies the spaces."
    },
    "task": "Print how many words are in the sentence {{s:\"one small careful step\"}} using {{fn:split}} with no argument and {{fn:len}}. Exact output: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /\.split\s*\(\s*\)/,
      "message": "Use split() with nothing inside the brackets."
    },
    "hint": "Use print(len(\"one small careful step\".split()))."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "keep a tally",
    "ref": {
      "title": "counting with a dictionary",
      "text": "get(word, 0) + 1",
      "code": "main_clamp = {}\nfor main_vise in [\"a\", \"b\", \"a\"]:\n    main_clamp[main_vise] = main_clamp.get(main_vise, 0) + 1",
      "line": "Get(word, 0) + 1"
    },
    "lesson": {
      "lead": "A dictionary is a good place for a tally. get() gives 0 the first time.",
      "steps": [
        "Start with an empty dictionary.",
        "Each turn, get the old count, or 0, then add one.",
        "Store it back under the same key."
      ],
      "code": "main_wrench = {}\nfor word in 'squash tomato squash bake squash'.split():\n    main_wrench[word] = main_wrench.get(word, 0) + 1\nfor word in sorted(main_wrench):\n    print(f'{word:<6}{main_wrench[word]}')",
      "output": "bake  1\nsquash  3\ntomato 1",
      "tip": "The same line works for any number of words."
    },
    "task": "Count the words in the list [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"a\"}}, {{s:\"a\"}}] with a dictionary and {{fn:get}}. Print the count for {{s:\"a\"}} and the count for {{s:\"b\"}}. Exact output: {{out:3\\n1}}.",
    "expected": "3\n1",
    "require": {
      "re": /\.get\s*\(/,
      "message": "Use .get(word, 0) and then add one."
    },
    "hint": "Use counts[word] = counts.get(word, 0) + 1 in a loop, then print counts[\"a\"] and counts[\"b\"]."
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "timber rows doubled",
    "intro": "Parse lines, skip bad numbers and report doubles with a set.",
    "task": "Make your own list called {{v:lines}} with at least four lines in the form {{s:\"name,size\"}}. One line must have a size that is not a number. Use at least one name twice. Split each line on the comma and convert each size with {{fn:int}} inside a try block. Skip any bad row with {{fn:continue}}, and store double as size times {{n:2}}. Print each good row with {{fn:enumerate}} starting at {{n:1}} as number, name and double separated by spaces. Then print the total of the doubles after {{s:\"total\"}} and the number of different names after {{s:\"names\"}}. Pick your own names, sizes and one bad row.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*try\s*:)(?=[\s\S]*enumerate\s*\()(?=[\s\S]*set\s*\()(?=[\s\S]*int\s*\()/,
      "message": "Use int() inside try, skip bad rows with continue, then enumerate() and set() for the report."
    },
    "open": true
  }
];
