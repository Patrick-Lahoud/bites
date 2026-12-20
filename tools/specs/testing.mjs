// Build 204 logic specs: testing (branching item 17).
// testing:16 is a fixed float demo whose literals and constructs are pinned by
// the require rule (recorded in tools/out-only/testing.json).

const L = (lines) => lines.join("\n");

function positiveModel(raiseWhen) {
  return L([
    "def positive(n):",
    `    if ${raiseWhen}:`,
    '        raise ValueError("n must be positive")',
    "    return n",
    "try:",
    "    positive(-5)",
    '    assert False, "expected ValueError"',
    "except ValueError as quiz:",
    '    print("raised as expected:", quiz)',
    'print("error test: pass")'
  ]);
}

export const SPECS = [
  {
    key: "testing:17",
    cases: [
      { call: "print(positive(3))", label: "positive(3)" },
      { call: "print(positive(1))", label: "positive(1)" },
      {
        call: 'try:\n    positive(0)\nexcept ValueError as e:\n    print("caught:", e)',
        expect: "caught: n must be positive",
        label: "positive(0)"
      }
    ],
    good: [positiveModel("n <= 0"), positiveModel("not n > 0")],
    bad: [
      { name: "only raises for -5", code: positiveModel("n == -5") },
      { name: "allows zero", code: positiveModel("n < 0") }
    ]
  }

];


