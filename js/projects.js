export const PROJECTS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "the bill and the tip",
    "ref": {
      "title": "the total to pay",
      "text": "A total is the bill plus the tip. The tip is a percent of the bill.",
      "code": "bill = 40\ntip = bill * 0.1\ntotal = bill + tip\nprint(f\"total {total:.2f}\")",
      "line": "A total is the bill plus the tip"
    },
    "lesson": {
      "lead": "This is the first program: a tip splitter. Begin with the bill and add a tip.",
      "steps": ["Set bill to the amount.", "The tip is bill times the rate: 0.1 for 10 percent.", "Add them and print with two decimals."],
      "code": "bill = 40\ntip = bill * 0.1\ntotal = bill + tip\nprint(\"+----------------------+\")\nprint(f\"| bill {bill:>15.2f} |\")\nprint(f\"| tip  {tip:>15.2f} |\")\nprint(f\"| total{total:>15.2f} |\")\nprint(\"+----------------------+\")",
      "output": "+----------------------+\n| bill           40.00 |\n| tip             4.00 |\n| total          44.00 |\n+----------------------+",
      "tip": "Each step of a program prints something. Then you can see it work before you add more."
    },
    "task": "Set {{v:bill}} to {{n:80}} and use a {{n:0.1}} tip rate. Print the total with two decimals as {{out:total 88.00}}.",
    "expected": "total 88.00",
    "require": {
      "re": /(?=[\s\S]*bill\s*=\s*80)(?=[\s\S]*0\.1)/,
      "message": "Set bill to 80 and use a 0.1 tip rate."
    },
    "hint": "bill = 80, tip = bill * 0.1, total = bill + tip, then print the total with two decimals."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "each person pays",
    "ref": {
      "title": "each person's share",
      "text": "Divide the total by the number of people. Print it with two decimals.",
      "code": "each = total / people\nprint(f\"each {each:.2f}\")",
      "line": "Divide the total by the number of people"
    },
    "lesson": {
      "lead": "Now split the total. One division, one print line.",
      "steps": ["Set the number of people.", "Divide the total by that number.", "Print the share with two decimals."],
      "code": "total = 44\npeople = 4\neach = total / people\nprint(f\"total   {total:>6.2f}\")\nprint(f\"people  {people:>6}\")\nprint(f\"each    {each:>6.2f}\")",
      "output": "total    44.00\npeople       4\neach     11.00",
      "tip": "The variable each is a new value. The total stays as it was."
    },
    "task": "Set {{v:stall}} to {{n:90}} and {{v:people}} to {{n:5}}. Print each person's share with two decimals as {{out:each 18.00}}.",
    "expected": "each 18.00",
    "require": {
      "re": /(?=[\s\S]*stall\s*=\s*90)(?=[\s\S]*people\s*=\s*5)(?=[\s\S]*\/\s*people)/,
      "message": "Use stall = 90, people = 5 and divide by people."
    },
    "hint": "Set stall to 90 and people to 5, then print stall / people with two decimals."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "round the money",
    "ref": {
      "title": "round the money",
      "text": "round(value, 2) keeps two decimals as a number. Use it before the text.",
      "code": "each = 100 / 3\nprint(round(each, 2))\nprint(f\"{round(each, 2):.2f}\")",
      "line": "Round(value, 2) keeps two decimals as a number"
    },
    "lesson": {
      "lead": "A share of 33.333333 is hard to read. round() cuts it to two decimals.",
      "steps": ["Divide the money.", "Put the result inside round(value, 2).", "Print the rounded number, or format it."],
      "code": "each = 100 / 3\nprint(f\"raw    {each:.6f}\")\nprint(f\"round  {round(each, 2)}\")\nprint(f\"money  {round(each, 2):.2f}\")",
      "output": "raw    33.333333\nround  33.33\nmoney  33.33",
      "tip": "round() gives a number. The f-string turns it into money text."
    },
    "task": "Set {{v:each}} to {{n:75}} divided by {{n:4}}. Print the result of {{fn:round}} on {{v:each}} and {{n:2}} as {{out:18.75}}.",
    "expected": "18.75",
    "require": {
      "re": /round\s*\(\s*each\s*,\s*2\s*\)/,
      "message": "Round each with round(each, 2)."
    },
    "hint": "Set each = 75 / 4, then print(round(each, 2))."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a line to read",
    "ref": {
      "title": "a line for a person",
      "text": "One f-string can hold every number the reader needs.",
      "code": "print(f\"{people} people pay {each:.2f} each\")",
      "line": "One f-string can hold every number the reader needs"
    },
    "lesson": {
      "lead": "The program is nearly done. One line tells the whole story.",
      "steps": [
        "Write the words with gaps in an f-string.",
        "Put the count and the money in the gaps.",
        "Print it."
      ],
      "code": "people = 4\neach = 11.0\ntotal = people * each\nprint(f\"{people} people pay {each:.2f} each\")\nprint(f\"that is {total:.2f} in all\")",
      "output": "4 people pay 11.00 each\nthat is 44.00 in all",
      "tip": "Read the line as a sentence. If it sounds odd, change the words around the gaps."
    },
    "task": "Set {{v:people}} = {{n:4}} and {{v:total}} = {{n:44}}. Set {{v:each}} = {{v:total}} / {{v:people}}. Print a friendly line that tells how many people are paying and how much each pays, with the money shown to two decimals.",
    "expected": "4 people pay 11.00 each",
    "require": {
      "re": /(?=[\s\S]*\bpeople\s*=\s*4\b)(?=[\s\S]*\btotal\s*=\s*44\b)(?=[\s\S]*\beach\s*=\s*total\s*\/\s*people)(?=[\s\S]*print\s*\(\s*f["'])(?=[\s\S]*:\s*\.2f)(?=[\s\S]*\bpeople\b)(?=[\s\S]*\bpay\b)(?=[\s\S]*\beach\b)/,
      "message": "Set people, total and each, then print an f-string that names people, pay and each and formats the money with :.2f."
    },
    "hint": "Set people, total and each, then print(f\"{people} people pay {each:.2f} each\")."
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "tip, total and rounded share",
    "intro": "Pick your own bill, tip rate and group size, then format the money.",
    "task": "Set {{v:bill}} = {{n:200}}, {{v:rate}} = {{n:0.15}}, and {{v:people}} = {{n:4}}. Print the total with the tip added, formatted to two decimals, after {{s:\"total:\"}}. Then print the total rounded to the nearest whole number with round after {{s:\"rounded:\"}}. Then print each person share rounded to two decimals with round after {{s:\"each:\"}}.",
    "expected": "total: 230.00\nrounded: 230\neach: 57.5",
    "require": {
      "re": /(?=[\s\S]*\bbill\s*=\s*200\b)(?=[\s\S]*\brate\s*=\s*0\.15\b)(?=[\s\S]*\bpeople\s*=\s*4\b)(?=[\s\S]*\.2f)(?=[\s\S]*round\s*\([^)]*\)[\s\S]*round\s*\()(?=[\s\S]*total:)(?=[\s\S]*rounded:)(?=[\s\S]*each:)(?=[\s\S]*print\s*\()/,
      "message": "Set bill, rate and people, format the total with :.2f, and use round() for the total and the share."
    },
    "hint": "Compute total = bill + bill * rate, print it with :.2f, then print round(total) and round(total / people, 2)."
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "the words in the text",
    "ref": {
      "title": "the word list",
      "text": "split() turns a sentence into a list of words. len() counts them.",
      "code": "text = \"leek fennel leek\"\nprint(len(text.split()))",
      "line": "Split() turns a sentence into a list of words"
    },
    "lesson": {
      "lead": "Program 2 is a word report. First, turn the text into a list of words and count them.",
      "steps": ["Put the text in a variable.", "Split it into words.", "Count the list with len()."],
      "code": "text = \"leek fennel leek\"\nwords = text.split()\nprint(f\"text: {text}\")\nprint(f\"words: {len(words)}\")\nfor word in words:\n    print(f\"  - {word}\")",
      "output": "text: leek fennel leek\nwords: 3\n  - leek\n  - fennel\n  - leek",
      "tip": "Keep the list in a variable. The next steps need it."
    },
    "task": "Set {{v:kiosk}} to {{s:\"leek fennel bake leek fennel\"}}. Use {{fn:split}} and {{fn:len}} to print the number of words as {{out:5}}.",
    "expected": "5",
    "require": {
      "re": /(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*len\s*\()/,
      "message": "Use split() to make the word list and len() to count it."
    },
    "hint": "Split kiosk with kiosk.split(), then print len of the list."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "count the repeats",
    "ref": {
      "title": "count the repeats",
      "text": "A dictionary counts words: add 1 to the value for each word you see.",
      "code": "counts[word] = counts.get(word, 0) + 1",
      "line": "A dictionary counts words: add 1 to the value for each word you see"
    },
    "lesson": {
      "lead": "A word report needs the count for each word. A dictionary holds them.",
      "steps": ["Start with counts = {}.", "For each word, get the old count, default 0.", "Add 1 and put it back."],
      "code": "words = [\"beet\", \"cabbage\", \"beet\"]\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nfor word in counts:\n    print(f\"{word:<8}{'#' * counts[word]}\")",
      "output": "beet    ##\ncabbage   #",
      "tip": "get(word, 0) gives 0 the first time, so the first count is 1."
    },
    "task": "Make a list called {{v:counter}} with {{s:\"beet\"}}, {{s:\"cabbage\"}}, {{s:\"beet\"}}, {{s:\"bake\"}} and {{s:\"beet\"}}. Count each word in a dictionary, then print the count for {{s:\"beet\"}} as {{out:3}}.",
    "expected": "3",
    "require": {
      "re": /\.get\s*\(/,
      "message": "Use counts.get(word, 0) + 1 inside the loop."
    },
    "hint": "Loop over counter and set counts[word] = counts.get(word, 0) + 1, then print counts[\"beet\"]."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "the top three",
    "ref": {
      "title": "the top three",
      "text": "sorted() with key= and reverse=True puts the biggest count first. A slice takes the top three.",
      "code": "top = sorted(counts, key=count_of, reverse=True)[:3]",
      "line": "Sorted() with key= and reverse=True puts the biggest count first"
    },
    "lesson": {
      "lead": "A report needs the biggest words first. Sort the keys by their count.",
      "steps": ["Write a small function that returns the count of a word.", "Sort the keys with key= and reverse=True.", "Take the first three with a slice."],
      "code": "counts = {\"turnip\": 3, \"pumpkin\": 2, \"bake\": 1}\ndef count_of(word):\n    return counts[word]\ntop = sorted(counts, key=count_of, reverse=True)[:3]\nfor tip, word in enumerate(top, 1):\n    print(f\"{tip}. {word:<8}{counts[word]:>2}\")",
      "output": "1. turnip     3\n2. pumpkin    2\n3. bake     1",
      "tip": "sorted() gives the keys, not the counts. The function says which value to sort by."
    },
    "task": "Set {{v:till}} to a dictionary with {{s:\"pumpkin\"}}: {{n:4}}, {{s:\"bake\"}}: {{n:2}}, {{s:\"turnip\"}}: {{n:4}} and {{s:\"heat\"}}: {{n:1}}. Sort the keys by count, largest first, and print the top two as {{out:['pumpkin', 'turnip']}}.",
    "expected": "['pumpkin', 'turnip']",
    "require": {
      "re": /reverse\s*=\s*True/,
      "message": "Sort big to small with reverse=True."
    },
    "hint": "Write a small count_of function, then sorted(till, key=count_of, reverse=True)[:2] and print it."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "the padded word report",
    "ref": {
      "title": "a padded word report",
      "text": "Name left in 8, count right in 3, one line per word. The columns stay straight.",
      "code": "print(f\"{word:<8}{count:>3}\")",
      "line": "Name left in 8, count right in 3, one line per word"
    },
    "lesson": {
      "lead": "The last step of the report is the table. Two widths and one print line per word.",
      "steps": ["Loop over the words and their counts.", "Print the name left in 8.", "Print the count right in 3."],
      "code": "stack = [(\"carrot\", 3), (\"shallot\", 2)]\nqueue = 0\nprint(f\"{'word':<8}{'n':>3}\")\nfor word, count in stack:\n    print(f\"{word:<8}{count:>3}\")\n    queue = queue + count\nprint(f\"{'total':<8}{queue:>3}\")",
      "output": "word      n\ncarrot      3\nshallot     2\ntotal     5",
      "tip": "A tuple in the list holds a word and its count. The loop unpacks both."
    },
    "task": "Make {{v:pairs}} hold the pairs {{s:\"bake\"}} with {{n:4}}, then {{s:\"heat\"}} with {{n:2}}. Loop over pairs and print each name left-aligned in width {{n:8}} and count right-aligned in width {{n:3}}. Required output: {{out:bake 4\nheat 2}}.",
    "expected": "bake 4\nheat 2",
    "require": {
      "re": /(?=[\s\S]*\bpairs\s*=\s*\[)(?=[\s\S]*for\s+\w+\s*,\s*\w+\s+in\s+pairs\s*:)(?=[\s\S]*:\s*<\s*8)(?=[\s\S]*:\s*>\s*3)/,
      "message": "Loop over pairs and use :<8 for the name and :>3 for the count."
    },
    "hint": "Set pairs = [(\"bake\", 4), (\"heat\", 2)], then for word, count in pairs: print(f\"{word:<8}{count:>3}\"); the grader ignores extra spaces."
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "soup words padded report",
    "intro": "Count the words in your own sentence and print a padded top three.",
    "task": "Set {{v:sentence}} = {{s:\"soup soup kale soup leek kale soup leek kale beet\"}}. Count the words with a dictionary. Print how many different words there are after {{s:\"unique:\"}}, then print the top three words by count, one per line, with each word left-aligned in width {{n:9}} and its count right-aligned in width {{n:3}}.",
    "expected": "unique: 4\nsoup 4\nkale 3\nleek 2",
    "require": {
      "re": /(?=[\s\S]*\bsentence\s*=\s*["'])(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*\.get\s*\()(?=[\s\S]*sorted\s*\([^\n]*key\s*=)(?=[\s\S]*:\s*<\s*9)(?=[\s\S]*:\s*>\s*3)(?=[\s\S]*unique:)(?=[\s\S]*print\s*\()/,
      "message": "Set sentence, split it, count with .get(), sort the keys by count, print unique: and pad with :<9 and :>3."
    },
    "hint": "Split the sentence, count with .get(), print unique:, sort the keys by count, then print each with :<9 and :>3."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "a class for the pantry",
    "ref": {
      "title": "the pantry object",
      "text": "A pantry is a class with a list of items. add() appends one name.",
      "code": "class Pantry:\n    def __init__(self):\n        self.items = []\n\n    def add(self, name):\n        self.items.append(name)",
      "line": "A pantry is a class with a list of items"
    },
    "lesson": {
      "lead": "Program 3 is a pantry. Start with a class that holds a list of items.",
      "steps": ["Make the class with items = [] in __init__.", "Add a method add(self, name) that appends.", "Read the list with one.items."],
      "code": "class Pantry:\n    def __init__(self):\n        self.items = []\n    def add(self, name):\n        self.items.append(name)\n\none = Pantry()\none.add(\"parsnip\")\none.add(\"pepper\")\nprint(one.items)\nprint(f\"pantry holds {len(one.items)} items\")",
      "output": "['parsnip', 'pepper']\npantry holds 2 items",
      "tip": "The class is the program now. Each step adds one method."
    },
    "task": "Make a class called {{fn:Pantry}} with an empty list {{v:items}} and an {{fn:add}} method that appends a name. Add {{s:\"pepper\"}} and {{s:\"bake\"}}, then print the list as {{out:['pepper', 'bake']}}.",
    "expected": "['pepper', 'bake']",
    "require": {
      "re": /class\s+Pantry/,
      "message": "Start with class Pantry:"
    },
    "hint": "Class Pantry with self.items = [], an add method using append, then add pepper and bake and print one.items."
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "count the stock",
    "ref": {
      "title": "the stock count",
      "text": "The pantry can count itself. One method, one return.",
      "code": "    def count(self):\n        return len(self.items)",
      "line": "The pantry can count itself"
    },
    "lesson": {
      "lead": "The pantry can count itself. One method, one return.",
      "steps": ["Add a method count(self).", "Return len(self.items).", "Print the answer."],
      "code": "class Pantry:\n    def __init__(self):\n        self.items = []\n    def add(self, price):\n        self.items.append(price)\n    def count(self):\n        return len(self.items)\n\none = Pantry()\none.add(\"celery\")\none.add(\"tomato\")\nprint(\"pantry:\")\nfor tag in one.items:\n    print(f\"  - {tag}\")\nprint(f\"stock: {one.count()}\")",
      "output": "pantry:\n  - celery\n  - tomato\nstock: 2",
      "tip": "The count is always the current list, not a saved number."
    },
    "task": "Build {{fn:Pantry}} with {{fn:add}} and {{fn:count}} methods. Add {{s:\"bake\"}}, {{s:\"celery\"}} and {{s:\"tomato\"}}, then print the count as {{out:3}}.",
    "expected": "3",
    "require": {
      "re": /len\s*\(\s*self\.items\s*\)/,
      "message": "Return len(self.items)."
    },
    "hint": "Return len(self.items) from count, add the three names, then print one.count()."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "take one out",
    "ref": {
      "title": "remove from the pantry",
      "text": "remove(name) takes one value out. Check first that it is there.",
      "code": "    def take(self, name):\n        if name in self.items:\n            self.items.remove(name)",
      "line": "Remove(name) takes one value out"
    },
    "lesson": {
      "lead": "Stock goes out as well as in. A method with a check does it safely.",
      "steps": ["Add a method take(self, name).", "Check name in self.items first.", "Remove it only when it is there."],
      "code": "class Pantry:\n    def __init__(self):\n        self.items = [\"squash\", \"aubergine\"]\n    def take(self, name):\n        if name in self.items:\n            self.items.remove(name)\n\none = Pantry()\none.take(\"aubergine\")\none.take(\"soup\")\nprint(one.items)\nprint(f\"left: {len(one.items)}\")",
      "output": "['squash']\nleft: 1",
      "tip": "remove() on a name that is not there stops the program. The if prevents that."
    },
    "task": "Build {{fn:Pantry}} with a {{fn:take}} method that removes a name only when it is in {{v:items}}. Start with {{s:\"squash\"}}, {{s:\"aubergine\"}} and {{s:\"bake\"}}, take {{s:\"bake\"}}, then call take with {{s:\"heat\"}}. Print the list as {{out:['squash', 'aubergine']}}.",
    "expected": "['squash', 'aubergine']",
    "require": {
      "re": /(?=[\s\S]*\.remove\s*\()(?=[\s\S]*\bin\s+self\.items\b)/,
      "message": "Check name in self.items before you call .remove()."
    },
    "hint": "In take, check if name in self.items before calling self.items.remove(name)."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "the stock report",
    "ref": {
      "title": "a stock report",
      "text": "One numbered line per item, then a total line.",
      "code": "for i in range(len(self.items)):\n    print(f\"{i + 1}. {self.items[i]}\")\nprint(f\"total {len(self.items)}\")",
      "line": "One numbered line per item, then a total line"
    },
    "lesson": {
      "lead": "A report needs numbers next to the names, and a total at the end.",
      "steps": ["Loop over the positions of the list.", "Print the position plus 1, then the name.", "Print the total count on the last line."],
      "code": "class Pantry:\n    def __init__(self):\n        self.items = [\"fennel\", \"courgette\"]\n    def report(self):\n        print(\"+-- pantry --+\")\n        for i in range(len(self.items)):\n            print(f\"{i + 1}. {self.items[i]}\")\n        print(f\"total {len(self.items)}\")\n\none = Pantry()\none.report()",
      "output": "+-- pantry --+\n1. fennel\n2. courgette\ntotal 2",
      "tip": "i starts at 0, so print i + 1 for a human number."
    },
    "task": "Start {{fn:Pantry}} with {{s:\"heat\"}}, {{s:\"bake\"}} and {{s:\"fennel\"}}. Add a {{fn:report}} method that prints one numbered line per item, then the total. Required output: {{out:1. heat\\n2. bake\\n3. fennel\\ntotal 3}}.",
    "expected": "1. heat\n2. bake\n3. fennel\ntotal 3",
    "require": {
      "re": /(?=[\s\S]*class\s+Pantry\s*:)(?=[\s\S]*def\s+report\s*\(\s*self\s*\))(?=[\s\S]*len\s*\(\s*self\.items\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Add class Pantry with report(self) that prints a numbered line per item and the total with len(self.items)."
    },
    "hint": "Inside report, loop over range(len(self.items)) and print f\"{i + 1}. {self.items[i]}\", then print the total with len(self.items)."
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "pantry methods and report",
    "intro": "Build a Pantry class, then sort and show your own items.",
    "task": "Build a class {{fn:Pantry}} with {{v:items}}, and methods {{fn:add}}, {{fn:take}} and {{fn:count}}. {{fn:take}} removes a name only when it is in the list. Pick at least three starting items of your own, add one more, take one existing item and try to take a missing item. Print the list, then the count, then print each item in capitals on its own line. Use your own items.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*class\s+Pantry\s*:)(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*\w+\s*\))(?=[\s\S]*def\s+take\s*\(\s*self\s*,\s*\w+\s*\))(?=[\s\S]*def\s+count\s*\(\s*self\s*\))(?=[\s\S]*\bif\s+\w+\s+in\s+self\.items\s*:)(?=[\s\S]*\.remove\s*\()(?=[\s\S]*len\s*\(\s*self\.items\s*\))(?=[\s\S]*\.upper\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Give Pantry add, take (only removes a name in self.items) and count (len(self.items)), then print the list, count and capitals."
    },
    "open": true
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "rooms with doors",
    "ref": {
      "title": "a room object",
      "text": "A room has a name and doors: a dictionary of exit name to room name.",
      "code": "class Room:\n    def __init__(self, name, doors):\n        self.name = name\n        self.doors = doors",
      "line": "A room has a name and doors: a dictionary of exit name to room name"
    },
    "lesson": {
      "lead": "Program 4 is Castle of Doors, a small text adventure. Start with rooms as objects that hold a name and a dictionary of doors.",
      "steps": ["Make a class Room with name and doors.", "Make the hall and the kitchen.", "Read a door with hall.doors[\"east\"]."],
      "code": "class Room:\n    def __init__(self, name, doors):\n        self.name = name\n        self.doors = doors\n\nhall = Room(\"hall\", {\"door\": \"garden\"})\nprint(\"[hall] --door--> [garden]\")\nprint(f\"you are in the {hall.name}\")\nprint(f\"the door leads to the {hall.doors['door']}\")",
      "output": "[hall] --door--> [garden]\nyou are in the hall\nthe door leads to the garden",
      "tip": "doors is a dictionary. The key is the door name and the value is the room it leads to."
    },
    "task": "Make a class {{fn:Room}} that stores {{v:name}} and {{v:doors}}. Create a room called {{s:\"kitchen\"}} with doors {{s:\"west\"}} leading to {{s:\"hall\"}} and {{s:\"south\"}} leading to {{s:\"cellar\"}}. Print its name and where {{s:\"south\"}} leads. Output: {{out:kitchen\\ncellar}}.",
    "expected": "kitchen\ncellar",
    "require": {
      "re": /(?=[\s\S]*class\s+Room\s*:)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*doors\s*\))(?=[\s\S]*self\.name\s*=\s*name)(?=[\s\S]*self\.doors\s*=\s*doors)(?=[\s\S]*print\s*\()/,
      "message": "Make Room store name and doors in __init__, then print the name and the south door."
    },
    "hint": "Make Room with __init__(self, name, doors), then print the kitchen name and the room its south door leads to."
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the move function",
    "ref": {
      "title": "the move function",
      "text": "A function takes the room and the exit name, and returns the next room name.",
      "code": "def move(room, exit_name):\n    return room.doors[exit_name]",
      "line": "A function takes the room and the exit name, and returns the next room name"
    },
    "lesson": {
      "lead": "One function does the moving. It reads a room's doors and returns the next room name.",
      "steps": ["Write move(room, exit_name).", "Return room.doors[exit_name].", "Print the answer."],
      "code": "class Room:\n    def __init__(self, name, doors):\n        self.name = name\n        self.doors = doors\n\ndef move(room, exit_name):\n    return room.doors[exit_name]\n\nhall = Room(\"hall\", {\"door\": \"garden\"})\nprint(f\"start: {hall.name}\")\nprint(f\"take the door, reach: {move(hall, 'door')}\")",
      "output": "start: hall\ntake the door, reach: garden",
      "tip": "The function works on any room object. The game calls it once for each move."
    },
    "task": "Make {{fn:Room}} and a {{fn:move}} function that takes {{v:room}} and {{v:exit_name}} and returns where a door leads. Create a room called {{s:\"cellar\"}} with {{s:\"east\"}} leading to {{s:\"vault\"}}. Print {{fn:move}} for {{v:cellar}} and {{s:\"east\"}}. Output: {{out:vault}}.",
    "expected": "vault",
    "require": {
      "re": /(?=[\s\S]*class\s+Room\s*:)(?=[\s\S]*def\s+__init__\s*\(\s*self\s*,\s*name\s*,\s*doors\s*\))(?=[\s\S]*def\s+move\s*\(\s*room\s*,\s*exit_name\s*\))(?=[\s\S]*return\s+room\s*\.\s*doors\s*(?:\[|\.get\s*\())/,
      "message": "Write class Room and def move(room, exit_name) that returns the room a door leads to."
    },
    "hint": "move returns the door from room.doors; call it with the cellar room and the east door, then print the result."
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "a loop of moves",
    "ref": {
      "title": "a loop of moves",
      "text": "A list of exit names and a loop: each turn prints the room you reach.",
      "code": "for exit_name in [\"door\", \"gate\"]:\n    where = rooms[where][exit_name]\n    print(where)",
      "line": "A list of exit names and a loop: each turn prints the room you reach"
    },
    "lesson": {
      "lead": "The castle game is a loop over fixed moves. Each turn takes one step and prints it.",
      "steps": ["Keep the current room in where.", "Loop over the list of exits.", "Take the next room and print it."],
      "code": "rooms = {\"hall\": {\"door\": \"garden\"}, \"garden\": {\"gate\": \"shed\"}}\nwhere = \"hall\"\npath = where\nfor exit_name in [\"door\", \"gate\"]:\n    where = rooms[where][exit_name]\n    path = path + \" > \" + where\n    print(f\"now in {where}\")\nprint(path)",
      "output": "now in garden\nnow in shed\nhall > garden > shed",
      "tip": "The room names are keys too. where is both the answer and the next key."
    },
    "task": "Set {{v:rooms}} so {{s:\"hall\"}} has {{s:\"north\"}} leading to {{s:\"library\"}}, {{s:\"library\"}} has {{s:\"south\"}} leading to {{s:\"kitchen\"}}, and {{s:\"kitchen\"}} has {{s:\"east\"}} leading to {{s:\"cellar\"}}. Start at {{v:where}} = {{s:\"hall\"}}, follow the moves {{s:\"north\"}}, {{s:\"south\"}}, {{s:\"east\"}} in a loop, and print each new room: {{out:library\\nkitchen\\ncellar}}.",
    "expected": "library\nkitchen\ncellar",
    "require": {
      "re": /for\s+\w+\s+in\s+\[/,
      "message": "Loop over the list of exits."
    },
    "hint": "Build the rooms dictionary, set where to hall, loop over the exit names, update where = rooms[where][exit_name] and print where."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "the castle game",
    "ref": {
      "title": "the story lines",
      "text": "A sentence per move, with the exit name and the room name in an f-string.",
      "code": "print(f\"you walk through the {exit_name} to the {where}\")",
      "line": "A sentence per move, with the exit name and the room name in an f-string"
    },
    "lesson": {
      "lead": "Put the pieces together to make Castle of Doors. Change moves at the top and run it to play: each move prints a line, and the gold in the vault wins the game.",
      "steps": ["Pick the moves list at the top.", "Loop over the moves: take a real exit and print a story line, or print a no-way line for a blocked exit.", "Check if the current room has gold, then print the win or try-again line."],
      "code": "moves = [\"east\", \"south\", \"east\"]\n\nclass Room:\n    def __init__(self, name, doors, gold=False):\n        self.name = name\n        self.doors = doors\n        self.gold = gold\n\n\ndef move(room, exit_name):\n    return room.doors[exit_name]\n\n\nrooms = {\n    \"hall\": Room(\"hall\", {\"east\": \"kitchen\", \"north\": \"library\"}),\n    \"library\": Room(\"library\", {\"south\": \"hall\"}),\n    \"kitchen\": Room(\"kitchen\", {\"west\": \"hall\", \"south\": \"cellar\"}),\n    \"cellar\": Room(\"cellar\", {\"north\": \"kitchen\", \"east\": \"vault\"}),\n    \"vault\": Room(\"vault\", {}, gold=True),\n}\n\nplace = \"hall\"\nfor exit_name in moves:\n    room = rooms[place]\n    if exit_name in room.doors:\n        place = move(room, exit_name)\n        print(f\"you walk through the {exit_name} to the {place}\")\n    else:\n        print(f\"no way {exit_name} from the {place}\")\nif rooms[place].gold:\n    print(f\"gold! you win in {len(moves)} moves\")\nelse:\n    print(f\"still in the {place}. try again\")",
      "output": "you walk through the east to the kitchen\nyou walk through the south to the cellar\nyou walk through the east to the vault\ngold! you win in 3 moves",
      "tip": "Change moves and run again to take another path. The same moves always give the same story."
    },
    "task": "Build Castle of Doors with {{fn:Room}} and {{fn:move}}, and rooms {{s:\"hall\"}}, {{s:\"library\"}}, {{s:\"kitchen\"}}, {{s:\"cellar\"}} and {{s:\"vault\"}} where {{s:\"vault\"}} has gold. Start in {{s:\"hall\"}} and loop over {{v:moves}} = {{s:\"east\"}}, {{s:\"east\"}}, {{s:\"south\"}}, {{s:\"east\"}}. Print a story line for each real move and a no-way line for a blocked exit, then print a win line when the room has gold. Required output: {{out:you walk through the east to the kitchen\\nno way east from the kitchen\\nyou walk through the south to the cellar\\nyou walk through the east to the vault\\ngold! you win in 4 moves}}.",
    "expected": "you walk through the east to the kitchen\nno way east from the kitchen\nyou walk through the south to the cellar\nyou walk through the east to the vault\ngold! you win in 4 moves",
    "require": {
      "re": /(?=[\s\S]*class\s+Room)(?=[\s\S]*def\s+move\s*\(\s*room\s*,\s*exit_name\s*\))(?=[\s\S]*for\s+\w+\s+in\s+moves\s*:)(?=[\s\S]*if\s+\w+\s+in\s+\w+\.doors\s*:)(?=[\s\S]*else\s*:)(?=[\s\S]*\.gold)(?=[\s\S]*print\s*\()/,
      "message": "Define Room and move, loop over moves, check each door with if/else, and check gold before printing the result."
    },
    "hint": "Use the game from the demo, change moves to east, east, south, east, and keep the blocked exit and gold checks."
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "play: tower of bells",
    "intro": "No new words. Build the room game and play with your own rooms, exits, moves and story lines.",
    "task": "Set {{v:rooms}} = {\"hall\": {\"north\": \"garden\"}, \"garden\": {\"south\": \"hall\", \"north\": \"tower\"}, \"tower\": {\"south\": \"garden\"}}, {{v:moves}} = [{{s:\"north\"}}, {{s:\"west\"}}, {{s:\"north\"}}, {{s:\"south\"}}], and {{v:start}} = {{s:\"hall\"}}. Build a Room class that stores a name and its doors, and a move(room, exit_name) function that returns the room for a door or None when there is no door. Loop over {{v:moves}}: if the door exists, move and print {{s:\"you enter\"}} and the room name; if not, print {{s:\"no way\"}}. Put a bell in the last room {{s:\"tower\"}}. After the loop, print {{s:\"you found the bell\"}} if the player is in tower, else print {{s:\"try again\"}}.",
    "expected": "you enter garden\nno way\nyou enter tower\nyou enter garden\ntry again",
    "require": {
      "re": /(?=[\s\S]*class\s+Room)(?=[\s\S]*def\s+move\s*\(\s*room\s*,\s*exit_name\s*\))(?=[\s\S]*\brooms\s*=\s*\{)(?=[\s\S]*\bmoves\s*=\s*\[)(?=[\s\S]*\bstart\s*=\s*["']hall["'])(?=[\s\S]*for\s+\w+\s+in\s+moves\s*:)(?=[\s\S]*\.doors)(?=[\s\S]*you enter)(?=[\s\S]*no way)(?=[\s\S]*you found the bell)(?=[\s\S]*try again)(?=[\s\S]*print\s*\()/,
      "message": "Define Room and move, set rooms, moves and start, loop over moves, check the doors, and print each step and result."
    },
    "hint": "Build Room and move from the rooms dictionary, start in start, loop over moves, print you enter or no way, then print the bell line or try again."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "two classes at the library",
    "ref": {
      "title": "a library of books",
      "text": "Book holds a title and a taken flag. Library holds a list of books.",
      "code": "class Book:\n    def __init__(self, title):\n        self.title = title\n        self.taken = False",
      "line": "Book holds a title and a taken flag"
    },
    "lesson": {
      "lead": "Program 5 is a library. It needs two classes: a book and a library.",
      "steps": ["Make Book with title and taken = False.", "Make Library with books = [].", "Add a book and print its title."],
      "code": "class Book:\n    def __init__(self, title):\n        self.title = title\n        self.taken = False\n\nclass Library:\n    def __init__(self):\n        self.books = []\n    def add(self, title):\n        self.books.append(Book(title))\n\none = Library()\none.add(\"kale\")\nprint(\"+-- library --+\")\nfor book in one.books:\n    print(f\"| {book.title:<11} |\")\nprint(\"+-------------+\")",
      "output": "+-- library --+\n| kale        |\n+-------------+",
      "tip": "Library builds a Book. The caller only passes the title."
    },
    "task": "Make a class {{fn:Book}} storing {{v:title}} and {{v:taken}}, and a class {{fn:Library}} with an empty {{v:books}} list and an {{fn:add}} method. Add {{s:\"broccoli\"}} and print the first book's title as {{out:broccoli}}.",
    "expected": "broccoli",
    "require": {
      "re": /class\s+Library/,
      "message": "Make the second class: class Library."
    },
    "hint": "Library.add appends Book(title); then print one.books[0].title."
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "borrow and return",
    "ref": {
      "title": "borrow and return",
      "text": "borrow sets taken True. give_back sets it False.",
      "code": "    def borrow(self, title):\n        for book in self.books:\n            if book.title == title:\n                book.taken = True",
      "line": "Borrow sets taken True"
    },
    "lesson": {
      "lead": "A book has two states: on the shelf, or taken. Two methods change the flag.",
      "steps": ["Loop over the books and find the title.", "borrow sets taken = True.", "give_back sets taken = False."],
      "code": "class Book:\n    def __init__(self, title):\n        self.title = title\n        self.taken = False\nclass Library:\n    def __init__(self):\n        self.books = [Book(\"chard\")]\n    def borrow(self, title):\n        for book in self.books:\n            if book.title == title:\n                book.taken = True\n    def give_back(self, title):\n        for book in self.books:\n            book.taken = False\none = Library()\none.borrow(\"chard\")\nprint(\"taken:\", one.books[0].taken)\none.give_back(\"chard\")\nprint(\"taken:\", one.books[0].taken)",
      "output": "taken: True\ntaken: False",
      "tip": "The methods change the book object. The list stays the same."
    },
    "task": "Make a {{fn:Library}} with one book called {{s:\"bake\"}}, plus {{fn:borrow}} and {{fn:give_back}} methods that change the book's {{v:taken}} flag. Borrow {{s:\"bake\"}} and print {{out:bake is out}}; give it back and print {{out:bake is in}}.",
    "expected": "bake is out\nbake is in",
    "require": {
      "re": /(?=[\s\S]*def\s+borrow\s*\()(?=[\s\S]*def\s+give_back\s*\()/,
      "message": "Add both methods: borrow and give_back."
    },
    "hint": "Borrow sets book.taken = True; give_back sets it to False. After each call, print the matching line."
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "refuse a bad borrow",
    "ref": {
      "title": "refuse a bad borrow",
      "text": "When the book is already taken, raise ValueError. Catch it at the call with try/except.",
      "code": "if book.taken:\n    raise ValueError(\"already taken\")\nbook.taken = True",
      "line": "When the book is already taken, raise ValueError"
    },
    "lesson": {
      "lead": "A library refuses a book that is already out. One check and one raise.",
      "steps": ["In borrow, check book.taken first.", "Raise ValueError with a clear message.", "Catch it at the call and print a short line."],
      "code": "class Book:\n    def __init__(self, title):\n        self.title = title\n        self.taken = False\nclass Library:\n    def __init__(self):\n        self.books = [Book(\"leek\")]\n    def borrow(self, title):\n        for book in self.books:\n            if book.title == title:\n                if book.taken:\n                    raise ValueError(\"already taken\")\n                book.taken = True\none = Library()\none.borrow(\"leek\")\ntry:\n    one.borrow(\"leek\")\nexcept ValueError as my_kiosk:\n    print(\"refused:\", my_kiosk)\nprint(\"still taken:\", one.books[0].taken)",
      "output": "refused: already taken\nstill taken: True",
      "tip": "The raise stops the method before it changes the flag."
    },
    "task": "Make a {{fn:Library}} with one book called {{s:\"spinach\"}}. Add a check in {{fn:borrow}} that raises {{fn:ValueError}} when the book is already taken. Borrow {{s:\"spinach\"}} twice, catch the error, and print {{out:spinach already taken}}.",
    "expected": "spinach already taken",
    "require": {
      "re": /raise\s+ValueError/,
      "message": "Raise ValueError inside borrow when the book is already taken."
    },
    "hint": "In borrow, raise ValueError(\"already taken\") when book.taken is True before setting it. Borrow once, then borrow again inside try/except and print the message."
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "the library as json",
    "ref": {
      "title": "save the library as text",
      "text": "dumps writes the text. loads reads it back.",
      "code": "text = json.dumps([{\"title\": \"beet\", \"taken\": False}])\nmy_crate = json.loads(text)",
      "line": "Dumps writes the text"
    },
    "lesson": {
      "lead": "A save file is text. Turn the books into dictionaries and let json write them.",
      "steps": ["Build a list of book dictionaries.", "json.dumps gives the text.", "json.loads turns the text back into a list."],
      "code": "import json\n\nmy_counter = [{\"title\": \"beet\", \"taken\": True}]\ntext = json.dumps(my_counter)\nprint(text)\nprint(f\"saved {len(text)} characters\")\nback = json.loads(text)\nprint(f\"back: {back[0]['title']}, taken {back[0]['taken']}\")",
      "output": "[{\"title\": \"beet\", \"taken\": true}]\nsaved 34 characters\nback: beet, taken True",
      "tip": "True becomes true in json text. loads turns it back into True."
    },
    "task": "Make {{v:rows}} hold a list with one dictionary for the book {{s:\"fennel\"}}, with {{s:\"taken\"}} set to False. Save rows with {{fn:json.dumps}}, print the text, load it back with {{fn:json.loads}}, and print the title. Required output: {{out:[{\"title\": \"fennel\", \"taken\": false}]\nfennel}}.",
    "expected": "[{\"title\": \"fennel\", \"taken\": false}]\nfennel",
    "require": {
      "re": /(?=[\s\S]*import\s+json)(?=[\s\S]*json\s*\.\s*dumps\s*\()(?=[\s\S]*json\s*\.\s*loads\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use import json, json.dumps(rows), print the text, json.loads(text), and print the loaded title."
    },
    "hint": "rows = [{\"title\": \"fennel\", \"taken\": False}], text = json.dumps(rows), print text, then print json.loads(text)[0][\"title\"]."
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "library loans and returns",
    "intro": "No new words. Lend your own books, catch a double loan and return one.",
    "task": "Set {{v:titles}} = [{{s:\"moss\"}}, {{s:\"fern\"}}, {{s:\"reed\"}}] and {{v:picked}} = {{s:\"moss\"}}. Make a Library with the three titles. Borrow {{v:picked}} and print {{v:picked}} with {{s:\"out\"}}. Try to borrow the same title again inside try and except ValueError and print {{v:picked}} with {{s:\"already out\"}}. Give the title back with give_back, borrow it again, and print {{v:picked}} with {{s:\"out again\"}}.",
    "expected": "moss out\nmoss already out\nmoss out again",
    "require": {
      "re": /(?=[\s\S]*\btitles\s*=\s*\[)(?=[\s\S]*\bpicked\s*=\s*["']moss["'])(?=[\s\S]*class\s+Library\s*:)(?=[\s\S]*def\s+borrow\s*\(\s*self\s*,\s*\w+\s*\))(?=[\s\S]*def\s+give_back\s*\(\s*self\s*,\s*\w+\s*\))(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*already out)(?=[\s\S]*out again)(?=[\s\S]*print\s*\()/,
      "message": "Build Library with borrow and give_back, raise ValueError when a title is already out, catch it with try/except, and print already out and out again."
    },
    "hint": "Build Library with borrow and give_back, raise ValueError when a title is already out, catch it with try/except, and print the three lines."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "bug hunt: the sum of text",
    "ref": {
      "title": "fix the sum",
      "text": "A TypeError comes from adding text to a number. The traceback names the line.",
      "code": "my_fee = my_fee + size      # TypeError\nmy_fee = my_fee + int(size) # fixed",
      "line": "A TypeError comes from adding text to a number"
    },
    "lesson": {
      "lead": "Program 6 is a bug hunt. One bug at a time. The first is a number in quotes.",
      "steps": ["Read the last traceback line: int and str.", "Find the sum in the loop.", "Turn the text into a number with int()."],
      "code": "import textwrap\n\nmy_shelf = [\"4\", \"8\"]\ntry:\n    my_pantry = 0\n    for my_larder in my_shelf:\n        my_pantry = my_pantry + my_larder\n    print(my_pantry)\nexcept TypeError as my_order:\n    for line in textwrap.wrap(f\"{type(my_order).__name__}: {my_order}\", 34):\n        print(line)\n    my_pantry = 0\n    for my_larder in my_shelf:\n        my_pantry = my_pantry + int(my_larder)\n    print(f\"fixed: {my_pantry}\")",
      "output": "TypeError: unsupported operand\ntype(s) for +: 'int' and 'str'\nfixed: 12",
      "tip": "The fix is one function call, not a rewrite."
    },
    "task": "The program above stops with a {{fn:TypeError}} because it adds text sizes. Repair it with {{v:shelf}} holding [\"4\", \"8\"]: loop over the texts in shelf, add {{fn:int}} of each size to total, and print the total. Exact output: {{out:12}}.",
    "expected": "12",
    "require": {
      "re": /(?=[\s\S]*\bshelf\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+shelf\s*:)(?=[\s\S]*total\s*(?:\+=\s*int\s*\(\s*\w+\s*\)|=\s*total\s*\+\s*int\s*\(\s*\w+\s*\)))(?=[\s\S]*print\s*\()/,
      "message": "Loop over shelf and add int(size) to total, then print the total."
    },
    "hint": "Set shelf = [\"4\", \"8\"], loop over shelf and use total = total + int(size), then print(total)."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "bug hunt: the print in the loop",
    "ref": {
      "title": "fix the indent",
      "text": "A print that sits inside a loop runs on every turn. Move it out to run once, after the loop.",
      "code": "for my_board in rows:\n    total = total + my_board[\"size\"]\nprint(total)   # after the loop",
      "line": "A print that sits inside a loop runs on every turn"
    },
    "lesson": {
      "lead": "The total prints twice. The print is inside the loop, so it runs on every turn.",
      "steps": ["Count the lines the program prints.", "Look at the indent of the print line.", "Move the print out, level with for."],
      "code": "my_purse = [{\"size\": 3}, {\"size\": 5}]\ntotal = 0\nfor my_queue in my_purse:\n    total = total + my_queue[\"size\"]\n    print(f\"inside loop: {total}\")\nprint(f\"after loop: {total}\")",
      "output": "inside loop: 3\ninside loop: 8\nafter loop: 8",
      "tip": "The program runs. The output is wrong. That is still a bug."
    },
    "task": "The program above prints a total on every loop turn. Make {{v:records}} hold [{\"size\": 3}, {\"size\": 5}], add each row's \"size\" to total in a loop, and print the final total once after the loop. Exact output: {{out:8}}.",
    "expected": "8",
    "require": {
      "re": /(?=[\s\S]*\brecords\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+records\s*:)(?=[\s\S]*total\s*(?:\+=\s*\w+\s*\[\s*["']size["']\s*\]|=\s*total\s*\+\s*\w+\s*\[\s*["']size["']\s*\]))(?=[\s\S]*\nprint\s*\()/,
      "message": "Move print(total) outside the loop, level with for."
    },
    "hint": "Set records = [{\"size\": 3}, {\"size\": 5}], add row[\"size\"] to total in the loop, and put print(total) outside the loop."
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "bug hunt: the wrong key",
    "ref": {
      "title": "fix the key",
      "text": "A KeyError means the dictionary has no such key. The traceback shows the key in quotes.",
      "code": "print(row[\"scores\"])  # KeyError\nprint(row[\"score\"])   # fixed",
      "line": "A KeyError means the dictionary has no such key"
    },
    "lesson": {
      "lead": "The third bug is a key with one letter too many. Python says which key it could not find.",
      "steps": ["Read the key in the last traceback line.", "Compare it with the keys in the dictionary.", "Use the exact key."],
      "code": "my_tag = {\"name\": \"turnip\", \"score\": 7}\ntry:\n    print(my_tag[\"scores\"])\nexcept KeyError as my_page:\n    print(f\"KeyError: {my_page}\")\n    print(f\"fixed: {my_tag['score']}\")",
      "output": "KeyError: 'scores'\nfixed: 7",
      "tip": "Keys are exact. score and scores are different keys."
    },
    "task": "The program above stops with a {{fn:KeyError}}. Make {{v:row}} hold {\"name\": \"turnip\", \"score\": 7}. Print row[\"score\"] so the program prints {{out:7}}. Exact output: {{out:7}}.",
    "expected": "7",
    "require": {
      "re": /(?=[\s\S]*\brow\s*=\s*\{)(?=[\s\S]*row\s*\[\s*["']score["']\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Use the key \"score\" with no s at the end."
    },
    "hint": "Set row = {\"name\": \"turnip\", \"score\": 7}, then print(row[\"score\"])."
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "bug hunt: the missing self",
    "ref": {
      "title": "fix the method",
      "text": "A method takes self first. Without it, Python passes the object into the first name and complains about the count.",
      "code": "def add(self, my_basket):   # fixed\n    return my_basket + 1",
      "line": "A method takes self first"
    },
    "lesson": {
      "lead": "The last bug is a method with no self. Python still passes the object in, and the count is wrong.",
      "steps": ["Read the message: takes 1 positional argument but 2 were given.", "Look at the method line.", "Put self first in the brackets."],
      "code": "import textwrap\n\nclass Broken:\n    def add(count):\n        return count + 1\n\nclass Counter:\n    def add(self, count):\n        return count + 1\n\ntry:\n    print(Broken().add(1))\nexcept TypeError as my_bundle:\n    for line in textwrap.wrap(f\"{type(my_bundle).__name__}: {my_bundle}\", 34):\n        print(line)\n    print(\"fix: def add(self, count)\")\nprint(f\"fixed: {Counter().add(1)}\")",
      "output": "TypeError: Broken.add() takes 1\npositional argument but 2 were\ngiven\nfix: def add(self, count)\nfixed: 2",
      "tip": "The error is at the call, but the fix is in the method line."
    },
    "task": "The program above stops with a {{fn:TypeError}} because add is missing {{v:self}}. Write class {{v:Counter}} with {{fn:add}} taking {{v:self}} and {{v:count}} that returns count + 1. Print {{v:Counter}}().add({{n:1}}) to show {{out:2}}.",
    "expected": "2",
    "require": {
      "re": /(?=[\s\S]*class\s+Counter\s*:)(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*count\s*\))(?=[\s\S]*return\s+(?:count\s*\+\s*1|1\s*\+\s*count))(?=[\s\S]*print\s*\()/,
      "message": "Put self first: def add(self, count)."
    },
    "hint": "Write class Counter with def add(self, count): return count + 1, then print(Counter().add(1))."
  },
  {
    "id": 30,
    "kind": "exit",
    "title": "market stall end of day",
    "intro": "No new words. Mix a tip, a Pantry report and a word count with your own data.",
    "task": "Set {{v:bill}} = {{n:200}}, {{v:rate}} = {{n:0.1}}, {{v:items}} = [{{s:\"leek\"}}, {{s:\"beet\"}}], {{v:extra}} = {{s:\"kale\"}}, {{v:missing}} = {{s:\"plum\"}}, {{v:sentence}} = {{s:\"soup soup kale leek\"}}, and {{v:word}} = {{s:\"soup\"}}. Print the bill with the tip added, to two decimals, after {{s:\"total:\"}}. Build a Pantry with {{v:items}}, call add with {{v:extra}}, then call take with {{v:missing}} inside try and except ValueError. Have take raise ValueError with the missing name and {{s:\" not found\"}} when the name is missing. Print the error message, then print {{s:\"stall\"}} and the pantry count. Count the words in {{v:sentence}} with a dictionary using get; print {{s:\"word:\"}}, {{v:word}}, and its count.",
    "expected": "total: 220.00\nplum not found\nstall 3\nword: soup 2",
    "require": {
      "re": /(?=[\s\S]*\bbill\s*=\s*200\b)(?=[\s\S]*\brate\s*=\s*0\.1\b)(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*\bextra\s*=\s*["']kale["'])(?=[\s\S]*\bmissing\s*=\s*["']plum["'])(?=[\s\S]*\bsentence\s*=\s*["'])(?=[\s\S]*\bword\s*=\s*["']soup["'])(?=[\s\S]*class\s+Pantry\s*:)(?=[\s\S]*def\s+add\s*\(\s*self\s*,\s*\w+\s*\))(?=[\s\S]*def\s+take\s*\(\s*self\s*,\s*\w+\s*\))(?=[\s\S]*def\s+count\s*\(\s*self\s*\))(?=[\s\S]*raise\s+ValueError\s*\([^)]*not found)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*\.get\s*\(\s*\w+\s*,\s*0\s*\)\s*\+\s*1)(?=[\s\S]*:\s*\.2f)(?=[\s\S]*total:)(?=[\s\S]*stall)(?=[\s\S]*word:)(?=[\s\S]*print\s*\()/,
      "message": "Combine a tip with :.2f, a Pantry with add, take, count and raise ValueError, try/except, and a word count with .get()."
    },
    "hint": "Combine a tip with :.2f, a Pantry with add, take, count and raise ValueError, try/except, and a word count with .get()."
  }
];
