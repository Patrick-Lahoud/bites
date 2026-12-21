// Unit 1 lesson items. Kept in its own module so it loads only when needed.

export const BASICS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "say it out loud",
    "ref": {
      "title": "print()",
      "text": "Shows text on the screen. Put the text inside the brackets.",
      "code": "print(\"Hello!\")",
      "line": "Shows text on the screen"
    },
    "lesson": {
      "lead": "A program can show words on the screen. Python uses print() to do it.",
      "steps": [
        "Write print(",
        "Put your words inside quote marks: \"double\" quotes or 'single' quotes.",
        "Close the last bracket with )"
      ],
      "code": "print(\"Hello, sweetcorn!\")",
      "output": "Hello, sweetcorn!",
      "tip": "The quote marks do not show on the screen. They only tell Python where your text starts and stops."
    },
    "task": "Set {{v:line}} to {{s:\"ready, set, turnip!\"}} and print {{v:line}} using {{fn:print}}.",
    "expected": "ready, set, turnip!",
    "hint": "Write print(\"Ready, set, turnip!\") and press Run.",
    "require": {
      "re": /print\s*\(/,
      "message": "Use print() with your text inside the quotes."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "words need quotes",
    "ref": {
      "title": "text (a string)",
      "text": "Words inside quotes are text. Python calls it a string.",
      "code": "print(\"artichoke\")\nprint('crunchy')",
      "line": "Words inside quotes are text"
    },
    "lesson": {
      "lead": "On screen, words are text. In Python, text goes inside quotes.",
      "steps": [
        "Use \"double\" quotes for most text.",
        "You can also use 'single' quotes.",
        "Do not mix them: start and end with the same kind."
      ],
      "code": "print(\"artichoke\")\nprint('crunchy')",
      "output": "artichoke\ncrunchy",
      "tip": "Each print() writes on its own line. Python moves to the next line for you."
    },
    "task": "Set {{v:first_word}} to {{s:\"crunchy\"}} and {{v:second_word}} to {{s:\"artichoke\"}}. Print {{v:first_word}} on the first line with single quotes and {{v:second_word}} on the second line with double quotes.",
    "expected": "crunchy\nartichoke",
    "require": {
      "re": /print\s*\(\s*f?'[^']*'\s*\)[\s\S]*print\s*\(\s*f?"[^"]*"\s*\)/,
      "message": "Print 'crunchy' with single quotes; print \"artichoke\" with double quotes."
    },
    "hint": "Write print('crunchy') and print(\"artichoke\") on two separate lines."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "little notes",
    "ref": {
      "title": "comments (#)",
      "text": "A line that starts with # is a note for humans. Python skips it and runs the rest.",
      "code": "# This is a note\nprint(\"Leek time\")",
      "line": "A line that starts with # is a note for humans"
    },
    "lesson": {
      "lead": "A comment is a note inside your code. It is for humans. Python ignores it.",
      "steps": [
        "Start the line with #",
        "Write anything you like after it.",
        "Python skips the whole line."
      ],
      "code": "# This line is a note\nprint(\"Leek time\")",
      "output": "Leek time",
      "tip": "Use comments to remind yourself what a line does. They are free of charge."
    },
    "task": "Set {{v:line}} to {{s:\"one small step.\"}}, print {{v:line}}, and add a comment on its own line that describes what the print does.",
    "expected": "one small step.",
    "require": {
      "re": /^\s*#\s*\S+/,
      "message": "Add a comment line that starts with # and some words."
    },
    "hint": "Write print(\"One small step.\"), then add a line that starts with # above or below it."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "named boxes",
    "ref": {
      "title": "variables",
      "text": "A name that holds a value. Write name = value.",
      "code": "leek = \"creamy\"\nprint(leek)",
      "line": "A name that holds a value"
    },
    "lesson": {
      "lead": "A variable is a box with a name. You put a value in the box, then use the name later.",
      "steps": [
        "Write a name, then =, then the value: leek = \"creamy\"",
        "The quotes stay around the text, not around the name.",
        "To use the value, write the name without quotes: print(leek)"
      ],
      "code": "cassava = \"amber\"\nprint(cassava)",
      "output": "amber",
      "tip": "print(\"cassava\") shows the word cassava. print(cassava) shows what is inside the variable."
    },
    "task": "Set {{v:leek}} = {{s:\"creamy\"}}. Print {{v:leek}} with {{fn:print}}.",
    "expected": "creamy",
    "require": {
      "re": /(?=[\s\S]*\bleek\s*=\s*["']creamy["'])(?=[\s\S]*print\s*\(\s*leek\s*\))/,
      "message": "Store creamy in leek with quotes, then print the name without quotes."
    },
    "hint": "Set leek to \"creamy\", then print(leek)."
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "lantern changes colour",
    "intro": "No new words. One variable changes value and prints twice.",
    "task": "Set {{v:first}} = {{s:\"amber\"}} and {{v:second}} = {{s:\"green\"}}. Set {{v:lantern}} = {{v:first}} and print {{v:lantern}}. Then set {{v:lantern}} = {{v:second}} and print {{v:lantern}} again. Above each print, add a comment line that starts with # and says what the line does.",
    "expected": "amber\ngreen",
    "require": {
      "re": /(?=[\s\S]*\bfirst\s*=\s*["'][^"']+["'])(?=[\s\S]*\bsecond\s*=\s*["'][^"']+["'])(?=(?:[\s\S]*\blantern\s*=[^=]){2})(?=(?:[\s\S]*print\s*\(\s*lantern\s*\)){2})(?=[\s\S]*#\s*\S+)/,
      "message": "Set first and second to words, change lantern from first to second, add # comments and print both."
    },
    "hint": "Set first and second to words, change lantern from first to second, add # comments and print both."
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "counting turnips",
    "ref": {
      "title": "numbers and maths",
      "text": "Numbers need no quotes. Use + to add, - to subtract, * to multiply and / to divide.",
      "code": "price = 4\nprint(price * 3)",
      "line": "Numbers need no quotes"
    },
    "lesson": {
      "lead": "Python can do maths. Numbers do not need quotes.",
      "steps": [
        "A number looks like 7 or 12. No quotes.",
        "+ adds, - subtracts, * multiplies, / divides.",
        "Python can mix numbers and variables: 6 * bags"
      ],
      "code": "price = 4\nprint(price * 3)",
      "output": "12",
      "tip": "The star * means \"multiply\". It is not the letter x."
    },
    "task": "Make a variable called {{v:crates}} with the value {{n:5}}. Print the total when each crate holds {{n:8}} jars: {{out:40}}.",
    "expected": "40",
    "require": {
      "re": /\bcrates\s*=\s*5\b/,
      "message": "Set crates = 5, then print crates * 8."
    },
    "hint": "Write crates = 5, then print(crates * 8)."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "glue words together",
    "ref": {
      "title": "joining text (+)",
      "text": "The + sign joins two pieces of text into one. It adds no spaces, so add them yourself.",
      "code": "print(\"hot\" + \" \" + \"plantain\")",
      "line": "The + sign joins two pieces of text into one"
    },
    "lesson": {
      "lead": "The + sign can glue text together. This is called joining.",
      "steps": [
        "Put + between two pieces of text: \"hot\" + \"plantain\"",
        "Python joins them exactly, with no space in between.",
        "Add a space yourself inside quotes: \" \""
      ],
      "code": "print(\"hot\" + \" \" + \"plantain\")",
      "output": "hot plantain",
      "tip": "The space is text too. Put it inside its own quotes: \" \"."
    },
    "task": "Set {{v:left}} = {{s:\"beet\"}} and {{v:right}} = {{s:\"fennel\"}}. Print {{v:left}} and {{v:right}} joined with + and a space string {{s:\" \"}}.",
    "expected": "beet fennel",
    "require": {
      "re": /(?=[\s\S]*\bleft\s*=\s*["']beet["'])(?=[\s\S]*\bright\s*=\s*["']fennel["'])(?=[\s\S]*print\s*\([^)]*\bleft\b[^)]*\+[^)]*\bright\b[^)]*\))/,
      "message": "Store beet in left and fennel in right, join them with + and add a space string between them."
    },
    "hint": "Set left to \"beet\" and right to \"fennel\", then print(left + \" \" + right)."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "text with a hole",
    "ref": {
      "title": "f-strings",
      "text": "Put f before the quote, then put a variable inside curly brackets {}.",
      "code": "name = \"Kip\"\nprint(f\"Hi, {name}!\")",
      "line": "Put f before the quote, then put a variable inside curly brackets {}"
    },
    "lesson": {
      "lead": "An f-string is text with a hole in it. You can drop a variable into the hole.",
      "steps": [
        "Write f just before the first quote.",
        "Put the variable name inside curly brackets: {beet}",
        "Python swaps in the value when it runs."
      ],
      "code": "name = \"Kip\"\nprint(f\"Hi, {name}!\")",
      "output": "Hi, Kip!",
      "tip": "Without the f, Python shows the brackets and the name as plain text."
    },
    "task": "Make a variable called {{v:dish}} with the text {{s:\"cabbage\"}}. Use an f-string to print {{out:cabbage is on the plate}}.",
    "expected": "cabbage is on the plate",
    "require": {
      "re": /\bf\s*["']/,
      "message": "Start the text with f and quotes, like f\"...\"."
    },
    "hint": "Write dish = \"cabbage\", then print(f\"{dish} is on the plate\")."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "only sometimes",
    "ref": {
      "title": "if",
      "text": "Runs the indented code below it only when the test is true. == means 'is the same as'.",
      "code": "temp = 5\nif temp > 0:\n    print(\"Warm\")",
      "line": "Runs the indented code below it only when the test is true"
    },
    "lesson": {
      "lead": "An if statement lets Python choose. It runs some code only when a test is true.",
      "steps": [
        "Write the test, then a colon: if temp > 10:",
        "Press Enter. Python adds 4 spaces of indent.",
        "Write the code that should run under the if. Keep the 4 spaces."
      ],
      "code": "temp = 5\nif temp > 0:\n    print(\"Warm\")\nprint(\"Done\")",
      "output": "Warm\nDone",
      "tip": "The indent is part of the grammar. The indented line belongs to the if. The line at the left edge always runs."
    },
    "task": "Set {{v:turnip}} to {{n:14}}. If {{v:turnip}} is more than {{n:10}}, print {{out:hot pumpkin}}.",
    "expected": "hot pumpkin",
    "require": {
      "re": /if\s+.*[<>]/,
      "message": "Write if turnip > 10: and indent the print line by four spaces."
    },
    "hint": "Write turnip = 14, then if turnip > 10: print(\"Hot pumpkin\") indented by four spaces."
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "the other path",
    "ref": {
      "title": "else",
      "text": "Runs the indented code below it when the if test is false. Write else: under the if, at the same indent.",
      "code": "if temp > 10:\n    print(\"Hot\")\nelse:\n    print(\"Not hot\")",
      "line": "Runs the indented code below it when the if test is false"
    },
    "lesson": {
      "lead": "else is the other path. It runs when the if test is false.",
      "steps": [
        "Finish the if block first.",
        "Write else: at the same indent as if.",
        "Indent the else code by 4 spaces."
      ],
      "code": "millet = 2\nif millet > 10:\n    print(\"Hot\")\nelse:\n    print(\"Not hot\")",
      "output": "Not hot",
      "tip": "Only one path runs: the if code or the else code, never both."
    },
    "task": "Set {{v:leeks}} to {{n:3}}. If {{v:leeks}} is more than {{n:5}}, print {{s:\"Too many\"}}. Otherwise print {{out:just right}}.",
    "expected": "just right",
    "require": {
      "re": /else\s*:/,
      "message": "Add an else: block under the if, lined up with it."
    },
    "hint": "Write leeks = 3, then if leeks > 5: print(\"Too many\") indented, an else: lined up with if, and print(\"Just right\") indented under else."
  },
  {
    "id": 11,
    "kind": "challenge",
    "title": "jars for the shelf",
    "intro": "No new words. Multiply two numbers you pick and test the result.",
    "task": "Pick your own two whole numbers for {{v:baskets}} and {{v:trays}}. Multiply them into {{v:jars}}. If {{v:jars}} is more than {{n:50}}, print an f-string that shows {{v:jars}} and the words {{s:\"jars is plenty\"}}; otherwise print {{s:\"too few jars\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bbaskets\s*=\s*\d+)(?=[\s\S]*\btrays\s*=\s*\d+)(?=[\s\S]*\bjars\s*=[^\n]*\*)(?=[\s\S]*\bif\b[^\n]*[<>])(?=[\s\S]*f\s*["'])/,
      "message": "Set baskets and trays, multiply them into jars, test with a comparison and print with an f-string."
    },
    "open": true
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "a row of things",
    "ref": {
      "title": "lists",
      "text": "An ordered row of values inside square brackets [ ]. Count from 0.",
      "code": "veg = [\"butternut\", \"carrot\"]\nprint(veg[0])",
      "line": "An ordered row of values inside square brackets [ ]"
    },
    "lesson": {
      "lead": "A list keeps many values in one name, in order.",
      "steps": [
        "Put the values inside square brackets, separated by commas.",
        "The first item is at position 0, not 1.",
        "Get one item with the name and square brackets: veg[0]"
      ],
      "code": "veg = [\"butternut\", \"carrot\"]\nprint(veg[0])",
      "output": "butternut",
      "tip": "A list of three items has positions 0, 1 and 2. The last position is always one less than the count."
    },
    "task": "Make a list called {{v:toppings}} with {{s:\"cheese\"}}, {{s:\"turnip\"}} and {{s:\"mint\"}}. Print the first item with index {{n:0}} to show {{out:cheese}}.",
    "expected": "cheese",
    "require": {
      "re": /toppings\s*=\s*\[/,
      "message": "Make toppings a list with square brackets."
    },
    "hint": "Write toppings = [\"cheese\", \"turnip\", \"mint\"], then print(toppings[0])."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "do it again",
    "ref": {
      "title": "for and range()",
      "text": "Repeats the indented code once for each number. range(3) gives 0, 1, 2.",
      "code": "for n in range(1, 4):\n    print(n)",
      "line": "Repeats the indented code once for each number"
    },
    "lesson": {
      "lead": "A for loop repeats code for you. No copying and pasting.",
      "steps": [
        "Write for, a name for one turn, in and range(...):",
        "range(1, 4) gives 1, 2, 3. The last number is not included.",
        "Indent the code that should repeat by 4 spaces."
      ],
      "code": "for n in range(1, 4):\n    print(n)",
      "output": "1\n2\n3",
      "tip": "The name n holds the current number on each turn. You can use it inside the loop."
    },
    "task": "Set {{v:start}} = {{n:2}} and {{v:stop}} = {{n:6}}. Use a for loop with range to print each number from {{v:start}} up to but not including {{v:stop}}.",
    "expected": "2\n3\n4\n5",
    "require": {
      "re": /(?=[\s\S]*\bstart\s*=\s*2\b)(?=[\s\S]*\bstop\s*=\s*6\b)(?=[\s\S]*for\s+(\w+)\s+in\s+range\s*\(\s*start\s*,\s*stop(?:\s*,\s*1)?\s*\)\s*:\s*\n\s+print\s*\(\s*\1\b[^)]*\))/,
      "message": "Set start and stop, then use range(start, stop) in a for loop and print each number."
    },
    "hint": "Set start to 2 and stop to 6, then loop over range(start, stop) and print the loop name."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "keep going",
    "ref": {
      "title": "while",
      "text": "Repeats the indented code while a test stays true. Change a variable inside the loop so it can stop.",
      "code": "count = 1\nwhile count < 4:\n    print(\"carrot\")\n    count = count + 1",
      "line": "Repeats the indented code while a test stays true"
    },
    "lesson": {
      "lead": "A while loop repeats code while a test is true. It checks the test before each turn.",
      "steps": [
        "Write while, the test, then a colon: while count < 4:",
        "Indent the code that repeats.",
        "Change the variable inside the loop so the test can become false."
      ],
      "code": "count = 1\nwhile count < 4:\n    print(\"carrot\")\n    count = count + 1",
      "output": "carrot\ncarrot\ncarrot",
      "tip": "If the variable never changes, the test never becomes false, and the loop never stops."
    },
    "task": "Set {{v:turns}} = {{n:4}}. Print {{s:\"tick\"}} with a while loop that runs {{v:turns}} times.",
    "expected": "tick\ntick\ntick\ntick",
    "require": {
      "re": /(?=[\s\S]*\bturns\s*=\s*4\b)(?=[\s\S]*while\s+\w+\s*(?:<|<=|!=)\s*turns\s*:)(?=[\s\S]*print\s*\(\s*["']tick["']\s*\))(?=[\s\S]*(?:\w+\s*\+=\s*1|\w+\s*=\s*\w+\s*\+\s*1))/,
      "message": "Use a while loop that tests the counter against turns, print tick and change the counter inside the loop."
    },
    "hint": "Set turns to 4, start a counter, loop while the counter is below turns, print(\"tick\") and add 1 to the counter each turn."
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "ask for words",
    "ref": {
      "title": "input()",
      "text": "Asks the person to type something. The answer comes back as text.",
      "code": "name = input(\"Name? \")\nprint(name)",
      "line": "Asks the person to type something"
    },
    "lesson": {
      "lead": "input() asks the person at the keyboard for text and saves the answer as text. This app cannot type into a running program, so the demo uses a fixed answer.",
      "steps": [
        "input() asks a question and saves the typed answer as text.",
        "Here the answer is fixed: put \"Kip\" in a variable called name.",
        "Print the saved text with \"Hi, \" in front."
      ],
      "code": "name = \"Kip\"\nprint(\"Hi, \" + name)",
      "output": "Hi, Kip",
      "tip": "In this app the answer is always Kip, so you can see how saving text in a variable works."
    },
    "task": "Store the text {{s:\"Kip\"}} in a variable called {{v:leek}}, then print {{out:hi, kip}} by joining {{s:\"Hi, \"}} with {{v:leek}}.",
    "expected": "hi, kip",
    "require": {
      "re": /(?=[\s\S]*\bleek\s*=\s*["'][^"']+["'])(?=[\s\S]*print\s*\()/,
      "message": "Save the text in leek, then print it with print()."
    },
    "hint": "Write leek = \"Kip\", then print(\"Hi, \" + leek)."
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "text into a number",
    "ref": {
      "title": "int()",
      "text": "Turns text that looks like a number into a real number, so maths works.",
      "code": "age = int(\"7\")\nprint(age + 1)",
      "line": "Turns text that looks like a number into a real number, so maths works"
    },
    "lesson": {
      "lead": "Text and numbers are different. int() turns number text into a number you can add to.",
      "steps": [
        "Put the text inside int(): int(\"7\")",
        "The result is the number 7, with no quotes.",
        "Now maths works: age + 1"
      ],
      "code": "age = int(\"7\")\nprint(age + 1)",
      "output": "8",
      "tip": "\"7\" + 1 fails. int(\"7\") + 1 works."
    },
    "task": "Turn the text {{s:\"12\"}} into a number with {{fn:int}}, save it in {{v:beets}}, add {{n:3}}, and print {{out:15}}.",
    "expected": "15",
    "require": {
      "re": /int\s*\(/,
      "message": "Use int() to turn the text into a number."
    },
    "hint": "Write beets = int(\"12\"), then print(beets + 3)."
  },
  {
    "id": 17,
    "kind": "challenge",
    "title": "your crates, one loop",
    "intro": "No new words. Loop over texts you pick and change each number.",
    "task": "Make a list called {{v:crates}} with three texts of your choice. Each text must be a whole number. Loop over {{v:crates}}, turn each text into a number with {{fn:int}}, subtract {{n:3}} from it, and print each answer after the label {{s:\"left:\"}}. Pick your own three numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bcrates\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+crates\s*:)(?=[\s\S]*int\s*\()/,
      "message": "Make crates a list of number texts, loop over it, and use int() on each text."
    },
    "open": true
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "true or false",
    "ref": {
      "title": "booleans",
      "text": "A value that is only True or False. Write a capital T or F, and no quotes.",
      "code": "ready = True\nprint(ready)",
      "line": "A value that is only True or False"
    },
    "lesson": {
      "lead": "A boolean is a value with only two choices: True or False.",
      "steps": [
        "Write True or False with a capital first letter.",
        "Save it in a variable like any other value.",
        "Python prints it as True or False."
      ],
      "code": "ready = True\nprint(ready)",
      "output": "True",
      "tip": "True and False are not text. Do not put quotes around them."
    },
    "task": "Make a variable called {{v:hungry}} with the value False. Print it to show {{out:false}}.",
    "expected": "false",
    "require": {
      "re": /\bhungry\s*=\s*False\b/,
      "message": "Write hungry = False with a capital F and no quotes."
    },
    "hint": "Write hungry = False with a capital F and no quotes, then print(hungry)."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "ask a question",
    "ref": {
      "title": "comparisons",
      "text": "A comparison asks a question. Python answers with True or False.",
      "code": "print(3 == 3)\nprint(3 > 5)",
      "line": "A comparison asks a question"
    },
    "lesson": {
      "lead": "A comparison asks a question. Python answers with True or False.",
      "steps": [
        "Use == to ask if two things are the same.",
        "Use != to ask if they are different.",
        "Use > and < for more than and less than."
      ],
      "code": "print(3 == 3)\nprint(3 > 5)",
      "output": "True\nFalse",
      "tip": "One = puts a value in a variable. Two == asks a question."
    },
    "task": "Set {{v:left}} = {{n:10}} and {{v:right}} = {{n:4}}. Print the answer to whether {{v:left}} is more than {{v:right}} with {{fn:print}}.",
    "expected": "true",
    "require": {
      "re": /(?=[\s\S]*\bleft\s*=\s*10\b)(?=[\s\S]*\bright\s*=\s*4\b)(?=[\s\S]*print\s*\([^)]*\bleft\s*>\s*right\b[^)]*\))/,
      "message": "Set left and right, then write the comparison left > right inside print()."
    },
    "hint": "Set left to 10 and right to 4, then print(left > right)."
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "more than two paths",
    "ref": {
      "title": "elif",
      "text": "A test between if and else. Write elif test: under the if.",
      "code": "radish = 8\nif radish > 10:\n    print(\"Hot\")\nelif radish > 5:\n    print(\"Warm\")\nelse:\n    print(\"Cold\")",
      "line": "A test between if and else"
    },
    "lesson": {
      "lead": "elif adds another test between if and else. Python runs the first test that is true.",
      "steps": [
        "Write elif and a test, then a colon.",
        "Line it up with if.",
        "Indent its code by 4 spaces."
      ],
      "code": "parsnip = 8\nif parsnip > 10:\n    print(\"Hot\")\nelif parsnip > 5:\n    print(\"Warm\")\nelse:\n    print(\"Cold\")",
      "output": "Warm",
      "tip": "Only one path runs. The first true test wins."
    },
    "task": "Set {{v:score}} to {{n:7}}. If {{v:score}} is more than {{n:9}}, print {{s:\"Big\"}}. Otherwise, if {{v:score}} is more than {{n:4}}, print {{out:medium}}; otherwise print {{s:\"Small\"}}.",
    "expected": "medium",
    "require": {
      "re": /elif\s+/,
      "message": "Add an elif with its own test between if and else."
    },
    "hint": "Write score = 7, then if score > 9: print(\"Big\"), elif score > 4: print(\"Medium\"), else: print(\"Small\"), with each print indented."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "how many",
    "ref": {
      "title": "len()",
      "text": "Counts the items in a list or the letters in text. Put the value inside the brackets.",
      "code": "veg = [\"kohlrabi\", \"carrot\"]\nprint(len(veg))",
      "line": "Counts the items in a list or the letters in text"
    },
    "lesson": {
      "lead": "len() counts. It gives the number of items in a list, or the number of letters in text.",
      "steps": [
        "Put a list or text inside len().",
        "The answer is a number.",
        "Save it or print it like any other value."
      ],
      "code": "veg = [\"kohlrabi\", \"carrot\"]\nprint(len(veg))",
      "output": "2",
      "tip": "Spaces count as letters too."
    },
    "task": "Make a list called {{v:carrots}} with {{s:\"parsnip\"}}, {{s:\"pumpkin\"}} and {{s:\"baked\"}}. Print how many items it has with {{fn:len}} to show {{out:3}}.",
    "expected": "3",
    "require": {
      "re": /(?=[\s\S]*\bcarrots\s*=\s*\[)(?=[\s\S]*len\s*\(\s*carrots\s*\))/,
      "message": "Use len() to count the items in carrots."
    },
    "hint": "Write carrots = [\"parsnip\", \"pumpkin\", \"baked\"], then print(len(carrots))."
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "change the case",
    "ref": {
      "title": "text methods",
      "text": "Text has built-in actions. upper() makes capitals.",
      "code": "print(\"Swede\".lower())",
      "line": "Text has built-in actions"
    },
    "lesson": {
      "lead": "Text can change itself with methods. A method is an action after a dot.",
      "steps": [
        "Write the text, then a dot.",
        "Write the method name and brackets: .lower()",
        "The result is new text. The old text stays the same."
      ],
      "code": "print(\"Swede\".lower())\nprint(\"swede\".upper())",
      "output": "swede\nSwede",
      "tip": "The brackets are always there, even when they are empty."
    },
    "task": "Set {{v:word}} = {{s:\"Shallot\"}}. Print {{v:word}} in small letters with {{fn:lower}}.",
    "expected": "shallot",
    "require": {
      "re": /(?=[\s\S]*\bword\s*=\s*["']Shallot["'])(?=[\s\S]*\.lower\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store Shallot in word, use .lower() on word, and print the result."
    },
    "hint": "Set word to \"Shallot\", then print(word.lower())."
  },
  {
    "id": 23,
    "kind": "challenge",
    "title": "butter in small letters",
    "intro": "No new words. A length test chooses which branch prints.",
    "task": "Choose your own word and store it in {{v:label}}. If the length of {{v:label}} with {{fn:len}} is more than {{n:8}}, print {{s:\"long word\"}}. Otherwise, if the length is more than {{n:5}}, print {{v:label}} in small letters with {{fn:lower}}. Otherwise print {{s:\"short word\"}}. Use your own word.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\blabel\s*=\s*["'][^"']+["'])(?=[\s\S]*len\s*\([^)]*label)(?=[\s\S]*\.lower\s*\(\s*\))(?=[\s\S]*\belif\b)(?=[\s\S]*print\s*\()/,
      "message": "Set label to a word, test len(label) with if and elif, and use .lower() in the middle branch."
    },
    "open": true
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "add to the end",
    "ref": {
      "title": "list .append()",
      "text": "Adds one item to the end of a list. Write the list name, a dot, then append(item).",
      "code": "veg = [\"yam\"]\nveg.append(\"carrot\")\nprint(veg)",
      "line": "Adds one item to the end of a list"
    },
    "lesson": {
      "lead": "append() adds one item to the end of a list. The list grows.",
      "steps": [
        "Write the list name, then .append(",
        "Put the new item inside the brackets.",
        "The list changes in place. No = needed."
      ],
      "code": "veg = [\"yam\"]\nveg.append(\"carrot\")\nprint(veg)",
      "output": "['yam', 'carrot']",
      "tip": "append() changes the list. It does not make a new one."
    },
    "task": "Make a list called {{v:parsnips}} with {{s:\"celery\"}}. Add {{s:\"pepper\"}} with {{fn:append}}, then print the list to show {{out:['celery', 'pepper']}}.",
    "expected": "['celery', 'pepper']",
    "require": {
      "re": /(?=[\s\S]*\bparsnips\s*=\s*\[)(?=[\s\S]*\bparsnips\.append\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Use .append() to add the second word."
    },
    "hint": "Write parsnips = [\"celery\"], then parsnips.append(\"pepper\"), then print(parsnips)."
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "named values",
    "ref": {
      "title": "dictionaries",
      "text": "A set of pairs inside curly brackets. Each name (key) points to a value.",
      "code": "carrot = {\"size\": \"big\", \"cooked\": False}\nprint(carrot[\"size\"])",
      "line": "A set of pairs inside curly brackets"
    },
    "lesson": {
      "lead": "A dictionary keeps values under names. Each name is a key, and each key has one value.",
      "steps": [
        "Write pairs inside curly brackets: {\"size\": \"big\"}",
        "The key goes before the colon, the value after.",
        "Get a value with the key: carrot[\"size\"]"
      ],
      "code": "carrot = {\"size\": \"big\", \"cooked\": False}\nprint(carrot[\"size\"])",
      "output": "big",
      "tip": "Keys are usually text. Values can be any kind."
    },
    "task": "Make a dictionary called {{v:carrot}} with the key {{s:\"name\"}} and the value {{s:\"squash\"}}. Print the value for {{s:\"name\"}} to show {{out:squash}}.",
    "expected": "squash",
    "require": {
      "re": /(?=[\s\S]*\bcarrot\s*=\s*\{[^}]*["']name["']\s*)(?=[\s\S]*print\s*\(\s*carrot\s*(?:\[\s*["']name["']\s*\]|\.get\s*\(\s*["']name["']\s*\)))/,
      "message": "Start the dictionary with {\"name\": ...}."
    },
    "hint": "Write carrot = {\"name\": \"squash\"}, then print(carrot[\"name\"])."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "name a job",
    "ref": {
      "title": "def with one argument",
      "text": "def makes a function: a named job you can run later. Put a name in the brackets to pass a value in.",
      "code": "def greet(name):\n    print(\"Hi, \" + name)\n\ngreet(\"Kip\")",
      "line": "Def makes a function: a named job you can run later"
    },
    "lesson": {
      "lead": "A function is a named job. def makes one. You give it a value, and it does the work.",
      "steps": [
        "Write def, the function name, and a name in brackets.",
        "Indent the code that should run.",
        "Call it later with the name and brackets."
      ],
      "code": "def greet(name):\n    print(\"Hi, \" + name)\n\ngreet(\"Kip\")",
      "output": "Hi, Kip",
      "tip": "The code inside the function runs only when you call it."
    },
    "task": "Make a function called {{fn:shout}} that takes {{v:beet}} and prints {{v:beet}} in capitals with {{fn:upper}}. Call it with {{s:\"fennel\"}} to show {{out:fennel}}.",
    "expected": "fennel",
    "require": {
      "re": /def\s+shout\s*\(\s*\w+\s*\)/,
      "message": "Write def shout(beet): with one name in the brackets, then call shout(\"fennel\")."
    },
    "hint": "Write def shout(beet): print(beet.upper()), then call shout(\"fennel\")."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "two values in",
    "ref": {
      "title": "def with two arguments",
      "text": "A function can take more than one value. Separate the names with a comma, and pass the values in the same order.",
      "code": "def add(a, b):\n    print(a + b)\n\nadd(2, 3)",
      "line": "A function can take more than one value"
    },
    "lesson": {
      "lead": "A function can take two values. Put both names in the brackets, separated by a comma.",
      "steps": [
        "Write two names inside the brackets: def add(a, b):",
        "Use both names inside the function.",
        "Call it with two values in the same order."
      ],
      "code": "def add(a, b):\n    print(a + b)\n\nadd(2, 3)",
      "output": "5",
      "tip": "The order matters. The first value goes to the first name."
    },
    "task": "Make a function called {{fn:join}} that takes two values and prints them with a space between. Call it with {{s:\"hot\"}} and {{s:\"taro\"}} to show {{out:hot taro}}.",
    "expected": "hot taro",
    "require": {
      "re": /def\s+join\s*\(\s*\w+\s*,\s*\w+\s*\)/,
      "message": "Write def join(a, b): with two names in the brackets."
    },
    "hint": "Write def join(a, b): print(a + \" \" + b), then call join(\"hot\", \"taro\")."
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "send a value back",
    "ref": {
      "title": "return",
      "text": "return sends a value back to the place that called the function. Save it or print it there.",
      "code": "def double(n):\n    return n * 2\n\nprint(double(4))",
      "line": "Return sends a value back to the place that called the function"
    },
    "lesson": {
      "lead": "return sends a value back out of a function. The caller can save it or print it.",
      "steps": [
        "Write return, then the value.",
        "The function stops at return.",
        "Use the answer where you called the function."
      ],
      "code": "def double(n):\n    return n * 2\n\nprint(double(4))",
      "output": "8",
      "tip": "print shows a value. return hands it back. They are not the same."
    },
    "task": "Make a function called {{fn:add}} that returns the sum of two values. Print the result of calling it with {{n:4}} and {{n:5}} to show {{out:9}}.",
    "expected": "9",
    "require": {
      "re": /return\s+/,
      "message": "Use return inside add to send the sum back."
    },
    "hint": "Write def add(a, b): return a + b, then print(add(4, 5))."
  },
  {
    "id": 29,
    "kind": "challenge",
    "title": "scoop a value by key",
    "intro": "No new words. A two-argument function reads a dictionary key.",
    "task": "Make a function called {{fn:scoop}} that takes a dictionary and a key, and returns the value under that key. Make your own dictionary called {{v:bowl}} with at least two word keys and word values. Call {{fn:scoop}} on {{v:bowl}} with one of your keys and print the result. Pick your own words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+scoop\s*\(\s*\w+\s*,\s*\w+\s*\))(?=[\s\S]*return\s+\w+\s*\[)(?=[\s\S]*scoop\s*\(\s*\w+\s*,)/,
      "message": "Define scoop with two parameters, return the value for the key, and call scoop with your dictionary."
    },
    "open": true
  },
  {
    "id": 30,
    "kind": "lesson",
    "title": "count from the end",
    "ref": {
      "title": "negative indexes",
      "text": "Count from the end with a minus number. -1 is the last item, -2 is the one before it.",
      "code": "veg = [\"sweetcorn\", \"carrot\", \"mint\"]\nprint(veg[-1])",
      "line": "Count from the end with a minus number"
    },
    "lesson": {
      "lead": "A minus number counts from the end of the list. -1 is always the last item.",
      "steps": [
        "Put a minus number in the brackets: veg[-1]",
        "-1 is the last item. -2 is the one before it.",
        "No maths needed. Python counts for you."
      ],
      "code": "veg = [\"sweetcorn\", \"carrot\", \"mint\"]\nprint(veg[-1])\nprint(veg[-2])",
      "output": "mint\ncarrot",
      "tip": "veg[0] is the first item. veg[-1] is the last. They are different items."
    },
    "task": "Make a list called {{v:celery}} with {{s:\"kale\"}}, {{s:\"tomato\"}} and {{s:\"baked\"}}. Print the second-to-last item with a negative index to show {{out:tomato}}.",
    "expected": "tomato",
    "require": {
      "re": /(?=[\s\S]*\bcelery\s*=\s*\[)(?=[\s\S]*print\s*\(\s*celery\s*\[)/,
      "message": "Use a minus number in the brackets, like celery[-2]."
    },
    "hint": "The second-to-last item is celery[-2]. Write print(celery[-2])."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "take a piece",
    "ref": {
      "title": "list slicing",
      "text": "A slice takes a piece of a list. Write start and stop inside the brackets, with a colon between them.",
      "code": "veg = [\"artichoke\", \"carrot\", \"mint\"]\nprint(veg[0:2])",
      "line": "A slice takes a piece of a list"
    },
    "lesson": {
      "lead": "A slice takes a piece of a list. You give a start and a stop.",
      "steps": [
        "Write start, a colon, then stop: veg[0:2]",
        "The item at stop is not included.",
        "Leave a side empty to go from the start or to the end."
      ],
      "code": "veg = [\"artichoke\", \"carrot\", \"mint\"]\nprint(veg[0:2])\nprint(veg[1:])",
      "output": "['artichoke', 'carrot']\n['carrot', 'mint']",
      "tip": "A slice makes a new list. The old list stays the same."
    },
    "task": "Make a list called {{v:squashes}} with {{n:1}}, {{n:2}}, {{n:3}} and {{n:4}}. Print the last two items with a slice to show {{out:[3, 4]}}.",
    "expected": "[3, 4]",
    "require": {
      "re": /(?=[\s\S]*\bsquashes\s*=\s*\[)(?=[\s\S]*print\s*\(\s*squashes\s*\[)/,
      "message": "Use a slice with a colon, like squashes[2:]."
    },
    "hint": "Write squashes = [1, 2, 3, 4], then print(squashes[2:])."
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "take an item out",
    "ref": {
      "title": "list .remove() and .pop()",
      "text": "remove(value) takes out that value. pop() takes out the last item and gives it back.",
      "code": "veg = [\"cassava\", \"carrot\"]\nveg.remove(\"cassava\")\nprint(veg)",
      "line": "Remove(value) takes out that value"
    },
    "lesson": {
      "lead": "Two ways to take an item out of a list. remove() takes a value. pop() takes the last item.",
      "steps": [
        "Write the list name, then .remove(\"value\")",
        "pop() takes the last item out and gives it to you.",
        "Both change the list in place."
      ],
      "code": "veg = [\"cassava\", \"carrot\"]\nveg.remove(\"cassava\")\nprint(veg)\nprint(veg.pop())",
      "output": "['carrot']\ncarrot",
      "tip": "remove() needs the exact value. pop() needs no value at all."
    },
    "task": "Make a list called {{v:fennels}} with {{s:\"chard\"}} and {{s:\"aubergine\"}}. Take out {{s:\"chard\"}} with {{fn:remove}}, then take the last item with {{fn:pop}} and print it to show {{out:aubergine}}.",
    "expected": "aubergine",
    "require": {
      "re": /(?=[\s\S]*\bfennels\s*=\s*\[)(?=[\s\S]*\bfennels\.remove\s*\([^)]*\))(?=[\s\S]*\bfennels\.pop\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use .remove() on chard and .pop() to take the last item."
    },
    "hint": "Write fennels = [\"chard\", \"aubergine\"], then fennels.remove(\"chard\"), then print(fennels.pop())."
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "put it in order",
    "ref": {
      "title": "sorted()",
      "text": "Gives a new list in order. Numbers go small to large, text goes A to Z.",
      "code": "cabbage = [3, 1, 2]\nprint(sorted(cabbage))",
      "line": "Gives a new list in order"
    },
    "lesson": {
      "lead": "sorted() puts a list in order. It gives you a new list.",
      "steps": [
        "Put the list inside sorted().",
        "Numbers go from small to large.",
        "Text goes from A to Z."
      ],
      "code": "celery = [3, 1, 2]\nprint(sorted(celery))\nprint(celery)",
      "output": "[1, 2, 3]\n[3, 1, 2]",
      "tip": "sorted() does not change the old list. It makes a new one."
    },
    "task": "Make a list called {{v:temps}} with {{n:9}}, {{n:4}} and {{n:7}}. Print the list in order with {{fn:sorted}} to show {{out:[4, 7, 9]}}.",
    "expected": "[4, 7, 9]",
    "require": {
      "re": /(?=[\s\S]*\btemps\s*=\s*\[)(?=[\s\S]*sorted\s*\(\s*temps\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use sorted() to put the list in order."
    },
    "hint": "Write temps = [9, 4, 7], then print(sorted(temps))."
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "make a copy",
    "ref": {
      "title": "copying a list",
      "text": "A full slice list[:] makes a copy. Change the copy and the old list stays the same.",
      "code": "a = [1, 2]\nb = a[:]\nb.append(3)\nprint(a)\nprint(b)",
      "line": "A full slice list[:] makes a copy"
    },
    "lesson": {
      "lead": "A copy is a second list with the same items. Change one and the other stays the same.",
      "steps": [
        "Write the list name with an empty slice: a[:]",
        "That makes a new list with the same items.",
        "Now you can change the copy safely."
      ],
      "code": "a = [1, 2]\nb = a[:]\nb.append(3)\nprint(a)\nprint(b)",
      "output": "[1, 2]\n[1, 2, 3]",
      "tip": "b = a does not copy. Both names point to the same list."
    },
    "task": "Make a list called {{v:a}} with {{s:\"leek\"}}. Copy it into {{v:lentil}} with a full slice. Add {{s:\"courgette\"}} to {{v:lentil}}, then print {{v:a}} to show {{out:['leek']}}.",
    "expected": "['leek']",
    "require": {
      "re": /(?=[\s\S]*\ba\s*=\s*\[)(?=[\s\S]*=\s*a\s*\[\s*:\s*\])(?=[\s\S]*\.append\s*\()(?=[\s\S]*print\s*\()/,
      "message": "Copy the list with a full slice: lentil = a[:]."
    },
    "hint": "Write a = [\"leek\"], lentil = a[:], lentil.append(\"courgette\"), then print(a)."
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "copy, remove, sort",
    "intro": "No new words. Copy a list, take one out and sort.",
    "task": "Set {{v:herbs}} = [{{s:\"basil\"}}, {{s:\"mint\"}}, {{s:\"dill\"}}, {{s:\"sage\"}}]. Copy it into {{v:garnish}} with a full slice. Take {{s:\"basil\"}} out of {{v:garnish}} with remove, then print the sorted copy with sorted.",
    "expected": "['dill', 'mint', 'sage']",
    "require": {
      "re": /(?=[\s\S]*\bherbs\s*=\s*\[)(?=[\s\S]*\bgarnish\s*=\s*herbs\s*\[\s*:\s*\])(?=[\s\S]*garnish\s*\.remove\s*\(\s*["']basil["']\s*\))(?=[\s\S]*sorted\s*\(\s*garnish\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Make herbs a list, copy it with [:], remove basil from garnish and print sorted(garnish)."
    },
    "hint": "Make herbs a list, copy it with herbs[:], remove \"basil\" from garnish and print(sorted(garnish))."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "lists inside lists",
    "ref": {
      "title": "nested lists",
      "text": "A list can hold other lists. Use two pairs of brackets to reach an item inside.",
      "code": "shallot = [[1, 2], [3, 4]]\nprint(shallot[1][0])",
      "line": "A list can hold other lists"
    },
    "lesson": {
      "lead": "A list can hold other lists. Two pairs of brackets reach inside.",
      "steps": [
        "Make a list of lists: [[1, 2], [3, 4]]",
        "The first bracket picks the inner list.",
        "The second bracket picks the item inside it."
      ],
      "code": "onion = [[1, 2], [3, 4]]\nprint(onion[1][0])",
      "output": "3",
      "tip": "Read the brackets from left to right."
    },
    "task": "Make a list called {{v:barley}} with the inner lists {{n:1}}, {{n:2}} and {{n:3}}, {{n:4}}. Print the last item in the second inner list to show {{out:4}}.",
    "expected": "4",
    "require": {
      "re": /(?=[\s\S]*\bbarley\s*=\s*\[)(?=[\s\S]*print\s*\(\s*barley\s*\[\s*1\s*\]\s*\[)/,
      "message": "Put the inner lists inside the outer list."
    },
    "hint": "Write barley = [[1, 2], [3, 4]], then print(barley[1][1])."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "break text apart",
    "ref": {
      "title": "text .split()",
      "text": "Breaks text into a list of words. With no value it splits on spaces.",
      "code": "print(\"hot plantain\".split())",
      "line": "Breaks text into a list of words"
    },
    "lesson": {
      "lead": "split() breaks text into a list. Each space starts a new item.",
      "steps": [
        "Write the text, then .split()",
        "The answer is a list of words.",
        "You can put a different mark inside the brackets."
      ],
      "code": "print(\"hot plantain\".split())",
      "output": "['hot', 'plantain']",
      "tip": "The spaces are gone. Each word is its own item."
    },
    "task": "Set {{v:text}} = {{s:\"beet broccoli baked\"}}. Split {{v:text}} into words with {{fn:split}} and print the list.",
    "expected": "['beet', 'broccoli', 'baked']",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["']beet broccoli baked["'])(?=[\s\S]*\.split\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the text in text, use .split() on text, and print the list."
    },
    "hint": "Set text to \"beet broccoli baked\", then print(text.split())."
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "clean the edges",
    "ref": {
      "title": "text .strip()",
      "text": "Removes spaces from the start and the end of text. Spaces in the middle stay.",
      "code": "print(\"  turnip  \".strip())",
      "line": "Removes spaces from the start and the end of text"
    },
    "lesson": {
      "lead": "strip() cleans the edges of text. It removes spaces at the start and the end.",
      "steps": [
        "Write the text, then .strip()",
        "Spaces at the start and end go away.",
        "Spaces in the middle stay."
      ],
      "code": "print(\"  turnip  \".strip())",
      "output": "turnip",
      "tip": "strip() is useful when text arrives with extra spaces at the edges."
    },
    "task": "Set {{v:text}} = {{s:\" spinach \"}}. Print {{v:text}} with {{fn:strip}} to remove the outer spaces.",
    "expected": "spinach",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["'] spinach ["'])(?=[\s\S]*\.strip\s*\(\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the padded text in text, use .strip() on text, and print the result."
    },
    "hint": "Set text to \" spinach \" with the spaces, then print(text.strip())."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "swap words",
    "ref": {
      "title": "text .replace()",
      "text": "Swaps one piece of text for another. Write the old text, then the new text, inside the brackets.",
      "code": "print(\"hot pumpkin\".replace(\"hot\", \"cold\"))",
      "line": "Swaps one piece of text for another"
    },
    "lesson": {
      "lead": "replace() swaps text for other text. You give the old piece and the new piece.",
      "steps": [
        "Write the text, then .replace(",
        "Put the old text, a comma, then the new text.",
        "The answer is new text."
      ],
      "code": "print(\"hot pumpkin\".replace(\"hot\", \"cold\"))",
      "output": "cold pumpkin",
      "tip": "replace() changes every match it finds."
    },
    "task": "Set {{v:text}} = {{s:\"carrot carrot\"}}. Print {{v:text}} with every {{s:\"carrot\"}} changed to {{s:\"fennel\"}} using {{fn:replace}}.",
    "expected": "fennel fennel",
    "require": {
      "re": /(?=[\s\S]*\btext\s*=\s*["']carrot carrot["'])(?=[\s\S]*\.replace\s*\(\s*["']carrot["']\s*,\s*["']fennel["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store the text in text and use .replace() with the old word and the new word."
    },
    "hint": "Set text to \"carrot carrot\", then print(text.replace(\"carrot\", \"fennel\"))."
  },
  {
    "id": 40,
    "kind": "lesson",
    "title": "numbers in text",
    "ref": {
      "title": "f-string numbers",
      "text": "An f-string can format a number. A colon and .2f show two decimal places.",
      "code": "price = 2.5\nprint(f\"{price:.2f}\")",
      "line": "An f-string can format a number"
    },
    "lesson": {
      "lead": "An f-string can format a number. A colon and .2f show two decimal places.",
      "steps": [
        "Write the variable inside the curly brackets.",
        "Add a colon, then .2f",
        "Python shows the number with two decimal places."
      ],
      "code": "price = 2.5\nprint(f\"{price:.2f}\")",
      "output": "2.50",
      "tip": "The value does not change. Only the text on the screen changes."
    },
    "task": "Set {{v:price}} to {{n:3}}. Print the price with two decimal places using an f-string to show {{out:3.00}}.",
    "expected": "3.00",
    "require": {
      "re": /:\s*\.\d+f/,
      "message": "Use a colon and .2f inside the curly brackets."
    },
    "hint": "Write print(f\"{price:.2f}\")."
  },
  {
    "id": 41,
    "kind": "challenge",
    "title": "zesty corn list",
    "intro": "No new words. Clean, replace and split a fresh text.",
    "task": "Set {{v:dinner}} = {{s:\"  soup, salad  \"}}. Clean the outer spaces with strip. Replace {{s:\"soup\"}} with {{s:\"stew\"}} using replace. Split on {{s:\", \"}} with split and print the list.",
    "expected": "['stew', 'salad']",
    "require": {
      "re": /(?=[\s\S]*\bdinner\s*=\s*["']  soup, salad  ["'])(?=[\s\S]*\.strip\s*\(\s*\))(?=[\s\S]*\.replace\s*\(\s*["']soup["']\s*,\s*["']stew["']\s*\))(?=[\s\S]*\.split\s*\(\s*["'],\s["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Set dinner to the text, then use .strip(), .replace() and .split() and print the list."
    },
    "hint": "Use dinner.strip().replace(\"soup\", \"stew\").split(\", \") and print the result."
  },
  {
    "id": 42,
    "kind": "lesson",
    "title": "round a number",
    "ref": {
      "title": "round()",
      "text": "Rounds a number to the nearest whole number. Put a second number to keep decimal places.",
      "code": "print(round(2.6))\nprint(round(2.567, 1))",
      "line": "Rounds a number to the nearest whole number"
    },
    "lesson": {
      "lead": "round() makes a number shorter. With no second value it goes to the nearest whole number.",
      "steps": [
        "Put the number inside round().",
        "The answer is a whole number.",
        "Add a second value to keep decimal places."
      ],
      "code": "print(round(2.6))\nprint(round(2.567, 1))",
      "output": "3\n2.6",
      "tip": "The second value is how many decimal places to keep."
    },
    "task": "Set {{v:number}} = {{n:6.4}}. Use {{fn:round}} on {{v:number}} to print the nearest whole number.",
    "expected": "6",
    "require": {
      "re": /(?=[\s\S]*\bnumber\s*=\s*6\.4\b)(?=[\s\S]*round\s*\(\s*number\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Store 6.4 in number, pass number to round(), and print the result."
    },
    "hint": "Set number to 6.4 and print(round(number))."
  },
  {
    "id": 43,
    "kind": "lesson",
    "title": "smallest and largest",
    "ref": {
      "title": "min() and max()",
      "text": "min() gives the smallest value. max() gives the largest.",
      "code": "pumpkin = [4, 9, 2]\nprint(min(pumpkin))\nprint(max(pumpkin))",
      "line": "Min() gives the smallest value"
    },
    "lesson": {
      "lead": "min() finds the smallest value. max() finds the largest.",
      "steps": [
        "Put a list inside min() or max().",
        "min() gives the smallest item.",
        "max() gives the largest item."
      ],
      "code": "squash = [4, 9, 2]\nprint(min(squash))\nprint(max(squash))",
      "output": "2\n9",
      "tip": "Both work on text too. min() gives the word that comes first."
    },
    "task": "Make a list called {{v:temps}} with {{n:12}}, {{n:7}} and {{n:15}}. Print the largest value with {{fn:max}} to show {{out:15}}.",
    "expected": "15",
    "require": {
      "re": /max\s*\(/,
      "message": "Use max() on the list."
    },
    "hint": "Write temps = [12, 7, 15], then print(max(temps))."
  },
  {
    "id": 44,
    "kind": "lesson",
    "title": "add them all",
    "ref": {
      "title": "sum()",
      "text": "Adds all the numbers in a list and gives the total.",
      "code": "sprout = [1, 2, 3]\nprint(sum(sprout))",
      "line": "Adds all the numbers in a list and gives the total"
    },
    "lesson": {
      "lead": "sum() adds every number in a list. One line, one total.",
      "steps": [
        "Put a list of numbers inside sum().",
        "The answer is the total.",
        "An empty list gives 0."
      ],
      "code": "marrow = [1, 2, 3]\nprint(sum(marrow))",
      "output": "6",
      "tip": "sum() only works on numbers. Text gives an error."
    },
    "task": "Make a list called {{v:costs}} with {{n:4}}, {{n:6}} and {{n:10}}. Print the total with {{fn:sum}} to show {{out:20}}.",
    "expected": "20",
    "require": {
      "re": /sum\s*\(/,
      "message": "Use sum() on the list."
    },
    "hint": "Write costs = [4, 6, 10], then print(sum(costs))."
  },
  {
    "id": 45,
    "kind": "lesson",
    "title": "what kind is it",
    "ref": {
      "title": "type()",
      "text": "Tells you what kind of value something is: int, str, list, dict and so on.",
      "code": "print(type(7))\nprint(type(\"parsnip\"))",
      "line": "Tells you what kind of value something is: int, str, list, dict and so on"
    },
    "lesson": {
      "lead": "type() tells you what kind of value you have. A number, text, a list.",
      "steps": [
        "Put a value inside type().",
        "Python answers with the kind.",
        "The answer looks like <class 'int'>."
      ],
      "code": "print(type(7))\nprint(type(\"parsnip\"))",
      "output": "<class 'int'>\n<class 'str'>",
      "tip": "int is a whole number. str is text."
    },
    "task": "Set {{v:kales}} = [{{s:\"parsnip\"}}]. Print its type with {{fn:type}}.",
    "expected": "<class 'list'>",
    "require": {
      "re": /(?=[\s\S]*\bkales\s*=\s*\[)(?=[\s\S]*type\s*\(\s*kales\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Make kales a list, pass kales to type(), and print the answer."
    },
    "hint": "Set kales to [\"parsnip\"], then print(type(kales))."
  },
  {
    "id": 46,
    "kind": "lesson",
    "title": "two more conversions",
    "ref": {
      "title": "float() and str()",
      "text": "float() turns text into a decimal number. str() turns a number into text.",
      "code": "print(float(\"2.5\") + 1)\nprint(str(7) + \" chards\")",
      "line": "Float() turns text into a decimal number"
    },
    "lesson": {
      "lead": "Two more conversions. float() makes a decimal number. str() makes text.",
      "steps": [
        "float(\"2.5\") gives the number 2.5",
        "str(7) gives the text \"7\"",
        "Use them when the kinds do not match."
      ],
      "code": "print(float(\"2.5\") + 1)\nprint(str(7) + \" chards\")",
      "output": "3.5\n7 chards",
      "tip": "7 + \" chards\" fails. str(7) + \" chards\" works."
    },
    "task": "Turn the text {{s:\"2.5\"}} into a number with {{fn:float}}, save it in {{v:price}}, add {{n:1}}, and print the answer to show {{out:3.5}}.",
    "expected": "3.5",
    "require": {
      "re": /(?=[\s\S]*\bprice\s*=\s*float\s*\(\s*["\']2\.5["\']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use float() to turn the text into a number."
    },
    "hint": "Write price = float(\"2.5\"), then print(price + 1)."
  },
  {
    "id": 47,
    "kind": "challenge",
    "title": "prices total and round",
    "intro": "No new words. Turn price texts into decimals, then total, pick and round.",
    "task": "Pick your own three price texts, such as {{s:\"1.25\"}}. Make a list called {{v:prices}} with {{fn:float}} applied to each text. Print the total with {{fn:sum}} after {{s:\"total:\"}}, the largest with {{fn:max}} after {{s:\"top:\"}}, and the rounded total with {{fn:round}} after {{s:\"rounded:\"}}. Use your own prices.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bprices\s*=\s*\[)(?=[\s\S]*float\s*\()(?=[\s\S]*sum\s*\()(?=[\s\S]*max\s*\()(?=[\s\S]*round\s*\()/,
      "message": "Make prices from float texts, then print sum, max and round."
    },
    "open": true
  },
  {
    "id": 48,
    "kind": "lesson",
    "title": "a test inside a test",
    "ref": {
      "title": "nested if",
      "text": "An if inside another if. The inner test runs only when the outer test is true.",
      "code": "pepper = 12\nif pepper > 10:\n    if pepper > 20:\n        print(\"Very hot\")\n    else:\n        print(\"Hot\")",
      "line": "An if inside another if"
    },
    "lesson": {
      "lead": "You can put an if inside another if. The inner test runs only when the outer one is true.",
      "steps": [
        "Write the outer if and its code.",
        "Inside that code, write another if.",
        "Indent the inner block one more step."
      ],
      "code": "bean = 12\nif bean > 10:\n    if bean > 20:\n        print(\"Very hot\")\n    else:\n        print(\"Hot\")",
      "output": "Hot",
      "tip": "Each level adds 4 more spaces."
    },
    "task": "Set {{v:turnips}} to {{n:7}}. If {{v:turnips}} is more than {{n:5}}, check whether it is more than {{n:6}} and print {{out:plenty}} if so, or {{s:\"some\"}} otherwise.",
    "expected": "plenty",
    "require": {
      "re": /if[\s\S]*if\s+/,
      "message": "Put a second if, indented, inside the first one."
    },
    "hint": "Write turnips = 7, then if turnips > 5: with an inner if turnips > 6: print(\"Plenty\") and else: print(\"Some\")."
  },
  {
    "id": 49,
    "kind": "lesson",
    "title": "join two tests",
    "ref": {
      "title": "and, or, not",
      "text": "and needs both sides true. or needs one side true.",
      "code": "print(3 > 1 and 2 > 1)\nprint(not True)",
      "line": "And needs both sides true"
    },
    "lesson": {
      "lead": "Three words join tests. and needs both. or needs one. not flips the answer.",
      "steps": [
        "Write and between two tests: a > 1 and b > 1",
        "or is true when at least one side is true.",
        "not flips True to False."
      ],
      "code": "print(3 > 1 and 2 > 1)\nprint(3 > 5 or 2 > 1)\nprint(not True)",
      "output": "True\nTrue\nFalse",
      "tip": "and is strict. or is generous."
    },
    "task": "Set {{v:left}} = {{n:5}}, {{v:right}} = {{n:3}}, {{v:low}} = {{n:2}}, and {{v:high}} = {{n:1}}. Print the answer to whether {{v:left}} is more than {{v:right}} and {{v:low}} is more than {{v:high}}.",
    "expected": "true",
    "require": {
      "re": /(?=[\s\S]*\bleft\s*=\s*5\b)(?=[\s\S]*\bright\s*=\s*3\b)(?=[\s\S]*\blow\s*=\s*2\b)(?=[\s\S]*\bhigh\s*=\s*1\b)(?=[\s\S]*print\s*\([^)]*\bleft\s*>\s*right\b[^)]*\band\b[^)]*\blow\s*>\s*high\b[^)]*\))/,
      "message": "Set the four numbers, join the two tests with and, and print the result."
    },
    "hint": "Set the four numbers, then print(left > right and low > high)."
  },
  {
    "id": 50,
    "kind": "lesson",
    "title": "keep a total",
    "ref": {
      "title": "a running total",
      "text": "Start a total at 0. Add to it inside the loop.",
      "code": "total = 0\nfor n in [1, 2, 3]:\n    total = total + n\nprint(total)",
      "line": "Start a total at 0"
    },
    "lesson": {
      "lead": "A running total adds up as the loop goes. Start at 0, add inside, print after.",
      "steps": [
        "Set the total to 0 before the loop.",
        "Add to it inside the loop.",
        "Print it after the loop ends."
      ],
      "code": "total = 0\nfor n in [1, 2, 3]:\n    total = total + n\nprint(total)",
      "output": "6",
      "tip": "The total must start at 0, outside the loop."
    },
    "task": "Make a list called {{v:nums}} with {{n:2}}, {{n:4}} and {{n:6}}. Start a running total at {{n:0}}. Add each number to the total with a for loop, then print the total to show {{out:12}}.",
    "expected": "12",
    "require": {
      "re": /(?=[\s\S]*\bnums\s*=\s*\[\s*2\s*,\s*4\s*,\s*6\s*\])(?=[\s\S]*for\s+\w+\s+in\s+nums\s*:)(?=[\s\S]*(?:total\s*=\s*total\s*\+|total\s*\+=))(?=[\s\S]*print\s*\(\s*total\s*\))/,
      "message": "Update the total inside the loop with total = total + n."
    },
    "hint": "Write nums = [2, 4, 6] and total = 0, then for n in nums: total = total + n, then print(total)."
  },
  {
    "id": 51,
    "kind": "lesson",
    "title": "stop the loop",
    "ref": {
      "title": "break",
      "text": "Stops the loop at once and jumps to the code after it.",
      "code": "for yam in [1, 2, 3]:\n    if yam == 2:\n        break\n    print(yam)",
      "line": "Stops the loop at once and jumps to the code after it"
    },
    "lesson": {
      "lead": "break stops a loop early. The loop ends at once.",
      "steps": [
        "Write break inside the loop.",
        "It runs only when the if test is true.",
        "The loop stops and the code after it runs."
      ],
      "code": "for tomato in [1, 2, 3]:\n    if tomato == 2:\n        break\n    print(tomato)",
      "output": "1",
      "tip": "break leaves the loop. The rest of the loop is skipped."
    },
    "task": "Make a list called {{v:items}} with {{s:\"celery\"}}, {{s:\"stop\"}} and {{s:\"cabbage\"}}. Loop over {{v:items}}. Stop with break at {{s:\"stop\"}} and print each item before it: {{out:celery}}.",
    "expected": "celery",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+items\s*:)(?=[\s\S]*if\s+[^:\n]*:\s*(?:\n\s*)?break)(?=[\s\S]*print\s*\()/,
      "message": "Use break to stop the loop at the stop item."
    },
    "hint": "Write for item in [\"celery\", \"stop\", \"cabbage\"]: if item == \"stop\": break, then print(item)."
  },
  {
    "id": 52,
    "kind": "lesson",
    "title": "skip one turn",
    "ref": {
      "title": "continue",
      "text": "Skips the rest of this turn and goes to the next one. The loop keeps going.",
      "code": "for chard in [1, 2, 3]:\n    if chard == 2:\n        continue\n    print(chard)",
      "line": "Skips the rest of this turn and goes to the next one"
    },
    "lesson": {
      "lead": "continue skips one turn. The loop carries on with the next item.",
      "steps": [
        "Write continue inside the loop.",
        "The rest of this turn is skipped.",
        "The loop goes on with the next item."
      ],
      "code": "for fennel in [1, 2, 3]:\n    if fennel == 2:\n        continue\n    print(fennel)",
      "output": "1\n3",
      "tip": "break stops the loop. continue skips one turn."
    },
    "task": "Make a list called {{v:items}} with {{s:\"squash\"}}, {{s:\"pumpkin\"}} and {{s:\"baked\"}}. Loop over {{v:items}}. Skip {{s:\"pumpkin\"}} with continue and print the other items: {{out:squash\\nbaked}}.",
    "expected": "squash\nbaked",
    "require": {
      "re": /(?=[\s\S]*\bitems\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+items\s*:)(?=[\s\S]*if\s+[^:\n]*:\s*(?:\n\s*)?continue)(?=[\s\S]*print\s*\()/,
      "message": "Use continue to skip the pumpkin item."
    },
    "hint": "Write for item in [\"squash\", \"pumpkin\", \"baked\"]: if item == \"pumpkin\": continue, then print(item)."
  },
  {
    "id": 53,
    "kind": "challenge",
    "title": "skip one, stop early",
    "intro": "No new words. A loop skips one number, stops early and keeps a total.",
    "task": "Set {{v:start}} = {{n:1}}, {{v:end}} = {{n:7}}, {{v:skip}} = {{n:3}}, and {{v:stop}} = {{n:6}}. Loop over range(start, end), skip the number equal to {{v:skip}} with continue, stop at the number equal to {{v:stop}} with break, and add each number you keep to a running {{v:total}} that starts at {{n:0}}. Print {{v:total}} after the label {{s:\"total:\"}}.",
    "expected": "total: 12",
    "require": {
      "re": /(?=[\s\S]*\bstart\s*=\s*1\b)(?=[\s\S]*\bend\s*=\s*7\b)(?=[\s\S]*\bskip\s*=\s*3\b)(?=[\s\S]*\bstop\s*=\s*6\b)(?=[\s\S]*range\s*\([^)]*start[^)]*end)(?=[\s\S]*\bcontinue\b)(?=[\s\S]*\bbreak\b)(?=[\s\S]*(?:total\s*=\s*total\s*\+|total\s*\+=))(?=[\s\S]*print\s*\()/,
      "message": "Use range(start, end), continue on skip, break on stop, and add kept numbers to total."
    },
    "hint": "Loop over range(start, end), use continue when n == skip, break when n == stop, and add each kept n to total."
  },
  {
    "id": 54,
    "kind": "lesson",
    "title": "start somewhere else",
    "ref": {
      "title": "range with a start",
      "text": "range(start, stop) begins at start and stops before stop. range(2, 5) gives 2, 3, 4.",
      "code": "for n in range(2, 5):\n    print(n)",
      "line": "Range(start, stop) begins at start and stops before stop"
    },
    "lesson": {
      "lead": "range() can start anywhere. Give the start first, then the stop.",
      "steps": [
        "Write range(start, stop).",
        "The start number is included.",
        "The stop number is not included."
      ],
      "code": "for n in range(2, 5):\n    print(n)",
      "output": "2\n3\n4",
      "tip": "range(5) starts at 0. range(2, 5) starts at 2."
    },
    "task": "Set {{v:start}} = {{n:5}} and {{v:stop}} = {{n:8}}. Print the numbers from {{v:start}} up to but not including {{v:stop}} with range and a for loop.",
    "expected": "5\n6\n7",
    "require": {
      "re": /(?=[\s\S]*\bstart\s*=\s*5\b)(?=[\s\S]*\bstop\s*=\s*8\b)(?=[\s\S]*for\s+(\w+)\s+in\s+range\s*\(\s*start\s*,\s*stop(?:\s*,\s*1)?\s*\)\s*:\s*\n\s+print\s*\(\s*\1\b[^)]*\))/,
      "message": "Set start and stop, then use range(start, stop) in a for loop and print each number."
    },
    "hint": "Set start to 5 and stop to 8, then loop over range(start, stop) and print the loop name."
  },
  {
    "id": 55,
    "kind": "lesson",
    "title": "names and values",
    "ref": {
      "title": "dict .keys() and .values()",
      "text": "keys() gives all the names. values() gives all the values.",
      "code": "parsnip = {\"size\": \"big\", \"cooked\": False}\nprint(list(parsnip.keys()))\nprint(list(parsnip.values()))",
      "line": "Keys() gives all the names"
    },
    "lesson": {
      "lead": "A dictionary can show its names and its values. keys() gives the names, values() gives the values.",
      "steps": [
        "Write the dictionary name, then .keys()",
        "values() gives the other side.",
        "Wrap in list() to print them as a list."
      ],
      "code": "parsnip = {\"size\": \"big\", \"cooked\": False}\nprint(list(parsnip.keys()))\nprint(list(parsnip.values()))",
      "output": "['size', 'cooked']\n['big', False]",
      "tip": "The order is the order you wrote them in."
    },
    "task": "Make a dictionary called {{v:parsnip}} with {{s:\"size\"}} set to {{s:\"big\"}} and {{s:\"cooked\"}} set to False. Print its keys as a list to show {{out:['size', 'cooked']}}.",
    "expected": "['size', 'cooked']",
    "require": {
      "re": /(?=[\s\S]*\bparsnip\s*=\s*\{)(?=[\s\S]*(?:\.keys\s*\(\s*\)|list\s*\(\s*parsnip\s*\)))(?=[\s\S]*print\s*\()/,
      "message": "Use .keys() and wrap the result in list()."
    },
    "hint": "Write parsnip = {\"size\": \"big\", \"cooked\": False}, then print(list(parsnip.keys()))."
  },
  {
    "id": 56,
    "kind": "lesson",
    "title": "ask for a key",
    "ref": {
      "title": "dict .get()",
      "text": "Gives the value for a key. If the key is missing it gives None, or a value you choose.",
      "code": "celery = {\"size\": \"big\"}\nprint(celery.get(\"size\"))\nprint(celery.get(\"colour\", \"unknown\"))",
      "line": "Gives the value for a key"
    },
    "lesson": {
      "lead": "get() reads a value by its key. A missing key does not stop the program.",
      "steps": [
        "Write the dictionary name, then .get(\"key\")",
        "A missing key gives None.",
        "Add a second value to choose the answer."
      ],
      "code": "celery = {\"size\": \"big\"}\nprint(celery.get(\"size\"))\nprint(celery.get(\"colour\", \"unknown\"))",
      "output": "big\nunknown",
      "tip": "celery[\"colour\"] stops with an error. celery.get(\"colour\") does not."
    },
    "task": "Make a dictionary called {{v:celery}} with {{s:\"size\"}} set to {{s:\"big\"}}. Print the value for {{s:\"colour\"}} with {{fn:get}} and the fallback {{s:\"unknown\"}} to show {{out:unknown}}.",
    "expected": "unknown",
    "require": {
      "re": /(?=[\s\S]*\bcelery\s*=\s*\{)(?=[\s\S]*\.get\s*\(\s*["']colour["']\s*,\s*["']unknown["']\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Use .get() with a fallback value for the missing key."
    },
    "hint": "Write celery = {\"size\": \"big\"}, then print(celery.get(\"colour\", \"unknown\"))."
  },
  {
    "id": 57,
    "kind": "lesson",
    "title": "walk a dictionary",
    "ref": {
      "title": "looping over a dictionary",
      "text": "A for loop over a dictionary gives the keys, one at a time. Use the key to get its value.",
      "code": "squash = {\"size\": \"big\", \"cooked\": False}\nfor key in squash:\n    print(key, squash[key])",
      "line": "A for loop over a dictionary gives the keys, one at a time"
    },
    "lesson": {
      "lead": "A for loop walks a dictionary. Each turn gives you one key.",
      "steps": [
        "Write for key in the dictionary:",
        "Each turn, key holds one name.",
        "Use squash[key] to get its value."
      ],
      "code": "squash = {\"size\": \"big\", \"cooked\": False}\nfor key in squash:\n    print(key, squash[key])",
      "output": "size big\ncooked False",
      "tip": "print(key, value) puts a space between them."
    },
    "task": "Make a dictionary called {{v:squash}} with {{s:\"size\"}} set to {{s:\"big\"}} and {{s:\"colour\"}} set to {{s:\"gold\"}}. Loop over {{v:squash}} and print each key and value to show {{out:size big\\ncolour gold}}.",
    "expected": "size big\ncolour gold",
    "require": {
      "re": /(?=[\s\S]*\bsquash\s*=\s*\{)(?=[\s\S]*for\s+\w+(?:\s*,\s*\w+)?\s+in\s+squash(?:\.items\s*\(\s*\))?\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Loop over the dictionary with for key in squash:."
    },
    "hint": "Write squash = {\"size\": \"big\", \"colour\": \"gold\"}, then for key in squash: print(key, squash[key])."
  },
  {
    "id": 58,
    "kind": "challenge",
    "title": "basket keys and fallback",
    "intro": "No new words. Walk a dictionary and read a missing key with a fallback.",
    "task": "Set {{v:basket}} = {\"leek\": \"green\", \"beet\": \"red\"}. Loop over {{v:basket}} and print each key and its value on its own line. Then print the value for the key {{s:\"plum\"}} that is not in the basket with get and a fallback word {{s:\"unknown\"}}. Finally print how many keys are in {{v:basket}} with len after the label {{s:\"keys:\"}}.",
    "expected": "leek green\nbeet red\nunknown\nkeys: 2",
    "require": {
      "re": /(?=[\s\S]*\bbasket\s*=\s*\{)(?=[\s\S]*for\s+[A-Za-z_][A-Za-z0-9_,\s]*?\s+in\s+basket(?:\s*\.\s*(?:keys|items|values)\s*\(\s*\))?\s*:)(?=[\s\S]*\.get\s*\(\s*["']plum["']\s*,\s*["']unknown["']\s*\))(?=[\s\S]*len\s*\(\s*basket\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Make basket a dictionary, loop over it, use .get() with the fallback, and print len(basket)."
    },
    "hint": "Loop over basket, print each key and value, use basket.get(\"plum\", \"unknown\"), then print(\"keys:\", len(basket))."
  },
  {
    "id": 59,
    "kind": "lesson",
    "title": "a default value",
    "ref": {
      "title": "def with a default",
      "text": "A default value is used when the caller gives nothing. Write name=value in the brackets.",
      "code": "def greet(name=\"friend\"):\n    print(\"Hi, \" + name)\n\ngreet()\ngreet(\"Kip\")",
      "line": "A default value is used when the caller gives nothing"
    },
    "lesson": {
      "lead": "A function can have a default value. If the caller gives nothing, the default is used.",
      "steps": [
        "Write the name and = value in the brackets.",
        "Call with no value to use the default.",
        "Call with a value to replace it."
      ],
      "code": "def greet(name=\"friend\"):\n    print(\"Hi, \" + name)\n\ngreet()\ngreet(\"Kip\")",
      "output": "Hi, friend\nHi, Kip",
      "tip": "Defaults go after the names that have no default."
    },
    "task": "Make a function called {{fn:label}} with one value {{v:oatcake}} and the default {{s:\"fennel\"}}. It prints {{s:\"kale: \"}} followed by {{v:oatcake}}. Call it with no value to show {{out:kale: fennel}}.",
    "expected": "kale: fennel",
    "require": {
      "re": /def\s+label\s*\(\s*\w+\s*=\s*["']/,
      "message": "Give oatcake a default value: def label(oatcake=\"fennel\")."
    },
    "hint": "Write def label(oatcake=\"fennel\"): print(\"kale: \" + oatcake), then call label()."
  },
  {
    "id": 60,
    "kind": "lesson",
    "title": "two answers back",
    "ref": {
      "title": "return two values",
      "text": "return a, b sends two values back. The caller can unpack them into two names.",
      "code": "def pair():\n    return \"kale\", \"shallot\"\n\na, b = pair()\nprint(a)\nprint(b)",
      "line": "Return a, b sends two values back"
    },
    "lesson": {
      "lead": "A function can return two values at once. The caller can put them in two names.",
      "steps": [
        "Write return a, b",
        "The caller writes two names and =.",
        "Each name gets one value."
      ],
      "code": "def pair():\n    return \"kale\", \"shallot\"\n\na, b = pair()\nprint(a)\nprint(b)",
      "output": "kale\nshallot",
      "tip": "The values come back in the same order."
    },
    "task": "Make a function called {{fn:two}} that returns {{n:1}} and {{n:2}}. Put them in {{v:a}} and {{v:rye}}, then print {{v:rye}} to show {{out:2}}.",
    "expected": "2",
    "require": {
      "re": /return\s+\w+\s*,\s*\w+/,
      "message": "Return two values with a comma: return 1, 2."
    },
    "hint": "Write def two(): return 1, 2, then a, rye = two() and print(rye)."
  },
  {
    "id": 61,
    "kind": "lesson",
    "title": "a list of records",
    "ref": {
      "title": "a list of dictionaries",
      "text": "A list can hold dictionaries. Each dictionary is one record.",
      "code": "leeks = [{\"name\": \"chard\", \"size\": \"big\"}, {\"name\": \"pepper\", \"size\": \"small\"}]\nfor turnip in leeks:\n    print(turnip[\"name\"])",
      "line": "A list can hold dictionaries"
    },
    "lesson": {
      "lead": "A list of dictionaries is a simple table. Each dictionary is one record.",
      "steps": [
        "Put dictionaries inside a list.",
        "Loop over the list.",
        "Use the key to read a field: turnip[\"name\"]"
      ],
      "code": "leeks = [{\"name\": \"chard\", \"size\": \"big\"}, {\"name\": \"pepper\", \"size\": \"small\"}]\nfor turnip in leeks:\n    print(turnip[\"name\"])",
      "output": "chard\npepper",
      "tip": "Every record can have the same keys."
    },
    "task": "Make a list called {{v:leeks}} with two dictionaries: one with {{s:\"name\"}} set to {{s:\"chard\"}}, and one with {{s:\"name\"}} set to {{s:\"pepper\"}}. Loop over {{v:leeks}} and print each name to show {{out:chard\\npepper}}.",
    "expected": "chard\npepper",
    "require": {
      "re": /(?=[\s\S]*\bleeks\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+leeks\s*:)(?=[\s\S]*print\s*\()/,
      "message": "Put the dictionaries in a list and loop over leeks."
    },
    "hint": "Write leeks = [{\"name\": \"chard\"}, {\"name\": \"pepper\"}], then for turnip in leeks: print(turnip[\"name\"])."
  },
  {
    "id": 62,
    "kind": "lesson",
    "title": "your own mini program",
    "ref": {
      "title": "putting it together",
      "text": "A small program: keep data in a list, loop over it, and print a line for each item.",
      "code": "beets = [\"leek\", \"tomato\"]\nfor beet in beets:\n    print(f\"{beet} is ready\")",
      "line": "A small program: keep data in a list, loop over it, and print a line for each item"
    },
    "lesson": {
      "lead": "Time to put the pieces together. A list, a loop and an f-string make a small program.",
      "steps": [
        "Keep your data in a list.",
        "Loop over the list.",
        "Print one line for each item."
      ],
      "code": "beets = [\"leek\", \"tomato\"]\nfor beet in beets:\n    print(f\"{beet} is ready\")",
      "output": "leek is ready\ntomato is ready",
      "tip": "Small pieces, joined, make a program."
    },
    "task": "Set {{v:faves}} = [{{s:\"pizza\"}}, {{s:\"leek\"}}, {{s:\"tomato\"}}]. Loop over {{v:faves}} and print one line for each with an f-string, like {{out:pizza is great}}.",
    "expected": "pizza is great\nleek is great\ntomato is great",
    "require": {
      "re": /(?=[\s\S]*\bfaves\s*=\s*\[)(?=[\s\S]*for\s+(\w+)\s+in\s+faves\s*:)(?=[\s\S]*\bf\s*["'][^"']*\{)(?=[\s\S]*print\s*\()/,
      "message": "Store the three things in faves, loop over it, and print each line with an f-string."
    },
    "hint": "Set faves to [\"pizza\", \"leek\", \"tomato\"], then loop over faves and print(f\"{item} is great\")."
  },
  {
    "id": 63,
    "kind": "exit",
    "title": "two pots and a total",
    "intro": "One basics task. Two dictionaries in a list, a loop, a total and a count.",
    "task": "Make a list called {{v:pots}} with at least two dictionaries of your own. Each dictionary needs a word under {{s:\"name\"}} and a whole number under {{s:\"bowls\"}}. Loop over {{v:pots}} to print each name and bowls like {{s:\"dahl: 4\"}} with an f-string, and add each bowls value to a running {{v:total}}. After the loop, print {{v:total}}, then print the number of pots with {{fn:len}}. Pick your own pot names and bowl counts.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bpots\s*=\s*\[)(?=[\s\S]*for\s+\w+\s+in\s+pots\s*:)(?=[\s\S]*(?:total\s*=\s*total\s*\+|total\s*\+=))(?=[\s\S]*len\s*\(\s*pots\s*\))/,
      "message": "Loop over pots, add each bowls value to total with f-strings, then print len(pots)."
    },
    "open": true
  }
];