const NEW_TESTING = [
  {
    key: "testing:31",
    cases: [
      { call: "print(total([3, 4, 5]))", label: "total([3, 4, 5])" },
      { call: "print(total([10]))", label: "total([10])" }
    ],
    good: ['def total(items):\n    return sum(items)\ndef test_total_of_one_item_returns_it():\n    assert total([9]) == 9, "total of one item returns it"\ntest_total_of_one_item_returns_it()\nprint("ok: total of one item returns it")'],
    bad: [{ name: "hardcodes the pass line with a stub total", code: 'def total(items):\n    return 0\ndef test_total_of_one_item_returns_it():\n    assert total([9]) == 9, "total of one item returns it"\nprint("ok: total of one item returns it")' }]
  },
  {
    key: "testing:32",
    cases: [
      { call: "print(total([2, 3]))", label: "total([2, 3])" },
      { call: "print(total([1, 1, 1, 1]))", label: "total([1, 1, 1, 1])" }
    ],
    good: ['def total(items):\n    return sum(items)\ndef test_empty():\n    assert total([]) == 0\ndef test_one():\n    assert total([5]) == 5\nfor test in [test_empty, test_one]:\n    test()\nprint("2 tests passed")'],
    bad: [{ name: "hardcodes the pass count with a stub total", code: 'def total(items):\n    return 1\ndef test_empty():\n    assert True\ndef test_one():\n    assert True\nfor test in [test_empty, test_one]:\n    test()\nprint("2 tests passed")' }]
  },
  {
    key: "testing:34",
    cases: [
      { call: "print(quad(10))", label: "quad(10)" },
      { call: "print(quad(-1))", label: "quad(-1)" }
    ],
    good: ['def quad(n):\n    return n + 2\ntry:\n    assert quad(3) == 12, "quad(3) should be 12"\nexcept AssertionError as attempt:\n    print("message:", attempt)\n    print("input: 3")\n    print("got:", quad(3))\n    print("expected: 12")'],
    bad: [{ name: "stub quad and prints the shown got value", code: 'def quad(n):\n    return 0\ntry:\n    assert quad(3) == 12, "quad(3) should be 12"\nexcept AssertionError as attempt:\n    print("message:", attempt)\n    print("input: 3")\n    print("got:", 5)\n    print("expected: 12")' }]
  },
  {
    key: "testing:35",
    cases: [
      { call: "print(double(7))", label: "double(7)" },
      { call: "print(double(-3))", label: "double(-3)" }
    ],
    good: ['def double(n):\n    return n * 2 + 1\ntry:\n    assert double(5) == 10, "double(5) should be 10"\nexcept AssertionError as attempt:\n    print("first failure:", attempt)\ndef double(n):\n    return n * 2\nassert double(5) == 10\nassert double(0) == 0\nprint("after one fix: all tests pass")'],
    bad: [{ name: "prints the shown failure with a final stub double", code: 'def double(n):\n    return 0\ntry:\n    assert double(5) == 10, "double(5) should be 10"\nexcept AssertionError as attempt:\n    print("first failure:", attempt)\ndef double(n):\n    return 0\nassert double(0) == 0\nprint("after one fix: all tests pass")' }]
  },
  {
    key: "testing:37",
    cases: [
      { call: "print(add(10, 20))", label: "add(10, 20)" },
      { call: "print(add(-2, 5))", label: "add(-2, 5)" }
    ],
    good: ['def add(a, b):\n    return a + b\ndrill = add(4, 9)\nexpected = 13\nprint("check:", drill, "expected:", expected, "match:", drill == expected)\nassert drill == expected, "add(4, 9) should be 13"\nprint("assert: pass")'],
    bad: [{ name: "stub add with a hardcoded drill value", code: 'def add(a, b):\n    return 0\ndrill = 13\nexpected = 13\nprint("check:", drill, "expected:", expected, "match:", drill == expected)\nassert drill == expected, "add(4, 9) should be 13"\nprint("assert: pass")' }]
  },
  {
    key: "testing:38",
    cases: [
      { call: "print(total([1, 2, 3]))", label: "total([1, 2, 3])" },
      { call: "print(first_word(\"green tea\"))", label: "first_word(\"green tea\")" },
      { call: "print(total([]))", label: "total([])" }
    ],
    good: ['def total(items):\n    return sum(items)\ndef first_word(walkthrough):\n    words = walkthrough.split()\n    return words[0] if words else ""\ncases = [([], 0), ([0], 0), ([-4], -4)]\nfor rehearsal, expected in cases:\n    assert total(rehearsal) == expected\nprint("list cases:", len(cases), "passed")\ntext_cases = [("tea cake", "tea"), ("", ""), (" ", ""), ("pepper", "pepper")]\nfor walkthrough, expected in text_cases:\n    assert first_word(walkthrough) == expected\nprint("text cases:", len(text_cases), "passed")'],
    bad: [{ name: "stub functions and hardcoded pass lines", code: 'def total(items):\n    return 0\ndef first_word(walkthrough):\n    return ""\ncases = [([], 0), ([0], 0), ([-4], -4)]\nfor rehearsal, expected in cases:\n    if False:\n        assert total(rehearsal) == expected\nprint("list cases:", len(cases), "passed")\ntext_cases = [("tea cake", "tea"), ("", ""), (" ", ""), ("pepper", "pepper")]\nfor walkthrough, expected in text_cases:\n    if False:\n        assert first_word(walkthrough) == expected\nprint("text cases:", len(text_cases), "passed")' }]
  },
  {
    key: "testing:39",
    cases: [
      { call: "print(clean(\"Hello, WORLD!\"))", label: "clean(\"Hello, WORLD!\")" },
      { call: "print(clean(\"  Cold? SOUP. \"))", label: "clean(\"  Cold? SOUP. \")" }
    ],
    good: ['def clean(text):\n    for mark in ".,!?":\n        text = text.replace(mark, "")\n    return " ".join(text.lower().split())\ndef test_clean_normal():\n    assert clean(" Cold? SOUP. ") == "cold soup"\ndef test_clean_edge():\n    assert clean("!!!") == ""\n    assert clean("") == ""\nfor test in [test_clean_normal, test_clean_edge]:\n    test()\nprint("green: clean tests passed")'],
    bad: [{ name: "stub clean and skips the asserts", code: 'def clean(text):\n    return text\ndef test_clean_normal():\n    if False:\n        assert clean(" Cold? SOUP. ") == "cold soup"\ndef test_clean_edge():\n    if False:\n        assert clean("!!!") == ""\n        assert clean("") == ""\nfor test in [test_clean_normal, test_clean_edge]:\n    test()\nprint("green: clean tests passed")' }]
  }
];

SPECS.unshift(...NEW_TESTING);
