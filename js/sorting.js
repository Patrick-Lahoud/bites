// Sorting and searching: sorted and list.sort, key functions, records and
// tuple keys, string order and case-insensitive keys, stable sorts, linear
// search, in and index, binary search by hand, bisect_left and insort,
// heapq top picks, min and max keys, csv rows and an end bar picture.
// 33 lessons, six challenges and the exit last.

export const SORTING_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "sorted returns new list",
    "ref": {
      "title": "sorted()",
      "text": "sorted(items) returns a new sorted list and leaves the original list unchanged. It works on any iterable, including tuples and strings.",
      "code": "numbers = [3, 1, 2]\nordered = sorted(numbers)\nprint(numbers, ordered)",
      "line": "Sorted(items) returns a new sorted list and leaves the original list unchanged"
    },
    "lesson": {
      "lead": "sorted(items) returns a new sorted list and leaves the original list unchanged. It works on any iterable, including tuples and strings.",
      "steps": [
        "Set numbers = [3, 1, 2] and ordered = sorted(numbers).",
        "Print the original list, the sorted list and whether they are the same object.",
        "Print whether the original is still unchanged, a table of ordered values, the NumPy list and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnumbers = [3, 1, 2]\nordered = sorted(numbers)\nprint(\"original:\", numbers)\nprint(\"sorted:\", ordered)\nprint(\"same object:\", numbers is ordered)\nprint(\"original unchanged:\", numbers == [3, 1, 2])\nprint(pd.DataFrame({\"position\": [1, 2, 3], \"value\": ordered}).to_string(index=False))\nprint(\"numpy:\", np.array(ordered).tolist())\nplt.close(\"all\")",
      "tip": "sorted() builds a new list. The old list keeps its old order and its own identity.",
      "output": "original: [3, 1, 2]\nsorted: [1, 2, 3]\nsame object: False\noriginal unchanged: True\n position  value\n        1      1\n        2      2\n        3      3\nnumpy: [1, 2, 3]"
    },
    "task": "Set {{v:ledger}} to [{{n:9}}, {{n:3}}, {{n:7}}, {{n:1}}] and {{v:ordered}} to {{fn:sorted}} of {{v:ledger}}. Print {{v:ledger}}, {{v:ordered}}, whether {{v:ledger}} is {{v:ordered}}, and whether {{v:ledger}} still equals [{{n:9}}, {{n:3}}, {{n:7}}, {{n:1}}]. Show {{out:[9, 3, 7, 1]\\n[1, 3, 7, 9]\\nfalse\\ntrue}}.",
    "expected": "[9, 3, 7, 1]\n[1, 3, 7, 9]\nfalse\ntrue",
    "hint": "sorted() returns a new list and leaves the original list alone.",
    "require": {
      "re": /(?=[\s\S]*\bledger\s*=\s*\[)(?=[\s\S]*\bordered\s*=\s*sorted\s*\(\s*ledger\s*\))(?=[\s\S]*\[\s*9\s*,\s*3\s*,\s*7\s*,\s*1\s*\])(?=[\s\S]*\bprint\s*\()/,
      "message": "Use sorted(ledger) and save the result in ordered."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "sort changes in place",
    "ref": {
      "title": "list.sort()",
      "text": "sort() sorts the list in place and returns None. Use it when you do not need the old order; use sorted() when you want to keep the original list.",
      "code": "numbers = [3, 1, 2]\nresult = numbers.sort()\nprint(numbers, result)",
      "line": "Sort() sorts the list in place and returns None"
    },
    "lesson": {
      "lead": "list.sort() sorts the list in place and returns None. Use it when you do not need the old order; use sorted() when you want to keep the original list.",
      "steps": [
        "Set numbers = [4, 1, 3] and result = numbers.sort().",
        "Print numbers and the return value result.",
        "Print the first and last values, a table, the NumPy list and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnumbers = [4, 1, 3]\nresult = numbers.sort()\nprint(\"numbers:\", numbers)\nprint(\"return value:\", result)\nprint(\"first:\", numbers[0], \"last:\", numbers[-1])\nprint(pd.DataFrame({\"position\": [1, 2, 3], \"value\": numbers}).to_string(index=False))\nprint(\"numpy:\", np.array(numbers).tolist())\nplt.close(\"all\")",
      "tip": "sort() changes the list itself and returns None. That return value is not a sorted copy.",
      "output": "numbers: [1, 3, 4]\nreturn value: None\nfirst: 1 last: 4\n position  value\n        1      1\n        2      3\n        3      4\nnumpy: [1, 3, 4]"
    },
    "task": "Set {{v:roster}} to [{{n:4}}, {{n:1}}, {{n:3}}]. Set {{v:register}} to the return value of {{fn:items.sort}}. Print {{v:register}}, {{v:roster}}, and whether {{v:register}} is {{fn:None}}. Show {{out:none\\n[1, 3, 4]\\ntrue}}.",
    "expected": "none\n[1, 3, 4]\ntrue",
    "hint": "list.sort() sorts in place and returns None.",
    "require": {
      "re": /roster\.sort\s*\(\s*\)/,
      "message": "Call roster.sort() and keep its return value in register."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "sort by tuple item",
    "ref": {
      "title": "sort by tuple item",
      "text": "The key argument takes a function that returns the value to sort by. Use a lambda to sort pairs by their second item.",
      "code": "pairs = [(\"pen\", 3), (\"book\", 1)]\nsorted(pairs, key=lambda pair: pair[1])",
      "line": "The key argument takes a function that returns the value to sort by"
    },
    "lesson": {
      "lead": "The key argument takes a function that returns the value to sort by. Use a lambda to sort pairs by their second item.",
      "steps": [
        "Set pairs = [(\"pen\", 3), (\"bag\", 2), (\"book\", 1)].",
        "Set by_second = sorted(pairs, key=lambda pair: pair[1]).",
        "Print the original pairs, the sorted pairs and the sorted names, then a table, the NumPy values and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\npairs = [(\"pen\", 3), (\"bag\", 2), (\"book\", 1)]\nby_second = sorted(pairs, key=lambda pair: pair[1])\nprint(\"original:\", pairs)\nprint(\"by second:\", by_second)\nprint(\"names:\", [pair[0] for pair in by_second])\nprint(pd.DataFrame(by_second, columns=[\"name\", \"value\"]).to_string(index=False))\nprint(\"numpy:\", np.array([pair[1] for pair in by_second]).tolist())\nplt.close(\"all\")",
      "tip": "The key returns pair[1], so Python compares the numbers. The names only travel along with their numbers.",
      "output": "original: [('pen', 3), ('bag', 2), ('book', 1)]\nby second: [('book', 1), ('bag', 2), ('pen', 3)]\nnames: ['book', 'bag', 'pen']\nname  value\nbook      1\n bag      2\n pen      3\nnumpy: [1, 2, 3]"
    },
    "task": "Set {{v:pairs}} to [{{s:\"apricot\"}}, {{n:3}}, {{s:\"fig\"}}, {{n:9}}, {{s:\"quince\"}}, {{n:5}}]. Print {{fn:sorted}} of {{v:pairs}}, key=... using a lambda that picks the second item of each pair. Show {{out:[('apricot', 3), ('quince', 5), ('fig', 9)]}}.",
    "expected": "[('apricot', 3), ('quince', 5), ('fig', 9)]",
    "hint": "Use key=lambda pair: pair[1] so the number decides the order.",
    "require": {
      "re": /key\s*=\s*lambda\s+\w+\s*:\s*\w+\[1\]/,
      "message": "Pass a lambda key that returns the second item of each pair."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "key, length and reverse",
    "ref": {
      "title": "key with reverse",
      "text": "A key function can return a dict field, a word length or a computed value. Add reverse=True to sort from large to small.",
      "code": "words = [\"nectarine\", \"fig\", \"quince\"]\nprint(sorted(words, key=len, reverse=True))",
      "line": "A key function can return a dict field, a word length or a computed value"
    },
    "lesson": {
      "lead": "A key function can return a dict field, a word length or a computed value. Add reverse=True to sort from large to small.",
      "steps": [
        "Set rows = [{\"name\": \"pen\", \"price\": 2.5}, {\"name\": \"book\", \"price\": 8.0}, {\"name\": \"bag\", \"price\": 4.0}].",
        "Set by_name = sorted(rows, key=lambda row: row[\"name\"]) and set words = [\"nectarine\", \"fig\", \"quince\"].",
        "Set by_length = sorted(words, key=len, reverse=True). Print the sorted names, sorted words and lengths, a table, the NumPy lengths and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [{\"name\": \"pen\", \"price\": 2.5}, {\"name\": \"book\", \"price\": 8.0}, {\"name\": \"bag\", \"price\": 4.0}]\nby_name = sorted(rows, key=lambda row: row[\"name\"])\nwords = [\"nectarine\", \"fig\", \"quince\"]\nby_length = sorted(words, key=len, reverse=True)\nprint(\"by name:\", [row[\"name\"] for row in by_name])\nprint(\"by length desc:\", by_length)\nprint(\"lengths:\", [len(word) for word in by_length])\nprint(pd.DataFrame({\"word\": by_length, \"length\": [len(word) for word in by_length]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(word) for word in by_length]).tolist())\nplt.close(\"all\")",
      "tip": "The dict key looks up one field. The len key measures each word. reverse=True flips the order after sorting.",
      "output": "by name: ['bag', 'book', 'pen']\nby length desc: ['quince', 'nectarine', 'fig']\nlengths: [5, 4, 3]\n word  length\nquince       5\n nectarine       4\n  fig       3\nnumpy: [5, 4, 3]"
    },
    "task": "Set {{v:catalog}} to [{{s:\"banana\"}}, {{s:\"fig\"}}, {{s:\"quince\"}}, {{s:\"kiwi\"}}]. Print {{fn:sorted}} of {{v:catalog}}, key={{fn:len}}, reverse={{v:True}} so the longest word comes first. Show {{out:['banana', 'quince', 'kiwi', 'fig']}}.",
    "expected": "['banana', 'quince', 'kiwi', 'fig']",
    "hint": "Use key=len with reverse=True.",
    "require": {
      "re": /sorted\s*\(\s*catalog\s*,\s*key\s*=\s*len\s*,\s*reverse\s*=\s*True\s*\)/,
      "message": "Sort by length from longest to shortest."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "string order and lower",
    "ref": {
      "title": "string order",
      "text": "Strings compare by character code, so uppercase letters come before lowercase letters. lower to sort words without caring about case.",
      "code": "words = [\"peach\", \"Apricot\", \"fig\"]\nprint(sorted(words))\nprint(sorted(words, key=str.lower))",
      "line": "Strings compare by character code, so uppercase letters come before lowercase letters"
    },
    "lesson": {
      "lead": "Strings compare by character code, so uppercase letters come before lowercase letters. Add key=str.lower to sort words without caring about case.",
      "steps": [
        "Set words = [\"peach\", \"Apricot\", \"banana\", \"Cherry\"].",
        "Set by_default = sorted(words) and by_lower = sorted(words, key=str.lower).",
        "Print the default order, the lower-key order and the lower keys, then a table, the NumPy lengths and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nwords = [\"peach\", \"Apricot\", \"banana\", \"Cherry\"]\nby_default = sorted(words)\nby_lower = sorted(words, key=str.lower)\nprint(\"default:\", by_default)\nprint(\"lower:\", by_lower)\nprint(\"lower keys:\", [my_batch.lower() for my_batch in by_lower])\nprint(pd.DataFrame({\"word\": by_lower, \"key\": [my_batch.lower() for my_batch in by_lower]}).to_string(index=False))\nprint(\"numpy:\", np.array([len(my_batch) for my_batch in by_lower]).tolist())\nplt.close(\"all\")",
      "tip": "Plain sorted() puts all uppercase words first. key=str.lower compares the lower-case forms instead, so case does not decide the order.",
      "output": "default: ['Apricot', 'Cherry', 'banana', 'peach']\nlower: ['Apricot', 'banana', 'Cherry', 'peach']\nlower keys: ['apricot', 'banana', 'cherry', 'peach']\n  word    key\n Apricot  apricot\nbanana banana\nCherry cherry\n  peach   peach\nnumpy: [5, 6, 6, 4]"
    },
    "task": "Make a list called {{v:words}} with three words you choose, including at least one capital letter. Print {{fn:sorted}} of {{v:words}} and then print {{fn:sorted}} of {{v:words}}, key={{fn:str.lower}} so capitals do not jump ahead.",
    "expected": "",
    "hint": "Without a key, capitals come first. str.lower makes the sort ignore case.",
    "require": {
      "re": /(?=[\s\S]*print\s*\()(?=[\s\S]*sorted\s*\(\s*words\s*,\s*key\s*=\s*str\.lower\s*\))/,
      "message": "Sort your words once normally and once with key=str.lower, and print both."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "sort basics",
    "intro": "No new words. Sorted copies, reverse order and key functions change the order.",
    "task": "Set {{v:inventory}} to four numbers you pick. Print {{fn:sorted}} of {{v:inventory}}, print {{fn:sorted}} of {{v:inventory}} with reverse=True, and print a copy sorted with {{fn:copy.sort}}. Set {{v:listing}} to three words you pick, print {{fn:sorted}} of {{v:listing}} with key={{fn:str.lower}}, and print {{fn:sorted}} of {{v:listing}} with key={{fn:len}}. Pick your own numbers and words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*sorted\s*\()(?=[\s\S]*\.sort\s*\(\s*\))(?=[\s\S]*key\s*=\s*str\.lower)(?=[\s\S]*key\s*=\s*len)/,
      "message": "Use sorted, list.sort, reverse=True, key=str.lower and key=len."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "sort records by one field",
    "ref": {
      "title": "sort records by one field",
      "text": "A record is often a dict. sorted(records, key=lambda row: row[\"field\"]) returns a new list of dicts in field order and leaves the original list alone.",
      "code": "rows = [{\"name\": \"pen\", \"price\": 2.5}]\nsorted(rows, key=lambda row: row[\"price\"])",
      "line": "A record is often a dict"
    },
    "lesson": {
      "lead": "A record is often a dict. sorted(records, key=lambda row: row[\"field\"]) returns a new list of dicts in field order and leaves the original list alone.",
      "steps": [
        "Set rows = [{\"name\": \"pen\", \"price\": 2.5}, {\"name\": \"book\", \"price\": 8.0}, {\"name\": \"bag\", \"price\": 4.0}].",
        "Set by_price = sorted(rows, key=lambda row: row[\"price\"]).",
        "Print the original names, the sorted names and prices, a table, the NumPy prices and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [{\"name\": \"pen\", \"price\": 2.5}, {\"name\": \"book\", \"price\": 8.0}, {\"name\": \"bag\", \"price\": 4.0}]\nby_price = sorted(rows, key=lambda row: row[\"price\"])\nprint(\"original:\", [row[\"name\"] for row in rows])\nprint(\"by price:\", [row[\"name\"] for row in by_price])\nprint(\"prices:\", [row[\"price\"] for row in by_price])\nprint(pd.DataFrame({\"name\": [row[\"name\"] for row in by_price], \"price\": [row[\"price\"] for row in by_price]}).to_string(index=False))\nprint(\"numpy:\", np.array([row[\"price\"] for row in by_price]).tolist())\nplt.close(\"all\")",
      "tip": "The list itself stays in its old order. The new list holds the same dicts in price order.",
      "output": "original: ['pen', 'book', 'bag']\nby price: ['pen', 'bag', 'book']\nprices: [2.5, 4.0, 8.0]\nname  price\n pen    2.5\n bag    4.0\nbook    8.0\nnumpy: [2.5, 4.0, 8.0]"
    },
    "task": "Set {{v:people}} to a list of three dictionaries with keys {{s:\"name\"}} and {{s:\"age\"}}: Cy is {{n:31}}, Ada is {{n:25}} and Ben is {{n:28}}. Sort a new list by {{s:\"age\"}} with {{fn:sorted}} and a lambda key, print the names in that order, then print the first name in the unchanged original list. Show {{out:['ada', 'ben', 'cy']\\ncy}}.",
    "expected": "['ada', 'ben', 'cy']\ncy",
    "hint": "The key lambda returns row[\"age\"]. The original people list stays in its first order.",
    "require": {
      "re": /sorted\s*\(\s*people\s*,\s*key\s*=\s*lambda\s+\w+\s*:\s*\w+\["age"\]\s*\)/,
      "message": "Sort people with a lambda key on the age field."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "sort records by two fields",
    "ref": {
      "title": "two-field tuple key",
      "text": "Return a tuple from the key to sort by more than one field. Python compares the first item, then uses the second item to break ties.",
      "code": "sorted(rows, key=lambda row: (row[\"group\"], row[\"score\"]))",
      "line": "Return a tuple from the key to sort by more than one field"
    },
    "lesson": {
      "lead": "Return a tuple from the key to sort by more than one field. Python compares the first item, then uses the second item to break ties.",
      "steps": [
        "Set rows = [{\"name\": \"pen\", \"group\": \"office\", \"score\": 3}, {\"name\": \"book\", \"group\": \"study\", \"score\": 2}, {\"name\": \"lamp\", \"group\": \"office\", \"score\": 5}, {\"name\": \"bag\", \"group\": \"travel\", \"score\": 1}, {\"name\": \"mug\", \"group\": \"study\", \"score\": 4}].",
        "Set by_group = sorted(rows, key=lambda row: (row[\"group\"], row[\"score\"])).",
        "Print the original order, the sorted names and pairs, a table, the NumPy scores and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [{\"name\": \"pen\", \"group\": \"office\", \"score\": 3}, {\"name\": \"book\", \"group\": \"study\", \"score\": 2}, {\"name\": \"lamp\", \"group\": \"office\", \"score\": 5}, {\"name\": \"bag\", \"group\": \"travel\", \"score\": 1}, {\"name\": \"mug\", \"group\": \"study\", \"score\": 4}]\nby_group = sorted(rows, key=lambda row: (row[\"group\"], row[\"score\"]))\nprint(\"original:\", [row[\"name\"] for row in rows])\nprint(\"sorted names:\", [row[\"name\"] for row in by_group])\nprint(\"sorted pairs:\", [(row[\"group\"], row[\"score\"]) for row in by_group])\nprint(pd.DataFrame({\"group\": [row[\"group\"] for row in by_group], \"name\": [row[\"name\"] for row in by_group], \"score\": [row[\"score\"] for row in by_group]}).to_string(index=False))\nprint(\"numpy:\", np.array([row[\"score\"] for row in by_group]).tolist())\nplt.close(\"all\")",
      "tip": "The tuple key (group, score) groups equal values of group together. Inside each group, the lower score comes first.",
      "output": "original: ['pen', 'book', 'lamp', 'bag', 'mug']\nsorted names: ['pen', 'lamp', 'book', 'mug', 'bag']\nsorted pairs: [('office', 3), ('office', 5), ('study', 2), ('study', 4), ('travel', 1)]\n group name  score\noffice  pen      3\noffice lamp      5\n study book      2\n study  mug      4\ntravel  bag      1\nnumpy: [3, 5, 2, 4, 1]"
    },
    "task": "Set {{v:stack}} to three dictionaries with keys {{s:\"team\"}} and {{s:\"score\"}}: a team with scores {{n:2}} and {{n:5}}, and b team with score {{n:3}}. Sort with a tuple key on team then score, and print a list of tuples with team and score in that order. Show {{out:[('a', 2), ('a', 5), ('b', 3)]}}.",
    "expected": "[('a', 2), ('a', 5), ('b', 3)]",
    "hint": "Return a tuple from the key: first team, then score.",
    "require": {
      "re": /key\s*=\s*lambda\s+\w+\s*:\s*\(\s*\w+\["team"\]\s*,\s*\w+\["score"\]\s*\)/,
      "message": "Use a tuple key with team first and score second."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "sort by computed key",
    "ref": {
      "title": "computed key",
      "text": "A key function can compute a new value from each record, like qty * price for a line total. Add reverse=True to put the largest value first.",
      "code": "sorted(rows, key=lambda row: row[\"qty\"] * row[\"price\"], reverse=True)",
      "line": "A key function can compute a new value from each record, like qty * price for a line total"
    },
    "lesson": {
      "lead": "A key function can compute a new value from each record, like qty * price for a line total. Add reverse=True to put the largest value first.",
      "steps": [
        "Set rows with name, qty and price: pen 3 at 2.5, book 1 at 8.0, bag 2 at 4.0 and mug 4 at 1.5.",
        "Set by_total = sorted(rows, key=lambda row: round(row[\"qty\"] * row[\"price\"], 2), reverse=True).",
        "Print the sorted names, totals, table, NumPy totals and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [{\"name\": \"pen\", \"qty\": 3, \"price\": 2.5}, {\"name\": \"book\", \"qty\": 1, \"price\": 8.0}, {\"name\": \"bag\", \"qty\": 2, \"price\": 4.0}, {\"name\": \"mug\", \"qty\": 4, \"price\": 1.5}]\nby_total = sorted(rows, key=lambda row: round(row[\"qty\"] * row[\"price\"], 2), reverse=True)\ntotals = [round(row[\"qty\"] * row[\"price\"], 2) for row in by_total]\nprint(\"by total:\", [row[\"name\"] for row in by_total])\nprint(\"totals:\", totals)\nprint(pd.DataFrame({\"name\": [row[\"name\"] for row in by_total], \"total\": totals}).to_string(index=False))\nprint(\"numpy:\", np.array(totals).tolist())\nplt.close(\"all\")",
      "tip": "The key computes qty * price and does not change the dict. Equal totals keep their original order because the sort is stable.",
      "output": "by total: ['book', 'bag', 'pen', 'mug']\ntotals: [8.0, 8.0, 7.5, 6.0]\nname  total\nbook    8.0\n bag    8.0\n pen    7.5\n mug    6.0\nnumpy: [8.0, 8.0, 7.5, 6.0]"
    },
    "task": "Set {{v:orders}} to three dictionaries with keys {{s:\"item\"}}, {{s:\"qty\"}} and {{s:\"price\"}}: pad has quantity {{n:1}} at {{n:10}}, pen has quantity {{n:2}} at {{n:4}} and ink has quantity {{n:3}} at {{n:2}}. Sort by the computed total of quantity times price from largest to smallest and print the item names. Show {{out:['pad', 'pen', 'ink']}}.",
    "expected": "['pad', 'pen', 'ink']",
    "hint": "Multiply qty by price inside the key lambda and add reverse=True.",
    "require": {
      "re": /key\s*=\s*lambda\s+\w+\s*:\s*\w+\["qty"\]\s*\*\s*\w+\["price"\][\s\S]*reverse\s*=\s*True/,
      "message": "Sort by qty * price with reverse=True."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "stable sort keeps order",
    "ref": {
      "title": "stable sort",
      "text": "A sort is stable when items with equal keys keep their original order. sort().",
      "code": "rows = [(\"first\", 2), (\"second\", 1), (\"third\", 2)]\nsorted(rows, key=lambda row: row[1])",
      "line": "A sort is stable when items with equal keys keep their original order"
    },
    "lesson": {
      "lead": "A sort is stable when items with equal keys keep their original order. Python keeps that order in sorted() and list.sort().",
      "steps": [
        "Set rows = [(\"a\", 2), (\"b\", 1), (\"c\", 2), (\"d\", 1)].",
        "Set stable = sorted(rows, key=lambda row: row[1]).",
        "Print the original rows, the stable order, the names with key 2 and key 1, a table, the NumPy keys and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [(\"a\", 2), (\"b\", 1), (\"c\", 2), (\"d\", 1)]\nstable = sorted(rows, key=lambda row: row[1])\nprint(\"original:\", rows)\nprint(\"stable:\", stable)\nprint(\"key 2 names:\", [row[0] for row in stable if row[1] == 2])\nprint(\"key 1 names:\", [row[0] for row in stable if row[1] == 1])\nprint(pd.DataFrame(stable, columns=[\"name\", \"key\"]).to_string(index=False))\nprint(\"numpy:\", np.array([row[1] for row in stable]).tolist())\nplt.close(\"all\")",
      "tip": "a comes before c in the input and both have key 2, so a still comes first in the output. The same holds for b and d.",
      "output": "original: [('a', 2), ('b', 1), ('c', 2), ('d', 1)]\nstable: [('b', 1), ('d', 1), ('a', 2), ('c', 2)]\nkey 2 names: ['a', 'c']\nkey 1 names: ['b', 'd']\nname  key\n   b    1\n   d    1\n   a    2\n   c    2\nnumpy: [1, 1, 2, 2]"
    },
    "task": "Set {{v:pile}} to [({{s:\"a\"}}, {{n:2}}), ({{s:\"b\"}}, {{n:1}}), ({{s:\"c\"}}, {{n:2}}), ({{s:\"d\"}}, {{n:1}})]. Sort by the second item and print the result to show that equal keys keep their original order. Show {{out:[('b', 1), ('d', 1), ('a', 2), ('c', 2)]}}.",
    "expected": "[('b', 1), ('d', 1), ('a', 2), ('c', 2)]",
    "hint": "Python keeps the original order of pile whose keys are equal.",
    "require": {
      "re": /(?=[\s\S]*\bpile\s*=\s*\[)(?=[\s\S]*sorted\s*\(\s*pile\s*,\s*key\s*=\s*lambda\s+\w+\s*:\s*\w+\s*\[\s*1\s*\]\s*\))(?=[\s\S]*\bprint\s*\()/,
      "message": "Sort the pairs by their second item and observe the stable tie order."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "two stable passes",
    "ref": {
      "title": "stable multi-pass sort",
      "text": "Because a sort is stable, you can sort twice: first by the less important key, then by the more important key. The first order stays inside each tie of the second key.",
      "code": "first = sorted(rows, key=lambda row: row[\"name\"])\nsecond = sorted(first, key=lambda row: row[\"group\"])",
      "line": "Because a sort is stable, you can sort twice: first by the less important key, then by the…"
    },
    "lesson": {
      "lead": "Because a sort is stable, you can sort twice: first by the less important key, then by the more important key. The first order stays inside each tie of the second key.",
      "steps": [
        "Set rows with name, group and score: pen office 3, book study 2, lamp office 5, bag travel 1 and mug study 4.",
        "Set first = sorted(rows, key=lambda row: row[\"name\"]) and second = sorted(first, key=lambda row: row[\"group\"]).",
        "Print the names after each pass, check whether second matches a tuple key sort, then print a table, the NumPy scores and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [{\"name\": \"pen\", \"group\": \"office\", \"score\": 3}, {\"name\": \"book\", \"group\": \"study\", \"score\": 2}, {\"name\": \"lamp\", \"group\": \"office\", \"score\": 5}, {\"name\": \"bag\", \"group\": \"travel\", \"score\": 1}, {\"name\": \"mug\", \"group\": \"study\", \"score\": 4}]\nfirst = sorted(rows, key=lambda row: row[\"name\"])\nsecond = sorted(first, key=lambda row: row[\"group\"])\ntuple_sort = sorted(rows, key=lambda row: (row[\"group\"], row[\"name\"]))\nprint(\"by name:\", [row[\"name\"] for row in first])\nprint(\"by group:\", [row[\"name\"] for row in second])\nprint(\"same as tuple:\", second == tuple_sort)\nprint(pd.DataFrame({\"group\": [row[\"group\"] for row in second], \"name\": [row[\"name\"] for row in second]}).to_string(index=False))\nprint(\"numpy:\", np.array([row[\"score\"] for row in second]).tolist())\nplt.close(\"all\")",
      "tip": "The name pass sets the order inside each group. The group pass then moves whole groups without disturbing that inner order.",
      "output": "by name: ['bag', 'book', 'lamp', 'mug', 'pen']\nby group: ['lamp', 'pen', 'book', 'mug', 'bag']\nsame as tuple: True\n group name\noffice lamp\noffice  pen\n study book\n study  mug\ntravel  bag\nnumpy: [5, 3, 2, 4, 1]"
    },
    "task": "Set {{v:heap}} to [{{s:\"ann\"}}, {{s:\"b\"}}, {{n:2}}, {{s:\"bob\"}}, {{s:\"a\"}}, {{n:1}}, {{s:\"cal\"}}, {{s:\"b\"}}, {{n:1}}, {{s:\"dan\"}}, {{s:\"a\"}}, {{n:2}}]. Sort {{v:heap}} in place by the third item first, then sort it in place by the second item. Print the result so each team is in order while scores stay sorted inside it. Show {{out:[('bob', 'a', 1), ('dan', 'a', 2), ('cal', 'b', 1), ('ann', 'b', 2)]}}.",
    "expected": "[('bob', 'a', 1), ('dan', 'a', 2), ('cal', 'b', 1), ('ann', 'b', 2)]",
    "hint": "Sort by the less important key first, then by the more important key.",
    "require": {
      "re": /\.sort\s*\(\s*key\s*=\s*lambda\s+\w+\s*:\s*\w+\[2\]\s*\)[\s\S]*\.sort\s*\(\s*key\s*=\s*lambda\s+\w+\s*:\s*\w+\[1\]\s*\)/,
      "message": "Call sort twice, first on the third item and then on the second item."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "records and stability",
    "intro": "No new words. Stable ties, tuple keys and a computed key sort the same records in different ways.",
    "task": "Set {{v:players}} to dictionaries with keys {{s:\"name\"}}, {{s:\"group\"}} and {{s:\"score\"}}: make up four players with your own names, two groups you pick and scores you pick (keep two scores equal to test stability). Print the names sorted stably by score. Print the names sorted by the tuple of group then score. Print the names sorted by the computed key score times ten plus the length of the name, largest first. Pick your own names, groups and scores.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*sorted\s*\()(?=[\s\S]*key\s*=\s*lambda\s+\w+\s*:\s*\(\s*\w+\["group"\]\s*,\s*\w+\["score"\]\s*\))(?=[\s\S]*len\s*\(\s*\w+\["name"\]\s*\))(?=[\s\S]*reverse\s*=\s*True)/,
      "message": "Use a stable single-key sort, a tuple-key sort and a computed-key reverse sort."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "linear search loop",
    "ref": {
      "title": "linear search",
      "text": "A linear search checks each item from the start until it finds the target. It works on unsorted data, but it may need to look at every item.",
      "code": "def linear_search(items, target):\n    for i, item in enumerate(items):\n        if item == target:\n            return i\n    return -1",
      "line": "A linear search checks each item from the start until it finds the target"
    },
    "lesson": {
      "lead": "A linear search checks each item from the start until it finds the target. It works on unsorted data, but it may need to look at every item.",
      "steps": [
        "Define linear_search(items, target) with checks = 0. Loop with enumerate and add one to checks before comparing.",
        "Return (i, checks) on a match, and return (-1, checks) after the loop.",
        "Set numbers = [5, 2, 9, 1, 7]. Print the result and checks for 9 and for 4, a table, the NumPy indices and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef linear_search(items, target):\n    checks = 0\n    for i, item in enumerate(items):\n        checks += 1\n        if item == target:\n            return i, checks\n    return -1, checks\nnumbers = [5, 2, 9, 1, 7]\nfound_result = linear_search(numbers, 9)\nmissing_result = linear_search(numbers, 4)\nprint(\"found 9:\", found_result)\nprint(\"missing 4:\", missing_result)\nprint(pd.DataFrame({\"index\": list(range(len(numbers))), \"value\": numbers}).to_string(index=False))\nprint(\"numpy:\", np.array([found_result[0], missing_result[0]]).tolist())\nplt.close(\"all\")",
      "tip": "The loop returns as soon as it sees the target. When the target is missing, it must check every item.",
      "output": "found 9: (2, 3)\nmissing 4: (-1, 5)\n index  value\n     0      5\n     1      2\n     2      9\n     3      1\n     4      7\nnumpy: [2, -1]"
    },
    "task": "Set {{v:bundle}} to [{{s:\"pen\"}}, {{s:\"book\"}}, {{s:\"pad\"}}] and {{v:target}} to {{s:\"pad\"}}. Search with a for loop and {{fn:enumerate}}, stop with break when the item matches, and keep the index in {{v:found}} starting at {{n:-1}}. Print {{v:found}}. Show {{out:2}}.",
    "expected": "2",
    "hint": "Start found at -1, loop with enumerate and break when item equals target.",
    "require": {
      "re": /for\s+\w+\s*,\s*\w+\s+in\s+enumerate[\s\S]*break/,
      "message": "Use a for loop with enumerate and break when the target is found."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "in and index()",
    "ref": {
      "title": "in and index()",
      "text": "The in operator tells you if a value is present. index(value) returns the first position and raises ValueError when the value is missing.",
      "code": "print(\"fig\" in fruits)\nprint(fruits.index(\"fig\"))",
      "line": "The in operator tells you if a value is present"
    },
    "lesson": {
      "lead": "The in operator tells you if a value is present. list.index(value) returns the first position and raises ValueError when the value is missing.",
      "steps": [
        "Set fruits = [\"peach\", \"fig\", \"cherry\", \"fig\"].",
        "Print whether fig and kiwi are in fruits, the first fig index and the fig count.",
        "Try fruits.index(\"kiwi\") in a try block, catch ValueError as e and print the error name. Print a table, the NumPy pair and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfruits = [\"peach\", \"fig\", \"cherry\", \"fig\"]\nfirst_index = fruits.index(\"fig\")\nprint(\"fig in fruits:\", \"fig\" in fruits)\nprint(\"kiwi in fruits:\", \"kiwi\" in fruits)\nprint(\"first fig index:\", first_index)\nprint(\"fig count:\", fruits.count(\"fig\"))\ntry:\n    fruits.index(\"kiwi\")\n    print(\"missing allowed:\", True)\nexcept ValueError as e:\n    print(\"missing index:\", type(e).__name__)\nprint(pd.DataFrame({\"index\": [0, 1, 2, 3], \"fruit\": fruits}).to_string(index=False))\nprint(\"numpy:\", np.array([first_index, fruits.count(\"fig\")]).tolist())\nplt.close(\"all\")",
      "tip": "in gives a yes or no answer. index() gives the first position, and it raises ValueError when the value is not there.",
      "output": "fig in fruits: True\nkiwi in fruits: False\nfirst fig index: 1\nfig count: 2\nmissing index: ValueError\n index fruit\n     0 peach\n     1   fig\n     2  cherry\n     3   fig\nnumpy: [1, 2]"
    },
    "task": "Set {{v:bunch}} to [{{s:\"a\"}}, {{s:\"b\"}}, {{s:\"c\"}}, {{s:\"b\"}}]. Print whether {{s:\"b\"}} is in {{v:bunch}}, then print the index of the first {{s:\"b\"}} using {{fn:items.index}}. Then look up {{s:\"z\"}} in a try block, catch {{fn:ValueError}} and print its type name. Show {{out:true\\n1\\nvalueerror}}.",
    "expected": "true\n1\nvalueerror",
    "hint": "in gives True or False. index gives the first position and raises ValueError when missing.",
    "require": {
      "re": /print\s*\(\s*"b"\s+in\s+bunch\s*\)[\s\S]*bunch\.index\s*\([\s\S]*except\s+ValueError/,
      "message": "Use in, bunch.index and catch ValueError for the missing value."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "binary search by hand",
    "ref": {
      "title": "binary search by hand",
      "text": "Binary search checks the middle of a sorted range. If the middle value is too small, it moves the low bound up; if it is too big, it moves the high bound down.",
      "code": "def binary_search(items, target):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        if items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1",
      "line": "Binary search checks the middle of a sorted range"
    },
    "lesson": {
      "lead": "Binary search checks the middle of a sorted range. If the middle value is too small, it moves the low bound up; if it is too big, it moves the high bound down. Each step halves the range.",
      "steps": [
        "Define binary_search(items, target) with low = 0, high = len(items) - 1 and steps = 0.",
        "While low <= high, set mid = (low + high) // 2, add one to steps, return (mid, steps) on a match, move low = mid + 1 when items[mid] < target, else move high = mid - 1.",
        "Return (-1, steps) at the end. Set numbers = [1, 3, 5, 7, 9, 11, 13] and print the results for 9 and 4, a table, the NumPy pair and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef binary_search(items, target):\n    low, high = 0, len(items) - 1\n    steps = 0\n    while low <= high:\n        mid = (low + high) // 2\n        steps += 1\n        if items[mid] == target:\n            return mid, steps\n        if items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1, steps\nnumbers = [1, 3, 5, 7, 9, 11, 13]\nfound_result = binary_search(numbers, 9)\nmissing_result = binary_search(numbers, 4)\nprint(\"found 9:\", found_result)\nprint(\"missing 4:\", missing_result)\nprint(pd.DataFrame({\"index\": list(range(len(numbers))), \"value\": numbers}).to_string(index=False))\nprint(\"numpy:\", np.array([found_result[0], found_result[1]]).tolist())\nplt.close(\"all\")",
      "tip": "Each pass throws away half of the remaining range. The steps counter shows how few middle checks are needed.",
      "output": "found 9: (4, 3)\nmissing 4: (-1, 3)\n index  value\n     0      1\n     1      3\n     2      5\n     3      7\n     4      9\n     5     11\n     6     13\nnumpy: [4, 3]"
    },
    "task": "Set {{v:batch}} to [{{n:1}}, {{n:3}}, {{n:5}}, {{n:7}}, {{n:9}}, {{n:11}}] and {{v:target}} to {{n:9}}. Write a binary search with {{v:pack}} and {{v:deck}} that narrows the range until {{v:pack}} is greater than {{v:deck}}, and print the index of the target or {{n:-1}}. Show {{out:4}}.",
    "expected": "4",
    "hint": "Use mid = (pack + deck) // 2. Move pack past mid when the middle is too small, or move deck below mid when it is too big.",
    "require": {
      "re": /while\s+pack\s*<=\s*deck[\s\S]*mid\s*=\s*\(\s*pack\s*\+\s*deck\s*\)\s*\/\/\s*2[\s\S]*pack\s*=\s*mid\s*\+\s*1[\s\S]*deck\s*=\s*mid\s*-\s*1/,
      "message": "Write a binary search with pack <= deck and the two mid moves."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "sorted data and halving",
    "ref": {
      "title": "sorted data and halving",
      "text": "Binary search only works when the list is sorted. It discards half of the remaining range at each step, so a list of eight items needs at most three checks.",
      "code": "# binary search throws away half of the range on each step\n# unsorted data can hide the target on the side you throw away",
      "line": "Binary search only works when the list is sorted"
    },
    "lesson": {
      "lead": "Binary search only works when the list is sorted. It discards half of the remaining range at each step, so a list of eight items needs at most three checks.",
      "steps": [
        "Set sorted_numbers = [1, 2, 3, 4, 5, 6, 7, 8] and unsorted_numbers = [5, 1, 7, 3, 8, 2, 6, 4].",
        "Define binary_search(items, target) with low, high, mid and steps, returning (mid, steps) on a match or (-1, steps) after the loop.",
        "Search for 2 in both lists, print both results and the max checks for eight, then print a table, the NumPy steps and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef binary_search(items, target):\n    low, high = 0, len(items) - 1\n    steps = 0\n    while low <= high:\n        mid = (low + high) // 2\n        steps += 1\n        if items[mid] == target:\n            return mid, steps\n        if items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1, steps\nsorted_numbers = [1, 2, 3, 4, 5, 6, 7, 8]\nunsorted_numbers = [5, 1, 7, 3, 8, 2, 6, 4]\nsorted_result = binary_search(sorted_numbers, 2)\nunsorted_result = binary_search(unsorted_numbers, 2)\nprint(\"sorted found:\", sorted_result)\nprint(\"unsorted found:\", unsorted_result)\nprint(\"max checks for eight:\", 3)\nprint(pd.DataFrame({\"list\": [\"sorted\", \"unsorted\"], \"found\": [sorted_result[0], unsorted_result[0]], \"steps\": [sorted_result[1], unsorted_result[1]]}).to_string(index=False))\nprint(\"numpy:\", np.array([sorted_result[1], unsorted_result[1]]).tolist())\nplt.close(\"all\")",
      "tip": "In the sorted list, half the range goes away at every check. In the unsorted list the order gives no useful hint, so the search can miss the value.",
      "output": "sorted found: (1, 2)\nunsorted found: (-1, 3)\nmax checks for eight: 3\n    list  found  steps\n  sorted      1      2\nunsorted     -1      3\nnumpy: [2, 3]"
    },
    "task": "Set {{v:hand}} to [{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}, {{n:10}}, {{n:12}}, {{n:14}}, {{n:16}}] and {{v:target}} to {{n:14}}. Run binary search and count each middle check in {{v:checks}}. Print how many checks it took. Show {{out:3}}.",
    "expected": "3",
    "hint": "Add one to checks at the top of each while loop pass.",
    "require": {
      "re": /checks\s*\+=\s*1[\s\S]*while\s+low\s*<=\s*high|while\s+low\s*<=\s*high[\s\S]*checks\s*\+=\s*1/,
      "message": "Count every middle check inside the binary search loop."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "bisect_left",
    "ref": {
      "title": "bisect_left",
      "text": "bisect_left(sorted_list, value) returns the position where value belongs and keeps the list sorted if you insert there. When the value is present, it gives the first matching position.",
      "code": "my_queue = bisect.bisect_left([1, 3, 5, 7], 5)",
      "line": "Bisect_left(sorted_list, value) returns the position where value belongs and keeps the list…"
    },
    "lesson": {
      "lead": "bisect.bisect_left(sorted_list, value) returns the position where value belongs and keeps the list sorted if you insert there. When the value is present, it gives the first matching position.",
      "steps": [
        "Set numbers = [1, 3, 5, 7, 9].",
        "Set positions = [bisect.bisect_left(numbers, value) for value in [5, 4, 10, 0]].",
        "Print positions, a table of value and position, the NumPy positions and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnumbers = [1, 3, 5, 7, 9]\ntargets = [5, 4, 10, 0]\npositions = [bisect.bisect_left(numbers, value) for value in targets]\nprint(\"positions:\", positions)\nprint(pd.DataFrame({\"value\": targets, \"position\": positions}).to_string(index=False))\nprint(\"numpy:\", np.array(positions).tolist())\nplt.close(\"all\")",
      "tip": "For a value that is present, bisect_left stops at its index. For a missing value, it gives the gap where the value would fit.",
      "output": "positions: [2, 2, 5, 0]\n value  position\n     5         2\n     4         2\n    10         5\n     0         0\nnumpy: [2, 2, 5, 0]"
    },
    "task": "Import {{fn:bisect}}. Set {{v:queue}} to [{{n:2}}, {{n:4}}, {{n:4}}, {{n:4}}, {{n:7}}]. Print {{fn:bisect.bisect_left}} {{v:queue}}, {{n:4}} and {{fn:bisect.bisect_left}} {{v:queue}}, {{n:5}}. Show {{out:1\\n4}}.",
    "expected": "1\n4",
    "hint": "bisect_left returns the first position where the value would fit.",
    "require": {
      "re": /bisect\.bisect_left\s*\(\s*queue\s*,\s*4\s*\)[\s\S]*bisect\.bisect_left\s*\(\s*queue\s*,\s*5\s*\)/,
      "message": "Call bisect.bisect_left for 4 and for 5."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "search tools",
    "intro": "No new words. Find one value with a loop, in, index and bisect.",
    "task": "Set {{v:rank}} to your own sorted list of at least five increasing numbers and {{v:target}} to a number that is in the list. Find the target four ways: a linear for loop with break into {{v:found}}, a check with in, {{fn:rank.index}}, and {{fn:bisect.bisect_left}}. Print each result on its own line after a short label: {{s:\"linear:\"}}, {{s:\"inside:\"}}, {{s:\"index:\"}} and {{s:\"bisect:\"}}. Pick your own list and target.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*for\s+[^\n]*\brank\b[\s\S]*break)(?=[\s\S]*target\s+in\s+rank)(?=[\s\S]*rank\.index\s*\(\s*target\s*\))(?=[\s\S]*bisect\.bisect_left\s*\(\s*rank\s*,\s*target\s*\))/,
      "message": "Use a linear loop with break, in, index() and bisect_left on the same target."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "insort keeps list sorted",
    "ref": {
      "title": "bisect.insort",
      "text": "insort(sorted_list, value) inserts value at the right spot and keeps the list sorted. It changes the list in place and returns None.",
      "code": "numbers = [1, 3, 5, 7]\nbisect.insort(numbers, 4)",
      "line": "Insort(sorted_list, value) inserts value at the right spot and keeps the list sorted"
    },
    "lesson": {
      "lead": "bisect.insort(sorted_list, value) inserts value at the right spot and keeps the list sorted. It changes the list in place and returns None.",
      "steps": [
        "Set numbers = [1, 3, 5, 7] and result = bisect.insort(numbers, 4).",
        "Insert 6 and then 0 with bisect.insort.",
        "Print the list, the return value and whether it is still sorted, then a table, the NumPy list and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnumbers = [1, 3, 5, 7]\nresult = bisect.insort(numbers, 4)\nbisect.insort(numbers, 6)\nbisect.insort(numbers, 0)\nprint(\"numbers:\", numbers)\nprint(\"return value:\", result)\nprint(\"still sorted:\", numbers == sorted(numbers))\nprint(pd.DataFrame({\"position\": list(range(1, len(numbers) + 1)), \"value\": numbers}).to_string(index=False))\nprint(\"numpy:\", np.array(numbers).tolist())\nplt.close(\"all\")",
      "tip": "insort finds the position and shifts the later items for you. Like list.sort(), it returns None.",
      "output": "numbers: [0, 1, 3, 4, 5, 6, 7]\nreturn value: None\nstill sorted: True\n position  value\n        1      0\n        2      1\n        3      3\n        4      4\n        5      5\n        6      6\n        7      7\nnumpy: [0, 1, 3, 4, 5, 6, 7]"
    },
    "task": "Import {{fn:bisect}}. Set {{v:tier}} to [{{n:1}}, {{n:4}}, {{n:7}}]. Use {{fn:bisect.insort}} to add {{n:5}}, then {{n:0}}, then print {{v:tier}}. Show {{out:[0, 1, 4, 5, 7]}}.",
    "expected": "[0, 1, 4, 5, 7]",
    "hint": "insort changes the list in place and keeps it sorted.",
    "require": {
      "re": /bisect\.insort\s*\(\s*tier\s*,\s*5\s*\)[\s\S]*bisect\.insort\s*\(\s*tier\s*,\s*0\s*\)/,
      "message": "Insert 5 and 0 with bisect.insort."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "heapq nlargest",
    "ref": {
      "title": "heapq.nlargest",
      "text": "heapq.nlargest(n, items, key=...) returns the n largest items in order from largest to smallest. It is useful when you only need a few top items from a longer list.",
      "code": "heapq.nlargest(2, [4, 1, 9, 7])",
      "line": "heapq.nlargest(n, items, key=...) returns the n largest items in order from largest to smallest"
    },
    "lesson": {
      "lead": "heapq.nlargest(n, items, key=...) returns the n largest items in order from largest to smallest. It is useful when you only need a few top items from a longer list.",
      "steps": [
        "Set scores = [(\"pen\", 3), (\"book\", 8), (\"bag\", 5), (\"lamp\", 9), (\"mug\", 7)].",
        "Set top = heapq.nlargest(2, scores, key=lambda pair: pair[1]) and top_numbers = heapq.nlargest(3, [4, 1, 9, 7, 2, 8]).",
        "Print the top pairs, top names, top values and top numbers, then a table, the NumPy top values and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nscores = [(\"pen\", 3), (\"book\", 8), (\"bag\", 5), (\"lamp\", 9), (\"mug\", 7)]\ntop = heapq.nlargest(2, scores, key=lambda pair: pair[1])\ntop_numbers = heapq.nlargest(3, [4, 1, 9, 7, 2, 8])\nprint(\"top:\", top)\nprint(\"top names:\", [pair[0] for pair in top])\nprint(\"top values:\", [pair[1] for pair in top])\nprint(\"top numbers:\", top_numbers)\nprint(pd.DataFrame(top, columns=[\"name\", \"score\"]).to_string(index=False))\nprint(\"numpy:\", np.array([pair[1] for pair in top]).tolist())\nplt.close(\"all\")",
      "tip": "The result is already in order from largest to smallest. The key decides which field counts as the score.",
      "output": "top: [('lamp', 9), ('book', 8)]\ntop names: ['lamp', 'book']\ntop values: [9, 8]\ntop numbers: [9, 8, 7]\nname  score\nlamp      9\nbook      8\nnumpy: [9, 8]"
    },
    "task": "Import {{fn:heapq}}. Set {{v:scores}} to [{{s:\"Ada\"}}, {{n:7}}, {{s:\"Ben\"}}, {{n:9}}, {{s:\"Cy\"}}, {{n:5}}, {{s:\"Di\"}}, {{n:10}}, {{s:\"Eve\"}}, {{n:8}}]. Print {{fn:heapq.nlargest}} of the top {{n:2}} pairs using a lambda key on the score. Show {{out:[('di', 10), ('ben', 9)]}}.",
    "expected": "[('di', 10), ('ben', 9)]",
    "hint": "heapq.nlargest takes the count, the list and a key function.",
    "require": {
      "re": /heapq\.nlargest\s*\(\s*2\s*,\s*scores\s*,\s*key\s*=\s*lambda\s+\w+\s*:\s*\w+\[1\]\s*\)/,
      "message": "Use heapq.nlargest with count 2 and a key lambda on the score."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "heapq nsmallest",
    "ref": {
      "title": "heapq.nsmallest",
      "text": "heapq.nsmallest(n, items, key=...) returns the n smallest items from smallest to largest. It keeps only a few values instead of sorting the whole list.",
      "code": "heapq.nsmallest(2, [4, 1, 9, 7])",
      "line": "heapq.nsmallest(n, items, key=...) returns the n smallest items from smallest to largest"
    },
    "lesson": {
      "lead": "heapq.nsmallest(n, items, key=...) returns the n smallest items from smallest to largest. It keeps only a few values instead of sorting the whole list.",
      "steps": [
        "Set scores = [(\"pen\", 3), (\"book\", 8), (\"bag\", 5), (\"lamp\", 9), (\"mug\", 7)].",
        "Set low = heapq.nsmallest(2, scores, key=lambda pair: pair[1]) and low_numbers = heapq.nsmallest(3, [4, 1, 9, 7, 2, 8]).",
        "Print the low pairs, low names, low values and low numbers, then a table, the NumPy low values and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nscores = [(\"pen\", 3), (\"book\", 8), (\"bag\", 5), (\"lamp\", 9), (\"mug\", 7)]\nlow = heapq.nsmallest(2, scores, key=lambda pair: pair[1])\nlow_numbers = heapq.nsmallest(3, [4, 1, 9, 7, 2, 8])\nprint(\"low:\", low)\nprint(\"low names:\", [pair[0] for pair in low])\nprint(\"low values:\", [pair[1] for pair in low])\nprint(\"low numbers:\", low_numbers)\nprint(pd.DataFrame(low, columns=[\"name\", \"score\"]).to_string(index=False))\nprint(\"numpy:\", np.array([pair[1] for pair in low]).tolist())\nplt.close(\"all\")",
      "tip": "nsmallest returns the few smallest items in ascending order. It is the mirror of nlargest.",
      "output": "low: [('pen', 3), ('bag', 5)]\nlow names: ['pen', 'bag']\nlow values: [3, 5]\nlow numbers: [1, 2, 4]\nname  score\n pen      3\n bag      5\nnumpy: [3, 5]"
    },
    "task": "Import {{fn:heapq}}. Set {{v:scores}} to [{{s:\"Ada\"}}, {{n:7}}, {{s:\"Ben\"}}, {{n:9}}, {{s:\"Cy\"}}, {{n:5}}, {{s:\"Di\"}}, {{n:10}}, {{s:\"Eve\"}}, {{n:8}}]. Print {{fn:heapq.nsmallest}} of the bottom {{n:2}} pairs using a lambda key on the score. Show {{out:[('cy', 5), ('ada', 7)]}}.",
    "expected": "[('cy', 5), ('ada', 7)]",
    "hint": "heapq.nsmallest takes the count, the list and a key function.",
    "require": {
      "re": /heapq\.nsmallest\s*\(\s*2\s*,\s*scores\s*,\s*key\s*=\s*lambda\s+\w+\s*:\s*\w+\[1\]\s*\)/,
      "message": "Use heapq.nsmallest with count 2 and a key lambda on the score."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "min and max with key",
    "ref": {
      "title": "min and max with key",
      "text": "min() and max() with key= pick the item with the smallest or largest key value. They return the whole item, not just the key.",
      "code": "cheapest = min(rows, key=lambda row: row[\"price\"])",
      "line": "Min() and max() with key= pick the item with the smallest or largest key value"
    },
    "lesson": {
      "lead": "min() and max() with key= pick the item with the smallest or largest key value. They return the whole item, not just the key.",
      "steps": [
        "Set rows = [{\"name\": \"pen\", \"price\": 2.5}, {\"name\": \"book\", \"price\": 8.0}, {\"name\": \"bag\", \"price\": 4.0}].",
        "Set cheapest = min(rows, key=lambda row: row[\"price\"]) and priciest = max(rows, key=lambda row: row[\"price\"]).",
        "Set words = [\"fig\", \"cherry\", \"damson\"] and set longest = max(words, key=len) and shortest = min(words, key=len).",
        "Print the cheapest and priciest names and prices, the longest and shortest words, a table, the NumPy prices and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [{\"name\": \"pen\", \"price\": 2.5}, {\"name\": \"book\", \"price\": 8.0}, {\"name\": \"bag\", \"price\": 4.0}]\ncheapest = min(rows, key=lambda row: row[\"price\"])\npriciest = max(rows, key=lambda row: row[\"price\"])\nwords = [\"fig\", \"cherry\", \"damson\"]\nlongest = max(words, key=len)\nshortest = min(words, key=len)\nprint(\"cheapest:\", cheapest[\"name\"], cheapest[\"price\"])\nprint(\"priciest:\", priciest[\"name\"], priciest[\"price\"])\nprint(\"longest:\", longest, \"shortest:\", shortest)\nprint(pd.DataFrame({\"name\": [row[\"name\"] for row in rows], \"price\": [row[\"price\"] for row in rows]}).to_string(index=False))\nprint(\"numpy:\", np.array([cheapest[\"price\"], priciest[\"price\"]]).tolist())\nplt.close(\"all\")",
      "tip": "min and max return the whole item. Use the field again to read the price or name from that item.",
      "output": "cheapest: pen 2.5\npriciest: book 8.0\nlongest: cherry shortest: fig\nname  price\n pen    2.5\nbook    8.0\n bag    4.0\nnumpy: [2.5, 8.0]"
    },
    "task": "Set {{v:scores}} to [{{s:\"Ada\"}}, {{n:7}}, {{s:\"Ben\"}}, {{n:9}}, {{s:\"Cy\"}}, {{n:5}}]. Print the name from the pair with the smallest score using {{fn:min}} with a lambda key, then print the name from the pair with the largest score using {{fn:max}} with a lambda key. Show {{out:cy\\nben}}.",
    "expected": "cy\nben",
    "hint": "min and max return the whole pair, so print item zero to get just the name.",
    "require": {
      "re": /min\s*\(\s*scores\s*,\s*key\s*=\s*lambda[\s\S]*max\s*\(\s*scores\s*,\s*key\s*=\s*lambda/,
      "message": "Use min and max with a key lambda on the score."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "numbers as numbers",
    "ref": {
      "title": "numbers as numbers",
      "text": "Numbers read as text sort in dictionary order, so \"10\" comes before \"2\". Use key=int or key=float to compare them as numbers.",
      "code": "sorted([\"10\", \"2\", \"33\", \"4\"], key=int)",
      "line": "Numbers read as text sort in dictionary order, so \"10\" comes before \"2\""
    },
    "lesson": {
      "lead": "Numbers read as text sort in dictionary order, so \"10\" comes before \"2\". Use key=int or key=float to compare them as numbers.",
      "steps": [
        "Set texts = [\"10\", \"2\", \"33\", \"4\"].",
        "Set as_text = sorted(texts) and as_number = sorted(texts, key=int).",
        "Print both orders and the integer values, then a table of text and number, the NumPy numbers and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ntexts = [\"10\", \"2\", \"33\", \"4\"]\nas_text = sorted(texts)\nas_number = sorted(texts, key=int)\nprint(\"as text:\", as_text)\nprint(\"as numbers:\", as_number)\nprint(\"integers:\", [int(text) for text in as_number])\nprint(pd.DataFrame({\"text\": as_number, \"number\": [int(text) for text in as_number]}).to_string(index=False))\nprint(\"numpy:\", np.array([int(text) for text in as_number]).tolist())\nplt.close(\"all\")",
      "tip": "Text order compares the first character, so 10 beats 2 because 1 comes before 2. A numeric key compares the real values.",
      "output": "as text: ['10', '2', '33', '4']\nas numbers: ['2', '4', '10', '33']\nintegers: [2, 4, 10, 33]\ntext  number\n   2       2\n   4       4\n  10      10\n  33      33\nnumpy: [2, 4, 10, 33]"
    },
    "task": "Set {{v:grade}} to [{{s:\"4\"}}, {{s:\"10\"}}, {{s:\"2\"}}, {{s:\"33\"}}]. Print {{fn:sorted}} of {{v:grade}} as text, then print {{fn:sorted}} of {{v:grade}}, key={{fn:int}} as numbers. Show {{out:['10', '2', '33', '4']\\n['2', '4', '10', '33']}}.",
    "expected": "['10', '2', '33', '4']\n['2', '4', '10', '33']",
    "hint": "Text sorts by dictionary order. key=int converts each value before comparing.",
    "require": {
      "re": /sorted\s*\(\s*grade\s*\)[\s\S]*sorted\s*\(\s*grade\s*,\s*key\s*=\s*int\s*\)/,
      "message": "Sort the text once normally and once with key=int."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "fix the numeric sort key",
    "intro": "No new words. Text order and number order are not the same.",
    "task": "Set {{v:index}} to a list of four numbers written as texts, with at least one two-digit number, so text order and number order differ. A buggy key returns each value unchanged, so print {{fn:sorted}} of {{v:index}} with key=lambda x: x after the label {{s:\"as text:\"}} to show the wrong order. Then print the fixed order using key={{fn:int}} after the label {{s:\"as numbers:\"}}. Pick your own number texts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*sorted\s*\()(?=[\s\S]*key\s*=\s*lambda\s+\w+\s*:\s*\w+)(?=[\s\S]*key\s*=\s*int)/,
      "message": "Show the buggy text key, then fix it with key=int."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "binary search trace",
    "ref": {
      "title": "binary search steps",
      "text": "Track low, high and mid while binary search runs. A tight range halves fast: low moves past mid when the value is too small, and high moves below mid when it is too big.",
      "code": "while low <= high:\n    mid = (low + high) // 2\n    trace.append((low, high, mid, items[mid]))",
      "line": "Track low, high and mid while binary search runs"
    },
    "lesson": {
      "lead": "Track low, high and mid while binary search runs. A tight range halves fast: low moves past mid when the value is too small, and high moves below mid when it is too big.",
      "steps": [
        "Define trace_search(items, target) with low = 0, high = len(items) - 1 and trace = [].",
        "While low <= high, set mid = (low + high) // 2, append (low, high, mid, items[mid]) to trace and return (trace, mid) on a match. Move low = mid + 1 when too small, else high = mid - 1. Return (trace, -1) at the end.",
        "Set numbers = [2, 4, 6, 8, 10, 12, 14]. Run trace_search(numbers, 10), print the trace, found index and step count, then a table, the NumPy pair and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef trace_search(items, target):\n    low, high = 0, len(items) - 1\n    trace = []\n    while low <= high:\n        mid = (low + high) // 2\n        trace.append((low, high, mid, items[mid]))\n        if items[mid] == target:\n            return trace, mid\n        if items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return trace, -1\nnumbers = [2, 4, 6, 8, 10, 12, 14]\ntrace, found_index = trace_search(numbers, 10)\nprint(\"trace:\", trace)\nprint(\"found index:\", found_index, \"steps:\", len(trace))\nprint(pd.DataFrame(trace, columns=[\"low\", \"high\", \"mid\", \"value\"]).to_string(index=False))\nprint(\"numpy:\", np.array([len(trace), found_index]).tolist())\nplt.close(\"all\")",
      "tip": "Each trace row shows the range before the middle check. Notice how low and high close in on the answer.",
      "output": "trace: [(0, 6, 3, 8), (4, 6, 5, 12), (4, 4, 4, 10)]\nfound index: 4 steps: 3\n low  high  mid  value\n   0     6    3      8\n   4     6    5     12\n   4     4    4     10\nnumpy: [3, 4]"
    },
    "task": "Set {{v:band}} to [{{n:1}}, {{n:3}}, {{n:5}}, {{n:7}}, {{n:9}}, {{n:11}}] and {{v:target}} to {{n:9}}. Run binary search and print {{v:belt}}, {{v:strip}} and {{v:ring}} on each pass before comparing {{v:band}} at {{v:ring}} with the target. Print the found index at the end. Show {{out:0 5 2\\n3 5 4\\nfound 4}}.",
    "expected": "0 5 2\n3 5 4\nfound 4",
    "hint": "Print belt, strip and ring right after you compute ring.",
    "require": {
      "re": /while\s+belt\s*<=\s*strip[\s\S]*ring\s*=\s*\(\s*belt\s*\+\s*strip\s*\)\s*\/\/\s*2[\s\S]*print\s*\(\s*belt\s*,\s*strip\s*,\s*ring\s*\)/,
      "message": "Print belt, strip and ring inside the binary search loop."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "binary search result",
    "ref": {
      "title": "binary search result",
      "text": "A full binary search returns the index of the target, or -1 when the target is absent. Test a value at the start, at the end and in the middle.",
      "code": "def binary_search(items, target):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        if items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1",
      "line": "A full binary search returns the index of the target, or -1 when the target is absent"
    },
    "lesson": {
      "lead": "A full binary search returns the index of the target, or -1 when the target is absent. Test a value at the start, at the end and in the middle.",
      "steps": [
        "Define binary_search(items, target) with low, high and mid, returning mid on a match and -1 after the loop.",
        "Set numbers = [2, 5, 8, 12, 16, 23] and targets = [2, 23, 12, 7].",
        "Set results = [binary_search(numbers, target) for target in targets]. Print the results, a table of target and result, the NumPy results and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef binary_search(items, target):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        if items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\nnumbers = [2, 5, 8, 12, 16, 23]\ntargets = [2, 23, 12, 7]\nresults = [binary_search(numbers, target) for target in targets]\nprint(\"results:\", results)\nprint(pd.DataFrame({\"target\": targets, \"result\": results}).to_string(index=False))\nprint(\"numpy:\", np.array(results).tolist())\nplt.close(\"all\")",
      "tip": "The first and last positions are valid answers, so the loop must reach low == high before it gives up.",
      "output": "results: [0, 5, 3, -1]\n target  result\n      2       0\n     23       5\n     12       3\n      7      -1\nnumpy: [0, 5, 3, -1]"
    },
    "task": "Write a function called {{fn:find}} that takes a sorted list and a target and returns its index with binary search, or {{n:-1}} when the target is missing. Set {{v:spool}} to [{{n:2}}, {{n:5}}, {{n:8}}, {{n:12}}, {{n:16}}]. Print {{fn:find}} {{v:spool}}, {{n:2}}, {{fn:find}} {{v:spool}}, {{n:8}}, {{fn:find}} {{v:spool}}, {{n:16}} and {{fn:find}} {{v:spool}}, {{n:7}}. Show {{out:0\\n2\\n4\\n-1}}.",
    "expected": "0\n2\n4\n-1",
    "hint": "Return mid as soon as you find the target, and return -1 after the loop ends.",
    "require": {
      "re": /def\s+find[\s\S]*while\s+low\s*<=\s*high[\s\S]*return\s+mid[\s\S]*return\s+-1/,
      "message": "Write find with binary search, returning mid or -1."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "bounds and off-by-one",
    "ref": {
      "title": "bounds and off-by-one",
      "text": "The loop condition low <= high and the moves low = mid + 1 and high = mid - 1 keep every unchecked value inside the range. Writing low = mid or high = mid can loop forever or skip the answer.",
      "code": "while low <= high:\n    mid = (low + high) // 2\n    if items[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1",
      "line": "The loop condition low <= high and the moves low = mid + 1 and high = mid - 1 keep every…"
    },
    "lesson": {
      "lead": "The loop condition low <= high and the moves low = mid + 1 and high = mid - 1 keep every unchecked value inside the range. Writing low = mid or high = mid can loop forever or skip the answer.",
      "steps": [
        "Define binary_search(items, target) with low = 0, high = len(items) - 1, mid = (low + high) // 2, low = mid + 1 and high = mid - 1.",
        "Set numbers = [1, 2, 3, 4, 5] and targets = [1, 5, 3, 0, 6].",
        "Print each target with its result, a table, the NumPy results and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ndef binary_search(items, target):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        if items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\nnumbers = [1, 2, 3, 4, 5]\ntargets = [1, 5, 3, 0, 6]\nresults = [binary_search(numbers, target) for target in targets]\nprint(\"results:\", results)\nfor target, result in zip(targets, results):\n    print(\"target:\", target, \"result:\", result)\nprint(pd.DataFrame({\"target\": targets, \"result\": results}).to_string(index=False))\nprint(\"numpy:\", np.array(results).tolist())\nplt.close(\"all\")",
      "tip": "Moving low to mid + 1 and high to mid - 1 always shrinks the range. That is why the loop cannot repeat forever.",
      "output": "results: [0, 4, 2, -1, -1]\ntarget: 1 result: 0\ntarget: 5 result: 4\ntarget: 3 result: 2\ntarget: 0 result: -1\ntarget: 6 result: -1\n target  result\n      1       0\n      5       4\n      3       2\n      0      -1\n      6      -1\nnumpy: [0, 4, 2, -1, -1]"
    },
    "task": "Set {{v:reel}} to [{{n:2}}, {{n:4}}, {{n:6}}, {{n:8}}] and {{v:target}} to {{n:8}}. Run a broken binary search that loops while {{v:roll}} is less than {{v:file}} and print its result. Then run a correct binary search that loops while {{v:roll}} is less than or equal to {{v:file}} and print its result. Show {{out:-1\\n3}}.",
    "expected": "-1\n3",
    "hint": "With roll < file the loop stops before checking the last remaining item.",
    "require": {
      "re": /while\s+roll\s*<\s*file[\s\S]*while\s+roll\s*<=\s*file[\s\S]*roll\s*=\s*mid\s*\+\s*1[\s\S]*file\s*=\s*mid\s*-\s*1/,
      "message": "Show the low < file version, then the correct roll <= file version with both mid moves."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "bisect with duplicates",
    "ref": {
      "title": "bisect_left with duplicates",
      "text": "bisect_left finds the first position for a value, even when the list has repeats. bisect_right finds the position after the last repeat.",
      "code": "numbers = [1, 3, 3, 3, 7]\nprint(bisect.bisect_left(numbers, 3), bisect.bisect_right(numbers, 3))",
      "line": "Bisect_left finds the first position for a value, even when the list has repeats"
    },
    "lesson": {
      "lead": "bisect_left finds the first position for a value, even when the list has repeats. bisect_right finds the position after the last repeat.",
      "steps": [
        "Set numbers = [1, 3, 3, 3, 7, 9] and targets = [3, 4, 9].",
        "Set lefts = [bisect.bisect_left(numbers, value) for value in targets] and rights = [bisect.bisect_right(numbers, value) for value in targets].",
        "Print both lists, a table of target, left and right, the NumPy results and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nnumbers = [1, 3, 3, 3, 7, 9]\ntargets = [3, 4, 9]\nlefts = [bisect.bisect_left(numbers, value) for value in targets]\nrights = [bisect.bisect_right(numbers, value) for value in targets]\nprint(\"lefts:\", lefts)\nprint(\"rights:\", rights)\nprint(pd.DataFrame({\"target\": targets, \"left\": lefts, \"right\": rights}).to_string(index=False))\nprint(\"numpy:\", np.array([lefts[0], rights[0]]).tolist())\nplt.close(\"all\")",
      "tip": "For 3 the left position is 1 and the right position is 4. For a missing value, both sides give the same insertion point.",
      "output": "lefts: [1, 4, 5]\nrights: [4, 4, 6]\n target  left  right\n      3     1      4\n      4     4      4\n      9     5      6\nnumpy: [1, 4]"
    },
    "task": "Import {{fn:bisect}}. Set {{v:loop}} to [{{n:1}}, {{n:3}}, {{n:3}}, {{n:3}}, {{n:7}}]. Print {{fn:bisect.bisect_left}} {{v:loop}}, {{n:3}}, then {{fn:bisect.bisect_right}} {{v:loop}}, {{n:3}}, then {{fn:bisect.bisect_left}} {{v:loop}}, {{n:5}}. Show {{out:1\\n4\\n4}}.",
    "expected": "1\n4\n4",
    "hint": "bisect_left gives the first equal position and bisect_right gives the position after the last equal value.",
    "require": {
      "re": /bisect\.bisect_left\s*\(\s*loop\s*,\s*3\s*\)[\s\S]*bisect\.bisect_right\s*\(\s*loop\s*,\s*3\s*\)[\s\S]*bisect\.bisect_left\s*\(\s*loop\s*,\s*5\s*\)/,
      "message": "Use bisect_left for the first position and bisect_right for the position after the repeats."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "sort then search",
    "ref": {
      "title": "sort then search",
      "text": "Sort records by name first, then binary search the sorted names. The sort gives the order that binary search needs.",
      "code": "ordered = sorted(rows, key=lambda row: row[\"name\"])\nnames = [row[\"name\"] for row in ordered]\nmy_strip = bisect.bisect_left(names, \"lamp\")",
      "line": "Sort records by name first, then binary search the sorted names"
    },
    "lesson": {
      "lead": "Sort records by name first, then binary search the sorted names. The sort gives the order that binary search needs.",
      "steps": [
        "Set rows with name and price: pen 2.5, book 8.0, lamp 15.0, bag 4.0 and mug 6.0.",
        "Set ordered = sorted(rows, key=lambda row: row[\"name\"]) and names = [row[\"name\"] for row in ordered].",
        "Set found_pos = bisect.bisect_left(names, \"lamp\") and missing_pos = bisect.bisect_left(names, \"desk\").",
        "Print the sorted names, the found index and match check, the missing insertion and match check, then a table, the NumPy pair and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nrows = [{\"name\": \"pen\", \"price\": 2.5}, {\"name\": \"book\", \"price\": 8.0}, {\"name\": \"lamp\", \"price\": 15.0}, {\"name\": \"bag\", \"price\": 4.0}, {\"name\": \"mug\", \"price\": 6.0}]\nordered = sorted(rows, key=lambda row: row[\"name\"])\nnames = [row[\"name\"] for row in ordered]\nfound_pos = bisect.bisect_left(names, \"lamp\")\nmissing_pos = bisect.bisect_left(names, \"desk\")\nprint(\"sorted names:\", names)\nprint(\"found index:\", found_pos, \"name:\", names[found_pos])\nprint(\"found match:\", found_pos < len(names) and names[found_pos] == \"lamp\")\nprint(\"missing insertion:\", missing_pos, \"match:\", missing_pos < len(names) and names[missing_pos] == \"desk\")\nprint(pd.DataFrame({\"index\": list(range(len(names))), \"name\": names}).to_string(index=False))\nprint(\"numpy:\", np.array([found_pos, len(ordered)]).tolist())\nplt.close(\"all\")",
      "tip": "After bisect_left, check that the position is inside the list and that the name at that position is the one you wanted.",
      "output": "sorted names: ['bag', 'book', 'lamp', 'mug', 'pen']\nfound index: 2 name: lamp\nfound match: True\nmissing insertion: 2 match: False\n index name\n     0  bag\n     1 book\n     2 lamp\n     3  mug\n     4  pen\nnumpy: [2, 5]"
    },
    "task": "Make {{v:rows}} with three dictionaries of your own, each with keys {{s:\"name\"}} and {{s:\"score\"}}. Sort the rows by {{s:\"name\"}} and build the sorted names list {{v:names}}. Pick one name of your own and search for it with {{fn:bisect.bisect_left}}. Print a short line with the name you searched for and the index you found.",
    "expected": "",
    "hint": "Make three dicts with name and score, sort them by name with sorted(rows, key=lambda row: row['name']), then call bisect.bisect_left(names, your_name).",
    "require": {
      "re": /(?=[\s\S]*bisect\.bisect_left)(?=[\s\S]*sorted\s*\()/,
      "message": "Sort the rows by name, build the names list and use bisect_left."
    },
    "intro": "Pick three of your own records, sort them by name and search for one with bisect.",
    "open": true
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "fix the binary search",
    "intro": "No new words. A binary search with < misses the last item; <= fixes it.",
    "task": "Set {{v:box}} to your own sorted list of at least four increasing numbers. Write {{fn:buggy}} using a loop while with < and print {{fn:buggy}} of {{v:box}} and a target you pick from the list after the label {{s:\"buggy:\"}}. Then write {{fn:fixed}} using a loop while with <= and both mid moves; print {{fn:fixed}} of {{v:box}} and your target after {{s:\"fixed:\"}}, and {{fn:fixed}} of {{v:box}} and a number not in the list after {{s:\"missing:\"}}. Pick your own numbers and targets.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+buggy\s*\()(?=[\s\S]*def\s+fixed\s*\()(?=[\s\S]*while\s+\w+\s*<\s*\w+)(?=[\s\S]*while\s+\w+\s*<=\s*\w+)(?=[\s\S]*mid\s*\+\s*1)(?=[\s\S]*mid\s*-\s*1)/,
      "message": "Write buggy with <, then fixed with <= and both mid moves."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "csv rows from StringIO",
    "ref": {
      "title": "csv rows from StringIO",
      "text": "DictReader reads a StringIO table and gives each row as a dict. Turn the reader into a list of records when you want to sort or search it more than once.",
      "code": "rows = list(csv.DictReader(io.StringIO(csv_text)))\nprint(rows[0])",
      "line": "DictReader reads a StringIO table and gives each row as a dict"
    },
    "lesson": {
      "lead": "csv.DictReader reads a StringIO table and gives each row as a dict. Turn the reader into a list of records when you want to sort or search it more than once.",
      "steps": [
        "Set csv_text with a header name,qty and rows pen 3, book 2, bag 5 and lamp 1.",
        "Set rows = list(csv.DictReader(io.StringIO(csv_text))).",
        "Print the first row, the count and the names, then a table of name and qty, the NumPy integer qtys and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,qty\npen,3\nbook,2\nbag,5\nlamp,1\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nprint(\"first row:\", rows[0])\nprint(\"count:\", len(rows))\nprint(\"names:\", [row[\"name\"] for row in rows])\nprint(pd.DataFrame({\"name\": [row[\"name\"] for row in rows], \"qty\": [int(row[\"qty\"]) for row in rows]}).to_string(index=False))\nprint(\"numpy:\", np.array([int(row[\"qty\"]) for row in rows]).tolist())\nplt.close(\"all\")",
      "tip": "DictReader keeps every field as text. Convert number fields with int() when you sort or calculate.",
      "output": "first row: {'name': 'pen', 'qty': '3'}\ncount: 4\nnames: ['pen', 'book', 'bag', 'lamp']\nname  qty\n pen    3\nbook    2\n bag    5\nlamp    1\nnumpy: [3, 2, 5, 1]"
    },
    "task": "Make {{v:my_roster}} with header {{s:\"item,qty\"}} and rows {{s:\"pen,2\"}}, {{s:\"book,3\"}} and {{s:\"bag,4\"}} on separate lines. Turn it into a list of row dictionaries with {{fn:csv.DictReader}} over {{fn:io.StringIO}} {{v:my_roster}}. Print the count of rows, the first item name and its quantity. Show {{out:3\\npen\\n2}}.",
    "expected": "3\npen\n2",
    "hint": "Wrap the DictReader in list to read every row into memory.",
    "require": {
      "re": /list\s*\(\s*csv\.DictReader\s*\(\s*io\.StringIO\s*\(\s*my_roster\s*\)/,
      "message": "Use list(csv.DictReader(io.StringIO(my_roster))) and print details from the rows."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "sort csv rows by key",
    "ref": {
      "title": "sort csv rows",
      "text": "Use a key function to sort csv row dicts by one field. Numbers in csv text need int() or float() in the key so they sort by value.",
      "code": "ordered = sorted(rows, key=lambda row: int(row[\"qty\"]))",
      "line": "Use a key function to sort csv row dicts by one field"
    },
    "lesson": {
      "lead": "Use a key function to sort csv row dicts by one field. Numbers in csv text need int() or float() in the key so they sort by value.",
      "steps": [
        "Make csv_text with header name,qty and rows pen 3, book 2, bag 5 and lamp 1.",
        "Set rows = list(csv.DictReader(io.StringIO(csv_text))) and ordered = sorted(rows, key=lambda row: int(row[\"qty\"])).",
        "Print the names and integer qtys in sorted order, a table, the NumPy qtys and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,qty\npen,3\nbook,2\nbag,5\nlamp,1\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nordered = sorted(rows, key=lambda row: int(row[\"qty\"]))\nprint(\"by qty:\", [row[\"name\"] for row in ordered])\nprint(\"qtys:\", [int(row[\"qty\"]) for row in ordered])\nprint(pd.DataFrame({\"name\": [row[\"name\"] for row in ordered], \"qty\": [int(row[\"qty\"]) for row in ordered]}).to_string(index=False))\nprint(\"numpy:\", np.array([int(row[\"qty\"]) for row in ordered]).tolist())\nplt.close(\"all\")",
      "tip": "Without int(), text order would put 1 and 2 and 3 and 5 fine here, but 10 would land before 2. Convert in the key every time.",
      "output": "by qty: ['lamp', 'book', 'pen', 'bag']\nqtys: [1, 2, 3, 5]\nname  qty\nlamp    1\nbook    2\n pen    3\n bag    5\nnumpy: [1, 2, 3, 5]"
    },
    "task": "Make {{v:my_register}} with header {{s:\"item,price\"}} and rows {{s:\"pen,10\"}}, {{s:\"ink,2\"}} and {{s:\"pad,33\"}}. Read rows with {{fn:csv.DictReader}} over {{fn:io.StringIO}} {{v:my_register}}. Sort the rows by the number value of {{s:\"price\"}} and print the item names in order. Show {{out:['ink', 'pen', 'pad']}}.",
    "expected": "['ink', 'pen', 'pad']",
    "hint": "Use int(row[\"price\"]) inside the key so ten comes after two.",
    "require": {
      "re": /key\s*=\s*lambda\s+\w+\s*:\s*int\s*\(\s*\w+\["price"\]\s*\)/,
      "message": "Sort the csv rows with a key that converts price to int."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "sort csv rows by two fields",
    "ref": {
      "title": "two csv keys",
      "text": "For csv rows, return a tuple key with more than one field. A text field first and a numeric field second gives groups in name order with values sorted inside each group.",
      "code": "ordered = sorted(rows, key=lambda row: (row[\"group\"], int(row[\"qty\"])))",
      "line": "For csv rows, return a tuple key with more than one field"
    },
    "lesson": {
      "lead": "For csv rows, return a tuple key with more than one field. A text field first and a numeric field second gives groups in name order with values sorted inside each group.",
      "steps": [
        "Make csv_text with header name,group,qty and rows pen office 3, book study 2, lamp office 5, bag travel 1 and mug study 4.",
        "Set rows = list(csv.DictReader(io.StringIO(csv_text))) and ordered = sorted(rows, key=lambda row: (row[\"group\"], int(row[\"qty\"]))).",
        "Print the sorted names, a table of group, name and qty, the NumPy integer qtys and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,group,qty\npen,office,3\nbook,study,2\nlamp,office,5\nbag,travel,1\nmug,study,4\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nordered = sorted(rows, key=lambda row: (row[\"group\"], int(row[\"qty\"])))\nprint(\"sorted names:\", [row[\"name\"] for row in ordered])\nprint(pd.DataFrame({\"group\": [row[\"group\"] for row in ordered], \"name\": [row[\"name\"] for row in ordered], \"qty\": [int(row[\"qty\"]) for row in ordered]}).to_string(index=False))\nprint(\"numpy:\", np.array([int(row[\"qty\"]) for row in ordered]).tolist())\nplt.close(\"all\")",
      "tip": "The group string sorts first, then the integer qty breaks ties inside each group.",
      "output": "sorted names: ['pen', 'lamp', 'book', 'mug', 'bag']\n group name  qty\noffice  pen    3\noffice lamp    5\n study book    2\n study  mug    4\ntravel  bag    1\nnumpy: [3, 5, 2, 4, 1]"
    },
    "task": "Make {{v:my_catalog}} with header {{s:\"group,name,score\"}} and rows {{s:\"b,Cy,8\"}}, {{s:\"a,Ben,6\"}}, {{s:\"a,Ava,9\"}} and {{s:\"b,Ada,5\"}}. Read rows with {{fn:csv.DictReader}} over {{fn:io.StringIO}} {{v:my_catalog}}. Sort by the tuple of {{s:\"group\"}} then the number value of {{s:\"score\"}}, and print tuples of group, name and score. Show {{out:[('a', 'ben', 6), ('a', 'ava', 9), ('b', 'ada', 5), ('b', 'cy', 8)]}}.",
    "expected": "[('a', 'ben', 6), ('a', 'ava', 9), ('b', 'ada', 5), ('b', 'cy', 8)]",
    "hint": "Return a tuple from the key and convert score with int.",
    "require": {
      "re": /key\s*=\s*lambda\s+\w+\s*:\s*\(\s*\w+\["group"\]\s*,\s*int\s*\(\s*\w+\["score"\]\s*\)\s*\)/,
      "message": "Use a tuple key with group first and int(score) second."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "search csv rows",
    "ref": {
      "title": "search csv rows",
      "text": "Build a list of one field from the sorted rows, then use in, index() or bisect_left to search it. Keep the row list in the same order so the index gives the row back.",
      "code": "ordered = sorted(rows, key=lambda row: row[\"name\"])\nnames = [row[\"name\"] for row in ordered]\nmy_loop = names.index(\"lamp\")",
      "line": "Build a list of one field from the sorted rows, then use in, index() or bisect_left to search it"
    },
    "lesson": {
      "lead": "Build a list of one field from the sorted rows, then use in, index() or bisect_left to search it. Keep the row list in the same order so the index gives the row back.",
      "steps": [
        "Make csv_text with header name,qty and rows pen 3, book 2, bag 5 and lamp 1.",
        "Set rows = list(csv.DictReader(io.StringIO(csv_text))) and ordered = sorted(rows, key=lambda row: row[\"name\"]). Set names = [row[\"name\"] for row in ordered].",
        "Print the names, whether bag and mug are in names, the lamp index and the lamp qty. Try names.index(\"desk\") in try/except ValueError and print the error name.",
        "Print a table of the ordered rows, the NumPy pair and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,qty\npen,3\nbook,2\nbag,5\nlamp,1\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nordered = sorted(rows, key=lambda row: row[\"name\"])\nnames = [row[\"name\"] for row in ordered]\nlamp_index = names.index(\"lamp\")\nlamp_qty = ordered[lamp_index][\"qty\"]\nprint(\"names:\", names)\nprint(\"bag in names:\", \"bag\" in names)\nprint(\"mug in names:\", \"mug\" in names)\nprint(\"lamp index:\", lamp_index, \"lamp qty:\", lamp_qty)\ntry:\n    names.index(\"desk\")\n    print(\"desk allowed:\", True)\nexcept ValueError as my_ring:\n    print(\"desk missing:\", type(my_ring).__name__)\nprint(pd.DataFrame({\"name\": [row[\"name\"] for row in ordered], \"qty\": [int(row[\"qty\"]) for row in ordered]}).to_string(index=False))\nprint(\"numpy:\", np.array([lamp_index, int(lamp_qty)]).tolist())\nplt.close(\"all\")",
      "tip": "The names list and the ordered row list share the same indices. That link lets you go from a name position back to its row.",
      "output": "names: ['bag', 'book', 'lamp', 'pen']\nbag in names: True\nmug in names: False\nlamp index: 2 lamp qty: 1\ndesk missing: ValueError\nname  qty\n bag    5\nbook    2\nlamp    1\n pen    3\nnumpy: [2, 1]"
    },
    "task": "Make {{v:my_inventory}} with header {{s:\"name,score\"}} and rows {{s:\"pen,10\"}}, {{s:\"ink,2\"}}, {{s:\"pad,33\"}} and {{s:\"bag,4\"}}. Read rows with {{fn:csv.DictReader}}, sort them by name, and build the list {{v:my_listing}}. Print whether {{s:\"pad\"}} is in {{v:my_listing}}, print its index with {{fn:names.index}}, then print {{fn:bisect.bisect_left}} {{v:my_listing}}, {{s:\"pad\"}}. Show {{out:true\\n2\\n2}}.",
    "expected": "true\n2\n2",
    "hint": "Sort the rows by name first so the names list is ready for bisect_left.",
    "require": {
      "re": /sorted\s*\(\s*rows\s*,\s*key\s*=\s*lambda\s+\w+\s*:\s*\w+\["name"\]\s*\)[\s\S]*"pad"\s+in\s+my_listing[\s\S]*my_listing\.index\s*\(\s*"pad"\s*\)[\s\S]*bisect\.bisect_left\s*\(\s*my_listing\s*,\s*"pad"\s*\)/,
      "message": "Sort rows by name, then search the names list with in, index and bisect_left."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "top csv rows with heapq",
    "ref": {
      "title": "heap top csv rows",
      "text": "nsmallest take a key function, so you can pick the top few csv rows by a numeric field without sorting the whole table.",
      "code": "top = heapq.nlargest(2, rows, key=lambda row: int(row[\"qty\"]))",
      "line": "Nsmallest take a key function, so you can pick the top few csv rows by a numeric field without…"
    },
    "lesson": {
      "lead": "heapq.nlargest and heapq.nsmallest take a key function, so you can pick the top few csv rows by a numeric field without sorting the whole table.",
      "steps": [
        "Make csv_text with header name,qty and rows pen 3, book 2, bag 5 and lamp 1.",
        "Set rows = list(csv.DictReader(io.StringIO(csv_text))). Set top = heapq.nlargest(2, rows, key=lambda row: int(row[\"qty\"])) and low = heapq.nsmallest(2, rows, key=lambda row: int(row[\"qty\"])).",
        "Print the top and low pairs of name and integer qty, a table of top rows, the NumPy top qtys and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,qty\npen,3\nbook,2\nbag,5\nlamp,1\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\ntop = heapq.nlargest(2, rows, key=lambda row: int(row[\"qty\"]))\nlow = heapq.nsmallest(2, rows, key=lambda row: int(row[\"qty\"]))\nprint(\"top:\", [(row[\"name\"], int(row[\"qty\"])) for row in top])\nprint(\"low:\", [(row[\"name\"], int(row[\"qty\"])) for row in low])\nprint(pd.DataFrame({\"name\": [row[\"name\"] for row in top], \"qty\": [int(row[\"qty\"]) for row in top]}).to_string(index=False))\nprint(\"numpy:\", np.array([int(row[\"qty\"]) for row in top]).tolist())\nplt.close(\"all\")",
      "tip": "The key converts the csv text to int before comparing. top comes out largest first and low comes out smallest first.",
      "output": "top: [('bag', 5), ('pen', 3)]\nlow: [('lamp', 1), ('book', 2)]\nname  qty\n bag    5\n pen    3\nnumpy: [5, 3]"
    },
    "task": "Make {{v:my_index}} with header {{s:\"item,score\"}} and rows {{s:\"pen,10\"}}, {{s:\"ink,2\"}}, {{s:\"pad,33\"}} and {{s:\"bag,4\"}}. Read rows with {{fn:csv.DictReader}}, use {{fn:heapq.nlargest}} for the top {{n:2}} rows by the number value of {{s:\"score\"}}, and print tuples of item and score. Show {{out:[('pad', 33), ('pen', 10)]}}.",
    "expected": "[('pad', 33), ('pen', 10)]",
    "hint": "Give heapq.nlargest a key that returns int(row[\"score\"]).",
    "require": {
      "re": /heapq\.nlargest\s*\(\s*2\s*,\s*rows\s*,\s*key\s*=\s*lambda\s+\w+\s*:\s*int\s*\(\s*\w+\["score"\]\s*\)\s*\)/,
      "message": "Use heapq.nlargest with count 2 and a key that converts score to int."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "tool shed csv ranking",
    "intro": "No new words. Sort csv rows by numbers, rank the top rows and look up a name.",
    "task": "Make {{v:text}} with header {{s:\"name,zone,units\"}} and four rows you write with two zones and positive whole-number units. Read the rows with {{fn:csv.DictReader}} over {{fn:io.StringIO}}. Print the names sorted by the number value of {{s:\"units\"}}. Print the top {{n:2}} rows by units with {{fn:heapq.nlargest}} as name and units tuples. Print the index of the first item's name in the list of names sorted alphabetically. Print tuples of name, zone and units sorted by {{s:\"zone\"}} then by the number value of {{s:\"units\"}}. Pick your own items, zones and units.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader)(?=[\s\S]*io\.StringIO)(?=[\s\S]*heapq\.nlargest\s*\(\s*2\s*,)(?=[\s\S]*int\s*\([^)]*units[^)]*\))(?=[\s\S]*\.index\s*\()(?=[\s\S]*key\s*=\s*lambda)/,
      "message": "Use DictReader, heapq.nlargest for two rows, .index for the first name, and a tuple key with zone then int(units)."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "end sorted report",
    "ref": {
      "title": "end sorted report",
      "text": "This job reads csv rows from StringIO, sorts them by name, by group and score, and by score from high to low. It binary searches one name and builds a summary dict.",
      "code": "by_name = sorted(rows, key=lambda row: row[\"name\"])\nnames = [row[\"name\"] for row in by_name]\npos = bisect.bisect_left(names, \"mug\")",
      "line": "This job reads csv rows from StringIO, sorts them by name, by group and score, and by score…"
    },
    "lesson": {
      "lead": "This job reads csv rows from StringIO, sorts them by name, by group and score, and by score from high to low. It binary searches one name and builds a summary dict.",
      "steps": [
        "Make csv_text with header name,group,score and rows pen office 10, book study 2, lamp office 33, bag travel 4 and mug study 7.",
        "Set rows = list(csv.DictReader(io.StringIO(csv_text))). Set by_name = sorted(rows, key=lambda row: row[\"name\"]), names = [row[\"name\"] for row in by_name] and pos = bisect.bisect_left(names, \"mug\").",
        "Set by_pair = sorted(rows, key=lambda row: (row[\"group\"], int(row[\"score\"]))) and by_score = sorted(rows, key=lambda row: int(row[\"score\"]), reverse=True).",
        "Build summary with rows, top, top_score and total (sum of integer scores). Print by score pairs, by group names, sorted names, the found position, name and score, summary, a table and the NumPy scores, then close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,group,score\npen,office,10\nbook,study,2\nlamp,office,33\nbag,travel,4\nmug,study,7\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nby_name = sorted(rows, key=lambda row: row[\"name\"])\nnames = [row[\"name\"] for row in by_name]\npos = bisect.bisect_left(names, \"mug\")\nby_pair = sorted(rows, key=lambda row: (row[\"group\"], int(row[\"score\"])))\nby_score = sorted(rows, key=lambda row: int(row[\"score\"]), reverse=True)\nsummary = {\"rows\": len(rows), \"top\": by_score[0][\"name\"], \"top_score\": int(by_score[0][\"score\"]), \"total\": sum(int(row[\"score\"]) for row in rows)}\nprint(\"by score:\", [(row[\"name\"], int(row[\"score\"])) for row in by_score])\nprint(\"by group:\", [row[\"name\"] for row in by_pair])\nprint(\"sorted names:\", names)\nprint(\"found position:\", pos, \"name:\", names[pos], \"score:\", int(by_name[pos][\"score\"]))\nprint(\"summary:\", summary)\nprint(pd.DataFrame({\"name\": [row[\"name\"] for row in by_score], \"score\": [int(row[\"score\"]) for row in by_score]}).to_string(index=False))\nprint(\"numpy:\", np.array([int(row[\"score\"]) for row in by_score]).tolist())\nplt.close(\"all\")",
      "tip": "The name order feeds binary search. The pair order groups by team and sorts scores inside each team. The reverse score order gives the top row and the total.",
      "output": "by score: [('lamp', 33), ('pen', 10), ('mug', 7), ('bag', 4), ('book', 2)]\nby group: ['pen', 'lamp', 'book', 'mug', 'bag']\nsorted names: ['bag', 'book', 'lamp', 'mug', 'pen']\nfound position: 3 name: mug score: 7\nsummary: {'rows': 5, 'top': 'lamp', 'top_score': 33, 'total': 56}\nname  score\nlamp     33\n pen     10\n mug      7\n bag      4\nbook      2\nnumpy: [33, 10, 7, 4, 2]"
    },
    "task": "Make {{v:my_stack}} with header {{s:\"name,group,score\"}} and rows {{s:\"Ann,a,8\"}}, {{s:\"Ben,a,6\"}}, {{s:\"Ava,b,9\"}} and {{s:\"Cy,b,5\"}}. Read rows with {{fn:csv.DictReader}}. Print the names sorted by name, the group and score tuples sorted by group then score, the names sorted by score from largest to smallest, the {{fn:bisect.bisect_left}} index of {{s:\"Ava\"}} in the sorted-by-name list, and a summary dictionary with keys {{s:\"rows\"}}, {{s:\"top\"}} and {{s:\"total\"}} for row count, top name by score and total score. Show {{out:['ann', 'ava', 'ben', 'cy']\\n[('a', 6), ('a', 8), ('b', 5), ('b', 9)]\\n['ava', 'ann', 'ben', 'cy']\\n1\\n{'rows': 4, 'top': 'ava', 'total': 28} }}.",
    "expected": "['ann', 'ava', 'ben', 'cy']\n[('a', 6), ('a', 8), ('b', 5), ('b', 9)]\n['ava', 'ann', 'ben', 'cy']\n1\n{'rows': 4, 'top': 'ava', 'total': 28}",
    "hint": "Use sorted with a name key, a tuple key, an int score key with reverse, bisect_left, then build the summary.",
    "require": {
      "re": /sorted\s*\(\s*rows\s*,\s*key\s*=\s*lambda\s+\w+\s*:\s*\([^)]*\["group"\][\s\S]*reverse\s*=\s*True[\s\S]*bisect\.bisect_left\s*\(\s*names\s*,\s*"Ava"\s*\)[\s\S]*summary\s*=\s*\{/,
      "message": "Sort by name, tuple key and reverse score, search with bisect_left and print the summary dict."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "end top items with heap",
    "ref": {
      "title": "end top items with heap",
      "text": "insort to keep a small list sorted.",
      "code": "top = heapq.nlargest(2, scores, key=lambda row: row[\"score\"])\nlow = heapq.nsmallest(2, scores, key=lambda row: row[\"score\"])",
      "line": "Insort to keep a small list sorted"
    },
    "lesson": {
      "lead": "This job uses heapq.nlargest, heapq.nsmallest, min and max with a key, and bisect.insort to keep a small list sorted.",
      "steps": [
        "Set scores = [{\"name\": \"pen\", \"score\": 10}, {\"name\": \"book\", \"score\": 2}, {\"name\": \"bag\", \"score\": 33}, {\"name\": \"lamp\", \"score\": 4}, {\"name\": \"mug\", \"score\": 7}].",
        "Set top = heapq.nlargest(2, scores, key=lambda row: row[\"score\"]) and low = heapq.nsmallest(2, scores, key=lambda row: row[\"score\"]).",
        "Set best = max(scores, key=lambda row: row[\"score\"]) and worst = min(scores, key=lambda row: row[\"score\"]). Set kept = [10, 20, 30] and run bisect.insort(kept, 25) and bisect.insort(kept, 5).",
        "Print the top and low pairs, the best and worst names, kept, a table of top rows, the NumPy top scores and close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nscores = [{\"name\": \"pen\", \"score\": 10}, {\"name\": \"book\", \"score\": 2}, {\"name\": \"bag\", \"score\": 33}, {\"name\": \"lamp\", \"score\": 4}, {\"name\": \"mug\", \"score\": 7}]\ntop = heapq.nlargest(2, scores, key=lambda row: row[\"score\"])\nlow = heapq.nsmallest(2, scores, key=lambda row: row[\"score\"])\nbest = max(scores, key=lambda row: row[\"score\"])\nworst = min(scores, key=lambda row: row[\"score\"])\nkept = [10, 20, 30]\nbisect.insort(kept, 25)\nbisect.insort(kept, 5)\nprint(\"top:\", [(row[\"name\"], row[\"score\"]) for row in top])\nprint(\"low:\", [(row[\"name\"], row[\"score\"]) for row in low])\nprint(\"best:\", best[\"name\"], \"worst:\", worst[\"name\"])\nprint(\"kept:\", kept)\nprint(pd.DataFrame({\"name\": [row[\"name\"] for row in top], \"score\": [row[\"score\"] for row in top]}).to_string(index=False))\nprint(\"numpy:\", np.array([row[\"score\"] for row in top]).tolist())\nplt.close(\"all\")",
      "tip": "nlargest and nsmallest return lists of rows. min and max return single rows. insort keeps the small number list in order after each insert.",
      "output": "top: [('bag', 33), ('pen', 10)]\nlow: [('book', 2), ('lamp', 4)]\nbest: bag worst: book\nkept: [5, 10, 20, 25, 30]\nname  score\n bag     33\n pen     10\nnumpy: [33, 10]"
    },
    "task": "Import {{fn:heapq}} and {{fn:bisect}}. Set {{v:scores}} to [{{s:\"pen\"}}, {{n:10}}, {{s:\"ink\"}}, {{n:2}}, {{s:\"pad\"}}, {{n:33}}, {{s:\"bag\"}}, {{n:4}}, {{s:\"cup\"}}, {{n:7}}]. Print the top {{n:2}} pairs with {{fn:heapq.nlargest}}, the bottom {{n:2}} pairs with {{fn:heapq.nsmallest}}, the names from {{fn:min}} and {{fn:max}} with key on the score, and the list [{{n:1}}, {{n:5}}, {{n:9}}] after inserting {{n:7}} with {{fn:bisect.insort}}. Show {{out:[('pad', 33), ('pen', 10)]\\n[('ink', 2), ('bag', 4)]\\nink\\npad\\n[1, 5, 7, 9]}}.",
    "expected": "[('pad', 33), ('pen', 10)]\n[('ink', 2), ('bag', 4)]\nink\npad\n[1, 5, 7, 9]",
    "hint": "Each heap and min or max call needs a key on pair item one. insort changes nums in place.",
    "require": {
      "re": /heapq\.nlargest[\s\S]*heapq\.nsmallest[\s\S]*min\s*\([\s\S]*max\s*\([\s\S]*bisect\.insort\s*\(\s*nums\s*,\s*7\s*\)/,
      "message": "Use nlargest, nsmallest, min, max and bisect.insort."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "end sorted picture",
    "ref": {
      "title": "end sorted picture",
      "text": "This job reads csv rows from StringIO, sorts them by integer score, builds a summary and draws a bar picture. The figure is saved in memory and closed.",
      "code": "ordered = sorted(rows, key=lambda row: int(row[\"score\"]))\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(names, values)",
      "line": "This job reads csv rows from StringIO, sorts them by integer score, builds a summary and draws…"
    },
    "lesson": {
      "lead": "This job reads csv rows from StringIO, sorts them by integer score, builds a summary and draws a bar picture. The figure is saved in memory and closed.",
      "steps": [
        "Make csv_text with header name,group,score and rows pen office 10, book study 2, lamp office 33, bag travel 4 and mug study 7.",
        "Set rows = list(csv.DictReader(io.StringIO(csv_text))) and ordered = sorted(rows, key=lambda row: int(row[\"score\"])). Set names = [row[\"name\"] for row in ordered] and values = [int(row[\"score\"]) for row in ordered].",
        "Build summary with rows, top, top_score and total. Draw a bar picture, save it to io.BytesIO as png, close the figure, print summary, saved and closed checks, a table and the NumPy max, then close any figures."
      ],
      "code": "import heapq\nimport bisect\nimport csv\nimport io\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\ncsv_text = \"\"\"name,group,score\npen,office,10\nbook,study,2\nlamp,office,33\nbag,travel,4\nmug,study,7\"\"\"\nrows = list(csv.DictReader(io.StringIO(csv_text)))\nordered = sorted(rows, key=lambda row: int(row[\"score\"]))\nnames = [row[\"name\"] for row in ordered]\nvalues = [int(row[\"score\"]) for row in ordered]\nsummary = {\"rows\": len(ordered), \"top\": ordered[-1][\"name\"], \"top_score\": values[-1], \"total\": sum(values)}\nfig, ax = plt.subplots(figsize=(6, 3))\nax.bar(names, values)\nax.set_title(\"score by item\")\nax.set_ylabel(\"score\")\nbuf = io.BytesIO()\nfig.savefig(buf, format=\"png\")\nplt.close(fig)\nprint(\"summary:\", summary)\nprint(\"saved figure:\", len(buf.getvalue()) > 0)\nprint(\"closed:\", not plt.get_fignums())\nprint(pd.DataFrame({\"name\": names, \"score\": values}).to_string(index=False))\nprint(\"numpy max:\", int(np.max(values)))\nplt.close(\"all\")",
      "tip": "The bars follow sorted score order, so the picture shows the table from small to large. The summary reads the top row and total from the same sorted list.",
      "output": "summary: {'rows': 5, 'top': 'lamp', 'top_score': 33, 'total': 56}\nsaved figure: True\nclosed: True\nname  score\nbook      2\n bag      4\n mug      7\n pen     10\nlamp     33\nnumpy max: 33"
    },
    "task": "Make {{v:my_pile}} with header {{s:\"item,score\"}} and rows {{s:\"pen,3\"}}, {{s:\"ink,5\"}} and {{s:\"pad,2\"}}. Read rows with {{fn:csv.DictReader}} over {{fn:io.StringIO}} {{v:my_pile}}. Sort by the number value of {{s:\"score\"}}, print tuples of item and score, print the top item name, then draw a bar chart with {{fn:ax.bar}} and save it to {{fn:io.BytesIO}} with {{fn:fig.savefig}}. Close the figure and print whether the buffer has data and whether the figure is closed. Show {{out:[('pad', 2), ('pen', 3), ('ink', 5)]\\nink\\nsaved: true\\nclosed: true}}.",
    "expected": "[('pad', 2), ('pen', 3), ('ink', 5)]\nink\nsaved: true\nclosed: true",
    "hint": "Sort the rows by int score, build names and scores lists, then draw, save to BytesIO and close.",
    "require": {
      "re": /csv\.DictReader[\s\S]*key\s*=\s*lambda\s+\w+\s*:\s*int\s*\(\s*\w+\["score"\]\s*\)[\s\S]*ax\.bar[\s\S]*fig\.savefig[\s\S]*plt\.close/,
      "message": "Read csv rows, sort by int score, build the bar chart, save it to BytesIO and close it."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "sorting exit",
    "intro": "No new words. Build one small program with sorting, searching, ranking and a saved chart.",
    "task": "Build one program over CSV text with header {{s:\"name,score\"}} and four rows you pick with names and whole-number scores. Read with {{fn:csv.DictReader}}. Print the names sorted with {{fn:str.lower}}, sorted by the number value of {{s:\"score\"}}, and sorted by score from largest to smallest. Print if a name you pick is in the names, its {{fn:names.index}} position, the {{fn:bisect.bisect_left}} position in the sorted names, and a by-hand binary search result for it. Show a stable sort of four [word, number] pairs you pick by the second item and an in-place {{fn:copy.sort}} of the sorted names. Print the top {{n:2}} and bottom {{n:2}} rows by score with {{fn:heapq.nlargest}} and {{fn:heapq.nsmallest}}, the {{fn:min}} and {{fn:max}} names by score, the list [{{n:1}}, {{n:5}}, {{n:9}}] after {{fn:bisect.insort}} of {{n:7}}, and a summary dict with {{s:\"rows\"}}, {{s:\"total\"}} and {{s:\"top\"}}. Draw a bar chart of names and scores, save to {{fn:io.BytesIO}} with {{fn:fig.savefig}}, close it, and print whether the buffer has data and the figure is closed. Pick your own names and scores.,",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*csv\.DictReader)(?=[\s\S]*key\s*=\s*str\.lower)(?=[\s\S]*reverse\s*=\s*True)(?=[\s\S]*\.index\s*\()(?=[\s\S]*bisect\.bisect_left)(?=[\s\S]*while\s+\w+\s*<=\s*\w+)(?=[\s\S]*\.sort\s*\(\s*\))(?=[\s\S]*heapq\.nlargest)(?=[\s\S]*heapq\.nsmallest)(?=[\s\S]*\bmin\s*\()(?=[\s\S]*\bmax\s*\()(?=[\s\S]*bisect\.insort)(?=[\s\S]*ax\.bar)(?=[\s\S]*fig\.savefig)(?=[\s\S]*io\.BytesIO)(?=[\s\S]*plt\.close)/,
      "message": "Use sorting, keys, reverse, stable sort, in, index, binary search, bisect, insort, heapq, min, max, csv rows, a summary dict and a saved bar chart."
    },
    "open": true
  }
];
