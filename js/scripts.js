// Command-line scripts: what a script is, the main guard, argv,
// exit codes, stdin lines, stdout and stderr, argparse positionals,
// flags, defaults, typed values and help, environment settings,
// tidy tables, report paths, light pathlib, a complete report script
// and when to keep a script or move the work into a function.
// 33 lessons, six challenges and the exit last.

export const SCRIPTS_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "a script runs",
    "ref": {
      "title": "a script runs",
      "text": "A script is a text file of Python statements. When you start the file, Python runs the statements from top to bottom.",
      "code": "import sys\nprint(\"script name:\", __name__)\nprint(\"script started\")\nprint(\"rows: 3\")",
      "line": "A script is a text file of Python statements"
    },
    "lesson": {
      "lead": "A script is a text file of Python statements. When you start the file, Python runs the statements from top to bottom. The special name __name__ is set to __main__ for the file you started.",
      "steps": [
        "Print the special name Python gives the running file.",
        "Print a start line and a fixed row count.",
        "Keep the output short and deterministic."
      ],
      "code": "import sys\nprint(\"script name:\", __name__)\nprint(\"script started\")\nprint(\"rows: 3\")",
      "tip": "The file is the program. You do not need a class or a framework to start with a useful script.",
      "output": "script name: __main__\nscript started\nrows: 3\n"
    },
    "task": "Print {{s:\"run as:\"}} and {{v:__name__}}, then print {{s:\"job started\"}} and {{s:\"rows: 5\"}}. Show this output: {{out:run as: __main__\\njob started\\nrows: 5}}.",
    "expected": "run as: __main__\njob started\nrows: 5",
    "hint": "Use print for the first script. The output is the proof that the file ran.",
    "require": {
      "re": /^(?=[\s\S]*print\s*\(["']run as:["'],\s*__name__\))(?=[\s\S]*print\s*\(["']job started["']\))(?=[\s\S]*print\s*\(["']rows: 5["']\))/,
      "message": "Print the run name from __name__, then the two fixed lines for the script."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "the main guard",
    "ref": {
      "title": "the main guard",
      "text": "The main guard checks whether this file is the program that started. Put the work in main() and call it only when __name__ is __main__.",
      "code": "import sys\ndef main():\n    print(\"work: 3 rows\")\nif __name__ == \"__main__\":\n    main()",
      "line": "The main guard checks whether this file is the program that started"
    },
    "lesson": {
      "lead": "The main guard checks whether this file is the program that started. Put the work in main() and call it only when __name__ is __main__. That keeps the file safe to import later.",
      "steps": [
        "Define a main function with one print line.",
        "Add the guard that compares __name__ with __main__.",
        "Call main only inside the guard."
      ],
      "code": "import sys\ndef main():\n    print(\"report ready\")\n\nif __name__ == \"__main__\":\n    main()",
      "tip": "The guard is two lines. It keeps the entry point separate from the functions that do the work.",
      "output": "report ready\n"
    },
    "task": "Define {{fn:main}} to print {{s:\"task ready\"}} and {{s:\"items: 4\"}}. Add the {{v:__name__}} guard that compares it to {{s:\"__main__\"}} and calls {{fn:main}} inside. Show this output: {{out:task ready\\nitems: 4}}.",
    "expected": "task ready\nitems: 4",
    "hint": "The guard uses two underscores on each side of name and main. Do not use one underscore.",
    "require": {
      "re": /^(?=[\s\S]*def main\s*\(\):[\s\S]*print\s*\(["']task ready["']\))(?=[\s\S]*print\s*\(["']items: 4["']\))(?=[\s\S]*if\s+__name__\s*==\s*["']__main__["']\s*:[\s\S]*main\s*\(\))/,
      "message": "Define main with the two fixed prints, then add the __name__ guard and call main inside it."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "why the guard helps",
    "ref": {
      "title": "why the guard helps",
      "text": "When another file imports your script, __name__ is the module name, not __main__. The guard then stays closed, so importing the file does not start the work by accident.",
      "code": "import sys\ndef main():\n    print(\"main ran\")\nif __name__ == \"__main__\":\n    main()\nprint(\"guard checked\")",
      "line": "When another file imports your script, __name__ is the module name, not __main__"
    },
    "lesson": {
      "lead": "When another file imports your script, __name__ is the module name, not __main__. The guard then stays closed, so importing the file does not start the work by accident.",
      "steps": [
        "Define main with one print line.",
        "Add the main guard and call main inside it.",
        "Print a line after the guard to show the file continues."
      ],
      "code": "import sys\ndef main():\n    print(\"main ran\")\n\nif __name__ == \"__main__\":\n    main()\nprint(\"guard checked\")",
      "tip": "The guard does not hide the functions. It only controls the call that starts the work.",
      "output": "main ran\nguard checked\n"
    },
    "task": "Define {{fn:main}} to print {{s:\"runner active\"}}. Add the main guard and call {{fn:main}} inside it, then print {{s:\"guard checked\"}} after the guard. Show this output: {{out:runner active\\nguard checked}}.",
    "expected": "runner active\nguard checked",
    "hint": "The guard is a normal if statement. It runs at the point where it appears in the file.",
    "require": {
      "re": /^(?=[\s\S]*def main\s*\(\):[\s\S]*print\s*\(["']runner active["']\))(?=[\s\S]*if\s+__name__\s*==\s*["']__main__["']\s*:[\s\S]*main\s*\(\)[\s\S]*print\s*\(["']guard checked["']\))/,
      "message": "Define main, call it inside the __name__ guard, then print the guard line after the guard."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "argv basics",
    "ref": {
      "title": "argv basics",
      "text": "argv is the list of words typed after the program name. The first item is the program name.",
      "code": "import sys\nsys.argv = [\"report.py\", \"sales\", \"2026\"]\nprint(\"program:\", sys.argv[0])\nprint(\"args:\", sys.argv[1:])\nprint(\"count:\", len(sys.argv) - 1)",
      "line": "Argv is the list of words typed after the program name"
    },
    "lesson": {
      "lead": "sys.argv is the list of words typed after the program name. The first item is the program name. The rest are the arguments. Set it to a fixed list when you test a script.",
      "steps": [
        "Set sys.argv to a fixed program name and three arguments.",
        "Print the program name and the argument list.",
        "Print the number of arguments."
      ],
      "code": "import sys\nsys.argv = [\"count.py\", \"alpha\", \"beta\", \"gamma\"]\nprint(\"program:\", sys.argv[0])\nprint(\"args:\", sys.argv[1:])\nprint(\"count:\", len(sys.argv) - 1)",
      "tip": "The program name is always at index 0. Slice from index 1 to get only the arguments.",
      "output": "program: count.py\nargs: ['alpha', 'beta', 'gamma']\ncount: 3\n"
    },
    "task": "Set {{v:args}} to the list with the program name {{s:\"parse.py\"}} and the values {{s:\"crimson\"}}, {{s:\"green\"}}, and {{s:\"indigo\"}}, and set {{v:sys.argv}} to {{v:args}}. Print the program name at index {{n:0}}, the arguments from index {{n:1}}, and the argument count from the list length minus {{n:1}}. Show this output: {{out:program: parse.py\\nargs: ['crimson', 'green', 'indigo']\\ncount: 3}}.",
    "expected": "program: parse.py\nargs: ['crimson', 'green', 'indigo']\ncount: 3",
    "hint": "argv is a list of strings. Index zero is the program name, and a slice from index one holds the arguments.",
    "require": {
      "re": /^(?=[\s\S]*import\s+sys)(?=[\s\S]*\bargs\s*=\s*\[["']parse\.py["'],\s*["']crimson["'],\s*["']green["'],\s*["']indigo["']\])(?=[\s\S]*sys\.argv\s*=\s*args)(?=[\s\S]*sys\.argv\[0\])(?=[\s\S]*sys\.argv\[1:\])(?=[\s\S]*len\s*\(\s*sys\.argv\s*\)\s*-\s*1)/,
      "message": "Set sys.argv to the fixed list, then print the program name, the argument slice and the argument count."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "name and count",
    "ref": {
      "title": "name and count",
      "text": "A script often needs its own name and the number of arguments. Use sys.argv[0] for the name and len(sys.argv) - 1 for the count. Keep the two ideas separate.",
      "code": "import sys\nsys.argv = [\"tool.py\", \"input\"]\nprint(\"name:\", sys.argv[0])\nprint(\"total items:\", len(sys.argv))\nprint(\"arguments:\", len(sys.argv) - 1)",
      "line": "A script often needs its own name and the number of arguments"
    },
    "lesson": {
      "lead": "A script often needs its own name and the number of arguments. Use sys.argv[0] for the name and len(sys.argv) - 1 for the count. Keep the two ideas separate.",
      "steps": [
        "Set a fixed argv list with two arguments.",
        "Print the program name and the total list length.",
        "Print the argument count and the last argument."
      ],
      "code": "import sys\nsys.argv = [\"check.py\", \"one\", \"two\"]\nprint(\"name:\", sys.argv[0])\nprint(\"total items:\", len(sys.argv))\nprint(\"arguments:\", len(sys.argv) - 1)\nprint(\"last:\", sys.argv[-1])",
      "tip": "len(sys.argv) includes the program name. Subtract one when the report asks for the number of arguments.",
      "output": "name: check.py\ntotal items: 3\narguments: 2\nlast: two\n"
    },
    "task": "Set {{v:args}} to the list with the program name {{s:\"quiz.py\"}} and the words {{s:\"math\"}}, {{s:\"sci\"}}, and {{s:\"art\"}}, and set {{v:sys.argv}} to {{v:args}}. Print the program name, the total number of list items, the number of arguments, and the last argument. Show this output: {{out:name: quiz.py\\ntotal items: 4\\narguments: 3\\nlast: art}}.",
    "expected": "name: quiz.py\ntotal items: 4\narguments: 3\nlast: art",
    "hint": "A negative index reads from the end. The last word on the command line is at index minus one.",
    "require": {
      "re": /^(?=[\s\S]*\bargs\s*=\s*\[["']quiz\.py["'],\s*["']math["'],\s*["']sci["'],\s*["']art["']\])(?=[\s\S]*sys\.argv\s*=\s*args)(?=[\s\S]*len\s*\(\s*sys\.argv\s*\))(?=[\s\S]*len\s*\(\s*sys\.argv\s*\)\s*-\s*1)(?=[\s\S]*sys\.argv\[-1\])/,
      "message": "Set sys.argv to the fixed list and print its name, length, argument count and last item."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "argv audit with your own arguments",
    "intro": "Pick your own program name, flags and values, then audit argv and show a usage message.",
    "task": "Set {{v:sys.argv}} to a list with your own program name and at least four arguments: at least two flags that start with {{s:\"--\"}} and at least two values that do not. Print {{s:\"program:\"}} with the program name, {{s:\"args:\"}} with the arguments from index {{n:1}}, {{s:\"count:\"}} with the argument count, {{s:\"flags:\"}} with the flags, {{s:\"values:\"}} with the values, and {{s:\"exit code: 0\"}}. Then set {{v:sys.argv}} to a list with only your program name, print a usage line starting with {{s:\"usage:\"}} that names your program, and print {{s:\"exit code: 1\"}}. Print {{s:\"what you built: an argv audit that prints the program name, arguments and count, and shows a usage message when an argument is missing.\"}}. Pick your own program name, flags and values.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+sys)(?=[\s\S]*sys\.argv\s*=)(?=[\s\S]*startswith\s*\(\s*["']--["']\s*\))(?=[\s\S]*usage:)(?=[\s\S]*exit code: 1)(?=[\s\S]*what you built: an argv audit)(?=[\s\S]*print\s*\()/,
      "message": "Import sys, set sys.argv, split flags with startswith('--'), print program, args, count, flags, values and exit code 0, then show a usage line and exit code 1."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "read arguments",
    "ref": {
      "title": "read arguments",
      "text": "Arguments arrive as strings. Convert the ones that must be numbers with int or float.",
      "code": "import sys\nsys.argv = [\"sum.py\", \"4\", \"7\"]\nvalues = [int(arg) for arg in sys.argv[1:]]\nprint(\"values:\", values)\nprint(\"total:\", sum(values))",
      "line": "Arguments arrive as strings"
    },
    "lesson": {
      "lead": "Arguments arrive as strings. Convert the ones that must be numbers with int or float. Keep the conversion close to the place where you use the value.",
      "steps": [
        "Set a fixed argv list with three number strings.",
        "Convert the arguments after the program name to integers.",
        "Print the values, total and count."
      ],
      "code": "import sys\nsys.argv = [\"sum.py\", \"10\", \"20\", \"30\"]\nvalues = [int(arg) for arg in sys.argv[1:]]\nprint(\"values:\", values)\nprint(\"total:\", sum(values))\nprint(\"count:\", len(values))",
      "tip": "If an argument may be missing or may not be a number, check it before int. A failed int stops the script.",
      "output": "values: [10, 20, 30]\ntotal: 60\ncount: 3\n"
    },
    "task": "Set {{v:args}} to the list with the program name {{s:\"stats.py\"}} and the values {{s:\"5\"}}, {{s:\"10\"}}, {{s:\"15\"}}, and {{s:\"20\"}}, and set {{v:sys.argv}} to {{v:args}}. Convert the arguments from index {{n:1}} to integers in {{v:values}}, then print the values, their total, and their count. Show this output: {{out:values: [5, 10, 15, 20]\\ntotal: 50\\ncount: 4}}.",
    "expected": "values: [5, 10, 15, 20]\ntotal: 50\ncount: 4",
    "hint": "The slice skips the program name. A list comprehension converts each remaining string to an integer.",
    "require": {
      "re": /^(?=[\s\S]*import\s+sys)(?=[\s\S]*\bargs\s*=\s*\[["']stats\.py["'],\s*["']5["'],\s*["']10["'],\s*["']15["'],\s*["']20["']\])(?=[\s\S]*sys\.argv\s*=\s*args)(?=[\s\S]*int\s*\(\s*arg\s*\))(?=[\s\S]*sum\s*\(\s*values\s*\))(?=[\s\S]*len\s*\(\s*values\s*\))/,
      "message": "Set sys.argv to the fixed list, convert the arguments to integers, and print the values, total and count."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "missing argument",
    "ref": {
      "title": "missing argument",
      "text": "A missing argument is a normal user mistake. Check the count before you read the value.",
      "code": "import sys\nsys.argv = [\"greet.py\"]\nargs = sys.argv[1:]\nif not args:\n    print(\"usage: greet.py <name>\")\n    print(\"exit code: 1\")",
      "line": "A missing argument is a normal user mistake"
    },
    "lesson": {
      "lead": "A missing argument is a normal user mistake. Check the count before you read the value. Print a short usage line and a failure code instead of letting an index error stop the script.",
      "steps": [
        "Set a fixed argv list with no arguments.",
        "Check whether the argument list is empty.",
        "Print a usage line and a failure code when it is empty."
      ],
      "code": "import sys\nsys.argv = [\"copy.py\"]\nargs = sys.argv[1:]\nif not args:\n    print(\"usage: copy.py <name>\")\n    print(\"exit code: 1\")\nelse:\n    print(\"name:\", args[0])",
      "tip": "The check comes before args[0]. That order prevents an index error when the user forgets the value.",
      "output": "usage: copy.py <name>\nexit code: 1\n"
    },
    "task": "Set {{v:sys.argv}} to a list holding only {{s:\"move.py\"}} and set {{v:args}} from index {{n:1}} of the list. If the arguments are empty, print {{s:\"usage: move.py <source>\"}} and {{s:\"exit code: 1\"}}; otherwise print {{s:\"name:\"}} and the first argument. Show this output: {{out:usage: move.py <source>\\nexit code: 1}}.",
    "expected": "usage: move.py <source>\nexit code: 1",
    "hint": "An empty list is false in an if check. Use not args to mean no arguments were given.",
    "require": {
      "re": /^(?=[\s\S]*sys\.argv\s*=\s*\[["']move\.py["']\])(?=[\s\S]*args\s*=\s*sys\.argv\[1:\])(?=[\s\S]*if\s+not\s+args)(?=[\s\S]*usage: move\.py <source>)(?=[\s\S]*exit code: 1)/,
      "message": "Set the fixed argv, test for an empty argument list, and print the usage line and exit code."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "exit code zero",
    "ref": {
      "title": "exit code zero",
      "text": "A script can return a number when it ends. Zero means success.",
      "code": "import sys\ndef main():\n    print(\"work done\")\n    return 0\ntry:\n    sys.exit(main())\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)",
      "line": "A script can return a number when it ends"
    },
    "lesson": {
      "lead": "A script can return a number when it ends. Zero means success. One common pattern is to return 0 from main and call sys.exit with that value. Catch SystemExit in a demo so the worker can print the code.",
      "steps": [
        "Define main that prints a result and returns 0.",
        "Call sys.exit with the return value inside a try block.",
        "Catch SystemExit and print its code."
      ],
      "code": "import sys\ndef main():\n    print(\"work done\")\n    return 0\ntry:\n    sys.exit(main())\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)",
      "tip": "The try block is for the demo. In a real script you can let sys.exit end the process after main returns.",
      "output": "work done\nexit code: 0\n"
    },
    "task": "Define {{fn:main}} to print {{s:\"batch done\"}} and return {{n:0}}. Call {{fn:sys.exit}} on the result of {{fn:main}} inside a try block, catch {{v:SystemExit}} as {{v:exc}}, and print the exit code from {{v:exc.code}}. Show this output: {{out:batch done\\nexit code: 0}}.",
    "expected": "batch done\nexit code: 0",
    "hint": "Zero is the usual success code. The shell can check it without reading the printed text.",
    "require": {
      "re": /^(?=[\s\S]*def main\s*\(\):[\s\S]*print\s*\(["']batch done["']\)[\s\S]*return\s+0)(?=[\s\S]*try:\s*[\s\S]*sys\.exit\s*\(main\s*\(\)\)[\s\S]*except\s+SystemExit\s+as\s+exc:[\s\S]*exc\.code)/,
      "message": "Define main to print and return zero, catch SystemExit around sys.exit of main, and print the exit code."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "exit code one",
    "ref": {
      "title": "exit code one",
      "text": "A failure should return a non-zero code. One is a common general failure.",
      "code": "import sys\ndef main():\n    print(\"bad input\")\n    return 1\ntry:\n    sys.exit(main())\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)",
      "line": "A failure should return a non-zero code"
    },
    "lesson": {
      "lead": "A failure should return a non-zero code. One is a common general failure. Print a clear message first, then return 1 so the caller knows the job did not finish.",
      "steps": [
        "Define main that prints a failure message and returns 1.",
        "Call sys.exit with the return value and catch it.",
        "Print the failure code."
      ],
      "code": "import sys\ndef main():\n    print(\"missing rows\")\n    return 1\ntry:\n    sys.exit(main())\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)",
      "tip": "The printed message is for the person. The exit code is for the shell or the next program in a pipeline.",
      "output": "missing rows\nexit code: 1\n"
    },
    "task": "Define {{fn:main}} to print {{s:\"file missing\"}} and return {{n:1}}. Call {{fn:sys.exit}} on the result of {{fn:main}} inside a try block, catch {{v:SystemExit}} as {{v:exc}}, and print the exit code from {{v:exc.code}}. Show this output: {{out:file missing\\nexit code: 1}}.",
    "expected": "file missing\nexit code: 1",
    "hint": "A non-zero code tells the caller that the result is not complete. Use one clear failure code before you add more.",
    "require": {
      "re": /^(?=[\s\S]*def main\s*\(\):[\s\S]*print\s*\(["']file missing["']\)[\s\S]*return\s+1)(?=[\s\S]*sys\.exit\s*\(main\s*\(\)\))(?=[\s\S]*except\s+SystemExit\s+as\s+exc:[\s\S]*exc\.code)/,
      "message": "Define main to print and return one, catch SystemExit around sys.exit of main, and print the exit code."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "say why it failed",
    "ref": {
      "title": "say why it failed",
      "text": "A failure code alone is not enough. Print a short reason before you return.",
      "code": "import sys\ndef main(rows):\n    if not rows:\n        print(\"error: no rows to read\")\n        return 1\n    print(\"rows:\", len(rows))\n    return 0",
      "line": "A failure code alone is not enough"
    },
    "lesson": {
      "lead": "A failure code alone is not enough. Print a short reason before you return. Check the input first, then decide whether the script can continue.",
      "steps": [
        "Define main that takes a list of rows.",
        "If the list is empty, print an error and return 1.",
        "Otherwise print the row count and return 0."
      ],
      "code": "import sys\ndef main(rows):\n    if not rows:\n        print(\"error: no rows to read\")\n        return 1\n    print(\"rows:\", len(rows))\n    return 0\ntry:\n    sys.exit(main([]))\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)",
      "tip": "Put the error message next to the failed check. The person then knows what to fix, not just that something failed.",
      "output": "error: no rows to read\nexit code: 1\n"
    },
    "task": "Define {{fn:main}} taking {{v:toolkit}} to print {{s:\"error: no rows found\"}} and return {{n:1}} when {{v:toolkit}} is empty; otherwise print {{s:\"rows:\"}} and the row count and return {{n:0}}. Call {{fn:sys.exit}} on the result of {{fn:main}} with an empty list inside a try block, catch {{v:SystemExit}} as {{v:exc}}, and print the exit code from {{v:exc.code}}. Show this output: {{out:error: no rows found\\nexit code: 1}}.",
    "expected": "error: no rows found\nexit code: 1",
    "hint": "The reason belongs in the output. The code belongs in the return value. Keep both.",
    "require": {
      "re": /^(?=[\s\S]*def main\s*\(toolkit\):)(?=[\s\S]*if\s+not\s+toolkit:[\s\S]*error: no rows found[\s\S]*return\s+1)(?=[\s\S]*return\s+0)(?=[\s\S]*sys\.exit\s*\(main\s*\(\s*\[\s*\]\s*\)\))(?=[\s\S]*except\s+SystemExit\s+as\s+exc:[\s\S]*exc\.code)/,
      "message": "Define main with the empty-toolkit failure path, run it with an empty list inside try, catch SystemExit and print the code."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "exit codes for your own checks",
    "intro": "Pick your own list of pass and fail checks, then report exit codes in a loop.",
    "task": "Define {{fn:run}} taking {{v:value}} to print {{s:\"check: ok\"}} and return {{n:0}} when {{v:value}} is {{s:\"pass\"}}; otherwise print {{s:\"check: failed\"}} and return {{n:1}}. Pick your own list with at least one {{s:\"pass\"}} and at least one {{s:\"fail\"}} in any order (you may add more values). Loop over your list. For each value, call {{fn:sys.exit}} on {{fn:run}} inside a try block, catch {{v:SystemExit}} as {{v:exc}}, and print {{s:\"exit code:\"}} and the code from {{v:exc.code}}. Print {{s:\"what you built: a script that returns clear exit codes for success and failure, and reports the failure in plain words.\"}}. Pick your own list of checks.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+sys)(?=[\s\S]*def\s+run\s*\(\s*\w+\s*\))(?=[\s\S]*return\s+0)(?=[\s\S]*return\s+1)(?=[\s\S]*for\s+\w+\s+in\s+\[)(?=[\s\S]*sys\.exit\s*\(\s*run\s*\()(?=[\s\S]*except\s+SystemExit\s+as\s+\w+)(?=[\s\S]*what you built: a script that returns clear exit codes)(?=[\s\S]*print\s*\()/,
      "message": "Import sys, define run with return 0 on pass and return 1 otherwise, loop over your list with try and sys.exit(run(...)), catch SystemExit and print exit code and what you built."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "stdin lines",
    "ref": {
      "title": "stdin lines",
      "text": "Standard input is a stream of lines. stdin.",
      "code": "import sys\nimport io\nsys.stdin = io.StringIO(\"alpha\\nbeta\\n\\ngamma\\n\")\nlines = [line.strip() for line in sys.stdin if line.strip()]\nprint(\"lines:\", lines)",
      "line": "Standard input is a stream of lines"
    },
    "lesson": {
      "lead": "Standard input is a stream of lines. Read it with a for loop over sys.stdin. Strip the newline from each line and skip empty lines. Set sys.stdin to a fixed StringIO in a demo.",
      "steps": [
        "Replace sys.stdin with a fixed StringIO sample.",
        "Read every non-empty line and strip its newline.",
        "Print the lines and the count."
      ],
      "code": "import sys\nimport io\nsys.stdin = io.StringIO(\"scarlet\\nteal\\n\\ngreen\\n\")\nlines = [line.strip() for line in sys.stdin if line.strip()]\nprint(\"lines:\", lines)\nprint(\"count:\", len(lines))",
      "tip": "The for loop reads one line at a time. strip removes the newline and any extra spaces at the ends.",
      "output": "lines: ['scarlet', 'teal', 'green']\ncount: 3\n"
    },
    "task": "Set {{v:text}} to {{s:\"north\\neast\\n\\nwest\\nsouth\\n\"}}. Set {{v:sys.stdin}} to {{fn:io.StringIO}} of {{v:text}}. Read the non-empty stripped lines into {{v:lines}}, then print the lines and the line count. Show this output: {{out:lines: ['north', 'east', 'west', 'south']\\ncount: 4}}.",
    "expected": "lines: ['north', 'east', 'west', 'south']\ncount: 4",
    "hint": "A fixed StringIO keeps the demo repeatable. In a real script the same loop reads from a pipe or a file.",
    "require": {
      "re": /^(?=[\s\S]*import io)(?=[\s\S]*import sys)(?=[\s\S]*\btext\s*=\s*["']north\\neast\\n\\nwest\\nsouth\\n["'])(?=[\s\S]*sys\.stdin\s*=\s*io\.StringIO\s*\(\s*text\s*\))(?=[\s\S]*\.strip\s*\(\))(?=[\s\S]*print\s*\(["']lines:["'])/,
      "message": "Set sys.stdin to the fixed StringIO, read non-empty stripped lines, and print the lines and count."
    }
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "stdin numbers",
    "ref": {
      "title": "stdin numbers",
      "text": "Input lines are strings, even when they look like numbers. Convert each line with int after you skip empty lines.",
      "code": "import sys\nimport io\nsys.stdin = io.StringIO(\"3\\n7\\n5\\n\")\nnumbers = [int(line) for line in sys.stdin if line.strip()]\nprint(\"numbers:\", numbers)\nprint(\"total:\", sum(numbers))",
      "line": "Input lines are strings, even when they look like numbers"
    },
    "lesson": {
      "lead": "Input lines are strings, even when they look like numbers. Convert each line with int after you skip empty lines. Then you can sum the values.",
      "steps": [
        "Replace sys.stdin with a fixed sample of number lines.",
        "Convert each non-empty line to an integer.",
        "Print the numbers, total and count."
      ],
      "code": "import sys\nimport io\nsys.stdin = io.StringIO(\"10\\n20\\n30\\n\")\nnumbers = [int(line) for line in sys.stdin if line.strip()]\nprint(\"numbers:\", numbers)\nprint(\"total:\", sum(numbers))\nprint(\"count:\", len(numbers))",
      "tip": "The conversion is safe only when every line is a number. Check or catch the bad line before you use int in a real script.",
      "output": "numbers: [10, 20, 30]\ntotal: 60\ncount: 3\n"
    },
    "task": "Set {{v:text}} to {{s:\"4\\n8\\n12\\n16\\n\"}}. Set {{v:sys.stdin}} to {{fn:io.StringIO}} of {{v:text}}. Convert the non-empty lines to integers in {{v:numbers}}, then print the numbers, their total, and their count. Show this output: {{out:numbers: [4, 8, 12, 16]\\ntotal: 40\\ncount: 4}}.",
    "expected": "numbers: [4, 8, 12, 16]\ntotal: 40\ncount: 4",
    "hint": "The line still has its newline when int sees it. int accepts surrounding whitespace, so the conversion works without strip.",
    "require": {
      "re": /^(?=[\s\S]*import io)(?=[\s\S]*import sys)(?=[\s\S]*\btext\s*=\s*["']4\\n8\\n12\\n16\\n["'])(?=[\s\S]*sys\.stdin\s*=\s*io\.StringIO\s*\(\s*text\s*\))(?=[\s\S]*int\s*\(\s*line\s*\))(?=[\s\S]*sum\s*\(\s*numbers\s*\))/,
      "message": "Set sys.stdin to the fixed number lines, convert non-empty lines to integers, and print numbers, total and count."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "filter stdin rows",
    "ref": {
      "title": "filter stdin rows",
      "text": "A stdin reader often keeps some lines and skips others. Check the prefix, parse the value, and count both kept and skipped rows.",
      "code": "import sys\nimport io\nsys.stdin = io.StringIO(\"ok:1\\nbad:x\\nok:2\\n\")\nkept = []\nskipped = 0\nfor line in sys.stdin:",
      "line": "A stdin reader often keeps some lines and skips others"
    },
    "lesson": {
      "lead": "A stdin reader often keeps some lines and skips others. Check the prefix, parse the value, and count both kept and skipped rows. The counts make the result honest.",
      "steps": [
        "Replace sys.stdin with a fixed sample of good and bad lines.",
        "Keep lines that start with ok and parse the number after the colon.",
        "Count skipped lines, then print kept values, skipped count and total."
      ],
      "code": "import sys\nimport io\nsys.stdin = io.StringIO(\"ok:4\\nskip\\nok:6\\nbad\\n\")\nkept = []\nskipped = 0\nfor ledger in sys.stdin:\n    register = ledger.strip()\n    if not register:\n        continue\n    if register.startswith(\"ok:\"):\n        kept.append(int(register.split(\":\")[1]))\n    else:\n        skipped += 1\nprint(\"kept:\", kept)\nprint(\"skipped:\", skipped)\nprint(\"total:\", sum(kept))",
      "tip": "A filter should report both sides. The kept list is the result; the skipped count shows how much data did not pass.",
      "output": "kept: [4, 6]\nskipped: 2\ntotal: 10\n"
    },
    "task": "Set {{v:raw}} to {{s:\"add:5\\nskip\\nadd:9\\nstop\\n\"}}. Set {{v:sys.stdin}} to {{fn:io.StringIO}} of {{v:raw}}. Loop over the lines, skip empty lines, keep the number after {{s:\"add:\"}} in {{v:kept}}, and count other lines in {{v:skipped}}. Print the kept list, the skipped count, and the kept total. Show this output: {{out:kept: [5, 9]\\nskipped: 2\\ntotal: 14}}.",
    "expected": "kept: [5, 9]\nskipped: 2\ntotal: 14",
    "hint": "Check the prefix before you split. A line that does not start with add should not reach the number parser.",
    "require": {
      "re": /^(?=[\s\S]*\braw\s*=\s*["']add:5\\nskip\\nadd:9\\nstop\\n["'])(?=[\s\S]*sys\.stdin\s*=\s*io\.StringIO\s*\(\s*raw\s*\))(?=[\s\S]*for\s+line\s+in\s+sys\.stdin)(?=[\s\S]*startswith\s*\(["']add:["']\))(?=[\s\S]*int\s*\(\s*text\s*\.split\s*\(["']:["']\)\[1\]\s*\))(?=[\s\S]*skipped\s*\+=\s*1)(?=[\s\S]*sum\s*\(\s*kept\s*\))/,
      "message": "Read the fixed stdin lines, keep numbers after the add prefix, count other lines as skipped, and print kept, skipped and total."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "stdout and stderr",
    "ref": {
      "title": "stdout and stderr",
      "text": "Standard output is for the result. Standard error is for progress and warnings.",
      "code": "import sys\nimport io\nfrom contextlib import redirect_stderr\nerr = io.StringIO()\nwith redirect_stderr(err):\n    print(\"progress: reading rows\", file=sys.stderr)\nprint(\"result: 3 rows\")\nprint(\"stderr:\", err.getvalue().strip())",
      "line": "Standard output is for the result"
    },
    "lesson": {
      "lead": "Standard output is for the result. Standard error is for progress and warnings. Keep them separate so a caller can save the result without the progress lines. Capture stderr in a demo to show it.",
      "steps": [
        "Create a StringIO buffer for standard error.",
        "Write one progress line to stderr inside redirect_stderr.",
        "Print the result to stdout, then print the captured stderr text."
      ],
      "code": "import sys\nimport io\nfrom contextlib import redirect_stderr\nerr = io.StringIO()\nwith redirect_stderr(err):\n    print(\"progress: 2 rows\", file=sys.stderr)\nprint(\"result: 2 rows\")\nprint(\"stderr:\", err.getvalue().strip())",
      "tip": "The result stays clean on stdout. Progress and warnings can be read separately from stderr.",
      "output": "result: 2 rows\nstderr: progress: 2 rows\n"
    },
    "task": "Create {{v:err}} as {{fn:io.StringIO}}. Inside a {{fn:redirect_stderr}} block for {{v:err}}, print {{s:\"progress: 3 rows\"}} to {{v:sys.stderr}}. Then print {{s:\"result: 3 rows\"}} and print {{s:\"stderr:\"}} with {{fn:err.getvalue}} stripped. Show this output: {{out:result: 3 rows\\nstderr: progress: 3 rows}}.",
    "expected": "result: 3 rows\nstderr: progress: 3 rows",
    "hint": "The file argument sends the line to the error stream. The worker captures stdout, so the demo also prints the captured stderr.",
    "require": {
      "re": /^(?=[\s\S]*from contextlib import redirect_stderr)(?=[\s\S]*err\s*=\s*io\.StringIO\s*\(\))(?=[\s\S]*with\s+redirect_stderr\s*\(err\):[\s\S]*file\s*=\s*sys\.stderr)(?=[\s\S]*err\.getvalue\s*\(\)\.strip\s*\(\))/,
      "message": "Capture standard error with redirect_stderr and StringIO, print the progress line to sys.stderr, then print the result and captured stderr."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "progress on stderr",
    "ref": {
      "title": "progress on stderr",
      "text": "A long job should show progress without mixing it into the result. Write progress lines to standard error.",
      "code": "import sys\nimport io\nfrom contextlib import redirect_stderr\nerr = io.StringIO()\nwith redirect_stderr(err):\n    print(\"row 1 of 3\", file=sys.stderr)\nprint(\"summary: 3 rows\")",
      "line": "A long job should show progress without mixing it into the result"
    },
    "lesson": {
      "lead": "A long job should show progress without mixing it into the result. Write progress lines to standard error. Keep the final summary on standard output. Capture stderr in a demo so the output is complete.",
      "steps": [
        "Create a fixed list of three rows and a stderr buffer.",
        "Write one progress line for each row inside redirect_stderr.",
        "Print the summary to stdout and the captured progress lines."
      ],
      "code": "import sys\nimport io\nfrom contextlib import redirect_stderr\nerr = io.StringIO()\nrows = [\"x\", \"y\", \"z\"]\nwith redirect_stderr(err):\n    for index, row in enumerate(rows, 1):\n        print(\"row\", index, \"of\", len(rows), file=sys.stderr)\nprint(\"summary:\", len(rows), \"rows\")\nprint(\"progress:\", err.getvalue().strip().splitlines())",
      "tip": "Progress is not the result. Keep it on stderr so a saved stdout file stays clean.",
      "output": "summary: 3 rows\nprogress: ['row 1 of 3', 'row 2 of 3', 'row 3 of 3']\n"
    },
    "task": "Set {{v:gadget}} to the list {{s:\"rust\"}}, {{s:\"green\"}}, {{s:\"cobalt\"}}, and {{s:\"gold\"}}, and create {{v:err}} as {{fn:io.StringIO}}. Inside a {{fn:redirect_stderr}} block for {{v:err}}, loop over gadget with {{fn:enumerate}} starting at {{n:1}} and print {{s:\"item\"}}, the index, {{s:\"of\"}}, and the row count to {{v:sys.stderr}}. Then print the summary count of items and the progress lines from {{fn:err.getvalue}} stripped and split into lines. Show this output: {{out:summary: 4 items\\nprogress: ['item 1 of 4', 'item 2 of 4', 'item 3 of 4', 'item 4 of 4']}}.",
    "expected": "summary: 4 items\nprogress: ['item 1 of 4', 'item 2 of 4', 'item 3 of 4', 'item 4 of 4']",
    "hint": "The progress lines are written one at a time. The captured buffer keeps them in order for the demo.",
    "require": {
      "re": /^(?=[\s\S]*gadget\s*=\s*\[["']rust["'],\s*["']green["'],\s*["']cobalt["'],\s*["']gold["']\])(?=[\s\S]*redirect_stderr\s*\(err\))(?=[\s\S]*enumerate\s*\(gadget,\s*1\))(?=[\s\S]*file\s*=\s*sys\.stderr)(?=[\s\S]*splitlines\s*\(\))/,
      "message": "Write per-row progress to a captured stderr stream with enumerate, then print the summary and captured progress lines."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "stdin filter with your own lines",
    "intro": "Pick your own stdin lines and numbers, filter ok: rows and keep progress on stderr.",
    "task": "Set {{v:sys.stdin}} to {{fn:io.StringIO}} of your own lines: at least three lines that start with {{s:\"ok:\"}} and a whole number, and at least two lines that do not start with {{s:\"ok:\"}} (one may be empty). Create {{v:err}} as {{fn:io.StringIO}}. Inside a {{fn:redirect_stderr}} block for {{v:err}}, loop over the input lines with {{fn:enumerate}} starting at {{n:1}} and print {{s:\"line\"}} with the index to {{v:sys.stderr}} for every line. Strip the line, skip empty lines, add the number after {{s:\"ok:\"}} to {{v:kept}} when it starts with that prefix, and otherwise add one to {{v:skipped}}. After the loop print {{s:\"kept:\"}}, {{v:kept}}, {{s:\"skipped:\"}}, {{v:skipped}}, {{s:\"total:\"}} with the kept total, {{s:\"stderr:\"}}, the captured stderr lines, and {{s:\"what you built: a stdin reader that filters lines, counts kept and skipped rows, and keeps progress on standard error.\"}}. Pick your own lines and numbers.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+sys)(?=[\s\S]*io\.StringIO\s*\()(?=[\s\S]*sys\.stdin\s*=\s*io\.StringIO\s*\()(?=[\s\S]*redirect_stderr\s*\()(?=[\s\S]*enumerate\s*\([^)]*,\s*1\s*\))(?=[\s\S]*file\s*=\s*sys\.stderr)(?=[\s\S]*startswith\s*\(\s*["']ok:["']\s*\))(?=[\s\S]*splitlines\s*\(\s*\))(?=[\s\S]*what you built: a stdin reader)(?=[\s\S]*print\s*\()/,
      "message": "Set sys.stdin with io.StringIO, loop with enumerate in redirect_stderr, print to stderr with file=, filter ok: lines and print kept, skipped, total, stderr and what you built."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "argparse positional",
    "ref": {
      "title": "argparse positional",
      "text": "argparse builds a parser for you. A positional argument is required.",
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"report.py\")\nparser.add_argument(\"name\")\nargs = parser.parse_args([\"sales\"])\nprint(\"name:\", args.name)",
      "line": "Argparse builds a parser for you"
    },
    "lesson": {
      "lead": "argparse builds a parser for you. A positional argument is required. Add it by name, call parse_args with a fixed list, and read the value from the returned object.",
      "steps": [
        "Create a parser with a fixed program name.",
        "Add one positional argument called name.",
        "Parse a fixed argument list and print the value."
      ],
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"count.py\")\nparser.add_argument(\"word\")\nargs = parser.parse_args([\"alpha\"])\nprint(\"word:\", args.word)",
      "tip": "The parser reads sys.argv by default. Pass a fixed list in a demo so the result does not depend on the shell.",
      "output": "word: alpha\n"
    },
    "task": "Create an {{fn:argparse.ArgumentParser}} with prog {{s:\"tag.py\"}}, add the positional argument {{s:\"tag\"}}, set {{v:cli}} to the list {{s:\"urgent\"}}, parse {{v:cli}}, and print the tag value from {{v:args.tag}}. Show this output: {{out:tag: urgent}}.",
    "expected": "tag: urgent",
    "hint": "The attribute name comes from the argument name. A positional called tag becomes args.tag.",
    "require": {
      "re": /^(?=[\s\S]*argparse\.ArgumentParser\s*\(\s*prog\s*=\s*["']tag\.py["']\s*\))(?=[\s\S]*add_argument\s*\(["']tag["']\s*\))(?=[\s\S]*\bcli\s*=\s*\[["']urgent["']\])(?=[\s\S]*parse_args\s*\(\s*cli\s*\))(?=[\s\S]*args\.tag)/,
      "message": "Create the parser with prog tag.py, add the positional tag argument, parse urgent, and print the result."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "optional flag",
    "ref": {
      "title": "optional flag",
      "text": "An optional flag starts with two hyphens. action=\"store_true\" makes it a true or false switch.",
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"report.py\")\nparser.add_argument(\"name\")\nparser.add_argument(\"--fast\", action=\"store_true\")\nargs = parser.parse_args([\"sales\", \"--fast\"])\nprint(args.name, args.fast)",
      "line": "An optional flag starts with two hyphens"
    },
    "lesson": {
      "lead": "An optional flag starts with two hyphens. action=\"store_true\" makes it a true or false switch. When the flag is absent, the value is false.",
      "steps": [
        "Create a parser with a positional name and an optional dry flag.",
        "Parse a fixed list that includes the flag.",
        "Print the name and the flag value."
      ],
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"report.py\")\nparser.add_argument(\"name\")\nparser.add_argument(\"--dry\", action=\"store_true\")\nargs = parser.parse_args([\"report\", \"--dry\"])\nprint(\"name:\", args.name)\nprint(\"dry:\", args.dry)",
      "tip": "A store_true flag needs no value after it. It is either present or absent.",
      "output": "name: report\ndry: True\n"
    },
    "task": "Create an {{fn:argparse.ArgumentParser}} with prog {{s:\"send.py\"}}, add the positional argument {{s:\"target\"}} and the optional flag {{s:\"--quiet\"}} with action {{s:\"store_true\"}}. Set {{v:cli}} to the list {{s:\"inbox\"}} and {{s:\"--quiet\"}}, parse {{v:cli}}, and print the target and the quiet boolean. Show this output: {{out:target: inbox\\nquiet: true}}.",
    "expected": "target: inbox\nquiet: true",
    "hint": "The flag name loses its hyphens in the result. The quiet flag becomes args.quiet.",
    "require": {
      "re": /^(?=[\s\S]*argparse\.ArgumentParser\s*\(\s*prog\s*=\s*["']send\.py["']\s*\))(?=[\s\S]*add_argument\s*\(["']target["']\s*\))(?=[\s\S]*add_argument\s*\(["']--quiet["']\s*,\s*action\s*=\s*["']store_true["']\s*\))(?=[\s\S]*\bcli\s*=\s*\[["']inbox["']\s*,\s*["']--quiet["']\])(?=[\s\S]*parse_args\s*\(\s*cli\s*\))(?=[\s\S]*args\.quiet)/,
      "message": "Create the parser, add the positional and store_true flag, parse the fixed list, and print target and quiet."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "your own default mode",
    "ref": {
      "title": "a default value",
      "text": "An optional argument can have a default. If the user leaves it out, argparse uses the default.",
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"report.py\")\nparser.add_argument(\"name\")\nparser.add_argument(\"--level\", default=\"normal\")\nargs = parser.parse_args([\"sales\"])\nprint(args.level)",
      "line": "An optional argument can have a default"
    },
    "lesson": {
      "lead": "An optional argument can have a default. If the user leaves it out, argparse uses the default. If the user gives a value, that value wins.",
      "steps": [
        "Create a parser with a positional name and an optional format.",
        "Set the default format to text.",
        "Parse one list without the option and one with it, then print both values."
      ],
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"report.py\")\nparser.add_argument(\"name\")\nparser.add_argument(\"--format\", default=\"text\")\nfirst = parser.parse_args([\"report\"])\nsecond = parser.parse_args([\"report\", \"--format\", \"json\"])\nprint(\"default:\", first.format)\nprint(\"given:\", second.format)",
      "tip": "A default keeps the common case short. The user only types the option when the value is different.",
      "output": "default: text\ngiven: json\n"
    },
    "task": "Create an {{fn:argparse.ArgumentParser}} with your own program name. Add the positional argument {{s:\"target\"}} and an optional {{s:\"--mode\"}} with your own default string. Parse a target of your choice into {{v:first}} and the same target with {{s:\"--mode\"}} plus your own mode into {{v:second}}. Print both targets with their modes.",
    "expected": "",
    "hint": "Give --mode a default string. Parse once without the flag and once with it, then print both values.",
    "require": {
      "re": /(?=[\s\S]*ArgumentParser\s*\()(?=[\s\S]*add_argument\s*\(\s*["']--mode["'])(?=[\s\S]*parse_args\s*\()/,
      "message": "Add a positional target and a --mode option with a default, parse two runs and print both modes."
    },
    "intro": "Set your own positional target and default mode in an argparse parser, then compare two runs.",
    "open": true
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "typed argument",
    "ref": {
      "title": "typed argument",
      "text": "argparse can convert an argument for you. Set type=int and the parsed value is already an integer.",
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"count.py\")\nparser.add_argument(\"count\", type=int)\nargs = parser.parse_args([\"3\"])\nprint(\"count:\", args.count, \"double:\", args.count * 2)",
      "line": "Argparse can convert an argument for you"
    },
    "lesson": {
      "lead": "argparse can convert an argument for you. Set type=int and the parsed value is already an integer. A bad value gets a clear parser error before your code runs.",
      "steps": [
        "Create a parser with a positional word and an optional repeat count.",
        "Set type=int and a default of 1 on the repeat option.",
        "Parse a fixed list with repeat 3 and print the value, type and repeated word."
      ],
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"repeat.py\")\nparser.add_argument(\"word\")\nparser.add_argument(\"--repeat\", type=int, default=1)\nargs = parser.parse_args([\"hello\", \"--repeat\", \"3\"])\nprint(\"repeat:\", args.repeat)\nprint(\"type:\", type(args.repeat).__name__)\nprint(\"text:\", args.word * args.repeat)",
      "tip": "The type check happens during parsing. Your main code can trust that the value is an integer.",
      "output": "repeat: 3\ntype: int\ntext: hellohellohello\n"
    },
    "task": "Create an {{fn:argparse.ArgumentParser}} with prog {{s:\"chant.py\"}}, add the positional argument {{s:\"word\"}}, and add the optional {{s:\"--times\"}} with type {{fn:int}} and default {{n:1}}. Set {{v:cli}} to the list {{s:\"go\"}}, {{s:\"--times\"}}, and {{s:\"4\"}}, parse {{v:cli}}, and print the times value, the type name of that value, and the word repeated that many times. Show this output: {{out:times: 4\\ntype: int\\ntext: gogogogo}}.",
    "expected": "times: 4\ntype: int\ntext: gogogogo",
    "hint": "The type name is int, not string. The parser converts the text before it gives you the value.",
    "require": {
      "re": /^(?=[\s\S]*argparse\.ArgumentParser\s*\(\s*prog\s*=\s*["']chant\.py["']\s*\))(?=[\s\S]*add_argument\s*\(["']word["']\s*\))(?=[\s\S]*add_argument\s*\(["']--times["']\s*,\s*type\s*=\s*int\s*,\s*default\s*=\s*1\s*\))(?=[\s\S]*\bcli\s*=\s*\[["']go["']\s*,\s*["']--times["']\s*,\s*["']4["']\])(?=[\s\S]*parse_args\s*\(\s*cli\s*\))(?=[\s\S]*type\s*\(\s*args\.times\s*\)\.__name__)(?=[\s\S]*args\.word\s*\*\s*args\.times)/,
      "message": "Add a typed times option with a default, parse the fixed list, and print the count, type name and repeated word."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "help line",
    "ref": {
      "title": "help line",
      "text": "A short help line tells the user what an argument means. \" when you add the argument.",
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"greet.py\")\nparser.add_argument(\"name\", help=\"name to greet\")\nparser.add_argument(\"--fast\", action=\"store_true\", help=\"skip slow checks\")\nprint(parser.format_help())",
      "line": "A short help line tells the user what an argument means"
    },
    "lesson": {
      "lead": "A short help line tells the user what an argument means. Pass help=\"...\" when you add the argument. format_help() shows the usage, the arguments and the help text.",
      "steps": [
        "Create a parser with one positional path and one quiet flag.",
        "Give both arguments short help lines.",
        "Print the formatted help text."
      ],
      "code": "import sys\nimport argparse\nparser = argparse.ArgumentParser(prog=\"check.py\")\nparser.add_argument(\"path\", help=\"file path to check\")\nparser.add_argument(\"--quiet\", action=\"store_true\", help=\"hide progress\")\nprint(parser.format_help())",
      "tip": "The help text is part of the interface. Keep each line short and say what the argument does.",
      "output": "usage: check.py [-h] [--quiet] path\n\npositional arguments:\n  path        file path to check\n\noptions:\n  -h, --help  show this help message and exit\n  --quiet     hide progress\n\n"
    },
    "task": "Create an {{fn:argparse.ArgumentParser}} with prog {{s:\"inspect.py\"}}. Add the positional {{s:\"source\"}} with help {{s:\"source file to read\"}}, and the optional {{s:\"--brief\"}} with action {{s:\"store_true\"}} and help {{s:\"short output\"}}. Print the non-empty lines of {{fn:parser.format_help}} joined with newlines. Show this output: {{out:usage: inspect.py [-h] [--brief] source\\npositional arguments:\\nsource source file to read\\noptions:\\n-h, --help show this help message and exit\\n--brief short output}}.",
    "expected": "usage: inspect.py [-h] [--brief] source\npositional arguments:\nsource source file to read\noptions:\n-h, --help show this help message and exit\n--brief short output",
    "hint": "format_help returns a string. Printing it shows the same text that --help would show.",
    "require": {
      "re": /^(?=[\s\S]*ArgumentParser\s*\(prog\s*=\s*["']inspect\.py["']\))(?=[\s\S]*add_argument\s*\(["']source["'],\s*help\s*=\s*["']source file to read["']\))(?=[\s\S]*add_argument\s*\(["']--brief["'],\s*action\s*=\s*["']store_true["'],\s*help\s*=\s*["']short output["']\))(?=[\s\S]*format_help\s*\(\))/,
      "message": "Create the parser with both arguments and their help lines, then print the formatted help."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "argparse command of your choice",
    "intro": "Pick your own program name, label and trial count for an argparse command with help.",
    "task": "Create an {{fn:argparse.ArgumentParser}} with your own program name. Add the positional {{s:\"label\"}} with help {{s:\"job label\"}}, the optional {{s:\"--trials\"}} with type {{fn:int}}, default {{n:1}}, and help {{s:\"number of trials\"}}, and the optional {{s:\"--quick\"}} with action {{s:\"store_true\"}} and help {{s:\"skip slow steps\"}}. Parse your own label, a {{s:\"--trials\"}} value of your choice and {{s:\"--quick\"}}. Print {{s:\"label:\"}} with the label, {{s:\"trials:\"}} with the trial count, {{s:\"quick:\"}} with the quick boolean, the non-empty lines of {{fn:parser.format_help}} joined with newlines, and {{s:\"what you built: an argparse command with a positional value, an optional flag, a default, a typed number and a short help line.\"}}. Pick your own program name, label and trial count.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*ArgumentParser\s*\()(?=[\s\S]*add_argument\s*\(\s*["']label["'])(?=[\s\S]*add_argument\s*\(\s*["']--trials["'][^)]*type\s*=\s*int)(?=[\s\S]*add_argument\s*\(\s*["']--quick["'][^)]*action\s*=\s*["']store_true["'])(?=[\s\S]*parse_args\s*\(\s*\[)(?=[\s\S]*format_help\s*\(\s*\))(?=[\s\S]*what you built: an argparse command)(?=[\s\S]*print\s*\()/,
      "message": "Build ArgumentParser with label, --trials type=int, --quick store_true, parse your values and print label, trials, quick, help lines and what you built."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "environment setting",
    "ref": {
      "title": "environment setting",
      "text": "An environment setting is a named value outside the script. get.",
      "code": "import sys\nimport os\nmode = os.environ.get(\"BYTELETTE_MODE\", \"demo\")\nprint(\"mode:\", mode)",
      "line": "An environment setting is a named value outside the script"
    },
    "lesson": {
      "lead": "An environment setting is a named value outside the script. Read it with os.environ.get. Give a default so the script still works when the setting is absent. Read only; do not print private values.",
      "steps": [
        "Read a fixed setting name with os.environ.get.",
        "Give the setting a safe default value.",
        "Print the value that the script will use."
      ],
      "code": "import sys\nimport os\nlevel = os.environ.get(\"BYTELETTE_LEVEL\", \"normal\")\nprint(\"level:\", level)\nmissing = os.environ.get(\"BYTELETTE_MISSING\", \"fallback\")\nprint(\"missing:\", missing)",
      "tip": "The default is the value when the setting is absent. Use a name that belongs to your app, not a system name.",
      "output": "level: normal\nmissing: fallback\n"
    },
    "task": "Pick your own app setting name, read it with {{fn:os.environ.get}} and the fallback {{s:\"normal\"}}, and print the value.",
    "expected": "",
    "hint": "os.environ.get takes the setting name and the fallback. It does not fail when the name is absent.",
    "require": {
      "re": /^(?=[\s\S]*import os)(?=[\s\S]*os\.environ\.get\s*\([^)]*,\s*["']normal["']\))(?=[\s\S]*print\s*\()/,
      "message": "Read an environment setting with a fallback using os.environ.get and print the value."
    },
    "open": true
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "environment default",
    "ref": {
      "title": "environment default",
      "text": "A default turns a setting into a safe number or text. Read the text, then convert it.",
      "code": "import sys\nimport os\nlimit = os.environ.get(\"BYTELETTE_LIMIT\", \"10\")\nprint(\"limit:\", limit)\nprint(\"next:\", int(limit) + 1)",
      "line": "A default turns a setting into a safe number or text"
    },
    "lesson": {
      "lead": "A default turns a setting into a safe number or text. Read the text, then convert it. Keep the default fixed so the script has a known starting point.",
      "steps": [
        "Read a fixed limit setting with a default of 5.",
        "Print the text value.",
        "Convert it to an integer and print one more."
      ],
      "code": "import sys\nimport os\nlimit = os.environ.get(\"BYTELETTE_LIMIT\", \"5\")\nprint(\"limit:\", limit)\nprint(\"next:\", int(limit) + 1)",
      "tip": "The default is a string because environment values are text. Convert it after you read it.",
      "output": "limit: 5\nnext: 6\n"
    },
    "task": "Set {{v:limit}} to {{fn:os.environ.get}} of {{s:\"BYTEKEYS_LIMIT\"}} with default {{s:\"8\"}}. Print the limit and the next number after converting it to an integer and adding {{n:1}}. Show this output: {{out:limit: 8\\nnext: 9}}.",
    "expected": "limit: 8\nnext: 9",
    "hint": "Use a fixed app name for the setting. Do not print a real home path or a private token.",
    "require": {
      "re": /^(?=[\s\S]*import os)(?=[\s\S]*os\.environ\.get\s*\(["']BYTEKEYS_LIMIT["'],\s*["']8["']\))(?=[\s\S]*int\s*\(limit\)\s*\+\s*1)(?=[\s\S]*print\s*\(["']limit:["'])(?=[\s\S]*print\s*\(["']next:["'])/,
      "message": "Read BYTEKEYS_LIMIT with default 8, convert it to int, and print the limit and the next number."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "table widths",
    "ref": {
      "title": "table widths",
      "text": "A tidy table starts with column widths. Measure the longest text in each column, then pad every cell to that width.",
      "code": "import sys\nrows = [[\"name\", \"score\"], [\"ada\", \"91\"], [\"ben\", \"84\"]]\nwidths = [max(len(row[docket]) for row in rows) for docket in range(2)]\nprint(\"widths:\", widths)\nprint(rows[0][0].ljust(widths[0]), rows[0][1].ljust(widths[1]))",
      "line": "A tidy table starts with column widths"
    },
    "lesson": {
      "lead": "A tidy table starts with column widths. Measure the longest text in each column, then pad every cell to that width. The rows then line up in a plain terminal.",
      "steps": [
        "Store a fixed header and two data rows.",
        "Measure the widest value in each of the two columns.",
        "Print the widths and a padded header row."
      ],
      "code": "import sys\nrows = [[\"item\", \"qty\"], [\"tea\", \"2\"], [\"mug\", \"10\"]]\nwidths = [max(len(row[ticket]) for row in rows) for ticket in range(2)]\nprint(\"widths:\", widths)\nprint(rows[0][0].ljust(widths[0]), rows[0][1].ljust(widths[1]))\nfor row in rows[1:]:\n    print(row[0].ljust(widths[0]), row[1].ljust(widths[1]))",
      "tip": "Measure first, then print. ljust adds spaces on the right so the next column starts at the same place.",
      "output": "widths: [4, 3]\nitem qty\ntea  2  \nmug  10 \n"
    },
    "task": "Set {{v:rows}} to a list holding the rows with {{s:\"fruit\"}} and {{s:\"count\"}}, {{s:\"apricot\"}} and {{s:\"3\"}}, and {{s:\"quince\"}} and {{s:\"12\"}}. Compute the column widths with the maximum length in each of the two columns, print the widths, then print the header and each data row with {{fn:str.ljust}} for both columns. Show this output: {{out:widths: [7, 5]\\nfruit count\\napricot 3\\nquince 12}}.",
    "expected": "widths: [7, 5]\nfruit count\napricot 3\nquince 12",
    "hint": "The width list has one number per column. Use the same width for the header and every data row.",
    "require": {
      "re": /^(?=[\s\S]*rows\s*=\s*\[\[["']fruit["'],\s*["']count["']\],\s*\[["']apricot["'],\s*["']3["']\],\s*\[["']quince["'],\s*["']12["']\]\])(?=[\s\S]*max\s*\(len\s*\(row\[i\]\))(?=[\s\S]*ljust\s*\(widths\[0\]\))(?=[\s\S]*ljust\s*\(widths\[1\]\))/,
      "message": "Compute column widths from the fixed fruit rows and print the widths, header and each row with ljust."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "table alignment",
    "ref": {
      "title": "table alignment",
      "text": "Text reads best on the left. Numbers read best on the right.",
      "code": "import sys\nrows = [[\"name\", \"score\"], [\"ada\", \"91\"], [\"ben\", \"84\"]]\nwidths = [max(len(row[coupon]) for row in rows) for coupon in range(2)]\nprint(rows[0][0].ljust(widths[0]), \"|\", rows[0][1].rjust(widths[1]))\nprint(\"-\" * (widths[0] + widths[1] + 3))",
      "line": "Text reads best on the left"
    },
    "lesson": {
      "lead": "Text reads best on the left. Numbers read best on the right. Use ljust for text and rjust for numbers, then add a separator line between the header and the data.",
      "steps": [
        "Store a fixed header and two data rows.",
        "Measure both column widths.",
        "Print the header, a separator and each row with text left and numbers right."
      ],
      "code": "import sys\nrows = [[\"item\", \"qty\"], [\"tea\", \"2\"], [\"mug\", \"10\"]]\nwidths = [max(len(row[invoice]) for row in rows) for invoice in range(2)]\nprint(rows[0][0].ljust(widths[0]), \"|\", rows[0][1].rjust(widths[1]))\nprint(\"-\" * (widths[0] + widths[1] + 3))\nfor row in rows[1:]:\n    print(row[0].ljust(widths[0]), \"|\", row[1].rjust(widths[1]))",
      "tip": "The separator width includes the two spaces and the bar. A fixed separator makes the table easy to scan.",
      "output": "item | qty\n----------\ntea  |   2\nmug  |  10\n"
    },
    "task": "Set {{v:rows}} to a list holding the rows with {{s:\"fruit\"}} and {{s:\"count\"}}, {{s:\"nectarine\"}} and {{s:\"3\"}}, and {{s:\"apricot\"}} and {{s:\"12\"}}. Compute widths, print the header with the first column left aligned by {{fn:str.ljust}} and the second right aligned by {{fn:str.rjust}} around a vertical bar, print a separator of hyphens with length the two widths plus {{n:3}}, then print each data row the same way. Show this output: {{out:fruit | count\\n-----------------\\nnectarine | 3\\napricot | 12}}.",
    "expected": "fruit | count\n-----------------\nnectarine | 3\napricot | 12",
    "hint": "Right alignment makes numbers easy to compare by place value. Left alignment keeps names easy to read.",
    "require": {
      "re": /^(?=[\s\S]*rows\s*=\s*\[\[["']fruit["'],\s*["']count["']\],\s*\[["']nectarine["'],\s*["']3["']\],\s*\[["']apricot["'],\s*["']12["']\]\])(?=[\s\S]*ljust\s*\(widths\[0\]\))(?=[\s\S]*rjust\s*\(widths\[1\]\))(?=[\s\S]*widths\[0\]\s*\+\s*widths\[1\]\s*\+\s*3)/,
      "message": "Compute the widths, print the header and rows with ljust, rjust and a separator, around vertical bars."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "report path",
    "ref": {
      "title": "report path",
      "text": "A report path is built from parts. join puts the parts together with the right separator.",
      "code": "import sys\nimport os\nfolder = os.path.join(\"reports\", \"2026\")\npath = os.path.join(folder, \"summary.txt\")\nprint(\"folder:\", folder)\nprint(\"path:\", path)",
      "line": "A report path is built from parts"
    },
    "lesson": {
      "lead": "A report path is built from parts. os.path.join puts the parts together with the right separator. Build the path as text; do not open or write a real file in this lesson.",
      "steps": [
        "Join a fixed reports folder and year.",
        "Join the folder with a fixed summary file name.",
        "Print the folder and the full report path."
      ],
      "code": "import sys\nimport os\nfolder = os.path.join(\"reports\", \"2026\", \"daily\")\npath = os.path.join(folder, \"summary.csv\")\nprint(\"folder:\", folder)\nprint(\"path:\", path)",
      "tip": "Build the path from parts so the same code can work on another system. Keep the parts as plain strings.",
      "output": "folder: reports/2026/daily\npath: reports/2026/daily/summary.csv\n"
    },
    "task": "Set {{v:folder}} to the path built by {{fn:os.path.join}} from {{s:\"exports\"}}, {{s:\"2025\"}}, and {{s:\"october\"}}, and set {{v:path}} to {{fn:os.path.join}} of {{v:folder}} and {{s:\"ledger.csv\"}}. Print the folder and the path. Show this output: {{out:folder: exports/2025/october\\npath: exports/2025/october/ledger.csv}}.",
    "expected": "folder: exports/2025/october\npath: exports/2025/october/ledger.csv",
    "hint": "os.path.join does not create a folder. It only builds the path text for a later step.",
    "require": {
      "re": /^(?=[\s\S]*import os)(?=[\s\S]*folder\s*=\s*os\.path\.join\s*\(["']exports["'],\s*["']2025["'],\s*["']october["']\))(?=[\s\S]*path\s*=\s*os\.path\.join\s*\(folder,\s*["']ledger\.csv["']\))/,
      "message": "Join the fixed folder parts and file name with os.path.join, then print the folder and full path."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "table and path of your choice",
    "intro": "Pick your own city scores, folder and file name, then print an aligned table and paths.",
    "task": "Set {{v:rows}} to a list holding a header row with {{s:\"city\"}} and {{s:\"score\"}} plus at least three data rows of your own city names and score texts. Compute widths for both columns. Print {{s:\"widths:\"}}, then the header with city left aligned by {{fn:str.ljust}} and score right aligned by {{fn:str.rjust}} around a vertical bar, a separator of hyphens with length the two widths plus {{n:3}}, and each data row the same way. Set {{v:folder}} to {{fn:os.path.join}} of your own folder name and year text, and {{v:path}} to {{fn:os.path.join}} of {{v:folder}} and a file name of your choice ending in {{s:\".txt\"}}. Print {{s:\"folder:\"}}, the folder, {{s:\"path:\"}}, the path, and {{s:\"what you built: a path and table report that joins a report path and builds a tidy table with clear column widths.\"}}. Pick your own rows, folder and file name.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*rows\s*=\s*\[)(?=[\s\S]*max\s*\(\s*len\s*\(\s*row\s*\[\s*i\s*\])(?=[\s\S]*ljust\s*\(\s*widths\s*\[\s*0\s*\])(?=[\s\S]*rjust\s*\(\s*widths\s*\[\s*1\s*\])(?=[\s\S]*os\.path\.join\s*\()(?=[\s\S]*what you built: a path and table report)(?=[\s\S]*print\s*\()/,
      "message": "Build rows, widths with max(len(row[i])), print with ljust and rjust, join folder and path with os.path.join and print widths, table, folder, path and what you built."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "pathlib join",
    "ref": {
      "title": "pathlib join",
      "text": "pathlib gives paths a small object with useful parts. PurePosixPath works with slash-separated paths and never touches the disk.",
      "code": "import sys\nfrom pathlib import PurePosixPath\nbase = PurePosixPath(\"reports\")\npath = base / \"2026\" / \"summary.csv\"\nprint(\"path:\", path)\nprint(\"parent:\", path.parent)",
      "line": "Pathlib gives paths a small object with useful parts"
    },
    "lesson": {
      "lead": "pathlib gives paths a small object with useful parts. PurePosixPath works with slash-separated paths and never touches the disk. Join parts with the slash operator.",
      "steps": [
        "Create a fixed base path with PurePosixPath.",
        "Join a year folder and a file name with the slash operator.",
        "Print the full path, parent and file name."
      ],
      "code": "import sys\nfrom pathlib import PurePosixPath\nbase = PurePosixPath(\"data\")\npath = base / \"2026\" / \"daily.csv\"\nprint(\"path:\", path)\nprint(\"parent:\", path.parent)\nprint(\"name:\", path.name)",
      "tip": "PurePosixPath is for path text only. Use it when you want to inspect or build a path without reading the disk.",
      "output": "path: data/2026/daily.csv\nparent: data/2026\nname: daily.csv\n"
    },
    "task": "Import {{fn:PurePosixPath}} from {{v:pathlib}}. Set {{v:base}} to {{fn:PurePosixPath}} of {{s:\"archive\"}} and {{v:path}} to {{v:base}} joined with {{s:\"2025\"}} and {{s:\"notes.md\"}} using the slash operator. Print the path, its parent, and its name. Show this output: {{out:path: archive/2025/notes.md\\nparent: archive/2025\\nname: notes.md}}.",
    "expected": "path: archive/2025/notes.md\nparent: archive/2025\nname: notes.md",
    "hint": "The slash operator joins path parts. It is not division; pathlib uses it for paths.",
    "require": {
      "re": /^(?=[\s\S]*from pathlib import PurePosixPath)(?=[\s\S]*base\s*=\s*PurePosixPath\s*\(["']archive["']\))(?=[\s\S]*path\s*=\s*base\s*\/\s*["']2025["']\s*\/\s*["']notes\.md["'])(?=[\s\S]*path\.parent)(?=[\s\S]*path\.name)/,
      "message": "Join the path parts with the slash operator on a PurePosixPath, then print path, parent and name."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "pathlib parts",
    "ref": {
      "title": "pathlib parts",
      "text": "A path object can show its name, suffix, stem and parts without opening anything.",
      "code": "import sys\nfrom pathlib import PurePosixPath\npath = PurePosixPath(\"reports/2026/summary.csv\")\nprint(\"name:\", path.name)\nprint(\"suffix:\", path.suffix)\nprint(\"stem:\", path.stem)\nprint(\"parts:\", path.parts)",
      "line": "A path object can show its name, suffix, stem and parts without opening anything"
    },
    "lesson": {
      "lead": "A path object can show its name, suffix, stem and parts without opening anything. name is the last part, suffix is the extension, stem is the name without the suffix, and parts is the full tuple.",
      "steps": [
        "Create a fixed path with a folder, year and file name.",
        "Print the name, suffix and stem.",
        "Print the tuple of path parts."
      ],
      "code": "import sys\nfrom pathlib import PurePosixPath\npath = PurePosixPath(\"data/2026/daily.txt\")\nprint(\"name:\", path.name)\nprint(\"suffix:\", path.suffix)\nprint(\"stem:\", path.stem)\nprint(\"parts:\", path.parts)",
      "tip": "The suffix includes the dot. The stem leaves the dot and suffix out. parts keeps every folder and the file name.",
      "output": "name: daily.txt\nsuffix: .txt\nstem: daily\nparts: ('data', '2026', 'daily.txt')\n"
    },
    "task": "Import {{fn:PurePosixPath}} from {{v:pathlib}}. Set {{v:path}} to {{fn:PurePosixPath}} of {{s:\"archive/2025/notes.md\"}}. Print its name, suffix, stem, and parts. Show this output: {{out:name: notes.md\\nsuffix: .md\\nstem: notes\\nparts: ('archive', '2025', 'notes.md')}}.",
    "expected": "name: notes.md\nsuffix: .md\nstem: notes\nparts: ('archive', '2025', 'notes.md')",
    "hint": "These properties only read the path text. They do not check whether the file exists.",
    "require": {
      "re": /^(?=[\s\S]*from pathlib import PurePosixPath)(?=[\s\S]*path\s*=\s*PurePosixPath\s*\(["']archive\/2025\/notes\.md["']\))(?=[\s\S]*path\.name)(?=[\s\S]*path\.suffix)(?=[\s\S]*path\.stem)(?=[\s\S]*path\.parts)/,
      "message": "Create the PurePosixPath from the fixed text and print its name, suffix, stem and parts."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "complete script rows",
    "ref": {
      "title": "complete script rows",
      "text": "A complete script starts with rows. reader from StringIO, keep the header, and look at the data rows before you filter.",
      "code": "import sys\nimport csv, io\nrows_text = \"\"\"name,qty,status\nada,2,ok\nben,3,ok\ncy,4,skip\n\"\"\"\nrows = list(csv.reader(io.StringIO(rows_text)))\nheader = rows[0]\nprint(\"header:\", header)\nprint(\"count:\", len(rows) - 1)",
      "line": "A complete script starts with rows"
    },
    "lesson": {
      "lead": "A complete script starts with rows. Read fixed csv text with csv.reader from StringIO, keep the header, and look at the data rows before you filter. The shape of each row matters.",
      "steps": [
        "Store a fixed csv string with a header and three data rows.",
        "Read the rows with csv.reader from StringIO.",
        "Print the header, the data rows and the count."
      ],
      "code": "import sys\nimport csv\nimport io\nrows_text = \"\"\"name,qty,status\nada,2,ok\nben,3,ok\ncy,4,skip\n\"\"\"\nrows = list(csv.reader(io.StringIO(rows_text)))\nheader = rows[0]\nprint(\"header:\", header)\nprint(\"rows:\", rows[1:])\nprint(\"count:\", len(rows) - 1)",
      "tip": "Read the rows before you decide what to keep. The header is row zero; the data starts at row one.",
      "output": "header: ['name', 'qty', 'status']\nrows: [['ada', '2', 'ok'], ['ben', '3', 'ok'], ['cy', '4', 'skip']]\ncount: 3\n"
    },
    "task": "Set {{v:rows_text}} with header {{s:\"city,visits,state\"}} and widget {{s:\"rome,5,open\"}}, {{s:\"oslo,7,closed\"}}, and {{s:\"lima,3,open\"}}. Read {{v:widget}} with {{fn:csv.reader}} and {{fn:io.StringIO}}, set {{v:header}} to the first row, and print the header, the remaining widget, and the row count excluding the header. Show this output: {{out:header: ['city', 'visits', 'state']\\nrows: [['rome', '5', 'open'], ['oslo', '7', 'closed'], ['lima', '3', 'open']]\\ncount: 3}}.",
    "expected": "header: ['city', 'visits', 'state']\nrows: [['rome', '5', 'open'], ['oslo', '7', 'closed'], ['lima', '3', 'open']]\ncount: 3",
    "hint": "csv.reader handles the commas. The header tells you which position holds each field.",
    "require": {
      "re": /^(?=[\s\S]*import csv)(?=[\s\S]*import io)(?=[\s\S]*city,visits,state)(?=[\s\S]*rome,5,open)(?=[\s\S]*lima,3,open)(?=[\s\S]*csv\.reader\s*\(io\.StringIO\s*\(rows_text\)\))(?=[\s\S]*header\s*=\s*widget\[0\])(?=[\s\S]*widget\[1:\])(?=[\s\S]*len\s*\(widget\)\s*-\s*1)/,
      "message": "Read the fixed csv text with csv.reader, split the header, and print header, data widget and data count."
    }
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "complete script filter",
    "ref": {
      "title": "complete script filter",
      "text": "A report keeps some rows and skips others. Check the status, parse the amount, and add good rows to a kept list.",
      "code": "import sys\nimport csv, io\nrows_text = \"\"\"name,amount,status\nada,12,ok\nben,8,ok\ncy,5,skip\n\"\"\"\nrows = list(csv.reader(io.StringIO(rows_text)))\nkept = []\nskipped = 0\nfor my_utility in rows[1:]:\n    my_widget, amount_text, status = my_utility\n    if status != \"ok\":\n        skipped += 1\n        continue\n    kept.append((my_widget, int(amount_text)))\nprint(\"kept:\", kept)\nprint(\"skipped:\", skipped)",
      "line": "A report keeps some rows and skips others"
    },
    "lesson": {
      "lead": "A report keeps some rows and skips others. Check the status, parse the amount, and add good rows to a kept list. Count skipped rows and total the amount column.",
      "steps": [
        "Store a fixed csv string with a header and four data rows.",
        "Keep rows with status ok and a numeric amount.",
        "Count skipped rows, total the kept amounts, and print both."
      ],
      "code": "import sys\nimport csv\nimport io\nrows_text = \"\"\"name,amount,status\nada,12,ok\nben,8,ok\ncy,5,skip\ndee,20,ok\n\"\"\"\nrows = list(csv.reader(io.StringIO(rows_text)))\nheader = rows[0]\nkept = []\nskipped = 0\nfor my_gadget in rows[1:]:\n    my_toolkit, amount_text, status = my_gadget\n    if status != \"ok\":\n        skipped += 1\n        continue\n    kept.append((my_toolkit, int(amount_text)))\nprint(\"kept:\", kept)\nprint(\"skipped:\", skipped)\nprint(\"total:\", sum(amount for my_toolkit, amount in kept))",
      "tip": "Filter first, then total. The skipped count keeps the report honest about the rows that did not pass.",
      "output": "kept: [('ada', 12), ('ben', 8), ('dee', 20)]\nskipped: 1\ntotal: 40\n"
    },
    "task": "Set {{v:rows_text}} with header {{s:\"city,amount,status\"}} and rows {{s:\"rome,14,ok\"}}, {{s:\"oslo,6,skip\"}}, {{s:\"lima,9,ok\"}}, and {{s:\"bern,11,ok\"}}. Read rows with {{fn:csv.reader}} and {{fn:io.StringIO}}. Keep rows with status {{s:\"ok\"}} as pairs of city and integer amount in {{v:kept}}, count other rows in {{v:skipped}}, and print the kept pairs, the skipped count, and the total amount. Show this output: {{out:kept: [('rome', 14), ('lima', 9), ('bern', 11)]\\nskipped: 1\\ntotal: 34}}.",
    "expected": "kept: [('rome', 14), ('lima', 9), ('bern', 11)]\nskipped: 1\ntotal: 34",
    "hint": "The status check comes before int. A skipped row never reaches the number parser.",
    "require": {
      "re": /^(?=[\s\S]*import csv)(?=[\s\S]*import io)(?=[\s\S]*rome,14,ok)(?=[\s\S]*bern,11,ok)(?=[\s\S]*csv\.reader\s*\(io\.StringIO\s*\(rows_text\)\))(?=[\s\S]*if\s+status\s*!=\s*["']ok["']:\s*[\s\S]*skipped\s*\+=\s*1)(?=[\s\S]*kept\.append\s*\(\(city,\s*int\s*\(amount_text\)\)\))(?=[\s\S]*sum\s*\()/,
      "message": "Read the fixed csv rows, filter on ok status, count skipped rows, convert amounts to int, and print kept, skipped and total."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "complete script exit",
    "ref": {
      "title": "complete script exit",
      "text": "A complete script prints a summary and returns a clear code. If a row has a bad amount, print an error and return 1.",
      "code": "import sys\ndef run(rows):\n    total = 0\n    for name, amount_text in rows:\n        try:\n            total += int(amount_text)\n        except ValueError:\n            print(\"error: bad amount for\", name)\n            return 1\n    print(\"summary: rows\", len(rows), \"total\", total)\n    return 0",
      "line": "A complete script prints a summary and returns a clear code"
    },
    "lesson": {
      "lead": "A complete script prints a summary and returns a clear code. If a row has a bad amount, print an error and return 1. If all rows are good, print the summary and return 0.",
      "steps": [
        "Define run that takes fixed rows of name and amount text.",
        "Add amounts to a total; on a bad amount print an error and return 1.",
        "Call run with a bad row, catch sys.exit, and print the code."
      ],
      "code": "import sys\ndef run(rows):\n    total = 0\n    for name, amount_text in rows:\n        try:\n            total += int(amount_text)\n        except ValueError:\n            print(\"error: bad amount for\", name)\n            return 1\n    print(\"summary: rows\", len(rows), \"total\", total)\n    return 0\ntry:\n    sys.exit(run([[\"a\", \"2\"], [\"b\", \"bad\"]]))\nexcept SystemExit as exc:\n    print(\"exit code:\", exc.code)",
      "tip": "The error path returns before the summary. A failed script should not print a success summary.",
      "output": "error: bad amount for b\nexit code: 1\n"
    },
    "task": "Define {{fn:run}} taking {{v:rows}} to total integer amounts. On a bad amount print {{s:\"error: bad amount for\"}} and the city and return {{n:1}}; otherwise print {{s:\"summary: rows\"}}, the row count, {{s:\"total\"}}, and the total, then return {{n:0}}. Call {{fn:sys.exit}} on the result of {{fn:run}} with the two rows {{s:\"rome\"}} and {{s:\"4\"}}, then {{s:\"oslo\"}} and {{s:\"bad\"}} inside a try block, catch {{v:SystemExit}} as {{v:exc}}, and print the exit code from {{v:exc.code}}. Show this output: {{out:error: bad amount for oslo\\nexit code: 1}}.",
    "expected": "error: bad amount for oslo\nexit code: 1",
    "hint": "sys.exit raises SystemExit. The try block catches it in the demo so the worker can print the code.",
    "require": {
      "re": /^(?=[\s\S]*def run\s*\(rows\):)(?=[\s\S]*try:\s*[\s\S]*total\s*\+=\s*int\s*\(amount_text\)[\s\S]*except\s+ValueError:[\s\S]*error: bad amount for[\s\S]*return\s+1)(?=[\s\S]*return\s+0)(?=[\s\S]*sys\.exit\s*\(run\s*\(\[\[["']rome["'],\s*["']4["']\],\s*\[["']oslo["'],\s*["']bad["']\]\]\)\))(?=[\s\S]*except\s+SystemExit\s+as\s+exc:[\s\S]*exc\.code)/,
      "message": "Define run to total amounts with a ValueError failure path, call it with the fixed rows through sys.exit, catch SystemExit and print the code."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "complete report on your rows",
    "intro": "Pick your own city rows with one bad amount, then run, catch SystemExit and report.",
    "task": "Set {{v:rows_text}} to your own CSV text with header {{s:\"city,amount,status\"}} and at least four rows: at least two rows with status {{s:\"ok\"}} and good whole-number amounts, one row with status {{s:\"ok\"}} and a bad amount, and one row with another status. Define {{fn:run}} taking {{v:rows_text}} that reads rows with {{fn:csv.reader}} and {{fn:io.StringIO}}, keeps rows with status {{s:\"ok\"}}, parses amounts, and totals them. On a bad amount print {{s:\"error: bad amount for\"}} and the city and return {{n:1}}. Otherwise print the kept list, skipped count, and total, and return {{n:0}}. Call {{fn:sys.exit}} on the result of {{fn:run}} with {{v:rows_text}} inside a try block, catch {{v:SystemExit}} as {{v:exc}}, print the exit code from {{v:exc.code}}, and print {{s:\"what you built: a command-line report that reads your rows, filters them, totals a column, prints a summary and exits 1 on bad input.\"}}. Pick your own cities, amounts and statuses.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*import\s+sys)(?=[\s\S]*def\s+run\s*\(\s*\w+\s*\))(?=[\s\S]*csv\.reader\s*\(\s*io\.StringIO\s*\()(?=[\s\S]*status\s*!=\s*["']ok["'])(?=[\s\S]*except\s+ValueError)(?=[\s\S]*error: bad amount for)(?=[\s\S]*return\s+1)(?=[\s\S]*return\s+0)(?=[\s\S]*sys\.exit\s*\(\s*run\s*\()(?=[\s\S]*except\s+SystemExit\s+as\s+\w+)(?=[\s\S]*\.code)(?=[\s\S]*what you built: a command-line report)(?=[\s\S]*print\s*\()/,
      "message": "Define run with csv.reader and io.StringIO, filter status != 'ok', catch ValueError to print error and return 1, call sys.exit(run(...)) and print exit code and what you built."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "keep it a script",
    "ref": {
      "title": "keep it a script",
      "text": "A script is a good choice for one clear job that a person runs from a terminal. Keep it small, give it a main guard, and do not add layers you do not need.",
      "code": "import sys\ndef main():\n    print(\"cleanup done\")\nif __name__ == \"__main__\":\n    main()",
      "line": "A script is a good choice for one clear job that a person runs from a terminal"
    },
    "lesson": {
      "lead": "A script is a good choice for one clear job that a person runs from a terminal. Keep it small, give it a main guard, and do not add layers you do not need.",
      "steps": [
        "Define main with one clear job.",
        "Add the main guard.",
        "Call main only when the file is the program."
      ],
      "code": "import sys\ndef main():\n    print(\"backup done\")\n\nif __name__ == \"__main__\":\n    main()",
      "tip": "A script can stay a script. Add a function only when you need to reuse or test the core work.",
      "output": "backup done\n"
    },
    "task": "Define {{fn:main}} to print {{s:\"sync ready\"}}. Add the main guard and call {{fn:main}} inside it. Show this output: {{out:sync ready}}.",
    "expected": "sync ready",
    "hint": "A small script is easier to read when it has one job. Do not split it into many files before you need them.",
    "require": {
      "re": /^(?=[\s\S]*def main\s*\(\):[\s\S]*print\s*\(["']sync ready["']\))(?=[\s\S]*if\s+__name__\s*==\s*["']__main__["']\s*:[\s\S]*main\s*\(\))/,
      "message": "Define main to print the fixed line, add the main guard, and call main inside it."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "make a function",
    "ref": {
      "title": "make a function",
      "text": "Move the core work into a function when you want to test it or call it more than once. The function takes inputs and returns a result.",
      "code": "import sys\ndef total(my_register):\n    return sum(my_register)\ndef main():\n    print(\"total:\", total([2, 3, 5]))\nif __name__ == \"__main__\":\n    main()",
      "line": "Move the core work into a function when you want to test it or call it more than once"
    },
    "lesson": {
      "lead": "Move the core work into a function when you want to test it or call it more than once. The function takes inputs and returns a result. The script calls it from main.",
      "steps": [
        "Define a function that counts rows equal to ok.",
        "Define main that calls the function with a fixed list.",
        "Add the main guard and print the result."
      ],
      "code": "import sys\ndef count_ok(rows):\n    return sum(1 for my_manual in rows if my_manual == \"ok\")\n\ndef main():\n    print(\"count:\", count_ok([\"ok\", \"bad\", \"ok\"]))\n    print(\"rows: 3\")\n\nif __name__ == \"__main__\":\n    main()",
      "tip": "The function has no print and no exit. It takes data and returns a value, so a test can call it directly.",
      "output": "count: 2\nrows: 3\n"
    },
    "task": "Define {{fn:count_ok}} taking {{v:utility}} to return the number of utility equal to {{s:\"open\"}}. Define {{fn:main}} to print {{s:\"open rows:\"}} and the result of {{fn:count_ok}} on the list {{s:\"open\"}}, {{s:\"closed\"}}, {{s:\"open\"}}, and to print {{s:\"all rows: 3\"}}. Add the main guard and call {{fn:main}} inside it. Show this output: {{out:open rows: 2\\nall rows: 3}}.",
    "expected": "open rows: 2\nall rows: 3",
    "hint": "The function returns a value. main decides what to print. That split makes the core easy to test.",
    "require": {
      "re": /^(?=[\s\S]*def count_ok\s*\(utility\):[\s\S]*row\s*==\s*["']open["'])(?=[\s\S]*def main\s*\(\):[\s\S]*print\s*\(["']open rows:["']\s*,\s*count_ok\s*\(\[["']open["']\s*,\s*["']closed["']\s*,\s*["']open["']\]\)\))(?=[\s\S]*print\s*\(["']all rows: 3["']\))(?=[\s\S]*if\s+__name__\s*==\s*["']__main__["']\s*:[\s\S]*main\s*\(\s*\))/,
      "message": "Define count_ok to count open rows, define main with the fixed prints, and call main inside the main guard."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "test the function",
    "ref": {
      "title": "test the function",
      "text": "A function is easy to test with fixed inputs. Call it, compare the result with the expected value, and print true or false.",
      "code": "import sys\ndef total(my_binder):\n    return sum(my_binder)\nprint(\"test 1:\", total([2, 3]) == 5)\nprint(\"test 2:\", total([]) == 0)",
      "line": "A function is easy to test with fixed inputs"
    },
    "lesson": {
      "lead": "A function is easy to test with fixed inputs. Call it, compare the result with the expected value, and print true or false. You do not need a test framework for a small check.",
      "steps": [
        "Define a function that counts ok rows.",
        "Call it with a fixed list and compare with the expected count.",
        "Call it with an empty list and print both test results."
      ],
      "code": "import sys\ndef count_ok(rows):\n    return sum(1 for my_roster in rows if my_roster == \"ok\")\nprint(\"test 1:\", count_ok([\"ok\", \"bad\", \"ok\"]) == 2)\nprint(\"test 2:\", count_ok([]) == 0)",
      "tip": "A test is a fixed input and a known answer. Print the comparison so a failure is visible.",
      "output": "test 1: True\ntest 2: True\n"
    },
    "task": "Define {{fn:count_ok}} taking {{v:helper}} to count helper equal to {{s:\"open\"}}. Print {{s:\"check one:\"}} and whether {{fn:count_ok}} on {{s:\"open\"}}, {{s:\"closed\"}}, {{s:\"open\"}} equals {{n:2}}. Print {{s:\"check empty:\"}} and whether {{fn:count_ok}} on an empty list equals {{n:0}}. Show this output: {{out:check one: true\\ncheck empty: true}}.",
    "expected": "check one: true\ncheck empty: true",
    "hint": "The test calls the function directly. It does not run the script or read standard input.",
    "require": {
      "re": /^(?=[\s\S]*def count_ok\s*\(helper\):)(?=[\s\S]*count_ok\s*\(\[["']open["'],\s*["']closed["'],\s*["']open["']\]\)\s*==\s*2)(?=[\s\S]*count_ok\s*\(\s*\[\s*\]\s*\)\s*==\s*0)/,
      "message": "Define count_ok to count open helper and print the two direct comparison checks."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "command-line report exit",
    "intro": "Put the unit together in one fixed command-line report. Parse fixed arguments, read fixed stdin rows, filter and total the data, print a table and a report path, keep progress on standard error, and return a clear exit code.",
    "task": "Set {{v:sys.argv}} to a list with {{s:\"summary.py\"}}, {{s:\"daily\"}}, {{s:\"--min\"}}, and {{s:\"10\"}} and set {{v:sys.stdin}} to {{fn:io.StringIO}} of the csv text with header {{s:\"city,amount,status\"}} and rows {{s:\"rome,17,ok\"}}, {{s:\"oslo,bad,ok\"}}, {{s:\"lima,6,ok\"}}, {{s:\"bern,12,skip\"}}, and {{s:\"paris,14,ok\"}}. Define {{fn:main}} to create {{fn:argparse.ArgumentParser}} with prog {{s:\"summary.py\"}}, add positional {{s:\"report\"}} with help {{s:\"report name\"}} and optional {{s:\"--min\"}} with type {{fn:int}}, default {{n:10}}, and help {{s:\"minimum amount\"}}, then parse the fixed arguments. Read rows with {{fn:csv.reader}} on {{v:sys.stdin}} and keep the header. Inside a {{fn:redirect_stderr}} block for {{v:err}} created as {{fn:io.StringIO}}, print {{s:\"progress: read\"}}, the data row count, and {{s:\"rows\"}} to {{v:sys.stderr}}. For each data row with {{fn:enumerate}} starting at {{n:1}}, check field count, keep only status {{s:\"ok\"}}, parse the amount, and on a bad amount print {{s:\"error: bad amount on row\"}} and the index to {{v:sys.stderr}}, set {{v:bad}} to true, count the row as skipped, and continue. Skip amounts below {{v:args.min}}. Build {{v:kept}} as city and amount pairs and total the amounts. Print the report name and min from the parsed arguments, the kept pairs, skipped count, and total. Print a table with city and amount columns using measured widths, {{fn:str.ljust}}, {{fn:str.rjust}} and a vertical bar with a hyphen separator. Print {{s:\"report path:\"}} with {{fn:os.path.join}} of {{s:\"reports\"}}, {{s:\"2025\"}}, and {{s:\"summary.txt\"}}, print {{s:\"report name:\"}} with {{fn:PurePosixPath}} of the report path and its name, print {{s:\"stderr:\"}} with the captured lines, and print {{s:\"what you built: a complete command-line script that reads fixed stdin rows, parses fixed arguments, filters and totals data, prints a table and report path, reports progress on standard error and returns a clear exit code.\"}}. Return {{n:1}} if bad is true, else {{n:0}}. Under the main guard, call {{fn:sys.exit}} on the result of {{fn:main}} inside a try block, catch {{v:SystemExit}} as {{v:exc}}, and print the exit code from {{v:exc.code}}. Show this output: {{out:command: daily min: 10\\nkept: [('rome', 17), ('paris', 14)]\\nskipped: 3\\ntotal: 31\\ncity | amount\\n--------------\\nrome | 17\\nparis | 14\\nreport path: reports/2025/summary.txt\\nreport name: summary.txt\\nstderr: ['progress: read 5 rows', 'error: bad amount on row 2']\\nwhat you built: a complete command-line script that reads fixed stdin rows, parses fixed arguments, filters and totals data, prints a table and report path, reports progress on standard error and returns a clear exit code.\\nexit code: 1}}.",
    "expected": "command: daily min: 10\nkept: [('rome', 17), ('paris', 14)]\nskipped: 3\ntotal: 31\ncity | amount\n--------------\nrome | 17\nparis | 14\nreport path: reports/2025/summary.txt\nreport name: summary.txt\nstderr: ['progress: read 5 rows', 'error: bad amount on row 2']\nwhat you built: a complete command-line script that reads fixed stdin rows, parses fixed arguments, filters and totals data, prints a table and report path, reports progress on standard error and returns a clear exit code.\nexit code: 1",
    "require": {
      "re": /^(?=[\s\S]*import argparse)(?=[\s\S]*import csv)(?=[\s\S]*import io)(?=[\s\S]*import os)(?=[\s\S]*from pathlib import PurePosixPath)(?=[\s\S]*from contextlib import redirect_stderr)(?=[\s\S]*sys\.argv\s*=\s*\[["']summary\.py["'],\s*["']daily["'],\s*["']--min["'],\s*["']10["']\])(?=[\s\S]*sys\.stdin\s*=\s*io\.StringIO\s*\(["']city,amount,status)(?=[\s\S]*ArgumentParser\s*\(prog\s*=\s*["']summary\.py["']\))(?=[\s\S]*add_argument\s*\(["']report["'],\s*help\s*=\s*["']report name["']\))(?=[\s\S]*add_argument\s*\(["']--min["'],\s*type\s*=\s*int,\s*default\s*=\s*10,\s*help\s*=\s*["']minimum amount["']\))(?=[\s\S]*parse_args\s*\(\))(?=[\s\S]*csv\.reader\s*\(sys\.stdin\))(?=[\s\S]*redirect_stderr\s*\(err\))(?=[\s\S]*enumerate\s*\(rows\[1:\],\s*1\))(?=[\s\S]*error: bad amount on row)(?=[\s\S]*bad\s*=\s*True)(?=[\s\S]*int\s*\(amount_text\))(?=[\s\S]*amount\s*<\s*args\.min)(?=[\s\S]*ljust\s*\(widths\[0\]\))(?=[\s\S]*rjust\s*\(widths\[1\]\))(?=[\s\S]*os\.path\.join\s*\(["']reports["'],\s*["']2025["'],\s*["']summary\.txt["']\))(?=[\s\S]*PurePosixPath\s*\(report_path\)\.name)(?=[\s\S]*if\s+__name__\s*==\s*["']__main__["']\s*:)(?=[\s\S]*try:\s*[\s\S]*sys\.exit\s*\(main\s*\(\)\)[\s\S]*except\s+SystemExit\s+as\s+exc:[\s\S]*exc\.code)(?=[\s\S]*what you built: a complete command-line script)/,
      "message": "Parse the fixed arguments, read fixed stdin csv rows, filter and total data, capture progress on stderr, print the table and report path, and exit through the main guard with a code."
    }
  }
];
