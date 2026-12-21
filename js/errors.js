// Errors: reading python errors and recovering from them.
// Same shape as the other categories: 32 lessons, a challenge after every four,
// and the exit ticket last. Every lesson adds one reference sheet item.

export const ERRORS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "the last line first",
    "ref": {
      "title": "read from the bottom",
      "text": "A traceback ends with the error name and a message. Read that line first.",
      "code": "Traceback (most recent call last):\n  File \"app.py\", line 3, in <module>\n    total = size + 1\nTypeError: can only concatenate str (not \"int\") to str",
      "line": "A traceback ends with the error name and a message"
    },
    "lesson": {
      "lead": "When python stops, it prints a traceback. The last line says what went wrong.",
      "steps": [
        "The last line holds the error name and a short message.",
        "Read that line before the rest of the traceback.",
        "The lines above show the calls that led there."
      ],
      "code": "jumble = {\"name\": \"leek\"}\ntry:\n    print(jumble[\"size\"])\nexcept KeyError as puzzle:\n    last = \"KeyError: \" + str(puzzle)\nprint(\"last:\", last)\nprint(\"name:\", last.split(\":\")[0])",
      "output": "last: KeyError: 'size'\nname: KeyError",
      "tip": "The error name is the first word on the last line. The rest of the line says what python did not like."
    },
    "task": "Set {{v:fault}} to {{s:\"IndexError: list index out of range\"}}. Print only the error name before the first colon as {{out:indexerror}}.",
    "expected": "indexerror",
    "require": {
      "re": /split\s*\(\s*["']:["']\s*\)/,
      "message": "Split the line on the colon: fault.split(\":\")[0]"
    },
    "hint": "Split fault on the colon and print the first part: fault.split(\":\")[0]."
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "the line in the trail",
    "ref": {
      "title": "find your line",
      "text": "Each line above the error names a file and a line number. The last one that names your file is the line to open first.",
      "code": "File \"app.py\", line 4, in <module>\n    size = int(row[\"size\"])",
      "line": "Each line above the error names a file and a line number"
    },
    "lesson": {
      "lead": "The traceback also says where. Read the steps from the bottom of the trail up.",
      "steps": [
        "Each step names a file and a line number.",
        "Your own file is the deepest step that names it.",
        "Open that line first."
      ],
      "code": "import traceback\ndef inner(my_fault):\n    return my_fault + 1\n\ntry:\n    inner(\"3\")\nexcept TypeError as my_slip:\n    frames = traceback.extract_tb(my_slip.__traceback__)\n    print(\"TypeError in\", frames[-1].name)\n    print(\"fix ->\", inner(int(\"3\")))",
      "output": "TypeError in inner\nfix -> 4",
      "tip": "The last step is the deepest call. That is usually where the value was made wrong."
    },
    "task": "Set {{v:frames}} to a list of two pairs: {{s:\"main.py\"}} at line {{n:12}}, then {{s:\"main.py\"}} at line {{n:5}}. Take the last pair and print its line as {{out:line 5}}.",
    "expected": "line 5",
    "require": {
      "re": /frames\s*\[\s*-1\s*\]/,
      "message": "Take the last frame with frames[-1]."
    },
    "hint": "name, line = frames[-1], then print(f\"line {line}\")."
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "syntax error: a quote left open",
    "ref": {
      "title": "syntax error",
      "text": "Python reads the whole file before it runs anything. A quote left open stops the file at that line.",
      "code": "print(\"beet\")  # two quotes, one pair",
      "line": "Python reads the whole file before it runs anything"
    },
    "lesson": {
      "lead": "A syntax error means python cannot read the line. It stops before any of the program runs.",
      "steps": [
        "Open and close a quote in pairs.",
        "Do not mix a double quote with a single one.",
        "The caret points near the spot it could not read."
      ],
      "code": "bad = 'print(\"beet)'\ntry:\n    compile(bad, \"app.py\", \"exec\")\nexcept SyntaxError as my_frame:\n    print(type(my_frame).__name__, \"line\", my_frame.lineno)\n    print(\"fix -> close the quote\")\n    exec('print(\"beet\")')",
      "output": "SyntaxError line 1\nfix -> close the quote\nbeet",
      "tip": "A syntax error is found before the first line runs. Even an early print does nothing."
    },
    "task": "Set {{v:word}} = {{s:\"beet\"}}. A print call has a quote left open. Write the corrected line so the program prints {{v:word}}.",
    "expected": "beet",
    "require": {
      "re": /(?=[\s\S]*\bword\s*=\s*["']beet["'])(?=[\s\S]*print\s*\([^)\n]*\bword\b[^)\n]*\))/,
      "message": "Set word and print it inside one closed print call."
    },
    "hint": "Set word to \"beet\", then close the quote and the bracket with print(word)."
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "syntax error: a bracket missing",
    "ref": {
      "title": "the caret",
      "text": "The caret ^ under a line marks where python gave up. A bracket opened and never closed is a common cause.",
      "code": "my_cause = int(\"3\")  # one ( and one )",
      "line": "The caret ^ under a line marks where python gave up"
    },
    "lesson": {
      "lead": "Another common syntax error is a bracket that was opened and never closed.",
      "steps": [
        "Count each ( against a ).",
        "The caret marks the spot, not always the cause.",
        "python 3 needs brackets around print."
      ],
      "code": "bad = 'print(\"turnip\"'\ntry:\n    compile(bad, \"app.py\", \"exec\")\nexcept SyntaxError as my_clue:\n    print(type(my_clue).__name__, \"line\", my_clue.lineno)\n    print(\"fix -> close the bracket\")\n    exec('print(\"turnip\")')",
      "output": "SyntaxError line 1\nfix -> close the bracket\nturnip",
      "tip": "print \"hi\" is an old form. In python 3 every call needs its brackets."
    },
    "task": "Set {{v:a}} = {{n:8}} and {{v:b}} = {{n:9}}. A print call is missing its closing bracket: it adds {{v:a}} and {{v:b}}. Write the repaired line so the program prints the sum.",
    "expected": "17",
    "require": {
      "re": /(?=[\s\S]*\ba\s*=\s*8\b)(?=[\s\S]*\bb\s*=\s*9\b)(?=[\s\S]*print\s*\([^)\n]*\ba\b[^)\n]*\+[^)\n]*\bb\b[^)\n]*\))/,
      "message": "Set a and b, then close the bracket after the sum in print."
    },
    "hint": "Set a and b, then close the bracket after the sum: print(a + b)."
  },
  {
    "id": 5,
    "kind": "challenge",
    "title": "two faults, one fix",
    "intro": "No new words. Read an error name and the last frame, then print a fixed line.",
    "task": "Set {{v:report}} = {{s:\"ValueError: bad input\"}} and {{v:frames}} = [[\"app.py\", 4], [\"run.py\", 9], [\"work.py\", 12]]. Print the part before the first colon in lower case. Print the file and line of the last pair. Finish by printing {{s:\"fixed\"}}.",
    "expected": "valueerror\nwork.py 12\nfixed",
    "require": {
      "re": /(?=[\s\S]*\breport\s*=\s*["']ValueError: bad input["'])(?=[\s\S]*\bframes\s*=\s*\[)(?=[\s\S]*\.split\s*\(\s*["']:["']\s*\))(?=[\s\S]*\.lower\s*\(\s*\))(?=[\s\S]*frames\s*\[\s*-1\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Set report and frames, split report at the colon, use lower(), read frames[-1], and print the fixed line."
    },
    "hint": "Split report on \":\", take part 0, lower it, then read frames[-1] and print both parts, then print fixed."
  },
  {
    "id": 6,
    "kind": "lesson",
    "title": "indentation error: a block is missing",
    "ref": {
      "title": "an indented block",
      "text": "After if, for, while, def or try, the next line must be indented. Four spaces is the common choice.",
      "code": "if size > 3:\n    print(\"big\")",
      "line": "After if, for, while, def or try, the next line must be indented"
    },
    "lesson": {
      "lead": "Python uses spaces to see which lines belong inside a block.",
      "steps": [
        "A line that ends with : opens a block.",
        "The next line needs four spaces.",
        "The block ends when the indent goes back."
      ],
      "code": "bad = \"if size > 3:\\nprint('big')\"\ntry:\n    compile(bad, \"app.py\", \"exec\")\nexcept IndentationError as my_patch:\n    print(type(my_patch).__name__, \"line\", my_patch.lineno)\n    print(\"fix -> four spaces under the if\")\nmy_fix = 5\nif my_fix > 3:\n    print(\"big\")",
      "output": "IndentationError line 2\nfix -> four spaces under the if\nbig",
      "tip": "An empty block still needs a line. Write pass when you have nothing to put there yet."
    },
    "task": "Set {{v:slip}} to {{n:2}}. Print {{out:small}} in an indented block when {{v:slip}} is less than {{n:3}}.",
    "expected": "small",
    "require": {
      "re": /if\s+slip\s*<\s*3\s*:\s*\n\s+print/,
      "message": "Indent the print four spaces under the if."
    },
    "hint": "Use if slip < 3: and indent print(\"small\") four spaces under it."
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "indentation error: a space too many",
    "ref": {
      "title": "unexpected indent",
      "text": "A space at the start of a line with no block above it is an unexpected indent. python has nowhere to put that line.",
      "code": "total = 3\nprint(total)",
      "line": "A space at the start of a line with no block above it is an unexpected indent"
    },
    "lesson": {
      "lead": "The other indentation error is a line indented when no block is open.",
      "steps": [
        "Only indent after a line with a colon.",
        "A stray space at the start counts as an indent.",
        "Remove it and the line is back at the top level."
      ],
      "code": "bad = \"total = 3\\n    print(total)\"\ntry:\n    compile(bad, \"app.py\", \"exec\")\nexcept IndentationError as my_check:\n    print(type(my_check).__name__, \"line\", my_check.lineno)\n    print(\"fix -> no spaces at the start\")\ntotal = 3\nprint(total)",
      "output": "IndentationError line 2\nfix -> no spaces at the start\n3",
      "tip": "An editor that shows spaces helps. Two spaces and four spaces do not mix in one block."
    },
    "task": "Set {{v:nums}} to the list {{n:2}}, {{n:4}} and {{n:6}}. Set {{v:total}} to {{n:0}}. Loop over {{v:nums}}. Add each number to {{v:total}} inside the loop, then print the total after the loop with no extra indent: {{out:12}}.",
    "expected": "12",
    "require": {
      "re": /(?=[\s\S]*\bnums\s*=\s*\[\s*2\s*,\s*4\s*,\s*6\s*\])(?=[\s\S]*for\s+\w+\s+in\s+nums\s*:)(?=[\s\S]*(?:total\s*=\s*total\s*\+|total\s*\+=))(?=[\s\S]*print\s*\(\s*total\s*\))/,
      "message": "Loop over the list with for size in [2, 4, 6]:"
    },
    "hint": "Keep total = total + size indented in the loop, then put print(total) at the left edge."
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "tab error",
    "ref": {
      "title": "tabs and spaces",
      "text": "Mixing a tab with spaces in the same block gives TabError. Pick spaces, four per level, and use them everywhere.",
      "code": "def ready():\n    return \"yes\"",
      "line": "Mixing a tab with spaces in the same block gives TabError"
    },
    "lesson": {
      "lead": "A tab looks like spaces on screen, but it is a different character. Python refuses to guess.",
      "steps": [
        "One file: either tabs or spaces, never both.",
        "Four spaces per level is the common choice.",
        "The error names the line where the two meet."
      ],
      "code": "bad = \"if True:\\n\\tx = 1\\n        y = 2\"\ntry:\n    compile(bad, \"app.py\", \"exec\")\nexcept TabError as my_halt:\n    print(type(my_halt).__name__, \"line\", my_halt.lineno)\n    print(\"fix -> four spaces, never tabs\")\n\ndef ready():\n    return \"yes\"\n\nprint(ready())",
      "output": "TabError line 3\nfix -> four spaces, never tabs\nyes",
      "tip": "Most editors can show a tab as a visible mark. Turn that on if this error keeps coming back."
    },
    "task": "Set {{v:word}} = {{s:\"go\"}}. Write a function called ready that returns {{v:word}}. Indent the return line with four spaces, then print the call.",
    "expected": "go",
    "require": {
      "re": /(?=[\s\S]*\bword\s*=\s*["']go["'])(?=[\s\S]*\bdef\s+ready\s*\(\s*\)\s*:\s*\n\s{4}return\s+word)(?=[\s\S]*print\s*\(\s*ready\s*\(\s*\)\s*\))/,
      "message": "Set word, return it from ready with four spaces, then print the call."
    },
    "hint": "Set word to \"go\", write def ready(): with four spaces before return word, then print(ready())."
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "name error",
    "ref": {
      "title": "NameError",
      "text": "python does not know the name. It may be a typo, a missing pair of quotes, or a name made on a later line.",
      "code": "my_hitch = 3\nprint(my_hitch)",
      "line": "Python does not know the name"
    },
    "lesson": {
      "lead": "NameError means python looked for a name and found nothing with that spelling.",
      "steps": [
        "Check the spelling against the line that makes the name.",
        "Text needs quotes. carrot is a name; \"carrot\" is text.",
        "The name must be made before the line that uses it."
      ],
      "code": "name = \"carrot\"\ntry:\n    print(nam)\nexcept NameError as my_snag:\n    print(\"NameError:\", my_snag)\n    print(\"fix ->\", name)",
      "output": "NameError: name 'nam' is not defined\nfix -> carrot",
      "tip": "python runs from the top down. A name made on line 5 is unknown on line 2."
    },
    "task": "Set {{v:crash}} to {{n:8}} and print the value of {{v:crash}} without quotes as {{out:8}}.",
    "expected": "8",
    "require": {
      "re": /print\s*\(\s*crash\s*\)/,
      "message": "Print the name, not the text: print(crash)."
    },
    "hint": "crash = 8, then print(crash) with no quotes."
  },
  {
    "id": 10,
    "kind": "challenge",
    "title": "stock shelf running total",
    "intro": "No new words. Loop over your own crate numbers and keep a running total.",
    "task": "Set {{v:crates}} = [{{n:2}}, {{n:3}}, {{n:4}}, {{n:1}}] and {{v:stock}} = {{n:0}}. Loop over {{v:crates}}: add each crate to {{v:stock}} and print the running stock after {{s:\"stock:\"}}, one line per crate. After the loop print {{s:\"crates:\"}} with len of {{v:crates}}.",
    "expected": "stock: 2\nstock: 5\nstock: 9\nstock: 10\ncrates: 4",
    "require": {
      "re": /(?=[\s\S]*\bcrates\s*=\s*\[)(?=[\s\S]*\bstock\s*=\s*0\b)(?=[\s\S]*for\s+\w+\s+in\s+crates\s*:)(?=[\s\S]*(?:stock\s*\+=|stock\s*=\s*stock\s*\+))(?=[\s\S]*len\s*\(\s*crates\s*\))(?=[\s\S]*stock:)(?=[\s\S]*crates:)(?=[\s\S]*print\s*\()/,
      "message": "Set crates and stock, loop over crates to add each crate and print the running stock, then print crates: with len(crates)."
    },
    "hint": "Loop over crates, add each crate to stock with +=, print(\"stock:\", stock) each turn, then print(\"crates:\", len(crates))."
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "type error: text plus a number",
    "ref": {
      "title": "TypeError",
      "text": "The value has the wrong type for the operation. \"3\" + 1 adds text and a number.",
      "code": "my_stumble = int(\"3\")\nprint(my_stumble + 1)",
      "line": "The value has the wrong type for the operation"
    },
    "lesson": {
      "lead": "TypeError means the type of a value does not fit what you asked it to do.",
      "steps": [
        "Read the types in the message: str and int.",
        "A field from text is text, even when it looks like a number.",
        "Convert with int() or str() before the operation."
      ],
      "code": "my_hiccup = \"3\"\ntry:\n    print(my_hiccup + 1)\nexcept TypeError:\n    print(\"TypeError: str + int\")\n    print(\"fix ->\", int(my_hiccup) + 1)",
      "output": "TypeError: str + int\nfix -> 4",
      "tip": "\"3\" + \"1\" works and gives \"31\". The quotes decide."
    },
    "task": "Set {{v:typo}} to {{s:\"7\"}}. Convert it with {{fn:int}} and print {{v:typo}} plus {{n:2}} as {{out:9}}.",
    "expected": "9",
    "require": {
      "re": /int\s*\(\s*typo\s*\)/,
      "message": "Turn the text into a number with int(typo)."
    },
    "hint": "Turn the text into a number with int(typo), then add 2."
  },
  {
    "id": 12,
    "kind": "lesson",
    "title": "type error: the wrong count",
    "ref": {
      "title": "wrong number of arguments",
      "text": "A function called with too few or too many values gives TypeError. The message says how many it takes.",
      "code": "def greet(my_crack):\n    return f\"hi {my_crack}\"\n\ngreet(\"parsnip\")",
      "line": "A function called with too few or too many values gives TypeError"
    },
    "lesson": {
      "lead": "A function takes a fixed set of values. A call with a different count stops with TypeError.",
      "steps": [
        "Count the values in the def.",
        "Count the values in the call.",
        "The two counts must match, unless the function has a default."
      ],
      "code": "def greet(my_tumble):\n    return f\"hi {my_tumble}\"\n\ntry:\n    print(greet(\"parsnip\", \"fennel\"))\nexcept TypeError:\n    print(\"TypeError: wrong count\")\n    print(\"fix ->\", greet(\"parsnip\"))",
      "output": "TypeError: wrong count\nfix -> hi parsnip",
      "tip": "The message says takes 1 positional argument but 2 were given. The counts are the clue."
    },
    "task": "Write a function {{fn:double}} that takes one number {{v:trace}} and returns {{v:trace}} multiplied by {{n:2}}. Print the call with {{n:5}} as {{out:10}}.",
    "expected": "10",
    "require": {
      "re": /def\s+double\s*\(\s*trace\s*\)/,
      "message": "Write def double(trace)."
    },
    "hint": "def double(trace): return trace * 2, then print(double(5))."
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "value error: a field that is not a number",
    "ref": {
      "title": "ValueError",
      "text": "The type is right but the value is not. int() needs digits, and \"five\" has none.",
      "code": "my_knot = int(\" 5 \".strip())\nprint(my_knot + 1)",
      "line": "The type is right but the value is not"
    },
    "lesson": {
      "lead": "ValueError means the type was fine, but the value could not be used.",
      "steps": [
        "int() takes digits, with an optional minus sign.",
        "Spaces at the ends are fine; a space in the middle is not.",
        "Strip the field before you convert it."
      ],
      "code": "my_scar = \"five\"\ntry:\n    print(int(my_scar))\nexcept ValueError:\n    print(\"ValueError: not digits\")\n    print(\"fix ->\", int(\" 5 \".strip()) + 1)",
      "output": "ValueError: not digits\nfix -> 6",
      "tip": "int(\"5.0\") also fails. Use float() for a decimal."
    },
    "task": "Set {{v:frame}} to {{s:\" 9 \"}}. Remove the spaces with {{fn:strip}}, convert to a number with {{fn:int}}, and print one more than that value as {{out:10}}.",
    "expected": "10",
    "require": {
      "re": /(?=[\s\S]*\.strip\s*\(\s*\))(?=[\s\S]*int\s*\()/,
      "message": "Use int() after strip()."
    },
    "hint": "print(int(frame.strip()) + 1)."
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "value error: the wrong number of fields",
    "ref": {
      "title": "unpacking",
      "text": "Two names on the left need exactly two values on the right.",
      "code": "my_muddle, my_puzzle = line.split(\",\")",
      "line": "Two names on the left need exactly two values on the right"
    },
    "lesson": {
      "lead": "The same error comes from unpacking. Two names need exactly two values.",
      "steps": [
        "Count the names on the left.",
        "Count the items on the right.",
        "A split with one comma gives two items. No comma gives one."
      ],
      "code": "line = \"celery\"\ntry:\n    my_tangle, my_jumble = line.split(\",\")\nexcept ValueError:\n    print(\"ValueError: not enough values\")\n    line = \"celery,3\"\n    my_tangle, my_jumble = line.split(\",\")\nprint(my_tangle, my_jumble)",
      "output": "ValueError: not enough values\ncelery 3",
      "tip": "The message says not enough values to unpack or too many to unpack. Both are a count problem."
    },
    "task": "Set {{v:line}} to {{s:\"cabbage,8\"}}. Unpack it into {{v:clue}} and {{v:cause}} at the comma, then print both on one line as {{out:cabbage 8}}.",
    "expected": "cabbage 8",
    "require": {
      "re": /clue\s*,\s*cause\s*=\s*line\.split\s*\(/,
      "message": "Unpack with clue, cause = line.split(\",\")."
    },
    "hint": "clue, cause = line.split(\",\") then print(clue, cause)."
  },
  {
    "id": 15,
    "kind": "challenge",
    "title": "ticket and price split",
    "intro": "No new words. Clean and convert your own number, then split your own pair.",
    "task": "Set {{v:raw}} = {{s:\" 14 \"}} and {{v:bonus}} = {{n:6}}. Remove the spaces with strip, convert it with int, add {{v:bonus}}, and print the result after {{s:\"total:\"}}. Set {{v:line}} = {{s:\"tile,9\"}}. Unpack it at the comma into {{v:item}} and {{v:amount}}. Print {{v:item}} and {{v:amount}} on one line, then print {{v:item}} with its length.",
    "expected": "total: 20\ntile 9\ntile 4",
    "require": {
      "re": /(?=[\s\S]*\braw\s*=\s*["'] 14 ["'])(?=[\s\S]*\bbonus\s*=\s*6\b)(?=[\s\S]*\bline\s*=\s*["']tile,9["'])(?=[\s\S]*\.strip\s*\(\s*\))(?=[\s\S]*\bint\s*\()(?=[\s\S]*\.split\s*\(\s*["'],["']\s*\))(?=[\s\S]*\bitem\b)(?=[\s\S]*\bamount\b)(?=[\s\S]*total:)(?=[\s\S]*print\s*\()/,
      "message": "Set raw, bonus and line, use strip() before int(), split the line at the comma into item and amount, and print total:, item and amount."
    },
    "hint": "Use int(raw.strip()) plus bonus, split line at the comma into item and amount, then print both and print item with len(item)."
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "index error",
    "ref": {
      "title": "IndexError",
      "text": "A list index counts from 0. A list of three items has indexes 0, 1 and 2.",
      "code": "turnips = [\"squash\", \"pumpkin\"]\nprint(turnips[1])",
      "line": "A list index counts from 0"
    },
    "lesson": {
      "lead": "IndexError means the position is not in the list.",
      "steps": [
        "The first item is 0, not 1.",
        "The last item is len(list) - 1.",
        "An empty list has no index at all."
      ],
      "code": "turnips = [\"squash\", \"pumpkin\", \"bake\"]\ntry:\n    print(turnips[3])\nexcept IndexError as my_riddle:\n    print(\"IndexError:\", my_riddle)\n    print(\"fix ->\", turnips[len(turnips) - 1])",
      "output": "IndexError: list index out of range\nfix -> bake",
      "tip": "The message says list index out of range. It also gives the number you asked for."
    },
    "task": "Make a list called {{v:turnips}} with {{s:\"squash\"}}, {{s:\"pumpkin\"}}, {{s:\"bake\"}} and {{s:\"heat\"}}. Print the last item using {{fn:len}} on {{v:turnips}} and subtracting {{n:1}} as {{out:heat}}.",
    "expected": "heat",
    "require": {
      "re": /len\s*\(\s*turnips\s*\)/,
      "message": "Use len(turnips) - 1 for the last position."
    },
    "hint": "Use turnips[len(turnips) - 1] for the last item."
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "a slice is safe",
    "ref": {
      "title": "a slice is safe",
      "text": "A slice outside the list gives a shorter list, not an error. list[1:9] on two items gives the second one.",
      "code": "leeks[1:9]",
      "line": "A slice outside the list gives a shorter list, not an error"
    },
    "lesson": {
      "lead": "Indexing can fail. Slicing cannot. Too large a slice just gives fewer items.",
      "steps": [
        "A slice takes a range, not one position.",
        "A range past the end stops at the end.",
        "An empty result is a list with nothing in it."
      ],
      "code": "leeks = [\"fennel\"]\ntry:\n    print(leeks[1])\nexcept IndexError:\n    print(\"IndexError: no item at 1\")\nprint(\"slice ->\", leeks[1:], len(leeks[1:]))",
      "output": "IndexError: no item at 1\nslice -> [] 0",
      "tip": "Use a slice for the top few, and an index only when you know the item is there."
    },
    "task": "Set {{v:leeks}} to a list with {{s:\"fennel\"}} and {{s:\"shallot\"}}. Print the slice from position {{n:1}} to the end, then print the length of the slice from position {{n:5}} to the end. Required output: {{out:['shallot']\\n0}}.",
    "expected": "['shallot']\n0",
    "require": {
      "re": /(?=[\s\S]*\bleeks\s*=\s*\[)(?=[\s\S]*\[\s*1\s*:\s*\])(?=[\s\S]*\[\s*5\s*:\s*\])(?=[\s\S]*print\s*\()/,
      "message": "Use the slice leeks[1:] and then leeks[5:]."
    },
    "hint": "Print leeks[1:] then print(len(leeks[5:]))."
  },
  {
    "id": 18,
    "kind": "lesson",
    "title": "key error",
    "ref": {
      "title": "KeyError",
      "text": "A dictionary is read by key. A key that is not there stops the line with KeyError.",
      "code": "row.get(\"size\", 0)",
      "line": "A dictionary is read by key"
    },
    "lesson": {
      "lead": "KeyError means the key you asked for is not in the dictionary.",
      "steps": [
        "Check the spelling of the key.",
        "The key may only be in some records.",
        "get(key, default) gives a value when the key is missing."
      ],
      "code": "my_glitch = {\"name\": \"kale\"}\ntry:\n    print(my_glitch[\"size\"])\nexcept KeyError as main_fault:\n    print(\"KeyError:\", main_fault)\n    print(\"fix ->\", my_glitch.get(\"size\", 0))",
      "output": "KeyError: 'size'\nfix -> 0",
      "tip": "The message shows the missing key in quotes. That is the exact text python looked for."
    },
    "task": "Set {{v:patch}} to a dictionary with {{s:\"name\"}} set to {{s:\"pepper\"}}. Print the value for {{s:\"size\"}} using {{fn:get}} with a default of {{n:9}} as {{out:9}}.",
    "expected": "9",
    "require": {
      "re": /\.get\s*\(/,
      "message": "Use patch.get(\"size\", 9)."
    },
    "hint": "Use patch.get(\"size\", 9)."
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "test the key first",
    "ref": {
      "title": "test before you read",
      "text": "name in row answers True or False. Test it, then read the key only when it is there.",
      "code": "if \"size\" in row:\n    print(row[\"size\"])",
      "line": "Name in row answers True or False"
    },
    "lesson": {
      "lead": "When a missing key needs a different answer, test it before you read.",
      "steps": [
        "in works on the keys of a dictionary.",
        "Put the read inside an if.",
        "Give the other case an else."
      ],
      "code": "row = {\"name\": \"tomato\"}\ntry:\n    print(row[\"size\"])\nexcept KeyError:\n    print(\"KeyError: key not there\")\n    if \"size\" in row:\n        print(row[\"size\"])\n    else:\n        print(\"fix -> no size\")",
      "output": "KeyError: key not there\nfix -> no size",
      "tip": "The test is on the key, not the value. \"name\" in row is True."
    },
    "task": "Set {{v:guard}} to a dictionary with {{s:\"name\"}} set to {{s:\"tomato\"}}. If {{s:\"size\"}} is in {{v:guard}}, print its value; otherwise print {{out:no size}}.",
    "expected": "no size",
    "require": {
      "re": /in\s+guard/,
      "message": "Test the key with \"size\" in guard."
    },
    "hint": "Test \"size\" in guard, print guard[\"size\"] when true, else print(\"no size\")."
  },
  {
    "id": 20,
    "kind": "challenge",
    "title": "tins slice and missing key",
    "intro": "No new words. Your own list and label, read safely with len() and get().",
    "task": "Set {{v:tins}} = [{{s:\"pea\"}}, {{s:\"corn\"}}, {{s:\"mint\"}}, {{s:\"kale\"}}, {{s:\"beet\"}}, {{s:\"sage\"}}, {{s:\"dill\"}}] and {{v:label}} = {{s:\"pantry\"}}. Print the last tin using len minus one. Print a safe slice from position {{n:6}} to the end. Set {{v:record}} = {\"label\": {{v:label}}}. Print the value of the missing key {{s:\"weight\"}} with get and default {{n:-1}}, then print {{s:\"label:\"}} with the label.",
    "expected": "dill\n['dill']\n-1\nlabel: pantry",
    "require": {
      "re": /(?=[\s\S]*\btins\s*=\s*\[)(?=[\s\S]*\blabel\s*=\s*["']pantry["'])(?=[\s\S]*len\s*\(\s*tins\s*\)\s*-\s*1)(?=[\s\S]*tins\s*\[\s*6\s*:\s*\])(?=[\s\S]*\brecord\s*=\s*\{)(?=[\s\S]*\.get\s*\(\s*["']weight["']\s*,\s*-1\s*\))(?=[\s\S]*label:)(?=[\s\S]*print\s*\()/,
      "message": "Set tins and label, use tins[len(tins) - 1] for the last tin and tins[6:] for the slice, then use record.get(\"weight\", -1) and print label:."
    },
    "hint": "Print tins[len(tins) - 1] and tins[6:], build record with label, print record.get(\"weight\", -1), then print(\"label:\", label)."
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "attribute error: no such method",
    "ref": {
      "title": "AttributeError",
      "text": "An attribute is a name after a dot. The type decides which ones exist.",
      "code": "name = \"chard\"\nprint(name.lower())",
      "line": "An attribute is a name after a dot"
    },
    "lesson": {
      "lead": "AttributeError means the object has no attribute with that name.",
      "steps": [
        "Read the type in the message: str, list, int.",
        "Look at what that type can do.",
        "A method on the wrong type is not there at all."
      ],
      "code": "beets = \"chard\"\ntry:\n    beets.append(\"aubergine\")\nexcept AttributeError:\n    print(\"AttributeError: str has no append\")\n    beets = [\"chard\"]\n    beets.append(\"aubergine\")\nprint(\"fix ->\", beets)",
      "output": "AttributeError: str has no append\nfix -> ['chard', 'aubergine']",
      "tip": "The message says str object has no attribute append. The fix is a list, not a new method."
    },
    "task": "Make a list called {{v:beets}} with {{s:\"bake\"}}. Add {{s:\"chard\"}} with {{fn:append}}, then print the list as {{out:['bake', 'chard']}}.",
    "expected": "['bake', 'chard']",
    "require": {
      "re": /\.append\s*\(/,
      "message": "Add the second name with beets.append()."
    },
    "hint": "beets = [\"bake\"], then beets.append(\"chard\") and print(beets)."
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "attribute error: none has nothing",
    "ref": {
      "title": "None has no attributes",
      "text": "A function with no return gives None. None has no methods, so a dot on it gives AttributeError.",
      "code": "def add(a, b):\n    return a + b",
      "line": "A function with no return gives None"
    },
    "lesson": {
      "lead": "The most common attribute error is a dot on None. It usually means a function forgot to return.",
      "steps": [
        "A function with no return gives None.",
        "None has no methods and no keys.",
        "Return the value from the function."
      ],
      "code": "def add(a, b):\n    main_typo = a + b\n\nmain_crash = add(1, 2)\ntry:\n    print(main_crash + 1)\nexcept TypeError:\n    print(\"TypeError: result is None\")\n    print(\"fix -> return a + b\")\n\ndef fixed(a, b):\n    return a + b\n\nprint(fixed(1, 2) + 1)",
      "output": "TypeError: result is None\nfix -> return a + b\n4",
      "tip": "print(add(1, 2)) and watch for None. That is the clue."
    },
    "task": "Write a function {{fn:add}} that takes {{v:a}} and {{v:b}} and returns their sum. Print the call with {{n:4}} and {{n:5}} as {{out:9}}.",
    "expected": "9",
    "require": {
      "re": /return\s+a\s*\+\s*b/,
      "message": "Return the sum from the function."
    },
    "hint": "def add(a, b): return a + b, then print(add(4, 5))."
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "zero division error",
    "ref": {
      "title": "ZeroDivisionError",
      "text": "Dividing by zero stops the line. Test the divisor before the division.",
      "code": "if people > 0:\n    each = total / people",
      "line": "Dividing by zero stops the line"
    },
    "lesson": {
      "lead": "ZeroDivisionError means the bottom of a division was 0.",
      "steps": [
        "Test the divisor first.",
        "If it is 0, choose a safe answer or skip the line.",
        "The test matters more than the message."
      ],
      "code": "main_trace = 10\npeople = 0\ntry:\n    print(main_trace / people)\nexcept ZeroDivisionError:\n    print(\"ZeroDivisionError: bottom is 0\")\n    print(\"fix -> test people first\")",
      "output": "ZeroDivisionError: bottom is 0\nfix -> test people first",
      "tip": "// and % by zero fail the same way. Every division needs the test."
    },
    "task": "Set {{v:check}} to {{n:24}} and {{v:people}} to {{n:0}}. If {{v:people}} is more than {{n:0}}, print {{v:check}} divided by {{v:people}}; otherwise print {{out:nobody to pay}}.",
    "expected": "nobody to pay",
    "require": {
      "re": /if\s+people/,
      "message": "Test people before the division."
    },
    "hint": "if people > 0: print(check / people) else: print(\"nobody to pay\")."
  },
  {
    "id": 24,
    "kind": "lesson",
    "title": "zero division error: the empty average",
    "ref": {
      "title": "the empty average",
      "text": "total / len(rows) fails when rows is empty, because len is 0. Test the list first.",
      "code": "if rows:\n    print(total / len(rows))",
      "line": "Total / len(rows) fails when rows is empty, because len is 0"
    },
    "lesson": {
      "lead": "An average of nothing divides by zero. A list can be empty more often than you think.",
      "steps": [
        "len([]) is 0.",
        "Test the list before you divide.",
        "Say no rows instead of a number."
      ],
      "code": "rows = []\ntotal = 0\ntry:\n    print(total / len(rows))\nexcept ZeroDivisionError:\n    print(\"ZeroDivisionError: len is 0\")\n    print(\"fix -> test the list first\")",
      "output": "ZeroDivisionError: len is 0\nfix -> test the list first",
      "tip": "The same test protects a filter that found nothing."
    },
    "task": "Set {{v:trap}} to an empty list and {{v:catch}} to {{n:12}}. If {{v:trap}} has items, print the average; otherwise print {{out:no rows}}.",
    "expected": "no rows",
    "require": {
      "re": /if\s+(not\s+trap|trap)\s*:/,
      "message": "Test the list with if trap: or if not trap:"
    },
    "hint": "if trap: print(catch / len(trap)) else: print(\"no rows\")."
  },
  {
    "id": 25,
    "kind": "challenge",
    "title": "empty marks and jar count",
    "intro": "No new words. Test an empty list, then read the last of your own jars.",
    "task": "Set {{v:marks}} = [] and {{v:jars}} = [{{s:\"pea\"}}, {{s:\"corn\"}}, {{s:\"beet\"}}]. If {{v:marks}} has items, print {{s:\"average:\"}} with the sum divided by the length; otherwise print {{s:\"no marks\"}}. Print the last jar using len minus one, then print how many jars there are after {{s:\"jars:\"}}.",
    "expected": "no marks\nbeet\njars: 3",
    "require": {
      "re": /(?=[\s\S]*\bmarks\s*=\s*\[\s*\])(?=[\s\S]*\bjars\s*=\s*\[)(?=[\s\S]*if\s+(?:not\s+)?marks\s*:)(?=[\s\S]*\bsum\s*\(\s*marks\s*\))(?=[\s\S]*len\s*\(\s*jars\s*\)\s*-\s*1)(?=[\s\S]*average:)(?=[\s\S]*no marks)(?=[\s\S]*jars:)(?=[\s\S]*print\s*\()/,
      "message": "Set marks and jars, test if marks:, use sum(marks) and len for the average, then use len(jars) - 1 for the last jar and print jars:."
    },
    "hint": "Test if marks:, print average: sum(marks) / len(marks) or no marks, then print the last jar with len(jars) - 1 and print(\"jars:\", len(jars))."
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "file not found error",
    "ref": {
      "title": "FileNotFoundError",
      "text": "open() needs the file to be there. The message gives the path it tried.",
      "code": "try:\n    handle = open(\"data.txt\")\nexcept FileNotFoundError:\n    print(\"no file\")",
      "line": "Open() needs the file to be there"
    },
    "lesson": {
      "lead": "FileNotFoundError means the path does not point to a file.",
      "steps": [
        "Read the path in the message.",
        "Check the spelling and the folder.",
        "Catch it when the file may be missing."
      ],
      "code": "try:\n    handle = open(\"missing/data.txt\")\nexcept FileNotFoundError as main_cause:\n    print(\"FileNotFoundError:\", main_cause.filename)\n    print(\"fix -> check the path first\")",
      "output": "FileNotFoundError: missing/data.txt\nfix -> check the path first",
      "tip": "The path is relative to where the program runs, not to where the file was written."
    },
    "task": "Set {{v:missing_file}} to {{s:\"notes.txt\"}} and {{v:reply}} to {{s:\"no notes file\"}}. Try to open {{v:missing_file}}. When the file is not there, print {{v:reply}}.",
    "expected": "no notes file",
    "require": {
      "re": /(?=[\s\S]*open\s*\(\s*missing_file\s*\))(?=[\s\S]*except\s+FileNotFoundError)(?=[\s\S]*print\s*\()/,
      "message": "Catch the error with except FileNotFoundError."
    },
    "hint": "try: handle = open(\"notes.txt\") except FileNotFoundError: print(\"no notes file\")."
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "module not found error",
    "ref": {
      "title": "ModuleNotFoundError",
      "text": "import needs a module with that exact name. A typo, or a package that is not installed, gives this error.",
      "code": "import json\nfrom json import dumps",
      "line": "Import needs a module with that exact name"
    },
    "lesson": {
      "lead": "ModuleNotFoundError means python found no module with the name after import.",
      "steps": [
        "Check the spelling of the module.",
        "The modules in the standard library need no install.",
        "A package you install must be in the place python runs."
      ],
      "code": "try:\n    import jsn\nexcept ModuleNotFoundError:\n    print(\"ModuleNotFoundError: jsn\")\n    import json\n    print(\"fix ->\", json.dumps({\"name\": \"leek\"}))",
      "output": "ModuleNotFoundError: jsn\nfix -> {\"name\": \"leek\"}",
      "tip": "The message says No module named 'jsn'. The name in quotes is the one it looked for."
    },
    "task": "Make a dictionary called {{v:record}} with {{s:\"name\"}} set to {{s:\"courgette\"}}. Import {{fn:json}} and print the result of {{fn:json.dumps}} on {{v:record}} as {{out:{\"name\": \"courgette\"} }}.",
    "expected": "{\"name\": \"courgette\"}",
    "require": {
      "re": /(?=[\s\S]*\brecord\s*=\s*\{[^}]*["']name["']\s*:\s*["']courgette["'])(?=[\s\S]*import\s+json)(?=[\s\S]*json\.dumps\s*\(\s*record\s*\))(?=[\s\S]*print\s*\()/,
      "message": "Start with import json."
    },
    "hint": "Write record = {\"name\": \"courgette\"}, import json, then print(json.dumps(record))."
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "try and except",
    "ref": {
      "title": "try and except",
      "text": "Put the line that may fail in try. Put the answer in except, with the error name.",
      "code": "try:\n    main_trap = int(text)\nexcept ValueError:\n    main_trap = 0",
      "line": "Put the line that may fail in try"
    },
    "lesson": {
      "lead": "try and except keeps a program going when one line fails.",
      "steps": [
        "Put the risky line inside try.",
        "Name the error after except.",
        "Give a safe value in the block."
      ],
      "code": "main_guard = \"many\"\ntry:\n    main_check = int(main_guard)\nexcept ValueError:\n    print(\"ValueError: many is not a number\")\n    main_check = 0\nprint(\"fix -> size\", main_check)",
      "output": "ValueError: many is not a number\nfix -> size 0",
      "tip": "Keep the try block small. One line is easier to reason about than ten."
    },
    "task": "Set {{v:halt}} to {{s:\"seven\"}}. Try to convert it with {{fn:int}}; on {{fn:ValueError}}, set {{v:snag}} to {{n:-1}}. Print {{v:snag}} as {{out:-1}}.",
    "expected": "-1",
    "require": {
      "re": /try\s*:[\s\S]*except\s+ValueError/,
      "message": "Use try and except ValueError."
    },
    "hint": "try: snag = int(halt) except ValueError: snag = -1, then print(snag)."
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "one error at a time",
    "ref": {
      "title": "catch one error",
      "text": "except ValueError catches ValueError only. A TypeError or a NameError goes straight past it.",
      "code": "try:\n    main_hiccup = int(text)\nexcept ValueError:\n    main_hiccup = 0",
      "line": "Except ValueError catches ValueError only"
    },
    "lesson": {
      "lead": "The name after except matters. It does not catch everything.",
      "steps": [
        "Match the error name to the line inside try.",
        "A different error is not caught.",
        "A bare except catches all errors, and hides bugs."
      ],
      "code": "main_halt = \"5\"\ntry:\n    main_snag = int(main_halt)\nexcept ValueError:\n    main_snag = 0\nprint(\"size ->\", main_snag)\n\ntry:\n    main_snag + \"x\"\nexcept TypeError:\n    print(\"TypeError is not caught above\")",
      "output": "size -> 5\nTypeError is not caught above",
      "tip": "Use the exact error name from the traceback. The last line tells you which one."
    },
    "task": "Set {{v:fix}} to {{s:\"8\"}}. Try converting {{v:fix}} with {{fn:int}}, catch only {{fn:ValueError}} and set {{v:hitch}} to {{n:0}} in the except block, then print {{v:hitch}} as {{out:8}}.",
    "expected": "8",
    "require": {
      "re": /except\s+ValueError\s*:/,
      "message": "Name the error: except ValueError:"
    },
    "hint": "try: hitch = int(fix) except ValueError: hitch = 0, then print(hitch)."
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "bad score skipped json",
    "intro": "No new words. Skip your own bad mark with try, then save a JSON summary.",
    "task": "Set {{v:scores}} = [{{s:\"18\"}}, {{s:\"n/a\"}}, {{s:\"24\"}}] and {{v:team}} = {{s:\"owls\"}}. Loop over {{v:scores}} and try to add int of each mark to {{v:total}} that starts at {{n:0}}. On ValueError print {{s:\"skip\"}} and the mark. After the loop print {{s:\"total:\"}} with {{v:total}}. Then import {{v:json}} and print json.dumps of a dictionary with \"team\" set to {{v:team}} and \"total\" set to {{v:total}}.",
    "expected": "skip n/a\ntotal: 42\n{\"team\": \"owls\", \"total\": 42}",
    "require": {
      "re": /(?=[\s\S]*\bscores\s*=\s*\[)(?=[\s\S]*\bteam\s*=\s*["']owls["'])(?=[\s\S]*except\s+ValueError)(?=[\s\S]*import\s+json)(?=[\s\S]*json\.dumps\s*\()(?=[\s\S]*skip)(?=[\s\S]*total:)(?=[\s\S]*print\s*\()/,
      "message": "Set scores and team, catch ValueError around int(), print skip and the mark, then import json and use json.dumps."
    },
    "hint": "Loop over scores, add int(mark) inside try, print skip and mark on ValueError, then print total and json.dumps of the dictionary."
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "more than one except",
    "ref": {
      "title": "more than one except",
      "text": "One try can have several except blocks. Each one names a different error.",
      "code": "try:\n    main_wobble = int(text)\nexcept ValueError:\n    main_wobble = 0\nexcept TypeError:\n    main_wobble = 0",
      "line": "One try can have several except blocks"
    },
    "lesson": {
      "lead": "Different errors can need different answers. Give each one its own except.",
      "steps": [
        "One try, then one except per error.",
        "Python uses the first block that matches.",
        "The order matters when one error is a kind of another."
      ],
      "code": "text = None\ntry:\n    main_tumble = int(text)\nexcept ValueError:\n    print(\"ValueError: not a number\")\nexcept TypeError:\n    print(\"TypeError: not text\")\n    print(\"fix -> size 0\")",
      "output": "TypeError: not text\nfix -> size 0",
      "tip": "int(None) is TypeError, not ValueError. Both can come from the same line."
    },
    "task": "Set {{v:hiccup}} to None. Try converting it with {{fn:int}}. Add one {{fn:except}} block for {{fn:ValueError}} that prints a message about a bad number, and one for {{fn:TypeError}} that prints the message shown here: {{out:missing text}}.",
    "expected": "missing text",
    "require": {
      "re": /(?=[\s\S]*except\s+ValueError)(?=[\s\S]*except\s+TypeError)/,
      "message": "Add a second block: except TypeError:"
    },
    "hint": "Run int(hiccup) in a try; add except ValueError with one message and except TypeError with print(\"missing text\")."
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "one except for two errors",
    "ref": {
      "title": "one except, two errors",
      "text": "except (ValueError, TypeError): catches either one with the same answer.",
      "code": "try:\n    main_scar = int(text)\nexcept (ValueError, TypeError):\n    main_scar = 0",
      "line": "Except (ValueError, TypeError): catches either one with the same answer"
    },
    "lesson": {
      "lead": "When two errors need the same answer, put both names in brackets after one except.",
      "steps": [
        "Write except with a tuple of names.",
        "A comma separates the names.",
        "The brackets are round."
      ],
      "code": "main_crack = None\ntry:\n    main_dent = int(main_crack)\nexcept (ValueError, TypeError):\n    print(\"caught ValueError or TypeError\")\n    main_dent = 0\nprint(\"fix -> size\", main_dent)",
      "output": "caught ValueError or TypeError\nfix -> size 0",
      "tip": "A tuple of one name needs a comma: (ValueError,). Without it, the brackets are just grouping."
    },
    "task": "Set {{v:stumble}} to None. Convert it with {{fn:int}} inside a try block. Catch {{fn:ValueError}} and {{fn:TypeError}} together in one except block, set {{v:tumble}} to {{n:9}}, then print {{v:tumble}} as {{out:9}}.",
    "expected": "9",
    "require": {
      "re": /(?=[\s\S]*\bstumble\s*=\s*None)(?=[\s\S]*try\s*:)(?=[\s\S]*int\s*\(\s*stumble\s*\))(?=[\s\S]*except\s*\(\s*ValueError\s*,\s*TypeError\s*\))(?=[\s\S]*tumble\s*=\s*9)(?=[\s\S]*print\s*\(\s*tumble\s*\))/,
      "message": "Put both names in one tuple: except (ValueError, TypeError):"
    },
    "hint": "Use except (ValueError, TypeError): with tumble = 9, then print(tumble)."
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "else after try",
    "ref": {
      "title": "else",
      "text": "else runs only when try finished with no error.",
      "code": "try:\n    main_muddle = int(text)\nexcept ValueError:\n    main_muddle = 0\nelse:\n    print(\"a number\")",
      "line": "Else runs only when try finished with no error"
    },
    "lesson": {
      "lead": "else is the no-error path. It keeps the success lines out of try.",
      "steps": [
        "try holds the risky line only.",
        "except holds the failure answer.",
        "else holds the work that needs the result."
      ],
      "code": "for main_tangle in [\"5\", \"five\"]:\n    try:\n        main_jumble = int(main_tangle)\n    except ValueError:\n        main_jumble = 0\n        print(main_tangle, \"-> ValueError, size 0\")\n    else:\n        print(main_tangle, \"-> else ran, size\", main_jumble)",
      "output": "5 -> else ran, size 5\nfive -> ValueError, size 0",
      "tip": "else does not catch errors. An error there is not caught by the except above it."
    },
    "task": "Set {{v:wobble}} to {{s:\"7\"}}. Try converting it with {{fn:int}}. On {{fn:ValueError}} set {{v:crack}} to {{n:0}}; in an else block print {{out:a number: 7}} using {{v:crack}}.",
    "expected": "a number: 7",
    "require": {
      "re": /else\s*:/,
      "message": "Add an else block for the good value."
    },
    "hint": "Add else: print(f\"a number: {crack}\") after the except block."
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "finally",
    "ref": {
      "title": "finally",
      "text": "finally runs after try, with or without an error.",
      "code": "try:\n    raw_slip = int(text)\nexcept ValueError:\n    raw_slip = 0\nfinally:\n    print(\"done\")",
      "line": "Finally runs after try, with or without an error"
    },
    "lesson": {
      "lead": "finally is the line that always runs. It is the place to close a file or say the work is over.",
      "steps": [
        "It runs after the try block.",
        "It runs after an except too.",
        "It runs even when an error is not caught."
      ],
      "code": "main_riddle = \"x\"\ntry:\n    raw_fault = int(main_riddle)\nexcept ValueError:\n    print(\"ValueError: x is not a number\")\n    raw_fault = 0\nfinally:\n    print(\"finally: done\")",
      "output": "ValueError: x is not a number\nfinally: done",
      "tip": "finally does not hide the error. A new error still moves up after the finally block."
    },
    "task": "Set {{v:dent}} = {{s:\"oops\"}} and {{v:scar}} = {{n:0}} and {{v:note}} = {{s:\"finished\"}}. Try converting {{v:dent}} with int; on ValueError set {{v:scar}} to {{n:0}}. Add a finally block that prints {{v:note}}.",
    "expected": "finished",
    "require": {
      "re": /(?=[\s\S]*\bdent\s*=\s*["']oops["'])(?=[\s\S]*\bscar\s*=\s*0\b)(?=[\s\S]*\bnote\s*=\s*["']finished["'])(?=[\s\S]*try\s*:)(?=[\s\S]*int\s*\(\s*dent\s*\))(?=[\s\S]*except\s+ValueError)(?=[\s\S]*scar\s*=\s*0)(?=[\s\S]*finally\s*:\s*\n\s*print\s*\()/,
      "message": "Set dent, scar and note, use try with int(dent), catch ValueError and print note in finally."
    },
    "hint": "Set dent, scar and note, use try with int(dent), set scar to 0 on ValueError, then finally print(note)."
  },
  {
    "id": 35,
    "kind": "challenge",
    "title": "bad entry then else finally",
    "intro": "No new words. Try, catch, else and finally with your own number text.",
    "task": "Set {{v:entry}} = None. Try converting {{v:entry}} with int; catch ValueError and TypeError together in one except block and print {{s:\"not a number\"}}. Set {{v:text}} = {{s:\"7\"}}. In a second try, convert {{v:text}} and print {{s:\"ready\"}} with the number inside an else block. Add a finally block to the second try that prints {{s:\"check done\"}}.",
    "expected": "not a number\nready 7\ncheck done",
    "require": {
      "re": /(?=[\s\S]*\bentry\s*=\s*None)(?=[\s\S]*\btext\s*=\s*["']7["'])(?=[\s\S]*except\s*\(\s*ValueError\s*,\s*TypeError\s*\))(?=[\s\S]*else\s*:)(?=[\s\S]*finally\s*:)(?=[\s\S]*not a number)(?=[\s\S]*ready)(?=[\s\S]*check done)(?=[\s\S]*print\s*\()/,
      "message": "Catch ValueError and TypeError together, set text, then use else and finally blocks with the ready and check done lines."
    },
    "hint": "Use except (ValueError, TypeError), then a second try with else printing ready and the number and finally printing check done."
  },
  {
    "id": 36,
    "kind": "lesson",
    "title": "raise your own error",
    "ref": {
      "title": "raise",
      "text": "raise stops the line with the error you name. Add a message so the next reader knows why.",
      "code": "if size < 0:\n    raise ValueError(\"size cannot be negative\")",
      "line": "Raise stops the line with the error you name"
    },
    "lesson": {
      "lead": "Some values are wrong even though python accepts them. raise stops the program and says why.",
      "steps": [
        "Test the value.",
        "raise the error that fits: ValueError for a bad value.",
        "Write a short message in brackets."
      ],
      "code": "size = -2\ntry:\n    if size < 0:\n        raise ValueError(\"size cannot be negative\")\nexcept ValueError as raw_crash:\n    print(\"ValueError:\", raw_crash)\n    print(\"fix -> size = 0\")",
      "output": "ValueError: size cannot be negative\nfix -> size = 0",
      "tip": "raise without a name re-raises the error you are handling."
    },
    "task": "Set {{v:knot}} to {{n:-5}}. In a try block, raise a {{fn:ValueError}} with the message {{s:\"size must be at least zero\"}} when {{v:knot}} is less than {{n:0}}. Catch it as {{v:err}} and print the message as {{out:size must be at least zero}}.",
    "expected": "size must be at least zero",
    "require": {
      "re": /raise\s+ValueError\s*\(/,
      "message": "Raise the error with a message: raise ValueError(...)."
    },
    "hint": "raise ValueError(\"size must be at least zero\") inside try, then except ValueError as err: print(err)."
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "your own error class",
    "ref": {
      "title": "a custom error",
      "text": "A custom error is a class that inherits from Exception. Its name says what went wrong.",
      "code": "class TooBig(Exception):\n    pass\n\nraise TooBig(\"size is too big\")",
      "line": "A custom error is a class that inherits from Exception"
    },
    "lesson": {
      "lead": "When no built-in error fits, make one. A class with the name of the problem is enough.",
      "steps": [
        "Make a class that inherits from Exception.",
        "Use pass for an empty body.",
        "raise it and catch it by its own name."
      ],
      "code": "class TooBig(Exception):\n    pass\n\ntry:\n    raise TooBig(\"size is too big\")\nexcept TooBig as raw_frame:\n    print(\"TooBig:\", raw_frame)\n    print(\"fix -> size = 10\")",
      "output": "TooBig: size is too big\nfix -> size = 10",
      "tip": "Catch the custom name, not Exception, so other errors still show."
    },
    "task": "Set {{v:message}} = {{s:\"too big\"}}. Make your own error class that inherits from Exception. Raise it with {{v:message}} inside a try block, catch it as {{v:err}}, and print the message with print.",
    "expected": "too big",
    "require": {
      "re": /(?=[\s\S]*\bmessage\s*=\s*["']too big["'])(?=[\s\S]*class\s+\w+\s*\(\s*Exception\s*\))(?=[\s\S]*raise\s+\w+\s*\([^)]*\bmessage\b)(?=[\s\S]*except\s+\w+\s+as\s+err)(?=[\s\S]*print\s*\()/,
      "message": "Set message, define an Exception subclass, raise it with message, catch it as err, and print the message."
    },
    "hint": "Write class TooBig(Exception): pass, set message, then try: raise TooBig(message) except TooBig as err: print(err)."
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "assert",
    "ref": {
      "title": "assert",
      "text": "assert test, message stops the program when the test is False. Use it for a fact that must be true.",
      "code": "assert size > 0, \"size must be positive\"",
      "line": "Assert test, message stops the program when the test is False"
    },
    "lesson": {
      "lead": "assert is a one-line check. It is raise with a test in front.",
      "steps": [
        "Write assert, then the test.",
        "Add a comma and a message.",
        "It does nothing when the test is True."
      ],
      "code": "size = 0\ntry:\n    assert size > 0, \"size must be > 0\"\nexcept AssertionError as raw_cause:\n    print(\"AssertionError:\", raw_cause)\n    print(\"fix -> size =\", 3)",
      "output": "AssertionError: size must be > 0\nfix -> size = 3",
      "tip": "assert can be turned off when python runs with -O. Keep the checks that guard real data as if and raise."
    },
    "task": "Set {{v:tangle}} to {{n:5}}. Add an assert that {{v:tangle}} is greater than {{n:0}} with the message {{s:\"size must be positive\"}}, then print {{out:checked}}.",
    "expected": "checked",
    "require": {
      "re": /assert\s+tangle\s*>\s*0/,
      "message": "Write assert tangle > 0 with the message."
    },
    "hint": "assert tangle > 0, \"size must be positive\" then print(\"checked\")."
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "debug with print and type",
    "ref": {
      "title": "print and type",
      "text": "Print the value and its type at the door of the function. __name__ gives the type as a word.",
      "code": "print(size, type(size).__name__)",
      "line": "Print the value and its type at the door of the function"
    },
    "lesson": {
      "lead": "Two small tools find most bugs: print the value, and look at its type.",
      "steps": [
        "Print the value just before the line that fails.",
        "Print the type as well.",
        "Remove the prints when the line works."
      ],
      "code": "raw_fix = \"3\"\nprint(\"before:\", raw_fix, type(raw_fix).__name__)\ntry:\n    print(raw_fix + 1)\nexcept TypeError:\n    print(\"TypeError: str + int\")\n    raw_fix = int(raw_fix)\nprint(\"after:\", raw_fix, type(raw_fix).__name__)",
      "output": "before: 3 str\nTypeError: str + int\nafter: 3 int",
      "tip": "type(x) shows <class 'str'>. __name__ gives just str, which is easier to read."
    },
    "task": "Set {{v:answer}} = {{s:\"12\"}}. Print {{v:answer}} and its type name from type({{v:answer}}).__name__ on one line, then convert it with int, store it in {{v:number}}, and print {{v:number}} and its type name on the next line.",
    "expected": "12 str\n12 int",
    "hint": "Set answer, print(answer, type(answer).__name__), convert with int(answer), then print(number, type(number).__name__).",
    "intro": "Pick your own number text and show its type before and after conversion.",
    "require": {
      "re": /(?=[\s\S]*\banswer\s*=\s*["']12["'])(?=[\s\S]*type\s*\(\s*answer\s*\)\s*\.__name__)(?=[\s\S]*\bnumber\s*=\s*int\s*\(\s*answer\s*\))(?=[\s\S]*type\s*\(\s*number\s*\)\s*\.__name__)(?=[\s\S]*print\s*\()/,
      "message": "Set answer, print it with type(answer).__name__, convert it with int into number, and print number with its type name."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "parcel audit exit",
    "intro": "One errors task. Your own lines, try blocks, json-free audit and assert.",
    "task": "Set {{v:lines}} = [{{s:\"soap,5\"}}, {{s:\"glue,x\"}}, {{s:\"tape,3\"}}, {{s:\"pen\"}}] and {{v:total}} = {{n:0}}. Loop over {{v:lines}}: try to split each line at the comma into item and qty and convert qty with int; add each good qty to {{v:total}}, and on ValueError print {{s:\"bad line:\"}} with the line. After the loop print {{s:\"total:\"}} with {{v:total}}. Then set {{v:box}} = {\"item\": {{s:\"soap\"}}}. Try to read \"qty\" from {{v:box}}; on KeyError print {{s:\"missing qty\"}}, and in a finally block print {{s:\"audit done\"}}. Finally use an assert that {{v:total}} is above {{n:0}} with a message of your choice and print {{s:\"checked\"}}.",
    "expected": "bad line: glue,x\nbad line: pen\ntotal: 8\nmissing qty\naudit done\nchecked",
    "require": {
      "re": /(?=[\s\S]*\blines\s*=\s*\[)(?=[\s\S]*\btotal\s*=\s*0\b)(?=[\s\S]*\bbox\s*=\s*\{)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*except\s+KeyError)(?=[\s\S]*finally\s*:)(?=[\s\S]*\bassert\s+total\s*(?:>\s*0|>=\s*1))(?=[\s\S]*box\s*\[\s*["']qty["']\s*\])(?=[\s\S]*bad line:)(?=[\s\S]*total:)(?=[\s\S]*missing qty)(?=[\s\S]*audit done)(?=[\s\S]*checked)(?=[\s\S]*print\s*\()/,
      "message": "Catch ValueError for bad lines, catch KeyError with finally, then assert that total is above zero and print the labels."
    },
    "hint": "Catch ValueError for bad lines, catch KeyError with finally, then assert that total is above zero and print checked."
  }
];
