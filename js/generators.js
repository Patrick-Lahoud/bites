// Generators and Big Data: yield, lazy pipelines, files, chunks and safe tests.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Generators and Big Data reference tab.


export const GEN_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a big list is built first",
    "ref": {
      "title": "list in memory",
      "text": "A loop that appends to a list builds the whole list first. Every value sits in memory at the same time.",
      "code": "hum = []\nfor n in range(6):\n    hum.append(n * n)\nprint(hum)\nprint(\"len:\", len(hum))",
      "line": "A loop that appends to a list builds the whole list first"
    },
    "lesson": {
      "lead": "When a loop appends to a list, Python holds every value at once. For a small list that is fine. For a very big file, building the whole list first can use too much memory.",
      "steps": [
        "Start with an empty list.",
        "Loop over a small range and append a value each time.",
        "Print the list and its length."
      ],
      "code": "whistle = []\nfor n in range(6):\n    whistle.append(n * n)\nprint(whistle)\nprint(\"len:\", len(whistle))\nprint(\"built all at once\")",
      "tip": "The entire list exists before the next line runs. For small data that is fine; for big data it is the cost.",
      "output": "[0, 1, 4, 9, 16, 25]\nlen: 6\nbuilt all at once"
    },
    "task": "Make an empty list called {{v:cubes}}. Set {{v:count}} to {{n:5}}. Loop over {{v:n}} in {{fn:range}} of {{v:count}} and append n cubed to {{v:cubes}}. Print {{v:cubes}}, print {{s:\"len:\"}} with its length, and print {{s:\"built first\"}}.\nThe output is:\n{{out:[0, 1, 8, 27, 64]\\nlen: 5\\nbuilt first}}",
    "expected": "[0, 1, 8, 27, 64]\nlen: 5\nbuilt first",
    "hint": "Start with cubes = [] and append n ** 3 inside the loop. Print the list, len(cubes) and the built first line.",
    "require": {
      "re": /cubes = \[\][\s\S]*count\s*=\s*5[\s\S]*for n in range\(count\):[\s\S]*cubes\.append\(n \*\* 3\)[\s\S]*"len:"[\s\S]*"built first"/,
      "message": "Build the cubes list in a loop, then print the list, its length and the built first line."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "yield gives one value at a time",
    "ref": {
      "title": "yield",
      "text": "A function with yield is a generator. It gives one value, pauses, and keeps its place for the next request.",
      "code": "def one_two():\n    yield 1\n    yield 2\nfor value in one_two():\n    print(value)",
      "line": "A function with yield is a generator"
    },
    "lesson": {
      "lead": "Now meet yield. A function with yield does not build a list. It gives one value, waits, and gives the next value when the caller asks. Start with the smallest example.",
      "steps": [
        "Write a function with yield for each value.",
        "Do not use return; use yield.",
        "Loop over the generator with for and print each value."
      ],
      "code": "def one_two():\n    yield 1\n    yield 2\n\nfor value in one_two():\n    print(value)\nprint(\"done\")",
      "tip": "The function pauses at yield and resumes there on the next request. It never builds a list of both values.",
      "output": "1\n2\ndone"
    },
    "task": "Define a generator {{fn:steps}} that yields {{s:\"wake\"}}, {{s:\"work\"}} and {{s:\"rest\"}}. Loop over it and print each value, then print {{s:\"end\"}}.\nThe output is:\n{{out:wake\\nwork\\nrest\\nend}}",
    "expected": "wake\nwork\nrest\nend",
    "hint": "Use yield once for each word. Then loop over steps() and print each value before the end line.",
    "require": {
      "re": /(?=[\s\S]*def steps\(\):)(?=[\s\S]*yield "wake")(?=[\s\S]*yield "work")(?=[\s\S]*yield "rest")(?=[\s\S]*for \w+ in steps\(\):)(?=[\s\S]*print\("end"\))/,
      "message": "Write steps() with three yield lines, loop over it to print each value, then print end."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "return versus yield",
    "ref": {
      "title": "return or yield",
      "text": "return sends one result back and ends the function. A function with return gives a list or a number right away.",
      "code": "def with_return():\n    return [1, 2, 3]\ndef with_yield():\n    yield 1\n    yield 2\n    yield 3\nprint(with_return())\nprint(with_yield())",
      "line": "Return sends one result back and ends the function"
    },
    "lesson": {
      "lead": "Two short functions can look almost the same. One uses return and gives a list right away. The other uses yield and gives a generator object. Learn to tell them apart.",
      "steps": [
        "Write numbers_return() that returns a list of three numbers.",
        "Write numbers_yield() that yields the same three numbers.",
        "Print the type and the values from each function."
      ],
      "code": "def numbers_return():\n    return [1, 2, 3]\n\ndef numbers_yield():\n    yield 1\n    yield 2\n    yield 3\n\nprint(\"return gives:\", numbers_return(), type(numbers_return()).__name__)\nprint(\"yield gives:\", type(numbers_yield()).__name__)\nfor n in numbers_yield():\n    print(n)",
      "tip": "A function with yield always returns a generator object, even before you loop over it.",
      "output": "return gives: [1, 2, 3] list\nyield gives: generator\n1\n2\n3"
    },
    "task": "Define {{fn:numbers_return}} that returns the list {{s:\"[4, 5, 6]\"}} and {{fn:numbers_yield}} that yields {{n:4}}, {{n:5}} and {{n:6}}. Print {{s:\"return gives:\"}} with the list and {{fn:type}} of the return value name, print {{s:\"yield gives:\"}} with the generator type name, then loop over {{fn:numbers_yield}} and print each number.\nThe output is:\n{{out:return gives: [4, 5, 6] list\\nyield gives: generator\\n4\\n5\\n6}}",
    "expected": "return gives: [4, 5, 6] list\nyield gives: generator\n4\n5\n6",
    "hint": "return gives a list and its type name is list. yield gives a generator. Use type(value).__name__ for both names, then print the yielded values.",
    "require": {
      "re": /(?=[\s\S]*def numbers_return\(\):)(?=[\s\S]*return \[4, 5, 6\])(?=[\s\S]*def numbers_yield\(\):)(?=[\s\S]*yield 4)(?=[\s\S]*yield 6)(?=[\s\S]*type\(numbers_return\(\)\)\.__name__)(?=[\s\S]*type\(numbers_yield\(\)\)\.__name__)(?=[\s\S]*for n in numbers_yield\(\):)/,
      "message": "Write both functions, print each type name, then loop over the generator and print its values."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "next and StopIteration",
    "ref": {
      "title": "next and StopIteration",
      "text": "next(gen) asks a generator for one value. When the generator has no more values, next raises StopIteration.",
      "code": "rhythm = two()\nprint(next(rhythm))\nprint(next(rhythm))\ntry:\n    print(next(rhythm))\nexcept StopIteration:\n    print(\"caught StopIteration\")",
      "line": "Next(gen) asks a generator for one value"
    },
    "lesson": {
      "lead": "You can pull values from a generator by hand with next(). When it runs out, next raises StopIteration. Show the end safely with try/except.",
      "steps": [
        "Make a generator that yields two values.",
        "Call next twice and print the values.",
        "Call next once more inside try and catch StopIteration."
      ],
      "code": "def two():\n    yield \"a\"\n    yield \"b\"\n\nmelody = two()\nprint(next(melody))\nprint(next(melody))\ntry:\n    print(next(melody))\nexcept StopIteration:\n    print(\"caught StopIteration\")",
      "tip": "After the last yield, the next call raises StopIteration. You do not need to catch it when you use a for loop.",
      "output": "a\nb\ncaught StopIteration"
    },
    "task": "Define a generator {{fn:letters}} that yields {{s:\"p\"}}, {{s:\"q\"}} and {{s:\"r\"}}. Set {{v:stream}} to a generator from {{fn:letters}}. Print {{fn:next}} of {{v:stream}} three times. Then call {{fn:next}} once more inside a try block, catch {{fn:StopIteration}}, and print {{s:\"caught: done\"}}.\nThe output is:\n{{out:p\\nq\\nr\\ncaught: done}}",
    "expected": "p\nq\nr\ncaught: done",
    "hint": "Make stream = letters(). Print three next(stream) calls. Put the fourth next(stream) inside try and catch StopIteration, then print the caught line.",
    "require": {
      "re": /(?=[\s\S]*def letters\(\):)(?=[\s\S]*yield "p")(?=[\s\S]*yield "r")(?=[\s\S]*stream = letters\(\))(?=[\s\S]*print\(next\(stream\)\))(?=[\s\S]*except StopIteration:)(?=[\s\S]*"caught: done")/,
      "message": "Yield three letters, call next four times, and catch StopIteration on the last call."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "the same job with a for loop",
    "ref": {
      "title": "for over a generator",
      "text": "A for loop calls next for you. It stops on its own when the generator is done, so no StopIteration shows up.",
      "code": "values = []\nfor strand in two():\n    values.append(strand)\nprint(values)\nprint(\"count:\", len(values))",
      "line": "A for loop calls next for you"
    },
    "lesson": {
      "lead": "Do the same job with a for loop. The loop pulls values until the generator stops. You do not write next or catch StopIteration.",
      "steps": [
        "Make the generator again.",
        "Loop over it with for and collect or print the values.",
        "Print how many values it gave."
      ],
      "code": "def two():\n    yield \"a\"\n    yield \"b\"\n\nvalues = []\nfor thread in two():\n    values.append(thread)\nprint(values)\nprint(\"count:\", len(values))",
      "tip": "The for loop handles StopIteration for you. That keeps the code short and safe.",
      "output": "['a', 'b']\ncount: 2"
    },
    "task": "Define a generator {{fn:colors}} that yields {{s:\"crimson\"}}, {{s:\"green\"}} and {{s:\"indigo\"}}. Use a loop to print each color and count how many values it yields. Print {{s:\"count:\"}} with the count.\nThe output is:\n{{out:crimson\\ngreen\\nindigo\\ncount: 3}}",
    "expected": "crimson\ngreen\nindigo\ncount: 3",
    "hint": "Set count = 0 before the loop and add 1 for each color. Print each color, then print count: with the total.",
    "require": {
      "re": /(?=[\s\S]*def colors\(\):)(?=[\s\S]*yield "crimson")(?=[\s\S]*yield "indigo")(?=[\s\S]*for \w+ in colors\(\):)(?=[\s\S]*count = count \+ 1)(?=[\s\S]*"count:")/,
      "message": "Write colors() with three yields, loop over it to print each color, and count the values."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "countdown by twos",
    "intro": "Use yield and a loop to print your own even countdown and its totals.",
    "task": "Pick your own top number from {{n:4}} to {{n:30}}. Define a generator {{fn:evens_back}} with a limit that yields the even numbers from the limit down to {{n:2}}, counting down by twos. Set {{v:top}} to your number. Loop over {{fn:evens_back}} for {{v:top}}, print each value, and add it to {{v:total}}. Print {{s:\"count:\"}} with the count and {{s:\"total:\"}} with the total. Choose any top number you like.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+evens_back\s*\()(?=[\s\S]*yield)(?=[\s\S]*for\s+\w+\s+in\s+evens_back\s*\([^)]*\))(?=[\s\S]*["']count:["'])(?=[\s\S]*["']total:["'])/,
      "message": "Write evens_back with yield, loop over it, and print count and total."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "a generator inside sum",
    "ref": {
      "title": "sum over a generator",
      "text": "sum() pulls values from a generator one at a time and adds them. It stops when the generator stops.",
      "code": "def count_up(limit):\n    n = 1\n    while n <= limit:\n        yield n\n        n = n + 1\nprint(sum(count_up(5)))",
      "line": "Sum() pulls values from a generator one at a time and adds them"
    },
    "lesson": {
      "lead": "A generator works inside sum(). sum asks for one value at a time and adds it. Count up with a generator and let sum do the adding.",
      "steps": [
        "Write a generator count_up(limit) that yields 1 through limit.",
        "Give it to sum() inside print.",
        "Compare two limits to see the total grow."
      ],
      "code": "def count_up(limit):\n    n = 1\n    while n <= limit:\n        yield n\n        n = n + 1\n\nprint(\"sum 1 to 5:\", sum(count_up(5)))\nprint(\"sum 1 to 100:\", sum(count_up(100)))",
      "tip": "sum starts at 0 and adds each value the generator yields. No list is made.",
      "output": "sum 1 to 5: 15\nsum 1 to 100: 5050"
    },
    "task": "Write a generator {{fn:odd_up}} with a limit that yields the odd numbers {{n:1}}, {{n:3}}, {{n:5}} and so on up to the limit. Print {{s:\"sum to 9:\"}} with the sum of {{fn:odd_up}} for {{n:9}}, and print {{s:\"sum to 99:\"}} with the sum for {{n:99}}.\nThe output is:\n{{out:sum to 9: 25\\nsum to 99: 2500}}",
    "expected": "sum to 9: 25\nsum to 99: 2500",
    "hint": "Start n at 1 and add 2 each loop. Pass odd_up(9) and odd_up(99) straight to sum().",
    "require": {
      "re": /(?=[\s\S]*def odd_up\(limit\):)(?=[\s\S]*while n <= limit:)(?=[\s\S]*yield n)(?=[\s\S]*sum\(odd_up\(9\)\))(?=[\s\S]*sum\(odd_up\(99\)\))(?=[\s\S]*"sum to 9:")(?=[\s\S]*"sum to 99:")/,
      "message": "Write the odd number generator and call sum on it with 9 and 99."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "generator expression versus list comprehension",
    "ref": {
      "title": "generator expression",
      "text": "[n * n for n in nums] uses square brackets and builds a full list. (n * n for n in nums) uses parentheses and makes a generator expression.",
      "code": "nums = range(1, 6)\nsquares_list = [n * n for n in nums]\nsquares_gen = (n * n for n in nums)\nprint(squares_list)\nprint(list(squares_gen))",
      "line": "[n * n for n in nums] uses square brackets and builds a full list"
    },
    "lesson": {
      "lead": "A generator expression is a short generator in one line. Square brackets make a list. Parentheses make a generator. Compare both on the same numbers.",
      "steps": [
        "Set nums = range(1, 6).",
        "Make squares_list with square brackets and squares_gen with parentheses.",
        "Print the list, then print list(squares_gen) so you can see the values."
      ],
      "code": "nums = range(1, 6)\nsquares_list = [n * n for n in nums]\nsquares_gen = (n * n for n in nums)\nprint(\"list:\", squares_list)\nprint(\"gen:\", list(squares_gen))\nprint(\"sum list:\", sum(n * n for n in nums))",
      "tip": "A generator expression is already a generator. You do not call next on it yourself; a loop or list() pulls the values.",
      "output": "list: [1, 4, 9, 16, 25]\ngen: [1, 4, 9, 16, 25]\nsum list: 55"
    },
    "task": "Set {{v:trickle}} to {{fn:range}} from {{n:1}} up to but not including {{n:7}}. Make {{v:squares_list}} with square brackets and {{v:squares_gen}} with parentheses, both computing each number squared. Print {{s:\"list:\"}} with {{v:squares_list}}, print {{s:\"gen:\"}} with {{fn:list}} of {{v:squares_gen}}, and print {{s:\"sums:\"}} with the sum of the squared numbers.\nThe output is:\n{{out:list: [1, 4, 9, 16, 25, 36]\\ngen: [1, 4, 9, 16, 25, 36]\\nsums: 91}}",
    "expected": "list: [1, 4, 9, 16, 25, 36]\ngen: [1, 4, 9, 16, 25, 36]\nsums: 91",
    "hint": "Square brackets make a list comprehension. Parentheses make a generator expression. list(squares_gen) pulls all its values out for display.",
    "require": {
      "re": /(?=[\s\S]*trickle = range\(1, 7\))(?=[\s\S]*\[n \* n for n in trickle\])(?=[\s\S]*\(n \* n for n in trickle\))(?=[\s\S]*"list:")(?=[\s\S]*"gen:")(?=[\s\S]*list\(squares_gen\))(?=[\s\S]*"sums:")(?=[\s\S]*sum\(n \* n for n in trickle\))/,
      "message": "Make the list comprehension and the generator expression, then print the list, pulled values and sum."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "your own clean pipeline",
    "ref": {
      "title": "two-generator pipeline",
      "text": "A pipeline joins small generators. read_lines(lines) yields each raw line.",
      "code": "def read_lines(lines):\n    for line in lines:\n        yield line\ndef clean_lines(lines):\n    for line in lines:\n        line = line.strip()\n        if line:\n            yield line",
      "line": "A pipeline joins small generators"
    },
    "lesson": {
      "lead": "Real data needs more than one step. Build a pipeline of two generators: one reads lines, the next cleans them. Values flow from the first into the second.",
      "steps": [
        "Write read_lines(lines) that yields each line.",
        "Write clean_lines(lines) that strips each line and yields only non-empty lines.",
        "Join them as clean_lines(read_lines(raw)) and print each clean name."
      ],
      "code": "def read_lines(lines):\n    for line in lines:\n        yield line\n\ndef clean_lines(lines):\n    for line in lines:\n        line = line.strip()\n        if line:\n            yield line\n\nraw = [\"  Ada  \", \"\", \" Sam\", \"   \", \"Lee  \"]\nfor name in clean_lines(read_lines(raw)):\n    print(name)",
      "tip": "clean_lines pulls one line from read_lines, cleans it, and yields it only when it has text.",
      "output": "Ada\nSam\nLee"
    },
    "task": "Write your own generators {{fn:read_lines}} and {{fn:clean_lines}} like the lesson. Choose your own list of at least five lines, with spaces and one blank line, and loop over {{fn:clean_lines}} of {{fn:read_lines}} to print each cleaned line. Your lines are up to you.",
    "expected": "",
    "hint": "Choose five or six lines with spaces and one blank. Strip each line, keep non-empty ones and print them.",
    "intro": "Choose your own raw lines, clean them with a two-stage generator pipeline.",
    "open": true
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "pipeline: count the cleaned lines",
    "ref": {
      "title": "count the pipeline",
      "text": "Keep the same pipeline and count what comes out. A count inside the for loop sees each cleaned line once.",
      "code": "count = 0\nfor name in clean_lines(read_lines(raw)):\n    count = count + 1\n    print(count, name)\nprint(\"count:\", count)",
      "line": "Keep the same pipeline and count what comes out"
    },
    "lesson": {
      "lead": "Now count the result of the pipeline. The count goes up once for each cleaned line. Empty lines never reach the counter.",
      "steps": [
        "Write read_lines and clean_lines as in lesson 9.",
        "Set count = 0 before the loop.",
        "Add 1 for each line, print the number and name, then print the total."
      ],
      "code": "def read_lines(lines):\n    for line in lines:\n        yield line\n\ndef clean_lines(lines):\n    for line in lines:\n        line = line.strip()\n        if line:\n            yield line\n\nyarn = [\"  Ada \", \"\", \"Sam\", \"   \", \"Lee\"]\ncount = 0\nfor name in clean_lines(read_lines(yarn)):\n    count = count + 1\n    print(count, name)\nprint(\"count:\", count)",
      "tip": "The pipeline gives only non-empty names, so the count matches the printed lines.",
      "output": "1 Ada\n2 Sam\n3 Lee\ncount: 3"
    },
    "task": "Use {{fn:read_lines}} and {{fn:clean_lines}} from the previous lesson. For {{v:flow}} set to {{s:\"  one \"}}, {{s:\"\"}}, {{s:\"two\"}}, {{s:\"   \"}}, {{s:\"three \"}} and {{s:\"four \"}}, count each cleaned line, print the number and the name, then print {{s:\"count:\"}} with the total.\nThe output is:\n{{out:1 one\\n2 two\\n3 three\\n4 four\\ncount: 4}}",
    "expected": "1 one\n2 two\n3 three\n4 four\ncount: 4",
    "hint": "Set count = 0 before the loop. For each cleaned name add 1 to count, print count and the name, then print count: with the final total.",
    "require": {
      "re": /(?=[\s\S]*def read_lines\(lines\):)(?=[\s\S]*def clean_lines\(lines\):)(?=[\s\S]*line = line\.strip\(\))(?=[\s\S]*if line:)(?=[\s\S]*count = 0)(?=[\s\S]*for name in clean_lines\(read_lines\(flow\)\):)(?=[\s\S]*count = count \+ 1)(?=[\s\S]*print\(count, name\))(?=[\s\S]*"count:")/,
      "message": "Build the two-stage pipeline, count each cleaned line, print each numbered line and the total."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "lazy: it runs when you ask",
    "ref": {
      "title": "lazy order",
      "text": "A generator is lazy. Making it runs no code inside the function.",
      "code": "def steps():\n    print(\"start\")\n    yield 1\n    print(\"after 1\")\n    yield 2\nprint(\"before\")\ng = steps()\nprint(\"made\")\nprint(next(g))",
      "line": "A generator is lazy"
    },
    "lesson": {
      "lead": "Lazy means the work waits until you ask for a value. Make a generator, then pull values one at a time. Print a message at each step so you can see the exact order.",
      "steps": [
        "Write a generator that prints a message before each yield.",
        "Make the generator, then print messages around each next call.",
        "Catch StopIteration when the generator finishes."
      ],
      "code": "def steps():\n    print(\"generator: start\")\n    yield 1\n    print(\"generator: after 1\")\n    yield 2\n    print(\"generator: after 2\")\n    yield 3\n    print(\"generator: done\")\n\nprint(\"before make\")\ng = steps()\nprint(\"made generator\")\nprint(\"first:\", next(g))\nprint(\"second:\", next(g))\nprint(\"third:\", next(g))\ntry:\n    next(g)\nexcept StopIteration:\n    print(\"caught StopIteration\")",
      "tip": "No generator print appears until the first next. Each next runs only to the next yield.",
      "output": "before make\nmade generator\ngenerator: start\nfirst: 1\ngenerator: after 1\nsecond: 2\ngenerator: after 2\nthird: 3\ngenerator: done\ncaught StopIteration"
    },
    "task": "Write a generator {{fn:letters}} that prints {{s:\"start\"}} then yields {{s:\"a\"}}, prints {{s:\"mid\"}} then yields {{s:\"b\"}}, and prints {{s:\"stop\"}} after the second yield. Set {{v:g}} to a generator from {{fn:letters}} and print {{s:\"created\"}}. Print {{s:\"first:\"}} with {{fn:next}} of {{v:g}} and {{s:\"second:\"}} with {{fn:next}} of {{v:g}}. Try one more {{fn:next}} inside a try block, catch {{fn:StopIteration}}, and print {{s:\"caught\"}}.\nThe output is:\n{{out:created\\nstart\\nfirst: a\\nmid\\nsecond: b\\nstop\\ncaught}}",
    "expected": "created\nstart\nfirst: a\nmid\nsecond: b\nstop\ncaught",
    "hint": "Making g does not run the body. The first next prints start and returns a. The second prints mid and returns b. The third next runs to the end, prints stop and raises StopIteration.",
    "require": {
      "re": /(?=[\s\S]*def letters\(\):)(?=[\s\S]*print\("start"\))(?=[\s\S]*yield "a")(?=[\s\S]*print\("mid"\))(?=[\s\S]*yield "b")(?=[\s\S]*print\("stop"\))(?=[\s\S]*g = letters\(\))(?=[\s\S]*"first:", next\(g\))(?=[\s\S]*"second:", next\(g\))(?=[\s\S]*except StopIteration:)(?=[\s\S]*print\("caught"\))/,
      "message": "Write the generator with messages around the yields, create it, pull two values, then catch StopIteration."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "short word pipeline",
    "intro": "Chain two generators: strip your own lines, keep short names, then sum their letters.",
    "task": "Pick your own list of at least {{n:5}} lines in {{v:raw}}, with some blank lines, extra spaces and short words. Build a two-stage generator pipeline with {{fn:pick_lines}} that yields each line and {{fn:only_short}} that strips each line and yields it only when it has {{n:4}} letters or fewer. Print each short name from {{fn:only_short}} on the run of {{fn:pick_lines}} for {{v:raw}}, print {{s:\"count:\"}} with their number, then print {{s:\"letters:\"}} with the total number of letters using a generator expression over a fresh pipeline. Choose your own words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+pick_lines\s*\()(?=[\s\S]*def\s+only_short\s*\()(?=[\s\S]*yield)(?=[\s\S]*\.strip\s*\(\s*\))(?=[\s\S]*["\x27]count:["\x27])(?=[\s\S]*["\x27]letters:["\x27])(?=[\s\S]*sum\s*\(\s*len\s*\(\s*\w+\s*\)\s+for\s+\w+\s+in\s+only_short)/,
      "message": "Write pick_lines and only_short with yield and strip, chain them, and print count and letters."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "read a text file line by line",
    "ref": {
      "title": "file line by line",
      "text": "Open a text file with open(path, \"r\") and loop over the file object. Each pass of the loop gives one line, so the whole file is never loaded at once.",
      "code": "with open(\"notes.txt\", \"r\") as spool:\n    for line in spool:\n        line = line.strip()\n        if \"tea\" in line:\n            print(line)",
      "line": "Open a text file with open(path, \"r\") and loop over the file object"
    },
    "lesson": {
      "lead": "Files are often too big for a list. Loop over a file object one line at a time. Keep the lines that contain a word and count them.",
      "steps": [
        "Write a few lines to a sample text file.",
        "Open the file and loop over it line by line.",
        "Strip the line, check if the word is in it, print and count matching lines."
      ],
      "code": "text = \"tea at noon\\ncoffee break\\ntea and cake\\nwater\\n\"\nwith open(\"gen_notes.txt\", \"w\") as reel:\n    reel.write(text)\ncount = 0\nwith open(\"gen_notes.txt\", \"r\") as reel:\n    for line in reel:\n        line = line.strip()\n        if \"tea\" in line:\n            count = count + 1\n            print(line)\nprint(\"tea lines:\", count)",
      "tip": "The file object gives one line at a time. Only the matching lines are counted and printed.",
      "output": "tea at noon\ntea and cake\ntea lines: 2"
    },
    "task": "Set {{v:text}} to {{s:\"mint tea\\n green soup\\nmint cake\\n water\\n\"}} and write {{v:text}} to the file {{s:\"gen_task.txt\"}}. Read it back line by line, strip each line, count the lines containing {{s:\"mint\"}}, print each matching line, then print {{s:\"mint lines:\"}} with the count.\nThe output is:\n{{out:mint tea\\nmint cake\\nmint lines: 2}}",
    "expected": "mint tea\nmint cake\nmint lines: 2",
    "hint": "Set text to the four lines first. Read line by line with for line in f. strip removes the newline and outer spaces. Print and count every line that contains mint.",
    "require": {
      "re": /text\s*=\s*["'][\s\S]*with open\("gen_task\.txt", "w"\) as f:[\s\S]*with open\("gen_task\.txt", "r"\) as f:[\s\S]*for line in f:[\s\S]*line = line\.strip\(\)[\s\S]*if "mint" in line:[\s\S]*count = count \+ 1[\s\S]*print\(line\)[\s\S]*"mint lines:"/,
      "message": "Write the sample file, read it line by line, then count and print lines containing mint."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "read CSV text with StringIO",
    "ref": {
      "title": "read_csv and StringIO",
      "text": "A CSV sample can live in a string. StringIO(csv_text) makes that text look like a file.",
      "code": "import io\nimport pandas as pd\ncsv_text = \"item,price\\npen,2\\nbook,5\\nbag,8\\n\"\nbatch = pd.read_csv(io.StringIO(csv_text))\nprint(batch)",
      "line": "A CSV sample can live in a string"
    },
    "lesson": {
      "lead": "Pandas can read CSV text from a string, with no real file. io.StringIO turns the string into a file-like object. Pass it to pd.read_csv() and you get a table.",
      "steps": [
        "Import io and pandas as pd.",
        "Put a small CSV with a header line in csv_text.",
        "Read it with pd.read_csv(io.StringIO(csv_text)) and print the table."
      ],
      "code": "import io\nimport pandas as pd\n\ncsv_text = \"item,price\\npen,2\\nbook,5\\nbag,8\\n\"\nroll = pd.read_csv(io.StringIO(csv_text))\nprint(roll)\nprint(\"rows:\", len(roll))\nprint(\"columns:\", list(roll.columns))",
      "tip": "StringIO gives read_csv the same read method a file gives. The DataFrame has one row per CSV line after the header.",
      "output": "   item  price\n0   pen      2\n1  book      5\n2   bag      8\nrows: 3\ncolumns: ['item', 'price']"
    },
    "task": "Set {{v:csv_text}} to CSV text with header {{s:\"item,price\"}} and rows {{s:\"fork,3\"}}, {{s:\"plate,6\"}} and {{s:\"cup,2\"}}. Read it with {{fn:pd.read_csv}} and {{fn:io.StringIO}}, then print the table, print {{s:\"rows:\"}} with the row count, and print {{s:\"columns:\"}} with the column names.\nThe output is:\n{{out:item price\\n0 fork 3\\n1 plate 6\\n2 cup 2\\nrows: 3\\ncolumns: ['item', 'price']}}",
    "expected": "item price\n0 fork 3\n1 plate 6\n2 cup 2\nrows: 3\ncolumns: ['item', 'price']",
    "hint": "Import io and pandas as pd. Pass io.StringIO(csv_text) to pd.read_csv. Print the table, len(df) and list(df.columns).",
    "require": {
      "re": /(?=[\s\S]*import io)(?=[\s\S]*import pandas as pd)(?=[\s\S]*pd\.read_csv\(io\.StringIO\(csv_text\)\))(?=[\s\S]*print\(df\))(?=[\s\S]*"rows:")(?=[\s\S]*len\(df\))(?=[\s\S]*"columns:")(?=[\s\S]*list\(df\.columns\))/,
      "message": "Put the CSV text in csv_text, read it with read_csv and StringIO, then print the table, row count and columns."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "read CSV in chunks and total a column",
    "ref": {
      "title": "chunksize",
      "text": "A big CSV does not need to fit in memory all at once. Ask read_csv for chunks. Each chunk is a small DataFrame. Add one column across all chunks for the total.",
      "code": "total = 0\nfor chunk in pd.read_csv(io.StringIO(csv_text), chunksize=2):\n    total = total + chunk[\"price\"].sum()\nprint(\"total:\", total)",
      "line": "A big CSV does not need to fit in memory all at once"
    },
    "lesson": {
      "lead": "A big CSV does not need to fit in memory all at once. Ask read_csv for chunks. Each chunk is a small DataFrame. Add one column across all chunks for the total.",
      "steps": [
        "Imports io and pandas, and keep the CSV text in csv_text.",
        "Loop over pd.read_csv(io.StringIO(csv_text), chunksize=2).",
        "Add chunk[\"price\"].sum() to total and count the chunks, then print both."
      ],
      "code": "import io\nimport pandas as pd\n\ncsv_text = \"item,price\\npen,2\\nbook,5\\nbag,8\\ncup,3\\n\"\nchunks = 0\ntotal = 0\nfor chunk in pd.read_csv(io.StringIO(csv_text), chunksize=2):\n    chunks = chunks + 1\n    total = total + chunk[\"price\"].sum()\n    print(chunk)\nprint(\"chunks:\", chunks)\nprint(\"total:\", total)",
      "tip": "With 4 rows and chunksize=2, the loop runs twice. Each chunk has its own index, but the total adds both chunks.",
      "output": "   item  price\n0   pen      2\n1  book      5\n  item  price\n2  bag      8\n3  cup      3\nchunks: 2\ntotal: 18"
    },
    "task": "Use {{v:csv_text}} with header {{s:\"item,price\"}} and five rows: {{s:\"fork,4\"}}, {{s:\"plate,2\"}}, {{s:\"cup,6\"}}, {{s:\"mug,3\"}} and {{s:\"tray,5\"}}. Loop over {{fn:pd.read_csv}} with {{fn:io.StringIO}} of {{v:csv_text}} and a chunk size of {{n:2}}. Count the chunks and add each chunk's price sum to {{v:total}}. Print {{s:\"chunks:\"}} with the count and {{s:\"total:\"}} with the total.\nThe output is:\n{{out:chunks: 3\\ntotal: 20}}",
    "expected": "chunks: 3\ntotal: 20",
    "hint": "Five rows with chunksize=2 makes three chunks. Add chunk[\"price\"].sum() to total and add 1 to chunks inside the loop.",
    "require": {
      "re": /(?=[\s\S]*import io)(?=[\s\S]*import pandas as pd)(?=[\s\S]*chunksize=2)(?=[\s\S]*chunks = chunks \+ 1)(?=[\s\S]*chunk\["price"\]\.sum\(\))(?=[\s\S]*"chunks:")(?=[\s\S]*"total:")/,
      "message": "Read the CSV with chunksize 2, add each chunk's price sum to total, count the chunks and print both totals."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "sum a million numbers with a generator",
    "ref": {
      "title": "sum a million",
      "text": "sum(n for n in range(1_000_001)) adds a million numbers one at a time. The generator expression makes no list.",
      "code": "total_gen = sum(n for n in range(1_000_001))\nprint(\"generator sum:\", total_gen)",
      "line": "Sum(n for n in range(1_000_001)) adds a million numbers one at a time"
    },
    "lesson": {
      "lead": "This is the big-data point in one line. Add a million numbers with a generator expression. No list of a million numbers is ever built.",
      "steps": [
        "Use range(1_000_001) to make the numbers 1 through 1 million.",
        "Put n for n in range(1_000_001) inside sum().",
        "Print the answer."
      ],
      "code": "total_gen = sum(n for n in range(1_000_001))\nprint(\"generator sum:\", total_gen)\nprint(\"no list was built\")",
      "tip": "The generator yields one number at a time. sum adds it and asks for the next one.",
      "output": "generator sum: 500000500000\nno list was built"
    },
    "task": "Set {{v:limit}} to {{n:1000000}} and set {{v:total_gen}} to the sum of the odd numbers from {{n:1}} through {{v:limit}} using {{fn:sum}} with a generator expression. Print {{s:\"generator sum:\"}} with {{v:total_gen}} and print {{s:\"one at a time\"}}.\nThe output is:\n{{out:generator sum: 250000000000\\none at a time}}",
    "expected": "generator sum: 250000000000\none at a time",
    "hint": "Set limit = 1000000. Put n for n in range(1, limit + 1) if n % 2 == 1 inside sum(). No list of a million numbers is built.",
    "require": {
      "re": /limit\s*=\s*1_?000_?000[\s\S]*sum\(n for n in range\(1, limit \+ 1\) if n % 2 == 1\)[\s\S]*"generator sum:"[\s\S]*"one at a time"/,
      "message": "Use sum with a generator expression for the odd numbers, then print the answer and the one at a time line."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "the list sum and the generator sum match",
    "ref": {
      "title": "same answer",
      "text": "A list holds every number in memory. A generator gives one number at a time.",
      "code": "nums = list(range(1_000_001))\ntotal_list = sum(nums)\ntotal_gen = sum(n for n in range(1_000_001))\nprint(\"same:\", total_list == total_gen)",
      "line": "A list holds every number in memory"
    },
    "lesson": {
      "lead": "Now do the same sum both ways. One builds a list of a million numbers. The other uses a generator. Check that both answers match. There is no timing check; only the values.",
      "steps": [
        "Build nums = list(range(1_000_001)).",
        "Sum the list with sum(nums).",
        "Sum a generator expression, compare the two totals with ==, and print both and same."
      ],
      "code": "nums = list(range(1_000_001))\ntotal_list = sum(nums)\ntotal_gen = sum(n for n in range(1_000_001))\nprint(\"list len:\", len(nums))\nprint(\"list sum:\", total_list)\nprint(\"generator sum:\", total_gen)\nprint(\"same:\", total_list == total_gen)",
      "tip": "Both totals are 500000500000. The list uses much more memory because all numbers sit in it at once.",
      "output": "list len: 1000001\nlist sum: 500000500000\ngenerator sum: 500000500000\nsame: True"
    },
    "task": "Set {{v:current}} to the list of whole numbers from {{n:1}} through {{n:500000}}. Set {{v:total_list}} to {{fn:sum}} of {{v:current}} and {{v:total_gen}} to the sum of a generator expression over the same range. Print {{s:\"list len:\"}} with the list length, {{s:\"list sum:\"}} with the list total, {{s:\"generator sum:\"}} with the generator total, and {{s:\"same:\"}} with whether the totals are equal.\nThe output is:\n{{out:list len: 500000\\nlist sum: 125000250000\\ngenerator sum: 125000250000\\nsame: true}}",
    "expected": "list len: 500000\nlist sum: 125000250000\ngenerator sum: 125000250000\nsame: true",
    "hint": "Both ways add the numbers 1 through 500000, so same is True. Print each value on its own line as labelled.",
    "require": {
      "re": /(?=[\s\S]*current = list\(range\(1, 500001\)\))(?=[\s\S]*total_list = sum\(current\))(?=[\s\S]*total_gen = sum\(n for n in range\(1, 500001\)\))(?=[\s\S]*"list len:")(?=[\s\S]*"list sum:")(?=[\s\S]*"generator sum:")(?=[\s\S]*"same:")(?=[\s\S]*total_list == total_gen)/,
      "message": "Build the list and the generator sum, print both totals and print whether they are the same."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "file scores generator",
    "intro": "Write your own scores to a file, read them with a generator and compare two sums.",
    "task": "Choose your own list of at least {{n:4}} whole numbers. Write them to {{s:\"scores_task.txt\"}}, one per line. Write a generator {{fn:read_scores}} that opens a path, reads each line, strips it and yields the number as an int. Print {{s:\"values:\"}} with the list from {{fn:read_scores}}, print {{s:\"sum:\"}} with {{fn:sum}} of a fresh {{fn:read_scores}} call, and print {{s:\"same as list:\"}} with whether that sum matches a list comprehension sum over the same file. Pick your own numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+read_scores\s*\()(?=[\s\S]*yield)(?=[\s\S]*\bopen\s*\()(?=[\s\S]*\bint\s*\()(?=[\s\S]*sum\s*\(\s*read_scores\s*\([^)]*\)\s*\))(?=[\s\S]*["']values:["'])(?=[\s\S]*["']sum:["'])(?=[\s\S]*["']same as list:["'])/,
      "message": "Write read_scores with open, int and yield, then print the values, sum and same-as-list labels."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "islice the first few values",
    "ref": {
      "title": "islice",
      "text": "islice(generator, n) pulls at most n values from a generator and stops. Use it on an endless generator, such as a count with while True, without running forever.",
      "code": "from itertools import islice\nprint(list(islice(count_up(), 5)))",
      "line": "Islice(generator, n) pulls at most n values from a generator and stops"
    },
    "lesson": {
      "lead": "A generator can run forever. islice takes only the first few values you ask for. That is how you use an endless generator safely.",
      "steps": [
        "Import islice from itertools.",
        "Write count_up() with while True and yield n.",
        "Print list(islice(count_up(), 5)) to take five values."
      ],
      "code": "from itertools import islice\n\ndef count_up():\n    n = 1\n    while True:\n        yield n\n        n = n + 1\n\nprint(list(islice(count_up(), 5)))\nprint(list(islice(count_up(), 3)))",
      "tip": "islice stops after it has taken enough values. The generator never gets a chance to run forever.",
      "output": "[1, 2, 3, 4, 5]\n[1, 2, 3]"
    },
    "task": "Define an endless generator {{fn:multiples}} that yields {{n:3}}, {{n:6}}, {{n:9}} and so on forever using a loop that never ends. Import {{fn:islice}} and print the first {{n:4}} values as a list, then print the first {{n:2}} values as a list.\nThe output is:\n{{out:[3, 6, 9, 12]\\n[3, 6]}}",
    "expected": "[3, 6, 9, 12]\n[3, 6]",
    "hint": "Use while True with yield n and then n = n + 3. islice stops after 4 or 2 values have been pulled.",
    "require": {
      "re": /(?=[\s\S]*from itertools import islice)(?=[\s\S]*def multiples\(\):)(?=[\s\S]*while True:)(?=[\s\S]*yield n)(?=[\s\S]*n = n \+ 3)(?=[\s\S]*list\(islice\(multiples\(\), 4\)\))(?=[\s\S]*list\(islice\(multiples\(\), 2\)\))/,
      "message": "Write an endless multiples generator and take the first four and first two values with islice."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "chain two generators",
    "ref": {
      "title": "chain",
      "text": "chain(first, second) makes one iterator over two sequences or generators. It yields all values from first, then all values from second.",
      "code": "from itertools import chain\nprint(list(chain(first(), second())))\nfor letter in chain(first(), second()):\n    print(letter)",
      "line": "Chain(first, second) makes one iterator over two sequences or generators"
    },
    "lesson": {
      "lead": "chain joins two generators into one stream. Use it when two sources should be read as if they were one.",
      "steps": [
        "Import chain from itertools.",
        "Write two small generators, first() and second().",
        "Print list(chain(first(), second())) and then loop over chain to print values."
      ],
      "code": "from itertools import chain\n\ndef first():\n    yield \"a\"\n    yield \"b\"\n\ndef second():\n    yield \"c\"\n    yield \"d\"\n\nprint(list(chain(first(), second())))\nfor letter in chain(first(), second()):\n    print(letter)",
      "tip": "chain gives a, b, c, d in order. The second generator starts only after the first is finished.",
      "output": "['a', 'b', 'c', 'd']\na\nb\nc\nd"
    },
    "task": "Define a generator {{fn:odds}} yielding {{n:1}}, {{n:3}} and {{n:5}}, and a generator {{fn:evens}} yielding {{n:2}} and {{n:4}}. Import {{fn:chain}} and print {{fn:list}} of {{fn:chain}} of both generators, then print {{s:\"sum:\"}} with the sum of a fresh chain of both.\nThe output is:\n{{out:[1, 3, 5, 2, 4]\\nsum: 15}}",
    "expected": "[1, 3, 5, 2, 4]\nsum: 15",
    "hint": "chain reads odds then evens. The list is 1, 3, 5, 2, 4 and the sum is 15. Use fresh generator calls for each chain.",
    "require": {
      "re": /(?=[\s\S]*from itertools import chain)(?=[\s\S]*def odds\(\):)(?=[\s\S]*def evens\(\):)(?=[\s\S]*yield 1)(?=[\s\S]*yield 4)(?=[\s\S]*list\(chain\(odds\(\), evens\(\)\)\))(?=[\s\S]*sum\(chain\(odds\(\), evens\(\)\)\))(?=[\s\S]*"sum:")/,
      "message": "Write the two small generators, join them with chain, then print the list and the sum."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "a pipeline class around a generator",
    "ref": {
      "title": "Batcher class",
      "text": "Wrap a generator in a class with a source and a batch size. Store iter(source) in __init__.",
      "code": "class Batcher:\n    def __init__(self, source, size):\n        self.source = iter(source)\n        self.size = size\n    def next_batch(self):\n        return list(islice(self.source, self.size))\nb = Batcher(numbers(), 3)\nprint(b.next_batch())",
      "line": "Wrap a generator in a class with a source and a batch size"
    },
    "lesson": {
      "lead": "Now use a class around a generator. The class holds the generator and the batch size. Its next_batch method gives the next batch of values.",
      "steps": [
        "Import islice and define a small numbers() generator.",
        "Write class Batcher with __init__(self, source, size) storing iter(source) and size.",
        "Write next_batch(self) returning list(islice(self.source, self.size))."
      ],
      "code": "from itertools import islice\n\ndef numbers():\n    for n in range(1, 8):\n        yield n\n\nclass Batcher:\n    def __init__(self, source, size):\n        self.source = iter(source)\n        self.size = size\n\n    def next_batch(self):\n        return list(islice(self.source, self.size))\n\nb = Batcher(numbers(), 3)\nprint(b.next_batch())\nprint(b.next_batch())\nprint(b.next_batch())",
      "tip": "Each call to next_batch pulls the next three values from the same generator. After the last value, next_batch returns [].",
      "output": "[1, 2, 3]\n[4, 5, 6]\n[7]"
    },
    "task": "Define a generator {{fn:letters}} yielding {{s:\"p\"}}, {{s:\"q\"}}, {{s:\"r\"}}, {{s:\"s\"}} and {{s:\"t\"}}. Write a class {{fn:Batcher}} whose {{fn:__init__}} stores an iterator of a source and a batch size, and whose {{fn:next_batch}} returns a list of the next values using {{fn:islice}}. Make {{v:tide}} with {{fn:Batcher}} of {{fn:letters}} and size {{n:2}}. Print {{fn:b.next_batch}} three times.\nThe output is:\n{{out:['p', 'q']\\n['r', 's']\\n['t']}}",
    "expected": "['p', 'q']\n['r', 's']\n['t']",
    "hint": "Store iter(source) and size in __init__. next_batch returns list(islice(self.source, self.size)). Three calls give two, two and one value.",
    "require": {
      "re": /(?=[\s\S]*from itertools import islice)(?=[\s\S]*def letters\(\):)(?=[\s\S]*class Batcher)(?=[\s\S]*def __init__\(self, source, size\))(?=[\s\S]*self\.source = iter\(source\))(?=[\s\S]*self\.size = size)(?=[\s\S]*def next_batch\(self\))(?=[\s\S]*return list\(islice\(self\.source, self\.size\)\))(?=[\s\S]*tide = Batcher\(letters\(\), 2\))(?=[\s\S]*print\(tide\.next_batch\(\)\))/,
      "message": "Write letters() and Batcher, make a batch reader, and print the three batches."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "a generator yields dataclass rows",
    "ref": {
      "title": "dataclass from generator",
      "text": "A generator can yield a dataclass object for each row. Define Sale with item, category and price.",
      "code": "@dataclass\nclass Sale:\n    item: str\n    category: str\n    price: float\ndef read_sales(rows):\n    for item, category, price in rows:\n        yield Sale(item, category, price)",
      "line": "A generator can yield a dataclass object for each row"
    },
    "lesson": {
      "lead": "Combine the dataclass lesson with generators. One object per row is made and yielded only when the caller asks. Each object has named fields.",
      "steps": [
        "Import dataclass and define a Sale dataclass with item, category and price.",
        "Write read_sales(rows) that loops over raw tuples and yields Sale objects.",
        "Loop over read_sales(raw) and print each object."
      ],
      "code": "from dataclasses import dataclass\n\n@dataclass\nclass Sale:\n    item: str\n    category: str\n    price: float\n\ndef read_sales(rows):\n    for item, category, price in rows:\n        yield Sale(item, category, price)\n\nraw = [(\"quince\", \"fruit\", 2.0), (\"apricot\", \"fruit\", 3.0), (\"tea\", \"drink\", 4.0)]\nfor sale in read_sales(raw):\n    print(sale)",
      "tip": "The generator makes one Sale at a time. The repr from the dataclass shows the fields on each line.",
      "output": "Sale(item='quince', category='fruit', price=2.0)\nSale(item='apricot', category='fruit', price=3.0)\nSale(item='tea', category='drink', price=4.0)"
    },
    "task": "Decorate class {{fn:Item}} with {{fn:dataclass}} and give it typed fields {{v:wave}}, {{v:category}} and {{v:price}}. Write a generator {{fn:iter_items}} that loops over rows and yields one {{fn:Item}} for each tuple. Make three tuples for your own favourite items, then loop over {{fn:iter_items}} and print each item.",
    "expected": "",
    "open": true,
    "hint": "Use @dataclass above class Item with wave: str, category: str and price: float. For example use tuples like pen, office, 2.0. The generator yields Item(wave, category, price) for each row.",
    "require": {
      "re": /(?=[\s\S]*from dataclasses import dataclass)(?=[\s\S]*@dataclass)(?=[\s\S]*class Item)(?=[\s\S]*wave: str)(?=[\s\S]*category: str)(?=[\s\S]*price: float)(?=[\s\S]*def iter_items\(rows\):)(?=[\s\S]*yield Item\(wave, category, price\))(?=[\s\S]*for item in iter_items\(raw\):)(?=[\s\S]*print\(item\))/,
      "message": "Write the Item dataclass and the generator, make your own rows, then print one item per row."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "count rows per category from the generator",
    "ref": {
      "title": "count by category",
      "text": "A generator of dataclass rows can feed a count loop. Use a dict counts.",
      "code": "counts = {}\nfor sale in read_sales(raw):\n    counts[sale.category] = counts.get(sale.category, 0) + 1\nprint(counts)",
      "line": "A generator of dataclass rows can feed a count loop"
    },
    "lesson": {
      "lead": "Now count how many rows fall in each category. The generator gives one dataclass at a time. A small dict holds only the category totals.",
      "steps": [
        "Define the Sale dataclass and read_sales(rows) generator from lesson 22.",
        "Start counts = {} and loop over read_sales(raw).",
        "Add 1 to counts[item.category] using counts.get and print counts."
      ],
      "code": "from dataclasses import dataclass\n\n@dataclass\nclass Sale:\n    item: str\n    category: str\n    price: float\n\ndef read_sales(rows):\n    for item, category, price in rows:\n        yield Sale(item, category, price)\n\nraw = [(\"apricot\", \"fruit\", 2.0), (\"nectarine\", \"fruit\", 3.0), (\"tea\", \"drink\", 4.0), (\"juice\", \"drink\", 6.0), (\"nuts\", \"snack\", 5.0)]\ncounts = {}\nfor sale in read_sales(raw):\n    counts[sale.category] = counts.get(sale.category, 0) + 1\nprint(counts)",
      "tip": "counts is a dict with one key per category. Fruit has 2, drink has 2, snack has 1.",
      "output": "{'fruit': 2, 'drink': 2, 'snack': 1}"
    },
    "task": "Define a dataclass {{fn:Item}} with typed fields {{v:ripple}}, {{v:category}} and {{v:price}}, and a generator {{fn:iter_items}} that yields one {{fn:Item}} for each tuple in rows. For {{v:pulse}} with pen in office at {{n:2.0}}, book in study at {{n:5.0}}, cup in kitchen at {{n:4.0}}, bag in study at {{n:7.0}} and tea in kitchen at {{n:3.0}}, loop over {{fn:iter_items}} and count each category in a dictionary {{v:beat}} using {{fn:counts.get}}. Print {{v:beat}}.\nThe output is:\n{{out:{'office': 1, 'study': 2, 'kitchen': 2} }}",
    "expected": "{'office': 1, 'study': 2, 'kitchen': 2}",
    "hint": "Start beat = {}. For each item set beat[item.category] = beat.get(item.category, 0) + 1. The dictionary keeps first-seen order.",
    "require": {
      "re": /(?=[\s\S]*from dataclasses import dataclass)(?=[\s\S]*@dataclass)(?=[\s\S]*class Item)(?=[\s\S]*def iter_items\(rows\):)(?=[\s\S]*yield Item\(ripple, category, price\))(?=[\s\S]*beat = \{\})(?=[\s\S]*for item in iter_items\(pulse\):)(?=[\s\S]*beat\.get\(item\.category, 0\) \+ 1)(?=[\s\S]*print\(beat\))/,
      "message": "Build the dataclass generator and count each category in a dictionary without making a list."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "visit rows by kind",
    "intro": "Build dataclass rows from your own visits, slice two with islice and total minutes.",
    "task": "Pick your own {{n:5}} visits. Define a dataclass {{fn:Visit}} with fields {{v:place}}, {{v:kind}} and {{v:minutes}}, and a generator {{fn:visits}} that yields your Visit rows with place names, two or more kinds and whole minutes. Import {{fn:islice}} and {{fn:dataclass}}. Print {{s:\"first two:\"}} with the place names of the first {{n:2}} visits using islice. Then total the minutes for each kind from a fresh {{fn:visits}} call in {{v:kind_minutes}} and print each kind with its minutes in sorted order. Use your own places, kinds and minutes.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*@dataclass)(?=[\s\S]*class\s+Visit)(?=[\s\S]*def\s+visits\s*\()(?=[\s\S]*yield\s+Visit\s*\()(?=[\s\S]*islice\s*\(\s*visits\s*\(\s*\)\s*,\s*2\s*\))(?=[\s\S]*["']first two:["'])/,
      "message": "Write the Visit dataclass and visits generator, use islice(visits(), 2), and total minutes per kind."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "write a generator to a file line by line",
    "ref": {
      "title": "write line by line",
      "text": "Open a file with open(path, \"w\") and loop over a generator. write(line + \"\\n\").",
      "code": "with open(\"out.txt\", \"w\") as queue:\n    for line in lines():\n        queue.write(line + \"\\n\")",
      "line": "Open a file with open(path, \"w\") and loop over a generator"
    },
    "lesson": {
      "lead": "Saving a generator is easy: loop over it and write one line at a time. You never hold all the lines in memory. Count how many lines you wrote.",
      "steps": [
        "Write a small generator that yields text lines.",
        "Open a file in write mode and loop over the generator.",
        "Write line + \"\\n\" each time and add 1 to a written count, then print the count."
      ],
      "code": "def labels():\n    yield \"line 1\"\n    yield \"line 2\"\n    yield \"line 3\"\n    yield \"line 4\"\n\nwritten = 0\nwith open(\"gen_out.txt\", \"w\") as series:\n    for line in labels():\n        series.write(line + \"\\n\")\n        written = written + 1\nprint(\"written:\", written)",
      "tip": "Each pass writes one line. The file is closed when the with block ends.",
      "output": "written: 4"
    },
    "task": "Define a generator {{fn:rows}} yielding {{s:\"line a\"}}, {{s:\"line b\"}}, {{s:\"line c\"}} and {{s:\"line d\"}}. Open {{s:\"gen_write_task.txt\"}} in write mode and loop over {{fn:rows}}, writing each line plus a newline and adding {{n:1}} to {{v:written}}. Print {{s:\"written:\"}} with the count.\nThe output is:\n{{out:written: 4}}",
    "expected": "written: 4",
    "hint": "Open the file with mode w. Write line + \"\\n\" each time and add 1 to written. Print written: with the total.",
    "require": {
      "re": /(?=[\s\S]*def rows\(\):)(?=[\s\S]*yield "line a")(?=[\s\S]*yield "line d")(?=[\s\S]*written = 0)(?=[\s\S]*with open\("gen_write_task\.txt", "w"\) as f:)(?=[\s\S]*for line in rows\(\):)(?=[\s\S]*f\.write\(line \+ "\\n"\))(?=[\s\S]*written = written \+ 1)(?=[\s\S]*"written:")/,
      "message": "Write the rows generator and the file loop, count the written lines, and print written."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "read the file back and check the count",
    "ref": {
      "title": "read back and count",
      "text": "After writing, open the same file with open(path, \"r\") and loop over it line by line. strip() removes the newline.",
      "code": "with open(\"out.txt\", \"r\") as my_tide:\n    for line in my_tide:\n        print(line.strip())\n        count = count + 1\nprint(\"count:\", count)",
      "line": "After writing, open the same file with open(path, \"r\") and loop over it line by line"
    },
    "lesson": {
      "lead": "Now read the file back. Check that it has every line the generator produced. Count the lines as you read them one at a time.",
      "steps": [
        "Write a generator and save its values to a file.",
        "Open the same file in read mode and loop over it.",
        "Print each stripped line and count them, then print count:"
      ],
      "code": "def rows():\n    yield \"a\"\n    yield \"b\"\n    yield \"c\"\n\nwith open(\"gen_read.txt\", \"w\") as my_flow:\n    for line in rows():\n        my_flow.write(line + \"\\n\")\ncount = 0\nwith open(\"gen_read.txt\", \"r\") as my_flow:\n    for line in my_flow:\n        print(line.strip())\n        count = count + 1\nprint(\"count:\", count)",
      "tip": "The file holds three lines, so count is 3. Reading line by line keeps memory small too.",
      "output": "a\nb\nc\ncount: 3"
    },
    "task": "Define a generator {{fn:rows}} yielding {{s:\"scarlet\"}}, {{s:\"green\"}} and {{s:\"teal\"}}. Write its values one per line to {{s:\"gen_read_task.txt\"}}. Open the file in read mode, loop over its lines, print each stripped line and count it, then print {{s:\"count:\"}} with the count.\nThe output is:\n{{out:scarlet\\ngreen\\nteal\\ncount: 3}}",
    "expected": "scarlet\ngreen\nteal\ncount: 3",
    "hint": "Write each value with line + a newline character. When reading, strip removes the newline, then add 1 to count for every line.",
    "require": {
      "re": /(?=[\s\S]*def rows\(\):)(?=[\s\S]*yield "scarlet")(?=[\s\S]*yield "teal")(?=[\s\S]*with open\("gen_read_task\.txt", "w"\) as f:)(?=[\s\S]*f\.write\(line \+ "\\n"\))(?=[\s\S]*with open\("gen_read_task\.txt", "r"\) as f:)(?=[\s\S]*for line in f:)(?=[\s\S]*print\(line\.strip\(\)\))(?=[\s\S]*count = count \+ 1)(?=[\s\S]*"count:")/,
      "message": "Write the generator values to the file, read the file back line by line, print each stripped line, and count them."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "when not to use a generator: data twice",
    "ref": {
      "title": "need it twice",
      "text": "A generator gives its values once. If you need to read the same data twice, such as a sum then a count, keep a list.",
      "code": "values = [3, 1, 4]\nprint(\"sum:\", sum(values))\nprint(\"count:\", len(values))\nprint(\"list can be read again\")",
      "line": "A generator gives its values once"
    },
    "lesson": {
      "lead": "Generators are for one pass through the data. If the same values are needed twice, a generator is the wrong tool. Keep a list when you need to read the data more than once.",
      "steps": [
        "Make a short list of numbers.",
        "Read it twice: once for a sum and once for a count or maximum.",
        "Print the rule: need it twice, keep a list."
      ],
      "code": "values = [3, 1, 4]\nprint(\"sum:\", sum(values))\nprint(\"count:\", len(values))\nprint(\"max:\", max(values))\nprint(\"list kept for two reads\")",
      "tip": "The list can be summed and counted in any order. A generator would be empty after the first full pass.",
      "output": "sum: 8\ncount: 3\nmax: 4\nlist kept for two reads"
    },
    "task": "Make the list {{v:tick}} with {{n:5}}, {{n:10}} and {{n:15}}. Print {{s:\"sum:\"}} with its sum, {{s:\"count:\"}} with its length and {{s:\"max:\"}} with its largest value. Then print {{s:\"list kept for two reads\"}}.\nThe output is:\n{{out:sum: 30\\ncount: 3\\nmax: 15\\nlist kept for two reads}}",
    "expected": "sum: 30\ncount: 3\nmax: 15\nlist kept for two reads",
    "hint": "A list can be read as many times as you need. Print sum(tick), len(tick) and max(tick), then the rule line.",
    "require": {
      "re": /(?=[\s\S]*tick = \[5, 10, 15\])(?=[\s\S]*"sum:", sum\(tick\))(?=[\s\S]*"count:", len\(tick\))(?=[\s\S]*"max:", max\(tick\))(?=[\s\S]*"list kept for two reads")/,
      "message": "Use the list for three reads (sum, count and max), then print the rule line."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "when not to use a generator: a short list to sort",
    "ref": {
      "title": "short list to sort",
      "text": "sorted() needs the values in a list or tuple; it returns a sorted list. For a short list you plan to sort, a plain list is clearer and fine.",
      "code": "short = [5, 2, 9, 1]\nprint(sorted(short))\nshort.sort()\nprint(short)",
      "line": "Sorted() needs the values in a list or tuple; it returns a sorted list"
    },
    "lesson": {
      "lead": "Sorting is another reason to keep a list. If the list is short and you want it in order, use a list. Generators are for streaming one pass, not for sorting.",
      "steps": [
        "Make a short list of numbers.",
        "Print sorted(short) to get a new sorted list.",
        "Call short.sort() to sort in place and print it again."
      ],
      "code": "short = [5, 2, 9, 1]\nprint(sorted(short))\nshort.sort()\nprint(short)\nprint(\"short list: use a list\")",
      "tip": "sorted returns a new list. short.sort() changes the list in place. Both need the values in memory.",
      "output": "[1, 2, 5, 9]\n[1, 2, 5, 9]\nshort list: use a list"
    },
    "task": "Make the short list {{v:short}} with {{n:7}}, {{n:1}}, {{n:5}} and {{n:3}}. Print {{fn:sorted}} of {{v:short}}, sort {{v:short}} in place with {{fn:short.sort}}, print it again, and print {{s:\"short list: use a list\"}}.\nThe output is:\n{{out:[1, 3, 5, 7]\\n[1, 3, 5, 7]\\nshort list: use a list}}",
    "expected": "[1, 3, 5, 7]\n[1, 3, 5, 7]\nshort list: use a list",
    "hint": "sorted(short) returns a new sorted list. short.sort() sorts the same list in place. Print both and the rule line.",
    "require": {
      "re": /(?=[\s\S]*short = \[7, 1, 5, 3\])(?=[\s\S]*print\(sorted\(short\)\))(?=[\s\S]*short\.sort\(\))(?=[\s\S]*print\(short\))(?=[\s\S]*"short list: use a list")/,
      "message": "Sort a short list both ways with sorted and sort(), then print the rule line."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "test a generator",
    "ref": {
      "title": "test with islice",
      "text": "Test a generator with three checks: pull the first three values with islice, check the empty case with limit 0, and check the full count.",
      "code": "check(\"first three:\", list(islice(count_up(10), 3)) == [1, 2, 3])\ncheck(\"empty:\", list(count_up(0)) == [])\ncheck(\"count:\", len(list(count_up(4))) == 4)",
      "line": "Test a generator with three checks: pull the first three values with islice, check the empty…"
    },
    "lesson": {
      "lead": "Use the Testing patterns on a generator. islice takes a few values without pulling the whole stream. Also check the empty case and the total count. Print pass or fail for each check.",
      "steps": [
        "Import islice and define a generator evens(limit).",
        "Write check(label, ok) that prints label and pass or fail.",
        "Check the first three values, the empty case, and the count."
      ],
      "code": "from itertools import islice\n\ndef evens(limit):\n    n = 2\n    while n <= limit:\n        yield n\n        n = n + 2\n\ndef check(label, ok):\n    print(label, \"pass\" if ok else \"fail\")\n\ncheck(\"first three:\", list(islice(evens(20), 3)) == [2, 4, 6])\ncheck(\"empty:\", list(evens(0)) == [])\ncheck(\"count:\", len(list(evens(8))) == 4)",
      "tip": "The empty case must return []. The count case pulls the whole short generator and checks its length.",
      "output": "first three: pass\nempty: pass\ncount: pass"
    },
    "task": "Write a generator {{fn:evens}} with a limit that yields {{n:2}}, {{n:4}}, {{n:6}} and so on up to the limit. Write {{fn:check}} that prints a label and {{s:\"pass\"}} when the condition is true, otherwise {{s:\"fail\"}}. Check {{s:\"first three:\"}} against the first {{n:3}} values from limit {{n:30}}, check {{s:\"empty:\"}} for limit {{n:0}}, and check {{s:\"count:\"}} for how many values limit {{n:10}} gives. Use {{fn:islice}} for the first check.\nThe output is:\n{{out:first three: pass\\nempty: pass\\ncount: pass}}",
    "expected": "first three: pass\nempty: pass\ncount: pass",
    "hint": "evens(30) starts 2, 4, 6. evens(0) yields nothing. evens(10) gives 2, 4, 6, 8, 10 so its count is 5.",
    "require": {
      "re": /(?=[\s\S]*from itertools import islice)(?=[\s\S]*def evens\(limit\):)(?=[\s\S]*while n <= limit:)(?=[\s\S]*yield n)(?=[\s\S]*n = n \+ 2)(?=[\s\S]*def check\(label, ok\):)(?=[\s\S]*"pass" if ok else "fail")(?=[\s\S]*list\(islice\(evens\(30\), 3\)\) == \[2, 4, 6\])(?=[\s\S]*"first three:")(?=[\s\S]*list\(evens\(0\)\) == \[\])(?=[\s\S]*"empty:")(?=[\s\S]*len\(list\(evens\(10\)\)\) == 5)(?=[\s\S]*"count:")/,
      "message": "Write evens and check, then run the first-three, empty and count checks."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "tags to file with checks",
    "intro": "Yield your own tags, save three to a file, then use islice, chain and check.",
    "task": "Pick your own tag prefix, such as {{s:\"tag\"}} or {{s:\"note\"}}, and a limit of at least {{n:3}}. Define a generator {{fn:tags}} with a limit that yields your prefix with a space and the numbers {{n:1}} to the limit. Write the tags for limit {{n:3}} to {{s:\"tags_task.txt\"}}, one per line, then read the file back, strip each line and print {{s:\"lines:\"}} with the list. Import {{fn:islice}} and {{fn:chain}}. Print {{s:\"short:\"}} with the list from {{fn:islice}} of {{fn:tags}} for limit {{n:9}}, {{n:2}}. Print {{s:\"joined:\"}} with the list from {{fn:chain}} of {{fn:tags}} for limit {{n:2}} and two words of your choice. Write {{fn:check}} that prints a label and {{s:\"pass\"}} or {{s:\"fail\"}}, then check {{s:\"file count:\"}} for the file line count and {{s:\"empty:\"}} for limit {{n:0}}. Choose your own prefix and closing words.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*from\s+itertools\s+import[^\n]*islice)(?=[\s\S]*from\s+itertools\s+import[^\n]*chain)(?=[\s\S]*def\s+tags\s*\()(?=[\s\S]*yield)(?=[\s\S]*islice\s*\(\s*tags\s*\(\s*9\s*\)\s*,\s*2\s*\))(?=[\s\S]*chain\s*\(\s*tags\s*\(\s*2\s*\))(?=[\s\S]*def\s+check\s*\()(?=[\s\S]*["']pass["'])(?=[\s\S]*["']fail["'])/,
      "message": "Write tags with yield, save three tags, then use islice, chain and check with pass/fail."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "bug bank: a generator used twice",
    "ref": {
      "title": "bug: used twice",
      "text": "A generator can be read only once. After the first full pass it is empty.",
      "code": "g = count_up(3)\nprint(\"first pass:\", list(g))\nprint(\"second pass:\", list(g))",
      "line": "A generator can be read only once"
    },
    "lesson": {
      "lead": "This bug bank shows a generator used twice. The first pass uses all the values. The second pass gets nothing. Show it with list() so you can see the empty list.",
      "steps": [
        "Write a small generator and save it in a variable g.",
        "Print list(g) as the first pass.",
        "Print list(g) again as the second pass and see that it is empty."
      ],
      "code": "def count_up(limit):\n    for my_wave in range(1, limit + 1):\n        yield my_wave\n\ng = count_up(3)\nprint(\"first pass:\", list(g))\nprint(\"second pass:\", list(g))\nprint(\"second pass is empty\")",
      "tip": "The generator keeps its place and then finishes. Once finished, it has no more values to give.",
      "output": "first pass: [1, 2, 3]\nsecond pass: []\nsecond pass is empty"
    },
    "task": "Define a generator {{fn:letters}} yielding {{s:\"x\"}}, {{s:\"y\"}} and {{s:\"z\"}}. Set {{v:chime}} to a generator from {{fn:letters}}. Print {{s:\"first:\"}} with {{fn:list}} of {{v:chime}}, then {{s:\"second:\"}} with {{fn:list}} of {{v:chime}} again. Print {{s:\"empty on the second pass\"}}.\nThe output is:\n{{out:first: ['x', 'y', 'z']\\nsecond: []\\nempty on the second pass}}",
    "expected": "first: ['x', 'y', 'z']\nsecond: []\nempty on the second pass",
    "hint": "The first list(chime) gives x, y, z and uses the generator up. The second list(chime) gives an empty list.",
    "require": {
      "re": /(?=[\s\S]*def letters\(\):)(?=[\s\S]*yield "x")(?=[\s\S]*yield "z")(?=[\s\S]*chime = letters\(\))(?=[\s\S]*print\("first:", list\(chime\)\))(?=[\s\S]*print\("second:", list\(chime\)\))(?=[\s\S]*"empty on the second pass")/,
      "message": "Make the generator variable, print its list twice, and print the empty-on-the-second-pass line."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "bug bank fix: list it or make a new generator",
    "ref": {
      "title": "fix: list or fresh",
      "text": "The fix for a generator used twice has two forms. If you need the values again, keep list(generator) in a variable and read the list.",
      "code": "kept = list(squares(3))\nprint(\"kept again:\", kept)\nprint(\"fresh:\", list(squares(3)))",
      "line": "The fix for a generator used twice has two forms"
    },
    "lesson": {
      "lead": "Fix the used-twice bug. Either turn the generator into a list once and reuse that list, or make a fresh generator each time you need a new pass.",
      "steps": [
        "Write a generator squares(limit) that yields square numbers.",
        "Show the empty second pass on g = squares(3).",
        "Fix it with kept = list(squares(3)) and with a fresh list(squares(3)) call."
      ],
      "code": "def squares(limit):\n    for n in range(1, limit + 1):\n        yield n * n\n\ng = squares(3)\nprint(\"first:\", list(g))\nprint(\"second:\", list(g))\nkept = list(squares(3))\nprint(\"kept again:\", kept)\nfresh = list(squares(3))\nprint(\"fresh:\", fresh)\nprint(\"fix: keep a list or make a new generator\")",
      "tip": "The list kept stays full for as many reads as you want. A fresh generator starts from the beginning.",
      "output": "first: [1, 4, 9]\nsecond: []\nkept again: [1, 4, 9]\nfresh: [1, 4, 9]\nfix: keep a list or make a new generator"
    },
    "task": "Define a generator {{fn:gen_squares}} yielding each number squared up to a limit. Set {{v:bell}} to {{fn:gen_squares}} for {{n:4}}, print {{s:\"first:\"}} with its list and {{s:\"second:\"}} with its list again. Set {{v:kept}} to a list from a fresh {{fn:gen_squares}} call and print {{s:\"kept again:\"}} with it. Set {{v:fresh}} to the list from another fresh call and print {{s:\"fresh:\"}} with it. Print {{s:\"fix: keep a list or make a new generator\"}}.\nThe output is:\n{{out:first: [1, 4, 9, 16]\\nsecond: []\\nkept again: [1, 4, 9, 16]\\nfresh: [1, 4, 9, 16]\\nfix: keep a list or make a new generator}}",
    "expected": "first: [1, 4, 9, 16]\nsecond: []\nkept again: [1, 4, 9, 16]\nfresh: [1, 4, 9, 16]\nfix: keep a list or make a new generator",
    "hint": "gen_squares(4) yields 1, 4, 9, 16. kept stores that list once. A fresh generator call gives the values again.",
    "require": {
      "re": /(?=[\s\S]*def gen_squares\(limit\):)(?=[\s\S]*yield n \* n)(?=[\s\S]*bell = gen_squares\(4\))(?=[\s\S]*print\("first:", list\(bell\)\))(?=[\s\S]*print\("second:", list\(bell\)\))(?=[\s\S]*kept = list\(gen_squares\(4\)\))(?=[\s\S]*print\("kept again:", kept\))(?=[\s\S]*fresh = list\(gen_squares\(4\)\))(?=[\s\S]*print\("fresh:", fresh\))(?=[\s\S]*"fix: keep a list or make a new generator")/,
      "message": "Show the empty second pass, then fix it with a kept list and a fresh generator."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "bug bank: return above the yield",
    "ref": {
      "title": "bug: return before yield",
      "text": "If a return sits before the yield inside a loop, the loop stops before any value is yielded. Because the function contains yield, calling it gives a generator, but list(gen) is empty.",
      "code": "def broken(limit):\n    for n in range(1, limit + 1):\n        return\n        yield n\nprint(list(broken(3)))",
      "line": "If a return sits before the yield inside a loop, the loop stops before any value is yielded"
    },
    "lesson": {
      "lead": "This bug bank looks at a yield inside a loop with a return above it. The return runs first and ends the generator at once, so the yield never runs.",
      "steps": [
        "Write broken(limit) with a for loop, a return, and a yield below it.",
        "Print list(broken(3)) to see the empty result.",
        "Write fixed(limit) without the early return and print list(fixed(3))."
      ],
      "code": "def broken(limit):\n    for n in range(1, limit + 1):\n        return\n        yield n\n\nprint(\"broken:\", list(broken(3)))\ndef fixed(limit):\n    for n in range(1, limit + 1):\n        yield n\nprint(\"fixed:\", list(fixed(3)))\nprint(\"fix: remove return above yield\")",
      "tip": "broken(3) is a generator because it contains yield, but its first step is return, so it yields nothing.",
      "output": "broken: []\nfixed: [1, 2, 3]\nfix: remove return above yield"
    },
    "task": "Write a broken generator {{fn:broken}} with a loop from {{n:1}} through a limit that has a return above a yield. Print {{s:\"broken:\"}} with its list for limit {{n:4}}. Write a fixed generator {{fn:fixed}} that yields the numbers without the early return, print {{s:\"fixed:\"}} with its list for limit {{n:4}}, and print {{s:\"fix: remove return above yield\"}}.\nThe output is:\n{{out:broken: []\\nfixed: [1, 2, 3, 4]\\nfix: remove return above yield}}",
    "expected": "broken: []\nfixed: [1, 2, 3, 4]\nfix: remove return above yield",
    "hint": "broken(4) returns on the first loop pass and gives an empty list. fixed(4) yields 1, 2, 3, 4 because the loop reaches yield each time.",
    "require": {
      "re": /(?=[\s\S]*def broken\(limit\):)(?=[\s\S]*for n in range\(1, limit \+ 1\):)(?=[\s\S]*return)(?=[\s\S]*yield n)(?=[\s\S]*print\("broken:", list\(broken\(4\)\)\))(?=[\s\S]*def fixed\(limit\):)(?=[\s\S]*print\("fixed:", list\(fixed\(4\)\)\))(?=[\s\S]*"fix: remove return above yield")/,
      "message": "Write the broken version with return before yield, print its empty list, then write fixed and print its values."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "bug bank: reading a huge list into memory",
    "ref": {
      "title": "bug: load it all",
      "text": "This bug bank reads every row into a list before doing any work. For a real huge file, that list can be too big for memory. The demo uses a small stand-in of 10,000 rows so it is safe.",
      "code": "with open(\"big.txt\", \"r\") as f:\n    all_lines = [line.strip() for line in f]\nprint(len(all_lines))",
      "line": "This bug bank reads every row into a list before doing any work"
    },
    "lesson": {
      "lead": "This bug bank reads every row into a list before doing any work. For a real huge file, that list can be too big for memory. The demo uses a small stand-in of 10,000 rows so it is safe.",
      "steps": [
        "Write 10,000 numbered lines to a sample file.",
        "Read all lines into one list with a comprehension.",
        "Print the list length, its sum, and a note that a huge file would hold every row at once."
      ],
      "code": "with open(\"gen_big.txt\", \"w\") as f:\n    for n in range(1, 10001):\n        f.write(str(n) + \"\\n\")\nwith open(\"gen_big.txt\", \"r\") as f:\n    all_lines = [line.strip() for line in f]\nprint(\"list rows:\", len(all_lines))\nprint(\"list sum:\", sum(int(my_beat) for my_beat in all_lines))\nprint(\"stand-in: a huge file would hold every row at once\")",
      "tip": "10,000 rows is safe for a lesson. A real data file can have millions of rows, and the list would grow with every row.",
      "output": "list rows: 10000\nlist sum: 50005000\nstand-in: a huge file would hold every row at once"
    },
    "task": "Set {{v:count}} to {{n:4000}} and write the numbers {{n:1}} through {{v:count}} to {{s:\"gen_big_task.txt\"}}, one per line. Open it in read mode, build {{v:all_lines}} as a list of stripped lines, print {{s:\"list rows:\"}} with the list length, print {{s:\"list sum:\"}} with the sum of its numbers, and print {{s:\"loaded all\"}}.\nThe output is:\n{{out:list rows: 4000\\nlist sum: 8002000\\nloaded all}}",
    "expected": "list rows: 4000\nlist sum: 8002000\nloaded all",
    "hint": "Set count = 4000, then write range(1, count + 1) one per line. This is the bug: all_lines grows with the whole file. For 4,000 rows it is safe, but a huge file would hold every row in memory at once.",
    "require": {
      "re": /count\s*=\s*4000[\s\S]*with open\("gen_big_task\.txt", "w"\) as f:[\s\S]*for n in range\(1, count \+ 1\):[\s\S]*f\.write\(str\(n\) \+ "\\n"\)[\s\S]*with open\("gen_big_task\.txt", "r"\) as f:[\s\S]*all_lines = \[line\.strip\(\) for line in f\][\s\S]*"list rows:", len\(all_lines\)[\s\S]*"list sum:", sum\(int\(x\) for x in all_lines\)[\s\S]*"loaded all"/,
      "message": "Write the numbered file, load every line into one list, print its length and sum, and print loaded all."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "bug bank fix: process one line at a time",
    "ref": {
      "title": "fix: generator file reader",
      "text": "Fix the huge-list bug with a generator file reader. read_numbers(path) opens the file and yields one number per line.",
      "code": "def read_numbers(path):\n    with open(path, \"r\") as my_tune:\n        for line in my_tune:\n            yield int(line.strip())\ntotal = sum(read_numbers(path))",
      "line": "Fix the huge-list bug with a generator file reader"
    },
    "lesson": {
      "lead": "Fix the huge-list bug. Read the file with a generator that yields one number per line. Add or count values as they stream past, so memory stays small.",
      "steps": [
        "Write a numbered sample file as in lesson 34.",
        "Write read_numbers(path) that opens the file and yields int(line.strip()) for each line.",
        "Use sum for the total and sum(1 for _ in ...) for the count, then print both."
      ],
      "code": "with open(\"gen_stream.txt\", \"w\") as my_bell:\n    for n in range(1, 10001):\n        my_bell.write(str(n) + \"\\n\")\n\ndef read_numbers(path):\n    with open(path, \"r\") as my_bell:\n        for line in my_bell:\n            yield int(line.strip())\n\nprint(\"count:\", sum(1 for _ in read_numbers(\"gen_stream.txt\")))\nprint(\"total:\", sum(read_numbers(\"gen_stream.txt\")))\nprint(\"one line at a time\")",
      "tip": "Each pass opens the file and streams the numbers again. No list of all the rows is made.",
      "output": "count: 10000\ntotal: 50005000\none line at a time"
    },
    "task": "Set {{v:count}} to {{n:300}} and write the numbers {{n:1}} through {{v:count}} to {{s:\"gen_stream_task.txt\"}}, one per line. Write a generator {{fn:read_numbers}} that opens a path and yields each line as a whole number. Print {{s:\"count:\"}} with the number of values from one pass, print {{s:\"total:\"}} with the sum from a second pass, and print {{s:\"one line at a time\"}}.\nThe output is:\n{{out:count: 300\\ntotal: 45150\\none line at a time}}",
    "expected": "count: 300\ntotal: 45150\none line at a time",
    "hint": "Set count = 300, then write range(1, count + 1). In read_numbers, open the path and yield int(line.strip()) for each line. Use sum(1 for _ in read_numbers(path)) for the count and sum(read_numbers(path)) for the total.",
    "require": {
      "re": /count\s*=\s*300[\s\S]*with open\("gen_stream_task\.txt", "w"\) as f:[\s\S]*for n in range\(1, count \+ 1\):[\s\S]*f\.write\(str\(n\) \+ "\\n"\)[\s\S]*def read_numbers\(path\):[\s\S]*with open\(path, "r"\) as f:[\s\S]*for line in f:[\s\S]*yield int\(line\.strip\(\)\)[\s\S]*sum\(1 for _ in read_numbers\("gen_stream_task\.txt"\)\)[\s\S]*sum\(read_numbers\("gen_stream_task\.txt"\)\)[\s\S]*"count:"[\s\S]*"total:"[\s\S]*"one line at a time"/,
      "message": "Write the file, define the generator reader, then print the count, total and one-line-at-a-time line using separate passes."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "compass runs out once",
    "intro": "Show your own compass generator running out, clean squares and file readers with yield.",
    "task": "Pick three direction words of your own for a generator {{fn:compass}} that yields them. Set {{v:g}} to {{fn:compass}}, print {{s:\"first:\"}} with its list and {{s:\"second:\"}} with its list again to show it runs out. Define a generator {{fn:squares}} with a limit that yields each square from one squared up to the limit squared, with no return above the yield. Print {{s:\"squares:\"}} with its list for a limit of at least {{n:3}}. Write at least {{n:4}} whole numbers of your choice to {{s:\"stream_task.txt\"}}, one per line. Write a generator {{fn:read_nums}} that opens a path and yields each non-empty stripped line as an int; print {{s:\"file sum:\"}} with {{fn:sum}} of a fresh {{fn:read_nums}} call. Print {{s:\"fixed: True\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+compass\s*\(\s*\))(?=[\s\S]*yield)(?=[\s\S]*g\s*=\s*compass\s*\(\s*\))(?=[\s\S]*["']first:["'])(?=[\s\S]*["']second:["'])(?=[\s\S]*def\s+squares\s*\()(?=[\s\S]*def\s+read_nums\s*\()(?=[\s\S]*sum\s*\(\s*read_nums\s*\([^)]*\)\s*\))(?=[\s\S]*["']fixed: True["'])/,
      "message": "Write compass, squares and read_nums with yield, show the first and second list, and print the labels."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: make one value at a time",
    "ref": {
      "title": "one at a time",
      "text": "A generator makes one value at a time. yield pauses after each value, and a loop or sum asks for the next one.",
      "code": "def squares(limit):\n    for n in range(1, limit + 1):\n        yield n * n\nprint(next(squares(5)))\nprint(sum(squares(4)))",
      "line": "A generator makes one value at a time"
    },
    "lesson": {
      "lead": "Recap the main idea. A generator makes one value at a time. You can pull one value with next, loop over all values, or add them with sum.",
      "steps": [
        "Write a generator squares(limit) that yields n * n.",
        "Print the first value with next(squares(5)).",
        "Loop over squares(4), then print sum(squares(4))."
      ],
      "code": "def squares(limit):\n    for n in range(1, limit + 1):\n        yield n * n\n\nprint(\"first:\", next(squares(5)))\nfor value in squares(4):\n    print(value)\nprint(\"sum:\", sum(squares(4)))",
      "tip": "Each call to next or each loop asks for one value. Nothing more is made until asked.",
      "output": "first: 1\n1\n4\n9\n16\nsum: 30"
    },
    "task": "Define a generator {{fn:threes}} yielding {{n:3}}, {{n:6}}, {{n:9}} and so on up to a limit. Print {{s:\"first:\"}} with {{fn:next}} of {{fn:threes}} for limit {{n:9}}, then loop over {{fn:threes}} for limit {{n:9}} and print each value, then print {{s:\"total:\"}} with the sum for limit {{n:9}}.\nThe output is:\n{{out:first: 3\\n3\\n6\\n9\\ntotal: 18}}",
    "expected": "first: 3\n3\n6\n9\ntotal: 18",
    "hint": "threes(9) yields 3, 6 and 9. Its first value is 3, its loop prints all three values, and the sum is 18.",
    "require": {
      "re": /(?=[\s\S]*def threes\(limit\):)(?=[\s\S]*while n <= limit:)(?=[\s\S]*yield n)(?=[\s\S]*n = n \+ 3)(?=[\s\S]*"first:", next\(threes\(9\)\))(?=[\s\S]*for value in threes\(9\):)(?=[\s\S]*print\(value\))(?=[\s\S]*"total:", sum\(threes\(9\)\))/,
      "message": "Write threes, pull the first value with next, loop over threes(9), and sum threes(9)."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: chain small steps",
    "ref": {
      "title": "chain steps",
      "text": "A pipeline chains small generators. count_up makes numbers, doubled turns each into double, and islice takes only a few.",
      "code": "pipeline = doubled(count_up(10))\nprint(list(islice(pipeline, 5)))\nprint(sum(doubled(count_up(4))))",
      "line": "A pipeline chains small generators"
    },
    "lesson": {
      "lead": "Recap the pipeline idea. Small generators join into a chain. Each stage takes values from the stage before and passes new values on.",
      "steps": [
        "Write count_up(limit) yielding 1 through limit.",
        "Write doubled(values) yielding n * 2 for each n in values.",
        "Join them and take the first five with islice, then sum a fresh chain."
      ],
      "code": "from itertools import islice\n\ndef count_up(limit):\n    for n in range(1, limit + 1):\n        yield n\n\ndef doubled(values):\n    for n in values:\n        yield n * 2\n\npipeline = doubled(count_up(10))\nprint(list(islice(pipeline, 5)))\nprint(\"sum:\", sum(doubled(count_up(4))))",
      "tip": "doubled pulls from count_up one value at a time. islice pulls only five values from the end of the chain.",
      "output": "[2, 4, 6, 8, 10]\nsum: 20"
    },
    "task": "Define a generator {{fn:words}} yielding {{s:\"rust\"}}, {{s:\"green\"}} and {{s:\"cobalt\"}}, and a generator {{fn:tags}} that yields each word with an exclamation mark added. Import {{fn:islice}}. Print the first {{n:2}} tags as a list, print all tags from a fresh chain as a list, and print {{s:\"chained\"}}.\nThe output is:\n{{out:['rust!', 'green!']\\n['rust!', 'green!', 'cobalt!']\\nchained}}",
    "expected": "['rust!', 'green!']\n['rust!', 'green!', 'cobalt!']\nchained",
    "hint": "islice(tags(words()), 2) gives rust! and green!. A fresh tags(words()) gives all three tags.",
    "require": {
      "re": /(?=[\s\S]*from itertools import islice)(?=[\s\S]*def words\(\):)(?=[\s\S]*yield "rust")(?=[\s\S]*def tags\(values\):)(?=[\s\S]*for word in values:)(?=[\s\S]*yield word \+ "!")(?=[\s\S]*islice\(tags\(words\(\)\), 2\))(?=[\s\S]*list\(tags\(words\(\)\)\))(?=[\s\S]*"chained")/,
      "message": "Write words and tags, then print the first two tags, all tags from a fresh chain, and the chained line."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: only pull what you need",
    "ref": {
      "title": "pull what you need",
      "text": "An endless generator is safe when the consumer pulls only what it needs. islice pulls a fixed number of values.",
      "code": "print(list(islice(natural(), 4)))\nprint(sum(islice(natural(), 100)))",
      "line": "An endless generator is safe when the consumer pulls only what it needs"
    },
    "lesson": {
      "lead": "Recap the last idea. Lazy generators only run when asked. Pull just the first few with islice or sum the first n with islice. The generator can be endless and still stay safe.",
      "steps": [
        "Write natural() with while True that yields 1, 2, 3 and so on.",
        "Print list(islice(natural(), 4)) for the first four values.",
        "Print sum(islice(natural(), 100)) for the sum of the first hundred."
      ],
      "code": "from itertools import islice\n\ndef natural():\n    n = 1\n    while True:\n        yield n\n        n = n + 1\n\nprint(list(islice(natural(), 4)))\nprint(\"sum 100:\", sum(islice(natural(), 100)))",
      "tip": "natural never stops by itself, but islice takes only the number you ask for. The rest of the endless stream is never computed.",
      "output": "[1, 2, 3, 4]\nsum 100: 5050"
    },
    "task": "Define an endless generator {{fn:powers_of_three}} that starts at {{n:1}}, yields the current value and multiplies it by {{n:3}} each time. Import {{fn:islice}}. Print the first {{n:5}} values as a list, and print {{s:\"sum 6:\"}} with the sum of the first {{n:6}} values.\nThe output is:\n{{out:[1, 3, 9, 27, 81]\\nsum 6: 364}}",
    "expected": "[1, 3, 9, 27, 81]\nsum 6: 364",
    "hint": "The first five powers are 1, 3, 9, 27, 81. The first six powers add to 364. Use while True and yield before multiplying n.",
    "require": {
      "re": /(?=[\s\S]*from itertools import islice)(?=[\s\S]*def powers_of_three\(\):)(?=[\s\S]*n = 1)(?=[\s\S]*while True:)(?=[\s\S]*yield n)(?=[\s\S]*n = n \* 3)(?=[\s\S]*list\(islice\(powers_of_three\(\), 5\)\))(?=[\s\S]*sum\(islice\(powers_of_three\(\), 6\)\))(?=[\s\S]*"sum 6:")/,
      "message": "Write the endless powers generator and use islice to print the first five and sum the first six."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "even picks and file chunks",
    "intro": "Pull together generators, islice, a dataclass, chunked CSV and checks with your own data.",
    "task": "Build your own generator report. Import {{fn:islice}}, {{fn:dataclass}}, {{fn:io}} and {{fn:pd}}. Write generator {{fn:twos}} yielding evens up to a limit. Print {{s:\"first three:\"}} with the first {{n:3}} values from a limit of your choice of at least {{n:10}}, and {{s:\"sum:\"}} for another limit of your choice. Define dataclass {{fn:Pick}} ({{v:name}}, {{v:qty}}) and generator {{fn:picks}} yielding {{fn:Pick}} rows for at least three items with your own names and quantities. Print {{s:\"names:\"}} with the names and {{s:\"qty total:\"}} with the sum of qty. Read CSV text with header {{s:\"part,qty\"}} and your own rows with {{fn:pd.read_csv}} on {{fn:io.StringIO}} in chunks of {{n:2}}; count chunks and sum qty. Print {{s:\"chunks:\"}} with the chunk count and {{s:\"csv total:\"}} with the total. Write {{fn:check}} to print a label and {{s:\"pass\"}} or {{s:\"fail\"}}; check {{s:\"first three:\"}} and {{s:\"empty:\"}} for limit {{n:0}}, then print {{s:\"generator report done\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*from\s+itertools\s+import\s+islice)(?=[\s\S]*@dataclass)(?=[\s\S]*def\s+twos\s*\()(?=[\s\S]*yield)(?=[\s\S]*def\s+picks\s*\()(?=[\s\S]*islice\s*\()(?=[\s\S]*chunksize\s*=\s*2)(?=[\s\S]*def\s+check\s*\()(?=[\s\S]*generator report done)/,
      "message": "Use twos and picks generators, islice, chunked CSV with chunksize=2 and the check helper, then print the report."
    },
    "open": true
  }
];
