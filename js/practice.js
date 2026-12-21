// Practice: small real tools, built from things already taught.
// Same shape as the other categories: 33 lessons, a challenge every 4 or 5
// lessons, and the exit ticket last. Every lesson adds one reference sheet item.

export const PRACTICE_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "who stopped, and where",
    "ref": {
      "title": "traceback",
      "text": "When python stops, it prints a traceback. The last line names the error.",
      "code": "Traceback (most recent call last):\n  File \"app.py\", line 4, in <module>\nTypeError: unsupported operand type(s) for +: 'int' and 'str'",
      "line": "When python stops, it prints a traceback"
    },
    "lesson": {
      "lead": "A traceback is python telling you where it stopped and why. Read it from the bottom up.",
      "steps": [
        "Read the last line first. It names the error.",
        "Read the line above it. It gives the line number in your file.",
        "Go to that line and look at the values."
      ],
      "code": "purse = [\"3\", \"5\"]\nmemo = 0\ntry:\n    for stamp in purse:\n        memo = memo + stamp\nexcept TypeError:\n    print(\"stopped at line 4: TypeError\")\n    print(\"fix: int(size)\")\nfor stamp in purse:\n    memo = memo + int(stamp)\nprint(f\"total {memo}\")",
      "output": "stopped at line 4: TypeError\nfix: int(size)\ntotal 8",
      "tip": "The line number in a traceback is where python gave up, not always where the mistake is."
    },
    "task": "Set {{v:error_name}} to {{s:\"TypeError\"}}. The demo above stops on line {{n:4}} with an error. Print the error name shown on the last traceback line as {{out:typeerror}}.",
    "expected": "typeerror",
    "require": {
      "re": /print\s*\(/,
      "message": "Print the error name: print(\"TypeError\")."
    },
    "hint": "Print the error name from the last traceback line: TypeError."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "stop with your own message",
    "ref": {
      "title": "raise",
      "text": "raise stops the program and shows your message. Write raise ValueError(\"message\"), then catch it with try/except.",
      "code": "if not text:\n    raise ValueError(\"size is empty\")",
      "line": "Raise stops the program and shows your message"
    },
    "lesson": {
      "lead": "You can stop your own program with a clear message. raise ValueError does it.",
      "steps": [
        "Write a test that spots the bad value.",
        "Raise ValueError with a short message.",
        "Catch it with try/except where you call the code."
      ],
      "code": "def size_of(caddy):\n    if not caddy:\n        raise ValueError(\"size is empty\")\n    return int(caddy)\n\nfor caddy in [\"4\", \"\"]:\n    try:\n        print(f\"size {size_of(caddy)}\")\n    except ValueError as diary:\n        print(f\"stop: {diary}\")",
      "output": "size 4\nstop: size is empty",
      "tip": "raise is not a print. It stops the normal path and jumps to the except block."
    },
    "task": "Make a function {{fn:check_name}} that raises {{fn:ValueError}} when {{v:budget}} is empty. Call it with {{s:\"\"}} inside try and except {{fn:ValueError}}, then print {{out:no name}}.",
    "expected": "no name",
    "require": {
      "re": /raise\s+ValueError/,
      "message": "Raise ValueError when budget is empty."
    },
    "hint": "Write if not budget: raise ValueError(\"empty\"). Then catch it at the call and print no name."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "a short guard",
    "ref": {
      "title": "assert",
      "text": "assert tests a value. When the test is false, python stops and shows your message.",
      "code": "assert n > 0, \"n must be 1 or more\"",
      "line": "Assert tests a value"
    },
    "lesson": {
      "lead": "assert is a guard for your own code. It says what must be true before the code goes on.",
      "steps": [
        "Write assert, then the test.",
        "Put a comma, then a short message in quotes.",
        "When the test is true, nothing happens."
      ],
      "code": "def step(n):\n    assert n > 0, \"n must be 1 or more\"\n    return n - 1\n\nfor n in [3, 0]:\n    try:\n        print(f\"step {n} -> {step(n)}\")\n    except AssertionError as stub:\n        print(f\"stop: {stub}\")",
      "output": "step 3 -> 2\nstop: n must be 1 or more",
      "tip": "assert is for a mistake in your code. raise is for a mistake in the data."
    },
    "task": "Make a function {{fn:drop}} that uses {{fn:assert}} to require {{v:n}} to be greater than {{n:0}} and returns {{v:n}} minus {{n:2}}. Print {{fn:drop}} with {{n:5}} as {{out:3}}.",
    "expected": "3",
    "require": {
      "re": /assert\s+n\s*>\s*0/,
      "message": "Add the guard: assert n > 0."
    },
    "hint": "Put assert n > 0, \"n must be positive\" at the top of drop, then return n - 2."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "a check at the door",
    "ref": {
      "title": "a check at the door",
      "text": "Check a value at the start of a function. When it is bad, raise a clear error.",
      "code": "def price(text):\n    try:\n        return int(text)\n    except ValueError:\n        raise ValueError(\"price must be a whole number\")",
      "line": "Check a value at the start of a function"
    },
    "lesson": {
      "lead": "Put the check at the start of the function, like a door. After that, the code knows the value is good.",
      "steps": [
        "Try the conversion at the top of the function.",
        "When it fails, raise your own clear message.",
        "The rest of the function uses the good value."
      ],
      "code": "def price(text):\n    try:\n        return int(text)\n    except ValueError:\n        raise ValueError(\"price must be a whole number\")\n\nfor text in [\"4\", \"4x\"]:\n    try:\n        print(f\"price {price(text)}\")\n    except ValueError as parcel:\n        print(f\"stop: {parcel}\")",
      "output": "price 4\nstop: price must be a whole number",
      "tip": "Your message is for the person who reads the error. Name the value and what is wrong."
    },
    "task": "Make a function {{fn:age_of}} that returns {{fn:int}} of {{v:text}}, and raises {{fn:ValueError}} with the message {{s:\"age must be a whole number\"}} when the text is not a number. Call it with {{s:\"9x\"}} inside try and except {{fn:ValueError}}, then print {{out:age must be a whole number}}.",
    "expected": "age must be a whole number",
    "require": {
      "re": /raise\s+ValueError\s*\(\s*["']age must be a whole number["']\s*\)/,
      "message": "Raise ValueError with the exact message."
    },
    "hint": "Inside except ValueError: raise ValueError(\"age must be a whole number\"). Catch it at the call and print that message."
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "even check with two errors",
    "intro": "Raise and catch ValueError with your own three inputs.",
    "task": "Make a function {{fn:check_even}} that raises {{fn:ValueError}} with the message {{s:\"no value\"}} when {{v:word}} is empty, turns it into a number with {{fn:int}}, and raises {{fn:ValueError}} with the message {{s:\"not even\"}} when the number is odd. When the number is even, return it. Loop over three inputs you choose: one empty text, one odd number text and one even number text. Print the returned number, or print the error message from {{fn:ValueError}}. Pick your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+check_even)(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*int\s*\()(?=[\s\S]*%\s*2)(?=[\s\S]*except\s+ValueError)/,
      "message": "Check empty text, raise ValueError, use int() and % 2, and catch with except ValueError."
    },
    "open": true
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "money and percent",
    "ref": {
      "title": "money and percent",
      "text": "Money needs two decimals and a dollar sign. A percent needs a percent sign and a whole number.",
      "code": "folder = 8\nprint(f\"${folder:.2f}\")\nprint(f\"{0.2:.0%}\")",
      "line": "Money needs two decimals and a dollar sign"
    },
    "lesson": {
      "lead": "Money needs two decimals and a dollar sign. A percent needs a percent sign and a whole number.",
      "steps": [
        "Write a dollar sign inside the f-string, before the braces.",
        "Put :.2f after the value for two decimals.",
        "Put :.0% after a fraction to show it as a percent."
      ],
      "code": "bill = 10\ntip_rate = 0.5\nprint(f\"bill  ${bill:.2f}\")\nprint(f\"tip   {tip_rate:.0%}\")\nprint(f\"total ${bill * (1 + tip_rate):.2f}\")",
      "output": "bill  $10.00\ntip   50%\ntotal $15.00",
      "tip": "0.5 and 50% are the same value. Only the text on the screen changes."
    },
    "task": "Set {{v:bill}} to {{n:18.75}}. Print it as money with two decimals, then print {{n:0.4}} as a whole percent, as {{out:$18.75\\n40%}}.",
    "expected": "$18.75\n40%",
    "require": {
      "re": /(?=[\s\S]*:\s*\.2f)(?=[\s\S]*:\s*\.0%)/,
      "message": "Use :.2f for money and :.0% for the percent."
    },
    "hint": "Use f\"${bill:.2f}\" for the money line and f\"{0.4:.0%}\" for the percent."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a title and a rule",
    "ref": {
      "title": "a title and a rule",
      "text": "Center text in a width with :^ and a number. A line of dashes under it makes a rule.",
      "code": "print(f\"{'menu':^12}\")\nprint(\"-\" * 12)",
      "line": "Center text in a width with :^ and a number"
    },
    "lesson": {
      "lead": "A centered title and a rule make a small screen look tidy. Both are one line of code.",
      "steps": [
        "Put the text in braces and :^12 after it.",
        "The number is the width you want.",
        "A rule is \"-\" times the same width."
      ],
      "code": "def rule(width):\n    return \"-\" * width\n\nprint(f\"{'turnips':^12}\")\nprint(rule(12))\nfor organizer, hamper in [(\"leek\", 3), (\"fennel\", 5)]:\n    print(f\"{organizer:<8}{hamper:>4}\")",
      "output": "   turnips    \n------------\nleek       3\nfennel      5",
      "tip": "The width is a count of letters. The spaces fill the rest."
    },
    "task": "Set {{v:title}} = {{s:\"menu\"}} and {{v:width}} = {{n:10}}. Print {{v:title}} centered in width {{v:width}}, then a rule of {{v:width}} dashes.",
    "expected": "menu\n----------",
    "require": {
      "re": /(?=[\s\S]*\btitle\s*=\s*["']menu["'])(?=[\s\S]*\bwidth\s*=\s*10\b)(?=[\s\S]*(?::\s*\^|\.center\s*\())(?=[\s\S]*(?:["']-["']\s*\*\s*width|width\s*\*\s*["']-["']))(?=[\s\S]*print\s*\()/,
      "message": "Set title and width, center title with :^ or .center(), and print a rule of width dashes."
    },
    "hint": "Set title to \"menu\" and width to 10, then print(f\"{title:^{width}}\") and print(\"-\" * width)."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "a program in small functions",
    "ref": {
      "title": "a program in small functions",
      "text": "Split one job into small functions. Each one does one step, then returns the value for the next step.",
      "code": "def clean(my_budget):\n    return my_budget.strip()\n\n\ndef size(my_budget):\n    return int(clean(my_budget))",
      "line": "Split one job into small functions"
    },
    "lesson": {
      "lead": "One function for each step is easier to read and easier to fix. The steps call each other.",
      "steps": [
        "Name the steps: clean the text, then read the number.",
        "Write one small function for each step.",
        "Call the next step inside the one before it."
      ],
      "code": "def clean(pouch):\n    return pouch.strip()\n\ndef size(pouch):\n    return int(clean(pouch))\n\nfor pouch in [\" 4 \", \" 7 \"]:\n    print(f\"{size(pouch)} leeks\")",
      "output": "4 leeks\n7 leeks",
      "tip": "A small function has one job. If you cannot name the job in three words, split it."
    },
    "task": "Make two functions: {{fn:trim}} returns {{v:text}} without edge spaces, and {{fn:number}} returns {{fn:int}} of {{fn:trim}} applied to the text. Print the result for {{s:\" 12 \"}} as {{out:12}}.",
    "expected": "12",
    "require": {
      "re": /int\s*\(\s*trim\s*\(/,
      "message": "Call the first function inside the second: int(trim(text))."
    },
    "hint": "def number(text): return int(trim(text)). Then print(number(\" 12 \"))."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "split the tip",
    "ref": {
      "title": "tip splitter",
      "text": "A tip is a percent of the bill. Add the tip to the bill, then divide by the number of people.",
      "code": "bill = 20\npeople = 2\ntip = bill * 0.2\neach = (bill + tip) / people",
      "line": "A tip is a percent of the bill"
    },
    "lesson": {
      "lead": "A tip splitter is three steps: work out the tip, add it, then divide by the people.",
      "steps": [
        "Multiply the bill by the tip rate: 0.1 for 10 percent.",
        "Add the tip to the bill.",
        "Divide by the number of people and show two decimals."
      ],
      "code": "bill = 20\npeople = 2\ntip = bill * 0.2\neach = (bill + tip) / people\nprint(f\"bill  {bill:.2f}\")\nprint(f\"tip   {tip:.2f}\")\nprint(f\"each  {each:.2f}\")",
      "output": "bill  20.00\ntip   4.00\neach  12.00",
      "tip": "0.1 is 10 percent. 0.2 is 20 percent."
    },
    "task": "Set {{v:bill}} to {{n:45}} and {{v:people}} to {{n:4}}. The tip is {{n:20}} percent. Print what each person pays with two decimals as {{out:13.50}}.",
    "expected": "13.50",
    "require": {
      "re": /0\.2/,
      "message": "Use 0.2 for the 20 percent tip."
    },
    "hint": "tip = bill * 0.2, then each = (bill + tip) / people, then print(f\"{each:.2f}\")."
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "multiply and percent",
    "intro": "No new words. Read a short program and predict its two lines.",
    "task": "Set {{v:n}} = {{n:7}} and {{v:rate}} = {{n:0.35}}. Print {{v:n}} times {{n:4}}, then print {{v:rate}} as a whole percent.",
    "expected": "28\n35%",
    "require": {
      "re": /(?=[\s\S]*\bn\s*=\s*7\b)(?=[\s\S]*\brate\s*=\s*0\.35\b)(?=[\s\S]*(?:n\s*\*\s*4|4\s*\*\s*n))(?=[\s\S]*\.0%)(?=[\s\S]*print\s*\()/,
      "message": "Set n and rate, print n times 4, and print rate as a whole percent."
    },
    "hint": "Set n to 7 and rate to 0.35, then print(n * 4) and print(f\"{rate:.0%}\")."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "the shopping total",
    "ref": {
      "title": "shopping list total",
      "text": "Keep prices in one dictionary and counts in another. Multiply each price by its count, then add the lines.",
      "code": "total = 0\nfor name in prices:\n    total = total + prices[name] * counts[name]",
      "line": "Keep prices in one dictionary and counts in another"
    },
    "lesson": {
      "lead": "A shopping total needs two dictionaries: one for prices, one for how many. A loop adds the lines.",
      "steps": [
        "Make prices = {\"beet\": 2} and counts = {\"beet\": 5}.",
        "Loop over the names in prices.",
        "Add prices[name] * counts[name] to the total."
      ],
      "code": "prices = {\"beet\": 2, \"cabbage\": 3}\ncounts = {\"beet\": 4, \"cabbage\": 1}\ntotal = 0\nfor name in prices:\n    my_agenda = prices[name] * counts[name]\n    total = total + my_agenda\n    print(f\"{name:<6}{my_agenda:>4}\")\nprint(f\"total {total:>4}\")",
      "output": "beet     8\ncabbage    3\ntotal   11",
      "tip": "The name is the key. Use it to reach both dictionaries."
    },
    "task": "Make {{v:prices}} with tea at {{n:3}} and cake at {{n:4}}, and {{v:errand}} with tea at {{n:2}} and cake at {{n:3}}. Loop over the names and print the total with {{fn:print}} as {{out:18}}.",
    "expected": "18",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+\s+in\s+prices)(?=[\s\S]*prices\s*\[[^\]]+\]\s*\*\s*errand\s*\[)/,
      "message": "Loop over prices and add prices[name] * errand[name]."
    },
    "hint": "Start total = 0 and add prices[name] * errand[name] inside the loop."
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "how many words",
    "ref": {
      "title": "word counter",
      "text": "len() on a list of words counts the words. split() turns the text into that list.",
      "code": "text = \"a hot sweetcorn\"\nprint(len(text.split()))",
      "line": "Len() on a list of words counts the words"
    },
    "lesson": {
      "lead": "A word counter is one line: split the text, then count the parts.",
      "steps": [
        "Call .split() on the text.",
        "Put the result inside len().",
        "Print the number."
      ],
      "code": "for text in [\"a hot sweetcorn\", \"turnip pumpkin\"]:\n    words = text.split()\n    print(f\"{len(words)} words:\")\n    for word in words:\n        print(f\"- {word}\")",
      "output": "3 words:\n- a\n- hot\n- sweetcorn\n2 words:\n- turnip\n- pumpkin",
      "tip": "split() with no value breaks the text on spaces."
    },
    "task": "Set {{v:chore}} to {{s:\"one two three four five\"}}. Print the number of words using {{fn:len}} and {{fn:split}} as {{out:5}}.",
    "expected": "5",
    "require": {
      "re": /(?=[\s\S]*len\s*\()(?=[\s\S]*\.split\s*\(\s*\))/,
      "message": "Use len with split on the text."
    },
    "hint": "print(len(chore.split()))."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "the longest word",
    "ref": {
      "title": "the longest word",
      "text": "Keep a tracker variable. Start it empty, then replace it when a longer word comes.",
      "code": "longest = \"\"\nfor word in text.split():\n    if len(word) > len(longest):\n        longest = word",
      "line": "Keep a tracker variable"
    },
    "lesson": {
      "lead": "A tracker variable remembers the best word so far. Each turn, compare and replace.",
      "steps": [
        "Start with longest = \"\".",
        "Loop over the words.",
        "When a word is longer than the tracker, save it."
      ],
      "code": "my_purse = \"a hot artichoke\"\nlongest = \"\"\nfor word in my_purse.split():\n    if len(word) > len(longest):\n        longest = word\n        print(f\"new longest: {word}\")",
      "output": "new longest: a\nnew longest: hot\nnew longest: artichoke",
      "tip": "The tracker is empty at the start, so the first word always wins."
    },
    "task": "Set {{v:agenda}} to {{s:\"plum balloon kite\"}}. Use a tracker variable in a loop to print the longest word as {{out:balloon}}.",
    "expected": "balloon",
    "require": {
      "re": /len\s*\(\s*\w+\s*\)\s*>\s*len\s*\(/,
      "message": "Compare each word with the tracker using len(word) > len(longest)."
    },
    "hint": "Start longest = \"\", loop over agenda.split(), and replace longest when len(word) > len(longest)."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "count the vowels",
    "ref": {
      "title": "count letters",
      "text": "A for loop can walk the letters of one word. Add one to a count when the letter is in your list.",
      "code": "count = 0\nfor letter in word:\n    if letter in \"aeiou\":\n        count = count + 1",
      "line": "A for loop can walk the letters of one word"
    },
    "lesson": {
      "lead": "A loop over a word gives one letter per turn. An if and a count do the rest.",
      "steps": [
        "Loop with for letter in word:",
        "Test if letter in \"aeiou\":",
        "Add 1 to a count when the test is true."
      ],
      "code": "text = \"cassava shallot\"\nfor word in text.split():\n    count = 0\n    for letter in word:\n        if letter in \"aeiou\":\n            count = count + 1\n    print(f\"{word:<8}{count:>2}\")",
      "output": "cassava   3\nshallot    2",
      "tip": "in works on text too: a letter in a string of letters."
    },
    "task": "Count the vowels in {{s:\"education\"}} with a loop and print the count as {{out:5}}.",
    "expected": "5",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+\s+in\s+word)(?=[\s\S]*in\s+["']aeiou["'])/,
      "message": "Loop over the word and test letter in \"aeiou\"."
    },
    "hint": "Start count = 0, loop letter in word, add 1 when letter in \"aeiou\", then print count."
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "a to-do list",
    "ref": {
      "title": "a to-do list",
      "text": "A list in memory is a to-do list. append() adds a job, pop() takes the last one out, and a loop prints what is left.",
      "code": "todos.append(\"carrot\")\ntodos.pop()\nfor job in todos:\n    print(job)",
      "line": "A list in memory is a to-do list"
    },
    "lesson": {
      "lead": "A to-do list is a plain list. Add with append, finish with pop, print with a loop.",
      "steps": [
        "Start with todos = [].",
        "Add each job with .append().",
        "Take the last one out with .pop()."
      ],
      "code": "todos = []\ntodos.append(\"carrot\")\ntodos.append(\"pepper\")\nprint(\"left:\")\nfor job in todos:\n    print(f\"- {job}\")\ntodos.pop()\nprint(\"after pepper:\")\nfor job in todos:\n    print(f\"- {job}\")",
      "output": "left:\n- carrot\n- pepper\nafter pepper:\n- carrot",
      "tip": "pop() takes out the last job and gives it back to you."
    },
    "task": "Set {{v:todos}} = [] and {{v:first}} = {{s:\"wash\"}} and {{v:second}} = {{s:\"dry\"}}. Add {{v:first}} and {{v:second}} with append, then take the last one out with pop. Print what is left with a loop.",
    "expected": "wash",
    "require": {
      "re": /(?=[\s\S]*\btodos\s*=\s*\[\s*\])(?=[\s\S]*\bfirst\s*=\s*["']wash["'])(?=[\s\S]*\bsecond\s*=\s*["']dry["'])(?=[\s\S]*\.append\s*\(\s*first\s*\))(?=[\s\S]*\.append\s*\(\s*second\s*\))(?=[\s\S]*\.pop\s*\(\s*\))(?=[\s\S]*for\s+\w+\s+in\s+todos)(?=[\s\S]*print\s*\()/,
      "message": "Start with todos = [], append first and second, call pop(), then loop over todos and print each job."
    },
    "hint": "Append first and second to todos, call todos.pop(), then loop over todos and print each job."
  },
  {
    "id": 16,
    "kind": "challenge",
    "title": "shortest, longest, vowels",
    "intro": "Compare words you pick and count vowels in the longest.",
    "task": "Set {{v:words}} = [{{s:\"leek\"}}, {{s:\"beetroot\"}}, {{s:\"pea\"}}, {{s:\"kale\"}}]. Print how many words there are after {{s:\"count:\"}}, then the shortest word after {{s:\"short:\"}}, then the longest word after {{s:\"long:\"}}, then how many vowels the longest word has after {{s:\"vowels:\"}}.",
    "expected": "count: 4\nshort: pea\nlong: beetroot\nvowels: 4",
    "require": {
      "re": /(?=[\s\S]*\bwords\s*=\s*\[)(?=[\s\S]*\blen\s*\()(?=[\s\S]*(?:min\s*\([^)]*words|for\s+\w+\s+in\s+words))(?=[\s\S]*(?:max\s*\([^)]*words|for\s+\w+\s+in\s+words))(?=[\s\S]*["']aeiou["'])(?=[\s\S]*["']count:["'])(?=[\s\S]*["']short:["'])(?=[\s\S]*["']long:["'])(?=[\s\S]*["']vowels:["'])(?=[\s\S]*print\s*\()/,
      "message": "Use len, find the shortest and longest words, and count the vowels in the longest word."
    },
    "hint": "Use len(words), find the shortest and longest with min and max or loops, then count vowels in the longest."
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the grade book",
    "ref": {
      "title": "grade book",
      "text": "Keep one record per student. A loop prints a line for each one, and an if picks the letter grade.",
      "code": "for my_planner in rows:\n    if my_planner[\"score\"] > 7:\n        grade = \"A\"\n    else:\n        grade = \"B\"",
      "line": "Keep one record per student"
    },
    "lesson": {
      "lead": "A grade book is a list of records and a loop. An if decides the letter for each score.",
      "steps": [
        "Make a record for each student: {\"name\": \"parsnip\", \"score\": 8}",
        "Loop over the records.",
        "Pick the letter with an if, then print the line."
      ],
      "code": "my_trolley = [{\"name\": \"parsnip\", \"score\": 8},\n        {\"name\": \"tomato\", \"score\": 5}]\nprint(f\"{'name':<8}{'grade':>5}\")\nfor my_diary in my_trolley:\n    if my_diary[\"score\"] > 7:\n        grade = \"A\"\n    else:\n        grade = \"B\"\n    name = my_diary[\"name\"]\n    print(f\"{name:<8}{grade:>5}\")",
      "output": "name    grade\nparsnip        A\ntomato       B",
      "tip": "The grade lives in a variable, so the print line stays short."
    },
    "task": "Make records for ada with score {{n:9}}, bo with score {{n:6}} and cy with score {{n:8}}. Loop over the records and print each name with grade A when the score is more than {{n:7}}, else B, as {{out:ada a\\nbo b\\ncy a}}.",
    "expected": "ada a\nbo b\ncy a",
    "require": {
      "re": /(?=[\s\S]*for\s+\w+\s+in\s+rows)(?=[\s\S]*["']score["']\s*\]\s*>\s*7)/,
      "message": "Loop over rows and test row[\"score\"] > 7."
    },
    "hint": "Store records with name and score keys. Use if row[\"score\"] > 7 for an A, else B, and print the name with the grade."
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "the quiz score",
    "ref": {
      "title": "quiz scorer",
      "text": "Two lists: the answers and the right ones. zip() walks both at once, and a count keeps the score.",
      "code": "score = 0\nfor a, b in zip(answers, right):\n    if a == b:\n        score = score + 1",
      "line": "Two lists: the answers and the right ones"
    },
    "lesson": {
      "lead": "A quiz scorer compares answer by answer. zip() gives you one from each list on every turn.",
      "steps": [
        "Make the answer list and the right answer list.",
        "Loop with for a, b in zip(answers, right):",
        "Add 1 to the score when they are the same."
      ],
      "code": "answers = [\"B\", \"A\", \"C\"]\nright = [\"A\", \"A\", \"D\"]\nscore = 0\nfor a, b in zip(answers, right):\n    if a == b:\n        score = score + 1\n        print(f\"{a} ok\")\n    else:\n        print(f\"{a} no, {b}\")\nprint(f\"score {score}/3\")",
      "output": "B no, A\nA ok\nC no, D\nscore 1/3",
      "tip": "zip() stops at the end of the shorter list."
    },
    "task": "Set {{v:answers}} to a list with {{s:\"C\"}}, {{s:\"A\"}}, {{s:\"B\"}} and {{s:\"D\"}}, and {{v:coupon}} to a list with {{s:\"C\"}}, {{s:\"B\"}}, {{s:\"B\"}} and {{s:\"A\"}}. Walk both lists with {{fn:zip}} and print how many answers match as {{out:2}}.",
    "expected": "2",
    "require": {
      "re": /zip\s*\(/,
      "message": "Walk both lists with zip()."
    },
    "hint": "Start score = 0. For each pair from zip(answers, coupon), add 1 when they are equal, then print score."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "two accounts",
    "ref": {
      "title": "two accounts",
      "text": "A dictionary of balances holds two accounts. A deposit adds, a withdraw checks first that the money is there.",
      "code": "bank = {\"celery\": 10, \"aubergine\": 4}\nbank[\"celery\"] = bank[\"celery\"] + 5",
      "line": "A dictionary of balances holds two accounts"
    },
    "lesson": {
      "lead": "A balance is a dictionary value. Change it with the key, and check before you take money out.",
      "steps": [
        "Make bank with one key for each account.",
        "Add money by assigning the total back to the key.",
        "Check the balance before you subtract."
      ],
      "code": "bank = {\"celery\": 10, \"aubergine\": 4}\nbank[\"celery\"] = bank[\"celery\"] + 5\nif bank[\"aubergine\"] >= 5:\n    bank[\"aubergine\"] = bank[\"aubergine\"] - 5\nelse:\n    print(\"aubergine: not enough\")\nfor my_stub in bank:\n    print(f\"{my_stub:<6}{bank[my_stub]:>4}\")",
      "output": "aubergine: not enough\ncelery    15\naubergine    4",
      "tip": "The check keeps a balance from going below zero."
    },
    "task": "Make {{v:bank}} with tea at {{n:12}} and cake at {{n:2}}. Add {{n:4}} to tea. Take {{n:5}} from cake only if cake has at least {{n:5}}. Print both balances on two lines as {{out:16\\n2}}.",
    "expected": "16\n2",
    "require": {
      "re": /(?=[\s\S]*bank\s*\[)(?=[\s\S]*if\s+bank\s*\[)/,
      "message": "Change bank values with bank[key] and check before subtracting."
    },
    "hint": "Add to bank[\"tea\"], then use if bank[\"cake\"] >= 5 before subtracting. Print both values."
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "a report from records",
    "ref": {
      "title": "a report from records",
      "text": "A report is a loop with one padded line per record, then a total line. Write the widths once and the columns stay straight.",
      "code": "print(f\"{row['name']:<8}{row['size']:>4}\")",
      "line": "A report is a loop with one padded line per record, then a total line"
    },
    "lesson": {
      "lead": "A report is three parts: the lines, the total, and one print per row.",
      "steps": [
        "Loop over the records and add the sizes.",
        "Print name left in 8 and size right in 4.",
        "Print the total on the last line, with the same widths."
      ],
      "code": "my_docket = [{\"name\": \"squash\", \"size\": 3},\n        {\"name\": \"courgette\", \"size\": 5}]\nprint(f\"{'name':<8}{'size':>5}\")\ntotal = 0\nfor row in my_docket:\n    name = row[\"name\"]\n    size = row[\"size\"]\n    total = total + size\n    print(f\"{name:<8}{size:>5}\")\nprint(f\"{'total':<8}{total:>5}\")",
      "output": "name     size\nsquash        3\ncourgette       5\ntotal       8",
      "tip": "The total line uses the same two widths, so it lines up."
    },
    "task": "Set {{v:rows}} to records for {{s:\"tea\"}} with size {{n:4}} and {{s:\"cake\"}} with size {{n:9}}. Print a padded line for each with name left in {{n:8}} and size right in {{n:4}}, then a total line with the same widths. The lines should be {{out:tea 4\\ncake 9\\ntotal 13}}.",
    "expected": "tea 4\ncake 9\ntotal 13",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*:\s*<\s*8)(?=[\s\S]*:\s*>\s*4)(?=[\s\S]*\bfor\b[\s\S]*\bin\s+rows)(?=[\s\S]*\btotal\b)/,
      "message": "Use :<8 for the name and :>4 for the number."
    },
    "hint": "Loop over rows and add sizes. Print f\"{row['name']:<8}{row['size']:>4}\" then the total line."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "a room and a door",
    "ref": {
      "title": "a room and a door",
      "text": "A text adventure is a dictionary of rooms. Each room says where its door leads.",
      "code": "rooms = {\"hall\": \"garden\"}\nwhere = \"hall\"\nwhere = rooms[where]",
      "line": "A text adventure is a dictionary of rooms"
    },
    "lesson": {
      "lead": "A small adventure is a dictionary and one step at a time. The room name is the key.",
      "steps": [
        "Make rooms with one key for each room.",
        "Keep the current room in a variable.",
        "Move with rooms[where]."
      ],
      "code": "rooms = {\"hall\": \"kitchen\", \"kitchen\": \"hall\"}\nwhere = \"hall\"\nfor step in range(2):\n    where = rooms[where]\n    print(f\"you are in the {where}\")",
      "output": "you are in the kitchen\nyou are in the hall",
      "tip": "The value of rooms[where] is the next room. Assign it back to where."
    },
    "task": "Make {{v:rooms}} with gate leading to yard and yard leading to shop. Start in gate with a variable called {{v:where}}, move once and print the room, then move again and print the new room, as {{out:yard\\nshop}}.",
    "expected": "yard\nshop",
    "require": {
      "re": /(?=[\s\S]*rooms\s*=\s*\{)(?=[\s\S]*rooms\s*\[\s*where\s*\])/,
      "message": "Move with where = rooms[where]."
    },
    "hint": "Assign where = rooms[where], print where, then do it once more."
  },
  {
    "id": 22,
    "kind": "challenge",
    "title": "predict the record total",
    "intro": "No new words. Read the program and write its two lines.",
    "task": "Set {{v:rows}} = [{{n:4}}, {{n:6}}, {{n:3}}] and {{v:start}} = {{n:2}}. Set {{v:total}} = {{v:start}}, loop over {{v:rows}} and add each record size to {{v:total}}, then print {{v:total}} and the number of records.",
    "expected": "15\n3",
    "require": {
      "re": /(?=[\s\S]*\brows\s*=\s*\[)(?=[\s\S]*\bstart\s*=\s*2\b)(?=[\s\S]*\btotal\s*=\s*start\b)(?=[\s\S]*\bfor\b)(?=[\s\S]*(?:total\s*=\s*total\s*\+|total\s*\+=))(?=[\s\S]*print\s*\()/,
      "message": "Start total at start, loop over rows to add each size, then print the total and the number of records."
    },
    "hint": "Set rows and start, set total = start, loop over rows and add each size, then print total and len(rows)."
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "find the bug: a number in text",
    "ref": {
      "title": "a TypeError",
      "text": "TypeError means two kinds do not mix. int and str cannot be added.",
      "code": "my_locker = my_locker + \"3\"        # TypeError\nmy_locker = my_locker + int(\"3\")    # fixed",
      "line": "TypeError means two kinds do not mix"
    },
    "lesson": {
      "lead": "A number in quotes is text. Adding text to a number stops the program with a TypeError.",
      "steps": [
        "Read the last traceback line. It says int and str.",
        "Find the line with the sum.",
        "Turn the text into a number with int()."
      ],
      "code": "my_folder = [\"3\", \"5\"]\nmy_binder = 0\ntry:\n    for my_organizer in my_folder:\n        my_binder = my_binder + my_organizer\nexcept TypeError:\n    print(\"TypeError: int + str\")\n    print(\"fix: int(size)\")\nfor my_organizer in my_folder:\n    my_binder = my_binder + int(my_organizer)\nprint(f\"total {my_binder}\")",
      "output": "TypeError: int + str\nfix: int(size)\ntotal 8",
      "tip": "int(\"3\") is the number 3. \"3\" is text."
    },
    "task": "Set {{v:sizes}} = [{{s:\"3\"}}, {{s:\"5\"}}]. Loop over {{v:sizes}}, change each size to a number with int, and add it to {{v:total}} that starts at {{n:0}}. Print {{v:total}}.",
    "expected": "8",
    "require": {
      "re": /(?=[\s\S]*\bsizes\s*=\s*\[)(?=[\s\S]*\bfor\b)(?=[\s\S]*\bint\s*\()(?=[\s\S]*(?:total\s*=\s*total\s*\+|total\s*\+=))(?=[\s\S]*print\s*\()/,
      "message": "Loop over sizes, turn each text into a number with int(), add it to total, and print total."
    },
    "hint": "Start total at 0, loop over sizes, add int(size) each turn, then print(total)."
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "make it smaller",
    "ref": {
      "title": "a loop instead of copies",
      "text": "Five almost equal lines are a loop waiting to happen. Put the values in a list and loop once.",
      "code": "for name in [\"fennel\", \"broccoli\", \"bake\"]:\n    print(f\"turnip: {name}\")",
      "line": "Five almost equal lines are a loop waiting to happen"
    },
    "lesson": {
      "lead": "Repeated lines with one small change become a list and one loop.",
      "steps": [
        "Find what changes between the lines.",
        "Put those values in a list.",
        "Write the line once, inside a loop."
      ],
      "code": "beets = [\"fennel\", \"broccoli\", \"bake\"]\nprint(\"by hand:\")\nprint(\"fennel\")\nprint(\"broccoli\")\nprint(\"bake\")\nprint(\"in a loop:\")\nfor name in beets:\n    print(f\"- {name}\")",
      "output": "by hand:\nfennel\nbroccoli\nbake\nin a loop:\n- fennel\n- broccoli\n- bake",
      "tip": "A loop of three lines replaces three print lines and reads better."
    },
    "task": "Set {{v:colours}} to {{s:\"scarlet\"}}, {{s:\"green\"}} and {{s:\"indigo\"}}. Write one loop over {{v:colours}}. Print each item as colour and its name, as {{out:colour: scarlet\\ncolour: green\\ncolour: indigo}}.",
    "expected": "colour: scarlet\ncolour: green\ncolour: indigo",
    "require": {
      "re": /(?=[\s\S]*\bcolours\s*=\s*\[)(?=[\s\S]*\bfor\s+\w+\s+in\s+colours)(?=[\s\S]*\bprint\s*\()/,
      "message": "Loop over the list inside the for line."
    },
    "hint": "for name in [\"scarlet\", \"green\", \"indigo\"]: print(f\"colour: {name}\")."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "find the bug: a name",
    "ref": {
      "title": "a NameError",
      "text": "NameError means python does not know the name. One letter wrong is enough.",
      "code": "totl = totl + 3   # NameError\ntotal = total + 3 # fixed",
      "line": "NameError means python does not know the name"
    },
    "lesson": {
      "lead": "A NameError means a name was never made, or it is spelled differently. Python shows the name it does not know.",
      "steps": [
        "Read the name in the last traceback line.",
        "Find where that name was made.",
        "Use one spelling in both places."
      ],
      "code": "total = 0\ntry:\n    for my_ledger in [3, 5]:\n        totl = totl + my_ledger\nexcept NameError:\n    print(\"NameError: totl is not defined\")\n    print(\"fix: use the name total\")\nfor my_ledger in [3, 5]:\n    total = total + my_ledger\nprint(f\"total {total}\")",
      "output": "NameError: totl is not defined\nfix: use the name total\ntotal 8",
      "tip": "Names are exact. total and totl are two different names."
    },
    "task": "Set {{v:numbers}} = [{{n:3}}, {{n:5}}] and {{v:total}} = {{n:0}}. Loop over {{v:numbers}} and add each number to {{v:total}} with total = total + number. Print {{v:total}}.",
    "expected": "8",
    "require": {
      "re": /(?=[\s\S]*\bnumbers\s*=\s*\[)(?=[\s\S]*\btotal\s*=\s*0\b)(?=[\s\S]*\bfor\b)(?=[\s\S]*(?:total\s*=\s*total\s*\+|total\s*\+=))(?=[\s\S]*print\s*\()/,
      "message": "Loop over numbers, add each number to total, and print total."
    },
    "hint": "Start total at 0, loop over numbers, add each number to total, then print(total)."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "a temperature table",
    "ref": {
      "title": "a temperature table",
      "text": "A list of numbers becomes a table with a loop. Convert each value, then print a padded line.",
      "code": "for main_agenda in [0, 10, 20]:\n    main_coupon = main_agenda * 9 / 5 + 32\n    print(f\"{main_agenda:>3} {main_coupon:>5.1f}\")",
      "line": "A list of numbers becomes a table with a loop"
    },
    "lesson": {
      "lead": "A table is a loop and two padded values. The widths keep the columns straight.",
      "steps": [
        "Loop over the values in a list.",
        "Convert each one to the second scale.",
        "Print both, right-aligned, with the same widths."
      ],
      "code": "print(f\"{'C':>3} {'F':>5}\")\nfor main_chore in [0, 10, 20]:\n    main_errand = main_chore * 9 / 5 + 32\n    print(f\"{main_chore:>3} {main_errand:>5.1f}\")",
      "output": "  C     F\n  0  32.0\n 10  50.0\n 20  68.0",
      "tip": "9 / 5 is 1.8. Multiply by the celsius value, then add 32."
    },
    "task": "Set {{v:temps}} to the values {{n:-40}} and {{n:0}}. Print one line for each value in {{v:temps}}: the celsius right-aligned in {{n:3}}, then the fahrenheit right-aligned in {{n:5}} with one decimal. Use the formula and show {{out:-40 -40.0\\n0 32.0}}.",
    "expected": "-40 -40.0\n0 32.0",
    "require": {
      "re": /(?=[\s\S]*\btemps\s*=\s*\[)(?=[\s\S]*\bfor\b[\s\S]*\bin\s+temps)(?=[\s\S]*9\s*\/\s*5)(?=[\s\S]*:\s*>\s*3)(?=[\s\S]*:\s*>\s*5\.1f)/,
      "message": "Use c * 9 / 5 + 32 and padding :>3 with :>5.1f."
    },
    "hint": "f = c * 9 / 5 + 32; print(f\"{c:>3} {f:>5.1f}\") for -40 and 0."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "a bar for each value",
    "ref": {
      "title": "a bar of hashes",
      "text": "Text times a number repeats the text. \"#\" * 3 is ###.",
      "code": "print(\"#\" * 3)",
      "line": "Text times a number repeats the text"
    },
    "lesson": {
      "lead": "Text times a number repeats the text. A hash per point makes a simple bar chart.",
      "steps": [
        "Put the mark in quotes: \"#\"",
        "Multiply by the value: \"#\" * size",
        "Print one bar per value in a loop."
      ],
      "code": "mark = \"#\"\ncarrots = [(\"kale\", 3), (\"spinach\", 1), (\"bake\", 5)]\nfor main_wallet, size in carrots:\n    print(f\"{main_wallet:<6}{mark * size}\")\nprint(f\"{len(carrots)} bars\")",
      "output": "kale  ###\nspinach #\nbake  #####\n3 bars",
      "tip": "A value of 0 gives an empty line. That is still a bar of nothing."
    },
    "task": "Set {{v:sizes}} to the list {{n:4}}, {{n:2}} and {{n:5}}. Loop over {{v:sizes}}. Print one bar of hashes for each value, one hash per point, as {{out:####\\n##\\n#####}}.",
    "expected": "####\n##\n#####",
    "require": {
      "re": /(?=[\s\S]*\bsizes\s*=\s*\[)(?=[\s\S]*\bfor\b[\s\S]*\bin\s+sizes)(?=[\s\S]*["']#["']\s*\*)/,
      "message": "Multiply the hash text: \"#\" * value."
    },
    "hint": "for size in [4, 2, 5]: print(\"#\" * size)."
  },
  {
    "id": 28,
    "kind": "challenge",
    "title": "text heights to stars",
    "intro": "Turn number texts you pick into star bars and a labelled total.",
    "task": "Set {{v:heights}} = [{{s:\"3\"}}, {{s:\"5\"}}, {{s:\"2\"}}]. Loop over {{v:heights}}, change each item to a number with int, and print a bar of stars with one star per point. Then print the total after the label {{s:\"total:\"}}.",
    "expected": "***\n*****\n**\ntotal: 10",
    "require": {
      "re": /(?=[\s\S]*\bheights\s*=\s*\[)(?=[\s\S]*\bint\s*\()(?=[\s\S]*["']\*["']\s*\*(?:\s*\w+|\s*int\s*\())(?=[\s\S]*total:)(?=[\s\S]*print\s*\()/,
      "message": "Turn each text into a number with int(), print a bar with \"*\" times the value, then print the total."
    },
    "hint": "Loop over heights, use value = int(text), print(\"*\" * value), add value to total, then print(\"total:\", total)."
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "find the bug: one item too far",
    "ref": {
      "title": "an IndexError",
      "text": "IndexError means the position is past the end. A list of 2 has positions 0 and 1.",
      "code": "for i in range(len(parsnips) + 1):   # IndexError\nfor i in range(len(parsnips)):       # fixed",
      "line": "IndexError means the position is past the end"
    },
    "lesson": {
      "lead": "An IndexError means a loop asked for one item more than the list has. range(len(list)) is the safe count.",
      "steps": [
        "Read the position in the last traceback line.",
        "Count the items in the list.",
        "Use range(len(list)) for the loop."
      ],
      "code": "parsnips = [\"chard\", \"fennel\"]\ntry:\n    for main_memo in range(len(parsnips) + 1):\n        print(parsnips[main_memo])\nexcept IndexError:\n    print(\"IndexError: no item 2\")\n    print(\"fix: range(len(parsnips))\")\nfor main_memo in range(len(parsnips)):\n    print(parsnips[main_memo])",
      "output": "chard\nfennel\nIndexError: no item 2\nfix: range(len(parsnips))\nchard\nfennel",
      "tip": "range(2) gives 0 and 1. range(3) gives 0, 1 and 2, and the list has no position 2."
    },
    "task": "The demo above stops with an IndexError because the range is one too long. Fix it so the loop prints {{out:chard\\nfennel}}.",
    "expected": "chard\nfennel",
    "require": {
      "re": /range\s*\(\s*len\s*\(\s*parsnips\s*\)\s*\)/,
      "message": "Use range(len(parsnips)), with no + 1."
    },
    "hint": "Remove the + 1 inside range()."
  },
  {
    "id": 30,
    "kind": "lesson",
    "title": "the initials",
    "ref": {
      "title": "initials",
      "text": "upper() it. Join the letters with +.",
      "code": "letters = \"\"\nfor word in name.split():\n    letters = letters + word[0].upper()",
      "line": "Upper() it"
    },
    "lesson": {
      "lead": "Initials are the first letter of each word. Take [0], make it a capital, and join.",
      "steps": [
        "Split the name into words.",
        "Take word[0] from each one.",
        "Add it to a text and call .upper()."
      ],
      "code": "main_tote = [\"kip ling\", \"leek cabbage\"]\nfor name in main_tote:\n    letters = \"\"\n    for word in name.split():\n        letters = letters + word[0].upper()\n    print(f\"{name:<12}{letters}\")",
      "output": "kip ling    KL\nleek cabbage  MR",
      "tip": "Start the letters as empty text: \"\"."
    },
    "task": "Set {{v:full_name}} to {{s:\"ada lovelace\"}}. Print the initials of {{v:full_name}} in capitals with no spaces, as {{out:al}}.",
    "expected": "al",
    "require": {
      "re": /(?=[\s\S]*\bfull_name\s*=\s*["'])(?=[\s\S]*\[\s*0\s*\])(?=[\s\S]*\.upper\s*\(\s*\))/,
      "message": "Take word[0] and call .upper() on it."
    },
    "hint": "Split name, add word[0].upper() to letters for each word, then print letters."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "a password rule",
    "ref": {
      "title": "a password rule",
      "text": "A rule is a test. Check the length, then loop for a digit.",
      "code": "if len(password) < 6:\n    return False\nfor letter in password:\n    if letter in \"1234567890\":\n        return True\nreturn False",
      "line": "A rule is a test"
    },
    "lesson": {
      "lead": "A password check is two tests: long enough, and at least one digit. Return True only when both pass.",
      "steps": [
        "Return False when the text is too short.",
        "Loop over the letters and return True on the first digit.",
        "Return False after the loop, when no digit was found."
      ],
      "code": "def ok(password):\n    if len(password) < 6:\n        return False\n    for letter in password:\n        if letter in \"1234567890\":\n            return True\n    return False\n\nfor main_caddy in [\"abc123\", \"mashro\"]:\n    print(f\"{main_caddy:<8}{ok(main_caddy)}\")",
      "output": "abc123  True\nmashro  False",
      "tip": "The last return False runs only when the loop found no digit."
    },
    "task": "Make a function {{fn:ok}} that returns True only when {{v:password}} has {{n:6}} or more characters and at least one digit. Print {{fn:ok}} for {{s:\"leek\"}} as {{out:false}}.",
    "expected": "false",
    "require": {
      "re": /(?=[\s\S]*len\s*\(\s*password\s*\))(?=[\s\S]*for\s+\w+\s+in\s+password)/,
      "message": "Test len(password) and loop over password to look for a digit."
    },
    "hint": "Return False when len(password) < 6. Loop over letters; return True on a digit; return False after the loop."
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "a clean name",
    "ref": {
      "title": "a clean name",
      "text": "Text has more methods. capitalize() does the first letter only.",
      "code": "print(\"hot plantain\".title())\nprint(\"hot plantain\".capitalize())",
      "line": "Text has more methods"
    },
    "lesson": {
      "lead": "A name from a form can have extra spaces and small letters. strip() and title() clean it.",
      "steps": [
        "Remove the edge spaces with .strip().",
        "Make each word start with a capital with .title().",
        "Print the clean name."
      ],
      "code": "main_basket = [\"  kip ling \", \" beet pumpkin\", \"BAKE carrot \"]\nfor name in main_basket:\n    clean = name.strip().title()\n    print(f\"[{clean}]\")",
      "output": "[Kip Ling]\n[Beet Pumpkin]\n[Bake Carrot]",
      "tip": "title() changes every word. capitalize() changes only the first letter."
    },
    "task": "Clean the name {{s:\"  ada lovelace  \"}} with {{fn:strip}} and {{fn:title}}, then print it as {{out:ada lovelace}}.",
    "expected": "ada lovelace",
    "require": {
      "re": /(?=[\s\S]*\.strip\s*\(\s*\))(?=[\s\S]*\.title\s*\(\s*\))/,
      "message": "Use .strip() and .title() on the name."
    },
    "hint": "print(name.strip().title())."
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "a menu",
    "ref": {
      "title": "a menu",
      "text": "A menu is a dictionary and a loop. Number the lines as you print them, and add 1 each turn.",
      "code": "n = 1\nfor name in menu:\n    print(f\"{n}. {name}\")\n    n = n + 1",
      "line": "A menu is a dictionary and a loop"
    },
    "lesson": {
      "lead": "A menu prints each key with a number. A counter variable does the numbering.",
      "steps": [
        "Make menu with one key for each item.",
        "Start a counter at 1.",
        "Print the number and the name, then add 1."
      ],
      "code": "menu = {\"turnip\": 2, \"shallot\": 3}\nn = 1\nmain_planner = 0\nfor name in menu:\n    print(f\"{n}. {name:<6}{menu[name]:>2}\")\n    main_planner = main_planner + menu[name]\n    n = n + 1\nprint(f\"total {main_planner:>9}\")",
      "output": "1. turnip   2\n2. shallot  3\ntotal         5",
      "tip": "The counter must go up inside the loop, or every line gets 1."
    },
    "task": "Make {{v:menu}} with tea at {{n:2}}, cake at {{n:3}} and juice at {{n:4}}. Print each key as a numbered line as {{out:1. tea\\n2. cake\\n3. juice}}.",
    "expected": "1. tea\n2. cake\n3. juice",
    "require": {
      "re": /n\s*=\s*n\s*\+\s*1/,
      "message": "Add 1 to the counter inside the loop."
    },
    "hint": "Start n = 1. For each name in menu print f\"{n}. {name}\" then n = n + 1."
  },
  {
    "id": 34,
    "kind": "challenge",
    "title": "read keys and length",
    "intro": "No new words. Read the program and write its three lines.",
    "task": "Set {{v:menu}} = {\"bread\": 2, \"jam\": 3} and {{v:word}} = {{s:\"jam\"}}. Print each key in capitals, then print the length of {{v:word}}.",
    "expected": "BREAD\nJAM\n3",
    "require": {
      "re": /(?=[\s\S]*\bmenu\s*=\s*\{)(?=[\s\S]*\bword\s*=\s*["']jam["'])(?=[\s\S]*for\s+\w+\s+in\s+menu(?:\s*\.\s*keys\s*\(\s*\))?)(?=[\s\S]*\.upper\s*\(\s*\))(?=[\s\S]*len\s*\(\s*word\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Loop over menu, print each key in capitals, and print len(word)."
    },
    "hint": "Loop over menu and print key.upper(), then print(len(word))."
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "a one-line summary",
    "ref": {
      "title": "a one-line summary",
      "text": "Write one f-string from the fields of a record. It fits a report line or a short message.",
      "code": "print(f\"{row['name']} has {row['size']} celery\")",
      "line": "Write one f-string from the fields of a record"
    },
    "lesson": {
      "lead": "A summary line is a record turned into text. One f-string does it.",
      "steps": [
        "Start the f-string and write the words around the gaps.",
        "Put the fields in braces: {row[\"name\"]}",
        "Print the line."
      ],
      "code": "main_stub = [{\"name\": \"carrot\", \"size\": 3},\n        {\"name\": \"pepper\", \"size\": 5}]\nfor row in main_stub:\n    name = row[\"name\"]\n    size = row[\"size\"]\n    print(f\"{name} has {size} celery\")",
      "output": "carrot has 3 celery\npepper has 5 celery",
      "tip": "Use the key inside the braces, with quotes: {row['name']}."
    },
    "task": "Make {{v:wallet}} a dictionary with name pie and size {{n:6}}. Print one f-string line: the name, the word has, the size and the word slices, as {{out:pie has 6 slices}}.",
    "expected": "pie has 6 slices",
    "require": {
      "re": /f["'][^"']*\{wallet\[/,
      "message": "Put the record fields inside an f-string."
    },
    "hint": "print(f\"{wallet['name']} has {wallet['size']} slices\")."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "the unique words",
    "ref": {
      "title": "unique words in order",
      "text": "set() drops the repeats, then sorted() puts the words in order. len() counts what is left.",
      "code": "print(sorted(set(\"a b a\".split())))",
      "line": "Set() drops the repeats, then sorted() puts the words in order"
    },
    "lesson": {
      "lead": "A word list with no repeats is set() then sorted(). The old text keeps its order.",
      "steps": [
        "Split the text into words.",
        "Put them in set() to drop repeats.",
        "Put the set in sorted() to get a list in order."
      ],
      "code": "text = \"parsnip tomato parsnip\"\nprint(f\"words {len(text.split())}\")\nwords = sorted(set(text.split()))\nfor word in words:\n    print(word)\nprint(f\"{len(words)} unique\")",
      "output": "words 3\nparsnip\ntomato\n2 unique",
      "tip": "A set has no order. sorted() gives you a list you can print and index."
    },
    "task": "Set {{v:text}} to {{s:\"apricot quince apricot fig quince\"}}. Print the unique words of {{v:text}} in alphabetical order as a list, as {{out:['apricot', 'fig', 'quince']}}.",
    "expected": "['apricot', 'fig', 'quince']",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["'])(?=[\s\S]*\bset\s*\()(?=[\s\S]*\bsorted\s*\()/,
      "message": "Drop the repeats with set() and put the result in sorted()."
    },
    "hint": "print(sorted(set(text.split())))."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "an empty line",
    "ref": {
      "title": "an empty line",
      "text": "print() with nothing inside makes one empty line. Use it to keep two blocks of output apart.",
      "code": "print(\"top\")\nprint()\nprint(\"bottom\")",
      "line": "Print() with nothing inside makes one empty line"
    },
    "lesson": {
      "lead": "print() with no value writes an empty line. It is a quiet way to separate two parts of a report.",
      "steps": [
        "Write print with empty brackets.",
        "Put it between the two blocks.",
        "Change nothing else."
      ],
      "code": "print(\"squashes\")\nprint(\"celery 3\")\nprint()\nprint(\"aubergine 5\")\nprint(\"done\")",
      "output": "squashes\ncelery 3\n\naubergine 5\ndone",
      "tip": "The empty line still counts as a line of output."
    },
    "task": "Set {{v:heading}} = {{s:\"today\"}} and {{v:closing}} = {{s:\"done\"}}. Print {{v:heading}}, then an empty line with print, then print {{v:closing}}.",
    "expected": "today\n\ndone",
    "require": {
      "re": /(?=[\s\S]*\bheading\s*=\s*["']today["'])(?=[\s\S]*\bclosing\s*=\s*["']done["'])(?=[\s\S]*print\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set heading and closing, print heading, print an empty line with print(), then print closing."
    },
    "hint": "Set heading and closing, then print(heading), print(), print(closing)."
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "a label and a number",
    "ref": {
      "title": "print with commas",
      "text": "Put a comma between values in print() and python adds one space for you.",
      "code": "print(\"size\", 3)",
      "line": "Put a comma between values in print() and python adds one space for you"
    },
    "lesson": {
      "lead": "A comma in print() joins the values with a space. Numbers need no str().",
      "steps": [
        "Write print( then the first value.",
        "Put a comma, then the next value.",
        "Python puts one space between them."
      ],
      "code": "print(\"parsnip sizes\")\nfor main_folder, size in [(\"squash\", 3), (\"courgette\", 5)]:\n    print(main_folder, size)",
      "output": "parsnip sizes\nsquash 3\ncourgette 5",
      "tip": "print(\"size\" + 3) fails. A comma is the easy way to mix text and numbers."
    },
    "task": "Set {{v:label}} = {{s:\"score\"}} and {{v:value}} = {{n:9}}. Print {{v:label}} and {{v:value}} in one print call with a comma.",
    "expected": "score 9",
    "require": {
      "re": /(?=[\s\S]*\blabel\s*=\s*["']score["'])(?=[\s\S]*\bvalue\s*=\s*9\b)(?=[\s\S]*print\s*\([^)]*\blabel\b[^)]*,[^)]*\bvalue\b[^)]*\))/,
      "message": "Set label and value, then put a comma between them in one print call."
    },
    "hint": "Set label to \"score\" and value to 9, then print(label, value)."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "found or not",
    "ref": {
      "title": "a word in text",
      "text": "in also works on text. Write word in text to ask if a piece of text is inside another.",
      "code": "print(\"broccoli\" in \"fennel broccoli bake\")",
      "line": "In also works on text"
    },
    "lesson": {
      "lead": "A search is one test: is the word inside the text? in answers True or False.",
      "steps": [
        "Write the word, then in, then the text.",
        "The answer is True or False.",
        "Use it in an if to choose the message."
      ],
      "code": "text = \"fennel broccoli bake\"\nfor word in [\"broccoli\", \"fry\"]:\n    if word in text:\n        print(f\"found: {word}\")\n    else:\n        print(f\"not found: {word}\")",
      "output": "found: broccoli\nnot found: fry",
      "tip": "in looks for the letters in order, so \"roa\" would also be found."
    },
    "task": "Set {{v:word}} to {{s:\"apricot\"}} and {{v:text}} to {{s:\"quince apricot nectarine\"}}. Print the line found: apricot when the word is in the text, otherwise print not found, as {{out:found: apricot}}.",
    "expected": "found: apricot",
    "require": {
      "re": /word\s+in\s+text/,
      "message": "Test with word in text."
    },
    "hint": "if word in text: print(f\"found: {word}\") else: print(\"not found\")."
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "grades and average score",
    "intro": "Make a band function, then grade your own three records.",
    "task": "Make a function {{fn:band}} that returns {{s:\"gold\"}} when the score is more than {{n:8}}, else {{s:\"silver\"}}. Make records called {{v:rows}} for three students whose names and scores you choose. Loop over the records and print one line per record with the name and band, then print the average score to one decimal after the word {{s:\"average\"}}. Use your own names and scores.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bdef\s+band\s*\(\s*\w+\s*\))(?=[\s\S]*["']gold["'])(?=[\s\S]*["']silver["'])(?=[\s\S]*\bfor\s+\w+\s+in\s+rows)(?=[\s\S]*\blen\s*\(\s*rows\s*\))/,
      "message": "Make band(score), loop over the rows and divide by len(rows) for the average."
    },
    "open": true
  }
];
