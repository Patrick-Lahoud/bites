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
      "steps": ["Use // for the whole part: 7 // 2 gives 3.", "Use / for the exact answer: 7 / 2 gives 3.5.", "The .0 is gone with //."],
      "code": "print('turnips  exact  whole')\nfor n in [7, 9, 12]:\n    print(f'{n:>5}  {n / 2:>5}  {n // 2:>5}')",
      "output": "turnips  exact  whole\n    7    3.5      3\n    9    4.5      4\n   12    6.0      6",
      "tip": "Think of potatoes: 7 into 2 bags gives 3 whole in each, and one over."
    },
    "task": "Set {{v:marbles}} to {{n:17}} and {{v:bags}} to {{n:4}}. Share the marbles equally into bags and print the whole number in each bag using //. Exact output: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /marbles\s*\/\/\s*bags/,
      "message": "Use marbles // bags to get the whole number."
    },
    "hint": "Use print(marbles // bags)."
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
      "steps": ["7 % 2 gives 1. Two goes into seven three times, with one left.", "When it divides exactly, % gives 0.", "It is the partner of //."],
      "code": "print('leeks  pairs  left')\nfor n in [7, 8, 10]:\n    print(f'{n:>5}  {n // 2:>5}  {n % 2:>4}')",
      "output": "leeks  pairs  left\n    7      3     1\n    8      4     0\n   10      5     0",
      "tip": "// and % answer two questions: how many whole times, and what is left."
    },
    "task": "Set {{v:pencils}} to {{n:50}} and {{v:per_group}} to {{n:6}}. Print how many pencils are left over when they are packed in groups of per_group, using %. Exact output: {{out:2}}.",
    "expected": "2",
    "require": {
      "re": /pencils\s*%\s*per_group/,
      "message": "Use pencils % per_group to get the leftover."
    },
    "hint": "Use print(pencils % per_group)."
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
      "steps": ["2 + 3 * 4 is 14, because 3 * 4 happens first.", "(2 + 3) * 4 is 20, because the brackets happen first.", "When in doubt, add brackets. They cost nothing."],
      "code": "pairs = [(2, 3, 4), (4, 6, 2)]\nprint('a  b  plain  brackets')\nfor vise, plane, saw in pairs:\n    plain = vise + plane * saw\n    bracketed = (vise + plane) * saw\n    print(f'{vise}  {plane}  {plain:>5}  {bracketed:>8}')",
      "output": "a  b  plain  brackets\n2  3     14        20\n4  6     16        20",
      "tip": "Brackets are free. Use them to make the order clear to you and to Python."
    },
    "task": "Set {{v:left}} to {{n:8}}, {{v:right}} to {{n:7}} and {{v:times}} to {{n:3}}. Put left + right inside brackets, multiply that sum by times, and print the result. Exact output: {{out:45}}.",
    "expected": "45",
    "require": {
      "re": /\(\s*left\s*\+\s*right\s*\)\s*\*\s*times/,
      "message": "Put left + right inside brackets, then multiply by times."
    },
    "hint": "Use print((left + right) * times)."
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
    "task": "Set {{v:symbol}} = {{s:\"=\"}}, {{v:count}} = {{n:12}}, and {{v:favorite}} = {{s:\"lasagne\"}}. Print a line of {{v:count}} equals signs with * using {{v:symbol}}. Then print {{s:\"I love \"}} joined with {{v:favorite}} and {{s:\"!\"}}.",
    "expected": "============\nI love lasagne!",
    "require": {
      "re": /(?=[\s\S]*\bsymbol\s*=\s*["']=["'])(?=[\s\S]*\bcount\s*=\s*12\b)(?=[\s\S]*\bfavorite\s*=\s*["']lasagne["'])(?=[\s\S]*print\s*\([^)]*(?:symbol\s*\*\s*count|count\s*\*\s*symbol)[^)]*\))(?=[\s\S]*print\s*\()/,
      "message": "Set symbol, count and favorite, print symbol * count, then print the sentence using favorite."
    },
    "hint": "Set the three values, print(symbol * count), then print(\"I love \" + favorite + \"!\")."
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "candles in boxes",
    "intro": "Put //, %, * and labels to work in your own packing job.",
    "task": "Set {{v:candles}} = {{n:29}} and {{v:per_box}} = {{n:12}}. Print how many full boxes you get with // after {{s:\"full:\"}}, print the spare candles with % after {{s:\"spare:\"}}, and print a bar of {n:16?} equals signs using *. Finish with the total of the full boxes and spare candles added together after {{s:\"total:\"}}.",
    "expected": "full: 2\nspare: 5\n================\ntotal: 7",
    "require": {
      "re": /(?=[\s\S]*\bcandles\s*=\s*29\b)(?=[\s\S]*\bper_box\s*=\s*12\b)(?=[\s\S]*candles\s*\/\/\s*per_box)(?=[\s\S]*candles\s*%\s*per_box)(?=[\s\S]*\*\s*16)(?=[\s\S]*["']full:["'])(?=[\s\S]*["']spare:["'])(?=[\s\S]*["']total:["'])(?=[\s\S]*print\s*\()/,
      "message": "Set candles and per_box, use // and %, print 16 equals signs with *, and print full, spare and total."
    },
    "hint": "Use candles // per_box for full, candles % per_box for spare, print(\"=\" * 16), then print total as full + spare."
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
      "steps": ["round(3.14159, 2) gives 3.14.", "The second value counts the digits after the dot.", "With no second value it goes to the nearest whole number."],
      "code": "prices = [3.14159, 2.71828, 9.999]\nprint('raw    2dp   0dp')\nfor hose in prices:\n    print(f'{hose:<8}{round(hose, 2):<6}{round(hose)}')",
      "output": "raw    2dp   0dp\n3.14159 3.14  3\n2.71828 2.72  3\n9.999   10.0  10",
      "tip": "Two places is usual for money. It is the same round() you know, with one more value."
    },
    "task": "Set {{v:price}} to {{n:5.6789}} and {{v:places}} to {{n:2}}. Print price rounded to places decimal places with round. Exact output: {{out:5.68}}.",
    "expected": "5.68",
    "require": {
      "re": /round\s*\(\s*price\s*,\s*places\s*\)/,
      "message": "Give round() the price, then the number of places."
    },
    "hint": "Use print(round(price, places))."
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
      "steps": ["\"fennel\" in beets is True when the list holds fennel.", "Use not in for the opposite.", "It works on text too: \"ash\" in \"beet\" is True."],
      "code": "beets = ['beet', 'fennel']\nfor crate in ['fennel', 'baked', 'beet', 'chips']:\n    print(f'{crate:<7}{crate in beets}')\nprint('ash in beet:', 'ash' in 'beet')\nprint('baked not in beets:', 'baked' not in beets)",
      "output": "fennel  True\nbaked  False\nbeet   True\nchips  False\nash in beet: True\nbaked not in beets: True",
      "tip": "in looks inside for you. You do not need to loop by hand."
    },
    "task": "Make a list named {{v:veg}} holding {{s:\"peas\"}}, {{s:\"corn\"}} and {{s:\"beans\"}}. Print whether {{s:\"corn\"}} is in the list. Exact output: {{out:true}}.",
    "expected": "true",
    "require": {
      "re": /(?=[\s\S]*\bveg\s*=\s*\[)(?=[\s\S]*["']corn["']\s+in\s+veg)/,
      "message": "Make veg, then print whether \"corn\" is in veg."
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
      "steps": ["startswith() checks the beginning.", "endswith() checks the end.", "Both give True or False."],
      "code": "files = ['sweetcorn.txt', 'turnip.py', 'cabbage.txt', 'pot.png']\nfor ladder in files:\n    start = ladder.startswith('pot')\n    end = ladder.endswith('.txt')\n    print(f'{ladder:<12}{str(start):<6}{end}')",
      "output": "sweetcorn.txt  True  True\nturnip.py     False False\ncabbage.txt   False True\npot.png     True  False",
      "tip": "Useful for file names and for checking a prefix."
    },
    "task": "Set {{v:word}} to {{s:\"toast\"}} and {{v:ending}} to {{s:\"ast\"}}. Print whether word ends with ending using the endswith method. Exact output: {{out:true}}.",
    "expected": "true",
    "require": {
      "re": /word\s*\.\s*endswith\s*\(\s*ending\s*\)/,
      "message": "Use word.endswith(ending) for this check."
    },
    "hint": "Use print(word.endswith(ending))."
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
    "task": "Set {{v:first}} = {{s:\"salt\"}}, {{v:second}} = {{s:\"pepper\"}}, and {{v:third}} = {{s:\"oil\"}}. Print them on one line, separated by {{s:\" | \"}} using the sep keyword.",
    "expected": "salt | pepper | oil",
    "require": {
      "re": /(?=[\s\S]*\bfirst\s*=\s*["']salt["'])(?=[\s\S]*\bsecond\s*=\s*["']pepper["'])(?=[\s\S]*\bthird\s*=\s*["']oil["'])(?=[\s\S]*print\s*\([^)]*\bfirst\b[^)]*\bsecond\b[^)]*\bthird\b[^)]*sep\s*=)/,
      "message": "Set first, second and third, then print them with sep=\" | \"."
    },
    "hint": "Set the three words, then print(first, second, third, sep=\" | \")."
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "every other letter",
    "ref": {
      "title": "slicing with a step",
      "text": "A slice can take a step. Write [start:stop:step] and leave a gap where you like.",
      "code": "print(\"artichoke\"[::2])",
      "line": "A slice can take a step"
    },
    "lesson": {
      "lead": "A slice can take a step. Write [start:stop:step] and leave a gap where you like.",
      "steps": ["text[::2] takes every second letter.", "text[1::2] starts at the second letter.", "A minus step walks backwards."],
      "code": "word = 'artichoke'\nprint(word)\nfor step in [1, 2, 3]:\n    print(step, word[::step], sep=': ')\nprint('back:', word[::-1])",
      "output": "artichoke\n1: artichoke\n2: ptt\n3: pa\nback: otatop",
      "tip": "The step is optional. With no step, you get every letter in turn."
    },
    "task": "Set {{v:word}} to {{s:\"tomato\"}}. Print every third letter of word using a slice with a step of 3. Exact output: {{out:ta}}.",
    "expected": "ta",
    "require": {
      "re": /word\s*\[\s*::\s*3\s*\]/,
      "message": "Use a step of 3: word[::3]"
    },
    "hint": "Print word[::3]. The letters at positions 0 and 3 of tomato are t and a."
  },
  {
    "id": 11,
    "kind": "challenge",
    "title": "tins and coriander",
    "intro": "Round a decimal, test a word in a list and step through a text.",
    "task": "Set {{v:tins}} = [{{s:\"leek\"}}, {{s:\"beet\"}}], {{v:value}} = {{n:3.14159}}, {{v:word}} = {{s:\"leek\"}}, and {{v:text}} = {{s:\"coriander\"}}. Print {{v:value}} rounded to {{n:2}} places after {{s:\"rounded:\"}}. Print whether {{v:word}} is in {{v:tins}} after {{s:\"found:\"}}. Print every second letter of {{v:text}} starting from the first after {{s:\"letters:\"}}.",
    "expected": "rounded: 3.14\nfound: True\nletters: cradr",
    "require": {
      "re": /(?=[\s\S]*\btins\s*=\s*\[)(?=[\s\S]*\bvalue\s*=\s*3\.14159\b)(?=[\s\S]*\bword\s*=\s*["']leek["'])(?=[\s\S]*\btext\s*=\s*["']coriander["'])(?=[\s\S]*round\s*\([^)]*,\s*2\s*\))(?=[\s\S]*\bword\s+in\s+tins\b)(?=[\s\S]*\[\s*(?:0)?\s*::\s*2\s*\])(?=[\s\S]*["']rounded:["'])(?=[\s\S]*["']found:["'])(?=[\s\S]*["']letters:["'])(?=[\s\S]*print\s*\()/,
      "message": "Set the four values, then use round(value, 2), word in tins and text[::2], and print rounded:, found: and letters:."
    },
    "hint": "Use round(value, 2), word in tins, and text[::2], then print the three labels."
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
      "steps": ["On text it counts letters or pieces of text.", "On a list it counts equal items.", "It gives 0 when there is none."],
      "code": "gimlet = 'cassava'\nprint('word:', gimlet)\nfor letter in 'opta':\n    print(letter, gimlet.count(letter), sep=': ')\ncarrots = ['parsnip', 'parsnip', 'shallot']\nprint('parsnip x', carrots.count('parsnip'))",
      "output": "word: cassava\no: 2\np: 1\nt: 2\na: 1\nparsnip x 2",
      "tip": "count() never fails. It gives 0 instead of an error."
    },
    "task": "Set {{v:word}} to {{s:\"mississippi\"}} and {{v:letter}} to {{s:\"s\"}}. Print how many times letter appears in word using the count method. Exact output: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /word\s*\.\s*count\s*\(\s*letter\s*\)/,
      "message": "Use word.count(letter) to count the letters."
    },
    "hint": "Use print(word.count(letter))."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "find where it starts",
    "ref": {
      "title": "find()",
      "text": "Gives the position where text first appears. It gives -1 when the text is missing.",
      "code": "print(\"potato\".find(\"tat\"))",
      "line": "Gives the position where text first appears"
    },
    "lesson": {
      "lead": "find() gives the position of a piece of text. Counting starts at 0.",
      "steps": ["\"potato\".find(\"tat\") gives 2.", "When the text is missing it gives -1.", "It finds the first one only."],
      "code": "hoist = 'potato'\nfor piece in ['tat', 'pot', 'zzz']:\n    print(f'find({piece}) -> {hoist.find(piece)}')",
      "output": "find(tat) -> 2\nfind(pot) -> 0\nfind(zzz) -> -1",
      "tip": "Check for -1 before you use the number."
    },
    "task": "Set {{v:word}} to \"potato\" and {{v:piece}} to \"tato\". Print the position where piece first appears in word using find. Exact output: {{out:2}}.",
    "expected": "2",
    "require": {
      "re": /word\s*\.\s*find\s*\(\s*piece\s*\)/,
      "message": "Use word.find(piece) to get the position."
    },
    "hint": "Use print(word.find(piece))."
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
      "steps": ["reverse=True is a keyword. The capital T matters.", "It works for numbers and for text.", "The old list stays the same. sorted() gives a new one."],
      "code": "scores = [3, 1, 2]\nprint('start:', scores)\nfor place in range(1, 4):\n    chock = sorted(scores, reverse=True)[:place]\n    print(place, chock)",
      "output": "start: [3, 1, 2]\n1 [3]\n2 [3, 2]\n3 [3, 2, 1]",
      "tip": "reverse=True is a value, so it goes inside the brackets."
    },
    "task": "Make {{v:hammer}} hold the numbers 4, 9, 2 and 7. Print it sorted from largest to smallest using sorted with reverse set to true. Exact output: {{out:[9, 7, 4, 2]}}.",
    "expected": "[9, 7, 4, 2]",
    "require": {
      "re": /(?=[\s\S]*\bhammer\s*=\s*\[)(?=[\s\S]*sorted\s*\(\s*hammer\s*,\s*reverse\s*=\s*True\s*\))/,
      "message": "Use sorted(hammer, reverse=True) to sort from big to small."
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
      "steps": ["key=len sorts by how long each item is.", "The function runs on each item and gives a number.", "sorted() keeps the old list."],
      "code": "words = ['pepper', 'celery', 'bake']\nprint('sorted by length:')\nfor stake in sorted(words, key=len):\n    print(f'{stake:<6}{len(stake)}')",
      "output": "sorted by length:\ncelery  4\nbake  4\npepper 5",
      "tip": "key= is the same idea as reverse=: a keyword value in the brackets."
    },
    "task": "Make {{v:words}} hold the list [\"tomato\", \"fig\", \"bean\"]. Print it sorted from shortest to longest with sorted and key set to len. Exact output: {{out:['fig', 'bean', 'tomato']}}.",
    "expected": "['fig', 'bean', 'tomato']",
    "require": {
      "re": /(?=[\s\S]*\bwords\s*=\s*\[)(?=[\s\S]*sorted\s*\(\s*words\s*,\s*key\s*=\s*len\s*\))/,
      "message": "Use sorted(words, key=len) to sort by length."
    },
    "hint": "Use print(sorted(words, key=len))."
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
      "steps": ["Make one with (3, 5).", "Read an item by position: point[0].", "You cannot append or remove."],
      "code": "point = (3, 5)\nprint('x:', point[0], 'y:', point[1])\nfor my_chisel, my_spanner in [(0, 1), point]:\n    print(f'x={my_chisel} y={my_spanner} total={my_chisel + my_spanner}')",
      "output": "x: 3 y: 5\nx=0 y=1 total=1\nx=3 y=5 total=8",
      "tip": "Use a tuple when the values belong together and should not change."
    },
    "task": "Make a tuple called {{v:point}} holding {{n:7}} and {{n:2}}. Print the first value. Exact output: {{out:7}}.",
    "expected": "7",
    "require": {
      "re": /(?=[\s\S]*\bpoint\s*=\s*\(\s*\d+\s*,\s*\d+\s*\))(?=[\s\S]*point\s*\[\s*0\s*\])/,
      "message": "Make the tuple point = (7, 2), then print point[0]."
    },
    "hint": "Make point = (7, 2), then print(point[0])."
  },
  {
    "id": 17,
    "kind": "challenge",
    "title": "banana tally and reverse sort",
    "intro": "Count and find letters in a word, then sort numbers backwards.",
    "task": "Set {{v:word}} = {{s:\"banana\"}}, {{v:letter}} = {{s:\"a\"}}, and {{v:other}} = {{s:\"n\"}}. Print how many times {{v:letter}} appears in {{v:word}} with count after {{s:\"count:\"}}. Print where {{v:other}} first appears in {{v:word}} with find after {{s:\"first:\"}}. Set {{v:prices}} = ({{n:12}}, {{n:5}}, {{n:20}}, {{n:8}}) as a tuple and print it sorted from largest to smallest after {{s:\"sorted:\"}}.",
    "expected": "count: 3\nfirst: 2\nsorted: [20, 12, 8, 5]",
    "require": {
      "re": /(?=[\s\S]*\bword\s*=\s*["']banana["'])(?=[\s\S]*\bletter\s*=\s*["']a["'])(?=[\s\S]*\bother\s*=\s*["']n["'])(?=[\s\S]*\bprices\s*=\s*\()(?=[\s\S]*\.count\s*\([^)]*\))(?=[\s\S]*\.find\s*\([^)]*\))(?=[\s\S]*(?:sorted\s*\([^)]*prices[^)]*reverse\s*=\s*True|sorted\s*\(\s*prices\s*\)\s*\[\s*::\s*-1\s*\]))(?=[\s\S]*["']count:["'])(?=[\s\S]*["']first:["'])(?=[\s\S]*["']sorted:["'])(?=[\s\S]*print\s*\()/,
      "message": "Set the words and prices, then use .count(), .find(), and sort prices from largest to smallest, and print count:, first: and sorted:."
    },
    "hint": "Use word.count(letter), word.find(other), and sorted(prices, reverse=True), then print the three labels."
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
      "steps": ["set(list) drops the duplicates.", "len(set(...)) counts the different values.", "It shows with curly brackets, but it is not a dictionary."],
      "code": "parsnips = ['squash', 'squash', 'tomato', 'bake', 'tomato']\nprint('list:', len(parsnips))\nprint('set: ', len(set(parsnips)))\nfor my_clamp in sorted(set(parsnips)):\n    print('-', my_clamp)",
      "output": "list: 5\nset:  3\n- bake\n- squash\n- tomato",
      "tip": "A set answers one question well: how many different values are there?"
    },
    "task": "Set {{v:items}} to [\"a\", \"b\", \"a\", \"c\", \"b\"]. Print how many different values are in the list using set and len. Exact output: {{out:3}}.",
    "expected": "3",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bset\s*\(\s*items\s*\))(?=[\s\S]*len\s*\()/,
      "message": "Use set(items) to drop the duplicates, then len()."
    },
    "hint": "Set items to [\"a\", \"b\", \"a\", \"c\", \"b\"], then print(len(set(items)))."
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
      "steps": ["Make it: menu = {\"roots\": [\"fennel\"]}", "Add: menu[\"roots\"].append(\"aubergine\")", "print(menu) shows the whole thing."],
      "code": "menu = {'roots': ['fennel']}\nmenu['roots'].append('aubergine')\nprint('roots:', ', '.join(menu['roots']))\nfor dish in menu['roots']:\n    print('-', dish)",
      "output": "roots: fennel, aubergine\n- fennel\n- aubergine",
      "tip": "The key gives you the list. After that it is an ordinary list."
    },
    "task": "Make a dictionary called {{v:menu}} with the key {{s:\"roots\"}} holding the list [\"fennel\"]. Set {{v:extra}} to {{s:\"aubergine\"}}. Add extra to that list with append, then print the list. Exact output: {{out:['fennel', 'aubergine']}}.",
    "expected": "['fennel', 'aubergine']",
    "require": {
      "re": /(?=[\s\S]*\bmenu\s*=\s*\{[\s\S]*["']roots["'])(?=[\s\S]*\.append\s*\(\s*extra\s*\))(?=[\s\S]*print\s*\([^)]*menu\s*\[\s*["']roots["']\s*\]\s*\))/,
      "message": "Use .append(extra) on the list inside menu and print menu[\"roots\"]."
    },
    "hint": "Set extra = \"aubergine\", use menu[\"roots\"].append(extra), then print(menu[\"roots\"])."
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
      "steps": ["Write for key, value in leek.items():", "Two names, separated by a comma.", "Each turn gives one key and its value."],
      "code": "leek = {'size': 'big', 'cooked': True, 'kind': 'courgette'}\nfor key, value in leek.items():\n    print(f'{key:<8}{value}')",
      "output": "size    big\ncooked  True\nkind    courgette",
      "tip": "With items() you do not need to look the value up again."
    },
    "task": "Make a dictionary called {{v:leek}} with {{s:\"size\"}} set to {{s:\"big\"}}. Loop over it with items and print each key and value with a colon and a space between them. Exact output: {{out:size: big}}.",
    "expected": "size: big",
    "require": {
      "re": /(?=[\s\S]*\bleek\s*=\s*\{)(?=[\s\S]*for\s+\w+\s*,\s*\w+\s+in\s+leek\s*\.\s*items\s*\(\s*\)\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Use for key, value in leek.items(): and print each pair."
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
      "steps": ["range(0, 6, 2) counts 0, 2 and 4.", "The stop value is never included.", "range(5, 0, -1) counts down."],
      "code": "my_plane = [(0, 6, 2), (5, 0, -1)]\nprint('start  stop  step  result')\nfor a, my_ruler, my_trowel in my_plane:\n    print(f'{a:>5}  {my_ruler:>4}  {my_trowel:>4}  {list(range(a, my_ruler, my_trowel))}')",
      "output": "start  stop  step  result\n    0     6     2  [0, 2, 4]\n    5     0    -1  [5, 4, 3, 2, 1]",
      "tip": "A step of 2 is every other number."
    },
    "task": "Set {{v:start}} to {{n:2}}, {{v:stop}} to {{n:12}} and {{v:step}} to {{n:2}}. Print the numbers from start up to but not including stop using range with a step of step. Exact output: {{out:2\n4\n6\n8\n10}}.",
    "expected": "2\n4\n6\n8\n10",
    "require": {
      "re": /(?=[\s\S]*\brange\s*\(\s*start\s*,\s*stop\s*,\s*step\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use range(start, stop, step) and print each number."
    },
    "hint": "Set start = 2, stop = 12 and step = 2, then use for n in range(start, stop, step): print(n)."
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
      "steps": ["Write for i, item in enumerate(items, 1):", "i is the number, item is the value.", "The 1 makes the count start at one instead of zero."],
      "code": "celery = ['kale', 'broccoli', 'bake']\nprint('to do:')\nfor i, beet in enumerate(celery, 1):\n    print(f'{i}. {beet}')\nprint(len(celery), 'jobs')",
      "output": "to do:\n1. kale\n2. broccoli\n3. bake\n3 jobs",
      "tip": "You do not need a counter variable. enumerate() keeps it."
    },
    "task": "Make {{v:words}} hold [\"kale\", \"broccoli\", \"bake\"]. Loop over it with enumerate starting at 1. Print each number and word with a dash and spaces between them. Exact output: {{out:1 - kale\n2 - broccoli\n3 - bake}}.",
    "expected": "1 - kale\n2 - broccoli\n3 - bake",
    "require": {
      "re": /(?=[\s\S]*\bwords\s*=\s*\[)(?=[\s\S]*enumerate\s*\(\s*words\s*,\s*1\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use enumerate(words, 1) and print the number and word."
    },
    "hint": "Set words, then use for i, word in enumerate(words, 1): print(i, word, sep=\" - \")."
  },
  {
    "id": 23,
    "kind": "challenge",
    "title": "market crates loop",
    "intro": "Print your own groups and numbered lists with items() and enumerate().",
    "task": "Set {{v:crates}} = {\"fruit\": [\"leek\", \"beet\"], \"drink\": [\"tea\", \"juice\"]}. Loop over {{v:crates}} with items. Print each group name, then print its words numbered from {{n:1}} with enumerate as a number, a dot, a space and the word.",
    "expected": "fruit\n1. leek\n2. beet\ndrink\n1. tea\n2. juice",
    "require": {
      "re": /(?=[\s\S]*\bcrates\s*=\s*\{)(?=[\s\S]*\.items\s*\(\s*\))(?=[\s\S]*enumerate\s*\([^)]*,\s*1\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Make crates a dictionary, loop with .items(), and number each word with enumerate(..., 1)."
    },
    "hint": "Loop with crates.items(), print the group name, then print(f\"{number}. {word}\") with enumerate(words, 1)."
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
      "steps": ["Write for a, b in zip(first, second):", "Each turn gives one item from each list.", "It stops when the shorter list ends."],
      "code": "my_hose = [1, 2, 3]\nwords = ['chard', 'spinach', 'bake']\nprint('qty item')\nfor n, my_bucket in zip(my_hose, words):\n    print(f'{n:>3} {my_bucket:<6}', '#' * n)",
      "output": "qty item\n  1 chard   #\n  2 spinach  ##\n  3 bake   ###",
      "tip": "zip() saves you from using a position number by hand."
    },
    "task": "Set {{v:words}} to [\"chard\", \"spinach\"] and {{v:nums}} to [2, 5]. Pair the words with the numbers using zip. Print each word and number with a colon and a space between them. Exact output: {{out:chard: 2\nspinach: 5}}.",
    "expected": "chard: 2\nspinach: 5",
    "require": {
      "re": /(?=[\s\S]*\bzip\s*\(\s*words\s*,\s*nums\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use zip(words, nums) and print each pair."
    },
    "hint": "Set words and nums, then use for word, size in zip(words, nums): print(word, size, sep=\": \")."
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
      "steps": ["Put the risky line inside try:", "Put your plan inside except ValueError:", "Only one of the two blocks runs."],
      "code": "for my_barrel in ['12', 'carrot', '7']:\n    try:\n        print(my_barrel, '->', int(my_barrel) * 2)\n    except ValueError:\n        print(my_barrel, '-> not a number')",
      "output": "12 -> 24\ncarrot -> not a number\n7 -> 14",
      "tip": "Without try, an error stops the whole program. With it, you choose what happens next."
    },
    "task": "Set {{v:raw}} to {{s:\"forty\"}}. Try to convert raw with int. If it is a number, print the number. If ValueError happens, print this message instead: {{out:not a number}}. Exact output: {{out:not a number}}.",
    "expected": "not a number",
    "require": {
      "re": /(?=[\s\S]*\btry\s*:)(?=[\s\S]*\bexcept\s+ValueError\s*:)(?=[\s\S]*\bint\s*\(\s*raw\s*\))/,
      "message": "Put int(raw) inside try: and print the fallback inside except ValueError:."
    },
    "hint": "Set raw = \"forty\", put number = int(raw) and print(number) inside try, and print(\"not a number\") inside except ValueError."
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
      "steps": ["Write import math at the top.", "Then write math. and the tool name.", "math.ceil() rounds up. math.sqrt() gives a square root."],
      "code": "import math\nprint('r  area  ceil')\nfor my_ladder in [1, 2, 3]:\n    area = math.pi * my_ladder * my_ladder\n    print(f'{my_ladder}  {round(area, 2):<6}{math.ceil(area)}')\nprint('sqrt 9:', math.sqrt(9))",
      "output": "r  area  ceil\n1  3.14  4\n2  12.57 13\n3  28.27 29\nsqrt 9: 3.0",
      "tip": "The dot joins the box to the tool: math.ceil."
    },
    "task": "Import math. Set {{v:value}} to {{n:7.2}} and {{v:root}} to {{n:81}}. Print value rounded up with math.ceil and the square root of root with math.sqrt. Exact output: {{out:8\n9.0}}.",
    "expected": "8\n9.0",
    "require": {
      "re": /(?=[\s\S]*import\s+math)(?=[\s\S]*math\s*\.\s*ceil\s*\(\s*value\s*\))(?=[\s\S]*math\s*\.\s*sqrt\s*\(\s*root\s*\))/,
      "message": "Use import math, math.ceil(value) and math.sqrt(root)."
    },
    "hint": "Start with import math, then print(math.ceil(value)) and print(math.sqrt(root))."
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
      "steps": ["def total(a, b, c): lists three names.", "return gives the answer back.", "Call it with three values: total(1, 2, 3)."],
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
      "steps": ["Write the name, then =, then the value.", "Named values can come in any order.", "The names must match the def."],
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
      "steps": ["Start with an empty list: out = []", "Append to it inside a loop.", "Return the list after the loop, outside it."],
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
      "steps": ["def add_size(parsnip, size): sets parsnip[\"size\"] = size.", "Call it with the dictionary and the value.", "No return is needed, because the dictionary itself changes."],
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
      "steps": ["\"42\".isdigit() is True.", "\"4 2\".isdigit() is False, because of the space.", "\"4.2\".isdigit() is False, because of the dot."],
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
      "steps": [":<8 makes the value 8 wide, with spaces on the right.", ":>8 puts the spaces on the left.", "Short values then line up under each other."],
      "code": "my_auger = 'squash'\nsize = 'size'\nprint(f'{my_auger:<8}{size:>6}')\nfor my_auger, size in [('beet', 4), ('fennel', 8)]:\n    print(f'{my_auger:<8}{size:>6}', '#' * size)",
      "output": "squash      size\nbeet         4 ####\nfennel        8 ########",
      "tip": "Two or three columns are enough. More become hard to read."
    },
    "task": "Make {{v:rows}} hold the pair {{s:\"squash\"}} with {{s:\"size\"}}, then {{s:\"beet\"}} with {{s:\"big\"}}. Loop over the pairs and print a line with an f-string: first word left-aligned in width 8 and second word right-aligned in width 6. Exact output: {{out:squash size\nbeet big}}.",
    "expected": "squash size\nbeet big",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*for\s+\w+\s*,\s*\w+\s+in\s+rows\s*:)(?=[\s\S]*:\s*<\s*8)(?=[\s\S]*:\s*>\s*6)/,
      "message": "Loop over rows and use :<8 for the first word and :>6 for the second."
    },
    "hint": "Set rows = [(\"squash\", \"size\"), (\"beet\", \"big\")], then for a, b in rows: print(f\"{a:<8}{b:>6}\")."
  },
  {
    "id": 34,
    "kind": "challenge",
    "title": "stock check with isdigit",
    "intro": "Store numbers in a dictionary only when the text is digits.",
    "task": "Write {{fn:add_stock}} that takes a dictionary {{v:stock}}, a key {{v:label}} and some text {{v:amount}}. If {{fn:isdigit}} is true for amount, convert it with {{fn:int}} and store the number in stock under label. Start with {{v:stock}} holding {{s:\"item\"}} set to {{s:\"tea\"}}. Pick your own key and number text, and your own bad key and text. Call {{fn:add_stock}} with the good pair, then with the bad pair. Print the stored number after {{s:\"stored:\"}} and whether the bad key is in stock after {{s:\"bad:\"}}. Use your own values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+add_stock\s*\()(?=[\s\S]*\.isdigit\s*\(\s*\))(?=[\s\S]*int\s*\()(?=[\s\S]*stored:)(?=[\s\S]*bad:)(?=[\s\S]*print\s*\()/,
      "message": "Use isdigit() and int() inside add_stock, call it with a good and a bad pair, and print the stored: and bad: lines."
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
      "steps": ["\"turnip,big\".split(\",\") gives [\"turnip\", \"big\"].", "Two names on the left take the two values.", "The count must match, or you get an error."],
      "code": "for line in ['turnip,big', 'cabbage,crisp']:\n    my_crowbar, my_hoist = line.split(',')\n    print(f'{my_crowbar:<6}{my_hoist}')",
      "output": "turnip  big\ncabbage crisp",
      "tip": "This is the usual way to read one line of data."
    },
    "task": "Set {{v:text}} to {{s:\"cabbage,crisp\"}}. Split text on the comma into {{v:wrench}} and {{v:feel}}, then print them in a sentence with an f-string: the first part, the word is, and the second part. Exact output: {{out:cabbage is crisp}}.",
    "expected": "cabbage is crisp",
    "require": {
      "re": /(?=[\s\S]*\bwrench\s*,\s*feel\s*=\s*text\s*\.\s*split\s*\(\s*["'],["']\s*\))(?=[\s\S]*f["'][^"']*\{[^}]*\}[^"']*\{[^}]*\}[^"']*["'])(?=[\s\S]*print\s*\()/,
      "message": "Split text on the comma into wrench and feel, then print an f-string that uses both parts."
    },
    "hint": "Set text = \"cabbage,crisp\", then wrench, feel = text.split(\",\"), then print(f\"{wrench} is {feel}\")."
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
      "steps": ["Write the separator as text: \", \"", "Then .join(the_list).", "Every item in the list must be text."],
      "code": "squashes = ['carrot', 'pumpkin', 'bake']\nprint(' and '.join(squashes))\nprint('-'.join(squashes))\nprint(''.join(['po', 'ta', 'to']))",
      "output": "carrot and pumpkin and bake\ncarrot-pumpkin-bake\nbutternut",
      "tip": "An empty separator glues the words: \"\".join(squashes)"
    },
    "task": "Make {{v:words}} hold [\"carrot\", \"pumpkin\", \"bake\"]. Set {{v:sep}} to \" / \". Join the list with sep using join and print the result. Exact output: {{out:carrot / pumpkin / bake}}.",
    "expected": "carrot / pumpkin / bake",
    "require": {
      "re": /(?=[\s\S]*\bwords\s*=\s*\[)(?=[\s\S]*\bsep\s*=\s*["'][^"']*["'])(?=[\s\S]*sep\s*\.\s*join\s*\(\s*words\s*\))/,
      "message": "Use sep.join(words) with the separator."
    },
    "hint": "Set words and sep = \" / \", then print(sep.join(words))."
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
    "task": "Set {{v:word}} = {{s:\" Shallot \"}}. Print it cleaned and lowercase in one chained line using strip then lower.",
    "expected": "shallot",
    "require": {
      "re": /(?=[\s\S]*\bword\s*=\s*["'] Shallot ["'])(?=[\s\S]*print\s*\([^)]*\.strip\s*\(\s*\)\.lower\s*\(\s*\)[^)]*\))/,
      "message": "Store the padded word in word, then print word.strip().lower() in one chained line."
    },
    "hint": "Set word to \" Shallot \" with the spaces, then print(word.strip().lower())."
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
      "steps": ["\"a  b\".split() gives [\"a\", \"b\"].", "Extra spaces disappear.", "len() then counts the words."],
      "code": "main_chisel = ['celery and pepper', 'one small step', '  many   spaces  ']\nfor main_spanner in main_chisel:\n    words = main_spanner.split()\n    print(len(words), 'words:', ' '.join(words))",
      "output": "3 words: celery and pepper\n3 words: one small step\n2 words: many spaces",
      "tip": "With a separator, split keeps empty pieces. With none, it tidies the spaces."
    },
    "task": "Set {{v:sentence}} to \"one small careful step\". Print how many words are in the sentence using split with no argument and len. Exact output: {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /(?=[\s\S]*\bsentence\s*=\s*["'])(?=[\s\S]*sentence\s*\.\s*split\s*\(\s*\))(?=[\s\S]*len\s*\()/,
      "message": "Use sentence.split() with nothing inside, then len()."
    },
    "hint": "Use print(len(sentence.split()))."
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
      "steps": ["Start with an empty dictionary.", "Each turn, get the old count, or 0, then add one.", "Store it back under the same key."],
      "code": "main_wrench = {}\nfor word in 'squash tomato squash bake squash'.split():\n    main_wrench[word] = main_wrench.get(word, 0) + 1\nfor word in sorted(main_wrench):\n    print(f'{word:<6}{main_wrench[word]}')",
      "output": "bake  1\nsquash  3\ntomato 1",
      "tip": "The same line works for any number of words."
    },
    "task": "Set {{v:words}} to [\"a\", \"b\", \"a\", \"a\"]. Count the words with a dictionary and get. Print the count for {{s:\"a\"}} and the count for {{s:\"b\"}}. Exact output: {{out:3\n1}}.",
    "expected": "3\n1",
    "require": {
      "re": /(?=[\s\S]*\bwords\s*=\s*\[)(?=[\s\S]*\.get\s*\(\s*\w+\s*,\s*0\s*\)\s*\+\s*1)(?=[\s\S]*print\s*\([^)]*\[\s*["']a["']\s*\])(?=[\s\S]*print\s*\([^)]*\[\s*["']b["']\s*\])/,
      "message": "Use counts[word] = counts.get(word, 0) + 1 in a loop, then print counts[\"a\"] and counts[\"b\"]."
    },
    "hint": "Use counts[word] = counts.get(word, 0) + 1 in a loop, then print counts[\"a\"] and counts[\"b\"]."
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "timber rows doubled",
    "intro": "Parse lines, skip bad numbers and report doubles with a set.",
    "task": "Set {{v:lines}} = [{{s:\"oak,3\"}}, {{s:\"pine,5\"}}, {{s:\"oak,4\"}}, {{s:\"elm,wide\"}}, {{s:\"ash,2\"}}]. Split each line on the comma and convert each size with int inside a try block. Skip any bad row with continue, and store double as size times {{n:2}}. Print each good row with enumerate starting at {{n:1}} as number, name and double separated by spaces. Then print the total of the doubles after {{s:\"total:\"}} and the number of different names after {{s:\"names:\"}}.",
    "expected": "1 oak 6\n2 pine 10\n3 oak 8\n4 ash 4\ntotal: 28\nnames: 3",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*try\s*:)(?=[\s\S]*except\s+ValueError\s*:)(?=[\s\S]*\bcontinue\b)(?=[\s\S]*\bint\s*\()(?=[\s\S]*enumerate\s*\([^)]*,\s*1\s*\))(?=[\s\S]*\bset\s*\()(?=[\s\S]*["']total:["'])(?=[\s\S]*["']names:["'])(?=[\s\S]*print\s*\()/,
      "message": "Use int() inside try, skip bad rows with continue, then use enumerate(..., 1) and set() for the report."
    },
    "hint": "Split each line, use int inside try, skip bad rows with continue, then print good rows with enumerate and the total and name count."
  }
];
