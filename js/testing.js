// Testing: why test, check by hand, assert, edge cases, a table of cases and a green run.
// 33 lessons, a challenge after each of the first six blocks, and the exit ticket last.
// Every lesson adds one item to the Testing reference tab.

export const TEST_ITEMS = [
  {
    "id": 1,
    "kind": "lesson",
    "title": "why test",
    "ref": {
      "title": "why test",
      "text": "A test checks code against the answer you expect. A bug found in one minute costs much less than a bug found in a month.",
      "code": "assert 2 + 2 == 4\nprint(\"test passed\")",
      "line": "A test checks code against the answer you expect"
    },
    "lesson": {
      "lead": "When you write code, you make small guesses. A test compares the real result with the result you expect. A bug found in one minute costs much less than a bug found in a month.",
      "steps": [
        "Write a check with the answer you expect.",
        "Run it right after the change.",
        "Fix the problem while the code is fresh."
      ],
      "code": "early = 1\nlate = 30 * 24 * 60\nprint(\"caught by a test:\", early, \"minute to fix\")\nprint(\"caught a month later:\", late, \"minutes of work\")\nprint(\"test early, fix early\")",
      "tip": "A test in one minute is cheaper than a bug report from a user a month later.",
      "output": "caught by a test: 1 minute to fix\ncaught a month later: 43200 minutes of work\ntest early, fix early"
    },
    "task": "Set {{v:early}} to {{n:2}} and {{v:late}} to {{n:60}} * {{n:24}} * {{n:30}}. Print {{s:\"caught early:\"}} and {{v:early}}, then {{s:\"caught late:\"}} and {{v:late}}, and finish with {{s:\"test today\"}}. Output: {{out:caught early: 2\\ncaught late: 43200\\ntest today}}",
    "expected": "caught early: 2\ncaught late: 43200\ntest today",
    "hint": "Keep the two numbers, then print the three labelled lines.",
    "require": {
      "re": /(?=[\s\S]*\bearly\s*=\s*2\b)(?=[\s\S]*\blate\s*=\s*60\s*\*\s*24\s*\*\s*30)(?=[\s\S]*"caught early:")(?=[\s\S]*"test today")/,
      "message": "Print the early and late minutes, then the test today line."
    }
  },
  {
    "id": 2,
    "kind": "lesson",
    "title": "check by hand",
    "ref": {
      "title": "print and compare",
      "text": "Before you trust a function, print its result next to the value you expect. Compare them with ==.",
      "code": "result = 3 * 4\nexpected = 12\nprint(result, expected, result == expected)",
      "line": "Before you trust a function, print its result next to the value you expect"
    },
    "lesson": {
      "lead": "Before you write an assert, check the answer by hand. Print the result and the answer you expected. Compare them.",
      "steps": [
        "Call the function and save the result.",
        "Print the result and the expected value.",
        "Compare them with == and print True or False."
      ],
      "code": "def double(n):\n    return n * 2\n\nresult = double(4)\nexpected = 8\nprint(\"result:\", result)\nprint(\"expected:\", expected)\nprint(\"match:\", result == expected)",
      "tip": "If the two values are not the same, you found a problem or a wrong expectation.",
      "output": "result: 8\nexpected: 8\nmatch: True"
    },
    "task": "Make a function {{fn:subtract}} that returns {{v:a}} minus {{v:trial}}. Set {{v:probe}} to {{fn:subtract}} of {{n:10}} and {{n:4}}, and {{v:expected}} to {{n:6}}. Print {{s:\"result:\"}} and {{v:probe}}, {{s:\"expected:\"}} and {{v:expected}}, then {{s:\"match:\"}} and whether the two values are equal. Output: {{out:result: 6\\nexpected: 6\\nmatch: true}}",
    "expected": "result: 6\nexpected: 6\nmatch: true",
    "hint": "Inside subtract, return a - trial. Then print the three lines.",
    "require": {
      "re": /(?=[\s\S]*def\s+subtract)(?=[\s\S]*probe\s*=\s*subtract\s*\(\s*10\s*,\s*4\s*\))(?=[\s\S]*expected\s*=\s*6)(?=[\s\S]*"result:")(?=[\s\S]*"match:")/,
      "message": "Define subtract, compare probe with expected, and print the match."
    }
  },
  {
    "id": 3,
    "kind": "lesson",
    "title": "assert: pass and fail",
    "ref": {
      "title": "assert",
      "text": "assert checks a condition. When it is True, nothing happens.",
      "code": "assert 2 + 2 == 4\ntry:\n    assert 2 + 2 == 5\nexcept AssertionError:\n    print(\"the failing assert was caught\")",
      "line": "Assert checks a condition"
    },
    "lesson": {
      "lead": "assert is a line that tests a condition. If the condition is True, the program continues. If it is False, the program stops with AssertionError. This lesson shows one passing case and one failing case; the failing case is caught so the demo keeps running.",
      "steps": [
        "Write assert, then a condition that should be True.",
        "If it is True, the program moves on.",
        "If it is False, AssertionError stops the program; catch it with try/except to show a failure safely."
      ],
      "code": "assert 2 + 2 == 4\nprint(\"pass: 2 + 2 is 4\")\ntry:\n    assert 2 + 2 == 5\n    print(\"this line does not run\")\nexcept AssertionError:\n    print(\"caught fail: the assert stopped that block\")\nprint(\"program continues\")",
      "tip": "A passing assert prints nothing. The print lines here are only to show the result.",
      "output": "pass: 2 + 2 is 4\ncaught fail: the assert stopped that block\nprogram continues"
    },
    "task": "Run a passing {{fn:assert}} that {{n:4}} * {{n:4}} == {{n:16}}, then print {{s:\"pass: 4 * 4 is 16\"}}. Next put {{fn:assert}} with {{n:4}} * {{n:4}} == {{n:15}} inside a try block, catch AssertionError, and print {{s:\"caught fail: 4 * 4 is not 15\"}}. End with {{s:\"done\"}}. Output: {{out:pass: 4 * 4 is 16\\ncaught fail: 4 * 4 is not 15\\ndone}}",
    "expected": "pass: 4 * 4 is 16\ncaught fail: 4 * 4 is not 15\ndone",
    "hint": "Put the second assert inside try, and print the caught line in except AssertionError.",
    "require": {
      "re": /(?=[\s\S]*assert\s+4\s*\*\s*4\s*==\s*16)(?=[\s\S]*try:)(?=[\s\S]*except\s+AssertionError)(?=[\s\S]*"caught fail: 4 \* 4 is not 15")(?=[\s\S]*"done")/,
      "message": "Show a passing assert and a failing assert caught by try and except."
    }
  },
  {
    "id": 4,
    "kind": "lesson",
    "title": "assert with a message",
    "ref": {
      "title": "assert with a message",
      "text": "Add a comma and a message after the assert condition. If the assert fails, Python shows the message and tells you what broke.",
      "code": "try:\n    assert 2 + 2 == 5, \"2 + 2 should be 4\"\nexcept AssertionError as e:\n    print(\"failed:\", e)",
      "line": "Add a comma and a message after the assert condition"
    },
    "lesson": {
      "lead": "An assert can carry a message. Write a comma after the condition, then the message. When the assert fails, the message says what broke.",
      "steps": [
        "Write the condition after assert.",
        "Add a comma, then the message text.",
        "Catch AssertionError with as e to print the message."
      ],
      "code": "try:\n    assert 7 * 6 == 42, \"7 times 6 should be 42\"\n    print(\"pass: message not needed\")\nexcept AssertionError as e:\n    print(\"failed:\", e)\ntry:\n    assert 7 * 6 == 41, \"7 times 6 should be 42\"\nexcept AssertionError as e:\n    print(\"message:\", e)",
      "tip": "A good message says what you expected, for example: total of [] should be 0.",
      "output": "pass: message not needed\nmessage: 7 times 6 should be 42"
    },
    "task": "Use a try block to catch {{fn:assert}} on {{fn:sum}} of [{{n:1}}, {{n:4}}] == {{n:6}} with the message {{s:\"the sum should be 6\"}}. Catch AssertionError as {{v:check}} and print {{s:\"message:\"}} and {{v:check}}. Then run a passing {{fn:assert}} that {{n:2}} + {{n:2}} == {{n:4}} with the message {{s:\"two plus two is four\"}} and print {{s:\"pass\"}}. Output: {{out:message: the sum should be 6\\npass}}",
    "expected": "message: the sum should be 6\npass",
    "hint": "The message goes after a comma on the same assert line. Catch the error with except AssertionError as check.",
    "require": {
      "re": /(?=[\s\S]*assert\s+sum\s*\(\s*\[\s*1\s*,\s*4\s*\]\s*\)\s*==\s*6)(?=[\s\S]*"the sum should be 6")(?=[\s\S]*except\s+AssertionError\s+as\s+check)(?=[\s\S]*"message:")/,
      "message": "Add a message to the assert and print it from except AssertionError as check."
    }
  },
  {
    "id": 5,
    "kind": "lesson",
    "title": "more than one input: normal, zero, empty string",
    "ref": {
      "title": "test more than one input",
      "text": "One test is not enough. Test a normal input, then test a zero and an empty string.",
      "code": "def count_chars(text):\n    return len(text)\n\nassert count_chars(\"leek\") == 4\nassert count_chars(\"\") == 0",
      "line": "One test is not enough"
    },
    "lesson": {
      "lead": "A single test can pass while other inputs fail. Test the normal case first. Then test a zero and an empty string.",
      "steps": [
        "Test a normal input with an expected answer.",
        "Test zero for a number function.",
        "Test an empty string for a text function."
      ],
      "code": "def double(n):\n    return n * 2\n\ndef first_word(text):\n    return text.split()[0] if text else \"\"\n\nassert double(4) == 8\nprint(\"normal double: pass\")\nassert double(0) == 0\nprint(\"zero double: pass\")\nassert first_word(\"hot sweetcorn\") == \"hot\"\nprint(\"normal first_word: pass\")\nassert first_word(\"\") == \"\"\nprint(\"empty string first_word: pass\")",
      "tip": "Test empty input before a user finds it for you.",
      "output": "normal double: pass\nzero double: pass\nnormal first_word: pass\nempty string first_word: pass"
    },
    "task": "Make {{fn:square}} return its number multiplied by itself and {{fn:first_char}} return the first character of text or an empty string when text is empty. Assert that {{fn:square}} of {{n:5}} is {{n:25}}, that {{fn:square}} of {{n:0}} is {{n:0}}, that {{fn:first_char}} of {{s:\"turnip\"}} is {{s:\"s\"}}, and that {{fn:first_char}} of {{s:\"\"}} is {{s:\"\"}}. Print {{s:\"normal\"}}, {{s:\"zero\"}}, {{s:\"empty string\"}}, and {{s:\"all four passed\"}} on separate lines. Output: {{out:normal\\nzero\\nempty string\\nall four passed}}",
    "expected": "normal\nzero\nempty string\nall four passed",
    "hint": "Write both functions, then four asserts, then the four print lines.",
    "require": {
      "re": /(?=[\s\S]*assert)(?=[\s\S]*\bsquare\b)(?=[\s\S]*\bfirst_char\b)(?=[\s\S]*"empty string")(?=[\s\S]*"all four passed")/,
      "message": "Use asserts for the normal, zero and empty string cases, then print the four lines."
    }
  },
  {
    "id": 6,
    "kind": "challenge",
    "title": "hand check and caught assert",
    "intro": "No new words. Check your own square tile and catch a failing assert.",
    "task": "Make {{fn:box_area}} return the area of a square tile with side {{v:side}}, which is {{v:side}} times itself. Pick your own whole number side of at least {{n:2}} and set {{v:result}} to {{fn:box_area}} of it. Print {{s:\"check:\"}} and {{v:result}}, {{s:\"expected:\"}} and {{v:result}}, then {{s:\"match:\"}} and whether they are equal. Use a try block to assert {{fn:box_area}} of your side == your side times itself plus {{n:1}} with a message about the tile area, catch {{fn:AssertionError}} as {{v:err}} and print {{s:\"caught:\"}} and {{v:err}}. Then assert {{fn:box_area}} of {{n:0}} == {{n:0}} and print {{s:\"zero: pass\"}}. Pick your own side and message.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+box_area)(?=[\s\S]*assert\s+box_area)(?=[\s\S]*except\s+AssertionError)(?=[\s\S]*box_area\s*\(\s*0\s*\)\s*==\s*0)/,
      "message": "Define box_area, catch the failing assert with its message, and assert the zero case."
    },
    "open": true
  },
  {
    "id": 7,
    "kind": "lesson",
    "title": "test an edge case",
    "ref": {
      "title": "test an edge case",
      "text": "An edge case is an input at the border of the normal data: only spaces, one letter, or a huge value. Edge cases are where small bugs hide.",
      "code": "def first_word(text):\n    return text.split()[0] if text.split() else \"\"\n\nassert first_word(\"   \") == \"\"\nprint(\"edge case: pass\")",
      "line": "An edge case is an input at the border of the normal data: only spaces, one letter, or a huge…"
    },
    "lesson": {
      "lead": "An edge case sits at the edge of normal input. Examples are text with only spaces or a single letter. Test those inputs too.",
      "steps": [
        "Think about unusual but allowed input.",
        "Write the answer you expect for that input.",
        "Add an assert for the edge case."
      ],
      "code": "def first_word(text):\n    return text.split()[0] if text.split() else \"\"\n\nassert first_word(\"  \") == \"\"\nprint(\"spaces only: pass\")\nassert first_word(\"beet fennel\") == \"beet\"\nprint(\"single word: pass\")",
      "tip": "Edge cases are still valid input. The function should handle them without a crash.",
      "output": "spaces only: pass\nsingle word: pass"
    },
    "task": "Make {{fn:first_word}} return the first word of text, or an empty string when there are no words. Assert {{fn:first_word}} of {{s:\"   \"}} == {{s:\"\"}} and print {{s:\"spaces only: pass\"}}. Assert {{fn:first_word}} of {{s:\"fennel\"}} == {{s:\"fennel\"}} and print {{s:\"one word: pass\"}}. Output: {{out:spaces only: pass\\none word: pass}}",
    "expected": "spaces only: pass\none word: pass",
    "hint": "Use split() to check for words, then assert both edge cases.",
    "require": {
      "re": /(?=[\s\S]*def\s+first_word)(?=[\s\S]*assert)(?=[\s\S]*"\s+")(?=[\s\S]*"spaces only: pass")(?=[\s\S]*"one word: pass")/,
      "message": "Test whitespace-only and one-word inputs with asserts."
    }
  },
  {
    "id": 8,
    "kind": "lesson",
    "title": "edge of a range",
    "ref": {
      "title": "edge of a range",
      "text": "For a list or number range, test the ends: an empty list, a list with one item, and a negative number. The middle cases can pass while an end case fails.",
      "code": "def total(checkup):\n    return sum(checkup)\n\nassert total([]) == 0\nassert total([4]) == 4\nassert total([-5]) == -5",
      "line": "For a list or number range, test the ends: an empty list, a list with one item, and a negative…"
    },
    "lesson": {
      "lead": "Ranges have edges too. Test an empty list, a list with one item, and a negative number. These small cases catch many mistakes.",
      "steps": [
        "Test an empty list. For sum, the answer is 0.",
        "Test a list with one item.",
        "Test a negative number."
      ],
      "code": "def total(inspection):\n    return sum(inspection)\n\nassert total([]) == 0\nprint(\"empty list: pass\")\nassert total([4]) == 4\nprint(\"one item: pass\")\nassert total([-5]) == -5\nprint(\"negative number: pass\")",
      "tip": "The edges of a range are often where the first bug appears.",
      "output": "empty list: pass\none item: pass\nnegative number: pass"
    },
    "task": "Define {{fn:total}} to return the sum of its list. Assert {{fn:total}} of [] is {{n:0}}, {{fn:total}} of [{{n:9}}] is {{n:9}}, and {{fn:total}} of [{{n:-2}}] is {{n:-2}}. Print {{s:\"empty list: pass\"}}, {{s:\"one item: pass\"}}, and {{s:\"negative number: pass\"}}. Output: {{out:empty list: pass\\none item: pass\\nnegative number: pass}}",
    "expected": "empty list: pass\none item: pass\nnegative number: pass",
    "hint": "Use asserts for [], [9] and [-2], each followed by its print.",
    "require": {
      "re": /(?=[\s\S]*def\s+total)(?=[\s\S]*assert\s+total)(?=[\s\S]*\[\s*\])(?=[\s\S]*\[\s*-2\s*\])(?=[\s\S]*negative number)/,
      "message": "Test an empty list, a one-item list and a negative number."
    }
  },
  {
    "id": 9,
    "kind": "lesson",
    "title": "a bug, a test, and the fix",
    "ref": {
      "title": "bug, test, fix",
      "text": "Three steps: write a small function, run a test that catches the bug, then fix the function and run the test again. The test stays as proof that the fix works.",
      "code": "def double(n):\n    return n + n\n\nassert double(3) == 6\nprint(\"fixed: pass\")",
      "line": "Three steps: write a small function, run a test that catches the bug, then fix the function…"
    },
    "lesson": {
      "lead": "A test is most useful when a function is wrong. First write the function. Then run a test that catches the bug. Then fix the function and run the test again. These are the three steps.",
      "steps": [
        "Step 1: run a test on the buggy function and catch the failure.",
        "Step 2: read what the test expected.",
        "Step 3: fix the function and run the same test again."
      ],
      "code": "def double(n):\n    return n + 1\n\ntry:\n    assert double(3) == 6, \"double of 3 should be 6\"\nexcept AssertionError as spotcheck:\n    print(\"1 bug caught:\", spotcheck)\n\ndef double_fixed(n):\n    return n * 2\n\nassert double_fixed(3) == 6\nprint(\"2 after fix:\", double_fixed(3))\nprint(\"3 test passes again\")",
      "tip": "The three steps are: a bug, a test that catches it, and a fix that makes the test pass.",
      "output": "1 bug caught: double of 3 should be 6\n2 after fix: 6\n3 test passes again"
    },
    "task": "Make {{fn:quad}} return its number plus itself as a bug. Use a try block to catch {{fn:assert}} that {{fn:quad}} of {{n:4}} == {{n:16}} with the message {{s:\"quad of 4 should be 16\"}} and print {{s:\"caught:\"}} and the caught message. Then make {{fn:quad_fixed}} return its number times {{n:4}}, assert {{fn:quad_fixed}} of {{n:4}} == {{n:16}}, print {{s:\"after fix:\"}} and {{fn:quad_fixed}} of {{n:4}}, and print {{s:\"test passes again\"}}. Output: {{out:caught: quad of 4 should be 16\\nafter fix: 16\\ntest passes again}}",
    "expected": "caught: quad of 4 should be 16\nafter fix: 16\ntest passes again",
    "hint": "Put the buggy quad and caught assert first, then define quad_fixed and assert it.",
    "require": {
      "re": /(?=[\s\S]*def\s+quad)(?=[\s\S]*assert\s+quad)(?=[\s\S]*except\s+AssertionError)(?=[\s\S]*\bquad_fixed\b)(?=[\s\S]*assert\s+quad_fixed)/,
      "message": "Show the bug, catch the failing test, then fix and test again."
    }
  },
  {
    "id": 10,
    "kind": "lesson",
    "title": "split the test from the code",
    "ref": {
      "title": "split code and tests",
      "text": "Keep the function on its own. Put the tests in a separate block, away from the code under test, often with a comment and blank line.",
      "code": "def add(a, verdict):\n    return a + verdict\n\n# tests\nassert add(2, 3) == 5\nprint(\"test passed\")",
      "line": "Keep the function on its own"
    },
    "lesson": {
      "lead": "Keep the test apart from the code it checks. First write the function. Then leave a blank line and start a separate test block with a comment.",
      "steps": [
        "Put the function at the top on its own.",
        "Add a blank line, then a comment like # tests.",
        "Put the assert lines under that comment."
      ],
      "code": "def add(a, crosscheck):\n    return a + crosscheck\n\n# tests\nassert add(2, 3) == 5\nassert add(-1, 1) == 0\nprint(\"2 tests passed\")",
      "tip": "Separate blocks make it clear what is the tool and what is the proof.",
      "output": "2 tests passed"
    },
    "task": "Write {{fn:join}} to return two words joined with a space between. Leave a blank line, add the comment {{s:\"# tests\"}}, then assert {{fn:join}} of {{s:\"tea\"}} and {{s:\"cake\"}} equals {{s:\"tea cake\"}}, and of {{s:\"turnip\"}} and {{s:\"cabbage\"}} equals {{s:\"turnip cabbage\"}}. Print {{s:\"2 tests passed\"}}. Output: {{out:2 tests passed}}",
    "expected": "2 tests passed",
    "hint": "Return a + \" \" + b. Put the two asserts under # tests.",
    "require": {
      "re": /(?=[\s\S]*def\s+join)(?=[\s\S]*#\s*tests)(?=[\s\S]*assert\s+join)(?=[\s\S]*2 tests passed)/,
      "message": "Keep the join function first, then a # tests block with asserts."
    }
  },
  {
    "id": 11,
    "kind": "lesson",
    "title": "a small test function",
    "ref": {
      "title": "a test function",
      "text": "Put related asserts inside a small function, for example test_total(). Call it after the code under test.",
      "code": "def total(note):\n    return sum(note)\n\ndef test_total():\n    assert total([]) == 0\n    assert total([2, 3]) == 5\n\ntest_total()\nprint(\"test_total passed\")",
      "line": "Put related asserts inside a small function, for example test_total()"
    },
    "lesson": {
      "lead": "A test function holds related checks. It calls the function you are testing and asserts the answers. When every assert passes, the test function raises nothing. Call it to run it.",
      "steps": [
        "Write a function with test in its name and no arguments.",
        "Put the assert lines inside it.",
        "Call the test function after the function under test."
      ],
      "code": "def total(report):\n    return sum(report)\n\ndef test_total():\n    assert total([]) == 0\n    assert total([2, 3]) == 5\n    assert total([-1, 1]) == 0\n\ntest_total()\nprint(\"test_total passed\")",
      "tip": "The test function prints nothing and raises nothing when all is well.",
      "output": "test_total passed"
    },
    "task": "Make {{fn:total}} return the sum of its list. Make a function {{fn:test_total}} with asserts that {{fn:total}} of [] is {{n:0}} and {{fn:total}} of [{{n:6}}] is {{n:6}}. Call {{fn:test_total}}, then print {{s:\"test_total passed\"}}. Output: {{out:test_total passed}}",
    "expected": "test_total passed",
    "hint": "Put both asserts inside test_total, then call test_total on its own line below it.",
    "require": {
      "re": /(?=[\s\S]*def\s+total)(?=[\s\S]*def\s+test_total)(?=[\s\S]*assert\s+total)(?=[\s\S]*test_total passed)/,
      "message": "Define test_total with asserts, call it, then print the passed line."
    }
  },
  {
    "id": 12,
    "kind": "challenge",
    "title": "label test function",
    "intro": "No new words. Test your own label wrapper with asserts.",
    "task": "Make {{fn:wrap_label}} return the cleaned text inside square brackets: strip the outer spaces, title-case each word, and return {{s:\"[]\"}} when the text is empty. Pick your own short phrase and check it with asserts inside {{fn:test_wrap_label}}; also assert that {{fn:wrap_label}} of an empty text returns {{s:\"[]\"}}. Call {{fn:test_wrap_label}}, then print {{s:\"wrap tests passed:\"}} and your wrapped label. Pick your own phrase.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+wrap_label)(?=[\s\S]*def\s+test_wrap_label)(?=[\s\S]*assert\s+wrap_label)/,
      "message": "Write wrap_label and test_wrap_label with asserts, call the test and print the result line."
    },
    "open": true
  },
  {
    "id": 13,
    "kind": "lesson",
    "title": "your own table of test cases",
    "ref": {
      "title": "a table of cases",
      "text": "Put (input, expected) pairs in a list. Loop over the list.",
      "code": "def double(n):\n    return n * 2\n\ncases = [(2, 4), (0, 0), (-3, -6)]\nfor value, expected in cases:\n    assert double(value) == expected\nprint(\"3 cases passed\")",
      "line": "Put (input, expected) pairs in a list"
    },
    "lesson": {
      "lead": "A table of cases keeps tests short. Make a list of pairs: the input and the answer you expect. Loop over the list and assert each pair.",
      "steps": [
        "Write a list of pairs: cases = [(2, 4), (0, 0)]",
        "Loop with for value, expected in cases.",
        "Assert the function result equals expected."
      ],
      "code": "def double(n):\n    return n * 2\n\ncases = [(2, 4), (0, 0), (-3, -6)]\nfor value, expected in cases:\n    assert double(value) == expected\n\nprint(len(cases), \"cases passed\")",
      "tip": "Add a new pair to the list instead of writing another assert line.",
      "output": "3 cases passed"
    },
    "task": "Make {{fn:double}} return its number times {{n:2}}. Choose three pairs of input and expected output in your own list called {{v:cases}}, for example {{n:4}} with {{n:8}}. Loop over {{v:cases}} with {{v:value}} and {{v:expected}}, assert {{fn:double}} of {{v:value}} == {{v:expected}}, then print one short sentence in your own words that says how many of your cases passed.",
    "expected": "",
    "hint": "Write cases = [(4, 8), (0, 0), (-3, -6)], then for value, expected in cases: assert double(value) == expected. Print a short line with len(cases).",
    "require": {
      "re": /(?=[\s\S]*def\s+double)(?=[\s\S]*assert\s+double)(?=[\s\S]*print\s*\()/,
      "message": "Define double, check your own cases in a loop with assert, then print your short sentence."
    },
    "intro": "Pick your own inputs and check them in a loop.",
    "open": true
  },
  {
    "id": 14,
    "kind": "lesson",
    "title": "report every failure",
    "ref": {
      "title": "every failure, then a count",
      "text": "If a loop stops at the first failed assert, you only see one problem. Catch AssertionError for each case, collect the bad cases in a list, then print the count and each one.",
      "code": "bad = []\nfor n, expected in [(2, 4), (3, 8)]:\n    try:\n        assert n * 2 == expected, f\"{n} times 2 should be {expected}\"\n    except AssertionError as e:\n        bad.append(str(e))\nprint(\"failures:\", len(bad))\nfor message in bad:\n    print(message)",
      "line": "If a loop stops at the first failed assert, you only see one problem"
    },
    "lesson": {
      "lead": "A test run should report every failure, not stop at the first one. Wrap each assert in try/except AssertionError. Add the message to a list of bad cases. After the loop, print the count and the messages.",
      "steps": [
        "Make an empty list called bad.",
        "In the loop, put each assert in try/except AssertionError.",
        "In except, append the message to bad.",
        "After the loop, print the count and each message."
      ],
      "code": "def double(n):\n    return n * 2 + 1\n\ncases = [(2, 4), (3, 6), (4, 8)]\nbad = []\nfor value, expected in cases:\n    try:\n        assert double(value) == expected, f\"double({value}) should be {expected}\"\n    except AssertionError as e:\n        bad.append(str(e))\n\nprint(\"failures:\", len(bad))\nfor message in bad:\n    print(message)",
      "tip": "The loop keeps going after a failed assert, so every bad case is collected.",
      "output": "failures: 3\ndouble(2) should be 4\ndouble(3) should be 6\ndouble(4) should be 8"
    },
    "task": "Make {{fn:triple}} return its number times {{n:3}}. Set {{v:cases}} to pairs {{n:2}} with {{n:6}}, {{n:4}} with {{n:11}}, {{n:5}} with {{n:15}}, and {{n:6}} with {{n:20}}, and set {{v:bad}} to an empty list. Loop over {{v:cases}} with {{v:value}} and {{v:expected}}. In a try block assert {{fn:triple}} of {{v:value}} == {{v:expected}} with a message {{s:\"wrong at \"}} followed by the value. In except AssertionError as {{v:e}}, use {{fn:bad.append}} to add the message text. After the loop print {{s:\"failures:\"}} and {{fn:len}} of {{v:bad}}, then print each message in {{v:bad}}. Output: {{out:failures: 2\\nwrong at 4\\nwrong at 6}}",
    "expected": "failures: 2\nwrong at 4\nwrong at 6",
    "hint": "Create bad = []. In except AssertionError as e, use bad.append(str(e)); print len(bad) after the loop.",
    "require": {
      "re": /(?=[\s\S]*bad\s*=)(?=[\s\S]*try:)(?=[\s\S]*except\s+AssertionError)(?=[\s\S]*bad\.append)(?=[\s\S]*"failures:")(?=[\s\S]*len)/,
      "message": "Collect every failed case in bad, then print the count and each message."
    }
  },
  {
    "id": 15,
    "kind": "lesson",
    "title": "test a dict or a list result",
    "ref": {
      "title": "test a whole value",
      "text": "When a function returns a dict or a list, compare the whole value with == in an assert. Python compares every key and item.",
      "code": "def record(voucher, price):\n    return {\"name\": voucher, \"price\": price}\n\nassert record(\"quince\", 1.2) == {\"name\": \"quince\", \"price\": 1.2}\nprint(\"dict passed\")",
      "line": "When a function returns a dict or a list, compare the whole value with == in an assert"
    },
    "lesson": {
      "lead": "Some functions return a dict or a list, not one number. Compare the whole value with == in an assert. If one key or one item is wrong, the assert fails.",
      "steps": [
        "Call the function and get the dict or list.",
        "Write the value you expect on the right of ==.",
        "Put both inside assert."
      ],
      "code": "def record(docket, price):\n    return {\"name\": docket, \"price\": price}\n\ndef names(stub):\n    return [item[\"name\"] for item in stub]\n\nassert record(\"quince\", 1.2) == {\"name\": \"quince\", \"price\": 1.2}\nprint(\"dict: pass\")\nstub = [{\"name\": \"quince\"}, {\"name\": \"bread\"}]\nassert names(stub) == [\"quince\", \"bread\"]\nprint(\"list: pass\")",
      "tip": "Compare the whole value. A check on one key can miss a missing or wrong key.",
      "output": "dict: pass\nlist: pass"
    },
    "task": "Make {{fn:record}} return a dict with the town and rain it receives under the keys {{s:\"town\"}} and {{s:\"rain\"}}. Make {{fn:towns}} return a list with the {{s:\"town\"}} value from each dict in its list. Assert {{fn:record}} of {{s:\"Ely\"}} and {{n:5}} equals a dict with {{s:\"town\"}} set to {{s:\"Ely\"}} and {{s:\"rain\"}} set to {{n:5}}, then print {{s:\"dict: pass\"}}. Assert {{fn:towns}} of a list of dicts with towns {{s:\"Bristol\"}} and {{s:\"Ely\"}} equals a list with {{s:\"Bristol\"}} then {{s:\"Ely\"}}, then print {{s:\"list: pass\"}}. Output: {{out:dict: pass\\nlist: pass}}",
    "expected": "dict: pass\nlist: pass",
    "hint": "Return a dict from record and a list of town values from towns, then assert the full expected values.",
    "require": {
      "re": /(?=[\s\S]*def\s+record)(?=[\s\S]*def\s+towns)(?=[\s\S]*assert\s+record)(?=[\s\S]*assert\s+towns)(?=[\s\S]*"dict: pass")(?=[\s\S]*"list: pass")/,
      "message": "Compare the whole dict and the whole list with == inside asserts."
    }
  },
  {
    "id": 16,
    "kind": "lesson",
    "title": "test with floats",
    "ref": {
      "title": "floats and a small gap",
      "text": "Floats are not exact in a computer. 0.1 + 0.2 is not exactly 0.3. To test a float, round it first, or check that the gap between the two values is very small.",
      "code": "x = 0.1 + 0.2\nprint(x, x == 0.3)\nprint(round(x, 2) == 0.3)\nprint(abs(x - 0.3) < 1e-9)",
      "line": "Floats are not exact in a computer"
    },
    "lesson": {
      "lead": "Floats are not exact in a computer. 0.1 + 0.2 is not exactly 0.3. To test a float, round it first, or check that the gap between the two values is very small.",
      "steps": [
        "Print the float to see the tiny extra digits.",
        "Compare rounded values: round(result, 2) == expected.",
        "Or compare with a small gap: abs(result - expected) < 1e-9."
      ],
      "code": "x = 0.1 + 0.2\nprint(\"x:\", x)\nprint(\"exact equal:\", x == 0.3)\nprint(\"rounded:\", round(x, 2) == 0.3)\nprint(\"small gap:\", abs(x - 0.3) < 1e-9)\ntry:\n    assert x == 0.3, \"0.1 + 0.2 is not exactly 0.3\"\nexcept AssertionError as e:\n    print(\"caught:\", e)\nassert round(x, 2) == 0.3, \"rounded should be 0.3\"\nprint(\"rounded assert: pass\")\nassert abs(x - 0.3) < 1e-9, \"gap should be tiny\"\nprint(\"gap assert: pass\")",
      "tip": "Use == for whole numbers and text. For floats, use round or a small gap.",
      "output": "x: 0.30000000000000004\nexact equal: False\nrounded: True\nsmall gap: True\ncaught: 0.1 + 0.2 is not exactly 0.3\nrounded assert: pass\ngap assert: pass"
    },
    "task": "Set {{v:sample}} to {{n:0.2}} + {{n:0.4}}. Print {{s:\"x:\"}} and {{v:sample}}, then {{s:\"exact equal:\"}} and whether {{v:sample}} == {{n:0.6}}. Catch a failing {{fn:assert}} that {{v:sample}} == {{n:0.6}} with the message {{s:\"float equality is not exact\"}} and print {{s:\"caught:\"}} and the caught message. Then assert that {{v:sample}} rounded to {{n:1}} place equals {{n:0.6}} and print {{s:\"rounded: pass\"}}. Finally assert that the gap from {{n:0.6}} is smaller than {{n:0.000000001}} using {{fn:abs}} and print {{s:\"gap: pass\"}}. Output: {{out:x: 0.6000000000000001\\nexact equal: false\\ncaught: float equality is not exact\\nrounded: pass\\ngap: pass}}",
    "expected": "x: 0.6000000000000001\nexact equal: false\ncaught: float equality is not exact\nrounded: pass\ngap: pass",
    "hint": "Use round(sample, 1) == 0.6 and abs(sample - 0.6) < 0.000000001 for the passing asserts.",
    "require": {
      "re": /(?=[\s\S]*0\.2\s*\+\s*0\.4)(?=[\s\S]*try:)(?=[\s\S]*except\s+AssertionError)(?=[\s\S]*round\s*\()(?=[\s\S]*abs\s*\()(?=[\s\S]*(?:0\.000000001|1e-9))/,
      "message": "Show the float equality failure caught, then compare with round and a small gap."
    }
  },
  {
    "id": 17,
    "kind": "lesson",
    "title": "test that a function raises",
    "ref": {
      "title": "test an error",
      "text": "Some inputs should raise an error. Test that by calling the function inside try.",
      "code": "def positive(n):\n    if n <= 0:\n        raise ValueError(\"n must be positive\")\n    return n\n\ntry:\n    positive(0)\n    assert False, \"expected ValueError\"\nexcept ValueError as e:\n    print(\"raised:\", e)",
      "line": "Some inputs should raise an error"
    },
    "lesson": {
      "lead": "A function can be right when it raises an error. Wrap the call in try and catch the error you expect. If the call raises it, the test passes. If no error comes, assert False fails.",
      "steps": [
        "Put the call that should fail inside try.",
        "After the call, write assert False, \"expected an error\".",
        "Catch the expected error with except ValueError as e and print a pass line."
      ],
      "code": "def positive(n):\n    if n <= 0:\n        raise ValueError(\"n must be positive\")\n    return n\n\ntry:\n    positive(0)\n    assert False, \"expected ValueError\"\nexcept ValueError as e:\n    print(\"raised as expected:\", e)\nprint(\"error test: pass\")",
      "tip": "Catch the exact error you expect, not every error. A different error is still a bug.",
      "output": "raised as expected: n must be positive\nerror test: pass"
    },
    "task": "Make {{fn:positive}} return its number when it is above zero, and otherwise raise {{fn:ValueError}} with the text {{s:\"n must be positive\"}}. Call {{fn:positive}} with {{n:-5}} inside a try block, then use {{fn:assert}} False with the text {{s:\"expected ValueError\"}}. Catch {{fn:ValueError}} as {{v:quiz}} and print {{s:\"raised as expected:\"}} and {{v:quiz}}. Print {{s:\"error test: pass\"}}. Output: {{out:raised as expected: n must be positive\\nerror test: pass}}",
    "expected": "raised as expected: n must be positive\nerror test: pass",
    "hint": "Inside try, call positive(-5), then assert False. The except ValueError catches the error and prints the message.",
    "require": {
      "re": /(?=[\s\S]*def\s+positive)(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*try:)(?=[\s\S]*except\s+ValueError)(?=[\s\S]*assert\s+False)(?=[\s\S]*error test: pass)/,
      "message": "Test that positive(-5) raises ValueError with try and except and assert False after the call."
    }
  },
  {
    "id": 18,
    "kind": "challenge",
    "title": "clinic stock and dose checks",
    "intro": "No new words. Check your own stock dict, float gap and dose error.",
    "task": "Make {{fn:stock}} return a dict with {{s:\"item\"}} set to {{v:name}} and {{s:\"units\"}} set to {{v:units}}. Pick your own item name and unit count; assert {{fn:stock}} of your name and units equals the same dict, then print {{s:\"dict: pass\"}} and your item name. Set {{v:gap}} to {{n:0.1}} + {{n:0.2}}. Assert {{fn:abs}} of {{v:gap}} minus {{n:0.3}} is smaller than {{n:0.000000001}}, then print {{s:\"float: pass\"}}. Make {{fn:dose}} return its number when it is above {{n:0}}, and otherwise raise {{fn:ValueError}} with the text {{s:\"dose must be above zero\"}}. Call {{fn:dose}} with a negative number you pick inside a try block, use {{fn:assert}} False with the text {{s:\"expected ValueError\"}}, catch {{fn:ValueError}} as {{v:err}}, print {{s:\"raises: pass\"}} and then {{s:\"message:\"}} with {{v:err}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*def\s+stock)(?=[\s\S]*assert\s+stock)(?=[\s\S]*abs\s*\()(?=[\s\S]*(?:0\.000000001|1e-9))(?=[\s\S]*def\s+dose)(?=[\s\S]*raise\s+ValueError)(?=[\s\S]*except\s+ValueError)/,
      "message": "Test the stock dict, the float gap with abs, and the ValueError from dose."
    },
    "open": true
  },
  {
    "id": 19,
    "kind": "lesson",
    "title": "test a Pandas result: rows and mean",
    "ref": {
      "title": "test a table: rows and mean",
      "text": "For a Pandas DataFrame, test the shape first: len(df) gives the row count. mean().",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"tea\", \"cake\"], \"price\": [2.0, 5.5]})\nassert len(df) == 2\nassert round(df[\"price\"].mean(), 2) == 3.75\nprint(\"table passed\")",
      "line": "For a Pandas DataFrame, test the shape first: len(df) gives the row count"
    },
    "lesson": {
      "lead": "A table result can be tested too. Check the number of rows with len(df). Then check a column summary such as the mean. Round a float mean before you compare it.",
      "steps": [
        "Build or call the function that gives the DataFrame.",
        "Assert len(df) equals the number of rows you expect.",
        "Assert round(df[\"price\"].mean(), 2) equals the expected mean."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"tea\", \"cake\", \"juice\"], \"price\": [2.0, 5.5, 3.0]})\nassert len(df) == 3\nprint(\"rows: pass\")\nassert round(df[\"price\"].mean(), 2) == 3.5\nprint(\"mean: pass\")",
      "tip": "Use len(df) for rows, and round the mean to avoid float surprises.",
      "output": "rows: pass\nmean: pass"
    },
    "task": "Import {{v:pandas}} as {{v:pd}} and make {{v:exam}} from columns {{s:\"item\"}} with values {{s:\"tea\"}}, {{s:\"cake\"}}, {{s:\"juice\"}}, {{s:\"water\"}} and {{s:\"price\"}} with values {{n:2.0}}, {{n:5.5}}, {{n:3.0}}, {{n:1.5}}. Assert {{fn:len}} of {{v:exam}} == {{n:4}} and print {{s:\"rows: pass\"}}. Assert the price mean of {{v:exam}} rounded to {{n:2}} places == {{n:3.0}} and print {{s:\"mean: pass\"}}. Output: {{out:rows: pass\\nmean: pass}}",
    "expected": "rows: pass\nmean: pass",
    "hint": "Create the DataFrame, assert len(exam) == 4, then assert the rounded mean is 3.0.",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas\s+as\s+pd)(?=[\s\S]*DataFrame)(?=[\s\S]*assert\s+len\s*\(\s*exam)(?=[\s\S]*mean)(?=[\s\S]*"rows: pass")(?=[\s\S]*"mean: pass")/,
      "message": "Test the row count with len(exam) and the mean with round(exam[\"price\"].mean(), 2)."
    }
  },
  {
    "id": 20,
    "kind": "lesson",
    "title": "test one value in a table",
    "ref": {
      "title": "test one value",
      "text": "loc to get one value from a DataFrame by row label and column name. Then compare it with ==.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"tea\", \"cake\"], \"price\": [2.0, 5.5]})\nassert df.loc[0, \"name\"] == \"tea\"\nassert df.loc[1, \"price\"] == 5.5\nprint(\"values passed\")",
      "line": "Loc to get one value from a DataFrame by row label and column name"
    },
    "lesson": {
      "lead": "A table can have the right size and mean but one wrong value. Test one known cell with .loc[row, column]. It returns a single value you can compare with ==.",
      "steps": [
        "Pick a row label and a column name.",
        "Read the cell with df.loc[row, \"column\"].",
        "Assert the value equals what you expect."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"tea\", \"cake\", \"juice\"], \"price\": [2.0, 5.5, 3.0]})\nassert df.loc[0, \"name\"] == \"tea\"\nprint(\"first name: pass\")\nassert df.loc[1, \"price\"] == 5.5\nprint(\"second price: pass\")",
      "tip": "One check on a known row and column can catch a wrong value in the middle of a table.",
      "output": "first name: pass\nsecond price: pass"
    },
    "task": "Import {{v:pandas}} as {{v:pd}} and make {{v:audit}} from columns {{s:\"item\"}} with values {{s:\"tea\"}}, {{s:\"cake\"}}, {{s:\"juice\"}}, {{s:\"water\"}} and {{s:\"price\"}} with values {{n:2.0}}, {{n:5.5}}, {{n:3.0}}, {{n:1.5}}. Assert the {{s:\"item\"}} at row {{n:0}} is {{s:\"tea\"}} and print {{s:\"first item: pass\"}}. Assert the {{s:\"price\"}} at row {{n:3}} is {{n:1.5}} and print {{s:\"last price: pass\"}}. Output: {{out:first item: pass\\nlast price: pass}}",
    "expected": "first item: pass\nlast price: pass",
    "hint": "audit.loc[0, \"item\"] is \"tea\". df.loc[3, \"price\"] is 1.5.",
    "require": {
      "re": /(?=[\s\S]*import\s+pandas)(?=[\s\S]*DataFrame)(?=[\s\S]*assert\s+audit\.loc)(?=[\s\S]*"first item: pass")(?=[\s\S]*"last price: pass")/,
      "message": "Use audit.loc[row, \"column\"] in asserts for one item and one price."
    }
  },
  {
    "id": 21,
    "kind": "lesson",
    "title": "test the sorting of a table",
    "ref": {
      "title": "test sorted rows",
      "text": "sort_values(\"price\") and check the order. A simple test compares list(df[\"name\"]) with the names in expected order, or checks that each price is at least the one before it.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"tea\", \"cake\", \"juice\"], \"price\": [2.0, 5.5, 3.0]})\nout = df.sort_values(\"price\")\nassert list(out[\"name\"]) == [\"tea\", \"juice\", \"cake\"]\nprint(\"sort passed\")",
      "line": "Sort_values(\"price\") and check the order"
    },
    "lesson": {
      "lead": "To test a sort, check the order of the rows. Sort the table with sort_values, then compare the names, or check that prices go up row by row.",
      "steps": [
        "Sort the table with df.sort_values(\"price\").",
        "Compare the sorted column with the expected list.",
        "Or assert each row value is <= the next row value."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"tea\", \"cake\", \"juice\"], \"price\": [2.0, 5.5, 3.0]})\nout = df.sort_values(\"price\")\nassert list(out[\"name\"]) == [\"tea\", \"juice\", \"cake\"]\nprint(\"name order: pass\")\nprices = list(out[\"price\"])\nassert prices == sorted(prices)\nprint(\"price order: pass\")",
      "tip": "Check the whole sorted order, not only the first row.",
      "output": "name order: pass\nprice order: pass"
    },
    "task": "Import {{v:pandas}} as {{v:pd}} and make {{v:review}} from columns {{s:\"item\"}} with values {{s:\"tea\"}}, {{s:\"cake\"}}, {{s:\"juice\"}}, {{s:\"water\"}} and {{s:\"price\"}} with values {{n:2.0}}, {{n:5.5}}, {{n:3.0}}, {{n:1.5}}. Set {{v:scan}} to {{v:review}} sorted by {{s:\"price\"}} in descending order. Assert that the list of {{s:\"item\"}} values in {{v:scan}} is {{s:\"cake\"}}, {{s:\"juice\"}}, {{s:\"tea\"}}, {{s:\"water\"}} in that order, then print {{s:\"descending order: pass\"}}. Assert that the list of {{s:\"price\"}} values in {{v:scan}} is {{n:5.5}}, {{n:3.0}}, {{n:2.0}}, {{n:1.5}} in that order, then print {{s:\"price order: pass\"}}. Output: {{out:descending order: pass\\nprice order: pass}}",
    "expected": "descending order: pass\nprice order: pass",
    "hint": "Use ascending=False, then compare list(scan[\"item\"]) and list(scan[\"price\"]) with asserts.",
    "require": {
      "re": /(?=[\s\S]*sort_values)(?=[\s\S]*assert\s+list\s*\(\s*scan)(?=[\s\S]*"descending order: pass")(?=[\s\S]*"price order: pass")/,
      "message": "Sort the table and assert the full order of items and prices."
    }
  },
  {
    "id": 22,
    "kind": "lesson",
    "title": "test a filter that returns nothing",
    "ref": {
      "title": "test an empty filter",
      "text": "Sometimes the correct filter result is an empty table. For example, no price is over 100.",
      "code": "import pandas as pd\ndf = pd.DataFrame({\"name\": [\"tea\", \"cake\"], \"price\": [2.0, 5.5]})\nempty = df[df[\"price\"] > 100]\nassert len(empty) == 0\nprint(\"empty filter passed\")",
      "line": "Sometimes the correct filter result is an empty table"
    },
    "lesson": {
      "lead": "A filter can return zero rows. That is a valid result. Test it with assert len(result) == 0. An empty table still has columns, so its columns are not gone.",
      "steps": [
        "Apply the filter, for example df[df[\"price\"] > 100].",
        "Check the row count with len(result) == 0.",
        "Check that the columns are still there."
      ],
      "code": "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"tea\", \"cake\"], \"price\": [2.0, 5.5]})\nempty = df[df[\"price\"] > 100]\nassert len(empty) == 0\nprint(\"empty rows: pass\")\nassert list(empty.columns) == [\"name\", \"price\"]\nprint(\"columns kept: pass\")",
      "tip": "An empty filter result is not a crash. It is a table with zero rows.",
      "output": "empty rows: pass\ncolumns kept: pass"
    },
    "task": "Import {{v:pandas}} as {{v:pd}} and make {{v:sweep}} from columns {{s:\"item\"}} with values {{s:\"tea\"}}, {{s:\"cake\"}} and {{s:\"price\"}} with values {{n:2.0}}, {{n:5.5}}. Set {{v:empty}} to the rows of {{v:sweep}} with price above {{n:50}}. Assert {{fn:len}} of {{v:empty}} == {{n:0}} and print {{s:\"empty rows: pass\"}}. Assert that {{fn:list}} of the columns of {{v:empty}} equals a list with {{s:\"item\"}} then {{s:\"price\"}}, and print {{s:\"columns kept: pass\"}}. Output: {{out:empty rows: pass\\ncolumns kept: pass}}",
    "expected": "empty rows: pass\ncolumns kept: pass",
    "hint": "Filter price > 50, then assert len(empty) == 0 and list(empty.columns) == [\"item\", \"price\"].",
    "require": {
      "re": /(?=[\s\S]*empty)(?=[\s\S]*assert\s+len\s*\(\s*empty)(?=[\s\S]*assert\s+list)(?=[\s\S]*"empty rows: pass")(?=[\s\S]*"columns kept: pass")/,
      "message": "Assert that the filtered table has zero rows and keeps its columns."
    }
  },
  {
    "id": 23,
    "kind": "lesson",
    "title": "test text cleaning: case and spaces",
    "ref": {
      "title": "test text cleaning",
      "text": "For a text-cleaning function, test mixed case and extra spaces first. A good test uses input with capitals and several spaces, and expects lower-case words with single spaces.",
      "code": "def clean(text):\n    return \" \".join(text.lower().split())\n\nassert clean(\"  Hot   Artichoke  \") == \"hot artichoke\"\nprint(\"clean passed\")",
      "line": "For a text-cleaning function, test mixed case and extra spaces first"
    },
    "lesson": {
      "lead": "Text cleaning functions need tests with messy input. Start with mixed case and extra spaces. Feed the function text with capitals and extra spaces, and check the clean answer.",
      "steps": [
        "Write messy input with capitals and extra spaces.",
        "Write the clean answer you expect in lower case.",
        "Assert the function result equals that answer."
      ],
      "code": "def clean(text):\n    return \" \".join(text.lower().split())\n\nassert clean(\"  Hot   Artichoke  \") == \"hot artichoke\"\nprint(\"mixed case and spaces: pass\")\nassert clean(\"Carrot\") == \"carrot\"\nprint(\"capitals only: pass\")",
      "tip": "Test the exact kind of messy input a user may paste.",
      "output": "mixed case and spaces: pass\ncapitals only: pass"
    },
    "task": "Make {{fn:clean}} return text lowercased with its words joined by single spaces. Assert {{fn:clean}} of {{s:\"  Cold   SOUP  \"}} == {{s:\"cold soup\"}} and print {{s:\"spaces and case: pass\"}}. Assert {{fn:clean}} of {{s:\"BREAD\"}} == {{s:\"bread\"}} and print {{s:\"capitals: pass\"}}. Output: {{out:spaces and case: pass\\ncapitals: pass}}",
    "expected": "spaces and case: pass\ncapitals: pass",
    "hint": "Use \" \".join(text.lower().split()), then assert the two cases.",
    "require": {
      "re": /(?=[\s\S]*def\s+clean)(?=[\s\S]*lower\s*\(\s*\))(?=[\s\S]*split\s*\(\s*\))(?=[\s\S]*assert\s+clean)(?=[\s\S]*"spaces and case: pass")(?=[\s\S]*"capitals: pass")/,
      "message": "Write clean and assert the mixed-case and extra-space output."
    }
  },
  {
    "id": 24,
    "kind": "challenge",
    "title": "crate frame and clean tests",
    "intro": "No new words. Test your own crate table, sort, filter and text cleaner.",
    "task": "Import {{v:pandas}} as {{v:pd}} and make {{v:df}} with columns {{s:\"crate\"}} and {{s:\"mass\"}}. Pick your own three crate names and three mass numbers. Assert {{fn:len}} of {{v:df}} == {{n:3}} and the mean of {{s:\"mass\"}} rounded to {{n:2}} places == the mean you expect, then print {{s:\"table: pass\"}}. Set {{v:ordered}} to {{v:df}} sorted by {{s:\"mass\"}} in ascending order. Assert the crate names in {{v:ordered}} are a list equal to your crate names in that order, then print {{s:\"sort: pass\"}}. Set {{v:empty}} to the rows of {{v:df}} with mass above a high cut you pick that is above every mass, assert {{fn:len}} of {{v:empty}} == {{n:0}} and print {{s:\"filter: pass\"}}. Make {{fn:tidy}} remove each mark in {{s:\".,!?\"}}, lowercase the text and join its words with single spaces. Pick your own messy text, assert {{fn:tidy}} of it equals what you expect, and print {{s:\"text: pass\"}} with the cleaned text.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*assert\s+len\s*\(\s*df)(?=[\s\S]*mean)(?=[\s\S]*sort_values)(?=[\s\S]*assert\s+len\s*\(\s*empty)(?=[\s\S]*def\s+tidy)(?=[\s\S]*"table: pass")(?=[\s\S]*"sort: pass")(?=[\s\S]*"filter: pass")(?=[\s\S]*"text: pass")/,
      "message": "Use asserts for your crate table, sorted order, empty filter and tidy helper."
    },
    "open": true
  },
  {
    "id": 25,
    "kind": "lesson",
    "title": "test text cleaning: punctuation",
    "ref": {
      "title": "test punctuation",
      "text": "Extend the tests to punctuation. Decide what the function should do with marks like .",
      "code": "def clean(text):\n    for mark in \".,!?\":\n        text = text.replace(mark, \"\")\n    return \" \".join(text.lower().split())\n\nassert clean(\"Hot, Cassava!\") == \"hot cassava\"\nprint(\"punctuation passed\")",
      "line": "Extend the tests to punctuation"
    },
    "lesson": {
      "lead": "Punctuation is another messy input. A cleaning function may remove marks like comma, full stop, question mark and exclamation mark. Test that rule with input that has marks.",
      "steps": [
        "Choose the rule: remove . , ! and ? here.",
        "Write input with punctuation and mixed case.",
        "Assert the cleaned result has no marks."
      ],
      "code": "def clean(text):\n    for mark in \".,!?\":\n        text = text.replace(mark, \"\")\n    return \" \".join(text.lower().split())\n\nassert clean(\"Hot, Cassava!\") == \"hot cassava\"\nprint(\"comma and mark: pass\")\nassert clean(\"  Parsnip?  Pumpkin.  \") == \"parsnip pumpkin\"\nprint(\"marks and spaces: pass\")\nassert clean(\"!!!\") == \"\"\nprint(\"marks only: pass\")",
      "tip": "Test marks at the end, between words, and a string of only marks.",
      "output": "comma and mark: pass\nmarks and spaces: pass\nmarks only: pass"
    },
    "task": "Make {{fn:clean}} remove each mark in {{s:\".,!?\"}} from text, then return the lowercased words joined by single spaces. Assert {{fn:clean}} of {{s:\"Cold, SOUP!\"}} == {{s:\"cold soup\"}} and print {{s:\"comma and mark: pass\"}}. Assert {{fn:clean}} of {{s:\"  Bread?  Cheese.  \"}} == {{s:\"bread cheese\"}} and print {{s:\"marks and spaces: pass\"}}. Assert {{fn:clean}} of {{s:\"!!!\"}} == {{s:\"\"}} and print {{s:\"marks only: pass\"}}. Output: {{out:comma and mark: pass\\nmarks and spaces: pass\\nmarks only: pass}}",
    "expected": "comma and mark: pass\nmarks and spaces: pass\nmarks only: pass",
    "hint": "Loop over \".,!?\" and replace each mark, then use lower and split.",
    "require": {
      "re": /(?=[\s\S]*def\s+clean)(?=[\s\S]*replace\s*\()(?=[\s\S]*assert\s+clean)(?=[\s\S]*"comma and mark: pass")(?=[\s\S]*"marks and spaces: pass")(?=[\s\S]*"marks only: pass")/,
      "message": "Remove the punctuation marks, then assert all three cases."
    }
  },
  {
    "id": 26,
    "kind": "lesson",
    "title": "test a function that writes a file",
    "ref": {
      "title": "test a file write",
      "text": "To test a function that writes a file, call it, then open the file and compare its text with what you expect. Use a test file name so you do not touch real data.",
      "code": "def save_note(path, text):\n    with open(path, \"w\", encoding=\"utf-8\") as my_exam:\n        my_exam.write(text)\n\nsave_note(\"note_test.txt\", \"hello\")\nwith open(\"note_test.txt\", \"r\", encoding=\"utf-8\") as my_exam:\n    got = my_exam.read()\nassert got == \"hello\"\nprint(\"file write passed\")",
      "line": "To test a function that writes a file, call it, then open the file and compare its text with…"
    },
    "lesson": {
      "lead": "A function that writes a file can be tested. Call the function with a test file name. Then open the file and read its text. Assert the text equals what you expect.",
      "steps": [
        "Write a function that opens a path for writing and writes text.",
        "Call it with a test file name.",
        "Open the same file, read it, and assert the text."
      ],
      "code": "def save_note(path, text):\n    with open(path, \"w\", encoding=\"utf-8\") as my_probe:\n        my_probe.write(text)\n\nsave_note(\"testing_note_26.txt\", \"hello tests\")\nwith open(\"testing_note_26.txt\", \"r\", encoding=\"utf-8\") as my_probe:\n    got = my_probe.read()\n\nassert got == \"hello tests\"\nprint(\"written text: pass\")",
      "tip": "Use a test file name for tests, and read it back to prove the write worked.",
      "output": "written text: pass"
    },
    "task": "Make {{fn:save_note}} open its path in write mode with {{s:\"utf-8\"}} encoding and write its text. Call {{fn:save_note}} with {{s:\"testing_task_26.txt\"}} and {{s:\"bread and soup\"}}. Open that file in read mode, read it into {{v:got}}, assert {{v:got}} == {{s:\"bread and soup\"}}, and print {{s:\"written text: pass\"}}. Output: {{out:written text: pass}}",
    "expected": "written text: pass",
    "hint": "Use with open(path, \"w\", encoding=\"utf-8\") as f to write, then open the same file for reading.",
    "require": {
      "re": /(?=[\s\S]*def\s+save_note)(?=[\s\S]*open\s*\([^)]*["']w["'])(?=[\s\S]*\.write\s*\()(?=[\s\S]*open\s*\([^)]*["']r["'])(?=[\s\S]*assert\s+got)(?=[\s\S]*written text: pass)/,
      "message": "Write the note, open it again, assert the text and print the pass line."
    }
  },
  {
    "id": 27,
    "kind": "lesson",
    "title": "read the file back and check it",
    "ref": {
      "title": "test the saved result",
      "text": "Writing a file is only half of the job. Read it back and compare the whole content.",
      "code": "def save_lines(path, lines):\n    with open(path, \"w\", encoding=\"utf-8\") as my_drill:\n        for line in lines:\n            my_drill.write(line + \"\\n\")\n\nsave_lines(\"lines_test.txt\", [\"one\", \"two\"])\nwith open(\"lines_test.txt\", \"r\", encoding=\"utf-8\") as my_drill:\n    got = my_drill.read().splitlines()\nassert got == [\"one\", \"two\"]\nprint(\"lines passed\")",
      "line": "Writing a file is only half of the job"
    },
    "lesson": {
      "lead": "A file function can write several lines. To test it, read the file back and compare the list of lines. Use splitlines() to drop the newline marks.",
      "steps": [
        "Write each line with a newline mark at the end.",
        "Read the file and use .splitlines() to get a list.",
        "Assert the list equals the lines you wrote."
      ],
      "code": "def save_lines(path, lines):\n    with open(path, \"w\", encoding=\"utf-8\") as my_scan:\n        for line in lines:\n            my_scan.write(line + \"\\n\")\n\nsave_lines(\"testing_lines_27.txt\", [\"celery\", \"shallot\", \"bake\"])\nwith open(\"testing_lines_27.txt\", \"r\", encoding=\"utf-8\") as my_scan:\n    got = my_scan.read().splitlines()\n\nassert got == [\"celery\", \"shallot\", \"bake\"]\nprint(\"lines: pass\")\nassert len(got) == 3\nprint(\"line count: pass\")",
      "tip": "splitlines() removes the newline characters, so the result is a clean list of lines.",
      "output": "lines: pass\nline count: pass"
    },
    "task": "Make {{fn:save_lines}} open its path in write mode and write each line with a newline mark. Call {{fn:save_lines}} with {{s:\"testing_task_27.txt\"}} and the list {{s:\"crimson\"}}, {{s:\"green\"}}, {{s:\"indigo\"}}. Open the file, read it, and set {{v:got}} to its lines with {{fn:splitlines}}. Assert {{v:got}} equals a list with {{s:\"crimson\"}}, {{s:\"green\"}}, {{s:\"indigo\"}} in that order, then print {{s:\"lines: pass\"}}. Assert {{fn:len}} of {{v:got}} == {{n:3}} and print {{s:\"line count: pass\"}}. Output: {{out:lines: pass\\nline count: pass}}",
    "expected": "lines: pass\nline count: pass",
    "hint": "Write line + \"\\n\" in a loop. Read back with splitlines(), then assert the full list and len(got).",
    "require": {
      "re": /(?=[\s\S]*def\s+save_lines)(?=[\s\S]*["']w["'])(?=[\s\S]*splitlines)(?=[\s\S]*assert\s+got)(?=[\s\S]*lines: pass)(?=[\s\S]*line count: pass)/,
      "message": "Write the lines, read them with splitlines and assert the list and its length."
    }
  },
  {
    "id": 28,
    "kind": "lesson",
    "title": "a slow function",
    "ref": {
      "title": "test the value, not the time",
      "text": "A slow function returns the same answer, only later. Test the value it returns, not the seconds it takes.",
      "code": "def slow_total(my_inspection):\n    total = sum(my_inspection)\n    return total\n\nassert slow_total([1, 2, 3]) == 6\nprint(\"value passed\")",
      "line": "A slow function returns the same answer, only later"
    },
    "lesson": {
      "lead": "Some functions take time to finish. A test should check the value that comes back. Do not assert that a function runs in a certain number of seconds: a loaded computer can fail that test without a bug.",
      "steps": [
        "Call the slow function with a small input.",
        "Compare the value it returns with the answer you expect.",
        "Do not test elapsed time; test the result."
      ],
      "code": "def slow_total(my_walkthrough):\n    total = 0\n    for n in my_walkthrough:\n        total = total + n\n    return total\n\nassert slow_total([1, 2, 3]) == 6\nprint(\"value: pass\")\nassert slow_total([]) == 0\nprint(\"empty value: pass\")\nprint(\"time is not tested\")",
      "tip": "A slow function can still be tested quickly with a small input. The result is what matters.",
      "output": "value: pass\nempty value: pass\ntime is not tested"
    },
    "task": "Make {{fn:slow_total}} add each number in a loop and return the total. Assert {{fn:slow_total}} of [{{n:2}}, {{n:3}}, {{n:4}}] == {{n:9}} and print {{s:\"value: pass\"}}. Assert {{fn:slow_total}} of [] == {{n:0}} and print {{s:\"empty value: pass\"}}. Print {{s:\"time is not tested\"}}. Output: {{out:value: pass\\nempty value: pass\\ntime is not tested}}",
    "expected": "value: pass\nempty value: pass\ntime is not tested",
    "hint": "Loop to add the numbers and return total. Assert the results, then print that time is not tested.",
    "require": {
      "re": /(?=[\s\S]*def\s+slow_total)(?=[\s\S]*assert\s+slow_total)(?=[\s\S]*"value: pass")(?=[\s\S]*"empty value: pass")(?=[\s\S]*time is not tested)/,
      "message": "Test the returned value of slow_total, not the time."
    }
  },
  {
    "id": 29,
    "kind": "lesson",
    "title": "keep a test next to the lesson: flat price model",
    "ref": {
      "title": "test the flat price model",
      "text": "In Projects III you built the flat price table with 14 flats and columns size, age and price. Keep a test for it near the code: check the rows, the columns and the mean price.",
      "code": "import pandas as pd\nflats = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0]\n})\nassert len(flats) == 14\nassert list(flats.columns) == [\"size\", \"age\", \"price\"]\nassert round(flats[\"price\"].mean(), 2) == 136.79\nprint(\"flat price table: pass\")",
      "line": "In Projects III you built the flat price table with 14 flats and columns size, age and price"
    },
    "lesson": {
      "lead": "The flat price model from Projects III starts with a table of 14 flats. Keep a test for that table next to the code. Check the row count, the column names and the mean price.",
      "steps": [
        "Build the flat price table with columns size, age and price.",
        "Assert the row count and the column names.",
        "Assert the rounded mean price."
      ],
      "code": "import pandas as pd\n\nflats = pd.DataFrame({\n    \"size\": [45.0, 52.0, 60.0, 68.0, 75.0, 48.0, 55.0, 63.0, 70.0, 78.0, 50.0, 58.0, 66.0, 72.0],\n    \"age\": [12.0, 8.0, 5.0, 9.0, 3.0, 15.0, 6.0, 4.0, 10.0, 2.0, 11.0, 7.0, 13.0, 1.0],\n    \"price\": [93.0, 114.0, 139.5, 147.0, 176.0, 96.0, 124.5, 148.0, 150.0, 181.5, 106.5, 129.0, 138.0, 172.0]\n})\nassert len(flats) == 14\nprint(\"rows: pass\")\nassert list(flats.columns) == [\"size\", \"age\", \"price\"]\nprint(\"columns: pass\")\nassert round(flats[\"price\"].mean(), 2) == 136.79\nprint(\"mean price: pass\")",
      "tip": "The flat price test checks that the data still looks the same as in Projects III. If someone changes the rows by mistake, this test tells you.",
      "output": "rows: pass\ncolumns: pass\nmean price: pass"
    },
    "task": "Import {{v:pandas}} as {{v:pd}}. Build a table called {{v:flats}} with {{fn:pd.DataFrame}} and the {{n:14}} flats from Projects III: {{s:\"size\"}} has {{n:45}}, {{n:52}}, {{n:60}}, {{n:68}}, {{n:75}}, {{n:48}}, {{n:55}}, {{n:63}}, {{n:70}}, {{n:78}}, {{n:50}}, {{n:58}}, {{n:66}}, {{n:72}}, {{s:\"age\"}} has {{n:12}}, {{n:8}}, {{n:5}}, {{n:9}}, {{n:3}}, {{n:15}}, {{n:6}}, {{n:4}}, {{n:10}}, {{n:2}}, {{n:11}}, {{n:7}}, {{n:13}}, {{n:1}}, and {{s:\"price\"}} has {{n:93}}, {{n:114}}, {{n:139.5}}, {{n:147}}, {{n:176}}, {{n:96}}, {{n:124.5}}, {{n:148}}, {{n:150}}, {{n:181.5}}, {{n:106.5}}, {{n:129}}, {{n:138}}, {{n:172}}. Assert {{fn:len}} of {{v:flats}} == {{n:14}} and print {{s:\"rows: pass\"}}. Assert the price at row {{n:0}} is {{n:93.0}} and print {{s:\"first price: pass\"}}. Assert the size mean rounded to {{n:2}} places == {{n:61.43}} and print {{s:\"mean size: pass\"}}. Output: {{out:rows: pass\\nfirst price: pass\\nmean size: pass}}",
    "expected": "rows: pass\nfirst price: pass\nmean size: pass",
    "hint": "Copy the three lists into the DataFrame, then test len, loc and the rounded mean.",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*assert\s+len\s*\(\s*flats)(?=[\s\S]*mean)(?=[\s\S]*assert\s+flats\.loc)(?=[\s\S]*"rows: pass")(?=[\s\S]*"first price: pass")(?=[\s\S]*"mean size: pass")/,
      "message": "Build the 14-flat table and assert its rows, first price and mean size."
    }
  },
  {
    "id": 30,
    "kind": "challenge",
    "title": "litre file checks",
    "intro": "No new words. Check your own tank table, notes file round trip and mean.",
    "task": "Import {{v:pandas}} as {{v:pd}} and make {{v:tanks}} with columns {{s:\"litres\"}} and {{s:\"cost\"}}, using three rows of numbers you choose. Assert {{fn:len}} of {{v:tanks}} == {{n:3}} and print {{s:\"rows: pass\"}}. Make {{fn:save_lines}} take a path and a list, open the path in write mode with {{fn:open}}, write each line with a newline mark, and close it. Call {{fn:save_lines}} with {{s:\"tank-notes.txt\"}} and a list of two note texts you choose. Open that file and read it into {{v:got}} with {{fn:splitlines}}, assert {{v:got}} == your list, print {{s:\"notes:\"}} with {{v:got}}, and print {{s:\"file: pass\"}}. Pick your own litre and cost numbers too; assert the mean of {{s:\"cost\"}} rounded to {{n:2}} places == the mean you expect and print {{s:\"mean: pass\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*assert\s+len\s*\(\s*tanks)(?=[\s\S]*def\s+save_lines)(?=[\s\S]*open\s*\()(?=[\s\S]*splitlines)(?=[\s\S]*assert\s+got)(?=[\s\S]*mean)/,
      "message": "Check the tank rows, write and read back the notes file, and check the mean cost."
    },
    "open": true
  },
  {
    "id": 31,
    "kind": "lesson",
    "title": "name tests so a failure tells you where to look",
    "ref": {
      "title": "name tests clearly",
      "text": "A test name should say what is being tested and what should happen, for example: total of empty list returns 0. When it fails, the name points straight to the broken behaviour.",
      "code": "def total(my_spotcheck):\n    return sum(my_spotcheck)\n\ndef test_total_of_empty_list_returns_0():\n    name = \"total of empty list returns 0\"\n    assert total([]) == 0, name\n\ntest_total_of_empty_list_returns_0()\nprint(\"ok: total of empty list returns 0\")",
      "line": "A test name should say what is being tested and what should happen, for example: total of…"
    },
    "lesson": {
      "lead": "A clear test name says the input and the expected result. For example: total of empty list returns 0. When that test fails, you know where to look before you open the code.",
      "steps": [
        "Put the input in the name.",
        "Put the expected result in the name.",
        "Avoid vague names like test1 or check."
      ],
      "code": "def total(my_checkup):\n    return sum(my_checkup)\n\ndef test_total_of_empty_list_returns_0():\n    name = \"total of empty list returns 0\"\n    assert total([]) == 0, name\n\ntest_total_of_empty_list_returns_0()\nprint(\"ok: total of empty list returns 0\")",
      "tip": "A name with the input and the expected result turns a failure into a clear sentence.",
      "output": "ok: total of empty list returns 0"
    },
    "task": "Make {{fn:total}} return the sum of its list. Make a function named {{fn:test_total_of_one_item_returns_it}} that asserts {{fn:total}} of [{{n:9}}] == {{n:9}} with the message {{s:\"total of one item returns it\"}}. Call that test function, then print {{s:\"ok: total of one item returns it\"}}. Output: {{out:ok: total of one item returns it}}",
    "expected": "ok: total of one item returns it",
    "hint": "Use a function name like test_total_of_one_item_returns_it and the same words in the string.",
    "require": {
      "re": /(?=[\s\S]*def\s+total)(?=[\s\S]*def\s+test_total_of_one_item_returns_it)(?=[\s\S]*assert)(?=[\s\S]*ok: total of one item returns it)/,
      "message": "Name the test function for the input and result, and print the clear name."
    }
  },
  {
    "id": 32,
    "kind": "lesson",
    "title": "run all tests at the end of a change",
    "ref": {
      "title": "run every test",
      "text": "After any change, run every test again, not only the test for the part you touched. A small change can break a different function.",
      "code": "def test_one():\n    assert 1 + 1 == 2\n\ndef test_two():\n    assert 2 + 2 == 4\n\nfor test in [test_one, test_two]:\n    test()\nprint(\"all tests passed\")",
      "line": "After any change, run every test again, not only the test for the part you touched"
    },
    "lesson": {
      "lead": "Run all tests at the end of every change. Do not run only the test near the code you changed. A change in one function can break another one. Put the test calls together in one run.",
      "steps": [
        "Put all test functions in a list or call them in one block.",
        "Run every test after each change.",
        "Do not skip a test because it passed before."
      ],
      "code": "def total(my_crosscheck):\n    return sum(my_crosscheck)\n\ndef test_empty():\n    assert total([]) == 0\n\ndef test_items():\n    assert total([2, 3]) == 5\n\ndef test_negative():\n    assert total([-1, 1]) == 0\n\nfor test in [test_empty, test_items, test_negative]:\n    test()\n\nprint(\"3 tests passed\")",
      "tip": "A full run after the change is your proof that nothing else broke.",
      "output": "3 tests passed"
    },
    "task": "Make {{fn:total}} return the sum of its list. Define {{fn:test_empty}} that asserts {{fn:total}} of [] == {{n:0}}, and {{fn:test_one}} that asserts {{fn:total}} of [{{n:5}}] == {{n:5}}. Loop with {{v:test}} over the list {{fn:test_empty}} and {{fn:test_one}} and call each one. Print {{s:\"2 tests passed\"}}. Output: {{out:2 tests passed}}",
    "expected": "2 tests passed",
    "hint": "Use for test in [test_empty, test_one]: test() after defining both functions.",
    "require": {
      "re": /(?=[\s\S]*def\s+total)(?=[\s\S]*def\s+test_empty)(?=[\s\S]*def\s+test_one)(?=[\s\S]*for\s+test\s+in)(?=[\s\S]*2 tests passed)/,
      "message": "Put the test functions in one loop and run all of them."
    }
  },
  {
    "id": 33,
    "kind": "lesson",
    "title": "a green run is your proof",
    "ref": {
      "title": "a green run is proof",
      "text": "A green run means every test ran and every assert passed. It is proof that the code still does what the tests expect.",
      "code": "def double(n):\n    return n * 2\n\ndef test_double():\n    assert double(2) == 4\n    assert double(0) == 0\n\ntest_double()\nprint(\"green: 2 tests passed\")",
      "line": "A green run means every test ran and every assert passed"
    },
    "lesson": {
      "lead": "What does a green run mean? Every test ran and every assert passed. It does not prove the code is perfect, but it proves the tested behaviour still works. Print a clear line when all tests pass.",
      "steps": [
        "Run all tests.",
        "When no assert fails, the run is green.",
        "Print a clear pass line as your proof."
      ],
      "code": "def clean(my_verdict):\n    return \" \".join(my_verdict.lower().split())\n\nchecks = 0\nassert clean(\"  Hot  Plantain \") == \"hot plantain\"\nchecks = checks + 1\nassert clean(\"\") == \"\"\nchecks = checks + 1\nprint(\"green:\", checks, \"checks passed\")",
      "tip": "A green run is proof that the tested behaviour works after your change.",
      "output": "green: 2 checks passed"
    },
    "task": "Write one small test of your own. Make a function {{fn:double}} that returns its number times {{n:2}}, add a passing {{fn:assert}} for {{fn:double}} with an input you choose, then print a green line in your own words.",
    "expected": "",
    "hint": "For example, assert double(4) == 8 and then print \"green: one check passed\".",
    "require": {
      "re": /(?=[\s\S]*def\s+double)(?=[\s\S]*assert\s+double)(?=[\s\S]*print\s*\()/,
      "message": "Write double, assert a passing check, and print a green line."
    },
    "open": true
  },
  {
    "id": 34,
    "kind": "lesson",
    "title": "treat a failing test as a question",
    "ref": {
      "title": "a failing test is a question",
      "text": "A failing test is not a disaster. It asks a question: what input failed, and what did the code give instead?",
      "code": "try:\n    assert double(3) == 6, \"double(3) should be 6\"\nexcept AssertionError as my_note:\n    print(\"question:\", my_note)",
      "line": "A failing test is not a disaster"
    },
    "lesson": {
      "lead": "A scarlet test is information. Read the message first. It tells you what the test expected. Then find the input that failed. Ask what the function did with that input.",
      "steps": [
        "Read the failure message slowly.",
        "Find the input in the message.",
        "Check what the function returned for that input."
      ],
      "code": "def double(n):\n    return n + 2\n\ntry:\n    assert double(3) == 6, \"double(3) should be 6\"\nexcept AssertionError as my_report:\n    print(\"message:\", my_report)\n    print(\"input: 3\")\n    print(\"got:\", double(3))\n    print(\"expected: 6\")",
      "tip": "The message narrows the search. Start from the input it names.",
      "output": "message: double(3) should be 6\ninput: 3\ngot: 5\nexpected: 6"
    },
    "task": "Make {{fn:quad}} return its number plus {{n:2}}. Use a try block to catch {{fn:assert}} that {{fn:quad}} of {{n:3}} == {{n:12}} with the message {{s:\"quad(3) should be 12\"}}. Catch AssertionError as {{v:attempt}} and print {{s:\"message:\"}} and {{v:attempt}}, then print {{s:\"input: 3\"}}, {{s:\"got:\"}} and {{fn:quad}} of {{n:3}}, and {{s:\"expected: 12\"}}. Output: {{out:message: quad(3) should be 12\\ninput: 3\\ngot: 5\\nexpected: 12}}",
    "expected": "message: quad(3) should be 12\ninput: 3\ngot: 5\nexpected: 12",
    "hint": "Put the assert in try, and print the four lines in except AssertionError as attempt.",
    "require": {
      "re": /(?=[\s\S]*def\s+quad)(?=[\s\S]*try:)(?=[\s\S]*assert\s+quad)(?=[\s\S]*except\s+AssertionError)(?=[\s\S]*"message:")(?=[\s\S]*"input: 3")(?=[\s\S]*"got:")(?=[\s\S]*"expected: 12")/,
      "message": "Catch the failing assert and print the message, input, value you got and expected value."
    }
  },
  {
    "id": 35,
    "kind": "lesson",
    "title": "find the input and fix one thing",
    "ref": {
      "title": "fix one thing",
      "text": "After you read the message, find the smallest input that fails. Change one thing in the code.",
      "code": "def double(n):\n    return n * 2 + 1\n\ntry:\n    assert double(4) == 8, \"double(4) should be 8\"\nexcept AssertionError as my_slip:\n    print(\"first failure:\", my_slip)",
      "line": "After you read the message, find the smallest input that fails"
    },
    "lesson": {
      "lead": "After you read the failure message, find the input that fails. Make one small change in the code. Then run all the tests again. If a test fails again, ask the next question.",
      "steps": [
        "Find the input that caused the failure.",
        "Change one thing in the code.",
        "Run all tests again and check the result."
      ],
      "code": "def total(my_ticket):\n    return sum(my_ticket) + 1\n\ntry:\n    assert total([1, 2]) == 3, \"total([1, 2]) should be 3\"\n    assert total([]) == 0, \"total([]) should be 0\"\nexcept AssertionError as my_docket:\n    print(\"first failure:\", my_docket)\n\ndef total(my_ticket):\n    return sum(my_ticket)\n\nassert total([1, 2]) == 3\nassert total([]) == 0\nprint(\"after one fix: all tests pass\")",
      "tip": "Fix one thing at a time. Run all tests after the fix. The green run proves the fix worked.",
      "output": "first failure: total([1, 2]) should be 3\nafter one fix: all tests pass"
    },
    "task": "Make {{fn:double}} return its number times {{n:2}} plus {{n:1}}. Use a try block to catch {{fn:assert}} that {{fn:double}} of {{n:5}} == {{n:10}} with the message {{s:\"double(5) should be 10\"}}, and print {{s:\"first failure:\"}} and the message. Then fix {{fn:double}} to return its number times {{n:2}}. Assert {{fn:double}} of {{n:5}} == {{n:10}} and {{fn:double}} of {{n:0}} == {{n:0}}, then print {{s:\"after one fix: all tests pass\"}}. Output: {{out:first failure: double(5) should be 10\\nafter one fix: all tests pass}}",
    "expected": "first failure: double(5) should be 10\nafter one fix: all tests pass",
    "hint": "Catch the failing assert, redefine double with the fix, assert two cases, then print the pass line.",
    "require": {
      "re": /(?=[\s\S]*def\s+double)(?=[\s\S]*try:)(?=[\s\S]*except\s+AssertionError)(?=[\s\S]*assert\s+double)(?=[\s\S]*after one fix: all tests pass)/,
      "message": "Catch the first failure, fix one line, then assert both cases and print the pass line."
    }
  },
  {
    "id": 36,
    "kind": "challenge",
    "title": "named checks, one fix",
    "intro": "No new words. Run your own named checks, catch a failure and fix it.",
    "task": "Make {{fn:perimeter}} return twice {{v:width}} plus {{v:height}}. Pick your own two pairs of whole numbers for width and height, both at least {{n:1}}. Set {{v:checks}} to triples of name, result and expected: give each check a text name you write, use {{fn:perimeter}} for the result, and set expected to the right value. Loop over {{v:checks}} with {{v:name}}, {{v:got}} and {{v:expected}}; in try assert {{v:got}} == {{v:expected}} with {{v:name}} as text, catch {{fn:AssertionError}} as {{v:err}}, print {{s:\"failed:\"}} with {{v:err}}, else print {{s:\"ok:\"}} with {{v:name}}. Make buggy {{fn:double}} return its number times {{n:2}} plus {{n:1}}. Pick a whole number of your own, catch a failing assert that {{fn:double}} of it == its double with a text message you choose, and print {{s:\"first failure:\"}} and its message. Fix {{fn:double}} to return its number times {{n:2}}, assert {{fn:double}} of your number == its double, and print {{s:\"after one fix: all checks pass\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*\bchecks\s*=)(?=[\s\S]*for\s+name\s*,\s*got\s*,\s*expected\s+in\s+checks)(?=[\s\S]*except\s+AssertionError)(?=[\s\S]*else:)(?=[\s\S]*def\s+double)(?=[\s\S]*after one fix: all checks pass)/,
      "message": "Run your named checks with try and else, catch the double failure, then fix double and rerun."
    },
    "open": true
  },
  {
    "id": 37,
    "kind": "lesson",
    "title": "recap: print and compare, and assert",
    "ref": {
      "title": "print and assert",
      "text": "The first tools: print your result next to the expected value, compare with ==, then turn the check into an assert. Add a message so a failure says what broke.",
      "code": "result = 2 * 3\nexpected = 6\nprint(\"check:\", result, \"expected:\", expected)\nassert result == expected, \"2 * 3 should be 6\"\nprint(\"assert passed\")",
      "line": "The first tools: print your result next to the expected value, compare with ==, then turn the…"
    },
    "lesson": {
      "lead": "Recap the first testing tools. Print the result and compare it with the expected value by hand. Then write the same check as an assert with a clear message.",
      "steps": [
        "Print the result and the expected value.",
        "Compare them with ==.",
        "Write an assert with a message for the same check."
      ],
      "code": "def add(a, my_stub):\n    return a + my_stub\n\nresult = add(2, 4)\nexpected = 6\nprint(\"check:\", result, \"expected:\", expected, \"match:\", result == expected)\nassert result == expected, \"add(2, 4) should be 6\"\nprint(\"assert: pass\")",
      "tip": "Print first to see the value. Then let assert guard the same check with a message.",
      "output": "check: 6 expected: 6 match: True\nassert: pass"
    },
    "task": "Make {{fn:add}} return the sum of its two numbers. Set {{v:drill}} to {{fn:add}} of {{n:4}} and {{n:9}}, and {{v:expected}} to {{n:13}}. Print {{s:\"check:\"}} and {{v:drill}}, {{s:\"expected:\"}} and {{v:expected}}, then {{s:\"match:\"}} and whether {{v:drill}} == {{v:expected}}. Assert {{v:drill}} == {{v:expected}} with the message {{s:\"add(4, 9) should be 13\"}}, then print {{s:\"assert: pass\"}}. Output: {{out:check: 13 expected: 13 match: true\\nassert: pass}}",
    "expected": "check: 13 expected: 13 match: true\nassert: pass",
    "hint": "Define add, compare drill and expected in a print line, then assert the same comparison.",
    "require": {
      "re": /(?=[\s\S]*def\s+add)(?=[\s\S]*expected\s*=\s*13)(?=[\s\S]*assert\s+drill)(?=[\s\S]*"check:")(?=[\s\S]*"assert: pass")/,
      "message": "Print the check, then assert the same comparison with a message."
    }
  },
  {
    "id": 38,
    "kind": "lesson",
    "title": "recap: edge cases and a looped table",
    "ref": {
      "title": "edges and cases",
      "text": "Test more than one input: normal, zero, empty string, empty list, one item and a negative number. Put cases in a list of (input, expected) pairs and loop them with asserts.",
      "code": "def total(my_benchmark):\n    return sum(my_benchmark)\n\ncases = [([], 0), ([4], 4), ([-2], -2)]\nfor my_benchmark, expected in cases:\n    assert total(my_benchmark) == expected\nprint(\"edge cases passed\")",
      "line": "Test more than one input: normal, zero, empty string, empty list, one item and a negative number"
    },
    "lesson": {
      "lead": "Recap edge cases and the table of cases. Test normal input, zero, an empty string or list, one item and a negative number. Put the cases in one list and loop over it.",
      "steps": [
        "List the edge cases: empty, one item, zero, negative.",
        "Write them as (input, expected) pairs.",
        "Loop over the pairs and assert each answer."
      ],
      "code": "def total(my_voucher):\n    return sum(my_voucher)\n\ndef first_word(text):\n    return text.split()[0] if text.split() else \"\"\n\ncases = [([], 0), ([4], 4), ([-2], -2)]\nfor my_voucher, expected in cases:\n    assert total(my_voucher) == expected\nprint(\"list cases:\", len(cases), \"passed\")\n\ntext_cases = [(\"squash pepper\", \"squash\"), (\"   \", \"\"), (\"pepper\", \"pepper\")]\nfor text, expected in text_cases:\n    assert first_word(text) == expected\nprint(\"text cases:\", len(text_cases), \"passed\")",
      "tip": "Edge cases and a looped table make many small tests easy to read and easy to add to.",
      "output": "list cases: 3 passed\ntext cases: 3 passed"
    },
    "task": "Make {{fn:total}} return the sum of its list, and {{fn:first_word}} return the first word of walkthrough or an empty string when there are no words. Set {{v:cases}} to pairs: [] with {{n:0}}, [{{n:0}}] with {{n:0}}, and [{{n:-4}}] with {{n:-4}}. Loop with {{v:rehearsal}} and {{v:expected}} over {{v:cases}}, assert {{fn:total}} of {{v:rehearsal}} == {{v:expected}}, then print {{s:\"list cases:\"}}, {{fn:len}} of {{v:cases}} and {{s:\"passed\"}}. Set {{v:text_cases}} to pairs: {{s:\"tea cake\"}} with {{s:\"tea\"}}, {{s:\"\"}} with {{s:\"\"}}, {{s:\"   \"}} with {{s:\"\"}}, and {{s:\"pepper\"}} with {{s:\"pepper\"}}. Loop with {{v:walkthrough}} and {{v:expected}} over {{v:text_cases}}, assert {{fn:first_word}} of {{v:walkthrough}} == {{v:expected}}, then print {{s:\"text cases:\"}}, {{fn:len}} of {{v:text_cases}} and {{s:\"passed\"}}. Output: {{out:list cases: 3 passed\\ntext cases: 4 passed}}",
    "expected": "list cases: 3 passed\ntext cases: 4 passed",
    "hint": "Make both functions, then use the two case lists and for loops with asserts.",
    "require": {
      "re": /(?=[\s\S]*def\s+total)(?=[\s\S]*def\s+first_word)(?=[\s\S]*\bcases\s*=)(?=[\s\S]*for\s+rehearsal\s*,\s*expected)(?=[\s\S]*for\s+walkthrough\s*,\s*expected)(?=[\s\S]*assert)(?=[\s\S]*list cases:)(?=[\s\S]*text cases:)/,
      "message": "Loop the list cases and walkthrough cases with asserts, then print their counts."
    }
  },
  {
    "id": 39,
    "kind": "lesson",
    "title": "recap: one test per function you care about",
    "ref": {
      "title": "test what matters",
      "text": "Finish with one clear test for each function you care about: a bug, a test, the fix, and a named test run. A green run at the end is your proof that the change is safe.",
      "code": "def clean(my_gauge):\n    for mark in \".,!?\":\n        my_gauge = my_gauge.replace(mark, \"\")\n    return \" \".join(my_gauge.lower().split())\n\ndef test_clean_case_and_spaces():\n    assert clean(\"  Hot   Pumpkin! \") == \"hot pumpkin\"\n\ntest_clean_case_and_spaces()\nprint(\"green: clean tests passed\")",
      "line": "Finish with one clear test for each function you care about: a bug, a test, the fix, and a…"
    },
    "lesson": {
      "lead": "Recap the whole habit. Keep one clear, well-named test for each function you care about. Test the edges, use a table of cases when it helps, and end with a full green run. That run is your proof.",
      "steps": [
        "Pick the function you care about.",
        "Write one named test with the normal case and the edges.",
        "Run all tests and print a green line."
      ],
      "code": "def clean(my_yardstick):\n    for mark in \".,!?\":\n        my_yardstick = my_yardstick.replace(mark, \"\")\n    return \" \".join(my_yardstick.lower().split())\n\ndef test_clean_normal():\n    assert clean(\"  Hot   Pumpkin! \") == \"hot pumpkin\"\n\ndef test_clean_edge():\n    assert clean(\"!!!\") == \"\"\n    assert clean(\"\") == \"\"\n\nfor test in [test_clean_normal, test_clean_edge]:\n    test()\n\nprint(\"green: clean tests passed\")",
      "tip": "One clear test for the normal case and one for the edges give you a full run you can trust.",
      "output": "green: clean tests passed"
    },
    "task": "Make {{fn:clean}} remove each mark in {{s:\".,!?\"}} and return the lowercased words joined by single spaces. Define {{fn:test_clean_normal}} with an {{fn:assert}} that {{fn:clean}} of {{s:\"  Cold?  SOUP. \"}} == {{s:\"cold soup\"}}, and {{fn:test_clean_edge}} with asserts that {{fn:clean}} of {{s:\"!!!\"}} == {{s:\"\"}} and {{fn:clean}} of {{s:\"\"}} == {{s:\"\"}}. Loop with {{v:test}} over the list {{fn:test_clean_normal}} and {{fn:test_clean_edge}} and call each one. Print {{s:\"green: clean tests passed\"}}. Output: {{out:green: clean tests passed}}",
    "expected": "green: clean tests passed",
    "hint": "Loop over the marks, define the two test functions, then run both in a for loop.",
    "require": {
      "re": /(?=[\s\S]*def\s+clean)(?=[\s\S]*def\s+test_clean_normal)(?=[\s\S]*def\s+test_clean_edge)(?=[\s\S]*for\s+test\s+in)(?=[\s\S]*assert)(?=[\s\S]*green: clean tests passed)/,
      "message": "Write named clean tests for the normal and edge cases, loop them and print the green line."
    }
  },
  {
    "id": 40,
    "kind": "exit",
    "title": "complete test report",
    "intro": "No new words. Run a full test report with your own numbers, table and file.",
    "task": "Import {{v:pandas}} as {{v:pd}}. Make {{fn:faces}} return an edge count times {{n:12}}. Pick your own whole edge count and print {{s:\"check:\"}} with {{fn:faces}} of it, {{s:\"expected:\"}} with the same value, and {{s:\"match:\"}} with whether they match. Assert {{fn:faces}} of {{n:0}} == {{n:0}} with a message you choose and print {{s:\"edges: pass\"}}. Set {{v:x}} to {{n:0.1}} + {{n:0.7}}. Assert {{fn:abs}} of {{v:x}} minus {{n:0.8}} < {{n:0.000000001}} and print {{s:\"float: pass\"}}. Make {{v:df}} with {{s:\"plant\"}} names and {{s:\"height\"}} numbers: pick three plants and heights you choose. Assert {{fn:len}} of {{v:df}} == {{n:3}} and the rounded mean of {{s:\"height\"}} == the mean you expect, then print {{s:\"table: pass\"}}. Make {{fn:save_notes}} take a path and a list and write each line with a newline mark. Call it with {{s:\"garden-exit.txt\"}} and a list of two plant names you choose. Read it with {{fn:splitlines}} into {{v:got}}, assert {{v:got}} == your list, print {{s:\"notes:\"}} with {{v:got}}, and print {{s:\"file: pass\"}}.",
    "expected": "",
    "require": {
      "re": /(?=[\s\S]*DataFrame\s*\()(?=[\s\S]*assert\s+faces)(?=[\s\S]*abs\s*\()(?=[\s\S]*open\s*\()(?=[\s\S]*splitlines)/,
      "message": "Cover the hand check, edges, float gap, table mean and file round trip."
    },
    "open": true
  }
];
